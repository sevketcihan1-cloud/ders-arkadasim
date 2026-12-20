/* 5-8. sınıf konu dosyalarını (icerik/<konu>.json) denetler.
   Kullanım: bun kurulum/konu_denetle.js icerik/5mat-01.json [...]   */
const fs = require("fs"), path = require("path");
// çizimleri gerçekten çalıştırabilmek için sayfadaki iki dosya yüklenir
global.window = global.window || {}; ["resimler.js", "resimler-8.js"].forEach((f) => (0, eval)(fs.readFileSync(path.join(__dirname, "../ders", f), "utf8")));
const BLOK = ["p", "baslik", "liste", "ornek", "ipucu", "tablo", "resim"];
const SEKIL = ["kare", "dikdortgen", "ucgen", "daire", "besgen", "altigen", "kup", "dikdortgenprizma", "silindir", "koni", "kure"];
const AY = ["yeniay", "hilal-buyuyen", "ilkdordun", "siskin-buyuyen", "dolunay", "siskin-kuculen", "sondordun", "hilal-kuculen"];
const TEST = { 3: 3, 4: 3, 5: 4, 6: 4, 7: 4, 8: 5 };
const yazi = (x, en) => typeof x === "string" && x.trim().length > 0 && x.length <= en;
const say = (x) => typeof x === "number" && isFinite(x);
const nok = (l, n) => Array.isArray(l) && l.length === n && l.every(say), ETK = (l, n, en) => l === undefined || (Array.isArray(l) && l.length <= n && l.every((x) => typeof x === "string" && x.length <= en));
const RESIM = {
  emoji: (r) => yazi(r.m, 80),
  kesir: (r) => r.pay >= 0 && r.payda >= 1 && r.pay <= r.payda && r.payda <= 12 && ["daire", "cubuk"].includes(r.sekil),
  saat: (r) => r.saat >= 0 && r.saat <= 23 && r.dakika >= 0 && r.dakika < 60,
  dogru: (r) => r.son > r.bas && r.adim > 0 && Math.round((r.son - r.bas) / r.adim) <= 12 && (r.isaret || []).every((v) => Math.abs((v - r.bas) / r.adim - Math.round((v - r.bas) / r.adim)) < 1e-6 && v >= r.bas && v <= r.son),
  sekil: (r) => SEKIL.includes(r.ad),
  grafik: (r) => Array.isArray(r.veri) && r.veri.length >= 2 && r.veri.length <= 6 && r.veri.every((v) => yazi(v[0], 20) && say(v[1]) && v[1] >= 0),
  pasta: (r) => Array.isArray(r.veri) && r.veri.length >= 2 && r.veri.length <= 6 && r.veri.every((v) => yazi(v[0], 24) && v[1] > 0),
  basamak: (r) => Number.isInteger(r.sayi) && r.sayi >= 0 && r.sayi < 1e9,
  aci: (r) => r.derece >= 10 && r.derece <= 170,
  kareli: (r) => r.en >= 1 && r.en <= 12 && r.boy >= 1 && r.boy <= 10 && (r.boyali === undefined || (r.boyali >= 0 && r.boyali <= r.en * r.boy)),
  yuzluk: (r) => Number.isInteger(r.n) && r.n >= 0 && r.n <= 100,
  olculu: (r) => ["dikdortgen", "kare"].includes(r.ad) && yazi(r.en, 12) && yazi(r.boy, 12),
  cubukmodel: (r) => Array.isArray(r.satir) && r.satir.length >= 1 && r.satir.length <= 3 && r.satir.every((s) => Array.isArray(s.parca) && s.parca.length >= 1 && s.parca.length <= 10 && s.parca.every((p) => p.oran > 0 && typeof p.m === "string" && p.m.length <= 14)),
  dogrular: (r) => ["paralel", "dik", "kesisen"].includes(r.durum) && (r.durum !== "kesisen" || (r.derece >= 20 && r.derece <= 160)),
  cember: (r) => ["yaricap", "cap", "kiris", "merkez"].includes(r.goster) && (r.m === undefined || yazi(r.m, 12)),
  akis: (r) => Array.isArray(r.adim) && r.adim.length >= 2 && r.adim.length <= 6 && r.adim.every((a) => yazi(a, 60)),
  sema: (r) => Array.isArray(r.adim) && r.adim.length >= 1 && r.adim.length <= 7 && r.adim.every((a) => ["uc", "veri", "islem", "karar"].includes(a.s) && yazi(a.m, 44) && (a.hayir === undefined || (a.s === "karar" && yazi(a.hayir, 34)))),
  geo: (r) => Array.isArray(r.k) && r.k.length >= 3 && r.k.length <= 8 && r.k.every((p) => p.length === 3 && typeof p[0] === "string" && p[0].length <= 2 && isFinite(p[1]) && isFinite(p[2])) && ["kenar", "aci"].every((x) => r[x] === undefined || (Array.isArray(r[x]) && r[x].length === r.k.length && r[x].every((t) => typeof t === "string" && t.length <= 8))) && (!r.kos || r.k.length === 4) && (r.yuk === undefined || (Number.isInteger(r.yuk[0]) && r.yuk[0] < r.k.length && isFinite(r.yuk[1]) && typeof r.yuk[2] === "string" && r.yuk[2].length <= 8)),
  kesen: (r) => r.derece >= 40 && r.derece <= 140 && ["ust", "alt"].every((x) => r[x] === undefined || (Array.isArray(r[x]) && r[x].length === 4 && r[x].every((t) => typeof t === "string" && t.length <= 5))),
  kuvvet: (r) => yazi(r.cisim, 10) && ["sol", "sag", "yukari", "asagi"].some((y) => r[y]) && ["sol", "sag", "yukari", "asagi"].every((y) => r[y] === undefined || (Array.isArray(r[y]) && r[y].length <= (y === "sol" || y === "sag" ? 3 : 1) && r[y].every((k) => yazi(k[0], 12) && k[1] > 0))),
  tutulma: (r) => ["gunes", "ay"].includes(r.ad),
  yansima: (r) => r.aci >= 15 && r.aci <= 75 && ["gel", "yan", "yuzey"].every((x) => r[x] === undefined || yazi(r[x], 5)) && (r.ad === undefined || (Array.isArray(r.ad) && r.ad.length === 3)),
  ayna: (r) => ["duz", "cukur", "tumsek"].includes(r.ad),
  prizma: () => true,
  simetri: (r) => r.en >= 2 && r.en <= 14 && r.boy >= 2 && r.boy <= 12 && ["k", "k2"].every((x) => r[x] === undefined || (r[x].length <= 8 && r[x].every((p) => p.length === 3 && p[1] >= 0 && p[1] <= r.en && p[2] >= 0 && p[2] <= r.boy))) && r.k.length > 0 && (r.eksen === undefined || r.eksen.length === 4),
  kupler: (r) => Array.isArray(r.kat) && r.kat.length >= 1 && r.kat.length <= 4 && r.kat.every((l) => l.length === r.kat[0].length && l.length <= 5 && l.every((y) => Number.isInteger(y) && y >= 0 && y <= 4)),
  izgara: (r) => Array.isArray(r.satir) && r.satir.length >= 1 && r.satir.length <= 7 && r.satir.every((l) => typeof l === "string" && l.length === r.satir[0].length && l.length >= 1 && l.length <= 9),
  kutu: (r) => [r.en, r.boy, r.yuk].every((x) => x > 0 && x <= 1000) && (!r.kup || [r.en, r.boy, r.yuk].every((x) => Number.isInteger(x) && x <= 8)) && (r.yazi === undefined || (r.yazi.length === 3 && r.yazi.every((t) => t.length <= 8))),
  acinim: (r) => [r.en, r.boy, r.yuk].every((x) => x > 0) && (r.yazi === undefined || (r.yazi.length === 3 && r.yazi.every((t) => t.length <= 8))),
  dilim: (r) => r.derece >= 10 && r.derece <= 360 && (r.m === undefined || r.m.length <= 8) && (r.yazi === undefined || r.yazi.length <= 5),
  esitsizlik: (r) => r.aralik ? r.son - r.bas <= 14 && nok(r.aralik, 2) && r.aralik[0] >= r.bas && r.aralik[1] <= r.son && r.aralik[0] < r.aralik[1] && Array.isArray(r.dolu) && r.dolu.length === 2 : Number.isInteger(r.bas) && Number.isInteger(r.son) && r.son - r.bas >= 4 && r.son - r.bas <= 12 && r.uc > r.bas && r.uc < r.son && ["sag", "sol"].includes(r.yon) && typeof r.dolu === "boolean",
  terazi: (r) => yazi(r.sol, 18) && yazi(r.sag, 18),
  kirilma: (r) => r.gel >= 0 && r.gel <= 75 && r.kir >= 0 && r.kir <= 80 && (r.gel === 0) === (r.kir === 0) && yazi(r.ust, 10) && yazi(r.alt, 10),
  mercek: (r) => ["ince", "kalin"].includes(r.ad),
  atom: (r) => r.kat.length >= 1 && r.kat.length <= 3 && r.kat.every((s, i) => s >= 1 && s <= [2, 8, 8][i]),
  molekul: (r) => r.at.length >= 1 && r.at.length <= 16 && r.at.every((a) => /^(H|O|C|N|S|Cl|Fe|Cu|Na|He|Ne)$/.test(a[0]) && a[1] >= 0 && a[1] <= 9 && a[2] >= 0 && a[2] <= 6) && (r.bag || []).every((b) => r.at[b[0]] && r.at[b[1]]),
  periyodik: (r) => r.genis ? (r.yer || []).every((y) => yazi(y[0], 3) && y[1] >= 1 && y[1] <= 18 && y[2] >= 1 && y[2] <= 7 && !(y[2] === 1 && y[1] > 1 && y[1] < 18) && !(y[2] < 4 && y[1] > 2 && y[1] < 13)) : (r.isaret || []).every((s) => typeof s === "string"),
  yukler: (r) => r.cisim.length >= 1 && r.cisim.length <= 3 && r.cisim.every((c) => yazi(c[0], 14) && c[1] >= 0 && c[1] <= 6 && c[2] >= 0 && c[2] <= 6),
  cizgi: (r) => Array.isArray(r.veri) && r.veri.length >= 3 && r.veri.length <= 8 && r.veri.every((v) => yazi(v[0], 10) && say(v[1]) && v[1] >= 0),
  zaman: (r) => Array.isArray(r.olay) && r.olay.length >= 2 && r.olay.length <= 6 && r.olay.every((o) => yazi(o[0], 16) && yazi(o[1], 44)),
  devre: (r) => r.pil >= 1 && r.pil <= 3 && r.ampul >= 1 && r.ampul <= 3 && typeof r.anahtar === "boolean",
  ay: (r) => AY.includes(r.evre),
  olasilik: (r) => r.yer >= 0 && r.yer <= 1,
  dinamometre: (r) => r.son > 0 && r.deger >= 0 && r.deger <= r.son,
  hucre: (r) => ["bitki", "hayvan"].includes(r.ad),
  venn: (r) => yazi(r.a, 18) && yazi(r.b, 18) && [r.ayriA, r.ayriB, r.ortak].every((l) => Array.isArray(l) && l.length <= 3 && l.every((x) => yazi(x, 20))),
  koordinat: (r) => { if (!nok(r.x, 2) || !nok(r.y, 2)) return false; const ax = r.adimx || 1, ay = r.adimy || 1, t = (v) => Math.abs(v - Math.round(v)) < 1e-6, nx = (r.x[1] - r.x[0]) / ax, ny = (r.y[1] - r.y[0]) / ay, ic = (x, y) => say(x) && say(y) && x >= r.x[0] && x <= r.x[1] && y >= r.y[0] && y <= r.y[1];
    return nx >= 2 && nx <= 12 && t(nx) && ny >= 2 && ny <= 12 && t(ny) && [r.nokta, r.sekil, r.sekil2].every((l) => (l || []).length <= 8 && (l || []).every((p) => typeof p[0] === "string" && p[0].length <= 12 && ic(p[1], p[2]))) && (r.dogru || []).length <= 3 && (r.dogru || []).every((q) => nok(q.slice(0, 4), 4) && ic(q[0], q[1]) && ic(q[2], q[3]) && (q[0] !== q[2] || q[1] !== q[3])) && (r.kirik || []).length <= 3 && (r.kirik || []).every((q) => q.filter((p) => typeof p !== "string").every((p) => ic(p[0], p[1]))) && [r.eksen, r.dikuc].every((q) => !q || (nok(q, 4) && ic(q[0], q[1]) && ic(q[2], q[3]))); },
  pisagor: (r) => r.a > 0 && r.b > 0 && Math.max(r.a / r.b, r.b / r.a) <= 4 && ETK(r.kenar, 3, 8) && ETK(r.alan, 3, 8) && (!r.izgara || (Number.isInteger(r.a) && Number.isInteger(r.b) && Math.max(r.a, r.b) <= 12)),
  cisim: (r) => ["silindir", "koni", "piramit", "prizma"].includes(r.ad) && r.h > 0 && (r.r === undefined || r.r > 0) && (r.n === undefined || (r.n >= 3 && r.n <= 6)) && Object.keys(r.yazi || {}).every((k) => ["r", "h", "a", "anadogru", "yanyukseklik"].includes(k)) && (r.goster || []).every((k) => ["r", "h", "anadogru", "yanyukseklik"].includes(k)),
  cisimacinim: (r) => r.ad === "silindir" ? r.r > 0 && r.h > 0 : r.ad === "koni" ? r.r > 0 && r.l > r.r : r.ad === "prizma" ? r.a > 0 && r.h > 0 && (r.n || 4) >= 3 && (r.n || 4) <= 6 : r.ad === "piramit" && r.a > 0 && (r.n || 4) >= 3 && (r.n || 4) <= 6 && r.y > r.a / 2 / Math.tan(Math.PI / (r.n || 4)),
  alanmodeli: (r) => r.kesik ? ETK(r.kesik, 2, 6) && r.kesik.length === 2 : ETK(r.ust, 3, 6) && r.ust.length > 0 && ETK(r.sol, 3, 6) && r.sol.length > 0 && (!r.ic || (r.ic.length === r.sol.length && r.ic.every((s) => ETK(s, 3, 8) && s.length === r.ust.length))) && (!r.oran || r.oran.length === r.ust.length),
  cokgrafik: (r) => ["sutun", "cizgi"].includes(r.bicim) && Array.isArray(r.grup) && r.grup.length >= 2 && r.grup.length <= 3 && ETK(r.grup, 3, 12) && r.veri.length >= 2 && r.veri.length <= 8 && r.veri.every((v) => yazi(v[0], 14) && v.length === r.grup.length + 1 && v.slice(1).every((x) => say(x) && x >= 0)),
  punnett: (r) => ETK(r.ust, 2, 2) && ETK(r.sol, 2, 2) && r.ust.length === 2 && r.sol.length >= 1 && (!r.ic || (r.ic.length === r.sol.length && r.ic.every((s) => ETK(s, 2, 4)))),
  dna: (r) => r.nukleotid ? r.baz === undefined || "ATGS".includes(r.baz) : /^[ATGS?]{2,7}$/.test(r.sol) && /^[ATGS? ]{2,7}$/.test(r.sag) && r.sol.length === r.sag.length && [...r.sol].every((h, i) => h === "?" || "? ".includes(r.sag[i]) || { A: "T", T: "A", G: "S", S: "G" }[h] === r.sag[i]) && (!r.esleme || !/[? ]/.test(r.sol + r.sag)),
  mevsim: (r) => ETK(r.ad, 4, 12) && (!r.ad || r.ad.length === 4) && (r.konum || []).every((k) => ["21 Haziran", "23 Eylül", "21 Aralık", "21 Mart"].includes(k)),
  isinyuzey: (r) => Array.isArray(r.aci) && r.aci.length >= 1 && r.aci.length <= 2 && r.aci.every((a) => a >= 25 && a <= 90) && ETK(r.yazi, 2, 14),
  makara: (r) => ["sabit", "hareketli"].includes(r.ad) || (r.ad === "palanga" && r.ip >= 2 && r.ip <= 4),
  kaldirac: (r) => r.boy >= 4 && r.boy <= 12 && r.destek >= 0 && r.destek <= r.boy && r.yuk[0] >= 0 && r.yuk[0] <= r.boy && yazi(r.yuk[1], 8) && (!r.kuvvet || (r.kuvvet[0] >= 0 && r.kuvvet[0] <= r.boy && r.kuvvet[0] !== r.yuk[0] && ["asagi", "yukari"].includes(r.kuvvet[2]))),
  egikduzlem: (r) => r.dikey > 0 && r.yatay >= r.dikey && r.yatay <= r.dikey * 8 && ETK(r.yazi, 4, 10),
  cikrik: (r) => r.kol > r.silindir && r.silindir > 0 && ETK(r.yazi, 2, 8) && ETK(r.olcu, 2, 8),
  kap: (r) => r.kaplar.length >= 1 && r.kaplar.length <= 3 && r.kaplar.every((k) => ["duz", "genisleyen", "daralan"].includes(k.bicim) && k.sivi > 0 && k.sivi <= 10 && (k.nokta || []).every((n) => yazi(n[0], 4) && n[1] > 0 && n[1] <= k.sivi) && (k.delik || []).every((d) => d > 0 && d < k.sivi)),
  cendere: (r) => r.kucuk > 0 && r.buyuk > r.kucuk && ETK(r.yazi, 2, 8) && ETK(r.olcu, 2, 12),
  besinagi: (r) => r.dugum.length >= 3 && r.dugum.length <= 9 && r.dugum.every((d) => yazi(d[0], 26) && d[1] >= 0 && d[1] <= 3 && d[2] >= 0 && d[2] <= 4) && new Set(r.dugum.map((d) => d[1] + "," + d[2])).size === r.dugum.length && r.ok.every((o) => r.dugum[o[0]] && r.dugum[o[1]] && o[0] !== o[1] && (!o[2] || o[2].length <= 14)),
  carpanagaci: (r) => { let n = r.sayi, k = 0; if (!Number.isInteger(n) || n < 4 || n > 999) return false; for (let p = 2; n > 1; p++) while (n % p === 0) { n /= p; k++; } return k >= 2 && k <= 6; },
  ph: (r) => (r.isaret || []).length <= 5 && (r.isaret || []).every((s) => yazi(s[0], 14) && s[1] >= 0 && s[1] <= 14),
  zeminiz: (r) => r.cisim.length >= 1 && r.cisim.length <= 4 && r.cisim.every((c) => yazi(c[0], 4) && c[1] >= 1 && c[1] <= 5 && c[2] >= 1 && c[2] <= 6 && c[3] >= 0 && c[3] <= 5),
  ekopiramit: (r) => ETK(r.kat, 5, 26) && r.kat.length >= 3,
  kureler: (r) => r.kure.length >= 1 && r.kure.length <= 3 && r.kure.every((k) => yazi(k[0], 6) && k[1] >= 0 && k[1] <= 8 && k[2] >= 0 && k[2] <= 8) && (!r.cubuk || ["+", "-"].includes(r.cubuk)),
  kumeler: (r) => ETK(r.ic, 4, 20) && r.ic.length >= 2 && yazi(r.dis, 30),
  harita: (r) => { const { yer, taban } = global.window.RESIM8, b = taban[r.taban]; return !!b && r.yer.length >= 1 && r.yer.length <= 9 && new Set(r.yer.map((y) => y[0])).size === r.yer.length && r.yer.every((y) => { const n = typeof y[2] === "number" ? [y[2], y[3]] : yer[y[0]]; return n && n[0] > b[0] && n[0] < b[1] && n[1] > b[2] && n[1] < b[3] && ["sehir", "cephe", "savas", "bolge"].includes(y[1]); }) && (r.ok || []).length <= 8 && (r.ok || []).every((o) => r.yer[o[0]] && r.yer[o[1]]) && (r.gizli || []).every((g) => r.yer.some((y) => y[0] === g)); },
  oge: (r) => r.parca.length >= 2 && r.parca.length <= 7 && r.parca.every((p) => yazi(p[0], 36) && (p[1] === undefined || p[1].length <= 24)) && (r.gizli || []).every((g) => r.parca[g]),
  belge: (r) => ["gazete", "mektup", "kanun", "ani", "afis", "tutanak", "soylev"].includes(r.cins) && yazi(r.metin, 380) && ["Sadeleştirildi.", "Bu ders için yazıldı."].includes(r.not),
  nedensonuc: (r) => ETK(r.sebep, 4, 42) && r.sebep.length >= 1 && ETK(r.sonuc, 4, 42) && r.sonuc.length >= 1 && yazi(r.olay, 40),
};
const kucuk = (s) => String(s).replace(/\*\*/g, "").replace(/\s+/g, " ").trim().toLocaleLowerCase("tr");

