(() => {
  const STORAGE_KEY = 'r6_mmage_state_v1';
  const LEGACY_KEY = 'kanooo_r6_strat_board_v2';

  const KIND_LABELS = {
    renfo: 'Renforcement',
    rota: 'Rotation',
    headhole: 'Headholes',
    foothole: 'Footholes',
    hatch: 'Trappe (à renfo/gérer)',
    hatch_atk: 'Trappe (à ouvrir)',
    breach: 'Hard Breach',
    push: 'Axe de Push',
    los: 'Ligne de vue',
    plant: 'Zone de Plant',
    gadget: 'Gadget / Position',
    flank: 'Anti-Flank'
  };

  const state = {
    view: 'game', // game | maps | profiles
    mapId: 'bank',
    siteId: null,
    floorId: 'b1',
    side: 'def', // def | atk
    mode: 'guide', // guide | draw
    panelTab: 'guide', // guide | agents | notes
    agentScope: 'site', // site | map
    panelOpenMobile: false,
    toolsOpen: false,
    mapSheetOpen: false,
    mapsFilter: 'all', // all | guided

    selectedItemId: null,
    hoveredItemId: null,
    presetLayers: {
      renfo: true,
      rota: true,
      holes: true,
      hatch: true,
      gadget: true,
      user: true
    },

    tool: 'select', // select | renfo | rota | los | push | gadget
    selectedGadget: window.R6_GADGETS[0],

    zoom: 1,
    panX: 0,
    panY: 0,
    isPanning: false,
    isTracing: false,
    panStart: { x: 0, y: 0 },
    currentShape: null,

    // Persisted
    profiles: [],
    activeProfileId: 'kanooo',
    userMarkers: {}, // key: `${mapId}:${floorId}` -> [{ type, icon, x, y, label }]
    userShapes: {},  // key: `${mapId}:${floorId}` -> [{ kind, x1, y1, x2, y2 }]
    undoStack: {},   // key: `${mapId}:${floorId}` -> ['shape' | 'marker', ...]
    siteNotes: {},   // key: `${mapId}:${siteId}` -> string

    // Profiles editor local state
    profOpSide: 'def',
    profOpSearch: '',
    profOpOnlyMine: false,
    showNewProfileForm: false
  };

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadStorage() {
    let loaded = null;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) loaded = JSON.parse(raw);
    } catch (_) {}

    if (loaded && Array.isArray(loaded.profiles) && loaded.profiles.length > 0) {
      state.profiles = loaded.profiles;
      state.activeProfileId = loaded.activeProfileId || state.profiles[0].id;
      state.userMarkers = loaded.userMarkers || {};
      state.userShapes = loaded.userShapes || {};
      state.undoStack = loaded.undoStack || {};
      state.siteNotes = loaded.siteNotes || {};
    } else {
      state.profiles = clone(window.R6_DEFAULT_PROFILES);
      state.activeProfileId = state.profiles[0].id;

      // Silent one-time migration from legacy board storage (0..100 -> 1600x900 for shapes)
      try {
        const legacyRaw = localStorage.getItem(LEGACY_KEY);
        if (legacyRaw) {
          const leg = JSON.parse(legacyRaw);
          if (leg.userMarkers) state.userMarkers = leg.userMarkers;
          if (leg.userShapes) {
            const scaled = {};
            Object.entries(leg.userShapes).forEach(([k, list]) => {
              scaled[k] = (list || []).map(s => ({
                ...s,
                x1: s.x1 <= 100 ? +(s.x1 * 16).toFixed(1) : s.x1,
                y1: s.y1 <= 100 ? +(s.y1 * 9).toFixed(1) : s.y1,
                x2: s.x2 <= 100 ? +(s.x2 * 16).toFixed(1) : s.x2,
                y2: s.y2 <= 100 ? +(s.y2 * 9).toFixed(1) : s.y2
              }));
            });
            state.userShapes = scaled;
          }
          saveStorage();
        }
      } catch (_) {}
    }

    if (!state.profiles.find(p => p.id === state.activeProfileId)) {
      state.activeProfileId = state.profiles[0].id;
    }
  }

  function saveStorage() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        profiles: state.profiles,
        activeProfileId: state.activeProfileId,
        userMarkers: state.userMarkers,
        userShapes: state.userShapes,
        undoStack: state.undoStack,
        siteNotes: state.siteNotes
      }));
    } catch (_) {}
  }

  function getActiveProfile() {
    return state.profiles.find(p => p.id === state.activeProfileId) || state.profiles[0];
  }

  function getMap(id) {
    return window.R6_MAPS.find(m => m.id === (id || state.mapId)) || window.R6_MAPS[0];
  }

  function getSetup(mapId) {
    return (window.R6_SETUPS && window.R6_SETUPS[mapId || state.mapId]) || null;
  }

  function getSite() {
    const setup = getSetup();
    if (!setup || !setup.sites || setup.sites.length === 0) return null;
    return setup.sites.find(s => s.id === state.siteId) || setup.sites[0];
  }

  function getFloor() {
    const m = getMap();
    return m.floors.find(f => f.id === state.floorId) || m.floors[0];
  }

  function floorKey() {
    return `${state.mapId}:${state.floorId}`;
  }

  function syncUrlHash() {
    const parts = [`map=${encodeURIComponent(state.mapId)}`];
    if (state.siteId) parts.push(`site=${encodeURIComponent(state.siteId)}`);
    parts.push(`side=${encodeURIComponent(state.side)}`);
    const nextHash = `#${parts.join('&')}`;
    if (window.location.hash !== nextHash) {
      try {
        history.replaceState(null, '', nextHash);
      } catch (_) {}
    }
  }

  function readUrlHash() {
    const h = (window.location.hash || '').replace(/^#/, '');
    if (!h) return;
    const params = {};
    h.split('&').forEach(pair => {
      const [k, v] = pair.split('=');
      if (k && v) params[decodeURIComponent(k)] = decodeURIComponent(v);
    });
    if (params.map && window.R6_MAPS.some(m => m.id === params.map)) {
      state.mapId = params.map;
    }
    if (params.side === 'atk' || params.side === 'def') {
      state.side = params.side;
    }
    const setup = getSetup(state.mapId);
    if (setup && setup.sites.length) {
      const matched = setup.sites.find(s => s.id === params.site) || setup.sites[0];
      state.siteId = matched.id;
      state.floorId = matched.primaryFloorId;
    } else {
      state.siteId = null;
      state.floorId = getMap().floors[0].id;
    }
  }

  // ==================== STAGE SIZING & AUTO-FOCUS ====================
  function fitStageToViewport() {
    const vp = document.getElementById('board-viewport');
    const stage = document.getElementById('board-stage');
    if (!vp || !stage) return;
    const vw = vp.clientWidth;
    const vh = vp.clientHeight;
    if (vw <= 0 || vh <= 0) return;
    const ratio = Math.min((vw - 16) / 1600, (vh - 16) / 900);
    const w = Math.max(280, Math.floor(1600 * ratio));
    const h = Math.max(158, Math.floor(900 * ratio));
    stage.style.width = `${w}px`;
    stage.style.height = `${h}px`;
  }

  function focusOnBounds(bounds) {
    fitStageToViewport();
    const vp = document.getElementById('board-viewport');
    const stage = document.getElementById('board-stage');
    if (!vp || !stage) return;
    const b = bounds || getFloor().focusBounds;
    if (!b) {
      resetView();
      return;
    }
    const sw = stage.offsetWidth || 960;
    const sh = stage.offsetHeight || 540;
    const vw = vp.clientWidth || sw;
    const vh = vp.clientHeight || sh;

    const pad = b.w < 260 ? 28 : (b.w < 480 ? 55 : 80);
    const bx = b.x + b.w / 2;
    const by = b.y + b.h / 2;
    const targetW = (b.w + pad * 2) * (sw / 1600);
    const targetH = (b.h + pad * 2) * (sh / 900);

    const z = Math.min(5.6, Math.max(1, Math.min((vw * 0.88) / targetW, (vh * 0.84) / targetH)));
    const dx = (bx - 800) * (sw / 1600);
    const dy = (by - 450) * (sh / 900);

    state.zoom = +z.toFixed(2);
    state.panX = Math.round(-dx * state.zoom);
    state.panY = Math.round(-dy * state.zoom);
    applyTransform();
  }

  function resetView() {
    state.zoom = 1;
    state.panX = 0;
    state.panY = 0;
    applyTransform();
  }

  function refocusBoard() {
    focusOnBounds(getFloor().focusBounds);
  }

  function adjustZoom(delta) {
    state.zoom = Math.min(6.5, Math.max(0.6, +(state.zoom + delta).toFixed(2)));
    applyTransform();
  }

  function applyTransform() {
    const stage = document.getElementById('board-stage');
    if (stage) {
      stage.style.transform = `translate(${state.panX}px, ${state.panY}px) scale(${state.zoom})`;
    }
    const readout = document.getElementById('zoom-readout');
    if (readout) {
      readout.textContent = `${Math.round(state.zoom * 100)}%`;
    }
  }

  // ==================== NAVIGATION & MODES ====================
  function setView(view) {
    state.view = view;
    ['game', 'maps', 'profiles'].forEach(v => {
      const el = document.getElementById(`view-${v}`);
      const btn = document.getElementById(`nav-${v}`);
      if (el) el.classList.toggle('hidden', v !== view);
      if (btn) {
        btn.className = `px-2.5 py-1 rounded-md border text-xs font-semibold transition-colors ${
          v === view
            ? 'bg-[#e84f26] border-[#e84f26] text-white'
            : 'border-transparent text-zinc-300 hover:bg-white/5 hover:text-white'
        }`;
      }
    });

    if (view === 'game') {
      requestAnimationFrame(() => {
        fitStageToViewport();
        focusOnBounds(getFloor().focusBounds);
      });
    } else if (view === 'maps') {
      renderMapsView();
    } else if (view === 'profiles') {
      renderProfilesView();
    }
  }

  function selectProfile(profileId) {
    if (!state.profiles.some(p => p.id === profileId)) return;
    state.activeProfileId = profileId;
    saveStorage();
    renderHeaderProfile();
    if (state.view === 'game') {
      renderContextStrip();
      renderPanel();
    } else if (state.view === 'maps') {
      renderMapsView();
    } else if (state.view === 'profiles') {
      renderProfilesView();
    }
  }

  function selectMap(mapId, optionalSiteId) {
    state.mapId = mapId;
    state.selectedItemId = null;
    const setup = getSetup(mapId);
    if (setup && setup.sites.length > 0) {
      const targetSite = (optionalSiteId && setup.sites.find(s => s.id === optionalSiteId)) || setup.sites[0];
      state.siteId = targetSite.id;
      state.floorId = targetSite.primaryFloorId;
    } else {
      state.siteId = null;
      state.floorId = getMap(mapId).floors[0].id;
    }
    toggleMapSheet(false);
    setView('game');
    syncUrlHash();
    renderAll();
    requestAnimationFrame(() => focusOnBounds(getFloor().focusBounds));
  }

  function selectSite(siteId) {
    const setup = getSetup();
    if (!setup) return;
    const site = setup.sites.find(s => s.id === siteId);
    if (!site) return;
    state.siteId = site.id;
    state.floorId = site.primaryFloorId;
    state.selectedItemId = null;
    syncUrlHash();
    renderAll();
    requestAnimationFrame(() => focusOnBounds(getFloor().focusBounds));
  }

  function selectFloor(floorId) {
    state.floorId = floorId;
    renderAll();
    requestAnimationFrame(() => focusOnBounds(getFloor().focusBounds));
  }

  function setSide(side) {
    state.side = side === 'atk' ? 'atk' : 'def';
    state.selectedItemId = null;
    syncUrlHash();
    if (state.view === 'game') {
      renderAll();
    } else if (state.view === 'maps') {
      renderMapsView();
    }
  }

  function setMode(mode) {
    state.mode = mode === 'draw' ? 'draw' : 'guide';
    if (state.mode === 'guide') {
      state.tool = 'select';
      toggleTools(false);
    }
    const hint = document.getElementById('draw-mode-hint');
    if (hint) hint.classList.toggle('hidden', state.mode !== 'draw');
    renderBottomBar();
    renderPresetShapes();
    updateCursor();
  }

  function setPanelTab(tab) {
    state.panelTab = tab;
    renderPanel();
  }

  function setAgentScope(scope) {
    state.agentScope = scope === 'map' ? 'map' : 'site';
    renderPanel();
  }

  function togglePanel(force) {
    state.panelOpenMobile = typeof force === 'boolean' ? force : !state.panelOpenMobile;
    const panel = document.getElementById('tactical-panel');
    if (!panel) return;
    if (state.panelOpenMobile) {
      panel.classList.remove('hidden');
      panel.classList.add('flex', 'fixed', 'inset-y-12', 'right-0', 'shadow-2xl');
    } else {
      panel.classList.add('hidden');
      panel.classList.remove('fixed', 'inset-y-12', 'right-0', 'shadow-2xl');
    }
  }

  function toggleTools(force) {
    state.toolsOpen = typeof force === 'boolean' ? force : !state.toolsOpen;
    const el = document.getElementById('tools-panel');
    if (el) el.classList.toggle('hidden', !state.toolsOpen);
    if (state.toolsOpen) renderGadgetTray();
  }

  function toggleMapSheet(force) {
    state.mapSheetOpen = typeof force === 'boolean' ? force : !state.mapSheetOpen;
    const el = document.getElementById('map-sheet');
    if (el) el.classList.toggle('hidden', !state.mapSheetOpen);
    if (state.mapSheetOpen) renderMapNav();
  }

  function setTool(tool) {
    state.tool = tool;
    if (tool !== 'gadget') toggleTools(false);
    renderBottomBar();
    updateCursor();
  }

  function selectGadget(id) {
    const g = window.R6_GADGETS.find(x => x.id === id);
    if (!g) return;
    state.selectedGadget = g;
    state.tool = 'gadget';
    toggleTools(false);
    renderBottomBar();
    updateCursor();
  }

  function togglePresetLayer(layerKey) {
    state.presetLayers[layerKey] = !state.presetLayers[layerKey];
    renderBottomBar();
    renderPresetShapes();
    renderShapes();
    renderMarkers();
  }

  function updateCursor() {
    const vp = document.getElementById('board-viewport');
    if (!vp) return;
    if (state.mode === 'guide' || state.tool === 'select') {
      vp.style.cursor = state.isPanning ? 'grabbing' : 'grab';
    } else {
      vp.style.cursor = 'crosshair';
    }
  }

  // ==================== PRESET ITEM SELECTION ====================
  function getActiveSetupItems() {
    const site = getSite();
    if (!site) return [];
    const sd = site[state.side === 'def' ? 'defense' : 'attack'];
    return (sd && sd.items) || [];
  }

  function selectPresetItem(itemId, autoSwitchFloor = false) {
    state.selectedItemId = itemId;
    if (itemId && autoSwitchFloor) {
      const item = getActiveSetupItems().find(i => i.id === itemId);
      if (item && item.floorId !== state.floorId) {
        state.floorId = item.floorId;
        renderFloorTabs();
        renderBoardImage();
        renderShapes();
        renderMarkers();
        requestAnimationFrame(() => focusOnBounds(getFloor().focusBounds));
      }
    }
    renderPresetShapes();
    renderBlueprintTooltip();
    if (state.panelTab === 'guide') renderPanelBody();
  }

  function hoverPresetItem(itemId) {
    state.hoveredItemId = itemId;
    renderPresetShapes();
  }

  function renderBlueprintTooltip() {
    const box = document.getElementById('blueprint-tooltip');
    if (!box) return;
    if (!state.selectedItemId) {
      box.classList.add('hidden');
      return;
    }
    const item = getActiveSetupItems().find(i => i.id === state.selectedItemId);
    if (!item) {
      box.classList.add('hidden');
      return;
    }
    const fl = getMap().floors.find(f => f.id === item.floorId);
    document.getElementById('tt-num').textContent = item.num;
    document.getElementById('tt-title').textContent = item.title;
    document.getElementById('tt-meta').textContent = `${KIND_LABELS[item.kind] || item.kind} · ${fl ? fl.label : item.floorId}`;
    document.getElementById('tt-desc').textContent = item.desc;
    box.classList.remove('hidden');
  }

  // ==================== DRAWING & UNDO ====================
  function clearFloor() {
    const key = floorKey();
    delete state.userMarkers[key];
    delete state.userShapes[key];
    delete state.undoStack[key];
    saveStorage();
    renderMarkers();
    renderShapes();
  }

  function undoLast() {
    const key = floorKey();
    const stack = state.undoStack[key] || [];
    const shapes = state.userShapes[key] || [];
    const markers = state.userMarkers[key] || [];
    const lastType = stack.pop();
    if (lastType === 'marker' && markers.length > 0) {
      markers.pop();
    } else if (lastType === 'shape' && shapes.length > 0) {
      shapes.pop();
    } else if (shapes.length > 0) {
      shapes.pop();
    } else if (markers.length > 0) {
      markers.pop();
    }
    state.userShapes[key] = shapes;
    state.userMarkers[key] = markers;
    state.undoStack[key] = stack;
    saveStorage();
    renderMarkers();
    renderShapes();
  }

  function removeCustomMarker(idx) {
    const key = floorKey();
    const list = state.userMarkers[key] || [];
    list.splice(idx, 1);
    state.userMarkers[key] = list;
    saveStorage();
    renderMarkers();
  }

  function saveSiteNote(val) {
    if (!state.siteId) return;
    const key = `${state.mapId}:${state.siteId}`;
    state.siteNotes[key] = val;
    saveStorage();
  }

  function copyShareLink() {
    syncUrlHash();
    const url = window.location.href;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(() => {
        const btn = document.getElementById('btn-copy-link');
        if (btn) {
          const orig = btn.textContent;
          btn.textContent = '✓ Lien copié !';
          setTimeout(() => { btn.textContent = orig; }, 1600);
        }
      }).catch(() => { prompt('Copie ce lien :', url); });
    } else {
      prompt('Copie ce lien :', url);
    }
  }

  function exportJson() {
    const data = JSON.stringify({
      profiles: state.profiles,
      activeProfileId: state.activeProfileId,
      userMarkers: state.userMarkers,
      userShapes: state.userShapes,
      siteNotes: state.siteNotes
    }, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'r6-mmage-backup.json';
    a.click();
    URL.revokeObjectURL(url);
  }

  function importJson(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (Array.isArray(parsed.profiles) && parsed.profiles.length) {
          state.profiles = parsed.profiles;
          state.activeProfileId = parsed.activeProfileId || state.profiles[0].id;
        }
        state.userMarkers = parsed.userMarkers || state.userMarkers;
        state.userShapes = parsed.userShapes || state.userShapes;
        state.siteNotes = parsed.siteNotes || state.siteNotes;
        saveStorage();
        renderAll();
      } catch (_) {
        alert('Fichier JSON invalide.');
      }
    };
    reader.readAsText(file);
  }

  // ==================== RENDERING: HEADER & CONTEXT STRIP ====================
  function renderHeaderProfile() {
    const sel = document.getElementById('profile-select');
    if (!sel) return;
    sel.innerHTML = state.profiles.map(p =>
      `<option value="${esc(p.id)}" ${p.id === state.activeProfileId ? 'selected' : ''}>${esc(p.name)}</option>`
    ).join('');
  }

  function renderContextStrip() {
    const m = getMap();
    const prof = getActiveProfile();
    document.getElementById('current-map-title').textContent = m.name;

    const wrPill = document.getElementById('map-winrate-pill');
    const ms = prof && prof.mapStats && prof.mapStats[m.id];
    if (wrPill) {
      if (ms && (ms.def || ms.atk)) {
        wrPill.innerHTML = `<span class="text-emerald-400">DEF ${esc(ms.def || '—')}</span><span class="text-zinc-600">·</span><span class="text-amber-400">ATK ${esc(ms.atk || '—')}</span>`;
      } else {
        wrPill.innerHTML = m.hasGuide
          ? `<span class="text-[#e84f26]">Guide Calibré</span>`
          : `<span class="text-zinc-400">Atlas Libre</span>`;
      }
    }

    const setup = getSetup();
    const pillsEl = document.getElementById('site-pills');
    if (pillsEl) {
      if (setup && setup.sites && setup.sites.length > 0) {
        const medals = { 1: '🥇', 2: '🥈', 3: '🥉', 4: '' };
        pillsEl.innerHTML = setup.sites.map(s => {
          const active = s.id === state.siteId;
          return `
            <button onclick="R6App.selectSite('${esc(s.id)}')"
              class="px-2 py-1 rounded-md border text-[11px] font-semibold transition-all flex items-center gap-1 ${
                active
                  ? 'bg-[#e84f26] border-[#e84f26] text-white shadow-[0_0_12px_rgba(232,79,38,0.4)]'
                  : 'bg-zinc-900 border-white/10 text-zinc-300 hover:border-white/25 hover:text-white'
              }">
              <span>${medals[s.rank] || ''}#${s.rank}</span>
              <span>${esc(s.shortName)}</span>
            </button>
          `;
        }).join('');
      } else {
        pillsEl.innerHTML = `<span class="px-2.5 py-1 rounded-md bg-zinc-900 border border-white/10 text-[11px] text-zinc-400">Atlas libre · Top 3 Agents dispo à droite →</span>`;
      }
    }

    const defBtn = document.getElementById('side-def');
    const atkBtn = document.getElementById('side-atk');
    if (defBtn && atkBtn) {
      defBtn.className = `px-2.5 py-1 rounded-md font-semibold transition-colors ${state.side === 'def' ? 'bg-sky-600 text-white' : 'text-zinc-400 hover:text-white'}`;
      atkBtn.className = `px-2.5 py-1 rounded-md font-semibold transition-colors ${state.side === 'atk' ? 'bg-[#e84f26] text-white' : 'text-zinc-400 hover:text-white'}`;
    }

    const gBtn = document.getElementById('mode-guide');
    const dBtn = document.getElementById('mode-draw');
    if (gBtn && dBtn) {
      gBtn.className = `px-2.5 py-1 rounded-md font-semibold transition-colors ${state.mode === 'guide' ? 'bg-white/15 text-white' : 'text-zinc-400 hover:text-white'}`;
      dBtn.className = `px-2.5 py-1 rounded-md font-semibold transition-colors ${state.mode === 'draw' ? 'bg-amber-500 text-black font-bold' : 'text-zinc-400 hover:text-white'}`;
    }
  }

  function renderFloorTabs() {
    const m = getMap();
    const f = getFloor();
    document.getElementById('active-floor-badge').textContent = f.label;

    const items = getActiveSetupItems();
    const countByFloor = {};
    items.forEach(it => { countByFloor[it.floorId] = (countByFloor[it.floorId] || 0) + 1; });

    const floorsEl = document.getElementById('floor-tabs');
    floorsEl.innerHTML = [...m.floors].reverse().map(fl => {
      const active = fl.id === state.floorId;
      const cnt = countByFloor[fl.id] || 0;
      return `
        <button onclick="R6App.selectFloor('${esc(fl.id)}')" title="${esc(fl.label)}${cnt ? ` (${cnt} actions)` : ''}"
          class="relative w-11 h-11 rounded-lg border font-display text-sm font-extrabold uppercase transition-all flex items-center justify-center ${
            active
              ? 'bg-[#e84f26] text-white border-[#e84f26] shadow-[0_0_15px_rgba(232,79,38,0.45)]'
              : 'hud-glass text-zinc-300 hover:text-white hover:border-white/30'
          }">
          <span>${esc(fl.short || fl.id.toUpperCase())}</span>
          ${cnt > 0 ? `<span class="absolute -top-1.5 -left-1.5 min-w-[18px] h-[18px] px-1 rounded-full ${active ? 'bg-white text-[#e84f26]' : 'bg-[#e84f26] text-white'} font-mono text-[10px] font-bold flex items-center justify-center shadow">${cnt}</span>` : ''}
        </button>
      `;
    }).join('');
  }

  function renderBoardImage() {
    const f = getFloor();
    const img = document.getElementById('map-image');
    img.src = f.img;
    img.alt = `${getMap().name} - ${f.label}`;
  }

  function renderBottomBar() {
    const bar = document.getElementById('bottom-bar');
    if (!bar) return;

    const zoomGroup = `
      <span class="w-px h-4 bg-white/10 mx-1"></span>
      <button onclick="R6App.adjustZoom(-0.25)" class="px-1.5 text-zinc-300 hover:text-white font-mono">−</button>
      <span id="zoom-readout" class="font-mono text-[11px] text-zinc-300 w-10 text-center">${Math.round(state.zoom * 100)}%</span>
      <button onclick="R6App.adjustZoom(0.25)" class="px-1.5 text-zinc-300 hover:text-white font-mono">+</button>
      <button onclick="R6App.refocusBoard()" title="Recadrer sur le bâtiment" class="px-2 py-0.5 rounded hover:bg-white/10 text-[11px] text-amber-300 font-semibold">🎯 Recadrer</button>
      <button onclick="R6App.resetView()" title="Vue complète 100%" class="px-1.5 text-[11px] text-zinc-400 hover:text-white">100%</button>
    `;

    if (state.mode === 'guide') {
      const L = state.presetLayers;
      const chip = (key, label, activeCls) => `
        <button onclick="R6App.togglePresetLayer('${key}')"
          class="px-2.5 py-0.5 rounded-full border text-[11px] font-semibold transition-opacity ${activeCls} ${L[key] ? '' : 'opacity-35'}">${label}</button>
      `;
      bar.innerHTML = `
        <div class="hud-glass rounded-full px-3 py-1.5 flex flex-wrap items-center justify-center gap-1.5 text-xs shadow-2xl">
          ${chip('renfo', '🧱 Renfos', 'bg-red-600/25 border-red-500/50 text-red-200')}
          ${chip('rota', '💥 Rotas', 'bg-amber-500/25 border-amber-400/50 text-amber-200')}
          ${chip('holes', '👁️ Holes/Lignes', 'bg-purple-500/25 border-purple-400/50 text-purple-200')}
          ${chip('hatch', '⬛ Trappes', 'bg-yellow-500/25 border-yellow-400/50 text-yellow-200')}
          ${chip('gadget', '🎒 Gadgets', 'bg-emerald-500/25 border-emerald-400/50 text-emerald-200')}
          ${chip('user', '✏️ Perso', 'bg-zinc-700/60 border-zinc-500/50 text-zinc-200')}
          ${zoomGroup}
        </div>
      `;
    } else {
      const tBtn = (id, label) => `
        <button onclick="R6App.setTool('${id}')"
          class="px-2.5 py-1 rounded-md border text-[11px] font-semibold transition-colors ${state.tool === id ? 'tool-active' : 'bg-zinc-900 border-white/10 text-zinc-300 hover:bg-zinc-800'}">${label}</button>
      `;
      bar.innerHTML = `
        <div class="hud-glass rounded-xl px-3 py-1.5 flex flex-wrap items-center justify-center gap-1.5 text-xs shadow-2xl">
          ${tBtn('select', '✋ Bouger')}
          ${tBtn('renfo', '🧱 Renfo')}
          ${tBtn('rota', '💥 Rota')}
          ${tBtn('los', '👁️ Ligne')}
          ${tBtn('push', '🏹 Push')}
          <button onclick="R6App.toggleTools()" class="px-2.5 py-1 rounded-md border text-[11px] font-semibold transition-colors flex items-center gap-1.5 ${state.tool === 'gadget' ? 'tool-active' : 'bg-zinc-900 border-white/10 text-zinc-200 hover:bg-zinc-800'}">
            <img src="${esc(state.selectedGadget.icon)}" class="w-3.5 h-3.5 object-contain" />
            <span>Gadgets ▾</span>
          </button>
          <span class="w-px h-4 bg-white/10 mx-1"></span>
          <button onclick="R6App.undoLast()" class="px-2 py-1 rounded hover:bg-white/10 text-zinc-200 text-[11px]">↶ Annuler</button>
          <button onclick="R6App.clearFloor()" class="px-2 py-1 rounded hover:bg-red-950/70 text-red-300 text-[11px]">Effacer</button>
          ${zoomGroup}
        </div>
      `;
    }
  }

  function renderGadgetTray() {
    const tray = document.getElementById('gadget-tray');
    if (!tray) return;
    const groups = {};
    window.R6_GADGETS.forEach(g => {
      groups[g.category] = groups[g.category] || [];
      groups[g.category].push(g);
    });
    tray.innerHTML = Object.entries(groups).map(([cat, list]) => `
      <div>
        <div class="text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-1">${esc(cat)}</div>
        <div class="grid grid-cols-5 gap-1.5">
          ${list.map(g => {
            const active = state.tool === 'gadget' && state.selectedGadget.id === g.id;
            return `
              <button onclick="R6App.selectGadget('${esc(g.id)}')" title="${esc(g.label)}"
                class="flex flex-col items-center gap-0.5 p-1.5 rounded-lg border text-[10px] transition-colors ${active ? 'tool-active' : 'bg-zinc-900 border-white/10 text-zinc-300 hover:bg-zinc-800'}">
                <img src="${esc(g.icon)}" alt="${esc(g.label)}" class="w-5 h-5 object-contain" />
                <span class="truncate w-full text-center">${esc(g.label)}</span>
              </button>
            `;
          }).join('')}
        </div>
      </div>
    `).join('');
  }

  // ==================== RENDERING: PRESET SVG OVERLAYS ====================
  function isItemVisible(it) {
    const L = state.presetLayers;
    if (it.kind === 'renfo' || it.kind === 'breach') return L.renfo;
    if (it.kind === 'rota') return L.rota;
    if (it.kind === 'headhole' || it.kind === 'foothole' || it.kind === 'los' || it.kind === 'push') return L.holes;
    if (it.kind === 'hatch' || it.kind === 'hatch_atk') return L.hatch;
    return L.gadget;
  }

  function renderPresetShapes() {
    const group = document.getElementById('preset-shapes');
    if (!group) return;
    const allItems = getActiveSetupItems().filter(it => it.floorId === state.floorId && isItemVisible(it));

    // Dynamic badge sizing across zoomed-out blueprints (Kafe, Kanal, Villa, Labs, Consulate)
    const fb = getFloor().focusBounds;
    const bw = fb ? fb.w : 1600;
    const isTiny = bw < 260;
    const isCompact = !isTiny && bw < 480;
    const badgeR = isTiny ? 5 : (isCompact ? 7 : 12);
    const badgeFont = isTiny ? 6 : (isCompact ? 8 : 13);
    const hatchR = isTiny ? 8 : (isCompact ? 11 : 19);
    const iconBox = isTiny ? 12 : (isCompact ? 17 : 28);

    const clickableCls = state.mode === 'guide' ? 'preset-clickable' : '';

    group.innerHTML = allItems.map(it => {
      const active = state.selectedItemId === it.id || state.hoveredItemId === it.id;
      const hasLine = it.x1 != null && it.y1 != null && it.x2 != null && it.y2 != null;
      const cx = it.x != null ? it.x : (it.x1 + it.x2) / 2;
      const cy = it.y != null ? it.y : (it.y1 + it.y2) / 2;

      let geom = '';
      if (it.kind === 'renfo') {
        geom = `
          ${active ? `<line x1="${it.x1}" y1="${it.y1}" x2="${it.x2}" y2="${it.y2}" stroke="#fbbf24" stroke-width="11" stroke-linecap="round" vector-effect="non-scaling-stroke" opacity="0.65" />` : ''}
          <line x1="${it.x1}" y1="${it.y1}" x2="${it.x2}" y2="${it.y2}" stroke="#ffffff" stroke-width="7" stroke-linecap="round" vector-effect="non-scaling-stroke" opacity="0.95" />
          <line x1="${it.x1}" y1="${it.y1}" x2="${it.x2}" y2="${it.y2}" stroke="#ef4444" stroke-width="4" stroke-linecap="round" vector-effect="non-scaling-stroke" />
        `;
      } else if (it.kind === 'breach') {
        geom = `
          ${active ? `<line x1="${it.x1}" y1="${it.y1}" x2="${it.x2}" y2="${it.y2}" stroke="#ffffff" stroke-width="11" stroke-linecap="round" vector-effect="non-scaling-stroke" opacity="0.6" />` : ''}
          <line x1="${it.x1}" y1="${it.y1}" x2="${it.x2}" y2="${it.y2}" stroke="#09090b" stroke-width="7" stroke-linecap="round" vector-effect="non-scaling-stroke" opacity="0.85" />
          <line x1="${it.x1}" y1="${it.y1}" x2="${it.x2}" y2="${it.y2}" stroke="#f97316" stroke-width="4" stroke-dasharray="10 6" stroke-linecap="butt" vector-effect="non-scaling-stroke" />
        `;
      } else if (it.kind === 'rota') {
        geom = `
          ${active ? `<line x1="${it.x1}" y1="${it.y1}" x2="${it.x2}" y2="${it.y2}" stroke="#ffffff" stroke-width="11" stroke-linecap="round" vector-effect="non-scaling-stroke" opacity="0.55" />` : ''}
          <line x1="${it.x1}" y1="${it.y1}" x2="${it.x2}" y2="${it.y2}" stroke="#000000" stroke-width="7" stroke-linecap="butt" vector-effect="non-scaling-stroke" opacity="0.75" />
          <line x1="${it.x1}" y1="${it.y1}" x2="${it.x2}" y2="${it.y2}" stroke="#f59e0b" stroke-width="4.2" stroke-dasharray="10 6" stroke-linecap="butt" vector-effect="non-scaling-stroke" />
        `;
      } else if (it.kind === 'headhole' || it.kind === 'foothole') {
        const col = it.kind === 'headhole' ? '#c084fc' : '#22d3ee';
        geom = `
          <line x1="${it.x1}" y1="${it.y1}" x2="${it.x2}" y2="${it.y2}" stroke="#000000" stroke-width="6.5" vector-effect="non-scaling-stroke" opacity="0.75" />
          <line x1="${it.x1}" y1="${it.y1}" x2="${it.x2}" y2="${it.y2}" stroke="${col}" stroke-width="4" stroke-dasharray="6 5" vector-effect="non-scaling-stroke" />
        `;
      } else if (it.kind === 'push' || it.kind === 'los') {
        const isGreen = it.kind === 'los';
        const col = isGreen ? '#10b981' : '#38bdf8';
        const marker = isGreen ? 'url(#preset-arrow-green)' : 'url(#preset-arrow-blue)';
        geom = `
          <line x1="${it.x1}" y1="${it.y1}" x2="${it.x2}" y2="${it.y2}" stroke="${col}" stroke-width="4" stroke-linecap="round" marker-end="${marker}" vector-effect="non-scaling-stroke" opacity="0.92" />
        `;
      } else if (it.kind === 'hatch' || it.kind === 'hatch_atk') {
        const col = it.kind === 'hatch_atk' ? '#fb923c' : '#facc15';
        geom = `
          <circle cx="${cx}" cy="${cy}" r="${hatchR}" fill="rgba(0,0,0,0.45)" stroke="${col}" stroke-width="3.5" vector-effect="non-scaling-stroke" ${active ? 'class="preset-highlight-ring"' : ''} />
          <line x1="${cx - hatchR * 0.6}" y1="${cy - hatchR * 0.6}" x2="${cx + hatchR * 0.6}" y2="${cy + hatchR * 0.6}" stroke="${col}" stroke-width="2" vector-effect="non-scaling-stroke" opacity="0.65" />
        `;
      } else if (it.kind === 'plant') {
        geom = `
          <circle cx="${cx}" cy="${cy}" r="${hatchR}" fill="rgba(16,185,129,0.2)" stroke="#10b981" stroke-width="3" stroke-dasharray="5 3" vector-effect="non-scaling-stroke" ${active ? 'class="preset-highlight-ring"' : ''} />
          <image href="assets/gadget/Defuser.webp" x="${cx - iconBox * 0.45}" y="${cy - iconBox * 0.45}" width="${iconBox * 0.9}" height="${iconBox * 0.9}" />
        `;
      } else if (it.kind === 'gadget' || it.kind === 'flank') {
        const iconUrl = it.icon || 'assets/gadget/Drone.webp';
        geom = `
          <rect x="${cx - iconBox / 2}" y="${cy - iconBox / 2}" width="${iconBox}" height="${iconBox}" rx="${isCompact ? 4 : 6}" fill="#09090b" fill-opacity="0.9" stroke="${active ? '#ffffff' : '#e84f26'}" stroke-width="2" vector-effect="non-scaling-stroke" />
          <image href="${esc(iconUrl)}" x="${cx - iconBox * 0.38}" y="${cy - iconBox * 0.38}" width="${iconBox * 0.76}" height="${iconBox * 0.76}" />
        `;
      }

      // Position badge slightly offset if it's a gadget icon so the icon remains legible
      const bx = (it.kind === 'gadget' || it.kind === 'flank' || it.kind === 'plant') ? cx + iconBox * 0.42 : cx;
      const by = (it.kind === 'gadget' || it.kind === 'flank' || it.kind === 'plant') ? cy - iconBox * 0.42 : cy;

      const hitArea = hasLine
        ? `<line x1="${it.x1}" y1="${it.y1}" x2="${it.x2}" y2="${it.y2}" stroke="transparent" stroke-width="18" vector-effect="non-scaling-stroke" />`
        : `<circle cx="${cx}" cy="${cy}" r="${hatchR + 6}" fill="transparent" />`;

      return `
        <g class="${clickableCls}"
           onclick="event.stopPropagation(); R6App.selectPresetItem('${esc(it.id)}')"
           onmouseenter="R6App.hoverPresetItem('${esc(it.id)}')"
           onmouseleave="R6App.hoverPresetItem(null)">
          ${hitArea}
          ${geom}
          <g class="preset-badge-circle">
            <circle cx="${bx}" cy="${by}" r="${badgeR}" fill="${active ? '#ffffff' : '#e84f26'}" stroke="${active ? '#e84f26' : '#ffffff'}" stroke-width="2" vector-effect="non-scaling-stroke" />
            <text x="${bx}" y="${by + badgeFont * 0.36}" text-anchor="middle" fill="${active ? '#e84f26' : '#ffffff'}" font-family="JetBrains Mono, monospace" font-weight="700" font-size="${badgeFont}">${it.num}</text>
          </g>
        </g>
      `;
    }).join('');
  }

  // ==================== RENDERING: USER SHAPES & MARKERS ====================
  function renderShapes() {
    const group = document.getElementById('svg-shapes');
    if (!group) return;
    if (!state.presetLayers.user && state.mode === 'guide') {
      group.innerHTML = '';
      return;
    }
    const shapes = state.userShapes[floorKey()] || [];
    const all = state.currentShape ? [...shapes, state.currentShape] : shapes;

    group.innerHTML = all.map(s => {
      if (s.kind === 'renfo') {
        return `
          <line x1="${s.x1}" y1="${s.y1}" x2="${s.x2}" y2="${s.y2}" stroke="#ffffff" stroke-width="7" stroke-linecap="round" vector-effect="non-scaling-stroke" opacity="0.9" />
          <line x1="${s.x1}" y1="${s.y1}" x2="${s.x2}" y2="${s.y2}" stroke="#ef4444" stroke-width="4" stroke-linecap="round" vector-effect="non-scaling-stroke" />
        `;
      }
      if (s.kind === 'rota') {
        return `
          <line x1="${s.x1}" y1="${s.y1}" x2="${s.x2}" y2="${s.y2}" stroke="#000000" stroke-width="7" stroke-linecap="butt" vector-effect="non-scaling-stroke" opacity="0.7" />
          <line x1="${s.x1}" y1="${s.y1}" x2="${s.x2}" y2="${s.y2}" stroke="#f59e0b" stroke-width="4" stroke-dasharray="10 6" stroke-linecap="butt" vector-effect="non-scaling-stroke" />
        `;
      }
      if (s.kind === 'los') {
        return `<line x1="${s.x1}" y1="${s.y1}" x2="${s.x2}" y2="${s.y2}" stroke="#10b981" stroke-width="3.5" stroke-linecap="round" marker-end="url(#draw-arrow-green)" vector-effect="non-scaling-stroke" />`;
      }
      return `<line x1="${s.x1}" y1="${s.y1}" x2="${s.x2}" y2="${s.y2}" stroke="#38bdf8" stroke-width="3.5" stroke-linecap="round" marker-end="url(#draw-arrow-blue)" vector-effect="non-scaling-stroke" />`;
    }).join('');
  }

  function renderMarkers() {
    const layer = document.getElementById('markers-layer');
    if (!layer) return;
    if (!state.presetLayers.user && state.mode === 'guide') {
      layer.innerHTML = '';
      return;
    }
    const customMarkers = state.userMarkers[floorKey()] || [];
    layer.innerHTML = customMarkers.map((m, i) => {
      const leftPct = m.x <= 100 ? m.x : (m.x / 1600) * 100;
      const topPct = m.y <= 100 ? m.y : (m.y / 900) * 100;
      return `
        <div class="marker-badge" style="left:${leftPct.toFixed(2)}%; top:${topPct.toFixed(2)}%;" onclick="event.stopPropagation(); R6App.removeCustomMarker(${i})" title="${esc(m.label)} (clic pour supprimer)">
          <div class="w-7 h-7 rounded-md bg-zinc-950/95 border border-[#e84f26] shadow-lg flex items-center justify-center p-1">
            <img src="${esc(m.icon)}" class="w-full h-full object-contain" />
          </div>
        </div>
      `;
    }).join('');
  }

  // ==================== RENDERING: RIGHT TACTICAL PANEL ====================
  function renderPanel() {
    ['guide', 'agents', 'notes'].forEach(t => {
      const btn = document.getElementById(`ptab-${t}`);
      if (btn) {
        btn.className = `py-1.5 px-2 rounded-lg border text-xs font-semibold transition-colors ${
          state.panelTab === t ? 'tab-btn-active' : 'border-transparent text-zinc-400 hover:text-white hover:bg-white/5'
        }`;
      }
    });
    renderPanelBody();
  }

  function renderOpAvatar(op, sizeCls = 'w-9 h-9') {
    if (op.icon) {
      return `<div class="${sizeCls} rounded-lg bg-zinc-950 border border-white/15 flex items-center justify-center p-1 shrink-0"><img src="${esc(op.icon)}" alt="${esc(op.name)}" class="w-full h-full object-contain" /></div>`;
    }
    const initials = op.name.slice(0, 2).toUpperCase();
    return `<div class="${sizeCls} rounded-lg border border-white/15 flex items-center justify-center font-display text-sm font-extrabold text-white shrink-0" style="background: linear-gradient(135deg, ${op.color}33, #18181b); border-color:${op.color}66;">${esc(initials)}</div>`;
  }

  function renderPanelBody() {
    const body = document.getElementById('panel-body');
    if (!body) return;
    const map = getMap();
    const site = getSite();
    const prof = getActiveProfile();

    if (state.panelTab === 'guide') {
      if (!site) {
        body.innerHTML = `
          <div class="p-4 rounded-xl bg-zinc-900/80 border border-white/10 space-y-2.5">
            <div class="text-xs font-bold uppercase tracking-wider text-[#e84f26]">Atlas Libre · ${esc(map.name)}</div>
            <p class="text-xs text-zinc-300 leading-relaxed">Les plans 2D complets de <strong>${esc(map.name)}</strong> sont prêts pour tracer tes propres strats en mode <strong>✏️ Dessiner</strong>.</p>
            <p class="text-xs text-zinc-400">Meilleur site conseillé : <strong class="text-white">${esc(map.fallbackMeta ? map.fallbackMeta.topSiteName : 'Standard')}</strong></p>
            <div class="pt-2 flex gap-2">
              <button onclick="R6App.setPanelTab('agents')" class="px-3 py-1.5 rounded-lg bg-[#e84f26] text-white text-xs font-bold">Voir mon Top 3 Agents</button>
              <button onclick="R6App.setMode('draw')" class="px-3 py-1.5 rounded-lg bg-zinc-800 border border-white/10 text-zinc-200 text-xs font-semibold">✏️ Dessiner</button>
            </div>
          </div>
        `;
        return;
      }

      const items = getActiveSetupItems();
      const tierBadge = site.tier === 'S'
        ? 'bg-[#e84f26]/20 text-[#e84f26] border-[#e84f26]/50'
        : (site.tier === 'A' ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40' : 'bg-zinc-800 text-zinc-300 border-white/10');

      const kindPill = (kind) => {
        const mapKind = {
          renfo: ['Renfo', 'bg-red-500/20 text-red-300 border-red-500/40'],
          rota: ['Rota', 'bg-amber-500/20 text-amber-300 border-amber-500/40'],
          headhole: ['Headholes', 'bg-purple-500/20 text-purple-300 border-purple-500/40'],
          foothole: ['Footholes', 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40'],
          hatch: ['Trappe', 'bg-yellow-500/20 text-yellow-200 border-yellow-500/40'],
          hatch_atk: ['Trappe', 'bg-orange-500/20 text-orange-300 border-orange-500/40'],
          breach: ['Breach', 'bg-orange-600/20 text-orange-300 border-orange-500/40'],
          push: ['Push', 'bg-sky-500/20 text-sky-300 border-sky-500/40'],
          plant: ['Plant', 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'],
          gadget: ['Gadget', 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40']
        };
        const [lbl, cls] = mapKind[kind] || ['Info', 'bg-zinc-800 text-zinc-300 border-white/10'];
        return `<span class="px-1.5 py-0.5 rounded border text-[10px] font-semibold ${cls}">${lbl}</span>`;
      };

      const floorMap = Object.fromEntries(map.floors.map(f => [f.id, f]));

      body.innerHTML = `
        <div class="p-3 rounded-xl bg-zinc-900/90 border border-white/10 space-y-2">
          <div class="flex items-center justify-between gap-2">
            <span class="font-display text-base font-extrabold uppercase text-white">${esc(site.name)}</span>
            <span class="px-2 py-0.5 rounded border font-mono text-[10px] font-bold ${tierBadge}">Site #${site.rank} · Tier ${esc(site.tier)}</span>
          </div>
          <p class="text-xs text-zinc-300 leading-relaxed">${esc(site.summary)}</p>
          <div class="p-2 rounded-lg bg-black/40 border border-white/10 text-[11px] text-zinc-200">
            <span class="font-bold text-amber-400">⏱️ Prep :</span> ${esc(site.prepTip)}
          </div>
          <div class="p-2 rounded-lg bg-red-950/30 border border-red-500/30 text-[11px] text-red-200">
            <span class="font-bold text-red-400">⚠️ Piège :</span> ${esc(site.watchOut)}
          </div>
        </div>

        <div class="flex flex-wrap gap-1.5 text-[10px] text-zinc-400 px-1">
          <span class="flex items-center gap-1"><span class="w-3 h-1 rounded bg-red-500 inline-block"></span>Renfo</span>
          <span class="flex items-center gap-1"><span class="w-3 h-1 border-b-2 border-dashed border-amber-400 inline-block"></span>Rota</span>
          <span class="flex items-center gap-1"><span class="w-3 h-1 border-b-2 border-dashed border-purple-400 inline-block"></span>Headholes</span>
          <span class="flex items-center gap-1"><span class="w-2.5 h-2.5 rounded-full border-2 border-yellow-400 inline-block"></span>Trappe</span>
        </div>

        <div class="space-y-2">
          <div class="flex items-center justify-between px-1">
            <span class="text-[11px] font-bold uppercase tracking-wider text-zinc-400">${state.side === 'def' ? 'Plan Défense' : 'Plan Attaque'} (${items.length} points)</span>
            <span class="text-[10px] text-zinc-500">Clic = localiser sur le plan</span>
          </div>

          ${items.map(it => {
            const fl = floorMap[it.floorId];
            const isOtherFloor = it.floorId !== state.floorId;
            const active = state.selectedItemId === it.id;
            return `
              <button onclick="R6App.selectPresetItem('${esc(it.id)}', true)"
                onmouseenter="R6App.hoverPresetItem('${esc(it.id)}')"
                onmouseleave="R6App.hoverPresetItem(null)"
                class="w-full text-left p-2.5 rounded-xl border transition-all ${active ? 'checklist-card-active' : 'bg-zinc-900/75 border-white/10 hover:border-white/25'}">
                <div class="flex items-start gap-2.5">
                  <span class="w-6 h-6 rounded-full ${active ? 'bg-white text-[#e84f26]' : 'bg-[#e84f26] text-white'} font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">${it.num}</span>
                  <div class="min-w-0 flex-1 space-y-1">
                    <div class="flex flex-wrap items-center gap-1.5">
                      <span class="text-xs font-bold text-white leading-snug">${esc(it.title)}</span>
                    </div>
                    <div class="flex flex-wrap items-center gap-1.5">
                      ${kindPill(it.kind)}
                      <span class="px-1.5 py-0.5 rounded text-[10px] font-mono ${isOtherFloor ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' : 'bg-white/5 text-zinc-400'}">
                        ${esc(fl ? fl.label : it.floorId)}${isOtherFloor ? ' ↗' : ''}
                      </span>
                      ${it.priority === 'essentiel' ? `<span class="text-[10px] font-bold text-[#e84f26]">★ Essentiel</span>` : ''}
                    </div>
                    <p class="text-[11px] text-zinc-300 leading-relaxed">${esc(it.desc)}</p>
                  </div>
                </div>
              </button>
            `;
          }).join('')}
        </div>
      `;
    } else if (state.panelTab === 'agents') {
      const sideLabel = state.side === 'def' ? 'Défense' : 'Attaque';
      const list = state.agentScope === 'site' && site
        ? window.R6Recommender.recommendForSite(prof, map, site, state.side)
        : window.R6Recommender.recommendForMap(prof, map, state.side);
      const top3 = list.slice(0, 3);
      const others = list.slice(3, 6);
      const squad = window.R6Recommender.recommendSquad(state.profiles, map, site, state.side);

      const badgeStyle = tone => {
        if (tone === 'emerald') return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40';
        if (tone === 'orange') return 'bg-[#e84f26]/20 text-[#e84f26] border-[#e84f26]/40';
        if (tone === 'sky') return 'bg-sky-500/20 text-sky-300 border-sky-500/40';
        if (tone === 'amber') return 'bg-amber-500/20 text-amber-300 border-amber-500/40';
        return 'bg-zinc-800 text-zinc-300 border-white/10';
      };

      body.innerHTML = `
        <div class="p-3 rounded-xl bg-zinc-900/90 border border-white/10 space-y-2">
          <div class="flex items-center justify-between gap-2">
            <div>
              <div class="text-[10px] font-bold uppercase tracking-wider text-[#e84f26]">Top 3 pour ${esc(prof.name)}</div>
              <div class="text-xs font-bold text-white">${esc(map.name)} · ${state.agentScope === 'site' && site ? esc(site.shortName) : 'Toute la map'} (${sideLabel})</div>
            </div>
            <div class="flex bg-black/50 border border-white/10 rounded-lg p-0.5 text-[11px]">
              <button onclick="R6App.setAgentScope('site')" class="px-2 py-0.5 rounded font-semibold ${state.agentScope === 'site' ? 'bg-[#e84f26] text-white' : 'text-zinc-400'}">Ce site</button>
              <button onclick="R6App.setAgentScope('map')" class="px-2 py-0.5 rounded font-semibold ${state.agentScope === 'map' ? 'bg-[#e84f26] text-white' : 'text-zinc-400'}">Toute la map</button>
            </div>
          </div>
        </div>

        <div class="space-y-2.5">
          ${top3.map((rec, i) => `
            <div class="p-3 rounded-xl border ${i === 0 ? 'bg-gradient-to-br from-[#e84f26]/15 to-zinc-900/90 border-[#e84f26]/60' : 'bg-zinc-900/80 border-white/10'} space-y-2">
              <div class="flex items-center justify-between gap-2">
                <div class="flex items-center gap-2.5 min-w-0">
                  <span class="font-display text-lg font-extrabold ${i === 0 ? 'text-[#e84f26]' : 'text-zinc-400'} w-5">#${i + 1}</span>
                  ${renderOpAvatar(rec.op, 'w-10 h-10')}
                  <div class="min-w-0">
                    <div class="flex items-center gap-2">
                      <span class="font-display text-base font-extrabold uppercase text-white">${esc(rec.op.name)}</span>
                      <span class="text-[10px] text-zinc-400 uppercase font-semibold">${esc(rec.roleTag)}</span>
                    </div>
                    ${rec.playerStats ? `<div class="font-mono text-[11px] text-emerald-400 font-semibold">${esc(rec.playerStats)}</div>` : `<div class="text-[11px] text-zinc-500">Stats perso non renseignées</div>`}
                  </div>
                </div>
                <div class="text-right shrink-0">
                  <div class="font-mono text-sm font-extrabold ${i === 0 ? 'text-[#e84f26]' : 'text-white'}">${rec.score}%</div>
                  <div class="text-[9px] uppercase tracking-wider text-zinc-500">Match</div>
                </div>
              </div>

              <div class="flex flex-wrap gap-1">
                ${rec.badges.map(b => `<span class="px-1.5 py-0.5 rounded border text-[10px] font-semibold ${badgeStyle(b.tone)}">${esc(b.label)}</span>`).join('')}
                ${rec.playerNote ? `<span class="px-1.5 py-0.5 rounded bg-black/50 border border-white/10 text-[10px] text-zinc-300">${esc(rec.playerNote)}</span>` : ''}
              </div>

              <p class="text-[11px] text-zinc-200 leading-relaxed">${esc(rec.reason)}</p>
              <div class="p-2 rounded-lg bg-black/45 border border-white/10 text-[11px] text-zinc-300">
                <span class="font-bold text-[#e84f26]">Ta mission :</span> ${esc(rec.mission)}
              </div>
            </div>
          `).join('')}
        </div>

        <div class="p-3 rounded-xl bg-zinc-900/70 border border-white/10 space-y-2">
          <div class="text-[11px] font-bold uppercase tracking-wider text-zinc-400">Alternatives solides</div>
          <div class="grid grid-cols-3 gap-1.5">
            ${others.map(rec => `
              <div class="p-2 rounded-lg bg-black/40 border border-white/10 flex flex-col items-center text-center gap-1">
                ${renderOpAvatar(rec.op, 'w-7 h-7')}
                <span class="text-[11px] font-bold text-white truncate w-full">${esc(rec.op.name)}</span>
                <span class="font-mono text-[10px] text-zinc-400">${rec.score}%</span>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="p-3 rounded-xl bg-zinc-900/90 border border-white/10 space-y-2">
          <div class="flex items-center justify-between">
            <span class="text-[11px] font-bold uppercase tracking-wider text-sky-400">Compo Squad (Sans doublon)</span>
            <button onclick="R6App.setView('profiles')" class="text-[10px] text-zinc-400 hover:text-white underline">Éditer potes</button>
          </div>
          <div class="space-y-1.5">
            ${squad.map(({ profile: p, pick }) => `
              <div class="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-black/45 border border-white/10">
                <div class="min-w-0">
                  <div class="text-xs font-bold text-white truncate">${esc(p.name)}</div>
                  <div class="text-[10px] text-zinc-500 truncate">${esc(p.rolePref || 'Flex')}</div>
                </div>
                ${pick ? `
                  <div class="flex items-center gap-2 shrink-0">
                    ${renderOpAvatar(pick.op, 'w-6 h-6')}
                    <div class="text-right">
                      <div class="text-xs font-bold text-[#e84f26]">${esc(pick.op.name)}</div>
                      <div class="font-mono text-[10px] text-zinc-400">${pick.score}%</div>
                    </div>
                  </div>
                ` : ''}
              </div>
            `).join('')}
          </div>
        </div>
      `;
    } else {
      const noteKey = `${map.id}:${site ? site.id : 'map'}`;
      const noteVal = state.siteNotes[noteKey] || '';
      body.innerHTML = `
        <div class="p-3 rounded-xl bg-zinc-900/90 border border-white/10 space-y-2.5">
          <div class="text-xs font-bold uppercase tracking-wider text-[#e84f26]">Partager ce site sur Discord</div>
          <p class="text-[11px] text-zinc-400">Envoie le lien direct à tes potes pour qu’ils tombent pile sur <strong>${esc(map.name)}${site ? ` · ${esc(site.shortName)}` : ''}</strong>.</p>
          <button id="btn-copy-link" onclick="R6App.copyShareLink()" class="w-full py-2 rounded-lg bg-[#e84f26] hover:bg-[#d6421b] text-white text-xs font-bold transition-colors">
            🔗 Copier le lien du site
          </button>
        </div>

        <div class="p-3 rounded-xl bg-zinc-900/90 border border-white/10 space-y-2">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold uppercase tracking-wider text-white">Notes de Squad (${esc(site ? site.shortName : map.name)})</span>
            <span class="text-[10px] text-emerald-400">Auto-save</span>
          </div>
          <textarea rows="5" oninput="R6App.saveSiteNote(this.value)" placeholder="Ex: KanOoO joue Kaid sur trappe Open, Pote #1 hold Server Stairs avec Azami..."
            class="w-full rounded-lg bg-black/60 border border-white/15 p-2.5 text-xs text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-[#e84f26] resize-y">${esc(noteVal)}</textarea>
        </div>

        <div class="p-3 rounded-xl bg-zinc-900/90 border border-white/10 space-y-2">
          <div class="text-xs font-bold uppercase tracking-wider text-zinc-300">Sauvegarde complète (Profils + Dessins)</div>
          <div class="flex gap-2">
            <button onclick="R6App.exportJson()" class="flex-1 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 border border-white/10 text-xs font-semibold text-zinc-200">⬇ Exporter JSON</button>
            <label class="flex-1 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 border border-white/10 text-xs font-semibold text-zinc-200 text-center cursor-pointer">
              ⬆ Importer JSON
              <input type="file" accept=".json" class="hidden" onchange="R6App.importJson(this.files[0]); this.value='';" />
            </label>
          </div>
        </div>
      `;
    }
  }

  // ==================== VIEW 2: ALL MAPS GRID ====================
  function setMapsFilter(f) {
    state.mapsFilter = f;
    renderMapsView();
  }

  function renderMapsView() {
    const q = (document.getElementById('maps-view-search')?.value || '').trim().toLowerCase();
    const prof = getActiveProfile();

    const fAll = document.getElementById('mv-filter-all');
    const fGuided = document.getElementById('mv-filter-guided');
    if (fAll && fGuided) {
      fAll.className = `px-2.5 py-1 rounded-md font-semibold ${state.mapsFilter === 'all' ? 'bg-[#e84f26] text-white' : 'text-zinc-400 hover:text-white'}`;
      fGuided.className = `px-2.5 py-1 rounded-md font-semibold ${state.mapsFilter === 'guided' ? 'bg-[#e84f26] text-white' : 'text-zinc-400 hover:text-white'}`;
    }

    const sDef = document.getElementById('mv-side-def');
    const sAtk = document.getElementById('mv-side-atk');
    if (sDef && sAtk) {
      sDef.className = `px-2.5 py-1 rounded-md font-semibold ${state.side === 'def' ? 'bg-sky-600 text-white' : 'text-zinc-400'}`;
      sAtk.className = `px-2.5 py-1 rounded-md font-semibold ${state.side === 'atk' ? 'bg-[#e84f26] text-white' : 'text-zinc-400'}`;
    }

    const maps = window.R6_MAPS.filter(m => {
      if (state.mapsFilter === 'guided' && !m.rankedPool) return false;
      if (q && !m.name.toLowerCase().includes(q)) return false;
      return true;
    });

    const grid = document.getElementById('maps-grid');
    if (!grid) return;

    grid.innerHTML = maps.map(m => {
      const setup = getSetup(m.id);
      const topSite = setup && setup.sites ? setup.sites[0] : null;
      const ms = prof && prof.mapStats && prof.mapStats[m.id];
      const top3 = window.R6Recommender.recommendForMap(prof, m, state.side).slice(0, 3);

      return `
        <div onclick="R6App.selectMap('${esc(m.id)}')" class="group cursor-pointer rounded-2xl overflow-hidden bg-[#121218] border border-white/10 hover:border-[#e84f26]/70 transition-all flex flex-col">
          <div class="h-36 w-full relative overflow-hidden bg-black">
            <img src="${esc(m.floors[0].img)}" alt="${esc(m.name)}" class="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-300" />
            <div class="absolute inset-0 bg-gradient-to-t from-[#121218] via-black/25 to-transparent"></div>
            <div class="absolute top-2.5 left-2.5 flex items-center gap-1.5">
              ${m.hasGuide
                ? `<span class="px-2 py-0.5 rounded bg-[#e84f26] text-white text-[10px] font-bold uppercase tracking-wider shadow">Guide Complet · 4 Sites</span>`
                : `<span class="px-2 py-0.5 rounded bg-black/75 border border-white/15 text-zinc-300 text-[10px] font-semibold">Atlas Libre</span>`}
            </div>
            ${ms && (ms.def || ms.atk) ? `
              <div class="absolute top-2.5 right-2.5 px-2 py-0.5 rounded bg-black/80 border border-white/10 font-mono text-[10px]">
                <span class="text-emerald-400">D ${esc(ms.def || '—')}</span> · <span class="text-amber-400">A ${esc(ms.atk || '—')}</span>
              </div>
            ` : ''}
            <div class="absolute bottom-2.5 left-3 right-3 flex items-end justify-between">
              <h2 class="font-display text-2xl font-extrabold uppercase text-white leading-none">${esc(m.name)}</h2>
              <span class="text-[11px] font-mono text-zinc-300">${m.floors.length} étages</span>
            </div>
          </div>

          <div class="p-3.5 space-y-2.5 flex-1 flex flex-col justify-between">
            <div class="text-xs text-zinc-300">
              <span class="text-[10px] font-bold uppercase tracking-wider text-zinc-500">Top Site #1 : </span>
              <span class="font-semibold text-white">${esc(topSite ? topSite.shortName : (m.fallbackMeta ? m.fallbackMeta.topSiteName : '—'))}</span>
            </div>

            <div class="space-y-1">
              <div class="text-[10px] font-bold uppercase tracking-wider text-[#e84f26]">Top 3 ${state.side === 'def' ? 'Défense' : 'Attaque'} (${esc(prof.name)})</div>
              <div class="grid grid-cols-3 gap-1.5">
                ${top3.map((rec, i) => `
                  <div class="px-2 py-1.5 rounded-lg bg-black/45 border border-white/10 flex items-center gap-1.5 min-w-0">
                    ${renderOpAvatar(rec.op, 'w-5 h-5')}
                    <div class="min-w-0">
                      <div class="text-[11px] font-bold text-white truncate">${i + 1}. ${esc(rec.op.name)}</div>
                      <div class="font-mono text-[9px] text-emerald-400">${rec.score}%</div>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  // ==================== VIEW 3: PROFILES & STATS MANAGER ====================
  function openNewProfilePrompt() {
    state.showNewProfileForm = true;
    renderProfilesView();
  }

  function createProfile() {
    const nameEl = document.getElementById('new-prof-name');
    const roleEl = document.getElementById('new-prof-role');
    const name = (nameEl && nameEl.value.trim()) || '';
    if (!name) return;
    const id = 'prof_' + Date.now().toString(36);
    state.profiles.push({
      id,
      name,
      rolePref: (roleEl && roleEl.value.trim()) || 'Flex',
      isDefault: false,
      ops: {},
      mapStats: {}
    });
    state.activeProfileId = id;
    state.showNewProfileForm = false;
    saveStorage();
    renderHeaderProfile();
    renderProfilesView();
  }

  function duplicateProfile() {
    const cur = getActiveProfile();
    const copy = clone(cur);
    copy.id = 'prof_' + Date.now().toString(36);
    copy.name = `${cur.name} (Copie)`;
    copy.isDefault = false;
    state.profiles.push(copy);
    state.activeProfileId = copy.id;
    saveStorage();
    renderHeaderProfile();
    renderProfilesView();
  }

  function deleteProfile(id) {
    if (state.profiles.length <= 1) {
      alert('Tu dois garder au moins 1 profil.');
      return;
    }
    state.profiles = state.profiles.filter(p => p.id !== id);
    if (state.activeProfileId === id) {
      state.activeProfileId = state.profiles[0].id;
    }
    saveStorage();
    renderHeaderProfile();
    renderProfilesView();
  }

  function updateProfileField(field, val) {
    const p = getActiveProfile();
    if (!p) return;
    p[field] = val;
    saveStorage();
    renderHeaderProfile();
  }

  function setProfOpSide(side) {
    state.profOpSide = side;
    renderProfilesView();
  }

  function setProfOpSearch(q) {
    state.profOpSearch = q;
    renderProfilesView();
  }

  function setProfOpOnlyMine(flag) {
    state.profOpOnlyMine = flag;
    renderProfilesView();
  }

  function cycleOpAffinity(opId) {
    const p = getActiveProfile();
    if (!p) return;
    p.ops = p.ops || {};
    const cur = p.ops[opId] || { affinity: null, kd: null, wr: null, hs: null, note: '' };
    const next = cur.affinity === 'main' ? 'comfort' : (cur.affinity === 'comfort' ? null : 'main');
    if (next === null && cur.kd == null && cur.wr == null && cur.hs == null && !cur.note) {
      delete p.ops[opId];
    } else {
      p.ops[opId] = { ...cur, affinity: next };
    }
    saveStorage();
    renderProfilesView();
  }

  function updateOpStat(opId, key, val) {
    const p = getActiveProfile();
    if (!p) return;
    p.ops = p.ops || {};
    const cur = p.ops[opId] || { affinity: 'comfort', kd: null, wr: null, hs: null, note: '' };
    if (key === 'note') {
      cur.note = val;
    } else {
      const num = val === '' ? null : parseFloat(val);
      cur[key] = Number.isNaN(num) ? null : num;
      if (cur[key] != null && !cur.affinity) cur.affinity = 'comfort';
    }
    p.ops[opId] = cur;
    saveStorage();
  }

  function updateMapStat(mapId, side, val) {
    const p = getActiveProfile();
    if (!p) return;
    p.mapStats = p.mapStats || {};
    p.mapStats[mapId] = p.mapStats[mapId] || { def: '', atk: '' };
    p.mapStats[mapId][side] = val.trim();
    saveStorage();
  }

  function exportProfileJson() {
    const p = getActiveProfile();
    const blob = new Blob([JSON.stringify(p, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `r6-profil-${p.name.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function importProfileJson(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (!parsed || !parsed.name) throw new Error('bad');
        parsed.id = 'prof_' + Date.now().toString(36);
        state.profiles.push(parsed);
        state.activeProfileId = parsed.id;
        saveStorage();
        renderHeaderProfile();
        renderProfilesView();
      } catch (_) {
        alert('Fichier profil JSON invalide.');
      }
    };
    reader.readAsText(file);
  }

  function renderProfilesView() {
    const container = document.getElementById('profiles-container');
    if (!container) return;
    const p = getActiveProfile();

    const opsList = window.R6_OPERATORS.filter(op => {
      if (op.side !== state.profOpSide) return false;
      if (state.profOpSearch && !op.name.toLowerCase().includes(state.profOpSearch.trim().toLowerCase())) return false;
      if (state.profOpOnlyMine && !(p.ops && p.ops[op.id] && p.ops[op.id].affinity)) return false;
      return true;
    });

    const guidedMaps = window.R6_MAPS.filter(m => m.hasGuide);

    container.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <h1 class="font-display text-2xl font-extrabold uppercase text-white">Profils & Statistiques Agents</h1>
          <p class="text-xs text-zinc-400">Crée un profil pour toi et chacun de tes potes : le site calcule automatiquement votre Top 3 agents par map et par bomb site.</p>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <button onclick="R6App.openNewProfilePrompt()" class="px-3 py-1.5 rounded-lg bg-[#e84f26] hover:bg-[#d6421b] text-white text-xs font-bold">+ Ajouter un pote</button>
          <button onclick="R6App.exportProfileJson()" class="px-3 py-1.5 rounded-lg bg-zinc-900 border border-white/10 hover:bg-zinc-800 text-xs font-semibold text-zinc-200">⬇ Exporter profil</button>
          <label class="px-3 py-1.5 rounded-lg bg-zinc-900 border border-white/10 hover:bg-zinc-800 text-xs font-semibold text-zinc-200 cursor-pointer">
            ⬆ Importer profil
            <input type="file" accept=".json" class="hidden" onchange="R6App.importProfileJson(this.files[0]); this.value='';" />
          </label>
        </div>
      </div>

      ${state.showNewProfileForm ? `
        <div class="p-4 rounded-xl bg-[#16161f] border border-[#e84f26]/60 flex flex-wrap items-end gap-3">
          <div class="flex-1 min-w-[180px]">
            <label class="block text-[10px] uppercase font-bold text-zinc-400 mb-1">Pseudo du joueur</label>
            <input id="new-prof-name" type="text" placeholder="Ex: Sungame" class="w-full px-3 py-1.5 rounded-lg bg-black/60 border border-white/15 text-xs text-white focus:outline-none focus:border-[#e84f26]" />
          </div>
          <div class="flex-1 min-w-[180px]">
            <label class="block text-[10px] uppercase font-bold text-zinc-400 mb-1">Rôle préféré</label>
            <input id="new-prof-role" type="text" placeholder="Ex: Entry / Roamer / Support" class="w-full px-3 py-1.5 rounded-lg bg-black/60 border border-white/15 text-xs text-white focus:outline-none focus:border-[#e84f26]" />
          </div>
          <div class="flex gap-2">
            <button onclick="R6App.createProfile()" class="px-4 py-1.5 rounded-lg bg-[#e84f26] text-white text-xs font-bold">Créer</button>
            <button onclick="R6App.stateShowNew(false)" class="px-3 py-1.5 rounded-lg bg-zinc-800 text-zinc-300 text-xs">Annuler</button>
          </div>
        </div>
      ` : ''}

      <!-- PROFILE PILLS -->
      <div class="flex flex-wrap items-center gap-2">
        ${state.profiles.map(prof => `
          <button onclick="R6App.selectProfile('${esc(prof.id)}')"
            class="px-3 py-1.5 rounded-xl border text-xs font-bold transition-all ${
              prof.id === p.id
                ? 'bg-[#e84f26]/20 border-[#e84f26] text-white'
                : 'bg-zinc-900 border-white/10 text-zinc-400 hover:text-white'
            }">
            👤 ${esc(prof.name)}
          </button>
        `).join('')}
      </div>

      <!-- PROFILE HEADER CARD -->
      <div class="p-4 rounded-2xl bg-[#121218] border border-white/10 grid grid-cols-1 md:grid-cols-3 gap-3 items-end">
        <div>
          <label class="block text-[10px] uppercase font-bold text-zinc-400 mb-1">Pseudo</label>
          <input type="text" value="${esc(p.name)}" oninput="R6App.updateProfileField('name', this.value)"
            class="w-full px-3 py-1.5 rounded-lg bg-black/50 border border-white/15 text-xs font-bold text-white focus:outline-none focus:border-[#e84f26]" />
        </div>
        <div>
          <label class="block text-[10px] uppercase font-bold text-zinc-400 mb-1">Style / Rôle préféré</label>
          <input type="text" value="${esc(p.rolePref || '')}" oninput="R6App.updateProfileField('rolePref', this.value)"
            class="w-full px-3 py-1.5 rounded-lg bg-black/50 border border-white/15 text-xs text-zinc-200 focus:outline-none focus:border-[#e84f26]" />
        </div>
        <div class="flex gap-2 justify-end">
          <button onclick="R6App.duplicateProfile()" class="px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 border border-white/10 text-xs font-semibold text-zinc-200">Dupliquer</button>
          ${state.profiles.length > 1 ? `<button onclick="R6App.deleteProfile('${esc(p.id)}')" class="px-3 py-1.5 rounded-lg bg-red-950/60 hover:bg-red-900/70 border border-red-500/30 text-xs font-semibold text-red-300">Supprimer</button>` : ''}
        </div>
      </div>

      <!-- LIVE TOP 3 PREVIEW ACROSS 6 MAIN MAPS -->
      <div class="p-4 rounded-2xl bg-[#121218] border border-white/10 space-y-3">
        <div class="flex items-center justify-between">
          <h2 class="font-display text-lg font-extrabold uppercase text-white">Aperçu : Top 3 de ${esc(p.name)} sur les 6 maps Ranked</h2>
          <span class="text-[11px] text-zinc-400">Clique une map pour ouvrir le guide</span>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          ${guidedMaps.map(m => {
            const topDef = window.R6Recommender.recommendForMap(p, m, 'def').slice(0, 3);
            const topAtk = window.R6Recommender.recommendForMap(p, m, 'atk').slice(0, 3);
            return `
              <div onclick="R6App.selectMap('${esc(m.id)}')" class="cursor-pointer p-3 rounded-xl bg-black/45 border border-white/10 hover:border-[#e84f26]/60 transition-colors space-y-1.5">
                <div class="font-display text-base font-extrabold uppercase text-white">${esc(m.name)}</div>
                <div class="text-[11px] text-sky-300"><span class="font-bold text-zinc-500">DEF:</span> ${topDef.map(r => esc(r.op.name)).join(' · ')}</div>
                <div class="text-[11px] text-amber-300"><span class="font-bold text-zinc-500">ATK:</span> ${topAtk.map(r => esc(r.op.name)).join(' · ')}</div>
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <!-- OPERATOR CATALOG & STATS EDITOR -->
      <div class="p-4 rounded-2xl bg-[#121218] border border-white/10 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-center gap-2">
            <h2 class="font-display text-lg font-extrabold uppercase text-white">Tes Agents & Stats</h2>
            <div class="flex bg-black/60 border border-white/10 rounded-lg p-0.5 text-xs">
              <button onclick="R6App.setProfOpSide('def')" class="px-2.5 py-1 rounded-md font-semibold ${state.profOpSide === 'def' ? 'bg-sky-600 text-white' : 'text-zinc-400'}">🛡️ Défense</button>
              <button onclick="R6App.setProfOpSide('atk')" class="px-2.5 py-1 rounded-md font-semibold ${state.profOpSide === 'atk' ? 'bg-[#e84f26] text-white' : 'text-zinc-400'}">⚔️ Attaque</button>
            </div>
          </div>
          <div class="flex items-center gap-2">
            <input type="text" value="${esc(state.profOpSearch)}" oninput="R6App.setProfOpSearch(this.value)" placeholder="Filtrer un agent..."
              class="px-2.5 py-1 rounded-lg bg-black/50 border border-white/15 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#e84f26]" />
            <button onclick="R6App.setProfOpOnlyMine(${!state.profOpOnlyMine})"
              class="px-2.5 py-1 rounded-lg border text-xs font-semibold ${state.profOpOnlyMine ? 'bg-[#e84f26]/20 border-[#e84f26] text-white' : 'bg-zinc-900 border-white/10 text-zinc-400'}">
              Mes picks uniquement
            </button>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          ${opsList.map(op => {
            const pOp = (p.ops && p.ops[op.id]) || {};
            const aff = pOp.affinity;
            const affBtn = aff === 'main'
              ? { txt: '★ Main', cls: 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300' }
              : (aff === 'comfort'
                ? { txt: '👍 Confort', cls: 'bg-sky-500/20 border-sky-500/50 text-sky-300' }
                : { txt: '+ Choisir', cls: 'bg-zinc-800 border-white/10 text-zinc-400' });

            return `
              <div class="p-2.5 rounded-xl bg-black/45 border ${aff ? 'border-white/20' : 'border-white/10 opacity-80'} space-y-2">
                <div class="flex items-center justify-between gap-2">
                  <div class="flex items-center gap-2 min-w-0">
                    ${renderOpAvatar(op, 'w-8 h-8')}
                    <div class="min-w-0">
                      <div class="text-xs font-bold text-white">${esc(op.name)}</div>
                      <div class="text-[10px] text-zinc-500 truncate">${esc(op.roles.join(', '))}</div>
                    </div>
                  </div>
                  <button onclick="R6App.cycleOpAffinity('${esc(op.id)}')" class="px-2.5 py-1 rounded-lg border text-[11px] font-bold transition-colors ${affBtn.cls}">${affBtn.txt}</button>
                </div>

                <div class="grid grid-cols-4 gap-1.5 text-[11px]">
                  <div>
                    <label class="block text-[9px] text-zinc-500 uppercase">K/D</label>
                    <input type="number" step="0.01" value="${pOp.kd != null ? pOp.kd : ''}" onchange="R6App.updateOpStat('${esc(op.id)}', 'kd', this.value)" placeholder="1.35"
                      class="w-full px-1.5 py-1 rounded bg-zinc-900 border border-white/10 font-mono text-white focus:outline-none focus:border-[#e84f26]" />
                  </div>
                  <div>
                    <label class="block text-[9px] text-zinc-500 uppercase">Win %</label>
                    <input type="number" step="0.1" value="${pOp.wr != null ? pOp.wr : ''}" onchange="R6App.updateOpStat('${esc(op.id)}', 'wr', this.value)" placeholder="58.0"
                      class="w-full px-1.5 py-1 rounded bg-zinc-900 border border-white/10 font-mono text-white focus:outline-none focus:border-[#e84f26]" />
                  </div>
                  <div>
                    <label class="block text-[9px] text-zinc-500 uppercase">HS %</label>
                    <input type="number" step="0.1" value="${pOp.hs != null ? pOp.hs : ''}" onchange="R6App.updateOpStat('${esc(op.id)}', 'hs', this.value)" placeholder="52.0"
                      class="w-full px-1.5 py-1 rounded bg-zinc-900 border border-white/10 font-mono text-white focus:outline-none focus:border-[#e84f26]" />
                  </div>
                  <div>
                    <label class="block text-[9px] text-zinc-500 uppercase">Note</label>
                    <input type="text" value="${esc(pOp.note || '')}" onchange="R6App.updateOpStat('${esc(op.id)}', 'note', this.value)" placeholder="Arme/rôle"
                      class="w-full px-1.5 py-1 rounded bg-zinc-900 border border-white/10 text-white focus:outline-none focus:border-[#e84f26]" />
                  </div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <!-- WINRATES BY MAP -->
      <div class="p-4 rounded-2xl bg-[#121218] border border-white/10 space-y-3">
        <h2 class="font-display text-lg font-extrabold uppercase text-white">Winrates par Map (${esc(p.name)})</h2>
        <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
          ${window.R6_MAPS.map(m => {
            const ms = (p.mapStats && p.mapStats[m.id]) || { def: '', atk: '' };
            return `
              <div class="p-2.5 rounded-xl bg-black/45 border border-white/10 space-y-1.5">
                <div class="text-xs font-bold text-white truncate">${esc(m.name)}</div>
                <div class="grid grid-cols-2 gap-1.5 text-[11px]">
                  <input type="text" value="${esc(ms.def || '')}" onchange="R6App.updateMapStat('${esc(m.id)}', 'def', this.value)" placeholder="DEF %"
                    class="w-full px-1.5 py-1 rounded bg-zinc-900 border border-white/10 font-mono text-emerald-300 focus:outline-none focus:border-[#e84f26]" />
                  <input type="text" value="${esc(ms.atk || '')}" onchange="R6App.updateMapStat('${esc(m.id)}', 'atk', this.value)" placeholder="ATK %"
                    class="w-full px-1.5 py-1 rounded bg-zinc-900 border border-white/10 font-mono text-amber-300 focus:outline-none focus:border-[#e84f26]" />
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  function stateShowNew(flag) {
    state.showNewProfileForm = flag;
    renderProfilesView();
  }

  // ==================== MAP SHEET NAV ====================
  function renderMapNav() {
    const q = (document.getElementById('map-search')?.value || '').trim().toLowerCase();
    const el = document.getElementById('map-nav');
    if (!el) return;
    const prof = getActiveProfile();
    const maps = window.R6_MAPS.filter(m => !q || m.name.toLowerCase().includes(q));
    el.innerHTML = maps.map(m => {
      const active = m.id === state.mapId;
      const ms = prof && prof.mapStats && prof.mapStats[m.id];
      return `
        <button onclick="R6App.selectMap('${esc(m.id)}')"
          class="shrink-0 w-40 rounded-lg overflow-hidden border text-left transition-all ${
            active
              ? 'border-[#e84f26] ring-1 ring-[#e84f26] bg-[#1a1210]'
              : 'border-white/10 bg-zinc-900/90 hover:border-white/30'
          }">
          <div class="h-20 w-full bg-black overflow-hidden relative">
            <img src="${esc(m.floors[0].img)}" alt="${esc(m.name)}" class="w-full h-full object-cover opacity-85" />
            ${m.hasGuide ? `<span class="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded bg-[#e84f26] text-[9px] font-bold uppercase text-white">Guide</span>` : ''}
            <span class="absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded bg-black/80 text-[10px] font-mono text-zinc-200">${m.floors.length} ét.</span>
          </div>
          <div class="p-2 flex items-center justify-between gap-1">
            <span class="font-display text-sm font-bold uppercase text-white truncate">${esc(m.name)}</span>
            ${ms && ms.def ? `<span class="font-mono text-[10px] text-emerald-400">${esc(ms.def)}</span>` : ''}
          </div>
        </button>
      `;
    }).join('');
  }

  // ==================== POINTER / BOARD EVENTS ====================
  function getImageCoords(evt) {
    const stage = document.getElementById('board-stage');
    const rect = stage.getBoundingClientRect();
    const x = ((evt.clientX - rect.left) / rect.width) * 1600;
    const y = ((evt.clientY - rect.top) / rect.height) * 900;
    return {
      x: +Math.max(0, Math.min(1600, x)).toFixed(1),
      y: +Math.max(0, Math.min(900, y)).toFixed(1)
    };
  }

  function bindBoardEvents() {
    const vp = document.getElementById('board-viewport');
    if (!vp) return;

    vp.addEventListener('wheel', e => {
      e.preventDefault();
      adjustZoom(e.deltaY < 0 ? 0.18 : -0.18);
    }, { passive: false });

    vp.addEventListener('mousedown', e => {
      const canPan = e.button === 1 || state.mode === 'guide' || state.tool === 'select';
      if (canPan) {
        if (e.button === 0 || e.button === 1) {
          state.isPanning = true;
          state.panStart = { x: e.clientX - state.panX, y: e.clientY - state.panY };
          updateCursor();
        }
        return;
      }

      if (e.button !== 0 || state.mode !== 'draw') return;

      if (state.tool === 'gadget') {
        const pt = getImageCoords(e);
        const g = state.selectedGadget;
        const key = floorKey();
        state.userMarkers[key] = state.userMarkers[key] || [];
        state.userMarkers[key].push({
          type: 'gadget',
          icon: g.icon,
          x: pt.x,
          y: pt.y,
          label: g.label
        });
        state.undoStack[key] = state.undoStack[key] || [];
        state.undoStack[key].push('marker');
        saveStorage();
        renderMarkers();
        return;
      }

      if (['renfo', 'rota', 'los', 'push'].includes(state.tool)) {
        state.isTracing = true;
        const pt = getImageCoords(e);
        state.currentShape = { kind: state.tool, x1: pt.x, y1: pt.y, x2: pt.x, y2: pt.y };
        renderShapes();
      }
    });

    window.addEventListener('mousemove', e => {
      if (state.isPanning) {
        state.panX = e.clientX - state.panStart.x;
        state.panY = e.clientY - state.panStart.y;
        applyTransform();
        return;
      }
      if (state.isTracing && state.currentShape) {
        const pt = getImageCoords(e);
        state.currentShape.x2 = pt.x;
        state.currentShape.y2 = pt.y;
        renderShapes();
      }
    });

    window.addEventListener('mouseup', () => {
      if (state.isPanning) {
        state.isPanning = false;
        updateCursor();
      }
      if (state.isTracing && state.currentShape) {
        const s = state.currentShape;
        const dist = Math.hypot(s.x2 - s.x1, s.y2 - s.y1);
        if (dist > 8) {
          const key = floorKey();
          state.userShapes[key] = state.userShapes[key] || [];
          state.userShapes[key].push(s);
          state.undoStack[key] = state.undoStack[key] || [];
          state.undoStack[key].push('shape');
          saveStorage();
        }
        state.currentShape = null;
        state.isTracing = false;
        renderShapes();
      }
    });

    window.addEventListener('resize', () => {
      if (state.view === 'game') {
        fitStageToViewport();
      }
    });
  }

  function renderAll() {
    renderHeaderProfile();
    renderContextStrip();
    renderFloorTabs();
    renderBoardImage();
    renderPresetShapes();
    renderShapes();
    renderMarkers();
    renderBlueprintTooltip();
    renderBottomBar();
    renderPanel();
    updateCursor();
  }

  window.R6App = {
    setView,
    selectProfile,
    openNewProfilePrompt,
    stateShowNew,
    createProfile,
    duplicateProfile,
    deleteProfile,
    updateProfileField,
    setProfOpSide,
    setProfOpSearch,
    setProfOpOnlyMine,
    cycleOpAffinity,
    updateOpStat,
    updateMapStat,
    exportProfileJson,
    importProfileJson,
    selectMap,
    selectSite,
    selectFloor,
    setSide,
    setMode,
    setPanelTab,
    setAgentScope,
    togglePanel,
    toggleTools,
    toggleMapSheet,
    setTool,
    selectGadget,
    togglePresetLayer,
    selectPresetItem,
    hoverPresetItem,
    adjustZoom,
    refocusBoard,
    resetView,
    undoLast,
    clearFloor,
    removeCustomMarker,
    saveSiteNote,
    copyShareLink,
    exportJson,
    importJson,
    setMapsFilter,
    renderMapsView,
    renderMapNav
  };

  window.addEventListener('DOMContentLoaded', () => {
    loadStorage();
    readUrlHash();
    if (!state.siteId) {
      const setup = getSetup();
      if (setup && setup.sites.length > 0) {
        state.siteId = setup.sites[0].id;
        state.floorId = setup.sites[0].primaryFloorId;
      }
    }
    bindBoardEvents();
    setView('game');
    renderAll();
    requestAnimationFrame(() => focusOnBounds(getFloor().focusBounds));
  });
})();
