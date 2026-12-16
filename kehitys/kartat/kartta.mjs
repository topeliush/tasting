// Viinitasting-karttakuvat: sama tyyli kuin kuvat/face/ (711x477 @2x).
import fs from "fs";
import { geoMercator, geoPath } from "d3-geo";
import { feature } from "topojson-client";

const W = 711, H = 477;
const topo = JSON.parse(fs.readFileSync("node_modules/world-atlas/countries-50m.json", "utf8"));
const maat = feature(topo, topo.objects.countries).features;
const font = (w) => "data:font/woff2;base64," + fs.readFileSync(`node_modules/@fontsource/nunito/files/nunito-latin-${w}-normal.woff2`).toString("base64");

const C = { meri: "#fcf5e2", naapuri: "#f4e8c2", naapuriViiva: "#b9ab8b", maa: "#e6d289", viiva: "#26211e",
  vihrea: "#447b42", joki: "#4a6390", meriTeksti: "#3d5a85", maaTeksti: "#5d5838", tumma: "#2d2a28" };

const ITALIA = {
  maa: "Italy", alue: [[4.2, 36.4], [20.6, 47.45]],
  kaupungit: [["Torino", 7.686, 45.07, "v"], ["Milano", 9.19, 45.464, "v"], ["Venezia", 12.33, 45.44, "o"],
    ["Genova", 8.93, 44.41, "a"], ["Firenze", 11.256, 43.77, "o"], ["Roma", 12.496, 41.903, "o", true], ["Napoli", 14.268, 40.852, "o"]],
  joet: [["Po", [[7.1, 44.75], [7.69, 45.07], [8.2, 45.15], [8.7, 45.1], [9.2, 45.15], [9.7, 45.08], [10.3, 45.0], [10.8, 45.05], [11.5, 45.0], [12.2, 44.95], [12.5, 44.97]], [11.1, 44.7]]],
  maat: [["SVEITSI", 8.3, 46.75], ["ITÄVALTA", 13.3, 47.25], ["SLOVENIA", 15.0, 46.25], ["KROATIA", 16.2, 45.0], ["RANSKA", 5.2, 44.4]],
  meret: [["Adrianmeri", 16.0, 42.7], ["Tyrrhenanmeri", 12.2, 39.6], ["Välimeri", 17.9, 37.0]]
};

const SAKSA = {
  maa: "Germany", alue: [[2.6, 46.9], [18.2, 55.4]],
  kaupungit: [["Berliini", 13.405, 52.52, "o", true], ["Hampuri", 9.99, 53.55, "o"], ["München", 11.58, 48.14, "o"],
    ["Köln", 6.96, 50.94, "o"], ["Frankfurt", 8.68, 50.11, "o"]],
  joet: [["Rein", [[7.59, 47.58], [7.58, 48.0], [7.8, 48.6], [8.2, 49.0], [8.47, 49.49], [8.3, 49.98], [7.9, 49.97], [7.6, 50.36], [7.1, 50.73], [6.96, 50.94], [6.77, 51.23], [6.6, 51.6], [6.15, 51.85], [5.9, 51.9]], [6.45, 51.4]]],
  maat: [["RANSKA", 4.4, 48.2], ["BELGIA", 4.6, 50.6], ["ALANKOMAAT", 5.4, 52.7], ["TANSKA", 9.6, 55.9], ["PUOLA", 17.2, 52.3], ["TŠEKKI", 15.4, 49.8], ["ITÄVALTA", 14.2, 47.55], ["SVEITSI", 8.2, 47.0]],
  meret: [["Pohjanmeri", 6.0, 54.6], ["Itämeri", 14.2, 54.9]]
};

