Object.assign(window.R6_SETUPS, {
  "villa": {
    "mapId": "villa",
    "sites": [
      {
        "id": "aviator-games",
        "rank": 1,
        "tier": "S",
        "name": "1er étage · Aviator / Games",
        "shortName": "Aviator / Games",
        "primaryFloorId": "2f",
        "summary": "Le site #1 de Villa. Tout tourne autour de Study (au nord), de Vault entre les deux sites et de la porte balcon de Games.",
        "prepTip": "Renforce les murs Nord d’Aviator (Study), fais la rota Aviator ↔ Vault ↔ Games et tiens 90 Hall / Landing.",
        "watchOut": "Le balcon extérieur Est de Games et la fenêtre de Study donnent des lignes longues mortelles : utilise des Azami/Mira.",
        "defense": {
          "roleWeights": {
            "anchor": 28,
            "anti_breach": 24,
            "denial": 24,
            "intel": 18
          },
          "items": [
            {
              "id": "v_ag_1",
              "num": 1,
              "floorId": "2f",
              "kind": "renfo",
              "x1": 1030,
              "y1": 249,
              "x2": 1074,
              "y2": 249,
              "priority": "essentiel",
              "title": "Renfo mur Nord Aviator (Study)",
              "desc": "Bloque le hard-breach direct depuis Study vers la cheminée d’Aviator.",
              "count": 3
            },
            {
              "id": "v_ag_2",
              "num": 2,
              "floorId": "2f",
              "kind": "rota",
              "x1": 1078,
              "y1": 272,
              "x2": 1106,
              "y2": 272,
              "priority": "essentiel",
              "title": "Rota / Passage Aviator ↔ Vault",
              "desc": "Rota intérieure pour circuler entre Aviator et Games sans passer par le couloir 90."
            },
            {
              "id": "v_ag_3",
              "num": 3,
              "floorId": "2f",
              "kind": "renfo",
              "x1": 1140,
              "y1": 256,
              "x2": 1140,
              "y2": 274,
              "priority": "essentiel",
              "title": "Renfo mur Vault ↔ Games",
              "desc": "Protège les joueurs dans Games contre un push depuis Study/Vault.",
              "count": 2
            },
            {
              "id": "v_ag_4",
              "num": 4,
              "floorId": "2f",
              "kind": "renfo",
              "x1": 1164,
              "y1": 206,
              "x2": 1164,
              "y2": 244,
              "priority": "essentiel",
              "title": "Renfo mur Nord Games (Bathroom/Landing)",
              "desc": "Coupe la ligne venant de la salle de bain/escalier rouge au nord.",
              "count": 2
            },
            {
              "id": "v_ag_5",
              "num": 5,
              "floorId": "2f",
              "kind": "rota",
              "x1": 1066,
              "y1": 326,
              "x2": 1066,
              "y2": 348,
              "priority": "recommande",
              "title": "Rota 90 Hall ↔ Aviator",
              "desc": "Ouverture vers le petit dressing/90 Hall pour contester la montée des escaliers."
            },
            {
              "id": "v_ag_6",
              "num": 6,
              "floorId": "2f",
              "kind": "hatch",
              "x": 1193,
              "y": 308,
              "priority": "recommande",
              "title": "Trappe Games (vers Cuisine/Pantry)",
              "desc": "Laisse-la soft ou sers-t’en pour drop ou C4 depuis en bas.",
              "count": 0
            },
            {
              "id": "v_ag_7",
              "num": 7,
              "floorId": "2f",
              "kind": "gadget",
              "x": 1060,
              "y": 285,
              "icon": "assets/gadget/Azami.webp",
              "priority": "essentiel",
              "title": "Azami / Mira dans Aviator & Vault",
              "desc": "Coupe la fenêtre de Study et les angles depuis la porte du balcon Games."
            },
            {
              "id": "v_ag_8",
              "floorId": "2f",
              "kind": "renfo",
              "count": 3,
              "x1": 1015,
              "y1": 265,
              "x2": 1015,
              "y2": 315,
              "priority": "essentiel",
              "title": "Renfo 3x murs Study / Classical -> 90 Hall",
              "desc": "Complète les 10/10 renfos pour isoler Aviator du couloir Nord.",
              "num": 8
            }
          ],
          "recommendedOps": [
            {
              "opId": "mira",
              "tier": "S",
              "roleTag": "Anchor",
              "reason": "Un miroir dans Aviator ou Vault verrouille tout le côté Study/90 Hall.",
              "mission": "Pose ta Mira face à Study ou 90 Hall."
            },
            {
              "opId": "azami",
              "tier": "S",
              "roleTag": "Cover",
              "reason": "Kiba sur les portes de Games et dans Aviator pour tenir le site.",
              "mission": "Coupe la ligne du balcon Games et de Study."
            },
            {
              "opId": "mute",
              "tier": "S",
              "roleTag": "Anti-Intel",
              "reason": "Empêche les drones de rentrer depuis Study et Red Stairs.",
              "mission": "Brouilleurs sur les escaliers et murs Study."
            },
            {
              "opId": "jager",
              "tier": "A",
              "roleTag": "Anti-Grenade",
              "reason": "Protège le joueur derrière le bar d’Aviator et dans Vault.",
              "mission": "ADS dans Aviator et Vault."
            },
            {
              "opId": "smoke",
              "tier": "A",
              "roleTag": "Denial",
              "reason": "Bloque le plant défaut dans Games (près du balcon) et Aviator.",
              "mission": "Tiens Vault/Games et garde tes 3 gaz."
            }
          ]
        },
        "attack": {
          "roleWeights": {
            "hard_breach": 28,
            "support": 25,
            "flank_watch": 24,
            "entry": 20
          },
          "items": [
            {
              "id": "v_ag_a1",
              "num": 1,
              "floorId": "2f",
              "kind": "breach",
              "x1": 1030,
              "y1": 249,
              "x2": 1074,
              "y2": 249,
              "priority": "essentiel",
              "title": "Ouvrir Study → Aviator",
              "desc": "Prends Study par la fenêtre/balcon Ouest et ouvre le mur Nord d’Aviator."
            },
            {
              "id": "v_ag_a2",
              "num": 2,
              "floorId": "2f",
              "kind": "push",
              "x1": 1215,
              "y1": 285,
              "x2": 1165,
              "y2": 285,
              "priority": "essentiel",
              "title": "Pression porte Balcon Games",
              "desc": "Un joueur coupe les rotations dans Games depuis l’extérieur."
            },
            {
              "id": "v_ag_a3",
              "num": 3,
              "floorId": "2f",
              "kind": "gadget",
              "x": 1085,
              "y": 375,
              "icon": "assets/gadget/Nomad.webp",
              "priority": "recommande",
              "title": "Airjab 90 Hall / Red Stairs",
              "desc": "Empêche les flanqueurs de remonter par les escaliers rouges."
            },
            {
              "id": "v_ag_a4",
              "num": 4,
              "floorId": "2f",
              "kind": "plant",
              "x": 1165,
              "y": 295,
              "priority": "essentiel",
              "title": "Plant rapide Games / Study",
              "desc": "Plante dans Games avec Osa ou smoke dès que Study est ouvert."
            }
          ],
          "recommendedOps": [
            {
              "opId": "hibana",
              "tier": "S",
              "roleTag": "Breach/Ligne",
              "reason": "Ouvre les murs de Study et les lignes vers Vault à distance.",
              "mission": "Prends Study et ouvre Aviator."
            },
            {
              "opId": "osa",
              "tier": "S",
              "roleTag": "Push/Plant",
              "reason": "Pose le bouclier devant Study ou la porte Games pour planter safe.",
              "mission": "Talon-8 devant Games ou Study."
            },
            {
              "opId": "nomad",
              "tier": "S",
              "roleTag": "Anti-Flank",
              "reason": "Indispensable sur Villa pour couper 90 Hall et les escaliers.",
              "mission": "Airjabs sur Red Stairs et Astro/90."
            },
            {
              "opId": "thatcher",
              "tier": "A",
              "roleTag": "Support",
              "reason": "Enlève Kaid/Mute sur Study.",
              "mission": "EMP sur le mur Study."
            },
            {
              "opId": "buck",
              "tier": "A",
              "roleTag": "Below",
              "reason": "Casse le plafond de Dining/Kitchen au RDC sous Aviator/Games.",
              "mission": "Chasse les anchors depuis le RDC."
            }
          ]
        },
        "bombs": [
          {
            "label": "A",
            "x": 1055,
            "y": 280,
            "floorId": "2f"
          },
          {
            "label": "B",
            "x": 1175,
            "y": 285,
            "floorId": "2f"
          }
        ],
        "callouts": [
          {
            "label": "Aviator",
            "x": 1055,
            "y": 285,
            "floorId": "2f"
          },
          {
            "label": "Vault",
            "x": 1105,
            "y": 280,
            "floorId": "2f"
          },
          {
            "label": "Games",
            "x": 1175,
            "y": 285,
            "floorId": "2f"
          },
          {
            "label": "Study",
            "x": 1055,
            "y": 215,
            "floorId": "2f"
          },
          {
            "label": "90 Hall",
            "x": 1090,
            "y": 345,
            "floorId": "2f"
          },
          {
            "label": "Red Stairs",
            "x": 1085,
            "y": 405,
            "floorId": "2f"
          }
        ]
      },
      {
        "id": "trophy-statuary",
        "rank": 2,
        "tier": "A",
        "name": "1er étage · Trophées / Statues (Trophy)",
        "shortName": "Trophées / Statues",
        "primaryFloorId": "2f",
        "summary": "Très bon 2ème site. Contrôle Astro/Bathroom et Master Bedroom pour empêcher une pince sur Statuary.",
        "prepTip": "Renforce les murs Sud de Master, ouvre une rota entre Trophy et Statuary, et pose des Kiba sur les fenêtres.",
        "watchOut": "Le rappel sur la fenêtre de Master/Statuary et l’entrée par Astro Stairs sont les deux points chauds.",
        "defense": {
          "roleWeights": {
            "anchor": 26,
            "denial": 24,
            "anti_breach": 22,
            "intel": 20
          },
          "items": [
            {
              "id": "v_ts_1",
              "num": 1,
              "floorId": "2f",
              "kind": "rota",
              "x1": 1024,
              "y1": 412,
              "x2": 1024,
              "y2": 452,
              "priority": "essentiel",
              "title": "Rota Statues ↔ Trophées",
              "desc": "Permet de tourner rapidement entre les deux sites à couvert."
            },
            {
              "id": "v_ts_2",
              "num": 2,
              "floorId": "2f",
              "kind": "renfo",
              "x1": 1028,
              "y1": 462,
              "x2": 1028,
              "y2": 478,
              "priority": "essentiel",
              "title": "Renfo mur Sud Statues ↔ Master",
              "desc": "Protège le joueur derrière la statue contre Master Bedroom.",
              "count": 3
            },
            {
              "id": "v_ts_3",
              "num": 3,
              "floorId": "2f",
              "kind": "renfo",
              "x1": 1034,
              "y1": 490,
              "x2": 1052,
              "y2": 490,
              "priority": "essentiel",
              "title": "Renfo mur Trophy ↔ Master",
              "desc": "Coupe la ligne directe depuis Master vers Trophy.",
              "count": 3
            },
            {
              "id": "v_ts_4",
              "num": 4,
              "floorId": "2f",
              "kind": "hatch",
              "x": 1086,
              "y": 520,
              "priority": "recommande",
              "title": "Trappe Master (vers Library 1F)",
              "desc": "Garde-la en secours ou pour jouer par en dessous.",
              "count": 1
            },
            {
              "id": "v_ts_5",
              "num": 5,
              "floorId": "2f",
              "kind": "gadget",
              "x": 995,
              "y": 455,
              "icon": "assets/gadget/Azami.webp",
              "priority": "essentiel",
              "title": "Azami sur Statues & portes",
              "desc": "Bloque les angles de la fenêtre Ouest et d’Astro."
            },
            {
              "id": "v_ts_6",
              "floorId": "2f",
              "kind": "renfo",
              "count": 3,
              "x1": 992,
              "y1": 396,
              "x2": 1030,
              "y2": 396,
              "priority": "essentiel",
              "title": "Renfo 3x murs Nord Trophy / Statuary (Astro)",
              "desc": "Complète les 10/10 renfos face à Astro Stairs et Bathroom.",
              "num": 6
            }
          ],
          "recommendedOps": [
            {
              "opId": "mira",
              "tier": "S",
              "roleTag": "Anchor",
              "reason": "Tiens Astro ou Master depuis Trophy/Statuary.",
              "mission": "Pose ta Mira face à Master ou Astro."
            },
            {
              "opId": "azami",
              "tier": "S",
              "roleTag": "Cover",
              "reason": "Rend Statuary impossible à déloger depuis la fenêtre.",
              "mission": "Kiba sur la fenêtre et les portes Statuary."
            },
            {
              "opId": "mute",
              "tier": "A",
              "roleTag": "Anti-Intel",
              "reason": "Brouille Astro Stairs et Main Stairs.",
              "mission": "Brouilleurs en haut des escaliers."
            },
            {
              "opId": "smoke",
              "tier": "A",
              "roleTag": "Denial",
              "reason": "Stoppe le plant dans Statuary/Trophy.",
              "mission": "Tiens Trophy et gaz les portes."
            },
            {
              "opId": "valkyrie",
              "tier": "A",
              "roleTag": "Intel",
              "reason": "Cams dans Astro/Landing pour C4.",
              "mission": "Pose tes cams côté Master/Astro."
            }
          ]
        },
        "attack": {
          "roleWeights": {
            "hard_breach": 26,
            "entry": 24,
            "vertical": 22,
            "flank_watch": 22
          },
          "items": [
            {
              "id": "v_ts_a1",
              "num": 1,
              "floorId": "2f",
              "kind": "push",
              "x1": 1075,
              "y1": 515,
              "x2": 1045,
              "y2": 455,
              "priority": "essentiel",
              "title": "Prise Master Bedroom → Trophy",
              "desc": "Entre par le balcon/fenêtre Master et ouvre les murs vers Trophy/Statuary."
            },
            {
              "id": "v_ts_a2",
              "num": 2,
              "floorId": "2f",
              "kind": "plant",
              "x": 995,
              "y": 445,
              "priority": "essentiel",
              "title": "Plant rapide Statuary",
              "desc": "Plante sous couverture depuis la fenêtre Statuary."
            }
          ],
          "recommendedOps": [
            {
              "opId": "osa",
              "tier": "S",
              "roleTag": "Plant",
              "reason": "Pose un bouclier devant Statuary ou Master.",
              "mission": "Couvre le plant dans Statuary."
            },
            {
              "opId": "ace",
              "tier": "S",
              "roleTag": "Hard Breach",
              "reason": "Ouvre les murs Master ↔ Trophy/Statuary.",
              "mission": "Ouvre le mur Master."
            },
            {
              "opId": "nomad",
              "tier": "A",
              "roleTag": "Anti-Flank",
              "reason": "Couvre Red Stairs et 90 Hall.",
              "mission": "Airjabs dans 90 Hall."
            },
            {
              "opId": "buck",
              "tier": "A",
              "roleTag": "Below",
              "reason": "Tire par le plafond depuis Living/Library (1F).",
              "mission": "Joue par en dessous."
            },
            {
              "opId": "ying",
              "tier": "A",
              "roleTag": "Entry",
              "reason": "Flash Statuary/Trophy et entre.",
              "mission": "Candela Statuary."
            }
          ]
        },
        "bombs": [
          {
            "label": "A",
            "x": 990,
            "y": 455,
            "floorId": "2f"
          },
          {
            "label": "B",
            "x": 1065,
            "y": 455,
            "floorId": "2f"
          }
        ],
        "callouts": [
          {
            "label": "Statuary",
            "x": 990,
            "y": 455,
            "floorId": "2f"
          },
          {
            "label": "Trophy",
            "x": 1065,
            "y": 455,
            "floorId": "2f"
          },
          {
            "label": "Master Bed",
            "x": 1070,
            "y": 515,
            "floorId": "2f"
          },
          {
            "label": "Astro",
            "x": 990,
            "y": 385,
            "floorId": "2f"
          },
          {
            "label": "Red Stairs",
            "x": 1085,
            "y": 385,
            "floorId": "2f"
          }
        ]
      },
      {
        "id": "kitchen-dining",
        "rank": 3,
        "tier": "A",
        "name": "RDC · Cuisine / Salle à manger",
        "shortName": "Cuisine / Dining",
        "primaryFloorId": "1f",
        "summary": "Site au RDC très jouable si tu tiens Aviator/Games au-dessus pour éviter la verticale.",
        "prepTip": "Renforce les murs vers China/Pantry et fais une rota entre Kitchen et Dining.",
        "watchOut": "Le plafond au-dessus de Kitchen et Dining est entièrement destructible depuis Games/Aviator (2F) !",
        "defense": {
          "roleWeights": {
            "roamer": 26,
            "anchor": 24,
            "denial": 24
          },
          "items": [
            {
              "id": "v_kd_1",
              "num": 1,
              "floorId": "1f",
              "kind": "renfo",
              "x1": 1094,
              "y1": 254,
              "x2": 1094,
              "y2": 274,
              "priority": "essentiel",
              "title": "Renfo mur Dining ↔ China",
              "desc": "Empêche de percer depuis China Room.",
              "count": 2
            },
            {
              "id": "v_kd_2",
              "num": 2,
              "floorId": "1f",
              "kind": "rota",
              "x1": 1096,
              "y1": 303,
              "x2": 1146,
              "y2": 303,
              "priority": "essentiel",
              "title": "Rota Dining ↔ Kitchen",
              "desc": "Passage central entre Cuisine et Salle à manger."
            },
            {
              "id": "v_kd_3",
              "num": 3,
              "floorId": "1f",
              "kind": "renfo",
              "x1": 1154,
              "y1": 276,
              "x2": 1154,
              "y2": 306,
              "priority": "essentiel",
              "title": "Renfo mur Pantry (Est)",
              "desc": "Protège le joueur dans Cuisine côté terrasse/Pantry.",
              "count": 2
            }
          ],
          "recommendedOps": [
            {
              "opId": "azami",
              "tier": "S",
              "roleTag": "Cover",
              "reason": "Protège dans Kitchen malgré la verticale.",
              "mission": "Kiba sur l’îlot Kitchen."
            },
            {
              "opId": "valkyrie",
              "tier": "S",
              "roleTag": "Roam",
              "reason": "Défend Aviator/Games (2F) le plus longtemps possible.",
              "mission": "Tiens le 2F."
            },
            {
              "opId": "smoke",
              "tier": "A",
              "roleTag": "Denial",
              "reason": "Bloque l’entrée porte/fenêtre Cuisine.",
              "mission": "Tiens Kitchen."
            },
            {
              "opId": "mute",
              "tier": "A",
              "roleTag": "Anti-Intel",
              "reason": "Coupe les drones au RDC.",
              "mission": "Brouilleurs entrées RDC."
            },
            {
              "opId": "castle",
              "tier": "A",
              "roleTag": "Denial",
              "reason": "Ferme les fenêtres extérieures de Dining/Pantry.",
              "mission": "Castle fenêtres Est."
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
              "id": "v_kd_a1",
              "num": 1,
              "floorId": "2f",
              "kind": "push",
              "x1": 1045,
              "y1": 260,
              "x2": 1190,
              "y2": 315,
              "priority": "essentiel",
              "title": "Prendre Aviator/Games (2F) → verticale",
              "desc": "Ouvre tout le plafond au-dessus de Kitchen et Dining."
            },
            {
              "id": "v_kd_a2",
              "num": 2,
              "floorId": "1f",
              "kind": "plant",
              "x": 1125,
              "y": 325,
              "priority": "essentiel",
              "title": "Plant rapide Kitchen",
              "desc": "Plante sous cover verticale depuis Games."
            }
          ],
          "recommendedOps": [
            {
              "opId": "buck",
              "tier": "S",
              "roleTag": "Vertical",
              "reason": "Ouvre tout le sol de Games/Aviator.",
              "mission": "Prends le 2F et ouvre le sol."
            },
            {
              "opId": "ram",
              "tier": "S",
              "roleTag": "Vertical",
              "reason": "Nettoie Kitchen en 5 secondes depuis en haut.",
              "mission": "BU-GI au-dessus de Kitchen."
            },
            {
              "opId": "osa",
              "tier": "A",
              "roleTag": "Plant",
              "reason": "Couvre l’entrée Pantry/Kitchen.",
              "mission": "Talon-8 à l’entrée Kitchen."
            },
            {
              "opId": "nomad",
              "tier": "A",
              "roleTag": "Anti-Flank",
              "reason": "Bloque Red Stairs.",
              "mission": "Airjabs escaliers."
            },
            {
              "opId": "ying",
              "tier": "A",
              "roleTag": "Entry",
              "reason": "Entre dans Dining.",
              "mission": "Candela Dining."
            }
          ]
        },
        "bombs": [
          {
            "label": "A",
            "x": 1125,
            "y": 330,
            "floorId": "1f"
          },
          {
            "label": "B",
            "x": 1060,
            "y": 290,
            "floorId": "1f"
          }
        ],
        "callouts": [
          {
            "label": "Kitchen",
            "x": 1125,
            "y": 330,
            "floorId": "1f"
          },
          {
            "label": "Dining",
            "x": 1060,
            "y": 290,
            "floorId": "1f"
          },
          {
            "label": "China",
            "x": 1060,
            "y": 225,
            "floorId": "1f"
          },
          {
            "label": "Pantry",
            "x": 1170,
            "y": 275,
            "floorId": "1f"
          }
        ]
      },
      {
        "id": "living-library",
        "rank": 4,
        "tier": "C",
        "name": "RDC · Salon / Bibliothèque",
        "shortName": "Living / Library",
        "primaryFloorId": "1f",
        "summary": "Site de secours au RDC, vulnérable au jeu vertical depuis Master/Trophy (2F).",
        "prepTip": "Fais une rota entre Living et Library et renforce les murs donnant sur le hall.",
        "watchOut": "Le plafond est soft sous Master Bedroom.",
        "defense": {
          "roleWeights": {
            "roamer": 26,
            "anchor": 24,
            "denial": 22
          },
          "items": [
            {
              "id": "v_ll_1",
              "num": 1,
              "floorId": "1f",
              "kind": "renfo",
              "x1": 1034,
              "y1": 456,
              "x2": 1034,
              "y2": 486,
              "priority": "essentiel",
              "title": "Renfo mur Living ↔ Hall",
              "desc": "Coupe la ligne du couloir central.",
              "count": 2
            },
            {
              "id": "v_ll_2",
              "num": 2,
              "floorId": "1f",
              "kind": "rota",
              "x1": 1013,
              "y1": 464,
              "x2": 1013,
              "y2": 486,
              "priority": "essentiel",
              "title": "Rota Living ↔ Library",
              "desc": "Passage rapide entre les deux sites."
            }
          ],
          "recommendedOps": [
            {
              "opId": "azami",
              "tier": "S",
              "roleTag": "Cover",
              "reason": "Crée du cover dans Living/Library.",
              "mission": "Kiba sur les portes."
            },
            {
              "opId": "valkyrie",
              "tier": "S",
              "roleTag": "Roam",
              "reason": "Tiens Master (2F).",
              "mission": "Défends le 2F."
            },
            {
              "opId": "smoke",
              "tier": "A",
              "roleTag": "Denial",
              "reason": "Bloque le plant dans Library.",
              "mission": "Tiens Library."
            },
            {
              "opId": "mute",
              "tier": "A",
              "roleTag": "Anti-Intel",
              "reason": "Brouille les drones.",
              "mission": "Brouilleurs portes."
            },
            {
              "opId": "castle",
              "tier": "A",
              "roleTag": "Denial",
              "reason": "Ferme les portes/fenêtres.",
              "mission": "Castle fenêtres Ouest."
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
              "id": "v_ll_a1",
              "num": 1,
              "floorId": "2f",
              "kind": "push",
              "x1": 980,
              "y1": 430,
              "x2": 1085,
              "y2": 520,
              "priority": "essentiel",
              "title": "Verticale depuis Statuary/Master (2F)",
              "desc": "Ouvre le sol au-dessus de Living et Library."
            },
            {
              "id": "v_ll_a2",
              "num": 2,
              "floorId": "1f",
              "kind": "plant",
              "x": 990,
              "y": 470,
              "priority": "essentiel",
              "title": "Plant rapide Library",
              "desc": "Plante sous couverture verticale."
            }
          ],
          "recommendedOps": [
            {
              "opId": "buck",
              "tier": "S",
              "roleTag": "Vertical",
              "reason": "Ouvre le sol depuis Master (2F).",
              "mission": "Prends Master et ouvre le sol."
            },
            {
              "opId": "osa",
              "tier": "S",
              "roleTag": "Plant",
              "reason": "Pose un bouclier dans Library.",
              "mission": "Couvre le plant."
            },
            {
              "opId": "nomad",
              "tier": "A",
              "roleTag": "Anti-Flank",
              "reason": "Bloque Main Stairs.",
              "mission": "Airjabs escaliers."
            },
            {
              "opId": "ying",
              "tier": "A",
              "roleTag": "Entry",
              "reason": "Entre dans Living.",
              "mission": "Candela Living."
            },
            {
              "opId": "capitao",
              "tier": "A",
              "roleTag": "Plant",
              "reason": "Smoke le plant.",
              "mission": "Flèches smoke."
            }
          ]
        },
        "bombs": [
          {
            "label": "A",
            "x": 985,
            "y": 465,
            "floorId": "1f"
          },
          {
            "label": "B",
            "x": 1065,
            "y": 495,
            "floorId": "1f"
          }
        ],
        "callouts": [
          {
            "label": "Living",
            "x": 985,
            "y": 465,
            "floorId": "1f"
          },
          {
            "label": "Library",
            "x": 1065,
            "y": 495,
            "floorId": "1f"
          },
          {
            "label": "Main Hall",
            "x": 1060,
            "y": 415,
            "floorId": "1f"
          }
        ]
      }
    ]
  },
  "kafe": {
    "mapId": "kafe",
    "sites": [
      {
        "id": "bar-cocktail",
        "rank": 1,
        "tier": "S",
        "name": "2ème étage · Bar / Cocktail Lounge",
        "shortName": "Bar / Cocktail",
        "primaryFloorId": "3f",
        "summary": "Site #1 de Kafe. Ferme le mur de Freezer/Piano, protège Cocktail/Heaven et tiens la verrière (Skylight) avec des Kiba/Wamai.",
        "prepTip": "Renforce les murs de Toilet/New Balcony et Freezer, fais des trous au-dessus du Bar pour contester White Stairs et Red Stairs.",
        "watchOut": "Le Skylight (verrière) au centre et les fenêtres Est de Heaven mettent une énorme pression : ne reste pas sans couverture.",
        "defense": {
          "roleWeights": {
            "anchor": 28,
            "denial": 24,
            "anti_utility": 24,
            "intel": 18
          },
          "items": [
            {
              "id": "k_bc_1",
              "num": 1,
              "floorId": "3f",
              "kind": "renfo",
              "x1": 970,
              "y1": 482,
              "x2": 1000,
              "y2": 482,
              "priority": "essentiel",
              "title": "Renfo mur Freezer ↔ Piano/Cigar",
              "desc": "Empêche de percer depuis Freezer vers Cigar Lounge.",
              "count": 2
            },
            {
              "id": "k_bc_2",
              "num": 2,
              "floorId": "3f",
              "kind": "renfo",
              "x1": 1054,
              "y1": 512,
              "x2": 1054,
              "y2": 560,
              "priority": "essentiel",
              "title": "Renfo mur New Balcony / Toilet (Ouest)",
              "desc": "Protège les anchors derrière le comptoir du Bar.",
              "count": 3
            },
            {
              "id": "k_bc_3",
              "num": 3,
              "floorId": "3f",
              "kind": "renfo",
              "x1": 1054,
              "y1": 540,
              "x2": 1076,
              "y2": 540,
              "priority": "essentiel",
              "title": "Renfo mur Sud Toilet/Bar Back",
              "desc": "Bloque l’angle depuis la montée de Red Stairs.",
              "count": 2
            },
            {
              "id": "k_bc_4",
              "num": 4,
              "floorId": "3f",
              "kind": "renfo",
              "x1": 1120,
              "y1": 462,
              "x2": 1120,
              "y2": 502,
              "priority": "essentiel",
              "title": "Renfo mur Cocktail ↔ Heaven (Balcon Est)",
              "desc": "Coupe la ligne des fenêtres Est (Heaven) vers l’intérieur de Cocktail.",
              "count": 3
            },
            {
              "id": "k_bc_5",
              "num": 5,
              "floorId": "3f",
              "kind": "hatch",
              "x": 1024,
              "y": 469,
              "priority": "recommande",
              "title": "Trappe Red / Cigar (vers 2F)",
              "desc": "Laisse-la fermée ou casse-la uniquement si un roamer joue en dessous.",
              "count": 0
            },
            {
              "id": "k_bc_6",
              "num": 6,
              "floorId": "3f",
              "kind": "hatch",
              "x": 1135,
              "y": 543,
              "priority": "recommande",
              "title": "Trappe Heaven / Red Stairs",
              "desc": "Surveille le drop par la trappe de Red/Heaven.",
              "count": 0
            },
            {
              "id": "k_bc_7",
              "num": 7,
              "floorId": "3f",
              "kind": "gadget",
              "x": 1075,
              "y": 470,
              "icon": "assets/gadget/Azami.webp",
              "priority": "essentiel",
              "title": "Kiba sur le comptoir Bar & Heaven",
              "desc": "Coupe les lignes du Skylight et permet de tenir le comptoir du Bar."
            }
          ],
          "recommendedOps": [
            {
              "opId": "azami",
              "tier": "S",
              "roleTag": "Cover",
              "reason": "Reine de Kafe 3F : ses Kiba coupent le Skylight et la porte Heaven.",
              "mission": "Pose tes Kiba sur le bar et vers Cigar/Heaven."
            },
            {
              "opId": "aruni",
              "tier": "S",
              "roleTag": "Portes Laser",
              "reason": "Surya sur White Stairs, Red Stairs et Heaven épuisent l’attaque.",
              "mission": "Pose tes Surya aux 3 accès principaux du 3F."
            },
            {
              "opId": "wamai",
              "tier": "S",
              "roleTag": "Anti-Grenade",
              "reason": "Protège les anchors derrière le bar contre les frags/flashes du Skylight.",
              "mission": "Colle des Mag-NET sous la verrière et derrière le bar."
            },
            {
              "opId": "smoke",
              "tier": "A",
              "roleTag": "Denial",
              "reason": "Indispensable pour stopper le plant sur White Stairs ou derrière le bar.",
              "mission": "Tiens le bar et garde tes 3 gaz."
            },
            {
              "opId": "kaid",
              "tier": "A",
              "roleTag": "Anti-Breach",
              "reason": "Électrifie les murs de Freezer/Heaven ou les trappes.",
              "mission": "Pose tes griffes sur Freezer et Toilet."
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
              "id": "k_bc_a1",
              "num": 1,
              "floorId": "3f",
              "kind": "push",
              "x1": 1142,
              "y1": 475,
              "x2": 1095,
              "y2": 475,
              "priority": "essentiel",
              "title": "Contrôle Heaven + Fenêtres Est",
              "desc": "Prends le contrôle de Heaven/New Balcony pour couper Cocktail."
            },
            {
              "id": "k_bc_a2",
              "num": 2,
              "floorId": "3f",
              "kind": "breach",
              "x1": 1054,
              "y1": 512,
              "x2": 1054,
              "y2": 560,
              "priority": "recommande",
              "title": "Ouvrir mur Toilet/New Balcony",
              "desc": "Ouvre derrière le bar pour chasser les anchors."
            },
            {
              "id": "k_bc_a3",
              "num": 3,
              "floorId": "3f",
              "kind": "plant",
              "x": 1020,
              "y": 445,
              "priority": "essentiel",
              "title": "Plant rapide côté White Stairs / Bar",
              "desc": "Plante sous couverture du Skylight et d’Osa/Capitão."
            }
          ],
          "recommendedOps": [
            {
              "opId": "osa",
              "tier": "S",
              "roleTag": "Push/Plant",
              "reason": "Excellente sur Heaven, White Stairs et pour planter au Bar.",
              "mission": "Avance avec le bouclier depuis White Stairs ou Heaven."
            },
            {
              "opId": "ace",
              "tier": "S",
              "roleTag": "Hard Breach",
              "reason": "Ouvre les murs de Toilet/Freezer à distance.",
              "mission": "Ouvre les renfos de Cocktail/Freezer."
            },
            {
              "opId": "capitao",
              "tier": "S",
              "roleTag": "Smoke/Feu",
              "reason": "Déloge les anchors derrière le bar depuis le Skylight.",
              "mission": "Feu derrière le bar puis smoke le plant."
            },
            {
              "opId": "nomad",
              "tier": "A",
              "roleTag": "Anti-Flank",
              "reason": "Bloque White Stairs et Red Stairs.",
              "mission": "Airjabs sur les 2 escaliers."
            },
            {
              "opId": "hibana",
              "tier": "A",
              "roleTag": "Trappes/Murs",
              "reason": "Ouvre les trappes ou murs de Freezer depuis le toit.",
              "mission": "Ouvre Heaven / Freezer."
            }
          ]
        },
        "bombs": [
          {
            "label": "A",
            "x": 1075,
            "y": 465,
            "floorId": "3f"
          },
          {
            "label": "B",
            "x": 1135,
            "y": 475,
            "floorId": "3f"
          }
        ],
        "callouts": [
          {
            "label": "Bar",
            "x": 1075,
            "y": 465,
            "floorId": "3f"
          },
          {
            "label": "Cocktail",
            "x": 1135,
            "y": 485,
            "floorId": "3f"
          },
          {
            "label": "Heaven",
            "x": 1142,
            "y": 440,
            "floorId": "3f"
          },
          {
            "label": "Cigar Lounge",
            "x": 985,
            "y": 525,
            "floorId": "3f"
          },
          {
            "label": "Piano",
            "x": 1020,
            "y": 445,
            "floorId": "3f"
          },
          {
            "label": "Freezer",
            "x": 970,
            "y": 455,
            "floorId": "3f"
          },
          {
            "label": "White Stairs",
            "x": 1015,
            "y": 425,
            "floorId": "3f"
          },
          {
            "label": "Red Stairs",
            "x": 1135,
            "y": 560,
            "floorId": "3f"
          }
        ]
      },
      {
        "id": "kitchen-service",
        "rank": 2,
        "tier": "S",
        "name": "RDC · Cuisine / Service",
        "shortName": "Cuisine / Service",
        "primaryFloorId": "1f",
        "summary": "Site très fort au RDC. Le secret est de tenir Bakery/Small Bakery et les 2 murs de Kitchen Cooking.",
        "prepTip": "Renforce les murs de Bakery ↔ Cooking et Small Bakery, puis ouvre une rota entre Cooking et Service.",
        "watchOut": "Le plafond de Kitchen/Bakery est destructible depuis Fireplace/Mining (2F) : garde un roamer au 2F !",
        "defense": {
          "roleWeights": {
            "anchor": 28,
            "denial": 24,
            "anti_breach": 22,
            "roamer": 20
          },
          "items": [
            {
              "id": "k_ks_1",
              "num": 1,
              "floorId": "1f",
              "kind": "renfo",
              "x1": 916,
              "y1": 480,
              "x2": 966,
              "y2": 480,
              "priority": "essentiel",
              "title": "Renfo mur Nord Bakery (Couloir)",
              "desc": "Empêche de tirer depuis le couloir VIP directement dans Bakery.",
              "count": 3
            },
            {
              "id": "k_ks_2",
              "num": 2,
              "floorId": "1f",
              "kind": "renfo",
              "x1": 971,
              "y1": 492,
              "x2": 971,
              "y2": 545,
              "priority": "essentiel",
              "title": "Renfo mur Bakery ↔ Cooking",
              "desc": "Protège les joueurs dans Kitchen Cooking si Bakery tombe.",
              "count": 3
            },
            {
              "id": "k_ks_3",
              "num": 3,
              "floorId": "1f",
              "kind": "rota",
              "x1": 1023,
              "y1": 494,
              "x2": 1023,
              "y2": 536,
              "priority": "essentiel",
              "title": "Rota Cooking ↔ Kitchen Service",
              "desc": "Passage central vital entre les deux cuisines."
            },
            {
              "id": "k_ks_4",
              "num": 4,
              "floorId": "1f",
              "kind": "renfo",
              "x1": 1085,
              "y1": 542,
              "x2": 1085,
              "y2": 570,
              "priority": "essentiel",
              "title": "Renfo mur Est Prep/Small Bakery (Red Stairs)",
              "desc": "Coupe la ligne des escaliers rouges.",
              "count": 2
            },
            {
              "id": "k_ks_5",
              "num": 5,
              "floorId": "1f",
              "kind": "gadget",
              "x": 1045,
              "y": 515,
              "icon": "assets/gadget/Azami.webp",
              "priority": "essentiel",
              "title": "Kiba sur comptoir Service & Bakery",
              "desc": "Coupe les tirs de la porte extérieure Bakery et de Prep."
            },
            {
              "id": "k_ks_6",
              "floorId": "1f",
              "kind": "renfo",
              "count": 2,
              "x1": 1025,
              "y1": 472,
              "x2": 1065,
              "y2": 472,
              "priority": "essentiel",
              "title": "Renfo 2x mur Nord Kitchen (Coat / VIP)",
              "desc": "Complète les 10/10 renfos pour tenir Bakery et Service.",
              "num": 6
            }
          ],
          "recommendedOps": [
            {
              "opId": "azami",
              "tier": "S",
              "roleTag": "Cover",
              "reason": "Permet de tenir Bakery et Kitchen Service en sécurité.",
              "mission": "Pose tes Kiba autour des plans de travail."
            },
            {
              "opId": "smoke",
              "tier": "S",
              "roleTag": "Denial",
              "reason": "Mortel dans les petites pièces de Cuisine.",
              "mission": "Tiens Kitchen Service et gaz Bakery."
            },
            {
              "opId": "mira",
              "tier": "S",
              "roleTag": "Anchor",
              "reason": "Une Mira dans Cooking vers Bakery/Couloir est redoutable.",
              "mission": "Pose ta Mira sur le mur Bakery ou Couloir."
            },
            {
              "opId": "mute",
              "tier": "A",
              "roleTag": "Anti-Intel",
              "reason": "Brouille les drones sur les portes Bakery/Red.",
              "mission": "Pose tes brouilleurs aux portes."
            },
            {
              "opId": "aruni",
              "tier": "A",
              "roleTag": "Portes Laser",
              "reason": "Ralentit le push Bakery et Prep.",
              "mission": "Surya sur les portes de Cuisine."
            }
          ]
        },
        "attack": {
          "roleWeights": {
            "vertical": 28,
            "hard_breach": 25,
            "entry": 24
          },
          "items": [
            {
              "id": "k_ks_a1",
              "num": 1,
              "floorId": "2f",
              "kind": "push",
              "x1": 970,
              "y1": 485,
              "x2": 1085,
              "y2": 550,
              "priority": "essentiel",
              "title": "Contrôle Mining/Fireplace (2F) → verticale",
              "desc": "Ouvre le sol au-dessus de Cooking, Service et Bakery."
            },
            {
              "id": "k_ks_a2",
              "num": 2,
              "floorId": "1f",
              "kind": "breach",
              "x1": 971,
              "y1": 492,
              "x2": 971,
              "y2": 545,
              "priority": "essentiel",
              "title": "Ouvrir Bakery → Cooking",
              "desc": "Brèche directe depuis Bakery dans la cuisine."
            },
            {
              "id": "k_ks_a3",
              "num": 3,
              "floorId": "1f",
              "kind": "plant",
              "x": 995,
              "y": 525,
              "priority": "essentiel",
              "title": "Plant rapide Cooking / Service",
              "desc": "Plante sous couverture verticale ou derrière le four."
            }
          ],
          "recommendedOps": [
            {
              "opId": "buck",
              "tier": "S",
              "roleTag": "Vertical",
              "reason": "Ouvre tout le plafond de Cuisine depuis le 2F.",
              "mission": "Prends Mining/Reading (2F) et ouvre le sol."
            },
            {
              "opId": "thermite",
              "tier": "S",
              "roleTag": "Hard Breach",
              "reason": "Ouvre en grand le mur Bakery → Cooking.",
              "mission": "Ouvre Bakery."
            },
            {
              "opId": "osa",
              "tier": "A",
              "roleTag": "Plant",
              "reason": "Entre et plante devant Small Bakery ou Cooking.",
              "mission": "Talon-8 dans Cuisine."
            },
            {
              "opId": "thatcher",
              "tier": "A",
              "roleTag": "Support",
              "reason": "Nettoie Mute/Kaid sur Bakery.",
              "mission": "EMP mur Bakery."
            },
            {
              "opId": "ying",
              "tier": "A",
              "roleTag": "Entry",
              "reason": "Flash et nettoie Small Bakery.",
              "mission": "Candela Prep/Bakery."
            }
          ]
        },
        "bombs": [
          {
            "label": "A",
            "x": 995,
            "y": 520,
            "floorId": "1f"
          },
          {
            "label": "B",
            "x": 1055,
            "y": 515,
            "floorId": "1f"
          }
        ],
        "callouts": [
          {
            "label": "Cooking",
            "x": 995,
            "y": 520,
            "floorId": "1f"
          },
          {
            "label": "Service",
            "x": 1055,
            "y": 515,
            "floorId": "1f"
          },
          {
            "label": "Bakery",
            "x": 945,
            "y": 525,
            "floorId": "1f"
          },
          {
            "label": "Small Bakery",
            "x": 1065,
            "y": 560,
            "floorId": "1f"
          },
          {
            "label": "Red Stairs",
            "x": 1130,
            "y": 555,
            "floorId": "1f"
          }
        ]
      },
      {
        "id": "reading-fireplace",
        "rank": 3,
        "tier": "A",
        "name": "1er étage · Salon de lecture / Cheminée",
        "shortName": "Reading / Fireplace",
        "primaryFloorId": "2f",
        "summary": "Site au 1er étage qui demande de contrôler Piano/Cocktail au-dessus (3F) pour éviter les drops par trappes.",
        "prepTip": "Renforce les murs de Reading et Pillar, puis garde la trappe Red/Cigar surveillée.",
        "watchOut": "Attention aux 2 trappes du 3F qui tombent directement dans Reading et Pillar/Train !",
        "defense": {
          "roleWeights": {
            "anchor": 25,
            "roamer": 25,
            "denial": 24
          },
          "items": [
            {
              "id": "k_rf_1",
              "num": 1,
              "floorId": "2f",
              "kind": "renfo",
              "x1": 1048,
              "y1": 484,
              "x2": 1094,
              "y2": 484,
              "priority": "essentiel",
              "title": "Renfo mur Nord Fireplace",
              "desc": "Protège le centre contre les tirs depuis Train/White.",
              "count": 3
            },
            {
              "id": "k_rf_2",
              "num": 2,
              "floorId": "2f",
              "kind": "rota",
              "x1": 1042,
              "y1": 534,
              "x2": 1084,
              "y2": 534,
              "priority": "essentiel",
              "title": "Rota Fireplace ↔ Reading Room",
              "desc": "Permet de tourner à couvert entre Reading et Fireplace."
            },
            {
              "id": "k_rf_3",
              "num": 3,
              "floorId": "2f",
              "kind": "renfo",
              "x1": 1106,
              "y1": 526,
              "x2": 1146,
              "y2": 526,
              "priority": "essentiel",
              "title": "Renfo mur Pillar ↔ Red Stairs",
              "desc": "Coupe l’angle depuis Red Stairs.",
              "count": 2
            }
          ],
          "recommendedOps": [
            {
              "opId": "azami",
              "tier": "S",
              "roleTag": "Cover",
              "reason": "Protège les joueurs dans Reading et Pillar.",
              "mission": "Kiba sur les portes Reading."
            },
            {
              "opId": "kaid",
              "tier": "S",
              "roleTag": "Trappes",
              "reason": "Électrifie les trappes au 3F ou les murs de Reading.",
              "mission": "Protège la trappe Cigar/Reading."
            },
            {
              "opId": "smoke",
              "tier": "A",
              "roleTag": "Denial",
              "reason": "Stoppe le plant dans Reading.",
              "mission": "Tiens Reading."
            },
            {
              "opId": "mute",
              "tier": "A",
              "roleTag": "Anti-Intel",
              "reason": "Coupe les drones sur Red/White.",
              "mission": "Brouilleurs escaliers."
            },
            {
              "opId": "valkyrie",
              "tier": "A",
              "roleTag": "Roam",
              "reason": "Défend le 3F le plus longtemps possible.",
              "mission": "Tiens Cocktail/Piano au 3F."
            }
          ]
        },
        "attack": {
          "roleWeights": {
            "vertical": 28,
            "hard_breach": 25,
            "entry": 24
          },
          "items": [
            {
              "id": "k_rf_a1",
              "num": 1,
              "floorId": "3f",
              "kind": "hatch_atk",
              "x": 1024,
              "y": 469,
              "priority": "essentiel",
              "title": "Prendre 3F + ouvrir Trappe Cigar",
              "desc": "Prends Piano/Bar au 3F et ouvre les trappes."
            },
            {
              "id": "k_rf_a2",
              "num": 2,
              "floorId": "2f",
              "kind": "plant",
              "x": 1060,
              "y": 555,
              "priority": "essentiel",
              "title": "Plant rapide Reading Room",
              "desc": "Plante sous couverture verticale depuis le 3F."
            }
          ],
          "recommendedOps": [
            {
              "opId": "hibana",
              "tier": "S",
              "roleTag": "Trappes",
              "reason": "Ouvre les trappes du 3F.",
              "mission": "Ouvre les trappes au-dessus de Reading/Train."
            },
            {
              "opId": "buck",
              "tier": "S",
              "roleTag": "Vertical",
              "reason": "Ouvre le sol du 3F au-dessus de Reading.",
              "mission": "Verticale depuis Cigar/Cocktail."
            },
            {
              "opId": "osa",
              "tier": "A",
              "roleTag": "Plant",
              "reason": "Couvre l’entrée dans Reading.",
              "mission": "Talon-8 dans Reading."
            },
            {
              "opId": "nomad",
              "tier": "A",
              "roleTag": "Anti-Flank",
              "reason": "Bloque White Stairs et Red Stairs.",
              "mission": "Airjabs escaliers."
            },
            {
              "opId": "ying",
              "tier": "A",
              "roleTag": "Entry",
              "reason": "Entre dans Reading.",
              "mission": "Candela Reading."
            }
          ]
        },
        "bombs": [
          {
            "label": "A",
            "x": 1065,
            "y": 555,
            "floorId": "2f"
          },
          {
            "label": "B",
            "x": 1065,
            "y": 505,
            "floorId": "2f"
          }
        ],
        "callouts": [
          {
            "label": "Reading",
            "x": 1065,
            "y": 555,
            "floorId": "2f"
          },
          {
            "label": "Fireplace",
            "x": 1065,
            "y": 505,
            "floorId": "2f"
          },
          {
            "label": "Pillar",
            "x": 1125,
            "y": 495,
            "floorId": "2f"
          },
          {
            "label": "Train",
            "x": 995,
            "y": 495,
            "floorId": "2f"
          }
        ]
      },
      {
        "id": "mining-fireplace",
        "rank": 4,
        "tier": "B",
        "name": "1er étage · Salle minière / Cheminée",
        "shortName": "Mining / Fireplace",
        "primaryFloorId": "2f",
        "summary": "Variante du 1er étage sur le côté Ouest (Mining/Train). Même principe : défends le 3F et tiens Train Museum.",
        "prepTip": "Renforce les murs entre Train et Mining et fais une rota vers Fireplace.",
        "watchOut": "Les fenêtres Ouest de Train/Mining donnent un accès direct en rappel.",
        "defense": {
          "roleWeights": {
            "anchor": 25,
            "roamer": 25,
            "denial": 24
          },
          "items": [
            {
              "id": "k_mf_1",
              "num": 1,
              "floorId": "2f",
              "kind": "renfo",
              "x1": 960,
              "y1": 476,
              "x2": 1024,
              "y2": 476,
              "priority": "essentiel",
              "title": "Renfo mur Nord Train Museum",
              "desc": "Protège les anchors de Train.",
              "count": 3
            },
            {
              "id": "k_mf_2",
              "num": 2,
              "floorId": "2f",
              "kind": "rota",
              "x1": 960,
              "y1": 520,
              "x2": 1024,
              "y2": 520,
              "priority": "essentiel",
              "title": "Rota Train ↔ Mining Room",
              "desc": "Permet de pivoter entre Train et Mining."
            }
          ],
          "recommendedOps": [
            {
              "opId": "azami",
              "tier": "S",
              "roleTag": "Cover",
              "reason": "Coupe les fenêtres Ouest de Mining/Train.",
              "mission": "Kiba sur les fenêtres Ouest."
            },
            {
              "opId": "mute",
              "tier": "S",
              "roleTag": "Anti-Intel",
              "reason": "Brouille White Stairs.",
              "mission": "Brouilleurs White/Train."
            },
            {
              "opId": "smoke",
              "tier": "A",
              "roleTag": "Denial",
              "reason": "Stoppe le plant dans Mining.",
              "mission": "Tiens Mining."
            },
            {
              "opId": "castle",
              "tier": "A",
              "roleTag": "Denial",
              "reason": "Ferme les fenêtres de Train/Mining.",
              "mission": "Castle fenêtres Ouest."
            },
            {
              "opId": "valkyrie",
              "tier": "A",
              "roleTag": "Roam",
              "reason": "Défend Piano/Freezer au 3F.",
              "mission": "Cams au 3F."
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
              "id": "k_mf_a1",
              "num": 1,
              "floorId": "3f",
              "kind": "push",
              "x1": 970,
              "y1": 470,
              "x2": 1025,
              "y2": 550,
              "priority": "essentiel",
              "title": "Verticale depuis Cigar/Piano (3F)",
              "desc": "Prends Cigar au 3F et ouvre le plafond de Train/Mining."
            },
            {
              "id": "k_mf_a2",
              "num": 2,
              "floorId": "2f",
              "kind": "plant",
              "x": 990,
              "y": 545,
              "priority": "essentiel",
              "title": "Plant rapide Mining Room",
              "desc": "Plante sous couverture depuis les fenêtres."
            }
          ],
          "recommendedOps": [
            {
              "opId": "buck",
              "tier": "S",
              "roleTag": "Vertical",
              "reason": "Ouvre le plafond de Mining depuis Cigar (3F).",
              "mission": "Prends Cigar et ouvre le sol."
            },
            {
              "opId": "osa",
              "tier": "S",
              "roleTag": "Plant",
              "reason": "Couvre l’entrée de la fenêtre Mining.",
              "mission": "Talon-8 à la fenêtre Mining."
            },
            {
              "opId": "nomad",
              "tier": "A",
              "roleTag": "Anti-Flank",
              "reason": "Couvre White Stairs.",
              "mission": "Airjabs escaliers."
            },
            {
              "opId": "ying",
              "tier": "A",
              "roleTag": "Entry",
              "reason": "Entre dans Mining.",
              "mission": "Candela Mining."
            },
            {
              "opId": "capitao",
              "tier": "A",
              "roleTag": "Plant",
              "reason": "Smoke le plant.",
              "mission": "Flèches smoke."
            }
          ]
        },
        "bombs": [
          {
            "label": "A",
            "x": 995,
            "y": 545,
            "floorId": "2f"
          },
          {
            "label": "B",
            "x": 1065,
            "y": 505,
            "floorId": "2f"
          }
        ],
        "callouts": [
          {
            "label": "Mining",
            "x": 995,
            "y": 545,
            "floorId": "2f"
          },
          {
            "label": "Fireplace",
            "x": 1065,
            "y": 505,
            "floorId": "2f"
          },
          {
            "label": "Train",
            "x": 995,
            "y": 485,
            "floorId": "2f"
          },
          {
            "label": "White Stairs",
            "x": 1015,
            "y": 430,
            "floorId": "2f"
          }
        ]
      }
    ]
  },
  "kanal": {
    "mapId": "kanal",
    "sites": [
      {
        "id": "server-radar",
        "rank": 1,
        "tier": "S",
        "name": "2ème étage · Serveurs / Radar",
        "shortName": "Serveurs / Radar",
        "primaryFloorId": "3f",
        "summary": "Site #1 de Kanal. Le mur extérieur Est de Radar (face au toit/balcon) et la passerelle vers Server sont les points vitaux.",
        "prepTip": "Bandit/Kaid sur les murs de Radar Est et Sud, fais la rota Server ↔ Control/Radar et surveille Red Stairs.",
        "watchOut": "Le rappel sur les fenêtres de Radar et la brèche depuis le toit Est mettent une grosse pression : reste à couvert.",
        "defense": {
          "roleWeights": {
            "anti_breach": 28,
            "anchor": 26,
            "denial": 24,
            "intel": 18
          },
          "items": [
            {
              "id": "ka_sr_1",
              "num": 1,
              "floorId": "3f",
              "kind": "renfo",
              "x1": 1165,
              "y1": 422,
              "x2": 1165,
              "y2": 450,
              "priority": "essentiel",
              "title": "Renfo mur extérieur Est Radar",
              "desc": "MUR CLÉ : À renforcer + Bandit/Kaid pour bloquer l’ouverture depuis le toit Est.",
              "count": 2
            },
            {
              "id": "ka_sr_2",
              "num": 2,
              "floorId": "3f",
              "kind": "renfo",
              "x1": 1130,
              "y1": 501,
              "x2": 1165,
              "y2": 501,
              "priority": "essentiel",
              "title": "Renfo mur Sud Radar (Red Stairs)",
              "desc": "Protège les anchors de Radar contre une montée rapide par Red Stairs.",
              "count": 3
            },
            {
              "id": "ka_sr_3",
              "num": 3,
              "floorId": "3f",
              "kind": "rota",
              "x1": 1099,
              "y1": 452,
              "x2": 1099,
              "y2": 478,
              "priority": "essentiel",
              "title": "Rota Server / Control ↔ Radar",
              "desc": "Permet de tourner à couvert entre Radar et la salle Server."
            },
            {
              "id": "ka_sr_4",
              "num": 4,
              "floorId": "3f",
              "kind": "renfo",
              "x1": 1046,
              "y1": 450,
              "x2": 1090,
              "y2": 450,
              "priority": "essentiel",
              "title": "Renfo mur Server ↔ Hallway",
              "desc": "Sécurise l’intérieur de Server.",
              "count": 3
            },
            {
              "id": "ka_sr_5",
              "num": 5,
              "floorId": "3f",
              "kind": "renfo",
              "x1": 1048,
              "y1": 536,
              "x2": 1074,
              "y2": 536,
              "priority": "recommande",
              "title": "Renfo mur Printer (Skybridge)",
              "desc": "Coupe l’ouverture depuis la passerelle bleue.",
              "count": 2
            },
            {
              "id": "ka_sr_6",
              "num": 6,
              "floorId": "3f",
              "kind": "hatch",
              "x": 1064,
              "y": 427,
              "priority": "recommande",
              "title": "Trappe Server (vers Map Room 2F)",
              "desc": "Laisse-la ou ouvre-la pour C4/flank en dessous.",
              "count": 0
            },
            {
              "id": "ka_sr_7",
              "num": 7,
              "floorId": "3f",
              "kind": "hatch",
              "x": 1143,
              "y": 427,
              "priority": "recommande",
              "title": "Trappe Radar (vers Map Room 2F)",
              "desc": "Point de repli rapide en fin de round.",
              "count": 0
            },
            {
              "id": "ka_sr_8",
              "num": 8,
              "floorId": "3f",
              "kind": "gadget",
              "x": 1145,
              "y": 440,
              "icon": "assets/gadget/Kaid.webp",
              "priority": "essentiel",
              "title": "Kaid / Bandit sur murs Radar",
              "desc": "Électrifie le mur Est de Radar et le mur Printer."
            }
          ],
          "recommendedOps": [
            {
              "opId": "kaid",
              "tier": "S",
              "roleTag": "Anti-Breach",
              "reason": "Électrifie les murs de Radar et Printer facilement.",
              "mission": "Pose tes griffes sur Radar Est et Printer."
            },
            {
              "opId": "bandit",
              "tier": "S",
              "roleTag": "Bandit-Trick",
              "reason": "Peut trick le mur extérieur Est de Radar ou Printer.",
              "mission": "Colle le mur Radar Est."
            },
            {
              "opId": "azami",
              "tier": "S",
              "roleTag": "Cover",
              "reason": "Kiba sur les portes de Red Stairs et les fenêtres Radar.",
              "mission": "Coupe l’angle des fenêtres de Radar."
            },
            {
              "opId": "mute",
              "tier": "A",
              "roleTag": "Anti-Intel",
              "reason": "Bloque les drones venant du Skybridge et Red Stairs.",
              "mission": "Brouilleurs sur les escaliers et portes."
            },
            {
              "opId": "smoke",
              "tier": "A",
              "roleTag": "Denial",
              "reason": "Arrête le plant derrière le rack de Server ou dans Radar.",
              "mission": "Tiens Server/Radar."
            }
          ]
        },
        "attack": {
          "roleWeights": {
            "hard_breach": 30,
            "anti_gadget": 26,
            "flank_watch": 20,
            "plant": 22
          },
          "items": [
            {
              "id": "ka_sr_a1",
              "num": 1,
              "floorId": "3f",
              "kind": "breach",
              "x1": 1165,
              "y1": 422,
              "x2": 1165,
              "y2": 450,
              "priority": "essentiel",
              "title": "Ouvrir mur Est Radar",
              "desc": "EMP/Kali + Thermite/Ace depuis le toit Est."
            },
            {
              "id": "ka_sr_a2",
              "num": 2,
              "floorId": "3f",
              "kind": "breach",
              "x1": 1048,
              "y1": 536,
              "x2": 1074,
              "y2": 536,
              "priority": "recommande",
              "title": "Ouvrir mur Printer / Skybridge",
              "desc": "Pression depuis le bâtiment Ouest/passerelle."
            },
            {
              "id": "ka_sr_a3",
              "num": 3,
              "floorId": "3f",
              "kind": "plant",
              "x": 1140,
              "y": 465,
              "priority": "essentiel",
              "title": "Plant rapide Radar devant brèche",
              "desc": "Plante sous couverture d’Osa ou smoke depuis le toit."
            }
          ],
          "recommendedOps": [
            {
              "opId": "thermite",
              "tier": "S",
              "roleTag": "Hard Breach",
              "reason": "Ouvre les murs clés de Radar et Printer.",
              "mission": "Ouvre Radar Est."
            },
            {
              "opId": "thatcher",
              "tier": "S",
              "roleTag": "Support",
              "reason": "Nettoie Kaid/Bandit sur Radar et Printer.",
              "mission": "EMP sur Radar."
            },
            {
              "opId": "osa",
              "tier": "S",
              "roleTag": "Plant",
              "reason": "Pose un bouclier dans l’ouverture de Radar pour planter safe.",
              "mission": "Entre avec le Talon-8 dans Radar."
            },
            {
              "opId": "ace",
              "tier": "A",
              "roleTag": "Hard Breach",
              "reason": "Ouvre Radar et Server à distance.",
              "mission": "Ouvre Printer / Server."
            },
            {
              "opId": "nomad",
              "tier": "A",
              "roleTag": "Anti-Flank",
              "reason": "Bloque Red Stairs et Skybridge.",
              "mission": "Airjabs sur Red Stairs."
            }
          ]
        },
        "bombs": [
          {
            "label": "A",
            "x": 1070,
            "y": 465,
            "floorId": "3f"
          },
          {
            "label": "B",
            "x": 1135,
            "y": 465,
            "floorId": "3f"
          }
        ],
        "callouts": [
          {
            "label": "Server",
            "x": 1070,
            "y": 465,
            "floorId": "3f"
          },
          {
            "label": "Radar",
            "x": 1135,
            "y": 465,
            "floorId": "3f"
          },
          {
            "label": "Printer",
            "x": 1055,
            "y": 515,
            "floorId": "3f"
          },
          {
            "label": "Skybridge",
            "x": 965,
            "y": 510,
            "floorId": "3f"
          },
          {
            "label": "Red Stairs",
            "x": 1140,
            "y": 530,
            "floorId": "3f"
          }
        ]
      },
      {
        "id": "kayaks-supply",
        "rank": 2,
        "tier": "A",
        "name": "Sous-sol / RDC · Kayaks / Réserve (Supply)",
        "shortName": "Kayaks / Supply",
        "primaryFloorId": "1f",
        "summary": "Site solide en bas du bâtiment. Défends bien les murs entre Supply et Diving ainsi que l’accès par Trench/Kayaks.",
        "prepTip": "Renforce les murs de Supply ↔ Couloir, fais une rota dans Supply et surveille le plafond depuis Map/Lounge (2F).",
        "watchOut": "Le plafond au-dessus de Kayaks et Supply peut être ouvert par le 2F (Map Room / Coast Guard).",
        "defense": {
          "roleWeights": {
            "anchor": 26,
            "anti_breach": 24,
            "denial": 24,
            "roamer": 20
          },
          "items": [
            {
              "id": "ka_ks_1",
              "num": 1,
              "floorId": "1f",
              "kind": "renfo",
              "x1": 888,
              "y1": 462,
              "x2": 904,
              "y2": 462,
              "priority": "essentiel",
              "title": "Renfo mur Nord Supply (Couloir)",
              "desc": "Coupe la ligne venant du couloir Nord.",
              "count": 3
            },
            {
              "id": "ka_ks_2",
              "num": 2,
              "floorId": "1f",
              "kind": "rota",
              "x1": 886,
              "y1": 510,
              "x2": 902,
              "y2": 510,
              "priority": "essentiel",
              "title": "Rota Supply ↔ Diving / Lower",
              "desc": "Permet de pivoter à couvert."
            },
            {
              "id": "ka_ks_3",
              "num": 3,
              "floorId": "1f",
              "kind": "renfo",
              "x1": 908,
              "y1": 516,
              "x2": 908,
              "y2": 540,
              "priority": "essentiel",
              "title": "Renfo mur Est Supply (Hallway)",
              "desc": "Protège les anchors de Supply depuis la passerelle.",
              "count": 3
            },
            {
              "id": "ka_ks_4",
              "num": 4,
              "floorId": "1f",
              "kind": "gadget",
              "x": 1055,
              "y": 465,
              "icon": "assets/gadget/Azami.webp",
              "priority": "essentiel",
              "title": "Kiba sur les Kayaks & Trench",
              "desc": "Coupe les angles depuis la porte Trench et l’extérieur."
            },
            {
              "id": "ka_ks_5",
              "floorId": "1f",
              "kind": "renfo",
              "count": 4,
              "x1": 1096,
              "y1": 446,
              "x2": 1126,
              "y2": 446,
              "priority": "essentiel",
              "title": "Renfo 4x murs Trench / Est Kayaks",
              "desc": "Complète les 10/10 renfos contre les ouvertures Trench et Diving.",
              "num": 5
            }
          ],
          "recommendedOps": [
            {
              "opId": "kaid",
              "tier": "S",
              "roleTag": "Anti-Breach",
              "reason": "Électrifie les murs extérieurs de Kayaks/Trench et Supply.",
              "mission": "Griffe sur Trench/Supply."
            },
            {
              "opId": "azami",
              "tier": "S",
              "roleTag": "Cover",
              "reason": "Permet de tenir Kayaks même sous pression verticale.",
              "mission": "Pose tes Kiba autour du kayak."
            },
            {
              "opId": "mute",
              "tier": "A",
              "roleTag": "Anti-Intel",
              "reason": "Coupe l’info dans les couloirs du bas.",
              "mission": "Brouilleurs aux entrées."
            },
            {
              "opId": "smoke",
              "tier": "A",
              "roleTag": "Denial",
              "reason": "Bloque le plant dans Supply/Kayaks.",
              "mission": "Tiens Kayaks/Supply."
            },
            {
              "opId": "valkyrie",
              "tier": "A",
              "roleTag": "Roam",
              "reason": "Défend Map Room au-dessus.",
              "mission": "Ralentis la verticale au 2F."
            }
          ]
        },
        "attack": {
          "roleWeights": {
            "vertical": 28,
            "hard_breach": 25,
            "entry": 22
          },
          "items": [
            {
              "id": "ka_ks_a1",
              "num": 1,
              "floorId": "2f",
              "kind": "push",
              "x1": 1045,
              "y1": 425,
              "x2": 1135,
              "y2": 495,
              "priority": "essentiel",
              "title": "Verticale depuis Map Room (2F)",
              "desc": "Ouvre le plafond au-dessus de Kayaks."
            },
            {
              "id": "ka_ks_a2",
              "num": 2,
              "floorId": "1f",
              "kind": "plant",
              "x": 1065,
              "y": 470,
              "priority": "essentiel",
              "title": "Plant rapide dans Kayaks",
              "desc": "Plante sous couverture verticale ou Trench."
            }
          ],
          "recommendedOps": [
            {
              "opId": "buck",
              "tier": "S",
              "roleTag": "Vertical",
              "reason": "Ouvre le sol de Map Room au-dessus de Kayaks.",
              "mission": "Prends Map Room et ouvre le sol."
            },
            {
              "opId": "thermite",
              "tier": "S",
              "roleTag": "Hard Breach",
              "reason": "Ouvre Trench/Supply.",
              "mission": "Ouvre Supply."
            },
            {
              "opId": "osa",
              "tier": "A",
              "roleTag": "Plant",
              "reason": "Entre dans Kayaks avec son bouclier.",
              "mission": "Talon-8 dans Kayaks."
            },
            {
              "opId": "thatcher",
              "tier": "A",
              "roleTag": "Support",
              "reason": "Enlève Kaid sur Trench/Supply.",
              "mission": "EMP mur Supply."
            },
            {
              "opId": "nomad",
              "tier": "A",
              "roleTag": "Anti-Flank",
              "reason": "Couvre les escaliers.",
              "mission": "Airjabs escaliers."
            }
          ]
        },
        "bombs": [
          {
            "label": "A",
            "x": 1060,
            "y": 465,
            "floorId": "1f"
          },
          {
            "label": "B",
            "x": 880,
            "y": 485,
            "floorId": "1f"
          }
        ],
        "callouts": [
          {
            "label": "Kayaks",
            "x": 1060,
            "y": 465,
            "floorId": "1f"
          },
          {
            "label": "Supply",
            "x": 880,
            "y": 485,
            "floorId": "1f"
          },
          {
            "label": "Trench",
            "x": 1110,
            "y": 465,
            "floorId": "1f"
          },
          {
            "label": "Diving",
            "x": 930,
            "y": 515,
            "floorId": "1f"
          }
        ]
      },
      {
        "id": "security-map",
        "rank": 3,
        "tier": "B",
        "name": "1er étage · Sécurité / Cartes (Map Room)",
        "shortName": "Sécurité / Map",
        "primaryFloorId": "2f",
        "summary": "Site sur l’aile Est au 2F (juste sous Radar/Server). Protège la porte/fenêtre de Map Room et les deux passerelles.",
        "prepTip": "Renforce le mur Security ↔ Map Room côté haut et fais une rota ; tiens Radar au 3F.",
        "watchOut": "Les 2 trappes de Radar/Server (3F) tombent directement dans Map Room et Security !",
        "defense": {
          "roleWeights": {
            "anchor": 25,
            "roamer": 25,
            "denial": 24
          },
          "items": [
            {
              "id": "ka_sm_1",
              "num": 1,
              "floorId": "2f",
              "kind": "rota",
              "x1": 1040,
              "y1": 471,
              "x2": 1066,
              "y2": 471,
              "priority": "essentiel",
              "title": "Rota Map Room ↔ Security",
              "desc": "Permet de circuler entre les deux sites."
            },
            {
              "id": "ka_sm_2",
              "num": 2,
              "floorId": "2f",
              "kind": "renfo",
              "x1": 1134,
              "y1": 472,
              "x2": 1134,
              "y2": 498,
              "priority": "essentiel",
              "title": "Renfo mur Est Security (Red Stairs)",
              "desc": "Coupe la ligne des escaliers rouges.",
              "count": 3
            },
            {
              "id": "ka_sm_3",
              "num": 3,
              "floorId": "3f",
              "kind": "hatch",
              "x": 1064,
              "y": 427,
              "priority": "essentiel",
              "title": "Trappe Server (au 3F)",
              "desc": "À renforcer absolument pour éviter un drop direct dans Map Room !",
              "count": 1
            }
          ],
          "recommendedOps": [
            {
              "opId": "kaid",
              "tier": "S",
              "roleTag": "Trappes",
              "reason": "Électrifie les trappes au 3F.",
              "mission": "Renfo + Kaid sur les trappes 3F."
            },
            {
              "opId": "azami",
              "tier": "S",
              "roleTag": "Cover",
              "reason": "Coupe les angles dans Map Room et Security.",
              "mission": "Kiba sur les portes Map Room."
            },
            {
              "opId": "mute",
              "tier": "A",
              "roleTag": "Anti-Intel",
              "reason": "Brouille Skybridge et Red Stairs.",
              "mission": "Brouilleurs passerelles."
            },
            {
              "opId": "smoke",
              "tier": "A",
              "roleTag": "Denial",
              "reason": "Bloque le plant dans Map Room.",
              "mission": "Tiens Map Room."
            },
            {
              "opId": "valkyrie",
              "tier": "A",
              "roleTag": "Roam",
              "reason": "Défend le 3F au-dessus de Map.",
              "mission": "Tiens Radar/Server."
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
              "id": "ka_sm_a1",
              "num": 1,
              "floorId": "3f",
              "kind": "hatch_atk",
              "x": 1064,
              "y": 427,
              "priority": "essentiel",
              "title": "Ouvrir Trappe Server (3F)",
              "desc": "Prends Server au 3F et ouvre la trappe au-dessus de Map Room."
            },
            {
              "id": "ka_sm_a2",
              "num": 2,
              "floorId": "2f",
              "kind": "plant",
              "x": 1085,
              "y": 465,
              "priority": "essentiel",
              "title": "Plant rapide Map Room",
              "desc": "Plante sous couverture du 3F."
            }
          ],
          "recommendedOps": [
            {
              "opId": "hibana",
              "tier": "S",
              "roleTag": "Trappes",
              "reason": "Ouvre les trappes du 3F.",
              "mission": "Ouvre les trappes Server et Radar."
            },
            {
              "opId": "buck",
              "tier": "S",
              "roleTag": "Vertical",
              "reason": "Ouvre tout le sol du 3F.",
              "mission": "Verticale depuis Radar/Server."
            },
            {
              "opId": "osa",
              "tier": "A",
              "roleTag": "Plant",
              "reason": "Pose un bouclier dans Map Room.",
              "mission": "Couvre le plant."
            },
            {
              "opId": "nomad",
              "tier": "A",
              "roleTag": "Anti-Flank",
              "reason": "Bloque Red Stairs.",
              "mission": "Airjab Red Stairs."
            },
            {
              "opId": "ying",
              "tier": "A",
              "roleTag": "Entry",
              "reason": "Flash Security et entre.",
              "mission": "Candela Security."
            }
          ]
        },
        "bombs": [
          {
            "label": "A",
            "x": 1110,
            "y": 485,
            "floorId": "2f"
          },
          {
            "label": "B",
            "x": 1055,
            "y": 455,
            "floorId": "2f"
          }
        ],
        "callouts": [
          {
            "label": "Security",
            "x": 1110,
            "y": 485,
            "floorId": "2f"
          },
          {
            "label": "Map Room",
            "x": 1055,
            "y": 455,
            "floorId": "2f"
          },
          {
            "label": "Red Stairs",
            "x": 1140,
            "y": 525,
            "floorId": "2f"
          }
        ]
      },
      {
        "id": "coastguard-lounge",
        "rank": 4,
        "tier": "B",
        "name": "1er étage · Garde-côtes / Salon (Coast Guard)",
        "shortName": "Coast Guard / Lounge",
        "primaryFloorId": "2f",
        "summary": "Site du bâtiment Ouest au 2F. Garde le contrôle des deux passerelles (Skybridge) pour éviter d’être enfermé.",
        "prepTip": "Renforce les murs de Coast Guard face au couloir et fais la rota avec Lounge.",
        "watchOut": "Le rappel sur les fenêtres Ouest de Lounge et Coast Guard est très courant.",
        "defense": {
          "roleWeights": {
            "anchor": 26,
            "denial": 24,
            "anti_utility": 22
          },
          "items": [
            {
              "id": "ka_cl_1",
              "num": 1,
              "floorId": "2f",
              "kind": "renfo",
              "x1": 893,
              "y1": 408,
              "x2": 893,
              "y2": 458,
              "priority": "essentiel",
              "title": "Renfo mur Coast Guard ↔ Couloir",
              "desc": "Bloque la poussée venant de l’escalier Nord-Ouest.",
              "count": 3
            },
            {
              "id": "ka_cl_2",
              "num": 2,
              "floorId": "2f",
              "kind": "rota",
              "x1": 908,
              "y1": 488,
              "x2": 908,
              "y2": 530,
              "priority": "essentiel",
              "title": "Rota Lounge ↔ Couloir / Model",
              "desc": "Permet de tourner vers les passerelles."
            },
            {
              "id": "ka_cl_3",
              "num": 3,
              "floorId": "2f",
              "kind": "hatch",
              "x": 857,
              "y": 523,
              "priority": "recommande",
              "title": "Trappe Lounge (vers Supply)",
              "desc": "Sers-t’en pour drop en rotation.",
              "count": 1
            }
          ],
          "recommendedOps": [
            {
              "opId": "azami",
              "tier": "S",
              "roleTag": "Cover",
              "reason": "Coupe les fenêtres Ouest de Lounge.",
              "mission": "Kiba devant les fenêtres."
            },
            {
              "opId": "mute",
              "tier": "S",
              "roleTag": "Anti-Intel",
              "reason": "Brouille tout le bâtiment Ouest.",
              "mission": "Brouilleurs escaliers/portes."
            },
            {
              "opId": "smoke",
              "tier": "A",
              "roleTag": "Denial",
              "reason": "Arrête le plant dans Lounge.",
              "mission": "Tiens Lounge."
            },
            {
              "opId": "castle",
              "tier": "A",
              "roleTag": "Denial",
              "reason": "Ferme les fenêtres de Lounge/Coast Guard.",
              "mission": "Castle fenêtres Ouest."
            },
            {
              "opId": "aruni",
              "tier": "A",
              "roleTag": "Portes Laser",
              "reason": "Surya sur les passerelles.",
              "mission": "Surya sur Skybridge."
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
              "id": "ka_cl_a1",
              "num": 1,
              "floorId": "2f",
              "kind": "breach",
              "x1": 893,
              "y1": 408,
              "x2": 893,
              "y2": 458,
              "priority": "essentiel",
              "title": "Ouvrir mur Couloir → Coast Guard",
              "desc": "Prends le bâtiment Ouest et ouvre Coast Guard."
            },
            {
              "id": "ka_cl_a2",
              "num": 2,
              "floorId": "2f",
              "kind": "plant",
              "x": 870,
              "y": 510,
              "priority": "essentiel",
              "title": "Plant rapide Lounge",
              "desc": "Plante sous couverture des fenêtres Ouest."
            }
          ],
          "recommendedOps": [
            {
              "opId": "osa",
              "tier": "S",
              "roleTag": "Plant",
              "reason": "Rentre par les fenêtres Ouest et plante.",
              "mission": "Talon-8 dans Lounge."
            },
            {
              "opId": "ace",
              "tier": "S",
              "roleTag": "Hard Breach",
              "reason": "Ouvre les murs de Coast Guard à distance.",
              "mission": "Ouvre Coast Guard."
            },
            {
              "opId": "nomad",
              "tier": "A",
              "roleTag": "Anti-Flank",
              "reason": "Bloque les 2 passerelles.",
              "mission": "Airjabs sur Skybridge."
            },
            {
              "opId": "ying",
              "tier": "A",
              "roleTag": "Entry",
              "reason": "Flash Coast Guard et entre.",
              "mission": "Candela Coast Guard."
            },
            {
              "opId": "capitao",
              "tier": "A",
              "roleTag": "Plant",
              "reason": "Smoke le plant.",
              "mission": "Flèches smoke."
            }
          ]
        },
        "bombs": [
          {
            "label": "A",
            "x": 870,
            "y": 430,
            "floorId": "2f"
          },
          {
            "label": "B",
            "x": 870,
            "y": 515,
            "floorId": "2f"
          }
        ],
        "callouts": [
          {
            "label": "Coast Guard",
            "x": 870,
            "y": 430,
            "floorId": "2f"
          },
          {
            "label": "Lounge",
            "x": 870,
            "y": 515,
            "floorId": "2f"
          },
          {
            "label": "Skybridge",
            "x": 965,
            "y": 505,
            "floorId": "2f"
          }
        ]
      }
    ]
  },
  "coastline": {
    "mapId": "coastline",
    "sites": [
      {
        "id": "hookah-billiards",
        "rank": 1,
        "tier": "S",
        "name": "1er étage · Chicha / Billard (Hookah)",
        "shortName": "Hookah / Billard",
        "primaryFloorId": "2f",
        "summary": "Le site #1 de Coastline. Tout se joue sur le contrôle du balcon Hookah, de Cool Vibes Stairs et de Vase/Aqua.",
        "prepTip": "Renforce les murs entre Hookah et Cool Vibes / Corridor, fais une rota Hookah ↔ Billiards et pose un bouclier/Azami face à la porte Hookah.",
        "watchOut": "Le rappel sur le balcon Hookah et les tirs depuis Ruines (toit) vers Aqua/Billard sont très dangereux.",
        "defense": {
          "roleWeights": {
            "anchor": 26,
            "denial": 24,
            "anti_utility": 24,
            "roamer": 20
          },
          "items": [
            {
              "id": "co2_hb_1",
              "num": 1,
              "floorId": "2f",
              "kind": "renfo",
              "x1": 726,
              "y1": 382,
              "x2": 742,
              "y2": 382,
              "priority": "essentiel",
              "title": "Renfo mur Sud Hookah (Couloir)",
              "desc": "Coupe la ligne du couloir central.",
              "count": 2
            },
            {
              "id": "co2_hb_2",
              "num": 2,
              "floorId": "2f",
              "kind": "renfo",
              "x1": 808,
              "y1": 382,
              "x2": 824,
              "y2": 382,
              "priority": "essentiel",
              "title": "Renfo mur Sud Hookah (Cool Vibes)",
              "desc": "Protège les joueurs dans Hookah contre la montée Cool Vibes.",
              "count": 2
            },
            {
              "id": "co2_hb_3",
              "num": 3,
              "floorId": "2f",
              "kind": "rota",
              "x1": 854,
              "y1": 310,
              "x2": 854,
              "y2": 372,
              "priority": "essentiel",
              "title": "Rota Hookah ↔ Billiards",
              "desc": "Rota obligatoire pour passer de Hookah à Billiards à couvert."
            },
            {
              "id": "co2_hb_4",
              "num": 4,
              "floorId": "2f",
              "kind": "renfo",
              "x1": 958,
              "y1": 252,
              "x2": 958,
              "y2": 294,
              "priority": "essentiel",
              "title": "Renfo mur Nord Billiards (Bathroom)",
              "desc": "Empêche de pousser depuis les toilettes/balcon Nord dans Billiards.",
              "count": 2
            },
            {
              "id": "co2_hb_5",
              "num": 5,
              "floorId": "2f",
              "kind": "hatch",
              "x": 915,
              "y": 396,
              "priority": "recommande",
              "title": "Trappe Vase / Hall (descente Cuisine)",
              "desc": "Garde-la ouverte pour C4 par en dessous ou rotate.",
              "count": 0
            },
            {
              "id": "co2_hb_6",
              "num": 6,
              "floorId": "2f",
              "kind": "gadget",
              "x": 760,
              "y": 315,
              "icon": "assets/gadget/Azami.webp",
              "priority": "essentiel",
              "title": "Kiba sur la porte Balcon Hookah",
              "desc": "Empêche le plant rapide juste à l’entrée de Hookah."
            },
            {
              "id": "co2_hb_7",
              "floorId": "2f",
              "kind": "renfo",
              "count": 2,
              "x1": 905,
              "y1": 440,
              "x2": 965,
              "y2": 440,
              "priority": "essentiel",
              "title": "Renfo 2x mur Billiards <-> Aqua Bar",
              "desc": "Protège Billiards contre les tirs depuis Ruines / Aqua.",
              "num": 7
            },
            {
              "id": "co2_hb_8",
              "floorId": "2f",
              "kind": "renfo",
              "count": 2,
              "x1": 695,
              "y1": 310,
              "x2": 695,
              "y2": 375,
              "priority": "recommande",
              "title": "Renfo 2x mur Penthouse / Couloir <-> Hookah",
              "desc": "Complète les 10/10 renfos et évite les wallbangs depuis le couloir VIP.",
              "num": 8
            }
          ],
          "recommendedOps": [
            {
              "opId": "mute",
              "tier": "S",
              "roleTag": "Anti-Intel",
              "reason": "Brouille les drones sur Cool Vibes et les balcons.",
              "mission": "Pose tes brouilleurs dans Hookah et Cool Vibes."
            },
            {
              "opId": "azami",
              "tier": "S",
              "roleTag": "Cover",
              "reason": "Indispensable sur Coastline pour bloquer les fenêtres et portes.",
              "mission": "Kiba sur la porte du balcon Hookah et Aqua."
            },
            {
              "opId": "smoke",
              "tier": "S",
              "roleTag": "Denial",
              "reason": "Stoppe le plant classique dans Hookah ou derrière le bar.",
              "mission": "Joue Cool Vibes/Billiards et gaz l’entrée Hookah."
            },
            {
              "opId": "valkyrie",
              "tier": "A",
              "roleTag": "Intel/C4",
              "reason": "Cams extérieures sur Ruines/Balcon + C4 par en dessous depuis Cuisine.",
              "mission": "Cam balcon + joue sous Hookah si besoin."
            },
            {
              "opId": "thunderbird",
              "tier": "A",
              "roleTag": "Soin/Flex",
              "reason": "Stations Kóna dans Billiards/Vase pour tenir les duels.",
              "mission": "Pose tes Kóna dans Billiards."
            }
          ]
        },
        "attack": {
          "roleWeights": {
            "entry": 26,
            "plant": 26,
            "flank_watch": 24
          },
          "items": [
            {
              "id": "co2_hb_a1",
              "num": 1,
              "floorId": "2f",
              "kind": "push",
              "x1": 785,
              "y1": 215,
              "x2": 785,
              "y2": 310,
              "priority": "essentiel",
              "title": "Push Balcon Hookah + Cool Vibes",
              "desc": "Un joueur sur le balcon Hookah, un autre sur Ruines pour couper Vase/Billiards."
            },
            {
              "id": "co2_hb_a2",
              "num": 2,
              "floorId": "2f",
              "kind": "gadget",
              "x": 895,
              "y": 425,
              "icon": "assets/gadget/Nomad.webp",
              "priority": "essentiel",
              "title": "Airjab Aqua / Cool Vibes",
              "desc": "Coupe les retours par les escaliers et Aqua."
            },
            {
              "id": "co2_hb_a3",
              "num": 3,
              "floorId": "2f",
              "kind": "plant",
              "x": 765,
              "y": 275,
              "priority": "essentiel",
              "title": "Plant défaut balcon Hookah",
              "desc": "Plante juste derrière le comptoir/porte sous couverture d’Osa ou Capitão."
            }
          ],
          "recommendedOps": [
            {
              "opId": "osa",
              "tier": "S",
              "roleTag": "Plant",
              "reason": "La meilleure sur Hookah pour poser un bouclier et planter devant le balcon.",
              "mission": "Pose ton Talon-8 à la porte Hookah et plante."
            },
            {
              "opId": "nomad",
              "tier": "S",
              "roleTag": "Anti-Flank",
              "reason": "Verrouille Cool Vibes et Aqua/Hall.",
              "mission": "Airjabs sur Cool Vibes et couloir Vase."
            },
            {
              "opId": "capitao",
              "tier": "S",
              "roleTag": "Smoke/Feu",
              "reason": "Brûle le joueur derrière le bar Hookah et smoke le plant.",
              "mission": "Feu derrière le bar puis smoke."
            },
            {
              "opId": "buck",
              "tier": "A",
              "roleTag": "Below",
              "reason": "Chasse les anchors de Hookah/Billiards depuis Cuisine (1F).",
              "mission": "Passe par Cuisine/Sunrise et tire par en dessous."
            },
            {
              "opId": "ying",
              "tier": "A",
              "roleTag": "Entry",
              "reason": "Candela Hookah pour forcer l’entrée.",
              "mission": "Flash Hookah et pousse."
            }
          ]
        },
        "bombs": [
          {
            "label": "A",
            "x": 785,
            "y": 315,
            "floorId": "2f"
          },
          {
            "label": "B",
            "x": 945,
            "y": 345,
            "floorId": "2f"
          }
        ],
        "callouts": [
          {
            "label": "Hookah",
            "x": 785,
            "y": 280,
            "floorId": "2f"
          },
          {
            "label": "Billiards",
            "x": 945,
            "y": 345,
            "floorId": "2f"
          },
          {
            "label": "Cool Vibes",
            "x": 825,
            "y": 410,
            "floorId": "2f"
          },
          {
            "label": "Vase / Hall",
            "x": 875,
            "y": 495,
            "floorId": "2f"
          },
          {
            "label": "Aqua Bar",
            "x": 945,
            "y": 515,
            "floorId": "2f"
          },
          {
            "label": "Balcon Hookah",
            "x": 785,
            "y": 205,
            "floorId": "2f"
          }
        ]
      },
      {
        "id": "kitchen-service",
        "rank": 2,
        "tier": "A",
        "name": "RDC · Cuisine / Entrée de service",
        "shortName": "Cuisine / Service",
        "primaryFloorId": "1f",
        "summary": "Meilleur site au RDC sur Coastline. Défends absolument Hookah/Billiards au 2F pour stopper la verticale.",
        "prepTip": "Renforce les murs Sud de Kitchen et Service Entrance, puis fais une rota entre Kitchen et Service.",
        "watchOut": "La porte extérieure de Service Entrance et le plafond sous Hookah/Billiards (2F) sont les 2 dangers principaux.",
        "defense": {
          "roleWeights": {
            "anchor": 26,
            "denial": 24,
            "roamer": 24
          },
          "items": [
            {
              "id": "co2_ks_1",
              "num": 1,
              "floorId": "1f",
              "kind": "rota",
              "x1": 853,
              "y1": 252,
              "x2": 853,
              "y2": 306,
              "priority": "essentiel",
              "title": "Rota Service ↔ Kitchen",
              "desc": "Permet de tourner entre l’entrée de service et la cuisine."
            },
            {
              "id": "co2_ks_2",
              "num": 2,
              "floorId": "1f",
              "kind": "renfo",
              "x1": 920,
              "y1": 306,
              "x2": 934,
              "y2": 306,
              "priority": "essentiel",
              "title": "Renfo mur Kitchen ↔ Toilets",
              "desc": "Protège les joueurs dans Kitchen.",
              "count": 3
            },
            {
              "id": "co2_ks_3",
              "num": 3,
              "floorId": "1f",
              "kind": "renfo",
              "x1": 878,
              "y1": 385,
              "x2": 904,
              "y2": 385,
              "priority": "essentiel",
              "title": "Renfo mur Sud Kitchen (Couloir)",
              "desc": "Coupe la ligne du couloir central.",
              "count": 3
            },
            {
              "id": "co2_ks_4",
              "num": 4,
              "floorId": "1f",
              "kind": "renfo",
              "x1": 912,
              "y1": 385,
              "x2": 948,
              "y2": 385,
              "priority": "essentiel",
              "title": "Renfo mur Sud Toilets/Kitchen",
              "desc": "Sécurise l’arrière de Kitchen.",
              "count": 4
            }
          ],
          "recommendedOps": [
            {
              "opId": "mute",
              "tier": "S",
              "roleTag": "Anti-Intel",
              "reason": "Brouille Service Entrance et Kitchen.",
              "mission": "Brouilleurs portes RDC."
            },
            {
              "opId": "smoke",
              "tier": "S",
              "roleTag": "Denial",
              "reason": "Stoppe les rushs rapides par Service Entrance.",
              "mission": "Tiens Kitchen et gaz la porte."
            },
            {
              "opId": "azami",
              "tier": "S",
              "roleTag": "Cover",
              "reason": "Coupe les angles depuis la porte Service et le couloir.",
              "mission": "Kiba sur l’îlot Kitchen."
            },
            {
              "opId": "castle",
              "tier": "A",
              "roleTag": "Denial",
              "reason": "Ferme les accès extérieurs.",
              "mission": "Castle sur la porte Service."
            },
            {
              "opId": "valkyrie",
              "tier": "A",
              "roleTag": "Roam",
              "reason": "Tient Billiards/Vase au 2F.",
              "mission": "Défends le 2F."
            }
          ]
        },
        "attack": {
          "roleWeights": {
            "vertical": 28,
            "entry": 25,
            "plant": 24
          },
          "items": [
            {
              "id": "co2_ks_a1",
              "num": 1,
              "floorId": "2f",
              "kind": "push",
              "x1": 745,
              "y1": 255,
              "x2": 990,
              "y2": 375,
              "priority": "essentiel",
              "title": "Verticale depuis Hookah/Billiards (2F)",
              "desc": "Prends le 2F et ouvre tout le plafond de Kitchen et Service."
            },
            {
              "id": "co2_ks_a2",
              "num": 2,
              "floorId": "1f",
              "kind": "plant",
              "x": 805,
              "y": 300,
              "priority": "essentiel",
              "title": "Plant rapide Service Entrance",
              "desc": "Plante sous couverture verticale et de la porte extérieure."
            }
          ],
          "recommendedOps": [
            {
              "opId": "buck",
              "tier": "S",
              "roleTag": "Vertical",
              "reason": "Ouvre tout le plafond de Kitchen depuis Hookah/Billiards.",
              "mission": "Prends le 2F et ouvre le sol."
            },
            {
              "opId": "osa",
              "tier": "S",
              "roleTag": "Plant",
              "reason": "Entre par Service Entrance avec le bouclier.",
              "mission": "Talon-8 à la porte Service."
            },
            {
              "opId": "capitao",
              "tier": "A",
              "roleTag": "Plant",
              "reason": "Smoke et feu dans Kitchen.",
              "mission": "Couvre le plant."
            },
            {
              "opId": "nomad",
              "tier": "A",
              "roleTag": "Anti-Flank",
              "reason": "Bloque Cool Vibes et Blue Bar.",
              "mission": "Airjab couloir."
            },
            {
              "opId": "ying",
              "tier": "A",
              "roleTag": "Entry",
              "reason": "Entre vite dans Kitchen.",
              "mission": "Candela Kitchen."
            }
          ]
        },
        "bombs": [
          {
            "label": "A",
            "x": 890,
            "y": 285,
            "floorId": "1f"
          },
          {
            "label": "B",
            "x": 785,
            "y": 315,
            "floorId": "1f"
          }
        ],
        "callouts": [
          {
            "label": "Kitchen",
            "x": 890,
            "y": 285,
            "floorId": "1f"
          },
          {
            "label": "Service",
            "x": 785,
            "y": 315,
            "floorId": "1f"
          },
          {
            "label": "Sunrise",
            "x": 525,
            "y": 495,
            "floorId": "1f"
          },
          {
            "label": "Main Lobby",
            "x": 760,
            "y": 605,
            "floorId": "1f"
          }
        ]
      },
      {
        "id": "penthouse-theater",
        "rank": 3,
        "tier": "B",
        "name": "1er étage · Penthouse / Théâtre",
        "shortName": "Penthouse / Théâtre",
        "primaryFloorId": "2f",
        "summary": "Site rapide à attaquer par la fenêtre de Penthouse. Renforce absolument les murs vers Hall of Fame et VIP.",
        "prepTip": "Renforce les murs Sud de Penthouse (VIP), ouvre la rota Penthouse ↔ Theater et pose des pièges sous la fenêtre Penthouse.",
        "watchOut": "Ne campe pas sans couverture dans Penthouse face à la grande fenêtre !",
        "defense": {
          "roleWeights": {
            "anchor": 25,
            "denial": 24,
            "trap": 22
          },
          "items": [
            {
              "id": "co2_pt_1",
              "num": 1,
              "floorId": "2f",
              "kind": "rota",
              "x1": 540,
              "y1": 435,
              "x2": 604,
              "y2": 435,
              "priority": "essentiel",
              "title": "Rota Theater ↔ Penthouse",
              "desc": "Passage couvert entre Theater et Penthouse."
            },
            {
              "id": "co2_pt_2",
              "num": 2,
              "floorId": "2f",
              "kind": "renfo",
              "x1": 638,
              "y1": 300,
              "x2": 638,
              "y2": 425,
              "priority": "essentiel",
              "title": "Renfo mur Est Theater (Couloir)",
              "desc": "Bloque l’ouverture depuis le grand couloir 90.",
              "count": 3
            },
            {
              "id": "co2_pt_3",
              "num": 3,
              "floorId": "2f",
              "kind": "renfo",
              "x1": 698,
              "y1": 440,
              "x2": 698,
              "y2": 560,
              "priority": "essentiel",
              "title": "Renfo mur Est Penthouse (Hall)",
              "desc": "Protège contre une attaque venant du centre.",
              "count": 3
            }
          ],
          "recommendedOps": [
            {
              "opId": "azami",
              "tier": "S",
              "roleTag": "Cover",
              "reason": "Coupe la fenêtre de Penthouse et les portes Theater.",
              "mission": "Kiba devant la fenêtre Penthouse."
            },
            {
              "opId": "mute",
              "tier": "S",
              "roleTag": "Anti-Intel",
              "reason": "Coupe les drones sur VIP et Hall.",
              "mission": "Brouilleurs entrées."
            },
            {
              "opId": "smoke",
              "tier": "A",
              "roleTag": "Denial",
              "reason": "Stoppe le plant rapide dans Penthouse.",
              "mission": "Tiens Theater et gaz Penthouse."
            },
            {
              "opId": "frost",
              "tier": "A",
              "roleTag": "Piège",
              "reason": "Tapis efficaces sous la fenêtre Penthouse et VIP.",
              "mission": "Tapis sous les fenêtres."
            },
            {
              "opId": "castle",
              "tier": "A",
              "roleTag": "Denial",
              "reason": "Ferme les accès depuis VIP et Hall.",
              "mission": "Castle portes Penthouse."
            }
          ]
        },
        "attack": {
          "roleWeights": {
            "entry": 26,
            "plant": 25,
            "hard_breach": 22
          },
          "items": [
            {
              "id": "co2_pt_a1",
              "num": 1,
              "floorId": "2f",
              "kind": "push",
              "x1": 500,
              "y1": 495,
              "x2": 590,
              "y2": 495,
              "priority": "essentiel",
              "title": "Push Fenêtre Penthouse + VIP",
              "desc": "Un joueur sur la fenêtre Penthouse pendant qu’un allié pousse par VIP."
            },
            {
              "id": "co2_pt_a2",
              "num": 2,
              "floorId": "2f",
              "kind": "plant",
              "x": 575,
              "y": 485,
              "priority": "essentiel",
              "title": "Plant rapide derrière le lit Penthouse",
              "desc": "Plante sous couverture d’Osa/Ying."
            }
          ],
          "recommendedOps": [
            {
              "opId": "osa",
              "tier": "S",
              "roleTag": "Plant",
              "reason": "Entre par VIP/Penthouse et plante.",
              "mission": "Talon-8 dans Penthouse."
            },
            {
              "opId": "ying",
              "tier": "S",
              "roleTag": "Entry",
              "reason": "Candela par la fenêtre Penthouse.",
              "mission": "Flash et saute dans Penthouse."
            },
            {
              "opId": "nomad",
              "tier": "A",
              "roleTag": "Anti-Flank",
              "reason": "Bloque les escaliers Main et VIP.",
              "mission": "Airjabs couloirs."
            },
            {
              "opId": "capitao",
              "tier": "A",
              "roleTag": "Plant",
              "reason": "Smoke le plant.",
              "mission": "Flèches smoke/feu."
            },
            {
              "opId": "ace",
              "tier": "A",
              "roleTag": "Hard Breach",
              "reason": "Ouvre les murs VIP/Theater.",
              "mission": "Ouvre les renfos."
            }
          ]
        },
        "bombs": [
          {
            "label": "A",
            "x": 590,
            "y": 495,
            "floorId": "2f"
          },
          {
            "label": "B",
            "x": 585,
            "y": 345,
            "floorId": "2f"
          }
        ],
        "callouts": [
          {
            "label": "Penthouse",
            "x": 590,
            "y": 495,
            "floorId": "2f"
          },
          {
            "label": "Theater",
            "x": 585,
            "y": 345,
            "floorId": "2f"
          },
          {
            "label": "VIP Lounge",
            "x": 595,
            "y": 615,
            "floorId": "2f"
          },
          {
            "label": "Hall of Fame",
            "x": 705,
            "y": 410,
            "floorId": "2f"
          }
        ]
      },
      {
        "id": "blue-sunrise",
        "rank": 4,
        "tier": "B",
        "name": "RDC · Blue Bar / Sunrise Bar",
        "shortName": "Blue / Sunrise",
        "primaryFloorId": "1f",
        "summary": "Site d’appoint au RDC côté Ouest. Protège le plafond depuis VIP/Penthouse au 2F.",
        "prepTip": "Renforce les murs vers le lobby et fais une rota entre Blue Bar et Sunrise.",
        "watchOut": "Le plafond est soft partout au-dessus des deux bars.",
        "defense": {
          "roleWeights": {
            "roamer": 26,
            "denial": 24,
            "anchor": 22
          },
          "items": [
            {
              "id": "co2_bs_1",
              "num": 1,
              "floorId": "1f",
              "kind": "rota",
              "x1": 465,
              "y1": 430,
              "x2": 595,
              "y2": 430,
              "priority": "essentiel",
              "title": "Rota Blue Bar ↔ Sunrise Bar",
              "desc": "Passage direct entre les deux bars."
            },
            {
              "id": "co2_bs_2",
              "num": 2,
              "floorId": "1f",
              "kind": "renfo",
              "x1": 638,
              "y1": 340,
              "x2": 638,
              "y2": 420,
              "priority": "essentiel",
              "title": "Renfo mur Est Blue Bar (Hall)",
              "desc": "Coupe la ligne du couloir.",
              "count": 3
            }
          ],
          "recommendedOps": [
            {
              "opId": "azami",
              "tier": "S",
              "roleTag": "Cover",
              "reason": "Crée du cover derrière les comptoirs.",
              "mission": "Kiba sur les bars."
            },
            {
              "opId": "smoke",
              "tier": "S",
              "roleTag": "Denial",
              "reason": "Stoppe les rushes dans Blue/Sunrise.",
              "mission": "Tiens Blue Bar."
            },
            {
              "opId": "mute",
              "tier": "A",
              "roleTag": "Anti-Intel",
              "reason": "Brouille les entrées extérieures.",
              "mission": "Brouilleurs portes."
            },
            {
              "opId": "valkyrie",
              "tier": "A",
              "roleTag": "Roam",
              "reason": "Défend VIP/Penthouse au 2F.",
              "mission": "Tiens le 2F."
            },
            {
              "opId": "castle",
              "tier": "A",
              "roleTag": "Denial",
              "reason": "Ferme les accès extérieurs.",
              "mission": "Castle portes extérieures."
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
              "id": "co2_bs_a1",
              "num": 1,
              "floorId": "2f",
              "kind": "push",
              "x1": 520,
              "y1": 350,
              "x2": 620,
              "y2": 550,
              "priority": "essentiel",
              "title": "Verticale depuis VIP/Penthouse (2F)",
              "desc": "Ouvre le plafond de Blue et Sunrise."
            },
            {
              "id": "co2_bs_a2",
              "num": 2,
              "floorId": "1f",
              "kind": "plant",
              "x": 525,
              "y": 485,
              "priority": "essentiel",
              "title": "Plant rapide Sunrise Bar",
              "desc": "Plante sous couverture verticale."
            }
          ],
          "recommendedOps": [
            {
              "opId": "buck",
              "tier": "S",
              "roleTag": "Vertical",
              "reason": "Ouvre le sol au-dessus des bars.",
              "mission": "Prends le 2F et ouvre le sol."
            },
            {
              "opId": "osa",
              "tier": "S",
              "roleTag": "Plant",
              "reason": "Pose un bouclier dans Sunrise.",
              "mission": "Talon-8 dans Sunrise."
            },
            {
              "opId": "nomad",
              "tier": "A",
              "roleTag": "Anti-Flank",
              "reason": "Bloque Main Stairs.",
              "mission": "Airjab escaliers."
            },
            {
              "opId": "ying",
              "tier": "A",
              "roleTag": "Entry",
              "reason": "Flash Blue Bar.",
              "mission": "Candela Blue Bar."
            },
            {
              "opId": "capitao",
              "tier": "A",
              "roleTag": "Plant",
              "reason": "Smoke le plant.",
              "mission": "Flèches smoke."
            }
          ]
        },
        "bombs": [
          {
            "label": "A",
            "x": 520,
            "y": 360,
            "floorId": "1f"
          },
          {
            "label": "B",
            "x": 525,
            "y": 495,
            "floorId": "1f"
          }
        ],
        "callouts": [
          {
            "label": "Blue Bar",
            "x": 520,
            "y": 360,
            "floorId": "1f"
          },
          {
            "label": "Sunrise Bar",
            "x": 525,
            "y": 495,
            "floorId": "1f"
          },
          {
            "label": "Main Lobby",
            "x": 760,
            "y": 605,
            "floorId": "1f"
          }
        ]
      }
    ]
  },
  "labs": {
    "mapId": "labs",
    "sites": [
      {
        "id": "tank-assembly",
        "rank": 1,
        "tier": "S",
        "name": "Sous-sol · Bassin / Assemblage (Tank)",
        "shortName": "Tank / Assembly",
        "primaryFloorId": "b1",
        "summary": "Site #1 de Nighthaven Labs. Protège le mur Sud d’IT/Exo et les 3 trappes au RDC (Anim/Storage/Kitchen).",
        "prepTip": "Monte au RDC pour renforcer la trappe Anim (au-dessus de Tank) et la trappe Storage/Server.",
        "watchOut": "Le grand mur extérieur Sud d’IT/Exo donne directement sur la cour : électrifie-le avec Kaid/Bandit.",
        "defense": {
          "roleWeights": {
            "anti_breach": 28,
            "anchor": 26,
            "denial": 24,
            "intel": 18
          },
          "items": [
            {
              "id": "nl_ta_1",
              "num": 1,
              "floorId": "b1",
              "kind": "renfo",
              "x1": 894,
              "y1": 603,
              "x2": 924,
              "y2": 603,
              "priority": "essentiel",
              "title": "Renfo mur extérieur Sud IT/Exo",
              "desc": "MUR CLÉ : Donne directement sur l’extérieur Sud, à renforcer + Kaid/Bandit.",
              "count": 3
            },
            {
              "id": "nl_ta_2",
              "num": 2,
              "floorId": "b1",
              "kind": "renfo",
              "x1": 830,
              "y1": 603,
              "x2": 848,
              "y2": 603,
              "priority": "essentiel",
              "title": "Renfo mur Sud Tank/Storage",
              "desc": "Bloque l’ouverture extérieure côté Tank.",
              "count": 2
            },
            {
              "id": "nl_ta_3",
              "num": 3,
              "floorId": "b1",
              "kind": "rota",
              "x1": 874,
              "y1": 526,
              "x2": 900,
              "y2": 526,
              "priority": "essentiel",
              "title": "Rota Assembly ↔ IT/Exo",
              "desc": "Permet de pivoter entre le centre et la salle jaune IT."
            },
            {
              "id": "nl_ta_4",
              "num": 4,
              "floorId": "b1",
              "kind": "renfo",
              "x1": 954,
              "y1": 458,
              "x2": 954,
              "y2": 492,
              "priority": "essentiel",
              "title": "Renfo mur Est Assembly (Sub)",
              "desc": "Protège les anchors contre un push depuis la salle bleue à l’Est.",
              "count": 3
            },
            {
              "id": "nl_ta_5",
              "num": 5,
              "floorId": "1f",
              "kind": "hatch",
              "x": 823,
              "y": 426,
              "priority": "essentiel",
              "title": "Trappe Anim (au RDC)",
              "desc": "Au-dessus de Tank : à renforcer avec Kaid.",
              "count": 1
            },
            {
              "id": "nl_ta_6",
              "num": 6,
              "floorId": "1f",
              "kind": "hatch",
              "x": 907,
              "y": 472,
              "priority": "essentiel",
              "title": "Trappe Assembly / Lounge (au RDC)",
              "desc": "Au-dessus du centre : à renforcer absolument.",
              "count": 1
            },
            {
              "id": "nl_ta_7",
              "num": 7,
              "floorId": "b1",
              "kind": "gadget",
              "x": 910,
              "y": 585,
              "icon": "assets/gadget/Kaid.webp",
              "priority": "essentiel",
              "title": "Kaid sur murs Sud & Trappes",
              "desc": "Électrifie les murs extérieurs et les trappes."
            }
          ],
          "recommendedOps": [
            {
              "opId": "kaid",
              "tier": "S",
              "roleTag": "Anti-Breach",
              "reason": "Électrifie les murs Sud d’Exo/Tank et les trappes du RDC.",
              "mission": "Griffe sur le mur Sud et sur la trappe Assembly."
            },
            {
              "opId": "azami",
              "tier": "S",
              "roleTag": "Cover",
              "reason": "Kiba sur les portes de Tank et IT pour bloquer les lignes.",
              "mission": "Pose tes Kiba autour d’Exo et Tank."
            },
            {
              "opId": "mute",
              "tier": "S",
              "roleTag": "Anti-Intel",
              "reason": "Coupe tous les drones dans le sous-sol.",
              "mission": "Brouilleurs sur les escaliers et murs Sud."
            },
            {
              "opId": "smoke",
              "tier": "A",
              "roleTag": "Denial",
              "reason": "Arrête le plant derrière le bassin de Tank ou dans IT.",
              "mission": "Tiens Assembly et gaz le plant."
            },
            {
              "opId": "aruni",
              "tier": "A",
              "roleTag": "Portes Laser",
              "reason": "Ralentit les entrées par les escaliers Est et Ouest.",
              "mission": "Surya sur les portes du sous-sol."
            }
          ]
        },
        "attack": {
          "roleWeights": {
            "hard_breach": 30,
            "anti_gadget": 26,
            "vertical": 20
          },
          "items": [
            {
              "id": "nl_ta_a1",
              "num": 1,
              "floorId": "b1",
              "kind": "breach",
              "x1": 894,
              "y1": 603,
              "x2": 924,
              "y2": 603,
              "priority": "essentiel",
              "title": "Ouvrir mur extérieur Sud IT/Exo",
              "desc": "EMP + Thermite/Ace depuis l’extérieur Sud."
            },
            {
              "id": "nl_ta_a2",
              "num": 2,
              "floorId": "1f",
              "kind": "hatch_atk",
              "x": 907,
              "y": 472,
              "priority": "essentiel",
              "title": "Ouvrir Trappe Assembly (RDC)",
              "desc": "Prends le RDC et ouvre la trappe au-dessus d’Assembly."
            },
            {
              "id": "nl_ta_a3",
              "num": 3,
              "floorId": "b1",
              "kind": "plant",
              "x": 920,
              "y": 575,
              "priority": "essentiel",
              "title": "Plant rapide IT/Exo devant brèche",
              "desc": "Plante sous couverture depuis l’extérieur Sud."
            }
          ],
          "recommendedOps": [
            {
              "opId": "ace",
              "tier": "S",
              "roleTag": "Hard Breach",
              "reason": "Ouvre vite les murs Sud et les murs intérieurs.",
              "mission": "Ouvre le mur Sud Exo."
            },
            {
              "opId": "hibana",
              "tier": "S",
              "roleTag": "Trappes",
              "reason": "Ouvre toutes les trappes du RDC à distance.",
              "mission": "Ouvre Anim et Assembly trappes."
            },
            {
              "opId": "thatcher",
              "tier": "S",
              "roleTag": "Support",
              "reason": "Désactive Kaid sur le mur Sud et les trappes.",
              "mission": "EMP sur le mur Sud."
            },
            {
              "opId": "osa",
              "tier": "A",
              "roleTag": "Plant",
              "reason": "Couvre l’entrée dans IT/Exo.",
              "mission": "Talon-8 devant la brèche."
            },
            {
              "opId": "nomad",
              "tier": "A",
              "roleTag": "Anti-Flank",
              "reason": "Bloque les escaliers Est/Ouest.",
              "mission": "Airjabs escaliers."
            }
          ]
        },
        "bombs": [
          {
            "label": "A",
            "x": 815,
            "y": 515,
            "floorId": "b1"
          },
          {
            "label": "B",
            "x": 925,
            "y": 560,
            "floorId": "b1"
          }
        ],
        "callouts": [
          {
            "label": "Tank",
            "x": 815,
            "y": 505,
            "floorId": "b1"
          },
          {
            "label": "Assembly",
            "x": 905,
            "y": 485,
            "floorId": "b1"
          },
          {
            "label": "IT / Exo",
            "x": 925,
            "y": 560,
            "floorId": "b1"
          },
          {
            "label": "Sub / East",
            "x": 985,
            "y": 495,
            "floorId": "b1"
          },
          {
            "label": "Anim (1F)",
            "x": 823,
            "y": 426,
            "floorId": "1f"
          }
        ]
      },
      {
        "id": "command-server",
        "rank": 2,
        "tier": "S",
        "name": "1er étage · Commandement / Serveurs",
        "shortName": "Command / Server",
        "primaryFloorId": "2f",
        "summary": "Site #2 très fort à l’étage. Contrôle Rafters/Connectors et protège les murs Sud de Server.",
        "prepTip": "Renforce les murs Sud de Server/Command face au balcon et fais une rota entre les 2 sites.",
        "watchOut": "Le balcon Sud (Connector) permet aux attaquants d’ouvrir directement vers Server.",
        "defense": {
          "roleWeights": {
            "anchor": 26,
            "anti_breach": 25,
            "denial": 24
          },
          "items": [
            {
              "id": "nl_cs_1",
              "num": 1,
              "floorId": "2f",
              "kind": "rota",
              "x1": 886,
              "y1": 495,
              "x2": 886,
              "y2": 525,
              "priority": "essentiel",
              "title": "Rota Command ↔ Server",
              "desc": "Permet de circuler entre les 2 sites à couvert."
            },
            {
              "id": "nl_cs_2",
              "num": 2,
              "floorId": "2f",
              "kind": "renfo",
              "x1": 850,
              "y1": 528,
              "x2": 882,
              "y2": 528,
              "priority": "essentiel",
              "title": "Renfo mur Sud Command",
              "desc": "Bloque la ligne depuis la terrasse/connector Sud.",
              "count": 3
            },
            {
              "id": "nl_cs_3",
              "num": 3,
              "floorId": "2f",
              "kind": "renfo",
              "x1": 952,
              "y1": 432,
              "x2": 952,
              "y2": 468,
              "priority": "essentiel",
              "title": "Renfo mur Est Server (Connector)",
              "desc": "Protège les serveurs depuis le pont Est.",
              "count": 3
            },
            {
              "id": "nl_cs_4",
              "num": 4,
              "floorId": "2f",
              "kind": "hatch",
              "x": 902,
              "y": 435,
              "priority": "recommande",
              "title": "Trappe Server (2F)",
              "desc": "Sert de sortie de secours vers le RDC.",
              "count": 0
            },
            {
              "id": "nl_cs_5",
              "floorId": "2f",
              "kind": "renfo",
              "count": 4,
              "x1": 860,
              "y1": 425,
              "x2": 915,
              "y2": 425,
              "priority": "essentiel",
              "title": "Renfo 4x murs Nord Command & Exterior",
              "desc": "Complète les 10/10 renfos pour tenir le 2F face au toit Nord et à Electrical.",
              "num": 5
            }
          ],
          "recommendedOps": [
            {
              "opId": "kaid",
              "tier": "S",
              "roleTag": "Anti-Breach",
              "reason": "Électrifie les murs Est/Sud de Server et Command.",
              "mission": "Griffe sur Server/Command."
            },
            {
              "opId": "azami",
              "tier": "S",
              "roleTag": "Cover",
              "reason": "Bloque les lignes longues du balcon Connector.",
              "mission": "Kiba sur les portes Server."
            },
            {
              "opId": "aruni",
              "tier": "A",
              "roleTag": "Portes Laser",
              "reason": "Surya sur les entrées depuis le pont et les escaliers.",
              "mission": "Surya sur Command et Server."
            },
            {
              "opId": "mute",
              "tier": "A",
              "roleTag": "Anti-Intel",
              "reason": "Coupe l’info au 2F.",
              "mission": "Brouilleurs entrées."
            },
            {
              "opId": "smoke",
              "tier": "A",
              "roleTag": "Denial",
              "reason": "Stoppe le plant dans Server.",
              "mission": "Tiens Server."
            }
          ]
        },
        "attack": {
          "roleWeights": {
            "hard_breach": 28,
            "support": 25,
            "entry": 24
          },
          "items": [
            {
              "id": "nl_cs_a1",
              "num": 1,
              "floorId": "2f",
              "kind": "breach",
              "x1": 952,
              "y1": 432,
              "x2": 952,
              "y2": 468,
              "priority": "essentiel",
              "title": "Ouvrir mur Est Server",
              "desc": "Prends le connecteur Est et ouvre Server."
            },
            {
              "id": "nl_cs_a2",
              "num": 2,
              "floorId": "2f",
              "kind": "plant",
              "x": 920,
              "y": 485,
              "priority": "essentiel",
              "title": "Plant rapide Server",
              "desc": "Plante sous couverture du connecteur ou balcon."
            }
          ],
          "recommendedOps": [
            {
              "opId": "ace",
              "tier": "S",
              "roleTag": "Hard Breach",
              "reason": "Ouvre Server et Command en sécurité.",
              "mission": "Ouvre le mur Est Server."
            },
            {
              "opId": "thatcher",
              "tier": "S",
              "roleTag": "Support",
              "reason": "Nettoie Kaid/Aruni sur Server.",
              "mission": "EMP mur Server."
            },
            {
              "opId": "osa",
              "tier": "A",
              "roleTag": "Plant",
              "reason": "Pose un bouclier dans l’entrée Server.",
              "mission": "Talon-8 dans Server."
            },
            {
              "opId": "nomad",
              "tier": "A",
              "roleTag": "Anti-Flank",
              "reason": "Couvre les escaliers.",
              "mission": "Airjabs escaliers."
            },
            {
              "opId": "ying",
              "tier": "A",
              "roleTag": "Entry",
              "reason": "Flash Command et entre.",
              "mission": "Candela Command."
            }
          ]
        },
        "bombs": [
          {
            "label": "A",
            "x": 865,
            "y": 495,
            "floorId": "2f"
          },
          {
            "label": "B",
            "x": 920,
            "y": 455,
            "floorId": "2f"
          }
        ],
        "callouts": [
          {
            "label": "Command",
            "x": 865,
            "y": 495,
            "floorId": "2f"
          },
          {
            "label": "Server",
            "x": 920,
            "y": 455,
            "floorId": "2f"
          },
          {
            "label": "Connector",
            "x": 985,
            "y": 455,
            "floorId": "2f"
          },
          {
            "label": "Meeting",
            "x": 1035,
            "y": 430,
            "floorId": "2f"
          }
        ]
      },
      {
        "id": "kitchen-cafeteria",
        "rank": 3,
        "tier": "A",
        "name": "RDC · Cuisine / Cafétéria",
        "shortName": "Cuisine / Cafét.",
        "primaryFloorId": "1f",
        "summary": "Site Est du RDC (les 2 `?` en haut à droite). Protège les murs vers Storage/Balcony.",
        "prepTip": "Fais la rota entre Kitchen et Cafétéria et renforce le mur face au couloir.",
        "watchOut": "La porte extérieure Est de Kitchen est très exposée.",
        "defense": {
          "roleWeights": {
            "anchor": 25,
            "denial": 24,
            "anti_utility": 22
          },
          "items": [
            {
              "id": "nl_kc_1",
              "num": 1,
              "floorId": "1f",
              "kind": "rota",
              "x1": 1060,
              "y1": 382,
              "x2": 1084,
              "y2": 382,
              "priority": "essentiel",
              "title": "Rota Cafétéria ↔ Cuisine",
              "desc": "Passage couvert entre les deux pièces."
            },
            {
              "id": "nl_kc_2",
              "num": 2,
              "floorId": "1f",
              "kind": "renfo",
              "x1": 988,
              "y1": 400,
              "x2": 1015,
              "y2": 400,
              "priority": "essentiel",
              "title": "Renfo mur Ouest Cafétéria (Couloir)",
              "desc": "Protège contre le push venant du hall central.",
              "count": 3
            }
          ],
          "recommendedOps": [
            {
              "opId": "azami",
              "tier": "S",
              "roleTag": "Cover",
              "reason": "Protège les comptoirs de Kitchen.",
              "mission": "Kiba sur les entrées Kitchen."
            },
            {
              "opId": "smoke",
              "tier": "S",
              "roleTag": "Denial",
              "reason": "Bloque le plant dans Kitchen.",
              "mission": "Tiens Kitchen."
            },
            {
              "opId": "mute",
              "tier": "A",
              "roleTag": "Anti-Intel",
              "reason": "Brouille les portes Kitchen/Cafétéria.",
              "mission": "Brouilleurs portes."
            },
            {
              "opId": "aruni",
              "tier": "A",
              "roleTag": "Portes Laser",
              "reason": "Ralentit le push extérieur.",
              "mission": "Surya porte Est."
            },
            {
              "opId": "thunderbird",
              "tier": "A",
              "roleTag": "Soin",
              "reason": "Kóna dans Cafétéria.",
              "mission": "Pose les Kóna."
            }
          ]
        },
        "attack": {
          "roleWeights": {
            "entry": 26,
            "plant": 25,
            "vertical": 22
          },
          "items": [
            {
              "id": "nl_kc_a1",
              "num": 1,
              "floorId": "1f",
              "kind": "push",
              "x1": 1110,
              "y1": 415,
              "x2": 1075,
              "y2": 415,
              "priority": "essentiel",
              "title": "Push Porte Est Kitchen",
              "desc": "Entre côté Est pendant qu’un allié coupe le couloir."
            },
            {
              "id": "nl_kc_a2",
              "num": 2,
              "floorId": "1f",
              "kind": "plant",
              "x": 1080,
              "y": 410,
              "priority": "essentiel",
              "title": "Plant rapide Kitchen",
              "desc": "Plante derrière le comptoir."
            }
          ],
          "recommendedOps": [
            {
              "opId": "osa",
              "tier": "S",
              "roleTag": "Plant",
              "reason": "Couvre l’entrée dans Kitchen.",
              "mission": "Talon-8 porte Est."
            },
            {
              "opId": "ying",
              "tier": "S",
              "roleTag": "Entry",
              "reason": "Flash et nettoie Kitchen.",
              "mission": "Candela Kitchen."
            },
            {
              "opId": "ace",
              "tier": "A",
              "roleTag": "Hard Breach",
              "reason": "Ouvre les murs vers Cafétéria.",
              "mission": "Ouvre Cafétéria."
            },
            {
              "opId": "nomad",
              "tier": "A",
              "roleTag": "Anti-Flank",
              "reason": "Bloque le couloir central.",
              "mission": "Airjab couloir."
            },
            {
              "opId": "buck",
              "tier": "A",
              "roleTag": "Vertical",
              "reason": "Ouvre depuis Meeting (2F).",
              "mission": "Verticale sur Kitchen."
            }
          ]
        },
        "bombs": [
          {
            "label": "A",
            "x": 1075,
            "y": 425,
            "floorId": "1f"
          },
          {
            "label": "B",
            "x": 1035,
            "y": 395,
            "floorId": "1f"
          }
        ],
        "callouts": [
          {
            "label": "Kitchen",
            "x": 1075,
            "y": 425,
            "floorId": "1f"
          },
          {
            "label": "Cafétéria",
            "x": 1035,
            "y": 395,
            "floorId": "1f"
          },
          {
            "label": "Central Hall",
            "x": 945,
            "y": 425,
            "floorId": "1f"
          }
        ]
      },
      {
        "id": "control-storage",
        "rank": 4,
        "tier": "B",
        "name": "RDC · Contrôle / Stockage",
        "shortName": "Control / Storage",
        "primaryFloorId": "1f",
        "summary": "Site Ouest du RDC (les 2 `?` en bas à gauche). Défends le 2F (Command/Server) juste au-dessus !",
        "prepTip": "Renforce les murs Sud de Storage et fais la rota Control ↔ Storage.",
        "watchOut": "Le plafond est soft sous Command/Server.",
        "defense": {
          "roleWeights": {
            "roamer": 26,
            "anchor": 24,
            "denial": 22
          },
          "items": [
            {
              "id": "nl_cs2_1",
              "num": 1,
              "floorId": "1f",
              "kind": "renfo",
              "x1": 834,
              "y1": 597,
              "x2": 858,
              "y2": 597,
              "priority": "essentiel",
              "title": "Renfo mur Sud Storage",
              "desc": "Protège le site face à l’extérieur Sud.",
              "count": 3
            },
            {
              "id": "nl_cs2_2",
              "num": 2,
              "floorId": "1f",
              "kind": "rota",
              "x1": 896,
              "y1": 492,
              "x2": 924,
              "y2": 492,
              "priority": "essentiel",
              "title": "Rota Storage ↔ Control",
              "desc": "Passage rapide entre les deux pièces."
            }
          ],
          "recommendedOps": [
            {
              "opId": "azami",
              "tier": "S",
              "roleTag": "Cover",
              "reason": "Cover dans Control/Storage.",
              "mission": "Kiba sur les portes."
            },
            {
              "opId": "mute",
              "tier": "S",
              "roleTag": "Anti-Intel",
              "reason": "Brouille le RDC Ouest.",
              "mission": "Brouilleurs entrées."
            },
            {
              "opId": "smoke",
              "tier": "A",
              "roleTag": "Denial",
              "reason": "Stoppe le plant dans Storage.",
              "mission": "Tiens Storage."
            },
            {
              "opId": "kaid",
              "tier": "A",
              "roleTag": "Anti-Breach",
              "reason": "Électrifie les murs Sud.",
              "mission": "Griffe mur Sud."
            },
            {
              "opId": "valkyrie",
              "tier": "A",
              "roleTag": "Roam",
              "reason": "Défend Command (2F).",
              "mission": "Tiens le 2F."
            }
          ]
        },
        "attack": {
          "roleWeights": {
            "vertical": 28,
            "hard_breach": 25,
            "plant": 22
          },
          "items": [
            {
              "id": "nl_cs2_a1",
              "num": 1,
              "floorId": "2f",
              "kind": "push",
              "x1": 800,
              "y1": 460,
              "x2": 920,
              "y2": 550,
              "priority": "essentiel",
              "title": "Verticale depuis Command (2F)",
              "desc": "Ouvre le plafond au-dessus de Control et Storage."
            },
            {
              "id": "nl_cs2_a2",
              "num": 2,
              "floorId": "1f",
              "kind": "plant",
              "x": 910,
              "y": 545,
              "priority": "essentiel",
              "title": "Plant rapide Storage",
              "desc": "Plante sous couverture verticale."
            }
          ],
          "recommendedOps": [
            {
              "opId": "buck",
              "tier": "S",
              "roleTag": "Vertical",
              "reason": "Ouvre le plafond depuis Command.",
              "mission": "Prends Command et ouvre le sol."
            },
            {
              "opId": "ace",
              "tier": "S",
              "roleTag": "Hard Breach",
              "reason": "Ouvre le mur Sud de Storage.",
              "mission": "Ouvre mur Sud."
            },
            {
              "opId": "osa",
              "tier": "A",
              "roleTag": "Plant",
              "reason": "Pose le bouclier dans Storage.",
              "mission": "Couvre le plant."
            },
            {
              "opId": "nomad",
              "tier": "A",
              "roleTag": "Anti-Flank",
              "reason": "Bloque les escaliers.",
              "mission": "Airjabs escaliers."
            },
            {
              "opId": "ying",
              "tier": "A",
              "roleTag": "Entry",
              "reason": "Flash Control.",
              "mission": "Candela Control."
            }
          ]
        },
        "bombs": [
          {
            "label": "A",
            "x": 905,
            "y": 525,
            "floorId": "1f"
          },
          {
            "label": "B",
            "x": 845,
            "y": 560,
            "floorId": "1f"
          }
        ],
        "callouts": [
          {
            "label": "Control",
            "x": 905,
            "y": 525,
            "floorId": "1f"
          },
          {
            "label": "Storage",
            "x": 845,
            "y": 560,
            "floorId": "1f"
          },
          {
            "label": "Anim",
            "x": 823,
            "y": 445,
            "floorId": "1f"
          }
        ]
      }
    ]
  },
  "outback": {
    "mapId": "outback",
    "sites": [
      {
        "id": "laundry-games",
        "rank": 1,
        "tier": "S",
        "name": "1er étage · Buanderie / Jeux (Laundry)",
        "shortName": "Buanderie / Games",
        "primaryFloorId": "2f",
        "summary": "Site #1 d’Outback. Le mur Nord de Laundry (vers Piano) et la porte de Bull/Games sont les deux clés de la défense.",
        "prepTip": "Renforce les murs de Laundry face à Piano et Bull, fais une rota entre Laundry et Games, et tiens Shark.",
        "watchOut": "Le rappel sur les fenêtres de Laundry/Piano et l’ouverture du mur Sud de Games (Terrasse) sont très utilisés.",
        "defense": {
          "roleWeights": {
            "anchor": 26,
            "anti_breach": 25,
            "denial": 24,
            "anti_utility": 20
          },
          "items": [
            {
              "id": "ob_lg_1",
              "num": 1,
              "floorId": "2f",
              "kind": "renfo",
              "x1": 796,
              "y1": 307,
              "x2": 834,
              "y2": 307,
              "priority": "essentiel",
              "title": "Renfo mur Nord Laundry ↔ Piano",
              "desc": "MUR CLÉ : Empêche de tirer directement dans Laundry depuis Piano.",
              "count": 3
            },
            {
              "id": "ob_lg_2",
              "num": 2,
              "floorId": "2f",
              "kind": "rota",
              "x1": 855,
              "y1": 312,
              "x2": 855,
              "y2": 344,
              "priority": "essentiel",
              "title": "Rota Laundry ↔ Dorm/Bull Hall",
              "desc": "Permet de tourner vers Bull/Shark à couvert."
            },
            {
              "id": "ob_lg_3",
              "num": 3,
              "floorId": "2f",
              "kind": "renfo",
              "x1": 928,
              "y1": 478,
              "x2": 950,
              "y2": 478,
              "priority": "essentiel",
              "title": "Renfo mur Games ↔ Mech/Garage",
              "desc": "Bloque le push depuis les escaliers du garage/terrases.",
              "count": 3
            },
            {
              "id": "ob_lg_4",
              "num": 4,
              "floorId": "2f",
              "kind": "hatch",
              "x": 902,
              "y": 463,
              "priority": "recommande",
              "title": "Trappe Games (vers Cuisine/Dining 1F)",
              "desc": "Sert à rotate ou C4 les joueurs qui entrent au RDC.",
              "count": 0
            },
            {
              "id": "ob_lg_5",
              "num": 5,
              "floorId": "2f",
              "kind": "gadget",
              "x": 820,
              "y": 345,
              "icon": "assets/gadget/Azami.webp",
              "priority": "essentiel",
              "title": "Kiba dans Laundry & Games",
              "desc": "Coupe les angles depuis la terrasse et Piano."
            },
            {
              "id": "ob_lg_6",
              "floorId": "2f",
              "kind": "renfo",
              "count": 4,
              "x1": 878,
              "y1": 420,
              "x2": 878,
              "y2": 470,
              "priority": "essentiel",
              "title": "Renfo 4x murs Dorm / Games (Shark & Terrace)",
              "desc": "Complète les 10/10 renfos autour de Games et Bull Hall.",
              "num": 6
            }
          ],
          "recommendedOps": [
            {
              "opId": "kaid",
              "tier": "S",
              "roleTag": "Anti-Breach",
              "reason": "Électrifie les murs de Laundry/Piano et Games.",
              "mission": "Griffe sur Piano/Laundry et Games."
            },
            {
              "opId": "azami",
              "tier": "S",
              "roleTag": "Cover",
              "reason": "Indispensable dans Laundry et Games pour couper les portes.",
              "mission": "Pose tes Kiba sur les machines et portes."
            },
            {
              "opId": "mute",
              "tier": "A",
              "roleTag": "Anti-Intel",
              "reason": "Brouille Piano et les escaliers Shark/Garage.",
              "mission": "Brouilleurs escaliers et portes."
            },
            {
              "opId": "smoke",
              "tier": "A",
              "roleTag": "Denial",
              "reason": "Bloque le plant dans Laundry ou Games.",
              "mission": "Tiens Laundry/Games."
            },
            {
              "opId": "aruni",
              "tier": "A",
              "roleTag": "Portes Laser",
              "reason": "Surya sur les entrées de Piano et Bull.",
              "mission": "Surya aux portes."
            }
          ]
        },
        "attack": {
          "roleWeights": {
            "hard_breach": 28,
            "support": 25,
            "entry": 24
          },
          "items": [
            {
              "id": "ob_lg_a1",
              "num": 1,
              "floorId": "2f",
              "kind": "breach",
              "x1": 796,
              "y1": 307,
              "x2": 834,
              "y2": 307,
              "priority": "essentiel",
              "title": "Ouvrir mur Piano → Laundry",
              "desc": "Prends Piano et ouvre le mur Nord de Laundry."
            },
            {
              "id": "ob_lg_a2",
              "num": 2,
              "floorId": "2f",
              "kind": "plant",
              "x": 815,
              "y": 345,
              "priority": "essentiel",
              "title": "Plant rapide Laundry",
              "desc": "Plante juste derrière le mur ouvert avec couverture Piano."
            }
          ],
          "recommendedOps": [
            {
              "opId": "ace",
              "tier": "S",
              "roleTag": "Hard Breach",
              "reason": "Ouvre Piano → Laundry à distance.",
              "mission": "Ouvre le mur Piano."
            },
            {
              "opId": "thatcher",
              "tier": "S",
              "roleTag": "Support",
              "reason": "Nettoie Kaid sur Piano/Laundry.",
              "mission": "EMP mur Piano."
            },
            {
              "opId": "osa",
              "tier": "A",
              "roleTag": "Plant",
              "reason": "Entre et plante dans Laundry/Games.",
              "mission": "Talon-8 dans Laundry."
            },
            {
              "opId": "nomad",
              "tier": "A",
              "roleTag": "Anti-Flank",
              "reason": "Bloque Garage et Shark Stairs.",
              "mission": "Airjabs escaliers."
            },
            {
              "opId": "ying",
              "tier": "A",
              "roleTag": "Entry",
              "reason": "Flash Games et entre.",
              "mission": "Candela Games."
            }
          ]
        },
        "bombs": [
          {
            "label": "A",
            "x": 815,
            "y": 345,
            "floorId": "2f"
          },
          {
            "label": "B",
            "x": 910,
            "y": 495,
            "floorId": "2f"
          }
        ],
        "callouts": [
          {
            "label": "Laundry",
            "x": 815,
            "y": 345,
            "floorId": "2f"
          },
          {
            "label": "Games",
            "x": 910,
            "y": 495,
            "floorId": "2f"
          },
          {
            "label": "Piano",
            "x": 815,
            "y": 265,
            "floorId": "2f"
          },
          {
            "label": "Bull / Dorm",
            "x": 885,
            "y": 350,
            "floorId": "2f"
          },
          {
            "label": "Shark",
            "x": 965,
            "y": 315,
            "floorId": "2f"
          },
          {
            "label": "Garage",
            "x": 985,
            "y": 595,
            "floorId": "2f"
          }
        ]
      },
      {
        "id": "party-office",
        "rank": 2,
        "tier": "A",
        "name": "1er étage · Fête / Bureau (Party/Office)",
        "shortName": "Party / Office",
        "primaryFloorId": "2f",
        "summary": "Site Ouest du 1er étage. Ferme le mur extérieur d’Office et les accès vers Piano.",
        "prepTip": "Renforce les murs Est d’Office (Piano) et fais la rota Party ↔ Office.",
        "watchOut": "Le balcon Ouest de Party/Office met beaucoup de pression dès le début du round.",
        "defense": {
          "roleWeights": {
            "anchor": 26,
            "anti_breach": 24,
            "denial": 22
          },
          "items": [
            {
              "id": "ob_po_1",
              "num": 1,
              "floorId": "2f",
              "kind": "renfo",
              "x1": 698,
              "y1": 254,
              "x2": 716,
              "y2": 254,
              "priority": "essentiel",
              "title": "Renfo mur Nord Office",
              "desc": "Protège le joueur dans Office.",
              "count": 4
            },
            {
              "id": "ob_po_2",
              "num": 2,
              "floorId": "2f",
              "kind": "rota",
              "x1": 662,
              "y1": 338,
              "x2": 678,
              "y2": 338,
              "priority": "essentiel",
              "title": "Rota Office ↔ Couloir",
              "desc": "Permet de pivoter entre Party et Office."
            },
            {
              "id": "ob_po_3",
              "num": 3,
              "floorId": "2f",
              "kind": "hatch",
              "x": 571,
              "y": 375,
              "priority": "recommande",
              "title": "Trappe Party (vers 1F)",
              "desc": "Sert de repli rapide en dessous.",
              "count": 1
            },
            {
              "id": "ob_po_4",
              "floorId": "2f",
              "kind": "renfo",
              "count": 5,
              "x1": 726,
              "y1": 270,
              "x2": 726,
              "y2": 335,
              "priority": "essentiel",
              "title": "Renfo 5x murs Est Office / Party (Piano & Mech)",
              "desc": "Complète les 10/10 renfos face à Piano et Dorms.",
              "num": 4
            }
          ],
          "recommendedOps": [
            {
              "opId": "azami",
              "tier": "S",
              "roleTag": "Cover",
              "reason": "Coupe la porte balcon Ouest.",
              "mission": "Kiba sur Party."
            },
            {
              "opId": "kaid",
              "tier": "S",
              "roleTag": "Anti-Breach",
              "reason": "Électrifie les murs d’Office et Party.",
              "mission": "Griffe sur Office."
            },
            {
              "opId": "mute",
              "tier": "A",
              "roleTag": "Anti-Intel",
              "reason": "Brouille les drones balcon.",
              "mission": "Brouilleurs portes."
            },
            {
              "opId": "smoke",
              "tier": "A",
              "roleTag": "Denial",
              "reason": "Stoppe le plant dans Office.",
              "mission": "Tiens Office."
            },
            {
              "opId": "castle",
              "tier": "A",
              "roleTag": "Denial",
              "reason": "Ferme les fenêtres extérieures.",
              "mission": "Castle fenêtres."
            }
          ]
        },
        "attack": {
          "roleWeights": {
            "hard_breach": 28,
            "entry": 24,
            "plant": 22
          },
          "items": [
            {
              "id": "ob_po_a1",
              "num": 1,
              "floorId": "2f",
              "kind": "push",
              "x1": 540,
              "y1": 320,
              "x2": 620,
              "y2": 320,
              "priority": "essentiel",
              "title": "Push Balcon Ouest → Party",
              "desc": "Entre par le balcon Ouest et prends Party."
            },
            {
              "id": "ob_po_a2",
              "num": 2,
              "floorId": "2f",
              "kind": "plant",
              "x": 605,
              "y": 325,
              "priority": "essentiel",
              "title": "Plant rapide Party Room",
              "desc": "Plante sous couverture du balcon."
            }
          ],
          "recommendedOps": [
            {
              "opId": "osa",
              "tier": "S",
              "roleTag": "Plant",
              "reason": "Pose un bouclier dans Party.",
              "mission": "Talon-8 porte balcon."
            },
            {
              "opId": "ace",
              "tier": "S",
              "roleTag": "Hard Breach",
              "reason": "Ouvre les murs d’Office.",
              "mission": "Ouvre Office."
            },
            {
              "opId": "thatcher",
              "tier": "A",
              "roleTag": "Support",
              "reason": "Nettoie Kaid.",
              "mission": "EMP mur Office."
            },
            {
              "opId": "nomad",
              "tier": "A",
              "roleTag": "Anti-Flank",
              "reason": "Bloque les escaliers.",
              "mission": "Airjab couloir."
            },
            {
              "opId": "ying",
              "tier": "A",
              "roleTag": "Entry",
              "reason": "Flash Party.",
              "mission": "Candela Party."
            }
          ]
        },
        "bombs": [
          {
            "label": "A",
            "x": 615,
            "y": 325,
            "floorId": "2f"
          },
          {
            "label": "B",
            "x": 705,
            "y": 295,
            "floorId": "2f"
          }
        ],
        "callouts": [
          {
            "label": "Party",
            "x": 615,
            "y": 325,
            "floorId": "2f"
          },
          {
            "label": "Office",
            "x": 705,
            "y": 295,
            "floorId": "2f"
          },
          {
            "label": "Piano",
            "x": 815,
            "y": 265,
            "floorId": "2f"
          }
        ]
      },
      {
        "id": "compressor-gear",
        "rank": 3,
        "tier": "B",
        "name": "RDC · Compresseur / Équipement (Compressor)",
        "shortName": "Compressor / Gear",
        "primaryFloorId": "1f",
        "summary": "Site au RDC côté Sud-Est. Défends Games/Bull au-dessus pour éviter la verticale.",
        "prepTip": "Renforce les murs Nord de Compressor et fais une rota avec Gear Store.",
        "watchOut": "Le plafond est soft sous Games/Garage.",
        "defense": {
          "roleWeights": {
            "roamer": 26,
            "anchor": 24,
            "denial": 22
          },
          "items": [
            {
              "id": "ob_cg_1",
              "num": 1,
              "floorId": "1f",
              "kind": "renfo",
              "x1": 884,
              "y1": 478,
              "x2": 924,
              "y2": 478,
              "priority": "essentiel",
              "title": "Renfo mur Nord Compressor",
              "desc": "Coupe la poussée depuis Cuisine/Resto.",
              "count": 3
            },
            {
              "id": "ob_cg_2",
              "num": 2,
              "floorId": "1f",
              "kind": "renfo",
              "x1": 1015,
              "y1": 541,
              "x2": 1015,
              "y2": 573,
              "priority": "essentiel",
              "title": "Renfo mur Est Gear Store",
              "desc": "Protège les anchors côté garage.",
              "count": 3
            }
          ],
          "recommendedOps": [
            {
              "opId": "azami",
              "tier": "S",
              "roleTag": "Cover",
              "reason": "Cover dans Compressor.",
              "mission": "Kiba sur les portes."
            },
            {
              "opId": "smoke",
              "tier": "S",
              "roleTag": "Denial",
              "reason": "Stoppe le plant dans Gear.",
              "mission": "Tiens Gear."
            },
            {
              "opId": "mute",
              "tier": "A",
              "roleTag": "Anti-Intel",
              "reason": "Brouille le RDC.",
              "mission": "Brouilleurs portes."
            },
            {
              "opId": "valkyrie",
              "tier": "A",
              "roleTag": "Roam",
              "reason": "Défend Games (2F).",
              "mission": "Tiens le 2F."
            },
            {
              "opId": "kaid",
              "tier": "A",
              "roleTag": "Anti-Breach",
              "reason": "Électrifie Compressor.",
              "mission": "Griffe Compressor."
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
              "id": "ob_cg_a1",
              "num": 1,
              "floorId": "2f",
              "kind": "push",
              "x1": 890,
              "y1": 490,
              "x2": 1020,
              "y2": 550,
              "priority": "essentiel",
              "title": "Verticale depuis Games/Garage (2F)",
              "desc": "Ouvre le plafond de Compressor et Gear."
            },
            {
              "id": "ob_cg_a2",
              "num": 2,
              "floorId": "1f",
              "kind": "plant",
              "x": 940,
              "y": 515,
              "priority": "essentiel",
              "title": "Plant rapide Compressor",
              "desc": "Plante sous couverture verticale."
            }
          ],
          "recommendedOps": [
            {
              "opId": "buck",
              "tier": "S",
              "roleTag": "Vertical",
              "reason": "Ouvre le sol de Games.",
              "mission": "Prends le 2F et ouvre le sol."
            },
            {
              "opId": "osa",
              "tier": "S",
              "roleTag": "Plant",
              "reason": "Pose un bouclier dans Compressor.",
              "mission": "Talon-8 Compressor."
            },
            {
              "opId": "nomad",
              "tier": "A",
              "roleTag": "Anti-Flank",
              "reason": "Bloque les escaliers.",
              "mission": "Airjabs escaliers."
            },
            {
              "opId": "ying",
              "tier": "A",
              "roleTag": "Entry",
              "reason": "Flash Gear Store.",
              "mission": "Candela Gear."
            },
            {
              "opId": "capitao",
              "tier": "A",
              "roleTag": "Plant",
              "reason": "Smoke le plant.",
              "mission": "Flèches smoke."
            }
          ]
        },
        "bombs": [
          {
            "label": "A",
            "x": 935,
            "y": 515,
            "floorId": "1f"
          },
          {
            "label": "B",
            "x": 965,
            "y": 565,
            "floorId": "1f"
          }
        ],
        "callouts": [
          {
            "label": "Compressor",
            "x": 935,
            "y": 515,
            "floorId": "1f"
          },
          {
            "label": "Gear Store",
            "x": 965,
            "y": 565,
            "floorId": "1f"
          },
          {
            "label": "Garage",
            "x": 970,
            "y": 635,
            "floorId": "1f"
          }
        ]
      },
      {
        "id": "nature-bushranger",
        "rank": 4,
        "tier": "C",
        "name": "RDC · Nature / Bush Ranger",
        "shortName": "Nature / Ranger",
        "primaryFloorId": "1f",
        "summary": "Site Nord-Ouest du RDC, exposé aux tirs du haut depuis Party/Office.",
        "prepTip": "Ouvre une rota entre Nature et Bush Ranger et renforce les murs vers le couloir.",
        "watchOut": "Le plafond est destructible depuis Party/Office.",
        "defense": {
          "roleWeights": {
            "roamer": 26,
            "anchor": 24,
            "denial": 22
          },
          "items": [
            {
              "id": "ob_nb_1",
              "num": 1,
              "floorId": "1f",
              "kind": "rota",
              "x1": 707,
              "y1": 259,
              "x2": 707,
              "y2": 297,
              "priority": "essentiel",
              "title": "Rota Nature ↔ Bush Ranger",
              "desc": "Permet de tourner entre les deux pièces."
            },
            {
              "id": "ob_nb_2",
              "num": 2,
              "floorId": "1f",
              "kind": "renfo",
              "x1": 603,
              "y1": 255,
              "x2": 603,
              "y2": 287,
              "priority": "essentiel",
              "title": "Renfo mur Ouest Nature (Terrasse)",
              "desc": "Protège les joueurs dans Nature.",
              "count": 2
            }
          ],
          "recommendedOps": [
            {
              "opId": "azami",
              "tier": "S",
              "roleTag": "Cover",
              "reason": "Cover dans Nature.",
              "mission": "Kiba sur les portes."
            },
            {
              "opId": "valkyrie",
              "tier": "S",
              "roleTag": "Roam",
              "reason": "Défend Party/Office (2F).",
              "mission": "Tiens le 2F."
            },
            {
              "opId": "smoke",
              "tier": "A",
              "roleTag": "Denial",
              "reason": "Stoppe le plant dans Bush Ranger.",
              "mission": "Tiens Bush Ranger."
            },
            {
              "opId": "mute",
              "tier": "A",
              "roleTag": "Anti-Intel",
              "reason": "Brouille les drones.",
              "mission": "Brouilleurs portes."
            },
            {
              "opId": "castle",
              "tier": "A",
              "roleTag": "Denial",
              "reason": "Ferme la porte extérieure.",
              "mission": "Castle porte Ouest."
            }
          ]
        },
        "attack": {
          "roleWeights": {
            "vertical": 28,
            "entry": 24,
            "plant": 22
          },
          "items": [
            {
              "id": "ob_nb_a1",
              "num": 1,
              "floorId": "2f",
              "kind": "push",
              "x1": 610,
              "y1": 260,
              "x2": 760,
              "y2": 340,
              "priority": "essentiel",
              "title": "Verticale depuis Party/Office (2F)",
              "desc": "Ouvre le plafond de Nature et Bush Ranger."
            },
            {
              "id": "ob_nb_a2",
              "num": 2,
              "floorId": "1f",
              "kind": "plant",
              "x": 655,
              "y": 300,
              "priority": "essentiel",
              "title": "Plant rapide Nature Room",
              "desc": "Plante sous couverture verticale."
            }
          ],
          "recommendedOps": [
            {
              "opId": "buck",
              "tier": "S",
              "roleTag": "Vertical",
              "reason": "Ouvre le sol de Party/Office.",
              "mission": "Prends le 2F et ouvre le sol."
            },
            {
              "opId": "osa",
              "tier": "S",
              "roleTag": "Plant",
              "reason": "Pose le bouclier dans Nature.",
              "mission": "Talon-8 dans Nature."
            },
            {
              "opId": "nomad",
              "tier": "A",
              "roleTag": "Anti-Flank",
              "reason": "Bloque les escaliers.",
              "mission": "Airjab escaliers."
            },
            {
              "opId": "ying",
              "tier": "A",
              "roleTag": "Entry",
              "reason": "Flash Bush Ranger.",
              "mission": "Candela Bush Ranger."
            },
            {
              "opId": "capitao",
              "tier": "A",
              "roleTag": "Plant",
              "reason": "Smoke le plant.",
              "mission": "Flèches smoke."
            }
          ]
        },
        "bombs": [
          {
            "label": "A",
            "x": 655,
            "y": 290,
            "floorId": "1f"
          },
          {
            "label": "B",
            "x": 745,
            "y": 290,
            "floorId": "1f"
          }
        ],
        "callouts": [
          {
            "label": "Nature",
            "x": 655,
            "y": 290,
            "floorId": "1f"
          },
          {
            "label": "Bush Ranger",
            "x": 745,
            "y": 290,
            "floorId": "1f"
          }
        ]
      }
    ]
  },
  "fortress": {
    "mapId": "fortress",
    "sites": [
      {
        "id": "dorm-briefing",
        "rank": 1,
        "tier": "S",
        "name": "1er étage · Dortoirs / Briefing",
        "shortName": "Dortoirs / Briefing",
        "primaryFloorId": "2f",
        "summary": "Site #1 de Fortress. Défends bien l’octogone (Commander/Briefing) et les murs de Dormitory face aux escaliers.",
        "prepTip": "Renforce les murs de Briefing/Dormitory et utilise la trappe Bathroom pour rotate en bas.",
        "watchOut": "Le toit et les couloirs longs à l’étage donnent des duels à longue portée : privilégie les ACOG/DMR ou Azami.",
        "defense": {
          "roleWeights": {
            "anchor": 26,
            "anti_breach": 24,
            "denial": 22,
            "intel": 20
          },
          "items": [
            {
              "id": "fo_db_1",
              "num": 1,
              "floorId": "2f",
              "kind": "renfo",
              "x1": 880,
              "y1": 417,
              "x2": 912,
              "y2": 417,
              "priority": "essentiel",
              "title": "Renfo mur Nord Briefing (Tour)",
              "desc": "Protège la salle octogonale face à l’escalier Nord.",
              "count": 5
            },
            {
              "id": "fo_db_2",
              "num": 2,
              "floorId": "2f",
              "kind": "rota",
              "x1": 912,
              "y1": 481,
              "x2": 928,
              "y2": 481,
              "priority": "essentiel",
              "title": "Rota Briefing ↔ Hall/Dorm",
              "desc": "Permet de pivoter à couvert."
            },
            {
              "id": "fo_db_3",
              "num": 3,
              "floorId": "2f",
              "kind": "renfo",
              "x1": 970,
              "y1": 530,
              "x2": 984,
              "y2": 530,
              "priority": "essentiel",
              "title": "Renfo mur Nord Dormitory",
              "desc": "Empêche de pousser depuis les bains/couloir.",
              "count": 5
            },
            {
              "id": "fo_db_4",
              "num": 4,
              "floorId": "2f",
              "kind": "hatch",
              "x": 995,
              "y": 486,
              "priority": "recommande",
              "title": "Trappe Bathroom (2F)",
              "desc": "Sert de repli rapide vers le RDC.",
              "count": 0
            }
          ],
          "recommendedOps": [
            {
              "opId": "doc",
              "tier": "S",
              "roleTag": "Anchor",
              "reason": "Parfait sur Fortress pour tenir les couloirs longs avec ACOG.",
              "mission": "Tiens les lignes de Briefing et Dormitory."
            },
            {
              "opId": "azami",
              "tier": "S",
              "roleTag": "Cover",
              "reason": "Coupe les angles dans l’octogone et Dormitory.",
              "mission": "Kiba sur les portes Briefing."
            },
            {
              "opId": "kaid",
              "tier": "A",
              "roleTag": "Anti-Breach",
              "reason": "Électrifie les murs de Briefing et Dorm.",
              "mission": "Griffe sur Briefing."
            },
            {
              "opId": "mute",
              "tier": "A",
              "roleTag": "Anti-Intel",
              "reason": "Brouille les escaliers et portes.",
              "mission": "Brouilleurs escaliers."
            },
            {
              "opId": "castle",
              "tier": "A",
              "roleTag": "Denial",
              "reason": "Ferme les longues lignes du 2F.",
              "mission": "Castle portes couloirs."
            }
          ]
        },
        "attack": {
          "roleWeights": {
            "entry": 26,
            "hard_breach": 24,
            "flank_watch": 22
          },
          "items": [
            {
              "id": "fo_db_a1",
              "num": 1,
              "floorId": "2f",
              "kind": "breach",
              "x1": 880,
              "y1": 417,
              "x2": 912,
              "y2": 417,
              "priority": "essentiel",
              "title": "Ouvrir Nord Briefing",
              "desc": "Prends le côté Nord et ouvre dans l’octogone."
            },
            {
              "id": "fo_db_a2",
              "num": 2,
              "floorId": "2f",
              "kind": "plant",
              "x": 985,
              "y": 550,
              "priority": "essentiel",
              "title": "Plant rapide Dormitory",
              "desc": "Plante sous couverture d’Osa/Nomad."
            }
          ],
          "recommendedOps": [
            {
              "opId": "ace",
              "tier": "S",
              "roleTag": "Hard Breach",
              "reason": "Ouvre les murs de Briefing/Dorm à distance.",
              "mission": "Ouvre Briefing."
            },
            {
              "opId": "nomad",
              "tier": "S",
              "roleTag": "Anti-Flank",
              "reason": "Indispensable sur Fortress qui a beaucoup de rotations.",
              "mission": "Airjabs sur les escaliers."
            },
            {
              "opId": "osa",
              "tier": "A",
              "roleTag": "Plant",
              "reason": "Pose un bouclier dans Dormitory.",
              "mission": "Talon-8 dans Dormitory."
            },
            {
              "opId": "ying",
              "tier": "A",
              "roleTag": "Entry",
              "reason": "Flash l’octogone et entre.",
              "mission": "Candela Briefing."
            },
            {
              "opId": "thatcher",
              "tier": "A",
              "roleTag": "Support",
              "reason": "Enlève Kaid sur Briefing.",
              "mission": "EMP mur Briefing."
            }
          ]
        },
        "bombs": [
          {
            "label": "A",
            "x": 985,
            "y": 550,
            "floorId": "2f"
          },
          {
            "label": "B",
            "x": 895,
            "y": 450,
            "floorId": "2f"
          }
        ],
        "callouts": [
          {
            "label": "Dormitory",
            "x": 985,
            "y": 550,
            "floorId": "2f"
          },
          {
            "label": "Briefing",
            "x": 895,
            "y": 450,
            "floorId": "2f"
          },
          {
            "label": "Bathroom",
            "x": 995,
            "y": 486,
            "floorId": "2f"
          },
          {
            "label": "Central Stairs",
            "x": 945,
            "y": 505,
            "floorId": "2f"
          }
        ]
      },
      {
        "id": "commander-bedroom",
        "rank": 2,
        "tier": "A",
        "name": "1er étage · Bureau Commandant / Chambre",
        "shortName": "Commander / Bedroom",
        "primaryFloorId": "2f",
        "summary": "Site Nord du 1er étage (Commander + Bedroom). Protège la terrasse Ouest et le couloir de Museum.",
        "prepTip": "Renforce les murs Ouest vers Museum et fais la rota entre Commander et Bedroom.",
        "watchOut": "Le balcon/toit Ouest permet d’ouvrir directement vers Commander.",
        "defense": {
          "roleWeights": {
            "anchor": 26,
            "anti_breach": 24,
            "denial": 22
          },
          "items": [
            {
              "id": "fo_cb_1",
              "num": 1,
              "floorId": "2f",
              "kind": "renfo",
              "x1": 872,
              "y1": 422,
              "x2": 872,
              "y2": 478,
              "priority": "essentiel",
              "title": "Renfo mur Ouest Museum/Commander",
              "desc": "Protège contre la poussée Ouest.",
              "count": 5
            },
            {
              "id": "fo_cb_2",
              "num": 2,
              "floorId": "2f",
              "kind": "rota",
              "x1": 920,
              "y1": 417,
              "x2": 952,
              "y2": 417,
              "priority": "essentiel",
              "title": "Rota Commander ↔ Bedroom",
              "desc": "Passage direct entre les 2 sites."
            },
            {
              "id": "fo_cb_3",
              "floorId": "2f",
              "kind": "renfo",
              "count": 5,
              "x1": 985,
              "y1": 400,
              "x2": 985,
              "y2": 455,
              "priority": "essentiel",
              "title": "Renfo 5x murs Est Bedroom / Briefing",
              "desc": "Complète les 10/10 renfos pour isoler Bedroom du couloir central.",
              "num": 3
            }
          ],
          "recommendedOps": [
            {
              "opId": "kaid",
              "tier": "S",
              "roleTag": "Anti-Breach",
              "reason": "Électrifie les murs de Commander.",
              "mission": "Griffe sur Commander."
            },
            {
              "opId": "doc",
              "tier": "S",
              "roleTag": "Anchor",
              "reason": "Tiens les lignes longues de Museum.",
              "mission": "Anchor Bedroom."
            },
            {
              "opId": "azami",
              "tier": "A",
              "roleTag": "Cover",
              "reason": "Kiba sur les portes Commander.",
              "mission": "Coupe la terrasse."
            },
            {
              "opId": "mute",
              "tier": "A",
              "roleTag": "Anti-Intel",
              "reason": "Brouille les drones.",
              "mission": "Brouilleurs entrées."
            },
            {
              "opId": "castle",
              "tier": "A",
              "roleTag": "Denial",
              "reason": "Ferme les accès extérieurs.",
              "mission": "Castle portes."
            }
          ]
        },
        "attack": {
          "roleWeights": {
            "hard_breach": 26,
            "entry": 24,
            "flank_watch": 22
          },
          "items": [
            {
              "id": "fo_cb_a1",
              "num": 1,
              "floorId": "2f",
              "kind": "breach",
              "x1": 872,
              "y1": 422,
              "x2": 872,
              "y2": 478,
              "priority": "essentiel",
              "title": "Ouvrir mur Ouest Commander",
              "desc": "Ouvre depuis Museum/Terrasse."
            },
            {
              "id": "fo_cb_a2",
              "num": 2,
              "floorId": "2f",
              "kind": "plant",
              "x": 940,
              "y": 445,
              "priority": "essentiel",
              "title": "Plant rapide Bedroom",
              "desc": "Plante derrière le lit."
            }
          ],
          "recommendedOps": [
            {
              "opId": "ace",
              "tier": "S",
              "roleTag": "Hard Breach",
              "reason": "Ouvre le mur Ouest.",
              "mission": "Ouvre Commander."
            },
            {
              "opId": "nomad",
              "tier": "S",
              "roleTag": "Anti-Flank",
              "reason": "Coupe les retours par Central Stairs.",
              "mission": "Airjabs escaliers."
            },
            {
              "opId": "osa",
              "tier": "A",
              "roleTag": "Plant",
              "reason": "Pose un bouclier dans Bedroom.",
              "mission": "Couvre le plant."
            },
            {
              "opId": "thatcher",
              "tier": "A",
              "roleTag": "Support",
              "reason": "EMP mur Commander.",
              "mission": "Aide Ace."
            },
            {
              "opId": "ying",
              "tier": "A",
              "roleTag": "Entry",
              "reason": "Flash Bedroom.",
              "mission": "Candela Bedroom."
            }
          ]
        },
        "bombs": [
          {
            "label": "A",
            "x": 895,
            "y": 430,
            "floorId": "2f"
          },
          {
            "label": "B",
            "x": 950,
            "y": 445,
            "floorId": "2f"
          }
        ],
        "callouts": [
          {
            "label": "Commander",
            "x": 895,
            "y": 430,
            "floorId": "2f"
          },
          {
            "label": "Bedroom",
            "x": 950,
            "y": 445,
            "floorId": "2f"
          },
          {
            "label": "Museum",
            "x": 855,
            "y": 465,
            "floorId": "2f"
          }
        ]
      },
      {
        "id": "hammam-shisha",
        "rank": 3,
        "tier": "B",
        "name": "RDC · Hammam / Chicha",
        "shortName": "Hammam / Shisha",
        "primaryFloorId": "1f",
        "summary": "Site Nord-Est du RDC. Défends le 2F au-dessus (Bedroom/Bathroom) pour éviter la verticale.",
        "prepTip": "Renforce les murs vers Courtyard et ouvre une rota entre Shisha et Hammam.",
        "watchOut": "Le plafond est destructible depuis Bedroom.",
        "defense": {
          "roleWeights": {
            "anchor": 25,
            "roamer": 24,
            "denial": 22
          },
          "items": [
            {
              "id": "fo_hs_1",
              "num": 1,
              "floorId": "1f",
              "kind": "renfo",
              "x1": 936,
              "y1": 383,
              "x2": 952,
              "y2": 383,
              "priority": "essentiel",
              "title": "Renfo mur Nord Shisha",
              "desc": "Bloque l’entrée depuis l’extérieur Nord.",
              "count": 3
            },
            {
              "id": "fo_hs_2",
              "num": 2,
              "floorId": "1f",
              "kind": "rota",
              "x1": 965,
              "y1": 430,
              "x2": 965,
              "y2": 465,
              "priority": "essentiel",
              "title": "Rota Shisha ↔ Hammam",
              "desc": "Permet de tourner à couvert."
            }
          ],
          "recommendedOps": [
            {
              "opId": "azami",
              "tier": "S",
              "roleTag": "Cover",
              "reason": "Cover dans Hammam.",
              "mission": "Kiba dans Hammam."
            },
            {
              "opId": "smoke",
              "tier": "S",
              "roleTag": "Denial",
              "reason": "Bloque le plant dans Shisha.",
              "mission": "Tiens Shisha."
            },
            {
              "opId": "mute",
              "tier": "A",
              "roleTag": "Anti-Intel",
              "reason": "Brouille le RDC.",
              "mission": "Brouilleurs portes."
            },
            {
              "opId": "doc",
              "tier": "A",
              "roleTag": "Anchor",
              "reason": "Tiens les longs couloirs.",
              "mission": "Anchor Hammam."
            },
            {
              "opId": "castle",
              "tier": "A",
              "roleTag": "Denial",
              "reason": "Ferme les portes extérieures.",
              "mission": "Castle portes Nord."
            }
          ]
        },
        "attack": {
          "roleWeights": {
            "vertical": 28,
            "entry": 24,
            "plant": 22
          },
          "items": [
            {
              "id": "fo_hs_a1",
              "num": 1,
              "floorId": "2f",
              "kind": "push",
              "x1": 935,
              "y1": 420,
              "x2": 1005,
              "y2": 475,
              "priority": "essentiel",
              "title": "Verticale depuis Bedroom (2F)",
              "desc": "Ouvre le plafond de Hammam/Shisha."
            },
            {
              "id": "fo_hs_a2",
              "num": 2,
              "floorId": "1f",
              "kind": "plant",
              "x": 975,
              "y": 445,
              "priority": "essentiel",
              "title": "Plant rapide Hammam",
              "desc": "Plante sous couverture verticale."
            }
          ],
          "recommendedOps": [
            {
              "opId": "buck",
              "tier": "S",
              "roleTag": "Vertical",
              "reason": "Ouvre le sol de Bedroom.",
              "mission": "Prends le 2F et ouvre le sol."
            },
            {
              "opId": "osa",
              "tier": "S",
              "roleTag": "Plant",
              "reason": "Pose un bouclier dans Hammam.",
              "mission": "Talon-8 Hammam."
            },
            {
              "opId": "nomad",
              "tier": "A",
              "roleTag": "Anti-Flank",
              "reason": "Couvre les escaliers.",
              "mission": "Airjabs escaliers."
            },
            {
              "opId": "ying",
              "tier": "A",
              "roleTag": "Entry",
              "reason": "Flash Hammam.",
              "mission": "Candela Hammam."
            },
            {
              "opId": "capitao",
              "tier": "A",
              "roleTag": "Plant",
              "reason": "Smoke le plant.",
              "mission": "Flèches smoke."
            }
          ]
        },
        "bombs": [
          {
            "label": "A",
            "x": 980,
            "y": 455,
            "floorId": "1f"
          },
          {
            "label": "B",
            "x": 945,
            "y": 415,
            "floorId": "1f"
          }
        ],
        "callouts": [
          {
            "label": "Hammam",
            "x": 980,
            "y": 455,
            "floorId": "1f"
          },
          {
            "label": "Shisha",
            "x": 945,
            "y": 415,
            "floorId": "1f"
          }
        ]
      },
      {
        "id": "kitchen-cafeteria",
        "rank": 4,
        "tier": "B",
        "name": "RDC · Cuisine / Cafétéria",
        "shortName": "Cuisine / Cafét.",
        "primaryFloorId": "1f",
        "summary": "Site Sud du RDC. Protège le mur Sud face au jardin et garde un œil sur Dormitory au-dessus.",
        "prepTip": "Renforce les murs Sud et ouvre la rota entre Kitchen et Cafétéria.",
        "watchOut": "Le plafond est soft sous Dormitory.",
        "defense": {
          "roleWeights": {
            "anchor": 25,
            "denial": 24,
            "roamer": 22
          },
          "items": [
            {
              "id": "fo_kc_1",
              "num": 1,
              "floorId": "1f",
              "kind": "rota",
              "x1": 924,
              "y1": 495,
              "x2": 924,
              "y2": 530,
              "priority": "essentiel",
              "title": "Rota Dining/Cafétéria ↔ Kitchen",
              "desc": "Passage direct entre les 2 pièces."
            },
            {
              "id": "fo_kc_2",
              "num": 2,
              "floorId": "1f",
              "kind": "renfo",
              "x1": 946,
              "y1": 611,
              "x2": 964,
              "y2": 611,
              "priority": "essentiel",
              "title": "Renfo mur Sud Cafétéria",
              "desc": "Bloque l’ouverture depuis la cour Sud.",
              "count": 3
            }
          ],
          "recommendedOps": [
            {
              "opId": "azami",
              "tier": "S",
              "roleTag": "Cover",
              "reason": "Cover dans Kitchen.",
              "mission": "Kiba sur les portes."
            },
            {
              "opId": "smoke",
              "tier": "S",
              "roleTag": "Denial",
              "reason": "Stoppe le plant dans Kitchen.",
              "mission": "Tiens Kitchen."
            },
            {
              "opId": "mute",
              "tier": "A",
              "roleTag": "Anti-Intel",
              "reason": "Brouille le RDC Sud.",
              "mission": "Brouilleurs portes."
            },
            {
              "opId": "kaid",
              "tier": "A",
              "roleTag": "Anti-Breach",
              "reason": "Électrifie les murs Sud.",
              "mission": "Griffe murs Sud."
            },
            {
              "opId": "doc",
              "tier": "A",
              "roleTag": "Anchor",
              "reason": "Soin + ACOG.",
              "mission": "Anchor Cafétéria."
            }
          ]
        },
        "attack": {
          "roleWeights": {
            "vertical": 28,
            "entry": 24,
            "plant": 22
          },
          "items": [
            {
              "id": "fo_kc_a1",
              "num": 1,
              "floorId": "2f",
              "kind": "push",
              "x1": 950,
              "y1": 515,
              "x2": 1020,
              "y2": 580,
              "priority": "essentiel",
              "title": "Verticale depuis Dormitory (2F)",
              "desc": "Ouvre le plafond au-dessus de Kitchen/Cafétéria."
            },
            {
              "id": "fo_kc_a2",
              "num": 2,
              "floorId": "1f",
              "kind": "plant",
              "x": 970,
              "y": 515,
              "priority": "essentiel",
              "title": "Plant rapide Kitchen",
              "desc": "Plante sous couverture verticale."
            }
          ],
          "recommendedOps": [
            {
              "opId": "buck",
              "tier": "S",
              "roleTag": "Vertical",
              "reason": "Ouvre le sol depuis Dormitory.",
              "mission": "Prends Dormitory et ouvre le sol."
            },
            {
              "opId": "osa",
              "tier": "S",
              "roleTag": "Plant",
              "reason": "Pose un bouclier dans Kitchen.",
              "mission": "Talon-8 Kitchen."
            },
            {
              "opId": "nomad",
              "tier": "A",
              "roleTag": "Anti-Flank",
              "reason": "Couvre les escaliers.",
              "mission": "Airjabs escaliers."
            },
            {
              "opId": "ying",
              "tier": "A",
              "roleTag": "Entry",
              "reason": "Flash Kitchen.",
              "mission": "Candela Kitchen."
            },
            {
              "opId": "capitao",
              "tier": "A",
              "roleTag": "Plant",
              "reason": "Smoke le plant.",
              "mission": "Flèches smoke."
            }
          ]
        },
        "bombs": [
          {
            "label": "A",
            "x": 965,
            "y": 515,
            "floorId": "1f"
          },
          {
            "label": "B",
            "x": 955,
            "y": 575,
            "floorId": "1f"
          }
        ],
        "callouts": [
          {
            "label": "Kitchen",
            "x": 965,
            "y": 515,
            "floorId": "1f"
          },
          {
            "label": "Cafétéria",
            "x": 955,
            "y": 575,
            "floorId": "1f"
          }
        ]
      }
    ]
  },
  "lair": {
    "mapId": "lair",
    "sites": [
      {
        "id": "lab-labsupport",
        "rank": 1,
        "tier": "S",
        "name": "Sous-sol · Labo / Lab Support",
        "shortName": "Lab / Lab Support",
        "primaryFloorId": "b1",
        "summary": "Site #1 de Lair. Lab et Lab Support sont compacts et se défendent très bien en gardant le contrôle de Warehouse/Toxic à l’Est.",
        "prepTip": "Renforce les murs Sud de Lab Support face à Warehouse et ouvre la rota entre Lab (bleu) et Lab Support (gris).",
        "watchOut": "Les trappes venant du RDC (Bunks / Operations) et l’entrée par Toxic/Boat à droite mettent vite la pression.",
        "defense": {
          "roleWeights": {
            "anchor": 26,
            "denial": 26,
            "anti_breach": 24,
            "trap": 20
          },
          "items": [
            {
              "id": "la_ll_1",
              "num": 1,
              "floorId": "b1",
              "kind": "rota",
              "x1": 760,
              "y1": 360,
              "x2": 760,
              "y2": 470,
              "priority": "essentiel",
              "title": "Rota Lab (bleu) ↔ Lab Support",
              "desc": "Ouvre ce mur central pour tourner vite entre les deux salles du labo."
            },
            {
              "id": "la_ll_2",
              "num": 2,
              "floorId": "b1",
              "kind": "renfo",
              "x1": 775,
              "y1": 550,
              "x2": 1030,
              "y2": 550,
              "priority": "essentiel",
              "title": "Renfo mur Sud Lab Support",
              "desc": "Empêche de percer depuis le couloir Sud / Storage.",
              "count": 5
            },
            {
              "id": "la_ll_3",
              "num": 3,
              "floorId": "b1",
              "kind": "renfo",
              "x1": 1065,
              "y1": 310,
              "x2": 1065,
              "y2": 495,
              "priority": "essentiel",
              "title": "Renfo mur Est Lab Support (Warehouse)",
              "desc": "Bloque l’entrée depuis le côté bateau/entrepôt à l’Est.",
              "count": 5
            },
            {
              "id": "la_ll_4",
              "num": 4,
              "floorId": "b1",
              "kind": "gadget",
              "x": 560,
              "y": 420,
              "icon": "assets/gadget/Smoke.webp",
              "priority": "essentiel",
              "title": "Anchor Smoke / Azami dans Lab",
              "desc": "Joue autour des piliers centraux de Lab pour stopper le plant."
            }
          ],
          "recommendedOps": [
            {
              "opId": "mute",
              "tier": "S",
              "roleTag": "Anti-Intel",
              "reason": "Lair est immense : Mute coupe les drones et protège les murs du labo.",
              "mission": "Pose tes brouilleurs aux portes Lab et Warehouse."
            },
            {
              "opId": "azami",
              "tier": "S",
              "roleTag": "Cover",
              "reason": "Kiba sur les piliers et portes de Lab Support.",
              "mission": "Pose tes Kiba face à Warehouse."
            },
            {
              "opId": "smoke",
              "tier": "S",
              "roleTag": "Denial",
              "reason": "Arrête le plant autour des tables de Lab.",
              "mission": "Tiens Lab et garde tes gaz."
            },
            {
              "opId": "kaid",
              "tier": "A",
              "roleTag": "Anti-Breach",
              "reason": "Électrifie les trappes au RDC et les murs de Lab Support.",
              "mission": "Griffe sur le mur Est et les trappes."
            },
            {
              "opId": "fenrir",
              "tier": "A",
              "roleTag": "Piège",
              "reason": "F-NATT dans les couloirs sombres du sous-sol.",
              "mission": "Pose tes mines aux accès Sud et Est."
            }
          ]
        },
        "attack": {
          "roleWeights": {
            "hard_breach": 28,
            "flank_watch": 24,
            "entry": 24
          },
          "items": [
            {
              "id": "la_ll_a1",
              "num": 1,
              "floorId": "b1",
              "kind": "breach",
              "x1": 1065,
              "y1": 310,
              "x2": 1065,
              "y2": 495,
              "priority": "essentiel",
              "title": "Ouvrir mur Est Warehouse → Lab Support",
              "desc": "Prends le côté Warehouse/Boat et ouvre Lab Support."
            },
            {
              "id": "la_ll_a2",
              "num": 2,
              "floorId": "b1",
              "kind": "plant",
              "x": 640,
              "y": 430,
              "priority": "essentiel",
              "title": "Plant rapide derrière pilier Lab",
              "desc": "Plante sous couverture d’Osa/Nomad."
            }
          ],
          "recommendedOps": [
            {
              "opId": "ace",
              "tier": "S",
              "roleTag": "Hard Breach",
              "reason": "Ouvre les murs de Lab Support à distance.",
              "mission": "Ouvre le mur Est Warehouse."
            },
            {
              "opId": "nomad",
              "tier": "S",
              "roleTag": "Anti-Flank",
              "reason": "Indispensable sur Lair pour empêcher les flancs par les nombreux escaliers.",
              "mission": "Airjabs sur les escaliers."
            },
            {
              "opId": "osa",
              "tier": "A",
              "roleTag": "Plant",
              "reason": "Pose un bouclier dans Lab/Lab Support.",
              "mission": "Couvre le plant."
            },
            {
              "opId": "thatcher",
              "tier": "A",
              "roleTag": "Support",
              "reason": "Nettoie Mute/Kaid sur le sous-sol.",
              "mission": "EMP mur Lab Support."
            },
            {
              "opId": "grim",
              "tier": "A",
              "roleTag": "Intel",
              "reason": "Ruches pour débusquer les anchors derrière les piliers.",
              "mission": "Grim sur les coins de Lab."
            }
          ]
        },
        "bombs": [
          {
            "label": "A",
            "x": 640,
            "y": 430,
            "floorId": "b1"
          },
          {
            "label": "B",
            "x": 920,
            "y": 430,
            "floorId": "b1"
          }
        ],
        "callouts": [
          {
            "label": "Lab (Bleu)",
            "x": 600,
            "y": 420,
            "floorId": "b1"
          },
          {
            "label": "Lab Support",
            "x": 910,
            "y": 420,
            "floorId": "b1"
          },
          {
            "label": "Warehouse",
            "x": 1150,
            "y": 420,
            "floorId": "b1"
          },
          {
            "label": "Storage",
            "x": 860,
            "y": 630,
            "floorId": "b1"
          },
          {
            "label": "Boat / Toxic",
            "x": 1220,
            "y": 580,
            "floorId": "b1"
          }
        ]
      },
      {
        "id": "r6-master",
        "rank": 2,
        "tier": "A",
        "name": "1er étage · R6 Room / Master (Office)",
        "shortName": "R6 / Master",
        "primaryFloorId": "2f",
        "summary": "Site #2 à l’étage de Lair. Contrôle la salle centrale au logo KERES (R6 Room) et le balcon Est.",
        "prepTip": "Renforce les murs autour de R6 Room et ouvre une rota vers Master/Office à l’Est.",
        "watchOut": "Le balcon Sud devant R6 Room et les portes Est permettent une prise rapide si personne ne tient le centre.",
        "defense": {
          "roleWeights": {
            "anchor": 26,
            "denial": 24,
            "anti_utility": 22
          },
          "items": [
            {
              "id": "la_rm_1",
              "num": 1,
              "floorId": "2f",
              "kind": "rota",
              "x1": 935,
              "y1": 330,
              "x2": 935,
              "y2": 470,
              "priority": "essentiel",
              "title": "Rota R6 Room ↔ Master/Office",
              "desc": "Passage central entre la salle KERES et l’aile Est."
            },
            {
              "id": "la_rm_2",
              "num": 2,
              "floorId": "2f",
              "kind": "renfo",
              "x1": 685,
              "y1": 520,
              "x2": 915,
              "y2": 520,
              "priority": "essentiel",
              "title": "Renfo mur Sud R6 Room (Balcon)",
              "desc": "Protège le centre contre les entrées Sud.",
              "count": 5
            },
            {
              "id": "la_rm_3",
              "num": 3,
              "floorId": "2f",
              "kind": "gadget",
              "x": 780,
              "y": 420,
              "icon": "assets/gadget/Azami.webp",
              "priority": "essentiel",
              "title": "Kiba sur la salle R6",
              "desc": "Coupe les angles depuis la porte Sud."
            },
            {
              "id": "la_rm_4",
              "floorId": "2f",
              "kind": "renfo",
              "count": 5,
              "x1": 685,
              "y1": 240,
              "x2": 685,
              "y2": 470,
              "priority": "essentiel",
              "title": "Renfo 5x murs Ouest & Nord R6/Master",
              "desc": "Complète les 10/10 renfos pour tenir le 2F.",
              "num": 4
            }
          ],
          "recommendedOps": [
            {
              "opId": "azami",
              "tier": "S",
              "roleTag": "Cover",
              "reason": "Indispensable dans la grande salle R6.",
              "mission": "Kiba sur les portes R6."
            },
            {
              "opId": "doc",
              "tier": "S",
              "roleTag": "Anchor",
              "reason": "Tiens les longues lignes du 2F.",
              "mission": "Anchor Master."
            },
            {
              "opId": "mute",
              "tier": "A",
              "roleTag": "Anti-Intel",
              "reason": "Coupe l’info sur Lair 2F.",
              "mission": "Brouilleurs portes."
            },
            {
              "opId": "kaid",
              "tier": "A",
              "roleTag": "Anti-Breach",
              "reason": "Électrifie les murs de R6.",
              "mission": "Griffe R6."
            },
            {
              "opId": "smoke",
              "tier": "A",
              "roleTag": "Denial",
              "reason": "Bloque le plant dans R6.",
              "mission": "Tiens R6."
            }
          ]
        },
        "attack": {
          "roleWeights": {
            "entry": 26,
            "hard_breach": 24,
            "flank_watch": 24
          },
          "items": [
            {
              "id": "la_rm_a1",
              "num": 1,
              "floorId": "2f",
              "kind": "push",
              "x1": 790,
              "y1": 750,
              "x2": 790,
              "y2": 560,
              "priority": "essentiel",
              "title": "Push Balcon Sud → R6 Room",
              "desc": "Prends le contrôle de la salle KERES."
            },
            {
              "id": "la_rm_a2",
              "num": 2,
              "floorId": "2f",
              "kind": "plant",
              "x": 790,
              "y": 615,
              "priority": "essentiel",
              "title": "Plant rapide R6 Room",
              "desc": "Plante sous couverture d’Osa/Nomad."
            }
          ],
          "recommendedOps": [
            {
              "opId": "osa",
              "tier": "S",
              "roleTag": "Plant",
              "reason": "Entre dans R6 avec son bouclier.",
              "mission": "Talon-8 dans R6."
            },
            {
              "opId": "nomad",
              "tier": "S",
              "roleTag": "Anti-Flank",
              "reason": "Bloque les nombreux escaliers de Lair.",
              "mission": "Airjabs escaliers."
            },
            {
              "opId": "ace",
              "tier": "A",
              "roleTag": "Hard Breach",
              "reason": "Ouvre les murs de R6/Master.",
              "mission": "Ouvre Master."
            },
            {
              "opId": "ying",
              "tier": "A",
              "roleTag": "Entry",
              "reason": "Flash R6 et entre.",
              "mission": "Candela R6."
            },
            {
              "opId": "thatcher",
              "tier": "A",
              "roleTag": "Support",
              "reason": "EMP murs R6.",
              "mission": "Aide Ace."
            }
          ]
        },
        "bombs": [
          {
            "label": "A",
            "x": 785,
            "y": 420,
            "floorId": "2f"
          },
          {
            "label": "B",
            "x": 1080,
            "y": 420,
            "floorId": "2f"
          }
        ],
        "callouts": [
          {
            "label": "R6 Room",
            "x": 785,
            "y": 410,
            "floorId": "2f"
          },
          {
            "label": "Master / Office",
            "x": 1085,
            "y": 410,
            "floorId": "2f"
          },
          {
            "label": "Balcon Sud",
            "x": 790,
            "y": 630,
            "floorId": "2f"
          }
        ]
      },
      {
        "id": "bunks-briefing",
        "rank": 3,
        "tier": "A",
        "name": "RDC · Dortoirs / Briefing (Bunks)",
        "shortName": "Bunks / Briefing",
        "primaryFloorId": "1f",
        "summary": "Site Nord-Est du RDC (Bunks + Briefing). Protège le 2F au-dessus et tiens le couloir central.",
        "prepTip": "Fais la rota entre Bunks et Briefing et renforce les murs face au hall central.",
        "watchOut": "Le plafond est soft sous Master/Office (2F).",
        "defense": {
          "roleWeights": {
            "anchor": 25,
            "roamer": 24,
            "denial": 22
          },
          "items": [
            {
              "id": "la_bb_1",
              "num": 1,
              "floorId": "1f",
              "kind": "rota",
              "x1": 1140,
              "y1": 180,
              "x2": 1140,
              "y2": 330,
              "priority": "essentiel",
              "title": "Rota Briefing ↔ Bunks",
              "desc": "Passage direct entre les deux pièces à l’Est."
            },
            {
              "id": "la_bb_2",
              "num": 2,
              "floorId": "1f",
              "kind": "renfo",
              "x1": 935,
              "y1": 180,
              "x2": 935,
              "y2": 340,
              "priority": "essentiel",
              "title": "Renfo mur Ouest Briefing (Hall)",
              "desc": "Protège les joueurs contre le couloir central.",
              "count": 4
            }
          ],
          "recommendedOps": [
            {
              "opId": "azami",
              "tier": "S",
              "roleTag": "Cover",
              "reason": "Cover dans Bunks et Briefing.",
              "mission": "Kiba sur les lits."
            },
            {
              "opId": "mute",
              "tier": "S",
              "roleTag": "Anti-Intel",
              "reason": "Coupe l’info au RDC.",
              "mission": "Brouilleurs portes."
            },
            {
              "opId": "smoke",
              "tier": "A",
              "roleTag": "Denial",
              "reason": "Bloque le plant dans Briefing.",
              "mission": "Tiens Briefing."
            },
            {
              "opId": "valkyrie",
              "tier": "A",
              "roleTag": "Roam",
              "reason": "Défend le 2F au-dessus.",
              "mission": "Tiens Master (2F)."
            },
            {
              "opId": "fenrir",
              "tier": "A",
              "roleTag": "Piège",
              "reason": "F-NATT aux portes de Bunks.",
              "mission": "Piège les portes."
            }
          ]
        },
        "attack": {
          "roleWeights": {
            "vertical": 28,
            "entry": 24,
            "flank_watch": 22
          },
          "items": [
            {
              "id": "la_bb_a1",
              "num": 1,
              "floorId": "2f",
              "kind": "push",
              "x1": 980,
              "y1": 260,
              "x2": 1260,
              "y2": 450,
              "priority": "essentiel",
              "title": "Verticale depuis Master (2F)",
              "desc": "Ouvre le plafond de Bunks et Briefing."
            },
            {
              "id": "la_bb_a2",
              "num": 2,
              "floorId": "1f",
              "kind": "plant",
              "x": 1185,
              "y": 275,
              "priority": "essentiel",
              "title": "Plant rapide Bunks",
              "desc": "Plante sous couverture verticale."
            }
          ],
          "recommendedOps": [
            {
              "opId": "buck",
              "tier": "S",
              "roleTag": "Vertical",
              "reason": "Ouvre le plafond depuis Master.",
              "mission": "Prends le 2F et ouvre le sol."
            },
            {
              "opId": "nomad",
              "tier": "S",
              "roleTag": "Anti-Flank",
              "reason": "Bloque les escaliers de Lair.",
              "mission": "Airjabs escaliers."
            },
            {
              "opId": "osa",
              "tier": "A",
              "roleTag": "Plant",
              "reason": "Pose un bouclier dans Briefing.",
              "mission": "Couvre le plant."
            },
            {
              "opId": "ying",
              "tier": "A",
              "roleTag": "Entry",
              "reason": "Flash Bunks.",
              "mission": "Candela Bunks."
            },
            {
              "opId": "ace",
              "tier": "A",
              "roleTag": "Hard Breach",
              "reason": "Ouvre les murs de Briefing.",
              "mission": "Ouvre Briefing."
            }
          ]
        },
        "bombs": [
          {
            "label": "A",
            "x": 1185,
            "y": 270,
            "floorId": "1f"
          },
          {
            "label": "B",
            "x": 1040,
            "y": 265,
            "floorId": "1f"
          }
        ],
        "callouts": [
          {
            "label": "Bunks",
            "x": 1190,
            "y": 265,
            "floorId": "1f"
          },
          {
            "label": "Briefing",
            "x": 1030,
            "y": 265,
            "floorId": "1f"
          },
          {
            "label": "Hall Central",
            "x": 840,
            "y": 310,
            "floorId": "1f"
          }
        ]
      },
      {
        "id": "armory-weapons",
        "rank": 4,
        "tier": "B",
        "name": "RDC · Armurerie / Armes (Armory/Weapons)",
        "shortName": "Armory / Weapons",
        "primaryFloorId": "1f",
        "summary": "Site Ouest du RDC (avec l’écran coloré et les racks d’armes). Ferme l’accès extérieur Ouest.",
        "prepTip": "Renforce les murs Ouest face à la cour et ouvre la rota entre Armory et Weapons.",
        "watchOut": "Le grand mur Ouest donne sur l’extérieur.",
        "defense": {
          "roleWeights": {
            "anchor": 25,
            "anti_breach": 24,
            "denial": 22
          },
          "items": [
            {
              "id": "la_aw_1",
              "num": 1,
              "floorId": "1f",
              "kind": "rota",
              "x1": 260,
              "y1": 485,
              "x2": 560,
              "y2": 485,
              "priority": "essentiel",
              "title": "Rota Armory ↔ Weapons",
              "desc": "Passage couvert entre les deux salles Ouest."
            },
            {
              "id": "la_aw_2",
              "num": 2,
              "floorId": "1f",
              "kind": "renfo",
              "x1": 590,
              "y1": 220,
              "x2": 590,
              "y2": 460,
              "priority": "essentiel",
              "title": "Renfo mur Est Armory (Hall)",
              "desc": "Coupe la ligne du couloir central.",
              "count": 5
            }
          ],
          "recommendedOps": [
            {
              "opId": "azami",
              "tier": "S",
              "roleTag": "Cover",
              "reason": "Cover dans Weapons.",
              "mission": "Kiba sur les tables."
            },
            {
              "opId": "kaid",
              "tier": "S",
              "roleTag": "Anti-Breach",
              "reason": "Électrifie les murs d’Armory.",
              "mission": "Griffe Armory."
            },
            {
              "opId": "mute",
              "tier": "A",
              "roleTag": "Anti-Intel",
              "reason": "Brouille les drones Ouest.",
              "mission": "Brouilleurs portes."
            },
            {
              "opId": "smoke",
              "tier": "A",
              "roleTag": "Denial",
              "reason": "Stoppe le plant dans Weapons.",
              "mission": "Tiens Weapons."
            },
            {
              "opId": "fenrir",
              "tier": "A",
              "roleTag": "Piège",
              "reason": "F-NATT aux portes Ouest.",
              "mission": "Piège les entrées."
            }
          ]
        },
        "attack": {
          "roleWeights": {
            "hard_breach": 26,
            "entry": 24,
            "plant": 24
          },
          "items": [
            {
              "id": "la_aw_a1",
              "num": 1,
              "floorId": "1f",
              "kind": "push",
              "x1": 120,
              "y1": 580,
              "x2": 340,
              "y2": 580,
              "priority": "essentiel",
              "title": "Push Porte Ouest → Weapons",
              "desc": "Entre par l’Ouest dans Weapons."
            },
            {
              "id": "la_aw_a2",
              "num": 2,
              "floorId": "1f",
              "kind": "plant",
              "x": 390,
              "y": 590,
              "priority": "essentiel",
              "title": "Plant rapide Weapons",
              "desc": "Plante derrière l’écran/rack."
            }
          ],
          "recommendedOps": [
            {
              "opId": "osa",
              "tier": "S",
              "roleTag": "Plant",
              "reason": "Entre dans Weapons avec son bouclier.",
              "mission": "Talon-8 dans Weapons."
            },
            {
              "opId": "ace",
              "tier": "S",
              "roleTag": "Hard Breach",
              "reason": "Ouvre les murs de Weapons/Armory.",
              "mission": "Ouvre Armory."
            },
            {
              "opId": "nomad",
              "tier": "A",
              "roleTag": "Anti-Flank",
              "reason": "Bloque les escaliers Ouest.",
              "mission": "Airjabs escaliers."
            },
            {
              "opId": "ying",
              "tier": "A",
              "roleTag": "Entry",
              "reason": "Flash Weapons.",
              "mission": "Candela Weapons."
            },
            {
              "opId": "thatcher",
              "tier": "A",
              "roleTag": "Support",
              "reason": "EMP murs Armory.",
              "mission": "Aide Ace."
            }
          ]
        },
        "bombs": [
          {
            "label": "A",
            "x": 390,
            "y": 350,
            "floorId": "1f"
          },
          {
            "label": "B",
            "x": 390,
            "y": 585,
            "floorId": "1f"
          }
        ],
        "callouts": [
          {
            "label": "Armory",
            "x": 390,
            "y": 340,
            "floorId": "1f"
          },
          {
            "label": "Weapons",
            "x": 390,
            "y": 585,
            "floorId": "1f"
          },
          {
            "label": "Hall Central",
            "x": 670,
            "y": 420,
            "floorId": "1f"
          }
        ]
      }
    ]
  }
});
