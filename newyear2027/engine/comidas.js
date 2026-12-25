/* Ilustraciones de la cena (SVG dibujados a mano en código). FOOD[id] o FOOD_CAT[cat] devuelven un <svg>. */
(() => {
const S = (b) => `<svg viewBox="0 0 120 120" aria-hidden="true">${b}</svg>`;
const plate = (c = "#fffaf2") => `<ellipse cx="60" cy="86" rx="50" ry="16" fill="#000" opacity=".08"/><ellipse cx="60" cy="80" rx="50" ry="18" fill="#e9e1d4"/><ellipse cx="60" cy="78" rx="44" ry="15" fill="${c}"/>`;
const shine = (x, y, w = 3, h = 14) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="#fff" opacity=".55"/>`;
const bottle = (body, neck, label, cap, extra = "") => `<ellipse cx="60" cy="110" rx="22" ry="5" fill="#000" opacity=".1"/>
  <path d="M50 30 h20 v14 c10 6 14 14 14 24 v36 a6 6 0 0 1 -6 6 h-36 a6 6 0 0 1 -6 -6 v-36 c0 -10 4 -18 14 -24z" fill="${body}"/>
  <rect x="50" y="14" width="20" height="20" rx="3" fill="${neck}"/><rect x="48" y="10" width="24" height="8" rx="3" fill="${cap}"/>
  <rect x="38" y="64" width="44" height="28" rx="4" fill="${label}"/>${extra}${shine(42, 50, 4, 50)}`;

const FOOD = {
  vitel: S(`${plate()}<g transform="translate(0 -2)">${[30, 46, 62, 78].map((x, i) => `<ellipse cx="${x + 6}" cy="${76 - (i % 2) * 3}" rx="15" ry="9" fill="#c98a74"/><ellipse cx="${x + 6}" cy="${74 - (i % 2) * 3}" rx="12" ry="6" fill="#e2a88e"/>`).join("")}
    <path d="M24 72 q12 -14 26 -4 q12 -12 26 -2 q12 -10 22 2 q-6 12 -36 12 q-30 0 -38 -8z" fill="#f4e9c8"/>
    ${[[36, 70], [52, 66], [66, 70], [80, 67], [46, 76], [72, 75]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#6b7d3a"/>`).join("")}</g>`),
  rusa: S(`<ellipse cx="60" cy="98" rx="40" ry="8" fill="#000" opacity=".08"/><path d="M18 62 h84 c0 22 -18 36 -42 36 s-42 -14 -42 -36z" fill="#7fb7c9"/><path d="M18 62 h84 c0 4 -2 8 -4 10 h-76 c-2 -2 -4 -6 -4 -10z" fill="#5f9cb0"/>
    <ellipse cx="60" cy="62" rx="42" ry="10" fill="#f6efd9"/>${[[38, 60, "#f39c4a"], [52, 57, "#f6efd9"], [64, 61, "#7cbf5a"], [76, 58, "#f39c4a"], [46, 64, "#7cbf5a"], [70, 64, "#fff6dd"], [84, 62, "#7cbf5a"], [58, 54, "#f39c4a"]].map(([x, y, c]) => `<rect x="${x - 3}" y="${y - 3}" width="7" height="7" rx="2" fill="${c}"/>`).join("")}
    <ellipse cx="60" cy="52" rx="10" ry="5" fill="#fff"/><circle cx="60" cy="51" r="3.5" fill="#f5c542"/>`),
  matambre: S(`${plate()}${[[38, 74], [60, 70], [82, 74]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="15" fill="#b86b52"/><circle cx="${x}" cy="${y}" r="11" fill="#e8b39b"/><path d="M${x} ${y} m-7 0 a7 7 0 1 1 7 7 a4 4 0 1 1 -4 -4" fill="none" stroke="#c0473c" stroke-width="2.4"/><circle cx="${x + 3}" cy="${y - 4}" r="2" fill="#f5c542"/><circle cx="${x - 4}" cy="${y + 3}" r="1.8" fill="#6aa84f"/>`).join("")}`),
  pionono: S(`${plate()}<g transform="translate(14 46)"><rect x="0" y="10" width="92" height="30" rx="15" fill="#f1cf8f"/><rect x="0" y="10" width="92" height="30" rx="15" fill="none" stroke="#d9a95e" stroke-width="2"/>
    <ellipse cx="88" cy="25" rx="9" ry="14" fill="#fff4d6"/><path d="M88 25 m-5 0 a5 8 0 1 1 5 8 a3 5 0 1 1 -2 -4" fill="none" stroke="#e4a3a0" stroke-width="2.4"/>
    <path d="M14 12 q8 -8 16 0 q8 -8 16 0 q8 -8 16 0 q8 -8 16 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>${[20, 40, 60].map((x) => `<circle cx="${x}" cy="8" r="3" fill="#e2493f"/>`).join("")}</g>`),
  lechon: S(`<ellipse cx="60" cy="94" rx="54" ry="14" fill="#000" opacity=".08"/><ellipse cx="60" cy="88" rx="54" ry="16" fill="#d9d2c4"/><ellipse cx="60" cy="86" rx="48" ry="13" fill="#efe9dc"/>
    <path d="M22 80 c0 -22 20 -32 42 -32 c18 0 30 8 34 18 l8 -2 c4 2 4 10 0 12 l-8 -2 c-4 8 -18 12 -34 12 c-22 0 -42 -2 -42 -6z" fill="#c9783c"/>
    <path d="M30 70 c8 -12 28 -18 44 -14" fill="none" stroke="#e7a263" stroke-width="5" stroke-linecap="round"/><path d="M72 52 l6 -10 l6 12z" fill="#a85d2c"/>
    <circle cx="88" cy="66" r="2.4" fill="#3a1f24"/><circle cx="104" cy="72" r="4" fill="#d64541"/>${[[28, 86], [44, 90], [92, 88]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="5" ry="3" fill="#7cbf5a"/>`).join("")}`),
  pollo: S(`${plate()}<path d="M26 76 c0 -20 16 -30 34 -30 s34 10 34 30 c0 6 -16 8 -34 8 s-34 -2 -34 -8z" fill="#d88c3a"/><path d="M36 64 c8 -10 26 -14 40 -8" fill="none" stroke="#f0b465" stroke-width="5" stroke-linecap="round"/>
    <path d="M86 70 l14 -14 a5 5 0 1 1 6 6 l-14 14" fill="#d88c3a"/><circle cx="102" cy="56" r="4" fill="#fffaf0"/><path d="M34 70 l-14 -12 a5 5 0 1 0 -5 7 l14 11" fill="#d88c3a"/><circle cx="18" cy="56" r="4" fill="#fffaf0"/>
    ${[[44, 84], [60, 86], [76, 84]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#6aa84f"/>`).join("")}`),
  papas: S(`<ellipse cx="60" cy="96" rx="48" ry="10" fill="#000" opacity=".08"/><rect x="14" y="58" width="92" height="36" rx="12" fill="#e8763c"/><rect x="14" y="58" width="92" height="10" rx="5" fill="#f08a4f"/>
    ${[[30, 58], [46, 54], [62, 57], [78, 54], [92, 58], [38, 64], [56, 65], [72, 64], [86, 66]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="9" ry="7" fill="#f2c25a"/><ellipse cx="${x - 2}" cy="${y - 2}" rx="4" ry="2.4" fill="#ffe39a"/>`).join("")}
    ${[[40, 50], [70, 48], [86, 52]].map(([x, y]) => `<path d="M${x} ${y} l4 -6 l3 6z" fill="#5c9a46"/>`).join("")}`),
  verde: S(`<ellipse cx="60" cy="100" rx="40" ry="8" fill="#000" opacity=".08"/><path d="M16 60 h88 c0 24 -20 38 -44 38 s-44 -14 -44 -38z" fill="#f6efe2"/><path d="M16 60 h88 c0 3 0 5 -1 7 h-86 c-1 -2 -1 -4 -1 -7z" fill="#e3d8c4"/>
    ${[[30, 54, 16], [50, 48, 18], [72, 50, 17], [90, 56, 13], [62, 58, 14], [40, 60, 12]].map(([x, y, r]) => `<path d="M${x - r} ${y + 4} q${r} -${r * 1.4} ${r * 2} 0 q-${r} ${r * .5} -${r * 2} 0z" fill="#6cbf4f"/><path d="M${x - r * .6} ${y + 2} q${r * .6} -${r * .7} ${r * 1.2} 0" fill="none" stroke="#9bdc7a" stroke-width="2"/>`).join("")}
    ${[[44, 52], [78, 54], [60, 46]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#e2493f"/><path d="M${x - 2} ${y - 7} l2 3 l2 -3" stroke="#3f8a2e" stroke-width="2" fill="none"/>`).join("")}`),
  pan: S(`<ellipse cx="60" cy="98" rx="48" ry="9" fill="#000" opacity=".08"/><path d="M10 80 c-4 -10 6 -20 24 -26 l56 -20 c18 -6 30 -2 30 8 c2 10 -8 18 -24 24 l-58 22 c-14 4 -26 2 -28 -8z" fill="#d99a4e"/>
    ${[32, 52, 72, 92].map((x, i) => `<path d="M${x} ${68 - i * 7} q6 -8 12 -6" stroke="#f3c584" stroke-width="5" stroke-linecap="round" fill="none"/>`).join("")}
    <ellipse cx="74" cy="90" rx="22" ry="12" fill="#c78640"/><ellipse cx="72" cy="86" rx="16" ry="7" fill="#e2ad66"/>`),
  pandulce: S(`<ellipse cx="60" cy="102" rx="44" ry="9" fill="#000" opacity=".08"/><path d="M20 98 v-26 c0 -26 18 -42 40 -42 s40 16 40 42 v26z" fill="#c98a3d"/><path d="M20 98 h80 v-14 h-80z" fill="#f4e7cf"/>
    <path d="M24 74 c4 -26 18 -38 36 -38 s32 12 36 38" fill="#a8692b"/><path d="M60 32 l4 10 l10 -2 l-6 8 l8 6 l-10 2 l-2 10 l-4 -8 l-4 8 l-2 -10 l-10 -2 l8 -6 l-6 -8 l10 2z" fill="#fff6e8" opacity=".85"/>
    ${[[36, 66, "#d6382f"], [52, 58, "#4caf50"], [72, 60, "#d6382f"], [84, 70, "#f2b632"], [46, 72, "#f2b632"], [64, 70, "#4caf50"]].map(([x, y, c]) => `<rect x="${x - 3}" y="${y - 3}" width="6" height="6" rx="1.5" fill="${c}"/>`).join("")}
    <path d="M20 84 h80" stroke="#d64541" stroke-width="5"/><path d="M54 80 l6 4 l6 -4 v8 l-6 -4 l-6 4z" fill="#b32a2f"/>`),
  turron: S(`<ellipse cx="60" cy="98" rx="48" ry="9" fill="#000" opacity=".08"/><g transform="rotate(-8 50 70)"><rect x="14" y="56" width="62" height="26" rx="4" fill="#f6ead0"/><rect x="14" y="56" width="62" height="6" rx="3" fill="#fffaf0"/>
    ${[[24, 70], [36, 66], [50, 72], [62, 67], [30, 76], [56, 78]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="4" ry="2.6" fill="#c98a4a"/>`).join("")}<rect x="14" y="78" width="62" height="5" rx="2" fill="#fff"/></g>
    <path d="M70 96 c0 -14 8 -22 20 -22 s20 8 20 22z" fill="#e8d7b9"/><path d="M70 96 h40" stroke="#d64541" stroke-width="4"/>
    ${[[80, 78], [90, 74], [100, 79], [85, 86], [96, 86]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="5" ry="4" fill="#b8742f"/><ellipse cx="${x - 1}" cy="${y - 1.4}" rx="2" ry="1.2" fill="#e6b06d"/>`).join("")}`),
  helado: S(`<ellipse cx="60" cy="104" rx="30" ry="7" fill="#000" opacity=".08"/><path d="M34 62 h52 l-6 40 a4 4 0 0 1 -4 3 h-32 a4 4 0 0 1 -4 -3z" fill="#f6efe2"/><path d="M34 62 h52 l-1 8 h-50z" fill="#e3d8c4"/>
    <rect x="44" y="74" width="32" height="14" rx="3" fill="#e2493f"/><path d="M52 81 h16" stroke="#fff" stroke-width="2.4"/>
    <circle cx="46" cy="56" r="14" fill="#f8c8d6"/><circle cx="74" cy="56" r="14" fill="#8a5a3c"/><circle cx="60" cy="44" r="15" fill="#fff4d6"/>
    <circle cx="56" cy="40" r="4" fill="#fff" opacity=".7"/><path d="M60 29 c0 -6 4 -10 8 -8" stroke="#3f8a2e" stroke-width="2.4" fill="none"/><circle cx="60" cy="30" r="4.5" fill="#d6382f"/>`),
  sidra: S(bottle("#2f6b4f", "#2f6b4f", "#f6efd9", "#e3b44c", `<path d="M50 14 h20 v22 c-4 2 -16 2 -20 0z" fill="#e3b44c"/><text x="60" y="81" text-anchor="middle" font-size="9" font-weight="700" fill="#2f6b4f" font-family="Georgia">SIDRA</text>
    ${[[30, 20], [92, 26], [96, 12], [24, 34]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.2" fill="#f2c25a"/>`).join("")}`)),
  vino: S(`${bottle("#5b1f2c", "#5b1f2c", "#f6efd9", "#3a1f24", `<text x="60" y="81" text-anchor="middle" font-size="8" font-weight="700" fill="#5b1f2c" font-family="Georgia">MALBEC</text>`)}
    <g transform="translate(86 50)"><path d="M0 0 h22 c0 14 -4 22 -11 22 s-11 -8 -11 -22z" fill="#fff" opacity=".7" stroke="#d9d2c4"/><path d="M1.4 8 h19.2 c-1 8 -4 13 -9.6 13 s-8.6 -5 -9.6 -13z" fill="#8a1f33"/><rect x="10" y="22" width="2" height="18" fill="#d9d2c4"/><ellipse cx="11" cy="41" rx="9" ry="3" fill="#d9d2c4"/></g>`),
  gaseosa: S(`<ellipse cx="60" cy="110" rx="22" ry="5" fill="#000" opacity=".1"/><path d="M48 24 h24 l-2 10 c10 6 14 12 14 22 l-4 10 l4 10 v26 a6 6 0 0 1 -6 6 h-36 a6 6 0 0 1 -6 -6 v-26 l4 -10 l-4 -10 c0 -10 4 -16 14 -22z" fill="#3a1f24" opacity=".85"/>
    <rect x="47" y="16" width="26" height="10" rx="3" fill="#d6382f"/><rect x="36" y="70" width="48" height="20" rx="3" fill="#d6382f"/><path d="M42 80 q18 -8 36 0" stroke="#fff" stroke-width="3" fill="none"/>
    ${[[52, 50, 2.4], [64, 44, 1.8], [58, 98, 2], [70, 56, 1.6], [48, 102, 1.4]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity=".6"/>`).join("")}${shine(42, 44, 4, 22)}`),
  hielo: S(`<ellipse cx="60" cy="104" rx="40" ry="7" fill="#000" opacity=".08"/><path d="M24 40 h72 l-6 60 a6 6 0 0 1 -6 5 h-48 a6 6 0 0 1 -6 -5z" fill="#cfe9f5" opacity=".9"/><path d="M24 40 h72" stroke="#9cc9de" stroke-width="5" stroke-linecap="round"/>
    ${[[38, 56, -10], [58, 52, 8], [78, 58, -4], [46, 76, 12], [68, 78, -8], [56, 94, 4]].map(([x, y, r]) => `<g transform="rotate(${r} ${x} ${y})"><rect x="${x - 10}" y="${y - 10}" width="20" height="20" rx="4" fill="#fff" opacity=".85" stroke="#a9d6ea" stroke-width="2"/><rect x="${x - 6}" y="${y - 7}" width="5" height="3" rx="1.5" fill="#fff"/></g>`).join("")}
    ${[[22, 30], [100, 34], [94, 20]].map(([x, y]) => `<path d="M${x} ${y - 5} v10 M${x - 5} ${y} h10" stroke="#7fc4e2" stroke-width="2"/>`).join("")}`),
  vasos: S(`<ellipse cx="60" cy="104" rx="46" ry="7" fill="#000" opacity=".08"/><path d="M14 98 l8 -16 h40 l-8 16z" fill="#f3c4c0"/><path d="M20 90 h38" stroke="#e7a39d" stroke-width="2"/>
    ${[[64, 34, "#d6382f"], [86, 40, "#2f6b4f"]].map(([x, y, c]) => `<path d="M${x} ${y} h22 l-4 62 h-14z" fill="${c}"/><path d="M${x} ${y} h22 v6 h-22z" fill="#fff" opacity=".3"/><path d="M${x + 4} ${y + 20} h14" stroke="#fff" stroke-width="2.4" opacity=".7"/>`).join("")}`),
};
const FOOD_CAT = {
  start: S(`${plate()}<path d="M30 74 q30 -26 60 0z" fill="#f2c25a"/><circle cx="48" cy="68" r="4" fill="#d6382f"/><circle cx="66" cy="66" r="4" fill="#6aa84f"/><circle cx="78" cy="72" r="3" fill="#d6382f"/>`),
  main: S(`<ellipse cx="60" cy="96" rx="50" ry="10" fill="#000" opacity=".08"/><ellipse cx="60" cy="88" rx="50" ry="12" fill="#e9e1d4"/><path d="M22 86 a38 38 0 0 1 76 0z" fill="#d9dde4"/><path d="M30 80 a30 30 0 0 1 22 -26" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/><circle cx="60" cy="46" r="6" fill="#c4cad4"/>`),
  side: FOOD.verde, dessert: S(`<ellipse cx="60" cy="100" rx="40" ry="8" fill="#000" opacity=".08"/><path d="M26 96 v-30 h68 v30z" fill="#f8c8d6"/><path d="M26 66 q8 -8 17 0 q8 -8 17 0 q8 -8 17 0 q8 -8 17 0" fill="#fffaf0"/><path d="M26 80 h68" stroke="#fffaf0" stroke-width="4"/><circle cx="60" cy="50" r="7" fill="#d6382f"/>`),
  drink: FOOD.sidra, extra: S(`<ellipse cx="60" cy="100" rx="40" ry="8" fill="#000" opacity=".08"/><rect x="24" y="40" width="72" height="56" rx="8" fill="#c2353b"/><rect x="56" y="40" width="8" height="56" fill="#f0c66e"/><rect x="24" y="62" width="72" height="8" fill="#f0c66e"/><path d="M60 40 c-14 -18 -28 -4 -12 2 M60 40 c14 -18 28 -4 12 2" stroke="#f0c66e" stroke-width="6" fill="none" stroke-linecap="round"/>`),
};

// bebidas y deco que suele pedir el anfitrión
FOOD.fernet = S(`${bottle("#2a1a14", "#2a1a14", "#f6efd9", "#c9a24a", `<text x="60" y="78" text-anchor="middle" font-size="8.5" font-weight="700" fill="#2a1a14" font-family="Georgia">FERNET</text><path d="M46 84 h28" stroke="#c2353b" stroke-width="2"/>`)}`);
FOOD.coca = S(`<ellipse cx="60" cy="110" rx="22" ry="5" fill="#000" opacity=".1"/><path d="M48 22 h24 l-2 10 c10 6 14 12 14 22 l-4 10 l4 10 v28 a6 6 0 0 1 -6 6 h-36 a6 6 0 0 1 -6 -6 v-28 l4 -10 l-4 -10 c0 -10 4 -16 14 -22z" fill="#3b1410" opacity=".9"/>
  <rect x="47" y="14" width="26" height="10" rx="3" fill="#d6382f"/><rect x="36" y="66" width="48" height="22" rx="3" fill="#d6382f"/><path d="M41 80 q10 -10 19 -2 q9 8 19 -4" stroke="#fff" stroke-width="2.6" fill="none"/>${[[52, 48, 2.4], [64, 42, 1.8], [56, 98, 2], [70, 54, 1.6]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity=".5"/>`).join("")}${shine(42, 42, 4, 20)}`);
FOOD.cerveza = S(`<ellipse cx="60" cy="108" rx="30" ry="6" fill="#000" opacity=".1"/><path d="M34 40 h44 v58 a8 8 0 0 1 -8 8 h-28 a8 8 0 0 1 -8 -8z" fill="#f2b632"/><path d="M78 52 h8 a10 10 0 0 1 10 10 v14 a10 10 0 0 1 -10 10 h-8" fill="none" stroke="#e9dfc9" stroke-width="6"/>
  <path d="M30 42 c0 -12 10 -16 16 -12 c4 -8 18 -8 22 0 c8 -4 16 2 14 12z" fill="#fffaf0"/>${[[44, 70], [56, 84], [66, 64], [50, 96]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.4" fill="#fff" opacity=".6"/>`).join("")}${shine(40, 50, 4, 40)}`);
FOOD.luces = S(`<path d="M8 34 q26 30 52 6 q26 -24 52 6" fill="none" stroke="#2a3a2e" stroke-width="2.4"/><path d="M8 76 q26 30 52 6 q26 -24 52 6" fill="none" stroke="#2a3a2e" stroke-width="2.4"/>
  ${[[18, 46, "#ff5b5b"], [34, 54, "#f2c25a"], [52, 50, "#7fd1ff"], [70, 38, "#9dff9a"], [88, 36, "#ff9ecb"], [104, 42, "#f2c25a"], [18, 88, "#7fd1ff"], [34, 96, "#ff9ecb"], [52, 92, "#f2c25a"], [70, 80, "#ff5b5b"], [88, 78, "#9dff9a"], [104, 84, "#7fd1ff"]].map(([x, y, c]) => `<circle cx="${x}" cy="${y + 6}" r="10" fill="${c}" opacity=".28"/><rect x="${x - 2.5}" y="${y - 3}" width="5" height="5" fill="#2a3a2e"/><ellipse cx="${x}" cy="${y + 7}" rx="4.6" ry="7" fill="${c}"/><ellipse cx="${x - 1.5}" cy="${y + 4}" rx="1.4" ry="2.4" fill="#fff" opacity=".7"/>`).join("")}`);
FOOD.mantel = S(`<ellipse cx="60" cy="104" rx="46" ry="7" fill="#000" opacity=".08"/><path d="M14 44 h92 l-6 56 h-80z" fill="#c2353b"/><path d="M14 44 h92 l-6 56 h-80z" fill="url(#cuadr)"/><defs><pattern id="cuadr" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="7" height="14" fill="#fff" opacity=".35"/><rect width="14" height="7" fill="#fff" opacity=".35"/></pattern></defs>
  <path d="M20 100 q4 6 8 0 q4 6 8 0 q4 6 8 0 q4 6 8 0 q4 6 8 0 q4 6 8 0 q4 6 8 0 q4 6 8 0 q4 6 8 0 q4 6 8 0" fill="#c2353b"/><path d="M14 44 h92" stroke="#a92a30" stroke-width="3"/>`);
FOOD.velas = S(`<ellipse cx="60" cy="104" rx="36" ry="7" fill="#000" opacity=".08"/>${[[40, 50], [60, 38], [80, 54]].map(([x, y]) => `<circle cx="${x}" cy="${y - 10}" r="12" fill="#ffd27a" opacity=".3"/><rect x="${x - 7}" y="${y}" width="14" height="${100 - y}" rx="3" fill="#fffaf0" stroke="#efe3cf"/><path d="M${x} ${y - 16} c6 8 4 14 0 14 s-6 -6 0 -14z" fill="#ffb53b"/><path d="M${x} ${y - 8} c2 3 1 6 0 6 s-2 -3 0 -6z" fill="#fff6c8"/>`).join("")}`);
FOOD_CAT.deco = FOOD.luces;
// por nombre: lo que escribe el anfitrión encuentra su dibujo
const WORDS = [[/fernet/, "fernet"], [/coca|gaseosa|sprite|pepsi/, "coca"], [/cerve|birra/, "cerveza"], [/sidra|champ|espuman/, "sidra"], [/vino|malbec|tinto/, "vino"], [/hielo/, "hielo"], [/agua/, "gaseosa"],
  [/luz|luces|guirnal/, "luces"], [/mantel/, "mantel"], [/vela/, "velas"], [/vaso|servillet|plato|cubierto/, "vasos"], [/pan dulce|panet/, "pandulce"], [/turr|garrap/, "turron"], [/helad/, "helado"],
  [/vitel/, "vitel"], [/rusa/, "rusa"], [/matambre/, "matambre"], [/pionono|arrollado/, "pionono"], [/lech[oó]n|cerdo|pernil/, "lechon"], [/pollo/, "pollo"], [/papa/, "papas"], [/ensalada/, "verde"], [/^pan$|pan casero|panes/, "pan"]];
window.FOOD = FOOD; window.FOOD_CAT = FOOD_CAT;
window.foodArt = (d) => { if (FOOD[d.id]) return FOOD[d.id]; const l = String(d.es || d.en || d.label || "").toLowerCase(), w = WORDS.find(([re]) => re.test(l)); return w ? FOOD[w[1]] : FOOD_CAT[d.cat] || FOOD_CAT.extra; };
})();