const RANSKA = {
  maa: "France", alue: [[-5.3, 41.3], [9.9, 51.15]],
  kaupungit: [["Pariisi", 2.352, 48.857, "o", true], ["Strasbourg", 7.75, 48.58, "o"], ["Lyon", 4.84, 45.76, "o"],
    ["Bordeaux", -0.58, 44.84, "o"], ["Marseille", 5.37, 43.3, "o"], ["Nantes", -1.55, 47.22, "a"]],
  joet: [["Loire", [[4.05, 45.2], [4.07, 46.04], [3.45, 46.6], [3.16, 46.99], [2.85, 47.4], [2.4, 47.8], [1.91, 47.9], [1.33, 47.59], [0.69, 47.39], [0.1, 47.3], [-0.55, 47.38], [-1.0, 47.33], [-1.55, 47.21], [-2.15, 47.28]], [2.35, 47.25]]],
  maat: [["SAKSA", 8.9, 50.2], ["BELGIA", 4.4, 50.45], ["SVEITSI", 8.25, 46.85], ["ITALIA", 8.9, 45.0], ["ESPANJA", -2.2, 42.25]],
  meret: [["Atlantti", -3.9, 45.4], ["Englannin kanaali", -2.4, 49.95], ["Välimeri", 4.9, 42.55]]
};

