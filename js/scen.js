// Scenen överst: ordmärket börjar litet och centrerat högst upp.
// När man scrollar en liten bit glider det ner, växer och lägger sig
// ljust bakom skorna – som bokstäver på en vägg bakom en svävande sko.

(() => {
  const ordmarke = document.getElementById("ordmarke");
  const sko = document.getElementById("sko");
  if (!ordmarke || !sko) return;

  const css = getComputedStyle(document.documentElement);
  const hex = (namn) => {
    const v = css.getPropertyValue(namn).trim().replace("#", "");
    return [0, 2, 4].map((i) => parseInt(v.slice(i, i + 2), 16));
  };
  const blå = hex("--bläckblå");
  const benvit = hex("--benvit");
  // Väggtonen: en svag skugga av bläckblått i benvitt
  const vägg = blå.map((c, i) => Math.round(c * 0.1 + benvit[i] * 0.9));

  const LITEN_PX = 20;    // ordmärkets storlek överst
  const TOPP_PX = 32;     // avstånd från överkant
  const mix = (a, b, t) => a + (b - a) * t;
  const mjuk = (t) => t * t * (3 - 2 * t);

  let mått = {};
  const mät = () => {
    const stor = parseFloat(getComputedStyle(ordmarke).fontSize);
    mått = {
      vh: window.innerHeight,
      skala: LITEN_PX / stor,
      // sträcka för övergången: "pyttelite" scroll
      sträcka: Math.min(220, window.innerHeight * 0.25),
    };
  };

  const rita = () => {
    const y = window.scrollY;
    const p = mjuk(Math.min(1, Math.max(0, y / mått.sträcka)));

    // Litet läge: mitt på bredden, nära överkanten. Stort läge: mitt i scenen.
    const toppY = -mått.vh / 2 + TOPP_PX + LITEN_PX / 2;
    const efter = Math.max(0, y - mått.sträcka); // fortsatt scroll efter övergången
    const ty = mix(toppY, 0, p) - efter * 0.04;  // väggen rör sig långsamt …
    const s = mix(mått.skala, 1, p);

    ordmarke.style.setProperty("--p", p.toFixed(3));
    ordmarke.style.transform = `translate(-50%, -50%) translateY(${ty}px) scale(${s})`;
    const färg = blå.map((c, i) => Math.round(mix(c, vägg[i], p)));
    ordmarke.style.color = `rgb(${färg.join(" ")})`;

    sko.style.transform = `translateY(${-efter * 0.12}px)`; // … skon lite snabbare
  };

  mät();
  rita();
  window.addEventListener("scroll", () => requestAnimationFrame(rita), { passive: true });
  window.addEventListener("resize", () => { mät(); rita(); });
  document.fonts?.ready.then(() => { mät(); rita(); });
})();
