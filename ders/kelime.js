/* İngilizce kelime çalışması: kartlar, kelime testi, yazarak çalışma ve kelime defteri.
   Kayıt: kayit.konu[id].w[kelime] = [basamak 0-3, zaman]. Zaman ikinci sırada: hesap.js yenisini ona göre seçer.
   2. basamağa çıkan kelime "öğrenildi" sayılır. */
"use strict";
var KEL_OK = 2;
/* Kelimeyi cihazın kendi İngilizce sesi okur: ücretsizdir, ses dosyası yoktur. Cihazda İngilizce ses yoksa düğme çıkmaz. */
function kelSesler() { return window.speechSynthesis && window.SpeechSynthesisUtterance ? speechSynthesis.getVoices() : null; }
function kelSes() { var l = kelSesler() || [], en = l.filter(function (v) { return /^en/i.test(v.lang); }); return en.filter(function (v) { return /GB/i.test(v.lang); })[0] || en[0] || null; }
function sesVar() { var l = kelSesler(); return !!l && (!l.length || !!kelSes()); } // liste geç gelebilir; boşsa var say
if (window.speechSynthesis) { speechSynthesis.getVoices(); window.addEventListener("hashchange", function () { speechSynthesis.cancel(); }); }
function kelDugme(en) { return sesVar() ? '<button type="button" class="dugme ikincil" data-soyle="' + kac(en) + '">🔊 Oku</button>' : ""; }
function kelBas(id, en) { var k = kayit.konu[id], x = k && k.w && k.w[en]; return x ? x[0] : -1; }
function kelYaz(id, en, dogru) {
  var k = kayit.konu[id] || {}, b = kelBas(id, en); if (!k.w) k.w = {};
  k.w[en] = [dogru ? Math.min(3, Math.max(0, b) + 1) : 0, simdiSn()]; kayit.konu[id] = k; kaydet();
}
function kelSay(k) { return k.kelimeler.filter(function (x) { return kelBas(k.id, x.en) >= KEL_OK; }).length; }
function kelIsaret(id, en) { var b = kelBas(id, en); return b >= KEL_OK ? "✅" : b >= 0 ? "🔄" : ""; }
function kelimeKutu(k) {
  if (!k.kelimeler) return "";
  return '<section class="anlatim"><h2>🔤 Bu konunun kelimeleri</h2><p class="soluk">' + k.kelimeler.length + " kelimeden " + kelSay(k) + " tanesini öğrendin.</p>" + kelListe(k) +
    '<div class="dugmeler"><button type="button" class="dugme" data-git="kelime-' + k.id + '">🃏 Kartlarla öğren</button><button type="button" class="dugme ikincil" data-git="keltest-' + k.id + '">🎯 Kelime testi</button><button type="button" class="dugme ikincil" data-git="kelyaz-' + k.id + '">⌨️ Yazarak çalış</button></div></section>';
}
function kelListe(k) {
  return '<div class="kel-izgara">' + k.kelimeler.map(function (x) {
    return '<div class="kel-satir"><span class="r" aria-hidden="true">' + kac(x.s) + '</span><span><b lang="en">' + kac(x.en) + '</b><span class="soluk">' + kac(x.tr) + '</span></span><span class="d">' + kelIsaret(k.id, x.en) + "</span>" + (sesVar() ? '<button type="button" class="kel-ses" data-soyle="' + kac(x.en) + '" aria-label="' + kac(x.en) + ' kelimesini dinle">🔊</button>' : "") + "</div>";
  }).join("") + "</div>";
}
function kelYol(id, son) {
  var K = KONULAR[id], m = DERSLER[K.ders];
  return [[K.sinif + ". Sınıf", "ana"], [m.ad, "s" + K.sinif + "-" + K.ders], [K.konu.ad, "konu-" + id], [son, ""]];
}
function kelSar(ic) { sayfa.innerHTML = '<div style="--ders:var(--ing);display:contents"><section class="test">' + ic + "</section></div>"; }

