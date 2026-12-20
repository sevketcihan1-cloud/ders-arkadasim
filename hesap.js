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
    ingilizce: { anahtar: "bizim-mahalle-ingilizce" }
  };

  var ls = window.localStorage;
  var asilYaz = Storage.prototype.setItem;
  var sayfa = null, dinleyen = [], zaman = {}, bekleyen = {};

  function oku(a) { try { return JSON.parse(ls.getItem(a)); } catch (e) { return null; } }
  function yaz(a, v) { try { asilYaz.call(ls, a, JSON.stringify(v)); } catch (e) {} }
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
    return !(sayi(v.konu) || sayi(v.d) || sayi(v.k) || sayi(v.t) || (v.sv && (sayi(v.sv.t) || sayi(v.sv.w))));
  }

  function gonder(uyg, kalici) {
    var o = oturum(); if (!o) return Promise.resolve();
    var v = oku(UYG[uyg].anahtar); if (!v) return Promise.resolve();
    bekleyen[uyg] = false;
    return rpc("ea_yaz", { p_jeton: o.jeton, p_uygulama: uyg, p_veri: v }, kalici).catch(function (e) {
      if (e.kod === 401) { cikisYerel(false); ciz(); } else bekleyen[uyg] = true;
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
    asilYaz.call(this, a, d);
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
      var uzak = (c && c.veriler) || {}, degisti = false, l = [];
      for (var u in UYG) {
        var a = UYG[u].anahtar, yerelHam = ls.getItem(a), yerel = oku(a);
        var son = ekle ? birlestir(yerel, uzak[u]) : (uzak[u] || null);
        if (son == null) { if (yerelHam != null) { ls.removeItem(a); if (u === sayfa) degisti = true; } continue; }
        var sonHam = JSON.stringify(son);
        if (sonHam !== yerelHam) { asilYaz.call(ls, a, sonHam); if (u === sayfa) degisti = true; }
        if (sonHam !== JSON.stringify(uzak[u] || null)) l.push(gonder(u));
      }
      asilYaz.call(ls, SAHIP, kucuk(o.ad));
      return Promise.all(l).then(function () { return degisti; });
    }, function (e) {
      if (e.kod === 401) { cikisYerel(false); ciz(); }
      return false;
    });
  }
  function yenile() { location.reload(); }

  function cikisYerel(sil) {
    ls.removeItem(OTURUM);
    if (sil) { for (var u in UYG) ls.removeItem(UYG[u].anahtar); ls.removeItem(SAHIP); }
  }
  function cikis() {
    var o = oturum(); if (!o) return;
    for (var u in UYG) bekleyen[u] = true;
    hepsiniGonder().then(function () {
      var kaldi = false; for (var u in UYG) if (bekleyen[u]) kaldi = true;
      if (kaldi && !confirm("İnternet yok gibi görünüyor. Şimdi çıkarsan son yaptıkların kaydedilmeyebilir. Yine de çıkılsın mı?")) return;
      rpc("ea_cikis", { p_jeton: o.jeton }).catch(function () {});
      cikisYerel(true); // aynı cihazı başka çocuk kullanırsa ilerlemeler karışmasın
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
    ".ea-goz{display:flex;gap:8px}.ea-goz button{border:2px solid #cbd5e1;background:#fff;border-radius:14px;padding:0 12px;font-size:18px;cursor:pointer}";
  document.head.appendChild(stil);

  function el(html) { var d = document.createElement("div"); d.innerHTML = html; return d.firstElementChild; }
  function guvenli(y) { return String(y).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function kapat() { var p = document.querySelector(".ea-perde"); if (p) p.remove(); }

  function pencere(mod) {
    kapat();
    var o = oturum();
    if (o) {
      var p = el('<div class="ea-perde"><div class="ea-kutu" role="dialog" aria-modal="true"><h2>👋 Merhaba ' + guvenli(o.ad) + '</h2>' +
        '<p class="ea-not">Giriş yaptın. Yıldızların ve kaldığın yer kaydediliyor; başka telefonda ya da tablette aynı ad ve kodla girince geri gelir.</p>' +
        '<button class="ea-ana" data-kapat>Tamam</button><button class="ea-ikinci" data-cikis>Çıkış yap</button>' +
        '<p class="ea-not">Çıkış yapınca bu cihazdaki ilerleme silinir; hesabında durmaya devam eder.</p></div></div>');
      p.querySelector("[data-kapat]").onclick = kapat;
      p.querySelector("[data-cikis]").onclick = cikis;
      p.onclick = function (e) { if (e.target === p) kapat(); };
      document.body.appendChild(p);
      return;
    }
    mod = mod === "kayit" ? "kayit" : "giris";
    var k = mod === "kayit";
    var q = el('<div class="ea-perde"><form class="ea-kutu" role="dialog" aria-modal="true" autocomplete="off">' +
      '<h2>' + (k ? "✨ Kayıt ol" : "🔑 Giriş yap") + '</h2>' +
      '<div class="ea-sekme"><button type="button" data-mod="giris" class="' + (k ? "" : "ea-secili") + '">Giriş yap</button><button type="button" data-mod="kayit" class="' + (k ? "ea-secili" : "") + '">Kayıt ol</button></div>' +
      '<label for="ea-ad">Takma adın</label><input id="ea-ad" maxlength="16" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="örnek: maviyildiz">' +
      '<label for="ea-kod">Kodun</label><div class="ea-goz"><input id="ea-kod" type="password" maxlength="32" placeholder="' + (k ? "en az 4 harf ya da rakam" : "kodun") + '"><button type="button" data-goz aria-label="Kodu göster">👁️</button></div>' +
      (k ? '<div class="ea-uyari">⚠️ Gerçek adını ve soyadını yazma, bir takma ad seç. Takma adın başarı tablosunda görünür. Kodunu bir kâğıda yaz; unutursan bir büyüğüne söyle.</div>'
         : '<p class="ea-not">Hesabın yoksa üstteki <b>Kayıt ol</b>\'a dokun. Giriş yapmadan da devam edebilirsin.</p>') +
      '<p class="ea-hata" role="alert"></p>' +
      '<button class="ea-ana" type="submit">' + (k ? "Kayıt ol" : "Giriş yap") + '</button>' +
      '<button class="ea-ikinci" type="button" data-kapat>Vazgeç</button></form></div>');
    var hata = q.querySelector(".ea-hata"), ad = q.querySelector("#ea-ad"), kod = q.querySelector("#ea-kod"), dugme = q.querySelector(".ea-ana");
    q.querySelector("[data-kapat]").onclick = kapat;
    q.querySelector("[data-goz]").onclick = function () { kod.type = kod.type === "password" ? "text" : "password"; };
    [].forEach.call(q.querySelectorAll("[data-mod]"), function (b) { b.onclick = function () { pencere(b.dataset.mod); }; });
    q.onclick = function (e) { if (e.target === q) kapat(); };
    q.querySelector("form").onsubmit = function (e) {
      e.preventDefault(); hata.textContent = "";
      var a = ad.value.trim(), c = kod.value;
      if (a.length < 3) return void (hata.textContent = "Takma ad en az 3 harf olmalı.");
      if (!/^[A-Za-z0-9ÇĞİÖŞÜçğıöşü_.\-]+$/.test(a)) return void (hata.textContent = "Takma adda yalnız harf ve rakam olsun, boşluk olmasın.");
      if (c.length < 4) return void (hata.textContent = "Kod en az 4 harf ya da rakam olmalı.");
      dugme.disabled = true; dugme.textContent = "Bekle…";
      rpc(k ? "ea_kayit" : "ea_giris", { p_ad: a, p_kod: c }).then(function (j) {
        yaz(OTURUM, { ad: j.ad, jeton: j.jeton });
        // Cihazdaki ilerleme: kayıtta hesaba eklenir; girişte başkasınınsa sorulur
        var sahip = ls.getItem(SAHIP), dolu = false, ekle = true;
        for (var u in UYG) if (!bosMu(oku(UYG[u].anahtar))) dolu = true;
        if (!k && dolu && sahip !== kucuk(j.ad)) ekle = confirm("Bu cihazda girişsiz yapılmış çalışmalar var. Senin hesabına eklensin mi?\n\nTamam: eklensin\nİptal: eklenmesin (bu cihazdaki silinir)");
        return esitle(ekle).then(function () { kapat(); yenile(); });
      }).catch(function (er) { hata.textContent = er.message; dugme.disabled = false; dugme.textContent = k ? "Kayıt ol" : "Giriş yap"; });
    };
    document.body.appendChild(q);
    setTimeout(function () { ad.focus(); }, 50);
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
    // Başarı tablosu; giriş yapılmışsa çocuğun kendi satırı da gelir
    siralama: function () { var o = oturum(); return rpc("ea_siralama", { p_jeton: o ? o.jeton : null }); },
    degisince: function (f) { dinleyen.push(f); f(this.ad()); },
    // sayfa: "ders" | "ingilizce" | null (karşılama).  yer: düğmenin konacağı eleman (yoksa köşede yüzer)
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
      if (!oturum()) return;
      // Açılışta sunucudakiyle eşitle; bu sayfanın kaydı değiştiyse bir kez yenile
      var isaret = "ea-yenilendi-" + (sayfa || "ana");
      esitle(true).then(function (degisti) {
        if (degisti && sayfa && !sessionStorage.getItem(isaret)) { sessionStorage.setItem(isaret, "1"); yenile(); }
        else sessionStorage.removeItem(isaret);
      });
    }
  };
})();
