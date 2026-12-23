// Première page « Duo superposé » : le haut en vert émeraude avec un grand bouquet,
// et une carte blanche en arche qui monte par-dessus avec les prénoms et la date.
// Pour revenir à l'ancienne première page, retirez la ligne de ce fichier dans index.html.
{
  // ✏️ Réglages du bloc date
  const jourSemaine = "Samedi", mois = "Janvier", jour = "23", annee = "2027", heure = "15h00";

  const hero = document.querySelector(".hero");
  if (hero) {
    hero.classList.add("duo");
    const petit = hero.querySelector(".petit");
    const h1 = hero.querySelector("h1");
    const intro = hero.querySelector(".intro");

    const haut = document.createElement("div");
    haut.className = "duo-haut";
    haut.innerHTML = `<div class="duo-bouquet" aria-hidden="true"></div>`;
    if (petit) haut.prepend(petit);

    const carte = document.createElement("div");
    carte.className = "duo-carte";
    if (h1) carte.appendChild(h1);
    const d = document.createElement("div");
    d.className = "date duo-date";
    d.innerHTML = `<span>${jourSemaine}<br>${mois}</span><b>${jour}</b><span>${annee}<br>${heure}</span>`;
    carte.appendChild(d);
    if (intro) carte.appendChild(intro);

    // on retire l'ancienne date, la petite étoile et « à quinze heures »
    hero.querySelectorAll(":scope > .date, :scope > .sous, :scope > .filet").forEach(el => el.remove());
    hero.prepend(haut);
    hero.appendChild(carte);
  }
}
