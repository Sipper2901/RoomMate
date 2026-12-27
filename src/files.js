// Filtyperne RoomMate kan læse og lave. Listen her bruges både i menuen og i teksterne
export const PICTURES = "JPG, PNG, WebP, GIF, BMP, SVG";
export const EXPORTS = ["png", "pdf", "svg"];
const ascii = (s) => Uint8Array.from(s, (c) => c.charCodeAt(0));
// En PDF på ét A4-ark med tegningen som billede
export function pdf(jpeg, w, h) {
  const wide = w > h, P = wide ? [842, 595] : [595, 842], m = 28, k = Math.min((P[0] - 2 * m) / w, (P[1] - 2 * m) / h), W = w * k, H = h * k, draw = `q ${W.toFixed(2)} 0 0 ${H.toFixed(2)} ${((P[0] - W) / 2).toFixed(2)} ${(P[1] - m - H).toFixed(2)} cm /I Do Q`;
  const objs = [["<</Type/Catalog/Pages 2 0 R>>"], ["<</Type/Pages/Kids[3 0 R]/Count 1>>"], [`<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${P[0]} ${P[1]}]/Resources<</XObject<</I 4 0 R>>>>/Contents 5 0 R>>`], [`<</Type/XObject/Subtype/Image/Width ${w}/Height ${h}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${jpeg.length}>>\nstream\n`, jpeg, "\nendstream"], [`<</Length ${draw.length}>>\nstream\n${draw}\nendstream`]];
  const out = [ascii("%PDF-1.4\n%\xe2\xe3\xcf\xd3\n")], at = []; let n = out[0].length; const put = (x) => { const u = typeof x === "string" ? ascii(x) : x; out.push(u); n += u.length; };
  objs.forEach((o, i) => { at.push(n); put(`${i + 1} 0 obj\n`); o.forEach(put); put("\nendobj\n"); });
  const x = n; put(`xref\n0 ${objs.length + 1}\n0000000000 65535 f \n${at.map((a) => `${String(a).padStart(10, "0")} 00000 n \n`).join("")}trailer\n<</Size ${objs.length + 1}/Root 1 0 R>>\nstartxref\n${x}\n%%EOF\n`);
  return new Blob(out, { type: "application/pdf" });
}
