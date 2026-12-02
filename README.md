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

### 1. Page d'accueil & Guides tactiques calibrés (14 maps · 56 sites)
- **Page d'accueil & Atlas** : recherche instantanée des 14 maps Ranked et accès direct aux bomb sites priorisés (`#1` à `#4`).
- **Blueprints nettoyés (`1600×900`)** : plans 2D traités pour supprimer les zones hachurées rouges gênantes tout en conservant les murs destructibles et trappes lisibles.
- **Setups Défense & Attaque complets** : pool de renforcements calibré à `10/10` sur les sites principaux, marqueurs Bombes `A`/`B`, callouts de salles affichables sur le plan et filtres de calques interactifs (Renfos, Rotas, Lignes, Trappes, Gadgets).

### 2. Recommandation d'opérateurs (75 agents) & Import R6 Tracker
- **Catalogue complet (75 opérateurs)** : prise en charge de l'ensemble du roster Attaque & Défense pour construire des profils précis (*Mains*, confort, K/D, Win Rate, HS%).
- **Import R6 Tracker intégré** : saisie directe du pseudo et plateforme (PC/Ubisoft, PlayStation, Xbox) pour ouvrir la page R6 Tracker correspondante, coller les stats Opérateurs & Maps (`Ctrl+A → Ctrl+C` ou JSON) ou utiliser le **bookmarklet en 1 clic** via `#import=...`.
- **Top 3 Agents & Compo Squad** : algorithme client (`R6Recommender`) qui croise les rôles clés du site ou de la map avec les stats importées du joueur et propose une squad complète sans doublons.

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
│   ├── operators.js            # Catalogue des 75 opérateurs, profils par défaut & R6Recommender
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
