// Kemankeş site script. Three jobs, no dependencies:
//   1) the hero target you can actually shoot — WA scoring with the shaft-diameter
//      line rule, group centre, 1-sigma ellipse, sight clicks,
//   2) the end rail: the nock of the section in view fills,
//   3) reveals and the header hairline.
// Every state has a no-JS and a reduced-motion reading: the markup carries the
// copy, this script only computes and animates.

const LANG = document.documentElement.lang === "tr" ? "tr" : "en";

const YUZ = 200; // face radius in viewBox units
const HALKA = 20; // one ring band
const CAP = 1.1; // arrow shaft radius, ~3.3 mm on a 122 cm face
const TIK_CM = 1.8; // one click of a 1/8-inch sight screw at 50 m, in cm
const BIRIM_CM = 61 / YUZ; // a 122 cm face has a 61 cm radius
const OK_SAYISI = 6;

const METIN = {
  en: {
    bos: "Tap the face to loose an arrow. Six arrows make an end.",
    say: (n) => `${n} of 6 arrows loosed. Three more and the group can be read.`,
    eksik: "",
    tamam: (skor, ort) =>
      `End scored — <b>${skor} of 60</b>, average arrow ${ort}. This is the card Kemankes writes after every end.`,
    grup: "Group centre",
    yukari: "high",
    asagi: "low",
    sol: "left",
    sag: "right",
    tamMerkez: "on the gold",
    tik: "Chase it: ",
    tikYok: "The group is on the centre — hold the sight and shoot the next end.",
    hedef:
      "Interactive archery target. Click or tap to loose an arrow. Or press the arrow keys to aim, Enter to loose, R to reset.",
  },
  tr: {
    bos: "Ok atmak için hedefe dokun. Altı ok bir dizi eder.",
    say: (n) => `${n} / 6 ok atıldı. Grubu okumak için üç ok daha.`,
    eksik: "",
    tamam: (skor, ort) =>
      `Dizi bitti — <b>60 üzerinden ${skor}</b>, ok başına ortalama ${ort}. Kemankes her dizinin ardından bu kartı yazar.`,
    grup: "Grup merkezi",
    yukari: "yukarıda",
    asagi: "aşağıda",
    sol: "solda",
    sag: "sağda",
    tamMerkez: "altının tam üstünde",
    tik: "Oku kovala: ",
    tikYok: "Grup merkezde — nişangâhını sabitle, sonraki diziyi at.",
    hedef:
      "Etkileşimli okçuluk hedefi. Ok atmak için hedefe dokun. Ya da yön tuşlarıyla nişan al, Enter ile at, R ile sıfırla.",
  },
};

// WA line rule: the ring touched by the shaft counts, so the effective radius is
// the impact distance minus the shaft radius. X is the inner ten.
function skorBul(mesafe) {
  const ic = mesafe - CAP;
  if (ic > YUZ) return { deger: 0, icOn: false };
  const deger = 10 - Math.floor(ic / HALKA);
  return { deger, icOn: deger === 10 && ic <= HALKA / 2 };
}

function grupHesapla(oklar) {
  const n = oklar.length;
  const mx = oklar.reduce((s, o) => s + o.x, 0) / n;
  const my = oklar.reduce((s, o) => s + o.y, 0) / n;
  let a = 0;
  let b = 0;
  let c = 0;
  for (const o of oklar) {
    const dx = o.x - mx;
    const dy = o.y - my;
    a += dx * dx;
    b += dx * dy;
    c += dy * dy;
  }
  a /= n;
  b /= n;
  c /= n;
  const t = Math.hypot((a - c) / 2, b);
  return {
    mx,
    my,
    rx: Math.sqrt(Math.max((a + c) / 2 + t, 0)),
    ry: Math.sqrt(Math.max((a + c) / 2 - t, 0)),
    aci: (0.5 * Math.atan2(2 * b, a - c) * 180) / Math.PI,
  };
}

function ondalik(sayi) {
  return LANG === "tr" ? sayi.replace(".", ",") : sayi;
}

