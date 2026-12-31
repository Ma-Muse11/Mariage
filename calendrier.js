// Calendrier de janvier 2027 avec un cœur doré qui se dessine autour du jour J,
// et des boutons pour ajouter le mariage à son agenda.
{
  // ✏️ Réglages
  const annee = 2027, mois = 0;            // mois : 0 = janvier, 1 = février…
  const jour = 23, heure = 15;             // le jour J et l'heure de début
  const titre = "Mariage de Clément & Nadège";
  const lieu = "Salle Créativité du SIAO, Ouagadougou";     // ✏️ le lieu

  const noms = ["janvier","février","mars","avril","mai","juin","juillet","août","septembre","octobre","novembre","décembre"];
  const nbJours = new Date(annee, mois + 1, 0).getDate();
  const decalage = (new Date(annee, mois, 1).getDay() + 6) % 7; // lundi = 0

  const coeur = `<svg class="coeur" viewBox="0 0 100 100" aria-hidden="true">
    <path pathLength="1" d="M50 88 C 18 66, 4 46, 12 28 C 20 10, 44 12, 50 32 C 56 12, 80 8, 89 26 C 98 46, 80 68, 50 88 C 47 86, 44 84, 42 82"/></svg>`;

  let cases = "";
  if (decalage > 0) cases += `<div class="cal-titre" style="grid-column: span ${decalage}">${noms[mois]} ${annee}</div>`;
  for (let d = 1; d <= nbJours; d++) {
    cases += d === jour
      ? `<div class="cal-j jourj" aria-label="${d} ${noms[mois]}, jour du mariage">${coeur}<span>${d}</span></div>`
      : `<div class="cal-j">${d}</div>`;
  }

  const p = n => String(n).padStart(2, "0");
  const debut = `${annee}${p(mois + 1)}${p(jour)}T${p(heure)}0000`;
  const fin = `${annee}${p(mois + 1)}${p(jour + 1)}T020000`;
  const google = "https://calendar.google.com/calendar/render?action=TEMPLATE"
    + "&text=" + encodeURIComponent(titre) + "&dates=" + debut + "/" + fin
    + "&location=" + encodeURIComponent(lieu);
  const ics = ["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//invitation//FR","BEGIN:VEVENT",
    "UID:mariage-" + debut + "@invitation", "DTSTAMP:" + debut, "DTSTART:" + debut, "DTEND:" + fin,
    "SUMMARY:" + titre, "LOCATION:" + lieu, "END:VEVENT","END:VCALENDAR"].join("\r\n");
  const icsLien = "data:text/calendar;charset=utf-8," + encodeURIComponent(ics);

  const bloc = document.createElement("section");
  bloc.className = "calendrier";
  bloc.innerHTML = `
    <h2>Réservez la date</h2>
    <div class="cal-grille">${cases}</div>
    <div class="cal-boutons">
      <a class="bouton-or" href="${google}" target="_blank" rel="noopener">Ajouter à Google Agenda</a>
      <a class="bouton-or" href="${icsLien}" download="mariage.ics">iPhone / Outlook</a>
    </div>`;

  const apres = document.querySelector(".countdown") || document.querySelector(".hero");
  apres.insertAdjacentElement("afterend", bloc);

  // Le cœur se dessine quand le calendrier apparaît à l'écran
  const obs = new IntersectionObserver(e => {
    if (e[0].isIntersecting) { bloc.classList.add("visible"); obs.disconnect(); }
  }, { threshold: 0.4 });
  obs.observe(bloc);
}
