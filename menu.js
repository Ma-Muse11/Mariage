// Menu en haut de l'écran : il apparaît quand on fait défiler,
// et la rubrique en cours s'allume en doré.
{
  // ✏️ Rubriques du menu : [texte affiché, élément de la page]
 const rubriques = [
  ["Accueil", ".hero"],
  ["Les familles", ".familles"],
  ["Compte à rebours", ".countdown"],
  ["La date", ".calendrier"],
  ["Programme", ".programme"],
  ["Détails", ".carte:not(.familles) h3"],
  ["Mot de fin", "footer"]
];
  const monogramme = "C&N";

  // on garde seulement les rubriques présentes sur la page
  const liste = rubriques
    .map(([texte, sel]) => {
      let el = document.querySelector(sel);
      if (el && !el.matches("section, header, footer")) el = el.closest(".carte") || el;
      return el && { texte, el };
    })
    .filter(Boolean);

  const nav = document.createElement("nav");
  nav.className = "menu";
  nav.setAttribute("aria-label", "Menu de l'invitation");
  nav.innerHTML = `<button class="menu-logo" type="button" aria-label="Revenir en haut">${monogramme}</button>
    <div class="menu-liens">${liste.map((r, i) => `<button type="button" data-i="${i}">${r.texte}</button>`).join("")}</div>`;
  document.body.appendChild(nav);

  const liens = [...nav.querySelectorAll(".menu-liens button")];
  const aller = el => el.scrollIntoView({ behavior: "smooth", block: "start" });
  nav.querySelector(".menu-logo").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  liens.forEach(b => b.addEventListener("click", () => aller(liste[b.dataset.i].el)));

  // le menu apparaît dès qu'on a un peu défilé
  const montrer = () => nav.classList.toggle("visible", window.scrollY > 120);
  window.addEventListener("scroll", montrer, { passive: true });
  montrer();

  // la rubrique visible s'allume, et le menu glisse pour la montrer
  let active = -1;
  const allumer = i => {
    if (i === active) return;
    active = i;
    liens.forEach((b, j) => b.classList.toggle("actif", j === i));
    const b = liens[i], boite = b.parentElement;
    boite.scrollTo({ left: b.offsetLeft - (boite.clientWidth - b.offsetWidth) / 2, behavior: "smooth" });
  };
  const suivre = () => {
    const repere = window.innerHeight * 0.35;
    let i = 0;
    liste.forEach((r, j) => { if (r.el.getBoundingClientRect().top <= repere) i = j; });
    allumer(i);
  };
  window.addEventListener("scroll", suivre, { passive: true });
  suivre();
}
