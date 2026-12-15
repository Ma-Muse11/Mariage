// Écran d'entrée « Save the date » : s'affiche après l'ouverture de l'enveloppe,
// puis laisse place à l'invitation. Touchez l'écran pour passer.
{
  // ✏️ Réglages
  const ligne1 = "Save", ligne2 = "the", ligne3 = "date";
  const phrase = "Deux cœurs, une promesse, un seul jour.";
  const signature = "Clément & Nadège · 23 . 01 . 2027";
  const duree = 7500; // durée de l'écran en millisecondes

  const cachet = document.getElementById("cachet");
  if (cachet) {
    document.body.dataset.entree = "oui";

    const e = document.createElement("div");
    e.className = "entree";
    e.innerHTML = `
      <svg class="traits" viewBox="0 0 400 300" preserveAspectRatio="none" aria-hidden="true">
        <path pathLength="1" d="M-10 150 C 80 120, 150 160, 230 110 S 330 20, 300 -10"/>
        <path pathLength="1" d="M410 230 C 330 250, 250 200, 180 240 S 90 320, 120 340"/>
      </svg>
      <div class="e-texte">
        <p class="e-save">${ligne1}</p>
        <p class="e-the">${ligne2}</p>
        <p class="e-date">${ligne3}</p>
        <p class="e-phrase" aria-label="${phrase}"></p>
        <p class="e-sign">${signature}</p>
      </div>
      <div class="e-fleur g" aria-hidden="true"></div>
      <div class="e-fleur d" aria-hidden="true"></div>`;

    let fini = false;
    const terminer = () => {
      if (fini) return;
      fini = true;
      e.classList.add("fin");
      setTimeout(() => {
        e.remove();
        document.dispatchEvent(new Event("entree-finie"));
      }, 1000);
    };

    cachet.addEventListener("click", () => {
      document.body.appendChild(e);
      requestAnimationFrame(() => setTimeout(() => e.classList.add("on"), 400));

      // la phrase s'écrit lettre par lettre
      const cible = e.querySelector(".e-phrase");
      let i = 0;
      setTimeout(() => {
        const t = setInterval(() => {
          cible.textContent = phrase.slice(0, ++i);
          if (i >= phrase.length) clearInterval(t);
        }, 55);
      }, 3200);

      setTimeout(terminer, duree);
      e.addEventListener("click", terminer);
    });
  }
}
