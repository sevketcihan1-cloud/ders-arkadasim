/* Başarı tablosu: ana sayfada ilk 3, ders sayfasında ilk 10. Yalnız takma ad görünür.
   Kullanım: Siralama.yerlestir(kutu, { siniflar: [3, 4], adet: 3 })  */
(function () {
  "use strict";
  var MADALYA = { 1: "🥇", 2: "🥈", 3: "🥉" }, istek = null, istekZaman = 0;
  var stil = document.createElement("style");
  stil.textContent =
    ".sr-izgara{display:grid;grid-template-columns:repeat(auto-fit,minmax(270px,1fr));gap:16px}" +
    ".sr{background:var(--kart,var(--kagit,#fff));border:2px solid var(--cizgi,#dce6f5);border-radius:20px;padding:16px;min-width:0}" +
    ".sr h3{font-size:21px;margin:0 0 10px}" +
    ".sr ol{list-style:none;margin:0;padding:0;display:grid;gap:6px}" +
    ".sr li{display:grid;grid-template-columns:34px minmax(0,1fr) auto;gap:8px;align-items:center;padding:8px 10px;border-radius:12px;background:var(--zemin,#f4f9ff);font-size:16px;line-height:1.25}" +
    ".sr li.sr-ben{outline:3px solid #ffb703;outline-offset:-1px}" +
    ".sr li.sr-ara{background:none;padding:0;display:block;text-align:center;color:var(--soluk,#55657f)}" +
    ".sr .sr-no{text-align:center;font-weight:800;font-size:17px}.sr .sr-no.m{font-size:24px;line-height:1}" +
    ".sr b{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}" +
    ".sr small{color:var(--soluk,#55657f);font-size:13.5px;font-weight:600}" +
    ".sr .sr-p{text-align:right;font-weight:800;white-space:nowrap}" +
    ".sr-not{color:var(--soluk,#55657f);font-size:14px;font-weight:600;margin-top:10px}";
  document.head.appendChild(stil);

  function ekle(ust, etiket, yazi, sinif) { var e = document.createElement(etiket); if (yazi != null) e.textContent = yazi; if (sinif) e.className = sinif; ust.appendChild(e); return e; }
  function al() {
    // sayfalar arasında gezerken her seferinde sorma; bir dakika geçtiyse yenile
    if (istek && Date.now() - istekZaman < 60000) return istek;
    istekZaman = Date.now();
    istek = Hesap.siralama().then(function (j) { return j.siniflar || {}; });
    istek.catch(function () { istek = null; });
    return istek;
  }
  function satir(ol, k) {
    var li = ekle(ol, "li", null, k.ben ? "sr-ben" : "");
    ekle(li, "span", MADALYA[k.sira] || k.sira + ".", "sr-no" + (MADALYA[k.sira] ? " m" : "")).setAttribute("aria-label", k.sira + ". sırada");
    var o = ekle(li, "span"); o.style.minWidth = 0;
    ekle(o, "b", k.ad + (k.ben ? " (sen)" : "")); ekle(o, "small", k.konu + " konu · %" + k.basari + " başarı");
    ekle(li, "span", Number(k.puan).toLocaleString("tr-TR") + " puan", "sr-p");
  }
  function kart(izgara, sinif, l, adet) {
    var d = ekle(izgara, "div", null, "sr"); ekle(d, "h3", "🏆 " + sinif + ". sınıf" + (l.length ? " · İlk " + adet : ""));
    if (!l.length) { ekle(d, "p", "Henüz kimse yok. İlk testi çöz, birinci sen ol!", "sr-not").style.marginTop = 0; return; }
    var ol = ekle(d, "ol"), bas = l.slice(0, adet), ben = l.slice(adet).filter(function (k) { return k.ben; })[0];
    bas.forEach(function (k) { satir(ol, k); });
    if (ben) { ekle(ol, "li", "⋯", "sr-ara"); satir(ol, ben); }
  }
  window.Siralama = {
    yerlestir: function (kutu, s) {
      if (!kutu) return;
      al().then(function (v) {
        if (!kutu.isConnected) return;
        kutu.innerHTML = "";
        var iz = ekle(kutu, "div", null, "sr-izgara");
        s.siniflar.forEach(function (n) { kart(iz, n, v[n] || [], s.adet); });
        ekle(kutu, "p", "Çözdüğün her test en çok 100 puan getirir; en iyi sonucun sayılır. " + (Hesap.ad() ? "" : "Tabloya girmek için takma adınla giriş yap."), "sr-not");
        if (s.kapsayici) s.kapsayici.hidden = false;
      }).catch(function () { if (s.kapsayici) s.kapsayici.hidden = true; });
    }
  };
})();
