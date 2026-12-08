// All produktinformation samlas här. Ändra bara i den här filen.
// Värden markerade med "ej fastställt" ska bekräftas innan lansering.

const PRODUKT = {
  namn: "Modell 01",            // arbetsnamn – ej fastställt
  undertitel: "Lågsko i mocka",  // ej fastställt
  pris: null,                    // null = visas som "Pris meddelas senare"
  valuta: "SEK",
  upplaga: null,                 // t.ex. 99 – ej fastställt
  storlekar: [39, 40, 41, 42, 43, 44, 45, 46], // preliminärt
  status: "kommer-snart",        // "kommer-snart" eller "till-salu"
  kopLank: null,                 // kassans adress för "Till kassan" på kop.html – saknas ännu (null = förhandsversion)
  beskrivning:
    "En lågsko i djupblå mocka med burgundy panel, kontraststickning och krämvit sula. Byggd för att bäras länge och åldras väl.",
  detaljer: [
    { rubrik: "Ovandel", text: "Mocka – kvalitet och ursprung ej fastställt." },
    { rubrik: "Sula", text: "Krämvit gummisula – material ej fastställt." },
    { rubrik: "Passform", text: "Information kommer när provexemplar finns." },
    { rubrik: "Tillverkning", text: "Producent och ort ej fastställt." },
  ],
};