/* ---- kartlar: bilinmeyen kart desteye geri döner ---- */
function kelimeEkrani(id) {
  var k = KONULAR[id].konu, deste = k.kelimeler.slice(), bilinen = 0, acik = false;
  yolYaz(kelYol(id, "Kelime kartları"));
  function ciz() {
    if (!deste.length) {
      kelSar('<div class="sonuc"><h1>🎉 Desteyi bitirdin!</h1><p>' + k.kelimeler.length + ' kelimenin hepsine baktın. Şimdi kendini dene.</p><div class="dugmeler" style="justify-content:center"><button type="button" class="dugme" data-git="keltest-' + id + '">🎯 Kelime testi</button><button type="button" class="dugme ikincil" data-git="konu-' + id + '">Konuya dön</button></div></div>');
      return;
    }
    var x = deste[0];
    kelSar('<div class="test-ust"><span>Kelime kartları</span><span>' + bilinen + " / " + k.kelimeler.length + '</span></div><div class="ilerleme"><i style="width:' + Math.round(bilinen / k.kelimeler.length * 100) + '%"></i></div>' +
      '<button type="button" class="kel-kart" id="kel-cevir"><span class="kel-resim" aria-hidden="true">' + kac(x.s) + '</span><span class="kel-en" lang="en">' + kac(x.en) + "</span>" +
      (acik ? '<span class="kel-tr">' + kac(x.tr) + '</span><span lang="en">' + metin(x.c) + '</span><span class="soluk">' + metin(x.ct) + "</span>" : '<span class="soluk">Anlamını düşün, sonra karta dokun.</span>') + "</button>" +
      '<div class="dugmeler">' + kelDugme(x.en) + (acik && sesVar() ? '<button type="button" class="dugme ikincil" data-soyle="' + kac(x.c) + '">🔊 Cümleyi oku</button>' : "") + (acik ? '<button type="button" class="dugme yesil" id="kel-bildim">👍 Biliyordum</button><button type="button" class="dugme ikincil" id="kel-tekrar">🔄 Yine göster</button>' : "") + "</div>");
    document.getElementById("kel-cevir").onclick = function () { acik = !acik; ciz(); };
    if (!acik) return;
    document.getElementById("kel-bildim").onclick = function () { if (kelBas(id, x.en) < 1) kelYaz(id, x.en, true); bilinen++; deste.shift(); acik = false; ciz(); };
    document.getElementById("kel-tekrar").onclick = function () { kelYaz(id, x.en, false); deste.splice(Math.min(4, deste.length), 0, deste.shift()); acik = false; ciz(); };
  }
  ciz();
}

/* ---- kelime testi ---- */
function kelSoru(id, x, havuz, tur) {
  // aynı kelime birden çok konuda olabilir: şıklarda iki kez çıkmasın
  var gor = {}; gor[x.en.toLowerCase()] = gor["tr:" + x.tr] = 1;
  var cel = karistir(havuz).filter(function (y) { var e = y.en.toLowerCase(), r = "tr:" + y.tr; if (gor[e] || gor[r]) return false; return gor[e] = gor[r] = 1; }).slice(0, 3), q = { kel: [id, x.en], d: 0 };
  if (tur === 1) { q.s = "“" + x.tr + "” İngilizcede nasıl söylenir?"; q.sec = [x.en].concat(cel.map(function (y) { return y.en; })); }
  else if (tur === 2) {
    var i = x.c.toLowerCase().indexOf(x.en.toLowerCase());
    q.s = "Boşluğa hangi kelime gelir?\n" + x.c.slice(0, i) + "＿＿＿＿" + x.c.slice(i + x.en.length) + "\n(" + x.ct + ")"; q.sec = [x.en].concat(cel.map(function (y) { return y.en; }));
  }
  else { q.s = "“" + x.en + "” ne demek?"; q.sec = [x.tr].concat(cel.map(function (y) { return y.tr; })); }
  q.a = x.en + ": " + x.tr + ". " + x.c + " (" + x.ct + ")";
  return q;
}
function kelimeTesti(id) {
  var k = KONULAR[id].konu;
  // önce zayıf kelimeler gelsin
  var l = karistir(k.kelimeler).sort(function (a, b) { return kelBas(id, a.en) - kelBas(id, b.en); }).slice(0, 12);
  testBaslat({ baslik: k.ad + " · Kelime testi", renk: "--ing", geri: "kelime-" + id, sorular: karistir(l).map(function (x, i) { return kelSoru(id, x, k.kelimeler, i % 3); }), yol: kelYol(id, "Kelime testi") });
}

