// Fyller köpsidan (kop.html) med data från produkt.js.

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

// Till kassan – kräver vald storlek. Utan köplänk är knappen bara en förhandsversion.
const kassa = document.getElementById("kassa");
const kassaNot = document.getElementById("kassa-not");
kassa.addEventListener("click", (e) => {
  const vald = storlekar.querySelector(".vald");
  if (!vald) {
    e.preventDefault();
    kassaNot.textContent = "Välj en storlek först.";
  } else if (!PRODUKT.kopLank) {
    e.preventDefault();
    kassaNot.textContent = "Förhandsversion – kassan är inte kopplad ännu.";
  } else {
    kassa.href = `${PRODUKT.kopLank}${PRODUKT.kopLank.includes("?") ? "&" : "?"}storlek=${vald.textContent}`;
  }
});
