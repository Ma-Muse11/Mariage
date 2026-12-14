// Icônes dorées pour le programme et les détails.
// L'icône est choisie selon les mots du titre (cérémonie, église, dîner, lieu…).
{
  const trait = d => `<svg class="icone" viewBox="0 0 48 48" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${d}</g></svg>`;

  const icones = {
    eglise: trait('<path d="M24 4v8M20 8h8"/><path d="M14 22l10-10 10 10"/><path d="M16 20v22h16V20"/><path d="M8 42h32"/><path d="M21 42v-8a3 3 0 0 1 6 0v8"/><circle cx="24" cy="24" r="2.5"/>'),
    mairie: trait('<path d="M6 18L24 7l18 11"/><path d="M8 18h32"/><path d="M12 22v16M20 22v16M28 22v16M36 22v16"/><path d="M6 42h36M8 38h32"/>'),
    alliances: trait('<circle cx="18" cy="28" r="10"/><circle cx="30" cy="28" r="10"/><path d="M14 10l4-4 4 4-4 4z"/>'),
    coupes: trait('<path d="M10 6h10l-1 10a4 4 0 0 1-8 0z"/><path d="M15 20v16M10 36h10"/><path d="M28 6h10l-1 10a4 4 0 0 1-8 0z"/><path d="M33 20v16M28 36h10"/><path d="M11.5 12h7M29.5 12h7"/>'),
    photo: trait('<rect x="6" y="14" width="36" height="24" rx="3"/><path d="M17 14l3-5h8l3 5"/><circle cx="24" cy="26" r="7"/>'),
    diner: trait('<circle cx="24" cy="26" r="11"/><circle cx="24" cy="26" r="7"/><path d="M7 8v8a3 3 0 0 0 3 3v19M10 8v8M13 8v8a3 3 0 0 1-3 3"/><path d="M41 8c-3 2-4 6-4 11h4v19"/>'),
    musique: trait('<path d="M18 36V10l20-4v26"/><circle cx="13" cy="36" r="5"/><circle cx="33" cy="32" r="5"/><path d="M18 16l20-4"/>'),
    lieu: trait('<path d="M24 43s13-13 13-23a13 13 0 0 0-26 0c0 10 13 23 13 23z"/><circle cx="24" cy="20" r="5"/>'),
    tenue: trait('<path d="M18 6l6 6 6-6"/><path d="M18 6l-3 10 5 2-7 24h22l-7-24 5-2-3-10"/><path d="M20 18h8"/>'),
    reponse: trait('<rect x="6" y="12" width="36" height="26" rx="2"/><path d="M6 14l18 13 18-13"/>'),
    horloge: trait('<circle cx="24" cy="24" r="17"/><path d="M24 14v10l7 5"/>')
  };

  const choisir = texte => {
    const t = texte.toLowerCase();
    if (/église|eglise|messe|bénédiction|religieu/.test(t)) return "eglise";
    if (/mairie|civil/.test(t)) return "mairie";
    if (/cérémonie|ceremonie|union|alliance/.test(t)) return "alliances";
    if (/vin|cocktail|apéritif|aperitif|champagne/.test(t)) return "coupes";
    if (/photo/.test(t)) return "photo";
    if (/dîner|diner|repas|réception|reception|banquet|déjeuner/.test(t)) return "diner";
    if (/soirée|soiree|danse|dansante|fête|fete|musique/.test(t)) return "musique";
    if (/lieu|adresse|salle|domaine/.test(t)) return "lieu";
    if (/tenue|dress/.test(t)) return "tenue";
    if (/réponse|reponse|rsvp/.test(t)) return "reponse";
    return "horloge";
  };

  // Programme : une icône au-dessus de chaque étape
  document.querySelectorAll(".programme li").forEach(li => {
    const titre = li.querySelector("strong");
    li.insertAdjacentHTML("afterbegin", icones[choisir(titre ? titre.textContent : li.textContent)]);
  });

  // Détails : une icône au-dessus de Lieu, Tenue, Réponse…
  document.querySelectorAll(".carte h3").forEach(h3 => {
    h3.insertAdjacentHTML("beforebegin", icones[choisir(h3.textContent)]);
  });
}
