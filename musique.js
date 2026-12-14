// Musique de l'invitation
{
  const son = new Audio("musique.mp3");
  son.loop = true;
  son.volume = 0.6;

  const bouton = document.createElement("button");
  bouton.className = "musique";
  bouton.hidden = true;
  document.body.appendChild(bouton);

  const maj = () => {
    bouton.textContent = son.paused ? "♪ Son coupé" : "♪ Musique";
    bouton.setAttribute("aria-label", son.paused ? "Remettre la musique" : "Couper la musique");
    bouton.classList.toggle("coupe", son.paused);
  };

  const jouer = () => son.play().then(maj).catch(maj);

  const cachet = document.getElementById("cachet");
  if (cachet) {
    cachet.addEventListener("click", () => { bouton.hidden = false; jouer(); });
  } else {
    bouton.hidden = false; maj();
  }

  bouton.addEventListener("click", () => {
    if (son.paused) jouer(); else { son.pause(); maj(); }
  });
}
