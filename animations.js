// Animations : les titres s'écrivent de gauche à droite,
// les textes et blocs apparaissent en douceur pendant qu'on fait défiler.
{
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.body.classList.add("anime");

    const marquer = (sel, cls) => document.querySelectorAll(sel).forEach(el => el.classList.add(cls));
    marquer("h1, h2, .signature", "ecrit");
    marquer(".hero .medaillon, .hero .filet-riche, .hero .petit, .hero .intro, .hero .filet, .hero .date, .hero .sous, .countdown div, .carte h3, .carte > p, .carte .filet, .programme li, .bouton, .cal-titre, .cal-j, .cal-boutons, footer > p:first-child", "monte");

    // Petit décalage entre les éléments voisins (effet « l'un après l'autre »)
    document.querySelectorAll(".monte").forEach(el => {
      const freres = [...el.parentElement.children].filter(e => e.classList.contains("monte"));
      el.style.setProperty("--d", Math.min(freres.indexOf(el), 12) * 0.09 + "s");
    });

    const obs = new IntersectionObserver(entrees => {
      entrees.forEach(e => {
        if (!e.isIntersecting) return;
        e.target.classList.add("vu");
        // les titres « écrits » sont déclenchés par leur bloc parent
        e.target.querySelectorAll(":scope > .ecrit").forEach(t => t.classList.add("vu"));
        obs.unobserve(e.target);
      });
    }, { threshold: 0.15 });

    const lancer = () => {
      const cibles = new Set(document.querySelectorAll(".monte, .hero"));
      document.querySelectorAll(".ecrit").forEach(t => cibles.add(t.parentElement));
      cibles.forEach(el => obs.observe(el));
    }

    // S'il y a une enveloppe, on attend qu'elle soit ouverte
    const cachet = document.getElementById("cachet");
    if (document.body.dataset.entree) document.addEventListener("entree-finie", lancer);
    else if (cachet) cachet.addEventListener("click", () => setTimeout(lancer, 700));
    else lancer();
  }
}
