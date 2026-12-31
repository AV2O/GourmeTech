// ===== DONNÉES DES RECETTES =====
const RECETTES = [
  {
    id: "1", nom: "Tarte aux pommes", categorie: "dessert", temps: 60,
    difficulte: "facile", personnes: 4, image: "assets/images/tarte-aux-pommes.svg",
    galerie: [{src: "https://www.la-ptitecocotte.fr/wp-content/uploads/2026/09/Tarte-aux-pommes-recette-de-maman-secrets-pour-une-pate-brisee-reussie-1024x683.jpg", legende: "Étape 1 : la pâte brisée et les pommes"}, {src: "https://lesrecettesdemelanie.com/wp-content/uploads/2020/04/tarte-pommes-58-les-recettes-de-melanie-photographie-culinaire-1600x1068.jpg", legende: "Étape 2 : les tranches de pommes disposées sur la pâte"}, {src: "https://www.les-castels.co.uk/fileadmin/_processed_/f/9/csm_tarte-aux-pommes-2-1024x683_604e3ea8ea.jpg", legende: "Étape 3 : la tarte dorée, prête à servir"}],
    ingredients: ["6 pommes (Golden ou Granny Smith)", "200 g de compote de pommes", "50 g de sucre de canne", "1 c. à café de cannelle en poudre", "1 pâte brisée"],
    etapes: ["Préchauffer le four à 180 °C (thermostat 6).", "Étaler la pâte brisée dans un moule à tarte et la piquer à la fourchette.", "Étaler la compote de pommes sur la pâte.", "Éplucher et couper les pommes en tranches fines, puis les disposer sur la compote.", "Saupoudrer de sucre et de cannelle.", "Enfourner 35 minutes jusqu'à ce que la pâte soit dorée.", "Laisser refroidir avant de servir."]
  },
  {
    id: "2", nom: "Ratatouille provençale", categorie: "plat", temps: 45,
    difficulte: "moyen", personnes: 4, image: "assets/images/ratatouille.svg",
    galerie: [{src: "https://labelaure.fr/wp-content/uploads/2026/06/Decouvrez-la-recette-authentique-de-la-ratatouille-provencale-faite-maison-3.jpg", legende: "Étape 1 : les légumes du soleil préparés"}, {src: "https://recettesdeluxe.com/wp-content/uploads/2026/06/Ratatouille-traditionnelle.webp", legende: "Étape 2 : les légumes qui mijotent à feu doux"}, {src: "https://danslebol.fr/wp-content/uploads/2026/10/ddd.webp", legende: "Étape 3 : la ratatouille servie, bien fondante"}],
    ingredients: ["2 courgettes", "1 aubergine", "2 poivrons", "4 tomates", "1 oignon", "2 gousses d'ail", "Huile d'olive", "Herbes de Provence", "Sel et poivre"],
    etapes: ["Couper tous les légumes en dés réguliers.", "Faire revenir l'oignon et l'ail dans l'huile d'olive.", "Ajouter les poivrons et l'aubergine, cuire 10 minutes.", "Ajouter les courgettes et les tomates.", "Assaisonner, couvrir et laisser mijoter 25 minutes à feu doux.", "Servir chaud ou tiède."]
  },
  {
    id: "3", nom: "Velouté de potiron", categorie: "entree", temps: 30,
    difficulte: "facile", personnes: 4, image: "assets/images/veloute-potiron.svg",
    galerie: [{src: "https://www.maspatule.com/blog/wp-content/uploads/2021/10/veloute-potimarron-1.jpg", legende: "Étape 1 : le potiron coupé en cubes"}, {src: "https://flexigourmet.fr/wp-content/uploads/2026/09/soupe-au-potiron-grand-mere-768x512.webp", legende: "Étape 2 : la cuisson dans le bouillon"}, {src: "https://foodandcuisine.com/wp-content/uploads/2025/11/1762906352-veloute-de-potiron-facile-recette-gourmande-et-rapide-1024x576.jpg", legende: "Étape 3 : le velouté mixé, servi bien chaud"}],
    ingredients: ["800 g de potiron", "1 oignon", "1 pomme de terre", "75 cl de bouillon de légumes", "10 cl de crème fraîche", "Sel, poivre et muscade"],
    etapes: ["Éplucher et couper le potiron et la pomme de terre en cubes.", "Faire revenir l'oignon émincé dans un peu de beurre.", "Ajouter les légumes et le bouillon.", "Cuire 20 minutes jusqu'à ce que le potiron soit tendre.", "Mixer finement, ajouter la crème et assaisonner.", "Servir bien chaud."]
  },
  {
    id: "4", nom: "Bœuf bourguignon", categorie: "plat", temps: 150,
    difficulte: "difficile", personnes: 6, image: "assets/images/boeuf-bourguignon.svg",
    galerie: [{src: "https://mitonner.fr/wp-content/uploads/2026/02/Decouvrez-la-methode-infaillible-pour-reussir-votre-boeuf-bourguignon-a-chaque-fois-2.jpg", legende: "Étape 1 : la viande marinée au vin rouge"}, {src: "https://www.kareho.fr/assets/images/recettes/rich-boeuf-bourguignon-in-a-rustic-dutch-oven.jpg", legende: "Étape 2 : le mijotage en cocotte"}, {src: "https://www.tirebouchons.fr/wp-content/uploads/2025/12/1766466443-boeuf-bourguignon-delice-mijote-incontournable-1024x590.jpg", legende: "Étape 3 : le bœuf bourguignon servi, sauce nappante"}],
    ingredients: ["1 kg de bœuf à mijoter", "75 cl de vin rouge de Bourgogne", "200 g de lardons", "250 g de champignons de Paris", "4 carottes", "2 oignons", "2 gousses d'ail", "1 bouquet garni", "Farine, sel et poivre"],
    etapes: ["Faire mariner la viande dans le vin avec les oignons et le bouquet garni, au moins 2 heures.", "Égoutter la viande et la faire dorer dans une cocotte.", "Ajouter les lardons, les carottes et l'ail.", "Saupoudrer de farine, puis verser la marinade.", "Laisser mijoter 2 h 30 à feu très doux.", "Ajouter les champignons 30 minutes avant la fin.", "Servir avec des pommes de terre vapeur."]
  },
  {
    id: "5", nom: "Salade de chèvre chaud", categorie: "entree", temps: 15,
    difficulte: "facile", personnes: 2, image: "assets/images/salade-chevre.svg",
    galerie: [{src: "https://www.healthyfoodcreation.fr/wp-content/uploads/2021/06/IMG_0054-scaled.jpg", legende: "Étape 1 : les ingrédients, salade et chèvre"}, {src: "https://www.healthyfoodcreation.fr/wp-content/uploads/2021/06/IMG_0056-683x1024.jpg", legende: "Étape 2 : les toasts de chèvre passés sous le gril"}, {src: "https://labelaure.fr/wp-content/uploads/2026/04/Salade-de-Chevre-Chaud-une-recette-delicieuse-et-rapide-a-realiser-1-1024x572.jpg", legende: "Étape 3 : dressage, noix et filet de miel"}],
    ingredients: ["1 salade verte", "4 tranches de fromage de chèvre", "4 tranches de pain", "Quelques noix", "Miel", "Vinaigrette au vinaigre balsamique"],
    etapes: ["Déposer le fromage de chèvre sur les tranches de pain.", "Passer sous le gril du four 5 minutes.", "Disposer la salade dans les assiettes et l'assaisonner.", "Poser les toasts chauds sur la salade.", "Ajouter les noix et un filet de miel, puis servir aussitôt."]
  },
  {
    id: "6", nom: "Fondant au chocolat", categorie: "dessert", temps: 45,
    difficulte: "moyen", personnes: 6, image: "assets/images/fondant-chocolat.svg",
    galerie: [{src: "https://www.lapetitecasserole.com/wp-content/uploads/preparation-fondant-chocolat-ramequins-fr-scaled.webp", legende: "Étape 1 : la pâte au chocolat dans les ramequins"}, {src: "https://operation-chocolate.webdev-cf2m.be/assets/images/recipes/fondant-au-chocolat/step-05.webp", legende: "Étape 2 : la cuisson, cœur fondant"}, {src: "https://momycuisine.com/wp-content/uploads/2026/10/ramequins-fondants-chocolat-pate-lisse.jpg", legende: "Étape 3 : le fondant démoulé, prêt à déguster"}],
    ingredients: ["200 g de chocolat noir", "150 g de beurre", "150 g de sucre", "3 œufs", "60 g de farine", "1 pincée de sel"],
    etapes: ["Préchauffer le four à 180 °C.", "Faire fondre le chocolat et le beurre au bain-marie.", "Battre les œufs avec le sucre jusqu'à ce que le mélange blanchisse.", "Incorporer le chocolat fondu, puis la farine et le sel.", "Verser dans un moule beurré.", "Enfourner 20 minutes : le cœur doit rester fondant.", "Laisser tiédir avant de démouler."]
  }
];

