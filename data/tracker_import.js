window.R6TrackerImporter = (() => {
  function normKey(s) {
    return String(s || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/ø/g, 'o')
      .replace(/[^a-z0-9]/g, '');
  }

  const OP_ALIASES = {};
  if (window.R6_OPERATORS) {
    window.R6_OPERATORS.forEach(op => {
      OP_ALIASES[normKey(op.id)] = op;
      OP_ALIASES[normKey(op.name)] = op;
    });
  }
  const EXTRA_ALIASES = {
    jager: 'jager',
    jaeger: 'jager',
    capitao: 'capitao',
    tubarao: 'tubarao',
    nokk: 'nokk',
    dokkaebi: 'dokkaebi',
    tachanka: 'tachanka',
    skopos: 'skopos',
    monty: 'montagne',
    valk: 'valkyrie',
    thatch: 'thatcher',
    thermy: 'thermite',
    hibi: 'hibana',
    mav: 'maverick',
    solis: 'solis',
    solidsnake: 'solidsnake',
    snake: 'solidsnake',
    denari: 'denari',
    noor: 'noor'
  };
  Object.keys(EXTRA_ALIASES).forEach(k => {
    const target = EXTRA_ALIASES[k];
    const found = (window.R6_OPERATORS || []).find(o => o.id === target);
    if (found) OP_ALIASES[k] = found;
  });

  const MAP_ALIASES = {
    bank: 'bank',
    banque: 'bank',
    oregon: 'oregon',
    clubhouse: 'clubhouse',
    club: 'clubhouse',
    chalet: 'chalet',
    border: 'border',
    frontiere: 'border',
    consulate: 'consulate',
    consulat: 'consulate',
    villa: 'villa',
    kafe: 'kafe',
    kafedostoyevsky: 'kafe',
    cafe: 'kafe',
    kanal: 'kanal',
    canal: 'kanal',
    coastline: 'coastline',
    littoral: 'coastline',
    nighthavenlabs: 'labs',
    nighthaven: 'labs',
    labs: 'labs',
    outback: 'outback',
    fortress: 'fortress',
    forteresse: 'fortress',
    lair: 'lair',
    repere: 'lair',
    skyscraper: 'skyscraper',
    gratteciel: 'skyscraper',
    themepark: 'themepark',
    parcdattractions: 'themepark',
    calypsocasino: 'calypso',
    calypso: 'calypso',
    emeraldplains: 'emerald',
    emerald: 'emerald'
  };

  function buildTrackerUrls(username, platform) {
    const cleanUser = String(username || '').trim();
    const plat = ['ubi', 'psn', 'xbl'].includes(platform) ? platform : 'ubi';
    const enc = encodeURIComponent(cleanUser || 'KanOoO.');
    const base = `https://r6.tracker.network/r6siege/profile/${plat}/${enc}`;
    return {
      operatorsUrl: `${base}/operators?playlist=ranked&gamemode=pvp_ranked`,
      mapsUrl: `${base}/maps?playlist=ranked&gamemode=pvp_ranked`,
      overviewUrl: `${base}/overview?playlist=ranked&gamemode=pvp_ranked`,
      statsCcUrl: `https://stats.cc/siege/${enc}`
    };
  }

  function parseMetricsFromBlock(textBlock) {
    const clean = textBlock.replace(/,/g, '.');
    const kdMatch = clean.match(/(?:k\/d|kd|ratio)\s*[:=]?\s*(\d{1,2}\.\d{1,2})/i)
      || clean.match(/\b(\d{1,2}\.\d{2})\b/);
    const pctMatches = [...clean.matchAll(/(\d{1,3}(?:\.\d+)?)\s*%/g)].map(m => parseFloat(m[1]));

    let wr = null;
    let hs = null;
    const explicitWr = clean.match(/(?:win\s*%?|w\/l|wr)\s*[:=]?\s*(\d{1,3}(?:\.\d+)?)\s*%/i);
    const explicitHs = clean.match(/(?:hs\s*%?|headshot\s*%?)\s*[:=]?\s*(\d{1,3}(?:\.\d+)?)\s*%/i);

    if (explicitWr) wr = parseFloat(explicitWr[1]);
    if (explicitHs) hs = parseFloat(explicitHs[1]);

    if (wr === null && pctMatches.length >= 1) {
      const cand = pctMatches[0];
      if (cand >= 0 && cand <= 100) wr = cand;
    }
    if (hs === null && pctMatches.length >= 2) {
      const cand = pctMatches[1];
      if (cand >= 0 && cand <= 100) hs = cand;
    }

    let rounds = 0;
    const roundsMatch = clean.match(/(\d{1,5})\s*(?:rounds?|matches?|games?)/i);
    const hoursMatch = clean.match(/(\d+(?:\.\d+)?)\s*(?:h|hrs|hours|heures)/i);
    if (roundsMatch) rounds = parseInt(roundsMatch[1], 10);
    else if (hoursMatch) rounds = Math.round(parseFloat(hoursMatch[1]) * 18);
    else {
      // Strip decimals and percentages before reading bare integer counts (e.g. R6 Tracker Rounds Played is column #1)
      const noPctOrDec = clean.replace(/\d+(?:\.\d+)?\s*%/g, ' ').replace(/\b\d+\.\d+\b/g, ' ');
      const bareInts = [...noPctOrDec.matchAll(/\b(\d{1,5})\b/g)].map(m => parseInt(m[1], 10));
      if (bareInts.length >= 4) rounds = bareInts[0];
      else if (bareInts.length) rounds = Math.max(...bareInts);
    }

    const kd = kdMatch ? parseFloat(kdMatch[1]) : null;
    return {
      kd: kd !== null && kd >= 0 && kd <= 15 ? Number(kd.toFixed(2)) : null,
      wr: wr !== null && wr >= 0 && wr <= 100 ? Number(wr.toFixed(1)) : null,
      hs: hs !== null && hs >= 0 && hs <= 100 ? Number(hs.toFixed(1)) : null,
      rounds
    };
  }

  function extractRounds(val) {
    if (!val || typeof val !== 'object') return 0;
    if (val.rounds != null && val.rounds !== '') {
      const n = Math.round(Number(val.rounds));
      if (!Number.isNaN(n) && n >= 0) return n;
    }
    if (typeof val.note === 'string') {
      const m = val.note.match(/(?:^|\D)(\d{1,5})\s*rds?/i);
      if (m) return parseInt(m[1], 10);
    }
    return 0;
  }

  function normalizeJsonPayload(obj) {
    const ops = {};
    const mapStats = {};
    let name = obj.name || obj.username || '';

    const srcOps = obj.ops || obj.operators || (Array.isArray(obj) ? obj : null);
    if (srcOps) {
      const entries = Array.isArray(srcOps)
        ? srcOps.map(item => [item.id || item.name || item.operator, item])
        : Object.entries(srcOps);
      entries.forEach(([key, val]) => {
        const op = OP_ALIASES[normKey(key)];
        if (!op || !val || typeof val !== 'object') return;
        const kd = val.kd != null && val.kd !== '' ? Number(val.kd) : null;
        const wr = val.wr != null && val.wr !== '' ? Number(val.wr) : null;
        const hs = val.hs != null && val.hs !== '' ? Number(val.hs) : null;
        const rounds = extractRounds(val);
        const rawNote = typeof val.note === 'string' ? val.note.trim() : '';
        const cleanNote = /^(?:R6 Tracker|Importé|Ranked)/i.test(rawNote) ? '' : rawNote;
        ops[op.id] = {
          affinity: val.affinity === 'main' || val.affinity === 'comfort' ? val.affinity : (val.affinity === null ? null : 'comfort'),
          kd: kd != null && !Number.isNaN(kd) ? Number(kd.toFixed(2)) : null,
          wr: wr != null && !Number.isNaN(wr) ? Number(wr.toFixed(1)) : null,
          hs: hs != null && !Number.isNaN(hs) ? Number(hs.toFixed(1)) : null,
          rounds,
          note: cleanNote
        };
      });
    }

    const srcMaps = obj.mapStats || obj.maps;
    if (srcMaps && typeof srcMaps === 'object') {
      Object.entries(srcMaps).forEach(([k, v]) => {
        const mapId = MAP_ALIASES[normKey(k)];
        if (!mapId || !v) return;
        if (typeof v === 'string' || typeof v === 'number') {
          const pct = parseFloat(String(v).replace('%', ''));
          if (!Number.isNaN(pct)) mapStats[mapId] = { def: `${pct.toFixed(1)}%`, atk: `${pct.toFixed(1)}%` };
        } else if (typeof v === 'object') {
          mapStats[mapId] = {
            def: v.def ? String(v.def) : '',
            atk: v.atk ? String(v.atk) : '',
            ...(v.wr ? { wr: String(v.wr) } : {}),
            ...(v.matches != null ? { matches: Number(v.matches) } : {}),
            ...(v.kd != null ? { kd: Number(v.kd) } : {})
          };
        }
      });
    }

    const opList = Object.keys(ops);
    const atkCount = opList.filter(id => (OP_ALIASES[normKey(id)] || {}).side === 'atk').length;
    const defCount = opList.filter(id => (OP_ALIASES[normKey(id)] || {}).side === 'def').length;
    return {
      name,
      ops,
      mapStats,
      summary: {
        totalOps: opList.length,
        atkCount,
        defCount,
        mapsCount: Object.keys(mapStats).length
      },
      detectedSource: obj.playlist ? `JSON (${obj.playlist})` : 'JSON (Classé)'
    };
  }

  function parseTrackerText(rawText) {
    const trimmed = String(rawText || '').trim();
    if (!trimmed) {
      return { name: '', ops: {}, mapStats: {}, summary: { totalOps: 0, atkCount: 0, defCount: 0, mapsCount: 0 }, detectedSource: 'empty' };
    }

    if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
      try {
        return normalizeJsonPayload(JSON.parse(trimmed));
      } catch (e) {}
    }

    const lines = trimmed.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
    const parsedOps = [];
    const mapStats = {};
    const seenOps = new Set();

    function matchLeading(line, parts, aliasDict) {
      const hit = aliasDict[normKey(parts[0] || line)];
      if (hit) return { hit, rest: parts.slice(1).join(' ') };
      if (parts.length === 1) {
        const words = line.split(/\s+/);
        for (let n = Math.min(3, words.length); n >= 1; n--) {
          const candidate = words.slice(0, n).join(' ');
          const found = aliasDict[normKey(candidate)];
          if (found) return { hit: found, rest: words.slice(n).join(' ') };
        }
      }
      return null;
    }

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const parts = line.split(/\t+|\s{2,}|\s*\|\s*|;/).map(p => p.trim()).filter(Boolean);

      // 1) Check operator on single line ("Kaid\t334\t59.6%\t1.18\t46.4%...") or standalone line ("Kaid\n334\n...")
      const opMatch = matchLeading(line, parts, OP_ALIASES);
      const op = opMatch ? opMatch.hit : null;
      if (op && !seenOps.has(op.id)) {
        let block = opMatch.rest;
        if (!block || !/\d+%/.test(block)) {
          const lookahead = [];
          for (let j = i + 1; j < Math.min(lines.length, i + 12); j++) {
            const probe = lines[j].split(/\t+|\s{2,}/)[0];
            if (matchLeading(lines[j], [probe], OP_ALIASES) || matchLeading(lines[j], [probe], MAP_ALIASES)) break;
            lookahead.push(lines[j]);
          }
          block = `${block} ${lookahead.join(' ')}`.trim();
        }
        const metrics = parseMetricsFromBlock(block);
        if (metrics.kd !== null || metrics.wr !== null || metrics.hs !== null || metrics.rounds > 0) {
          seenOps.add(op.id);
          parsedOps.push({ op, ...metrics });
          continue;
        }
      }

      // 2) Check map winrates (R6 Tracker Maps table: Matches | Win% | Wins | Losses | K/D | Atk Win% | Def Win% | HS% | ESR)
      const mapMatch = matchLeading(line, parts, MAP_ALIASES);
      const mapId = mapMatch ? mapMatch.hit : null;
      if (mapId && !mapStats[mapId]) {
        const winLines = [mapMatch.rest];
        for (let j = i + 1; j < Math.min(lines.length, i + 10); j++) {
          const probe = lines[j].split(/\t+|\s{2,}/)[0];
          if (matchLeading(lines[j], [probe], MAP_ALIASES) || matchLeading(lines[j], [probe], OP_ALIASES)) break;
          winLines.push(lines[j]);
        }
        const windowText = winLines.join(' ').replace(/,/g, '.');
        const pcts = [...windowText.matchAll(/(\d{1,3}(?:\.\d+)?)\s*%/g)].map(m => parseFloat(m[1])).filter(v => v >= 0 && v <= 100);
        const kds = [...windowText.matchAll(/\b(\d{1,2}\.\d{2})\b/g)].map(m => parseFloat(m[1]));
        const bareInts = [...windowText.replace(/\d+(?:\.\d+)?\s*%/g, ' ').replace(/\b\d+\.\d+\b/g, ' ').matchAll(/\b(\d{1,5})\b/g)].map(m => parseInt(m[1], 10));

        if (pcts.length >= 3) {
          // Format: Win%, Atk Win%, Def Win% (, HS%)
          mapStats[mapId] = {
            def: `${pcts[2].toFixed(1)}%`,
            atk: `${pcts[1].toFixed(1)}%`,
            wr: `${pcts[0].toFixed(1)}%`,
            ...(bareInts.length ? { matches: bareInts[0] } : {}),
            ...(kds.length ? { kd: kds[0] } : {})
          };
        } else if (pcts.length === 2) {
          mapStats[mapId] = { def: `${pcts[0].toFixed(1)}%`, atk: `${pcts[1].toFixed(1)}%` };
        } else if (pcts.length === 1) {
          mapStats[mapId] = { def: `${pcts[0].toFixed(1)}%`, atk: `${pcts[0].toFixed(1)}%` };
        }
      }
    }

    // Rank operators per side by impact among high-volume picks to assign Main + Comfort
    const ops = {};
    ['atk', 'def'].forEach(side => {
      const list = parsedOps.filter(x => x.op.side === side);
      const impactScore = e => {
        const rds = e.rounds || 0;
        const conf = Math.min(1, rds / 45);
        const kd = e.kd != null ? Math.min(1.7, e.kd) : 0.95;
        const wrBase = side === 'atk' ? 45 : 56;
        const wr = e.wr != null ? e.wr : wrBase;
        return (rds >= 40 ? 40 : rds) * 0.55 + Math.log10(rds + 1) * 16 + (kd - 0.95) * 18 * conf + (wr - wrBase) * 0.45 * conf;
      };
      list.sort((a, b) => impactScore(b) - impactScore(a));
      let mainsAssigned = 0;
      let comfortsAssigned = 0;
      const eligibleMains = list.filter(e => (e.rounds || 0) >= 30).length;
      list.forEach(entry => {
        const rds = entry.rounds || 0;
        let affinity = null;
        if (mainsAssigned < 5 && (rds >= 30 || eligibleMains < 5)) {
          affinity = 'main';
          mainsAssigned++;
        } else if (comfortsAssigned < 8 && rds >= 15) {
          affinity = 'comfort';
          comfortsAssigned++;
        }
        ops[entry.op.id] = {
          affinity,
          kd: entry.kd,
          wr: entry.wr,
          hs: entry.hs,
          rounds: rds,
          note: ''
        };
      });
    });

    const opIds = Object.keys(ops);
    return {
      name: '',
      ops,
      mapStats,
      summary: {
        totalOps: opIds.length,
        atkCount: opIds.filter(id => (OP_ALIASES[normKey(id)] || {}).side === 'atk').length,
        defCount: opIds.filter(id => (OP_ALIASES[normKey(id)] || {}).side === 'def').length,
        mapsCount: Object.keys(mapStats).length
      },
      detectedSource: opIds.length > 0 || Object.keys(mapStats).length > 0 ? 'R6 Tracker / Texte' : 'unknown'
    };
  }

  function encodeImportHash(payload) {
    const json = JSON.stringify(payload);
    const bytes = new TextEncoder().encode(json);
    let bin = '';
    bytes.forEach(b => { bin += String.fromCharCode(b); });
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function decodeImportHash(token) {
    try {
      const b64 = String(token || '').replace(/-/g, '+').replace(/_/g, '/');
      const bin = atob(b64);
      const bytes = Uint8Array.from(bin, c => c.charCodeAt(0));
      const json = new TextDecoder().decode(bytes);
      const obj = JSON.parse(json);
      return normalizeJsonPayload(obj);
    } catch (e) {
      return null;
    }
  }

  function buildBookmarkletHref(targetOrigin) {
    const dest = targetOrigin && targetOrigin.startsWith('http') ? targetOrigin : 'https://r6.mmage.fr';
    const script = `(function(){try{if(!location.hostname.includes('tracker.network')){alert('Ouvre d\\'abord ta page R6 Tracker (Operateurs ou Maps).');return;}var act=[].slice.call(document.querySelectorAll('button.v3-button--primary')).map(function(b){return (b.innerText||'').trim().toLowerCase();});if(act.indexOf('ranked')===-1||act.indexOf('all seasons')===-1||/season=\\d+/i.test(location.search)){if(confirm('R6 Tactical importe uniquement tes stats Classe (Toutes saisons). Basculer vers Classe + Toutes saisons maintenant ?')){location.href=location.origin+location.pathname+'?playlist=ranked&gamemode=pvp_ranked';}return;}var h=document.querySelector('h1');var u=h?h.innerText.trim().replace(/^@/,''):'';var tbl=document.querySelector('table');if(!tbl){var b0=btoa(unescape(encodeURIComponent(JSON.stringify({name:u,raw:document.body.innerText.slice(0,14000)})))).replace(/\\+/g,'-').replace(/\\//g,'_').replace(/=+$/,'');window.open('${dest}/#import='+b0,'_blank');return;}var ths=[].slice.call(tbl.querySelectorAll('thead th')).map(function(c){return (c.innerText||'').trim().toLowerCase();});var ops={},maps={},isMap=ths.some(function(x){return x==='map'||x.includes('atk win');});var rows=[].slice.call(tbl.querySelectorAll('tbody tr'));var idx=function(k){return ths.findIndex(function(x){return x.includes(k);});};var iName=0,iRds=idx('round'),iMat=idx('match'),iWr=ths.findIndex(function(x){return x==='win %'||x==='win%';}),iKd=idx('k/d'),iHs=idx('hs'),iAtk=idx('atk'),iDef=idx('def');rows.forEach(function(tr,ri){var tds=[].slice.call(tr.querySelectorAll('td')).map(function(td){return (td.innerText||'').trim();});var nm=(tds[iName]||'').split(/\\n/)[0].trim();if(!nm)return;var num=function(ix){if(ix<0||!tds[ix])return null;var v=parseFloat(tds[ix].replace(/[^0-9.\\-]/g,''));return isNaN(v)?null:v;};if(isMap){var wr=num(iWr),atk=num(iAtk),def=num(iDef),mt=num(iMat),kd=num(iKd);maps[nm]={def:(def!=null?def.toFixed(1):(wr!=null?wr.toFixed(1):''))+'%',atk:(atk!=null?atk.toFixed(1):(wr!=null?wr.toFixed(1):''))+'%',wr:wr!=null?wr.toFixed(1)+'%':'',matches:mt,kd:kd};}else{var rds=num(iRds);ops[nm]={affinity:ri<5?'main':(ri<12?'comfort':null),rounds:rds||0,wr:num(iWr),kd:num(iKd),hs:num(iHs)};}});var payload={name:u,playlist:'Ranked (Toutes saisons)',ops:ops,mapStats:maps};var tok=btoa(unescape(encodeURIComponent(JSON.stringify(payload)))).replace(/\\+/g,'-').replace(/\\//g,'_').replace(/=+$/,'');window.open('${dest}/#import='+tok,'_blank');}catch(e){alert('Copie la page avec Ctrl+A puis Ctrl+C et colle-la sur ${dest}');}})();`;
    return `javascript:${script}`;
  }

  function decodeHashWithRawSupport(token) {
    try {
      const b64 = String(token || '').replace(/-/g, '+').replace(/_/g, '/');
      const bin = atob(b64);
      const bytes = Uint8Array.from(bin, c => c.charCodeAt(0));
      const json = new TextDecoder().decode(bytes);
      const obj = JSON.parse(json);
      if (obj && obj.raw) {
        const parsed = parseTrackerText(obj.raw);
        if (obj.name) parsed.name = obj.name;
        return parsed;
      }
      return normalizeJsonPayload(obj);
    } catch (e) {
      return null;
    }
  }

  return {
    buildTrackerUrls,
    parseTrackerText,
    encodeImportHash,
    decodeImportHash: decodeHashWithRawSupport,
    buildBookmarkletHref
  };
})();
