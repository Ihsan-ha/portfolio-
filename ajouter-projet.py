"""Ajoute un projet terminé au portfolio."""
import json
from datetime import date
from pathlib import Path


def demander_projet():
    """Pose les questions et retourne les réponses dans un dictionnaire."""
    aujourd_hui = date.today()

    projet = {
        "titre": input("Titre du projet : ").strip(),
        "categorie": input("Catégorie (ex : Site web, Base de données) : ").strip(),
        "annee": str(aujourd_hui.year),
        "statut": "Terminé le " + aujourd_hui.strftime("%d/%m/%Y"),
        "description": input("Description en 2-3 phrases : ").strip(),
        "technologies": [
            technologie.strip()
            for technologie in input(
                "Technologies, séparées par des virgules : "
            ).split(",")
            if technologie.strip()
        ],
        "points": [],
        "lien": input("Lien du projet (Entrée si aucun) : ").strip(),
        "github": input("Lien GitHub (Entrée si aucun) : ").strip(),
    }

    while True:
        point = input("Point fort (Entrée pour terminer) : ").strip()
        if not point:
            break
        projet["points"].append(point)

    return projet


def ajouter_projet():
    """Ajoute le nouveau projet au début de la liste."""
    fichier = Path(__file__).parent / "data" / "projets.json"
    donnees = json.loads(fichier.read_text(encoding="utf-8"))

    print("=== Nouveau projet terminé ===")
    projet = demander_projet()
    donnees["projets"].insert(0, projet)

    fichier.write_text(
        json.dumps(donnees, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )

    print(f"\nProjet « {projet['titre']} » ajouté en premier dans le portfolio.")
    print("Rafraîchis la page pour le voir.")
    print("Pour le publier, utilise le script PUBLIER_GITHUB.ps1.")


if __name__ == "__main__":
    ajouter_projet()