const KARTAT = [
  { tiedosto: "kartta-1-ahr", nimi: "Ahr", lon: 7.0, lat: 50.53, pill: [-62, 24],
    maa: "Germany", alue: [[2.6, 46.9], [18.2, 55.4]],
    kaupungit: [["Berliini", 13.405, 52.52, "o", true], ["Hampuri", 9.99, 53.55, "o"], ["München", 11.58, 48.14, "o"],
      ["Köln", 6.96, 50.94, "o"], ["Frankfurt", 8.68, 50.11, "o"]],
    joet: [["Rein", [[7.59, 47.58], [7.58, 48.0], [7.8, 48.6], [8.2, 49.0], [8.47, 49.49], [8.3, 49.98], [7.9, 49.97], [7.6, 50.36], [7.1, 50.73], [6.96, 50.94], [6.77, 51.23], [6.6, 51.6], [6.15, 51.85], [5.9, 51.9]], [7.95, 49.62]]],
    maat: [["RANSKA", 4.4, 48.2], ["BELGIA", 4.6, 50.6], ["ALANKOMAAT", 5.4, 52.7], ["TANSKA", 9.6, 55.9], ["PUOLA", 17.2, 52.3], ["TŠEKKI", 15.4, 49.8], ["ITÄVALTA", 14.2, 47.55], ["SVEITSI", 8.2, 47.0]],
    meret: [["Pohjanmeri", 6.0, 54.6], ["Itämeri", 14.2, 54.9]] },
  { tiedosto: "kartta-2-etna", nimi: "Etna", lon: 14.99, lat: 37.75, pill: [-34, 22], ...ITALIA },
  { tiedosto: "kartta-3-naoussa", nimi: "Naoussa", lon: 22.07, lat: 40.63, pill: [-70, 22],
    maa: "Greece", alue: [[17.6, 34.7], [29.4, 42.2]],
    kaupungit: [["Ateena", 23.73, 37.98, "o", true], ["Thessaloniki", 22.94, 40.64, "o"], ["Patra", 21.73, 38.25, "v"], ["Heraklion", 25.13, 35.34, "o"]],
    joet: [],
    maat: [["ALBANIA", 19.6, 41.3], ["POHJOIS-MAKEDONIA", 21.7, 41.75], ["BULGARIA", 25.2, 42.0], ["TURKKI", 28.3, 39.3]],
    meret: [["Egeanmeri", 25.3, 39.2], ["Joonianmeri", 19.4, 38.0], ["Välimeri", 23.0, 35.9]] },
  { tiedosto: "kartta-4-roero", nimi: "Roero", lon: 7.95, lat: 44.78, pill: [-30, 34], ...ITALIA,
    kaupungit: ITALIA.kaupungit.map((k) => k[0] === "Genova" ? ["Genova", 8.93, 44.41, "o"] : k) },
  { tiedosto: "kartta-5-nizza", nimi: "Nizza", lon: 8.36, lat: 44.77, pill: [-20, 34], ...ITALIA,
    kaupungit: ITALIA.kaupungit.map((k) => k[0] === "Genova" ? ["Genova", 8.93, 44.41, "o"] : k) },
  { tiedosto: "kartta-valdobbiadene", nimi: "Valdobbiadene", lon: 11.99, lat: 45.9, pill: [-150, -34], ...ITALIA },

  // Setit 3.12.2026: viinit-0312 ja alkoholittomat-0312
  { setti: "viinit-0312", tiedosto: "kartta-1-alsace", nimi: "Alsace", lon: 7.32, lat: 48.16, pill: [-112, -16], ...RANSKA },
  { setti: "viinit-0312", tiedosto: "kartta-2-pfalz", nimi: "Pfalz", lon: 8.21, lat: 49.24, pill: [-84, 8], ...SAKSA },
  { setti: "viinit-0312", tiedosto: "kartta-3-rheinhessen", nimi: "Rheinhessen", lon: 7.98, lat: 49.93, pill: [-128, -14], ...SAKSA },
  { setti: "viinit-0312", tiedosto: "kartta-4-alba", nimi: "Alba", lon: 8.03, lat: 44.7, pill: [-30, 22], ...ITALIA,
    kaupungit: ITALIA.kaupungit.map((k) => k[0] === "Genova" ? ["Genova", 8.93, 44.41, "o"] : k) },
  // 1, 2 ja 4: pilleri = tuottajan kotipaikka, ei rypäleiden alkuperä (Deutscher Wein / Vin de France / tee).
  { setti: "alkoholittomat-0312", tiedosto: "kartta-1-rudesheim", nimi: "Rüdesheim", lon: 7.92, lat: 49.98, pill: [-46, 24], ...SAKSA,
    kaupungit: SAKSA.kaupungit.map((k) => k[0] === "Frankfurt" ? ["Frankfurt", 8.68, 50.11, "o"] : k) },
  { setti: "alkoholittomat-0312", tiedosto: "kartta-2-beziers", nimi: "Béziers", lon: 3.22, lat: 43.35, pill: [-104, -14], ...RANSKA },
  { setti: "alkoholittomat-0312", tiedosto: "kartta-4-kopenhagen", nimi: "Kööpenhamina", lon: 12.57, lat: 55.68, pill: [-128, 24],
    maa: "Denmark", alue: [[7.0, 54.2], [16.0, 58.0]],
    kaupungit: [["Aarhus", 10.2, 56.16, "o"], ["Aalborg", 9.92, 57.05, "o"], ["Odense", 10.39, 55.4, "v"]],
    joet: [],
    maat: [["RUOTSI", 14.2, 57.2], ["SAKSA", 10.0, 54.35], ["NORJA", 8.4, 58.55]],
    meret: [["Pohjanmeri", 7.5, 56.3], ["Kattegat", 11.35, 56.75], ["Skagerrak", 9.0, 57.85], ["Itämeri", 14.9, 54.9]] },
  { setti: "alkoholittomat-0312", tiedosto: "kartta-3-touraine", nimi: "Touraine", lon: 1.4, lat: 47.27, pill: [-40, 22], ...RANSKA },
  { setti: "alkoholittomat-0312", tiedosto: "kartta-5-mosel", nimi: "Mosel", lon: 7.04, lat: 49.94, pill: [-38, 20], ...SAKSA,
    joet: [...SAKSA.joet, ["Mosel", [[6.37, 49.47], [6.5, 49.62], [6.64, 49.75], [6.9, 49.85], [7.07, 49.92], [7.12, 50.02], [7.17, 50.15], [7.4, 50.25], [7.6, 50.36]], [6.55, 49.98], false]] },

  // TEK 4.12.2026: Juhlakuohuvat (tek) ja alkoholittomat (tek-alk; samat kartat kuin 3.12., lasien järjestyksessä).
  { setti: "tek", tiedosto: "kartta-1-valdobbiadene", nimi: "Valdobbiadene", lon: 11.99, lat: 45.9, pill: [-150, -34], ...ITALIA },
  { setti: "tek", tiedosto: "kartta-2-saumur", nimi: "Saumur", lon: -0.08, lat: 47.26, pill: [-36, 22], ...RANSKA,
    kaupungit: RANSKA.kaupungit.map((k) => k[0] === "Nantes" ? ["Nantes", -1.55, 47.22, "v"] : k) },
  { setti: "tek", tiedosto: "kartta-3-cote-des-bar", nimi: "Côte des Bar", lon: 4.38, lat: 48.08, pill: [-50, 22], ...RANSKA,
    kaupungit: [...RANSKA.kaupungit, ["Reims", 4.03, 49.26, "o"]],
    joet: [["Seine", [[4.72, 47.55], [4.57, 47.86], [4.38, 48.11], [4.07, 48.3], [3.73, 48.52], [3.5, 48.49], [2.96, 48.38], [2.66, 48.54], [2.35, 48.86], [1.71, 48.99], [1.09, 49.44], [0.2, 49.45]], [1.45, 49.62]]] }
];
const ALK = (t) => KARTAT.find((k) => k.setti === "alkoholittomat-0312" && k.tiedosto === t);
KARTAT.push({ ...ALK("kartta-5-mosel"), setti: "tek-alk", tiedosto: "kartta-1-mosel" },
  { ...ALK("kartta-3-touraine"), setti: "tek-alk", tiedosto: "kartta-2-touraine" },
  { ...ALK("kartta-4-kopenhagen"), setti: "tek-alk", tiedosto: "kartta-3-kopenhagen" });