const LIBELLES = {
  categorie: { entree: "Entrée", plat: "Plat", dessert: "Dessert" },
  difficulte: { facile: "Facile", moyen: "Moyen", difficile: "Difficile" }
};

function recettesPerso() {
  try { return JSON.parse(localStorage.getItem("recettes-perso") || "[]"); }
  catch { return []; }
}
function toutesRecettes() { return RECETTES.concat(recettesPerso()); }
function trancheTemps(minutes) {
  if (minutes < 30) return "rapide";
  if (minutes <= 60) return "moyen";
  return "long";
}
function sansAccents(texte) {
  return texte.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}
function echapper(texte) {
  const div = document.createElement("div");
  div.textContent = texte;
  return div.innerHTML;
}
function lireFavoris() {
  try { return JSON.parse(localStorage.getItem("favoris") || "[]").map(String); }
  catch { return []; }
}

function carteRecette(r) {
  const estFavori = lireFavoris().includes(String(r.id));
  return `<article class="recipe" data-id="${r.id}" data-categorie="${r.categorie}" data-temps="${trancheTemps(r.temps)}" data-difficulte="${r.difficulte}">
    <img src="${r.image}" alt="Illustration : ${echapper(r.nom)}" width="800" height="600" loading="lazy">
    <button type="button" class="favori-btn" data-nom="${echapper(r.nom)}" aria-pressed="${estFavori}" aria-label="${estFavori ? "Retirer" : "Ajouter"} ${echapper(r.nom)} ${estFavori ? "des" : "aux"} favoris"><span aria-hidden="true">${estFavori ? "❤️" : "🩶"}</span></button>
    <h2>${echapper(r.nom)}</h2>
    <div><p>${LIBELLES.categorie[r.categorie]}</p><p>${r.temps} min</p><p>${LIBELLES.difficulte[r.difficulte]}</p></div>
    <a href="recette.html?id=${r.id}" aria-label="Voir la recette : ${echapper(r.nom)}">Voir la recette</a>
  </article>`;
}

