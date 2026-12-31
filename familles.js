// Page des familles : les familles et familles alliées de chaque côté,
// puis la formule d'invitation.
{
  // ✏️ Réglages : remplacez les textes entre guillemets.
  // Ajoutez ou supprimez des lignes « "Famille …", » selon le nombre de familles alliées.
  // Laissez une liste vide [] s'il n'y a pas de famille alliée.
  const cote1 = {
   // titre: "La mariée",
    famille: "Les grandes famille KADEOUA, KADEBA, TAMINI, TIAHO ET WAKA",
    allies: [
      "Famille KOUSSOUBE",
      "Famille OUOBA",
      "Famille TAMINY",
      "Famille COULIBALY",
      "Famille LAMIZANA",
      "Famille DOMBOUE",
      "Famille OUEDRAOGO",
      "Famille AGALOUE",
      "Famille YAMEOGO",
      "Famille LOMPO"
    ]
  };
  const cote2 = {
    //titre: "Le marié",
    famille: "Les grandes famille ……………",
    allies: [
      "Famille ……………",
      "Famille ……………",
      "Famille ……………",
      "Famille ……………",
      "Famille ……………",
      "Famille ……………",
      "Famille ……………",
      "Famille ……………",
      "Famille ……………",
      "Famille ……………"
    ]
  };
  // ✏️ Phrase écrite avant la liste des familles alliées (mettez "" pour l'enlever)
  const avantListe = "et les familles alliées et amies";
  const formule = "ont le plaisir de vous inviter à l'union de leurs enfants";
  const prenoms = "Clément <span>&amp;</span> Nadège";

  const echappe = t => String(t ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const marque = t => t.includes("……") ? `<span class="a-remplir">${echappe(t)}</span>` : echappe(t);
  // deux colonnes : la mariée à gauche, le marié à droite
  const bloc = c => `<div class="fam-cote">
      ${c.titre ? `<h3>${echappe(c.titre)}</h3>` : ""}
      <p class="fam-nom">${marque(c.famille)}</p>
      ${avantListe && c.allies.length ? `<p class="fam-avant">${echappe(avantListe)}</p>` : ""}
      <ul class="fam-allies">${c.allies.map(f => `<li>${marque(f)}</li>`).join("")}</ul>
    </div>`;

  const s = document.createElement("section");
  s.className = "carte familles";
  s.innerHTML = `
    <svg class="fam-anneaux" viewBox="0 0 120 70" aria-hidden="true">
      <defs><linearGradient id="famOr" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#a8812f"/><stop offset=".45" stop-color="#f1d98f"/><stop offset="1" stop-color="#9c7629"/>
      </linearGradient></defs>
      <circle class="a1" cx="45" cy="38" r="24"/>
      <circle class="a2" cx="75" cy="38" r="24"/>
      <path class="a1" d="M 63.5 17 A 24 24 0 0 1 69 38"/>
      <path class="diam" d="M 75 6 l 5 5 -5 6 -5 -6 z"/>
    </svg>
    <h2>Les familles</h2>
    <div class="fam-duo">
      ${bloc(cote1)}
      ${bloc(cote2)}
    </div>
    <p class="fam-formule">${echappe(formule)}</p>
    <p class="fam-prenoms">${prenoms}</p>`;

  const hero = document.querySelector(".hero");
  if (hero) hero.after(s);
}
