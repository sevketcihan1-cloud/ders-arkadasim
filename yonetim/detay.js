/* Yönetim: bir çocuğun konu konu başarısı. Konu adları ve sorular ders programının kendi dosyalarından okunur. */
(function () {
  "use strict";
  var DERS = { matematik: "🔢 Matematik", turkce: "📖 Türkçe", fen: "🔬 Fen Bilimleri", hayat: "🏡 Hayat Bilgisi", sosyal: "🌍 Sosyal Bilgiler", insanhaklari: "🤝 İnsan Hakları", trafik: "🚦 Trafik Güvenliği", din: "🕌 Din Kültürü", inkilap: "🇹🇷 İnkılap Tarihi", ingilizce: "🔤 İngilizce", bilisim: "💻 Bilişim", teknoloji: "🛠️ Teknoloji ve Tasarım", gorsel: "🎨 Görsel Sanatlar", muzik: "🎵 Müzik", beden: "🤸 Beden Eğitimi", rehberlik: "🧭 Rehberlik" };
  var DOSYA = ["3-matematik", "3-fen", "3-hayat", "3-turkce", "3-ingilizce", "4-matematik", "4-fen", "4-sosyal", "4-turkce", "4-insanhaklari", "4-trafik", "4-din", "4-ingilizce", "5-matematik", "5-turkce", "5-fen", "5-sosyal", "5-din", "5-ingilizce", "5-bilisim", "6-matematik", "6-turkce", "6-fen", "6-sosyal", "6-din", "6-ingilizce", "6-bilisim", "7-matematik", "7-turkce", "7-fen", "7-sosyal", "7-din", "7-ingilizce", "8-matematik", "8-turkce", "8-fen", "8-inkilap", "8-din", "8-ingilizce",
    "ek-3-matematik", "ek-3-fen", "ek-3-hayat", "ek-3-turkce", "ek-4-matematik", "ek-4-fen", "ek-4-sosyal", "ek-4-turkce", "ek-4-insanhaklari", "ek-4-trafik"];
  var KONU = null, yukleme = null;

  function betik(yol) {
    return new Promise(function (tamam, hata) {
      var s = document.createElement("script"); s.src = yol; s.async = false;
      s.onload = tamam; s.onerror = function () { s.remove(); hata(new Error("Konu listesi yüklenemedi. Yenile düğmesine basın.")); };
      document.head.appendChild(s);
    });
  }
  function veriYukle() {
    if (yukleme) return yukleme;
    var dersler = [], ek = {};
    window.DERS_EKLE = function (d) { dersler.push(d); };
    window.SORU_EKLE = function (d) { Object.keys(d).forEach(function (id) { ek[id] = (ek[id] || []).concat(d[id]); }); };
    yukleme = Promise.all(["../ders/soru-anahtar.js?v=2", "../ingilizce/kelimeler.js?v=9"].concat(DOSYA.map(function (f) { return "../ders/data/" + f + ".js"; })).map(betik)).then(function () {
      KONU = {};
      dersler.forEach(function (d) {
        d.uniteler.forEach(function (u) { u.konular.forEach(function (k) {
          KONU[k.id] = { ad: k.ad, simge: k.simge, sinif: d.sinif, ders: d.ders, sorular: k.sorular.concat(ek[k.id] || []) };
        }); });
      });
    });
    yukleme.catch(function () { yukleme = null; });
    return yukleme;
  }

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return "&#" + c.charCodeAt(0) + ";"; }); }
  function metin(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>"); }
  function nesne(o) { return o && typeof o === "object" ? o : {}; }
  function sayi(x) { return typeof x === "number" && isFinite(x) ? x : null; }
  // %99,6 "100" diye görünüp kaybı gizlemesin
  function yuzde(o) { return o >= 1 ? 100 : Math.min(99, Math.round(o * 100)); }
  function puan(o) { return o == null ? '<span class="yz yok">test yok</span>' : '<span class="yz' + (o < 0.7 ? " dusuk" : o < 0.9 ? " orta" : "") + '">%' + yuzde(o) + "</span>"; }

  function konuOku(id, v) {
    var K = KONU[id], t = nesne(v.t), son = nesne(v.s), testler = TESTLERE_BOL(K.sorular).map(function (l, i) {
      var en = sayi(t[i]); if (en == null && i === 0 && !v.t) en = sayi(v.en);
      var s = Array.isArray(son[i]) ? son[i] : null;
      return { no: i + 1, n: l.length, en: en, son: s && sayi(s[0]), zaman: s && sayi(s[1]) };
    });
    var coz = testler.filter(function (x) { return x.en != null; }), y = nesne(v.y), yan = [];
    K.sorular.forEach(function (q) {
      var e = y[SORU_ANAHTAR(q)]; if (!Array.isArray(e)) return;
      yan.push({ q: q, kac: sayi(e[0]) || 1, zaman: sayi(e[1]) || 0, duz: !!e[2], sec: sayi(e[3]) });
    });
    yan.sort(function (a, b) { return a.duz - b.duz || b.zaman - a.zaman; });
    return { id: id, K: K, testler: testler, coz: coz.length, deneme: sayi(v.deneme) || 0, yan: yan,
      acik: yan.filter(function (x) { return !x.duz; }).length,
      oran: coz.length ? coz.reduce(function (a, x) { return a + x.en; }, 0) / coz.length : null };
  }
  function konuHtml(x, zaman, sinifli) {
    var alt = (sinifli ? x.K.sinif + ". sınıf " + (DERS[x.K.ders] || x.K.ders).replace(/^\S+ /, "") + " · " : "") + x.coz + "/" + x.testler.length + " test çözüldü" + (x.deneme ? " · " + x.deneme + " deneme" : "") + (x.acik ? " · " + x.acik + " soru hâlâ yanlış" : "");
    var h = '<details><summary><span class="kad">' + esc(x.K.simge) + " " + esc(x.K.ad) + "<small>" + esc(alt) + "</small></span>" + puan(x.oran) + '</summary><div class="icerik">';
    x.testler.forEach(function (t) {
      h += '<div class="tst"><span>Test ' + t.no + "</span>";
      if (t.en == null) h += "<small>Henüz çözmedi</small>";
      else {
        var d = Math.round(t.en * t.n);
        h += "<span>En iyi: " + t.n + " soruda " + d + " doğru" + (d < t.n ? ", " + (t.n - d) + " yanlış" : " ✅") +
          (t.son != null ? " <small>· son deneme %" + yuzde(t.son) + ", " + esc(zaman(new Date(t.zaman * 1000))) + "</small>" : "") + "</span>";
      }
      h += "</div>";
    });
    x.yan.forEach(function (y) {
      var q = y.q;
      h += '<div class="ys' + (y.duz ? " duz" : "") + '"><p><b>' + metin(q.s) + "</b></p>" +
        (q.r ? '<p class="not">' + (q.r.tur === "emoji" ? esc(q.r.m) : "🖼️ Resimli soru") + "</p>" : "") +
        (y.sec != null && q.sec[y.sec] != null ? '<p class="y">✘ Verdiği cevap: ' + metin(q.sec[y.sec]) + "</p>" : "") +
        '<p class="g">✔ Doğru cevap: ' + metin(q.sec[q.d]) + '</p><p class="not">' + y.kac + " kez yanlış · " + (y.duz ? "sonra doğru yaptı ✅" : "henüz düzeltmedi") + " · " + esc(zaman(new Date(y.zaman * 1000))) + "</p></div>";
    });
    if (!x.yan.length && x.oran != null && x.oran < 1) h += '<p class="not">Hangi soruyu yanlış yaptığı bu test çözülürken kaydedilmiyordu. Yeniden çözerse yanlışları burada görünür.</p>';
    return h + "</div></details>";
  }
  function kutu(b, s) { return '<div class="kutu"><b>' + b + "</b><span>" + s + "</span></div>"; }

  function ingilizceHtml(S) {
    var yol = window.ING_YOL || [], d = nesne(S.d), t = nesne(S.t), k = nesne(S.k), h = "";
    yol.forEach(function (m) {
      var a = m.dersler[0].id.split("-").slice(0, 2).join("-"), b = m.dersler.filter(function (x) { return d[x.id]; }).length, p = sayi(t[a]);
      if (!b && p == null) return;
      h += '<div class="tst"><span>' + m.sinif + ". sınıf · " + esc(m.tr) + " <small>" + b + "/" + m.dersler.length + " ders</small></span>" + (p == null ? "<small>Test çözmedi</small>" : "<span>Test: " + p + "/10</span>") + "</div>";
    });
    var zor = Object.keys(k).filter(function (w) { return Array.isArray(k[w]) && sayi(k[w][2]) > 0; }).sort(function (a, b) { return k[b][2] - k[a][2]; }).slice(0, 20);
    if (zor.length) h += '<p style="margin:14px 0 8px">En çok yanlış yaptığı kelimeler</p><div class="kel">' + zor.map(function (w) { return "<span>" + esc(w) + " · " + k[w][2] + "×</span>"; }).join("") + "</div>";
    return h;
  }

  function ciz(ic, veriler, zaman) {
    var konu = nesne(nesne(veriler.ders).konu), l = [], isaret = 0;
    Object.keys(KONU).forEach(function (id) {
      if (!konu[id] || typeof konu[id] !== "object") return;
      var x = konuOku(id, konu[id]);
      if (x.oran != null || x.yan.length) l.push(x); else if (konu[id].is) isaret++;
    });
    var testli = l.filter(function (x) { return x.oran != null; }), top = 0, n = 0;
    testli.forEach(function (x) { x.testler.forEach(function (t) { if (t.en != null) { top += t.en; n++; } }); });
    var h = '<div class="ozet">' + kutu(testli.length, "test çözülen konu") + kutu(n ? "%" + yuzde(top / n) : "–", "ortalama başarı") +
      kutu(testli.filter(function (x) { return x.oran >= 1; }).length, "hatasız konu") + kutu(l.reduce(function (a, x) { return a + x.acik; }, 0), "hâlâ yanlış soru") + "</div>" +
      '<p class="not">Başarı, her testteki en iyi sonuca göre hesaplanır. Bir konuya dokununca testleri ve yanlışları açılır.</p>';
    if (!l.length) h += '<div class="kutu bos">Henüz çözülmüş konu testi yok.</div>';
    var eksik = l.filter(function (x) { return x.oran != null && x.oran < 1 || x.acik; }).sort(function (a, b) { return (a.oran == null ? 2 : a.oran) - (b.oran == null ? 2 : b.oran); });
    if (l.length) h += "<h2>🎯 Eksik olduğu konular</h2>" + (eksik.length ? eksik.map(function (x) { return konuHtml(x, zaman, true); }).join("") : '<div class="kutu">Eksik yok: çözdüğü bütün testlerde tam puan almış. 🎉</div>');
    [3, 4, 5, 6, 7, 8].forEach(function (s) {
      Object.keys(DERS).forEach(function (d) {
        var g = l.filter(function (x) { return x.K.sinif === s && x.K.ders === d; });
        if (g.length) h += "<h2>" + DERS[d] + " · " + s + ". sınıf</h2>" + g.map(function (x) { return konuHtml(x, zaman, false); }).join("");
      });
    });
    if (isaret) h += '<p class="not">Ayrıca ' + isaret + " konuyu “işlendi” diye işaretlemiş ama testini çözmemiş.</p>";
    var ing = ingilizceHtml(nesne(veriler.ingilizce));
    if (ing) h += '<h2>🇬🇧 İngilizce</h2><div class="kutu">' + ing + "</div>";
    ic.innerHTML = h;
  }
  window.Detay = { veriYukle: veriYukle, ciz: ciz };
})();