/* ---- yazarak çalışma ---- */
function kelDuz(s) { return String(s).toLowerCase().replace(/i̇|ı/g, "i").replace(/[’‘]/g, "'").replace(/[.!?]/g, "").replace(/\s+/g, " ").trim(); }
function kelimeYazma(id) {
  var k = KONULAR[id].konu, l = karistir(k.kelimeler).sort(function (a, b) { return kelBas(id, a.en) - kelBas(id, b.en); }).slice(0, 10), i = 0, dogru = 0;
  yolYaz(kelYol(id, "Yazarak çalış"));
  function ciz() {
    if (i >= l.length) Gunluk.test("Yazarak çalış", dogru, l.length);
    if (i >= l.length) return kelSar('<div class="sonuc"><h1>⌨️ ' + dogru + " / " + l.length + '</h1><p>' + (dogru === l.length ? "Hepsini doğru yazdın!" : "Yanlışların sonra yine karşına çıkacak.") + '</p><div class="dugmeler" style="justify-content:center"><button type="button" class="dugme" id="yeniden">Yeniden çalış</button><button type="button" class="dugme ikincil" data-git="konu-' + id + '">Konuya dön</button></div></div>');
    var x = l[i], harf = x.en.replace(/[A-Za-z]/g, function (c, j) { return j === 0 ? c : "_"; }).split("").join(" ");
    kelSar('<div class="test-ust"><span>Yazarak çalış</span><span>' + (i + 1) + " / " + l.length + '</span></div><p style="font-size:54px;margin:8px 0" aria-hidden="true">' + kac(x.s) + '</p><p class="soru">' + kac(x.tr) + '</p><p class="soluk" style="letter-spacing:.06em">İpucu: ' + kac(harf) + '</p><form id="kel-form"><input class="kel-yaz" id="kel-giris" lang="en" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" aria-label="Kelimenin İngilizcesi"><div class="dugmeler"><button type="submit" class="dugme">Kontrol et</button></div></form><div id="kel-sonuc" role="status"></div>');
    var g = document.getElementById("kel-giris"), bitti = false; g.focus();
    document.getElementById("kel-form").onsubmit = function (e) {
      e.preventDefault(); if (bitti) { i++; return ciz(); } if (!g.value.trim()) return;
      var iyi = kelDuz(g.value) === kelDuz(x.en); bitti = true; if (iyi) dogru++; kelYaz(id, x.en, iyi); g.readOnly = true;
      document.getElementById("kel-sonuc").innerHTML = '<div class="geri-bildirim ' + (iyi ? "iyi" : "kotu") + '"><b>' + (iyi ? "Doğru! 🎉" : "Doğrusu: " + kac(x.en)) + '</b><span lang="en">' + kac(x.c) + "</span><br>" + kac(x.ct) + "</div>";
      var b = e.target.querySelector("button"); b.textContent = i + 1 < l.length ? "Sonraki kelime" : "Sonucu gör"; b.focus();
    };
  }
  ciz();
}

/* ---- kelime defteri ve karışık tekrar ---- */
function kelimeDefteri(sinif) {
  var top = 0, ok = 0, h = "";
  VERI[sinif].ingilizce.uniteler.forEach(function (u) {
    h += '<section class="unite"><h2>' + kac(u.ad) + "</h2>";
    u.konular.forEach(function (k) { if (!k.kelimeler) return; top += k.kelimeler.length; ok += kelSay(k); h += "<details><summary>" + kac(k.simge) + " " + kac(k.ad) + " · " + kelSay(k) + " / " + k.kelimeler.length + '</summary><div class="detay-ic">' + kelListe(k) + '<div class="dugmeler"><button type="button" class="dugme ikincil" data-git="kelime-' + k.id + '">🃏 Kartlarla öğren</button></div></div></details>'; });
    h += "</section>";
  });
  yolYaz([[sinif + ". Sınıf", "ana"], ["İngilizce", "s" + sinif + "-ingilizce"], ["Kelime defterim", ""]]);
  sayfa.innerHTML = '<div style="--ders:var(--ing);display:contents"><section class="ders-bas"><h1>📒 Kelime defterim</h1><p class="soluk">' + top + " kelimeden " + ok + ' tanesini öğrendin. ✅ öğrendiklerin, 🔄 çalıştıkların.</p><div class="dugmeler"><button type="button" class="dugme" data-git="keltekrar-' + sinif + '-ingilizce">🔄 Karışık tekrar (15 kelime)</button></div></section><div class="anlatim detay">' + h + "</div></div>";
}
function kelimeTekrar(sinif) {
  var l = [], hepsi = [];
  dersKonulari(sinif, "ingilizce").forEach(function (k) { (k.kelimeler || []).forEach(function (x) { hepsi.push(x); l.push([k.id, x, kelBas(k.id, x.en)]); }); });
  // önce yanlış yapılanlar, sonra yeni başlananlar, sonra hiç görülmeyenler, en son öğrenilenler
  var sira = { "0": 0, "1": 1, "-1": 2, "2": 3, "3": 4 };
  l = karistir(l).sort(function (a, b) { return sira[a[2]] - sira[b[2]]; }).slice(0, 15);
  testBaslat({ baslik: "Karışık kelime tekrarı", renk: "--ing", geri: "kelimelerim-" + sinif + "-ingilizce", sorular: karistir(l).map(function (y, i) { return kelSoru(y[0], y[1], hepsi, i % 3); }), yol: [[sinif + ". Sınıf", "ana"], ["İngilizce", "s" + sinif + "-ingilizce"], ["Karışık tekrar", ""]] });
}
document.addEventListener("click", function (e) {
  var b = e.target.closest && e.target.closest("[data-soyle]"); if (!b) return;
  var u = new SpeechSynthesisUtterance(b.getAttribute("data-soyle")); var v = kelSes(); if (v) u.voice = v; u.lang = v ? v.lang : "en-GB"; u.rate = .85; speechSynthesis.cancel(); speechSynthesis.speak(u);
});
