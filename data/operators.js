window.R6_OPERATORS = [
  // ==================== DÉFENSE ====================
  { id: 'kaid', name: 'Kaid', side: 'def', roles: ['anti_breach', 'anchor'], icon: 'assets/gadget/Kaid.webp', color: '#38bdf8', shortTip: 'Électrifie trappes et doubles murs à distance.' },
  { id: 'bandit', name: 'Bandit', side: 'def', roles: ['anti_breach', 'roamer'], icon: 'assets/gadget/Bandit.webp', color: '#38bdf8', shortTip: 'Bandit-trick actif sur les murs extérieurs.' },
  { id: 'mute', name: 'Mute', side: 'def', roles: ['anti_breach', 'anti_intel', 'anchor'], icon: 'assets/gadget/Mute.webp', color: '#94a3b8', shortTip: 'Coupe les drones, bloque le hard-breach et ouvre les rotas au pompe.' },
  { id: 'tubarao', name: 'Tubarão', side: 'def', roles: ['anti_breach', 'roamer'], icon: 'assets/gadget/Tubarao.webp', color: '#22d3ee', shortTip: 'Gèle Thermite/Ace/Hibana pour laisser Kaid ou Bandit trick.' },
  { id: 'mira', name: 'Mira', side: 'def', roles: ['anchor', 'intel'], icon: null, color: '#60a5fa', shortTip: 'Contrôle une ligne clé avec miroir sans tain et C4.' },
  { id: 'azami', name: 'Azami', side: 'def', roles: ['anchor', 'denial'], icon: 'assets/gadget/Azami.webp', color: '#fbbf24', shortTip: 'Barrières Kiba pour créer des pixels et ralentir le push.' },
  { id: 'smoke', name: 'Smoke', side: 'def', roles: ['anchor', 'denial'], icon: 'assets/gadget/Smoke.webp', color: '#a3e635', shortTip: 'Pompe pour les rotas et gaz toxique pour stopper le plant.' },
  { id: 'goyo', name: 'Goyo', side: 'def', roles: ['anchor', 'denial'], icon: 'assets/gadget/Goyo.webp', color: '#fb923c', shortTip: 'Bidons Volcán sur murs et portes pour brûler du temps.' },
  { id: 'fenrir', name: 'Fenrir', side: 'def', roles: ['trap', 'roamer'], icon: 'assets/gadget/Fenrir.webp', color: '#c084fc', shortTip: 'Mines F-NATT redoutables aux entrées et escaliers.' },
  { id: 'lesion', name: 'Lesion', side: 'def', roles: ['trap', 'flex'], icon: 'assets/gadget/Lesion.webp', color: '#2dd4bf', shortTip: 'Gu Mines pour info sonore, stop rush et pompe secondaire.' },
  { id: 'melusi', name: 'Melusi', side: 'def', roles: ['trap', 'anchor'], icon: 'assets/gadget/MelusiBanshee.webp', color: '#facc15', shortTip: 'Banshees pour ralentir les entrées et donner l’info.' },
  { id: 'valkyrie', name: 'Valkyrie', side: 'def', roles: ['intel', 'roamer'], icon: 'assets/gadget/Valkyrie.webp', color: '#38bdf8', shortTip: 'Black Eyes cachées pour info et C4 vertical.' },
  { id: 'jager', name: 'Jäger', side: 'def', roles: ['anti_utility', 'roamer'], icon: 'assets/gadget/Jager.webp', color: '#fb923c', shortTip: 'ADS pour protéger les boucliers, Mira et anchors.' },
  { id: 'wamai', name: 'Wamai', side: 'def', roles: ['anti_utility', 'anchor'], icon: 'assets/gadget/Wamai.webp', color: '#34d399', shortTip: 'Disques Mag-NET pour absorber grenades et flashes.' },
  { id: 'aruni', name: 'Aruni', side: 'def', roles: ['anti_utility', 'flex'], icon: null, color: '#f472b6', shortTip: 'Portes Surya sur points d’accès et poing pour les headholes.' },
  { id: 'castle', name: 'Castle', side: 'def', roles: ['anchor', 'denial'], icon: null, color: '#fbbf24', shortTip: 'Panneaux blindés pour fermer fenêtres et couloirs.' },
  { id: 'maestro', name: 'Maestro', side: 'def', roles: ['intel', 'denial', 'anchor'], icon: 'assets/gadget/Maestro.webp', color: '#f97316', shortTip: 'Evil Eyes blindées pour info et casser le defuser.' },
  { id: 'echo', name: 'Echo', side: 'def', roles: ['intel', 'denial', 'anchor'], icon: 'assets/gadget/Echo.webp', color: '#38bdf8', shortTip: 'Drones Yokai pour interrompre le plant à distance.' },
  { id: 'mozzie', name: 'Mozzie', side: 'def', roles: ['anti_intel', 'roamer'], icon: 'assets/gadget/Mozzie.webp', color: '#fbbf24', shortTip: 'Capture les drones ennemis et joue au C4.' },
  { id: 'doc', name: 'Doc', side: 'def', roles: ['anchor', 'flex'], icon: null, color: '#60a5fa', shortTip: 'Remaster Y11S4 : Moniteur E-HEAL pour soigner et réanimer à distance à travers la map.' },
  { id: 'rook', name: 'Rook', side: 'def', roles: ['anchor', 'flex'], icon: null, color: '#60a5fa', shortTip: 'Plaques d’armure pour toute l’équipe et tenue de ligne longue.' },
  { id: 'pulse', name: 'Pulse', side: 'def', roles: ['intel', 'roamer'], icon: null, color: '#38bdf8', shortTip: 'Capteur cardiaque sous le site pour C4 vertical.' },
  { id: 'thunderbird', name: 'Thunderbird', side: 'def', roles: ['flex', 'anchor'], icon: 'assets/gadget/Thunderbird.webp', color: '#22d3ee', shortTip: 'Buff Y11S4 : 4 stations Kóna (10s, anti-flash/étourdissement) et SMG MBZ-19.' },
  { id: 'frost', name: 'Frost', side: 'def', roles: ['trap', 'anchor'], icon: 'assets/gadget/Frost.webp', color: '#67e8f9', shortTip: 'Tapis sous les fenêtres clés et derrière bouclier.' },
  { id: 'thorn', name: 'Thorn', side: 'def', roles: ['trap', 'flex'], icon: 'assets/gadget/Thorn.webp', color: '#f472b6', shortTip: 'Razorblooms sur portes/fenêtres et combo barbelés.' },
  { id: 'ela', name: 'Ela', side: 'def', roles: ['trap', 'roamer'], icon: 'assets/gadget/Ela.webp', color: '#4ade80', shortTip: 'Mines Grzmot pour hold escaliers et couloirs.' },
  { id: 'solis', name: 'Solis', side: 'def', roles: ['anti_intel', 'roamer'], icon: null, color: '#38bdf8', shortTip: 'Détecte drones, gadgets électroniques et defuser.' },
  { id: 'vigil', name: 'Vigil', side: 'def', roles: ['roamer'], icon: null, color: '#94a3b8', shortTip: 'Roam agressif invisible aux drones.' },
  { id: 'kapkan', name: 'Kapkan', side: 'def', roles: ['trap', 'flex'], icon: null, color: '#ef4444', shortTip: 'Pièges EDD aux entrées pour punir les rushs.' },
  { id: 'tachanka', name: 'Tachanka', side: 'def', roles: ['anchor', 'denial'], icon: null, color: '#fb923c', shortTip: 'Lance-grenades incendiaire et LMG pour ouvrir les rotas.' },
  { id: 'caveira', name: 'Caveira', side: 'def', roles: ['roamer', 'intel'], icon: null, color: '#94a3b8', shortTip: 'Pas silencieux pour flank et interrogation.' },
  { id: 'alibi', name: 'Alibi', side: 'def', roles: ['roamer', 'intel'], icon: null, color: '#fb923c', shortTip: 'Prismas sur fenêtres et jeu agressif.' },
  { id: 'clash', name: 'Clash', side: 'def', roles: ['anchor', 'denial'], icon: null, color: '#60a5fa', shortTip: 'Bouclier CCE pour ralentir et bloquer un couloir.' },
  { id: 'warden', name: 'Warden', side: 'def', roles: ['anchor', 'anti_utility'], icon: null, color: '#38bdf8', shortTip: 'Contre smokes/flashes lors des executes + SMG MBZ-19 (64 balles) en Y11S4.' },
  { id: 'oryx', name: 'Oryx', side: 'def', roles: ['roamer'], icon: null, color: '#f87171', shortTip: 'Monte les trappes pour flank rapidement et contre les boucliers.' },
  { id: 'skopos', name: 'Skopós', side: 'def', roles: ['roamer', 'anchor', 'intel'], icon: null, color: '#38bdf8', shortTip: 'Double coque V10 pour tenir site et roam simultanément.' },
  { id: 'sentry', name: 'Sentry', side: 'def', roles: ['flex', 'denial'], icon: null, color: '#94a3b8', shortTip: 'Polyvalent avec double utilitaire défensif (C4, bouclier, prox).' },
  { id: 'denari', name: 'Denari', side: 'def', roles: ['denial', 'trap', 'anchor'], icon: null, color: '#fbbf24', shortTip: 'Connecteurs laser P.I.R.T. pour verrouiller les accès + Scorpion/FMG-9/Glaive-12.' },
  { id: 'noor', name: 'Noor', side: 'def', roles: ['denial', 'anti_utility', 'anchor'], icon: null, color: '#38bdf8', shortTip: 'Lance Horus perforant murs, sols et boucliers : contre-méta Montagne/plant.' },

  // ==================== ATTAQUE ====================
  { id: 'thermite', name: 'Thermite', side: 'atk', roles: ['hard_breach'], icon: 'assets/gadget/HardBreach.webp', color: '#fb923c', shortTip: 'Ouvre les grands murs extérieurs en un coup.' },
  { id: 'hibana', name: 'Hibana', side: 'atk', roles: ['hard_breach'], icon: 'assets/gadget/HardBreach.webp', color: '#f472b6', shortTip: 'Reine des trappes et des lignes de tir à distance.' },
  { id: 'ace', name: 'Ace', side: 'atk', roles: ['hard_breach', 'entry'], icon: 'assets/gadget/HardBreach.webp', color: '#38bdf8', shortTip: 'Hard-breach rapide à distance avec l’AK-12.' },
  { id: 'maverick', name: 'Maverick', side: 'atk', roles: ['hard_breach', 'anti_gadget'], icon: null, color: '#fbbf24', shortTip: 'Perce les murs électrifiés même sans Thatcher.' },
  { id: 'thatcher', name: 'Thatcher', side: 'atk', roles: ['anti_gadget', 'support'], icon: 'assets/gadget/EMP.webp', color: '#60a5fa', shortTip: 'Désactive Kaid, Bandit, Mute et pièges à travers les murs.' },
  { id: 'kali', name: 'Kali', side: 'atk', roles: ['anti_gadget', 'support'], icon: null, color: '#a78bfa', shortTip: 'Lances explosives anti-Kaid/Bandit quand Thatcher est banni.' },
  { id: 'twitch', name: 'Twitch', side: 'atk', roles: ['anti_gadget', 'intel'], icon: 'assets/gadget/Drone.webp', color: '#38bdf8', shortTip: 'Détruit Mira, Kaid, Fenrir et Jäger au drone.' },
  { id: 'osa', name: 'Osa', side: 'atk', roles: ['support', 'plant'], icon: 'assets/gadget/Shield.webp', color: '#38bdf8', shortTip: 'Boucliers Talon-8 pour sécuriser le plant et tenir les lignes.' },
  { id: 'nomad', name: 'Nomad', side: 'atk', roles: ['flank_watch', 'flex'], icon: 'assets/gadget/Nomad.webp', color: '#fbbf24', shortTip: 'Airjabs sur les escaliers et rotations pour bloquer le flank.' },
  { id: 'gridlock', name: 'Gridlock', side: 'atk', roles: ['flank_watch', 'plant'], icon: null, color: '#fb923c', shortTip: 'Trax Stingers pour bloquer les flanks et couvrir le plant.' },
  { id: 'capitao', name: 'Capitão', side: 'atk', roles: ['support', 'plant'], icon: null, color: '#4ade80', shortTip: 'Flèches fumigènes pour plant et feu pour déloger un anchor.' },
  { id: 'ying', name: 'Ying', side: 'atk', roles: ['entry', 'plant'], icon: 'assets/gadget/StunGrenade.webp', color: '#22d3ee', shortTip: 'Candelas pour prendre site et forcer le plant.' },
  { id: 'buck', name: 'Buck', side: 'atk', roles: ['vertical', 'entry'], icon: null, color: '#60a5fa', shortTip: 'Jeu vertical dessus/dessous et hard breach charges.' },
  { id: 'sledge', name: 'Sledge', side: 'atk', roles: ['vertical', 'soft_breach'], icon: 'assets/gadget/FragGrenade.webp', color: '#94a3b8', shortTip: 'Ouvre les sols, trappes soft et casse les gadgets.' },
  { id: 'ram', name: 'Ram', side: 'atk', roles: ['vertical', 'soft_breach'], icon: null, color: '#ef4444', shortTip: 'Char BU-GI dévaste le plafond au-dessus du site.' },
  { id: 'zero', name: 'Zero', side: 'atk', roles: ['intel', 'anti_gadget', 'flank_watch'], icon: 'assets/gadget/Zero.webp', color: '#4ade80', shortTip: 'Caméras Argus laser pour info et anti-Bandit/Mute.' },
  { id: 'grim', name: 'Grim', side: 'atk', roles: ['intel', 'plant'], icon: 'assets/gadget/Grim.webp', color: '#facc15', shortTip: 'Ruches Kawan pour débusquer les anchors et ping.' },
  { id: 'dokkaebi', name: 'Dokkaebi', side: 'atk', roles: ['intel', 'roam_clear'], icon: null, color: '#cbd5e1', shortTip: 'Appels pour clear les roamers et hack des caméras.' },
  { id: 'ash', name: 'Ash', side: 'atk', roles: ['entry', 'soft_breach'], icon: 'assets/gadget/BreachCharge.webp', color: '#f87171', shortTip: 'Entry rapide et destruction des boucliers, Maestro et Azami.' },
  { id: 'iana', name: 'Iana', side: 'atk', roles: ['entry', 'intel'], icon: null, color: '#e2e8f0', shortTip: 'Hologramme pour droner gratuitement avant d’entrer.' },
  { id: 'montagne', name: 'Montagne', side: 'atk', roles: ['shield', 'plant'], icon: 'assets/gadget/Shield.webp', color: '#60a5fa', shortTip: 'Prise d’espace frontale et protection du defuser.' },
  { id: 'jackal', name: 'Jackal', side: 'atk', roles: ['roam_clear'], icon: null, color: '#a855f7', shortTip: 'Chasse les roamers quand il n’est pas banni.' },
  { id: 'zofia', name: 'Zofia', side: 'atk', roles: ['entry', 'soft_breach'], icon: null, color: '#38bdf8', shortTip: 'Double impact pour casser utilitaires et mines concussives.' },
  { id: 'lion', name: 'Lion', side: 'atk', roles: ['intel', 'plant', 'roam_clear'], icon: null, color: '#facc15', shortTip: 'Scan global pour bloquer les retakes et punir les roamers.' },
  { id: 'finka', name: 'Finka', side: 'atk', roles: ['support', 'entry'], icon: null, color: '#facc15', shortTip: 'Boost adrénaline pour relever à distance et pousser site.' },
  { id: 'flores', name: 'Flores', side: 'atk', roles: ['anti_gadget', 'soft_breach'], icon: null, color: '#fb923c', shortTip: 'Drones RCE-Ratero pour détruire Azami, boucliers et Maestro.' },
  { id: 'brava', name: 'Brava', side: 'atk', roles: ['anti_gadget', 'intel'], icon: null, color: '#fbbf24', shortTip: 'Pirate les caméras, Maestro, Fenrir et Aruni adverses.' },
  { id: 'deimos', name: 'Deimos', side: 'atk', roles: ['roam_clear', 'intel'], icon: null, color: '#ef4444', shortTip: 'Traque en 1v1 un roamer précis grâce au DeathMARK.' },
  { id: 'iq', name: 'IQ', side: 'atk', roles: ['anti_gadget', 'roam_clear'], icon: null, color: '#a855f7', shortTip: 'Repère Valkyrie, Solis, Pulse et Fenrir à travers les murs.' },
  { id: 'blitz', name: 'Blitz', side: 'atk', roles: ['shield', 'entry'], icon: null, color: '#38bdf8', shortTip: 'Push agressif en duel rapproché avec bouclier flash.' },
  { id: 'fuze', name: 'Fuze', side: 'atk', roles: ['vertical', 'anti_gadget'], icon: null, color: '#ef4444', shortTip: 'Sous-munitions depuis le plafond pour nettoyer tous les gadgets.' },
  { id: 'glaz', name: 'Glaz', side: 'atk', roles: ['support', 'plant'], icon: null, color: '#eab308', shortTip: 'Lunette thermique à travers les smokes pour couvrir le plant.' },
  { id: 'blackbeard', name: 'Blackbeard', side: 'atk', roles: ['shield', 'support'], icon: null, color: '#f59e0b', shortTip: 'Bouclier HULL pour brèche et tenue de fenêtres.' },
  { id: 'nokk', name: 'Nøkk', side: 'atk', roles: ['entry', 'roam_clear'], icon: null, color: '#94a3b8', shortTip: 'Invisible aux caméras pour contourner la défense.' },
  { id: 'amaru', name: 'Amaru', side: 'atk', roles: ['entry'], icon: null, color: '#34d399', shortTip: 'Grappin Garra pour entrer instantanément par fenêtre ou trappe.' },
  { id: 'sens', name: 'Sens', side: 'atk', roles: ['support', 'plant'], icon: null, color: '#38bdf8', shortTip: 'Mur holographique R.O.U. pour couper les lignes et planter.' },
  { id: 'striker', name: 'Striker', side: 'atk', roles: ['hard_breach', 'anti_gadget', 'flex'], icon: null, color: '#94a3b8', shortTip: 'Combo EMP + Hard Breach autonome pour ouvrir un mur seul.' },
  { id: 'rauora', name: 'Rauora', side: 'atk', roles: ['plant', 'support'], icon: null, color: '#38bdf8', shortTip: 'Panneaux blindés D.O.M. sur portes pour isoler le site et sécuriser le post-plant.' },
  { id: 'solidsnake', name: 'Solid Snake', side: 'atk', roles: ['intel', 'entry', 'flex'], icon: null, color: '#38bdf8', shortTip: 'Radar Soliton MK III + récupération d’utilitaires (EMP/smokes/frags) sur les éliminations.' }
];

