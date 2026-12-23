// Programme façon « faire-part » : fond vert émeraude, prénoms et bouquet en haut,
// ligne du temps verticale. Pour revenir à l'ancien programme, retirez la ligne
// de ce fichier dans index.html.
{
  // ✏️ Réglages
  const prenoms = "Clément <span>&amp;</span> Nadège";
  const date = "23 janvier 2027";

  const liste = document.querySelector(".programme");
  const carte = liste && liste.closest(".carte");
  if (carte) {
    carte.classList.add("prog-v2");
    const titre = carte.querySelector("h2");
    const tete = document.createElement("div");
    tete.className = "prog-tete";
    tete.innerHTML = `<div><p class="prog-noms">${prenoms}</p><p class="prog-date">${date}</p></div>
      <div class="prog-bouquet" aria-hidden="true"></div>`;
    (titre || liste).after(tete);
  }
}
