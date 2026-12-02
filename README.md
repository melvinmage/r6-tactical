# R6 Tactical Hub · `r6.mmage.fr`

Compagnon tactique **Rainbow Six Siege** (site web statique sans backend, prêt à déployer sur GitHub Pages pour `https://r6.mmage.fr`).

## Fonctionnalités
- **14/14 Maps calibrées · 56 Bomb Sites (Défense & Attaque)** : Bank, Oregon, Clubhouse, Chalet, Border, Consulate (rework), Villa, Kafe Dostoyevsky, Kanal, Coastline, Nighthaven Labs, Outback, Fortress et Lair — avec les 4 sites classés du `#1` au `#4`, renfos, rotas, headholes, trappes (avec badge compteur sur les étages), brèches, zones de plant et explications en français.
- **Top 3 Agents personnalisé + Compo Squad** : chaque joueur (toi + tes potes) a son profil avec ses *Mains*, K/D, WR% et HS%. Le site recommande automatiquement le Top 3 par site et par map, plus une compo d'équipe sans doublons.
- **Mode Dessin libre & Partage Discord** : tracé SVG + 40 icônes de gadgets/opérateurs, auto-save dans `localStorage`, notes par site, export/import JSON et partage direct par URL (`#map=...&site=...&side=...`).

## Mise en ligne sur `r6.mmage.fr` (GitHub Pages)
Le dépôt Git, le fichier `CNAME` (`r6.mmage.fr`), `.nojekyll` et le workflow `.github/workflows/deploy-pages.yml` sont déjà prêts dans ce dossier.

1. Crée un dépôt vide sur GitHub (ex: `r6-tactical`).
2. Pousse ce dossier sur GitHub :
   ```bash
   cd c:\IA\Antigravity\R6\r6-strat-board
   git remote add origin https://github.com/<TON_USER>/<TON_REPO>.git
   git push -u origin main
   ```
3. Sur GitHub : **Settings → Pages → Source : GitHub Actions**.
4. Chez ton registrar DNS (`mmage.fr`) : ajoute un enregistrement **`CNAME`** pour **`r6`** vers **`<TON_USER>.github.io`**.
