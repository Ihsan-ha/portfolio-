// Portfolio d'Ihsan Bachir
// Le contenu vient du fichier data/projets.json.
// Ce fichier JavaScript affiche les projets et gère les animations.

// ---------- 1. Chargement des données ----------
async function chargerDonnees() {
  const reponse = await fetch("data/projets.json");
  const donnees = await reponse.json();

  afficherProfil(donnees.profil);
  afficherProjets(donnees.projets);
  afficherCompetences(donnees.competences);

  document.getElementById("annee").textContent = new Date().getFullYear();

  activerAnimations();
  synchroniserGitHub(donnees);
}

// ---------- 2. Affichage du profil ----------
function afficherProfil(profil) {
  document.getElementById("nom").textContent = profil.nom;
  document.getElementById("accroche").textContent = profil.accroche;
  document.getElementById("recherche").textContent =
    profil.recherche + " " + profil.ville + ".";
  document.getElementById("contact-texte").textContent =
    profil.recherche + " Basé à " + profil.ville +
    ", joignable par e-mail ou LinkedIn.";

  document.getElementById("lien-linkedin").href = profil.linkedin;
  document.getElementById("lien-linkedin-2").href = profil.linkedin;
  document.getElementById("lien-email").href = "mailto:" + profil.email;

  const lienGitHub = document.getElementById("lien-github");
  if (profil.github) {
    lienGitHub.href = profil.github;
  } else {
    lienGitHub.style.display = "none";
  }
}

// ---------- 3. Affichage des projets ----------
function afficherProjets(projets) {
  let html = "";

  for (let i = 0; i < projets.length; i++) {
    const projet = projets[i];

    html += '<article class="projet tilt reveal">';
    html += '<div class="categorie">' + projet.categorie + " · " + projet.annee + "</div>";
    html += "<h3>" + projet.titre + "</h3>";
    html += '<div class="statut">' + projet.statut + "</div>";
    html += "<p>" + projet.description + "</p>";

    // Liste des points de détail, si le projet en a
    if (projet.points && projet.points.length > 0) {
      html += "<ul>";
      for (let j = 0; j < projet.points.length; j++) {
        html += "<li>" + projet.points[j] + "</li>";
      }
      html += "</ul>";
    }

    // Étiquettes des technologies, si le projet en a
    if (projet.technologies && projet.technologies.length > 0) {
      html += '<div class="technos">';
      for (let j = 0; j < projet.technologies.length; j++) {
        html += "<span>" + projet.technologies[j] + "</span>";
      }
      html += "</div>";
    }

    html += '<div class="liens">';
    if (projet.github) {
      html += '<a href="' + projet.github + '" target="_blank" rel="noopener">Code GitHub →</a>';
    }
    if (projet.lien) {
      html += '<a href="' + projet.lien + '" target="_blank" rel="noopener">Voir le projet →</a>';
    }
    html += "</div>";
    html += "</article>";
  }

  document.getElementById("grille-projets").innerHTML = html;
}

// ---------- 4. Affichage des compétences ----------
function afficherCompetences(competences) {
  let html = "";
  for (let i = 0; i < competences.length; i++) {
    html += "<span>" + competences[i] + "</span>";
  }
  document.getElementById("liste-competences").innerHTML = html;
}

// ---------- 5. Animations ----------
function activerAnimations() {
  // Les éléments apparaissent quand on fait défiler la page
  const observateur = new IntersectionObserver(function (entrees) {
    for (let i = 0; i < entrees.length; i++) {
      if (entrees[i].isIntersecting) {
        entrees[i].target.classList.add("visible");
      }
    }
  }, { threshold: 0.12 });

  const elements = document.querySelectorAll(".reveal");
  for (let i = 0; i < elements.length; i++) {
    observateur.observe(elements[i]);
  }

  activerTilt();
  activerBoutonsMagnetiques();
}

// Les cartes penchent en 3D quand la souris passe dessus
function activerTilt() {
  const cartes = document.querySelectorAll(".tilt");

  for (let i = 0; i < cartes.length; i++) {
    const carte = cartes[i];

    carte.addEventListener("mousemove", function (evenement) {
      const rectangle = carte.getBoundingClientRect();
      const positionX = (evenement.clientX - rectangle.left) / rectangle.width;
      const positionY = (evenement.clientY - rectangle.top) / rectangle.height;

      carte.style.setProperty("--cx", (positionX * 100) + "%");
      carte.style.setProperty("--cy", (positionY * 100) + "%");
      carte.style.transform =
        "rotateY(" + ((positionX - 0.5) * 13) + "deg) " +
        "rotateX(" + ((0.5 - positionY) * 11) + "deg) translateY(-5px)";
    });

    carte.addEventListener("mouseleave", function () {
      carte.style.transition = "transform .55s cubic-bezier(.2,.9,.3,1.25)";
      carte.style.transform = "rotateY(0) rotateX(0)";
      setTimeout(function () { carte.style.transition = ""; }, 560);
    });
  }
}