// Uutuustasting 16.12.2026 (uutuudet-1612).
const ESPANJA = {
  maa: "Spain", alue: [[-9.6, 35.8], [4.4, 43.9]],
  kaupungit: [["Madrid", -3.70, 40.42, "o", true], ["Barcelona", 2.17, 41.39, "v"], ["Valencia", -0.38, 39.47, "o"],
    ["Sevilla", -5.98, 37.39, "o"], ["Bilbao", -2.93, 43.26, "o"]],
  joet: [],
  maat: [["PORTUGALI", -8.0, 39.75], ["RANSKA", 1.2, 43.75]],
  meret: [["Välimeri", 1.6, 37.9], ["Atlantti", -8.4, 36.3]]
};
const UZ = {
  maa: "New Zealand", rotate: [-173, 0], alue: [[166.0, -47.3], [178.6, -34.4]],
  kaupungit: [["Wellington", 174.78, -41.29, "v", true], ["Auckland", 174.76, -36.85, "o"], ["Christchurch", 172.64, -43.53, "o"],
    ["Queenstown", 168.66, -45.03, "v"]],
  joet: [],
  maat: [],
  meret: [["Tasmaninmeri", 168.6, -39.6], ["Tyynimeri", 177.6, -44.2]]
};
const RHONE = ["Rhône", [[4.83, 45.76], [4.86, 45.45], [4.82, 45.05], [4.76, 44.65], [4.70, 44.25], [4.75, 44.05], [4.81, 43.95], [4.63, 43.68], [4.68, 43.42]], [5.35, 45.1]];
KARTAT.push(
  { setti: "uutuudet-1612", tiedosto: "kartta-1-provence", nimi: "Côtes de Provence", lon: 6.48, lat: 43.46, pill: [-150, -40], ...RANSKA,
    kaupungit: [...RANSKA.kaupungit.map((k) => k[0] === "Marseille" ? ["Marseille", 5.37, 43.3, "v"] : k), ["Nizza", 7.26, 43.70, "o"]] },
  { ...ALK("kartta-5-mosel"), setti: "uutuudet-1612", tiedosto: "kartta-2-mosel", nimi: "Mosel", lon: 7.07, lat: 49.92 },
  { setti: "uutuudet-1612", tiedosto: "kartta-3-martinborough", nimi: "Martinborough", lon: 175.46, lat: -41.22, pill: [18, -6], ...UZ },
  { setti: "uutuudet-1612", tiedosto: "kartta-4-almansa", nimi: "Almansa", lon: -1.09, lat: 38.87, pill: [-40, 22], ...ESPANJA },
  { setti: "uutuudet-1612", tiedosto: "kartta-5-lirac", nimi: "Lirac", lon: 4.72, lat: 44.05, pill: [-78, 12], ...RANSKA,
    joet: [...RANSKA.joet, RHONE] }
);

