// Tiny WCAG helpers (no deps). Colors are #rgb, #rrggbb or #rrggbbaa; alpha is composited over `over`.
export function parse(hex) {
  let h = hex.replace('#', ''); if (h.length === 3) h = [...h].map((c) => c + c).join('');
  const n = (i) => parseInt(h.slice(i, i + 2), 16);
  return { r: n(0), g: n(2), b: n(4), a: h.length === 8 ? n(6) / 255 : 1 };
}
export function over(fg, bg) { const f = parse(fg), b = parse(bg); const m = (x, y) => Math.round(x * f.a + y * (1 - f.a)); return { r: m(f.r, b.r), g: m(f.g, b.g), b: m(f.b, b.b), a: 1 }; }
const lin = (c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
const lum = ({ r, g, b }) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
export function contrast(fg, bg) {
  const b = parse(bg); const f = over(fg, bg); const [x, y] = [lum(f), lum(b)];
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}