// Les boutons suivent légèrement la souris
function activerBoutonsMagnetiques() {
  const boutons = document.querySelectorAll(".magnetique");

  for (let i = 0; i < boutons.length; i++) {
    const bouton = boutons[i];

    bouton.addEventListener("mousemove", function (evenement) {
      const rectangle = bouton.getBoundingClientRect();
      const deplacementX = (evenement.clientX - rectangle.left - rectangle.width / 2) * 0.26;
      const deplacementY = (evenement.clientY - rectangle.top - rectangle.height / 2) * 0.36;
      bouton.style.transform =
        "translate(" + deplacementX + "px, " + deplacementY + "px)";
    });

    bouton.addEventListener("mouseleave", function () {
      bouton.style.transition = "transform .45s cubic-bezier(.2,.9,.3,1.4)";
      bouton.style.transform = "translate(0,0)";
      setTimeout(function () { bouton.style.transition = ""; }, 460);
    });
  }
}

// ---------- 6. Synchronisation automatique avec GitHub ----------
// Tout nouveau dépôt public apparaît tout seul dans le portfolio,
// sans toucher au code. Les dépôts déjà affichés ne sont pas répétés.
async function synchroniserGitHub(donnees) {
  try {
    const parties = (donnees.profil.github || "").split("/").filter(Boolean);
    const compte = parties[parties.length - 1];
    if (!compte) {
      return;
    }

    const reponse = await fetch(
      "https://api.github.com/users/" + compte + "/repos?per_page=100&sort=updated");
    if (!reponse.ok) {
      return;
    }
    const depots = await reponse.json();

    // Adresses GitHub déjà présentes dans les cartes du portfolio
    const connus = [];
    for (let i = 0; i < donnees.projets.length; i++) {
      connus.push((donnees.projets[i].github || "").toLowerCase());
    }

    const ignores = ["portfolio", "portfolio-", compte.toLowerCase() + ".github.io"];
    const grille = document.getElementById("grille-projets");
    let ajout = false;

    for (let i = 0; i < depots.length; i++) {
      const depot = depots[i];
      const dejaAffiche = connus.indexOf(depot.html_url.toLowerCase()) !== -1;
      const ignore = ignores.indexOf(depot.name.toLowerCase()) !== -1;

      if (depot.fork || ignore || dejaAffiche) {
        continue;
      }

      const carte = document.createElement("article");
      carte.className = "projet tilt reveal visible";

      let html = "";
      html += '<div class="categorie">Projet GitHub · ' +
        new Date(depot.created_at).getFullYear() + "</div>";
      html += "<h3>" + depot.name.replace(/[-_]/g, " ") + "</h3>";
      html += '<div class="statut">Ajouté automatiquement depuis GitHub</div>';
      html += "<p>" + (depot.description || "Projet publié sur mon GitHub.") + "</p>";
      if (depot.language) {
        html += '<div class="technos"><span>' + depot.language + "</span></div>";
      }
      html += '<div class="liens"><a href="' + depot.html_url +
        '" target="_blank" rel="noopener">Code GitHub →</a></div>';

      carte.innerHTML = html;
      grille.appendChild(carte);
      ajout = true;
    }

    if (ajout) {
      activerAnimations();
    }
  } catch (erreur) {
    // Hors ligne ou limite de l'API : le portfolio reste affiché normalement
  }
}

// ---------- 7. Effets de souris et de défilement ----------
// Halo lumineux qui suit la souris
document.addEventListener("mousemove", function (evenement) {
  document.documentElement.style.setProperty("--mx", evenement.clientX + "px");
  document.documentElement.style.setProperty("--my", evenement.clientY + "px");
});

// Barre de progression en haut + carte du haut qui bouge doucement
window.addEventListener("scroll", function () {
  const maximum = document.documentElement.scrollHeight - window.innerHeight;
  const barre = document.getElementById("barre-progression");
  if (maximum > 0) {
    barre.style.width = (window.scrollY / maximum) * 100 + "%";
  } else {
    barre.style.width = "0%";
  }

  const carte = document.querySelector(".hero-carte");
  if (carte && window.scrollY < window.innerHeight) {
    carte.style.transform =
      "translateY(" + (window.scrollY * 0.14) + "px) " +
      "rotate(" + (window.scrollY * 0.004) + "deg)";
  }
}, { passive: true });

// ---------- 8. Menu : pastille qui glisse sous le lien actif ----------
function activerMenu() {
  const liens = document.querySelectorAll("#nav-liens a");
  const lentille = document.getElementById("lens");

  function placerLentille(lien) {
    lentille.style.left = lien.offsetLeft + "px";
    lentille.style.width = lien.offsetWidth + "px";
  }

  for (let i = 0; i < liens.length; i++) {
    liens[i].addEventListener("mouseenter", function () {
      placerLentille(this);
    });
  }

  // Le lien de la section visible devient actif
  const observateur = new IntersectionObserver(function (entrees) {
    for (let i = 0; i < entrees.length; i++) {
      if (!entrees[i].isIntersecting) {
        continue;
      }
      for (let j = 0; j < liens.length; j++) {
        const estActif = liens[j].getAttribute("href") === "#" + entrees[i].target.id;
        liens[j].classList.toggle("actif", estActif);
      }
      const lienActif = document.querySelector("#nav-liens a.actif");
      if (lienActif) {
        placerLentille(lienActif);
      }
    }
  }, { rootMargin: "-40% 0px -55% 0px" });

  for (let i = 0; i < liens.length; i++) {
    const section = document.querySelector(liens[i].getAttribute("href"));
    if (section) {
      observateur.observe(section);
    }
  }

  if (liens.length > 0) {
    placerLentille(liens[0]);
  }
}

// ---------- Lancement ----------
activerMenu();
chargerDonnees();
