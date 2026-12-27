// Dil derslerinin resimleri. Her resim bir ad taşır (ör. "trinken"); soru ve ders dosyaları resmi bu adla çağırır.
// Fiillerde oyuncu hep Mikey'dir: mikey() onu istenen duruşta çizer, eline eşya verir. İki kişi gereken sahnede ikincisi de Mikey'dir; şapkası ya da bandıyla ayrılır.
// Mikey'in kafası, gövdesi, kolları ve yüzleri index.html'deki MIKEY_SVG ile aynı ölçü ve renklerdedir; biri değişirse öbürü de değişmeli.
// Her resmin kendi açık zemini vardır, bu yüzden açık ve koyu temada aynı görünür.
// Dışarıya yalnızca window.PICS = { has, svg, ids } verilir.
(() => {
"use strict";

const INK = "#2A2622", COAL = "#403E4A";
const W = 200, H = 150; // bir sahnenin ölçüsü

/* ---------- çizim yardımcıları ---------- */

const n = v => Math.round(v * 10) / 10;
// dolgulu, ince mürekkep çizgili yol; w: çizgi kalınlığı (0: çizgisiz)
const P = (d, fill, w = 1.6, extra = "") =>
  `<path d="${d}" fill="${fill || "none"}"${w ? ` stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"` : ""} ${extra}/>`;
// yalnızca çizgi
const L = (d, color = INK, w = 2, extra = "") =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const C = (x, y, r, fill, w = 1.6) => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${fill}"${w ? ` stroke="${INK}" stroke-width="${w}"` : ""}/>`;
const E = (x, y, rx, ry, fill, w = 1.6, rot = 0) =>
  `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${n(ry)}" fill="${fill}"${w ? ` stroke="${INK}" stroke-width="${w}"` : ""}${rot ? ` transform="rotate(${rot} ${n(x)} ${n(y)})"` : ""}/>`;
const R = (x, y, w, h, fill, r = 2, sw = 1.6) => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${r}" fill="${fill}"${sw ? ` stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"` : ""}/>`;
// grubu taşır, ölçekler, döndürür
const G = (s, x = 0, y = 0, k = 1, rot = 0, flip = false) =>
  `<g transform="translate(${n(x)} ${n(y)})${rot ? ` rotate(${rot})` : ""}${k !== 1 || flip ? ` scale(${flip ? -k : k} ${k})` : ""}">${s}</g>`;
const T = (x, y, t, size = 12, fill = INK, anchor = "middle") =>
  `<text x="${x}" y="${y}" font-family="'Bricolage Grotesque', system-ui, sans-serif" font-weight="800" font-size="${size}" fill="${fill}" text-anchor="${anchor}">${t}</text>`;

/* ---------- Mikey ---------- */

const SHOES = true; // false olursa Mikey bütün resimlerde ayakkabısız kalır

// kafadaki gözenekler tek yolda (az DOM)
const dots = (() => {
  let d = "";
  for (let y = 14; y <= 80; y += 7) for (let x = 24 + ((y / 7) % 2) * 3.5; x <= 96; x += 7) {
    if ((x - 60) ** 2 + (y - 46) ** 2 < 34 ** 2) d += `M${x} ${y}h.01`;
  }
  return color => `<path d="${d}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linecap="round" opacity=".55"/>`;
})();
const eye = (x, y, r = 4.6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${INK}"/><circle cx="${x + 1.6}" cy="${y - 1.6}" r="1.5" fill="#fff"/>`;
const st = (d, w = 3) => L(d, INK, w);
const closedEyes = st("M42 49Q47.5 54.5 53 49M67 49Q72.5 54.5 78 49");
const happyEyes = st("M42 51Q47.5 43.5 53 51M67 51Q72.5 43.5 78 51");
const bigMouth = `<path fill="${INK}" d="M52 57Q60 57.5 68 57Q67.5 68 60 68.5Q52.5 68 52 57Z"/><path fill="#F0718A" d="M55.5 64.5Q60 61.5 64.5 64.5Q62.5 67.6 60 67.6Q57.5 67.6 55.5 64.5Z"/>`;
// yüz ifadeleri; dx, dy bakış yönüdür
const FACES = {
  idle: (dx, dy) => eye(48 + dx, 49 + dy) + eye(72 + dx, 49 + dy) + st("M54 60Q60 65 66 60"),
  think: () => eye(49, 47) + eye(73, 47) + `<path fill="${INK}" d="M60.5 56.5C63.5 56.5 64 61 62.5 64C61.5 66 59 66 58.5 63.5C58 60.5 58.5 56.5 60.5 56.5Z"/>`,
  happy: () => happyEyes + bigMouth,
  talk: (dx, dy) => eye(48 + dx, 48 + dy) + eye(72 + dx, 48 + dy) + bigMouth,
  sing: () => closedEyes + `<ellipse cx="60" cy="64" rx="6.4" ry="7.4" fill="${INK}"/><ellipse cx="60" cy="68" rx="3.8" ry="2.6" fill="#F0718A"/>`,
  open: (dx, dy) => eye(48 + dx, 47 + dy) + eye(72 + dx, 47 + dy) + `<ellipse cx="60" cy="63" rx="7.4" ry="6.6" fill="${INK}"/><ellipse cx="60" cy="66.4" rx="4.6" ry="2.6" fill="#F0718A"/>`,
  calm: () => closedEyes + st("M54 61Q60 66 66 61"),
  sleep: () => closedEyes + `<ellipse cx="60" cy="62.5" rx="3.2" ry="2.8" fill="${INK}"/>`,
  sad: () => eye(48, 51, 4.2) + eye(72, 51, 4.2) + st("M41 44L52 40M68 40L79 44M54 65Q60 59.5 66 65") + `<path fill="#8FD3FF" d="M44.5 56Q40.5 62 44.5 64Q48.5 62 44.5 56Z"/>`,
  read: () => `<circle cx="48" cy="53" r="3.4" fill="${INK}"/><circle cx="72" cy="53" r="3.4" fill="${INK}"/><g fill="#fff" fill-opacity=".25" stroke="${INK}" stroke-width="2.6"><circle cx="48" cy="51" r="9"/><circle cx="72" cy="51" r="9"/></g>` + st("M57 50Q60 47.5 63 50M39 48.5L32 45.5M81 48.5L88 45.5", 2.6) + st("M55 64Q60 67 65 64"),
  effort: () => st("M42 45L52 49.5L42 53M78 45L68 49.5L78 53") + st("M53 62Q56.5 59 60 62Q63.5 65 67 62"),
  wow: (dx, dy) => eye(48 + dx, 47 + dy) + eye(72 + dx, 47 + dy) + `<ellipse cx="60" cy="63" rx="4" ry="4.8" fill="${INK}"/>`
};
// omuzdan ele iki parçalı kol. h: [x, y, bend] ise dirsek kendiliğinden bulunur (bend: kırılmanın yönü ve miktarı), [x, y, ex, ey] ise dirsek (ex, ey) olur
function arm(sx, sy, h) {
  const [hx, hy, b = 0, ey] = h, dx = hx - sx, dy = hy - sy, d = Math.hypot(dx, dy) || 1;
  const el = ey === undefined ? [n((sx + hx) / 2 - dy / d * b), n((sy + hy) / 2 + dx / d * b)] : [b, ey];
  return `<path d="M${sx} ${sy}L${el[0]} ${el[1]}L${hx} ${hy}" fill="none" stroke="${COAL}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`;
}
const shoe = (x, y, rot, col) => G(E(0, 1.8, 10.4, 3.4, "#F3EEDF", 1.2) + P("M-9.6 1C-10 -4.6 -3 -6 1.4 -5C6 -4.2 9.8 -2 9.8 1Z", col, 1.2), x, y, 1, rot);

// Mikey'i istenen duruşta çizer. Ölçüler 120×152'lik kendi çiziminde verilir, (x, y) yere bastığı noktanın sahnedeki yeridir.
// o: { x, y, s, flip, lean, face, look:[dx,dy], tilt, l, r, lh, rh, wear, hat, under, mid, front, shadow }
//   l / r: sol ve sağ kol (arm'daki h); lh / rh: o elde tutulan eşya (el merkezli çizilir); null kol çizilmez
//   lover / rover: kol kafanın ve gövdenin önünden geçer; verilmezse elin yerinden anlaşılır
//   mid: gövdeyle öne gelen kolların arasındaki eşya (masa gibi); front: en önde duran eşya
const pose = o => `translate(${n(o.x)} ${n(o.y)}) scale(${o.flip ? -(o.s || .8) : o.s || .8} ${o.s || .8}) rotate(${o.lean || 0}) translate(-60 ${SHOES ? -150 : -144.5})`;
// aynı duruşta, sonradan çizilen kollar (ör. önce halat, sonra onu tutan eller)
const armsOf = (o, l, r) => `<g transform="${pose(o)}">${l ? arm(51, 104, l) : ""}${r ? arm(69, 104, r) : ""}</g>`;
// eşyanın önünde kalan el
const hand = (x, y, dx = 0, dy = 5) => L(`M${x} ${y}l${dx} ${dy}`, COAL, 7);
function mikey(o) {
  const s = o.s || .8, l = o.l === undefined ? [25, 90, 37, 96] : o.l, r = o.r === undefined ? [95, 90, 83, 96] : o.r; // boş kollar MIKEY_SVG'deki gibi
  const [dx, dy] = o.look || [0, 0];
  const inHead = h => h && Math.hypot(h[0] - 60, h[1] - 46) < 45;
  const one = (sx, h, prop) => h ? (prop ? G(prop, h[0], h[1]) : "") + arm(sx, 104, h) : "";
  const la = one(51, l, o.lh), ra = one(69, r, o.rh);
  const lo = o.lover ?? inHead(l), ro = o.rover ?? inHead(r);
  const shoes = !SHOES || o.shoes === false ? "" : (o.shoes || [[51, 146, 0], [70, 146, 0]]).map(q => shoe(q[0], q[1], q[2] || 0, "#C2342C")).join("");
  const body = P("M48.5 86L71.5 86L72.5 120L70.5 144L49.5 144L48 118Z", COAL, 0)
    + L("M54 90L53.5 140M60 89L60.5 141M66 90L66.5 140", "#5A5866", 1.4) + (o.wear || "");
  const glad = o.face === "happy" ? .85 : o.face === "sad" ? .25 : .55;
  const head = `<circle cx="58" cy="44" r="40" fill="#F4DFA6"/><circle cx="60" cy="46" r="40" fill="#E2AB38"/>${dots("#C48E22")}`
    + `<g fill="#F2958A" opacity="${glad}"><ellipse cx="41" cy="58" rx="6" ry="3.8"/><ellipse cx="79" cy="58" rx="6" ry="3.8"/></g>`
    + (FACES[o.face] || FACES.idle)(dx, dy) + (o.hat || "");
  const inner = shoes + (lo ? "" : la) + (ro ? "" : ra) + body + (o.under || "")
    + `<g transform="rotate(${o.tilt || 0} 60 84)">${head}</g>` + (o.mid || "") + (lo ? la : "") + (ro ? ra : "") + (o.front || "");
  const sh = o.shadow === false ? "" : `<ellipse cx="${n(o.x)}" cy="${n(o.y)}" rx="${n(24 * s)}" ry="${n(4 * s)}" fill="#000" opacity=".16"/>`;
  return sh + `<g transform="${pose(o)}">${inner}</g>`;
}

/* ---------- eşyalar: (0, 0) tutulan ya da yere değen noktadır ---------- */

const RED = "#E8604C", BLUE = "#5B9BD5", GOLD = "#F4B740", LEAF = "#6DB35A", PINK = "#F28CB1", WOOD = "#C98B54", CREAM = "#FBF6E8", TRRED = "#E30A17";
const glass = (liquid = "#8FCBEE") => P("M-8.4 -9H8.4L7 12H-7Z", liquid, 0) + P("M-9.4 -18H9.4L7 12H-7Z", "#fff", 1.6, `fill-opacity=".25"`);
const spoon = (food = "") => L("M0 6L0 -14") + E(0, -19, 5, 6.4, "#C9D0DC") + (food ? E(0, -20.4, 3.8, 4.2, food, 0) : "");
const pencil = P("M-3 -2L-3 -24H3V-2L0 6Z", GOLD, 1.4) + P("M-3 -24H3V-29Q0 -31 -3 -29Z", PINK, 1.4) + P("M-1 3.4L0 6L1 3.4Z", INK, .6);
const table = (x, y, w, col = WOOD) => R(x + 8, y + 8, 6, 200, "#A96F3E", 1) + R(x + w - 14, y + 8, 6, 200, "#A96F3E", 1) + R(x, y, w, 9, col, 2);
const note = (x, y, k = 1, col = INK) => G(E(0, 0, 4, 3, col, 0, -18) + L("M3.6 -1V-16L11 -18.4V-12", col, 2), x, y, k);
const zzz = (x, y, col = "#B9C6EA") => T(x, y, "z", 13, col) + T(x + 10, y - 10, "z", 17, col) + T(x + 23, y - 23, "Z", 22, col);
// konuşma balonu; tail: kuyruğun balonun soluna uzaklığı, down: kuyruk aşağı bakar, dir: kuyruk ucu sola (-1) ya da sağa (1)
const speech = (x, y, w, h, tail, inner = "", dir = -1) => P(`M${x + 10} ${y}H${x + w - 10}Q${x + w} ${y} ${x + w} ${y + 10}V${y + h - 10}Q${x + w} ${y + h} ${x + w - 10} ${y + h}H${x + tail + 7}L${x + tail + dir * 9} ${y + h + 11}L${x + tail - 6} ${y + h}H${x + 10}Q${x} ${y + h} ${x} ${y + h - 10}V${y + 10}Q${x} ${y} ${x + 10} ${y}Z`, "#fff") + inner;
// düşünce balonu
const thought = (x, y, w, h, inner, dots = [[-2, 8, 4], [-9, 17, 2.6]]) => E(x + w / 2, y + h / 2, w / 2, h / 2, "#fff") + dots.map(d => C(x + w * .18 + d[0], y + h + d[1] - 4, d[2], "#fff")).join("") + inner;
const speed = (x, y, k = 1, col = "#8A8371") => L(`M${x} ${y}h${-18 * k}M${x + 5} ${y + 13}h${-26 * k}M${x} ${y + 26}h${-16 * k}`, col, 2.4);
const star4 = (x, y, r, col = "#FFD23F", w = 1.2) => P(`M${n(x)} ${n(y - r)}Q${n(x + r / 4)} ${n(y - r / 4)} ${n(x + r)} ${n(y)}Q${n(x + r / 4)} ${n(y + r / 4)} ${n(x)} ${n(y + r)}Q${n(x - r / 4)} ${n(y + r / 4)} ${n(x - r)} ${n(y)}Q${n(x - r / 4)} ${n(y - r / 4)} ${n(x)} ${n(y - r)}Z`, col, w);
const heart = (x, y, r, col = RED, w = 1.4) => P(`M${x} ${n(y + r)}C${n(x - r * 1.7)} ${n(y - r * .2)} ${n(x - r * .8)} ${n(y - r * 1.3)} ${x} ${n(y - r * .4)}C${n(x + r * .8)} ${n(y - r * 1.3)} ${n(x + r * 1.7)} ${n(y - r * .2)} ${x} ${n(y + r)}Z`, col, w);
// sabit "rastgele" konfeti: her çizimde aynı desen
const confetti = (x, y, w, h, count = 26, seed = 7) => {
  const cols = [RED, BLUE, GOLD, LEAF, PINK]; let r = seed, s = "";
  const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < count; i++) s += `<rect x="${n(x + rnd() * w)}" y="${n(y + rnd() * h)}" width="4" height="2.4" rx=".8" fill="${cols[i % 5]}" transform="rotate(${Math.round(rnd() * 180)} ${n(x + w / 2)} ${n(y + h / 2)})"/>`;
  return s;
};
const balloon = (x, y, col, k = 1) => G(L("M0 15Q5 24 -1 34Q-5 42 1 50", "#8A8371", 1.4) + E(0, 0, 11, 14, col) + P("M-3 16L0 12L3 16Z", col, 1.2) + E(-4, -5, 2.4, 3.8, "#fff", 0, 20), x, y, k);
// süs ipi; y1 verilirse ip o yükseklikte biter
const bunting = (x0, x1, y, sag = 12, count = 7, cols = [RED, GOLD, BLUE, LEAF, PINK], y1 = y) => {
  let s = L(`M${x0} ${y}Q${(x0 + x1) / 2} ${(y + y1) / 2 + sag * 2} ${x1} ${y1}`, INK, 1.6);
  for (let i = 0; i < count; i++) {
    const t = (i + .5) / count, x = x0 + (x1 - x0) * t, yy = y + (y1 - y) * t + 4 * sag * t * (1 - t);
    s += P(`M${n(x - 7)} ${n(yy)}L${n(x + 7)} ${n(yy)}L${n(x)} ${n(yy + 14)}Z`, cols[i % cols.length], 1.4);
  }
  return s;
};
const gift = (w = 30, h = 24, col = RED, rib = GOLD) => R(-w / 2, -h, w, h, col, 2) + R(-w / 2 - 3, -h - 7, w + 6, 9, col, 2) + R(-3, -h - 7, 6, h + 7, rib, 0, 1.2)
  + P(`M0 ${-h - 7}C-4 ${-h - 18} -16 ${-h - 19} -14 ${-h - 11}C-13 ${-h - 7} -5 ${-h - 7} 0 ${-h - 7}C4 ${-h - 18} 16 ${-h - 19} 14 ${-h - 11}C13 ${-h - 7} 5 ${-h - 7} 0 ${-h - 7}Z`, rib, 1.4);
const candle = (x, y, col = BLUE, h = 11) => R(x - 1.8, y - h, 3.6, h, col, 1, 1.1) + P(`M${x} ${y - h - 8}Q${x + 4} ${y - h - 2} ${x} ${y - h - 1}Q${x - 4} ${y - h - 2} ${x} ${y - h - 8}Z`, "#FFC93C", 1);
// doğum günü pastası; count mum sayısı
const cake = (count = 5) => (count ? Array.from({ length: count }, (_, i) => candle(n(-18 + 36 * (count > 1 ? i / (count - 1) : .5)), -31, [BLUE, RED, LEAF, GOLD, "#A98BE0"][i % 5])).join("") : "")
  + R(-28, -18, 56, 18, "#F7D9B0", 3) + R(-22, -33, 44, 16, "#FBEFD9", 3)
  + P("M-22 -33H22V-26Q18 -21 14.6 -26Q11 -21 7.4 -26Q3.7 -21 0 -26Q-3.7 -21 -7.4 -26Q-11 -21 -14.6 -26Q-18 -21 -22 -26Z", PINK, 1.4)
  + P("M-28 -18H28V-10Q23 -5 18.7 -10Q14 -5 9.3 -10Q4.6 -5 0 -10Q-4.6 -5 -9.3 -10Q-14 -5 -18.7 -10Q-23 -5 -28 -10Z", PINK, 1.4) + E(0, 1, 36, 3.6, "#fff");
const kuchen = P("M-26 0L-22 -20Q-22 -30 -11 -30Q0 -37 11 -30Q22 -30 22 -20L26 0Z", "#C98B54") + P("M-24 -13Q-24 -33 0 -35Q24 -33 24 -13Q19 -7 14 -14Q9 -5 3 -14Q-3 -6 -9 -14Q-16 -5 -24 -13Z", "#7A4A2C", 1.4) + E(0, 1, 34, 3.6, "#fff") + L("M-12 -26h.01M-2 -29h.01M9 -26h.01M-6 -21h.01M4 -22h.01M14 -20h.01", "#FBEFD9", 2.6);
const cookie = (x, y, r = 9) => C(x, y, r, "#D9A05B", 1.4) + L(`M${x - r * .4} ${y - r * .3}h.01M${x + r * .35} ${y - r * .4}h.01M${x} ${y + r * .3}h.01M${x + r * .5} ${y + r * .3}h.01M${x - r * .5} ${y + r * .4}h.01`, "#6B3A1E", 2.8);
const pizza = (r = 24) => C(0, 0, r, "#E3A95A") + C(0, 0, r * .82, "#F6CE63", 0) + [[-.4, -.3], [.3, -.42], [.42, .2], [-.12, .38], [-.5, .25], [0, -.02]].map(p => C(p[0] * r, p[1] * r, r * .15, "#D6452F", 1)).join("")
  + L(`M0 ${-r}V${r}M${-r * .87} ${-r * .5}L${r * .87} ${r * .5}M${-r * .87} ${r * .5}L${r * .87} ${-r * .5}`, "#B87A35", 1.2);
const bottle = (col = "#F28C28", cap = "#2F6FB5") => P("M-7 0V-24Q-7 -31 -3 -34V-41H3V-34Q7 -31 7 -24V0Z", col) + R(-4, -45, 8, 5, cap, 1.4, 1.2) + R(-7, -20, 14, 11, "#fff", 0, 1.2);
const envelope = (w = 34, h = 23, seal = RED) => R(-w / 2, -h / 2, w, h, "#fff", 2) + L(`M${-w / 2} ${-h / 2}L0 ${h * .12}L${w / 2} ${-h / 2}`, INK, 1.6) + heart(0, 1.5, 4, seal, 1.1);
// davetiye kartı: balon ve satırlar
const card = (w = 44, h = 32) => R(-w / 2, -h / 2, w, h, "#fff", 3) + R(-w / 2 + 3, -h / 2 + 3, w - 6, h - 6, "none", 2, .9) + G(balloon(0, 0, RED, .55), -w / 2 + 12, -h / 2 + 11) + L(`M${-w / 2 + 21} ${-h / 2 + 10}H${w / 2 - 7}M${-w / 2 + 21} ${-h / 2 + 16}H${w / 2 - 11}M${-w / 2 + 21} ${-h / 2 + 22}H${w / 2 - 8}`, "#9AA5B8", 1.8);
const phone = (screen = BLUE) => R(-7, -13, 14, 26, INK, 3, 0) + R(-5.2, -10.4, 10.4, 19, screen, 1, 0);
const guitar = (col = "#D98A3D") => R(-3, -62, 6, 40, "#6B3F20", 1, 1.4) + R(-5, -73, 10, 12, "#8A5A2E", 2, 1.4) + P("M0 18C-19 18 -21 2 -14 -6C-10 -10 -14 -15 -12 -20C-9 -28 9 -28 12 -20C14 -15 10 -10 14 -6C21 2 19 18 0 18Z", col) + C(0, -6, 5.4, INK, 0) + R(-7, 7, 14, 3.4, "#6B3F20", 1, 1) + L("M-1.6 8V-60M1.6 8V-60", "#F3EEDF", .8);
const clock = (x, y, r, hh, mm, face = "#fff") => {
  const p = (a, d) => `${n(x + d * Math.sin(a))} ${n(y - d * Math.cos(a))}`, h = (hh % 12 + mm / 60) * Math.PI / 6, m = mm * Math.PI / 30;
  let ticks = ""; for (let i = 0; i < 12; i++) ticks += `M${p(i * Math.PI / 6, r * .84)}L${p(i * Math.PI / 6, r * (i % 3 ? .76 : .68))}`;
  return C(x, y, r, face, 2.4) + L(ticks, INK, 1.4) + L(`M${x} ${y}L${p(h, r * .48)}`, INK, r > 24 ? 4 : 2.8) + L(`M${x} ${y}L${p(m, r * .7)}`, INK, r > 24 ? 2.8 : 2) + C(x, y, r > 24 ? 3 : 1.8, RED, 0);
};
// takvim yaprağı; (0, 0) ortası
const cal = (w, h, col, top, big, small = "") => R(-w / 2, -h / 2, w, h, "#fff", 4, 2) + P(`M${-w / 2} ${-h / 2 + 4}Q${-w / 2} ${-h / 2} ${-w / 2 + 4} ${-h / 2}H${w / 2 - 4}Q${w / 2} ${-h / 2} ${w / 2} ${-h / 2 + 4}V${-h / 2 + h * .27}H${-w / 2}Z`, col, 2)
  + [-.3, -.1, .1, .3].map(t => L(`M${n(t * w)} ${n(-h / 2 - 4)}v8`, INK, 2.6)).join("") + (top ? T(0, n(-h / 2 + h * .215), top, n(h * .15), "#fff") : "") + (big ? T(0, n(-h / 2 + h * (small ? .7 : .8)), big, n(h * (small ? .4 : .5))) : "") + (small ? T(0, n(h / 2 - h * .09), small, n(h * .14), "#5A6475") : "");
// bayraklar; (0, 0) sol üst köşe. Türk bayrağı ölçüleri resmî oranlarla (yükseklik G: ay dış çap G/2, iç çap 0,4G, yıldız G/4)
const flagTR = (g, wave = true) => {
  const cx = .5 * g, sx = (.5 + .0625 - .2 + 1 / 3 + .125) * g, r = g / 8; let st = "";
  for (let i = 0; i < 10; i++) { const a = Math.PI + i * Math.PI / 5, q = i % 2 ? r * .382 : r; st += `${i ? "L" : "M"}${n(sx + q * Math.cos(a))} ${n(g / 2 + q * Math.sin(a))}`; }
  return P(wave ? `M0 0Q${.37 * g} ${-.1 * g} ${.75 * g} 0T${1.5 * g} 0V${g}Q${1.12 * g} ${1.1 * g} ${.75 * g} ${g}T0 ${g}Z` : `M0 0H${1.5 * g}V${g}H0Z`, TRRED, 1.6)
    + `<circle cx="${n(cx)}" cy="${n(g / 2)}" r="${n(g / 4)}" fill="#fff"/><circle cx="${n(cx + .0625 * g)}" cy="${n(g / 2)}" r="${n(g / 5)}" fill="${TRRED}"/><path d="${st}Z" fill="#fff"/>`;
};
const flagDE = g => R(0, 0, g * 1.6, g / 3, "#1B1B1B", 0, 0) + R(0, g / 3, g * 1.6, g / 3, "#D9121F", 0, 0) + R(0, 2 * g / 3, g * 1.6, g / 3, "#FFCE00", 0, 0) + R(0, 0, g * 1.6, g, "none", 0, 1.6);
const pole = (x, y, h, flag) => L(`M${x} ${y}V${y - h}`, "#8A8371", 3.6) + C(x, y - h - 2, 3, GOLD, 1.2) + G(flag, x + 1.6, y - h + 3);
const flower = (x, y, col = PINK, k = 1, stem = 26) => G(L(`M0 0V${-stem}`, "#4E9440", 2.4) + P(`M0 ${-stem * .3}Q9 ${-stem * .75} 12 ${-stem * .45}Q8 ${-stem * .2} 0 ${-stem * .3}Z`, LEAF, 1.1) + [0, 1, 2, 3, 4].map(i => { const a = i * Math.PI * .4 - Math.PI / 2; return C(5.6 * Math.cos(a), -stem + 5.6 * Math.sin(a), 4.6, col, 1.2); }).join("") + C(0, -stem, 3.8, GOLD, 1.2), x, y, k);
const tulip = (x, y, col = RED, k = 1) => G(L("M0 0V-24", "#4E9440", 2.4) + P("M0 -4Q-11 -10 -9 -20Q-3 -14 0 -4Q3 -14 9 -20Q11 -10 0 -4Z", LEAF, 1.1) + P("M-7 -36L-3.4 -31L0 -38L3.4 -31L7 -36V-27Q7 -21 0 -21Q-7 -21 -7 -27Z", col, 1.3), x, y, k);
const bouquet = P("M-13 -20L0 14L13 -20Z", "#F3E4F7", 1.4) + G(flower(-8, -8, PINK, .9, 16) + flower(8, -8, "#A98BE0", .9, 16) + flower(0, -12, RED, 1, 18), 0, 0) + R(-5, -2, 10, 4, GOLD, 1, 1);
const leaf = (x, y, col, k = 1, rot = 0) => G(P("M0 -9Q9 -4 0 10Q-9 -4 0 -9Z", col, 1.2) + L("M0 -5V13", INK, 1), x, y, k, rot);
const bird = (x, y, k = 1, col = "#4A5568") => G(L("M-11 -4Q-5 -9 0 0Q5 -9 11 -4", col, 2.8), x, y, k);
const flake = (x, y, r = 4, col = "#fff") => L(`M${x - r} ${y}H${x + r}M${n(x - r / 2)} ${n(y - r * .87)}L${n(x + r / 2)} ${n(y + r * .87)}M${n(x + r / 2)} ${n(y - r * .87)}L${n(x - r / 2)} ${n(y + r * .87)}`, col, 1.5);
const snow = (pts, col) => pts.map(p => flake(p[0], p[1], p[2] || 4, col)).join("");
const cloud = (x, y, k = 1, col = "#fff") => G(P("M-20 8Q-30 8 -29 0Q-28 -8 -19 -7Q-15 -18 -3 -16Q7 -20 13 -10Q25 -12 26 -1Q27 8 17 8Z", col), x, y, k);
const sun = (x, y, r = 13) => { let d = ""; for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5; d += `M${n(x + (r + 5) * Math.cos(a))} ${n(y + (r + 5) * Math.sin(a))}L${n(x + (r + 11) * Math.cos(a))} ${n(y + (r + 11) * Math.sin(a))}`; } return L(d, "#E59A1C", 3) + C(x, y, r, "#FFC93C"); };
// ağaç: mevsime göre taç
const tree = (x, y, season, k = 1) => {
  const trunk = P("M-6 0Q-3 -20 -6 -34L-20 -50L-17 -53L-3 -42L0 -60L4 -42L18 -54L21 -51L7 -34Q4 -20 8 0Z", "#8A5A2E");
  const crown = col => [[-20, -58, 17], [18, -60, 17], [0, -76, 20], [0, -54, 17]].map(c => C(c[0], c[1], c[2], col, 1.6)).join("") + [[-20, -58, 15], [18, -60, 15], [0, -76, 18], [0, -56, 17]].map(c => C(c[0], c[1], c[2], col, 0)).join("");
  const dotsOn = (col, r) => [[-24, -62], [-10, -80], [8, -84], [22, -66], [-4, -62], [10, -56], [-16, -50], [2, -72], [24, -54]].map(p => C(p[0], p[1], r, col, 1)).join("");
  const top = season === "f" ? crown("#F9BFD3") + dotsOn("#fff", 2.6) : season === "s" ? crown("#6DB35A") + dotsOn("#E8604C", 3.4) : season === "h" ? crown("#EB9A3C") + dotsOn("#D6552F", 2.8)
    : L("M-18 -52L-27 -64M-12 -46L-14 -62M0 -58L-7 -76M0 -58L7 -74M18 -53L28 -64M12 -48L15 -64", "#8A5A2E", 3.4) + L("M-21 -54L-28 -65M-3 -61L-8 -77M3 -61L8 -75M20 -55L29 -65", "#fff", 3);
  return G(trunk + top, x, y, k);
};
const thermo = (x, y, t, col) => G(R(-6, -46, 12, 52, "#fff", 6) + C(0, 8, 10, "#fff") + C(0, 8, 6.6, col, 0) + R(-2.4, n(6 - t * 44), 4.8, n(t * 44 + 2), col, 2, 0) + L("M8 -38h5M8 -28h5M8 -18h5M8 -8h5", INK, 1.4), x, y);
// kafaya giyilenler (Mikey ölçüsünde, kafa merkezi 60,46)
const HAT = {
  party: P("M42 13L64 -24L80 14Q61 4 42 13Z", BLUE) + L("M50 1L72 -3M46 8Q60 -1 78 6", GOLD, 3) + C(64, -25, 5, RED),
  chef: P("M34 15Q18 6 28 -8Q36 -20 48 -13Q60 -28 73 -13Q86 -20 93 -7Q101 7 86 15V22Q60 10 34 22Z", "#fff") + L("M48 12V2M60 9V-2M72 12V2", "#C9D0DC", 1.8),
  beanie: P("M21 36Q20 -4 60 -4Q100 -4 99 36Q60 20 21 36Z", RED) + P("M18 40Q60 20 102 40L100 28Q60 8 20 28Z", CREAM) + C(60, -6, 8, CREAM),
  crown: P("M33 14L30 -13L45 -1L60 -19L75 -1L90 -13L87 14Q60 2 33 14Z", GOLD) + C(60, -20, 3, RED, 1.2) + C(60, 0, 3, BLUE, 1),
  cap: P("M23 30Q24 2 60 2Q92 2 96 28Q60 16 23 30Z", BLUE) + P("M86 25Q112 20 120 32Q104 36 92 33Z", BLUE),
  goggles: L("M20 46H34M86 46H100", INK, 4),
  helmet: P("M20 38Q20 -3 60 -3Q100 -3 100 38Q60 24 20 38Z", "#3BA7A0") + L("M44 0Q38 14 38 27M60 -3V23M76 0Q82 14 82 27", INK, 2)
};
const BAND = col => L("M21 32Q60 18 99 32", col, 7); // alın bandı
const scarf = (col = RED) => P("M39 82Q60 92 81 82L84 93Q60 103 36 93Z", col) + P("M70 94L82 92L88 116L76 119Z", col) + L("M77 116L79 122M83 115L85 121", INK, 1.4);
const apron = (col = "#fff") => P("M50 95H70L73 140H47Z", col) + L("M53 112H67V124H53Z", INK, 1.2);


/* ---------- sahneler ---------- */

const BG = { sun: "#FFEFC2", sky: "#D8EEFB", mint: "#DDF3E1", rose: "#FCE1E3", lilac: "#E9E1FA", sand: "#F6E6D0", night: "#33406B", grass: "#D3EDC0", snow: "#D5E6F3", dusk: "#F9DFC4" };
const FLOOR = { sun: "#F5DB97", sky: "#B7DBEF", mint: "#BFE3C6", rose: "#F5C9CD", lilac: "#D6CAF2", sand: "#E6CDAA", night: "#26315A", grass: "#A9D58B", snow: "#FFFFFF", dusk: "#E9BE93" };
// arka plan rengi ve zemin şeridi (floor: false → zemin yok)
const scene = (bg, inner, floor = true) => `<rect width="${W}" height="${H}" fill="${BG[bg]}"/>` + (floor ? `<rect y="${H - 22}" width="${W}" height="22" fill="${FLOOR[bg]}"/>` : "") + inner;
// Mikey: x yatay yeri, gerisi mikey() ile aynı
const M = (x, o = {}) => mikey(Object.assign({ x, y: 142, s: .8 }, o));
const HOUSE = (x, y) => G(R(-32, -70, 64, 70, "#F3D9B1") + P("M-40 -68L0 -104L40 -68Z", RED) + R(-12, -40, 24, 40, "#8A5A2E") + C(7, -20, 2, GOLD, 1) + R(-26, -58, 14, 14, "#FFF3B8", 1) + R(13, -58, 14, 14, "#FFF3B8", 1), x, y);
const snowGround = `<path d="M0 130Q50 118 100 128T200 124V150H0Z" fill="#fff"/>`;

const PICS = {
  /* --- mevsimler ve hava --- */
  fruehling: () => scene("sky", cloud(38, 30, .7) + sun(168, 30, 11) + tree(74, 134, "f", 1.12) + tulip(120, 140, RED) + tulip(138, 144, GOLD) + tulip(156, 139, PINK) + tulip(174, 144, "#A98BE0") + tulip(22, 142, GOLD, .9)).replace(FLOOR.sky, "#A9D58B"),
  sommer: () => scene("sky", sun(160, 34, 17) + tree(70, 134, "s", 1.12) + G(P("M0 0L-26 -16A30 30 0 0 1 30 -12Z", "#E8604C") + L("M-24 -13A30 30 0 0 1 28 -10", "#4E9440", 4) + L("M-10 -12h.01M4 -13h.01M14 -9h.01M-2 -7h.01", INK, 2.6), 146, 142) + bird(120, 30, .7)).replace(FLOOR.sky, "#8CCB6E"),
  herbst: () => scene("dusk", cloud(150, 28, .8, "#E9EDF2") + tree(78, 134, "h", 1.12) + leaf(126, 66, "#D6552F", 1, 30) + leaf(150, 92, GOLD, 1, -40) + leaf(24, 104, "#EB9A3C", 1, 60) + leaf(116, 138, "#D6552F", 1, 80) + leaf(142, 142, "#EB9A3C", 1, -70) + leaf(168, 137, GOLD, 1, 100) + leaf(38, 141, "#D6552F", 1, -100) + bird(170, 54, .8) + bird(186, 64, .6)),
  winter: () => scene("snow", snowGround + tree(66, 134, "w", 1.12) + G(C(0, -14, 17, "#fff") + C(0, -40, 12, "#fff") + L("M-4 -43h.01M4 -43h.01M0 -20h.01M0 -11h.01", INK, 3.2) + P("M0 -40L12 -37L0 -36Z", "#F28C28", 1) + R(-10, -56, 20, 5, INK, 1, 0) + R(-7, -68, 14, 13, INK, 1, 0) + L("M-10 -31Q0 -26 10 -31", RED, 4), 148, 138) + snow([[24, 26], [60, 18], [108, 30], [132, 14], [172, 32], [186, 70], [112, 70], [16, 80]], "#8FB2D1"), false),
  warm: () => scene("mint", sun(34, 32, 11) + thermo(166, 104, .5, "#F2994A") + flower(138, 140, PINK) + M(86, { face: "happy", l: [22, 88, 8], r: [98, 88, -8] })),
  heiss: () => scene("sun", sun(32, 30, 17) + thermo(174, 104, .95, "#E8344E") + M(88, { face: "open", tilt: -4, l: [25, 90, 37, 96], r: [112, 92, 90, 108], rh: G(L("M0 10V-4", "#8A5A2E", 3) + P("M0 -4L-16 -22Q0 -34 16 -22Z", "#5B9BD5") + L("M0 -4L-8 -26M0 -4V-28M0 -4L8 -26", INK, 1.2), 3, -4, 1, 14) })
    + P("M50 58Q44 67 50 70Q56 67 50 58ZM128 40Q122 49 128 52Q134 49 128 40ZM44 80Q39 88 44 90Q49 88 44 80Z", "#8FD3FF", 1.2)),
  kuehl: () => scene("dusk", cloud(44, 28, .9, "#E9EDF2") + L("M8 66H44Q54 66 52 58Q49 52 43 56M4 78H56M10 90H38", "#8A9AB0", 2.8) + thermo(174, 104, .28, "#5B9BD5") + leaf(150, 34, "#D6552F", 1, 40) + leaf(152, 92, GOLD, .9, -30) + M(106, { face: "idle", l: [25, 90, 37, 96], r: [95, 90, 83, 96], wear: scarf("#A98BE0") })),
  kalt: () => scene("snow", snowGround + thermo(170, 104, .08, "#3B78C4") + snow([[20, 24], [46, 50], [140, 22], [128, 56], [22, 92], [150, 58, 3]], "#8FB2D1") + M(88, { face: "effort", hat: HAT.beanie, wear: scarf(BLUE), l: [50, 124, 30, 113], r: [70, 124, 90, 113] }) + L("M44 70l-5 5l5 5l-5 5M132 70l5 5l-5 5l5 5", INK, 2.2), false),
  bluehen: () => scene("sky", sun(170, 28, 11) + tulip(126, 143, RED, .95) + flower(143, 144, PINK, 1.1) + tulip(160, 143, GOLD, .95) + flower(177, 144, "#A98BE0", 1.1) + M(44, { face: "happy", look: [2, 2], tilt: 4, l: [25, 90, 37, 96], r: [106, 80, 90, 104], rh: G(P("M10 2L32 -9L35 -3L13 13Z", BLUE) + P("M-12 -8H12L14 14H-14Z", BLUE) + L("M-9 -8Q0 -24 9 -8", INK, 2.6), 0, 14, 1, 16) }) + L("M112 97q5 1 7 5M111 101q3 1 4 5M113 93q8 0 11 6M122 106l1.500 4M117 110l1 4M127 103l1.500 3", "#5B9BD5", 2.2)).replace(FLOOR.sky, "#A9D58B"),
  fallen: () => scene("dusk", tree(150, 134, "h", 1.05) + [[36, 26, "#D6552F", 30], [62, 14, GOLD, -30], [104, 34, "#EB9A3C", 70], [22, 74, GOLD, -60], [110, 82, "#D6552F", 10], [30, 142, "#EB9A3C", 90], [112, 142, GOLD, -80], [180, 143, "#D6552F", 80]].map(q => leaf(q[0], q[1], q[2], 1, q[3])).join("") + M(66, { face: "wow", look: [0, -3], tilt: -4, l: [20, 82, 8], r: [100, 82, -8] })),
  wegfliegen: () => scene("sky", cloud(24, 18, .6) + [[112, 40], [128, 30], [144, 20], [130, 48], [148, 54], [166, 62]].map((q, i) => bird(q[0], q[1], 1.05 - i * .06)).join("") + L("M150 88h30M172 80l9 8l-9 8", "#5A6475", 3) + M(56, { face: "sad", look: [3, -3], l: [28, 118, -4], r: [110, 72, 95, 102] })),

  /* --- mevsim etkinlikleri --- */
  radfahren: () => scene("grass", sun(174, 24, 10) + speed(28, 62) + C(58, 118, 21, "none", 3.2) + C(146, 118, 21, "none", 3.2) + C(58, 118, 3, INK, 0) + C(146, 118, 3, INK, 0)
    + L("M58 118L82 88H132L103 120ZM82 88L103 120M130 80L146 118M130 80H142M76 84H89", RED, 3.6) + C(103, 120, 6, GOLD) + L("M103 120L92 129M103 120L114 113", INK, 2.6)
    + mikey({ x: 92, y: 130, s: .7, lean: 9, face: "happy", hat: HAT.helmet, l: [110, 74, 88, 100], r: [113, 72, 96, 104], lover: false, rover: true, shadow: false, shoes: [[51, 149, 0], [77, 139, -12]] })),
  schwimmen: () => scene("sky", sun(30, 26, 11) + cloud(160, 26, .7) + `<g transform="translate(47 107) rotate(-38)">${shoe(0, 0, 0, "#C2342C")}</g>` + `<g transform="translate(66 112) rotate(-20)">${shoe(0, 0, 0, "#C2342C")}</g>`
    + mikey({ x: 108, y: 176, s: .84, face: "happy", tilt: 6, l: null, r: null, shadow: false, hat: L("M20.500 38Q60 27 99.500 38", INK, 3) + E(45, 28, 11, 8, "#8FD3FF", 2.6, -8) + E(75, 28, 11, 8, "#8FD3FF", 2.6, 8) })
    + L("M140 124L158 82L182 112", COAL, 6)
    + `<path d="M0 116Q12 108 25 116T50 116T75 116T100 116T125 116T150 116T175 116T200 116V150H0Z" fill="#3F97D3"/>` + L("M10 132q8 -5 16 0M66 138q8 -5 16 0M118 130q8 -5 16 0M168 138q8 -5 16 0", "#fff", 2.4) + L("M186 100l2 -9M193 105l5 -7M36 104l-7 -6M42 97l-3 -9M58 96l2 -8", "#fff", 2.8), false),
  schifahren: () => scene("snow", `<path d="M0 84L200 138V150H0Z" fill="#fff"/>` + P("M150 72L166 40L182 72ZM154 86L166 58L178 86Z", LEAF) + snow([[24, 24], [64, 14], [130, 22], [112, 50], [22, 60]], "#8FB2D1") + G(L("M-46 0H40Q48 0 52 -7", BLUE, 5), 94, 122, 1, 15)
    + mikey({ x: 92, y: 119, s: .72, lean: 14, face: "happy", hat: HAT.beanie, wear: scarf(GOLD), l: [30, 112, -8], r: [100, 100, 8], lh: L("M0 -6L-10 44", INK, 3), rh: L("M0 -6L-6 52", INK, 3), shadow: false }) + L("M20 78l-12 -4M28 88l-16 -5", "#8FB2D1", 2.4), false),
  fotografieren: () => scene("mint", flower(158, 142, PINK, 1.5) + flower(180, 144, GOLD, 1.1) + M(74, { face: "idle", tilt: 0, l: [36, 48, 20, 94], r: [84, 48, 100, 94], lover: true, rover: true, mid: G(R(-24, -13, 48, 30, INK, 4, 0) + R(-8, -19, 16, 8, INK, 2, 0) + C(0, 2, 10.5, "#C9D0DC") + C(0, 2, 6.4, BLUE) + R(13, -9, 6, 4, GOLD, 1, 0), 60, 38) }) + star4(124, 34, 14) + L("M140 26l8 -5M142 40l9 4", GOLD, 2.6)),
  kino: () => scene("night", R(26, 8, 148, 64, "#fff", 2, 3) + `<path d="M30 12H170V68H30Z" fill="#8FCBEE"/>` + P("M30 68L66 40L92 60L118 34L170 68Z", LEAF, 0) + C(150, 24, 7, GOLD, 0)
    + R(8, 106, 44, 60, "#B5251F", 8) + R(148, 106, 44, 60, "#B5251F", 8) + R(58, 98, 84, 60, "#D6452F", 9)
    + mikey({ x: 100, y: 166, s: .74, face: "wow", l: [46, 113, 24, 112], r: [74, 113, 96, 112], lover: true, rover: true, shadow: false, mid: G([[-10, -14], [-3, -18], [4, -15], [10, -13], [0, -12]].map(q => C(q[0], q[1], 5.4, "#FFF1C4", 1.2)).join("") + P("M-15 -12H15L11 18H-11Z", "#fff") + P("M-9 -12H-3L-3.4 18H-7ZM3 -12H9L7 18H3.4Z", RED, 0), 60, 112),
      hat: R(34, 40, 23, 17, "#E8344E", 4, 2.4) + R(63, 40, 23, 17, "#2F6FB5", 4, 2.4) + L("M57 46H63M34 46L22 42M86 46L98 42", INK, 3) }), false),
  tennis: () => scene("grass", L("M152 128V92H200M152 104H200M152 116H200M164 92V128M176 92V128M188 92V128", "#fff", 1.6) + L("M152 128V88", INK, 4) + C(134, 40, 8, "#D9EE4A") + L("M128 36q6 4 5 11M139 34q-1 7 1 11", "#fff", 1.4) + L("M118 46l-10 4M120 54l-8 6", "#8A8371", 2.2)
    + M(66, { face: "happy", look: [3, -2], l: [24, 98, 6], r: [108, 86, 92, 106], rh: G(L("M0 10V-14", "#6B3F20", 5) + E(0, -32, 14, 18, "#fff", 3) + L("M-9 -45V-19M-3 -49V-15M3 -49V-15M9 -45V-19M-13 -38H13M-14 -31H14M-13 -24H13", "#8A9AB0", .9), 0, 0, 1, 24) })),
  schneeball: () => scene("snow", snowGround + tree(172, 126, "w", .7) + snow([[24, 22], [58, 14], [104, 20], [186, 34], [20, 66]], "#8FB2D1") + C(142, 44, 9, "#fff") + L("M126 48l-12 5M128 40l-10 0", "#8FB2D1", 2.4) + E(30, 136, 13, 10, "#fff") + E(44, 139, 11, 8, "#fff") + M(80, { face: "happy", hat: HAT.beanie, wear: scarf(BLUE), look: [2, 0], l: [24, 112, 6], r: [104, 74, 8], lh: C(-3, -3, 8, "#fff") }), false),
  gitarre: () => scene("lilac", note(30, 52, 1.4, "#7A5BC0") + note(168, 46, 1.6, "#7A5BC0") + note(178, 92, 1.1, "#7A5BC0") + M(100, { face: "calm", tilt: -5, l: [36, 100, 28, 122], r: [78, 122, 98, 112], rover: true, lover: false, mid: G(guitar(), 72, 122, .92, -58), front: hand(35, 103, 2, -6) })),
  singen: () => scene("rose", note(32, 46, 1.5, "#C2342C") + note(24, 88, 1.1, "#C2342C") + note(164, 40, 1.6, "#C2342C") + note(178, 82, 1.2, "#C2342C") + M(100, { face: "sing", tilt: -4, l: [20, 90, 8], r: [100, 90, -8] })),

  /* --- doğum günü ve parti --- */
  feiern: () => scene("sun", bunting(-4, 204, 6, 10, 9) + balloon(26, 58, RED) + balloon(174, 54, BLUE) + balloon(190, 74, PINK, .8) + confetti(20, 26, 160, 90, 30) + M(100, { s: .76, face: "happy", hat: HAT.party, tilt: 3, l: [9, 72, 24, 101], r: [111, 72, 96, 101] })),
  einladen: () => scene("rose", mikey({ x: 156, y: 142, s: .62, face: "wow", hat: HAT.cap, flip: true, l: [25, 90, 37, 96], r: [94, 100, -6] }) + M(56, { face: "talk", look: [2, 0], l: [25, 90, 37, 96], r: [102, 100, 5], rh: G(card(46, 34), 14, -8, 1, -8) }) + speech(92, 6, 88, 34, 14, T(136, 27.500, "Kommst du?", 12.5))),
  einladung: () => scene("rose", confetti(10, 8, 180, 130, 34, 11) + G(R(-66, -48, 132, 96, "#fff", 5) + R(-59, -41, 118, 82, "none", 3, 1.2) + T(0, -20, "Einladung", 19, "#C2342C") + balloon(-42, 6, RED, .8) + balloon(-28, 0, BLUE, .7) + L("M-10 0H46M-10 11H38M-10 22H46", "#9AA5B8", 2.6) + heart(40, 32, 5), 100, 76, 1, -4), false),
  karteschreiben: () => scene("sand", mikey({ x: 92, y: 156, s: .84, face: "idle", look: [2, 3], tilt: 5, l: [47, 117, 28, 115], r: [86, 112, 95, 118], lover: true, rover: true, shadow: false, mid: table(-34, 118, 206) + P("M44 107H98L106 121H36Z", "#fff", 1.6) + heart(52, 113.500, 4, RED, 1) + L("M62 111H92M60 116H96", "#9AA5B8", 1.6), rh: G(pencil, -3, 4, 1, 30) }), false),
  liste: () => scene("mint", M(78, { face: "idle", look: [3, 2], tilt: 4, l: [25, 90, 37, 96], r: [92, 108, 6], rh: G(pencil, 6, -8, 1, 40) }) + G(R(-26, -40, 52, 80, WOOD, 4) + R(-21, -32, 42, 68, "#fff", 2) + R(-9, -45, 18, 10, "#8A9AB0", 2) + [-22, -8, 6, 20].map((y, i) => R(-16, y - 4, 8, 8, "#fff", 1, 1.4) + (i < 3 ? L(`M-15 ${y}l3 3l5 -7`, "#1E9E5A", 2.4) : "") + L(`M-4 ${y}H${14 - i % 2 * 5}`, "#9AA5B8", 2.2)).join(""), 150, 82, 1, 5)),
  vorbereiten: () => scene("sun", bunting(-4, 80, 14, 6, 6, undefined, 70) + G(R(-24, -26, 48, 26, "#D9A766", 2) + P("M-24 -26L-32 -36H-8L0 -26ZM24 -26L32 -36H8L0 -26Z", "#E9C490") + balloon(-8, -44, RED, .62) + balloon(10, -48, BLUE, .62), 38, 144) + M(122, { face: "happy", look: [-2, -3], tilt: -3, l: [8, 62, 20, 96], r: [95, 90, 83, 96], lover: false }) + G(cake(3), 174, 142, .6)),
  organisieren: () => scene("sky", R(100, 16, 92, 74, "#fff", 3, 2.4) + L("M118 90L110 128M174 90L182 128", "#8A5A2E", 4) + R(108, 24, 22, 15, GOLD, 2, 1.4) + R(160, 24, 22, 15, PINK, 2, 1.4) + R(134, 60, 24, 17, LEAF, 2, 1.4) + L("M130 32H158M154 28l4 4l-4 4M118 40V68H132M128 64l4 4l-4 4M171 40V68H160", INK, 1.8) + M(56, { face: "talk", look: [3, 0], l: [25, 90, 37, 96], r: [108, 76, 6], rh: L("M0 0L22 -14", "#8A5A2E", 3) })),
  backen: () => scene("rose", R(134, 52, 58, 84, "#C9D0DC", 4) + R(141, 74, 44, 38, "#4A3A33", 3) + `<rect x="144" y="77" width="38" height="32" rx="2" fill="#F2994A" opacity=".55"/>` + G(kuchen, 163, 107, .52) + L("M143 66h.01M153 66h.01M173 66h.01M183 66h.01", INK, 4) + R(143, 117, 40, 4, "#8A9AB0", 2, 1.2)
    + mikey({ x: 66, y: 146, s: .76, face: "happy", hat: HAT.chef, wear: apron(), l: [38, 119, 24, 108], r: [86, 93, 98, 108], lover: true, rover: true, mid: G(P("M-22 -8H22Q20 14 0 14Q-20 14 -22 -8Z", BLUE) + E(0, -8, 22, 4.6, "#FBEFD9") + L("M25 -28L6 -8", INK, 2.8) + E(4, -6, 5, 3.4, "#F3E0C2", 1.2), 60, 120) })),
  keksebacken: () => scene("sun", mikey({ x: 100, y: 148, s: .78, face: "happy", hat: HAT.chef, wear: apron("#FCE1E3"), l: [12, 118, 26, 102], r: [108, 118, 94, 102], lover: false, rover: false, mid: R(4, 122, 112, 9, "#8A9AB0", 3) + [[20, 114], [40, 114], [60, 114], [80, 114], [100, 114]].map(q => cookie(q[0], q[1], 9.4)).join(""), front: hand(8, 119, 0, 7) + hand(112, 119, 0, 7) }) + L("M40 96q-4 -6 0 -11M52 90q-4 -6 0 -11M150 90q-4 -6 0 -11M162 96q-4 -6 0 -11", "#B08A5A", 2.4)),
  kaufen: () => scene("mint", R(140, 10, 56, 118, "#E6CDAA", 2) + [38, 68, 98].map(y => R(140, y, 56, 4, WOOD, 0, 1.2)).join("") + G(bottle(), 152, 38, .5) + G(bottle(LEAF, RED), 166, 38, .5) + G(bottle(RED), 180, 38, .5) + G(gift(16, 12, BLUE), 154, 68, .8) + G(cake(0), 180, 67, .34) + R(148, 84, 18, 14, GOLD, 1, 1.4) + R(170, 80, 14, 18, PINK, 1, 1.4)
    + M(46, { face: "happy", look: [2, 0], l: [25, 90, 37, 96], r: [103, 77, 92, 106] }) + G(bottle(), 104, 100, .62) + G(bottle(LEAF, RED), 117, 100, .62) + G(pizza(13), 134, 92) + P("M88 88H150L142 118H96Z", "none", 2.6) + L("M91 98H147M94 108H145M104 88L107 118M119 88V118M134 88L131 118M88 88L78 81M96 118L94 126H142", INK, 1.8) + C(102, 133, 5, INK, 0) + C(138, 133, 5, INK, 0)),
  decken: () => scene("lilac", M(60, { face: "happy", look: [3, 2], tilt: 4, y: 140, l: [25, 90, 37, 96], r: [100, 92, 5], rh: E(6, -4, 17, 5, "#fff") + E(6, -5, 10, 2.8, "#E3EAF3", 1.1) }) + P("M88 104H196V120H88Z", "#fff") + P("M88 120Q95 128 101.500 120Q108 128 115 120Q122 128 128.500 120Q135 128 142 120Q149 128 155.500 120Q162 128 169 120Q176 128 182.500 120Q189 128 196 120", "#fff", 1.4) + R(98, 122, 6, 40, "#A96F3E", 1) + R(180, 122, 6, 40, "#A96F3E", 1)
    + E(150, 103, 18, 5, "#fff") + E(150, 102, 11, 2.8, "#DCEBFA", 1.1) + L("M126 104V86M123.500 82V88Q126 91 128.500 88V82M174 104V84", "#8A9AB0", 2.6) + G(glass("#F6A23C"), 186, 92, .8)),
  bestellen: () => scene("sun", M(64, { face: "talk", tilt: -3, l: [25, 90, 37, 96], r: [92, 62, 14], rh: G(phone(), 2, -4, 1.1, 12) }) + thought(100, 8, 92, 62, G(pizza(22), 146, 39), [[-10, 12, 5], [-20, 20, 3.4]])),
  anrufen: () => scene("sky", M(66, { face: "talk", tilt: -3, l: [25, 90, 37, 96], r: [92, 62, 14], rh: G(phone(LEAF), 2, -4, 1.1, 12) }) + L("M108 60q7 7 0 16M116 54q12 13 0 28", "#1E9E5A", 3) + R(142, 34, 46, 76, INK, 8, 0) + R(146, 42, 38, 60, "#BFE3C6", 3, 0) + G(mikey({ x: 0, y: 0, s: .33, face: "happy", hat: HAT.cap, shadow: false }), 162, 98) + R(158, 37, 14, 2.4, "#5A6475", 1, 0)),
  schenken: () => scene("rose", mikey({ x: 152, y: 142, s: .66, face: "happy", hat: HAT.party, flip: true, l: [22, 86, 6], r: [98, 100, -4] }) + M(50, { s: .76, face: "happy", l: [25, 90, 37, 96], r: [100, 104, 6], rh: G(gift(34, 26), 16, 6) }) + heart(98, 26, 8) + heart(114, 42, 5) + heart(84, 40, 4)),
  bekommen: () => scene("mint", G(gift(40, 30, BLUE, GOLD), 34, 142) + G(gift(28, 20, PINK, RED), 32, 105) + G(gift(42, 26, LEAF, RED), 166, 142) + G(gift(30, 24, "#A98BE0", GOLD), 168, 109) + M(100, { s: .76, face: "wow", hat: HAT.party, l: [44, 120, 26, 112], r: [76, 120, 94, 112], lover: true, rover: true, mid: G(gift(36, 26), 60, 130) }) + star4(66, 34, 7) + star4(140, 30, 8) + star4(152, 50, 5)),
  gratulieren: () => scene("sun", M(62, { face: "happy", l: [25, 90, 37, 96], r: [103, 106, 86, 116], rh: G(bouquet, 4, -7, 1.15, 16) }) + speech(94, 8, 102, 40, 14, T(145, 33, "Alles Gute!", 14.5)) + G(gift(26, 20), 168, 142)),
  wuenschen: () => scene("lilac", M(66, { face: "calm", l: [54, 116, 32, 117], r: [66, 116, 88, 117], lover: true, rover: true }) + thought(104, 10, 86, 62, G(cake(3), 142, 60, .62) + star4(170, 32, 6) + heart(118, 34, 5), [[-8, 12, 5], [-18, 20, 3.4]])),
  helfen: () => scene("grass", G(gift(50, 40, GOLD, RED), 100, 118) + mikey({ x: 162, y: 142, s: .7, face: "effort", hat: G(HAT.cap, 120, 0, 1, 0, true), flip: true, lean: 5, l: [25, 90, 37, 96], r: [112, 110, 88, 116] }) + mikey({ x: 38, y: 142, s: .7, face: "happy", lean: 5, l: [25, 90, 37, 96], r: [112, 110, 88, 116] }) + L("M68 134h-8M132 134h8", "#8A8371", 2.4)),
  antworten: () => scene("sky", M(58, { face: "happy", look: [3, 2], l: [25, 90, 37, 96], r: [88, 98, 8], rh: G(phone("#fff"), 4, -6, 1.2, -6) }) + speech(104, 10, 62, 34, 46, T(135, 33, "Party?", 14.5), 1) + P("M112 58H182Q192 58 192 68V88Q192 98 182 98H124L108 108L112 96Q104 94 104 86V68Q104 58 112 58Z", "#BFE8CB") + T(148, 83, "Ja, gerne!", 13.5)),
  mitbringen: () => scene("mint", HOUSE(164, 130) + balloon(188, 48, RED, .6) + speed(26, 64) + M(70, { lean: 4, face: "happy", l: [26, 112, -6], r: [100, 102, 7], rh: G(R(-17, -16, 34, 30, "#A98BE0", 3) + R(-11, -10, 13, 13, "#fff", 2, 1.3) + L("M-8 -7h.01M-1 0h.01M-4.500 -3.500h.01", INK, 2.4) + P("M5 9V-1Q3 -7 8 -8Q13 -7 11 -1V9Z", GOLD, 1.3) + L("M-9 -16Q0 -32 9 -16", INK, 2.4), 0, 25) })),
  kommen: () => scene("sky", HOUSE(156, 130) + balloon(182, 44, RED, .7) + balloon(192, 58, BLUE, .6) + bunting(118, 196, 44, 5, 5) + speed(30, 66) + M(66, { lean: 7, face: "happy", l: [24, 100, -8], r: [110, 74, 94, 104], shoes: [[46, 144, 16], [77, 146, -8]] })).replace(FLOOR.sky, "#A9D58B"),
  anfangen: () => scene("mint", clock(148, 58, 38, 14, 0) + G(C(0, 0, 15, "#1E9E5A") + P("M-5 -8L9 0L-5 8Z", "#fff", 0), 176, 104) + confetti(8, 10, 90, 60, 16, 5) + M(60, { s: .76, face: "happy", look: [3, -1], hat: HAT.party, l: [18, 84, 30, 103], r: [108, 76, 93, 104] })),
  enden: () => scene("dusk", clock(148, 58, 38, 18, 0) + G(C(0, 0, 15, "#C2342C") + R(-6, -6, 12, 12, "#fff", 1, 0), 176, 104) + M(62, { face: "calm", l: [25, 90, 37, 96], r: [110, 72, 95, 102] }) + balloon(20, 100, BLUE, .7)),
  hausaufgaben: () => scene("sand", mikey({ x: 86, y: 156, s: .84, face: "think", l: [47, 117, 28, 115], r: [86, 112, 95, 118], lover: true, rover: true, shadow: false, mid: table(-28, 118, 206) + P("M44 107H98L106 121H36Z", "#fff", 1.6) + L("M50 111H92M47 116H96", "#9AA5B8", 1.6), rh: G(pencil, -3, 4, 1, 30) }) + G(R(-20, -10, 40, 10, BLUE, 2) + R(-17, -20, 36, 10, RED, 2) + R(-20, -30, 38, 10, LEAF, 2) + R(-15, -39, 32, 9, GOLD, 2), 160, 129) + T(30, 40, "2+3", 15, "#8A9AB0") + T(152, 40, "?", 26, "#8A9AB0"), false),
  freuen: () => scene("sun", mikey({ x: 100, y: 130, s: .8, face: "happy", tilt: 4, l: [9, 70, 24, 101], r: [111, 70, 96, 101], shadow: false, shoes: [[48, 147, 16], [73, 147, -16]] }) + `<ellipse cx="100" cy="142" rx="22" ry="3.4" opacity=".16"/>` + star4(36, 40, 10) + star4(166, 36, 9) + star4(174, 84, 6) + star4(26, 88, 6) + heart(150, 60, 5) + heart(52, 66, 5) + L("M72 146l-6 -8M128 146l6 -8", "#8A8371", 2.4)),
  keinezeit: () => scene("dusk", clock(158, 46, 30, 9, 50) + M(76, { face: "sad", l: [16, 92, 6], r: [104, 92, -6] }) + G(R(-19, -9, 38, 9, BLUE, 2) + R(-16, -18, 34, 9, RED, 2) + R(-19, -27, 36, 9, LEAF, 2), 160, 142) + L("M120 26l-7 -5M116 38l-9 -1", INK, 2.4)),
  schlafen: () => scene("night", C(168, 28, 13, "#F6E3A1", 0) + C(174, 24, 12, BG.night, 0) + L("M30 24h.01M62 14h.01M112 20h.01M140 50h.01M20 52h.01", "#F6E3A1", 3)
    + R(16, 66, 8, 72, "#8A5A2E") + R(176, 92, 8, 46, "#8A5A2E") + R(20, 108, 160, 18, "#F3EEDF") + P("M24 90Q48 80 72 90V108H24Z", "#fff")
    + G(mikey({ x: 0, y: 0, s: .72, face: "sleep", shadow: false, shoes: false, l: null, r: null }), 160, 90, 1, -90)
    + P("M116 78Q146 74 178 88V120H114Q110 98 116 78Z", "#6C8FD8") + L("M130 79Q128 98 130 118M154 82Q152 100 154 118", "#fff", 2.4, `opacity=".5"`) + zzz(98, 50)),
  fahren: () => scene("grass", sun(176, 24, 9) + speed(24, 92) + P("M56 90L66 34Q68 26 76 26H116Q124 26 128 34L140 90Z", "#EAF6FD", 3.4) + mikey({ x: 92, y: 116, s: .56, face: "happy", shadow: false, l: null, r: [100, 90, 86, 112], shoes: false })
    + P("M30 90H148Q174 94 176 110V124H30Z", BLUE) + L("M112 72L121 90", INK, 3.4) + C(62, 124, 13, INK, 0) + C(62, 124, 6, "#C9D0DC", 0) + C(144, 124, 13, INK, 0) + C(144, 124, 6, "#C9D0DC", 0) + C(170, 104, 4, GOLD, 1.2) + L("M98 94V120M104 102H112", INK, 1.6)),

  /* --- okul şenliği --- */
  theater: () => scene("dusk", P("M0 0H200V20Q190 30 180 20Q170 30 160 20Q150 30 140 20Q130 30 120 20Q110 30 100 20Q90 30 80 20Q70 30 60 20Q50 30 40 20Q30 30 20 20Q10 30 0 20Z", "#B5251F") + P("M0 14H26Q34 70 18 132H0ZM200 14H174Q166 70 182 132H200Z", "#C2342C") + L("M8 26Q14 70 6 128M192 26Q186 70 194 128", "#8E1B17", 2)
    + R(-4, 128, 208, 26, "#A96F3E", 0) + G(P("M-26 0V-52H-18V-45H-9V-52H-1V-45H8V-52H16V0Z", "#C9D0DC") + P("M-12 0V-16Q-5 -26 2 -16V0Z", "#8A5A2E") + R(-9, -38, 8, 10, "#5A6475", 3, 1.2) + L("M-5 -52V-70", INK, 1.8) + P("M-5 -70L10 -65L-5 -60Z", RED, 1.3), 150, 129)
    + mikey({ x: 84, y: 137, s: .69, face: "talk", hat: HAT.crown, look: [2, 0], l: [16, 92, 32, 106], r: [108, 80, 93, 104], wear: P("M46 94Q34 122 36 142L60 134L84 142Q86 122 74 94Z", "#7A5BC0") })),
  rede: () => scene("sky", R(0, 128, 200, 22, "#B7DBEF", 0, 0) + mikey({ x: 100, y: 109, s: .68, face: "talk", l: [28, 116, 27, 104], r: [111, 78, 95, 105], shadow: false }) + P("M68 92H132L126 134H74Z", WOOD) + R(62, 86, 76, 8, "#A96F3E", 2) + star4(100, 113, 8) + L("M88 86Q86 78 92 74", INK, 2.4) + E(93, 73, 4, 3, INK, 0) + [[20, 148], [56, 152], [144, 152], [182, 148]].map(q => C(q[0], q[1] - 6, 13, "#5A6475", 0)).join("") + speech(136, 14, 54, 32, 10, L("M146 25H180M146 34H172", "#9AA5B8", 3)), false),
  konzert: () => scene("night", `<path d="M30 0L6 128H76ZM100 0L64 128H136ZM170 0L124 128H194Z" fill="#FFF3B8" opacity=".2"/>` + [30, 100, 170].map(x => P(`M${x - 8} 0H${x + 8}L${x + 5} 10H${x - 5}Z`, GOLD, 1.4)).join("") + R(-4, 128, 208, 26, "#5A4A7C", 0)
    + G(R(-17, -62, 34, 62, "#4A4038", 3) + C(0, -43, 9, "#8A9AB0") + C(0, -43, 3.4, INK, 0) + C(0, -17, 13, "#8A9AB0") + C(0, -17, 5, INK, 0), 26, 142)
    + mikey({ x: 96, y: 140, s: .78, face: "sing", tilt: -4, l: [36, 100, 28, 122], r: [78, 122, 98, 112], rover: true, lover: false, mid: G(guitar(RED), 72, 122, .92, -58), front: hand(35, 103, 2, -6) })
    + G(E(0, -20, 21, 6, "#fff") + P("M-21 -20V0Q0 10 21 0V-20Q0 -10 -21 -20Z", RED) + L("M-14 -24L6 -36M12 -23L-4 -38", "#F3D9B1", 3.4), 168, 140) + note(48, 54, 1.3, "#F6E3A1") + note(146, 62, 1.2, "#F6E3A1") + note(176, 58, 1.1, "#F6E3A1")),
  basketball: () => scene("dusk", R(138, 14, 56, 40, "#fff", 2, 2.4) + R(154, 28, 24, 18, "none", 1, 2) + L("M148 54H184", RED, 4.4) + L("M150 56L156 78M182 56L176 78M160 56L162 78M172 56L170 78M153 66H179M155 76H177", "#8A9AB0", 1.6) + L("M166 14V0", INK, 4) + G(C(0, 0, 13, "#E8833A") + L("M-13 0H13M0 -13V13M-9 -9Q-2 0 -9 9M9 -9Q2 0 9 9", INK, 1.6), 112, 34) + L("M96 48q-6 5 -10 12", "#8A8371", 2.2) + M(66, { face: "happy", look: [2, -3], lean: 3, l: [24, 112, -5], r: [109, 62, 94, 98] })),
  tauziehen: () => scene("grass", (() => { const a = { x: 52, y: 142, s: .7, face: "effort", lean: -12, l: null, r: null, shoes: [[53, 146, 4], [74, 145, -6]] }, b = Object.assign({}, a, { x: 148, flip: true, hat: BAND(BLUE) }); a.hat = BAND(RED);
    return mikey(b) + mikey(a) + L("M12 124L36 113Q100 106 164 113L188 124", "#8A5A2E", 6.4) + L("M12 124L36 113Q100 106 164 113L188 124", "#D9A766", 3.4) + P("M95 106H105V126L100 121L95 126Z", RED) + armsOf(b, [90, 112, 66, 122], [110, 107, 92, 118]) + armsOf(a, [90, 112, 66, 122], [110, 107, 92, 118]); })()),
  eierlaufen: () => scene("grass", L("M176 128V40", INK, 3) + P("M176 42H198V58H176Z", "#fff") + P("M176 42H183.500V50H176ZM191 42H198V50H191ZM183.500 50H191V58H183.500Z", INK, 0) + speed(32, 66) + M(82, { lean: 9, face: "effort", l: [24, 98, -9], r: [98, 96, 6], rh: G(L("M0 0H24", "#8A9AB0", 4) + E(33, 0, 11, 5, "#C9D0DC") + E(33, -9, 7.4, 9.6, "#FFF6E5"), 0, 0, 1, -8), shoes: [[45, 143, 20], [78, 146, -10]] })),
  buffet: () => scene("mint", bunting(-4, 204, 8, 9, 9) + P("M8 96H192V118H8Z", "#fff") + P("M8 118Q17 128 26.400 118Q36 128 44.800 118Q54 128 63.200 118Q72 128 81.600 118Q91 128 100 118Q109 128 118.400 118Q128 128 136.800 118Q146 128 155.200 118Q164 128 173.600 118Q183 128 192 118", "#fff", 1.4) + R(20, 121, 7, 40, "#A96F3E", 1) + R(173, 121, 7, 40, "#A96F3E", 1)
    + G(cake(5), 44, 95, .82) + G(bottle(), 86, 96, .9) + G(bottle(LEAF, RED), 104, 96, .9) + E(140, 95, 26, 5, "#fff") + [[126, 88], [140, 86], [154, 88], [133, 78], [147, 77]].map(q => cookie(q[0], q[1], 8)).join("") + G(glass("#F6A23C"), 178, 84, .9)),
  schulfest: () => scene("sky", R(46, 44, 108, 84, "#F3D9B1") + P("M38 46L100 16L162 46Z", RED) + C(100, 34, 7, "#fff") + L("M100 34V30M100 34H103", INK, 1.6) + R(88, 92, 24, 36, "#8A5A2E") + [58, 126].map(x => R(x, 58, 16, 16, "#BFE0F5", 1) + R(x, 88, 16, 16, "#BFE0F5", 1)).join("") + R(76, 56, 48, 15, "#fff", 2) + T(100, 67.500, "SCHULE", 10.5) + bunting(-4, 48, 40, 8, 3) + bunting(152, 204, 40, 8, 3) + balloon(26, 82, RED) + balloon(12, 94, BLUE, .8) + balloon(176, 82, GOLD) + balloon(190, 94, PINK, .8)),

  /* --- parti eşyaları --- */
  torte: () => scene("rose", confetti(10, 8, 180, 50, 16, 3) + G(cake(5), 100, 124, 1.75), false),
  kerze: () => scene("night", `<circle cx="100" cy="52" r="42" fill="#FFF3B8" opacity=".22"/><circle cx="100" cy="52" r="26" fill="#FFF3B8" opacity=".3"/>` + R(88, 64, 24, 64, RED, 4) + L("M90 80L110 72M90 96L110 88M90 112L110 104", "#fff", 3.4) + L("M100 64V56", INK, 2.6) + P("M100 24Q113 42 100 56Q87 42 100 24Z", "#FFC93C") + P("M100 38Q106 47 100 54Q94 47 100 38Z", "#FFF3B8", 0) + E(100, 130, 28, 6, "#C9D0DC")),
  geschenk: () => scene("mint", G(gift(76, 58), 100, 132, 1) + star4(38, 44, 8) + star4(162, 40, 9) + star4(172, 80, 5)),
  getraenke: () => scene("sky", G(bottle(), 58, 134, 1.9) + G(bottle(LEAF, RED), 94, 134, 1.9) + G(glass("#F6A23C") + L("M2 -14L10 -34", RED, 3), 132, 114, 1.6) + G(glass("#8FCBEE"), 166, 116, 1.45)),
  suessigkeiten: () => scene("rose", G(P("M-20 0L-36 -13L-33 0L-36 13ZM20 0L36 -13L33 0L36 13Z", BLUE) + C(0, 0, 21, BLUE) + L("M-12 -16Q2 0 -12 16M4 -20Q18 0 4 20", "#fff", 4), 66, 52, 1, -18) + G(L("M0 18V72", "#fff", 6) + L("M0 18V72", INK, 1) + C(0, 0, 24, RED) + L("M0 0Q6 -8 11 0Q12 12 0 13Q-15 11 -15 -2Q-12 -19 3 -19", "#fff", 4), 144, 48) + G(P("M-11 0L-22 -8L-20 0L-22 8ZM11 0L22 -8L20 0L22 8Z", GOLD) + C(0, 0, 12, GOLD), 52, 114, 1, 12) + G(R(-16, -11, 32, 22, "#7A4A2C", 2) + L("M-5 -11V11M5 -11V11M-16 0H16", "#5A3218", 1.6), 102, 118, 1, -10)),
  pizza: () => scene("sun", E(100, 84, 66, 62, "#E6CDAA", 1.6) + G(pizza(54), 100, 80)),
  kuchen: () => scene("sun", G(kuchen, 100, 124, 1.9) + L("M82 40q-5 -8 0 -15M100 34q-5 -8 0 -15M118 40q-5 -8 0 -15", "#B08A5A", 3)),
  kekse: () => scene("mint", E(100, 116, 70, 13, "#fff") + [[62, 100], [100, 102], [138, 100], [80, 78], [120, 78], [100, 54]].map(q => cookie(q[0], q[1], 20)).join("")),
  kaffee: () => scene("sand", G(P("M22 -26C46 -30 46 4 20 0", "none", 8) + L("M22 -26C46 -30 46 4 20 0", "#fff", 4.6) + P("M-26 -34H26L20 14Q0 20 -20 14Z", "#fff") + E(0, -34, 26, 6, "#6B3A1E"), 96, 112, 1.3) + E(96, 134, 54, 7, "#fff") + L("M80 52q-6 -9 0 -18M98 48q-6 -9 0 -18M116 52q-6 -9 0 -18", "#B08A5A", 3)),
  blume: () => scene("sky", G([0, 1, 2, 3, 4, 5, 6].map(i => E(20 * Math.cos(i * .8976), 20 * Math.sin(i * .8976), 15, 11, PINK, 1.8, n(i * 51.43))).join("") + C(0, 0, 13, GOLD, 1.8), 100, 52) + L("M100 80V138", "#4E9440", 5) + P("M100 118Q126 112 132 92Q106 92 100 118ZM100 126Q74 122 68 102Q94 102 100 126Z", LEAF)).replace(FLOOR.sky, "#A9D58B"),
  blatt: () => scene("dusk", G(P("M0 -56Q10 -42 22 -44Q20 -30 40 -32Q34 -18 50 -8Q34 -2 36 14Q20 8 4 26H-4Q-20 8 -36 14Q-34 -2 -50 -8Q-34 -18 -40 -32Q-20 -30 -22 -44Q-10 -42 0 -56Z", "#E8833A", 2) + L("M0 -40V52M0 -4L26 -24M0 -4L-26 -24M0 12L24 4M0 12L-24 4", INK, 2), 100, 78, 1, 12), false),
  vogel: () => scene("sky", cloud(44, 34, .8) + L("M20 118H180", "#8A5A2E", 6) + G(P("M-40 6Q-58 0 -68 -10Q-56 12 -40 18Z", "#3B78C4") + E(0, 0, 40, 28, BLUE) + C(34, -20, 19, BLUE) + P("M50 -24L68 -18L51 -12Z", GOLD) + C(39, -24, 3.4, INK, 0) + C(40, -25, 1, "#fff", 0) + P("M-14 -8Q8 -14 20 4Q2 20 -16 12Z", "#3B78C4") + P("M4 20Q22 22 34 8Q30 28 6 28Z", "#FFF1C4", 1.2) + L("M-4 27V38M10 27V38", "#E59A1C", 3), 94, 78), false),
  schnee: () => scene("snow", snowGround + G(snow([[0, 0, 34]], "#5B9BD5") + L("M-24 -8l-8 8l8 8M24 -8l8 8l-8 8M-19 -17l-2 -11l11 3M19 -17l2 -11l-11 3M-19 17l-2 11l11 -3M19 17l2 11l-11 -3", "#5B9BD5", 2.6), 100, 62) + snow([[30, 30, 7], [168, 34, 7], [38, 84, 5], [160, 88, 6], [22, 60, 4], [182, 64, 4]], "#8FB2D1"), false),

  /* --- bayramlar ve özel günler --- */
  neujahr: () => scene("night", [[40, 34, RED], [164, 30, GOLD], [168, 92, PINK], [32, 98, "#8FD3FF"]].map(([x, y, c]) => { let d = ""; for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5; d += `M${n(x + 6 * Math.cos(a))} ${n(y + 6 * Math.sin(a))}L${n(x + 20 * Math.cos(a))} ${n(y + 20 * Math.sin(a))}`; } return L(d, c, 3); }).join("") + clock(100, 66, 44, 12, 0) + T(100, 141, "1. Januar", 17, "#fff")),
  republik: () => scene("sky", pole(46, 142, 128, flagTR(58)) + G(cal(48, 50, "#C2342C", "Oktober", "29"), 168, 112) + balloon(162, 40, TRRED, .8) + balloon(182, 48, "#fff", .8)).replace(FLOOR.sky, "#A9D58B"),
  sieg: () => scene("sun", pole(38, 142, 124, flagTR(52)) + G(P("M-16 -52H16V-36Q16 -18 0 -18Q-16 -18 -16 -36Z", GOLD) + L("M-16 -46H-26Q-26 -30 -14 -30M16 -46H26Q26 -30 14 -30", "#C98B1C", 4) + R(-3, -19, 6, 10, GOLD, 1) + R(-14, -10, 28, 10, "#8A5A2E", 2) + star4(0, -38, 7, "#fff"), 118, 142) + G(cal(44, 46, "#C2342C", "August", "30"), 172, 108)),
  kinderfest: () => scene("sky", bunting(-4, 204, 6, 9, 9, [TRRED, "#fff"]) + mikey({ x: 72, y: 142, s: .68, face: "happy", l: [6, 84, 24, 104], r: [110, 84, 94, 106], rh: L("M0 6V-44", "#8A8371", 3) + G(flagTR(30), 1, -44) }) + balloon(34, 50, TRRED, .92) + balloon(172, 44, "#fff", .8) + G(cal(48, 50, "#C2342C", "April", "23"), 168, 114)).replace(FLOOR.sky, "#A9D58B"),
  jugendfest: () => scene("grass", pole(30, 142, 122, flagTR(44)) + mikey({ x: 118, y: 142, s: .6, lean: 6, face: "happy", l: [22, 100, -8], r: [110, 76, 94, 104], hat: BAND(TRRED), shoes: [[46, 144, 16], [77, 146, -8]] }) + G(cal(40, 44, "#C2342C", "Mai", "19"), 176, 114) + G(C(0, 0, 11, "#E8833A") + L("M-11 0H11M0 -11V11M-7.600 -8Q-2 0 -7.600 8M7.600 -8Q2 0 7.600 8", INK, 1.3), 170, 48)),
  demokratie: () => scene("sky", pole(20, 142, 122, flagTR(34)) + G(R(-21, -36, 42, 36, "#EAF6FD", 3, 2) + R(-24, -42, 48, 8, "#8A9AB0", 2) + R(-11, -39.500, 22, 2.6, INK, 1, 0) + L("M-8 -18l6 7l11 -13", "#1E9E5A", 4), 144, 142)
    + mikey({ x: 97, y: 142, s: .6, face: "happy", look: [2, 1], l: [25, 90, 37, 96], r: [122, 78, 98, 98], rh: G(R(-9, -7, 18, 24, "#fff", 1, 1.8) + L("M-4 0H5M-4 6H3", "#9AA5B8", 2), 12, 2, 1, 6) }) + G(cal(44, 46, "#C2342C", "Juli", "15"), 170, 40)).replace(FLOOR.sky, "#CDBFA8"),
  einheit: () => scene("sky", pole(34, 142, 126, flagDE(54)) + G(cal(52, 54, "#1B1B1B", "Oktober", "3"), 164, 108)).replace(FLOOR.sky, "#A9D58B"),
  ramadanfest: () => scene("lilac", C(36, 36, 17, "#F6D67A") + C(43, 31, 15, BG.lilac, 0) + star4(62, 28, 6) + P("M100 104Q100 60 134 60Q168 60 168 104", "none", 3) + P("M90 100H178Q174 132 134 132Q94 132 90 100Z", "#C9D0DC") + [[106, 94, "#F7B8CB"], [124, 92, "#FBE3A1"], [142, 92, "#BFE3C6"], [160, 94, "#F7B8CB"], [116, 80, "#FBE3A1"], [134, 78, "#F7B8CB"], [151, 80, "#FBE3A1"]].map(q => R(q[0] - 9, q[1] - 8, 18, 16, q[2], 3, 1.4)).join("") + G(P("M-12 0L-22 -8L-20 0L-22 8ZM12 0L22 -8L20 0L22 8Z", RED) + C(0, 0, 11, RED), 46, 118, 1, -14) + G(P("M-10 0L-19 -7L-17 0L-19 7ZM10 0L19 -7L17 0L19 7Z", BLUE) + C(0, 0, 9, BLUE), 40, 88, 1, 18)),
  opferfest: () => scene("grass", cloud(40, 28, .7) + sun(172, 28, 10) + G(L("M-22 14V34M-8 16V36M14 16V36M26 14V34", INK, 5) + [[-26, 0, 15], [-12, -12, 17], [8, -14, 18], [26, -6, 16], [22, 8, 15], [2, 10, 17], [-18, 11, 15]].map(q => C(q[0], q[1], q[2], "#FBF6E8", 1.8)).join("") + [[-26, 0, 13], [-12, -12, 15], [8, -14, 16], [26, -6, 14], [22, 8, 13], [2, 10, 15], [-18, 11, 13], [0, -2, 16]].map(q => C(q[0], q[1], q[2], "#FBF6E8", 0)).join("")
    + E(44, -16, 13, 16, "#4A4038", 1.8, -14) + E(31, -23, 9, 4.6, "#4A4038", 1.6, 24) + E(56, -27, 8, 4.4, "#4A4038", 1.6, -30) + C(41, -18, 2.8, "#fff", 0) + C(50, -20, 2.8, "#fff", 0) + C(41.4, -17.6, 1.4, INK, 0) + C(50.4, -19.6, 1.4, INK, 0) + C(37, -32, 7, "#FBF6E8", 1.4) + C(46, -34, 7, "#FBF6E8", 1.4), 88, 94, 1.12)),
  muttertag: () => scene("rose", G(bouquet, 62, 100, 2.15) + G(R(-34, -25, 68, 50, "#fff", 4) + heart(0, -6, 9) + T(0, 17, "Mama", 14, "#C2342C"), 144, 92, 1, 6) + heart(120, 34, 6) + heart(170, 40, 5), false),
  vatertag: () => scene("sky", G(P("M-10 -46H10L6 -32L14 20L0 36L-14 20L-6 -32Z", "#2F6FB5") + P("M-10 -46H10L6 -32H-6Z", "#3B78C4") + L("M-8 -14L8 -22M-10 2L10 -8M-12 18L12 6", "#fff", 3), 52, 80, 1.15) + G(R(-34, -25, 68, 50, "#fff", 4) + heart(0, -6, 9, BLUE) + T(0, 17, "Papa", 14, "#2F6FB5"), 138, 58, 1, -5) + G(gift(38, 26, GOLD, BLUE), 138, 142)),
  weihnachten: () => scene("night", snow([[24, 24], [50, 54], [170, 28], [152, 60], [22, 90], [184, 86]], "#B9C6EA") + R(93, 118, 14, 20, "#8A5A2E") + P("M100 18L128 56H116L140 88H124L150 122H50L76 88H60L84 56H72Z", "#3F8F4F") + star4(100, 16, 11) + [[92, 50, RED], [110, 66, GOLD], [84, 82, BLUE], [118, 98, RED], [78, 110, GOLD], [100, 108, PINK], [136, 114, BLUE]].map(q => C(q[0], q[1], 5, q[2], 1.3)).join("") + G(gift(26, 18), 158, 142) + G(gift(22, 16, BLUE, RED), 36, 142))
};

