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

// Köpknappen – utan köplänk visas den bara som förhandsversion och gör ingenting.
const kop = document.getElementById("kop");
if (PRODUKT.kopLank) {
  kop.href = PRODUKT.kopLank;
} else {
  kop.title = "Förhandsversion – köplänk saknas ännu";
  kop.addEventListener("click", (e) => e.preventDefault());
}
