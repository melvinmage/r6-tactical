window.R6_GADGETS = [
  // Wall & Défense
  { id: 'Reinforcement', label: 'Renfo', category: 'Wall & Défense', icon: 'assets/gadget/Reinforcement.webp' },
  { id: 'Rotation', label: 'Rota', category: 'Wall & Défense', icon: 'assets/gadget/Rotation.webp' },
  { id: 'Barricade', label: 'Barricade', category: 'Wall & Défense', icon: 'assets/gadget/Barricade.webp' },
  { id: 'Kaid', label: 'Kaid', category: 'Wall & Défense', icon: 'assets/gadget/Kaid.webp' },
  { id: 'Bandit', label: 'Bandit', category: 'Wall & Défense', icon: 'assets/gadget/Bandit.webp' },
  { id: 'Mute', label: 'Mute', category: 'Wall & Défense', icon: 'assets/gadget/Mute.webp' },
  { id: 'Tubarao', label: 'Tubarão', category: 'Wall & Défense', icon: 'assets/gadget/Tubarao.webp' },
  { id: 'Azami', label: 'Azami', category: 'Wall & Défense', icon: 'assets/gadget/Azami.webp' },
  { id: 'Jager', label: 'Jäger', category: 'Wall & Défense', icon: 'assets/gadget/Jager.webp' },
  { id: 'Wamai', label: 'Wamai', category: 'Wall & Défense', icon: 'assets/gadget/Wamai.webp' },
  { id: 'Shield', label: 'Bouclier', category: 'Wall & Défense', icon: 'assets/gadget/Shield.webp' },

  // Pièges & Intel
  { id: 'Valkyrie', label: 'Valkyrie', category: 'Pièges & Intel', icon: 'assets/gadget/Valkyrie.webp' },
  { id: 'Fenrir', label: 'Fenrir', category: 'Pièges & Intel', icon: 'assets/gadget/Fenrir.webp' },
  { id: 'Lesion', label: 'Lesion', category: 'Pièges & Intel', icon: 'assets/gadget/Lesion.webp' },
  { id: 'MelusiBanshee', label: 'Melusi', category: 'Pièges & Intel', icon: 'assets/gadget/MelusiBanshee.webp' },
  { id: 'Maestro', label: 'Maestro', category: 'Pièges & Intel', icon: 'assets/gadget/Maestro.webp' },
  { id: 'Echo', label: 'Echo', category: 'Pièges & Intel', icon: 'assets/gadget/Echo.webp' },
  { id: 'Mozzie', label: 'Mozzie', category: 'Pièges & Intel', icon: 'assets/gadget/Mozzie.webp' },
  { id: 'Frost', label: 'Frost', category: 'Pièges & Intel', icon: 'assets/gadget/Frost.webp' },
  { id: 'Thorn', label: 'Thorn', category: 'Pièges & Intel', icon: 'assets/gadget/Thorn.webp' },
  { id: 'Ela', label: 'Ela', category: 'Pièges & Intel', icon: 'assets/gadget/Ela.webp' },
  { id: 'ProximityMine', label: 'Prox Mine', category: 'Pièges & Intel', icon: 'assets/gadget/ProximityMine.webp' },

  // Denial & Soin
  { id: 'Smoke', label: 'Smoke', category: 'Denial & Util', icon: 'assets/gadget/Smoke.webp' },
  { id: 'ToxicBabe', label: 'Gaz Smoke', category: 'Denial & Util', icon: 'assets/gadget/ToxicBabe.webp' },
  { id: 'Goyo', label: 'Goyo', category: 'Denial & Util', icon: 'assets/gadget/Goyo.webp' },
  { id: 'Thunderbird', label: 'Kóna', category: 'Denial & Util', icon: 'assets/gadget/Thunderbird.webp' },
  { id: 'NitroCell', label: 'C4', category: 'Denial & Util', icon: 'assets/gadget/NitroCell.webp' },
  { id: 'ImpactGrenade', label: 'Impact', category: 'Denial & Util', icon: 'assets/gadget/ImpactGrenade.webp' },
  { id: 'Barb', label: 'Barbelé', category: 'Denial & Util', icon: 'assets/gadget/Barb.webp' },

  // Attaque
  { id: 'HardBreach', label: 'Hard Breach', category: 'Attaque', icon: 'assets/gadget/HardBreach.webp' },
  { id: 'HardBreachCharge', label: 'Breach Sec.', category: 'Attaque', icon: 'assets/gadget/HardBreachCharge.webp' },
  { id: 'EMP', label: 'EMP', category: 'Attaque', icon: 'assets/gadget/EMP.webp' },
  { id: 'Nomad', label: 'Airjab', category: 'Attaque', icon: 'assets/gadget/Nomad.webp' },
  { id: 'Grim', label: 'Grim', category: 'Attaque', icon: 'assets/gadget/Grim.webp' },
  { id: 'Zero', label: 'Zero Cam', category: 'Attaque', icon: 'assets/gadget/Zero.webp' },
  { id: 'Drone', label: 'Drone', category: 'Attaque', icon: 'assets/gadget/Drone.webp' },
  { id: 'BreachCharge', label: 'Soft Breach', category: 'Attaque', icon: 'assets/gadget/BreachCharge.webp' },
  { id: 'FragGrenade', label: 'Frag', category: 'Attaque', icon: 'assets/gadget/FragGrenade.webp' },
  { id: 'StunGrenade', label: 'Flash', category: 'Attaque', icon: 'assets/gadget/StunGrenade.webp' },
  { id: 'Defuser', label: 'Plant / Defuser', category: 'Attaque', icon: 'assets/gadget/Defuser.webp' }
];

