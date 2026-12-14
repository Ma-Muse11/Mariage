// Page de fin : monogramme, ornement doré, date, silhouette du couple et message.
{
  // ✏️ Réglages
  const initiales = "C & N";
  const date = "23 . 01 . 2027";
  const message = "Avec tout notre amour";
  const prenoms = "Clément & Nadège";

  const ornement = `<svg class="ornement" viewBox="0 0 240 24" aria-hidden="true">
    <g fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round">
      <path d="M4 12 H86 M154 12 H236"/>
      <path d="M86 12 C96 2 106 2 110 9 C113 14 107 18 103 14 M154 12 C144 2 134 2 130 9 C127 14 133 18 137 14"/>
      <path d="M86 12 C96 22 106 22 110 15 M154 12 C144 22 134 22 130 15"/>
      <path d="M120 3 L126 12 L120 21 L114 12 Z"/>
    </g>
    <circle cx="4" cy="12" r="2" fill="currentColor"/><circle cx="236" cy="12" r="2" fill="currentColor"/>
  </svg>`;

  const couple = `<img class="couple" src="couple.webp" alt="Les mariés main dans la main">`;

  const fin = document.querySelector("footer") || document.body.appendChild(document.createElement("footer"));
  fin.className = "fin";
  fin.innerHTML = `
    <p class="monogramme">${initiales}</p>
    ${ornement}
    <p class="fin-date">${date}</p>
    ${couple}
    <p class="fin-message">${message}</p>
    <p class="signature">${prenoms}</p>`;
}
