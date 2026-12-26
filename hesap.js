/* Ortak hesap: takma ad + kod ile giriş, ilerlemenin saklanması.
   Girişsiz kullanımda hiçbir şey gönderilmez; ilerleme yalnız cihazda kalır.
   Sunucu: Supabase (yalnız aşağıdaki ea_* işlevleri çağrılır, tablolara doğrudan erişim kapalıdır). */
(function () {
  "use strict";
  var SUPA_URL = "https://omwpvkvxxbdjgmrmlmge.supabase.co";
  var SUPA_KEY = "sb_publishable_aviOVQBbpROngjQZuMfWLw_8Aj8KO7N";
  var OTURUM = "ea-oturum";   // {ad, jeton}
  var SAHIP = "ea-sahip";     // cihazdaki ilerleme kimin (takma ad, küçük harf)

  // Hangi programın ilerlemesi hangi anahtarda durur
  var UYG = {
    ders: { anahtar: "ders-arkadasim-v1" },
    ingilizce: { anahtar: "bizim-mahalle-ingilizce" },
    // Özel eğitim: aile onayı (izin) olmadan sunucuya hiçbir şey gitmez
    ozel: { anahtar: "ozel-egitim-kayit" }
  };
  var KARDES = "ea-kardes";   // bu cihazda giriş yapmış çocuklar [{ad, jeton}]
  var SON = "ea-son";         // son çalışma zamanı; uzun ara verilince "Kim çalışıyor?" sorulur
  var KUTU = "ea-kutu:";      // o an çalışmayan çocuğun cihazdaki kayıtları (KUTU + takma ad)
  var VELI = "ea-veli";       // {takma ad: {var, ozel}} veli kaydı ve özel eğitim onayı (sunucudan gelir)
  var DAVET = "ea-davet";     // {takma ad ya da "": zaman} "Şimdi değil" denince bir hafta sorulmaz
  var SURUM = "2026-12-26";   // onay metninin tarihi; metin değişirse bu da değişir
  var kilit = false;          // çocuk değişirken eski sayfanın kayıt yazmasını durdurur

  var betikYolu = new URL(".", document.currentScript.src).href;
  var ls = window.localStorage;
  var asilYaz = Storage.prototype.setItem;
  var sayfa = null, dinleyen = [], zaman = {}, bekleyen = {};

  function oku(a) { try { return JSON.parse(ls.getItem(a)); } catch (e) { return null; } }
  function yaz(a, v) { try { asilYaz.call(ls, a, JSON.stringify(v)); } catch (e) {} }
  var ilkSon = +oku(SON) || 0; // sayfa açılırken yazılanlar aranın uzunluğunu bozmasın
  function oturum() { var o = oku(OTURUM); return o && o.jeton && o.ad ? o : null; }
  function kucuk(s) { return String(s || "").trim().toLocaleLowerCase("tr"); }

  function rpc(ad, veri, kalici) {
    return fetch(SUPA_URL + "/rest/v1/rpc/" + ad, {
      method: "POST", keepalive: !!kalici,
      headers: { "Content-Type": "application/json", apikey: SUPA_KEY, Authorization: "Bearer " + SUPA_KEY },
      body: JSON.stringify(veri || {})
    }).then(function (r) {
      return r.json().catch(function () { return null; }).then(function (j) {
        if (!r.ok) throw new Error("Bağlantı kurulamadı. İnternetini kontrol et.");
        if (j && j.hata) { var h = new Error(j.hata); h.kod = j.kod; throw h; }
        return j;
      });
    }, function () { throw new Error("Bağlantı kurulamadı. İnternetini kontrol et."); });
  }

  // İki kaydı birleştirir: hiçbir ilerleme kaybolmaz (sayılarda büyük olan kalır).
  function birlestir(a, b) {
    if (a == null) return b; if (b == null) return a;
    if (typeof a === "number" && typeof b === "number") return Math.max(a, b);
    if (Array.isArray(a) && Array.isArray(b)) {
      // kelime kutusu gibi diziler: günü (2. eleman) yeni olan, eşitse kutusu büyük olan
      var ga = +a[1] || 0, gb = +b[1] || 0;
      if (ga !== gb) return ga > gb ? a : b;
      return (+a[0] || 0) >= (+b[0] || 0) ? a : b;
    }
    if (typeof a === "object" && typeof b === "object" && !Array.isArray(a) && !Array.isArray(b)) {
      var s = {}, k;
      for (k in b) s[k] = b[k];
      for (k in a) s[k] = k in b ? birlestir(a[k], b[k]) : a[k];
      return s;
    }
    return a; // ayar gibi değerlerde bu cihazdaki kalır
  }
  function sayi(o) { return o && typeof o === "object" ? Object.keys(o).length : 0; }
  function bosMu(v) {
    if (!v || typeof v !== "object") return true;
    return !(sayi(v.konu) || sayi(v.d) || sayi(v.k) || sayi(v.t) || sayi(v.y) || sayi(v.h) || (v.sv && (sayi(v.sv.t) || sayi(v.sv.w))));
  }

  function veliDurumu() { var o = oturum(), v = oku(VELI); return (o && v && v[kucuk(o.ad)]) || null; }
  function veliYaz(d) { var o = oturum(), v = oku(VELI) || {}; if (!o) return; v[kucuk(o.ad)] = d; yaz(VELI, v); }
  // Sunucuya gidecek kayıt. Özel eğitim kaydı yalnız veli onayı varsa gider (sunucu da ayrıca denetler)
  function giden(uyg, v) { var d = veliDurumu(); return uyg !== "ozel" || (d && d.ozel) ? v : null; }
  function gonder(uyg, kalici) {
    var o = oturum(); if (!o) return Promise.resolve();
    bekleyen[uyg] = false;
    var v = giden(uyg, oku(UYG[uyg].anahtar)); if (!v) return Promise.resolve();
    return rpc("ea_yaz", { p_jeton: o.jeton, p_uygulama: uyg, p_veri: v }, kalici).catch(function (e) {
      if (e.kod === 401) { cikisYerel(); ciz(); }
      else if (e.kod === 403) { veliYaz({ var: true, ozel: false }); ciz(); }
      else bekleyen[uyg] = true;
    });
  }
  function sonraGonder(uyg) {
    if (!oturum()) return;
    bekleyen[uyg] = true;
    clearTimeout(zaman[uyg]);
    zaman[uyg] = setTimeout(function () { gonder(uyg); }, 1500);
  }
  // Programlar kayıt yazdıkça (kendi kodlarına dokunmadan) sunucuya da gider
  Storage.prototype.setItem = function (a, d) {
    if (kilit && this === ls) return;
    asilYaz.call(this, a, d);
    if (this === ls && oturum()) try { asilYaz.call(ls, SON, String(Date.now())); } catch (e) {}
    if (this === ls) for (var u in UYG) if (UYG[u].anahtar === a) sonraGonder(u);
  };
  function hepsiniGonder(kalici) {
    var l = [];
    for (var u in UYG) if (bekleyen[u]) { clearTimeout(zaman[u]); l.push(gonder(u, kalici)); }
    return Promise.all(l);
  }
  document.addEventListener("visibilitychange", function () { if (document.hidden) hepsiniGonder(true); });
  window.addEventListener("pagehide", function () { hepsiniGonder(true); });

  // Sunucudaki ilerlemeyi alır, cihazdakiyle birleştirir. ekle=false ise cihazdaki yok sayılır.
  function esitle(ekle) {
    var o = oturum(); if (!o) return Promise.resolve(false);
    return rpc("ea_al", { p_jeton: o.jeton }).then(function (c) {
      if (c && c.veli) veliYaz({ var: !!c.veli.var, ozel: !!c.veli.ozel });
      var uzak = (c && c.veriler) || {}, degisti = false, l = [];
      for (var u in UYG) {
        var a = UYG[u].anahtar, yerelHam = ls.getItem(a), yerel = oku(a);
        var son = ekle ? birlestir(yerel, uzak[u]) : (uzak[u] || null);
        if (son == null) { if (yerelHam != null) { ls.removeItem(a); if (u === sayfa) degisti = true; } continue; }
        var sonHam = JSON.stringify(son);
        if (sonHam !== yerelHam) { asilYaz.call(ls, a, sonHam); if (u === sayfa) degisti = true; }
        var g = giden(u, son);
        if (g && JSON.stringify(g) !== JSON.stringify(uzak[u] || null)) l.push(gonder(u));
      }
      asilYaz.call(ls, SAHIP, kucuk(o.ad));
      return Promise.all(l).then(function () { return degisti; });
    }, function (e) {
      if (e.kod === 401) { cikisYerel(); ciz(); }
      return false;
    });
  }
  function yenile() { location.reload(); }

  // ---------- Aynı cihazda birden çok çocuk ----------
  function kardesler() { var l = oku(KARDES); return Array.isArray(l) ? l.filter(function (k) { return k && k.ad && k.jeton; }) : []; }
  function kardesCikar(ad) { yaz(KARDES, kardesler().filter(function (k) { return kucuk(k.ad) !== kucuk(ad); })); }
  function kardesEkle(o) { kardesCikar(o.ad); yaz(KARDES, kardesler().concat({ ad: o.ad, jeton: o.jeton })); }
  // Cihazdaki çocuk kayıtları: "ea-" ile başlamayan her şey
  function kisisel() { var l = []; for (var i = 0; i < ls.length; i++) if (ls.key(i).indexOf("ea-") !== 0) l.push(ls.key(i)); return l; }
  // Kayıtları çocuğun kutusuna kaldırır. gerekli(anahtar) false derse o kayıt atılır (sunucuda duruyordur).
  function kaldir(ad, gerekli) {
    var a = KUTU + kucuk(ad), eski = ls.getItem(a), l = kisisel(), hepsi = {}, kutu = oku(a) || {};
    l.forEach(function (k) { hepsi[k] = ls.getItem(k); if (!gerekli || gerekli(k)) kutu[k] = hepsi[k]; });
    l.forEach(function (k) { ls.removeItem(k); });
    ls.removeItem(a);
    if (!sayi(kutu)) return true;
    try { asilYaz.call(ls, a, JSON.stringify(kutu)); return true; }
    catch (e) { // yer yetmedi: her şeyi olduğu gibi geri koy
      if (eski != null) asilYaz.call(ls, a, eski);
      l.forEach(function (k) { asilYaz.call(ls, k, hepsi[k]); });
      return false;
    }
  }
  function indir(ad) {
    var a = KUTU + kucuk(ad), kutu = oku(a); if (!kutu) return;
    ls.removeItem(a);
    for (var k in kutu) {
      var su = oku(k), once = null; try { once = JSON.parse(kutu[k]); } catch (e) {}
      asilYaz.call(ls, k, su != null && once != null ? JSON.stringify(birlestir(su, once)) : kutu[k]);
    }
  }
  var YERYOK = "Bu cihazda yer kalmadığı için çocuk değiştirilemedi. Kayıtlar olduğu gibi duruyor.";
  // Girişsiz yapılmış çalışmalar varsa bu hesaba eklenip eklenmeyeceği sorulur
  function misafirSor() {
    var dolu = kisisel().some(function (a) { return a.indexOf("ozel-egitim-") === 0 && (a !== UYG.ozel.anahtar || !bosMu(oku(a))); });
    for (var u in UYG) if (!bosMu(oku(UYG[u].anahtar))) dolu = true;
    if (dolu && !confirm("Bu cihazda girişsiz yapılmış çalışmalar var. Senin hesabına eklensin mi?\n\nTamam: eklensin\nİptal: eklenmesin (bu cihazdaki silinir)")) kisisel().forEach(function (a) { ls.removeItem(a); });
  }
  function degistir(ad) {
    var y = kardesler().filter(function (k) { return kucuk(k.ad) === kucuk(ad); })[0], o = oturum();
    if (!y) return pencere("giris");
    if (o && kucuk(o.ad) === kucuk(ad)) { yaz(SON, Date.now()); kapat(); return; }
    var sahip = o ? o.ad : ls.getItem(SAHIP);
    hepsiniGonder().then(function () {
      kilit = true;
      if (sahip && !kaldir(sahip)) { kilit = false; alert(YERYOK); return; }
      if (!sahip) misafirSor();
      yaz(OTURUM, y); asilYaz.call(ls, SAHIP, kucuk(y.ad)); yaz(SON, Date.now());
      indir(y.ad); yenile();
    });
  }
  // Başka sekmede çocuk değişirse bu sekme eski çocuğun kaydını yenisine yazmasın
  window.addEventListener("storage", function (e) {
    if (e.key !== OTURUM) return;
    var a = null, b = null; try { a = JSON.parse(e.oldValue); b = JSON.parse(e.newValue); } catch (x) {}
    if (kucuk(a && a.ad) !== kucuk(b && b.ad)) { kilit = true; yenile(); }
  });

  // Oturum sunucuda kapanmışsa: kayıtlar cihazda kalır, sahibi SAHIP'te yazılıdır
  function cikisYerel() { var o = oturum(); if (o) { kardesCikar(o.ad); asilYaz.call(ls, SAHIP, kucuk(o.ad)); } ls.removeItem(OTURUM); }
  function cikis() {
    var o = oturum(); if (!o) return;
    for (var u in UYG) bekleyen[u] = true;
    hepsiniGonder().then(function () {
      var kaldi = false; for (var u in UYG) if (bekleyen[u]) kaldi = true;
      if (kaldi && !confirm("İnternet yok gibi görünüyor. Şimdi çıkarsan son yaptıkların kaydedilmeyebilir. Yine de çıkılsın mı?")) return;
      // Sunucuda duranlar silinir; yalnız cihazda duranlar (aile fotoğrafları, onaysız özel eğitim kaydı) çocuğun kutusuna kalkar
      kilit = true;
      if (!kaldir(o.ad, function (k) {
        for (var u in UYG) if (UYG[u].anahtar === k) { var v = oku(k); return u === "ozel" && !giden(u, v); }
        return true;
      })) { kilit = false; alert(YERYOK); return; }
      rpc("ea_cikis", { p_jeton: o.jeton }, true).catch(function () {});
      cikisYerel(); ls.removeItem(SAHIP);
      yenile();
    });
  }

  // ---------- Görünüm ----------
  var stil = document.createElement("style");
  stil.textContent =
    ".ea-dugme{font:800 15px/1 'Nunito','Trebuchet MS',system-ui,sans-serif;border:0;border-radius:999px;padding:9px 14px;background:#fff;color:#1e293b;box-shadow:0 2px 0 rgba(15,23,42,.18),0 0 0 1px rgba(15,23,42,.08);cursor:pointer;white-space:nowrap;max-width:46vw;overflow:hidden;text-overflow:ellipsis}" +
    "body:has(.alt-menu) .ea-yuzen,body:has(.ders-ust) .ea-yuzen{display:none}" +
    ".ea-ev{right:auto!important;left:10px;text-decoration:none;display:inline-block}" +
    ".ea-yuzen{position:fixed;z-index:9000;right:10px;bottom:calc(env(safe-area-inset-bottom,0px) + 10px);opacity:.96}" +
    ".ea-perde{position:fixed;inset:0;z-index:9999;background:rgba(15,23,42,.55);display:flex;align-items:center;justify-content:center;padding:16px;font:700 16px/1.4 'Nunito','Trebuchet MS',system-ui,sans-serif;color:#1e293b}" +
    ".ea-kutu{background:#fff;border-radius:22px;padding:20px;width:100%;max-width:360px;max-height:92vh;overflow:auto;box-shadow:0 12px 40px rgba(0,0,0,.3)}" +
    ".ea-kutu h2{font:800 24px/1.1 'Baloo 2','Trebuchet MS',sans-serif;margin:0 0 4px}" +
    ".ea-sekme{display:flex;gap:8px;margin:12px 0}.ea-sekme button{flex:1;border:0;border-radius:14px;padding:10px;font:inherit;font-weight:800;background:#e2e8f0;color:#475569;cursor:pointer}.ea-sekme button.ea-secili{background:#3b82f6;color:#fff}" +
    ".ea-kutu label{display:block;margin:10px 0 4px;font-size:14px;color:#475569}" +
    ".ea-kutu input{width:100%;box-sizing:border-box;font:inherit;font-size:18px;padding:11px 12px;border:2px solid #cbd5e1;border-radius:14px;background:#fff;color:#1e293b}" +
    ".ea-kutu input:focus{outline:0;border-color:#3b82f6}" +
    ".ea-not{font-size:13.5px;font-weight:600;color:#64748b;margin:8px 0 0}" +
    ".ea-uyari{background:#fef3c7;color:#92400e;border-radius:12px;padding:9px 11px;font-size:13.5px;margin-top:10px}" +
    ".ea-hata{color:#b91c1c;font-size:14.5px;min-height:20px;margin:8px 0 0}" +
    ".ea-ana{width:100%;border:0;border-radius:16px;padding:13px;margin-top:10px;font:800 19px/1 'Baloo 2','Trebuchet MS',sans-serif;background:#22c55e;color:#fff;box-shadow:0 4px 0 #15803d;cursor:pointer}.ea-ana[disabled]{opacity:.6}" +
    ".ea-ikinci{width:100%;border:0;background:none;padding:12px;margin-top:4px;font:inherit;color:#475569;cursor:pointer}" +
    ".ea-genis{max-width:520px}.ea-genis p,.ea-genis ul{margin:8px 0}.ea-genis ul{padding-left:22px;list-style:disc}.ea-genis h3{font-size:17px;margin:14px 0 0}.ea-genis summary{cursor:pointer;padding:12px 0;color:#1b56c4}.ea-genis details p{font-size:14.5px;font-weight:600}" +
    ".ea-kutu select{width:100%;box-sizing:border-box;font:inherit;font-size:18px;padding:11px 12px;border:2px solid #cbd5e1;border-radius:14px;background:#fff;color:#1e293b}" +
    ".ea-kutu .ea-onay{display:flex;gap:12px;align-items:flex-start;color:#1e293b;font-size:15.5px;margin:14px 0}.ea-kutu .ea-onay input{flex:none;width:26px;height:26px;margin:0;padding:0}.ea-onay small{display:block;color:#475569;font-size:13.5px;margin-top:4px}" +
    ".ea-iki{display:block;box-sizing:border-box;width:100%;border:2px solid #cbd5e1;border-radius:16px;background:#fff;color:#1e293b;padding:12px;margin-top:10px;font:inherit;font-weight:800;text-align:center;text-decoration:none;cursor:pointer}.ea-link{display:block;box-sizing:border-box;text-align:center;text-decoration:none}" +
    ".ea-kim{display:grid;gap:8px;margin:14px 0 4px}.ea-kim button{display:flex;align-items:center;gap:12px;width:100%;min-height:56px;border:2px solid #cbd5e1;border-radius:16px;background:#fff;color:#1e293b;padding:8px 12px;font:inherit;font-size:19px;font-weight:800;text-align:left;cursor:pointer;overflow-wrap:anywhere}.ea-kim button[aria-current]{border-color:#15803d;background:#f0fdf4}.ea-kim i{flex:none;width:38px;height:38px;border-radius:50%;background:#1b56c4;color:#fff;font-style:normal;display:grid;place-items:center}.ea-kim small{margin-left:auto;font-size:13.5px;color:#166534}" +
    ".ea-goz{display:flex;gap:8px}.ea-goz button{border:2px solid #cbd5e1;background:#fff;border-radius:14px;padding:0 12px;font-size:18px;cursor:pointer}";
  document.head.appendChild(stil);

  function el(html) { var d = document.createElement("div"); d.innerHTML = html; return d.firstElementChild; }
  function guvenli(y) { return String(y).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function kapat() { var p = document.querySelector(".ea-perde"); if (p) p.remove(); }

  function kimListesi(o) {
    return '<div class="ea-kim">' + kardesler().map(function (k) {
      var bu = o && kucuk(k.ad) === kucuk(o.ad);
      return '<button type="button" data-kim="' + guvenli(k.ad) + '"' + (bu ? ' aria-current="true"' : "") + '><i aria-hidden="true">' + guvenli(k.ad.charAt(0).toLocaleUpperCase("tr")) + "</i>" + guvenli(k.ad) + (bu ? "<small>şu an</small>" : "") + "</button>";
    }).join("") + '</div><button class="ea-ikinci" type="button" data-kardes>＋ Bu cihaza kardeş ekle</button>';
  }
  function kimBagla(p) {
    [].forEach.call(p.querySelectorAll("[data-kim]"), function (b) { b.onclick = function () { degistir(b.dataset.kim); }; });
    p.querySelector("[data-kardes]").onclick = function () { pencere("giris", true); };
  }
  // İki ve daha çok çocuk varsa, yarım saatlik aradan sonra kimin çalıştığı sorulur
  function kimSor() {
    kapat();
    var p = el('<div class="ea-perde"><div class="ea-kutu" role="dialog" aria-modal="true" aria-label="Kim çalışıyor?"><h2>Kim çalışıyor?</h2>' +
      '<p class="ea-not">Adına dokun. Herkesin yıldızı ayrı durur.</p>' + kimListesi(oturum()) + "</div></div>");
    kimBagla(p); document.body.appendChild(p); p.querySelector("[data-kim]").focus();
  }

  function pencere(mod, kardes) {
    kapat();
    var o = oturum();
    if (o && !kardes) {
      var p = el('<div class="ea-perde"><div class="ea-kutu" role="dialog" aria-modal="true"><h2>👋 Merhaba ' + guvenli(o.ad) + '</h2>' +
        '<p class="ea-not">Giriş yaptın. Yıldızların ve kaldığın yer kaydediliyor; başka telefonda ya da tablette aynı ad ve kodla girince geri gelir.</p>' + kimListesi(o) +
        '<button class="ea-ana" data-kapat>Tamam</button><button class="ea-ikinci" data-cikis>Çıkış yap</button>' +
        '<p class="ea-not">Çıkış yapınca bu cihazda görünmez; aynı ad ve kodla girince geri gelir.</p></div></div>');
      kimBagla(p);
      p.querySelector("[data-kapat]").onclick = kapat;
      p.querySelector("[data-cikis]").onclick = cikis;
      p.onclick = function (e) { if (e.target === p) kapat(); };
      document.body.appendChild(p);
      return;
    }
    mod = mod === "kayit" ? "kayit" : "giris";
    var k = mod === "kayit";
    var q = el('<div class="ea-perde"><form class="ea-kutu" role="dialog" aria-modal="true" autocomplete="off">' +
      '<h2>' + (k ? "✨ Kayıt ol" : kardes ? "Kardeş ekle" : "🔑 Giriş yap") + '</h2>' +
      '<div class="ea-sekme"><button type="button" data-mod="giris" class="' + (k ? "" : "ea-secili") + '">Giriş yap</button><button type="button" data-mod="kayit" class="' + (k ? "ea-secili" : "") + '">Kayıt ol</button></div>' +
      '<label for="ea-ad">Takma adın</label><input id="ea-ad" maxlength="16" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="örnek: maviyildiz">' +
      '<label for="ea-kod">Kodun</label><div class="ea-goz"><input id="ea-kod" type="password" maxlength="32" placeholder="' + (k ? "en az 4 harf ya da rakam" : "kodun") + '"><button type="button" data-goz aria-label="Kodu göster">👁️</button></div>' +
      (k ? '<div class="ea-uyari">⚠️ Gerçek adını ve soyadını yazma, bir takma ad seç. Takma adın başarı tablosunda görünür. Kodunu bir kâğıda yaz; unutursan bir büyüğüne söyle.</div>'
         : '<p class="ea-not">Hesabın yoksa üstteki <b>Kayıt ol</b>\'a dokun. Giriş yapmadan da devam edebilirsin.</p>') +
      '<p class="ea-hata" role="alert"></p>' +
      '<button class="ea-ana" type="submit">' + (k ? "Kayıt ol" : "Giriş yap") + '</button>' +
      '<button class="ea-ikinci" type="button" data-kapat>Vazgeç</button></form></div>');
    // Çıkış yapılmış ama bu cihazda kayıtlı kardeşler varsa adına dokunması yeter
    if (!o && !k && kardesler().length) { var kl = el("<div>" + kimListesi(null) + "</div>"); kl.querySelector("[data-kardes]").remove(); q.querySelector(".ea-sekme").after(kl); [].forEach.call(kl.querySelectorAll("[data-kim]"), function (b) { b.onclick = function () { degistir(b.dataset.kim); }; }); }
    var hata = q.querySelector(".ea-hata"), ad = q.querySelector("#ea-ad"), kod = q.querySelector("#ea-kod"), dugme = q.querySelector(".ea-ana");
    q.querySelector("[data-kapat]").onclick = kapat;
    q.querySelector("[data-goz]").onclick = function () { kod.type = kod.type === "password" ? "text" : "password"; };
    [].forEach.call(q.querySelectorAll("[data-mod]"), function (b) { b.onclick = function () { pencere(b.dataset.mod, kardes); }; });
    q.onclick = function (e) { if (e.target === q) kapat(); };
    q.querySelector("form").onsubmit = function (e) {
      e.preventDefault(); hata.textContent = "";
      var a = ad.value.trim(), c = kod.value;
      if (a.length < 3) return void (hata.textContent = "Takma ad en az 3 harf olmalı.");
      if (!/^[A-Za-z0-9ÇĞİÖŞÜçğıöşü_.\-]+$/.test(a)) return void (hata.textContent = "Takma adda yalnız harf ve rakam olsun, boşluk olmasın.");
      if (c.length < 4) return void (hata.textContent = "Kod en az 4 harf ya da rakam olmalı.");
      dugme.disabled = true; dugme.textContent = "Bekle…";
      rpc(k ? "ea_kayit" : "ea_giris", { p_ad: a, p_kod: c }).then(function (j) {
        var eski = oturum(), sahip = eski ? eski.ad : ls.getItem(SAHIP), once = eski ? hepsiniGonder() : Promise.resolve();
        return once.then(function () {
          kilit = true;
          if (sahip && kucuk(sahip) !== kucuk(j.ad)) {
            // Cihazdaki kayıt kardeşinin: onun kutusuna kalkar, bu çocuğa karışmaz
            if (!kaldir(sahip)) { kilit = false; throw new Error(YERYOK); }
          } else if (!k && !sahip) {
            misafirSor();
          }
          var o = { ad: j.ad, jeton: j.jeton };
          yaz(OTURUM, o); kardesEkle(o); asilYaz.call(ls, SAHIP, kucuk(j.ad)); yaz(SON, Date.now());
          indir(j.ad);
          if (k) try { sessionStorage.setItem("ea-veli-ac", "1"); } catch (e) {} // çocuk hesabı açıldı, sırada veli kaydı var
          return esitle(true).then(function () { kapat(); yenile(); });
        });
      }).catch(function (er) { hata.textContent = er.message; dugme.disabled = false; dugme.textContent = k ? "Kayıt ol" : "Giriş yap"; });
    };
    document.body.appendChild(q);
    setTimeout(function () { ad.focus(); }, 50);
  }

  // ---------- Veli kaydı ----------
  function davetZamani(yazilsin) {
    var d = oku(DAVET) || {}, o = oturum(), k = o ? kucuk(o.ad) : "";
    if (yazilsin) { d[k] = Date.now(); yaz(DAVET, d); }
    return +d[k] || 0;
  }
  function aileYolu() { return betikYolu + "aile/"; }
  // İlk açılış ekranı: kaydı olmayanlara ve velisi kayıtlı olmayan çocuklara
  function veliDavet(kendiliginden) {
    kapat();
    var o = oturum();
    var p = el('<div class="ea-perde"><div class="ea-kutu ea-genis" role="dialog" aria-modal="true" aria-labelledby="ea-vb"><h2 id="ea-vb">Sayın veli, çocuğunuzun gelişimini birlikte izleyelim</h2>' +
      '<p>Çocuğunuzun gelişimini görebilmeniz için veli kaydı ve onayı gerekir.</p>' +
      '<h3>Neden veli olarak kaydolmalıyım?</h3><ul><li>Hangi konularda güçlü olduğunu görürsünüz.</li><li>Hangi konularda desteğe ihtiyacı olduğunu ve yanlış yaptığı soruları görürsünüz.</li><li>Derslere göre başarı grafiğini izler, ona doğru zamanda destek olursunuz.</li></ul>' +
      '<p class="ea-not">Çocuğunuzun gerçek adını istemiyoruz; bir takma ad yeterli. Kayıtlarını yalnız siz ve site yöneticisi görebilir. Takma adı ve ders puanı başarı tablosunda yer alabilir; özel eğitim çalışmaları yer almaz.</p>' +
      '<button class="ea-ana" type="button" data-kaydol>Veli olarak kaydol</button>' +
      (o ? "" : '<button class="ea-iki" type="button" data-giris>Çocuğumun kaydı var, giriş yap</button>') +
      '<a class="ea-iki" href="' + aileYolu() + '">Veli kaydım var, aile girişi</a>' +
      '<button class="ea-ikinci" type="button" data-kapat>Şimdi değil, derslere devam et</button></div></div>');
    p.querySelector("[data-kapat]").onclick = function () { davetZamani(true); kapat(); };
    p.querySelector("[data-kaydol]").onclick = function () { if (oturum()) veliForm(); else pencere("kayit"); };
    var g = p.querySelector("[data-giris]"); if (g) g.onclick = function () { pencere("giris"); };
    document.body.appendChild(p); p.querySelector("[data-kaydol]").focus({ preventScroll: true });
  }
  function veliForm() {
    kapat();
    var o = oturum(); if (!o) return pencere("kayit");
    var p = el('<div class="ea-perde"><form class="ea-kutu ea-genis" role="dialog" aria-modal="true" aria-labelledby="ea-vf"><h2 id="ea-vf">Veli kaydı</h2>' +
      '<p class="ea-not">Çocuk: <b>' + guvenli(o.ad) + '</b>. Kardeşi için veli kaydınız varsa aynı telefon ya da e-posta ile aynı şifreyi yazın; bu çocuk da kaydınıza eklenir.</p>' +
      '<label for="ea-va">Adınız ve soyadınız</label><input id="ea-va" maxlength="60" autocomplete="name">' +
      '<label for="ea-vy">Çocuğa yakınlığınız</label><select id="ea-vy"><option value="">Seçin</option><option>Anne</option><option>Baba</option><option>Yasal vasi</option></select>' +
      '<label for="ea-vi">Cep telefonunuz ya da e-postanız</label><input id="ea-vi" maxlength="120" autocomplete="username" autocapitalize="none" spellcheck="false">' +
      '<label for="ea-vs">Veli şifresi (en az 8 karakter)</label><div class="ea-goz"><input id="ea-vs" type="password" maxlength="64" autocomplete="new-password"><button type="button" data-goz aria-label="Şifreyi göster">👁️</button></div>' +
      '<p class="ea-not">Bu şifre size özeldir, çocuğun kodundan farklı olsun.</p>' +
      '<details><summary>Bilgiler nasıl kullanılır?</summary><p>Bilgilerden sitenin sahibi Şevket Cihan sorumludur (veri sorumlusu).</p><p>Adınız, yakınlığınız ve iletişim bilginiz çocuğunuzun velisi olduğunuzu bilmek, aile sayfasına girmenizi sağlamak ve gerektiğinde size ulaşmak için saklanır. Çocuğun takma adı, çözdüğü testler, yanlışları, hangi gün hangi konuya girip ne kadar çalıştığı gelişimini göstermek için saklanır. Reklam için kullanılmaz, satılmaz.</p><p>Kayıtlar Avrupa’daki bir sunucuda durur. Siz ve site yöneticisi görür. Aile sayfasından onayınızı geri alabilir, veli kaydınızı silebilirsiniz. <a href="' + betikYolu + 'gizlilik.html" target="_blank" rel="noopener">Gizlilik ve KVKK sayfası</a></p></details>' +
      '<label class="ea-onay"><input type="checkbox" id="ea-o1"><span>Bu çocuğun velisiyim. Bilgilerin nasıl kullanıldığını okudum, kayıt tutulmasını onaylıyorum.</span></label>' +
      '<label class="ea-onay"><input type="checkbox" id="ea-o2"><span><b>Özel Eğitim bölümünü kullanıyorsa:</b> Bu bölümdeki çalışmalarının da kaydedilmesine açık rıza veriyorum. <small>Çocuğun özel eğitim aldığını gösterebileceği için ayrıca soruyoruz. İsteğe bağlıdır; işaretlemezseniz o bölüm yine açıktır, kaydı yalnız bu cihazda kalır. Tanı ya da rapor istemeyiz.</small></span></label>' +
      '<p class="ea-hata" role="alert"></p><button class="ea-ana" type="submit">Kaydı tamamla</button><button class="ea-ikinci" type="button" data-kapat>Şimdi değil</button></form></div>');
    function q(i) { return p.querySelector("#" + i); }
    var hata = p.querySelector(".ea-hata"), d = p.querySelector(".ea-ana");
    p.querySelector("[data-goz]").onclick = function () { var x = q("ea-vs"); x.type = x.type === "password" ? "text" : "password"; };
    p.querySelector("[data-kapat]").onclick = function () { davetZamani(true); kapat(); };
    p.querySelector("form").onsubmit = function (e) {
      e.preventDefault(); hata.textContent = "";
      if (!q("ea-o1").checked) return void (hata.textContent = "Devam etmek için veli onayını işaretleyin.");
      d.disabled = true; d.textContent = "Bekleyin…";
      rpc("ea_veli_kayit", { p_jeton: o.jeton, p_ad: q("ea-va").value, p_yakinlik: q("ea-vy").value, p_iletisim: q("ea-vi").value, p_sifre: q("ea-vs").value, p_onay: true, p_ozel: q("ea-o2").checked, p_surum: SURUM }).then(function (j) {
        veliYaz({ var: true, ozel: !!j.ozel }); ciz();
        if (j.ozel) sonraGonder("ozel");
        var k = p.querySelector(".ea-kutu");
        k.innerHTML = '<h2>Kaydınız tamam</h2><p>Aile sayfasına telefonunuz ya da e-postanız ve veli şifrenizle girersiniz. Şifrenizi bir yere not edin.</p><a class="ea-ana ea-link" href="' + aileYolu() + '">Aile sayfasını aç</a><button class="ea-ikinci" type="button">Derslere devam et</button>';
        k.onsubmit = null; k.querySelector("button").onclick = kapat; k.querySelector("a").focus();
      }).catch(function (er) { hata.textContent = er.message; d.disabled = false; d.textContent = "Kaydı tamamla"; });
    };
    document.body.appendChild(p); q("ea-va").focus();
  }

  var dugmeEl = null;
  function ciz() {
    var o = oturum();
    if (dugmeEl) dugmeEl.textContent = o ? "👤 " + o.ad : "👤 Giriş yap";
    dinleyen.forEach(function (f) { try { f(o ? o.ad : null); } catch (e) {} });
  }

  window.Hesap = {
    ad: function () { var o = oturum(); return o ? o.ad : null; },
    ac: pencere,
    cikis: cikis,
    veli: veliDurumu,
    veliAc: function () { var d = veliDurumu(); if (d && d.var) location.href = aileYolu(); else if (oturum()) veliForm(); else veliDavet(); },
    kimlik: function () { var o = oturum(); return o ? kucuk(o.ad) : null; },
    // Başarı tablosu; giriş yapılmışsa çocuğun kendi satırı da gelir
    siralama: function () { var o = oturum(); return rpc("ea_siralama", { p_jeton: o ? o.jeton : null }); },
    degisince: function (f) { dinleyen.push(f); f(this.ad()); },
    // sayfa: "ders" | "ingilizce" | "ozel" | null (karşılama).  yer: düğmenin konacağı eleman (yoksa köşede yüzer)
    baslat: function (s) {
      s = s || {}; sayfa = s.sayfa || null;
      if (s.dugme !== false) {
        dugmeEl = el('<button type="button" class="ea-dugme"></button>');
        dugmeEl.onclick = function () { pencere(); };
        var yer = s.yer && document.querySelector(s.yer);
        if (yer) yer.appendChild(dugmeEl); else {
          dugmeEl.classList.add("ea-yuzen"); document.body.appendChild(dugmeEl);
          var ev = el('<a class="ea-dugme ea-yuzen ea-ev" href="../" aria-label="Ana sayfaya dön">🏠 Ana sayfa</a>');
          document.body.appendChild(ev);
        }
      }
      ciz();
      var simdi = oturum();
      if (!simdi) { if (Date.now() - davetZamani() > 6048e5) veliDavet(); return; }
      var formAc = false; try { formAc = sessionStorage.getItem("ea-veli-ac") === "1"; sessionStorage.removeItem("ea-veli-ac"); } catch (e) {}
      if (!kardesler().some(function (k) { return kucuk(k.ad) === kucuk(simdi.ad); })) kardesEkle(simdi);
      if (kardesler().length > 1 && Date.now() - ilkSon > 18e5) kimSor();
      // Açılışta sunucudakiyle eşitle; bu sayfanın kaydı değiştiyse bir kez yenile
      var isaret = "ea-yenilendi-" + (sayfa || "ana");
      esitle(true).then(function (degisti) {
        if (degisti && sayfa && !sessionStorage.getItem(isaret)) { sessionStorage.setItem(isaret, "1"); if (formAc) sessionStorage.setItem("ea-veli-ac", "1"); yenile(); }
        else {
          sessionStorage.removeItem(isaret); ciz();
          var d = veliDurumu();
          if (d && !d.var && !document.querySelector(".ea-perde")) { if (formAc) veliForm(); else if (Date.now() - davetZamani() > 6048e5) veliDavet(); }
        }
      });
    }
  };
})();
