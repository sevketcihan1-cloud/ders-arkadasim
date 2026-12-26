/* Bir çocuğun konu konu başarısı. Yönetim sayfası ve aile sayfası (../aile/) birlikte kullanır. Konu adları ve sorular ders programının kendi dosyalarından okunur. */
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

  /* Özel eğitim: yıldız = bitirdiği çalışma; kendi = ipucu görmeden buldu; destek = doğrusu parladıktan sonra buldu */
  function ozelOku(o) {
    var y = nesne(o.y), h = nesne(o.h), a = nesne(o.a), l = {};
    Object.keys(y).concat(Object.keys(h)).forEach(function (id) {
      if (l[id]) return;
      var e = Array.isArray(y[id]) ? y[id] : [], x = l[id] = { ad: typeof a[id] === "string" ? a[id] : id, kac: sayi(e[0]) || 0, zaman: sayi(e[1]) || 0, iyi: [], eksik: [] }, g = nesne(h[id]);
      Object.keys(g).forEach(function (k) {
        var v = g[k]; if (!Array.isArray(v)) return;
        x.zaman = Math.max(x.zaman, sayi(v[1]) || 0);
        (v[3] ? x.iyi : x.eksik).push({ ad: k, kendi: sayi(v[0]) || 0, destek: sayi(v[2]) || 0 });
      });
    });
    return Object.keys(l).map(function (k) { return l[k]; }).sort(function (p, q) { return q.zaman - p.zaman; });
  }
  function ozelHtml(o, zaman) {
    var l = ozelOku(o), d = nesne(o.d), n = [0, 0, 0, 0]; if (!l.length && !sayi(Object.keys(d).length)) return "";
    var yildiz = l.reduce(function (t, x) { return t + x.kac; }, 0), iyi = l.reduce(function (t, x) { return t + x.iyi.length; }, 0), eksik = l.reduce(function (t, x) { return t + x.eksik.length; }, 0);
    Object.keys(d).forEach(function (k) { if (/^(k:.:[2-4]:|g:)/.test(k) && Array.isArray(d[k]) && n[d[k][0]] != null) n[d[k][0]]++; });
    function et(x, s) { return '<span class="' + s + '">' + esc(x.ad) + (x.kendi + x.destek > 1 ? " <small>" + x.kendi + " kendi, " + x.destek + " yardımla</small>" : "") + "</span>"; }
    return "<h2>Özel Eğitim</h2>" + '<div class="ozet">' + kutu(yildiz, "yıldız") + kutu(l.filter(function (x) { return x.kac; }).length, "bitirdiği konu") + kutu(iyi, "kendi başına yaptığı") + kutu(eksik, "yardımla yaptığı") + "</div>" +
      '<p class="not">Her çalışmayı bitirince bir yıldız alır. "Yardımla": önce başka seçeneğe dokundu, doğrusu parlayınca buldu. Son denemesi esas alınır. Söyleyişi ekran değerlendiremez, onu yanındaki yetişkin işaretler.</p>' +
      l.map(function (x) {
        return '<details><summary><span class="kad">' + esc(x.ad) + "<small>" + (x.kac ? x.kac + " kez bitirdi" : "Başladı, henüz bitirmedi") + (x.zaman > 1 ? " · " + esc(zaman(new Date(x.zaman))) : "") + (x.eksik.length ? " · " + x.eksik.length + " yerde yardım aldı" : "") + '</small></span></summary><div class="icerik">' +
          (x.eksik.length ? '<p style="margin:12px 0 8px">Yardımla yaptıkları (birlikte çalışın)</p><div class="kel">' + x.eksik.map(function (e) { return et(e, "e-eksik"); }).join("") + "</div>" : "") +
          (x.iyi.length ? '<p style="margin:12px 0 8px">Kendi başına yaptıkları</p><div class="kel">' + x.iyi.map(function (e) { return et(e, "e-iyi"); }).join("") + "</div>" : "") +
          (x.eksik.length + x.iyi.length ? "" : '<p class="not">Bu çalışmada doğru-yanlış sorusu yok ya da henüz cevaplamadı.</p>') + "</div></details>";
      }).join("") +
      (n[1] + n[2] + n[3] ? '<div class="kutu">Yetişkinin işaretledikleri: <b style="display:inline;font-size:inherit">' + n[3] + "</b> doğru ya da kendi başına, " + n[2] + " yaklaştı ya da ipucuyla, " + n[1] + " yeniden denenecek ya da yardımla</div>" : "");
  }
  // Derslere göre başarı çubukları (sınıf + ders)
  function grafikHtml(testli) {
    var g = {};
    testli.forEach(function (x) { var k = x.K.sinif + "|" + x.K.ders, a = g[k] || (g[k] = { ad: x.K.sinif + ". sınıf " + (DERS[x.K.ders] || x.K.ders).replace(/^\S+ /, ""), t: 0, n: 0, konu: 0 }); a.konu++; x.testler.forEach(function (t) { if (t.en != null) { a.t += t.en; a.n++; } }); });
    var l = Object.keys(g).map(function (k) { return g[k]; }).sort(function (a, b) { return b.t / b.n - a.t / a.n; });
    return l.length ? '<h2>Derslere göre başarı</h2><div class="kutu grf">' + l.map(function (a) { var y = yuzde(a.t / a.n); return '<div class="grs"><span>' + esc(a.ad) + " <small>" + a.konu + ' konu</small></span><b>%' + y + '</b><i aria-hidden="true"><u style="width:' + y + '%"></u></i></div>'; }).join("") + "</div>" : "";
  }
  function notHtml(l, zaman) {
    return (l || []).map(function (n) { return '<div class="ys' + (n.tur === "iyi" ? " duz" : "") + '"><p><b>' + (n.tur === "iyi" ? "İyi yaptığı" : "Zorlandığı") + "</b> · " + esc(zaman(n.zaman)) + "</p><p>" + esc(n.metin) + "</p>" + (n.id != null && l.sil ? '<button class="d ikinci kucuk" data-not="' + n.id + '">Notu sil</button>' : "") + "</div>"; }).join("");
  }
  /* Gün gün çalışma: gunluk.js'in "gl" kaydı. Kayıt başlamadan önceki günlerde yalnız testlerin son denemesi,
     İngilizce süresi (gun) ve özel eğitim yıldızının son günü bilinir; onlar da gösterilir. */
  var AY = "Ocak Şubat Mart Nisan Mayıs Haziran Temmuz Ağustos Eylül Ekim Kasım Aralık".split(" "), HAFTA = "Pazar Pazartesi Salı Çarşamba Perşembe Cuma Cumartesi".split(" ");
  function iki(n) { return ("0" + n).slice(-2); }
  function gunYaz(d) { return d.getFullYear() + "-" + iki(d.getMonth() + 1) + "-" + iki(d.getDate()); }
  function gunCoz(g) { var p = g.split("-"); return new Date(+p[0], p[1] - 1, +p[2]); }
  function gunBaslik(g) { var d = gunCoz(g), n = new Date(), dun = new Date(n.getFullYear(), n.getMonth(), n.getDate() - 1); return (g === gunYaz(n) ? "Bugün · " : g === gunYaz(dun) ? "Dün · " : "") + d.getDate() + " " + AY[d.getMonth()] + " " + HAFTA[d.getDay()]; }
  function sure(s) { var d = Math.round(s / 60); return d < 1 ? "1 dk'dan az" : d < 60 ? d + " dk" : Math.floor(d / 60) + " sa" + (d % 60 ? " " + d % 60 + " dk" : ""); }
  function gunlukAd(uyg, id, k) {
    var m;
    if (KONU[id]) return KONU[id].simge + " " + KONU[id].ad + " (" + KONU[id].sinif + ". sınıf " + (DERS[KONU[id].ders] || "").replace(/^\S+ /, "") + ")";
    if ((m = /^(karma|genel|islem|keltekrar|kelimelerim)-([3-8])(?:-([a-z]+))?/.exec(id))) return "📝 " + m[2] + ". sınıf " + (m[3] && DERS[m[3]] ? DERS[m[3]].replace(/^\S+ /, "") + " " : "") + { karma: "karışık test", genel: "genel test", islem: "dört işlem", keltekrar: "kelime tekrarı", kelimelerim: "kelime defteri" }[m[1]];
    return (uyg === "ingilizce" ? "🔤 İngilizce · " : uyg === "ozel" ? "⭐ Özel Eğitim · " : "") + (typeof k.ad === "string" ? k.ad : id);
  }
  function gunleriOku(veriler) {
    var G = {}, ilk = {};
    function yer(g, uyg, id, k) { var a = G[g] || (G[g] = {}), b = uyg + "|" + id; return a[b] || (a[b] = { ad: gunlukAd(uyg, id, nesne(k)), s: 0, g: 0, e: 0, b: 0, t: [] }); }
    ["ders", "ingilizce", "ozel"].forEach(function (uyg) {
      var gl = nesne(nesne(veriler[uyg]).gl);
      Object.keys(gl).forEach(function (g) {
        if (!/^\d{4}-\d\d-\d\d$/.test(g)) return;
        if (!ilk[uyg] || g < ilk[uyg]) ilk[uyg] = g;
        Object.keys(nesne(gl[g])).forEach(function (id) {
          var k = nesne(gl[g][id]), x = yer(g, uyg, id, k), t = nesne(k.t); x.s = sayi(k.s) || 0; x.g = sayi(k.g) || 0; x.e = sayi(k.e) || 0; x.b = sayi(k.b) || 0;
          Object.keys(t).forEach(function (z) { var v = t[z]; if (Array.isArray(v) && sayi(v[1]) != null && sayi(v[2]) != null && sayi(v[3]) > 0) x.t.push({ ne: typeof v[0] === "number" ? "Test " + v[0] : String(v[0]), no: v[0], z: v[1], d: v[2], n: v[3] }); });
        });
      });
    });
    var konu = nesne(nesne(veriler.ders).konu);
    Object.keys(konu).forEach(function (id) {
      if (!KONU[id]) return;
      var s = nesne(nesne(konu[id]).s), tl = null;
      Object.keys(s).forEach(function (i) {
        var v = s[i]; if (!Array.isArray(v) || sayi(v[0]) == null || !sayi(v[1])) return;
        var g = gunYaz(new Date(v[1] * 1000)), var_ = G[g] && G[g]["ders|" + id];
        if (var_ && var_.t.some(function (t) { return t.no === +i + 1 && Math.abs(t.z - v[1]) < 10; })) return;
        tl = tl || TESTLERE_BOL(KONU[id].sorular); if (!tl[i]) return;
        var x = yer(g, "ders", id); x.t.push({ ne: "Test " + (+i + 1), no: +i + 1, z: v[1], d: Math.round(v[0] * tl[i].length), n: tl[i].length }); x.e = Math.max(x.e, v[1]);
      });
    });
    var eg = nesne(nesne(veriler.ingilizce).gun);
    Object.keys(eg).forEach(function (n) { var d = new Date(n * 864e5), g = d.getUTCFullYear() + "-" + iki(d.getUTCMonth() + 1) + "-" + iki(d.getUTCDate()); if (sayi(eg[n]) >= 15 && !(ilk.ingilizce && g >= ilk.ingilizce)) yer(g, "ingilizce", "eski", { ad: "çalışma" }).s = eg[n]; });
    var oz = nesne(veriler.ozel), oy = nesne(oz.y);
    Object.keys(oy).forEach(function (id) { var v = oy[id]; if (!Array.isArray(v) || !(sayi(v[1]) > 1)) return; var g = gunYaz(new Date(v[1])); if (ilk.ozel && g >= ilk.ozel) return; var x = yer(g, "ozel", id, { ad: nesne(oz.a)[id] }); x.b = 1; x.e = Math.floor(v[1] / 1000); });
    return Object.keys(G).sort().reverse().map(function (g) {
      var l = Object.keys(G[g]).map(function (k) { var x = G[g][k]; x.t.sort(function (a, b) { return a.z - b.z; }); return x; }).filter(function (x) { return x.s >= 5 || x.t.length || x.b; }).sort(function (a, b) { return b.e - a.e; });
      return { g: g, l: l, s: l.reduce(function (t, x) { return t + x.s; }, 0), test: l.reduce(function (t, x) { return t + x.t.length; }, 0) };
    }).filter(function (x) { return x.l.length; });
  }
  function saatYaz(sn) { var d = new Date(sn * 1000); return iki(d.getHours()) + "." + iki(d.getMinutes()); }
  function gunHtml(x, acik) {
    return "<details" + (acik ? " open" : "") + '><summary><span class="kad">' + gunBaslik(x.g) + "<small>" + x.l.length + " konu · " + (x.test ? x.test + " test çözdü" : "test çözmedi") + '</small></span><span class="yz' + (x.s ? "" : " yok") + '">' + (x.s ? sure(x.s) : "süre yok") + '</span></summary><div class="icerik">' +
      x.l.map(function (k) {
        var alt = [k.g ? k.g + " kez girdi" : "", k.b ? k.b + " kez bitirdi" : "", k.e ? "son: " + saatYaz(k.e) : ""].filter(Boolean).join(" · ");
        return '<div class="tst"><span class="kad">' + esc(k.ad) + (alt ? "<small>" + alt + "</small>" : "") + k.t.map(function (t) { return "<small>📝 " + esc(t.ne) + ": " + t.n + " soruda " + t.d + " doğru" + (t.d < t.n ? ", " + (t.n - t.d) + " yanlış" : " ✅") + " · " + saatYaz(t.z) + "</small>"; }).join("") + "</span><span>" + (k.s ? sure(k.s) : "") + "</span></div>";
      }).join("") + "</div></details>";
  }
  function gunlukHtml(veriler) {
    var l = gunleriOku(veriler), n = new Date(), son = {}, yedi = [], i;
    var h = "<h2>📅 Gün gün çalışma</h2>";
    if (!l.length) return h + '<div class="kutu bos">Henüz çalışma kaydı yok. Çocuk giriş yapıp bir konu açınca burada görünür.</div>';
    l.forEach(function (x) { son[x.g] = x; });
    for (i = 0; i < 7; i++) yedi.push(gunYaz(new Date(n.getFullYear(), n.getMonth(), n.getDate() - i)));
    var hafta = yedi.map(function (g) { return son[g]; }).filter(Boolean), en = Math.max.apply(null, hafta.map(function (x) { return x.s; }).concat(1)), bugun = son[yedi[0]];
    h += '<div class="ozet">' + kutu(bugun && bugun.s ? sure(bugun.s) : bugun ? bugun.l.length + " konu" : "–", "bugün") + kutu(hafta.some(function (x) { return x.s; }) ? sure(hafta.reduce(function (t, x) { return t + x.s; }, 0)) : "–", "son 7 günde toplam") + kutu(hafta.length + "/7", "çalıştığı gün") + kutu(hafta.reduce(function (t, x) { return t + x.test; }, 0), "7 günde çözdüğü test") + "</div>";
    h += '<div class="kutu grf" style="margin-bottom:12px">' + yedi.map(function (g) { var x = son[g]; return '<div class="grs"><span>' + gunBaslik(g) + "</span><b>" + (x ? x.s ? sure(x.s) : x.test ? x.test + " test" : "çalıştı" : g < "2026-12-27" ? "kayıt yok" : "çalışmadı") + '</b><i aria-hidden="true"><u style="width:' + (x ? Math.round(x.s / en * 100) : 0) + '%"></u></i></div>'; }).join("") + "</div>";
    h += '<p class="not">Güne dokununca hangi konulara ne kadar girdiği ve çözdüğü testler açılır. Ekran açık kalıp üç dakika dokunulmazsa süre sayılmaz. Süre kaydı 27 Aralık 2026’da başladı; önceki günlerde her testin yalnız son denemesi görünür.</p>';
    h += l.slice(0, 7).map(function (x, i) { return gunHtml(x, i === 0); }).join("");
    if (l.length > 7) h += '<details><summary><span class="kad">Daha eski günler<small>' + (l.length - 7) + ' gün</small></span></summary><div class="icerik" style="padding-top:12px">' + l.slice(7, 120).map(function (x) { return gunHtml(x, false); }).join("") + "</div></details>";
    return h;
  }
  // s: {notlar, aile} aile = aile sayfasında çiziliyor (notlar orada ayrı yönetilir)
  function ciz(ic, veriler, zaman, s) {
    s = s || {};
    var konu = nesne(nesne(veriler.ders).konu), l = [], isaret = 0;
    Object.keys(KONU).forEach(function (id) {
      if (!konu[id] || typeof konu[id] !== "object") return;
      var x = konuOku(id, konu[id]);
      if (x.oran != null || x.yan.length) l.push(x); else if (konu[id].is) isaret++;
    });
    var testli = l.filter(function (x) { return x.oran != null; }), top = 0, n = 0;
    testli.forEach(function (x) { x.testler.forEach(function (t) { if (t.en != null) { top += t.en; n++; } }); });
    var ozel = ozelHtml(nesne(veriler.ozel), zaman), notlar = !s.aile && s.notlar && s.notlar.length ? "<h2>Ailenin notları</h2>" + notHtml(s.notlar, zaman) : "";
    var guclu = testli.filter(function (x) { return x.oran >= 0.9 && !x.acik; }).sort(function (a, b) { return b.oran - a.oran || b.coz - a.coz; });
    var h = notlar + gunlukHtml(nesne(veriler)) + ozel + "<h2>Okul dersleri</h2>" + '<div class="ozet">' + kutu(testli.length, "test çözülen konu") + kutu(n ? "%" + yuzde(top / n) : "–", "ortalama başarı") +
      kutu(testli.filter(function (x) { return x.oran >= 1; }).length, "hatasız konu") + kutu(l.reduce(function (a, x) { return a + x.acik; }, 0), "hâlâ yanlış soru") + "</div>" +
      '<p class="not">Başarı, her testteki en iyi sonuca göre hesaplanır. Bir konuya dokununca testleri ve yanlışları açılır.</p>';
    if (!l.length) h += '<div class="kutu bos">Henüz çözülmüş konu testi yok.</div>';
    var eksik = l.filter(function (x) { return x.oran != null && x.oran < 0.9 || x.acik; }).sort(function (a, b) { return (a.oran == null ? 2 : a.oran) - (b.oran == null ? 2 : b.oran); });
    h += grafikHtml(testli);
    if (guclu.length) h += "<h2>💪 İyi olduğu konular</h2>" + guclu.slice(0, 12).map(function (x) { return konuHtml(x, zaman, true); }).join("") + (guclu.length > 12 ? '<p class="not">ve ' + (guclu.length - 12) + " konu daha; hepsi aşağıda derslerin altında.</p>" : "");
    if (l.length) h += "<h2>🎯 Eksik olduğu konular</h2>" + (eksik.length ? eksik.map(function (x) { return konuHtml(x, zaman, true); }).join("") : '<div class="kutu">Eksik yok: çözdüğü bütün konularda başarısı %90 ve üstünde. 🎉</div>');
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
  window.Detay = { veriYukle: veriYukle, ciz: ciz, notHtml: notHtml };
})();
