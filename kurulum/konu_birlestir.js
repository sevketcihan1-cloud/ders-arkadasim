/* icerik/<konu>.json dosyalarından sitenin okuduğu dosyaları üretir.
   bun kurulum/konu_birlestir.js 5            -> ders/data/5-*.js, ders/detay/5-*.js, ders/data/ozet-5.js
   bun kurulum/konu_birlestir.js 5 kor KLASOR -> cevapsız soru kâğıtları (ikinci okuma için)
   bun kurulum/konu_birlestir.js 5 karsilastir KLASOR -> KLASOR/<konu>.cevap ile anahtarı karşılaştırır  */
const fs = require("fs"), path = require("path");
const KOK = path.dirname(__dirname), IC = path.join(KOK, "icerik"), DERS = path.join(KOK, "ders");
const sinif = process.argv[2], is = process.argv[3], klasor = process.argv[4];
const plan = JSON.parse(fs.readFileSync(path.join(IC, sinif + "-dersler.json"), "utf8"));

/* Şıkların sırası konu ve soru numarasından hesaplanır: her üretimde aynı çıkar. */
function rastgele(tohum) { let h = 2166136261; for (const c of tohum) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296; }; }
function karistir(q, tohum) {
  const r = rastgele(tohum), s = q.sec.map((_, i) => i);
  for (let i = s.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [s[i], s[j]] = [s[j], s[i]]; }
  const y = { s: q.s, sec: s.map((i) => q.sec[i]), d: s.indexOf(0), a: q.a };
  if (q.zor) y.zor = true; if (q.r) y.r = q.r; return y;
}
const eksik = [], konular = {};
for (const d in plan) for (const [, l] of plan[d]) for (const x of l) {
  const id = x.split(" ")[0], f = path.join(IC, id + ".json");
  if (!fs.existsSync(f)) { eksik.push(id); continue; }
  const k = JSON.parse(fs.readFileSync(f, "utf8")); k.ad = x.slice(id.length + 1).replace(/'/g, "’");
  k.sorular = k.sorular.map((q, i) => karistir(q, id + "/" + i)); konular[id] = k;
}
if (eksik.length) console.log("Henüz yazılmamış: " + eksik.join(" "));

if (is === "kor") {
  fs.mkdirSync(klasor, { recursive: true });
  for (const id in konular) {
    const k = konular[id];
    const blok = (b) => b.t === "resim" ? "[resim: " + JSON.stringify(b.r) + " | " + b.alt + "]" : b.t === "tablo" ? "[tablo] " + b.bas.join(" | ") + " // " + b.sat.map((s) => s.join(" | ")).join(" // ") : Array.isArray(b.m) ? "- " + b.m.join("\n- ") : b.m;
    const t = ["# " + id + " " + k.ad, "", "## ANLATIM", ...k.anlatim.map(blok)];
    (k.yollar || []).forEach((y) => t.push("", "## YOL " + y.tur + ": " + y.ad, ...y.bloklar.map(blok), "Soru: " + y.soru.s + " Doğru: " + y.soru.sec[0] + " Yanlış: " + y.soru.sec.slice(1).join(" / ") + " Açıklama: " + y.soru.a));
    if (k.etkinlik) t.push("", "## ETKİNLİK " + k.etkinlik.ad + " (" + k.etkinlik.sure + ")", "Malzeme: " + k.etkinlik.malzeme.join(", "), ...k.etkinlik.adimlar.map((x, i) => (i + 1) + ") " + x), "Kendine sor: " + k.etkinlik.bak.join(" / "), "Dikkat: " + (k.etkinlik.dikkat || "-"));
    if (k.kelimeler) t.push("", "## KELİMELER (resim, İngilizce, Türkçe, cümle, çevirisi)", ...k.kelimeler.map((x) => [x.s, x.en, x.tr, x.c, x.ct].join(" | ")));
    t.push("", "## DERİN", ...(k.derin || []), "", "## ÖRNEKLER", ...(k.ornekler || []).map((o) => o.soru + " => " + o.adimlar.join(" > ") + " = " + o.sonuc), "", "## HATALAR", ...(k.hatalar || []).map((x) => "Yanlış: " + x.yanlis + " Doğru: " + x.dogru), "", "## SORULAR (cevap anahtarı yok)");
    k.sorular.forEach((q, i) => t.push((i + 1) + ". " + q.s + (q.r ? " [resim: " + JSON.stringify(q.r) + "]" : ""), q.sec.map((s, j) => "ABCD"[j] + ") " + s).join("  ")));
    fs.writeFileSync(path.join(klasor, id + ".txt"), t.join("\n"));
  }
  console.log(Object.keys(konular).length + " soru kâğıdı yazıldı"); process.exit(0);
}
if (is === "karsilastir") {
  let fark = 0, n = 0;
  for (const id in konular) {
    const f = path.join(klasor, id + ".cevap"); if (!fs.existsSync(f)) { console.log(id + ": cevap dosyası yok"); fark++; continue; }
    const c = fs.readFileSync(f, "utf8").toUpperCase().match(/[ABCDX]/g) || [], S = konular[id].sorular;
    if (c.length !== S.length) { console.log(id + ": " + c.length + " cevap var, " + S.length + " olmalı"); fark++; continue; }
    S.forEach((q, i) => { n++; if (c[i] !== "ABCD"[q.d]) { fark++; console.log(id + " soru " + (i + 1) + ": okuyucu " + (c[i] === "X" ? "X (belirsiz)" : c[i] + " = " + q.sec["ABCD".indexOf(c[i])]) + " | anahtar " + q.sec[q.d] + " | " + q.s.slice(0, 160).replace(/\n/g, " ")); } });
  }
  console.log(n + " soru karşılaştırıldı, " + fark + " fark"); process.exit(fark ? 1 : 0);
}

// Bir testte aynı harf üst üste dört kez doğru çıkmasın. Yalnız yayın dosyasında: okuyucu kâğıdının sırası değişmez.
if (+sinif >= 7) for (const id in konular) konular[id].sorular.forEach((q, i, S) => {
  const j = i % 12;
  if (j > 2 && q.d === S[i - 1].d && q.d === S[i - 2].d && q.d === S[i - 3].d) { const y = (q.d + 1 + i % (q.sec.length - 1)) % q.sec.length; [q.sec[q.d], q.sec[y]] = [q.sec[y], q.sec[q.d]]; q.d = y; }
});

const ozet = {}; let toplam = 0, konuN = 0, ornekN = 0;
for (const d in plan) {
  const uniteler = [], detay = {}; ozet[d] = [];
  for (const [ad, l] of plan[d]) {
    const ks = l.map((x) => konular[x.split(" ")[0]]).filter(Boolean); if (!ks.length) continue;
    uniteler.push({ ad, konular: ks.map((k) => ({ id: k.id, ad: k.ad, simge: k.simge, ozet: k.ozet, anlatim: k.anlatim, kelimeler: k.kelimeler, etkinlik: k.etkinlik, sorular: k.sorular })) });
    ks.forEach((k) => { detay[k.id] = { derin: k.derin, ornekler: k.ornekler, hatalar: k.hatalar, yollar: k.yollar }; ozet[d].push([k.id, k.sorular.length]); toplam += k.sorular.length; konuN++; ornekN += (k.ornekler || []).length; });
  }
  if (!uniteler.length) { delete ozet[d]; continue; }
  const satir = (o) => JSON.stringify(o).replace(/\},\{"id"/g, '},\n{"id"').replace(/\},\{"s":/g, '},\n{"s":');
  fs.writeFileSync(path.join(DERS, "data", sinif + "-" + d + ".js"), "DERS_EKLE(" + satir({ sinif: +sinif, ders: d, uniteler }) + ");\n");
  fs.writeFileSync(path.join(DERS, "detay", sinif + "-" + d + ".js"), "DETAY_EKLE({\n" + Object.keys(detay).map((id) => JSON.stringify(id) + ": " + JSON.stringify(detay[id])).join(",\n") + "\n});\n");
}
fs.writeFileSync(path.join(DERS, "data", "ozet-" + sinif + ".js"), "/* Ana ekran için kısa liste: konu id'si ve soru sayısı. kurulum/konu_birlestir.js üretir. */\nOZET_EKLE(" + sinif + ", " + JSON.stringify(ozet) + ");\n");
console.log(sinif + ". sınıf: " + konuN + " konu, " + toplam + " soru, " + ornekN + " çözümlü örnek");
