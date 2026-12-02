# R6 Tactical Hub

[![Live App](https://img.shields.io/badge/Live-r6.mmage.fr-e84f26?style=for-the-badge)](https://r6.mmage.fr)
[![Maps](https://img.shields.io/badge/Maps-14%20Calibr%C3%A9es-18181b?style=for-the-badge)](#maps-couvertes)
[![Bomb Sites](https://img.shields.io/badge/Bomb%20Sites-56%20(DEF%20%26%20ATK)-18181b?style=for-the-badge)](#fonctionnalit%C3%A9s)
[![Stack](https://img.shields.io/badge/100%25%20Statique-Z%C3%A9ro%20Backend-22c55e?style=for-the-badge)](#architecture-du-projet)
[![Deploy](https://img.shields.io/badge/Deploy-GitHub%20Pages-2563eb?style=for-the-badge)](#d%C3%A9ployer-son-propre-fork-github-pages)

Compagnon tactique interactif pour **Rainbow Six Siege** : plans 2D calibrés, guides Défense & Attaque par bomb site, tableau tactique SVG temps réel et recommandations d'opérateurs adaptées aux profils d'une squad.

**Démo en ligne :** [https://r6.mmage.fr](https://r6.mmage.fr)

---

## Fonctionnalités

### 1. Guides tactiques calibrés sur plans 2D (14 maps · 56 sites)
- **Plans vectoriels alignés (`1600×900`)** : chaque renforcement, rotation, headhole, trappe, brèche, ligne de tir et zone de plant est positionné sur les blueprints officiels avec repérage bidirectionnel entre la checklist et le schéma.
- **Classement des sites (`#1` à `#4`)** : priorité compétitive des bomb sites pour préparer la défense ou anticiper les picks adverses.
- **Défense & Attaque** : conseils tactiques en français par site, compteurs d'actions par étage (trappes, verticaux, renfos) et changement d'étage automatique lors de la sélection d'une instruction.

### 2. Recommandation d'opérateurs & Compo Squad
- **Multi-profils locaux** : création et édition de profils joueurs avec *Mains*, agents de confort, K/D, Win Rate (WR%) et Headshot Rate (HS%).
- **Top 3 Agents par site & par map** : algorithme client (`R6Recommender`) qui croise les rôles clés du site avec les statistiques et affinités du joueur actif.
- **Compo Squad sans doublons** : proposition automatique d'une composition d'équipe équilibrée à partir de l'ensemble des profils enregistrés.

### 3. Tableau tactique libre & partage instantané
- **Mode Dessin SVG** : tracés à main levée/lignes, flèches, zones et **40 icônes de gadgets/opérateurs** (`assets/gadget/`), avec annulation chronologique, zoom/pan fluide et auto-focus intelligent sur le bâtiment.
- **Sauvegarde et partage sans compte** : persistance automatique dans `localStorage`, notes par site, export/import complet en JSON et liens profonds par hash URL (`#map=...&site=...&side=...`) pour partager une strat sur Discord en un clic.

---

## Maps couvertes

14 maps compétitives/Ranked intégralement calibrées (4 bomb sites chacune, soit 56 sites en Défense et 56 plans en Attaque) :

- **Bank** · **Oregon** · **Clubhouse** · **Chalet** · **Border**
- **Consulate (Rework)** · **Villa** · **Kafe Dostoyevsky** · **Kanal**
- **Coastline** · **Nighthaven Labs** · **Outback** · **Fortress** · **Lair**

---

## Lancer en local

Le projet est 100 % statique (HTML/CSS/JS vanilla, aucun build ni base de données requis).

```bash
git clone https://github.com/melvinmage/r6-tactical.git
cd r6-tactical
```

Servez ensuite le dossier avec n'importe quel serveur HTTP statique (ou ouvrez `index.html` directement dans un navigateur moderne) :

```bash
# Option 1 : Node.js
npx serve .

# Option 2 : Python
python -m http.server 8080
```

---

## Déployer son propre fork (GitHub Pages)

Le dépôt inclut déjà le workflow [deploy-pages.yml](.github/workflows/deploy-pages.yml) et `.nojekyll` pour un déploiement automatique à chaque push sur `main`.

1. **Forkez** ce dépôt sur votre compte GitHub.
2. **Adaptez le domaine** :
   - Pour utiliser l'URL par défaut `<votre-user>.github.io/<votre-repo>`, **supprimez** le fichier `CNAME`.
   - Pour utiliser votre propre domaine personnalisé, remplacez le contenu de `CNAME` par votre nom de domaine et configurez votre enregistrement DNS (`CNAME` vers `<votre-user>.github.io`).
3. **Activez GitHub Pages** : dans votre dépôt GitHub, ouvrez **Settings → Pages → Build and deployment → Source** et sélectionnez **GitHub Actions**.

---

## Architecture du projet

```text
.
├── .github/
│   └── workflows/
│       └── deploy-pages.yml    # Déploiement automatique sur GitHub Pages
├── assets/
│   ├── gadget/                 # 40 icônes de gadgets & opérateurs (.webp)
│   ├── map/                    # Rendus orthographiques complémentaires (.webp)
│   └── map2d/                  # Blueprints 2D 1600×900 (.jpg) + manifest.json
├── data/
│   ├── operators.js            # Catalogue des opérateurs, profils par défaut & R6Recommender
│   ├── maps.js                 # Métadonnées des 14 maps, étages, focusBounds & catalogue d'icônes
│   ├── setups.js               # Setups calibrés (Bank, Oregon, Clubhouse, Chalet, Border, Consulate)
│   └── setups_extra.js         # Setups calibrés (Villa, Kafe, Kanal, Coastline, Labs, Outback, Fortress, Lair)
├── .gitignore
├── .nojekyll
├── app.js                      # Contrôleur SPA, moteur SVG 1600×900, profils, dessin & URL hash
├── CNAME                       # Domaine personnalisé GitHub Pages
├── index.html                  # Interface 3 vues (En Game / Maps / Profils & Stats)
├── README.md
└── styles.css                  # Thème sombre & animations tactiques
```

---

## Personnaliser & Contribuer

- **Profils et statistiques** : modifiez directement vos profils dans l'interface (**Profils & Stats**), exportez votre sauvegarde JSON, ou ajustez les profils initiaux dans `data/operators.js` (`window.R6_DEFAULT_PROFILES`).
- **Ajouter ou affiner un setup** : les setups Défense et Attaque se trouvent dans `data/setups.js` et `data/setups_extra.js`. Toutes les coordonnées (`x`, `y`, `x1`, `y1`, `x2`, `y2`) sont exprimées dans le repère exact **`1600×900`** correspondant aux images `assets/map2d/*.jpg`.
- **Contribuer** : les Pull Requests pour affiner des callouts, ajouter de nouvelles strats de saison ou corriger un placement sur plan sont les bienvenues.

---

## Confidentialité & Avertissement

- **Zéro collecte de données** : aucune télémétrie, aucun cookie de tracking et aucun serveur backend. Tous vos profils, dessins et notes restent exclusivement stockés localement dans votre navigateur (`localStorage`).
- **Avertissement** : *R6 Tactical Hub* est un projet communautaire indépendant et n'est ni affilié, ni sponsorisé, ni approuvé par Ubisoft Entertainment. *Tom Clancy's Rainbow Six Siege* et les ressources associées appartiennent à leurs propriétaires respectifs.
