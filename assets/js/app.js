// Charge les fichiers de données et prépare les différentes parties du site.
async function chargerPortfolio() {
  const reponseProjets = await fetch("data/projets.json");
  const donnees = await reponseProjets.json();
  const reponseExperiences = await fetch("data/experiences.json");
  const experiences = await reponseExperiences.json();

  afficherProfil(donnees.profil);
  afficherProjets(donnees.projets);
  afficherCompetences(donnees.competences);
  afficherExperiences(experiences);

  document.getElementById("annee").textContent = new Date().getFullYear();

  activerAnimations();
  synchroniserGitHub(donnees);
}

function afficherProfil(profil) {
  document.getElementById("nom").textContent = profil.nom;
  document.getElementById("accroche").textContent = profil.accroche;
  document.getElementById("recherche").textContent =
    profil.recherche + " " + profil.ville + ".";
  document.getElementById("contact-texte").textContent =
    profil.recherche +
    " Basé à " +
    profil.ville +
    ", joignable par e-mail ou LinkedIn.";

  document.getElementById("lien-linkedin").href = profil.linkedin;
  document.getElementById("lien-linkedin-2").href = profil.linkedin;
  document.getElementById("lien-email").href = "mailto:" + profil.email;

  const lienGithub = document.getElementById("lien-github");
  if (profil.github) {
    lienGithub.href = profil.github;
  } else {
    lienGithub.style.display = "none";
  }
}

function afficherProjets(projets) {
  const grille = document.getElementById("grille-projets");
  grille.replaceChildren();

  for (const projet of projets) {
    const carte = document.createElement("article");
    carte.className = "projet tilt reveal";

    const categorie = document.createElement("div");
    categorie.className = "categorie";
    categorie.textContent = projet.categorie + " · " + projet.annee;

    const titre = document.createElement("h3");
    titre.textContent = projet.titre;

    const statut = document.createElement("div");
    statut.className = "statut";
    statut.textContent = projet.statut;

    const description = document.createElement("p");
    description.textContent = projet.description;

    carte.append(categorie, titre, statut, description);

    if (projet.points && projet.points.length > 0) {
      const listePoints = document.createElement("ul");
      for (const point of projet.points) {
        const element = document.createElement("li");
        element.textContent = point;
        listePoints.appendChild(element);
      }
      carte.appendChild(listePoints);
    }

    if (projet.technologies && projet.technologies.length > 0) {
      const listeTechnologies = document.createElement("div");
      listeTechnologies.className = "technos";

      for (const technologie of projet.technologies) {
        const etiquette = document.createElement("span");
        etiquette.textContent = technologie;
        listeTechnologies.appendChild(etiquette);
      }

      carte.appendChild(listeTechnologies);
    }

    const liens = document.createElement("div");
    liens.className = "liens";

    if (projet.github) {
      liens.appendChild(creerLien(projet.github, "Code GitHub →"));
    }
    if (projet.lien) {
      liens.appendChild(creerLien(projet.lien, "Voir le projet →"));
    }

    carte.appendChild(liens);
    grille.appendChild(carte);
  }
}

function creerLien(url, texte) {
  const lien = document.createElement("a");
  lien.href = url;
  lien.target = "_blank";
  lien.rel = "noopener";
  lien.textContent = texte;
  return lien;
}

function afficherCompetences(competences) {
  const liste = document.getElementById("liste-competences");
  liste.replaceChildren();

  for (const competence of competences) {
    const etiquette = document.createElement("span");
    etiquette.textContent = competence;
    liste.appendChild(etiquette);
  }
}

function afficherExperiences(experiences) {
  const liste = document.getElementById("liste-experiences");
  liste.replaceChildren();

  for (const experience of experiences) {
    const etape = document.createElement("article");
    etape.className = "etape reveal";

    const date = document.createElement("span");
    date.className = "etape-date";
    date.textContent = experience.date;

    const entete = document.createElement("div");
    entete.className = "etape-entete";

    const logo = document.createElement("span");
    logo.className = "etape-logo";
    logo.textContent = experience.etablissement
      .split(/\s+/)
      .map((mot) => mot.charAt(0))
      .join("")
      .slice(0, 3)
      .toUpperCase();

    const image = document.createElement("img");
    image.alt = "Logo " + experience.etablissement;
    image.addEventListener("load", () => {
      logo.replaceChildren(image);
    });
    image.src =
      "https://www.google.com/s2/favicons?domain_url=" +
      encodeURIComponent(experience.site) +
      "&sz=128";

    const titre = document.createElement("h3");
    titre.textContent = experience.titre;

    const description = document.createElement("p");
    description.textContent = experience.description;

    entete.append(logo, titre);
    etape.append(date, entete, description);
    liste.appendChild(etape);
  }
}

