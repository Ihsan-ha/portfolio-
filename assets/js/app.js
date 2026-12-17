// Portfolio Ihsan Bachir — données, tilt 3D, scroll animé, magnétique, lens
async function charger() {
  const reponse = await fetch("data/projets.json");
  const donnees = await reponse.json();
  const p = donnees.profil;
  document.getElementById("nom").textContent = p.nom;
  document.getElementById("accroche").textContent = p.accroche;
  document.getElementById("recherche").textContent = p.recherche + " " + p.ville + ".";
  document.getElementById("contact-texte").textContent =
    p.recherche + " Basé à " + p.ville + ", joignable par e-mail ou LinkedIn.";
  for (const id of ["lien-linkedin", "lien-linkedin-2"]) {
    document.getElementById(id).href = p.linkedin;
  }
  const github = document.getElementById("lien-github");
  if (p.github) github.href = p.github; else github.style.display = "none";
  document.getElementById("lien-email").href = "mailto:" + p.email;

  document.getElementById("grille-projets").innerHTML = donnees.projets.map(projet => `
    <article class="projet tilt reveal">
      <div class="categorie">${projet.categorie} · ${projet.annee}</div>
      <h3>${projet.titre}</h3>
      <div class="statut">${projet.statut}</div>
      <p>${projet.description}</p>
      ${projet.points && projet.points.length
        ? "<ul>" + projet.points.map(point => `<li>${point}</li>`).join("") + "</ul>" : ""}
      ${projet.technologies && projet.technologies.length
        ? '<div class="technos">' + projet.technologies.map(t => `<span>${t}</span>`).join("") + "</div>" : ""}
      <div class="liens">
        ${projet.github ? `<a href="${projet.github}" target="_blank" rel="noopener">Code GitHub →</a>` : ""}
        ${projet.lien ? `<a href="${projet.lien}" target="_blank" rel="noopener">Voir le projet →</a>` : ""}
      </div>
    </article>`).join("");

  document.getElementById("liste-competences").innerHTML =
    donnees.competences.map(c => `<span>${c}</span>`).join("");
  document.getElementById("annee").textContent = new Date().getFullYear();
  activerEffets();
  synchroniserGitHub(donnees);
}

function activerEffets() {
  // Révélation au scroll, en continu
  const observateur = new IntersectionObserver(entrees => {
    entrees.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(el => observateur.observe(el));

  // Tilt 3D à la souris
  document.querySelectorAll(".tilt").forEach(el => {
    el.addEventListener("mousemove", e => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      el.style.setProperty("--cx", (px * 100) + "%");
      el.style.setProperty("--cy", (py * 100) + "%");
      el.style.transform =
        `rotateY(${(px - .5) * 13}deg) rotateX(${(.5 - py) * 11}deg) translateY(-5px)`;
    });
    el.addEventListener("mouseleave", () => {
      el.style.transition = "transform .55s cubic-bezier(.2,.9,.3,1.25)";
      el.style.transform = "rotateY(0) rotateX(0)";
      setTimeout(() => el.style.transition = "", 560);
    });
  });

  // Boutons magnétiques
  document.querySelectorAll(".magnetique").forEach(el => {
    el.addEventListener("mousemove", e => {
      const r = el.getBoundingClientRect();
      el.style.transform =
        `translate(${(e.clientX - r.left - r.width / 2) * .26}px, ${(e.clientY - r.top - r.height / 2) * .36}px)`;
    });
    el.addEventListener("mouseleave", () => {
      el.style.transition = "transform .45s cubic-bezier(.2,.9,.3,1.4)";
      el.style.transform = "translate(0,0)";
      setTimeout(() => el.style.transition = "", 460);
    });
  });
}

// Synchro automatique GitHub : tout nouveau dépôt public de Ihsan-ha
// apparaît tout seul dans le portfolio, sans toucher au code.
async function synchroniserGitHub(donnees) {
  try {
    const compte = (donnees.profil.github || "").split("/").filter(Boolean).pop();
    if (!compte) return;
    const reponse = await fetch(
      "https://api.github.com/users/" + compte + "/repos?per_page=100&sort=updated");
    if (!reponse.ok) return;
    const depots = await reponse.json();
    const connus = new Set(donnees.projets.map(x => (x.github || "").toLowerCase()));
    const ignores = new Set(["portfolio","portfolio-", compte.toLowerCase() + ".github.io"]);
    const nouveaux = depots.filter(d =>
      !d.fork && !ignores.has(d.name.toLowerCase()) &&
      !connus.has(d.html_url.toLowerCase()));
    if (!nouveaux.length) return;
    const grille = document.getElementById("grille-projets");
    for (const d of nouveaux) {
      const carte = document.createElement("article");
      carte.className = "projet tilt reveal visible";
      const annee = new Date(d.created_at).getFullYear();
      carte.innerHTML =
        '<div class="categorie">Projet GitHub · ' + annee + '</div>' +
        "<h3>" + d.name.replace(/[-_]/g, " ") + "</h3>" +
        '<div class="statut">Ajouté automatiquement depuis GitHub</div>' +
        "<p>" + (d.description || "Projet publié sur mon GitHub.") + "</p>" +
        (d.language ? '<div class="technos"><span>' + d.language + "</span></div>" : "") +
        '<div class="liens"><a href="' + d.html_url +
        '" target="_blank" rel="noopener">Code GitHub →</a></div>';
      grille.appendChild(carte);
    }
    activerEffets();
  } catch (e) { /* hors ligne ou limite API : le portfolio reste affiché */ }
}

// Spotlight + barre de progression + parallaxe légère au scroll
document.addEventListener("mousemove", e => {
  document.documentElement.style.setProperty("--mx", e.clientX + "px");
  document.documentElement.style.setProperty("--my", e.clientY + "px");
});
window.addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  document.getElementById("barre-progression").style.width =
    (max > 0 ? (scrollY / max) * 100 : 0) + "%";
  const carte = document.querySelector(".hero-carte");
  if (carte && scrollY < innerHeight) {
    carte.style.transform = `translateY(${scrollY * .14}px) rotate(${scrollY * .004}deg)`;
  }
}, { passive: true });

// Navbar neon lens + section active au scroll
(function lens() {
  const liens = document.querySelectorAll("#nav-liens a");
  const lentille = document.getElementById("lens");
  const placer = a => {
    lentille.style.left = a.offsetLeft + "px";
    lentille.style.width = a.offsetWidth + "px";
  };
  liens.forEach(a => a.addEventListener("mouseenter", () => placer(a)));
  const sections = [...liens].map(a => document.querySelector(a.getAttribute("href")));
  const observateur = new IntersectionObserver(entrees => {
    entrees.forEach(e => {
      if (!e.isIntersecting) return;
      liens.forEach(a => a.classList.toggle(
        "actif", a.getAttribute("href") === "#" + e.target.id));
      const actif = document.querySelector("#nav-liens a.actif");
      if (actif) placer(actif);
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  sections.forEach(s => { if (s) observateur.observe(s); });
  if (liens[0]) placer(liens[0]);
})();

charger();