/* Şıktaki sayıyı okur: "48 306", "2,5 kg", "3/4", "2 tam 3/4", "%35" */
function sayiOku(s) {
  let t = String(s).replace(/\*\*/g, "").replace(/−/g, "-").replace(/(\d)[ .\u00a0](?=\d{3}(?!\d))/g, "$1").replace(/(\d),(\d)/g, "$1.$2"), m;
  if ((m = /(\d+) tam (\d+)\/(\d+)/.exec(t))) return +m[1] + m[2] / m[3];
  if ((m = /(-?\d+)\/(\d+)/.exec(t))) return m[1] / m[2];
  if ((m = /-?\d+(?:\.\d+)?/.exec(t))) return +m[0];
  return null;
}
function denetle(dosya) {
  const h = [], hata = (m) => h.push(m), ad = path.basename(dosya, ".json");
  let k;
  try { k = JSON.parse(fs.readFileSync(dosya, "utf8")); } catch (e) { console.log("HATA " + ad + ": JSON bozuk: " + e.message); return 1; }
  const ham = JSON.stringify(k), sinif = +ad[0], tur = /^\d(gor|muz|bed)-/.test(ad) ? "hafif" : /^\dreh-/.test(ad) ? "testsiz" : "tam",
    adet = tur === "testsiz" ? 0 : (tur === "hafif" ? 2 : TEST[sinif] || 4) * 12, mat = /^\dmat-/.test(ad);
  if (!/^[3-8][a-z]{3}-\d\d$/.test(ad) || k.id !== ad) hata("id dosya adıyla aynı ve 5mat-01 biçiminde olmalı");
  if (/<\/?[a-z]/i.test(ham)) hata("metinde HTML var");
  const yeniEmoji = ham.match(/[\u{1F6D6}\u{1F6D7}\u{1F6DC}-\u{1F6DF}\u{1F6FB}\u{1F6FC}\u{1F7F0}\u{1F90C}\u{1F972}\u{1F977}-\u{1F979}\u{1F9A3}\u{1F9A4}\u{1F9AB}-\u{1F9AD}\u{1F9CB}\u{1F9CC}\u{1FA74}-\u{1FA77}\u{1FA7B}\u{1FA7C}\u{1FA83}-\u{1FA8F}\u{1FA96}-\u{1FAFF}]/gu);
  if (yeniEmoji) hata("eski bilgisayarlarda görünmeyen yeni emoji: " + [...new Set(yeniEmoji)].join(" "));
  if (/[A-Za-zÇĞİÖŞÜçğıöşü]"[^,:\]}]/.test("")) hata("");
  for (const [a, en] of [["ad", 60], ["simge", 8], ["ozet", 200]]) if (!yazi(k[a], en)) hata(a + " eksik ya da uzun");
  const metin = (m, yer) => { if (typeof m !== "string" || !m.trim()) return hata(yer + ": boş metin"); if ((m.match(/\*\*/g) || []).length % 2) hata(yer + ": kapanmamış **"); };
  const resim = (r, yer) => { if (!r || !RESIM[r.tur]) return hata(yer + ": bilinmeyen resim türü " + (r && r.tur)); let ok = false; try { ok = RESIM[r.tur](r); } catch (e) {} if (!ok) return hata(yer + ": resim hatalı " + JSON.stringify(r)); if (window.RESIM58[r.tur]) { let c = ""; try { c = window.RESIM58[r.tur](r); } catch (e) { c = "NaN"; } if (/NaN|undefined|Infinity/.test(c)) hata(yer + ": resim çizilemedi " + JSON.stringify(r)); } };
  const bloklar = (l, yer, az, cok) => {
    if (!Array.isArray(l) || l.length < az || l.length > cok) return hata(yer + ": " + az + "-" + cok + " blok olmalı (" + (l || []).length + ")");
    l.forEach((b, i) => {
      const y = yer + " blok " + (i + 1);
      if (!BLOK.includes(b.t)) return hata(y + ": bilinmeyen tür " + b.t);
      if (b.t === "resim") { resim(b.r, y); if (!yazi(b.alt, 200)) hata(y + ": alt yazısı yok"); }
      else if (b.t === "liste") { if (!Array.isArray(b.m) || b.m.length < 2) hata(y + ": liste kısa"); else b.m.forEach((x) => metin(x, y)); }
      else if (b.t === "tablo") { if (!Array.isArray(b.bas) || !Array.isArray(b.sat) || b.bas.length > 4 || b.sat.length < 2 || b.sat.some((s) => s.length !== b.bas.length)) hata(y + ": tablo hatalı"); }
      else metin(b.m, y);
    });
  };
  bloklar(k.anlatim, "anlatim", tur === "tam" ? 8 : 6, 14);
  if ((k.anlatim || []).filter((b) => b.t === "resim").length < (tur === "tam" ? 2 : 1)) hata("anlatim: en az " + (tur === "tam" ? 2 : 1) + " resim");
  const D = k.derin, O = k.ornekler, H = k.hatalar;
  const E = k.etkinlik;
  if (tur !== "tam" || E) if (!E || !yazi(E.ad, 70) || !yazi(E.sure, 20) || !Array.isArray(E.malzeme) || E.malzeme.length > 8 || !Array.isArray(E.adimlar) || E.adimlar.length < 3 || E.adimlar.length > 7 || E.adimlar.some((x) => !yazi(x, 260)) || !Array.isArray(E.bak) || E.bak.length < 2 || E.bak.length > 4 || (E.dikkat !== undefined && !yazi(E.dikkat, 250))) hata("etkinlik: {ad, sure, malzeme[0-8], adimlar[3-7], bak[2-4], dikkat?}");
  if (tur !== "tam") {
    for (const x of ["yollar", "derin", "ornekler"]) if (x in k) hata(x + " bu derste olmaz");
  } else {
  if (!Array.isArray(k.yollar) || k.yollar.length !== 3) hata("yollar: 3 yol olmalı");
  else k.yollar.forEach((y, i) => {
    const yr = "yol " + (i + 1);
    if (y.tur !== ["model", "gunluk", "ulke"][i]) hata(yr + ": tur sırası model, gunluk, ulke olmalı");
    if (!yazi(y.ad, 70)) hata(yr + ": ad yok"); bloklar(y.bloklar, yr, 3, 6);
    const s = y.soru; if (!s || !yazi(s.s, 300) || !Array.isArray(s.sec) || s.sec.length !== 3 || new Set(s.sec.map(kucuk)).size !== 3 || !yazi(s.a, 300)) hata(yr + ": soru {s, sec[3], a} olmalı (doğru şık ilk sırada)");
  });
  if (!Array.isArray(D) || D.length < 3 || D.length > 5 || D.some((p) => typeof p !== "string" || p.length < 120 || p.length > 600)) hata("derin: 120-600 harflik 3-5 paragraf");
  if (!Array.isArray(O) || O.length < 3 || O.length > 5 || O.some((o) => !yazi(o.soru, 500) || !Array.isArray(o.adimlar) || o.adimlar.length < 2 || o.adimlar.length > 6 || !yazi(o.sonuc, 250))) hata("ornekler: {soru, adimlar[2-6], sonuc} 3-5 tane");
  }
  if (tur !== "testsiz" || H) if (!Array.isArray(H) || H.length < 3 || H.length > 4 || H.some((x) => !yazi(x.yanlis, 300) || !yazi(x.dogru, 400))) hata("hatalar: {yanlis, dogru} 3-4 tane");
  (D || []).forEach((p, i) => metin(p, "derin " + (i + 1)));
  const S = k.sorular || [], gor = new Set(); let uzun = 0, resimli = 0, hesapli = 0;
  if (S.length !== adet) hata("sorular: " + adet + " olmalı (" + S.length + ")");
  S.forEach((q, i) => {
    const y = "soru " + (i + 1);
    metin(q.s, y); if (!yazi(q.a, 500)) hata(y + ": açıklama yok");
    if (gor.has(kucuk(q.s) + JSON.stringify(q.r || 0))) hata(y + ": aynı soru var"); gor.add(kucuk(q.s) + JSON.stringify(q.r || 0));
    if (!Array.isArray(q.sec) || q.sec.length !== 4 || q.sec.some((x) => !yazi(x, 220))) return hata(y + ": 4 şık olmalı");
    if (new Set(q.sec.map(kucuk)).size !== 4) hata(y + ": aynı şık iki kez");
    if (q.sec.some((x) => /^[A-D]\)/.test(x) || /\b(hepsi|hiçbiri)\b/i.test(x))) hata(y + ": harfli şık ya da hepsi/hiçbiri");
    if ("d" in q) hata(y + ": d yazma; doğru şık hep ilk sırada, program karıştırır");
    const b = q.sec.map((x) => x.length); if (b[0] > Math.max(b[1], b[2], b[3]) * 1.15 && b[0] > 12) uzun++;
    if (/\b(ilk|birinci|ikinci|üçüncü|son) (şık|seçenek)|\b[ABCD] şıkk/i.test(q.a + q.s)) hata(y + ": şık sırasından söz ediyor");
    if (q.r) { resimli++; resim(q.r, y); }
    if (q.h !== undefined) {
      hesapli++;
      if (!/^[\d\s+\-*/().]+$/.test(String(q.h).replace(/kok(?=\()/g, ""))) hata(y + ": h yalnız sayı ve + - * / ( ) içerir");
      else { let v = null; try { v = Function("kok", "return (" + q.h + ")")(Math.sqrt); } catch (e) {} const c = sayiOku(q.sec[0]); if (v === null || c === null || Math.abs(v - c) > 1e-6) hata(y + ": hesap " + q.h + " = " + v + ", doğru şık " + q.sec[0]); q.sec.slice(1).forEach((x) => { const z = sayiOku(x); if (z !== null && v !== null && Math.abs(z - v) < 1e-9) hata(y + ": yanlış şık da aynı değerde: " + x); }); }
    }
    const t = Math.floor(i / 12), z = i % 12 >= 8; if (!!q.zor !== z) hata(y + ": her testte ilk 8 soru zor değil, son 4 soru zor:true olmalı (test " + (t + 1) + ")");
  });
  if (/^\ding-/.test(ad)) {
    const K = k.kelimeler, g = new Set();
    if (!Array.isArray(K) || K.length < 14 || K.length > 18) hata("kelimeler: 14-18 kelime olmalı (" + (K || []).length + ")");
    else K.forEach((x, i) => {
      const y = "kelime " + (i + 1);
      if (!yazi(x.en, 30) || !yazi(x.tr, 40) || !yazi(x.s, 12) || !yazi(x.c, 110) || !yazi(x.ct, 130)) return hata(y + ": {s, en, tr, c, ct} olmalı");
      if (!x.c.toLowerCase().includes(x.en.toLowerCase())) hata(y + ": örnek cümlede kelime aynen geçmeli: " + x.en);
      for (const z of [x.en.toLowerCase(), "tr:" + kucuk(x.tr)]) { if (g.has(z)) hata(y + ": ikinci kez geçiyor: " + z); g.add(z); }
    });
  }
  const enResim = tur === "tam" ? 8 : tur === "hafif" ? 4 : 0;
  if (resimli < enResim) hata("en az " + enResim + " resimli soru (" + resimli + ")");
  if (uzun > S.length * 0.3) hata("doğru şık " + uzun + " soruda belirgin biçimde en uzun; en çok " + Math.floor(S.length * 0.3));
  if (mat && hesapli < 16) console.log("  not " + ad + ": yalnız " + hesapli + " soruda h var");
  console.log((h.length ? "HATA " : "TAMAM ") + ad + ": " + S.length + " soru, " + resimli + " resimli, " + hesapli + " hesaplı, " + ham.length + " harf");
  h.slice(0, 40).forEach((x) => console.log("  - " + x));
  return h.length;
}
module.exports = { sayiOku, RESIM };
if (require.main === module) { let n = 0; process.argv.slice(2).forEach((f) => { n += denetle(f); }); process.exit(n ? 1 : 0); }
