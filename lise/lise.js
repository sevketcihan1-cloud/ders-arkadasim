/* Lise dersleri (9-12): sınıf seçme, ders ve ünite listesi. Konu, test, sesli okuma, yanlışlar ve hata bildirimi ../sinav/sinav.js'tedir.
   İçerik: kurulum/lise/*.txt -> kurulum/lise_uret.py -> icerik/. */
window.LISE = (function () {
  "use strict";
  var S, SIM = { mat: "📐", fiz: "🧲", kim: "⚗️", biy: "🧬", ede: "📖", tar: "🏛️", cog: "🌍", ing: "🇬🇧", fel: "💭", ink: "⭐", din: "📗" }, L = { surum: 18 };
  function siniflar() { return [9, 10, 11, 12].filter(function (n) { return S.dersler.some(function (d) { return d.sinif === n; }); }); }
  function toplam(d) { return d.konular.reduce(function (a, k) { var p = S.puan(k); return { d: a.d + p.d, n: a.n + p.n, top: a.top + p.top }; }, { d: 0, n: 0, top: 0 }); }
  function eskiIngilizce() { // 2 Oca 2027: 11-12 İngilizcenin üniteleri değişti; eski ünitelere ait kayıtlar bir kez silinir
    try { if (localStorage.getItem("lise-ing-2")) return; localStorage.setItem("lise-ing-2", "1"); } catch (e) { return; }
    ["soru", "tekrar", "yaz", "acik", "acikg", "hata"].forEach(function (b) { Object.keys(S.kayit[b]).forEach(function (a) { if (/(^|\W)1[12]-ing-/.test(a)) delete S.kayit[b][a]; }); });
    S.kaydet();
  }
  L.kur = function (o) {
    S = o; eskiIngilizce(); var s = +(/[?&]sinif=(\d+)/.exec(location.search) || [])[1];
    if (siniflar().indexOf(s) >= 0) { S.kayit.sinif = s; S.kaydet(); history.replaceState(null, "", location.pathname + location.hash); }
  };
  L.ana = function (id) {
    var D = id && S.dersBul(id), YN = S.yanlislar().length, H = Object.keys(S.kayit.hata).length, sin = siniflar();
    if (D) { S.kayit.sinif = D.sinif; S.kaydet(); }
    var n = sin.indexOf(S.kayit.sinif) >= 0 ? S.kayit.sinif : sin[0], DL = S.dersler.filter(function (d) { return d.sinif === n; });
    var ust = '<nav class="ders-sec dort" aria-label="Sınıf seç">' + sin.map(function (x) { return '<a href="?sinif=' + x + '#/"' + (x === n ? ' aria-current="true"' : "") + ">" + x + ". sınıf</a>"; }).join("") + "</nav>";
    if (!D) {
      S.el.innerHTML = '<section class="giris"><h1 tabindex="-1">Lise dersleri</h1><p>Dersini seç. Her konunun sesli anlatımı, çözümlü örnekleri ve iki testi, her dersin dört yazılı provası var.</p></section>' + ust +
        (YN ? '<div class="ikili"><a class="satir" href="#/yanlis"><span class="r" aria-hidden="true">↻</span><span><b>Yanlışlarım</b><small>Yapamadığın soruları yeniden çöz</small></span><span class="y">' + YN + " soru</span></a></div>" : "") +
        '<section class="giris"><h2>' + n + '. sınıf</h2><div class="ikili">' + DL.map(function (d) { var p = toplam(d); return '<a class="satir" href="#/ders/' + d.id + '"><span class="r" aria-hidden="true">' + SIM[d.id.split("-")[1]] + "</span><span><b>" + S.kac(d.kisa) + "</b><small>" + d.konular.length + " konu, " + p.top + ' soru</small></span><span class="y">' + (p.n ? p.d + "/" + p.top : "") + "</span></a>"; }).join("") + "</div>" +
        (n === 12 ? "<p>12. sınıflar 2026-2027 öğretim yılında önceki programla okuyor. Konular o programa göre hazırlandı.</p>" : "") + "</section>" +
        (H ? '<p><a href="#/hata">⚑ Hatalı bulduğun sorular (' + H + ")</a></p>" : "");
      return;
    }
    var YZ = [1, 2, 3, 4].filter(function (i) { return S.kayit.yaz["y-" + D.id + "-" + i]; }).length, U = []; D.konular.forEach(function (k) { if (U.indexOf(k.u) < 0) U.push(k.u); });
    S.el.innerHTML = '<nav class="yol" aria-label="Neredesin"><a href="#/">Lise Dersleri</a><span>›</span><span>' + S.kac(D.ad) + "</span></nav>" + '<section class="giris"><h1 tabindex="-1">' + S.kac(D.ad) + "</h1>" + (D.not ? "<p>" + S.kac(D.not) + "</p>" : "") + "</section>" +
      '<nav class="ders-sec kay" aria-label="Ders seç">' + DL.map(function (d) { return '<a href="#/ders/' + d.id + '"' + (d === D ? ' aria-current="true"' : "") + ">" + S.kac(d.kisa) + "</a>"; }).join("") + "</nav>" +
      '<div class="ikili"><a class="satir" href="#/yazili/' + D.id + '"><span class="r" aria-hidden="true">📝</span><span><b>Yazılı provaları</b><small>Karışık konular, 20 soru, 100 puan</small></span><span class="y">' + (YZ ? YZ + "/4" : "") + "</span></a></div>" +
      U.map(function (u) { return '<section class="giris"><h2>' + S.kac(u) + '</h2><div class="ikili">' + D.konular.filter(function (k) { return k.u === u; }).map(function (k) { var p = S.puan(k); return '<a class="satir" href="#/konu/' + k.id + '"><span class="r" aria-hidden="true">' + k.sim + "</span><span><b>" + S.kac(k.ad) + "</b><small>" + S.kac(k.ozet) + '</small></span><span class="y">' + (p.n ? p.d + "/" + p.top : "") + "</span></a>"; }).join("") + "</div></section>"; }).join("");
    var kay = S.el.querySelector(".kay"), sec = kay.querySelector("[aria-current]"); kay.scrollLeft = sec.offsetLeft - kay.offsetLeft - 40; // telefonda ders şeridi seçili dersten başlar
  };
  L.konuAlti = function (k) {
    var K = k.ders.konular, s = K[K.indexOf(k) + 1];
    return '<div class="dugmeler">' + (s ? '<a class="d" href="#/konu/' + s.id + '">Sıradaki konu: ' + S.kac(s.ad) + "</a>" : "") + (k.ders.ac ? '<a class="d i" href="#/acik/' + k.id + '">Açık uçlu sorular</a>' : "") + (k.yks ? '<a class="d i" href="../sinav/#/konu/' + k.yks + '">Üniversite sınavı düzeyinde çalış</a>' : "") + "</div>";
  };
  return L;
})();
