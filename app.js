(() => {
  const STORAGE_KEY = 'r6_mmage_state_v1';
  const LEGACY_KEY = 'kanooo_r6_strat_board_v2';

  const KIND_LABELS = {
    renfo: 'Renforcement',
    rota: 'Rotation',
    headhole: 'Headholes',
    foothole: 'Footholes',
    hatch: 'Trappe (Défense)',
    hatch_atk: 'Trappe (Attaque)',
    breach: 'Hard Breach',
    push: 'Axe de Push',
    los: 'Ligne de vue',
    plant: 'Zone de Plant',
    gadget: 'Gadget / Position',
    flank: 'Anti-Flank'
  };

  const ROLE_LABELS = {
    anti_breach: 'Anti-Breach',
    anti_intel: 'Anti-Intel',
    anti_utility: 'Anti-Util',
    hard_breach: 'Hard Breach',
    soft_breach: 'Soft Breach',
    flank_watch: 'Anti-Flank',
    roam_clear: 'Roam Clear',
    anchor: 'Anchor',
    roamer: 'Roamer',
    denial: 'Denial',
    intel: 'Intel',
    trap: 'Trap',
    flex: 'Flex',
    entry: 'Entry',
    support: 'Support',
    plant: 'Plant',
    vertical: 'Vertical',
    shield: 'Shield'
  };

  function formatRoles(roles) {
    return (roles || []).map(r => ROLE_LABELS[r] || r).join(' · ');
  }

  function normalizeProfileOps(prof) {
    if (!prof || typeof prof !== 'object') return false;
    let changed = false;
    const ops = prof.ops || {};
    Object.keys(ops).forEach(id => {
      const pOp = ops[id];
      if (!pOp || typeof pOp !== 'object') return;
      if ((pOp.rounds == null || pOp.rounds === 0) && typeof pOp.note === 'string') {
        const m = pOp.note.match(/(?:^|\D)(\d{1,5})\s*rds?/i);
        if (m) {
          pOp.rounds = parseInt(m[1], 10);
          changed = true;
        }
      }
      if (typeof pOp.note === 'string' && /^(?:R6 Tracker|Importé|Ranked)/i.test(pOp.note.trim())) {
        pOp.note = '';
        changed = true;
      }
    });
    return changed;
  }

  const HOME_PREVIEWS = {
    oregon2f: { img: 'assets/map2d/oregon-2f.jpg', alt: 'Oregon 1er étage Kids / Dorms vierge', label: 'Ouvrir Oregon #1 (Kids)', mapId: 'oregon', siteId: 'kids-dorms' },
    oregonb1: { img: 'assets/map2d/oregon-b1.jpg', alt: 'Oregon Sous-sol Laundry / Supply vierge', label: 'Ouvrir Oregon #2 (Laundry)', mapId: 'oregon', siteId: 'laundry-supply' },
    oregon1f: { img: 'assets/map2d/oregon-1f.jpg', alt: 'Oregon RDC Kitchen / Dining vierge', label: 'Ouvrir Oregon #3 (Kitchen)', mapId: 'oregon', siteId: 'kitchen-dining' },
    bank: { img: 'assets/map/bank_b1.webp', alt: 'Bank Sous-sol vue tactique', label: 'Voir Bank (À calibrer)', mapId: 'bank', siteId: 'lockers-cctv' }
  };

  const SPOTLIGHT_MAP_IDS = ['oregon', 'bank', 'clubhouse', 'chalet', 'border', 'consulate'];

  const state = {
    view: 'home', // home | game | maps | profiles
    homePreviewId: 'oregon2f',
    mapId: 'oregon',
    siteId: null,
    floorId: '2f',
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
      callouts: true,
      bombs: true,
      renfo: true,
      rota: true,
      holes: true,
      hatch: true,
      gadget: true,
      user: true
    },

    tool: 'select',
    selectedGadget: window.R6_GADGETS[0],

    zoom: 1,
    panX: 0,
    panY: 0,
    isPanning: false,
    isTracing: false,
    panStart: { x: 0, y: 0 },
    currentShape: null,

    profiles: [],
    activeProfileId: 'kanooo',
    userMarkers: {},
    userShapes: {},
    undoStack: {},
    siteNotes: {},

    profOpSide: 'def', // all | def | atk
    profOpSort: 'rounds', // rounds | kd | wr | hs | name
    profOpSortDir: 'desc', // desc | asc
    profOpRole: 'all',
    profMinRounds: 0,
    profMapSort: 'default', // default | def | atk | matches
    profOpSearch: '',
    profOpOnlyMine: false,
    showNewProfileForm: false,

    trackerParsed: null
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

    let migrated = false;
    const defaultKan = (window.R6_DEFAULT_PROFILES || []).find(p => p.id === 'kanooo');
    state.profiles.forEach(prof => {
      if (prof.id === 'kanooo' && defaultKan && (prof.dataVersion || 0) < (defaultKan.dataVersion || 2)) {
        prof.ops = clone(defaultKan.ops);
        prof.mapStats = clone(defaultKan.mapStats);
        prof.rolePref = defaultKan.rolePref;
        prof.dataVersion = defaultKan.dataVersion || 2;
        migrated = true;
      }
      if (normalizeProfileOps(prof)) migrated = true;
    });
    if (migrated) saveStorage();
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
    if (state.view !== 'game') return;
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

  function readInitialRoute() {
    const h = (window.location.hash || '').replace(/^#/, '');
    if (!h) {
      return { initialView: 'home', importToken: null };
    }
    if (h.startsWith('import=')) {
      return { initialView: 'profiles', importToken: h.slice('import='.length) };
    }
    const params = {};
    h.split('&').forEach(pair => {
      const idx = pair.indexOf('=');
      if (idx > 0) {
        const k = decodeURIComponent(pair.slice(0, idx));
        const v = decodeURIComponent(pair.slice(idx + 1));
        params[k] = v;
      }
    });
    let hasMapRoute = false;
    if (params.map && window.R6_MAPS.some(m => m.id === params.map)) {
      state.mapId = params.map;
      hasMapRoute = true;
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
    return { initialView: hasMapRoute ? 'game' : 'home', importToken: null };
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
    ['home', 'game', 'maps', 'profiles'].forEach(v => {
      const el = document.getElementById(`view-${v}`);
      const btn = document.getElementById(`nav-${v}`);
      if (el) el.classList.toggle('hidden', v !== view);
      if (btn) {
        btn.className = `inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-semibold whitespace-nowrap ${
          v === view
            ? 'bg-[#e84f26] border-[#e84f26] text-white'
            : 'border-transparent text-zinc-300 hover:bg-white/[0.06] hover:text-white'
        }`;
      }
    });

    if (view === 'home') {
      renderHome();
      if (window.location.hash && !window.location.hash.startsWith('#import=')) {
        try { history.replaceState(null, '', window.location.pathname); } catch (_) {}
      }
    } else if (view === 'game') {
      syncUrlHash();
      renderAll();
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
    if (state.view === 'home') {
      renderHome();
    } else if (state.view === 'game') {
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
    renderContextStrip();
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
      panel.classList.add('flex', 'fixed', 'inset-y-14', 'right-0', 'shadow-2xl');
    } else {
      panel.classList.add('hidden');
      panel.classList.remove('fixed', 'inset-y-14', 'right-0', 'shadow-2xl');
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

  // ==================== HOME VIEW RENDERING ====================
  function setHomePreview(key) {
    if (!HOME_PREVIEWS[key]) return;
    state.homePreviewId = key;
    const p = HOME_PREVIEWS[key];
    const img = document.getElementById('home-preview-img');
    const lbl = document.getElementById('home-preview-label');
    if (img) {
      img.src = p.img;
      img.alt = p.alt;
    }
    if (lbl) lbl.textContent = p.label;

    document.querySelectorAll('#home-preview-tabs button').forEach(btn => {
      const isCur = btn.dataset.preview === key;
      btn.className = `px-3 py-1.5 rounded-lg border text-xs font-semibold ${
        isCur
          ? 'bg-[#f4f4f6] border-[#f4f4f6] text-[#07080a]'
          : 'bg-[#121318] border-white/[0.1] text-zinc-300 hover:border-white/25 hover:text-white'
      }`;
    });
  }

  function openFeaturedMap() {
    const p = HOME_PREVIEWS[state.homePreviewId] || HOME_PREVIEWS.oregon2f;
    selectMap(p.mapId, p.siteId);
  }

  function renderHome() {
    setHomePreview(state.homePreviewId);
    const prof = getActiveProfile();

    // Quick 14 Ranked map pills
    const q = (document.getElementById('home-map-search')?.value || '').trim().toLowerCase();
    const quickEl = document.getElementById('home-quick-maps');
    if (quickEl) {
      const filtered = window.R6_MAPS.filter(m => m.rankedPool && (!q || m.name.toLowerCase().includes(q)));
      quickEl.innerHTML = filtered.map(m => {
        const ms = prof && prof.mapStats && prof.mapStats[m.id];
        return `
          <button onclick="R6App.selectMap('${esc(m.id)}')"
            class="px-3 py-2 rounded-lg bg-[#0d0e11] hover:bg-[#151720] border ${m.calibrated ? 'border-emerald-500/40' : 'border-white/[0.09]'} hover:border-[#e84f26]/60 text-left flex items-center justify-between gap-2">
            <span class="font-display text-sm font-bold uppercase text-[#f4f4f6] truncate">${esc(m.name)}</span>
            ${m.calibrated
              ? `<span class="px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-300 font-mono text-[9px] font-bold shrink-0">OK</span>`
              : (ms && ms.def
                ? `<span class="font-mono text-[10px] text-zinc-400 shrink-0">${esc(ms.def)}</span>`
                : `<span class="font-mono text-[9px] text-zinc-500 shrink-0">WIP</span>`)}
          </button>
        `;
      }).join('');
    }

    // Spotlight 6 priority Ranked maps
    const spotEl = document.getElementById('home-spotlight');
    if (spotEl) {
      const spotMaps = SPOTLIGHT_MAP_IDS.map(id => window.R6_MAPS.find(m => m.id === id)).filter(Boolean);
      spotEl.innerHTML = spotMaps.map(m => {
        const setup = getSetup(m.id);
        const sites = (setup && setup.sites) || [];
        const topDef = window.R6Recommender.recommendForMap(prof, m, 'def').slice(0, 3);
        const previewImg = m.id === 'oregon' ? 'assets/map2d/oregon-2f.jpg' : m.floors[0].img;
        return `
          <div class="rounded-lg border ${m.calibrated ? 'border-emerald-500/40' : 'border-white/[0.09]'} bg-[#0d0e11] overflow-hidden flex flex-col">
            <div class="h-32 w-full bg-[#121318] overflow-hidden relative">
              <img src="${esc(previewImg)}" alt="${esc(m.name)}" class="w-full h-full object-cover" />
              <span class="absolute top-2 right-2 px-2 py-0.5 rounded font-mono text-[10px] font-bold ${m.calibrated ? 'bg-emerald-500/90 text-[#07080a]' : 'bg-[#07080a]/85 text-zinc-300 border border-white/15'}">
                ${m.calibrated ? 'Calibrée · Vérifiée' : 'À calibrer'}
              </span>
            </div>
            <div class="p-4 space-y-3 flex-1 flex flex-col justify-between">
              <div class="flex items-center justify-between gap-2">
                <h3 class="font-display text-xl font-extrabold uppercase text-[#f4f4f6]">${esc(m.name)}</h3>
                <span class="font-mono text-[11px] text-zinc-400">${m.floors.length} étages</span>
              </div>
              ${m.calibrated ? `
                <div class="grid grid-cols-2 gap-1.5">
                  ${sites.slice(0, 4).map(s => `
                    <button onclick="R6App.selectMap('${esc(m.id)}', '${esc(s.id)}')" class="px-2 py-1.5 rounded-lg bg-[#121318] hover:bg-[#1a1d26] border border-white/[0.09] text-left flex items-center justify-between gap-1.5 text-[11px]">
                      <span class="font-semibold text-[#f4f4f6] truncate">#${s.rank} ${esc(s.shortName)}</span>
                      <span class="font-mono text-[10px] text-[#e84f26] shrink-0">${esc(s.tier)}</span>
                    </button>
                  `).join('')}
                </div>
              ` : `
                <button onclick="R6App.selectMap('${esc(m.id)}')" class="w-full px-3 py-2 rounded-lg bg-[#121318] hover:bg-[#1a1d26] border border-white/[0.09] text-left flex items-center justify-between gap-2 text-xs text-zinc-300">
                  <span>Top Agents &amp; Dessin libre</span>
                  <i class="ph ph-arrow-right text-xs text-zinc-500" aria-hidden="true"></i>
                </button>
              `}
              <div class="pt-2 border-t border-white/[0.07] flex items-center justify-between gap-2 text-[11px] text-zinc-400">
                <span class="shrink-0">Top DEF :</span>
                <div class="flex items-center gap-1.5 min-w-0 truncate">
                  ${topDef.map(r => `<span class="inline-flex items-center gap-1 text-zinc-200 font-medium">${renderOpAvatar(r.op, 'w-4 h-4')}<span class="truncate">${esc(r.op.name)}</span></span>`).join('')}
                </div>
              </div>
            </div>
          </div>
        `;
      }).join('');
    }
  }

  // ==================== PRESET ITEM SELECTION ====================
  function getActiveSetupItems() {
    if (!getMap().calibrated) return [];
    const site = getSite();
    if (!site) return [];
    const sd = site[state.side === 'def' ? 'defense' : 'attack'];
    return (sd && sd.items) || [];
  }

  function getSiteSummaryCounts(site) {
    if (!site) return null;
    const sd = site[state.side === 'def' ? 'defense' : 'attack'];
    const items = (sd && sd.items) || [];
    if (state.side === 'def') {
      const renfos = items.filter(i => i.kind === 'renfo' || i.kind === 'hatch').reduce((a, b) => a + (b.count || 0), 0);
      const rotas = items.filter(i => i.kind === 'rota').length;
      const holes = items.filter(i => i.kind === 'headhole' || i.kind === 'foothole').length;
      const hatches = items.filter(i => i.kind === 'hatch').length;
      return { renfos, rotas, holes, hatches };
    }
    const breaches = items.filter(i => i.kind === 'breach' || i.kind === 'hatch_atk').length;
    const pushes = items.filter(i => i.kind === 'push' || i.kind === 'vertical').length;
    const gadgets = items.filter(i => i.kind === 'gadget' || i.kind === 'plant').length;
    return { breaches, pushes, gadgets };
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
    const countSuffix = item.count > 0 ? ` (${item.count}x)` : '';
    document.getElementById('tt-num').textContent = item.num;
    document.getElementById('tt-title').textContent = item.title;
    document.getElementById('tt-meta').textContent = `${KIND_LABELS[item.kind] || item.kind}${countSuffix} | ${fl ? fl.label : item.floorId}`;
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
          const orig = btn.innerHTML;
          btn.textContent = 'Lien copie dans le presse-papiers';
          setTimeout(() => { btn.innerHTML = orig; }, 1600);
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
    const site = getSite();
    const mapTitleEl = document.getElementById('current-map-title');
    if (mapTitleEl) mapTitleEl.textContent = m.name;

    const wrPill = document.getElementById('map-winrate-pill');
    const ms = prof && prof.mapStats && prof.mapStats[m.id];
    if (wrPill) {
      if (ms && (ms.def || ms.atk)) {
        wrPill.innerHTML = `<span class="text-emerald-400">DEF ${esc(ms.def || '-')}</span><span class="text-zinc-600">|</span><span class="text-amber-400">ATK ${esc(ms.atk || '-')}</span>`;
      } else {
        wrPill.innerHTML = m.calibrated
          ? `<span class="text-emerald-400">Calibrée · Vérifiée</span>`
          : `<span class="text-zinc-400">À calibrer</span>`;
      }
    }

    const setup = getSetup();
    const pillsEl = document.getElementById('site-pills');
    if (pillsEl) {
      if (setup && setup.sites && setup.sites.length > 0) {
        const floorMap = Object.fromEntries(m.floors.map(f => [f.id, f.short || f.id.toUpperCase()]));
        pillsEl.innerHTML = setup.sites.map(s => {
          const active = s.id === state.siteId;
          const flTag = floorMap[s.primaryFloorId] || '';
          return `
            <button onclick="R6App.selectSite('${esc(s.id)}')"
              class="px-2.5 py-1 rounded-lg border text-[11px] font-semibold flex items-center gap-1.5 ${
                active
                  ? 'bg-[#e84f26] border-[#e84f26] text-white'
                  : 'bg-[#121318] border-white/[0.1] text-zinc-300 hover:border-white/25 hover:text-white'
              }">
              <span class="font-mono text-[10px] ${active ? 'text-white/90' : 'text-[#e84f26]'}">#${s.rank}</span>
              <span>${esc(s.shortName)}</span>
              ${flTag ? `<span class="font-mono text-[10px] opacity-75">(${esc(flTag)})</span>` : ''}
            </button>
          `;
        }).join('');
      } else {
        pillsEl.innerHTML = `<span class="px-2.5 py-1 rounded-lg bg-[#121318] border border-white/[0.09] text-[11px] text-zinc-400">Atlas libre</span>`;
      }
    }

    const countsBadge = document.getElementById('site-counts-badge');
    if (countsBadge) {
      if (!m.calibrated) {
        countsBadge.textContent = 'Pool Ranked | À calibrer';
      } else if (site) {
        const sc = getSiteSummaryCounts(site);
        if (state.side === 'def' && sc) {
          countsBadge.textContent = `${sc.renfos}/10 Renfos | ${sc.rotas} Rotas | ${sc.holes} Lignes | ${sc.hatches} Trappes`;
        } else if (sc) {
          countsBadge.textContent = `${sc.breaches} Brèches | ${sc.pushes} Axes Push | ${sc.gadgets} Util & Plant`;
        }
      }
    }

    const defBtn = document.getElementById('side-def');
    const atkBtn = document.getElementById('side-atk');
    if (defBtn && atkBtn) {
      defBtn.className = `inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md font-semibold ${state.side === 'def' ? 'bg-sky-600 text-white' : 'text-zinc-400 hover:text-white'}`;
      atkBtn.className = `inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md font-semibold ${state.side === 'atk' ? 'bg-[#e84f26] text-white' : 'text-zinc-400 hover:text-white'}`;
    }

    const gBtn = document.getElementById('mode-guide');
    const dBtn = document.getElementById('mode-draw');
    if (gBtn && dBtn) {
      gBtn.className = `inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md font-semibold ${state.mode === 'guide' ? 'bg-white/15 text-white' : 'text-zinc-400 hover:text-white'}`;
      dBtn.className = `inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md font-semibold ${state.mode === 'draw' ? 'bg-amber-400 text-[#07080a] font-bold' : 'text-zinc-400 hover:text-white'}`;
    }
  }

  function renderFloorTabs() {
    const m = getMap();
    const f = getFloor();
    const badgeEl = document.getElementById('active-floor-badge');
    if (badgeEl) badgeEl.textContent = f.label;

    const items = getActiveSetupItems();
    const countByFloor = {};
    items.forEach(it => { countByFloor[it.floorId] = (countByFloor[it.floorId] || 0) + 1; });

    const floorsEl = document.getElementById('floor-tabs');
    if (!floorsEl) return;
    floorsEl.innerHTML = [...m.floors].reverse().map(fl => {
      const active = fl.id === state.floorId;
      const cnt = countByFloor[fl.id] || 0;
      return `
        <button onclick="R6App.selectFloor('${esc(fl.id)}')" title="${esc(fl.label)}${cnt ? ` (${cnt} actions)` : ''}"
          class="relative w-11 h-11 rounded-lg border font-display text-sm font-extrabold uppercase flex items-center justify-center ${
            active
              ? 'bg-[#e84f26] text-white border-[#e84f26]'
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
    if (!img) return;
    img.src = f.img;
    img.alt = `${getMap().name} - ${f.label}`;
  }

  function renderBottomBar() {
    const bar = document.getElementById('bottom-bar');
    if (!bar) return;

    const zoomGroup = `
      <span class="w-px h-4 bg-white/10 mx-1"></span>
      <button onclick="R6App.adjustZoom(-0.25)" aria-label="Zoom arrière" class="px-1.5 text-zinc-300 hover:text-white font-mono">-</button>
      <span id="zoom-readout" class="font-mono text-[11px] text-zinc-300 w-10 text-center">${Math.round(state.zoom * 100)}%</span>
      <button onclick="R6App.adjustZoom(0.25)" aria-label="Zoom avant" class="px-1.5 text-zinc-300 hover:text-white font-mono">+</button>
      <button onclick="R6App.refocusBoard()" title="Recadrer sur le bâtiment" class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md hover:bg-white/10 text-[11px] text-[#e84f26] font-semibold">
        <i class="ph ph-corners-in text-xs" aria-hidden="true"></i>
        <span>Recadrer</span>
      </button>
      <button onclick="R6App.resetView()" title="Vue complète 100%" class="px-1.5 text-[11px] text-zinc-400 hover:text-white">100%</button>
    `;

    if (state.mode === 'guide') {
      const L = state.presetLayers;
      const chip = (key, label, dotCol) => `
        <button onclick="R6App.togglePresetLayer('${key}')"
          class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-[11px] font-semibold ${L[key] ? 'layer-chip-on' : 'layer-chip-off'}">
          <span class="w-2 h-2 rounded-full inline-block" style="background:${dotCol};"></span>
          <span>${label}</span>
        </button>
      `;
      bar.innerHTML = `
        <div class="hud-glass rounded-lg px-2.5 py-1.5 flex flex-wrap items-center justify-center gap-1 text-xs shadow-2xl">
          ${chip('callouts', 'Callouts', '#d4d4d8')}
          ${chip('bombs', 'Bombes A/B', '#e84f26')}
          ${chip('renfo', 'Renfos', '#38bdf8')}
          ${chip('rota', 'Rotas', '#f59e0b')}
          ${chip('holes', 'Lignes', '#22c55e')}
          ${chip('hatch', 'Trappes', '#a855f7')}
          ${chip('gadget', 'Gadgets', '#fb7185')}
          ${chip('user', 'Perso', '#94a3b8')}
          ${zoomGroup}
        </div>
      `;
    } else {
      const tBtn = (id, iconCls, label) => `
        <button onclick="R6App.setTool('${id}')"
          class="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border text-[11px] font-semibold ${state.tool === id ? 'tool-active' : 'bg-[#121318] border-white/10 text-zinc-300 hover:bg-zinc-800'}">
          <i class="ph ${iconCls} text-xs" aria-hidden="true"></i>
          <span>${label}</span>
        </button>
      `;
      bar.innerHTML = `
        <div class="hud-glass rounded-lg px-3 py-1.5 flex flex-wrap items-center justify-center gap-1.5 text-xs shadow-2xl">
          ${tBtn('select', 'ph-hand', 'Bouger')}
          ${tBtn('renfo', 'ph-wall', 'Renfo')}
          ${tBtn('rota', 'ph-arrows-left-right', 'Rota')}
          ${tBtn('los', 'ph-eye', 'Ligne')}
          ${tBtn('push', 'ph-arrow-up-right', 'Push')}
          <button onclick="R6App.toggleTools()" class="px-2.5 py-1 rounded-md border text-[11px] font-semibold flex items-center gap-1.5 ${state.tool === 'gadget' ? 'tool-active' : 'bg-[#121318] border-white/10 text-zinc-200 hover:bg-zinc-800'}">
            <img src="${esc(state.selectedGadget.icon)}" alt="" class="w-3.5 h-3.5 object-contain" />
            <span>Gadgets</span>
            <i class="ph ph-caret-down text-[10px]" aria-hidden="true"></i>
          </button>
          <span class="w-px h-4 bg-white/10 mx-1"></span>
          <button onclick="R6App.undoLast()" class="inline-flex items-center gap-1 px-2 py-1 rounded hover:bg-white/10 text-zinc-200 text-[11px]">
            <i class="ph ph-arrow-u-up-left text-xs" aria-hidden="true"></i>
            <span>Annuler</span>
          </button>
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
                class="flex flex-col items-center gap-0.5 p-1.5 rounded-lg border text-[10px] ${active ? 'tool-active' : 'bg-[#121318] border-white/10 text-zinc-300 hover:bg-zinc-800'}">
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
    if (it.kind === 'headhole' || it.kind === 'foothole' || it.kind === 'los' || it.kind === 'push' || it.kind === 'vertical') return L.holes;
    if (it.kind === 'hatch' || it.kind === 'hatch_atk') return L.hatch;
    return L.gadget;
  }

  function renderPresetShapes() {
    const group = document.getElementById('preset-shapes');
    if (!group) return;
    if (!getMap().calibrated) {
      group.innerHTML = '';
      return;
    }
    const site = getSite();
    const allItems = getActiveSetupItems().filter(it => it.floorId === state.floorId && isItemVisible(it));

    const fb = getFloor().focusBounds;
    const bw = fb ? fb.w : 1600;
    const isTiny = bw < 260;
    const isCompact = !isTiny && bw < 480;
    const badgeR = isTiny ? 5 : (isCompact ? 7 : 12);
    const badgeFont = isTiny ? 5.5 : (isCompact ? 7.5 : 12);
    const hatchR = isTiny ? 7.5 : (isCompact ? 11 : 18);
    const iconBox = isTiny ? 12 : (isCompact ? 17 : 27);
    const callFont = isTiny ? 5.2 : (isCompact ? 7 : 11);
    const bombR = isTiny ? 6.5 : (isCompact ? 9 : 14);
    const bombFont = isTiny ? 6.5 : (isCompact ? 9 : 14);

    const floorBombs = (site && site.bombs ? site.bombs : []).filter(b => b.floorId === state.floorId);
    const floorCallouts = (site && site.callouts ? site.callouts : []).filter(c => c.floorId === state.floorId);

    // 1) Room Callouts Layer (automatically nudged away if overlapping Bomb A/B badge)
    let calloutsSvg = '';
    if (state.presetLayers.callouts && floorCallouts.length > 0) {
      calloutsSvg = floorCallouts.map(c => {
        const thresh = isTiny ? 18 : 30;
        const nearBomb = state.presetLayers.bombs ? floorBombs.find(b => Math.hypot(b.x - c.x, b.y - c.y) < thresh) : null;
        const cx = c.x;
        const step = isTiny ? 11 : (isCompact ? 15 : 22);
        const cy = nearBomb ? (c.y < nearBomb.y ? c.y - step : c.y + step) : c.y;
        const approxW = Math.max(24, c.label.length * callFont * 0.62 + (isTiny ? 6 : 12));
        const approxH = callFont + (isTiny ? 4 : 8);
        return `
          <g pointer-events="none">
            <rect x="${cx - approxW / 2}" y="${cy - approxH / 2}" width="${approxW}" height="${approxH}" rx="${isTiny ? 2 : 4}"
              fill="#07080a" fill-opacity="0.82" stroke="rgba(255,255,255,0.22)" stroke-width="1" vector-effect="non-scaling-stroke" />
            <text x="${cx}" y="${cy + callFont * 0.35}" text-anchor="middle" fill="#e4e4e7"
              font-family="JetBrains Mono, monospace" font-weight="600" font-size="${callFont}">${esc(c.label)}</text>
          </g>
        `;
      }).join('');
    }

    // 2) Bombs A/B Layer
    let bombsSvg = '';
    if (state.presetLayers.bombs && floorBombs.length > 0) {
      bombsSvg = floorBombs.map(b => `
        <g pointer-events="none">
          <circle cx="${b.x}" cy="${b.y}" r="${bombR * 1.35}" fill="rgba(232,79,38,0.18)" />
          <circle cx="${b.x}" cy="${b.y}" r="${bombR}" fill="#e84f26" stroke="#ffffff" stroke-width="2" vector-effect="non-scaling-stroke" />
          <text x="${b.x}" y="${b.y + bombFont * 0.36}" text-anchor="middle" fill="#ffffff"
            font-family="Barlow Condensed, sans-serif" font-weight="800" font-size="${bombFont}">${esc(b.label)}</text>
        </g>
      `).join('');
    }

    const clickableCls = state.mode === 'guide' ? 'preset-clickable' : '';

    const itemsSvg = allItems.map(it => {
      const active = state.selectedItemId === it.id || state.hoveredItemId === it.id;
      const hasLine = it.x1 != null && it.y1 != null && it.x2 != null && it.y2 != null;
      const cx = it.x != null ? it.x : (it.x1 + it.x2) / 2;
      const cy = it.y != null ? it.y : (it.y1 + it.y2) / 2;

      let geom = '';
      let badgeFill = '#e84f26';
      let badgeTxtColor = '#ffffff';
      let badgeLabel = String(it.num);

      if (it.kind === 'renfo') {
        badgeFill = '#38bdf8';
        badgeTxtColor = '#07080a';
        if (it.count > 0) badgeLabel = `${it.count}x`;
        geom = `
          ${active ? `<line x1="${it.x1}" y1="${it.y1}" x2="${it.x2}" y2="${it.y2}" stroke="#ffffff" stroke-width="11" stroke-linecap="round" vector-effect="non-scaling-stroke" opacity="0.7" />` : ''}
          <line x1="${it.x1}" y1="${it.y1}" x2="${it.x2}" y2="${it.y2}" stroke="#07080a" stroke-width="7.5" stroke-linecap="round" vector-effect="non-scaling-stroke" opacity="0.9" />
          <line x1="${it.x1}" y1="${it.y1}" x2="${it.x2}" y2="${it.y2}" stroke="#38bdf8" stroke-width="4.5" stroke-linecap="round" vector-effect="non-scaling-stroke" />
        `;
      } else if (it.kind === 'breach') {
        badgeFill = '#ef4444';
        geom = `
          ${active ? `<line x1="${it.x1}" y1="${it.y1}" x2="${it.x2}" y2="${it.y2}" stroke="#ffffff" stroke-width="11" stroke-linecap="round" vector-effect="non-scaling-stroke" opacity="0.65" />` : ''}
          <line x1="${it.x1}" y1="${it.y1}" x2="${it.x2}" y2="${it.y2}" stroke="#07080a" stroke-width="7" stroke-linecap="round" vector-effect="non-scaling-stroke" opacity="0.88" />
          <line x1="${it.x1}" y1="${it.y1}" x2="${it.x2}" y2="${it.y2}" stroke="#ef4444" stroke-width="4.2" stroke-dasharray="10 6" stroke-linecap="butt" vector-effect="non-scaling-stroke" />
        `;
      } else if (it.kind === 'rota') {
        badgeFill = '#f59e0b';
        badgeTxtColor = '#07080a';
        badgeLabel = 'R';
        geom = `
          ${active ? `<line x1="${it.x1}" y1="${it.y1}" x2="${it.x2}" y2="${it.y2}" stroke="#ffffff" stroke-width="11" stroke-linecap="round" vector-effect="non-scaling-stroke" opacity="0.6" />` : ''}
          <line x1="${it.x1}" y1="${it.y1}" x2="${it.x2}" y2="${it.y2}" stroke="#07080a" stroke-width="7" stroke-linecap="butt" vector-effect="non-scaling-stroke" opacity="0.85" />
          <line x1="${it.x1}" y1="${it.y1}" x2="${it.x2}" y2="${it.y2}" stroke="#f59e0b" stroke-width="4.2" stroke-dasharray="9 5" stroke-linecap="butt" vector-effect="non-scaling-stroke" />
        `;
      } else if (it.kind === 'headhole' || it.kind === 'foothole') {
        badgeFill = '#22c55e';
        badgeTxtColor = '#07080a';
        badgeLabel = it.kind === 'headhole' ? 'H' : 'F';
        geom = `
          <line x1="${it.x1}" y1="${it.y1}" x2="${it.x2}" y2="${it.y2}" stroke="#07080a" stroke-width="6.5" vector-effect="non-scaling-stroke" opacity="0.82" />
          <line x1="${it.x1}" y1="${it.y1}" x2="${it.x2}" y2="${it.y2}" stroke="#22c55e" stroke-width="4" stroke-dasharray="5 4" vector-effect="non-scaling-stroke" />
        `;
      } else if (it.kind === 'push' || it.kind === 'los' || it.kind === 'vertical') {
        const isGreen = it.kind === 'los' || it.kind === 'vertical';
        const col = isGreen ? '#10b981' : '#38bdf8';
        badgeFill = col;
        badgeTxtColor = '#07080a';
        const marker = isGreen ? 'url(#preset-arrow-green)' : 'url(#preset-arrow-blue)';
        geom = `
          <line x1="${it.x1}" y1="${it.y1}" x2="${it.x2}" y2="${it.y2}" stroke="${col}" stroke-width="4" stroke-linecap="round" marker-end="${marker}" vector-effect="non-scaling-stroke" opacity="0.92" />
        `;
      } else if (it.kind === 'hatch' || it.kind === 'hatch_atk') {
        const col = '#a855f7';
        badgeFill = col;
        geom = `
          <rect x="${cx - hatchR * 0.85}" y="${cy - hatchR * 0.85}" width="${hatchR * 1.7}" height="${hatchR * 1.7}" rx="${isTiny ? 2 : 4}" fill="rgba(168,85,247,0.22)" stroke="${col}" stroke-width="3" vector-effect="non-scaling-stroke" ${active ? 'class="preset-highlight-ring"' : ''} />
          <line x1="${cx - hatchR * 0.5}" y1="${cy - hatchR * 0.5}" x2="${cx + hatchR * 0.5}" y2="${cy + hatchR * 0.5}" stroke="${col}" stroke-width="2" vector-effect="non-scaling-stroke" opacity="0.7" />
        `;
      } else if (it.kind === 'plant') {
        badgeFill = '#10b981';
        badgeTxtColor = '#07080a';
        geom = `
          <circle cx="${cx}" cy="${cy}" r="${hatchR}" fill="rgba(16,185,129,0.2)" stroke="#10b981" stroke-width="3" stroke-dasharray="5 3" vector-effect="non-scaling-stroke" ${active ? 'class="preset-highlight-ring"' : ''} />
          <image href="assets/gadget/Defuser.webp" x="${cx - iconBox * 0.45}" y="${cy - iconBox * 0.45}" width="${iconBox * 0.9}" height="${iconBox * 0.9}" />
        `;
      } else if (it.kind === 'gadget' || it.kind === 'flank') {
        badgeFill = '#fb7185';
        badgeTxtColor = '#07080a';
        const iconUrl = it.icon || 'assets/gadget/Drone.webp';
        geom = `
          <rect x="${cx - iconBox / 2}" y="${cy - iconBox / 2}" width="${iconBox}" height="${iconBox}" rx="${isCompact ? 4 : 6}" fill="#0d0e11" fill-opacity="0.94" stroke="${active ? '#ffffff' : '#fb7185'}" stroke-width="2" vector-effect="non-scaling-stroke" />
          <image href="${esc(iconUrl)}" x="${cx - iconBox * 0.38}" y="${cy - iconBox * 0.38}" width="${iconBox * 0.76}" height="${iconBox * 0.76}" />
        `;
      }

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
            <circle cx="${bx}" cy="${by}" r="${badgeR}" fill="${active ? '#ffffff' : badgeFill}" stroke="${active ? badgeFill : '#07080a'}" stroke-width="2" vector-effect="non-scaling-stroke" />
            <text x="${bx}" y="${by + badgeFont * 0.36}" text-anchor="middle" fill="${active ? '#07080a' : badgeTxtColor}" font-family="JetBrains Mono, monospace" font-weight="700" font-size="${badgeFont}">${esc(badgeLabel)}</text>
          </g>
        </g>
      `;
    }).join('');

    group.innerHTML = calloutsSvg + itemsSvg + bombsSvg;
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
          <line x1="${s.x1}" y1="${s.y1}" x2="${s.x2}" y2="${s.y2}" stroke="#07080a" stroke-width="7.5" stroke-linecap="round" vector-effect="non-scaling-stroke" opacity="0.9" />
          <line x1="${s.x1}" y1="${s.y1}" x2="${s.x2}" y2="${s.y2}" stroke="#38bdf8" stroke-width="4.5" stroke-linecap="round" vector-effect="non-scaling-stroke" />
        `;
      }
      if (s.kind === 'rota') {
        return `
          <line x1="${s.x1}" y1="${s.y1}" x2="${s.x2}" y2="${s.y2}" stroke="#07080a" stroke-width="7" stroke-linecap="butt" vector-effect="non-scaling-stroke" opacity="0.7" />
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
          <div class="w-7 h-7 rounded-md bg-[#0d0e11]/95 border border-[#e84f26] shadow-lg flex items-center justify-center p-1">
            <img src="${esc(m.icon)}" alt="${esc(m.label)}" class="w-full h-full object-contain" />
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
        btn.className = `inline-flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg border text-xs font-semibold ${
          state.panelTab === t ? 'tab-btn-active' : 'border-transparent text-zinc-400 hover:text-white hover:bg-white/5'
        }`;
      }
    });
    renderPanelBody();
  }

  function renderOpAvatar(op, sizeCls = 'w-9 h-9') {
    if (!op) return '';
    const iconSrc = op.icon || `assets/operators/${op.id}.png`;
    return `<img src="${esc(iconSrc)}" alt="${esc(op.name)}" class="${sizeCls} op-badge-img shrink-0 object-contain" loading="lazy" />`;
  }

  function renderPanelBody() {
    const body = document.getElementById('panel-body');
    if (!body) return;
    const map = getMap();
    const site = getSite();
    const prof = getActiveProfile();

    if (state.panelTab === 'guide') {
      if (!map.calibrated) {
        body.innerHTML = `
          <div class="p-4 rounded-lg bg-[#121318] border border-white/[0.12] space-y-3">
            <div class="flex items-center justify-between gap-2">
              <span class="font-display text-lg font-extrabold uppercase text-[#f4f4f6]">${esc(map.name)}</span>
              <span class="px-2 py-0.5 rounded bg-zinc-800 border border-white/10 font-mono text-[10px] font-bold text-zinc-300">À calibrer</span>
            </div>
            <p class="text-xs text-zinc-300 leading-relaxed">
              Map du pool Ranked en attente de calibration pixel par pixel. Pour tester la méthode complète (plans vierges, callouts officiels et 10/10 renfos vérifiés), ouvre <strong>Oregon</strong>.
            </p>
            <button onclick="R6App.selectMap('oregon', 'kids-dorms')" class="w-full py-2 px-3 rounded-lg bg-[#e84f26] hover:bg-[#d6421b] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5">
              <span>Ouvrir Oregon (Calibrée)</span>
              <i class="ph-bold ph-arrow-right text-xs" aria-hidden="true"></i>
            </button>
            <p class="text-[11px] text-zinc-400">
              Les onglets <strong>Agents (Top 3)</strong> et le <strong>Mode Dessin libre</strong> restent 100% utilisables sur cette map.
            </p>
          </div>
        `;
        return;
      }
      if (!site) {
        body.innerHTML = `<div class="p-4 rounded-lg bg-[#121318] border border-white/10 text-xs text-zinc-300">Aucun site sélectionné.</div>`;
        return;
      }

      const items = getActiveSetupItems();
      const sc = getSiteSummaryCounts(site);
      const tierBadge = site.tier === 'S'
        ? 'bg-[#e84f26]/20 text-[#e84f26] border-[#e84f26]/50'
        : (site.tier === 'A' ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40' : 'bg-zinc-800 text-zinc-300 border-white/10');

      const kindPill = (kind) => {
        const mapKind = {
          renfo: ['Renfo', 'bg-sky-500/15 text-sky-300 border-sky-500/40'],
          rota: ['Rota', 'bg-amber-500/15 text-amber-300 border-amber-500/40'],
          headhole: ['Headholes', 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40'],
          foothole: ['Footholes', 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40'],
          hatch: ['Trappe', 'bg-purple-500/15 text-purple-300 border-purple-500/40'],
          hatch_atk: ['Trappe', 'bg-purple-500/15 text-purple-300 border-purple-500/40'],
          breach: ['Breach', 'bg-red-500/15 text-red-300 border-red-500/40'],
          push: ['Push', 'bg-sky-500/15 text-sky-300 border-sky-500/40'],
          vertical: ['Vertical', 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40'],
          plant: ['Plant', 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40'],
          gadget: ['Gadget', 'bg-rose-500/15 text-rose-300 border-rose-500/40']
        };
        const [lbl, cls] = mapKind[kind] || ['Info', 'bg-zinc-800 text-zinc-300 border-white/10'];
        return `<span class="px-1.5 py-0.5 rounded border text-[10px] font-semibold ${cls}">${lbl}</span>`;
      };

      const floorMap = Object.fromEntries(map.floors.map(f => [f.id, f]));

      const groups = state.side === 'def' ? [
        { title: `Renforcements (${sc ? sc.renfos : 0}/10)`, filter: it => it.kind === 'renfo' },
        { title: 'Rotations & Lignes (Head / Foot)', filter: it => it.kind === 'rota' || it.kind === 'headhole' || it.kind === 'foothole' },
        { title: 'Trappes & Étages secondaires', filter: it => it.kind === 'hatch' },
        { title: 'Gadgets & Positions Clés', filter: it => !['renfo', 'rota', 'headhole', 'foothole', 'hatch'].includes(it.kind) }
      ] : [
        { title: 'Brèches & Trappes à ouvrir', filter: it => it.kind === 'breach' || it.kind === 'hatch_atk' },
        { title: 'Contrôle d’espace & Verticale', filter: it => it.kind === 'push' || it.kind === 'vertical' || it.kind === 'los' },
        { title: 'Gadgets & Plant', filter: it => !['breach', 'hatch_atk', 'push', 'vertical', 'los'].includes(it.kind) }
      ];

      const renderCard = (it) => {
        const fl = floorMap[it.floorId];
        const isOtherFloor = it.floorId !== state.floorId;
        const active = state.selectedItemId === it.id;
        const linkedOp = it.opId && window.R6Recommender ? window.R6Recommender.getOp(it.opId) : null;
        return `
          <button onclick="R6App.selectPresetItem('${esc(it.id)}', true)"
            onmouseenter="R6App.hoverPresetItem('${esc(it.id)}')"
            onmouseleave="R6App.hoverPresetItem(null)"
            class="w-full text-left p-2.5 rounded-lg border ${active ? 'checklist-card-active' : 'bg-[#121318] border-white/[0.08] hover:border-white/25'}">
            <div class="flex items-start gap-2.5">
              <span class="w-6 h-6 rounded-full ${active ? 'bg-white text-[#e84f26]' : 'bg-[#e84f26] text-white'} font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">${it.count > 0 && it.kind === 'renfo' ? `${it.count}x` : it.num}</span>
              <div class="min-w-0 flex-1 space-y-1">
                <div class="text-xs font-bold text-[#f4f4f6] leading-snug">${esc(it.title)}</div>
                <div class="flex flex-wrap items-center gap-1.5">
                  ${kindPill(it.kind)}
                  ${linkedOp ? `<span class="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#07080a] border border-white/15 text-[10px] font-semibold text-zinc-200">${renderOpAvatar(linkedOp, 'w-3.5 h-3.5')}${esc(linkedOp.name)}</span>` : ''}
                  <span class="px-1.5 py-0.5 rounded text-[10px] font-mono ${isOtherFloor ? 'bg-purple-500/20 text-purple-200 border border-purple-500/40' : 'bg-white/5 text-zinc-400'}">
                    ${isOtherFloor ? 'Voir sur ' : ''}${esc(fl ? fl.label : it.floorId)}
                  </span>
                  ${it.priority === 'essentiel' ? `<span class="text-[10px] font-bold text-[#e84f26]">Essentiel</span>` : ''}
                </div>
                <p class="text-[11px] text-zinc-300 leading-relaxed">${esc(it.desc)}</p>
              </div>
            </div>
          </button>
        `;
      };

      body.innerHTML = `
        <div class="p-3 rounded-lg bg-[#121318] border border-white/[0.09] space-y-2">
          <div class="flex items-center justify-between gap-2">
            <span class="font-display text-base font-extrabold uppercase text-[#f4f4f6]">${esc(site.name)}</span>
            <span class="px-2 py-0.5 rounded border font-mono text-[10px] font-bold ${tierBadge}">Site #${site.rank} | Tier ${esc(site.tier)}</span>
          </div>
          <p class="text-xs text-zinc-300 leading-relaxed">${esc(site.summary)}</p>
          <div class="p-2 rounded-lg bg-[#07080a] border border-white/[0.08] text-[11px] text-zinc-200">
            <span class="font-bold text-amber-400">Prep : </span>${esc(site.prepTip)}
          </div>
          <div class="p-2 rounded-lg bg-red-950/30 border border-red-500/30 text-[11px] text-red-200">
            <span class="font-bold text-red-400">Piège : </span>${esc(site.watchOut)}
          </div>
        </div>

        <div class="space-y-3">
          ${groups.map(grp => {
            const matched = items.filter(grp.filter);
            if (!matched.length) return '';
            return `
              <div class="space-y-1.5">
                <div class="flex items-center justify-between px-1 pt-1">
                  <span class="text-[11px] font-bold uppercase tracking-wider text-zinc-400">${esc(grp.title)}</span>
                  <span class="font-mono text-[10px] text-zinc-500">${matched.length}</span>
                </div>
                <div class="space-y-1.5">${matched.map(renderCard).join('')}</div>
              </div>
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
        <div class="p-3 rounded-lg bg-[#121318] border border-white/[0.09] space-y-2">
          <div class="flex items-center justify-between gap-2">
            <div>
              <div class="text-[10px] font-bold uppercase tracking-wider text-[#e84f26]">Top 3 pour ${esc(prof.name)}</div>
              <div class="text-xs font-bold text-[#f4f4f6]">${esc(map.name)} | ${state.agentScope === 'site' && site ? esc(site.shortName) : 'Toute la map'} (${sideLabel})</div>
            </div>
            <div class="flex bg-[#07080a] border border-white/10 rounded-lg p-0.5 text-[11px]">
              <button onclick="R6App.setAgentScope('site')" class="px-2 py-0.5 rounded font-semibold ${state.agentScope === 'site' ? 'bg-[#e84f26] text-white' : 'text-zinc-400'}">Ce site</button>
              <button onclick="R6App.setAgentScope('map')" class="px-2 py-0.5 rounded font-semibold ${state.agentScope === 'map' ? 'bg-[#e84f26] text-white' : 'text-zinc-400'}">Map</button>
            </div>
          </div>
        </div>

        <div class="space-y-2.5">
          ${top3.map((rec, i) => `
            <div class="p-3 rounded-lg border ${i === 0 ? 'bg-[#e84f26]/10 border-[#e84f26]/60' : 'bg-[#121318] border-white/[0.09]'} space-y-2">
              <div class="flex items-center justify-between gap-2">
                <div class="flex items-center gap-2.5 min-w-0">
                  <span class="font-display text-lg font-extrabold ${i === 0 ? 'text-[#e84f26]' : 'text-zinc-400'} w-5">#${i + 1}</span>
                  ${renderOpAvatar(rec.op, 'w-10 h-10')}
                  <div class="min-w-0">
                    <div class="flex items-center gap-2">
                      <span class="font-display text-base font-extrabold uppercase text-[#f4f4f6]">${esc(rec.op.name)}</span>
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
                ${rec.playerNote ? `<span class="px-1.5 py-0.5 rounded bg-[#07080a] border border-white/10 text-[10px] text-zinc-300">${esc(rec.playerNote)}</span>` : ''}
              </div>

              <p class="text-[11px] text-zinc-200 leading-relaxed">${esc(rec.reason)}</p>
              <div class="p-2 rounded-lg bg-[#07080a] border border-white/[0.08] text-[11px] text-zinc-300">
                <span class="font-bold text-[#e84f26]">Mission : </span>${esc(rec.mission)}
              </div>
            </div>
          `).join('')}
        </div>

        <div class="p-3 rounded-lg bg-[#121318] border border-white/[0.08] space-y-2">
          <div class="text-[11px] font-bold uppercase tracking-wider text-zinc-400">Alternatives solides</div>
          <div class="grid grid-cols-3 gap-1.5">
            ${others.map(rec => `
              <div class="p-2 rounded-lg bg-[#07080a] border border-white/[0.08] flex flex-col items-center text-center gap-1">
                ${renderOpAvatar(rec.op, 'w-7 h-7')}
                <span class="text-[11px] font-bold text-white truncate w-full">${esc(rec.op.name)}</span>
                <span class="font-mono text-[10px] text-zinc-400">${rec.score}%</span>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="p-3 rounded-lg bg-[#121318] border border-white/[0.09] space-y-2">
          <div class="flex items-center justify-between">
            <span class="text-[11px] font-bold uppercase tracking-wider text-sky-400">Compo Squad (Sans doublon)</span>
            <button onclick="R6App.setView('profiles')" class="text-[10px] text-zinc-400 hover:text-white underline">Éditer profils</button>
          </div>
          <div class="space-y-1.5">
            ${squad.map(({ profile: p, pick }) => `
              <div class="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-[#07080a] border border-white/[0.08]">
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
        <div class="p-3 rounded-lg bg-[#121318] border border-white/[0.09] space-y-2.5">
          <div class="text-xs font-bold uppercase tracking-wider text-[#e84f26]">Partager ce site sur Discord</div>
          <p class="text-[11px] text-zinc-400">Envoie le lien direct à ta squad pour ouvrir <strong>${esc(map.name)}${site ? ` (${esc(site.shortName)})` : ''}</strong>.</p>
          <button id="btn-copy-link" onclick="R6App.copyShareLink()" class="w-full py-2 rounded-lg bg-[#e84f26] hover:bg-[#d6421b] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5">
            <i class="ph ph-link-simple text-sm" aria-hidden="true"></i>
            <span>Copier le lien du site</span>
          </button>
        </div>

        <div class="p-3 rounded-lg bg-[#121318] border border-white/[0.09] space-y-2">
          <div class="flex items-center justify-between">
            <label for="site-note-input" class="text-xs font-bold uppercase tracking-wider text-white">Notes de Squad (${esc(site ? site.shortName : map.name)})</label>
            <span class="text-[10px] text-emerald-400">Auto-save</span>
          </div>
          <textarea id="site-note-input" rows="5" oninput="R6App.saveSiteNote(this.value)" placeholder="Ex: KanOoO joue Kaid sur trappe Open, un mate hold Server Stairs avec Azami..."
            class="w-full rounded-lg bg-[#07080a] border border-white/15 p-2.5 text-xs text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-[#e84f26] resize-y">${esc(noteVal)}</textarea>
        </div>

        <div class="p-3 rounded-lg bg-[#121318] border border-white/[0.09] space-y-2">
          <div class="text-xs font-bold uppercase tracking-wider text-zinc-300">Sauvegarde complète (Profils + Dessins)</div>
          <div class="flex gap-2">
            <button onclick="R6App.exportJson()" class="flex-1 py-1.5 rounded-lg bg-[#07080a] hover:bg-zinc-800 border border-white/10 text-xs font-semibold text-zinc-200 inline-flex items-center justify-center gap-1">
              <i class="ph ph-download-simple text-xs" aria-hidden="true"></i>
              <span>Exporter JSON</span>
            </button>
            <label class="flex-1 py-1.5 rounded-lg bg-[#07080a] hover:bg-zinc-800 border border-white/10 text-xs font-semibold text-zinc-200 inline-flex items-center justify-center gap-1 cursor-pointer">
              <i class="ph ph-upload-simple text-xs" aria-hidden="true"></i>
              <span>Importer JSON</span>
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
      const previewImg = m.id === 'oregon' ? 'assets/map2d/oregon-2f.jpg' : m.floors[0].img;

      return `
        <div onclick="R6App.selectMap('${esc(m.id)}')" class="group cursor-pointer rounded-lg overflow-hidden bg-[#0d0e11] border ${m.calibrated ? 'border-emerald-500/45' : 'border-white/[0.09]'} hover:border-[#e84f26]/70 flex flex-col">
          <div class="h-36 w-full relative overflow-hidden bg-[#121318]">
            <img src="${esc(previewImg)}" alt="${esc(m.name)}" class="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-300" />
          </div>

          <div class="p-4 space-y-3 flex-1 flex flex-col justify-between">
            <div class="flex items-start justify-between gap-2">
              <div>
                <h2 class="font-display text-2xl font-extrabold uppercase text-[#f4f4f6] leading-none">${esc(m.name)}</h2>
                <div class="text-xs text-zinc-400 mt-1">Top Site #1 : <span class="font-semibold text-zinc-200">${esc(topSite ? topSite.shortName : '-')}</span></div>
              </div>
              <div class="text-right shrink-0">
                ${m.calibrated
                  ? `<span class="px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 font-mono text-[10px] font-bold">Calibrée · 4 Sites</span>`
                  : `<span class="px-2 py-0.5 rounded bg-zinc-800 border border-white/10 text-zinc-300 font-mono text-[10px] font-bold">Pool Ranked · À calibrer</span>`}
                ${ms && (ms.def || ms.atk) ? `<div class="font-mono text-[10px] text-emerald-400 mt-1">D ${esc(ms.def || '-')} | A ${esc(ms.atk || '-')}</div>` : ''}
              </div>
            </div>

            <div class="space-y-1.5 pt-2 border-t border-white/[0.07]">
              <div class="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Top 3 ${state.side === 'def' ? 'Défense' : 'Attaque'} (${esc(prof.name)})</div>
              <div class="grid grid-cols-3 gap-1.5">
                ${top3.map((rec, i) => `
                  <div class="px-2 py-1.5 rounded-lg bg-[#121318] border border-white/[0.08] flex items-center gap-1.5 min-w-0">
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
    state.profOpRole = 'all';
    renderProfilesView();
  }

  function setProfOpSort(key) {
    if (state.profOpSort === key) {
      state.profOpSortDir = state.profOpSortDir === 'desc' ? 'asc' : 'desc';
    } else {
      state.profOpSort = key;
      state.profOpSortDir = key === 'name' ? 'asc' : 'desc';
    }
    renderProfilesView();
  }

  function setProfOpRole(role) {
    state.profOpRole = role || 'all';
    renderProfilesView();
  }

  function setProfMinRounds(n) {
    state.profMinRounds = Number(n) || 0;
    renderProfilesView();
  }

  function setProfMapSort(key) {
    state.profMapSort = key || 'default';
    renderProfilesView();
  }

  function copyProfileSummary() {
    const p = getActiveProfile();
    if (!p) return;
    const pOps = p.ops || {};
    const getR = st => (window.R6Recommender && window.R6Recommender.getOpRounds ? window.R6Recommender.getOpRounds(st) || 0 : (st && st.rounds) || 0);
    let totalR = 0; let kdS = 0; let kdW = 0; let wrS = 0; let wrW = 0;
    Object.values(pOps).forEach(st => {
      if (!st) return;
      const r = getR(st);
      totalR += r;
      const w = r > 0 ? r : 1;
      if (st.kd != null) { kdS += Number(st.kd) * w; kdW += w; }
      if (st.wr != null) { wrS += Number(st.wr) * w; wrW += w; }
    });
    const topSide = side => window.R6_OPERATORS
      .filter(o => o.side === side && pOps[o.id])
      .map(o => ({ o, st: pOps[o.id], r: getR(pOps[o.id]) }))
      .filter(x => x.r > 0 || x.st.kd != null || x.st.wr != null)
      .sort((a, b) => (b.r - a.r) || ((b.st.kd || 0) - (a.st.kd || 0)))
      .slice(0, 3)
      .map(x => `${x.o.name} (${x.st.kd != null ? Number(x.st.kd).toFixed(2) + ' K/D' : '-'}${x.st.wr != null ? ' / ' + Number(x.st.wr).toFixed(1) + '%' : ''}${x.r > 0 ? ' / ' + x.r + ' rds' : ''})`)
      .join(', ');
    const topMaps = window.R6_MAPS
      .map(m => ({ m, ms: p.mapStats && p.mapStats[m.id] }))
      .filter(x => x.ms && (x.ms.def || x.ms.atk))
      .slice(0, 4)
      .map(x => `${x.m.name} (DEF ${x.ms.def || '-'} / ATK ${x.ms.atk || '-'})`)
      .join(', ');
    const lines = [
      `R6 Ranked (Toutes saisons) | ${p.name}`,
      `Rounds: ${totalR || '-'} | K/D moyen: ${kdW ? (kdS / kdW).toFixed(2) : '-'} | Win%: ${wrW ? (wrS / wrW).toFixed(1) + '%' : '-'}`
    ];
    const defTxt = topSide('def');
    const atkTxt = topSide('atk');
    if (defTxt) lines.push(`Top DEF: ${defTxt}`);
    if (atkTxt) lines.push(`Top ATK: ${atkTxt}`);
    if (topMaps) lines.push(`Maps: ${topMaps}`);
    const out = lines.join('\n');
    const markCopied = () => {
      const btn = document.getElementById('btn-copy-prof-summary');
      if (!btn) return;
      const prev = btn.innerHTML;
      btn.textContent = 'Copié !';
      setTimeout(() => { if (btn) btn.innerHTML = prev; }, 1600);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(out).then(markCopied).catch(() => prompt('Copie ce résumé :', out));
    } else {
      prompt('Copie ce résumé :', out);
    }
  }

  function setProfOpSearch(q) {
    state.profOpSearch = q;
    renderProfilesView();
    const inp = document.getElementById('prof-op-search');
    if (inp) {
      inp.focus();
      const len = inp.value.length;
      inp.setSelectionRange(len, len);
    }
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
    const pOps = p.ops || {};
    const getRounds = st => {
      if (!st) return 0;
      if (window.R6Recommender && window.R6Recommender.getOpRounds) {
        return window.R6Recommender.getOpRounds(st) || 0;
      }
      return st.rounds || 0;
    };
    const isPlayedEntry = st => Boolean(st && (getRounds(st) > 0 || st.kd != null || st.wr != null || st.hs != null || st.affinity));

    // Career Ranked KPIs weighted by rounds
    let totalRounds = 0;
    let kdSum = 0;
    let kdW = 0;
    let wrSum = 0;
    let wrW = 0;
    let playedCount = 0;
    let mainCount = 0;
    Object.values(pOps).forEach(st => {
      if (!isPlayedEntry(st)) return;
      playedCount++;
      if (st.affinity === 'main') mainCount++;
      const rds = getRounds(st);
      totalRounds += rds;
      const w = rds > 0 ? rds : 1;
      if (st.kd != null && !Number.isNaN(Number(st.kd))) {
        kdSum += Number(st.kd) * w;
        kdW += w;
      }
      if (st.wr != null && !Number.isNaN(Number(st.wr))) {
        wrSum += Number(st.wr) * w;
        wrW += w;
      }
    });
    const avgKd = kdW > 0 ? (kdSum / kdW).toFixed(2) : '-';
    const avgWr = wrW > 0 ? `${(wrSum / wrW).toFixed(1)}%` : '-';

    const sideDefCount = window.R6_OPERATORS.filter(o => o.side === 'def').length;
    const sideAtkCount = window.R6_OPERATORS.filter(o => o.side === 'atk').length;

    const catalogIdx = {};
    window.R6_OPERATORS.forEach((o, i) => { catalogIdx[o.id] = i; });

    const sidePool = window.R6_OPERATORS.filter(op => state.profOpSide === 'all' || op.side === state.profOpSide);
    const availableRoles = [...new Set(sidePool.flatMap(o => o.roles || []))].sort((a, b) =>
      (ROLE_LABELS[a] || a).localeCompare(ROLE_LABELS[b] || b)
    );
    if (state.profOpRole !== 'all' && !availableRoles.includes(state.profOpRole)) {
      state.profOpRole = 'all';
    }

    const baseFiltered = sidePool.filter(op => {
      if (state.profOpRole !== 'all' && !(op.roles || []).includes(state.profOpRole)) return false;
      if (state.profOpSearch && !op.name.toLowerCase().includes(state.profOpSearch.trim().toLowerCase())) return false;
      if (state.profOpOnlyMine && !isPlayedEntry(pOps[op.id])) return false;
      return true;
    });

    const sortDir = state.profOpSortDir === 'asc' ? 1 : -1;
    const playedSideList = baseFiltered
      .filter(op => isPlayedEntry(pOps[op.id]) && (state.profMinRounds === 0 || getRounds(pOps[op.id]) >= state.profMinRounds))
      .sort((a, b) => {
        const sa = pOps[a.id] || {};
        const sb = pOps[b.id] || {};
        if (state.profOpSort === 'name') {
          return a.name.localeCompare(b.name) * sortDir;
        }
        const getVal = (st) => {
          if (state.profOpSort === 'rounds') return getRounds(st) > 0 ? getRounds(st) : null;
          const raw = st[state.profOpSort];
          return raw != null && !Number.isNaN(Number(raw)) ? Number(raw) : null;
        };
        const va = getVal(sa);
        const vb = getVal(sb);
        if (va == null && vb != null) return 1;
        if (vb == null && va != null) return -1;
        if (va != null && vb != null && va !== vb) return (va - vb) * sortDir;
        const rDiff = getRounds(sb) - getRounds(sa);
        if (rDiff !== 0) return rDiff;
        return (catalogIdx[a.id] || 0) - (catalogIdx[b.id] || 0);
      });

    const unplayedSideList = state.profMinRounds > 0
      ? []
      : baseFiltered.filter(op => !isPlayedEntry(pOps[op.id]));

    const kdColor = v => {
      if (v == null || Number.isNaN(Number(v))) return 'text-zinc-500';
      const n = Number(v);
      return n >= 1.2 ? 'text-emerald-400' : (n >= 1.0 ? 'text-[#f4f4f6]' : 'text-zinc-400');
    };
    const wrColor = v => {
      if (v == null || Number.isNaN(Number(v))) return 'text-zinc-500';
      const n = Number(v);
      return n >= 55 ? 'text-emerald-400' : (n >= 50 ? 'text-[#f4f4f6]' : 'text-amber-300');
    };
    const hsColor = v => {
      if (v == null || Number.isNaN(Number(v))) return 'text-zinc-500';
      return Number(v) >= 55 ? 'text-sky-300' : 'text-zinc-200';
    };

    const colHeadCls = key => state.profOpSort === key
      ? 'text-[9px] font-bold uppercase tracking-wider text-[#e84f26]'
      : 'text-[9px] font-semibold uppercase tracking-wider text-zinc-500';

    const renderPlayedCard = op => {
      const pOp = pOps[op.id] || {};
      const rds = getRounds(pOp);
      const aff = pOp.affinity;
      const cardBorder = aff === 'main'
        ? 'border-emerald-500/35 hover:border-emerald-400/60'
        : (aff === 'comfort' ? 'border-sky-500/30 hover:border-sky-400/55' : 'border-white/[0.1] hover:border-white/25');
      const affBadge = aff === 'main'
        ? `<span class="px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-[10px] font-bold uppercase tracking-wider shrink-0">Main</span>`
        : (aff === 'comfort'
          ? `<span class="px-2 py-0.5 rounded bg-sky-500/15 border border-sky-500/40 text-sky-300 text-[10px] font-bold uppercase tracking-wider shrink-0">Confort</span>`
          : '');
      const sideTag = state.profOpSide === 'all'
        ? `<span class="px-1.5 py-0.5 rounded text-[9px] font-mono font-bold mr-1 ${op.side === 'def' ? 'bg-sky-500/15 text-sky-300' : 'bg-[#e84f26]/15 text-[#e84f26]'}">${op.side.toUpperCase()}</span>`
        : '';
      const wrPct = pOp.wr != null && !Number.isNaN(Number(pOp.wr)) ? Math.max(0, Math.min(100, Number(pOp.wr))) : null;
      const wrBarColor = wrPct != null ? (wrPct >= 55 ? 'bg-emerald-400' : (wrPct >= 50 ? 'bg-sky-400' : 'bg-amber-400')) : 'bg-zinc-700';

      return `
        <div class="op-card-played p-3.5 rounded-lg bg-[#121318] border ${cardBorder} space-y-3">
          <div class="flex items-center justify-between gap-2.5">
            <div class="flex items-center gap-3 min-w-0">
              ${renderOpAvatar(op, 'w-12 h-12')}
              <div class="min-w-0">
                <div class="font-display text-lg font-extrabold uppercase tracking-wide text-[#f4f4f6] leading-tight truncate">${esc(op.name)}</div>
                <div class="text-[11px] text-zinc-400 truncate flex items-center">${sideTag}<span class="truncate">${esc(formatRoles(op.roles))}</span></div>
              </div>
            </div>
            ${affBadge}
          </div>

          <div class="grid grid-cols-4 divide-x divide-white/[0.07] rounded-lg bg-[#07080a]/85 border border-white/[0.06] py-2 text-center">
            <div class="px-1">
              <div class="${colHeadCls('kd')}">K/D</div>
              <div class="font-mono tabular-nums text-xs font-bold mt-0.5 ${kdColor(pOp.kd)}">${pOp.kd != null ? Number(pOp.kd).toFixed(2) : '-'}</div>
            </div>
            <div class="px-1">
              <div class="${colHeadCls('wr')}">Win %</div>
              <div class="font-mono tabular-nums text-xs font-bold mt-0.5 ${wrColor(pOp.wr)}">${pOp.wr != null ? `${Number(pOp.wr).toFixed(1)}%` : '-'}</div>
            </div>
            <div class="px-1">
              <div class="${colHeadCls('hs')}">HS %</div>
              <div class="font-mono tabular-nums text-xs font-bold mt-0.5 ${hsColor(pOp.hs)}">${pOp.hs != null ? `${Number(pOp.hs).toFixed(1)}%` : '-'}</div>
            </div>
            <div class="px-1">
              <div class="${colHeadCls('rounds')}">Rounds</div>
              <div class="font-mono tabular-nums text-xs font-bold mt-0.5 ${rds > 0 ? 'text-[#f4f4f6]' : 'text-zinc-500'}">${rds > 0 ? rds : '-'}</div>
            </div>
          </div>

          <div class="stat-bar-track">
            <div class="h-full rounded-full ${wrBarColor}" style="width: ${wrPct != null ? wrPct : 0}%"></div>
          </div>
        </div>
      `;
    };

    const renderUnplayedCard = op => `
      <div class="p-3 rounded-lg bg-[#121318]/50 border border-white/[0.06] flex items-center justify-between gap-3 opacity-60">
        <div class="flex items-center gap-2.5 min-w-0">
          ${renderOpAvatar(op, 'w-9 h-9')}
          <div class="min-w-0">
            <div class="font-display text-sm font-bold uppercase text-zinc-200 leading-tight truncate">${esc(op.name)}</div>
            <div class="text-[10px] text-zinc-500 truncate">${esc(formatRoles(op.roles))}</div>
          </div>
        </div>
        <span class="px-2 py-0.5 rounded bg-[#07080a] border border-white/[0.07] font-mono text-[10px] text-zinc-500 shrink-0">Non joué</span>
      </div>
    `;

    const guidedMaps = window.R6_MAPS.filter(m => m.hasGuide);
    const parsePct = s => {
      if (s == null || s === '') return null;
      const n = parseFloat(String(s).replace('%', '').trim());
      return Number.isNaN(n) ? null : Math.max(0, Math.min(100, n));
    };

    container.innerHTML = `
      <div class="flex flex-wrap items-end justify-between gap-3 border-b border-white/[0.09] pb-4">
        <div>
          <h1 class="font-display text-2xl sm:text-3xl font-extrabold uppercase text-[#f4f4f6]">Profils &amp; Stats Classé</h1>
          <p class="text-xs text-zinc-400">Fiche joueur en lecture seule synchronisée depuis R6 Tracker (Classé, toutes saisons).</p>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <button onclick="R6App.openTrackerModal()" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#e84f26] hover:bg-[#d6421b] text-white text-xs font-bold">
            <i class="ph-bold ph-download-simple text-xs" aria-hidden="true"></i>
            <span>Importer R6 Tracker (Classé)</span>
          </button>
          <button onclick="R6App.openNewProfilePrompt()" class="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-[#121318] border border-white/[0.12] hover:bg-zinc-800 text-xs font-semibold text-zinc-200">+ Joueur</button>
          <button onclick="R6App.exportProfileJson()" class="px-3 py-2 rounded-lg bg-[#121318] border border-white/[0.12] hover:bg-zinc-800 text-xs font-semibold text-zinc-200">Exporter</button>
          <label class="px-3 py-2 rounded-lg bg-[#121318] border border-white/[0.12] hover:bg-zinc-800 text-xs font-semibold text-zinc-200 cursor-pointer">
            Importer JSON
            <input type="file" accept=".json" class="hidden" onchange="R6App.importProfileJson(this.files[0]); this.value='';" />
          </label>
        </div>
      </div>

      ${state.showNewProfileForm ? `
        <div class="p-4 rounded-lg bg-[#121318] border border-[#e84f26]/60 flex flex-wrap items-end gap-3">
          <div class="flex-1 min-w-[180px]">
            <label for="new-prof-name" class="block text-[11px] font-semibold text-zinc-300 mb-1">Pseudo du joueur</label>
            <input id="new-prof-name" type="text" placeholder="Ex : Sungame" class="w-full px-3 py-1.5 rounded-lg bg-[#07080a] border border-white/15 text-xs text-white focus:outline-none focus:border-[#e84f26]" />
          </div>
          <div class="flex-1 min-w-[180px]">
            <label for="new-prof-role" class="block text-[11px] font-semibold text-zinc-300 mb-1">Rôle préféré</label>
            <input id="new-prof-role" type="text" placeholder="Ex : Entry / Roamer / Support" class="w-full px-3 py-1.5 rounded-lg bg-[#07080a] border border-white/15 text-xs text-white focus:outline-none focus:border-[#e84f26]" />
          </div>
          <div class="flex gap-2">
            <button onclick="R6App.createProfile()" class="px-4 py-1.5 rounded-lg bg-[#e84f26] text-white text-xs font-bold">Créer</button>
            <button onclick="R6App.stateShowNew(false)" class="px-3 py-1.5 rounded-lg bg-zinc-800 text-zinc-300 text-xs">Annuler</button>
          </div>
        </div>
      ` : ''}

      <div class="flex flex-wrap items-center gap-2">
        ${state.profiles.map(prof => `
          <button onclick="R6App.selectProfile('${esc(prof.id)}')"
            class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-bold ${
              prof.id === p.id
                ? 'bg-[#e84f26]/20 border-[#e84f26] text-white'
                : 'bg-[#121318] border-white/[0.09] text-zinc-400 hover:text-white'
            }">
            <i class="ph ph-user text-xs" aria-hidden="true"></i>
            <span>${esc(prof.name)}</span>
          </button>
        `).join('')}
      </div>

      <!-- SYNTHESE JOUEUR CLASSÉ (LECTURE SEULE) -->
      <div class="p-4 rounded-lg bg-[#0d0e11] border border-white/[0.09] space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div class="flex items-center gap-2.5">
              <h2 class="font-display text-2xl font-extrabold uppercase text-[#f4f4f6]">${esc(p.name)}</h2>
              <span class="px-2 py-0.5 rounded bg-[#e84f26]/15 border border-[#e84f26]/40 font-mono text-[10px] font-bold text-[#e84f26]">Classé</span>
            </div>
            <p class="text-xs text-zinc-400 mt-0.5">${esc(p.rolePref || 'Stats Classé · Toutes saisons')}</p>
          </div>
          <div class="flex items-center gap-2">
            <button id="btn-copy-prof-summary" onclick="R6App.copyProfileSummary()" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#121318] hover:bg-zinc-800 border border-white/10 text-xs font-semibold text-zinc-200">
              <i class="ph ph-copy text-xs text-[#e84f26]" aria-hidden="true"></i>
              <span>Copier résumé</span>
            </button>
            <button onclick="R6App.duplicateProfile()" class="px-3 py-1.5 rounded-lg bg-[#121318] hover:bg-zinc-800 border border-white/10 text-xs font-semibold text-zinc-300">Dupliquer</button>
            ${state.profiles.length > 1 ? `<button onclick="R6App.deleteProfile('${esc(p.id)}')" class="px-3 py-1.5 rounded-lg bg-red-950/60 hover:bg-red-900/70 border border-red-500/30 text-xs font-semibold text-red-300">Supprimer</button>` : ''}
          </div>
        </div>

        <div class="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
          <div class="p-3 rounded-lg bg-[#121318] border border-white/[0.08]">
            <div class="text-[10px] font-semibold uppercase tracking-wider text-zinc-400">Rounds Classé</div>
            <div class="font-mono tabular-nums text-xl font-extrabold text-[#f4f4f6] mt-1">${totalRounds > 0 ? totalRounds : '-'}</div>
          </div>
          <div class="p-3 rounded-lg bg-[#121318] border border-white/[0.08]">
            <div class="text-[10px] font-semibold uppercase tracking-wider text-zinc-400">K/D Moyen</div>
            <div class="font-mono tabular-nums text-xl font-extrabold mt-1 ${avgKd !== '-' && Number(avgKd) >= 1.2 ? 'text-emerald-400' : 'text-[#f4f4f6]'}">${avgKd}</div>
          </div>
          <div class="p-3 rounded-lg bg-[#121318] border border-white/[0.08]">
            <div class="text-[10px] font-semibold uppercase tracking-wider text-zinc-400">Win Rate Moyen</div>
            <div class="font-mono tabular-nums text-xl font-extrabold mt-1 ${avgWr !== '-' && parseFloat(avgWr) >= 55 ? 'text-emerald-400' : 'text-[#f4f4f6]'}">${avgWr}</div>
          </div>
          <div class="p-3 rounded-lg bg-[#121318] border border-white/[0.08]">
            <div class="text-[10px] font-semibold uppercase tracking-wider text-zinc-400">Agents Classé</div>
            <div class="font-mono tabular-nums text-xl font-extrabold text-[#f4f4f6] mt-1">${playedCount} <span class="text-xs font-normal text-zinc-400">(${mainCount} Mains)</span></div>
          </div>
        </div>
      </div>

      <!-- AGENTS & STATS (LECTURE SEULE) -->
      <div class="p-4 rounded-lg bg-[#0d0e11] border border-white/[0.09] space-y-3.5">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex flex-wrap items-center gap-2.5">
            <h2 class="font-display text-lg font-extrabold uppercase text-[#f4f4f6]">Agents &amp; Stats (${window.R6_OPERATORS.length})</h2>
            <div class="flex bg-[#121318] border border-white/[0.09] rounded-lg p-0.5 text-xs">
              <button onclick="R6App.setProfOpSide('all')" class="px-2.5 py-1 rounded-md font-semibold ${state.profOpSide === 'all' ? 'bg-zinc-200 text-[#07080a]' : 'text-zinc-400 hover:text-white'}">Tous (${window.R6_OPERATORS.length})</button>
              <button onclick="R6App.setProfOpSide('def')" class="px-2.5 py-1 rounded-md font-semibold ${state.profOpSide === 'def' ? 'bg-sky-600 text-white' : 'text-zinc-400 hover:text-white'}">Défense (${sideDefCount})</button>
              <button onclick="R6App.setProfOpSide('atk')" class="px-2.5 py-1 rounded-md font-semibold ${state.profOpSide === 'atk' ? 'bg-[#e84f26] text-white' : 'text-zinc-400 hover:text-white'}">Attaque (${sideAtkCount})</button>
            </div>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <label for="prof-op-search" class="sr-only">Filtrer un agent</label>
            <input id="prof-op-search" type="text" value="${esc(state.profOpSearch)}" oninput="R6App.setProfOpSearch(this.value)" placeholder="Filtrer un agent..."
              class="px-2.5 py-1.5 rounded-lg bg-[#121318] border border-white/15 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#e84f26]" />
            <button onclick="R6App.setProfOpOnlyMine(${!state.profOpOnlyMine})"
              class="px-2.5 py-1.5 rounded-lg border text-xs font-semibold ${state.profOpOnlyMine ? 'bg-[#e84f26]/20 border-[#e84f26] text-white' : 'bg-[#121318] border-white/10 text-zinc-400 hover:text-white'}">
              Mes picks uniquement
            </button>
          </div>
        </div>

        <!-- BARRE DE TRI & FILTRES PRATIQUES -->
        <div class="flex flex-wrap items-center justify-between gap-2.5 pt-2.5 border-t border-white/[0.07]">
          <div class="flex flex-wrap items-center gap-1.5">
            <span class="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 mr-1">Trier :</span>
            ${[
              { k: 'rounds', lbl: 'Rounds' },
              { k: 'kd', lbl: 'K/D' },
              { k: 'wr', lbl: 'Win %' },
              { k: 'hs', lbl: 'HS %' },
              { k: 'name', lbl: 'A-Z' }
            ].map(opt => {
              const active = state.profOpSort === opt.k;
              const dirIcon = state.profOpSortDir === 'desc' ? 'ph-arrow-down' : 'ph-arrow-up';
              return `
                <button onclick="R6App.setProfOpSort('${opt.k}')"
                  class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-xs font-semibold ${
                    active
                      ? 'bg-[#e84f26]/20 border-[#e84f26] text-white'
                      : 'bg-[#121318] border-white/[0.09] text-zinc-400 hover:text-white hover:border-white/25'
                  }">
                  <span>${opt.lbl}</span>
                  ${active ? `<i class="ph-bold ${dirIcon} text-[10px] text-[#e84f26]" aria-hidden="true"></i>` : ''}
                </button>
              `;
            }).join('')}
          </div>

          <div class="flex flex-wrap items-center gap-2">
            <div class="flex items-center gap-1">
              <span class="text-[10px] font-semibold uppercase tracking-wider text-zinc-500 mr-0.5">Min. rds</span>
              ${[0, 20, 50, 100].map(minR => `
                <button onclick="R6App.setProfMinRounds(${minR})"
                  class="px-2 py-1 rounded-lg border font-mono text-[11px] font-semibold ${
                    state.profMinRounds === minR
                      ? 'bg-zinc-200 border-zinc-200 text-[#07080a]'
                      : 'bg-[#121318] border-white/[0.09] text-zinc-400 hover:text-white'
                  }">${minR === 0 ? 'Tous' : `${minR}+`}</button>
              `).join('')}
            </div>

            <div>
              <label for="prof-op-role" class="sr-only">Filtrer par rôle</label>
              <select id="prof-op-role" onchange="R6App.setProfOpRole(this.value)"
                class="px-2.5 py-1 rounded-lg bg-[#121318] border border-white/[0.12] text-xs font-semibold text-zinc-200 focus:outline-none focus:border-[#e84f26]">
                <option value="all" ${state.profOpRole === 'all' ? 'selected' : ''}>Tous les rôles</option>
                ${availableRoles.map(r => `<option value="${esc(r)}" ${state.profOpRole === r ? 'selected' : ''}>${esc(ROLE_LABELS[r] || r)}</option>`).join('')}
              </select>
            </div>
          </div>
        </div>

        ${playedSideList.length ? `
          <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
            ${playedSideList.map(renderPlayedCard).join('')}
          </div>
        ` : `<div class="p-4 rounded-lg bg-[#121318] border border-white/[0.08] text-xs text-zinc-400">Aucun agent avec stats Classé détecté pour ce filtre. Clique sur <strong>Importer R6 Tracker (Classé)</strong> pour remplir tes agents.</div>`}

        ${unplayedSideList.length ? `
          <div class="space-y-2 pt-2 border-t border-white/[0.07]">
            <div class="text-[11px] font-bold uppercase tracking-wider text-zinc-500">Autres opérateurs (${unplayedSideList.length})</div>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2">
              ${unplayedSideList.map(renderUnplayedCard).join('')}
            </div>
          </div>
        ` : ''}
      </div>

      <!-- WINRATES PAR MAP (LECTURE SEULE) -->
      <div class="p-4 rounded-lg bg-[#0d0e11] border border-white/[0.09] space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h2 class="font-display text-lg font-extrabold uppercase text-[#f4f4f6]">Winrates par Map (${esc(p.name)})</h2>
          <div class="flex flex-wrap items-center gap-1.5">
            <span class="text-[10px] font-semibold uppercase tracking-wider text-zinc-500 mr-0.5">Trier :</span>
            ${[
              { k: 'default', lbl: 'Pool Ranked' },
              { k: 'def', lbl: 'DEF %' },
              { k: 'atk', lbl: 'ATK %' },
              { k: 'matches', lbl: 'Matchs' }
            ].map(opt => `
              <button onclick="R6App.setProfMapSort('${opt.k}')"
                class="px-2 py-1 rounded-lg border text-[11px] font-semibold ${
                  state.profMapSort === opt.k
                    ? 'bg-[#e84f26]/20 border-[#e84f26] text-white'
                    : 'bg-[#121318] border-white/[0.09] text-zinc-400 hover:text-white'
                }">${opt.lbl}</button>
            `).join('')}
          </div>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5">
          ${[...window.R6_MAPS].sort((a, b) => {
            if (state.profMapSort === 'default') return 0;
            const ma = (p.mapStats && p.mapStats[a.id]) || {};
            const mb = (p.mapStats && p.mapStats[b.id]) || {};
            const val = ms => {
              if (state.profMapSort === 'matches') return ms.matches != null ? Number(ms.matches) : null;
              return parsePct(ms[state.profMapSort]);
            };
            const va = val(ma);
            const vb = val(mb);
            if (va == null && vb != null) return 1;
            if (vb == null && va != null) return -1;
            if (va != null && vb != null && vb !== va) return vb - va;
            return 0;
          }).map(m => {
            const ms = (p.mapStats && p.mapStats[m.id]) || {};
            const defNum = parsePct(ms.def);
            const atkNum = parsePct(ms.atk);
            const hasStats = defNum != null || atkNum != null;
            return `
              <button onclick="R6App.selectMap('${esc(m.id)}')" class="text-left p-3 rounded-lg bg-[#121318] border ${m.calibrated ? 'border-emerald-500/35' : 'border-white/[0.08]'} hover:border-[#e84f26]/60 space-y-2">
                <div class="flex items-center justify-between gap-2">
                  <span class="font-display text-base font-extrabold uppercase text-white truncate">${esc(m.name)}</span>
                  ${m.calibrated
                    ? `<span class="px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-300 font-mono text-[9px] font-bold shrink-0">Calibrée</span>`
                    : (ms.matches ? `<span class="font-mono text-[10px] text-zinc-400 shrink-0">${ms.matches} matchs</span>` : '')}
                </div>
                ${hasStats ? `
                  <div class="space-y-1.5">
                    <div class="space-y-0.5">
                      <div class="flex justify-between text-[10px] font-mono"><span class="text-zinc-400">DEF</span><span class="text-emerald-300 font-bold">${esc(ms.def || '-')}</span></div>
                      <div class="stat-bar-track"><div class="h-full rounded-full bg-emerald-400" style="width:${defNum != null ? defNum : 0}%"></div></div>
                    </div>
                    <div class="space-y-0.5">
                      <div class="flex justify-between text-[10px] font-mono"><span class="text-zinc-400">ATK</span><span class="text-amber-300 font-bold">${esc(ms.atk || '-')}</span></div>
                      <div class="stat-bar-track"><div class="h-full rounded-full bg-[#e84f26]" style="width:${atkNum != null ? atkNum : 0}%"></div></div>
                    </div>
                  </div>
                ` : `<div class="text-[11px] text-zinc-500">Non importée</div>`}
              </button>
            `;
          }).join('')}
        </div>
      </div>

      <!-- APERCU TOP 3 SUR LES 14 MAPS -->
      <div class="p-4 rounded-lg bg-[#0d0e11] border border-white/[0.09] space-y-3">
        <div class="flex items-center justify-between">
          <h2 class="font-display text-lg font-extrabold uppercase text-[#f4f4f6]">Top 3 Agents par Map (${esc(p.name)})</h2>
          <span class="text-[11px] text-zinc-400">Calculé selon tes stats Classé</span>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2.5">
          ${guidedMaps.map(m => {
            const topDef = window.R6Recommender.recommendForMap(p, m, 'def').slice(0, 3);
            const topAtk = window.R6Recommender.recommendForMap(p, m, 'atk').slice(0, 3);
            return `
              <button onclick="R6App.selectMap('${esc(m.id)}')" class="text-left p-3 rounded-lg bg-[#121318] border ${m.calibrated ? 'border-emerald-500/35' : 'border-white/[0.08]'} hover:border-[#e84f26]/60 space-y-2">
                <div class="flex items-center justify-between gap-2">
                  <span class="font-display text-base font-extrabold uppercase text-white truncate">${esc(m.name)}</span>
                  ${m.calibrated ? `<span class="font-mono text-[9px] text-emerald-400 font-bold">OK</span>` : ''}
                </div>
                <div class="space-y-1 text-[11px]">
                  <div class="flex items-center gap-1.5 min-w-0">
                    <span class="font-mono text-[9px] font-bold text-sky-400 w-7 shrink-0">DEF</span>
                    <div class="flex items-center gap-1.5 min-w-0 truncate">
                      ${topDef.map(r => `<span class="inline-flex items-center gap-1 text-zinc-200">${renderOpAvatar(r.op, 'w-4 h-4')}<span class="truncate">${esc(r.op.name)}</span></span>`).join('')}
                    </div>
                  </div>
                  <div class="flex items-center gap-1.5 min-w-0">
                    <span class="font-mono text-[9px] font-bold text-[#e84f26] w-7 shrink-0">ATK</span>
                    <div class="flex items-center gap-1.5 min-w-0 truncate">
                      ${topAtk.map(r => `<span class="inline-flex items-center gap-1 text-zinc-200">${renderOpAvatar(r.op, 'w-4 h-4')}<span class="truncate">${esc(r.op.name)}</span></span>`).join('')}
                    </div>
                  </div>
                </div>
              </button>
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

  // ==================== R6 TRACKER IMPORT MODAL ====================
  function openTrackerModal(preparsedData) {
    const modal = document.getElementById('tracker-import-modal');
    if (!modal) return;

    const targetSel = document.getElementById('tr-target-profile');
    if (targetSel) {
      targetSel.innerHTML = [
        `<option value="__new__">+ Créer un nouveau profil</option>`,
        ...state.profiles.map(p => `<option value="${esc(p.id)}" ${p.id === state.activeProfileId ? 'selected' : ''}>Mettre à jour : ${esc(p.name)}</option>`)
      ].join('');
    }

    const active = getActiveProfile();
    const userInput = document.getElementById('tr-username');
    if (userInput && preparsedData && preparsedData.name) {
      userInput.value = preparsedData.name;
    } else if (userInput && !userInput.value && active) {
      userInput.value = active.name;
    }

    const bmLink = document.getElementById('tr-bookmarklet');
    if (bmLink && window.R6TrackerImporter) {
      const origin = window.location.origin && window.location.origin.startsWith('http')
        ? window.location.origin
        : 'https://r6.mmage.fr';
      bmLink.href = window.R6TrackerImporter.buildBookmarkletHref(origin);
    }

    updateTrackerLinks();

    if (preparsedData) {
      state.trackerParsed = preparsedData;
      const pasteEl = document.getElementById('tr-paste');
      if (pasteEl) pasteEl.value = JSON.stringify({ name: preparsedData.name, ops: preparsedData.ops, mapStats: preparsedData.mapStats }, null, 2);
      renderTrackerPreview(preparsedData);
    }

    modal.classList.remove('hidden');
  }

  function closeTrackerModal() {
    const modal = document.getElementById('tracker-import-modal');
    if (modal) modal.classList.add('hidden');
  }

  function updateTrackerLinks() {
    if (!window.R6TrackerImporter) return;
    const username = document.getElementById('tr-username')?.value || '';
    const platform = document.getElementById('tr-platform')?.value || 'ubi';
    const urls = window.R6TrackerImporter.buildTrackerUrls(username, platform);
    const opsA = document.getElementById('tr-link-ops');
    const mapsA = document.getElementById('tr-link-maps');
    const statsA = document.getElementById('tr-link-statscc');
    if (opsA) opsA.href = urls.operatorsUrl;
    if (mapsA) mapsA.href = urls.mapsUrl;
    if (statsA) statsA.href = urls.statsCcUrl;
  }

  function renderTrackerPreview(res) {
    const prev = document.getElementById('tr-preview');
    if (!prev) return;
    if (!res || (res.summary.totalOps === 0 && res.summary.mapsCount === 0)) {
      prev.innerHTML = `<span class="text-zinc-400">Aucun opérateur ou map détecté pour l'instant. Ouvre R6 Tracker en Classé (Toutes saisons), copie la page (Ctrl+A puis Ctrl+C) ou utilise le bookmarklet.</span>`;
      return;
    }
    const opCards = Object.entries(res.ops || {}).slice(0, 6).map(([id, st]) => {
      const op = window.R6Recommender.getOp(id);
      if (!op) return '';
      return `<span class="inline-flex items-center gap-1.5 px-2 py-1 rounded-lg bg-[#121318] border border-white/10 text-[11px] text-zinc-200">${renderOpAvatar(op, 'w-4 h-4')}<span>${esc(op.name)}</span>${st.kd ? `<span class="font-mono text-[10px] text-emerald-400">${Number(st.kd).toFixed(2)}</span>` : ''}</span>`;
    }).filter(Boolean).join('');
    const mapCards = Object.entries(res.mapStats || {}).slice(0, 4).map(([id, ms]) => {
      return `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#0d0e11] border border-white/10 font-mono text-[10px] text-zinc-300"><strong class="text-white uppercase">${esc(id)}</strong> D ${esc(ms.def || '-')} | A ${esc(ms.atk || '-')}</span>`;
    }).join('');
    prev.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-2 text-emerald-300 font-semibold">
        <span>Détecté : ${res.summary.totalOps} agents (${res.summary.atkCount} ATK, ${res.summary.defCount} DEF) et ${res.summary.mapsCount} maps</span>
        <span class="font-mono text-[10px] text-zinc-400">${esc(res.detectedSource)}</span>
      </div>
      ${opCards ? `<div class="flex flex-wrap gap-1.5 mt-2">${opCards}</div>` : ''}
      ${mapCards ? `<div class="flex flex-wrap gap-1.5 mt-1.5">${mapCards}</div>` : ''}
    `;
  }

  function previewTrackerPaste(val) {
    if (!window.R6TrackerImporter) return;
    const res = window.R6TrackerImporter.parseTrackerText(val);
    state.trackerParsed = res;
    renderTrackerPreview(res);
  }

  function copyBookmarklet() {
    if (!window.R6TrackerImporter) return;
    const origin = window.location.origin && window.location.origin.startsWith('http')
      ? window.location.origin
      : 'https://r6.mmage.fr';
    const href = window.R6TrackerImporter.buildBookmarkletHref(origin);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(href).then(() => {
        alert('Script bookmarklet copié ! Crée un favori et colle-le comme URL, ou glisse simplement le bouton vers ta barre de favoris.');
      }).catch(() => {});
    }
  }

  function applyTrackerImport() {
    const pasteVal = document.getElementById('tr-paste')?.value || '';
    const parsed = state.trackerParsed || (window.R6TrackerImporter ? window.R6TrackerImporter.parseTrackerText(pasteVal) : null);
    if (!parsed || (parsed.summary.totalOps === 0 && parsed.summary.mapsCount === 0)) {
      alert('Colle d’abord le contenu de la page Opérateurs/Maps depuis R6 Tracker.');
      return;
    }

    const targetId = document.getElementById('tr-target-profile')?.value || state.activeProfileId;
    const username = (document.getElementById('tr-username')?.value || parsed.name || 'Joueur R6').trim();
    let prof;
    if (targetId === '__new__') {
      const id = 'prof_' + Date.now().toString(36);
      prof = {
        id,
        name: username,
        rolePref: 'Import R6 Tracker',
        isDefault: false,
        ops: {},
        mapStats: {}
      };
      state.profiles.push(prof);
      state.activeProfileId = id;
    } else {
      prof = state.profiles.find(p => p.id === targetId) || getActiveProfile();
    }

    const importedOps = parsed.ops || {};
    if (Object.keys(importedOps).length >= 5) {
      prof.ops = { ...importedOps };
    } else {
      prof.ops = { ...(prof.ops || {}), ...importedOps };
    }
    prof.mapStats = { ...(prof.mapStats || {}), ...(parsed.mapStats || {}) };
    prof.dataVersion = 2;
    if (targetId === '__new__' || parsed.detectedSource) {
      prof.rolePref = 'Stats Classé · Toutes saisons';
    }
    normalizeProfileOps(prof);
    saveStorage();
    renderHeaderProfile();
    closeTrackerModal();
    if (state.view === 'profiles') renderProfilesView();
    else if (state.view === 'game') renderPanel();
    else if (state.view === 'home') renderHome();
    else if (state.view === 'maps') renderMapsView();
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
          class="shrink-0 w-40 rounded-lg overflow-hidden border text-left ${
            active
              ? 'border-[#e84f26] ring-1 ring-[#e84f26] bg-[#1a1210]'
              : 'border-white/10 bg-[#121318] hover:border-white/30'
          }">
          <div class="h-20 w-full bg-[#07080a] overflow-hidden relative">
            <img src="${esc(m.floors[0].img)}" alt="${esc(m.name)}" class="w-full h-full object-cover opacity-85" />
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
    setHomePreview,
    openFeaturedMap,
    renderHome,
    selectProfile,
    openNewProfilePrompt,
    stateShowNew,
    createProfile,
    duplicateProfile,
    deleteProfile,
    updateProfileField,
    setProfOpSide,
    setProfOpSort,
    setProfOpRole,
    setProfMinRounds,
    setProfMapSort,
    copyProfileSummary,
    setProfOpSearch,
    setProfOpOnlyMine,
    cycleOpAffinity,
    updateOpStat,
    updateMapStat,
    exportProfileJson,
    importProfileJson,
    openTrackerModal,
    closeTrackerModal,
    updateTrackerLinks,
    previewTrackerPaste,
    copyBookmarklet,
    applyTrackerImport,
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
    const { initialView, importToken } = readInitialRoute();
    if (!state.siteId) {
      const setup = getSetup();
      if (setup && setup.sites.length > 0) {
        state.siteId = setup.sites[0].id;
        state.floorId = setup.sites[0].primaryFloorId;
      }
    }
    bindBoardEvents();
    renderHeaderProfile();
    setView(initialView);
    if (importToken && window.R6TrackerImporter) {
      const parsed = window.R6TrackerImporter.decodeImportHash(importToken);
      if (parsed) openTrackerModal(parsed);
    }
  });
})();
