// Fyller kösidan (ko.html) med data från produkt.js.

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

// Detaljer (visas bara om sidan har en detaljlista; kösidan har det inte just nu)
const lista = document.getElementById("detaljlista");
if (lista) {
  PRODUKT.detaljer.forEach(({ rubrik, text }) => {
    lista.insertAdjacentHTML("beforeend", `<div><dt>${rubrik}</dt><dd>${text}</dd></div>`);
  });
}

// Kön – anmälan sparas inte ännu, kopplas till en e-posttjänst senare.
// Då skickas { epost, storlek } dit i stället för att bara visa ett tack.
const ko = document.getElementById("ko");
const koSvar = document.getElementById("ko-svar");
ko.addEventListener("submit", (e) => {
  e.preventDefault();
  const epost = ko.epost;
  if (!epost.checkValidity()) {
    koSvar.textContent = "Fyll i en giltig e-postadress.";
    epost.focus();
    return;
  }
  koSvar.textContent = "Tack, du står i kön. (Förhandsversion – anmälan sparas inte ännu.)";
  ko.reset();
  storlekar.querySelectorAll(".vald").forEach((b) => b.classList.remove("vald"));
});
