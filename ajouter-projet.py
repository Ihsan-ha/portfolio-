"""Ajoute un projet terminé au portfolio en 1 minute.
Usage : py ajouter-projet.py
Le projet apparaît en premier sur le site. Ensuite, si le portfolio est
sur GitHub : git add . ; git commit -m "Nouveau projet" ; git push
et GitHub Pages se met à jour tout seul."""
import json
from datetime import date
from pathlib import Path

fichier = Path(__file__).parent / "data" / "projets.json"
donnees = json.loads(fichier.read_text(encoding="utf-8"))

print("=== Nouveau projet terminé ===")
projet = {
    "titre": input("Titre du projet : ").strip(),
    "categorie": input("Catégorie (ex : Site web, Base de données) : ").strip(),
    "annee": str(date.today().year),
    "statut": "Terminé le " + date.today().strftime("%d/%m/%Y"),
    "description": input("Description en 2-3 phrases : ").strip(),
    "technologies": [t.strip() for t in input("Technologies, séparées par des virgules : ").split(",") if t.strip()],
    "points": [],
    "lien": input("Lien du projet (Entrée si aucun) : ").strip(),
    "github": input("Lien GitHub (Entrée si aucun) : ").strip(),
}
while True:
    point = input("Point fort (Entrée pour terminer) : ").strip()
    if not point:
        break
    projet["points"].append(point)

donnees["projets"].insert(0, projet)
fichier.write_text(json.dumps(donnees, ensure_ascii=False, indent=2), encoding="utf-8")
print(f"\nProjet « {projet['titre']} » ajouté en premier dans le portfolio.")
print("Rafraîchis la page pour le voir. Pour publier sur GitHub Pages :")
print('  git add . ; git commit -m "Nouveau projet" ; git push')
