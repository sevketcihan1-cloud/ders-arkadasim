/* Özel eğitim: yıldız, doğru / yardımla kaydı ve aile onayı.
   Yıldız çalışma BİTİNCE verilir, yanlışta eksilmez, başarı tablosuna girmez.
   Kayıt cihazda durur; veli onayı varsa hesap.js bu kaydı çocuğun hesabına da yazar (onay sunucuda durur).
   Kayıt biçimi (hesap.js birleştirirken ikinci sıradaki zamanı yeni olanı seçer):
     y[konu] = [kaç kez bitirdi, son zaman]
     h[konu][öğe] = [kendi başına, son zaman, yardımla, sonuncusu 1 | 0]
     d[anahtar] = [yetişkinin değerlendirmesi, zaman]
     a[konu] = konunun ekranda görünen adı */
(function () {
  "use strict";
  var ANAHTAR = "ozel-egitim-kayit", ESKI = "ozel-egitim-v1";
  var betik = document.currentScript, KOK = new URL(".", betik.src).href, KONU = betik.getAttribute("data-konu");
  var ls = window.localStorage;

  function oku() {
    var v = null; try { v = JSON.parse(ls.getItem(ANAHTAR)); } catch (e) {}
    if (!v || typeof v !== "object") v = {};
    ["y", "h", "d", "a"].forEach(function (k) { if (!v[k] || typeof v[k] !== "object") v[k] = {}; });
    return v;
  }
  function yaz(v) { try { ls.setItem(ANAHTAR, JSON.stringify(v)); return true; } catch (e) { return false; } }
  function dizi(x) { return Array.isArray(x) ? x : []; }

  // Eski kayıt (yalnız bu cihazdaydı) yeni biçime bir kez taşınır
  (function () {
    var e = null; try { e = JSON.parse(ls.getItem(ESKI)); } catch (x) {}
    if (!e || typeof e !== "object") return;
    var v = oku(); for (var k in e) if (!v.d[k]) v.d[k] = [e[k], 1];
    if (yaz(v)) ls.removeItem(ESKI);
  })();

  // Gün gün kayıt aynı yerde durur; veli onayı yoksa cihazdan çıkmaz
  Gunluk.kur(ANAHTAR);

  function yildizSayisi(v) { v = v || oku(); return Object.keys(v.y).reduce(function (t, k) { return t + (+dizi(v.y[k])[0] || 0); }, 0); }
  function bugunSayisi(v) { var b = new Date().toDateString(); return Object.keys(v.y).filter(function (k) { return new Date(dizi(v.y[k])[1]).toDateString() === b; }).length; }

  /* ---------- görünüm ---------- */
  var st = document.createElement("style");
  st.textContent =
    ".yz-bar{background:#fff7dc;color:#1b1f3b;border-bottom:2px solid #f0d889;font-family:inherit}" +
    ".yz-ic{max-width:1120px;margin:0 auto;padding:8px 16px;display:flex;align-items:center;gap:8px 14px;flex-wrap:wrap}" +
    ".yz-say{display:inline-flex;align-items:center;gap:8px;font-size:20px;font-weight:700;margin-right:auto}.yz-say svg{width:30px;height:30px;flex:none}" +
    ".yz-bar button{min-height:46px;border:2px solid #8a6a00;border-radius:12px;background:#fff;color:#1b1f3b;font:inherit;font-size:17px;font-weight:700;padding:6px 14px;cursor:pointer}" +
    ".yz-bar button:focus-visible,.yz-perde button:focus-visible,.yz-perde input:focus-visible{outline:4px solid #1565d8;outline-offset:2px}" +
    ".yz-not{flex-basis:100%;margin:0;font-size:16px}" +
    ".yz-perde{position:fixed;inset:0;z-index:9500;background:rgba(27,31,59,.72);display:flex;align-items:center;justify-content:center;padding:16px;font-family:inherit}" +
    ".yz-kut{border:0;background:#fff7dc;color:#1b1f3b;border-radius:28px;padding:26px 34px 30px;font:inherit;text-align:center;cursor:pointer;width:min(100%,380px)}" +
    ".yz-kut svg{width:min(56vw,210px);height:auto;display:block;margin:0 auto 8px}.yz-kut b{display:block;font-size:44px;line-height:1.15}.yz-kut span{font-size:23px}" +
    "@media(prefers-reduced-motion:no-preference){.yz-kut svg{animation:yz-gel .5s cubic-bezier(.2,1.5,.5,1)}@keyframes yz-gel{from{transform:scale(.3) rotate(-30deg)}}}" +
    "";
  document.head.appendChild(st);
  var YILDIZ = '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 5l13.6 28.4 31.2 4.1-22.900 21.700 5.700 31L50 75.200 22.400 90.200l5.700-31L5.200 37.500l31.200-4.100z" fill="#ffc62e" stroke="#8a6a00" stroke-width="4" stroke-linejoin="round"/></svg>';

  function izinli() { var d = window.Hesap && Hesap.veli(); return !!(d && d.ozel); }

  var bar = null;
  function ciz() {
    if (!bar) return;
    var v = oku(), n = yildizSayisi(v), ad = window.Hesap && Hesap.ad();
    bar.innerHTML = '<div class="yz-ic"><span class="yz-say">' + YILDIZ + "<span></span></span>" +
      '<button type="button" data-h></button>' + (ad ? '<button type="button" data-o></button>' : "") + "</div>";
    bar.querySelector(".yz-say span").textContent = n + " yıldız";
    var h = bar.querySelector("[data-h]"); h.textContent = ad || "Giriş yap"; if (ad) h.setAttribute("aria-label", ad + " çalışıyor. Çocuk değiştir");
    h.onclick = function () { Hesap.ac(); };
    var o = bar.querySelector("[data-o]");
    if (o) { o.textContent = izinli() ? "Aile sayfası" : "Aile onayı ver"; o.onclick = function () { Hesap.veliAc(); }; }
    if (!KONU && !izinli()) {
      var p = document.createElement("p"); p.className = "yz-not";
      p.textContent = ad ? "Yıldızlar şimdilik yalnız bu cihazda. Aile onay verirse çocuğun hesabına da kaydedilir." : "Yıldızlar yalnız bu cihazda duruyor.";
      bar.firstChild.appendChild(p);
    }
  }

  /* ---------- yıldız ve kutlama ---------- */
  var ses = new Audio();
  // iPhone: ilk dokunuşta ses açılır, yoksa sonradan çalmaz
  addEventListener("click", function () { ses.src = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA="; var p = ses.play(); if (p) p.catch(function () {}); }, { once: true, capture: true });

  // ver(devam)  ya da  ver({konu, ad, sessiz}, devam)
  function ver(s, devam) {
    if (typeof s === "function") { devam = s; s = {}; }
    var id = s.konu || KONU, ad = s.ad || document.querySelector("h1") && document.querySelector("h1").textContent, v = oku(), e = dizi(v.y[id]);
    v.y[id] = [(+e[0] || 0) + 1, Date.now()]; v.a[id] = ad; yaz(v); Gunluk.yildiz(id, ad); ciz();
    var n = yildizSayisi(v), p = document.createElement("div"), bitti = false; p.className = "yz-perde"; p.setAttribute("role", "status");
    p.innerHTML = '<button type="button" class="yz-kut">' + YILDIZ + "<b>Aferin!</b><span></span></button>";
    p.querySelector("span").textContent = n === 1 ? "İlk yıldızını aldın." : n + " yıldızın oldu.";
    function son() { if (bitti) return; bitti = true; p.remove(); if (devam) devam(); }
    p.onclick = son; document.body.appendChild(p); p.firstChild.focus();
    if (!s.sessiz) { ses.src = KOK + "ses/4c4e2b11.mp3"; var c = ses.play(); if (c) c.catch(function () {}); }
    setTimeout(son, 3000);
  }

  // Bir sorunun sonucu. kendi = ilk dokunuşta, ipucu görmeden buldu
  function cevap(oge, kendi, konu, ad) {
    oge = String([].concat(oge).pop()).trim().slice(0, 90); if (!oge) return;
    var id = konu || KONU, v = oku(), k = v.h[id] || (v.h[id] = {}), e = dizi(k[oge]);
    k[oge] = [(+e[0] || 0) + (kendi ? 1 : 0), Date.now(), (+e[2] || 0) + (kendi ? 0 : 1), kendi ? 1 : 0];
    v.a[id] = ad || v.a[id] || (document.querySelector("h1") || {}).textContent; yaz(v);
  }

  window.Yildiz = {
    ver: ver, cevap: cevap,
    // Yetişkin değerlendirmeleri: sayfa düz nesneyle çalışır, burada zamanıyla saklanır
    puanlar: function () { var v = oku(), s = {}; for (var k in v.d) s[k] = dizi(v.d[k])[0]; return s; },
    puanYaz: function (K) { var v = oku(); for (var k in K) if (dizi(v.d[k])[0] !== K[k]) v.d[k] = [K[k], Date.now()]; yaz(v); },
    bugun: function () { return bugunSayisi(oku()); }
  };

  addEventListener("DOMContentLoaded", function () {
    bar = document.createElement("div"); bar.className = "yz-bar";
    var h = document.querySelector("header"); if (h) h.after(bar); else document.body.prepend(bar);
    ciz();
    var bas = document.querySelector("h1"); if (KONU && KONU !== "liste") Gunluk.konu(KONU, bas ? bas.textContent : KONU);
    if (window.Hesap) { Hesap.degisince(ciz); Hesap.baslat({ sayfa: "ozel", dugme: false }); }
  });
})();
