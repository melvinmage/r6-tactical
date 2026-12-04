window.R6_SETUPS = {
  "bank": {
    "mapId": "bank",
    "sites": [
      {
        "id": "lockers-cctv",
        "rank": 1,
        "tier": "S",
        "name": "Sous-sol · Lockers / CCTV",
        "shortName": "Lockers / CCTV",
        "primaryFloorId": "b1",
        "summary": "Le site #1 de Bank. Tout se joue sur le contrôle des serveurs (Server) et la fermeture des 3 trappes au RDC pour empêcher la verticale.",
        "prepTip": "Envoie 1 ou 2 joueurs directement au RDC (1F) en début de prep pour renfo les trappes Open Area, Stock et Elevator.",
        "watchOut": "Ne laisse JAMAIS les trappes Open Area (RDC) ou Server ouvertes : sinon les attaquants contrôlent tout le site depuis en haut.",
        "defense": {
          "roleWeights": {
            "anti_breach": 28,
            "anchor": 25,
            "denial": 22,
            "intel": 18
          },
          "items": [
            {
              "id": "b_lc_1",
              "num": 1,
              "floorId": "b1",
              "kind": "renfo",
              "x1": 734,
              "y1": 454,
              "x2": 734,
              "y2": 514,
              "priority": "essentiel",
              "title": "Renfo mur Ouest CCTV (Red Hall)",
              "desc": "Mur face au couloir rouge : à renforcer complètement (ou poser Mira à droite) pour bloquer la ligne depuis Garage/Main.",
              "count": 2
            },
            {
              "id": "b_lc_2",
              "num": 2,
              "floorId": "b1",
              "kind": "renfo",
              "x1": 746,
              "y1": 550,
              "x2": 794,
              "y2": 550,
              "priority": "essentiel",
              "title": "Renfo mur Sud CCTV (Blue Hall)",
              "desc": "Empêche les attaquants de tirer à travers vers l’intérieur de CCTV depuis les escaliers du garage.",
              "count": 2
            },
            {
              "id": "b_lc_3",
              "num": 3,
              "floorId": "b1",
              "kind": "rota",
              "x1": 859,
              "y1": 505,
              "x2": 859,
              "y2": 542,
              "priority": "essentiel",
              "title": "Rota CCTV ↔ Couloir Gold",
              "desc": "Ouvre le bas pour passer rapidement entre CCTV et Lockers. Renforce la moitié haute juste au-dessus si besoin."
            },
            {
              "id": "b_lc_4",
              "num": 4,
              "floorId": "b1",
              "kind": "rota",
              "x1": 911,
              "y1": 505,
              "x2": 911,
              "y2": 542,
              "priority": "essentiel",
              "title": "Rota Couloir Gold ↔ Lockers",
              "desc": "Aligne cette rota avec celle de CCTV pour traverser d’un bombe site à l’autre à couvert."
            },
            {
              "id": "b_lc_5",
              "num": 5,
              "floorId": "b1",
              "kind": "headhole",
              "x1": 859,
              "y1": 454,
              "x2": 859,
              "y2": 491,
              "priority": "recommande",
              "title": "Headholes / Renfo Nord CCTV",
              "desc": "Renforce si vous jouez Mira, sinon ouvre des headholes pour tenir l’entrée de Vault.",
              "count": 1
            },
            {
              "id": "b_lc_6",
              "num": 6,
              "floorId": "b1",
              "kind": "renfo",
              "x1": 969,
              "y1": 439,
              "x2": 1005,
              "y2": 439,
              "priority": "essentiel",
              "title": "Renfo mur Server ↔ Lockers",
              "desc": "Mur clé face aux serveurs : à renforcer + électrifier (Kaid/Bandit) pour stopper le push Server Stairs.",
              "count": 2
            },
            {
              "id": "b_lc_7",
              "num": 7,
              "floorId": "1f",
              "kind": "hatch",
              "x": 1066,
              "y": 398,
              "priority": "essentiel",
              "title": "Trappe Server (au RDC)",
              "desc": "CRUCIAL : Monte au RDC (Open Area Est) pour la renforcer et poser un électro-griffe Kaid.",
              "count": 1
            },
            {
              "id": "b_lc_8",
              "num": 8,
              "floorId": "1f",
              "kind": "hatch",
              "x": 943,
              "y": 521,
              "priority": "essentiel",
              "title": "Trappe Lockers / Stock (au RDC)",
              "desc": "Empêche Buck/Sledge ou un drop direct sur le bomb site Lockers.",
              "count": 1
            },
            {
              "id": "b_lc_9",
              "num": 9,
              "floorId": "1f",
              "kind": "hatch",
              "x": 712,
              "y": 634,
              "priority": "recommande",
              "title": "Trappe Ascenseur (au RDC)",
              "desc": "À renforcer pour couper le drop derrière CCTV et garder le contrôle de Red Hall.",
              "count": 1
            },
            {
              "id": "b_lc_10",
              "num": 10,
              "floorId": "b1",
              "kind": "gadget",
              "x": 990,
              "y": 425,
              "icon": "assets/gadget/Kaid.webp",
              "priority": "essentiel",
              "title": "Kaid sur mur Server + Trappe",
              "desc": "Place la griffe de Kaid au plafond de Server pour électrifier le mur ET freiner l’ouverture de la trappe."
            },
            {
              "id": "b_lc_11",
              "num": 11,
              "floorId": "b1",
              "kind": "gadget",
              "x": 945,
              "y": 500,
              "icon": "assets/gadget/Smoke.webp",
              "priority": "recommande",
              "title": "Anchor Smoke dans Lockers",
              "desc": "Joue autour des casiers pour smoker le défaut Server ou l’entrée porte Lockers en fin de round."
            },
            {
              "id": "b_lc_12",
              "floorId": "b1",
              "kind": "renfo",
              "count": 1,
              "x1": 911,
              "y1": 454,
              "x2": 911,
              "y2": 492,
              "priority": "essentiel",
              "title": "Renfo 1x mur Nord Lockers (Gold / Vault)",
              "desc": "Protège Lockers contre une percée depuis Vault/Archives (total 10/10 renfos).",
              "num": 12
            },
            {
              "id": "b_lc_13",
              "floorId": "b1",
              "kind": "foothole",
              "x1": 882,
              "y1": 552,
              "x2": 912,
              "y2": 552,
              "priority": "recommande",
              "title": "Footholes Couloir Sud Gold (Garage)",
              "desc": "Lignes basses pour surveiller les pieds des attaquants descendant les escaliers du garage.",
              "num": 13
            }
          ],
          "recommendedOps": [
            {
              "opId": "kaid",
              "tier": "S",
              "roleTag": "Anti-Breach",
              "reason": "Indispensable pour électrifier les trappes du RDC et les murs de Server.",
              "mission": "Renforce les trappes au RDC puis tiens Lockers / Server."
            },
            {
              "opId": "mira",
              "tier": "S",
              "roleTag": "Anchor",
              "reason": "Un miroir dans CCTV ou Lockers verrouille complètement le couloir rouge.",
              "mission": "Pose une Mira sur le mur CCTV ou Lockers et punis avec le C4."
            },
            {
              "opId": "smoke",
              "tier": "S",
              "roleTag": "Denial",
              "reason": "Pompe pour les 2 rotas + gaz mortels contre le plant derrière Server.",
              "mission": "Fais les rotas et garde tes 3 gaz pour les 40 dernières secondes."
            },
            {
              "opId": "azami",
              "tier": "A",
              "roleTag": "Denial",
              "reason": "Ses Kiba permettent de tenir Server Stairs et les lignes longues de Garage.",
              "mission": "Bloque les angles de Server Stairs et protège ton pixel dans CCTV."
            },
            {
              "opId": "mute",
              "tier": "A",
              "roleTag": "Anti-Intel",
              "reason": "Coupe tous les drones dans Lockers/CCTV et bloque les hard-breach.",
              "mission": "Pose des brouilleurs dans les escaliers et près du mur Server."
            }
          ]
        },
        "attack": {
          "roleWeights": {
            "hard_breach": 30,
            "anti_gadget": 25,
            "flank_watch": 20,
            "plant": 22
          },
          "items": [
            {
              "id": "b_lc_a1",
              "num": 1,
              "floorId": "1f",
              "kind": "hatch_atk",
              "x": 1066,
              "y": 398,
              "priority": "essentiel",
              "title": "Prendre & ouvrir Trappe Server (RDC)",
              "desc": "Prends le contrôle d’Open Area/Kitchen au RDC, EMP + Hibana/Ace sur la trappe pour forcer les défenseurs hors de Server."
            },
            {
              "id": "b_lc_a2",
              "num": 2,
              "floorId": "1f",
              "kind": "hatch_atk",
              "x": 943,
              "y": 521,
              "priority": "essentiel",
              "title": "Ouvrir Trappe Lockers (RDC)",
              "desc": "Donne une ligne verticale directe sur les joueurs cachés dans Lockers."
            },
            {
              "id": "b_lc_a3",
              "num": 3,
              "floorId": "b1",
              "kind": "breach",
              "x1": 969,
              "y1": 439,
              "x2": 1005,
              "y2": 439,
              "priority": "essentiel",
              "title": "Ouvrir le mur Server → Lockers",
              "desc": "EMP/Twitch/Maverick puis Thermite ou Ace sur ce mur pour prendre le contrôle du site."
            },
            {
              "id": "b_lc_a4",
              "num": 4,
              "floorId": "b1",
              "kind": "push",
              "x1": 1185,
              "y1": 245,
              "x2": 1045,
              "y2": 410,
              "priority": "essentiel",
              "title": "Push principal par Server Stairs",
              "desc": "Descends par Alley / Server Stairs avec flash/smoke une fois les trappes ouvertes."
            },
            {
              "id": "b_lc_a5",
              "num": 5,
              "floorId": "b1",
              "kind": "gadget",
              "x": 895,
              "y": 635,
              "icon": "assets/gadget/Nomad.webp",
              "priority": "recommande",
              "title": "Airjab Anti-Flank Garage / Main Stairs",
              "desc": "Bloque les retours depuis Garage ou les escaliers principaux pendant le plant."
            },
            {
              "id": "b_lc_a6",
              "num": 6,
              "floorId": "b1",
              "kind": "plant",
              "x": 935,
              "y": 475,
              "priority": "essentiel",
              "title": "Zone de Plant défaut (Server / Lockers)",
              "desc": "Plante derrière la porte/mur ouvert de Server sous couverture d’Osa ou Capitão depuis les serveurs."
            }
          ],
          "recommendedOps": [
            {
              "opId": "hibana",
              "tier": "S",
              "roleTag": "Trappes",
              "reason": "La meilleure sur Bank pour ouvrir les 3 trappes du RDC rapidement et à distance.",
              "mission": "Prends le RDC et ouvre les trappes Server + Lockers + Elevator."
            },
            {
              "opId": "thermite",
              "tier": "S",
              "roleTag": "Hard Breach",
              "reason": "Ouvre en grand le mur Server → Lockers ou le mur CCTV.",
              "mission": "Accompagne le push Server Stairs pour ouvrir Lockers."
            },
            {
              "opId": "thatcher",
              "tier": "S",
              "roleTag": "Support",
              "reason": "Neutralise instantanément Kaid/Bandit sur les trappes et le mur Server.",
              "mission": "Colle ton Thermite/Hibana et lance les EMP avant chaque pose."
            },
            {
              "opId": "osa",
              "tier": "A",
              "roleTag": "Plant Cover",
              "reason": "Sécurise le plant dans Lockers ou tient la ligne longue de Server.",
              "mission": "Pose ton bouclier devant la brèche Server pour couvrir le diffuseur."
            },
            {
              "opId": "nomad",
              "tier": "A",
              "roleTag": "Anti-Flank",
              "reason": "Indispensable pour couvrir les escaliers Main et Garage.",
              "mission": "Pose tes Airjabs sur les escaliers Garage/Main et tiens le crossfire."
            }
          ]
        },
        "bombs": [
          {
            "label": "A",
            "x": 782,
            "y": 496,
            "floorId": "b1"
          },
          {
            "label": "B",
            "x": 966,
            "y": 505,
            "floorId": "b1"
          }
        ],
        "callouts": [
          {
            "label": "CCTV",
            "x": 780,
            "y": 472,
            "floorId": "b1"
          },
          {
            "label": "Lockers",
            "x": 962,
            "y": 472,
            "floorId": "b1"
          },
          {
            "label": "Red Hall",
            "x": 702,
            "y": 515,
            "floorId": "b1"
          },
          {
            "label": "Vault",
            "x": 720,
            "y": 375,
            "floorId": "b1"
          },
          {
            "label": "Server",
            "x": 1025,
            "y": 425,
            "floorId": "b1"
          },
          {
            "label": "Gold Hall",
            "x": 885,
            "y": 495,
            "floorId": "b1"
          },
          {
            "label": "Blue / Garage",
            "x": 775,
            "y": 725,
            "floorId": "b1"
          },
          {
            "label": "Open Area (1F)",
            "x": 950,
            "y": 405,
            "floorId": "1f"
          },
          {
            "label": "Elevator (1F)",
            "x": 695,
            "y": 635,
            "floorId": "1f"
          }
        ]
      },
      {
        "id": "ceo-exec",
        "rank": 2,
        "tier": "A",
        "name": "1er étage · Bureau PDG / Salon Exécutif",
        "shortName": "PDG / Exécutif",
        "primaryFloorId": "2f",
        "summary": "Site très ouvert exposé au Skylight (verrière) et aux fenêtres rappel. Le contrôle de Conference et du couloir Front Desk fait gagner le round.",
        "prepTip": "Protège les lignes longues avec des boucliers/Azami et renforce les murs face aux fenêtres et aux escaliers.",
        "watchOut": "Attention aux rappels sur les fenêtres Nord de CEO/Exec et aux angles depuis la verrière centrale.",
        "defense": {
          "roleWeights": {
            "denial": 26,
            "anchor": 24,
            "anti_utility": 22,
            "intel": 20
          },
          "items": [
            {
              "id": "b_ce_1",
              "num": 1,
              "floorId": "2f",
              "kind": "renfo",
              "x1": 1008,
              "y1": 332,
              "x2": 1008,
              "y2": 376,
              "priority": "essentiel",
              "title": "Renfo mur CEO Est (Skylight Stairs)",
              "desc": "Coupe la ligne directe depuis les escaliers de la verrière vers le bureau du PDG.",
              "count": 2
            },
            {
              "id": "b_ce_2",
              "num": 2,
              "floorId": "2f",
              "kind": "renfo",
              "x1": 1005,
              "y1": 446,
              "x2": 1005,
              "y2": 488,
              "priority": "essentiel",
              "title": "Renfo mur Sud-Est CEO (Skylight)",
              "desc": "Bloque l’angle depuis la plateforme haute des escaliers Skylight.",
              "count": 2
            },
            {
              "id": "b_ce_3",
              "num": 3,
              "floorId": "2f",
              "kind": "rota",
              "x1": 886,
              "y1": 372,
              "x2": 886,
              "y2": 418,
              "priority": "essentiel",
              "title": "Rota CEO ↔ Salon Exécutif",
              "desc": "Rota obligatoire entre les deux sites pour tourner à l’abri des fenêtres rappel."
            },
            {
              "id": "b_ce_4",
              "num": 4,
              "floorId": "2f",
              "kind": "headhole",
              "x1": 775,
              "y1": 428,
              "x2": 775,
              "y2": 480,
              "priority": "recommande",
              "title": "Headholes Exec ↔ Banana Hallway",
              "desc": "Permet de contester la montée depuis le lobby et le couloir courbe."
            },
            {
              "id": "b_ce_5",
              "num": 5,
              "floorId": "2f",
              "kind": "renfo",
              "x1": 936,
              "y1": 485,
              "x2": 984,
              "y2": 485,
              "priority": "essentiel",
              "title": "Renfo mur Sud CEO (vers Stock/Hall)",
              "desc": "Empêche les attaquants arrivant par Front/Skylight de percer directement dans CEO.",
              "count": 2
            },
            {
              "id": "b_ce_6",
              "num": 6,
              "floorId": "2f",
              "kind": "renfo",
              "x1": 886,
              "y1": 496,
              "x2": 886,
              "y2": 556,
              "priority": "essentiel",
              "title": "Renfo mur Conference ↔ Stock",
              "desc": "Sécurise Conference Room si un défenseur tient la table centrale.",
              "count": 2
            },
            {
              "id": "b_ce_7",
              "num": 7,
              "floorId": "2f",
              "kind": "hatch",
              "x": 920,
              "y": 534,
              "priority": "recommande",
              "title": "Trappe Stock / Janitor (2F)",
              "desc": "À ouvrir ou surveiller : utile pour drop en flank au RDC si vous êtes bloqués.",
              "count": 1
            },
            {
              "id": "b_ce_8",
              "num": 8,
              "floorId": "2f",
              "kind": "gadget",
              "x": 915,
              "y": 405,
              "icon": "assets/gadget/Azami.webp",
              "priority": "essentiel",
              "title": "Kiba sur bureau CEO / lignes fenêtres",
              "desc": "Coupe les angles des fenêtres en rappel pour jouer en sécurité dans CEO."
            },
            {
              "id": "b_ce_9",
              "floorId": "2f",
              "kind": "renfo",
              "count": 1,
              "x1": 895,
              "y1": 375,
              "x2": 915,
              "y2": 375,
              "priority": "essentiel",
              "title": "Renfo 1x mur CEO / Exec (côté fenêtre)",
              "desc": "Renforce le panneau côté fenêtre pour bloquer les tirs en rappel, garde la rota juste à côté.",
              "num": 9
            }
          ],
          "recommendedOps": [
            {
              "opId": "azami",
              "tier": "S",
              "roleTag": "Cover",
              "reason": "Indispensable à l’étage pour bloquer les lignes du Skylight et des fenêtres.",
              "mission": "Pose des Kiba sur le bureau PDG et devant les doubles portes."
            },
            {
              "opId": "wamai",
              "tier": "S",
              "roleTag": "Anti-Grenade",
              "reason": "Protège les anchors de Conference et CEO contre les frags et flashes.",
              "mission": "Colle des Mag-NET autour de la porte Exec/CEO et du bureau."
            },
            {
              "opId": "mute",
              "tier": "A",
              "roleTag": "Anti-Intel",
              "reason": "Prive les attaquants de drones en rappel et bloque les breachs de Skylight.",
              "mission": "Pose tes brouilleurs aux entrées d’escaliers et derrière le bureau."
            },
            {
              "opId": "aruni",
              "tier": "A",
              "roleTag": "Portes Laser",
              "reason": "Les portes Surya ralentissent l’entrée depuis Banana et Skylight.",
              "mission": "Place les Surya sur les portes principales de CEO et Exec."
            },
            {
              "opId": "valkyrie",
              "tier": "A",
              "roleTag": "Intel",
              "reason": "Une caméra sur les balcons/Skylight donne les C4 gratuits.",
              "mission": "Cache 2 cams dans le lobby/Skylight et joue en dessous ou en Conference."
            }
          ]
        },
        "attack": {
          "roleWeights": {
            "support": 28,
            "hard_breach": 24,
            "flank_watch": 22,
            "entry": 22
          },
          "items": [
            {
              "id": "b_ce_a1",
              "num": 1,
              "floorId": "2f",
              "kind": "breach",
              "x1": 1008,
              "y1": 332,
              "x2": 1008,
              "y2": 376,
              "priority": "essentiel",
              "title": "Ouvrir mur CEO depuis Skylight Stairs",
              "desc": "Prends le contrôle de Skylight Stairs et ouvre ce mur pour chasser les défenseurs de CEO."
            },
            {
              "id": "b_ce_a2",
              "num": 2,
              "floorId": "2f",
              "kind": "push",
              "x1": 1100,
              "y1": 345,
              "x2": 960,
              "y2": 395,
              "priority": "essentiel",
              "title": "Pression croisée Fenêtres + Skylight",
              "desc": "Un joueur tient le rappel fenêtre Nord pendant que 2 joueurs poussent côté Skylight."
            },
            {
              "id": "b_ce_a3",
              "num": 3,
              "floorId": "2f",
              "kind": "gadget",
              "x": 705,
              "y": 470,
              "icon": "assets/gadget/Nomad.webp",
              "priority": "essentiel",
              "title": "Airjab couloir Banana / Front Stairs",
              "desc": "Empêche les roamers de remonter derrière vous par le grand hall."
            },
            {
              "id": "b_ce_a4",
              "num": 4,
              "floorId": "2f",
              "kind": "plant",
              "x": 930,
              "y": 385,
              "priority": "essentiel",
              "title": "Plant rapide porte/fenêtre CEO",
              "desc": "Plante sous smoke/Osa dès que le joueur derrière le bureau CEO est tombé."
            }
          ],
          "recommendedOps": [
            {
              "opId": "osa",
              "tier": "S",
              "roleTag": "Push/Plant",
              "reason": "Excellente sur les balcons et pour poser un bouclier dans l’entrée de CEO.",
              "mission": "Pose ton Talon-8 à l’entrée de CEO pour bloquer les rotations et planter."
            },
            {
              "opId": "ace",
              "tier": "S",
              "roleTag": "Hard Breach",
              "reason": "Ouvre les murs CEO/Skylight en sécurité sans s’exposer au Skylight.",
              "mission": "Ouvre le mur Est de CEO puis prends les duels de loin."
            },
            {
              "opId": "nomad",
              "tier": "A",
              "roleTag": "Anti-Flank",
              "reason": "Verrouille les escaliers Front et Skylight pour les joueurs en rappel.",
              "mission": "Pose un Airjab en haut de Front Stairs et un en bas de Skylight."
            },
            {
              "opId": "capitao",
              "tier": "A",
              "roleTag": "Smoke/Feu",
              "reason": "Déloge facilement les anchors cachés derrière le bureau PDG ou Conference.",
              "mission": "Envoie une flèche de feu derrière le bureau puis smoke le plant."
            },
            {
              "opId": "thatcher",
              "tier": "A",
              "roleTag": "Anti-Gadget",
              "reason": "Nettoie les ADS/Wamai/Kaid avant le push CEO.",
              "mission": "EMP sur le mur CEO puis aide à la prise de Skylight."
            }
          ]
        },
        "bombs": [
          {
            "label": "A",
            "x": 855,
            "y": 410,
            "floorId": "2f"
          },
          {
            "label": "B",
            "x": 955,
            "y": 405,
            "floorId": "2f"
          }
        ],
        "callouts": [
          {
            "label": "Salon Exec",
            "x": 850,
            "y": 385,
            "floorId": "2f"
          },
          {
            "label": "Bureau PDG",
            "x": 955,
            "y": 380,
            "floorId": "2f"
          },
          {
            "label": "Conference",
            "x": 830,
            "y": 525,
            "floorId": "2f"
          },
          {
            "label": "Banana",
            "x": 695,
            "y": 435,
            "floorId": "2f"
          },
          {
            "label": "Skylight",
            "x": 1085,
            "y": 410,
            "floorId": "2f"
          },
          {
            "label": "Stock",
            "x": 930,
            "y": 530,
            "floorId": "2f"
          },
          {
            "label": "Front Desk",
            "x": 945,
            "y": 685,
            "floorId": "2f"
          }
        ]
      },
      {
        "id": "open-kitchen",
        "rank": 3,
        "tier": "B",
        "name": "RDC · Open Area / Cuisine (Staff)",
        "shortName": "Open / Cuisine",
        "primaryFloorId": "1f",
        "summary": "Site très vaste au RDC. Il faut contrôler l’étage au-dessus (2F) ou tenir les lignes longues depuis Tellers et Open Area.",
        "prepTip": "Ouvre la rota entre Open Area et Staff/Cuisine, et renforce le mur vers Tellers.",
        "watchOut": "Le sol au-dessus d’Open Area est soft : attention au jeu vertical depuis CEO/Conference (2F) !",
        "defense": {
          "roleWeights": {
            "anchor": 26,
            "denial": 24,
            "roamer": 22,
            "anti_utility": 20
          },
          "items": [
            {
              "id": "b_ok_1",
              "num": 1,
              "floorId": "1f",
              "kind": "renfo",
              "x1": 879,
              "y1": 332,
              "x2": 879,
              "y2": 432,
              "priority": "essentiel",
              "title": "Renfo mur Open Area ↔ Tellers",
              "desc": "Empêche les attaquants entrant côté Lobby/Tellers de tirer directement dans tout Open Area.",
              "count": 2
            },
            {
              "id": "b_ok_2",
              "num": 2,
              "floorId": "1f",
              "kind": "rota",
              "x1": 1015,
              "y1": 488,
              "x2": 1055,
              "y2": 488,
              "priority": "essentiel",
              "title": "Rota Open Area ↔ Cuisine (Staff)",
              "desc": "Rota vitale entre les deux sites ; renforce le morceau restant juste à côté."
            },
            {
              "id": "b_ok_3",
              "num": 3,
              "floorId": "1f",
              "kind": "renfo",
              "x1": 1065,
              "y1": 488,
              "x2": 1105,
              "y2": 488,
              "priority": "recommande",
              "title": "Renfo mur Est Open ↔ Cuisine",
              "desc": "Limite l’angle de tir depuis Alley/Skylight vers le fond de la cuisine.",
              "count": 2
            },
            {
              "id": "b_ok_4",
              "num": 4,
              "floorId": "1f",
              "kind": "renfo",
              "x1": 988,
              "y1": 495,
              "x2": 988,
              "y2": 600,
              "priority": "essentiel",
              "title": "Renfo mur Ouest Cuisine (vers Archives)",
              "desc": "Protège le joueur dans Cuisine d’une attaque venant des Archives/Guichets.",
              "count": 3
            },
            {
              "id": "b_ok_5",
              "num": 5,
              "floorId": "1f",
              "kind": "renfo",
              "x1": 995,
              "y1": 658,
              "x2": 1075,
              "y2": 658,
              "priority": "essentiel",
              "title": "Renfo mur Sud Cuisine (Parking / Back Alley)",
              "desc": "Mur extérieur donnant sur l’arrière : toujours à renforcer !",
              "count": 3
            },
            {
              "id": "b_ok_6",
              "num": 6,
              "floorId": "1f",
              "kind": "gadget",
              "x": 960,
              "y": 420,
              "icon": "assets/gadget/Azami.webp",
              "priority": "recommande",
              "title": "Kiba sur les bureaux d’Open Area",
              "desc": "Crée de la couverture face à la verrière et aux escaliers."
            }
          ],
          "recommendedOps": [
            {
              "opId": "azami",
              "tier": "S",
              "roleTag": "Cover",
              "reason": "Indispensable dans Open Area pour couper les lignes des bureaux et du Skylight.",
              "mission": "Pose tes Kiba entre les bureaux et tiens Open Area."
            },
            {
              "opId": "mira",
              "tier": "S",
              "roleTag": "Anchor",
              "reason": "Un miroir sur Open/Archives ou Open/Tellers bloque tout le RDC.",
              "mission": "Tiens la ligne vers Tellers/Lobby et surveille la porte Alley."
            },
            {
              "opId": "bandit",
              "tier": "A",
              "roleTag": "Anti-Breach",
              "reason": "Protège le mur extérieur Sud de Cuisine ou le mur d’Open Area.",
              "mission": "Électrifie le mur extérieur Sud de Staff/Cuisine."
            },
            {
              "opId": "castle",
              "tier": "A",
              "roleTag": "Denial",
              "reason": "Ferme les fenêtres Back Alley et la porte principale de Tellers.",
              "mission": "Castle sur les fenêtres Sud/Est de Cuisine et la porte d’Open."
            },
            {
              "opId": "smoke",
              "tier": "A",
              "roleTag": "Denial",
              "reason": "Pompe pour les rotas + gaz parfait pour les petits espaces de Cuisine.",
              "mission": "Joue dans Cuisine et coupe le plant derrière les bureaux."
            }
          ]
        },
        "attack": {
          "roleWeights": {
            "vertical": 28,
            "hard_breach": 25,
            "flank_watch": 20,
            "entry": 22
          },
          "items": [
            {
              "id": "b_ok_a1",
              "num": 1,
              "floorId": "2f",
              "kind": "push",
              "x1": 890,
              "y1": 420,
              "x2": 960,
              "y2": 520,
              "priority": "essentiel",
              "title": "Jeu vertical depuis CEO / Stock (2F)",
              "desc": "Casse le sol au-dessus d’Open Area et de Stock pour déloger tous les anchors."
            },
            {
              "id": "b_ok_a2",
              "num": 2,
              "floorId": "1f",
              "kind": "breach",
              "x1": 995,
              "y1": 658,
              "x2": 1075,
              "y2": 658,
              "priority": "essentiel",
              "title": "Ouvrir mur Sud Cuisine (Back Alley)",
              "desc": "Brèche extérieure directe dans Staff/Cuisine."
            },
            {
              "id": "b_ok_a3",
              "num": 3,
              "floorId": "1f",
              "kind": "plant",
              "x": 1045,
              "y": 585,
              "priority": "essentiel",
              "title": "Plant rapide dans Cuisine derrière brèche",
              "desc": "Plante juste après l’ouverture du mur Sud avec cover depuis l’extérieur."
            }
          ],
          "recommendedOps": [
            {
              "opId": "buck",
              "tier": "S",
              "roleTag": "Vertical",
              "reason": "Détruit le plafond d’Open Area depuis CEO/Conference sans risque.",
              "mission": "Clear le 2F puis ouvre tout le sol au-dessus d’Open Area."
            },
            {
              "opId": "thermite",
              "tier": "S",
              "roleTag": "Hard Breach",
              "reason": "Ouvre le mur extérieur Sud de Cuisine ou le mur de Tellers.",
              "mission": "Breach le mur Back Alley de Staff pour un push direct."
            },
            {
              "opId": "osa",
              "tier": "A",
              "roleTag": "Plant Cover",
              "reason": "Facilite l’entrée dans Open Area ou le plant dans Staff.",
              "mission": "Pose ton bouclier devant la brèche de Cuisine."
            },
            {
              "opId": "thatcher",
              "tier": "A",
              "roleTag": "Support",
              "reason": "Enlève les batteries/mutes sur les murs extérieurs.",
              "mission": "Aide Thermite à ouvrir Back Alley."
            },
            {
              "opId": "nomad",
              "tier": "A",
              "roleTag": "Anti-Flank",
              "reason": "Bloque Skylight Stairs et Main Lobby.",
              "mission": "Protège les attaquants verticaux au 2F."
            }
          ]
        },
        "bombs": [
          {
            "label": "A",
            "x": 940,
            "y": 395,
            "floorId": "1f"
          },
          {
            "label": "B",
            "x": 1055,
            "y": 575,
            "floorId": "1f"
          }
        ],
        "callouts": [
          {
            "label": "Open Area",
            "x": 940,
            "y": 420,
            "floorId": "1f"
          },
          {
            "label": "Staff / Cuisine",
            "x": 1055,
            "y": 590,
            "floorId": "1f"
          },
          {
            "label": "Tellers",
            "x": 835,
            "y": 390,
            "floorId": "1f"
          },
          {
            "label": "Archives",
            "x": 945,
            "y": 635,
            "floorId": "1f"
          },
          {
            "label": "Lobby",
            "x": 560,
            "y": 420,
            "floorId": "1f"
          },
          {
            "label": "Alley",
            "x": 1080,
            "y": 410,
            "floorId": "1f"
          }
        ]
      },
      {
        "id": "tellers-archives",
        "rank": 4,
        "tier": "C",
        "name": "RDC · Guichets / Archives (Tellers)",
        "shortName": "Guichets / Archives",
        "primaryFloorId": "1f",
        "summary": "Site de secours au RDC. Très exposé au Lobby et au mur d’Open Area : joue serré autour des guichets et des escaliers Square.",
        "prepTip": "Renforce absolument les murs vers Lobby et Open Area, puis fais une rota entre Tellers et Archives.",
        "watchOut": "Évite de rester à découvert dans le couloir central entre Lobby et Archives.",
        "defense": {
          "roleWeights": {
            "anchor": 28,
            "denial": 24,
            "anti_utility": 22
          },
          "items": [
            {
              "id": "b_ta_1",
              "num": 1,
              "floorId": "1f",
              "kind": "renfo",
              "x1": 789,
              "y1": 382,
              "x2": 789,
              "y2": 432,
              "priority": "essentiel",
              "title": "Renfo mur Ouest Tellers (Lobby)",
              "desc": "Coupe la ligne directe depuis les portes d’entrée principales du Lobby.",
              "count": 3
            },
            {
              "id": "b_ta_2",
              "num": 2,
              "floorId": "1f",
              "kind": "renfo",
              "x1": 879,
              "y1": 332,
              "x2": 879,
              "y2": 432,
              "priority": "essentiel",
              "title": "Renfo mur Est Tellers (Open Area)",
              "desc": "Évite d’être pris en tenaille depuis Open Area.",
              "count": 3
            },
            {
              "id": "b_ta_3",
              "num": 3,
              "floorId": "1f",
              "kind": "rota",
              "x1": 745,
              "y1": 548,
              "x2": 800,
              "y2": 548,
              "priority": "recommande",
              "title": "Rota/Ligne vers Lobby Sud",
              "desc": "Surveille l’accès vers les escaliers ou le hall côté Tellers."
            },
            {
              "id": "b_ta_4",
              "num": 4,
              "floorId": "1f",
              "kind": "renfo",
              "x1": 988,
              "y1": 555,
              "x2": 988,
              "y2": 605,
              "priority": "essentiel",
              "title": "Renfo mur Est Archives (Cuisine)",
              "desc": "Protège les anchors dans Archives depuis Cuisine.",
              "count": 4
            }
          ],
          "recommendedOps": [
            {
              "opId": "mira",
              "tier": "S",
              "roleTag": "Anchor",
              "reason": "Garde les petits couloirs entre Tellers et Archives.",
              "mission": "Pose une Mira vers Lobby ou Open Area."
            },
            {
              "opId": "mute",
              "tier": "S",
              "roleTag": "Anti-Intel",
              "reason": "Coupe les drones venant du Lobby et protège les murs.",
              "mission": "Brouilleurs devant Tellers et Archives."
            },
            {
              "opId": "azami",
              "tier": "A",
              "roleTag": "Cover",
              "reason": "Ferme les ouvertures des guichets pour tenir le site.",
              "mission": "Pose des Kiba sur le comptoir de Tellers."
            },
            {
              "opId": "castle",
              "tier": "A",
              "roleTag": "Denial",
              "reason": "Ralentit le push depuis le grand Lobby.",
              "mission": "Ferme les accès Lobby vers Tellers."
            },
            {
              "opId": "smoke",
              "tier": "A",
              "roleTag": "Denial",
              "reason": "Stoppe les rushes rapides sur Archives.",
              "mission": "Tiens Archives avec pompe + gaz."
            }
          ]
        },
        "attack": {
          "roleWeights": {
            "hard_breach": 26,
            "entry": 24,
            "support": 24
          },
          "items": [
            {
              "id": "b_ta_a1",
              "num": 1,
              "floorId": "1f",
              "kind": "breach",
              "x1": 789,
              "y1": 382,
              "x2": 789,
              "y2": 432,
              "priority": "essentiel",
              "title": "Ouvrir mur Lobby → Tellers",
              "desc": "Mets la pression sur les guichets dès l’ouverture depuis le grand hall."
            },
            {
              "id": "b_ta_a2",
              "num": 2,
              "floorId": "1f",
              "kind": "plant",
              "x": 835,
              "y": 385,
              "priority": "essentiel",
              "title": "Plant rapide derrière les guichets",
              "desc": "Plante sous smoke une fois Tellers nettoyé."
            }
          ],
          "recommendedOps": [
            {
              "opId": "osa",
              "tier": "S",
              "roleTag": "Cover",
              "reason": "Domine les lignes du Lobby vers Tellers.",
              "mission": "Avance avec le bouclier et couvre le plant."
            },
            {
              "opId": "thermite",
              "tier": "S",
              "roleTag": "Hard Breach",
              "reason": "Ouvre les murs de Tellers/Archives.",
              "mission": "Ouvre Tellers depuis le Lobby."
            },
            {
              "opId": "thatcher",
              "tier": "A",
              "roleTag": "Support",
              "reason": "Nettoie les gadgets dans les guichets.",
              "mission": "EMP sur le mur de Tellers."
            },
            {
              "opId": "ying",
              "tier": "A",
              "roleTag": "Entry",
              "reason": "Punition maximale dans les petites pièces comme Archives.",
              "mission": "Candela Archives et entre."
            },
            {
              "opId": "capitao",
              "tier": "A",
              "roleTag": "Plant",
              "reason": "Fumigène + feu pour déloger derrière le comptoir.",
              "mission": "Smoke le plant Tellers."
            }
          ]
        },
        "bombs": [
          {
            "label": "A",
            "x": 835,
            "y": 385,
            "floorId": "1f"
          },
          {
            "label": "B",
            "x": 935,
            "y": 635,
            "floorId": "1f"
          }
        ],
        "callouts": [
          {
            "label": "Guichets",
            "x": 835,
            "y": 365,
            "floorId": "1f"
          },
          {
            "label": "Archives",
            "x": 945,
            "y": 615,
            "floorId": "1f"
          },
          {
            "label": "Open Area",
            "x": 940,
            "y": 400,
            "floorId": "1f"
          },
          {
            "label": "Lobby",
            "x": 640,
            "y": 410,
            "floorId": "1f"
          },
          {
            "label": "Admin",
            "x": 940,
            "y": 525,
            "floorId": "1f"
          }
        ]
      }
    ]
  },
  "oregon": {
    "mapId": "oregon",
    "sites": [
      {
        "id": "kids-dorms",
        "rank": 1,
        "tier": "S",
        "name": "1er étage · Kids / Dorms",
        "shortName": "Kids / Dorms",
        "primaryFloorId": "2f",
        "summary": "Le site #1 d’Oregon. Toute la défense repose sur le contrôle d’Attic (grenier) pour couper la pression depuis Big Tower et les fenêtres Ouest.",
        "prepTip": "Renforce les 2 murs Attic face à Big Tower, les 2 murs Trophy/Low Attic, Master Corridor, Gaming/Walk-In, puis ouvre les rotas Kids/Dorms et Kids/Low Attic.",
        "watchOut": "Ne ferme jamais complètement Kids <-> Attic et pense à ouvrir la trappe Attic pour éviter qu’un attaquant ne prenne le contrôle du grenier.",
        "bombs": [
          {
            "label": "A",
            "floorId": "2f",
            "x": 772,
            "y": 691
          },
          {
            "label": "B",
            "floorId": "2f",
            "x": 864,
            "y": 493
          }
        ],
        "callouts": [
          {
            "label": "Kids",
            "x": 783,
            "y": 483,
            "floorId": "2f"
          },
          {
            "label": "Dorm",
            "x": 800,
            "y": 645,
            "floorId": "2f"
          },
          {
            "label": "Attic",
            "x": 1053,
            "y": 301,
            "floorId": "2f"
          },
          {
            "label": "Low Attic",
            "x": 999,
            "y": 461,
            "floorId": "2f"
          },
          {
            "label": "Trophy",
            "x": 1064,
            "y": 567,
            "floorId": "2f"
          },
          {
            "label": "Master",
            "x": 1065,
            "y": 674,
            "floorId": "2f"
          },
          {
            "label": "Walk In",
            "x": 972,
            "y": 743,
            "floorId": "2f"
          },
          {
            "label": "Gaming",
            "x": 942,
            "y": 675,
            "floorId": "2f"
          },
          {
            "label": "Middle",
            "x": 949,
            "y": 578,
            "floorId": "2f"
          },
          {
            "label": "White Stairs",
            "x": 782,
            "y": 736,
            "floorId": "2f"
          },
          {
            "label": "Armory",
            "x": 1232,
            "y": 654,
            "floorId": "2f"
          },
          {
            "label": "Armory Corridor",
            "x": 1143,
            "y": 600,
            "floorId": "2f"
          },
          {
            "label": "Armory Stairs",
            "x": 1145,
            "y": 742,
            "floorId": "2f"
          },
          {
            "label": "Balcony",
            "x": 1041,
            "y": 802,
            "floorId": "2f"
          },
          {
            "label": "Small Tower",
            "x": 317,
            "y": 589,
            "floorId": "2f"
          },
          {
            "label": "Office",
            "x": 500,
            "y": 560,
            "floorId": "2f"
          },
          {
            "label": "Dining Roof",
            "x": 620,
            "y": 589,
            "floorId": "2f"
          },
          {
            "label": "Tower Stairs",
            "x": 1047,
            "y": 101,
            "floorId": "2f"
          }
        ],
        "defense": {
          "roleWeights": {
            "anchor": 28,
            "anti_utility": 24,
            "denial": 24,
            "intel": 18
          },
          "items": [
            {
              "id": "o_kd_1",
              "num": 1,
              "floorId": "2f",
              "kind": "renfo",
              "x1": 1030,
              "y1": 226,
              "x2": 1098,
              "y2": 226,
              "priority": "essentiel",
              "count": 2,
              "title": "Renfo mur Attic face à Big Tower",
              "desc": "Double mur Nord d’Attic : bloque l’entrée directe depuis Tower Stairs vers le grenier."
            },
            {
              "id": "o_kd_2",
              "num": 2,
              "floorId": "2f",
              "kind": "renfo",
              "x1": 1023,
              "y1": 508,
              "x2": 1097,
              "y2": 508,
              "priority": "essentiel",
              "count": 2,
              "title": "Renfo double mur Trophy / Low Attic",
              "desc": "Protège Trophy et Master si les attaquants finissent par prendre le contrôle d’Attic."
            },
            {
              "id": "o_kd_3",
              "num": 3,
              "floorId": "2f",
              "kind": "renfo",
              "x1": 1127,
              "y1": 627,
              "x2": 1127,
              "y2": 687,
              "priority": "essentiel",
              "count": 2,
              "title": "Renfo mur Master / Armory Corridor",
              "desc": "Ferme les deux panneaux face à Armory Stairs pour empêcher le breach depuis Armory."
            },
            {
              "id": "o_kd_4",
              "num": 4,
              "floorId": "2f",
              "kind": "renfo",
              "x1": 943,
              "y1": 717,
              "x2": 1015,
              "y2": 717,
              "priority": "essentiel",
              "count": 2,
              "title": "Renfo mur Gaming / Walk-In",
              "desc": "Coupe les lignes depuis Balcony et la fenêtre Master vers Gaming et White Stairs."
            },
            {
              "id": "o_kd_5",
              "num": 5,
              "floorId": "2f",
              "kind": "renfo",
              "x1": 703,
              "y1": 563,
              "x2": 746,
              "y2": 563,
              "priority": "essentiel",
              "count": 1,
              "title": "Renfo panneau Ouest Kids / Dorms",
              "desc": "Panneau gauche côté couloir : bloque la ligne directe depuis Big Window vers le fond de Kids."
            },
            {
              "id": "o_kd_6",
              "num": 6,
              "floorId": "2f",
              "kind": "renfo",
              "x1": 901,
              "y1": 426,
              "x2": 901,
              "y2": 452,
              "priority": "essentiel",
              "count": 1,
              "title": "Renfo panneau Nord Kids / Low Attic",
              "desc": "Coupe la ligne longue depuis Attic directement vers les lits de Kids."
            },
            {
              "id": "o_kd_7",
              "num": 7,
              "floorId": "2f",
              "kind": "rota",
              "opId": "smoke",
              "x1": 746,
              "y1": 563,
              "x2": 788,
              "y2": 563,
              "priority": "essentiel",
              "title": "Rota principale Kids <-> Dorms",
              "desc": "Rotation côté Est du mur séparant Kids (B) et Dorms (A), protégée de Big Window."
            },
            {
              "id": "o_kd_8",
              "num": 8,
              "floorId": "2f",
              "kind": "rota",
              "opId": "mute",
              "x1": 901,
              "y1": 452,
              "x2": 901,
              "y2": 478,
              "priority": "essentiel",
              "title": "Rota Kids <-> Low Attic",
              "desc": "Permet de soutenir le joueur d’Attic et de lui laisser un repli vers Kids ou Middle."
            },
            {
              "id": "o_kd_9",
              "num": 9,
              "floorId": "2f",
              "kind": "headhole",
              "x1": 879,
              "y1": 677,
              "x2": 879,
              "y2": 713,
              "priority": "recommande",
              "title": "Headholes Gaming <-> Dorms",
              "desc": "Ligne à hauteur de tête pour surveiller White Stairs et Bomb A depuis Gaming / Middle."
            },
            {
              "id": "o_kd_10",
              "num": 10,
              "floorId": "2f",
              "kind": "hatch",
              "x": 1028,
              "y": 333,
              "priority": "recommande",
              "count": 0,
              "title": "Ouvrir Trappe Attic (au pompe)",
              "desc": "Garde une sortie rapide vers 1F Meeting et empêche les attaquants de tenir Attic en sécurité."
            },
            {
              "id": "o_kd_11",
              "num": 11,
              "floorId": "2f",
              "kind": "gadget",
              "icon": "Shield",
              "opId": "smoke",
              "x": 1055,
              "y": 375,
              "priority": "essentiel",
              "title": "Bouclier Smoke / Anchor dans Attic",
              "desc": "Bouclier orienté Nord pour tenir Tower Wall et la porte Attic avec gaz toxiques."
            },
            {
              "id": "o_kd_12",
              "num": 12,
              "floorId": "2f",
              "kind": "gadget",
              "icon": "Jager",
              "opId": "jager",
              "x": 1020,
              "y": 390,
              "priority": "recommande",
              "title": "ADS Jäger / Wamai pour Attic",
              "desc": "Protège le bouclier Attic contre les grenades, Ash et flashes lancées depuis Tower."
            }
          ],
          "recommendedOps": [
            {
              "opId": "azami",
              "tier": "S",
              "roleTag": "Zone / Pixel",
              "reason": "Les barrières Kiba ferment les lignes de Big Window et renforcent le hold Attic/Middle.",
              "mission": "Poser Kiba sur les angles Kids/Trophy et couper la ligne Trophy Window."
            },
            {
              "opId": "smoke",
              "tier": "S",
              "roleTag": "Anchor / Pompe",
              "reason": "Ouvre toutes les rotas (Kids, Attic, Gaming) et tient le bouclier Attic contre les executes.",
              "mission": "Faire les rotas puis tenir Attic ou Middle jusqu’en fin de manche."
            },
            {
              "opId": "noor",
              "tier": "A",
              "roleTag": "Anti-Shield / Denial",
              "reason": "La Lance Horus traverse le bouclier de Montagne/Blitz et interrompt le plant Kids derrière le lit.",
              "mission": "Bloquer le plant default Kids et punir les pushes bouclier sur Big Window / White."
            },
            {
              "opId": "mira",
              "tier": "A",
              "roleTag": "Anchor",
              "reason": "Miroir fort vers Attic ou Kids pour contrôler les accès en fin de round.",
              "mission": "Tenir le cross Trophy / Attic et jouer au C4 sous le plant Kids."
            },
            {
              "opId": "denari",
              "tier": "S",
              "roleTag": "Denial / Anchor",
              "reason": "Réseau laser P.I.R.T. redoutable sur White Stairs, Trophy et les entrées de Kids/Dorms.",
              "mission": "Tisser les lasers P.I.R.T. sur White Stairs et Trophy pour ralentir l'execute."
            },
            {
              "opId": "mute",
              "tier": "A",
              "roleTag": "Anti-Intel",
              "reason": "Pompe pour les rotas + brouilleurs pour bloquer les drones sur White Stairs et Trophy.",
              "mission": "Couper le dronage des escaliers White/Armory et back-up Attic."
            }
          ]
        },
        "attack": {
          "roleWeights": {
            "hard_breach": 28,
            "intel": 24,
            "plant": 22,
            "flank_watch": 18
          },
          "items": [
            {
              "id": "o_kd_atk_1",
              "num": 1,
              "floorId": "2f",
              "kind": "breach",
              "opId": "ace",
              "x1": 1030,
              "y1": 226,
              "x2": 1098,
              "y2": 226,
              "priority": "essentiel",
              "title": "Ouvrir Attic Wall depuis Big Tower",
              "desc": "Force le repli du joueur Attic pour libérer l’accès vers Low Attic et Trophy."
            },
            {
              "id": "o_kd_atk_2",
              "num": 2,
              "floorId": "2f",
              "kind": "breach",
              "opId": "thermite",
              "x1": 1127,
              "y1": 627,
              "x2": 1127,
              "y2": 687,
              "priority": "essentiel",
              "title": "Ouvrir Master Wall depuis Armory",
              "desc": "Pince la défense en coupant les rotations entre Master, Trophy et Gaming."
            },
            {
              "id": "o_kd_atk_3",
              "num": 3,
              "floorId": "2f",
              "kind": "push",
              "opId": "osa",
              "x1": 625,
              "y1": 540,
              "x2": 735,
              "y2": 515,
              "priority": "essentiel",
              "title": "Pression Big Window / Dining Roof",
              "desc": "Maintient les anchors sous pression sur Dorms et Kids pendant l’execute Attic."
            },
            {
              "id": "o_kd_atk_4",
              "num": 4,
              "floorId": "2f",
              "kind": "push",
              "opId": "dokkaebi",
              "x1": 782,
              "y1": 736,
              "x2": 800,
              "y2": 645,
              "priority": "recommande",
              "title": "Prise White Stairs -> Dorms (Bomb A)",
              "desc": "Clear les escaliers Blancs au drone et appelle pour isoler le joueur Dorms."
            },
            {
              "id": "o_kd_atk_5",
              "num": 5,
              "floorId": "2f",
              "kind": "plant",
              "opId": "ying",
              "x": 745,
              "y": 470,
              "priority": "essentiel",
              "title": "Plant default Kids (couvert Big Window)",
              "desc": "Plante dans l’angle du lit sous smokes/candelas puis tiens le post-plant depuis Dining Roof."
            }
          ],
          "recommendedOps": [
            {
              "opId": "ace",
              "tier": "S",
              "roleTag": "Hard Breach",
              "reason": "Ouvre Attic Wall ou Master Wall à distance en sécurité avec l’AK-12.",
              "mission": "Brèche Attic ou Master dès que les gadgets électriques sont tombés."
            },
            {
              "opId": "solidsnake",
              "tier": "S",
              "roleTag": "Intel / Entry",
              "reason": "Radar Soliton MK III pour localiser les anchors Attic/Trophy + récupération d’EMP/smokes sur éliminations.",
              "mission": "Scanner Armory/White Stairs au radar puis recycler l'utilitaire pour l'execute Kids."
            },
            {
              "opId": "grim",
              "tier": "S",
              "roleTag": "Roam Clear / Execute",
              "reason": "Ruches Kawan incontournables en Y11 pour sortir l'anchor Attic/Bunk et sécuriser le plant.",
              "mission": "Tirer les ruches dans Low Attic et derrière le lit Kids juste avant le plant."
            },
            {
              "opId": "rauora",
              "tier": "A",
              "roleTag": "Post-Plant",
              "reason": "Panneaux blindés D.O.M. pour verrouiller les portes de White/Trophy et isoler le defuser.",
              "mission": "Fermer les rotations de retake juste avant ou après le plant Kids."
            },
            {
              "opId": "nomad",
              "tier": "A",
              "roleTag": "Flank Watch",
              "reason": "Airjabs indispensables sur White Stairs, Armory Stairs et Tower Stairs.",
              "mission": "Verrouiller tous les flanks pendant la prise d’Attic."
            },
            {
              "opId": "buck",
              "tier": "A",
              "roleTag": "Vertical / Soft",
              "reason": "Jeu vertical depuis Dining / Kitchen en dessous pour faire sortir les anchors Dorms.",
              "mission": "Casser le sol sous Dorms ou les boucliers depuis 1F."
            }
          ]
        }
      },
      {
        "id": "laundry-supply",
        "rank": 2,
        "tier": "S",
        "name": "Sous-sol · Laundry / Supply",
        "shortName": "Laundry / Supply",
        "primaryFloorId": "b1",
        "summary": "La forteresse souterraine d’Oregon. Toute la défense repose sur la fermeture des 3 trappes 1F et le contrôle strict du couloir Blue / Bunker.",
        "prepTip": "Envoie 1 ou 2 défenseurs dès la phase de prep au RDC (1F) pour renforcer les trappes Lobby, Meeting et Security, pendant que le reste prépare Blue et Supply.",
        "watchOut": "Si la trappe Lobby -> Laundry reste ouverte ou n’est pas électrifiée, les attaquants contrôlent le plant derrière les machines.",
        "bombs": [
          {
            "label": "A",
            "floorId": "b1",
            "x": 928,
            "y": 634
          },
          {
            "label": "B",
            "floorId": "b1",
            "x": 1060,
            "y": 437
          }
        ],
        "callouts": [
          {
            "label": "Laundry",
            "x": 1015,
            "y": 569,
            "floorId": "b1"
          },
          {
            "label": "Supply",
            "x": 1045,
            "y": 403,
            "floorId": "b1"
          },
          {
            "label": "Closet",
            "x": 1016,
            "y": 513,
            "floorId": "b1"
          },
          {
            "label": "Freezer",
            "x": 792,
            "y": 588,
            "floorId": "b1"
          },
          {
            "label": "Freezer Stairs",
            "x": 731,
            "y": 716,
            "floorId": "b1"
          },
          {
            "label": "Basement Corridor",
            "x": 945,
            "y": 452,
            "floorId": "b1"
          },
          {
            "label": "Pillar",
            "x": 994,
            "y": 246,
            "floorId": "b1"
          },
          {
            "label": "Electric",
            "x": 1080,
            "y": 292,
            "floorId": "b1"
          },
          {
            "label": "Blue",
            "x": 1191,
            "y": 309,
            "floorId": "b1"
          },
          {
            "label": "Bunker",
            "x": 1301,
            "y": 314,
            "floorId": "b1"
          },
          {
            "label": "Laundry Stairs",
            "x": 1109,
            "y": 709,
            "floorId": "b1"
          },
          {
            "label": "Storage",
            "x": 1034,
            "y": 725,
            "floorId": "b1"
          },
          {
            "label": "Tower Stairs",
            "x": 1018,
            "y": 105,
            "floorId": "b1"
          },
          {
            "label": "Lobby",
            "x": 1053,
            "y": 639,
            "floorId": "1f"
          },
          {
            "label": "Meeting",
            "x": 1033,
            "y": 410,
            "floorId": "1f"
          },
          {
            "label": "Stage",
            "x": 1073,
            "y": 260,
            "floorId": "1f"
          },
          {
            "label": "Security",
            "x": 762,
            "y": 599,
            "floorId": "1f"
          },
          {
            "label": "Kitchen",
            "x": 790,
            "y": 519,
            "floorId": "1f"
          }
        ],
        "defense": {
          "roleWeights": {
            "anti_breach": 30,
            "anchor": 26,
            "denial": 24,
            "anti_utility": 16
          },
          "items": [
            {
              "id": "o_ls_1",
              "num": 1,
              "floorId": "1f",
              "kind": "hatch",
              "opId": "kaid",
              "x": 1068,
              "y": 694,
              "priority": "essentiel",
              "count": 1,
              "title": "Renfo Trappe Lobby -> Laundry",
              "desc": "LA trappe prioritaire au RDC : à renforcer et électrifier avec Kaid pour empêcher le drop sur Laundry."
            },
            {
              "id": "o_ls_2",
              "num": 2,
              "floorId": "1f",
              "kind": "hatch",
              "x": 1071,
              "y": 318,
              "priority": "essentiel",
              "count": 1,
              "title": "Renfo Trappe Meeting / Stage -> Electric",
              "desc": "Empêche les attaquants de prendre la verticale au-dessus de Pillar et Electric."
            },
            {
              "id": "o_ls_3",
              "num": 3,
              "floorId": "1f",
              "kind": "hatch",
              "x": 840,
              "y": 620,
              "priority": "recommande",
              "count": 1,
              "title": "Renfo Trappe Security -> Freezer",
              "desc": "Bloque l’accès vertical rapide vers Freezer pour ralentir la pince sur Bomb A."
            },
            {
              "id": "o_ls_4",
              "num": 4,
              "floorId": "b1",
              "kind": "renfo",
              "opId": "kaid",
              "x1": 1134,
              "y1": 281,
              "x2": 1134,
              "y2": 339,
              "priority": "essentiel",
              "count": 2,
              "title": "Renfo double mur Electric / Blue",
              "desc": "Ferme l’angle depuis Bunker / Construction vers Electric et Pillar."
            },
            {
              "id": "o_ls_5",
              "num": 5,
              "floorId": "b1",
              "kind": "renfo",
              "x1": 1134,
              "y1": 424,
              "x2": 1134,
              "y2": 488,
              "priority": "essentiel",
              "count": 2,
              "title": "Renfo double mur Supply / Blue (Elbow)",
              "desc": "Protège Bomb B et l’anchor Supply face au couloir Blue."
            },
            {
              "id": "o_ls_6",
              "num": 6,
              "floorId": "b1",
              "kind": "renfo",
              "x1": 911,
              "y1": 548,
              "x2": 911,
              "y2": 632,
              "priority": "essentiel",
              "count": 2,
              "title": "Renfo double mur Laundry / Freezer",
              "desc": "Sécurise Bomb A et l’abri derrière les machines contre un push Freezer."
            },
            {
              "id": "o_ls_7",
              "num": 7,
              "floorId": "b1",
              "kind": "renfo",
              "opId": "mira",
              "x1": 988,
              "y1": 343,
              "x2": 1030,
              "y2": 343,
              "priority": "essentiel",
              "count": 1,
              "title": "Renfo mur Supply / Pillar",
              "desc": "Coupe la ligne directe Tower Stairs / Pillar vers Supply (emplacement classique Mira)."
            },
            {
              "id": "o_ls_8",
              "num": 8,
              "floorId": "b1",
              "kind": "rota",
              "opId": "smoke",
              "x1": 1086,
              "y1": 544,
              "x2": 1130,
              "y2": 544,
              "priority": "essentiel",
              "title": "Rota principale Supply <-> Laundry",
              "desc": "Ouverture côté Est reliant Supply (B) et Laundry (A) à l’abri de Freezer."
            },
            {
              "id": "o_ls_9",
              "num": 9,
              "floorId": "b1",
              "kind": "rota",
              "x1": 1052,
              "y1": 277,
              "x2": 1091,
              "y2": 277,
              "priority": "recommande",
              "title": "Rota Pillar <-> Electric",
              "desc": "Permet au joueur Pillar / Blue de pivoter proprement entre les deux zones Nord."
            },
            {
              "id": "o_ls_10",
              "num": 10,
              "floorId": "b1",
              "kind": "headhole",
              "x1": 1026,
              "y1": 544,
              "x2": 1063,
              "y2": 544,
              "priority": "recommande",
              "title": "Headholes Closet <-> Laundry",
              "desc": "Lignes pour contester Laundry Stairs et punir un plant rapide derrière les machines."
            },
            {
              "id": "o_ls_11",
              "num": 11,
              "floorId": "b1",
              "kind": "gadget",
              "icon": "Shield",
              "opId": "smoke",
              "x": 1175,
              "y": 410,
              "priority": "essentiel",
              "title": "Bouclier Elbow / Blue Stairs",
              "desc": "Point d’ancrage clé pour tenir Bunker et Construction avec Smoke/Wamai."
            },
            {
              "id": "o_ls_12",
              "num": 12,
              "floorId": "1f",
              "kind": "gadget",
              "icon": "Kaid",
              "opId": "kaid",
              "x": 1086,
              "y": 678,
              "priority": "essentiel",
              "title": "Griffe Kaid sur Trappe Lobby",
              "desc": "Cache l’Electroclaw au plafond de Laundry sous la trappe Lobby pour bloquer Hibana/Ace."
            }
          ],
          "recommendedOps": [
            {
              "opId": "kaid",
              "tier": "S",
              "roleTag": "Anti-Breach",
              "reason": "Obligatoire pour électrifier les trappes Lobby/Meeting par dessous et les murs Electric.",
              "mission": "Électrifier Trappe Lobby puis Electric Wall."
            },
            {
              "opId": "smoke",
              "tier": "S",
              "roleTag": "Anchor / Denial",
              "reason": "Fait les rotas et bloque Bunker/Blue ou le plant machines dans les 45 dernières secondes.",
              "mission": "Tenir le bouclier Elbow ou Laundry avec tes 3 gaz."
            },
            {
              "opId": "mira",
              "tier": "S",
              "roleTag": "Anchor / Intel",
              "reason": "Le miroir sur Pillar Wall ou Closet domine tout le couloir Basement et les trappes.",
              "mission": "Tenir le miroir sans tain et stopper le plant au C4."
            },
            {
              "opId": "wamai",
              "tier": "A",
              "roleTag": "Anti-Utility",
              "reason": "Protège le joueur Elbow contre les grenades venant de Bunker / Construction.",
              "mission": "Poser tes Mag-NET au plafond d’Elbow et Blue."
            },
            {
              "opId": "mute",
              "tier": "A",
              "roleTag": "Anti-Intel",
              "reason": "Coupe les drones descendant Tower, Blue et Laundry Stairs tout en aidant au pompe.",
              "mission": "Brouiller les escaliers + garder les murs Supply sûrs."
            },
            {
              "opId": "azami",
              "tier": "A",
              "roleTag": "Zone / Denial",
              "reason": "Crée des couvertures supplémentaires sur Laundry, Pillar et Elbow.",
              "mission": "Fermer les angles depuis Bunker ou Freezer Stairs."
            }
          ]
        },
        "attack": {
          "roleWeights": {
            "hard_breach": 30,
            "anti_gadget": 24,
            "plant": 22,
            "vertical": 16
          },
          "items": [
            {
              "id": "o_ls_atk_1",
              "num": 1,
              "floorId": "1f",
              "kind": "hatch_atk",
              "opId": "hibana",
              "x": 1068,
              "y": 694,
              "priority": "essentiel",
              "title": "Ouvrir Trappe Lobby -> Laundry",
              "desc": "Priorité n°1 après avoir nettoyé la griffe Kaid (EMP/Maverick/Zofia par en bas)."
            },
            {
              "id": "o_ls_atk_2",
              "num": 2,
              "floorId": "1f",
              "kind": "hatch_atk",
              "opId": "hibana",
              "x": 1071,
              "y": 318,
              "priority": "recommande",
              "title": "Ouvrir Trappe Meeting -> Electric",
              "desc": "Met une pression verticale sur les défenseurs cachés derrière Pillar et Supply."
            },
            {
              "id": "o_ls_atk_3",
              "num": 3,
              "floorId": "b1",
              "kind": "breach",
              "opId": "thermite",
              "x1": 1134,
              "y1": 281,
              "x2": 1134,
              "y2": 339,
              "priority": "essentiel",
              "title": "Ouvrir Electric Wall depuis Blue",
              "desc": "Casse l’angle Electric / Pillar pour ouvrir le contrôle vers Bomb B."
            },
            {
              "id": "o_ls_atk_4",
              "num": 4,
              "floorId": "b1",
              "kind": "breach",
              "opId": "ace",
              "x1": 911,
              "y1": 548,
              "x2": 911,
              "y2": 632,
              "priority": "recommande",
              "title": "Ouvrir Freezer Wall sur Laundry",
              "desc": "Force les anchors derrière les machines à reculer pendant la prise Blue/Lobby."
            },
            {
              "id": "o_ls_atk_5",
              "num": 5,
              "floorId": "b1",
              "kind": "push",
              "opId": "ying",
              "x1": 1301,
              "y1": 314,
              "x2": 1191,
              "y2": 309,
              "priority": "essentiel",
              "title": "Push Bunker -> Blue / Elbow",
              "desc": "Nettoie le bouclier Blue aux utilitaires pour forcer le repli des défenseurs."
            },
            {
              "id": "o_ls_atk_6",
              "num": 6,
              "floorId": "b1",
              "kind": "plant",
              "opId": "osa",
              "x": 970,
              "y": 605,
              "priority": "essentiel",
              "title": "Plant default Laundry (machines)",
              "desc": "Plante derrière les machines sous smoke avec couverture depuis Laundry Hatch et Freezer."
            }
          ],
          "recommendedOps": [
            {
              "opId": "hibana",
              "tier": "S",
              "roleTag": "Hard Breach",
              "reason": "Peut ouvrir les 3 trappes 1F à elle seule avec ses X-KAIROS.",
              "mission": "Ouvrir Trappe Lobby + Meeting puis tenir la ligne verticale."
            },
            {
              "opId": "thatcher",
              "tier": "S",
              "roleTag": "Anti-Gadget",
              "reason": "Nettoie Kaid/Mute sur les trappes Lobby/Meeting et sur les murs de Blue.",
              "mission": "Soutenir Hibana au 1F puis accompagner le breach Bunker."
            },
            {
              "opId": "thermite",
              "tier": "S",
              "roleTag": "Hard Breach",
              "reason": "Ouvre en grand Electric Wall ou Supply Wall pour l’execute Blue.",
              "mission": "Brèche Blue/Electric puis couvrir les lignes longues."
            },
            {
              "opId": "ying",
              "tier": "A",
              "roleTag": "Entry / Plant",
              "reason": "Candelas imparables pour clear Blue/Elbow puis forcer le plant Laundry.",
              "mission": "Pousser Bunker -> Blue après avoir brûlé Jäger/Wamai."
            },
            {
              "opId": "nomad",
              "tier": "A",
              "roleTag": "Flank Watch",
              "reason": "Bloque Tower Stairs, Freezer Stairs et Laundry Stairs contre les retakes.",
              "mission": "Protéger l’équipe sur 1F et le dos du push Bunker."
            },
            {
              "opId": "buck",
              "tier": "A",
              "roleTag": "Vertical / Soft",
              "reason": "Brise les griffes Kaid par le sol du 1F et coupe les rotations de Supply depuis Meeting.",
              "mission": "Jouer la verticale depuis Meeting/Kitchen sur les anchors sous-sol."
            }
          ]
        }
      },
      {
        "id": "kitchen-dining",
        "rank": 3,
        "tier": "A",
        "name": "RDC · Kitchen / Dining",
        "shortName": "Kitchen / Dining",
        "primaryFloorId": "1f",
        "summary": "Site rapide du rez-de-chaussée où les attaquants arrivent fort par Small Tower et Showers, plus la trappe Kids au 1er étage.",
        "prepTip": "Ferme les murs Small Tower (Dining et Showers), Security -> Kitchen et Kitchen -> Meeting, puis protège Showers et la trappe Kids au-dessus.",
        "watchOut": "Si les attaquants prennent Showers ET ouvrent la trappe Kids -> Kitchen en même temps, la rotation Kitchen <-> Dining devient intenable.",
        "bombs": [
          {
            "label": "A",
            "floorId": "1f",
            "x": 565,
            "y": 419
          },
          {
            "label": "B",
            "floorId": "1f",
            "x": 797,
            "y": 468
          }
        ],
        "callouts": [
          {
            "label": "Dining",
            "x": 565,
            "y": 489,
            "floorId": "1f"
          },
          {
            "label": "Kitchen",
            "x": 790,
            "y": 519,
            "floorId": "1f"
          },
          {
            "label": "Showers",
            "x": 531,
            "y": 646,
            "floorId": "1f"
          },
          {
            "label": "Shower Corridor",
            "x": 527,
            "y": 737,
            "floorId": "1f"
          },
          {
            "label": "Small Tower",
            "x": 358,
            "y": 587,
            "floorId": "1f"
          },
          {
            "label": "Small Stairs",
            "x": 313,
            "y": 495,
            "floorId": "1f"
          },
          {
            "label": "Security",
            "x": 762,
            "y": 599,
            "floorId": "1f"
          },
          {
            "label": "Security Corridor",
            "x": 803,
            "y": 674,
            "floorId": "1f"
          },
          {
            "label": "White Stairs",
            "x": 756,
            "y": 728,
            "floorId": "1f"
          },
          {
            "label": "Meeting",
            "x": 1033,
            "y": 410,
            "floorId": "1f"
          },
          {
            "label": "Split",
            "x": 1032,
            "y": 533,
            "floorId": "1f"
          },
          {
            "label": "Kitchen Corridor",
            "x": 892,
            "y": 329,
            "floorId": "1f"
          },
          {
            "label": "Lobby",
            "x": 1053,
            "y": 639,
            "floorId": "1f"
          },
          {
            "label": "Kids",
            "x": 783,
            "y": 483,
            "floorId": "2f"
          },
          {
            "label": "Dorm",
            "x": 800,
            "y": 645,
            "floorId": "2f"
          }
        ],
        "defense": {
          "roleWeights": {
            "denial": 28,
            "anchor": 26,
            "anti_breach": 22,
            "trap": 18
          },
          "items": [
            {
              "id": "o_kdi_1",
              "num": 1,
              "floorId": "1f",
              "kind": "renfo",
              "x1": 449,
              "y1": 488,
              "x2": 449,
              "y2": 564,
              "priority": "essentiel",
              "count": 2,
              "title": "Renfo double mur Dining / Small Tower",
              "desc": "Empêche l’entrée directe depuis Small Tower vers Bomb A (Dining)."
            },
            {
              "id": "o_kdi_2",
              "num": 2,
              "floorId": "1f",
              "kind": "renfo",
              "x1": 449,
              "y1": 629,
              "x2": 449,
              "y2": 696,
              "priority": "essentiel",
              "count": 2,
              "title": "Renfo double mur Showers / Small Tower",
              "desc": "Sécurise le joueur qui tient Showers face à Small Tower et Small Stairs."
            },
            {
              "id": "o_kdi_3",
              "num": 3,
              "floorId": "1f",
              "kind": "renfo",
              "x1": 674,
              "y1": 568,
              "x2": 758,
              "y2": 568,
              "priority": "essentiel",
              "count": 2,
              "title": "Renfo double mur Kitchen / Security Ouest",
              "desc": "Bloque l’ouverture directe depuis Security et White Stairs vers Bomb B."
            },
            {
              "id": "o_kdi_4",
              "num": 4,
              "floorId": "1f",
              "kind": "renfo",
              "x1": 920,
              "y1": 480,
              "x2": 920,
              "y2": 545,
              "priority": "essentiel",
              "count": 2,
              "title": "Renfo double mur Kitchen / Meeting",
              "desc": "Évite un pinch depuis Meeting pendant que la défense gère Small Tower."
            },
            {
              "id": "o_kdi_5",
              "num": 5,
              "floorId": "1f",
              "kind": "renfo",
              "x1": 821,
              "y1": 568,
              "x2": 856,
              "y2": 568,
              "priority": "recommande",
              "count": 1,
              "title": "Renfo mur Kitchen / Security Est",
              "desc": "Complète la protection Sud de Kitchen face à Security Corridor."
            },
            {
              "id": "o_kdi_6",
              "num": 6,
              "floorId": "2f",
              "kind": "hatch",
              "opId": "kaid",
              "x": 696,
              "y": 499,
              "priority": "essentiel",
              "count": 1,
              "title": "Renfo Trappe Kids -> Kitchen",
              "desc": "Trappe critique au 1er étage juste au-dessus de Kitchen (Bomb B)."
            },
            {
              "id": "o_kdi_7",
              "num": 7,
              "floorId": "1f",
              "kind": "rota",
              "opId": "smoke",
              "x1": 670,
              "y1": 465,
              "x2": 670,
              "y2": 500,
              "priority": "essentiel",
              "title": "Rota principale Dining <-> Kitchen",
              "desc": "Relie directement Bomb A et Bomb B pour pivoter rapidement."
            },
            {
              "id": "o_kdi_8",
              "num": 8,
              "floorId": "1f",
              "kind": "rota",
              "x1": 577,
              "y1": 568,
              "x2": 613,
              "y2": 568,
              "priority": "essentiel",
              "title": "Rota Dining <-> Showers",
              "desc": "Donne un repli sûr au joueur Showers vers Dining sans passer par la porte."
            },
            {
              "id": "o_kdi_9",
              "num": 9,
              "floorId": "1f",
              "kind": "headhole",
              "x1": 541,
              "y1": 568,
              "x2": 577,
              "y2": 568,
              "priority": "recommande",
              "title": "Lignes Dining -> Showers",
              "desc": "Garde un angle croisé sur les entrées de Showers depuis Dining."
            },
            {
              "id": "o_kdi_10",
              "num": 10,
              "floorId": "1f",
              "kind": "foothole",
              "x1": 618,
              "y1": 572,
              "x2": 618,
              "y2": 627,
              "priority": "recommande",
              "title": "Footholes Showers Est / Couloir",
              "desc": "Surveille l’avancée ennemie dans Shower Corridor vers White Stairs et Security."
            },
            {
              "id": "o_kdi_11",
              "num": 11,
              "floorId": "1f",
              "kind": "gadget",
              "icon": "Shield",
              "opId": "azami",
              "x": 502,
              "y": 622,
              "priority": "essentiel",
              "title": "Bouclier / Kiba dans Showers",
              "desc": "Tient la porte Small Tower et Shower Corridor le plus longtemps possible."
            }
          ],
          "recommendedOps": [
            {
              "opId": "azami",
              "tier": "S",
              "roleTag": "Zone / Pixel",
              "reason": "Kiba très puissantes dans Showers, Dining et derrière le comptoir Kitchen.",
              "mission": "Bloquer les lignes de Small Tower et fermer les fenêtres Dining."
            },
            {
              "opId": "smoke",
              "tier": "S",
              "roleTag": "Anchor / Denial",
              "reason": "Pompe pour les rotas + gaz parfaits pour arrêter le plant Dining ou Kitchen.",
              "mission": "Tenir Security/Kitchen et couper les executes tardifs."
            },
            {
              "opId": "mute",
              "tier": "A",
              "roleTag": "Anti-Intel",
              "reason": "Empêche les drones de repérer le joueur Showers et les anchors Kitchen.",
              "mission": "Brouiller Small Tower door, Shower Corridor et faire les rotas."
            },
            {
              "opId": "lesion",
              "tier": "A",
              "roleTag": "Trap / Info",
              "reason": "Gu Mines pour entendre l’arrivée Small Tower, Shower Corridor et Meeting.",
              "mission": "Ralentir le push rapide 1F et jouer en flex sur Security."
            },
            {
              "opId": "jager",
              "tier": "A",
              "roleTag": "Anti-Utility",
              "reason": "Protège le joueur Showers des grenades venant de Small Tower ou fenêtre.",
              "mission": "Placer 2 ADS dans Showers / Kitchen Corridor."
            },
            {
              "opId": "kaid",
              "tier": "A",
              "roleTag": "Anti-Breach",
              "reason": "Électrifie la trappe Kids -> Kitchen et les murs Small Tower.",
              "mission": "Couper le breach sur Dining Wall et la trappe 2F."
            }
          ]
        },
        "attack": {
          "roleWeights": {
            "vertical": 28,
            "hard_breach": 26,
            "entry": 24,
            "plant": 18
          },
          "items": [
            {
              "id": "o_kdi_atk_1",
              "num": 1,
              "floorId": "2f",
              "kind": "hatch_atk",
              "opId": "buck",
              "x": 696,
              "y": 499,
              "priority": "essentiel",
              "title": "Ouvrir Trappe Kids & verticale Kitchen",
              "desc": "Contrôle le plafond de Kitchen et Dining depuis Kids/Dorms au 1er étage."
            },
            {
              "id": "o_kdi_atk_2",
              "num": 2,
              "floorId": "1f",
              "kind": "breach",
              "opId": "thermite",
              "x1": 449,
              "y1": 488,
              "x2": 449,
              "y2": 564,
              "priority": "essentiel",
              "title": "Ouvrir Small Tower -> Dining Wall",
              "desc": "Ouvre un passage direct sur Bomb A en cassant les lignes d’anchor Dining."
            },
            {
              "id": "o_kdi_atk_3",
              "num": 3,
              "floorId": "1f",
              "kind": "breach",
              "opId": "ace",
              "x1": 674,
              "y1": 568,
              "x2": 758,
              "y2": 568,
              "priority": "recommande",
              "title": "Ouvrir Security -> Kitchen Wall",
              "desc": "Expose Bomb B et les défenseurs derrière les plans de travail de Kitchen."
            },
            {
              "id": "o_kdi_atk_4",
              "num": 4,
              "floorId": "1f",
              "kind": "push",
              "opId": "ash",
              "x1": 358,
              "y1": 587,
              "x2": 531,
              "y2": 646,
              "priority": "essentiel",
              "title": "Push Small Tower -> Showers",
              "desc": "Casse le bouclier/Kiba Showers pour prendre le contrôle du couloir Sud."
            },
            {
              "id": "o_kdi_atk_5",
              "num": 5,
              "floorId": "1f",
              "kind": "plant",
              "opId": "capitao",
              "x": 545,
              "y": 455,
              "priority": "essentiel",
              "title": "Plant default Dining (derrière table)",
              "desc": "Coupe les rotations avec smokes/feu puis tiens le post-plant depuis Small Tower."
            }
          ],
          "recommendedOps": [
            {
              "opId": "buck",
              "tier": "S",
              "roleTag": "Vertical / Soft",
              "reason": "Démolit tout le plafond de Kitchen/Dining depuis Kids/Dorms.",
              "mission": "Prendre le 2F, casser les griffes Kaid et chasser les anchors 1F."
            },
            {
              "opId": "ram",
              "tier": "S",
              "roleTag": "Vertical",
              "reason": "Les chars BU-GI ouvrent un maximum de sol au-dessus de Kitchen/Dining avec beaucoup de bruit.",
              "mission": "Nettoyer le 2F puis lancer les chars au-dessus de Bomb B."
            },
            {
              "opId": "thermite",
              "tier": "A",
              "roleTag": "Hard Breach",
              "reason": "Ouvre en grand Dining Wall depuis Small Tower ou Kitchen depuis Security.",
              "mission": "Brèche Dining Wall dès que le joueur Showers recule."
            },
            {
              "opId": "ash",
              "tier": "A",
              "roleTag": "Entry / Soft",
              "reason": "Détruit rapidement les Kiba, boucliers et fils barbelés dans Showers.",
              "mission": "Ouvrir l’entrée Small Tower et clear Showers."
            },
            {
              "opId": "capitao",
              "tier": "A",
              "roleTag": "Plant / Support",
              "reason": "Flèches fumigènes et feu idéales pour isoler le plant table Dining.",
              "mission": "Couvrir le plant A avec les smokes et bloquer Kitchen rota."
            },
            {
              "opId": "nomad",
              "tier": "A",
              "roleTag": "Flank Watch",
              "reason": "Sécurise White Stairs, Freezer/Small Stairs et Meeting contre les retakes.",
              "mission": "Couvrir le dos de l’équipe sur 1F et 2F."
            }
          ]
        }
      },
      {
        "id": "meeting-kitchen",
        "rank": 4,
        "tier": "B",
        "name": "RDC · Meeting / Kitchen",
        "shortName": "Meeting / Kitchen",
        "primaryFloorId": "1f",
        "summary": "Site hybride exigeant entre Meeting Hall et Kitchen : nécessite de verrouiller les deux trappes au 2F (Attic et Kids) ainsi que Split / Big Tower.",
        "prepTip": "Renforce Stage/Big Tower, Security/Kitchen, Dining/Kitchen et Split, puis les 2 trappes au-dessus (Attic -> Meeting et Kids -> Kitchen).",
        "watchOut": "Le long couloir Kitchen Corridor donne une ligne directe entre les deux bombes : coupe-la avec panneaux, barbelés ou headholes contrôlés.",
        "bombs": [
          {
            "label": "A",
            "floorId": "1f",
            "x": 980,
            "y": 316
          },
          {
            "label": "B",
            "floorId": "1f",
            "x": 797,
            "y": 493
          }
        ],
        "callouts": [
          {
            "label": "Meeting",
            "x": 1033,
            "y": 410,
            "floorId": "1f"
          },
          {
            "label": "Stage",
            "x": 1073,
            "y": 260,
            "floorId": "1f"
          },
          {
            "label": "Tower",
            "x": 1040,
            "y": 193,
            "floorId": "1f"
          },
          {
            "label": "Tower Stairs",
            "x": 1038,
            "y": 101,
            "floorId": "1f"
          },
          {
            "label": "Split",
            "x": 1032,
            "y": 533,
            "floorId": "1f"
          },
          {
            "label": "Kitchen",
            "x": 790,
            "y": 519,
            "floorId": "1f"
          },
          {
            "label": "Kitchen Corridor",
            "x": 892,
            "y": 329,
            "floorId": "1f"
          },
          {
            "label": "Dining",
            "x": 565,
            "y": 489,
            "floorId": "1f"
          },
          {
            "label": "Security",
            "x": 762,
            "y": 599,
            "floorId": "1f"
          },
          {
            "label": "Security Corridor",
            "x": 803,
            "y": 674,
            "floorId": "1f"
          },
          {
            "label": "Lobby",
            "x": 1053,
            "y": 639,
            "floorId": "1f"
          },
          {
            "label": "Classroom",
            "x": 965,
            "y": 723,
            "floorId": "1f"
          },
          {
            "label": "Garage",
            "x": 1215,
            "y": 646,
            "floorId": "1f"
          },
          {
            "label": "Armory Stairs",
            "x": 1130,
            "y": 693,
            "floorId": "1f"
          },
          {
            "label": "Attic",
            "x": 1053,
            "y": 301,
            "floorId": "2f"
          },
          {
            "label": "Kids",
            "x": 783,
            "y": 483,
            "floorId": "2f"
          }
        ],
        "defense": {
          "roleWeights": {
            "anchor": 28,
            "anti_breach": 26,
            "denial": 24,
            "intel": 18
          },
          "items": [
            {
              "id": "o_mk_1",
              "num": 1,
              "floorId": "1f",
              "kind": "renfo",
              "x1": 1004,
              "y1": 227,
              "x2": 1054,
              "y2": 227,
              "priority": "essentiel",
              "count": 2,
              "title": "Renfo double mur Stage / Big Tower",
              "desc": "Protège Bomb A et la scène Meeting face aux attaquants arrivant de Tower."
            },
            {
              "id": "o_mk_2",
              "num": 2,
              "floorId": "1f",
              "kind": "renfo",
              "x1": 674,
              "y1": 568,
              "x2": 758,
              "y2": 568,
              "priority": "essentiel",
              "count": 2,
              "title": "Renfo double mur Kitchen / Security Ouest",
              "desc": "Ferme Bomb B côté Security et White Stairs."
            },
            {
              "id": "o_mk_3",
              "num": 3,
              "floorId": "1f",
              "kind": "renfo",
              "x1": 821,
              "y1": 568,
              "x2": 856,
              "y2": 568,
              "priority": "recommande",
              "count": 1,
              "title": "Renfo mur Kitchen / Security Est",
              "desc": "Complète la ligne Sud de Kitchen contre une poussée Security Corridor."
            },
            {
              "id": "o_mk_4",
              "num": 4,
              "floorId": "1f",
              "kind": "renfo",
              "x1": 670,
              "y1": 465,
              "x2": 670,
              "y2": 500,
              "priority": "essentiel",
              "count": 1,
              "title": "Renfo mur Kitchen / Dining",
              "desc": "Empêche les attaquants arrivant de Dining de couper la rotation Kitchen."
            },
            {
              "id": "o_mk_5",
              "num": 5,
              "floorId": "1f",
              "kind": "renfo",
              "x1": 924,
              "y1": 568,
              "x2": 958,
              "y2": 568,
              "priority": "recommande",
              "count": 1,
              "title": "Renfo Split Ouest / Security",
              "desc": "Protège le dos de Split quand on pivote entre Kitchen et Meeting."
            },
            {
              "id": "o_mk_6",
              "num": 6,
              "floorId": "1f",
              "kind": "renfo",
              "x1": 1107,
              "y1": 568,
              "x2": 1148,
              "y2": 568,
              "priority": "recommande",
              "count": 1,
              "title": "Renfo Split Est / Lobby-Garage",
              "desc": "Ferme les lignes provenant de Main Entrance / Garage vers Meeting."
            },
            {
              "id": "o_mk_7",
              "num": 7,
              "floorId": "2f",
              "kind": "hatch",
              "opId": "kaid",
              "x": 1028,
              "y": 333,
              "priority": "essentiel",
              "count": 1,
              "title": "Renfo Trappe Attic -> Meeting",
              "desc": "Juste au-dessus de Bomb A : critique pour éviter une attaque verticale sur Stage."
            },
            {
              "id": "o_mk_8",
              "num": 8,
              "floorId": "2f",
              "kind": "hatch",
              "x": 696,
              "y": 499,
              "priority": "essentiel",
              "count": 1,
              "title": "Renfo Trappe Kids -> Kitchen",
              "desc": "Juste au-dessus de Bomb B : bloque la verticale sur Kitchen."
            },
            {
              "id": "o_mk_9",
              "num": 9,
              "floorId": "1f",
              "kind": "rota",
              "opId": "smoke",
              "x1": 920,
              "y1": 513,
              "x2": 920,
              "y2": 545,
              "priority": "essentiel",
              "title": "Rota principale Meeting <-> Kitchen",
              "desc": "Passage bas côté Split pour naviguer entre les deux bombes sans passer par Kitchen Corridor."
            },
            {
              "id": "o_mk_10",
              "num": 10,
              "floorId": "1f",
              "kind": "headhole",
              "x1": 920,
              "y1": 480,
              "x2": 920,
              "y2": 513,
              "priority": "recommande",
              "title": "Headholes Kitchen -> Meeting",
              "desc": "Permet de couvrir la porte Nord de Kitchen Corridor et le fond de Meeting depuis Kitchen."
            },
            {
              "id": "o_mk_11",
              "num": 11,
              "floorId": "1f",
              "kind": "gadget",
              "icon": "Castle",
              "opId": "castle",
              "x": 945,
              "y": 365,
              "priority": "recommande",
              "title": "Panneau / Bouclier Kitchen Corridor",
              "desc": "Ralentit la prise de Kitchen Corridor et coupe les tirs depuis les doubles portes Meeting."
            }
          ],
          "recommendedOps": [
            {
              "opId": "kaid",
              "tier": "S",
              "roleTag": "Anti-Breach",
              "reason": "Peut électrifier les trappes Attic et Kids ou le mur Stage.",
              "mission": "Verrouiller Trappe Attic et Stage Wall."
            },
            {
              "opId": "smoke",
              "tier": "S",
              "roleTag": "Anchor / Denial",
              "reason": "Ouvre Meeting <-> Kitchen et tient Split ou Kitchen contre les smokes.",
              "mission": "Préparer les rotas/headholes et bloquer le plant Meeting."
            },
            {
              "opId": "castle",
              "tier": "A",
              "roleTag": "Denial",
              "reason": "Très efficace sur les nombreuses doubles portes et fenêtres de Meeting / Lobby.",
              "mission": "Fermer les lignes longues de Lobby et Kitchen Corridor."
            },
            {
              "opId": "azami",
              "tier": "A",
              "roleTag": "Zone / Pixel",
              "reason": "Crée des couvertures fiables autour de Stage, Split et le comptoir Kitchen.",
              "mission": "Protéger l’anchor Meeting contre les angles Attic/Window."
            },
            {
              "opId": "mute",
              "tier": "A",
              "roleTag": "Anti-Intel",
              "reason": "Brouille les entrées Meeting/Tower/Kitchen Corridor + pompe pour les ouvertures.",
              "mission": "Couper l’info des drones sur le 1F."
            },
            {
              "opId": "valkyrie",
              "tier": "A",
              "roleTag": "Intel / C4",
              "reason": "Cams extérieures ou sur Split/Tower pour punir les executes C4.",
              "mission": "Placer des Black Eyes sur Meeting, Tower et Big Tower."
            }
          ]
        },
        "attack": {
          "roleWeights": {
            "hard_breach": 28,
            "vertical": 24,
            "intel": 22,
            "plant": 20
          },
          "items": [
            {
              "id": "o_mk_atk_1",
              "num": 1,
              "floorId": "2f",
              "kind": "hatch_atk",
              "opId": "hibana",
              "x": 1028,
              "y": 333,
              "priority": "essentiel",
              "title": "Ouvrir Trappe Attic -> Meeting",
              "desc": "Force les anchors Meeting / Stage à bouger et ouvre la vue directe sur Bomb A."
            },
            {
              "id": "o_mk_atk_2",
              "num": 2,
              "floorId": "2f",
              "kind": "hatch_atk",
              "opId": "hibana",
              "x": 696,
              "y": 499,
              "priority": "recommande",
              "title": "Ouvrir Trappe Kids -> Kitchen",
              "desc": "Contrôle les joueurs en Kitchen pour empêcher les retakes sur Meeting."
            },
            {
              "id": "o_mk_atk_3",
              "num": 3,
              "floorId": "1f",
              "kind": "breach",
              "opId": "thermite",
              "x1": 1004,
              "y1": 227,
              "x2": 1054,
              "y2": 227,
              "priority": "essentiel",
              "title": "Ouvrir Stage Wall depuis Big Tower",
              "desc": "Crée une énorme ligne sur Bomb A pour forcer l’execute Meeting."
            },
            {
              "id": "o_mk_atk_4",
              "num": 4,
              "floorId": "1f",
              "kind": "push",
              "opId": "dokkaebi",
              "x1": 892,
              "y1": 329,
              "x2": 990,
              "y2": 375,
              "priority": "recommande",
              "title": "Pression Kitchen Corridor -> Meeting",
              "desc": "Coupe les rotations entre les deux bombes avec un push coordonné depuis Nord."
            },
            {
              "id": "o_mk_atk_5",
              "num": 5,
              "floorId": "1f",
              "kind": "plant",
              "opId": "osa",
              "x": 990,
              "y": 350,
              "priority": "essentiel",
              "title": "Plant Meeting (couvert Attic Hatch)",
              "desc": "Plante sous couverture du joueur au-dessus de la trappe Attic et depuis Big Tower."
            }
          ],
          "recommendedOps": [
            {
              "opId": "hibana",
              "tier": "S",
              "roleTag": "Hard Breach",
              "reason": "Ouvre les deux trappes (Attic et Kids) pour contrôler les deux bombes verticalement.",
              "mission": "Ouvrir Attic Hatch + Kids Hatch et couper les rotations."
            },
            {
              "opId": "thermite",
              "tier": "S",
              "roleTag": "Hard Breach",
              "reason": "Brèche complète sur Stage Wall depuis Big Tower.",
              "mission": "Ouvrir Stage Wall et tenir l’axe long."
            },
            {
              "opId": "buck",
              "tier": "A",
              "roleTag": "Vertical / Soft",
              "reason": "Détruit le plafond de Meeting/Kitchen depuis 2F Attic, Trophy et Kids.",
              "mission": "Forcer la défense hors des coins de Stage et Kitchen."
            },
            {
              "opId": "dokkaebi",
              "tier": "A",
              "roleTag": "Roam Clear",
              "reason": "Appels très utiles sur une défense dispersée entre deux ailes au RDC.",
              "mission": "Clear Big Tower et Kitchen Corridor."
            },
            {
              "opId": "thatcher",
              "tier": "A",
              "roleTag": "Anti-Gadget",
              "reason": "Désactive Kaid/Bandit sur Stage Wall ou les pièges autour de Meeting avant la brèche.",
              "mission": "Envoyer les EMP sur Stage Wall et nettoyer les gadgets électriques de Meeting."
            },
            {
              "opId": "nomad",
              "tier": "A",
              "roleTag": "Flank Watch",
              "reason": "Verrouille Tower Stairs, Lobby et Security Corridor contre les flanks.",
              "mission": "Poser les Airjabs sur les escaliers et Main."
            }
          ]
        }
      }
    ]
  },
  "clubhouse": {
    "mapId": "clubhouse",
    "sites": [
      {
        "id": "cctv-cash",
        "rank": 1,
        "tier": "S",
        "name": "1er étage · CCTV / Cash Room",
        "shortName": "CCTV / Cash",
        "primaryFloorId": "2f",
        "summary": "Le site #1 de Clubhouse. Tout tourne autour du mur extérieur de CCTV (face au balcon/Jacuzzi) et de la défense de Garage/Rafters.",
        "prepTip": "Fais la rota entre Cash et CCTV, renforce le mur CCTV Est (balcon) et Garage, et mets un joueur dans Garage/Rafters.",
        "watchOut": "Si le mur extérieur de CCTV est ouvert ET que vous perdez Garage/Rafters, il devient impossible de rester dans CCTV.",
        "defense": {
          "roleWeights": {
            "anti_breach": 30,
            "anchor": 24,
            "anti_utility": 22,
            "denial": 20
          },
          "items": [
            {
              "id": "c_cc_1",
              "num": 1,
              "floorId": "2f",
              "kind": "renfo",
              "x1": 1182,
              "y1": 472,
              "x2": 1182,
              "y2": 526,
              "priority": "essentiel",
              "title": "Renfo mur extérieur CCTV (Balcon Est)",
              "desc": "PRIORITÉ ABSOLUE : Mur extérieur de CCTV ! À renforcer + Bandit-trick / Kaid / Tubarão.",
              "count": 2
            },
            {
              "id": "c_cc_2",
              "num": 2,
              "floorId": "2f",
              "kind": "rota",
              "x1": 1058,
              "y1": 460,
              "x2": 1126,
              "y2": 460,
              "priority": "essentiel",
              "title": "Rota Cash Room ↔ CCTV",
              "desc": "Ouvre la rota côté gauche/centre pour passer à couvert entre Cash et CCTV ; renforce ou laisse l’autre panneau selon ta Mira."
            },
            {
              "id": "c_cc_3",
              "num": 3,
              "floorId": "2f",
              "kind": "renfo",
              "x1": 1034,
              "y1": 565,
              "x2": 1110,
              "y2": 565,
              "priority": "essentiel",
              "title": "Renfo mur CCTV ↔ Garage (Rafters)",
              "desc": "Coupe la ligne des attaquants qui prennent la passerelle haute de Garage.",
              "count": 2
            },
            {
              "id": "c_cc_4",
              "num": 4,
              "floorId": "2f",
              "kind": "renfo",
              "x1": 994,
              "y1": 358,
              "x2": 994,
              "y2": 432,
              "priority": "essentiel",
              "title": "Renfo mur Ouest Cash (Construction)",
              "desc": "Empêche les attaquants arrivant par Construction/Master de percer directement dans Cash.",
              "count": 2
            },
            {
              "id": "c_cc_5",
              "num": 5,
              "floorId": "2f",
              "kind": "renfo",
              "x1": 1114,
              "y1": 300,
              "x2": 1114,
              "y2": 372,
              "priority": "essentiel",
              "title": "Renfo mur Est Cash (Red Stairs)",
              "desc": "Protège les anchors de Cash contre une montée rapide par les escaliers rouges.",
              "count": 2
            },
            {
              "id": "c_cc_6",
              "num": 6,
              "floorId": "2f",
              "kind": "headhole",
              "x1": 894,
              "y1": 249,
              "x2": 960,
              "y2": 249,
              "priority": "recommande",
              "title": "Ligne Construction ↔ Platform/Logi",
              "desc": "Headholes ou renfo selon ta strat : utile pour contester l’entrée Construction."
            },
            {
              "id": "c_cc_7",
              "num": 7,
              "floorId": "2f",
              "kind": "gadget",
              "x": 1155,
              "y": 495,
              "icon": "assets/gadget/Bandit.webp",
              "priority": "essentiel",
              "title": "Bandit / Kaid sur mur extérieur CCTV",
              "desc": "Bandit-trick ou griffe Kaid sur le mur Est pour ralentir Thermite/Ace au maximum."
            },
            {
              "id": "c_cc_8",
              "num": 8,
              "floorId": "2f",
              "kind": "gadget",
              "x": 1090,
              "y": 420,
              "icon": "assets/gadget/Azami.webp",
              "priority": "recommande",
              "title": "Surya / Azami sur porte Red Stairs",
              "desc": "Brûle les flashes/drones en haut des escaliers rouges et protège Cash avec une Kiba."
            },
            {
              "id": "c_cc_9",
              "floorId": "2f",
              "kind": "renfo",
              "count": 1,
              "x1": 1062,
              "y1": 460,
              "x2": 1086,
              "y2": 460,
              "priority": "essentiel",
              "title": "Renfo 1x mur Cash <-> CCTV (droite rota)",
              "desc": "Laisse la rota côté Construction et renforce 1 panneau pour couper la ligne du balcon.",
              "num": 9
            },
            {
              "id": "c_cc_10",
              "floorId": "2f",
              "kind": "renfo",
              "count": 1,
              "x1": 894,
              "y1": 249,
              "x2": 922,
              "y2": 249,
              "priority": "recommande",
              "title": "Renfo 1x Logi / Jacuzzi + footholes Garage",
              "desc": "Complète les 10/10 renfos sur le mur Logi ou Red Hall, avec footholes en haut du mur Cash.",
              "num": 10
            }
          ],
          "recommendedOps": [
            {
              "opId": "kaid",
              "tier": "S",
              "roleTag": "Anti-Breach",
              "reason": "Électrifie le mur extérieur CCTV + les trappes ou murs de Cash.",
              "mission": "Pose tes griffes sur le mur Est CCTV et le mur Garage."
            },
            {
              "opId": "bandit",
              "tier": "S",
              "roleTag": "Bandit-Trick",
              "reason": "Le meilleur sur Clubhouse pour trick le mur extérieur de CCTV.",
              "mission": "Reste collé au mur CCTV pour casser les charges de Thermite/Ace."
            },
            {
              "opId": "aruni",
              "tier": "S",
              "roleTag": "Anti-Util",
              "reason": "Ses portes laser sur Red Stairs, Cash et Garage épuisent l’attaque.",
              "mission": "Pose tes Surya sur Red Stairs et Construction, fais les headholes au poing."
            },
            {
              "opId": "azami",
              "tier": "A",
              "roleTag": "Rafters",
              "reason": "Rend le défenseur sur Rafters (Garage) quasi intuable depuis les portes.",
              "mission": "Tiens Rafters / Garage avec tes barrières Kiba."
            },
            {
              "opId": "mute",
              "tier": "A",
              "roleTag": "Anti-Intel",
              "reason": "Empêche les drones de spotter Bandit et bloque les murs.",
              "mission": "Pose tes brouilleurs sur Red Stairs, Construction et Garage."
            }
          ]
        },
        "attack": {
          "roleWeights": {
            "hard_breach": 30,
            "anti_gadget": 28,
            "vertical": 22,
            "flank_watch": 18
          },
          "items": [
            {
              "id": "c_cc_a1",
              "num": 1,
              "floorId": "2f",
              "kind": "breach",
              "x1": 1182,
              "y1": 472,
              "x2": 1182,
              "y2": 526,
              "priority": "essentiel",
              "title": "Ouvrir le mur extérieur CCTV",
              "desc": "Maverick ou Thatcher/Kali + Thermite/Ace depuis le balcon Est pour ouvrir CCTV."
            },
            {
              "id": "c_cc_a2",
              "num": 2,
              "floorId": "2f",
              "kind": "push",
              "x1": 1020,
              "y1": 720,
              "x2": 1060,
              "y2": 580,
              "priority": "essentiel",
              "title": "Prendre Rafters (Garage) + ouvrir mur Sud",
              "desc": "Nettoie le défenseur dans Garage puis ouvre le mur vers CCTV pour croiser les tirs."
            },
            {
              "id": "c_cc_a3",
              "num": 3,
              "floorId": "2f",
              "kind": "breach",
              "x1": 994,
              "y1": 358,
              "x2": 994,
              "y2": 432,
              "priority": "recommande",
              "title": "Pression Construction → mur Cash",
              "desc": "Ouvre le mur Ouest de Cash pour forcer les défenseurs à reculer."
            },
            {
              "id": "c_cc_a4",
              "num": 4,
              "floorId": "2f",
              "kind": "plant",
              "x": 1130,
              "y": 505,
              "priority": "essentiel",
              "title": "Plant rapide derrière la brèche CCTV",
              "desc": "Plante juste à l’intérieur de CCTV devant la brèche sous couverture du balcon et de Garage."
            }
          ],
          "recommendedOps": [
            {
              "opId": "maverick",
              "tier": "S",
              "roleTag": "Anti-Trick",
              "reason": "Contourne Bandit/Kaid/Tubarão sur le mur extérieur de CCTV.",
              "mission": "Maverick-trick le mur CCTV ou ouvre le bas pour grenades."
            },
            {
              "opId": "ace",
              "tier": "S",
              "roleTag": "Hard Breach",
              "reason": "Ouvre le mur CCTV et/ou le mur Garage-CCTV très vite.",
              "mission": "Ouvre le mur Garage ou CCTV dès que l’électricité saute."
            },
            {
              "opId": "thatcher",
              "tier": "S",
              "roleTag": "Support",
              "reason": "Neutralise instantanément Kaid/Bandit/Aruni sur CCTV et Garage.",
              "mission": "EMP sur le mur Est CCTV et les portes de Garage."
            },
            {
              "opId": "hibana",
              "tier": "A",
              "roleTag": "Breach/Ligne",
              "reason": "Ouvre les murs de Garage/Construction à distance.",
              "mission": "Ouvre le mur Cash depuis Construction."
            },
            {
              "opId": "buck",
              "tier": "A",
              "roleTag": "Below/Vertical",
              "reason": "Casse le sol de CCTV/Cash depuis le RDC (Lounge/Stock) pour déloger Bandit !",
              "mission": "Passe par le RDC sous CCTV pour tuer Bandit/Kaid par en dessous."
            }
          ]
        },
        "bombs": [
          {
            "label": "A",
            "x": 1062,
            "y": 388,
            "floorId": "2f"
          },
          {
            "label": "B",
            "x": 1095,
            "y": 512,
            "floorId": "2f"
          }
        ],
        "callouts": [
          {
            "label": "Cash Room",
            "x": 1060,
            "y": 365,
            "floorId": "2f"
          },
          {
            "label": "CCTV",
            "x": 1110,
            "y": 495,
            "floorId": "2f"
          },
          {
            "label": "Garage / Rafters",
            "x": 1085,
            "y": 660,
            "floorId": "2f"
          },
          {
            "label": "Red Stairs",
            "x": 1170,
            "y": 375,
            "floorId": "2f"
          },
          {
            "label": "Construction",
            "x": 920,
            "y": 380,
            "floorId": "2f"
          },
          {
            "label": "Logi / Plat",
            "x": 910,
            "y": 200,
            "floorId": "2f"
          },
          {
            "label": "Bedroom",
            "x": 810,
            "y": 390,
            "floorId": "2f"
          }
        ]
      },
      {
        "id": "church-arsenal",
        "rank": 2,
        "tier": "S",
        "name": "Sous-sol · Église / Arsenal (Church)",
        "shortName": "Église / Arsenal",
        "primaryFloorId": "b1",
        "summary": "Site solide en sous-sol. Le round se gagne sur la défense des trappes au RDC (Kitchen + Bar + Stock) et le contrôle de Blue/Moto.",
        "prepTip": "Envoie Kaid/Mute au RDC pour les trappes Kitchen et Stock, fais la rota Church ↔ Arsenal et surveille Dirt Tunnel.",
        "watchOut": "Surveille Dirt Tunnel (tout au Sud) et Blue Stairs : un push silencieux par Dirt te prend dans le dos.",
        "defense": {
          "roleWeights": {
            "anti_breach": 28,
            "anchor": 26,
            "denial": 24,
            "intel": 18
          },
          "items": [
            {
              "id": "c_ca_1",
              "num": 1,
              "floorId": "b1",
              "kind": "renfo",
              "x1": 765,
              "y1": 240,
              "x2": 910,
              "y2": 240,
              "priority": "essentiel",
              "title": "Renfo mur Sud Arsenal (Blue Hall)",
              "desc": "Mur long d’Arsenal : à renforcer et protéger (Kaid/Mute) contre le push venant de Blue.",
              "count": 3
            },
            {
              "id": "c_ca_2",
              "num": 2,
              "floorId": "b1",
              "kind": "renfo",
              "x1": 772,
              "y1": 290,
              "x2": 772,
              "y2": 380,
              "priority": "essentiel",
              "title": "Renfo mur Ouest Church (Blue Stairs)",
              "desc": "Bloque la ligne directe depuis les escaliers bleus.",
              "count": 2
            },
            {
              "id": "c_ca_3",
              "num": 3,
              "floorId": "b1",
              "kind": "rota",
              "x1": 958,
              "y1": 345,
              "x2": 1026,
              "y2": 345,
              "priority": "essentiel",
              "title": "Rota Church / Moto ↔ Arsenal",
              "desc": "Ouvre ce mur (ou mets une Mira à gauche + rota à droite) pour circuler entre Church, Moto et Arsenal."
            },
            {
              "id": "c_ca_4",
              "num": 4,
              "floorId": "b1",
              "kind": "gadget",
              "x": 1044,
              "y": 592,
              "icon": "assets/gadget/Barb.webp",
              "priority": "recommande",
              "title": "Piège / Barbelé Dirt Tunnel (Sud)",
              "desc": "Place un barbelé, Melusi ou Azami à la sortie du tunnel Dirt pour couper les pushs silencieux."
            },
            {
              "id": "c_ca_5",
              "num": 5,
              "floorId": "1f",
              "kind": "hatch",
              "x": 906,
              "y": 164,
              "priority": "essentiel",
              "title": "Trappe Kitchen (au RDC)",
              "desc": "CRUCIAL : Juste au-dessus d’Arsenal ! À renforcer + électrifier avec Kaid.",
              "count": 1
            },
            {
              "id": "c_ca_6",
              "num": 6,
              "floorId": "1f",
              "kind": "hatch",
              "x": 1054,
              "y": 388,
              "priority": "essentiel",
              "title": "Trappe Stock / Moto (au RDC)",
              "desc": "À renforcer pour bloquer le drop direct dans Moto / Church.",
              "count": 1
            },
            {
              "id": "c_ca_7",
              "num": 7,
              "floorId": "1f",
              "kind": "hatch",
              "x": 760,
              "y": 415,
              "priority": "recommande",
              "title": "Trappe Bar (au RDC)",
              "desc": "Donne juste au-dessus du côté Church/Blue : à renforcer si vous avez assez de renfos.",
              "count": 1
            },
            {
              "id": "c_ca_8",
              "num": 8,
              "floorId": "b1",
              "kind": "gadget",
              "x": 850,
              "y": 255,
              "icon": "assets/gadget/Mute.webp",
              "priority": "essentiel",
              "title": "Mute / Kaid dans Arsenal & Trappes",
              "desc": "Mute coupe les drones dans Moto/Blue ; Kaid tient la trappe Kitchen."
            },
            {
              "id": "c_ca_9",
              "floorId": "b1",
              "kind": "renfo",
              "count": 2,
              "x1": 952,
              "y1": 358,
              "x2": 952,
              "y2": 452,
              "priority": "essentiel",
              "title": "Renfo 2x mur Church <-> Moto (côté haut)",
              "desc": "Coupe la ligne entre Moto et Church tout en gardant la rota côté Sud pour totaliser 10/10 renfos.",
              "num": 9
            }
          ],
          "recommendedOps": [
            {
              "opId": "kaid",
              "tier": "S",
              "roleTag": "Trappes",
              "reason": "Obligatoire pour électrifier les trappes de Kitchen et Stock depuis le sous-sol.",
              "mission": "Pose une griffe sur la trappe Kitchen et une sur le mur Blue."
            },
            {
              "opId": "mute",
              "tier": "S",
              "roleTag": "Anti-Intel",
              "reason": "Coupe l’info dans tout le sous-sol et ralentit le breach d’Arsenal.",
              "mission": "Brouilleurs sur Blue Stairs, Dirt et mur Arsenal."
            },
            {
              "opId": "smoke",
              "tier": "S",
              "roleTag": "Denial",
              "reason": "Indispensable en sous-sol pour bloquer les drops de trappes et le plant Church.",
              "mission": "Joue entre Church et Moto, garde tes gaz pour Dirt/Blue."
            },
            {
              "opId": "azami",
              "tier": "A",
              "roleTag": "Moto/Blue",
              "reason": "Excellente dans Moto ou derrière le bar de Church.",
              "mission": "Bloque l’angle de la trappe Stock et le couloir Dirt."
            },
            {
              "opId": "mira",
              "tier": "A",
              "roleTag": "Anchor",
              "reason": "Une Mira dans Arsenal face à Blue ou dans Church face à Moto est très forte.",
              "mission": "Surveille les pushs Blue et Moto."
            }
          ]
        },
        "attack": {
          "roleWeights": {
            "hard_breach": 30,
            "anti_gadget": 26,
            "entry": 20,
            "flank_watch": 20
          },
          "items": [
            {
              "id": "c_ca_a1",
              "num": 1,
              "floorId": "1f",
              "kind": "hatch_atk",
              "x": 906,
              "y": 164,
              "priority": "essentiel",
              "title": "Ouvrir Trappe Kitchen (RDC)",
              "desc": "Prends Kitchen au RDC (attention aux roamers) et ouvre la trappe au-dessus d’Arsenal."
            },
            {
              "id": "c_ca_a2",
              "num": 2,
              "floorId": "1f",
              "kind": "hatch_atk",
              "x": 1054,
              "y": 388,
              "priority": "essentiel",
              "title": "Ouvrir Trappe Stock / Moto (RDC)",
              "desc": "Oblige les défenseurs de Moto à reculer dans Church."
            },
            {
              "id": "c_ca_a3",
              "num": 3,
              "floorId": "b1",
              "kind": "breach",
              "x1": 765,
              "y1": 240,
              "x2": 910,
              "y2": 240,
              "priority": "essentiel",
              "title": "Ouvrir mur Blue → Arsenal",
              "desc": "Descends par Blue Stairs et ouvre le grand mur d’Arsenal."
            },
            {
              "id": "c_ca_a4",
              "num": 4,
              "floorId": "b1",
              "kind": "push",
              "x1": 1044,
              "y1": 680,
              "x2": 1044,
              "y2": 460,
              "priority": "recommande",
              "title": "Pression par Dirt Tunnel",
              "desc": "Un joueur met la pression par Dirt pour pincer les joueurs de Moto/Church."
            },
            {
              "id": "c_ca_a5",
              "num": 5,
              "floorId": "b1",
              "kind": "plant",
              "x": 855,
              "y": 185,
              "priority": "essentiel",
              "title": "Plant Arsenal sous couverture trappe Kitchen",
              "desc": "Plante dans Arsenal une fois les trappes Kitchen et le mur Blue ouverts."
            }
          ],
          "recommendedOps": [
            {
              "opId": "hibana",
              "tier": "S",
              "roleTag": "Trappes",
              "reason": "Peut ouvrir les 3 trappes du RDC (Kitchen, Stock, Bar) en un round !",
              "mission": "Prends le RDC et ouvre Kitchen + Stock + Bar."
            },
            {
              "opId": "thermite",
              "tier": "S",
              "roleTag": "Hard Breach",
              "reason": "Ouvre le grand mur Blue → Arsenal en un coup.",
              "mission": "Descends Blue Stairs et ouvre Arsenal."
            },
            {
              "opId": "thatcher",
              "tier": "S",
              "roleTag": "Support",
              "reason": "Nettoie Kaid sur les trappes et Mute dans Blue.",
              "mission": "Aide Hibana au RDC puis Thermite en bas."
            },
            {
              "opId": "maverick",
              "tier": "A",
              "roleTag": "Anti-Kaid",
              "reason": "Peut ouvrir les trappes Kitchen/Stock même si Thatcher est banni.",
              "mission": "Ouvre la trappe Kitchen silencieusement."
            },
            {
              "opId": "ying",
              "tier": "A",
              "roleTag": "Drop/Entry",
              "reason": "Parfaite pour flasher et sauter par les trappes ou Dirt.",
              "mission": "Candela par la trappe Stock/Kitchen et drop."
            }
          ]
        },
        "bombs": [
          {
            "label": "A",
            "x": 865,
            "y": 385,
            "floorId": "b1"
          },
          {
            "label": "B",
            "x": 860,
            "y": 185,
            "floorId": "b1"
          }
        ],
        "callouts": [
          {
            "label": "Church",
            "x": 865,
            "y": 370,
            "floorId": "b1"
          },
          {
            "label": "Arsenal",
            "x": 860,
            "y": 185,
            "floorId": "b1"
          },
          {
            "label": "Memorial / Armory",
            "x": 1015,
            "y": 235,
            "floorId": "b1"
          },
          {
            "label": "Moto",
            "x": 1015,
            "y": 405,
            "floorId": "b1"
          },
          {
            "label": "Blue Hall",
            "x": 750,
            "y": 425,
            "floorId": "b1"
          },
          {
            "label": "Blue Stairs",
            "x": 710,
            "y": 205,
            "floorId": "b1"
          },
          {
            "label": "Dirt Tunnel",
            "x": 1050,
            "y": 635,
            "floorId": "b1"
          },
          {
            "label": "Kitchen Hatch (1F)",
            "x": 906,
            "y": 164,
            "floorId": "1f"
          }
        ]
      },
      {
        "id": "gym-bedroom",
        "rank": 3,
        "tier": "A",
        "name": "1er étage · Salle de sport / Chambre (Gym)",
        "shortName": "Gym / Chambre",
        "primaryFloorId": "2f",
        "summary": "Très bon 3ème site de Clubhouse. Tout se joue sur le contrôle de Construction/Logi et la défense du mur extérieur Jacuzzi (Salle de bain).",
        "prepTip": "Renforce le mur extérieur de Bedroom/Jacuzzi, fais une rota entre Gym et Bedroom, et tiens Construction.",
        "watchOut": "Attention à la fenêtre de Bedroom et au rappel sur la fenêtre de Gym : garde des Kiba/Castle pour te couvrir.",
        "defense": {
          "roleWeights": {
            "anchor": 26,
            "anti_breach": 24,
            "denial": 24,
            "anti_utility": 20
          },
          "items": [
            {
              "id": "c_gb_1",
              "num": 1,
              "floorId": "2f",
              "kind": "renfo",
              "x1": 644,
              "y1": 232,
              "x2": 644,
              "y2": 294,
              "priority": "essentiel",
              "title": "Renfo mur extérieur Jacuzzi (Logi/Bath)",
              "desc": "Mur donnant sur le balcon extérieur : à renforcer + électrifier (Bandit/Kaid).",
              "count": 2
            },
            {
              "id": "c_gb_2",
              "num": 2,
              "floorId": "2f",
              "kind": "renfo",
              "x1": 697,
              "y1": 274,
              "x2": 697,
              "y2": 334,
              "priority": "essentiel",
              "title": "Renfo mur Salle de bain ↔ Master/Jacuzzi",
              "desc": "Protège les anchors de Bedroom contre la prise de Jacuzzi.",
              "count": 2
            },
            {
              "id": "c_gb_3",
              "num": 3,
              "floorId": "2f",
              "kind": "rota",
              "x1": 742,
              "y1": 350,
              "x2": 742,
              "y2": 410,
              "priority": "essentiel",
              "title": "Rota Chambre ↔ Salle de sport (Gym)",
              "desc": "Ouvre entre Bedroom et Gym pour tourner vite sans passer par le couloir."
            },
            {
              "id": "c_gb_4",
              "num": 4,
              "floorId": "2f",
              "kind": "renfo",
              "x1": 742,
              "y1": 420,
              "x2": 742,
              "y2": 476,
              "priority": "recommande",
              "title": "Renfo moitié Sud mur Chambre ↔ Gym",
              "desc": "Offre un mur solide pour jouer Mira ou se cacher face aux fenêtres.",
              "count": 2
            },
            {
              "id": "c_gb_5",
              "num": 5,
              "floorId": "2f",
              "kind": "renfo",
              "x1": 853,
              "y1": 267,
              "x2": 880,
              "y2": 267,
              "priority": "essentiel",
              "title": "Renfo mur Construction ↔ Logi/Stairs",
              "desc": "Ferme le push depuis Logistics / Cash.",
              "count": 2
            },
            {
              "id": "c_gb_6",
              "num": 6,
              "floorId": "2f",
              "kind": "gadget",
              "x": 760,
              "y": 310,
              "icon": "assets/gadget/Azami.webp",
              "priority": "recommande",
              "title": "Kiba sur fenêtres Gym & Construction",
              "desc": "Coupe les lignes des attaquants en rappel sur Gym."
            }
          ],
          "recommendedOps": [
            {
              "opId": "azami",
              "tier": "S",
              "roleTag": "Cover",
              "reason": "Permet de jouer agressivement dans Gym et de couper la fenêtre Bedroom.",
              "mission": "Pose tes Kiba devant la fenêtre Gym et dans Construction."
            },
            {
              "opId": "kaid",
              "tier": "S",
              "roleTag": "Anti-Breach",
              "reason": "Électrifie les murs extérieurs de Jacuzzi et Logi en une griffe.",
              "mission": "Protège le mur extérieur Jacuzzi / Bathroom."
            },
            {
              "opId": "castle",
              "tier": "A",
              "roleTag": "Denial",
              "reason": "Ferme les fenêtres de Bedroom/Gym et la porte de Construction.",
              "mission": "Castle sur les fenêtres Sud et la porte Cash/Logi."
            },
            {
              "opId": "aruni",
              "tier": "A",
              "roleTag": "Portes Laser",
              "reason": "Ralentit Construction et les escaliers Jacuzzi.",
              "mission": "Surya sur la porte Construction et l’entrée Logi."
            },
            {
              "opId": "smoke",
              "tier": "A",
              "roleTag": "Denial",
              "reason": "Coupe le plant dans Gym/Bedroom.",
              "mission": "Tiens Gym et gaz les fenêtres."
            }
          ]
        },
        "attack": {
          "roleWeights": {
            "hard_breach": 28,
            "entry": 24,
            "anti_gadget": 24,
            "vertical": 20
          },
          "items": [
            {
              "id": "c_gb_a1",
              "num": 1,
              "floorId": "2f",
              "kind": "breach",
              "x1": 644,
              "y1": 232,
              "x2": 644,
              "y2": 294,
              "priority": "essentiel",
              "title": "Ouvrir mur extérieur Jacuzzi / Bath",
              "desc": "Monte sur le toit/balcon Ouest et ouvre le mur de la salle de bain."
            },
            {
              "id": "c_gb_a2",
              "num": 2,
              "floorId": "2f",
              "kind": "push",
              "x1": 990,
              "y1": 350,
              "x2": 860,
              "y2": 350,
              "priority": "essentiel",
              "title": "Pression Construction / Cash → Gym",
              "desc": "Prends Cash/Construction pour pincer Gym par l’Est."
            },
            {
              "id": "c_gb_a3",
              "num": 3,
              "floorId": "2f",
              "kind": "plant",
              "x": 695,
              "y": 420,
              "priority": "essentiel",
              "title": "Plant rapide Chambre (derrière le lit)",
              "desc": "Plante sous couverture depuis la fenêtre Bedroom ou la brèche Jacuzzi."
            }
          ],
          "recommendedOps": [
            {
              "opId": "ace",
              "tier": "S",
              "roleTag": "Hard Breach",
              "reason": "Ouvre Jacuzzi et les murs de Gym à distance en sécurité.",
              "mission": "Ouvre le mur extérieur Jacuzzi puis le mur Salle de bain."
            },
            {
              "opId": "thatcher",
              "tier": "S",
              "roleTag": "Support",
              "reason": "Nettoie Kaid/Bandit sur Jacuzzi.",
              "mission": "EMP mur Jacuzzi."
            },
            {
              "opId": "osa",
              "tier": "A",
              "roleTag": "Cover/Plant",
              "reason": "Pose un bouclier à la fenêtre ou dans la brèche.",
              "mission": "Couvre le plant dans Chambre."
            },
            {
              "opId": "buck",
              "tier": "A",
              "roleTag": "Below",
              "reason": "Joue par en dessous depuis Bar/Strip (RDC) pour déloger Gym.",
              "mission": "Casse le plafond de Bar sous Gym."
            },
            {
              "opId": "nomad",
              "tier": "A",
              "roleTag": "Anti-Flank",
              "reason": "Bloque les escaliers Jacuzzi et Red Stairs.",
              "mission": "Airjab en haut de Jacuzzi Stairs."
            }
          ]
        },
        "bombs": [
          {
            "label": "A",
            "x": 820,
            "y": 405,
            "floorId": "2f"
          },
          {
            "label": "B",
            "x": 705,
            "y": 405,
            "floorId": "2f"
          }
        ],
        "callouts": [
          {
            "label": "Bedroom",
            "x": 815,
            "y": 400,
            "floorId": "2f"
          },
          {
            "label": "Gym",
            "x": 705,
            "y": 400,
            "floorId": "2f"
          },
          {
            "label": "Bathroom",
            "x": 700,
            "y": 270,
            "floorId": "2f"
          },
          {
            "label": "Jacuzzi",
            "x": 640,
            "y": 265,
            "floorId": "2f"
          },
          {
            "label": "Construction",
            "x": 920,
            "y": 360,
            "floorId": "2f"
          },
          {
            "label": "Logi",
            "x": 910,
            "y": 165,
            "floorId": "2f"
          }
        ]
      },
      {
        "id": "bar-stock",
        "rank": 4,
        "tier": "C",
        "name": "RDC · Bar / Stock",
        "shortName": "Bar / Stock",
        "primaryFloorId": "1f",
        "summary": "Site difficile au RDC avec beaucoup de murs mous et de trappes/escaliers. Il faut défendre Cash/CCTV au-dessus pour éviter la verticale.",
        "prepTip": "Renforce les murs de Bar face à Pool/Stage et ouvre une rota entre Bar et Stock.",
        "watchOut": "Le plafond au-dessus de Stock et Bar peut être ouvert depuis Cash/Construction (2F).",
        "defense": {
          "roleWeights": {
            "roamer": 26,
            "denial": 24,
            "anchor": 22
          },
          "items": [
            {
              "id": "c_bs_1",
              "num": 1,
              "floorId": "1f",
              "kind": "renfo",
              "x1": 752,
              "y1": 292,
              "x2": 806,
              "y2": 292,
              "priority": "essentiel",
              "title": "Renfo mur Nord Bar (vers Kitchen)",
              "desc": "Bloque l’attaque venant de Kitchen directement dans Bar.",
              "count": 2
            },
            {
              "id": "c_bs_2",
              "num": 2,
              "floorId": "1f",
              "kind": "rota",
              "x1": 974,
              "y1": 332,
              "x2": 974,
              "y2": 388,
              "priority": "essentiel",
              "title": "Rota Bar ↔ Stock Room",
              "desc": "Passage central entre Bar et Stock ; renforce les murs autour."
            },
            {
              "id": "c_bs_3",
              "num": 3,
              "floorId": "1f",
              "kind": "renfo",
              "x1": 576,
              "y1": 422,
              "x2": 576,
              "y2": 484,
              "priority": "essentiel",
              "title": "Renfo mur Ouest Pool/Stage (Strip)",
              "desc": "Freine le push depuis Strip Club.",
              "count": 2
            }
          ],
          "recommendedOps": [
            {
              "opId": "azami",
              "tier": "S",
              "roleTag": "Cover",
              "reason": "Protège derrière le comptoir du Bar.",
              "mission": "Kiba sur le bar et vers Stock."
            },
            {
              "opId": "smoke",
              "tier": "S",
              "roleTag": "Denial",
              "reason": "Arrête le plant derrière les étagères de Stock.",
              "mission": "Tiens Stock avec pompe + gaz."
            },
            {
              "opId": "mute",
              "tier": "A",
              "roleTag": "Anti-Intel",
              "reason": "Coupe l’info au RDC.",
              "mission": "Brouilleurs aux entrées de Bar/Stock."
            },
            {
              "opId": "castle",
              "tier": "A",
              "roleTag": "Denial",
              "reason": "Ferme les accès extérieurs.",
              "mission": "Castle sur les portes extérieures."
            },
            {
              "opId": "valkyrie",
              "tier": "A",
              "roleTag": "Roam",
              "reason": "Ralentit le contrôle du 2F par les attaquants.",
              "mission": "Roam à l’étage au-dessus de Stock."
            }
          ]
        },
        "attack": {
          "roleWeights": {
            "vertical": 28,
            "hard_breach": 24,
            "entry": 24
          },
          "items": [
            {
              "id": "c_bs_a1",
              "num": 1,
              "floorId": "2f",
              "kind": "push",
              "x1": 900,
              "y1": 340,
              "x2": 1080,
              "y2": 430,
              "priority": "essentiel",
              "title": "Contrôle Cash/Construction (2F)",
              "desc": "Ouvre le plafond au-dessus de Stock et Bar."
            },
            {
              "id": "c_bs_a2",
              "num": 2,
              "floorId": "1f",
              "kind": "plant",
              "x": 1030,
              "y": 365,
              "priority": "essentiel",
              "title": "Plant rapide Stock Room",
              "desc": "Plante dans Stock après ouverture depuis Bar ou porte extérieure."
            }
          ],
          "recommendedOps": [
            {
              "opId": "buck",
              "tier": "S",
              "roleTag": "Vertical",
              "reason": "Détruit le plafond de Stock/Bar depuis le 2F.",
              "mission": "Ouvre tout le sol de Cash/Construction."
            },
            {
              "opId": "thermite",
              "tier": "S",
              "roleTag": "Hard Breach",
              "reason": "Ouvre le mur Bar/Kitchen.",
              "mission": "Ouvre Kitchen → Bar."
            },
            {
              "opId": "osa",
              "tier": "A",
              "roleTag": "Plant",
              "reason": "Protège le plant dans le grand Bar.",
              "mission": "Talon-8 dans Bar."
            },
            {
              "opId": "ying",
              "tier": "A",
              "roleTag": "Entry",
              "reason": "Entre vite dans Stock.",
              "mission": "Candela Stock."
            },
            {
              "opId": "nomad",
              "tier": "A",
              "roleTag": "Anti-Flank",
              "reason": "Bloque Red Stairs et Central Stairs.",
              "mission": "Airjabs escaliers."
            }
          ]
        },
        "bombs": [
          {
            "label": "A",
            "x": 830,
            "y": 365,
            "floorId": "1f"
          },
          {
            "label": "B",
            "x": 1030,
            "y": 355,
            "floorId": "1f"
          }
        ],
        "callouts": [
          {
            "label": "Bar / Lounge",
            "x": 830,
            "y": 355,
            "floorId": "1f"
          },
          {
            "label": "Stock Room",
            "x": 1030,
            "y": 355,
            "floorId": "1f"
          },
          {
            "label": "Stage / Pool",
            "x": 645,
            "y": 440,
            "floorId": "1f"
          },
          {
            "label": "Strip",
            "x": 465,
            "y": 440,
            "floorId": "1f"
          },
          {
            "label": "Kitchen",
            "x": 895,
            "y": 195,
            "floorId": "1f"
          }
        ]
      }
    ]
  },
  "chalet": {
    "mapId": "chalet",
    "sites": [
      {
        "id": "office-master",
        "rank": 1,
        "tier": "S",
        "name": "1er étage · Bureau / Suite Parentale (Office/Master)",
        "shortName": "Bureau / Master",
        "primaryFloorId": "2f",
        "summary": "Site #1 sur Chalet. Le contrôle de Mezzanine/Solarium et la rota via Bathroom permettent de croiser les tirs sur les balcons.",
        "prepTip": "Renforce les murs extérieurs de Master vers Solarium/Balcon, et ouvre une rota entre Master et Bathroom/Office.",
        "watchOut": "Surveille les rappels sur les fenêtres d’Office (Sud-Ouest) et l’entrée par le balcon Master (Est).",
        "defense": {
          "roleWeights": {
            "anchor": 26,
            "anti_breach": 25,
            "denial": 24,
            "anti_utility": 20
          },
          "items": [
            {
              "id": "ch_om_1",
              "num": 1,
              "floorId": "2f",
              "kind": "renfo",
              "x1": 945,
              "y1": 175,
              "x2": 1015,
              "y2": 175,
              "priority": "essentiel",
              "title": "Renfo mur Nord Master (Solarium)",
              "desc": "Bloque l’ouverture directe depuis le balcon Solarium vers le lit de Master.",
              "count": 2
            },
            {
              "id": "ch_om_2",
              "num": 2,
              "floorId": "2f",
              "kind": "renfo",
              "x1": 940,
              "y1": 185,
              "x2": 940,
              "y2": 245,
              "priority": "essentiel",
              "title": "Renfo mur Bathroom ↔ Master",
              "desc": "Protège le joueur dans Master contre les tirs depuis Bathroom/Jacuzzi.",
              "count": 2
            },
            {
              "id": "ch_om_3",
              "num": 3,
              "floorId": "2f",
              "kind": "rota",
              "x1": 942,
              "y1": 308,
              "x2": 992,
              "y2": 308,
              "priority": "essentiel",
              "title": "Rota Master ↔ Mezzanine / Piano",
              "desc": "Rota centrale entre le dressing de Master et le couloir Piano/Mezzanine."
            },
            {
              "id": "ch_om_4",
              "num": 4,
              "floorId": "2f",
              "kind": "renfo",
              "x1": 1005,
              "y1": 380,
              "x2": 1075,
              "y2": 380,
              "priority": "essentiel",
              "title": "Renfo mur Sud Master (Mezzanine)",
              "desc": "Empêche les attaquants sur Mezzanine/Piano de tirer dans tout Master.",
              "count": 2
            },
            {
              "id": "ch_om_5",
              "num": 5,
              "floorId": "2f",
              "kind": "renfo",
              "x1": 906,
              "y1": 545,
              "x2": 906,
              "y2": 605,
              "priority": "essentiel",
              "title": "Renfo mur Mezzanine ↔ Couloir Office",
              "desc": "Coupe la ligne entre le balcon Ouest (Library) et Piano/Mezzanine.",
              "count": 2
            },
            {
              "id": "ch_om_6",
              "num": 6,
              "floorId": "2f",
              "kind": "rota",
              "x1": 650,
              "y1": 685,
              "x2": 745,
              "y2": 685,
              "priority": "essentiel",
              "title": "Rota / Ouverture Office ↔ Couloir Library",
              "desc": "Permet au joueur d’Office de pivoter ou de garder des headholes vers le balcon."
            },
            {
              "id": "ch_om_7",
              "num": 7,
              "floorId": "2f",
              "kind": "hatch",
              "x": 1051,
              "y": 343,
              "priority": "recommande",
              "title": "Trappe Master (vers Cuisine)",
              "desc": "Ne la renforce pas : elle sert de porte de sortie rapide ou d’angle depuis en bas !",
              "count": 0
            },
            {
              "id": "ch_om_8",
              "num": 8,
              "floorId": "2f",
              "kind": "gadget",
              "x": 960,
              "y": 455,
              "icon": "assets/gadget/Azami.webp",
              "priority": "essentiel",
              "title": "Kiba sur Mezzanine / Piano",
              "desc": "Coupe les lignes des balcons Est et Ouest pour contrôler Piano."
            },
            {
              "id": "ch_om_9",
              "floorId": "2f",
              "kind": "renfo",
              "count": 2,
              "x1": 750,
              "y1": 685,
              "x2": 750,
              "y2": 760,
              "priority": "essentiel",
              "title": "Renfo 2x mur Office <-> K9 / Hall",
              "desc": "Complète les 10/10 renfos pour tenir Library / Office face au grand hall.",
              "num": 9
            }
          ],
          "recommendedOps": [
            {
              "opId": "azami",
              "tier": "S",
              "roleTag": "Cover",
              "reason": "Domine Mezzanine et Office en coupant les lignes longues des balcons.",
              "mission": "Pose tes Kiba sur Piano/Mezzanine et la porte Master."
            },
            {
              "opId": "bandit",
              "tier": "S",
              "roleTag": "Anti-Breach",
              "reason": "Protège les murs de Master/Solarium ou Office.",
              "mission": "Électrifie les murs de Master et Solarium."
            },
            {
              "opId": "kaid",
              "tier": "S",
              "roleTag": "Anti-Breach",
              "reason": "Peut électrifier les murs Master et Office facilement.",
              "mission": "Pose tes griffes sur les murs de Master."
            },
            {
              "opId": "mute",
              "tier": "A",
              "roleTag": "Anti-Intel",
              "reason": "Coupe les drones venant des balcons et escaliers.",
              "mission": "Brouilleurs sur les escaliers Mezzanine et Bathroom."
            },
            {
              "opId": "wamai",
              "tier": "A",
              "roleTag": "Anti-Grenade",
              "reason": "Protège les joueurs dans Mezzanine et Master des frags depuis les fenêtres.",
              "mission": "Mag-NET autour de Master et Office."
            }
          ]
        },
        "attack": {
          "roleWeights": {
            "hard_breach": 28,
            "anti_gadget": 24,
            "entry": 22,
            "flank_watch": 22
          },
          "items": [
            {
              "id": "ch_om_a1",
              "num": 1,
              "floorId": "2f",
              "kind": "breach",
              "x1": 945,
              "y1": 175,
              "x2": 1015,
              "y2": 175,
              "priority": "essentiel",
              "title": "Ouvrir mur Solarium → Master",
              "desc": "Prends le toit/Solarium et ouvre directement dans Master Bedroom."
            },
            {
              "id": "ch_om_a2",
              "num": 2,
              "floorId": "2f",
              "kind": "push",
              "x1": 1120,
              "y1": 270,
              "x2": 1040,
              "y2": 270,
              "priority": "essentiel",
              "title": "Pression Balcon Master (Est)",
              "desc": "Un joueur sur le balcon Est coupe la rotation derrière le lit."
            },
            {
              "id": "ch_om_a3",
              "num": 3,
              "floorId": "2f",
              "kind": "breach",
              "x1": 906,
              "y1": 545,
              "x2": 906,
              "y2": 605,
              "priority": "recommande",
              "title": "Ouvrir mur Couloir → Mezzanine",
              "desc": "Prends le contrôle de Mezzanine pour bloquer la rotation vers Office."
            },
            {
              "id": "ch_om_a4",
              "num": 4,
              "floorId": "2f",
              "kind": "plant",
              "x": 1065,
              "y": 245,
              "priority": "essentiel",
              "title": "Plant rapide porte/fenêtre Master",
              "desc": "Plante près du balcon Est une fois Solarium ouvert."
            }
          ],
          "recommendedOps": [
            {
              "opId": "thermite",
              "tier": "S",
              "roleTag": "Hard Breach",
              "reason": "Ouvre en grand le mur Solarium → Master.",
              "mission": "Ouvre Solarium puis prends la ligne sur Master."
            },
            {
              "opId": "ace",
              "tier": "S",
              "roleTag": "Hard Breach",
              "reason": "Ouvre les murs de Master et Mezzanine à distance.",
              "mission": "Breach Master/Mezzanine sans t’exposer."
            },
            {
              "opId": "thatcher",
              "tier": "S",
              "roleTag": "Support",
              "reason": "Désactive Kaid/Bandit sur Solarium.",
              "mission": "EMP sur Solarium et Bathroom."
            },
            {
              "opId": "buck",
              "tier": "A",
              "roleTag": "Below",
              "reason": "Casse le plafond de Cuisine/Dining sous Master et Mezzanine.",
              "mission": "Joue par en dessous depuis Kitchen/Great Room."
            },
            {
              "opId": "nomad",
              "tier": "A",
              "roleTag": "Anti-Flank",
              "reason": "Verrouille les escaliers Library et Fireplace.",
              "mission": "Airjabs sur les 2 escaliers."
            }
          ]
        },
        "bombs": [
          {
            "label": "A",
            "x": 1045,
            "y": 265,
            "floorId": "2f"
          },
          {
            "label": "B",
            "x": 605,
            "y": 745,
            "floorId": "2f"
          }
        ],
        "callouts": [
          {
            "label": "Master Bed",
            "x": 1045,
            "y": 265,
            "floorId": "2f"
          },
          {
            "label": "Solarium",
            "x": 1035,
            "y": 105,
            "floorId": "2f"
          },
          {
            "label": "Bathroom",
            "x": 875,
            "y": 245,
            "floorId": "2f"
          },
          {
            "label": "Mezzanine",
            "x": 960,
            "y": 465,
            "floorId": "2f"
          },
          {
            "label": "Piano Hall",
            "x": 960,
            "y": 585,
            "floorId": "2f"
          },
          {
            "label": "Library / Office",
            "x": 605,
            "y": 745,
            "floorId": "2f"
          },
          {
            "label": "K9 / Fireplace",
            "x": 895,
            "y": 680,
            "floorId": "2f"
          }
        ]
      },
      {
        "id": "kitchen-dining",
        "rank": 2,
        "tier": "A",
        "name": "RDC · Cuisine / Salle à manger (Kitchen)",
        "shortName": "Cuisine / Dining",
        "primaryFloorId": "1f",
        "summary": "Site très fort au RDC si vous défendez le 2F (Master/Mezzanine) pour ralentir la verticale. Le mur extérieur Nord (Trophy/Kitchen) est clé.",
        "prepTip": "Renforce les murs vers Trophy/West Main, fais une rota Kitchen ↔ Dining, et défends Master au 2F.",
        "watchOut": "Le plafond de Kitchen et Dining est presque entièrement destructible depuis Master et Mezzanine (2F) !",
        "defense": {
          "roleWeights": {
            "anchor": 25,
            "roamer": 26,
            "denial": 24,
            "anti_breach": 20
          },
          "items": [
            {
              "id": "ch_kd_1",
              "num": 1,
              "floorId": "1f",
              "kind": "renfo",
              "x1": 880,
              "y1": 192,
              "x2": 945,
              "y2": 192,
              "priority": "essentiel",
              "title": "Renfo mur Nord West Main / Trophy",
              "desc": "Bloque l’entrée venant de l’escalier/fenêtre Nord.",
              "count": 2
            },
            {
              "id": "ch_kd_2",
              "num": 2,
              "floorId": "1f",
              "kind": "renfo",
              "x1": 1000,
              "y1": 192,
              "x2": 1075,
              "y2": 192,
              "priority": "essentiel",
              "title": "Renfo mur Nord Cuisine (Trophy)",
              "desc": "Empêche de percer directement derrière l’îlot de la cuisine.",
              "count": 2
            },
            {
              "id": "ch_kd_3",
              "num": 3,
              "floorId": "1f",
              "kind": "renfo",
              "x1": 985,
              "y1": 235,
              "x2": 985,
              "y2": 342,
              "priority": "essentiel",
              "title": "Renfo mur Ouest Cuisine (Couloir)",
              "desc": "Protège les anchors de Cuisine d’un push West Main.",
              "count": 2
            },
            {
              "id": "ch_kd_4",
              "num": 4,
              "floorId": "1f",
              "kind": "rota",
              "x1": 905,
              "y1": 312,
              "x2": 978,
              "y2": 312,
              "priority": "essentiel",
              "title": "Rota Cuisine ↔ Salle à manger (Dining)",
              "desc": "Passage vital pour tourner entre Kitchen et Dining."
            },
            {
              "id": "ch_kd_5",
              "num": 5,
              "floorId": "1f",
              "kind": "renfo",
              "x1": 906,
              "y1": 455,
              "x2": 906,
              "y2": 522,
              "priority": "essentiel",
              "title": "Renfo mur Ouest Dining (Blue Stairs/Hall)",
              "desc": "Coupe la ligne venant du Grand Hall / Fireplace.",
              "count": 2
            },
            {
              "id": "ch_kd_6",
              "num": 6,
              "floorId": "1f",
              "kind": "gadget",
              "x": 1035,
              "y": 295,
              "icon": "assets/gadget/Smoke.webp",
              "priority": "recommande",
              "title": "Anchor Smoke derrière l’îlot Cuisine",
              "desc": "Joue autour de l’îlot central et garde tes gaz pour bloquer la fenêtre et la porte Dining."
            },
            {
              "id": "ch_kd_7",
              "floorId": "1f",
              "kind": "renfo",
              "count": 2,
              "x1": 895,
              "y1": 350,
              "x2": 895,
              "y2": 410,
              "priority": "recommande",
              "title": "Renfo 2x mur Ouest Dining (West Main)",
              "desc": "Complète les 10/10 renfos contre les lignes longues depuis West Main.",
              "num": 7
            }
          ],
          "recommendedOps": [
            {
              "opId": "azami",
              "tier": "S",
              "roleTag": "Cover",
              "reason": "Permet de survivre dans Kitchen même quand le plafond s’ouvre.",
              "mission": "Pose tes Kiba autour de l’îlot Cuisine et Dining."
            },
            {
              "opId": "valkyrie",
              "tier": "S",
              "roleTag": "Roam/Intel",
              "reason": "Défend Master au 2F + donne les infos pour C4 depuis le sous-sol.",
              "mission": "Ralentis la prise du 2F avec tes cams."
            },
            {
              "opId": "smoke",
              "tier": "A",
              "roleTag": "Denial",
              "reason": "Bloque facilement l’entrée Kitchen Window et Dining.",
              "mission": "Tiens Cuisine et garde tes gaz pour la fenêtre."
            },
            {
              "opId": "mute",
              "tier": "A",
              "roleTag": "Anti-Intel",
              "reason": "Brouille les drones sur les portes et protège les murs Nord.",
              "mission": "Pose tes brouilleurs à l’entrée Cuisine et Dining."
            },
            {
              "opId": "jager",
              "tier": "A",
              "roleTag": "Anti-Grenade",
              "reason": "Protège les joueurs dans Kitchen contre les grenades par la fenêtre.",
              "mission": "Pose 2 ADS dans Cuisine."
            }
          ]
        },
        "attack": {
          "roleWeights": {
            "vertical": 30,
            "hard_breach": 24,
            "flank_watch": 22
          },
          "items": [
            {
              "id": "ch_kd_a1",
              "num": 1,
              "floorId": "2f",
              "kind": "push",
              "x1": 940,
              "y1": 210,
              "x2": 1080,
              "y2": 360,
              "priority": "essentiel",
              "title": "Prendre Master & Mezzanine (2F)",
              "desc": "Prends l’étage au-dessus et ouvre tout le plafond de Kitchen et Dining."
            },
            {
              "id": "ch_kd_a2",
              "num": 2,
              "floorId": "1f",
              "kind": "breach",
              "x1": 1000,
              "y1": 192,
              "x2": 1075,
              "y2": 192,
              "priority": "recommande",
              "title": "Ouvrir mur Nord Cuisine",
              "desc": "Crée une entrée directe côté Trophy."
            },
            {
              "id": "ch_kd_a3",
              "num": 3,
              "floorId": "1f",
              "kind": "plant",
              "x": 1045,
              "y": 310,
              "priority": "essentiel",
              "title": "Plant rapide fenêtre Cuisine",
              "desc": "Plante sous couverture verticale depuis Master."
            }
          ],
          "recommendedOps": [
            {
              "opId": "buck",
              "tier": "S",
              "roleTag": "Vertical",
              "reason": "Ouvre tout le plafond de Kitchen/Dining depuis Master/Mezzanine.",
              "mission": "Prends Master (2F) et ouvre le sol."
            },
            {
              "opId": "ram",
              "tier": "S",
              "roleTag": "Vertical",
              "reason": "BU-GI ravage les défenseurs en Cuisine sans prendre de risque.",
              "mission": "Lance les chars au-dessus de Kitchen et Dining."
            },
            {
              "opId": "ace",
              "tier": "A",
              "roleTag": "Hard Breach",
              "reason": "Ouvre les murs de Kitchen depuis West Main.",
              "mission": "Ouvre les renfos de Kitchen/Dining."
            },
            {
              "opId": "nomad",
              "tier": "A",
              "roleTag": "Anti-Flank",
              "reason": "Protège les attaquants au 2F contre les escaliers.",
              "mission": "Airjab en haut des escaliers."
            },
            {
              "opId": "osa",
              "tier": "A",
              "roleTag": "Plant",
              "reason": "Couvre l’entrée de la fenêtre Cuisine ou de Dining.",
              "mission": "Pose ton bouclier devant la fenêtre Kitchen."
            }
          ]
        },
        "bombs": [
          {
            "label": "A",
            "x": 1045,
            "y": 285,
            "floorId": "1f"
          },
          {
            "label": "B",
            "x": 935,
            "y": 330,
            "floorId": "1f"
          }
        ],
        "callouts": [
          {
            "label": "Cuisine",
            "x": 1045,
            "y": 285,
            "floorId": "1f"
          },
          {
            "label": "Dining",
            "x": 935,
            "y": 330,
            "floorId": "1f"
          },
          {
            "label": "Trophy",
            "x": 970,
            "y": 115,
            "floorId": "1f"
          },
          {
            "label": "West Main",
            "x": 895,
            "y": 255,
            "floorId": "1f"
          },
          {
            "label": "Great Room",
            "x": 945,
            "y": 695,
            "floorId": "1f"
          },
          {
            "label": "Master (2F)",
            "x": 1045,
            "y": 265,
            "floorId": "2f"
          }
        ]
      },
      {
        "id": "snowmobile-wine",
        "rank": 3,
        "tier": "A",
        "name": "Sous-sol · Motoneige / Cave à vin (Garage)",
        "shortName": "Garage / Wine",
        "primaryFloorId": "b1",
        "summary": "Site classique de Chalet. Tout repose sur le Bandit-trick / Kaid de la grande porte du Garage et le contrôle des trappes au RDC.",
        "prepTip": "Bandit/Kaid/Tubarão sur la porte extérieure de Garage, renforce les trappes Great Room et Kitchen au RDC, et fais la rota Wine ↔ Garage.",
        "watchOut": "La trappe de Great Room / Fireplace (RDC) donne une ligne verticale directe sur les joueurs qui Bandit-trick le Garage !",
        "defense": {
          "roleWeights": {
            "anti_breach": 32,
            "anchor": 25,
            "denial": 22
          },
          "items": [
            {
              "id": "ch_sw_1",
              "num": 1,
              "floorId": "b1",
              "kind": "renfo",
              "x1": 842,
              "y1": 80,
              "x2": 842,
              "y2": 205,
              "priority": "essentiel",
              "title": "Renfo porte extérieure Garage (Snowmobile)",
              "desc": "MUR CLÉ DU SITE : À renforcer complètement et tenir au Bandit-trick / Kaid / Tubarão.",
              "count": 4
            },
            {
              "id": "ch_sw_2",
              "num": 2,
              "floorId": "b1",
              "kind": "renfo",
              "x1": 902,
              "y1": 462,
              "x2": 1015,
              "y2": 462,
              "priority": "essentiel",
              "title": "Renfo mur Nord Wine Cellar",
              "desc": "Protège Wine contre le push depuis le couloir Garage.",
              "count": 2
            },
            {
              "id": "ch_sw_3",
              "num": 3,
              "floorId": "b1",
              "kind": "rota",
              "x1": 884,
              "y1": 622,
              "x2": 884,
              "y2": 685,
              "priority": "essentiel",
              "title": "Rota Wine Cellar ↔ Blue / Boat",
              "desc": "Passage essentiel pour tourner vers les escaliers ou le garage à bateaux."
            },
            {
              "id": "ch_sw_4",
              "num": 4,
              "floorId": "b1",
              "kind": "renfo",
              "x1": 1055,
              "y1": 535,
              "x2": 1055,
              "y2": 605,
              "priority": "essentiel",
              "title": "Renfo mur Est Wine (vers Stairs)",
              "desc": "Empêche de se faire tirer dans le dos depuis les escaliers Est.",
              "count": 2
            },
            {
              "id": "ch_sw_5",
              "num": 5,
              "floorId": "1f",
              "kind": "hatch",
              "x": 1044,
              "y": 69,
              "priority": "essentiel",
              "title": "Trappe Trophy / West Main (au RDC)",
              "desc": "Juste au-dessus de Snowmobile Garage : à renforcer absolument !",
              "count": 1
            },
            {
              "id": "ch_sw_6",
              "num": 6,
              "floorId": "1f",
              "kind": "hatch",
              "x": 960,
              "y": 774,
              "priority": "essentiel",
              "title": "Trappe Great Room / Fireplace (au RDC)",
              "desc": "Au-dessus de Wine / Blue : à renforcer pour stopper la verticale.",
              "count": 1
            },
            {
              "id": "ch_sw_7",
              "num": 7,
              "floorId": "b1",
              "kind": "gadget",
              "x": 862,
              "y": 140,
              "icon": "assets/gadget/Bandit.webp",
              "priority": "essentiel",
              "title": "Bandit-trick sur la porte Garage",
              "desc": "Écoute les charges de Thermite/Ace et pose ta batterie au dernier moment."
            }
          ],
          "recommendedOps": [
            {
              "opId": "bandit",
              "tier": "S",
              "roleTag": "Bandit-Trick",
              "reason": "Le meilleur pour empêcher l’ouverture de la grande porte de Garage.",
              "mission": "Reste derrière les bennes Garage et trick la porte."
            },
            {
              "opId": "kaid",
              "tier": "S",
              "roleTag": "Anti-Breach",
              "reason": "Peut électrifier la porte Garage ET les trappes au RDC.",
              "mission": "Pose une griffe sur la porte Garage et une sur la trappe."
            },
            {
              "opId": "tubarao",
              "tier": "S",
              "roleTag": "Anti-Breach",
              "reason": "Gèle la porte du Garage pour garantir le Bandit-trick.",
              "mission": "Aide Bandit à tenir la porte du Garage."
            },
            {
              "opId": "smoke",
              "tier": "A",
              "roleTag": "Denial",
              "reason": "Bloque la porte principale de Garage et les escaliers Blue.",
              "mission": "Tiens derrière la voiture ou Wine et gaz l’entrée."
            },
            {
              "opId": "azami",
              "tier": "A",
              "roleTag": "Cover",
              "reason": "Crée du cover dans Garage/Blue si la porte finit par s’ouvrir.",
              "mission": "Pose des Kiba sur le couloir Blue et la voiture."
            }
          ]
        },
        "attack": {
          "roleWeights": {
            "hard_breach": 32,
            "anti_gadget": 28,
            "vertical": 22
          },
          "items": [
            {
              "id": "ch_sw_a1",
              "num": 1,
              "floorId": "b1",
              "kind": "breach",
              "x1": 842,
              "y1": 80,
              "x2": 842,
              "y2": 205,
              "priority": "essentiel",
              "title": "Ouvrir grande porte Snowmobile Garage",
              "desc": "Utilise EMP/Maverick/Capitão feu par la trappe drone pour chasser Bandit et ouvrir."
            },
            {
              "id": "ch_sw_a2",
              "num": 2,
              "floorId": "1f",
              "kind": "push",
              "x1": 860,
              "y1": 80,
              "x2": 1020,
              "y2": 180,
              "priority": "essentiel",
              "title": "Pression verticale depuis Trophy/Kitchen (1F)",
              "desc": "Casse le sol au RDC au-dessus du mur Garage pour tuer Bandit/Kaid !"
            },
            {
              "id": "ch_sw_a3",
              "num": 3,
              "floorId": "b1",
              "kind": "plant",
              "x": 895,
              "y": 155,
              "priority": "essentiel",
              "title": "Plant défaut derrière la voiture/poubelle",
              "desc": "Plante juste derrière la porte ouverte sous cover depuis l’extérieur."
            }
          ],
          "recommendedOps": [
            {
              "opId": "thermite",
              "tier": "S",
              "roleTag": "Hard Breach",
              "reason": "Ouvre toute la largeur du Garage en un coup.",
              "mission": "Ouvre la porte Snowmobile Garage."
            },
            {
              "opId": "thatcher",
              "tier": "S",
              "roleTag": "Support",
              "reason": "Désactive Bandit/Kaid pour ouvrir le Garage.",
              "mission": "EMP sur la porte du Garage."
            },
            {
              "opId": "buck",
              "tier": "S",
              "roleTag": "Vertical",
              "reason": "Ouvre le plafond de Garage depuis le RDC pour chasser Bandit.",
              "mission": "Prends le RDC et tire sur Bandit depuis en haut."
            },
            {
              "opId": "maverick",
              "tier": "A",
              "roleTag": "Anti-Trick",
              "reason": "Perce la porte du Garage si Bandit trick trop bien.",
              "mission": "Fais des trous bas ou Maverick-trick la porte."
            },
            {
              "opId": "osa",
              "tier": "A",
              "roleTag": "Plant",
              "reason": "Couvre l’entrée dans Garage une fois la porte ouverte.",
              "mission": "Pose ton bouclier devant la brèche."
            }
          ]
        },
        "bombs": [
          {
            "label": "A",
            "x": 925,
            "y": 165,
            "floorId": "b1"
          },
          {
            "label": "B",
            "x": 950,
            "y": 560,
            "floorId": "b1"
          }
        ],
        "callouts": [
          {
            "label": "Snowmobile",
            "x": 925,
            "y": 165,
            "floorId": "b1"
          },
          {
            "label": "Garage Door",
            "x": 842,
            "y": 140,
            "floorId": "b1"
          },
          {
            "label": "Wine Cellar",
            "x": 950,
            "y": 560,
            "floorId": "b1"
          },
          {
            "label": "Blue Hall",
            "x": 840,
            "y": 550,
            "floorId": "b1"
          },
          {
            "label": "Boat Garage",
            "x": 810,
            "y": 745,
            "floorId": "b1"
          },
          {
            "label": "Trophy Hatch (1F)",
            "x": 1044,
            "y": 69,
            "floorId": "1f"
          }
        ]
      },
      {
        "id": "bar-gaming",
        "rank": 4,
        "tier": "B",
        "name": "RDC · Bar / Salle de jeux (Gaming)",
        "shortName": "Bar / Gaming",
        "primaryFloorId": "1f",
        "summary": "Site d’appoint au RDC. Défends absolument le 2F (Office/Library) car le plafond de Bar/Gaming est entièrement destructible.",
        "prepTip": "Renforce les murs Sud de Gaming et fais une rota entre Bar et Gaming Room.",
        "watchOut": "Le plafond est soft partout : ne campe pas sous la fenêtre d’Office.",
        "defense": {
          "roleWeights": {
            "roamer": 26,
            "anchor": 24,
            "denial": 22
          },
          "items": [
            {
              "id": "ch_bg_1",
              "num": 1,
              "floorId": "1f",
              "kind": "rota",
              "x1": 685,
              "y1": 695,
              "x2": 685,
              "y2": 775,
              "priority": "essentiel",
              "title": "Rota Bar ↔ Gaming Room",
              "desc": "Permet de passer vite entre la salle de billard et le bar."
            },
            {
              "id": "ch_bg_2",
              "num": 2,
              "floorId": "1f",
              "kind": "renfo",
              "x1": 610,
              "y1": 800,
              "x2": 682,
              "y2": 800,
              "priority": "essentiel",
              "title": "Renfo mur Sud Gaming (Balcon/Hall)",
              "desc": "Protège le joueur autour du billard.",
              "count": 2
            },
            {
              "id": "ch_bg_3",
              "num": 3,
              "floorId": "1f",
              "kind": "renfo",
              "x1": 755,
              "y1": 698,
              "x2": 785,
              "y2": 760,
              "priority": "recommande",
              "title": "Renfo mur Est Bar (Fireplace)",
              "desc": "Coupe la ligne venant du côté Fireplace/Great Room.",
              "count": 2
            }
          ],
          "recommendedOps": [
            {
              "opId": "azami",
              "tier": "S",
              "roleTag": "Cover",
              "reason": "Protège les anchors de Bar/Gaming.",
              "mission": "Kiba sur le bar et vers Gaming."
            },
            {
              "opId": "valkyrie",
              "tier": "S",
              "roleTag": "Roam",
              "reason": "Tient l’étage au-dessus de Gaming.",
              "mission": "Défends Office (2F) avec tes cams."
            },
            {
              "opId": "smoke",
              "tier": "A",
              "roleTag": "Denial",
              "reason": "Stoppe le plant autour du billard.",
              "mission": "Tiens Bar/Gaming."
            },
            {
              "opId": "mute",
              "tier": "A",
              "roleTag": "Anti-Intel",
              "reason": "Coupe l’info au RDC.",
              "mission": "Brouilleurs aux portes."
            },
            {
              "opId": "castle",
              "tier": "A",
              "roleTag": "Denial",
              "reason": "Ferme les grandes fenêtres de Bar/Great Room.",
              "mission": "Castle sur les fenêtres Sud/Ouest."
            }
          ]
        },
        "attack": {
          "roleWeights": {
            "vertical": 30,
            "entry": 24,
            "plant": 22
          },
          "items": [
            {
              "id": "ch_bg_a1",
              "num": 1,
              "floorId": "2f",
              "kind": "push",
              "x1": 560,
              "y1": 660,
              "x2": 730,
              "y2": 780,
              "priority": "essentiel",
              "title": "Jeu vertical depuis Office (2F)",
              "desc": "Prends Office et ouvre le sol au-dessus de Gaming et Bar."
            },
            {
              "id": "ch_bg_a2",
              "num": 2,
              "floorId": "1f",
              "kind": "plant",
              "x": 645,
              "y": 745,
              "priority": "essentiel",
              "title": "Plant rapide Gaming Room",
              "desc": "Plante près du billard sous cover verticale."
            }
          ],
          "recommendedOps": [
            {
              "opId": "buck",
              "tier": "S",
              "roleTag": "Vertical",
              "reason": "Détruit le plafond de Gaming depuis Office.",
              "mission": "Prends Office (2F) et ouvre le sol."
            },
            {
              "opId": "ram",
              "tier": "S",
              "roleTag": "Vertical",
              "reason": "Nettoie Bar et Gaming d’un coup.",
              "mission": "BU-GI au-dessus de Gaming."
            },
            {
              "opId": "osa",
              "tier": "A",
              "roleTag": "Plant",
              "reason": "Couvre l’entrée dans Bar.",
              "mission": "Bouclier sur le push Bar."
            },
            {
              "opId": "nomad",
              "tier": "A",
              "roleTag": "Anti-Flank",
              "reason": "Couvre les escaliers.",
              "mission": "Airjabs sur Library Stairs."
            },
            {
              "opId": "ying",
              "tier": "A",
              "roleTag": "Entry",
              "reason": "Entre dans Gaming.",
              "mission": "Candela Gaming."
            }
          ]
        },
        "bombs": [
          {
            "label": "A",
            "x": 645,
            "y": 745,
            "floorId": "1f"
          },
          {
            "label": "B",
            "x": 775,
            "y": 735,
            "floorId": "1f"
          }
        ],
        "callouts": [
          {
            "label": "Gaming",
            "x": 645,
            "y": 745,
            "floorId": "1f"
          },
          {
            "label": "Bar",
            "x": 775,
            "y": 735,
            "floorId": "1f"
          },
          {
            "label": "Fireplace",
            "x": 945,
            "y": 695,
            "floorId": "1f"
          },
          {
            "label": "Main Hall",
            "x": 815,
            "y": 555,
            "floorId": "1f"
          }
        ]
      }
    ]
  },
  "border": {
    "mapId": "border",
    "sites": [
      {
        "id": "armory-archives",
        "rank": 1,
        "tier": "S",
        "name": "1er étage · Armurerie / Archives",
        "shortName": "Armurerie / Archives",
        "primaryFloorId": "2f",
        "summary": "Site #1 de Border. Tout le round se joue sur le grand mur extérieur d’Armory (face au balcon Est) et le contrôle de Fountain / Security.",
        "prepTip": "Renforce le mur Armory (face au balcon), fais une rota entre Armory et Archives (ou Fountain), et casse le haut du mur pour les C4.",
        "watchOut": "Le sol d’Armory et Archives est entièrement destructible depuis Ventilation/Workshop (1F) : surveille les C4 ou les tirs par en dessous !",
        "defense": {
          "roleWeights": {
            "anti_breach": 28,
            "anchor": 26,
            "denial": 24,
            "intel": 18
          },
          "items": [
            {
              "id": "bo_aa_1",
              "num": 1,
              "floorId": "2f",
              "kind": "renfo",
              "x1": 874,
              "y1": 316,
              "x2": 962,
              "y2": 316,
              "priority": "essentiel",
              "title": "Renfo grand mur Armory (face Balcon Est)",
              "desc": "MUR N°1 DE LA MAP : À renforcer + Bandit-trick / Kaid / Mute pour bloquer l’entrée principale.",
              "count": 3
            },
            {
              "id": "bo_aa_2",
              "num": 2,
              "floorId": "2f",
              "kind": "renfo",
              "x1": 808,
              "y1": 317,
              "x2": 830,
              "y2": 317,
              "priority": "essentiel",
              "title": "Renfo petit mur Armory (Est Stairs)",
              "desc": "Empêche les attaquants sur East Stairs de tirer directement dans Armory.",
              "count": 1
            },
            {
              "id": "bo_aa_3",
              "num": 3,
              "floorId": "2f",
              "kind": "renfo",
              "x1": 792,
              "y1": 205,
              "x2": 792,
              "y2": 308,
              "priority": "essentiel",
              "title": "Renfo mur Ouest Armory ↔ Security/CCTV",
              "desc": "Protège les anchors d’Armory si les attaquants prennent Security/Break Room.",
              "count": 2
            },
            {
              "id": "bo_aa_4",
              "num": 4,
              "floorId": "2f",
              "kind": "rota",
              "x1": 991,
              "y1": 235,
              "x2": 991,
              "y2": 269,
              "priority": "essentiel",
              "title": "Rota Armory ↔ Archives",
              "desc": "Ouvre cette rota pour passer directement d’Armory vers Archives à couvert."
            },
            {
              "id": "bo_aa_5",
              "num": 5,
              "floorId": "2f",
              "kind": "renfo",
              "x1": 918,
              "y1": 370,
              "x2": 918,
              "y2": 402,
              "priority": "essentiel",
              "title": "Renfo mur Archives ↔ Fountain Hall",
              "desc": "Bloque la ligne longue depuis Fountain vers l’intérieur d’Archives.",
              "count": 2
            },
            {
              "id": "bo_aa_6",
              "num": 6,
              "floorId": "2f",
              "kind": "renfo",
              "x1": 1042,
              "y1": 368,
              "x2": 1076,
              "y2": 368,
              "priority": "recommande",
              "title": "Renfo mur Sud Archives (Balcon)",
              "desc": "Évite l’ouverture depuis la petite porte/balcon Est d’Archives.",
              "count": 2
            },
            {
              "id": "bo_aa_7",
              "num": 7,
              "floorId": "2f",
              "kind": "headhole",
              "x1": 792,
              "y1": 428,
              "x2": 792,
              "y2": 454,
              "priority": "recommande",
              "title": "Headholes Fountain ↔ Stairs",
              "desc": "Permet de surveiller la montée vers Fountain et Offices."
            },
            {
              "id": "bo_aa_8",
              "num": 8,
              "floorId": "2f",
              "kind": "gadget",
              "x": 918,
              "y": 295,
              "icon": "assets/gadget/Bandit.webp",
              "priority": "essentiel",
              "title": "Bandit / Kaid / Mira sur mur Armory",
              "desc": "Tiens le mur Armory pour retarder Thermite/Ace au maximum."
            }
          ],
          "recommendedOps": [
            {
              "opId": "bandit",
              "tier": "S",
              "roleTag": "Bandit-Trick",
              "reason": "Indispensable sur le mur d’Armory pour bloquer Thermite/Ace.",
              "mission": "Colle le mur Armory et trick dès que tu entends la charge."
            },
            {
              "opId": "azami",
              "tier": "S",
              "roleTag": "Cover",
              "reason": "Kiba sur les demi-murs d’Armory et dans Archives pour bloquer les portes.",
              "mission": "Pose tes Kiba sur les casiers Armory et la porte Archives."
            },
            {
              "opId": "mute",
              "tier": "S",
              "roleTag": "Anti-Intel",
              "reason": "Coupe les drones dans Armory/Archives et gêne le breach.",
              "mission": "Brouilleurs devant Armory, Archives et Security."
            },
            {
              "opId": "valkyrie",
              "tier": "A",
              "roleTag": "Below/Intel",
              "reason": "Cams extérieures + C4 par en dessous depuis Ventilation (1F) !",
              "mission": "Joue au RDC sous le plant défaut d’Armory avec ton C4."
            },
            {
              "opId": "mira",
              "tier": "A",
              "roleTag": "Anchor",
              "reason": "Une Mira face à Security ou dans Archives tient tout le site.",
              "mission": "Verrouille Security ou Fountain."
            }
          ]
        },
        "attack": {
          "roleWeights": {
            "hard_breach": 30,
            "anti_gadget": 26,
            "vertical": 24,
            "flank_watch": 18
          },
          "items": [
            {
              "id": "bo_aa_a1",
              "num": 1,
              "floorId": "2f",
              "kind": "breach",
              "x1": 874,
              "y1": 316,
              "x2": 962,
              "y2": 316,
              "priority": "essentiel",
              "title": "Ouvrir grand mur Armory (Balcon)",
              "desc": "EMP/Kali/Buck par en dessous puis Thermite/Ace pour ouvrir le mur Armory."
            },
            {
              "id": "bo_aa_a2",
              "num": 2,
              "floorId": "1f",
              "kind": "push",
              "x1": 850,
              "y1": 280,
              "x2": 950,
              "y2": 310,
              "priority": "essentiel",
              "title": "Verticale par en dessous (Ventilation 1F)",
              "desc": "Tire à travers le plafond de Ventilation (1F) pour tuer Bandit/Mira dans Armory !"
            },
            {
              "id": "bo_aa_a3",
              "num": 3,
              "floorId": "2f",
              "kind": "breach",
              "x1": 792,
              "y1": 205,
              "x2": 792,
              "y2": 308,
              "priority": "recommande",
              "title": "Ouvrir Security → Armory",
              "desc": "Prends CCTV/Security à l’Ouest et perce le mur d’Armory."
            },
            {
              "id": "bo_aa_a4",
              "num": 4,
              "floorId": "2f",
              "kind": "plant",
              "x": 895,
              "y": 270,
              "priority": "essentiel",
              "title": "Plant défaut derrière les demi-murs Armory",
              "desc": "Plante sous couverture du balcon Armory et d’Osa/Nomad."
            }
          ],
          "recommendedOps": [
            {
              "opId": "thermite",
              "tier": "S",
              "roleTag": "Hard Breach",
              "reason": "Ouvre tout le mur Armory en un seul clic.",
              "mission": "Ouvre le mur Armory depuis le balcon."
            },
            {
              "opId": "thatcher",
              "tier": "S",
              "roleTag": "Support",
              "reason": "Désactive Bandit/Kaid/Mute sur le mur Armory.",
              "mission": "EMP sur le mur Armory puis couvre le rappel."
            },
            {
              "opId": "osa",
              "tier": "S",
              "roleTag": "Plant Cover",
              "reason": "Pose un bouclier dans l’ouverture Armory ou sur le balcon pour planter.",
              "mission": "Entre par la brèche Armory avec le Talon-8 et plante."
            },
            {
              "opId": "buck",
              "tier": "A",
              "roleTag": "Below",
              "reason": "Chasse Bandit et Mira depuis Ventilation au 1F.",
              "mission": "Prends Ventilation (1F) et tire dans le plafond d’Armory."
            },
            {
              "opId": "nomad",
              "tier": "A",
              "roleTag": "Anti-Flank",
              "reason": "Bloque East Stairs et les run-outs extérieurs.",
              "mission": "Airjabs sur East Stairs et balcon Est."
            }
          ]
        },
        "bombs": [
          {
            "label": "A",
            "x": 905,
            "y": 235,
            "floorId": "2f"
          },
          {
            "label": "B",
            "x": 1045,
            "y": 330,
            "floorId": "2f"
          }
        ],
        "callouts": [
          {
            "label": "Armory",
            "x": 905,
            "y": 235,
            "floorId": "2f"
          },
          {
            "label": "Archives",
            "x": 1045,
            "y": 330,
            "floorId": "2f"
          },
          {
            "label": "Fountain",
            "x": 850,
            "y": 410,
            "floorId": "2f"
          },
          {
            "label": "CCTV / Security",
            "x": 650,
            "y": 255,
            "floorId": "2f"
          },
          {
            "label": "Offices",
            "x": 625,
            "y": 565,
            "floorId": "2f"
          },
          {
            "label": "East Stairs",
            "x": 1125,
            "y": 485,
            "floorId": "2f"
          },
          {
            "label": "Main Stairs",
            "x": 695,
            "y": 400,
            "floorId": "2f"
          }
        ]
      },
      {
        "id": "ventilation-workshop",
        "rank": 2,
        "tier": "A",
        "name": "RDC · Ventilation / Atelier (Workshop)",
        "shortName": "Vent / Workshop",
        "primaryFloorId": "1f",
        "summary": "Meilleur site au RDC de Border. Comme pour Kitchen sur Chalet, défends Armory/Security au 2F pour éviter que le plafond soit ouvert.",
        "prepTip": "Renforce les murs Sud vers le couloir central et fais une rota entre Server/Workshop et Ventilation.",
        "watchOut": "Le plafond au-dessus de Workshop et Ventilation est soft : garde un roamer dans Armory (2F) !",
        "defense": {
          "roleWeights": {
            "roamer": 26,
            "anchor": 24,
            "denial": 24,
            "anti_breach": 20
          },
          "items": [
            {
              "id": "bo_vw_1",
              "num": 1,
              "floorId": "1f",
              "kind": "rota",
              "x1": 778,
              "y1": 192,
              "x2": 778,
              "y2": 245,
              "priority": "essentiel",
              "title": "Rota Workshop ↔ Ventilation",
              "desc": "Passage entre les deux sites ; renforce la partie adjacente si besoin."
            },
            {
              "id": "bo_vw_2",
              "num": 2,
              "floorId": "1f",
              "kind": "renfo",
              "x1": 810,
              "y1": 382,
              "x2": 894,
              "y2": 382,
              "priority": "essentiel",
              "title": "Renfo mur Sud Ventilation (Couloir)",
              "desc": "Protège les anchors de Ventilation contre les tirs depuis le couloir central.",
              "count": 3
            },
            {
              "id": "bo_vw_3",
              "num": 3,
              "floorId": "1f",
              "kind": "renfo",
              "x1": 738,
              "y1": 381,
              "x2": 770,
              "y2": 381,
              "priority": "essentiel",
              "title": "Renfo mur Sud Workshop (East Stairs)",
              "desc": "Coupe la ligne venant de l’escalier Est.",
              "count": 2
            },
            {
              "id": "bo_vw_4",
              "num": 4,
              "floorId": "1f",
              "kind": "renfo",
              "x1": 904,
              "y1": 274,
              "x2": 904,
              "y2": 365,
              "priority": "essentiel",
              "title": "Renfo mur Est Ventilation (Bathroom)",
              "desc": "Sécurise Ventilation face aux attaques venant de Bathroom/Tellers.",
              "count": 3
            },
            {
              "id": "bo_vw_5",
              "num": 5,
              "floorId": "1f",
              "kind": "gadget",
              "x": 845,
              "y": 255,
              "icon": "assets/gadget/Azami.webp",
              "priority": "recommande",
              "title": "Kiba dans Ventilation / Workshop",
              "desc": "Crée de la couverture face à la porte extérieure et au plafond."
            },
            {
              "id": "bo_vw_6",
              "floorId": "1f",
              "kind": "renfo",
              "count": 2,
              "x1": 605,
              "y1": 215,
              "x2": 605,
              "y2": 295,
              "priority": "essentiel",
              "title": "Renfo 2x mur Server <-> Workshop",
              "desc": "Complète les 10/10 renfos pour bloquer le push Server.",
              "num": 6
            }
          ],
          "recommendedOps": [
            {
              "opId": "azami",
              "tier": "S",
              "roleTag": "Cover",
              "reason": "Essentielle pour tenir Ventilation malgré le jeu vertical.",
              "mission": "Pose tes Kiba devant les portes Ventilation et Workshop."
            },
            {
              "opId": "mute",
              "tier": "S",
              "roleTag": "Anti-Intel",
              "reason": "Coupe l’info dans tout le RDC.",
              "mission": "Brouilleurs sous les portes Workshop/Ventilation."
            },
            {
              "opId": "valkyrie",
              "tier": "A",
              "roleTag": "Roam",
              "reason": "Défend Armory (2F) le plus longtemps possible.",
              "mission": "Ralentis la prise du 2F avec tes cams."
            },
            {
              "opId": "smoke",
              "tier": "A",
              "roleTag": "Denial",
              "reason": "Bloque le plant dans les deux petites salles.",
              "mission": "Tiens Ventilation et gaz les entrées."
            },
            {
              "opId": "kaid",
              "tier": "A",
              "roleTag": "Anti-Breach",
              "reason": "Électrifie les murs Sud et Est de Ventilation.",
              "mission": "Protège les murs de Ventilation."
            }
          ]
        },
        "attack": {
          "roleWeights": {
            "vertical": 30,
            "entry": 24,
            "flank_watch": 22
          },
          "items": [
            {
              "id": "bo_vw_a1",
              "num": 1,
              "floorId": "2f",
              "kind": "push",
              "x1": 580,
              "y1": 240,
              "x2": 920,
              "y2": 300,
              "priority": "essentiel",
              "title": "Prendre Armory / Security (2F)",
              "desc": "Ouvre tout le plafond au-dessus de Workshop et Ventilation."
            },
            {
              "id": "bo_vw_a2",
              "num": 2,
              "floorId": "1f",
              "kind": "plant",
              "x": 855,
              "y": 265,
              "priority": "essentiel",
              "title": "Plant rapide Ventilation",
              "desc": "Plante sous couverture verticale depuis Armory."
            }
          ],
          "recommendedOps": [
            {
              "opId": "buck",
              "tier": "S",
              "roleTag": "Vertical",
              "reason": "Ouvre tout le plafond de Workshop/Vent depuis le 2F.",
              "mission": "Prends Armory (2F) et ouvre le sol."
            },
            {
              "opId": "ram",
              "tier": "S",
              "roleTag": "Vertical",
              "reason": "Nettoie Ventilation et Workshop sans danger.",
              "mission": "BU-GI dans Armory."
            },
            {
              "opId": "osa",
              "tier": "A",
              "roleTag": "Plant",
              "reason": "Protège le plant à l’entrée de Ventilation.",
              "mission": "Pose ton Talon-8 dans Ventilation."
            },
            {
              "opId": "nomad",
              "tier": "A",
              "roleTag": "Anti-Flank",
              "reason": "Bloque East Stairs et les escaliers centraux.",
              "mission": "Airjabs sur les escaliers."
            },
            {
              "opId": "ying",
              "tier": "A",
              "roleTag": "Entry",
              "reason": "Pousse vite dans Workshop.",
              "mission": "Candela Workshop."
            }
          ]
        },
        "bombs": [
          {
            "label": "A",
            "x": 675,
            "y": 255,
            "floorId": "1f"
          },
          {
            "label": "B",
            "x": 855,
            "y": 255,
            "floorId": "1f"
          }
        ],
        "callouts": [
          {
            "label": "Workshop",
            "x": 675,
            "y": 255,
            "floorId": "1f"
          },
          {
            "label": "Ventilation",
            "x": 855,
            "y": 255,
            "floorId": "1f"
          },
          {
            "label": "Bathroom",
            "x": 985,
            "y": 245,
            "floorId": "1f"
          },
          {
            "label": "Server",
            "x": 550,
            "y": 255,
            "floorId": "1f"
          },
          {
            "label": "Main Stairs",
            "x": 695,
            "y": 400,
            "floorId": "1f"
          },
          {
            "label": "Armory (2F)",
            "x": 905,
            "y": 235,
            "floorId": "2f"
          }
        ]
      },
      {
        "id": "customs-supply",
        "rank": 3,
        "tier": "B",
        "name": "RDC · Douanes / Réserve (Customs/Supply)",
        "shortName": "Douanes / Supply",
        "primaryFloorId": "1f",
        "summary": "Site d’appoint au RDC. Renforce les murs de Supply et garde la visibilité sur Passport Check et la grande porte Customs.",
        "prepTip": "Fais la rota Customs ↔ Passport ↔ Supply et renforce le mur Nord vers le couloir.",
        "watchOut": "Attention aux tirs depuis Offices (2F) à travers le plafond de Customs !",
        "defense": {
          "roleWeights": {
            "anchor": 26,
            "denial": 24,
            "roamer": 22
          },
          "items": [
            {
              "id": "bo_cs_1",
              "num": 1,
              "floorId": "1f",
              "kind": "renfo",
              "x1": 578,
              "y1": 376,
              "x2": 578,
              "y2": 414,
              "priority": "recommande",
              "title": "Renfo mur Ouest / Garage",
              "desc": "Coupe l’angle depuis la porte de garage/cour.",
              "count": 2
            },
            {
              "id": "bo_cs_2",
              "num": 2,
              "floorId": "1f",
              "kind": "rota",
              "x1": 806,
              "y1": 612,
              "x2": 806,
              "y2": 675,
              "priority": "essentiel",
              "title": "Rota Customs ↔ Passport Check",
              "desc": "Permet de traverser vers Supply."
            },
            {
              "id": "bo_cs_3",
              "num": 3,
              "floorId": "1f",
              "kind": "rota",
              "x1": 908,
              "y1": 605,
              "x2": 908,
              "y2": 675,
              "priority": "essentiel",
              "title": "Rota Passport ↔ Supply Room",
              "desc": "Passage rapide entre les deux zones."
            },
            {
              "id": "bo_cs_4",
              "num": 4,
              "floorId": "1f",
              "kind": "renfo",
              "x1": 634,
              "y1": 529,
              "x2": 680,
              "y2": 529,
              "priority": "essentiel",
              "title": "Renfo mur Nord Customs (Security)",
              "desc": "Protège l’intérieur de Customs.",
              "count": 2
            }
          ],
          "recommendedOps": [
            {
              "opId": "azami",
              "tier": "S",
              "roleTag": "Cover",
              "reason": "Crée du cover dans la grande salle Customs.",
              "mission": "Kiba sur les comptoirs Customs."
            },
            {
              "opId": "castle",
              "tier": "S",
              "roleTag": "Denial",
              "reason": "Ferme les accès extérieurs de Customs et Supply.",
              "mission": "Castle sur les portes extérieures."
            },
            {
              "opId": "smoke",
              "tier": "A",
              "roleTag": "Denial",
              "reason": "Bloque le plant dans Supply/Customs.",
              "mission": "Tiens Supply et gaz les entrées."
            },
            {
              "opId": "mute",
              "tier": "A",
              "roleTag": "Anti-Intel",
              "reason": "Prive les attaquants de drones dans Customs.",
              "mission": "Brouilleurs aux entrées."
            },
            {
              "opId": "mira",
              "tier": "A",
              "roleTag": "Anchor",
              "reason": "Tiens la ligne sur la porte principale de Customs.",
              "mission": "Mira face à l’entrée Customs."
            }
          ]
        },
        "attack": {
          "roleWeights": {
            "vertical": 28,
            "entry": 24,
            "plant": 24
          },
          "items": [
            {
              "id": "bo_cs_a1",
              "num": 1,
              "floorId": "2f",
              "kind": "push",
              "x1": 550,
              "y1": 500,
              "x2": 720,
              "y2": 650,
              "priority": "essentiel",
              "title": "Contrôle Offices (2F) pour verticale",
              "desc": "Ouvre le sol au-dessus de Customs."
            },
            {
              "id": "bo_cs_a2",
              "num": 2,
              "floorId": "1f",
              "kind": "plant",
              "x": 700,
              "y": 625,
              "priority": "essentiel",
              "title": "Plant rapide Customs derrière porte",
              "desc": "Plante sous couverture d’Osa ou smoke."
            }
          ],
          "recommendedOps": [
            {
              "opId": "buck",
              "tier": "S",
              "roleTag": "Vertical",
              "reason": "Ouvre le plafond de Customs depuis Offices (2F).",
              "mission": "Prends Offices et ouvre le sol."
            },
            {
              "opId": "osa",
              "tier": "S",
              "roleTag": "Plant",
              "reason": "Entre et plante devant la porte Customs.",
              "mission": "Talon-8 à l’entrée Customs."
            },
            {
              "opId": "capitao",
              "tier": "A",
              "roleTag": "Smoke/Feu",
              "reason": "Coupe les lignes longues de Supply.",
              "mission": "Smoke le plant."
            },
            {
              "opId": "nomad",
              "tier": "A",
              "roleTag": "Anti-Flank",
              "reason": "Bloque les retours depuis les escaliers.",
              "mission": "Airjab couloir."
            },
            {
              "opId": "ying",
              "tier": "A",
              "roleTag": "Entry",
              "reason": "Entre dans Supply/Customs.",
              "mission": "Candela Customs."
            }
          ]
        },
        "bombs": [
          {
            "label": "A",
            "x": 685,
            "y": 585,
            "floorId": "1f"
          },
          {
            "label": "B",
            "x": 1005,
            "y": 605,
            "floorId": "1f"
          }
        ],
        "callouts": [
          {
            "label": "Customs",
            "x": 685,
            "y": 585,
            "floorId": "1f"
          },
          {
            "label": "Passport",
            "x": 855,
            "y": 610,
            "floorId": "1f"
          },
          {
            "label": "Supply",
            "x": 1005,
            "y": 605,
            "floorId": "1f"
          },
          {
            "label": "Waiting",
            "x": 535,
            "y": 515,
            "floorId": "1f"
          },
          {
            "label": "Offices (2F)",
            "x": 625,
            "y": 565,
            "floorId": "2f"
          }
        ]
      },
      {
        "id": "bathroom-tellers",
        "rank": 4,
        "tier": "C",
        "name": "RDC · Toilettes / Guichets (Bathroom/Tellers)",
        "shortName": "Toilettes / Tellers",
        "primaryFloorId": "1f",
        "summary": "Site le plus vulnérable de Border car très petit et juste en dessous d’Archives (2F). Il faut absolument tenir Archives au-dessus.",
        "prepTip": "Renforce les murs extérieurs Est de Tellers et fais une rota entre Bathroom et Tellers.",
        "watchOut": "Le plafond au-dessus de Bathroom et Tellers est entièrement ouvert par le 2F : ne reste jamais statique dans les toilettes.",
        "defense": {
          "roleWeights": {
            "roamer": 28,
            "denial": 24,
            "anchor": 20
          },
          "items": [
            {
              "id": "bo_bt_1",
              "num": 1,
              "floorId": "1f",
              "kind": "rota",
              "x1": 1050,
              "y1": 331,
              "x2": 1086,
              "y2": 331,
              "priority": "essentiel",
              "title": "Rota Bathroom ↔ Tellers",
              "desc": "Permet de passer des toilettes aux guichets."
            },
            {
              "id": "bo_bt_2",
              "num": 2,
              "floorId": "1f",
              "kind": "renfo",
              "x1": 904,
              "y1": 274,
              "x2": 904,
              "y2": 365,
              "priority": "essentiel",
              "title": "Renfo mur Ouest Bathroom (Ventilation)",
              "desc": "Protège contre un push venant de Ventilation.",
              "count": 3
            },
            {
              "id": "bo_bt_3",
              "num": 3,
              "floorId": "1f",
              "kind": "renfo",
              "x1": 958,
              "y1": 390,
              "x2": 958,
              "y2": 475,
              "priority": "essentiel",
              "title": "Renfo mur Ouest Tellers (Couloir)",
              "desc": "Coupe la ligne du couloir central.",
              "count": 2
            }
          ],
          "recommendedOps": [
            {
              "opId": "azami",
              "tier": "S",
              "roleTag": "Cover",
              "reason": "Ferme les ouvertures de Tellers.",
              "mission": "Kiba sur les fenêtres et portes Tellers."
            },
            {
              "opId": "valkyrie",
              "tier": "S",
              "roleTag": "Roam",
              "reason": "Défend Archives (2F) pour protéger le plafond.",
              "mission": "Tiens Archives au 2F."
            },
            {
              "opId": "smoke",
              "tier": "A",
              "roleTag": "Denial",
              "reason": "Stoppe les rushes dans la petite pièce Tellers.",
              "mission": "Gaz les portes et fenêtre."
            },
            {
              "opId": "castle",
              "tier": "A",
              "roleTag": "Denial",
              "reason": "Ferme la porte/fenêtre Est.",
              "mission": "Castle sur l’extérieur Tellers."
            },
            {
              "opId": "mute",
              "tier": "A",
              "roleTag": "Anti-Intel",
              "reason": "Brouille les drones au RDC.",
              "mission": "Brouilleurs Bathroom/Tellers."
            }
          ]
        },
        "attack": {
          "roleWeights": {
            "vertical": 32,
            "entry": 24,
            "plant": 22
          },
          "items": [
            {
              "id": "bo_bt_a1",
              "num": 1,
              "floorId": "2f",
              "kind": "push",
              "x1": 940,
              "y1": 290,
              "x2": 1065,
              "y2": 470,
              "priority": "essentiel",
              "title": "Prendre Archives (2F) → verticale totale",
              "desc": "Ouvre le plafond d’Archives au-dessus de Bathroom et Tellers."
            },
            {
              "id": "bo_bt_a2",
              "num": 2,
              "floorId": "1f",
              "kind": "plant",
              "x": 1020,
              "y": 420,
              "priority": "essentiel",
              "title": "Plant rapide Tellers",
              "desc": "Plante dans Tellers une fois les défenseurs délogés par le haut."
            }
          ],
          "recommendedOps": [
            {
              "opId": "buck",
              "tier": "S",
              "roleTag": "Vertical",
              "reason": "Contrôle total depuis Archives (2F).",
              "mission": "Prends Archives et ouvre le sol."
            },
            {
              "opId": "ram",
              "tier": "S",
              "roleTag": "Vertical",
              "reason": "BU-GI ravage Tellers/Bathroom en secondes.",
              "mission": "Lance les chars dans Archives."
            },
            {
              "opId": "osa",
              "tier": "A",
              "roleTag": "Plant",
              "reason": "Couvre le plant devant la porte extérieure Tellers.",
              "mission": "Talon-8 à l’entrée Tellers."
            },
            {
              "opId": "nomad",
              "tier": "A",
              "roleTag": "Anti-Flank",
              "reason": "Protège les joueurs au 2F.",
              "mission": "Airjabs sur East Stairs."
            },
            {
              "opId": "ying",
              "tier": "A",
              "roleTag": "Entry",
              "reason": "Flash et entre dans Bathroom.",
              "mission": "Candela Bathroom."
            }
          ]
        },
        "bombs": [
          {
            "label": "A",
            "x": 985,
            "y": 245,
            "floorId": "1f"
          },
          {
            "label": "B",
            "x": 1025,
            "y": 420,
            "floorId": "1f"
          }
        ],
        "callouts": [
          {
            "label": "Bathroom",
            "x": 985,
            "y": 245,
            "floorId": "1f"
          },
          {
            "label": "Tellers",
            "x": 1025,
            "y": 420,
            "floorId": "1f"
          },
          {
            "label": "Ventilation",
            "x": 855,
            "y": 255,
            "floorId": "1f"
          },
          {
            "label": "Archives (2F)",
            "x": 1045,
            "y": 330,
            "floorId": "2f"
          }
        ]
      }
    ]
  },
  "consulate": {
    "mapId": "consulate",
    "sites": [
      {
        "id": "consul-meeting",
        "rank": 1,
        "tier": "S",
        "name": "1er étage · Bureau du Consul / Réunion",
        "shortName": "Consul / Réunion",
        "primaryFloorId": "2f",
        "summary": "Site #1 du Consulate rework. Plus compact qu’avant : ferme le balcon Ouest (Consul) et tiens les deux escaliers (Spiral et Yellow).",
        "prepTip": "Renforce les murs Nord/Ouest de Consul vers le balcon et Bathroom, puis fais la rota côté Meeting/Couloir.",
        "watchOut": "Les rappels sur les fenêtres Ouest de Consul Office sont mortels : utilise des Kiba ou Castle pour couper les lignes.",
        "defense": {
          "roleWeights": {
            "anchor": 26,
            "anti_breach": 25,
            "denial": 24,
            "anti_utility": 20
          },
          "items": [
            {
              "id": "co_cm_1",
              "num": 1,
              "floorId": "2f",
              "kind": "renfo",
              "x1": 876,
              "y1": 468,
              "x2": 876,
              "y2": 496,
              "priority": "essentiel",
              "title": "Renfo mur Ouest Balcon / Stairs",
              "desc": "Bloque l’angle depuis le petit balcon Ouest vers le haut de l’escalier.",
              "count": 2
            },
            {
              "id": "co_cm_2",
              "num": 2,
              "floorId": "2f",
              "kind": "renfo",
              "x1": 876,
              "y1": 516,
              "x2": 876,
              "y2": 544,
              "priority": "essentiel",
              "title": "Renfo mur Consul ↔ Bathroom/Hall",
              "desc": "Protège l’arrière du Bureau du Consul.",
              "count": 2
            },
            {
              "id": "co_cm_3",
              "num": 3,
              "floorId": "2f",
              "kind": "renfo",
              "x1": 892,
              "y1": 593,
              "x2": 922,
              "y2": 593,
              "priority": "essentiel",
              "title": "Renfo mur Sud Consul ↔ Waiting",
              "desc": "Coupe la ligne directe depuis Waiting/Hall vers Consul.",
              "count": 2
            },
            {
              "id": "co_cm_4",
              "num": 4,
              "floorId": "2f",
              "kind": "rota",
              "x1": 952,
              "y1": 571,
              "x2": 994,
              "y2": 571,
              "priority": "essentiel",
              "title": "Rota/Ouverture Waiting ↔ Couloir Spiral",
              "desc": "Ouvre pour circuler entre la zone Meeting et le couloir Spiral."
            },
            {
              "id": "co_cm_5",
              "num": 5,
              "floorId": "2f",
              "kind": "renfo",
              "x1": 1093,
              "y1": 557,
              "x2": 1093,
              "y2": 583,
              "priority": "essentiel",
              "title": "Renfo mur Est Meeting (Yellow Stairs)",
              "desc": "EMPÊCHE l’ouverture depuis les escaliers jaunes vers Meeting Room.",
              "count": 2
            },
            {
              "id": "co_cm_6",
              "num": 6,
              "floorId": "2f",
              "kind": "hatch",
              "x": 835,
              "y": 566,
              "priority": "recommande",
              "title": "Trappe Consul Office (vers Piano 1F)",
              "desc": "Laisse-la soft (ou garde un œil dessus) : ne la renforce pas pour pouvoir fuir ou C4.",
              "count": 0
            },
            {
              "id": "co_cm_7",
              "num": 7,
              "floorId": "2f",
              "kind": "hatch",
              "x": 1073,
              "y": 562,
              "priority": "recommande",
              "title": "Trappe Meeting Room (vers Expo 1F)",
              "desc": "Garde un contrôle de l’Expo/RDC ou sers-t’en en rotation d’urgence.",
              "count": 0
            },
            {
              "id": "co_cm_8",
              "num": 8,
              "floorId": "2f",
              "kind": "gadget",
              "x": 855,
              "y": 545,
              "icon": "assets/gadget/Azami.webp",
              "priority": "essentiel",
              "title": "Kiba sur bureau Consul & porte Meeting",
              "desc": "Coupe les angles des fenêtres en rappel sur Consul."
            },
            {
              "id": "co_cm_9",
              "floorId": "2f",
              "kind": "renfo",
              "count": 2,
              "x1": 1020,
              "y1": 545,
              "x2": 1020,
              "y2": 590,
              "priority": "essentiel",
              "title": "Renfo 2x mur Waiting / Couloir <-> Meeting",
              "desc": "Complète les 10/10 renfos pour isoler Meeting Room du couloir central.",
              "num": 9
            }
          ],
          "recommendedOps": [
            {
              "opId": "azami",
              "tier": "S",
              "roleTag": "Cover",
              "reason": "Indispensable au 2F pour couper les fenêtres de Consul et tenir Meeting.",
              "mission": "Pose tes Kiba devant les fenêtres Consul et dans Meeting."
            },
            {
              "opId": "mira",
              "tier": "S",
              "roleTag": "Anchor",
              "reason": "Un miroir dans Meeting ou Consul verrouille les couloirs étroits du rework.",
              "mission": "Pose ta Mira face au couloir Spiral / Meeting."
            },
            {
              "opId": "kaid",
              "tier": "S",
              "roleTag": "Anti-Breach",
              "reason": "Électrifie les murs de Meeting et Consul à distance.",
              "mission": "Protège le mur Est de Meeting (Yellow) et Consul."
            },
            {
              "opId": "mute",
              "tier": "A",
              "roleTag": "Anti-Intel",
              "reason": "Bloque les drones dans les nombreux couloirs du 2F.",
              "mission": "Brouilleurs sur Yellow Stairs et Spiral Stairs."
            },
            {
              "opId": "aruni",
              "tier": "A",
              "roleTag": "Portes Laser",
              "reason": "Ralentit les entrées par Yellow Stairs et le balcon.",
              "mission": "Surya sur les portes de Meeting et Consul."
            }
          ]
        },
        "attack": {
          "roleWeights": {
            "hard_breach": 28,
            "support": 25,
            "entry": 22,
            "flank_watch": 22
          },
          "items": [
            {
              "id": "co_cm_a1",
              "num": 1,
              "floorId": "2f",
              "kind": "breach",
              "x1": 1093,
              "y1": 557,
              "x2": 1093,
              "y2": 583,
              "priority": "essentiel",
              "title": "Ouvrir mur Est Meeting (Yellow Stairs)",
              "desc": "Prends Yellow Stairs et ouvre directement dans Meeting Room."
            },
            {
              "id": "co_cm_a2",
              "num": 2,
              "floorId": "2f",
              "kind": "push",
              "x1": 810,
              "y1": 550,
              "x2": 865,
              "y2": 550,
              "priority": "essentiel",
              "title": "Pression Balcon / Fenêtres Consul (Ouest)",
              "desc": "Un joueur met la pression en rappel sur Consul pendant le push Meeting."
            },
            {
              "id": "co_cm_a3",
              "num": 3,
              "floorId": "2f",
              "kind": "gadget",
              "x": 970,
              "y": 485,
              "icon": "assets/gadget/Nomad.webp",
              "priority": "recommande",
              "title": "Airjab Spiral Stairs",
              "desc": "Coupe les flanqueurs venant du hall central."
            },
            {
              "id": "co_cm_a4",
              "num": 4,
              "floorId": "2f",
              "kind": "plant",
              "x": 1065,
              "y": 545,
              "priority": "essentiel",
              "title": "Plant rapide Meeting / Consul",
              "desc": "Plante sous couverture d’Osa ou smoke juste après l’ouverture du mur Meeting."
            }
          ],
          "recommendedOps": [
            {
              "opId": "osa",
              "tier": "S",
              "roleTag": "Push/Plant",
              "reason": "Excellente sur les fenêtres de Consul et dans l’entrée de Meeting.",
              "mission": "Pose ton bouclier devant Consul ou Meeting et plante."
            },
            {
              "opId": "thermite",
              "tier": "S",
              "roleTag": "Hard Breach",
              "reason": "Ouvre les murs extérieurs et intérieurs de Meeting/Consul.",
              "mission": "Ouvre le mur Est de Meeting ou Consul."
            },
            {
              "opId": "thatcher",
              "tier": "S",
              "roleTag": "Support",
              "reason": "Nettoie Kaid/Aruni sur les murs de Meeting et Yellow.",
              "mission": "EMP sur le mur Est Meeting."
            },
            {
              "opId": "ace",
              "tier": "A",
              "roleTag": "Hard Breach",
              "reason": "Ouvre les murs de Meeting à distance en restant safe.",
              "mission": "Ouvre Meeting depuis l’Est."
            },
            {
              "opId": "nomad",
              "tier": "A",
              "roleTag": "Anti-Flank",
              "reason": "Bloque Yellow Stairs et Spiral Stairs.",
              "mission": "Airjabs sur les 2 escaliers."
            }
          ]
        },
        "bombs": [
          {
            "label": "A",
            "x": 850,
            "y": 545,
            "floorId": "2f"
          },
          {
            "label": "B",
            "x": 1095,
            "y": 565,
            "floorId": "2f"
          }
        ],
        "callouts": [
          {
            "label": "Consul",
            "x": 850,
            "y": 545,
            "floorId": "2f"
          },
          {
            "label": "Meeting",
            "x": 1095,
            "y": 565,
            "floorId": "2f"
          },
          {
            "label": "Waiting",
            "x": 915,
            "y": 615,
            "floorId": "2f"
          },
          {
            "label": "Spiral",
            "x": 970,
            "y": 465,
            "floorId": "2f"
          },
          {
            "label": "Yellow Stairs",
            "x": 1125,
            "y": 515,
            "floorId": "2f"
          },
          {
            "label": "Balcon Ouest",
            "x": 810,
            "y": 560,
            "floorId": "2f"
          }
        ]
      },
      {
        "id": "cafeteria-garage",
        "rank": 2,
        "tier": "A",
        "name": "Sous-sol · Cafétéria / Garage (Rework)",
        "shortName": "Cafétéria / Garage",
        "primaryFloorId": "b1",
        "summary": "Le classique Garage du Consulate rework. La nouvelle salle Security/Pipes à côté de Cafétéria change les angles : renforce bien Garage ↔ Cafétéria et tiens Yellow Stairs.",
        "prepTip": "Bandit/Kaid sur le mur Ouest Garage (et porte principale), fais la rota entre Garage/Cafétéria et Security, et renforce les trappes au RDC.",
        "watchOut": "Le piano et le couloir Exposition (1F) au-dessus ont des trappes et du sol soft : surveille le jeu vertical sur Cafétéria !",
        "defense": {
          "roleWeights": {
            "anti_breach": 30,
            "anchor": 25,
            "denial": 24,
            "intel": 16
          },
          "items": [
            {
              "id": "co_cg_1",
              "num": 1,
              "floorId": "b1",
              "kind": "renfo",
              "x1": 902,
              "y1": 506,
              "x2": 902,
              "y2": 546,
              "priority": "essentiel",
              "title": "Renfo mur Garage ↔ Couloir Nord",
              "desc": "Coupe la ligne des attaquants venant de Spiral/White Stairs vers Garage.",
              "count": 1
            },
            {
              "id": "co_cg_2",
              "num": 2,
              "floorId": "b1",
              "kind": "rota",
              "x1": 902,
              "y1": 562,
              "x2": 902,
              "y2": 624,
              "priority": "essentiel",
              "title": "Rota/Mur Garage ↔ Cafétéria",
              "desc": "Fais une rota côté haut ou bas pour passer entre Garage et Cafétéria ; renforce l’autre moitié."
            },
            {
              "id": "co_cg_3",
              "num": 3,
              "floorId": "b1",
              "kind": "renfo",
              "x1": 963,
              "y1": 582,
              "x2": 963,
              "y2": 625,
              "priority": "essentiel",
              "title": "Renfo mur Est Cafétéria ↔ Security",
              "desc": "Sécurise Cafétéria contre une attaque venant de Server/Yellow.",
              "count": 2
            },
            {
              "id": "co_cg_4",
              "num": 4,
              "floorId": "b1",
              "kind": "renfo",
              "x1": 1012,
              "y1": 531,
              "x2": 1038,
              "y2": 531,
              "priority": "recommande",
              "title": "Renfo mur Nord Security (Spiral)",
              "desc": "Empêche de pousser directement dans Security depuis le couloir.",
              "count": 1
            },
            {
              "id": "co_cg_5",
              "num": 5,
              "floorId": "b1",
              "kind": "renfo",
              "x1": 1032,
              "y1": 555,
              "x2": 1032,
              "y2": 595,
              "priority": "essentiel",
              "title": "Renfo mur Server ↔ Security",
              "desc": "Protège les flancs entre la salle des serveurs et Cafétéria.",
              "count": 2
            },
            {
              "id": "co_cg_6",
              "num": 6,
              "floorId": "1f",
              "kind": "hatch",
              "x": 899,
              "y": 581,
              "priority": "essentiel",
              "title": "Trappe Piano (au RDC)",
              "desc": "Juste au-dessus de Garage/Cafétéria : à renforcer pour stopper le drop !",
              "count": 1
            },
            {
              "id": "co_cg_7",
              "num": 7,
              "floorId": "1f",
              "kind": "hatch",
              "x": 1024,
              "y": 518,
              "priority": "essentiel",
              "title": "Trappe Exposition / Couloir (au RDC)",
              "desc": "Au-dessus de Server/Security : à renforcer avec Kaid.",
              "count": 1
            },
            {
              "id": "co_cg_8",
              "num": 8,
              "floorId": "b1",
              "kind": "gadget",
              "x": 822,
              "y": 585,
              "icon": "assets/gadget/Bandit.webp",
              "priority": "essentiel",
              "title": "Bandit / Kaid sur porte Garage Ouest",
              "desc": "Électrifie la porte de Garage pour obliger l’attaque à passer par le haut ou Security."
            },
            {
              "id": "co_cg_9",
              "floorId": "b1",
              "kind": "renfo",
              "count": 2,
              "x1": 816,
              "y1": 555,
              "x2": 816,
              "y2": 615,
              "priority": "essentiel",
              "title": "Renfo 2x porte principale Garage Ouest",
              "desc": "Porte extérieure Garage à renforcer + Bandit-trick (total 10/10 renfos).",
              "num": 9
            }
          ],
          "recommendedOps": [
            {
              "opId": "kaid",
              "tier": "S",
              "roleTag": "Trappes/Garage",
              "reason": "Peut électrifier les trappes au RDC et les murs de Garage.",
              "mission": "Griffe Kaid sur Garage ou trappes Piano/Expo."
            },
            {
              "opId": "bandit",
              "tier": "S",
              "roleTag": "Bandit-Trick",
              "reason": "Tient la porte de Garage contre Thermite et Ace.",
              "mission": "Bandit-trick la porte principale de Garage."
            },
            {
              "opId": "mira",
              "tier": "S",
              "roleTag": "Anchor",
              "reason": "Une Mira dans Cafétéria ou Garage verrouille tout le sous-sol.",
              "mission": "Pose ta Mira entre Cafétéria et Garage."
            },
            {
              "opId": "smoke",
              "tier": "A",
              "roleTag": "Denial",
              "reason": "Parfait autour de la voiture rouge et de Cafétéria pour bloquer le plant.",
              "mission": "Garde tes 3 gaz pour la brèche Garage."
            },
            {
              "opId": "mute",
              "tier": "A",
              "roleTag": "Anti-Intel",
              "reason": "Brouille les drones dans le Garage et les escaliers.",
              "mission": "Pose tes brouilleurs à l’entrée de Garage et Yellow."
            }
          ]
        },
        "attack": {
          "roleWeights": {
            "hard_breach": 30,
            "anti_gadget": 26,
            "vertical": 22,
            "plant": 20
          },
          "items": [
            {
              "id": "co_cg_a1",
              "num": 1,
              "floorId": "b1",
              "kind": "breach",
              "x1": 816,
              "y1": 555,
              "x2": 816,
              "y2": 615,
              "priority": "essentiel",
              "title": "Ouvrir porte extérieure Garage",
              "desc": "EMP/Maverick + Thermite sur la porte de Garage pour ouvrir la ligne longue."
            },
            {
              "id": "co_cg_a2",
              "num": 2,
              "floorId": "1f",
              "kind": "hatch_atk",
              "x": 899,
              "y": 581,
              "priority": "essentiel",
              "title": "Ouvrir Trappe Piano (RDC)",
              "desc": "Prends Piano au RDC et ouvre la trappe pour déloger Garage/Cafétéria."
            },
            {
              "id": "co_cg_a3",
              "num": 3,
              "floorId": "b1",
              "kind": "push",
              "x1": 1125,
              "y1": 495,
              "x2": 1085,
              "y2": 575,
              "priority": "recommande",
              "title": "Pression Yellow Stairs → Server",
              "desc": "Un joueur descend Yellow Stairs pour couper Cafétéria par l’Est."
            },
            {
              "id": "co_cg_a4",
              "num": 4,
              "floorId": "b1",
              "kind": "plant",
              "x": 855,
              "y": 575,
              "priority": "essentiel",
              "title": "Plant défaut derrière la voiture rouge",
              "desc": "Plante juste derrière le capot ou les poubelles avec couverture depuis l’extérieur."
            }
          ],
          "recommendedOps": [
            {
              "opId": "thermite",
              "tier": "S",
              "roleTag": "Hard Breach",
              "reason": "Ouvre toute la porte Garage d’un coup.",
              "mission": "Ouvre la porte Garage Ouest."
            },
            {
              "opId": "thatcher",
              "tier": "S",
              "roleTag": "Support",
              "reason": "Neutralise Bandit/Kaid sur la porte de Garage et les trappes.",
              "mission": "EMP sur le Garage puis Piano."
            },
            {
              "opId": "hibana",
              "tier": "A",
              "roleTag": "Trappes",
              "reason": "Ouvre les trappes Piano et Exposition au RDC.",
              "mission": "Prends le RDC et ouvre les 2 trappes."
            },
            {
              "opId": "buck",
              "tier": "A",
              "roleTag": "Vertical",
              "reason": "Ouvre le sol de Piano au-dessus de Cafétéria et Bandit.",
              "mission": "Chasse Bandit depuis Piano (1F)."
            },
            {
              "opId": "osa",
              "tier": "A",
              "roleTag": "Plant",
              "reason": "Pose un bouclier dans l’ouverture Garage pour planter safe.",
              "mission": "Entre derrière la voiture rouge avec le bouclier."
            }
          ]
        },
        "bombs": [
          {
            "label": "A",
            "x": 845,
            "y": 575,
            "floorId": "b1"
          },
          {
            "label": "B",
            "x": 935,
            "y": 595,
            "floorId": "b1"
          }
        ],
        "callouts": [
          {
            "label": "Garage",
            "x": 845,
            "y": 575,
            "floorId": "b1"
          },
          {
            "label": "Cafétéria",
            "x": 935,
            "y": 595,
            "floorId": "b1"
          },
          {
            "label": "Security / Pipes",
            "x": 995,
            "y": 570,
            "floorId": "b1"
          },
          {
            "label": "Servers",
            "x": 1085,
            "y": 570,
            "floorId": "b1"
          },
          {
            "label": "Spiral",
            "x": 970,
            "y": 465,
            "floorId": "b1"
          },
          {
            "label": "Yellow Stairs",
            "x": 1125,
            "y": 515,
            "floorId": "b1"
          },
          {
            "label": "Piano (1F)",
            "x": 899,
            "y": 581,
            "floorId": "1f"
          }
        ]
      },
      {
        "id": "piano-expo",
        "rank": 3,
        "tier": "B",
        "name": "RDC · Piano / Exposition (Visa)",
        "shortName": "Piano / Expo",
        "primaryFloorId": "1f",
        "summary": "Site solide au RDC. Le rework permet de défendre autour du grand pilier centrale et des escaliers Yellow.",
        "prepTip": "Renforce les murs Est d’Exposition, surveille les fenêtres de Piano, et tiens le 2F si possible.",
        "watchOut": "Les trappes au-dessus de Piano et Exposition viennent tout droit du 2F (Consul / Meeting).",
        "defense": {
          "roleWeights": {
            "anchor": 25,
            "roamer": 24,
            "denial": 24,
            "anti_utility": 20
          },
          "items": [
            {
              "id": "co_pe_1",
              "num": 1,
              "floorId": "1f",
              "kind": "renfo",
              "x1": 865,
              "y1": 605,
              "x2": 865,
              "y2": 632,
              "priority": "essentiel",
              "title": "Renfo mur Sud Piano (Balcon/Front)",
              "desc": "Protège les joueurs dans Piano contre l’entrée principale.",
              "count": 2
            },
            {
              "id": "co_pe_2",
              "num": 2,
              "floorId": "1f",
              "kind": "renfo",
              "x1": 998,
              "y1": 555,
              "x2": 998,
              "y2": 595,
              "priority": "essentiel",
              "title": "Renfo mur Ouest Exposition (Lobby)",
              "desc": "Coupe la ligne depuis le grand lobby central.",
              "count": 2
            },
            {
              "id": "co_pe_3",
              "num": 3,
              "floorId": "1f",
              "kind": "renfo",
              "x1": 1002,
              "y1": 618,
              "x2": 1022,
              "y2": 618,
              "priority": "recommande",
              "title": "Renfo mur Sud Exposition",
              "desc": "Bloque l’angle depuis la porte avant Sud.",
              "count": 2
            },
            {
              "id": "co_pe_4",
              "num": 4,
              "floorId": "1f",
              "kind": "gadget",
              "x": 920,
              "y": 585,
              "icon": "assets/gadget/Azami.webp",
              "priority": "essentiel",
              "title": "Kiba sur Piano & piliers Expo",
              "desc": "Crée des couvertures indispensables pour traverser entre les deux sites."
            }
          ],
          "recommendedOps": [
            {
              "opId": "azami",
              "tier": "S",
              "roleTag": "Cover",
              "reason": "Permet de croiser dans le grand RDC et de bloquer les portes du Lobby.",
              "mission": "Kiba dans Piano et Exposition."
            },
            {
              "opId": "mute",
              "tier": "S",
              "roleTag": "Anti-Intel",
              "reason": "Empêche les drones de nettoyer les petits recoins de Piano/Expo.",
              "mission": "Brouilleurs aux portes Piano et Expo."
            },
            {
              "opId": "smoke",
              "tier": "A",
              "roleTag": "Denial",
              "reason": "Bloque les plants derrière le piano ou les piliers d’Expo.",
              "mission": "Joue dans Expo et garde tes gaz."
            },
            {
              "opId": "castle",
              "tier": "A",
              "roleTag": "Denial",
              "reason": "Ferme les fenêtres extérieures de Piano et Expo.",
              "mission": "Castle sur les fenêtres Est et Ouest."
            },
            {
              "opId": "valkyrie",
              "tier": "A",
              "roleTag": "Roam",
              "reason": "Tient le 2F pour empêcher la verticale.",
              "mission": "Cams au 2F et sur les escaliers."
            }
          ]
        },
        "attack": {
          "roleWeights": {
            "vertical": 28,
            "entry": 24,
            "plant": 24
          },
          "items": [
            {
              "id": "co_pe_a1",
              "num": 1,
              "floorId": "2f",
              "kind": "hatch_atk",
              "x": 835,
              "y": 566,
              "priority": "essentiel",
              "title": "Ouvrir Trappe Consul → Piano (2F)",
              "desc": "Prends Consul (2F) et ouvre la trappe et le sol au-dessus de Piano."
            },
            {
              "id": "co_pe_a2",
              "num": 2,
              "floorId": "2f",
              "kind": "hatch_atk",
              "x": 1073,
              "y": 562,
              "priority": "essentiel",
              "title": "Ouvrir Trappe Meeting → Expo (2F)",
              "desc": "Met la pression verticale directe sur Exposition."
            },
            {
              "id": "co_pe_a3",
              "num": 3,
              "floorId": "1f",
              "kind": "plant",
              "x": 1095,
              "y": 575,
              "priority": "essentiel",
              "title": "Plant rapide Exposition (Est)",
              "desc": "Plante sous couverture verticale ou depuis la porte Est."
            }
          ],
          "recommendedOps": [
            {
              "opId": "buck",
              "tier": "S",
              "roleTag": "Vertical",
              "reason": "Ouvre le plafond de Piano et Expo depuis le 2F.",
              "mission": "Prends le 2F et ouvre tout le sol."
            },
            {
              "opId": "hibana",
              "tier": "S",
              "roleTag": "Trappes",
              "reason": "Ouvre les 2 trappes au 2F très rapidement.",
              "mission": "Ouvre Consul et Meeting trappes."
            },
            {
              "opId": "osa",
              "tier": "A",
              "roleTag": "Plant",
              "reason": "Entre et pose le bouclier dans Expo.",
              "mission": "Couvre le plant dans Expo."
            },
            {
              "opId": "nomad",
              "tier": "A",
              "roleTag": "Anti-Flank",
              "reason": "Bloque les escaliers Spiral et Yellow.",
              "mission": "Airjabs sur les escaliers."
            },
            {
              "opId": "ying",
              "tier": "A",
              "roleTag": "Entry",
              "reason": "Flash Exposition et prend l’espace.",
              "mission": "Candela Expo."
            }
          ]
        },
        "bombs": [
          {
            "label": "A",
            "x": 865,
            "y": 585,
            "floorId": "1f"
          },
          {
            "label": "B",
            "x": 1090,
            "y": 575,
            "floorId": "1f"
          }
        ],
        "callouts": [
          {
            "label": "Piano",
            "x": 865,
            "y": 585,
            "floorId": "1f"
          },
          {
            "label": "Exposition",
            "x": 1090,
            "y": 575,
            "floorId": "1f"
          },
          {
            "label": "Lobby",
            "x": 965,
            "y": 565,
            "floorId": "1f"
          },
          {
            "label": "Visa",
            "x": 1085,
            "y": 495,
            "floorId": "1f"
          }
        ]
      },
      {
        "id": "tellers-servers",
        "rank": 4,
        "tier": "C",
        "name": "Split · Guichets (RDC) / Serveurs (Sous-sol)",
        "shortName": "Tellers / Serveurs",
        "primaryFloorId": "1f",
        "summary": "Site sur deux étages (Tellers au RDC et Servers au Sous-sol). Défends absolument la connexion par Yellow Stairs / Expo.",
        "prepTip": "Ouvre la trappe Exposition (1F) au-dessus de Servers pour tourner vite entre les deux étages !",
        "watchOut": "Ne laisse pas les attaquants isoler le joueur du RDC (Tellers) de celui du sous-sol (Servers).",
        "defense": {
          "roleWeights": {
            "roamer": 26,
            "anchor": 24,
            "denial": 22
          },
          "items": [
            {
              "id": "co_ts_1",
              "num": 1,
              "floorId": "1f",
              "kind": "renfo",
              "x1": 912,
              "y1": 510,
              "x2": 945,
              "y2": 510,
              "priority": "essentiel",
              "title": "Renfo mur Nord Piano/Tellers",
              "desc": "Protège les guichets face au couloir Tellers.",
              "count": 2
            },
            {
              "id": "co_ts_2",
              "num": 2,
              "floorId": "1f",
              "kind": "hatch",
              "x": 1024,
              "y": 518,
              "priority": "recommande",
              "title": "Trappe Expo (connexion vers Sous-sol)",
              "desc": "Laisse-la ou ouvre-la selon ta strat pour relier le RDC et Servers.",
              "count": 1
            },
            {
              "id": "co_ts_3",
              "num": 3,
              "floorId": "b1",
              "kind": "renfo",
              "x1": 1102,
              "y1": 506,
              "x2": 1122,
              "y2": 506,
              "priority": "essentiel",
              "title": "Renfo mur Nord Servers (Yellow)",
              "desc": "Empêche de descendre Yellow Stairs et percer directement derrière les racks.",
              "count": 2
            },
            {
              "id": "co_ts_4",
              "num": 4,
              "floorId": "b1",
              "kind": "renfo",
              "x1": 1040,
              "y1": 555,
              "x2": 1040,
              "y2": 595,
              "priority": "essentiel",
              "title": "Renfo mur Ouest Servers (Security)",
              "desc": "Protège les anchors dans Servers.",
              "count": 2
            }
          ],
          "recommendedOps": [
            {
              "opId": "azami",
              "tier": "S",
              "roleTag": "Cover",
              "reason": "Permet de tenir Tellers (RDC) malgré les angles multiples.",
              "mission": "Pose tes Kiba sur le comptoir Tellers."
            },
            {
              "opId": "mute",
              "tier": "S",
              "roleTag": "Anti-Intel",
              "reason": "Coupe l’info aux deux étages.",
              "mission": "Brouilleurs sur Servers et Tellers."
            },
            {
              "opId": "smoke",
              "tier": "A",
              "roleTag": "Denial",
              "reason": "Garde Servers en sécurité contre le plant.",
              "mission": "Tiens Servers en bas."
            },
            {
              "opId": "kaid",
              "tier": "A",
              "roleTag": "Anti-Breach",
              "reason": "Électrifie les murs de Servers.",
              "mission": "Protège Servers et Tellers."
            },
            {
              "opId": "valkyrie",
              "tier": "A",
              "roleTag": "Intel",
              "reason": "Donne l’info sur quel étage l’attaque choisit.",
              "mission": "Cams dans Lobby et Yellow Stairs."
            }
          ]
        },
        "attack": {
          "roleWeights": {
            "entry": 26,
            "hard_breach": 24,
            "plant": 24
          },
          "items": [
            {
              "id": "co_ts_a1",
              "num": 1,
              "floorId": "b1",
              "kind": "push",
              "x1": 1125,
              "y1": 495,
              "x2": 1085,
              "y2": 575,
              "priority": "essentiel",
              "title": "Push Yellow Stairs → Servers (Sous-sol)",
              "desc": "Isole et attaque Servers par Yellow Stairs pendant qu’un autre joueur occupe le RDC."
            },
            {
              "id": "co_ts_a2",
              "num": 2,
              "floorId": "b1",
              "kind": "plant",
              "x": 1085,
              "y": 575,
              "priority": "essentiel",
              "title": "Plant rapide dans Servers",
              "desc": "Plante derrière les racks de serveurs une fois Yellow sécurisé."
            }
          ],
          "recommendedOps": [
            {
              "opId": "osa",
              "tier": "S",
              "roleTag": "Plant",
              "reason": "Prend vite Tellers ou Servers et plante derrière son bouclier.",
              "mission": "Talon-8 dans Servers ou Tellers."
            },
            {
              "opId": "ace",
              "tier": "S",
              "roleTag": "Hard Breach",
              "reason": "Ouvre les murs de Servers/Tellers rapidement.",
              "mission": "Ouvre le mur Yellow → Servers."
            },
            {
              "opId": "ying",
              "tier": "A",
              "roleTag": "Entry",
              "reason": "Flash les petites pièces de Tellers/Servers.",
              "mission": "Candela Servers."
            },
            {
              "opId": "nomad",
              "tier": "A",
              "roleTag": "Anti-Flank",
              "reason": "Coupe les rotations entre les étages.",
              "mission": "Airjabs sur les escaliers."
            },
            {
              "opId": "thatcher",
              "tier": "A",
              "roleTag": "Support",
              "reason": "Nettoie Kaid/Mute dans Servers.",
              "mission": "EMP Yellow Stairs."
            }
          ]
        },
        "bombs": [
          {
            "label": "A",
            "x": 955,
            "y": 560,
            "floorId": "1f"
          },
          {
            "label": "B",
            "x": 1080,
            "y": 575,
            "floorId": "b1"
          }
        ],
        "callouts": [
          {
            "label": "Tellers (1F)",
            "x": 955,
            "y": 560,
            "floorId": "1f"
          },
          {
            "label": "Expo Hatch (1F)",
            "x": 1024,
            "y": 518,
            "floorId": "1f"
          },
          {
            "label": "Servers (B1)",
            "x": 1080,
            "y": 575,
            "floorId": "b1"
          },
          {
            "label": "Security (B1)",
            "x": 995,
            "y": 570,
            "floorId": "b1"
          }
        ]
      }
    ]
  }
};
