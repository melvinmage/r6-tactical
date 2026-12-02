# R6 Tactical Hub

[![Live App](https://img.shields.io/badge/Live-r6.mmage.fr-e84f26?style=for-the-badge)](https://r6.mmage.fr)
[![Maps](https://img.shields.io/badge/Pool%20Ranked-14%20Maps-18181b?style=for-the-badge)](#maps-couvertes)
[![Calibration](https://img.shields.io/badge/Oregon-Calibr%C3%A9e%20au%20pixel-22c55e?style=for-the-badge)](#fonctionnalit%C3%A9s)
[![Operators](https://img.shields.io/badge/Op%C3%A9rateurs-78%20Badges%20Ubisoft-18181b?style=for-the-badge)](#fonctionnalit%C3%A9s)
[![Stack](https://img.shields.io/badge/100%25%20Statique-Z%C3%A9ro%20Backend-22c55e?style=for-the-badge)](#architecture-du-projet)
[![Deploy](https://img.shields.io/badge/Deploy-GitHub%20Pages-2563eb?style=for-the-badge)](#d%C3%A9ployer-son-propre-fork-github-pages)

Compagnon tactique interactif pour **Rainbow Six Siege** : plans 2D calibrés, guides Défense & Attaque par bomb site, tableau tactique SVG temps réel et recommandations d'opérateurs adaptées aux profils d'une squad.

**Démo en ligne :** [https://r6.mmage.fr](https://r6.mmage.fr)

---

## Fonctionnalités

### 1. Page d'accueil & Guides tactiques (Pool Ranked · Oregon calibrée)
- **Blueprints vierges (`1600×900`)** : plans d'**Oregon** extraits sans hachurages rouges, avec murs destructibles et trappes parfaitement alignés.
- **Setups Défense & Attaque vérifiés** : 4 bomb sites d'Oregon calibrés pixel par pixel avec pool `10/10` renforcements, marqueurs Bombes `A`/`B`, callouts officiels de salles et filtres de calques interactifs (Renfos, Rotas, Lignes, Trappes, Gadgets).

### 2. Catalogue complet (78 badges Ubisoft) & Import R6 Tracker Classé
- **78 opérateurs officiels** : vrais badges PNG Ubisoft (`assets/operators/`) pour l'ensemble du roster Attaque & Défense (`39` ATK, `39` DEF).
- **Import R6 Tracker Classé · Toutes saisons** : liens directs forcés sur `?playlist=ranked`, parseur des tableaux Opérateurs & Maps (`ATK%` et `DEF%` séparés) par copier-coller ou JSON, et **bookmarklet 1 clic** via `#import=...`.
- **Top 3 Agents & Compo Squad** : algorithme client (`R6Recommender`) qui croise les rôles clés du site ou de la map avec les stats Classé du joueur et propose une squad sans doublons.

### 3. Tableau tactique libre & partage instantané
- **Mode Dessin SVG** : tracés à main levée/lignes, flèches, zones et **40 icônes de gadgets/opérateurs** (`assets/gadget/`), avec annulation chronologique, zoom/pan fluide et auto-focus intelligent sur le bâtiment.
- **Sauvegarde et partage sans compte** : persistance automatique dans `localStorage`, notes par site, export/import complet en JSON et liens profonds par hash URL (`#map=...&site=...&side=...`) pour partager une strat sur Discord en un clic.

---

## Maps couvertes (Pool Ranked)

14 maps du pool Ranked présentes dans l'Atlas (calibration pixel par pixel en cours, map par map) :

- **Calibrée & vérifiée** : **Oregon** (`oregon-b1/1f/2f/3f.jpg` sans hachures rouges, 4 sites `10/10`, callouts et bombes A/B exacts)
- **À calibrer (Top Agents & Dessin libre déjà actifs)** : **Bank** · **Clubhouse** · **Chalet** · **Border** · **Consulate** · **Villa** · **Kafe Dostoyevsky** · **Kanal** · **Coastline** · **Nighthaven Labs** · **Outback** · **Fortress** · **Lair**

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
│   ├── gadget/                 # 40 icônes de gadgets (.webp)
│   ├── map/                    # Rendus orthographiques complémentaires (.webp)
│   ├── map2d/                  # Blueprints 2D 1600×900 (.jpg) + manifest.json
│   └── operators/              # 78 badges officiels Ubisoft (.png)
├── data/
│   ├── operators.js            # Catalogue des 78 opérateurs, profils par défaut & R6Recommender
│   ├── maps.js                 # Métadonnées des 14 maps, étages, focusBounds & catalogue d'icônes
│   ├── tracker_import.js       # Génération d'URLs R6 Tracker, parseur texte/JSON & bookmarklet
│   ├── setups.js               # Setups calibrés (Bank, Oregon, Clubhouse, Chalet, Border, Consulate)
│   └── setups_extra.js         # Setups calibrés (Villa, Kafe, Kanal, Coastline, Labs, Outback, Fortress, Lair)
├── .gitignore
├── .nojekyll
├── app.js                      # Contrôleur SPA (4 vues), moteur SVG 1600×900, profils, dessin & hash URL
├── CNAME                       # Domaine personnalisé GitHub Pages
├── index.html                  # Interface 4 vues (Accueil / Board / Atlas Maps / Profils) + modal Tracker
├── README.md
└── styles.css                  # Thème sombre & design system (tokens, micro-interactions, accessibilité)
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
