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
    solis: 'solis'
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
    repere: 'lair'
  };

  function buildTrackerUrls(username, platform) {
    const cleanUser = String(username || '').trim();
    const plat = ['ubi', 'psn', 'xbl'].includes(platform) ? platform : 'ubi';
    const enc = encodeURIComponent(cleanUser || 'KanOoO.');
    const base = `https://r6.tracker.network/r6siege/profile/${plat}/${enc}`;
    return {
      operatorsUrl: `${base}/operators`,
      mapsUrl: `${base}/maps`,
      overviewUrl: `${base}/overview`,
      statsCcUrl: `https://stats.cc/siege/${enc}`
    };
  }

  function parseMetricsFromBlock(textBlock) {
    const clean = textBlock.replace(/,/g, '.');
    const kdMatch = clean.match(/(?:k\/d|kd|ratio)\s*[:=]?\s*([0-4]\.\d{1,2})/i)
      || clean.match(/\b([0-4]\.\d{2})\b/);
    const pctMatches = [...clean.matchAll(/(\d{1,3}(?:\.\d+)?)\s*%/g)].map(m => parseFloat(m[1]));

    let wr = null;
    let hs = null;
    const explicitWr = clean.match(/(?:win\s*%?|w\/l|wr)\s*[:=]?\s*(\d{1,3}(?:\.\d+)?)\s*%/i);
    const explicitHs = clean.match(/(?:hs\s*%?|headshot\s*%?)\s*[:=]?\s*(\d{1,3}(?:\.\d+)?)\s*%/i);

    if (explicitWr) wr = parseFloat(explicitWr[1]);
    if (explicitHs) hs = parseFloat(explicitHs[1]);

    if (wr === null && pctMatches.length >= 1) {
      const cand = pctMatches.find(v => v >= 5 && v <= 98);
      if (cand !== undefined) wr = cand;
    }
    if (hs === null && pctMatches.length >= 2) {
      const cand = pctMatches.filter(v => v !== wr).find(v => v >= 5 && v <= 95);
      if (cand !== undefined) hs = cand;
    }

    let rounds = 0;
    const roundsMatch = clean.match(/(\d{2,5})\s*(?:rounds?|matches?|games?)/i);
    const hoursMatch = clean.match(/(\d+(?:\.\d+)?)\s*(?:h|hrs|hours|heures)/i);
    if (roundsMatch) rounds = parseInt(roundsMatch[1], 10);
    else if (hoursMatch) rounds = Math.round(parseFloat(hoursMatch[1]) * 18);
    else {
      const bareInts = [...clean.matchAll(/(?:^|\s|\t)(\d{2,4})(?=\s|$|\t)/g)].map(m => parseInt(m[1], 10));
      if (bareInts.length) rounds = Math.max(...bareInts);
    }

    const kd = kdMatch ? parseFloat(kdMatch[1]) : null;
    return {
      kd: kd !== null && kd > 0 && kd < 6 ? Number(kd.toFixed(2)) : null,
      wr: wr !== null && wr >= 0 && wr <= 100 ? Number(wr.toFixed(1)) : null,
      hs: hs !== null && hs >= 0 && hs <= 100 ? Number(hs.toFixed(1)) : null,
      rounds
    };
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
        ops[op.id] = {
          affinity: val.affinity === 'main' || val.affinity === 'comfort' ? val.affinity : 'comfort',
          kd: kd != null && !Number.isNaN(kd) ? Number(kd.toFixed(2)) : null,
          wr: wr != null && !Number.isNaN(wr) ? Number(wr.toFixed(1)) : null,
          hs: hs != null && !Number.isNaN(hs) ? Number(hs.toFixed(1)) : null,
          note: typeof val.note === 'string' ? val.note : 'Importé JSON'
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
            atk: v.atk ? String(v.atk) : ''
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
      detectedSource: 'JSON'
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

      // 1) Check operator on single line ("Hibana 1.37 54.2% 48%") or standalone line ("Hibana\n...")
      const opMatch = matchLeading(line, parts, OP_ALIASES);
      const op = opMatch ? opMatch.hit : null;
      if (op && !seenOps.has(op.id)) {
        let block = opMatch.rest;
        if (!block || !/[0-4]\.\d|\d+%/.test(block)) {
          const lookahead = [];
          for (let j = i + 1; j < Math.min(lines.length, i + 7); j++) {
            const nextKey = normKey(lines[j].split(/\t+|\s{2,}/)[0]);
            if (OP_ALIASES[nextKey] || MAP_ALIASES[nextKey]) break;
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

      // 2) Check map winrates ("Oregon 58.4%" or "Oregon\n58.4%")
      const mapMatch = matchLeading(line, parts, MAP_ALIASES);
      const mapId = mapMatch ? mapMatch.hit : null;
      if (mapId && !mapStats[mapId]) {
        const windowText = [
          mapMatch.rest,
          lines[i + 1] || '',
          lines[i + 2] || ''
        ].join(' ').replace(/,/g, '.');
        const pct = windowText.match(/(\d{1,3}(?:\.\d+)?)\s*%/);
        if (pct) {
          const val = parseFloat(pct[1]);
          if (val >= 0 && val <= 100) {
            mapStats[mapId] = { def: `${val.toFixed(1)}%`, atk: `${val.toFixed(1)}%` };
          }
        }
      }
    }

    // Rank operators per side by rounds/playtime, then K/D & WR to assign Top 5 Main + Comfort
    const ops = {};
    ['atk', 'def'].forEach(side => {
      const list = parsedOps.filter(x => x.op.side === side);
      list.sort((a, b) => {
        if ((b.rounds || 0) !== (a.rounds || 0)) return (b.rounds || 0) - (a.rounds || 0);
        const sa = (a.kd || 1) * 10 + (a.wr || 50) * 0.2;
        const sb = (b.kd || 1) * 10 + (b.wr || 50) * 0.2;
        return sb - sa;
      });
      list.slice(0, 12).forEach((entry, idx) => {
        ops[entry.op.id] = {
          affinity: idx < 5 ? 'main' : 'comfort',
          kd: entry.kd,
          wr: entry.wr,
          hs: entry.hs,
          note: entry.rounds > 0 ? `R6 Tracker (${entry.rounds} rds)` : 'Importé R6 Tracker'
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
    const script = `(function(){try{var t=document.body.innerText||'';var h=document.querySelector('h1');var u=h?h.innerText.trim():'';var b=btoa(unescape(encodeURIComponent(JSON.stringify({name:u,raw:t.slice(0,12000)})))).replace(/\\+/g,'-').replace(/\\//g,'_').replace(/=+$/,'');window.open('${dest}/#import='+b,'_blank');}catch(e){alert('Copie la page avec Ctrl+A puis Ctrl+C et colle-la sur ${dest}');}})();`;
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
