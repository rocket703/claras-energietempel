// Lebensbaum-Generator: symmetrischer Baum mit Krone und Wurzeln (Koordinaten 200 × 200).
// Linke Hälfte wächst mit leichter Zufallsvariation, rechte Hälfte ist ihr Spiegelbild.

function rng(seed) {
  let s = seed >>> 0;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

const r1 = (n) => Math.round(n * 10) / 10;

/**
 * @param {{ detail?: 'voll' | 'einfach', seed?: number }} opts
 */
export function lebensbaum({ detail = 'voll', seed = 19 } = {}) {
  const voll = detail === 'voll';
  const rand = rng(seed);
  const aeste = []; // { d, w }
  const wurzeln = [];
  const blaetter = []; // { x, y, rot, l, b, o }

  const cx = 100;
  const stammUnten = 136;
  const stammOben = 92;

  // Ast als Kurve; Breite fällt mit der Tiefe
  function wachse(x, y, winkel, laenge, breite, tiefe, ziel, istWurzel) {
    // Krone: Äste wachsen nie unter die Waagerechte – so bleibt die Krone rund statt schirmförmig
    if (!istWurzel) winkel = Math.min(-0.3, Math.max(-Math.PI + 0.3, winkel));
    const biegung = (rand() - 0.5) * 0.35;
    const ex = x + Math.cos(winkel) * laenge;
    const ey = y + Math.sin(winkel) * laenge;
    const mx = x + Math.cos(winkel + biegung) * laenge * 0.55;
    const my = y + Math.sin(winkel + biegung) * laenge * 0.55;
    ziel.push({ d: `M${r1(x)} ${r1(y)} Q${r1(mx)} ${r1(my)} ${r1(ex)} ${r1(ey)}`, w: r1(breite * 10) / 10 });

    if (tiefe === 0) return;
    const spreizung = istWurzel ? 0.42 + rand() * 0.12 : 0.36 + rand() * 0.14;
    const schief = (rand() - 0.5) * 0.18;
    const faktor = istWurzel ? 0.7 : 0.76;
    wachse(ex, ey, winkel - spreizung + schief, laenge * (faktor + rand() * 0.06), breite * 0.66, tiefe - 1, ziel, istWurzel);
    wachse(ex, ey, winkel + spreizung + schief, laenge * (faktor + rand() * 0.06), breite * 0.66, tiefe - 1, ziel, istWurzel);
  }

  // Linke Hälfte: zwei Hauptäste, die sich vom Stamm nach links neigen
  const tiefeKrone = voll ? 5 : 3;
  const tiefeWurzel = voll ? 3 : 2;
  const startAeste = [
    { winkel: -Math.PI / 2 - 0.22, laenge: 20, breite: 4.2 },
    { winkel: -Math.PI / 2 - 0.75, laenge: 19, breite: 3.6 },
  ];
  const linksAeste = [];
  startAeste.forEach((s) => wachse(cx, stammOben, s.winkel, s.laenge, s.breite, tiefeKrone, linksAeste, false));

  const startWurzeln = [
    { winkel: Math.PI / 2 + 0.5, laenge: 15, breite: 3.6 },
    { winkel: Math.PI / 2 + 1.12, laenge: 18, breite: 3.2 },
  ];
  const linksWurzeln = [];
  startWurzeln.forEach((s) => wachse(cx, stammUnten, s.winkel, s.laenge, s.breite, tiefeWurzel, linksWurzeln, true));

  // Spiegeln an x = 100
  const spiegelPfad = (d) => d.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (_, x, y) => `${r1(2 * cx - Number(x))} ${y}`);
  for (const a of linksAeste) aeste.push(a, { d: spiegelPfad(a.d), w: a.w });
  for (const a of linksWurzeln) wurzeln.push(a, { d: spiegelPfad(a.d), w: a.w });
  // Krone: Blätter im goldenen Winkel auf einer Kreisfläche (Sonnenblumen-Muster) – rund und gleichmäßig.
  // Unten in der Krone lichter, damit die Äste sichtbar bleiben; am Rand größer und kräftiger.
  const kroneX = cx;
  const kroneY = 70;
  const kroneR = voll ? 50 : 46;
  const anzahl = voll ? 300 : 52;
  const goldenerWinkel = Math.PI * (3 - Math.sqrt(5));
  for (let i = 1; i <= anzahl; i++) {
    const t = Math.sqrt(i / anzahl);
    const theta = i * goldenerWinkel;
    const x = kroneX + Math.cos(theta) * kroneR * t * 1.08;
    const y = kroneY + Math.sin(theta) * kroneR * t * 0.92;
    const unten = (y - kroneY) / kroneR; // -1 oben … +1 unten
    if (y > 100) continue; // keine Blätter unterhalb der Krone
    if (unten > 0.2 && rand() < 0.25 + unten * 0.5) continue; // unten lichter, damit die Äste sichtbar bleiben
    const l = voll ? 5 + t * 3.5 + rand() * 1.2 : 11;
    const rot = (theta * 180) / Math.PI + (rand() - 0.5) * 40;
    blaetter.push({ x: r1(x), y: r1(y), rot: r1(rot), l: r1(l), b: r1(l * 0.44), o: voll ? r1(0.45 + t * 0.4 + rand() * 0.15) : 1 });
  }

  // Stamm als gefüllte, sich verjüngende Form (unten breiter)
  const stamm = `M${cx - 5.5} ${stammUnten + 2} C${cx - 3.5} ${stammUnten - 14} ${cx - 3} ${stammOben + 14} ${cx - 2.6} ${stammOben} L${cx + 2.6} ${stammOben} C${cx + 3} ${stammOben + 14} ${cx + 3.5} ${stammUnten - 14} ${cx + 5.5} ${stammUnten + 2} Z`;

  return { stamm, aeste, wurzeln, blaetter };
}

/** Blattform entlang +x, Länge l, Breite b */
export const blattPfad = (l, b) => `M0 0Q${r1(l * 0.5)} ${r1(-b)} ${l} 0Q${r1(l * 0.5)} ${b} 0 0Z`;

/** Komplettes SVG als Text (für Favicon/OG-Bild) */
export function lebensbaumSvg(opts = {}, farbe = '#b08a4e') {
  const t = lebensbaum(opts);
  const leaves = t.blaetter.map((b) => `<path d="${blattPfad(b.l, b.b)}" transform="translate(${b.x} ${b.y}) rotate(${b.rot})" opacity="${b.o}"/>`).join('');
  const lines = [...t.aeste, ...t.wurzeln].map((a) => `<path d="${a.d}" stroke-width="${a.w}"/>`).join('');
  return `<path d="${t.stamm}" fill="${farbe}"/><g fill="none" stroke="${farbe}" stroke-linecap="round">${lines}</g><g fill="${farbe}">${leaves}</g>`;
}
