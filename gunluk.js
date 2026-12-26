/* Gün gün çalışma kaydı: hangi konuya ne kadar girdi, hangi testi çözdü. hesap.js'ten ÖNCE yüklenir.
   Her programın kendi kaydının içinde "gl" altında durur; hesap.js onu öteki ilerlemeyle birlikte gönderir
   (özel eğitimde veli onayı yoksa cihazdan çıkmaz). Aile ve yönetim sayfası yonetim/detay.js ile gösterir.
     gl["2026-12-26"][konu] = { s: saniye, g: kaç kez girdi, e: son zaman (sn), b: kaç kez bitirdi (yıldız), ad: ekrandaki ad,
                                t: { "<sn>": [test no ya da adı, sn, doğru, soru sayısı] } }
   Testte zaman ikinci sıradadır: hesap.js iki cihazın kaydını birleştirirken ona bakar. */
(function () {
  "use strict";
  var GUN = 90, ARA = 1800, BOSTA = 180, IZLEME = 900; // saklanan gün; aynı girişin sayıldığı ara, dokunmadan ve video başında sayılan süre (sn)
  var oku = null, yaz = null, simdiki = null, bekleyen = {}, gorulen = {}, sonTik = Date.now(), sonDokunus = Date.now(), sonCalan = 0, sonYaz = Date.now();

  function sn() { return Math.floor(Date.now() / 1000); }
  function gunAdi(t) { var d = new Date(t); return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  function nesne(o) { return o && typeof o === "object" && !Array.isArray(o) ? o : {}; }
  function yeri(id) { var g = gunAdi(Date.now()), a = g + "|" + id; return bekleyen[a] || (bekleyen[a] = { gun: g, id: id, s: 0, g: 0, b: 0, e: 0, t: [] }); }
  function kayitta(id) { try { return +nesne(nesne(nesne(oku().gl)[gunAdi(Date.now())])[id]).e || 0; } catch (e) { return 0; } }

  function isle() {
    var l = Object.keys(bekleyen); sonYaz = Date.now(); if (!l.length || !oku) return;
    var v = oku(), gl = v.gl = nesne(v.gl), sinir = gunAdi(Date.now() - GUN * 864e5);
    l.forEach(function (a) {
      var p = bekleyen[a], g = gl[p.gun] = nesne(gl[p.gun]), k = g[p.id] = nesne(g[p.id]);
      k.s = (+k.s || 0) + Math.round(p.s); k.g = (+k.g || 0) + p.g; k.e = Math.max(+k.e || 0, p.e);
      if (p.b) k.b = (+k.b || 0) + p.b;
      if (p.ad) k.ad = p.ad;
      p.t.forEach(function (t) { k.t = nesne(k.t); while (k.t[t[1]]) t[1]++; k.t[t[1]] = t; });
    });
    Object.keys(gl).forEach(function (g) { if (g < sinir) delete gl[g]; });
    bekleyen = {}; yaz(v);
  }
  function say() {
    var n = Date.now(), gecen = (n - sonTik) / 1000; sonTik = n;
    if (!simdiki || document.hidden) return;
    var bos = (n - sonDokunus) / 1000, izliyor = n - sonCalan < 3000 || (document.activeElement && document.activeElement.tagName === "IFRAME" && bos < IZLEME) || (window.speechSynthesis && speechSynthesis.speaking && bos < IZLEME);
    if (bos > BOSTA && !izliyor) return;
    var p = yeri(simdiki.id); p.s += Math.min(gecen, 10); p.e = sn(); if (simdiki.ad) p.ad = simdiki.ad;
    gorulen[simdiki.id] = p.e;
  }
  ["pointerdown", "keydown", "scroll", "touchmove"].forEach(function (o) { document.addEventListener(o, function () { sonDokunus = Date.now(); }, { capture: true, passive: true }); });
  document.addEventListener("timeupdate", function () { sonCalan = Date.now(); }, true); // sayfadaki ses ya da video çalıyor
  setInterval(function () { say(); if (Date.now() - sonYaz > 60000) isle(); }, 5000);
  document.addEventListener("visibilitychange", function () { if (document.hidden) bitir(); else { sonTik = Date.now(); sonDokunus = Date.now(); } });
  window.addEventListener("pagehide", bitir);
  // Sayfa gizlenirken son saniyeler de yazılsın
  function bitir() { var n = Date.now(), g = (n - sonTik) / 1000; sonTik = n; if (simdiki && g > 0 && g < 10 && (n - sonDokunus) / 1000 < BOSTA) { var p = yeri(simdiki.id); p.s += g; p.e = sn(); if (simdiki.ad) p.ad = simdiki.ad; } isle(); }

  window.Gunluk = {
    // Kaydın yeri. Her yazışta kayıt baştan okunur, yalnız "gl" değişir. sonra(gl): kaydı bellekte tutan program kendi kopyasını tazeler
    kur: function (k, sonra) {
      oku = function () { var v = null; try { v = JSON.parse(localStorage.getItem(k)); } catch (e) {} return nesne(v); };
      yaz = function (v) { if (sonra) sonra(v.gl); try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
    },
    // Ekranda bir konu açıldı; menüye dönülünce konu(null). Yarım saat içinde yeniden açmak aynı giriştir.
    konu: function (id, ad) {
      if (simdiki && simdiki.id === id) { if (ad) simdiki.ad = ad; return; }
      say(); simdiki = id ? { id: id, ad: ad } : null; if (!id) return;
      if (sn() - Math.max(gorulen[id] || 0, kayitta(id)) > ARA) { var p = yeri(id); p.g++; p.e = sn(); if (ad) p.ad = ad; }
      gorulen[id] = sn();
    },
    // Açık konuda bir test bitti. ne: test numarası (1, 2…) ya da adı
    test: function (ne, dogru, soru) { if (!simdiki || !soru) return; say(); var p = yeri(simdiki.id); p.e = sn(); if (simdiki.ad) p.ad = simdiki.ad; p.t.push([ne, p.e, dogru, soru]); isle(); },
    yildiz: function (id, ad) { var p = yeri(id); p.b++; p.e = sn(); if (ad) p.ad = ad; isle(); }
  };
})();