// ayların takvim yaprakları: "monat-3" → 3. ayın yaprağı ve o ayı anlatan küçük resim (ay adı yazmaz)
const MONTH_ART = [
  () => G(C(0, 0, 15, "#fff") + C(0, -22, 11, "#fff") + L("M-4 -24h.01M4 -24h.01M0 -4h.01M0 4h.01", INK, 3) + P("M0 -21L10 -19L0 -17Z", "#F28C28", 1), 0, 8),
  () => G(L("M-22 0H22M-11 -19L11 19M11 -19L-11 19M-17 -5l-5 5l5 5M17 -5l5 5l-5 5M-13 -13l-1 -7l6 2M13 -13l1 -7l-6 2M-13 13l-1 7l6 -2M13 13l1 7l-6 -2", BLUE, 3), 0, 0), () => tulip(-12, 22, RED) + tulip(6, 24, GOLD) + tulip(22, 21, PINK),
  () => G(P("M-24 0Q-22 -24 0 -24Q22 -24 24 0Q18 -6 12 0Q6 -6 0 0Q-6 -6 -12 0Q-18 -6 -24 0Z", "#A98BE0") + L("M0 -24V-29M0 0V16Q0 23 -7 21", INK, 2.6), 0, 4), () => flower(-14, 22, PINK, 1.1) + flower(8, 24, "#A98BE0", 1.2) + flower(24, 21, GOLD, .9),
  () => L("M-8 -14Q0 -28 12 -26M10 2Q14 -14 12 -26", "#4E9440", 3) + C(-9, -2, 11, RED) + C(11, 12, 11, RED), () => sun(0, 0, 14),
  () => P("M-14 -6H14L0 28Z", "#E3A95A") + C(-8, -10, 9, PINK) + C(8, -10, 9, "#FBEFD9") + C(0, -20, 9, "#7A4A2C"), () => R(-18, -14, 36, 36, BLUE, 7) + R(-11, 2, 22, 14, GOLD, 3) + L("M-8 -14V-20Q0 -28 8 -20V-14", INK, 3),
  () => leaf(-10, -4, "#D6552F", 1.7, -20) + leaf(14, 6, GOLD, 1.5, 30), () => cloud(0, -6, .85, "#9AA8BC") + L("M-14 8l-4 10M-2 8l-4 10M10 8l-4 10", BLUE, 3), () => P("M0 -26L14 -6H8L20 14H-20L-8 -6H-14Z", "#3F8F4F") + R(-3, 14, 6, 8, "#8A5A2E", 0, 1.2) + star4(0, -27, 6)
];
const MONTH_BG = ["snow", "snow", "mint", "sky", "grass", "sun", "sun", "sun", "dusk", "dusk", "sand", "snow"];
const MONTH_COL = ["#3B78C4", "#7A5BC0", "#1E9E5A", "#5B9BD5", "#D9588A", "#E8604C", "#E59A1C", "#F2994A", "#B8862F", "#C2590A", "#5A6475", "#C2342C"];
const MONATE = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
// sayıyla kurulan resimler: ay yaprağı, tarih yaprağı ("datum-3-5" → 3 Mai) ve saat ("uhr-14-30")
const PARAM = [
  [/^monat-(1[0-2]|[1-9])$/, m => scene(MONTH_BG[m - 1], G(cal(84, 100, MONTH_COL[m - 1], "", m, ""), 62, 78) + G(C(0, 0, 40, "#fff", 2), 148, 80) + G(MONTH_ART[m - 1](), 148, 80, 1.05), false)],
  [/^datum-(3[01]|[12]?\d)-(1[0-2]|[1-9])$/, (d, m) => scene(MONTH_BG[m - 1], G(cal(104, 112, MONTH_COL[m - 1], "", d + ".", MONATE[m - 1]), 100, 80), false)],
  [/^uhr-(\d\d?)-(\d\d)$/, (h, mm) => scene(+h < 6 || +h > 19 ? "night" : "sky", clock(100, 62, 48, +h, +mm) + R(66, 118, 68, 24, "#fff", 5) + T(100, 135.500, h.padStart(2, "0") + ".00".replace("00", mm), 17), false)]
];


window.PICS = {
  ids: Object.keys(PICS),
  has: id => Object.hasOwn(PICS, id) || PARAM.some(([re]) => re.test(id)),
  // resmin tam SVG metni
  svg: id => {
    const p = PARAM.find(([re]) => re.test(id));
    return `<svg class="pic" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Resim" focusable="false">${p ? p[1](...id.match(p[0]).slice(1)) : PICS[id]()}</svg>`;
  }
};
})();