// Perjantain viinit 18.12.2026 (viinit-1812). Alkoholittomat-1812 käyttää 3.12. karttoja (Mosel, Touraine, Kööpenhamina).
const ITAVALTA = {
  maa: "Austria", alue: [[9.3, 46.0], [17.6, 49.3]],
  kaupungit: [["Wien", 16.37, 48.21, "o", true], ["Salzburg", 13.04, 47.81, "v"], ["Graz", 15.44, 47.07, "o"],
    ["Innsbruck", 11.39, 47.27, "o"], ["Linz", 14.29, 48.31, "a"]],
  joet: [["Tonava", [[12.9, 48.58], [13.45, 48.57], [14.0, 48.37], [14.29, 48.31], [14.6, 48.22], [15.0, 48.18], [15.33, 48.24], [15.6, 48.4], [15.85, 48.37], [16.2, 48.3], [16.37, 48.22], [16.6, 48.15], [17.1, 48.12]], [14.3, 48.62]]],
  maat: [["SAKSA", 11.7, 48.75], ["TŠEKKI", 15.2, 49.05], ["SVEITSI", 9.75, 46.55], ["ITALIA", 12.2, 46.3], ["SLOVENIA", 14.9, 46.22], ["UNKARI", 17.1, 47.2]],
  meret: []
};
const VERONA = ["Verona", 10.99, 45.44, "a"];
KARTAT.push(
  { setti: "viinit-1812", tiedosto: "kartta-1-kremstal", nimi: "Kremstal", lon: 15.6, lat: 48.36, pill: [-44, 22], ...ITAVALTA },
  { setti: "viinit-1812", tiedosto: "kartta-2-tavel", nimi: "Tavel", lon: 4.70, lat: 44.01, pill: [-64, 12], ...RANSKA,
    joet: [...RANSKA.joet, RHONE] },
  { setti: "viinit-1812", tiedosto: "kartta-3-beaujolais", nimi: "Beaujolais", lon: 4.65, lat: 46.12, pill: [-112, -14], ...RANSKA,
    joet: [...RANSKA.joet, RHONE] },
  { setti: "viinit-1812", tiedosto: "kartta-4-valpolicella", nimi: "Valpolicella", lon: 10.88, lat: 45.54, pill: [-104, -40], ...ITALIA,
    kaupungit: [...ITALIA.kaupungit, VERONA] },
  { setti: "viinit-1812", tiedosto: "kartta-5-langhe-monferrato", nimi: "Langhe ja Monferrato", lon: 8.15, lat: 44.75, pill: [-90, 24], ...ITALIA,
    kaupungit: ITALIA.kaupungit.map((k) => k[0] === "Genova" ? ["Genova", 8.93, 44.41, "o"] : k) }
);