window.R6_DEFAULT_PROFILES = [
  {
    id: 'kanooo',
    name: 'KanOoO.',
    dataVersion: 2,
    rolePref: 'Stats Classé · Toutes saisons (Y8S1+)',
    isDefault: true,
    ops: {
      // Défense (35 opérateurs joués en Classé)
      kaid: { affinity: 'main', kd: 1.18, wr: 59.8, hs: 46.7, rounds: 333, note: '' },
      bandit: { affinity: 'main', kd: 1.48, wr: 69.4, hs: 59.8, rounds: 134, note: '' },
      thorn: { affinity: 'main', kd: 1.41, wr: 64.7, hs: 55.9, rounds: 119, note: '' },
      mute: { affinity: 'main', kd: 1.37, wr: 56.6, hs: 43.7, rounds: 122, note: '' },
      aruni: { affinity: 'main', kd: 1.62, wr: 59.6, hs: 41.9, rounds: 94, note: '' },
      castle: { affinity: 'comfort', kd: 1.02, wr: 60.5, hs: 50.5, rounds: 152, note: '' },
      azami: { affinity: 'comfort', kd: 0.94, wr: 58.5, hs: 55.1, rounds: 135, note: '' },
      mira: { affinity: 'comfort', kd: 1.31, wr: 53.1, hs: 61.8, rounds: 96, note: '' },
      frost: { affinity: 'comfort', kd: 1.22, wr: 58.0, hs: 46.3, rounds: 81, note: '' },
      melusi: { affinity: 'comfort', kd: 1.09, wr: 68.0, hs: 69.4, rounds: 75, note: '' },
      smoke: { affinity: 'comfort', kd: 0.90, wr: 58.0, hs: 31.6, rounds: 69, note: '' },
      valkyrie: { affinity: 'comfort', kd: 1.18, wr: 47.8, hs: 62.5, rounds: 46, note: '' },
      skopos: { affinity: 'comfort', kd: 1.50, wr: 70.6, hs: 60.0, rounds: 34, note: '' },
      fenrir: { affinity: null, kd: 1.28, wr: 43.2, hs: 59.4, rounds: 37, note: '' },
      solis: { affinity: null, kd: 1.42, wr: 50.0, hs: 58.8, rounds: 36, note: '' },
      maestro: { affinity: null, kd: 1.77, wr: 69.7, hs: 43.5, rounds: 33, note: '' },
      warden: { affinity: null, kd: 1.00, wr: 46.7, hs: 45.5, rounds: 30, note: '' },
      lesion: { affinity: null, kd: 1.45, wr: 66.7, hs: 55.2, rounds: 30, note: '' },
      jager: { affinity: null, kd: 1.17, wr: 65.4, hs: 66.7, rounds: 26, note: '' },
      denari: { affinity: null, kd: 1.14, wr: 60.9, hs: 68.8, rounds: 23, note: '' },
      clash: { affinity: null, kd: 1.00, wr: 59.1, hs: 75.0, rounds: 22, note: '' },
      tubarao: { affinity: null, kd: 1.69, wr: 52.4, hs: 22.7, rounds: 21, note: '' },
      ela: { affinity: null, kd: 2.29, wr: 69.2, hs: 75.0, rounds: 13, note: '' },
      kapkan: { affinity: null, kd: 2.80, wr: 75.0, hs: 42.9, rounds: 12, note: '' },
      caveira: { affinity: null, kd: 0.55, wr: 83.3, hs: 0.0, rounds: 12, note: '' },
      wamai: { affinity: null, kd: 0.38, wr: 33.3, hs: 100.0, rounds: 9, note: '' },
      vigil: { affinity: null, kd: 2.25, wr: 37.5, hs: 22.2, rounds: 8, note: '' },
      tachanka: { affinity: null, kd: 1.00, wr: 60.0, hs: 75.0, rounds: 5, note: '' },
      pulse: { affinity: null, kd: 0.00, wr: 100.0, hs: 0.0, rounds: 3, note: '' },
      rook: { affinity: null, kd: 2.00, wr: 66.7, hs: 50.0, rounds: 3, note: '' },
      goyo: { affinity: null, kd: 2.00, wr: 50.0, hs: 50.0, rounds: 2, note: '' },
      alibi: { affinity: null, kd: 2.00, wr: 0.0, hs: 25.0, rounds: 2, note: '' },
      thunderbird: { affinity: null, kd: 0.00, wr: 0.0, hs: 0.0, rounds: 1, note: '' },
      doc: { affinity: null, kd: 1.00, wr: 0.0, hs: 0.0, rounds: 1, note: '' },
      echo: { affinity: null, kd: 0.00, wr: 100.0, hs: 0.0, rounds: 1, note: '' },

      // Attaque (36 opérateurs joués en Classé)
      thermite: { affinity: 'main', kd: 1.31, wr: 48.0, hs: 53.1, rounds: 98, note: '' },
      thatcher: { affinity: 'main', kd: 1.43, wr: 45.7, hs: 57.8, rounds: 92, note: '' },
      hibana: { affinity: 'main', kd: 1.09, wr: 44.4, hs: 58.1, rounds: 126, note: '' },
      osa: { affinity: 'main', kd: 1.10, wr: 58.2, hs: 67.4, rounds: 67, note: '' },
      ace: { affinity: 'main', kd: 1.21, wr: 49.1, hs: 48.8, rounds: 53, note: '' },
      dokkaebi: { affinity: 'comfort', kd: 0.88, wr: 38.9, hs: 57.7, rounds: 180, note: '' },
      nomad: { affinity: 'comfort', kd: 1.14, wr: 39.2, hs: 68.8, rounds: 97, note: '' },
      solidsnake: { affinity: 'comfort', kd: 1.04, wr: 44.6, hs: 52.8, rounds: 92, note: '' },
      capitao: { affinity: 'comfort', kd: 0.92, wr: 47.1, hs: 61.7, rounds: 87, note: '' },
      buck: { affinity: 'comfort', kd: 1.02, wr: 40.8, hs: 60.8, rounds: 71, note: '' },
      iana: { affinity: 'comfort', kd: 1.31, wr: 44.4, hs: 54.9, rounds: 63, note: '' },
      gridlock: { affinity: 'comfort', kd: 0.94, wr: 44.8, hs: 63.0, rounds: 67, note: '' },
      grim: { affinity: 'comfort', kd: 1.00, wr: 36.9, hs: 73.8, rounds: 84, note: '' },
      blackbeard: { affinity: null, kd: 0.65, wr: 43.2, hs: 48.3, rounds: 118, note: '' },
      blitz: { affinity: null, kd: 0.79, wr: 45.0, hs: 45.0, rounds: 100, note: '' },
      montagne: { affinity: null, kd: 0.76, wr: 42.0, hs: 70.3, rounds: 69, note: '' },
      striker: { affinity: null, kd: 1.67, wr: 36.4, hs: 75.6, rounds: 44, note: '' },
      glaz: { affinity: null, kd: 1.30, wr: 47.7, hs: 38.5, rounds: 44, note: '' },
      flores: { affinity: null, kd: 0.89, wr: 40.0, hs: 44.0, rounds: 40, note: '' },
      deimos: { affinity: null, kd: 1.14, wr: 26.3, hs: 34.4, rounds: 38, note: '' },
      rauora: { affinity: null, kd: 1.18, wr: 54.8, hs: 46.2, rounds: 31, note: '' },
      ram: { affinity: null, kd: 0.78, wr: 39.3, hs: 57.1, rounds: 28, note: '' },
      maverick: { affinity: null, kd: 0.81, wr: 50.0, hs: 61.5, rounds: 24, note: '' },
      brava: { affinity: null, kd: 1.17, wr: 66.7, hs: 57.1, rounds: 15, note: '' },
      finka: { affinity: null, kd: 1.25, wr: 42.9, hs: 80.0, rounds: 14, note: '' },
      ying: { affinity: null, kd: 0.60, wr: 38.5, hs: 33.3, rounds: 13, note: '' },
      fuze: { affinity: null, kd: 1.00, wr: 53.8, hs: 37.5, rounds: 13, note: '' },
      twitch: { affinity: null, kd: 0.89, wr: 38.5, hs: 37.5, rounds: 13, note: '' },
      lion: { affinity: null, kd: 0.60, wr: 45.5, hs: 50.0, rounds: 11, note: '' },
      zofia: { affinity: null, kd: 0.33, wr: 28.6, hs: 0.0, rounds: 7, note: '' },
      ash: { affinity: null, kd: 0.83, wr: 50.0, hs: 80.0, rounds: 6, note: '' },
      sledge: { affinity: null, kd: 0.50, wr: 33.3, hs: 0.0, rounds: 6, note: '' },
      jackal: { affinity: null, kd: 0.50, wr: 60.0, hs: 100.0, rounds: 5, note: '' },
      kali: { affinity: null, kd: 0.00, wr: 50.0, hs: 0.0, rounds: 4, note: '' },
      amaru: { affinity: null, kd: 1.50, wr: 33.3, hs: 33.3, rounds: 3, note: '' },
      iq: { affinity: null, kd: 0.00, wr: 100.0, hs: 0.0, rounds: 1, note: '' }
    },
    mapStats: {
      clubhouse: { def: '56.3%', atk: '48.4%', wr: '60.3%', matches: 58, kd: 1.00 },
      chalet: { def: '63.2%', atk: '45.3%', wr: '62.3%', matches: 53, kd: 1.18 },
      oregon: { def: '61.7%', atk: '48.5%', wr: '62.3%', matches: 53, kd: 1.24 },
      coastline: { def: '54.6%', atk: '47.6%', wr: '51.0%', matches: 51, kd: 1.01 },
      villa: { def: '63.4%', atk: '38.1%', wr: '55.6%', matches: 45, kd: 1.10 },
      kafe: { def: '58.9%', atk: '48.8%', wr: '53.7%', matches: 41, kd: 1.03 },
      border: { def: '61.0%', atk: '44.4%', wr: '52.8%', matches: 36, kd: 1.16 },
      bank: { def: '57.3%', atk: '48.1%', wr: '53.6%', matches: 28, kd: 1.11 },
      consulate: { def: '64.8%', atk: '41.5%', wr: '57.7%', matches: 26, kd: 1.22 },
      labs: { def: '56.2%', atk: '46.5%', wr: '48.0%', matches: 25, kd: 1.27 },
      fortress: { def: '67.7%', atk: '39.1%', wr: '57.9%', matches: 19, kd: 1.37 },
      kanal: { def: '59.4%', atk: '28.8%', wr: '42.1%', matches: 19, kd: 0.80 },
      outback: { def: '70.5%', atk: '43.2%', wr: '73.3%', matches: 15, kd: 1.25 },
      lair: { def: '36.0%', atk: '36.0%', wr: '22.2%', matches: 9, kd: 0.66 }
    }
  },
  {
    id: 'pote1',
    name: 'Pote #1 (Exemple)',
    rolePref: 'Entry / Roamer / Intel',
    isDefault: false,
    ops: {
      buck: { affinity: 'main', kd: 1.28, wr: 55.0, hs: 48.0, rounds: 185, note: '' },
      ash: { affinity: 'main', kd: 1.32, wr: 54.0, hs: 51.0, rounds: 170, note: '' },
      ying: { affinity: 'comfort', kd: 1.18, wr: 56.5, hs: null, rounds: 96, note: '' },
      dokkaebi: { affinity: 'comfort', kd: 1.22, wr: 57.0, hs: null, rounds: 84, note: '' },
      zero: { affinity: 'comfort', kd: 1.15, wr: null, hs: null, rounds: 62, note: '' },
      valkyrie: { affinity: 'main', kd: 1.29, wr: 58.0, hs: null, rounds: 192, note: '' },
      smoke: { affinity: 'main', kd: 1.16, wr: 57.5, hs: null, rounds: 158, note: '' },
      lesion: { affinity: 'main', kd: 1.34, wr: 56.0, hs: null, rounds: 144, note: '' },
      fenrir: { affinity: 'comfort', kd: 1.26, wr: 59.0, hs: null, rounds: 95, note: '' },
      jager: { affinity: 'comfort', kd: 1.21, wr: null, hs: null, rounds: 80, note: '' }
    },
    mapStats: {}
  }
];

