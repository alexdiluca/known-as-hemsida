// Scenen överst: ordmärket börjar litet och centrerat högst upp.
// När man scrollar en liten bit glider det ner, växer och lägger sig
// ljust bakom skorna – som bokstäver på en vägg bakom en svävande sko.
// Samtidigt döljs menyn, och köpknappen visas när ordmärket ligger på väggen.
// Scrollar man upp kommer menyn tillbaka. Ordmärket, köknappen och Outlaw ligger
// kvar efter första gången (de ska bara visas en gång); överst syns i stället en rubrik.

// Startsidan börjar alltid högst upp (med ordmärket som rubrik), även vid
// omladdning eller när man går tillbaka från kösidan – webbläsaren ska inte
// återställa en tidigare scrollposition.
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
if (!location.hash) window.scrollTo(0, 0);

(() => {
  const ordmarke = document.getElementById("ordmarke");
  const sko = document.getElementById("sko");          // skon + skriften, rör sig tillsammans
  const skoBild = document.getElementById("sko-bild");
  const figur = sko?.closest(".sko");
  const meny = document.getElementById("meny");
  const kop = document.getElementById("kop");
  if (!ordmarke || !sko || !skoBild) return;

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
  const VÄGG_UPP = 0.12;  // ordmärket på väggen ligger så här mycket (andel av skärmhöjden) över mitten
  const mix = (a, b, t) => a + (b - a) * t;
  const mjuk = (t) => t * t * (3 - 2 * t);

  let mått = {};
  const mät = () => {
    const stor = parseFloat(getComputedStyle(ordmarke).fontSize);
    mått = {
      vh: window.innerHeight,
      skala: LITEN_PX / stor,
      väggY: -window.innerHeight * VÄGG_UPP,
      // sträcka för övergången: "pyttelite" scroll
      sträcka: Math.min(220, window.innerHeight * 0.25),
    };
    placeraKöp(stor);
  };

  // Köknappen: på dator under ordmärket och till höger om skon.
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
    const ordBotten = höjd / 2 - höjd * VÄGG_UPP + stor / 2;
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

  // ---- Skriften på sulan ----
  // Så fort ordmärket har lagt sig på väggen skrivs "Outlaw" fram bokstav för
  // bokstav, som med en osynlig tuschpenna. outlaw-skrift.png är ett ark med
  // 60 bilder (10 × 6) av skrivandet; vi bläddrar fram rätt bild.
  const skriftYta = document.getElementById("skrift");
  const BILDER = 60, KOLUMNER = 10, RADER = 6;
  const VÄNTA_MS = 0;        // paus efter att ordmärket landat
  const SKRIV_MS = 2400;     // hela namnet, inklusive små pennlyft
  const lugn = window.matchMedia("(prefers-reduced-motion: reduce)");

  const SLUT = 1;
  const sättSkrift = (t) => {   // t: 0 = tom sula, 1 = färdigt namn
    if (!skriftYta) return;
    const bild = Math.round(t * BILDER) - 1;
    if (bild < 0) { skriftYta.style.visibility = "hidden"; return; }
    const k = bild % KOLUMNER, r = Math.floor(bild / KOLUMNER);
    skriftYta.style.visibility = "visible";
    skriftYta.style.backgroundPosition =
      `${(k / (KOLUMNER - 1)) * 100}% ${(r / (RADER - 1)) * 100}%`;
  };

  let skrift = "tom";  // tom → väntar → skriver → klar
  let timer = 0, start = 0;
  const skrivSteg = (nu) => {
    if (skrift !== "skriver") return;
    const f = Math.min(1, (nu - start) / SKRIV_MS);
    // lugn start, sedan jämn takt – handen sätter an och skriver
    const t = f < 0.08 ? (f * f) / 0.16 : f - 0.04;
    sättSkrift(Math.min(SLUT, (t / 0.96) * SLUT));
    if (f < 1) requestAnimationFrame(skrivSteg);
    else skrift = "klar";
  };
  const börjaSkriva = () => {
    if (lugn.matches) { sättSkrift(SLUT); skrift = "klar"; return; }
    skrift = "väntar";
    timer = setTimeout(() => {
      skrift = "skriver";
      start = performance.now();
      requestAnimationFrame(skrivSteg);
    }, VÄNTA_MS);
  };
  const suddaSkrift = () => {
    clearTimeout(timer);
    skrift = "tom";
    sättSkrift(0);
  };
  suddaSkrift();

  let föregåendeY = window.scrollY;
  // När ordmärket har landat en gång stannar allt kvar: ordmärket på väggen,
  // köknappen och Outlaw på sulan. Scrollar man upp visas i stället rubriken överst.
  let landat = false;
  const rubrik = document.getElementById("rubrik");

  const rita = () => {
    const y = window.scrollY;
    let p = mjuk(Math.min(1, Math.max(0, y / mått.sträcka)));
    if (p > 0.95 && !landat) { landat = true; börjaSkriva(); }
    if (landat) p = 1;

    // Litet läge: mitt på bredden, nära överkanten. Stort läge: strax över mitten, bakom skon.
    const toppY = -mått.vh / 2 + TOPP_PX + LITEN_PX / 2;
    const efter = Math.max(0, y - mått.sträcka); // fortsatt scroll efter övergången
    const drift = -efter * 0.04;                 // väggen rör sig långsamt …
    const ty = mix(toppY, mått.väggY, p) + drift;
    const s = mix(mått.skala, 1, p);

    ordmarke.style.setProperty("--p", p.toFixed(3));
    ordmarke.style.transform = `translate(-50%, -50%) translateY(${ty}px) scale(${s})`;
    const färg = blå.map((c, i) => Math.round(mix(c, vägg[i], p)));
    ordmarke.style.color = `rgb(${färg.join(" ")})`;

    sko.style.transform = `translateY(${-efter * 0.12}px)`; // … skon lite snabbare

    // Köknappen följer väggen och visas när ordmärket har landat.
    if (kop) {
      kop.style.transform = `translateY(${drift}px)`;
      kop.classList.toggle("synlig", landat);
    }

    // Rubriken överst: syns bara efter landningen, när man är nära toppen.
    if (rubrik) {
      const synlig = landat ? 1 - Math.min(1, y / (mått.sträcka * 0.6)) : 0;
      rubrik.style.opacity = synlig.toFixed(3);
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
  // Tillbaka-knappen kan visa sidan ur webbläsarens minne: börja om högst upp.
  window.addEventListener("pageshow", (e) => {
    if (e.persisted && !location.hash) { window.scrollTo(0, 0); rita(); }
  });
  document.fonts?.ready.then(() => { mät(); rita(); });
  skoBild.complete ? mät() : skoBild.addEventListener("load", () => { mät(); rita(); });
})();
