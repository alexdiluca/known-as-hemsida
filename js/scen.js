// Scenen överst: ordmärket börjar litet och centrerat högst upp.
// När man scrollar en liten bit glider det ner, växer och lägger sig
// ljust bakom skorna – som bokstäver på en vägg bakom en svävande sko.
// Samtidigt döljs menyn, och köpknappen visas när ordmärket ligger på väggen.
// Scrollar man upp kommer menyn tillbaka; högst upp återgår ordmärket till sin plats.

(() => {
  const ordmarke = document.getElementById("ordmarke");
  const sko = document.getElementById("sko");
  const figur = sko?.closest(".sko");
  const meny = document.getElementById("meny");
  const kop = document.getElementById("kop");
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
  const TOPP_PX = 32;     // avstånd från överkant (menyn ligger på samma höjd)
  const LUFT = 24;        // avstånd mellan ordmärke/sko och köpknapp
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
    placeraKöp(stor);
  };

  // Köpknappen: på dator under ordmärket och till höger om skon.
  // Får den inte plats där (mobil): centrerad under skon, ovanför bildnoten.
  const placeraKöp = (stor) => {
    if (!kop || !figur) return;
    const ram = kop.offsetParent;
    const bredd = ram.clientWidth;
    const höjd = ram.clientHeight;
    const kb = kop.offsetWidth;
    const kh = kop.offsetHeight;
    const skoHöger = figur.offsetLeft + figur.offsetWidth;
    const skoBotten = figur.offsetTop + figur.offsetHeight;
    const ordBotten = höjd / 2 + stor / 2;
    const plats = bredd - skoHöger;

    let x, y;
    if (plats >= kb + LUFT * 2 && ordBotten + LUFT + kh < höjd - 60) {
      x = skoHöger + (plats - kb) / 2;
      y = ordBotten + LUFT;
    } else {
      x = (bredd - kb) / 2;
      y = Math.min(skoBotten + LUFT, höjd - 64 - kh);
    }
    kop.style.left = `${Math.round(x)}px`;
    kop.style.top = `${Math.round(y)}px`;
  };

  let föregåendeY = window.scrollY;

  const rita = () => {
    const y = window.scrollY;
    const p = mjuk(Math.min(1, Math.max(0, y / mått.sträcka)));

    // Litet läge: mitt på bredden, nära överkanten. Stort läge: mitt i scenen.
    const toppY = -mått.vh / 2 + TOPP_PX + LITEN_PX / 2;
    const efter = Math.max(0, y - mått.sträcka); // fortsatt scroll efter övergången
    const drift = -efter * 0.04;                 // väggen rör sig långsamt …
    const ty = mix(toppY, 0, p) + drift;
    const s = mix(mått.skala, 1, p);

    ordmarke.style.setProperty("--p", p.toFixed(3));
    ordmarke.style.transform = `translate(-50%, -50%) translateY(${ty}px) scale(${s})`;
    const färg = blå.map((c, i) => Math.round(mix(c, vägg[i], p)));
    ordmarke.style.color = `rgb(${färg.join(" ")})`;

    sko.style.transform = `translateY(${-efter * 0.12}px)`; // … skon lite snabbare

    // Köpknappen följer väggen och visas när ordmärket har landat.
    if (kop) {
      kop.style.transform = `translateY(${drift}px)`;
      kop.classList.toggle("synlig", p > 0.98);
    }

    // Menyn: bort när man scrollar ner, tillbaka när man scrollar upp eller är högst upp.
    if (meny) {
      if (y <= 4) meny.classList.remove("dold");
      else if (y > föregåendeY + 2) meny.classList.add("dold");
      else if (y < föregåendeY - 2) meny.classList.remove("dold");
      meny.classList.toggle("fast", y > mått.sträcka);
    }
    föregåendeY = y;
  };

  mät();
  rita();
  window.addEventListener("scroll", () => requestAnimationFrame(rita), { passive: true });
  window.addEventListener("resize", () => { mät(); rita(); });
  document.fonts?.ready.then(() => { mät(); rita(); });
  sko.complete ? mät() : sko.addEventListener("load", () => { mät(); rita(); });
})();