function activerEffets() {
  // Révélation au scroll, en continu
  const observateur = new IntersectionObserver(
    (entrees) => {
      entrees.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add("visible");
      });
    },
    { threshold: 0.12 },
  );
  document.querySelectorAll(".reveal").forEach((el) => observateur.observe(el));

  // Tilt 3D à la souris
  document.querySelectorAll(".tilt").forEach((el) => {
    el.addEventListener("mousemove", (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      el.style.setProperty("--cx", px * 100 + "%");
      el.style.setProperty("--cy", py * 100 + "%");
      el.style.transform = `rotateY(${(px - 0.5) * 13}deg) rotateX(${(0.5 - py) * 11}deg) translateY(-5px)`;
    });
    el.addEventListener("mouseleave", () => {
      el.style.transition = "transform .55s cubic-bezier(.2,.9,.3,1.25)";
      el.style.transform = "rotateY(0) rotateX(0)";
      setTimeout(() => (el.style.transition = ""), 560);
    });
  });

  // Boutons magnétiques
  document.querySelectorAll(".magnetique").forEach((el) => {
    el.addEventListener("mousemove", (e) => {
      const r = el.getBoundingClientRect();
      el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.26}px, ${(e.clientY - r.top - r.height / 2) * 0.36}px)`;
    });
    el.addEventListener("mouseleave", () => {
      el.style.transition = "transform .45s cubic-bezier(.2,.9,.3,1.4)";
      el.style.transform = "translate(0,0)";
      setTimeout(() => (el.style.transition = ""), 460);
    });
  });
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
    const compte = (donnees.profil.github || "")
      .split("/")
      .filter(Boolean)
      .pop();
    if (!compte) return;
    const reponse = await fetch(
      "https://api.github.com/users/" +
        compte +
        "/repos?per_page=100&sort=updated",
    );
    if (!reponse.ok) return;
    const depots = await reponse.json();
    const connus = new Set(
      donnees.projets.map((x) => (x.github || "").toLowerCase()),
    );
    const ignores = new Set([
      "portfolio",
      "portfolio-",
      "supsimulation",
      "zabbix-supervision",
      "glpi-gestion-parc",
      compte.toLowerCase() + ".github.io",
    ]);
    const nouveaux = depots.filter(
      (d) =>
        !d.fork &&
        !ignores.has(d.name.toLowerCase()) &&
        !connus.has(d.html_url.toLowerCase()),
    );
    if (!nouveaux.length) return;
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
      const annee = new Date(d.created_at).getFullYear();
      carte.innerHTML =
        '<div class="categorie">Projet GitHub · ' +
        annee +
        "</div>" +
        "<h3>" +
        d.name.replace(/[-_]/g, " ") +
        "</h3>" +
        '<div class="statut">Ajouté automatiquement depuis GitHub</div>' +
        "<p>" +
        (d.description || "Projet publié sur mon GitHub.") +
        "</p>" +
        (d.language
          ? '<div class="technos"><span>' + d.language + "</span></div>"
          : "") +
        '<div class="liens"><a href="' +
        d.html_url +
        '" target="_blank" rel="noopener">Code GitHub →</a></div>';

      carte.innerHTML = html;
      grille.appendChild(carte);
      ajout = true;
    }
    activerEffets();
  } catch (e) {
    /* hors ligne ou limite API : le portfolio reste affiché */
  }
}

// Spotlight + barre de progression + parallaxe légère au scroll
document.addEventListener("mousemove", (e) => {
  document.documentElement.style.setProperty("--mx", e.clientX + "px");
  document.documentElement.style.setProperty("--my", e.clientY + "px");
});
window.addEventListener(
  "scroll",
  () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    document.getElementById("barre-progression").style.width =
      (max > 0 ? (scrollY / max) * 100 : 0) + "%";
    const carte = document.querySelector(".hero-carte");
    if (carte && scrollY < innerHeight) {
      carte.style.transform = `translateY(${scrollY * 0.14}px) rotate(${scrollY * 0.004}deg)`;
    }
  },
  { passive: true },
);

// ---------- 8. Menu : pastille qui glisse sous le lien actif ----------
function activerMenu() {
  const liens = document.querySelectorAll("#nav-liens a");
  const lentille = document.getElementById("lens");
  const placer = (a) => {
    lentille.style.left = a.offsetLeft + "px";
    lentille.style.width = a.offsetWidth + "px";
  };
  liens.forEach((a) => a.addEventListener("mouseenter", () => placer(a)));
  const sections = [...liens].map((a) =>
    document.querySelector(a.getAttribute("href")),
  );
  const observateur = new IntersectionObserver(
    (entrees) => {
      entrees.forEach((e) => {
        if (!e.isIntersecting) return;
        liens.forEach((a) =>
          a.classList.toggle(
            "actif",
            a.getAttribute("href") === "#" + e.target.id,
          ),
        );
        const actif = document.querySelector("#nav-liens a.actif");
        if (actif) placer(actif);
      });
    },
    { rootMargin: "-40% 0px -55% 0px" },
  );
  sections.forEach((s) => {
    if (s) observateur.observe(s);
  });
  if (liens[0]) placer(liens[0]);
})();

chargerPortfolio();
