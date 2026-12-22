// Charge les fichiers de données et prépare les différentes parties du site.
async function chargerPortfolio() {
  const reponseProjets = await fetch("data/projets.json", {
    cache: "no-cache",
  });
  const donnees = await reponseProjets.json();
  const reponseExperiences = await fetch("data/experiences.json", {
    cache: "no-cache",
  });
  const experiences = await reponseExperiences.json();

  afficherProfil(donnees.profil);
  afficherProjets(donnees.projets);
  afficherCompetences(donnees.competences);
  afficherExperiences(experiences);

  document.getElementById("annee").textContent = new Date().getFullYear();

  activerEffets();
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

// Ajoute les dépôts publics qui ne sont pas encore dans les données.
async function synchroniserGitHub(donnees) {
  try {
    const morceauxUrl = (donnees.profil.github || "")
      .split("/")
      .filter(Boolean);
    const compte = morceauxUrl[morceauxUrl.length - 1];
    if (!compte) {
      return;
    }

    const reponse = await fetch(
      "https://api.github.com/users/" +
        compte +
        "/repos?per_page=100&sort=updated",
    );
    if (!reponse.ok) {
      return;
    }

    const depots = await reponse.json();
    const liensConnus = [];
    for (const projet of donnees.projets) {
      if (projet.github) {
        liensConnus.push(projet.github.toLowerCase());
      }
    }

    const depotsIgnores = [
      "portfolio",
      "portfolio-",
      "supsimulation",
      "zabbix-supervision",
      "glpi-gestion-parc",
      compte.toLowerCase() + ".github.io",
    ];
    const grille = document.getElementById("grille-projets");

    for (const depot of depots) {
      const dejaAffiche = liensConnus.includes(depot.html_url.toLowerCase());
      const ignore = depotsIgnores.includes(depot.name.toLowerCase());
      if (depot.fork || dejaAffiche || ignore) {
        continue;
      }

      grille.appendChild(creerCarteGitHub(depot));
    }
    activerEffets();
  } catch (erreur) {
    // Hors ligne ou limite de l'API : le portfolio reste affiché.
  }
}

function creerCarteGitHub(depot) {
  const carte = document.createElement("article");
  carte.className = "projet tilt reveal visible";

  const annee = new Date(depot.created_at).getFullYear();
  const categorie = document.createElement("div");
  categorie.className = "categorie";
  categorie.textContent = "Projet GitHub · " + annee;

  const titre = document.createElement("h3");
  titre.textContent = depot.name.replace(/[-_]/g, " ");

  const statut = document.createElement("div");
  statut.className = "statut";
  statut.textContent = "Ajouté automatiquement depuis GitHub";

  const description = document.createElement("p");
  description.textContent =
    depot.description || "Projet publié sur mon GitHub.";

  const liens = document.createElement("div");
  liens.className = "liens";
  liens.appendChild(creerLien(depot.html_url, "Code GitHub →"));

  carte.append(categorie, titre, statut, description);

  if (depot.language) {
    const technologies = document.createElement("div");
    technologies.className = "technos";

    const langage = document.createElement("span");
    langage.textContent = depot.language;
    technologies.appendChild(langage);
    carte.appendChild(technologies);
  }

  carte.appendChild(liens);
  return carte;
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
}

activerMenu();
chargerPortfolio();

// ---------- 9. Application installable (PWA) ----------
// Le service worker garde le site en cache pour le mode hors ligne.
if ("serviceWorker" in navigator) {
  window.addEventListener("load", function () {
    navigator.serviceWorker.register("sw.js");
  });
}

// Chrome envoie cet evenement quand le site peut etre installe :
// on affiche alors le bouton "Installer l'application".
let inviteInstallation = null;
const boutonInstaller = document.getElementById("btn-installer");

window.addEventListener("beforeinstallprompt", function (evenement) {
  evenement.preventDefault();
  inviteInstallation = evenement;
  if (boutonInstaller) {
    boutonInstaller.hidden = false;
  }
});

if (boutonInstaller) {
  boutonInstaller.addEventListener("click", async function () {
    if (!inviteInstallation) {
      return;
    }
    inviteInstallation.prompt();
    await inviteInstallation.userChoice;
    inviteInstallation = null;
    boutonInstaller.hidden = true;
  });
}

window.addEventListener("appinstalled", function () {
  if (boutonInstaller) {
    boutonInstaller.hidden = true;
  }
});
// ---------- 10. Page d'introduction ----------
// L'intro joue des le chargement de la page, et se relance
// quand on revient sur l'application apres l'avoir fermee ou quittee,
// meme si le telephone n'a pas recharge la page.
(function () {
  let minuteur = null;
  let cacheDepuis = null;

  function terminerIntro() {
    const intro = document.getElementById("intro");
    if (!intro) {
      return;
    }
    intro.classList.add("intro-fin");
    document.body.classList.remove("intro-active");
    setTimeout(function () {
      intro.remove();
    }, 650);
  }

  function preparerIntro(intro) {
    document.body.classList.add("intro-active");
    intro.addEventListener("click", terminerIntro);
    if (minuteur) {
      clearTimeout(minuteur);
    }
    minuteur = setTimeout(terminerIntro, 2100);
  }

  // Recree l'intro a neuf : les animations CSS repartent de zero
  function relancerIntro() {
    const ancienne = document.getElementById("intro");
    if (ancienne) {
      ancienne.remove();
    }
    const intro = document.createElement("div");
    intro.id = "intro";
    intro.setAttribute("aria-hidden", "true");
    intro.innerHTML =
      '<div class="intro-halo"></div>' +
      '<div class="intro-centre">' +
      '<div class="intro-initiales"><span class="intro-i">I</span><span class="intro-b">B</span></div>' +
      '<div class="intro-ligne"></div>' +
      '<p class="intro-nom">IHSAN BACHIR</p>' +
      "</div>";
    document.body.prepend(intro);
    preparerIntro(intro);
  }

  // Premier chargement : l'intro est deja dans la page, elle joue tout de suite
  const introInitiale = document.getElementById("intro");
  if (introInitiale) {
    preparerIntro(introInitiale);
  }

  // Page restauree depuis le cache du navigateur : on relance
  window.addEventListener("pageshow", function (evenement) {
    if (evenement.persisted) {
      relancerIntro();
    }
  });

  // Application quittee puis rouverte : on relance
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
      cacheDepuis = Date.now();
    } else if (cacheDepuis && Date.now() - cacheDepuis > 1000) {
      cacheDepuis = null;
      relancerIntro();
    }
  });
})();