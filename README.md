# Portfolio — Ihsan Bachir

Étudiant en Bachelor of Science à SUPINFO. Projets : agents IA locaux,
SupSimulation (base de données), extension Chrome, CineYoung.

## Structure

```
portfolio-ihsan/
├── index.html              Structure de la page
├── assets/css/style.css    Apparence et animations CSS
├── assets/js/app.js        Chargement des données et effets interactifs
├── data/projets.json       Profil, compétences et projets
├── data/experiences.json   Écoles et expériences avec leur site
├── ajouter-projet.py       Ajout guidé d'un projet
├── PUBLIER_GITHUB.ps1      Publication du portfolio
├── PUBLIER_PROJETS.ps1     Recherche et publication guidée des projets
└── TOUT_PUBLIER.ps1        Lance les deux étapes de publication
```

Le HTML décrit les éléments de la page. Le CSS gère leur apparence. Le
JavaScript charge les fichiers JSON et ajoute les projets, les compétences et
les expériences. Pour ajouter du contenu, modifie le JSON correspondant sans
changer l'affichage dans `app.js`.

Les expériences sont générées depuis `data/experiences.json`. Pour en ajouter,
copie une entrée et modifie sa date, son établissement, l'adresse de son site,
son intitulé et sa description. Le logo est récupéré depuis le site indiqué.

## Mettre à jour quand un projet est fini

```
py ajouter-projet.py
```

Réponds aux questions, le projet apparaît en premier sur le site.

## Publier sur GitHub Pages

Pour envoyer les changements du portfolio sur GitHub, lance ce script dans
PowerShell :

```powershell
.\PUBLIER_GITHUB.ps1
```

Le script affiche le dépôt et la branche, puis te demande confirmation avant
de créer le commit et d'envoyer les changements. Il n'efface aucun fichier et
ne force pas l'envoi.

Pour chercher et publier les autres projets, lance :

```powershell
.\TOUT_PUBLIER.ps1
```

Le script te demande de choisir les dossiers et de confirmer chaque publication.
GitHub Pages met le site à jour après le push si Pages est activé dans le dépôt.
Adresse du site : https://ihsan-ha.github.io/portfolio-/

## Tester en local

```
py -m http.server 8000
```

Puis ouvrir http://127.0.0.1:8000