window.R6_MAPS = [
  {
    id: 'oregon',
    name: 'Oregon',
    hasGuide: true,
    calibrated: true,
    rankedPool: true,
    fallbackMeta: { topSiteName: '1er étage · Kids / Dorms', atk: ['ace', 'solidsnake', 'grim', 'hibana', 'buck', 'rauora'], def: ['azami', 'kaid', 'denari', 'noor', 'mute', 'fenrir'] },
    floors: [
      { id: 'b1', short: '-1', label: 'Sous-sol', img: 'assets/map2d/oregon-b1.jpg', focusBounds: { x: 650, y: 50, w: 720, h: 770 } },
      { id: '1f', short: '0', label: 'Rez-de-chaussée', img: 'assets/map2d/oregon-1f.jpg', focusBounds: { x: 245, y: 55, w: 1080, h: 770 } },
      { id: '2f', short: '1', label: '1er étage', img: 'assets/map2d/oregon-2f.jpg', focusBounds: { x: 245, y: 55, w: 1080, h: 770 } },
      { id: '3f', short: '2', label: 'Tour / Toit', img: 'assets/map2d/oregon-3f.jpg', focusBounds: { x: 245, y: 55, w: 1080, h: 770 } }
    ]
  },
  {
    id: 'bank',
    name: 'Bank',
    hasGuide: true,
    calibrated: false,
    rankedPool: true,
    fallbackMeta: { topSiteName: 'Sous-sol · Lockers / CCTV', atk: ['ace', 'hibana', 'grim', 'solidsnake', 'thermite', 'rauora'], def: ['kaid', 'mira', 'azami', 'denari', 'smoke', 'noor'] },
    floors: [
      { id: 'b1', short: '-1', label: 'Sous-sol', img: 'assets/map2d/bank-1.jpg', focusBounds: { x: 368, y: 54, w: 892, h: 780 } },
      { id: '1f', short: '0', label: 'Rez-de-chaussée', img: 'assets/map2d/bank-2.jpg', focusBounds: { x: 458, y: 134, w: 754, h: 586 } },
      { id: '2f', short: '1', label: '1er étage', img: 'assets/map2d/bank-3.jpg', focusBounds: { x: 456, y: 134, w: 784, h: 604 } },
      { id: 'roof', short: '2', label: 'Toit', img: 'assets/map2d/bank-4.jpg', focusBounds: { x: 380, y: 90, w: 880, h: 700 } }
    ]
  },
  {
    id: 'clubhouse',
    name: 'Clubhouse',
    hasGuide: true,
    calibrated: false,
    rankedPool: true,
    fallbackMeta: { topSiteName: '1er étage · CCTV / Cash Room', atk: ['ace', 'thatcher', 'hibana', 'solidsnake', 'thermite', 'grim'], def: ['kaid', 'bandit', 'azami', 'denari', 'aruni', 'fenrir'] },
    floors: [
      { id: 'b1', short: '-1', label: 'Sous-sol', img: 'assets/map2d/clubhouse-1.jpg', focusBounds: { x: 674, y: 102, w: 550, h: 620 } },
      { id: '1f', short: '0', label: 'Rez-de-chaussée', img: 'assets/map2d/clubhouse-2.jpg', focusBounds: { x: 310, y: 60, w: 980, h: 726 } },
      { id: '2f', short: '1', label: '1er étage', img: 'assets/map2d/clubhouse-3.jpg', focusBounds: { x: 640, y: 96, w: 582, h: 706 } },
      { id: 'roof', short: '2', label: 'Toit', img: 'assets/map2d/clubhouse-4.jpg', focusBounds: { x: 300, y: 60, w: 980, h: 760 } }
    ]
  },
  {
    id: 'chalet',
    name: 'Chalet',
    hasGuide: true,
    calibrated: false,
    rankedPool: true,
    fallbackMeta: { topSiteName: '1er étage · Bureau / Suite', atk: ['ace', 'solidsnake', 'thatcher', 'thermite', 'nomad', 'buck'], def: ['bandit', 'kaid', 'azami', 'denari', 'fenrir', 'mute'] },
    floors: [
      { id: 'b1', short: '-1', label: 'Sous-sol', img: 'assets/map2d/chalet-1.jpg', focusBounds: { x: 558, y: 46, w: 644, h: 810 } },
      { id: '1f', short: '0', label: 'Rez-de-chaussée', img: 'assets/map2d/chalet-2.jpg', focusBounds: { x: 540, y: 36, w: 586, h: 824 } },
      { id: '2f', short: '1', label: '1er étage', img: 'assets/map2d/chalet-3.jpg', focusBounds: { x: 534, y: 26, w: 598, h: 850 } },
      { id: 'roof', short: '2', label: 'Toit', img: 'assets/map2d/chalet-4.jpg', focusBounds: { x: 500, y: 30, w: 660, h: 840 } }
    ]
  },
  {
    id: 'border',
    name: 'Border',
    hasGuide: true,
    calibrated: false,
    rankedPool: true,
    fallbackMeta: { topSiteName: '1er étage · Armurerie / Archives', atk: ['ace', 'solidsnake', 'grim', 'thermite', 'osa', 'nomad'], def: ['bandit', 'azami', 'denari', 'mute', 'noor', 'fenrir'] },
    floors: [
      { id: '1f', short: '0', label: 'Rez-de-chaussée', img: 'assets/map2d/border-1.jpg', focusBounds: { x: 468, y: 128, w: 694, h: 602 } },
      { id: '2f', short: '1', label: '1er étage', img: 'assets/map2d/border-2.jpg', focusBounds: { x: 468, y: 120, w: 702, h: 614 } },
      { id: 'roof', short: '2', label: 'Toit', img: 'assets/map2d/border-3.jpg', focusBounds: { x: 440, y: 100, w: 760, h: 660 } }
    ]
  },
  {
    id: 'consulate',
    name: 'Consulate',
    hasGuide: true,
    calibrated: false,
    rankedPool: true,
    fallbackMeta: { topSiteName: '1er étage · Bureau Consul / Réunion', atk: ['ace', 'thatcher', 'solidsnake', 'thermite', 'rauora', 'nomad'], def: ['kaid', 'bandit', 'denari', 'aruni', 'mira', 'noor'] },
    floors: [
      { id: 'b1', short: '-1', label: 'Sous-sol', img: 'assets/map2d/consulate-1.jpg', focusBounds: { x: 776, y: 432, w: 368, h: 202 } },
      { id: '1f', short: '0', label: 'Rez-de-chaussée', img: 'assets/map2d/consulate-2.jpg', focusBounds: { x: 816, y: 430, w: 324, h: 246 } },
      { id: '2f', short: '1', label: '1er étage', img: 'assets/map2d/consulate-3.jpg', focusBounds: { x: 816, y: 432, w: 332, h: 216 } },
      { id: 'roof', short: '2', label: 'Toit', img: 'assets/map2d/consulate-4.jpg', focusBounds: { x: 760, y: 400, w: 420, h: 280 } }
    ]
  },

  // ==================== 8 MAPS DU POOL RANKED ====================
  {
    id: 'villa',
    name: 'Villa',
    hasGuide: true,
    calibrated: false,
    rankedPool: true,
    fallbackMeta: { topSiteName: '1er étage · Aviator / Games', atk: ['solidsnake', 'grim', 'hibana', 'buck', 'nomad', 'rauora'], def: ['noor', 'azami', 'mira', 'fenrir', 'denari', 'mute'] },
    floors: [
      { id: 'b1', short: '-1', label: 'Sous-sol', img: 'assets/map2d/villa-1.jpg', focusBounds: { x: 1008, y: 198, w: 222, h: 200 } },
      { id: '1f', short: '0', label: 'Rez-de-chaussée', img: 'assets/map2d/villa-2.jpg', focusBounds: { x: 900, y: 188, w: 330, h: 376 } },
      { id: '2f', short: '1', label: '1er étage', img: 'assets/map2d/villa-3.jpg', focusBounds: { x: 938, y: 178, w: 276, h: 392 } },
      { id: 'roof', short: '2', label: 'Toit', img: 'assets/map2d/villa-4.jpg', focusBounds: { x: 900, y: 175, w: 330, h: 400 } }
    ]
  },
  {
    id: 'kafe',
    name: 'Kafe Dostoyevsky',
    hasGuide: true,
    calibrated: false,
    rankedPool: true,
    fallbackMeta: { topSiteName: '2ème étage · Bar / Cocktail', atk: ['ace', 'grim', 'hibana', 'solidsnake', 'buck', 'rauora'], def: ['azami', 'denari', 'aruni', 'kaid', 'noor', 'smoke'] },
    floors: [
      { id: '1f', short: '0', label: 'Rez-de-chaussée', img: 'assets/map2d/kafe-dostoyevsky-1.jpg', focusBounds: { x: 920, y: 424, w: 216, h: 170 } },
      { id: '2f', short: '1', label: '1er étage', img: 'assets/map2d/kafe-dostoyevsky-2.jpg', focusBounds: { x: 964, y: 420, w: 180, h: 160 } },
      { id: '3f', short: '2', label: '2ème étage', img: 'assets/map2d/kafe-dostoyevsky-3.jpg', focusBounds: { x: 968, y: 420, w: 184, h: 162 } },
      { id: 'roof', short: '3', label: 'Toit', img: 'assets/map2d/kafe-dostoyevsky-4.jpg', focusBounds: { x: 920, y: 415, w: 230, h: 185 } }
    ]
  },
  {
    id: 'kanal',
    name: 'Kanal',
    hasGuide: true,
    calibrated: false,
    rankedPool: true,
    fallbackMeta: { topSiteName: '2ème étage · Serveurs / Radar', atk: ['ace', 'thatcher', 'thermite', 'solidsnake', 'hibana', 'nomad'], def: ['kaid', 'bandit', 'denari', 'aruni', 'mute', 'fenrir'] },
    floors: [
      { id: 'b1', short: '-1', label: 'Sous-sol', img: 'assets/map2d/kanal-1.jpg', focusBounds: { x: 840, y: 388, w: 310, h: 192 } },
      { id: '1f', short: '0', label: 'Rez-de-chaussée', img: 'assets/map2d/kanal-2.jpg', focusBounds: { x: 840, y: 388, w: 310, h: 192 } },
      { id: '2f', short: '1', label: '1er étage', img: 'assets/map2d/kanal-3.jpg', focusBounds: { x: 840, y: 384, w: 296, h: 202 } },
      { id: '3f', short: '2', label: '2ème étage', img: 'assets/map2d/kanal-4.jpg', focusBounds: { x: 916, y: 384, w: 248, h: 168 } },
      { id: 'roof', short: '3', label: 'Toit', img: 'assets/map2d/kanal-5.jpg', focusBounds: { x: 840, y: 380, w: 330, h: 210 } }
    ]
  },
  {
    id: 'coastline',
    name: 'Coastline',
    hasGuide: true,
    calibrated: false,
    rankedPool: true,
    fallbackMeta: { topSiteName: '1er étage · Hookah / Billard', atk: ['solidsnake', 'grim', 'nomad', 'rauora', 'osa', 'buck'], def: ['fenrir', 'denari', 'mute', 'melusi', 'thorn', 'doc'] },
    floors: [
      { id: '1f', short: '0', label: 'Rez-de-chaussée', img: 'assets/map2d/coastline-1.jpg', focusBounds: { x: 446, y: 206, w: 598, h: 474 } },
      { id: '2f', short: '1', label: '1er étage', img: 'assets/map2d/coastline-2.jpg', focusBounds: { x: 446, y: 206, w: 598, h: 474 } },
      { id: 'roof', short: '2', label: 'Toit', img: 'assets/map2d/coastline-3.jpg', focusBounds: { x: 446, y: 206, w: 598, h: 474 } }
    ]
  },
  {
    id: 'labs',
    name: 'Nighthaven Labs',
    hasGuide: true,
    calibrated: false,
    rankedPool: true,
    fallbackMeta: { topSiteName: 'Sous-sol · Tank / Assembly', atk: ['ace', 'grim', 'thatcher', 'solidsnake', 'hibana', 'rauora'], def: ['kaid', 'denari', 'azami', 'aruni', 'noor', 'mira'] },
    floors: [
      { id: 'b1', short: '-1', label: 'Sous-sol', img: 'assets/map2d/nighthaven-labs-1.jpg', focusBounds: { x: 786, y: 396, w: 260, h: 206 } },
      { id: '1f', short: '0', label: 'Rez-de-chaussée', img: 'assets/map2d/nighthaven-labs-2.jpg', focusBounds: { x: 760, y: 350, w: 365, h: 285 } },
      { id: '2f', short: '1', label: '1er étage', img: 'assets/map2d/nighthaven-labs-3.jpg', focusBounds: { x: 760, y: 350, w: 365, h: 260 } },
      { id: 'roof', short: '2', label: 'Toit', img: 'assets/map2d/nighthaven-labs-4.jpg', focusBounds: { x: 760, y: 350, w: 365, h: 285 } }
    ]
  },
  {
    id: 'outback',
    name: 'Outback',
    hasGuide: true,
    calibrated: false,
    rankedPool: true,
    fallbackMeta: { topSiteName: '1er étage · Buanderie / Games', atk: ['ace', 'solidsnake', 'nomad', 'rauora', 'thatcher', 'grim'], def: ['kaid', 'azami', 'denari', 'fenrir', 'thorn', 'mute'] },
    floors: [
      { id: '1f', short: '0', label: 'Rez-de-chaussée', img: 'assets/map2d/outback-1.jpg', focusBounds: { x: 544, y: 191, w: 536, h: 518 } },
      { id: '2f', short: '1', label: '1er étage', img: 'assets/map2d/outback-2.jpg', focusBounds: { x: 548, y: 207, w: 520, h: 518 } },
      { id: 'roof', short: '2', label: 'Toit', img: 'assets/map2d/outback-3.jpg', focusBounds: { x: 540, y: 190, w: 540, h: 530 } }
    ]
  },
  {
    id: 'fortress',
    name: 'Fortress',
    hasGuide: true,
    calibrated: false,
    rankedPool: true,
    fallbackMeta: { topSiteName: '1er étage · Dortoirs / Briefing', atk: ['solidsnake', 'ace', 'nomad', 'grim', 'rauora', 'buck'], def: ['kaid', 'denari', 'fenrir', 'doc', 'melusi', 'castle'] },
    floors: [
      { id: '1f', short: '0', label: 'Rez-de-chaussée', img: 'assets/map2d/fortress-1.jpg', focusBounds: { x: 842, y: 386, w: 204, h: 206 } },
      { id: '2f', short: '1', label: '1er étage', img: 'assets/map2d/fortress-2.jpg', focusBounds: { x: 850, y: 384, w: 204, h: 210 } },
      { id: 'roof', short: '2', label: 'Toit', img: 'assets/map2d/fortress-3.jpg', focusBounds: { x: 840, y: 380, w: 220, h: 220 } }
    ]
  },
  {
    id: 'lair',
    name: 'Lair',
    hasGuide: true,
    calibrated: false,
    rankedPool: true,
    fallbackMeta: { topSiteName: 'Sous-sol · Lab / Lab Support', atk: ['ace', 'grim', 'solidsnake', 'hibana', 'nomad', 'rauora'], def: ['kaid', 'denari', 'azami', 'fenrir', 'noor', 'mute'] },
    floors: [
      { id: 'b1', short: '-1', label: 'Sous-sol', img: 'assets/map/lair_b1.webp', focusBounds: { x: 0, y: 0, w: 1600, h: 900 } },
      { id: '1f', short: '0', label: 'Rez-de-chaussée', img: 'assets/map/lair_1f.webp', focusBounds: { x: 0, y: 0, w: 1600, h: 900 } },
      { id: '2f', short: '1', label: '1er étage', img: 'assets/map/lair_2f.webp', focusBounds: { x: 0, y: 0, w: 1600, h: 900 } }
    ]
  }
];