window.R6Recommender = (() => {
  const opMap = {};
  window.R6_OPERATORS.forEach(op => {
    op.icon = `assets/operators/${op.id}.png`;
    opMap[op.id] = op;
  });

  function getOp(id) {
    return opMap[id] || null;
  }

  function getOpIcon(opOrId) {
    const id = typeof opOrId === 'string' ? opOrId : (opOrId && opOrId.id);
    if (!id) return '';
    return (opMap[id] && opMap[id].icon) || `assets/operators/${id}.png`;
  }

  function getOpRounds(pOp) {
    if (!pOp || typeof pOp !== 'object') return null;
    if (pOp.rounds != null && pOp.rounds !== '') {
      const n = Math.round(Number(pOp.rounds));
      if (!Number.isNaN(n) && n > 0) return n;
    }
    if (typeof pOp.note === 'string') {
      const m = pOp.note.match(/(?:^|\D)(\d{1,5})\s*rds?/i);
      if (m) return parseInt(m[1], 10);
    }
    return null;
  }

  function formatPlayerStats(pOp) {
    if (!pOp) return '';
    const parts = [];
    if (pOp.kd != null && pOp.kd !== '') parts.push(`${Number(pOp.kd).toFixed(2)} K/D`);
    if (pOp.wr != null && pOp.wr !== '') parts.push(`${Number(pOp.wr).toFixed(1)}% W`);
    if (pOp.hs != null && pOp.hs !== '') parts.push(`${Number(pOp.hs).toFixed(1)}% HS`);
    return parts.join(' · ');
  }

  function scoreOperator(op, profile, siteEntry, roleWeights) {
    let score = 20;
    const badges = [];
    const pOp = (profile && profile.ops && profile.ops[op.id]) || null;

    if (siteEntry) {
      if (siteEntry.tier === 'S') {
        score += 44;
        badges.push({ label: 'Méta (S)', tone: 'orange' });
      } else if (siteEntry.tier === 'A') {
        score += 34;
        badges.push({ label: 'Méta (A)', tone: 'amber' });
      } else {
        score += 25;
        badges.push({ label: 'Option (B)', tone: 'zinc' });
      }
    } else if (roleWeights) {
      let rw = 0;
      op.roles.forEach(r => { if (roleWeights[r]) rw = Math.max(rw, roleWeights[r]); });
      score += Math.min(20, rw * 0.75);
      if (rw >= 20) badges.push({ label: 'Bon rôle ici', tone: 'zinc' });
    }

    const rds = getOpRounds(pOp) || 0;
    if (pOp) {
      const conf = rds > 0 ? Math.min(1, rds / 50) : 0.4;
      if (rds > 0) {
        score += Math.min(8, Math.log10(rds + 1) * 3.1);
      }
      if (pOp.affinity === 'main') {
        score += 9;
        badges.push({ label: 'Main', tone: 'emerald' });
      } else if (pOp.affinity === 'comfort') {
        score += 5;
        badges.push({ label: 'Confort', tone: 'sky' });
      }
      if (pOp.kd != null && !Number.isNaN(Number(pOp.kd))) {
        const kdBonus = Math.max(-5, Math.min(10, (Number(pOp.kd) - 1.0) * 14)) * conf;
        score += kdBonus;
      }
      if (pOp.wr != null && !Number.isNaN(Number(pOp.wr))) {
        const wrBase = op.side === 'atk' ? 45 : 56;
        const wrBonus = Math.max(-5, Math.min(8, (Number(pOp.wr) - wrBase) * 0.45)) * conf;
        score += wrBonus;
      }
      if (pOp.hs != null && !Number.isNaN(Number(pOp.hs)) && Number(pOp.hs) >= 55) {
        score += 1.5 * conf;
      }
    }

    const finalScore = Math.max(15, Math.min(98, Math.round(score)));
    return {
      op,
      score: finalScore,
      rounds: rds,
      badges,
      playerStats: formatPlayerStats(pOp),
      playerNote: pOp && pOp.note ? pOp.note : '',
      affinity: pOp ? pOp.affinity : null,
      reason: siteEntry ? siteEntry.reason : op.shortTip,
      mission: siteEntry ? siteEntry.mission : op.shortTip,
      roleTag: siteEntry ? siteEntry.roleTag : (op.roles[0] || 'Flex')
    };
  }

  function sortScoredList(scored) {
    scored.sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return (b.rounds || 0) - (a.rounds || 0);
    });
    return scored;
  }

  function recommendForSite(profile, map, site, side) {
    const candidates = window.R6_OPERATORS.filter(o => o.side === side);
    if (!map || !map.calibrated || !site || !site[side === 'def' ? 'defense' : 'attack']) {
      return recommendForMap(profile, map, side);
    }
    const sideData = site[side === 'def' ? 'defense' : 'attack'];
    const entryById = {};
    (sideData.recommendedOps || []).forEach(e => { entryById[e.opId] = e; });

    const scored = candidates.map(op =>
      scoreOperator(op, profile, entryById[op.id] || null, sideData.roleWeights || {})
    );

    return sortScoredList(scored);
  }

  function recommendForMap(profile, map, side) {
    const setupMap = window.R6_SETUPS && window.R6_SETUPS[map.id];
    const candidates = window.R6_OPERATORS.filter(o => o.side === side);

    if (map && map.calibrated && setupMap && setupMap.sites && setupMap.sites.length > 0) {
      const agg = {};
      candidates.forEach(op => { agg[op.id] = { sum: 0, count: 0, bestItem: null }; });
      setupMap.sites.forEach((site, idx) => {
        const weight = idx === 0 ? 1.4 : (idx === 1 ? 1.2 : 0.85);
        const list = recommendForSite(profile, map, site, side);
        list.forEach(item => {
          agg[item.op.id].sum += item.score * weight;
          agg[item.op.id].count += weight;
          if (!agg[item.op.id].bestItem || item.score > agg[item.op.id].bestItem.score) {
            agg[item.op.id].bestItem = item;
          }
        });
      });
      const res = candidates.map(op => {
        const a = agg[op.id];
        return {
          ...a.bestItem,
          score: Math.min(98, Math.round(a.sum / a.count))
        };
      });
      return sortScoredList(res);
    }

    const fb = map.fallbackMeta || { atk: [], def: [] };
    const fbIds = side === 'def' ? (fb.def || []) : (fb.atk || []);
    const scored = candidates.map(op => {
      const idx = fbIds.indexOf(op.id);
      const tier = idx >= 0 ? (idx < 2 ? 'S' : (idx < 4 ? 'A' : 'B')) : null;
      const fakeEntry = idx >= 0 ? {
        opId: op.id,
        tier,
        roleTag: op.roles[0] || 'Flex',
        reason: `Pick fort sur ${map.name} : ${op.shortTip}`,
        mission: op.shortTip
      } : null;
      return scoreOperator(op, profile, fakeEntry, {});
    });
    return sortScoredList(scored);
  }

  function recommendSquad(profiles, map, site, side) {
    const taken = new Set();
    return (profiles || []).slice(0, 5).map(prof => {
      const ranked = recommendForSite(prof, map, site, side);
      const pick = ranked.find(r => !taken.has(r.op.id)) || ranked[0];
      if (pick) taken.add(pick.op.id);
      return { profile: prof, pick };
    });
  }

  return {
    getOp,
    getOpIcon,
    getOpRounds,
    formatPlayerStats,
    recommendForSite,
    recommendForMap,
    recommendSquad
  };
})();