function menzilKur(kok) {
  const M = METIN[LANG];
  const hedef = kok.querySelector(".hedef");
  const oklarGrup = kok.querySelector(".oklar");
  const elips = kok.querySelector(".grup-elips");
  const merkez = kok.querySelector(".grup-merkez");
  const skorEl = kok.querySelector("[data-skor]");
  const ozetEl = kok.querySelector("[data-ozet]");
  const hukumEl = kok.querySelector("[data-hukum]");
  const sifirla = kok.querySelector(".sifirla");
  if (!hedef || !skorEl || !hukumEl) return;

  hedef.setAttribute("aria-label", M.hedef);
  const dur = { oklar: [], nis: { x: YUZ, y: YUZ } };
  const SVG = "http://www.w3.org/2000/svg";

  function cizim(x, y, sonuc) {
    const g = document.createElementNS(SVG, "g");
    g.setAttribute("class", [
      "ok",
      sonuc.deger ? "" : "iska",
      sonuc.deger >= 9 ? "vurush" : "",
    ]
      .filter(Boolean)
      .join(" "));
    g.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
    const parla = document.createElementNS(SVG, "circle");
    parla.setAttribute("class", "hal");
    parla.setAttribute("r", "8");
    const delik = document.createElementNS(SVG, "circle");
    delik.setAttribute("class", "delik");
    delik.setAttribute("r", "3.7");
    g.append(parla, delik);
    oklarGrup.appendChild(g);
  }

  function durumYaz() {
    const oklar = dur.oklar;
    const n = oklar.length;
    const toplam = oklar.reduce((s, o) => s + o.deger, 0);
    const xSayisi = oklar.filter((o) => o.icOn).length;
    const on = oklar.filter((o) => o.deger === 10).length;
    const dokuz = oklar.filter((o) => o.deger === 9).length;
    sifirla.hidden = n === 0;
    skorEl.textContent = n ? String(toplam) : "—";
    ozetEl.textContent = `/ ${n * 10 || 60} · X ${xSayisi} · 10 ${on} · 9 ${dokuz}`;

    if (!n) {
      hukumEl.innerHTML = M.bos;
      hedef.classList.remove("grup-var");
      return;
    }
    if (n < 3) {
      hukumEl.innerHTML = M.say(n);
      hedef.classList.remove("grup-var");
      return;
    }

    const g = grupHesapla(oklar);
    hedef.classList.add("grup-var");
    elips.setAttribute("cx", g.mx.toFixed(1));
    elips.setAttribute("cy", g.my.toFixed(1));
    elips.setAttribute("rx", Math.max(g.rx, 5).toFixed(1));
    elips.setAttribute("ry", Math.max(g.ry, 5).toFixed(1));
    elips.setAttribute(
      "transform",
      `rotate(${g.aci.toFixed(1)} ${g.mx.toFixed(1)} ${g.my.toFixed(1)})`
    );
    merkez.setAttribute("d", `M ${g.mx - 9} ${g.my} h 18 M ${g.mx} ${g.my - 9} v 18`);

    // offset of the group centre on the face, in centimetres
    const dikey = (YUZ - g.my) * BIRIM_CM; // positive = high
    const yatay = (g.mx - YUZ) * BIRIM_CM; // positive = right
    const kayma = [];
    if (Math.abs(dikey) >= 0.6)
      kayma.push(`${ondalik(Math.abs(dikey).toFixed(1))} cm ${dikey > 0 ? M.yukari : M.asagi}`);
    if (Math.abs(yatay) >= 0.6)
      kayma.push(`${ondalik(Math.abs(yatay).toFixed(1))} cm ${yatay > 0 ? M.sag : M.sol}`);

    const tikD = Math.abs(dikey) >= 0.6 ? Math.max(1, Math.round(Math.abs(dikey) / TIK_CM)) : 0;
    const tikY = Math.abs(yatay) >= 0.6 ? Math.max(1, Math.round(Math.abs(yatay) / TIK_CM)) : 0;
    const oneriler = [];
    if (tikD)
      oneriler.push(
        LANG === "tr"
          ? `nişangâh ${dikey > 0 ? "yukarı" : "aşağı"} ${tikD} tık`
          : `sight ${dikey > 0 ? "up" : "down"} ${tikD} click${tikD > 1 ? "s" : ""}`
      );
    if (tikY)
      oneriler.push(
        LANG === "tr"
          ? `rüzgâr ${yatay > 0 ? "sağ" : "sol"} ${tikY} tık`
          : `windage ${yatay > 0 ? "right" : "left"} ${tikY} click${tikY > 1 ? "s" : ""}`
      );

    const merkezSatiri = kayma.length
      ? `${M.grup} <b>${kayma.join(", ")}</b>`
      : `${M.grup} <b>${M.tamMerkez}</b>`;
    const tikSatiri = oneriler.length ? `${M.tik}${oneriler.join(", ")}.` : M.tikYok;
    const basi =
      n >= OK_SAYISI
        ? M.tamam(toplam, ondalik((toplam / n).toFixed(1)))
        : `${LANG === "tr" ? n + " / 6 ok." : n + " of 6 arrows."}`;
    hukumEl.innerHTML = `${basi} ${merkezSatiri}. ${tikSatiri}`;
  }

  function at(x, y) {
    if (dur.oklar.length >= OK_SAYISI) return;
    const mesafe = Math.hypot(x - YUZ, y - YUZ);
    const sonuc = skorBul(mesafe);
    dur.oklar.push({ x, y, deger: sonuc.deger, icOn: sonuc.icOn });
    cizim(x, y, sonuc);
    durumYaz();
  }

  function temizle() {
    dur.oklar = [];
    oklarGrup.replaceChildren();
    sifirla.hidden = true;
    durumYaz();
  }

  hedef.addEventListener("click", (e) => {
    const p = hedef.createSVGPoint();
    p.x = e.clientX;
    p.y = e.clientY;
    const ctm = hedef.getScreenCTM();
    if (ctm) {
      const q = p.matrixTransform(ctm.inverse());
      at(q.x, q.y);
    }
  });

  const nisHalkasi = hedef.querySelector(".nisangah");
  function nisCiz() {
    nisHalkasi.setAttribute("cx", dur.nis.x);
    nisHalkasi.setAttribute("cy", dur.nis.y);
  }
  hedef.addEventListener("focus", () => {
    nisCiz();
  });
  // A pointer click focuses the SVG too; the browser would then draw a square
  // focus ring around the face. Keyboard use keeps it, the mouse does not need it.
  hedef.addEventListener("pointerdown", () => hedef.classList.add("fare"));
  hedef.addEventListener("keydown", () => hedef.classList.remove("fare"));
  hedef.addEventListener("blur", () => {
    hedef.dataset.odak = "0";
    hedef.classList.remove("fare");
  });
  hedef.addEventListener("keydown", (e) => {
    const adim = e.shiftKey ? 2 : 7;
    const hareket = {
      ArrowLeft: () => (dur.nis.x = Math.max(4, dur.nis.x - adim)),
      ArrowRight: () => (dur.nis.x = Math.min(396, dur.nis.x + adim)),
      ArrowUp: () => (dur.nis.y = Math.max(4, dur.nis.y - adim)),
      ArrowDown: () => (dur.nis.y = Math.min(396, dur.nis.y + adim)),
    }[e.key];
    if (hareket) {
      e.preventDefault();
      hedef.dataset.odak = "1";
      hareket();
      nisCiz();
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      at(dur.nis.x, dur.nis.y);
    } else if (e.key === "r" || e.key === "R") {
      e.preventDefault();
      temizle();
    }
  });

  sifirla.addEventListener("click", temizle);
  durumYaz();
}

function kabukKur() {
  const bar = document.querySelector(".bar");
  const kaydirma = () => bar && bar.classList.toggle("ust", window.scrollY > 8);
  kaydirma();
  window.addEventListener("scroll", kaydirma, { passive: true });

  const hepsi = (secici, sinif) =>
    document.querySelectorAll(secici).forEach((el) => el.classList.add(sinif));

  if (!("IntersectionObserver" in window)) {
    hepsi(".canli", "gorunur");
    hepsi(".bolum", "aktif");
    return;
  }

  const gorunur = new IntersectionObserver(
    (girisler) => {
      for (const g of girisler) {
        if (!g.isIntersecting) continue;
        g.target.classList.add("gorunur");
        gorunur.unobserve(g.target);
      }
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.06 }
  );
  document.querySelectorAll(".canli").forEach((el) => gorunur.observe(el));

  const aktif = new IntersectionObserver(
    (girisler) => {
      for (const g of girisler) g.target.classList.toggle("aktif", g.isIntersecting);
    },
    { rootMargin: "-28% 0px -52% 0px" }
  );
  document.querySelectorAll(".bolum").forEach((el) => aktif.observe(el));
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".menzil").forEach(menzilKur);
  kabukKur();
});
