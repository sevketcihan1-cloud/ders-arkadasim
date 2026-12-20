/* A1-B2 İngilizce kursu ünite dosyalarını denetler. Kullanım: bun kurulum/ing_denetle.js dosya.json [...] */
const fs = require("fs"), path = require("path");
const YENI = /[\u{1F6D6}\u{1F6D7}\u{1F6DC}-\u{1F6DF}\u{1F6FB}\u{1F6FC}\u{1F7F0}\u{1F90C}\u{1F972}\u{1F977}-\u{1F979}\u{1F9A3}\u{1F9A4}\u{1F9AB}-\u{1F9AD}\u{1F9CB}\u{1F9CC}\u{1FA74}-\u{1FA77}\u{1FA7B}\u{1FA7C}\u{1FA83}-\u{1FA8F}\u{1FA96}-\u{1FAFF}]/gu;
const duz = (s) => String(s).replace(/\*\*/g, "").replace(/\s+/g, " ").trim().toLowerCase();
const UZ = { a1: [60, 125, 8], a2: [105, 190, 10], b1: [170, 290, 12], b2: [250, 420, 14] };
let kotu = 0;
for (const d of process.argv.slice(2)) {
  const h = [], ad = path.basename(d, ".json"), sv = ad.slice(0, 2), e = (m) => h.push(m); let k;
  try { k = JSON.parse(fs.readFileSync(d, "utf8")); } catch (x) { console.log("HATA " + ad + ": JSON bozuk: " + x.message); kotu++; continue; }
  const ham = JSON.stringify(k), A = sv[0] === "a";
  if (k.id !== ad || !UZ[sv]) e("id dosya adıyla aynı olmalı");
  if (/<\/?[a-z]/i.test(ham)) e("HTML var");
  const ye = ham.match(YENI); if (ye) e("yeni emoji: " + [...new Set(ye)].join(" "));
  const Y = (x, yer) => { if (typeof x !== "string" || !x.trim()) return e(yer + ": boş metin"); if ((x.match(/\*\*/g) || []).length % 2) e(yer + ": kapanmamış **"); if (/(^|[^_])__([^_]|$)|____/.test(x)) e(yer + ": boşluk tam ___ olmalı"); };
  const L = (x, a, b, yer) => { if (!Array.isArray(x) || x.length < a || x.length > b) { e(yer + ": " + a + "-" + b + " öğe olmalı, " + (x && x.length)); return Array.isArray(x) ? x : []; } return x; };
  for (const a of ["ad", "en", "simge", "konu", "ozet"]) Y(k[a], a);
  L(k.hedef, 3, 4, "hedef").forEach((x) => Y(x, "hedef"));
  const blok = (b, yer) => {
    if (["p", "baslik", "ipucu"].includes(b.t)) Y(b.m, yer);
    else if (b.t === "liste") L(b.m, 1, 12, yer).forEach((x) => Y(x, yer));
    else if (b.t === "ornek") L(b.m, 1, 10, yer).forEach((x) => L(x, 2, 2, yer + " örnek").forEach((z) => Y(z, yer)));
    else if (b.t === "tablo") { L(b.bas, 2, 4, yer + " başlık"); L(b.sat, 1, 14, yer + " satır").forEach((r) => { if (r.length !== b.bas.length) e(yer + ": tablo sütun sayısı"); r.forEach((z) => { if (typeof z !== "string") e(yer + ": hücre yazı olmalı"); }); }); }
    else if (b.t === "formul") L(b.m, 2, 6, yer).forEach((x) => L(x, 2, 2, yer + " kutu").forEach((z) => Y(z, yer)));
    else if (b.t === "konusma") L(b.m, 2, 14, yer).forEach((x) => L(x, 3, 3, yer + " satır").forEach((z) => Y(z, yer)));
    else if (b.t === "kopru") { L(b.tr, 1, 10, yer); L(b.en, 1, 10, yer); }
    else if (b.t === "zaman") L(b.m, 2, 5, yer).forEach((x) => L(x, 2, 2, yer).forEach((z) => Y(z, yer)));
    else e(yer + ": bilinmeyen blok " + b.t);
  };
  const an = L(k.anlatim, 8, 14, "anlatim"); an.forEach((b, i) => blok(b, "anlatim " + (i + 1)));
  for (const [t, n] of [["tablo", 1], ["ornek", 2], ["ipucu", 1]]) if (an.filter((b) => b.t === t).length < n) e("anlatim: en az " + n + " " + t);
  const gor = {}; let uzun = 0, tum = 0;
  const soru = (q, n, yer) => {
    if (!q) return e(yer + ": soru yok"); Y(q.s, yer); Y(q.a, yer + " açıklama");
    const s = L(q.sec, n, n, yer + " şık"); s.forEach((x) => Y(x, yer + " şık"));
    if (new Set(s.map((x) => String(x).replace(/\s+/g, " ").trim())).size !== s.length) e(yer + ": aynı iki şık");
    const u = duz(q.s) + "|" + duz(s[0]); if (gor[u]) e(yer + ": yinelenen soru (" + gor[u] + ")"); gor[u] = yer;
    if (/\b([ABCD]\) |[ABCD] şıkkı|ilk şık|birinci şık)/.test(q.a)) e(yer + ": açıklama şık sırasından söz ediyor");
    if (n === 4) { tum++; if (s.slice(1).every((x) => String(x).length < String(s[0]).length)) uzun++; }
  };
  L(k.yollar, 4, 4, "yollar").forEach((y, i) => { if (y.tur !== ["kopru", "sahne", "formul", "kalip"][i]) e("yollar sırası: kopru, sahne, formul, kalip"); Y(y.ad, "yol"); L(y.bloklar, 2, 6, "yol " + y.tur).forEach((b) => blok(b, "yol " + y.tur)); soru(y.soru, 3, "yol " + y.tur + " soru"); });
  L(k.hatalar, 5, 6, "hatalar").forEach((x) => { Y(x.yanlis, "hata"); Y(x.dogru, "hata"); Y(x.neden, "hata"); if (x.yanlis === x.dogru) e("hata: yanlış ile doğru aynı"); });
  const ken = new Set(), ktr = new Set();
  L(k.kelimeler, 16, 18, "kelimeler").forEach((x) => {
    for (const a of ["en", "tr", "s", "c", "ct"].concat(A ? ["ok"] : [])) Y(x[a], "kelime " + x.en + " " + a);
    if (!duz(x.c || "").includes(duz(x.f || x.en || "?"))) e("kelime " + x.en + ": örnek cümlede geçmiyor (gerekirse f ekle)");
    if (ken.has(duz(x.en))) e("kelime iki kez: " + x.en); ken.add(duz(x.en)); if (ktr.has(duz(x.tr))) e("aynı Türkçe iki kez: " + x.tr); ktr.add(duz(x.tr));
  });
  const cs = new Set();
  L(k.cumleler, 14, 16, "cumleler").forEach((x) => { Y(x.en, "cümle"); Y(x.tr, "cümle"); const n = String(x.en).split(/\s+/).length; if (n < 3 || n > 13) e("cümle uzunluğu (" + n + "): " + x.en); if (cs.has(duz(x.en))) e("cümle iki kez: " + x.en); cs.add(duz(x.en)); if (x.alt && !Array.isArray(x.alt)) e("alt dizi olmalı"); });
  if (k.okuma) { const w = L(k.okuma.metin, 1, 8, "okuma metin").join(" ").split(/\s+/).length; if (UZ[sv] && (w < UZ[sv][0] || w > UZ[sv][1])) e("okuma " + w + " kelime, beklenen " + UZ[sv].slice(0, 2).join("-")); Y(k.okuma.ad, "okuma ad"); L(k.okuma.sorular, 6, 6, "okuma soruları").forEach((q, i) => soru(q, 4, "okuma " + (i + 1))); } else e("okuma yok");
  if (k.dinleme) { L(k.dinleme.satir, UZ[sv] ? UZ[sv][2] : 8, 20, "dinleme satır").forEach((x) => L(x, 2, 2, "dinleme satırı")); Y(k.dinleme.ad, "dinleme ad"); L(k.dinleme.sorular, 6, 6, "dinleme soruları").forEach((q, i) => soru(q, 4, "dinleme " + (i + 1))); } else e("dinleme yok");
  if (k.yazma) { Y(k.yazma.gorev, "yazma"); Y(k.yazma.ornek, "yazma örnek"); L(k.yazma.kalip, 3, 6, "yazma kalıp"); L(k.yazma.kontrol, 3, 5, "yazma kontrol"); } else e("yazma yok");
  if (k.konusma) { Y(k.konusma.gorev, "konuşma"); L(k.konusma.sorular, 5, 6, "konuşma").forEach((x) => L(x, 3, 3, "konuşma").forEach((z) => Y(z, "konuşma"))); } else e("konusma yok");
  L(k.sorular, 40, 40, "sorular").forEach((q, i) => soru(q, 4, "soru " + (i + 1)));
  L(k.yazmali, 12, 12, "yazmali").forEach((q, i) => { Y(q.s, "yazmalı"); Y(q.a, "yazmalı açıklama"); if ((String(q.s).match(/___/g) || []).length !== 1) e("yazmalı " + (i + 1) + ": tam bir ___ olmalı"); L(q.c, 1, 8, "yazmalı cevap").forEach((c) => { Y(c, "yazmalı cevap"); if (String(c).split(/\s+/).length > 6) e("yazmalı " + (i + 1) + ": cevap uzun"); }); });
  if (tum && uzun / tum > 0.45) e("doğru şık " + tum + " sorunun " + uzun + " tanesinde tek başına en uzun; %45 altına indir");
  console.log((h.length ? "HATA " : "TAMAM ") + ad + (h.length ? "\n  - " + h.slice(0, 30).join("\n  - ") : "")); if (h.length) kotu++;
}
process.exit(kotu ? 1 : 0);