function svg(k) {
  const proj = geoMercator().rotate(k.rotate || [0, 0]).fitExtent([[0, 0], [W, H]], { type: "MultiPoint", coordinates: k.alue });
  const p = geoPath(proj);
  const pakka = maat.filter((m) => m.properties.name !== k.maa);
  const oma = maat.find((m) => m.properties.name === k.maa);
  let s = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">`;
  s += `<rect width="${W}" height="${H}" fill="${C.meri}"/>`;
  s += `<g fill="${C.naapuri}" stroke="${C.naapuriViiva}" stroke-width="0.7" stroke-linejoin="round">` + pakka.map((m) => `<path d="${p(m)}"/>`).join("") + "</g>";
  s += `<path d="${p(oma)}" fill="${C.maa}" stroke="${C.viiva}" stroke-width="1.4" stroke-linejoin="round"/>`;
  for (const [nimi, pts, lp, nimiNakyy = true] of k.joet) {
    s += `<path d="M${pts.map((q) => proj(q).map((v) => v.toFixed(1)).join(",")).join("L")}" fill="none" stroke="${C.joki}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>`;
    const [x, y] = proj(lp); if (nimiNakyy) s += `<text x="${x}" y="${y}" class="meri" font-size="10.5">${nimi}</text>`;
  }
  for (const [n, lo, la] of k.maat) { const [x, y] = proj([lo, la]); s += `<text x="${x}" y="${y}" class="maa">${n}</text>`; }
  for (const [n, lo, la] of k.meret) { const [x, y] = proj([lo, la]); s += `<text x="${x}" y="${y}" class="meri">${n}</text>`; }
  // alue
  const [mx, my] = proj([k.lon, k.lat]);
  s += `<circle cx="${mx}" cy="${my}" r="15" fill="${C.vihrea}" opacity="0.28"/>`;
  s += `<ellipse cx="${mx}" cy="${my}" rx="9.5" ry="8.5" fill="${C.vihrea}" stroke="${C.tumma}" stroke-width="1.3"/>`;
  // kaupungit
  for (const [n, lo, la, puoli, paa] of k.kaupungit) {
    const [x, y] = proj([lo, la]);
    s += paa ? `<circle cx="${x}" cy="${y}" r="6.2" fill="#fff" stroke="${C.tumma}" stroke-width="2"/><circle cx="${x}" cy="${y}" r="2.6" fill="${C.tumma}"/>`
      : `<circle cx="${x}" cy="${y}" r="4" fill="${C.tumma}" stroke="${C.meri}" stroke-width="1.2"/>`;
    const d = paa ? 10 : 8;
    const [tx, ty, a] = puoli === "v" ? [x - d, y + 4.5, "end"] : puoli === "a" ? [x, y + 22, "middle"] : [x + d, y + 4.5, "start"];
    s += `<text x="${tx}" y="${ty}" text-anchor="${a}" class="kaupunki">${n}</text>`;
  }
  // pilleri
  const tw = k.nimi.length * 7.1 + 34, th = 27, px = mx + k.pill[0], py = my + k.pill[1];
  s += `<rect x="${px + 3}" y="${py + 3.5}" width="${tw}" height="${th}" rx="13.5" fill="${C.tumma}"/>`;
  s += `<rect x="${px}" y="${py}" width="${tw}" height="${th}" rx="13.5" fill="${C.vihrea}" stroke="${C.tumma}" stroke-width="1.8"/>`;
  s += `<text x="${px + tw / 2}" y="${py + 18}" text-anchor="middle" class="pilleri">${k.nimi}</text>`;
  return s + "</svg>";
}

const css = `@font-face{font-family:N;font-weight:700;src:url(${font(700)})}@font-face{font-family:N;font-weight:800;src:url(${font(800)})}
html,body{margin:0;background:${C.meri}}text{font-family:N}
.maa{font-size:9.5px;font-weight:800;letter-spacing:.14em;fill:${C.maaTeksti};text-anchor:middle}
.meri{font-size:10.5px;font-weight:700;fill:${C.meriTeksti};text-anchor:middle;letter-spacing:.02em}
.kaupunki{font-size:12px;font-weight:800;fill:${C.tumma};paint-order:stroke;stroke:${C.meri};stroke-width:3px;stroke-linejoin:round}
.pilleri{font-size:11.5px;font-weight:800;fill:#fff}`;
fs.mkdirSync("html", { recursive: true });
// Valinnainen argumentti: setin tunnus (esim. viinit-0312) tekee vain sen setin kartat.
const valitut = process.argv[2] ? KARTAT.filter((k) => k.setti === process.argv[2]) : KARTAT;
for (const k of valitut) fs.writeFileSync(`html/${k.tiedosto}.html`, `<!doctype html><meta charset="utf-8"><style>${css}</style>${svg(k)}`);
console.log(valitut.map((k) => k.tiedosto).join(" "));