function brancherCoeurs(zone, apresClic) {
  zone.querySelectorAll(".favori-btn").forEach((btn) => {
    btn.addEventListener("click", function () {
      const id = String(this.closest(".recipe").dataset.id);
      let favoris = lireFavoris();
      const nom = this.dataset.nom || "cette recette";
      if (favoris.includes(id)) {
        favoris = favoris.filter((x) => x !== id);
        this.innerHTML = '<span aria-hidden="true">🩶</span>';
        this.setAttribute("aria-pressed", "false");
        this.setAttribute("aria-label", "Ajouter " + nom + " aux favoris");
      } else {
        favoris.push(id);
        this.innerHTML = '<span aria-hidden="true">❤️</span>';
        this.setAttribute("aria-pressed", "true");
        this.setAttribute("aria-label", "Retirer " + nom + " des favoris");
      }
      localStorage.setItem("favoris", JSON.stringify(favoris));
      if (apresClic) apresClic();
    });
  });
}

document.addEventListener("DOMContentLoaded", function () {
  // THÈME
  const body = document.body;
  const boutonTheme = document.getElementById("theme-toggle");
  if (localStorage.getItem("theme") === "dark") body.classList.add("dark");
  function majBoutonTheme() {
    if (!boutonTheme) return;
    const sombre = body.classList.contains("dark");
    boutonTheme.setAttribute("aria-pressed", String(sombre));
    boutonTheme.setAttribute("aria-label", sombre ? "Activer le thème clair" : "Activer le thème sombre");
  }
  majBoutonTheme();
  if (boutonTheme) {
    boutonTheme.addEventListener("click", function () {
      body.classList.toggle("dark");
      localStorage.setItem("theme", body.classList.contains("dark") ? "dark" : "light");
      majBoutonTheme();
    });
  }

  // BURGER
  const burger = document.getElementById("burgerMenu");
  const menu = document.querySelector(".nav");
  if (burger && menu) {
    function majBurger(ouvert) {
      burger.classList.toggle("active", ouvert);
      menu.classList.toggle("menu-open", ouvert);
      burger.setAttribute("aria-expanded", String(ouvert));
      burger.setAttribute("aria-label", ouvert ? "Fermer le menu" : "Ouvrir le menu");
    }
    burger.addEventListener("click", function () {
      majBurger(!menu.classList.contains("menu-open"));
    });
    menu.querySelectorAll("ul a").forEach((lien) => lien.addEventListener("click", () => majBurger(false)));
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.classList.contains("menu-open")) { majBurger(false); burger.focus(); }
    });
  }

  // NAVIGATION ACTIVE (fonctionne avec ou sans .html, ex. URLs Netlify)
  const page = window.location.pathname.split("/").pop().replace(".html", "") || "index";
  document.querySelectorAll(".nav ul a").forEach((lien) => {
    const cible = lien.getAttribute("href").replace(".html", "");
    if (cible === page) {
      lien.classList.add("actif");
      lien.setAttribute("aria-current", "page");
    }
  });

  // ===== ACCUEIL : liste + recherche + filtres =====
  const liste = document.getElementById("liste-recettes");
  if (liste) {
    liste.innerHTML = toutesRecettes().map(carteRecette).join("");
    brancherCoeurs(liste);

    const inputRecherche = document.getElementById("recherche-recette");
    const messageVide = document.getElementById("aucun-resultat");
    const formulaire = inputRecherche.closest("form");

    function filtrerRecettes() {
      const mot = sansAccents(inputRecherche.value.trim());
      const categories = Array.from(document.querySelectorAll("input[data-categorie]:checked")).map((cb) => cb.dataset.categorie);
      const tempsFiltres = Array.from(document.querySelectorAll("input[data-time]:checked")).map((cb) => cb.dataset.time);
      const difficultes = Array.from(document.querySelectorAll("input[data-difficulte]:checked")).map((cb) => cb.dataset.difficulte);
      let visibles = 0;
      liste.querySelectorAll(".recipe").forEach(function (recette) {
        const ok =
          (mot === "" || sansAccents(recette.textContent).includes(mot)) &&
          (categories.length === 0 || categories.includes(recette.dataset.categorie)) &&
          (tempsFiltres.length === 0 || tempsFiltres.includes(recette.dataset.temps)) &&
          (difficultes.length === 0 || difficultes.includes(recette.dataset.difficulte));
        recette.classList.toggle("hidden", !ok);
        if (ok) visibles++;
      });
      messageVide.hidden = visibles > 0;
    }

    formulaire.addEventListener("submit", function (e) {
      e.preventDefault();
      filtrerRecettes();
    });
    inputRecherche.addEventListener("input", filtrerRecettes);
    document.querySelectorAll("input[type='checkbox'][data-categorie], input[type='checkbox'][data-time], input[type='checkbox'][data-difficulte]")
      .forEach((cb) => cb.addEventListener("change", filtrerRecettes));
  }

  // ===== FICHE RECETTE =====
  const fiche = document.getElementById("fiche-recette");
  if (fiche) {
    const id = new URLSearchParams(window.location.search).get("id") || "1";
    const r = toutesRecettes().find((x) => String(x.id) === String(id));
    if (!r) {
      fiche.innerHTML = `<div class="aucun-favori"><h1>Cette recette n'existe pas</h1><p>📭</p><p><a href="index.html">← Retour à l'accueil</a></p></div>`;
    } else {
      document.title = r.nom + " — GourmeTech";
      const estFavori = lireFavoris().includes(String(r.id));
      fiche.innerHTML = `<div class="container-recipe">
        <article class="recipe" data-id="${r.id}">
          <img src="${r.image}" alt="Illustration : ${echapper(r.nom)}" width="800" height="600">
          <button type="button" class="favori-btn" data-nom="${echapper(r.nom)}" aria-pressed="${estFavori}" aria-label="${estFavori ? "Retirer" : "Ajouter"} ${echapper(r.nom)} ${estFavori ? "des" : "aux"} favoris"><span aria-hidden="true">${estFavori ? "❤️" : "🩶"}</span></button>
          <h1>${echapper(r.nom)}</h1>
          <div><p>${LIBELLES.categorie[r.categorie]}</p><p>${r.temps} min</p><p>${LIBELLES.difficulte[r.difficulte]}</p><p>${r.personnes} pers.</p></div>
          <section class="notation">
            <h2>Noter cette recette</h2>
            <div class="etoiles stars-rating" role="radiogroup" aria-label="Votre note pour cette recette">
              ${[1, 2, 3, 4, 5].map((n) => `<input type="radio" id="star${n}" name="note" value="${n}"><label for="star${n}"><span aria-hidden="true">★</span><span class="sr-only">${n} étoile${n > 1 ? "s" : ""} sur 5</span></label>`).join("")}
            </div>
            <p class="note-confirmation" id="note-confirmation" role="status"></p>
          </section>
          <button type="button" class="btn-favori-fiche" id="btn-favori-fiche">${estFavori ? "Retirer des favoris" : "Ajouter aux favoris"}</button>
        </article>
        <section class="ingredients"><h2>Ingrédients :</h2><ul>${r.ingredients.map((i) => `<li>${echapper(i)}</li>`).join("")}</ul></section>
        <section class="preparation"><h2>Préparation :</h2><ol>${r.etapes.map((e) => `<li>${echapper(e)}</li>`).join("")}</ol></section>
      </div>`;
      const galerie = document.getElementById("galerie-recette");
      if (galerie && Array.isArray(r.galerie) && r.galerie.length) {
        galerie.querySelector(".galery").innerHTML = r.galerie.map((g) =>
          `<figure class="photo-cv"><img src="${g.src}" alt="" width="800" height="600" loading="lazy" referrerpolicy="no-referrer" onerror="this.closest('figure').hidden=true"><figcaption>${echapper(g.legende)}</figcaption></figure>`).join("");
        galerie.hidden = false;
      }

      const coeur = fiche.querySelector(".favori-btn");
      const boutonFavori = document.getElementById("btn-favori-fiche");
      function majBoutonFavori() {
        boutonFavori.textContent = lireFavoris().includes(String(r.id)) ? "Retirer des favoris" : "Ajouter aux favoris";
      }
      brancherCoeurs(fiche, majBoutonFavori);
      boutonFavori.addEventListener("click", () => coeur.click());

      // Notation persistée
      const confirmation = document.getElementById("note-confirmation");
      const noteSauvee = localStorage.getItem("note-" + r.id);
      if (noteSauvee) {
        const radio = fiche.querySelector(`input[name="note"][value="${noteSauvee}"]`);
        if (radio) radio.checked = true;
        confirmation.textContent = `Votre note : ${noteSauvee}/5`;
      }
      fiche.querySelectorAll('input[name="note"]').forEach((radio) => {
        radio.addEventListener("change", function () {
          localStorage.setItem("note-" + r.id, this.value);
          confirmation.textContent = `Merci ! Votre note : ${this.value}/5`;
        });
      });
    }
  }

  // ===== PAGE FAVORIS =====
  const zoneFavoris = document.getElementById("mes-favoris");
  if (zoneFavoris) {
    function afficherFavoris() {
      const favoris = lireFavoris();
      const recettes = toutesRecettes().filter((r) => favoris.includes(String(r.id)));
      if (recettes.length === 0) {
        zoneFavoris.innerHTML = `<div class="aucun-favori">
          <p>📭 Aucun favori pour le moment</p>
          <p>Cliquez sur le cœur d'une recette pour l'ajouter ici.</p>
          <p><a href="index.html">← Découvrir les recettes</a></p>
        </div>`;
      } else {
        zoneFavoris.innerHTML = `<div class="container-recipe">${recettes.map(carteRecette).join("")}</div>`;
        brancherCoeurs(zoneFavoris, afficherFavoris);
      }
    }
    afficherFavoris();
  }

  // ===== AJOUTER UNE RECETTE =====
  const formAjout = document.getElementById("form-ajout");
  if (formAjout) {
    formAjout.addEventListener("submit", function (e) {
      e.preventDefault();
      const nom = document.getElementById("ajout-nom");
      const temps = document.getElementById("ajout-temps");
      const ingredients = document.getElementById("ajout-ingredients");
      const etapes = document.getElementById("ajout-etapes");
      let ok = true;
      [[nom, "Nom obligatoire"], [temps, "Temps obligatoire"], [ingredients, "Ingrédients obligatoires"], [etapes, "Préparation obligatoire"]]
        .forEach(([champ, message]) => {
          const erreur = champ.parentNode.querySelector(".error");
          if (!champ.value.trim()) { erreur.textContent = message; champ.setAttribute("aria-invalid", "true"); ok = false; }
          else { erreur.textContent = ""; champ.removeAttribute("aria-invalid"); }
        });
      if (!ok) return;

      const recette = {
        id: "perso-" + Date.now(),
        nom: nom.value.trim(),
        categorie: document.getElementById("ajout-categorie").value,
        temps: parseInt(temps.value, 10),
        difficulte: document.getElementById("ajout-difficulte").value,
        personnes: parseInt(document.getElementById("ajout-personnes").value, 10) || 4,
        image: "assets/images/fondant-chocolat.svg",
        ingredients: ingredients.value.split("\n").map((l) => l.trim()).filter(Boolean),
        etapes: etapes.value.split("\n").map((l) => l.trim()).filter(Boolean)
      };
      const perso = recettesPerso();
      perso.push(recette);
      localStorage.setItem("recettes-perso", JSON.stringify(perso));
      window.location.href = "recette.html?id=" + recette.id;
    });
  }

  // ===== FORMULAIRE CONTACT (À propos) =====
  const form = document.getElementById("contact-form");
  if (form) {
    const nom = document.getElementById("nom");
    const email = document.getElementById("email");
    const consent = document.getElementById("consentement");
    const spans = form.querySelectorAll(".error");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      spans.forEach((span) => (span.textContent = ""));
      let ok = true;
      [nom, email, consent].forEach((champ) => champ.removeAttribute("aria-invalid"));
      if (!nom.value.trim()) { nom.parentNode.querySelector(".error").textContent = "Nom obligatoire"; nom.setAttribute("aria-invalid", "true"); ok = false; }
      if (!email.value.trim()) { email.parentNode.querySelector(".error").textContent = "Email obligatoire"; email.setAttribute("aria-invalid", "true"); ok = false; }
      else if (!email.value.includes("@")) { email.parentNode.querySelector(".error").textContent = "Email invalide"; email.setAttribute("aria-invalid", "true"); ok = false; }
      if (!consent.checked) { consent.parentNode.querySelector(".error").textContent = "RGPD obligatoire"; consent.setAttribute("aria-invalid", "true"); ok = false; }
      if (ok) {
        const data = new URLSearchParams(new FormData(form)).toString();
        fetch("/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: data })
          .then(() => { document.getElementById("contact-succes").hidden = false; form.reset(); })
          .catch(() => alert("Envoi impossible, réessayez."));
      }
    });
  }
});
