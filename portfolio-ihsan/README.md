# Portfolio — Ihsan Bachir

Étudiant en Bachelor of Science à SUPINFO. Projets : agents IA locaux,
SupSimulation (base de données), extension Chrome, CineYoung.

## Structure
```
portfolio-ihsan/
├── index.html            Page unique du portfolio
├── assets/css/style.css  Design, animations 3D et scroll
├── assets/js/app.js      Tilt 3D, magnétique, spotlight, lens, reveal
├── data/projets.json     TOUS les projets et infos : modifier ici
└── ajouter-projet.py     Ajouter un projet terminé en 1 minute
```

## Mettre à jour quand un projet est fini
```
py ajouter-projet.py
```
Réponds aux questions, le projet apparaît en premier sur le site.

## Publier sur GitHub Pages
1. Créer un dépôt GitHub nommé `portfolio` (ou `ihsan-bachir.github.io`)
2. Dans ce dossier :
```
git init
git add .
git commit -m "Portfolio"
git branch -M main
git remote add origin https://github.com/TON-COMPTE/portfolio.git
git push -u origin main
```
3. Sur GitHub : Settings → Pages → Branch `main` → Save.
Le site est en ligne, et chaque `git push` le met à jour automatiquement.

## Tester en local
```
py -m http.server 8000
```
Puis ouvrir http://127.0.0.1:8000
