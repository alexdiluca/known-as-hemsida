// Fyller sidan med data från produkt.js.

const prisText = PRODUKT.pris
  ? `${PRODUKT.pris.toLocaleString("sv-SE")} ${PRODUKT.valuta}`
  : "Pris meddelas senare";

const falt = {
  namn: PRODUKT.namn,
  undertitel: PRODUKT.undertitel,
  beskrivning: PRODUKT.beskrivning,
  pris: prisText,
};

document.querySelectorAll("[data-falt]").forEach((el) => {
  el.textContent = falt[el.dataset.falt] ?? "";
});

// Storlekar
const storlekar = document.getElementById("storlekar");
PRODUKT.storlekar.forEach((s) => {
  const knapp = document.createElement("button");
  knapp.type = "button";
  knapp.textContent = s;
  knapp.addEventListener("click", () => {
    storlekar.querySelectorAll("button").forEach((b) => b.classList.remove("vald"));
    knapp.classList.add("vald");
  });
  storlekar.appendChild(knapp);
});

// Detaljer
const lista = document.getElementById("detaljlista");
PRODUKT.detaljer.forEach(({ rubrik, text }) => {
  lista.insertAdjacentHTML("beforeend", `<div><dt>${rubrik}</dt><dd>${text}</dd></div>`);
});

// Intresseanmälan – sparas inte ännu, kopplas till en tjänst senare.
document.getElementById("intresse").addEventListener("submit", (e) => {
  e.preventDefault();
  document.getElementById("intresse-svar").textContent =
    "Tack. (Testläge – anmälan sparas inte ännu.)";
  e.target.reset();
});
