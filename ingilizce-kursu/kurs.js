/* A1-B2 İngilizce kursu. İçerik: icerik/<ünite>.json, liste: ozet.js (kurulum/ing_ozet.js üretir).
   Kayıt: İngilizce bölümünün ortak kaydında "sv" altında durur, hesap.js onu hesapla eşitler.
     sv.t["a1-01.t1"] = en iyi yüzde   sv.w["a1-01|hello"] = [kutu, gün]   sv.q["a1-01.g12"] = [kutu, gün] (yanlış yapılan soru)
     sv.gun[gün] = o gün çözülen soru sayısı */
(function () {
  "use strict";
  var IK = "bizim-mahalle-ingilizce", BEKLE = [0, 1, 3, 7, 14, 30], GECER = 70;
  var SV = window.ING_OZET, SIRA = ["a1", "a2", "b1", "b2"], BIRIM = {}, depo = {}, kok = document.getElementById("sayfa");
  SIRA.forEach(function (s) { SV[s].forEach(function (u, i) { u.sv = s; u.no = i + 1; BIRIM[u.id] = u; }); });
  var AD = {
    a1: ["Başlangıç", "Kendini tanıtır, alışveriş yapar, dününü ve yarınını basitçe anlatırsın."],
    a2: ["Temel", "Deneyimlerini anlatır, karşılaştırma yapar, plan kurar, yolculukta sorun çözersin."],
    b1: ["Orta", "Akıcı hikâye anlatır, görüşünü savunur, e-posta yazar, söyleneni aktarırsın."],
    b2: ["Üst orta", "Soyut konuları tartışır, deneme yazar, sunum yapar, ince anlam farklarını yakalarsın."]
  };

  /* ---------- kayıt ---------- */
  function ham() {
    var s; try { s = JSON.parse(localStorage.getItem(IK)); } catch (e) { s = null; }
    s = s && typeof s === "object" ? s : {}; var v = s.sv = s.sv || {};
    ["t", "w", "q", "gun"].forEach(function (a) { v[a] = v[a] || {}; }); return s;
  }
  function K() { return ham().sv; }
  Gunluk.kur(IK);
  function kaydet(fn) { var s = ham(); fn(s.sv); try { localStorage.setItem(IK, JSON.stringify(s)); } catch (e) { /* yer yoksa kayıtsız sürer */ } }
  function gun() { return Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5); }
  function kutuIsle(v, a, iyi) { var x = v[a]; v[a] = [iyi ? Math.min(5, (x ? x[0] : 0) + 1) : 0, gun()]; }
  function vadeli(x) { return gun() - x[1] >= BEKLE[x[0]]; }
  function enIyi(a, y) { kaydet(function (v) { v.t[a] = Math.max(v.t[a] || 0, y); }); }

  /* ---------- yardımcılar ---------- */
  function kac(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function m(s) { return kac(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/___/g, '<span class="bosluk" role="img" aria-label="boşluk"></span>'); }
  function karis(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function $(s) { return kok.querySelector(s); }
  function tum(s, fn) { [].forEach.call(kok.querySelectorAll(s), fn); }
  function ciz(html, sv) { kok.className = sv ? sv.toUpperCase() : ""; kok.innerHTML = html; }
  function yukle(id) {
    return depo[id] || (depo[id] = fetch("icerik/" + id + ".json?v=" + SV.surum).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).catch(function (e) { delete depo[id]; throw e; }));
  }
  function hepsi(l) { return Promise.all(l.map(yukle)); }
  function idler(l) { return l.filter(function (u) { return u.var; }).map(function (u) { return u.id; }); }
  function yol(p) { return '<nav class="yol" aria-label="Neredesin">' + [["İngilizce", "#/"]].concat(p).map(function (x) { return x[1] ? '<a href="' + x[1] + '">' + kac(x[0]) + "</a> <span>›</span>" : "<span>" + kac(x[0]) + "</span>"; }).join(" ") + "</nav>"; }
  function cubuk(y) { return '<div class="cubuk" aria-hidden="true"><i style="width:' + y + '%"></i></div>'; }
  function satir(adres, r, ad, not, y) { return '<a class="satir" href="' + adres + '"><span class="r">' + r + "</span><span><b>" + ad + "</b><small>" + not + '</small></span><span class="y">' + (y || "") + "</span></a>"; }

  /* ---------- cihazın kendi İngilizce sesi (ses dosyası yok) ---------- */
  var SS = window.speechSynthesis;
  function sesler() { return SS && window.SpeechSynthesisUtterance ? SS.getVoices().filter(function (v) { return /^en/i.test(v.lang); }) : []; }
  function sesVar() { return sesler().length > 0; }
  var gizli = function () { return sesVar() ? "" : " hidden"; };
  if (SS) { SS.getVoices(); if (SS.addEventListener) SS.addEventListener("voiceschanged", function () { tum("[data-ses]", function (e) { e.hidden = !sesVar(); }); }); }
  /* metinler: "cümle" ya da [[kişi, cümle, kişi no]] */
  function soyle(metinler, hiz) {
    if (!SS) return; SS.cancel();
    var l = sesler(), gb = l.filter(function (v) { return /GB/i.test(v.lang); }), sira = gb.concat(l.filter(function (v) { return gb.indexOf(v) < 0; }));
    [].concat(metinler).forEach(function (x) {
      var t = Array.isArray(x) ? x : ["", x, 0], u = new SpeechSynthesisUtterance(t[1].replace(/\*\*/g, "").replace(/___/g, "…")), v = sira[t[2] % Math.max(1, sira.length)];
      if (v) { u.voice = v; u.lang = v.lang; } else u.lang = "en-GB";
      u.rate = hiz || .9; if (t[2] % 2 && sira.length < 2) u.pitch = 1.25; SS.speak(u);
    });
  }
  function sesD(en) { return '<button type="button" class="ses" data-ses data-soyle="' + kac(en) + '" aria-label="Dinle: ' + kac(en) + '"' + gizli() + ">🔊</button>"; }
  document.addEventListener("click", function (e) { var b = e.target.closest && e.target.closest("[data-soyle]"); if (b) soyle(b.getAttribute("data-soyle")); });

  /* ---------- cevap karşılaştırma: kısaltmalar eşit sayılır ---------- */
  function sade(s) { return String(s).replace(/[İıI]/g, "i").toLowerCase().replace(/[’‘`´]/g, "'").replace(/\*\*/g, "").replace(/[.,!?;:"“”]/g, " ").replace(/\s+/g, " ").trim(); }
  function acik(s) {
    s = sade(s).replace(/\bcan't\b|\bcannot\b/g, "can not").replace(/\bwon't\b/g, "will not").replace(/\bshan't\b/g, "shall not").replace(/n't\b/g, " not").replace(/\bi'm\b/g, "i am").replace(/'re\b/g, " are").replace(/'ve\b/g, " have").replace(/'ll\b/g, " will").replace(/\blet's\b/g, "let us").replace(/\bcolor/g, "colour").replace(/\bfavorite/g, "favourite").replace(/\bok\b/g, "okay");
    var l = [s];
    [[/\b(he|she|it|that|what|where|who|there|here|how|when|everyone|someone|nobody)'s\b/, [" is", " has"]], [/\b(i|you|he|she|it|we|they|who|there)'d\b/, [" would", " had"]]].forEach(function (k) {
      for (var d = 0; d < 4; d++) l = [].concat.apply([], l.map(function (x) { return k[0].test(x) ? k[1].map(function (y) { return x.replace(k[0], "$1" + y); }) : [x]; }));
    });
    return l;
  }
  function esit(a, b, kati) { if (kati) return sade(a) === sade(b); var y = acik(b); return acik(a).some(function (x) { return y.indexOf(x) >= 0; }); }
  function fark(yazilan, dogru) { var d = sade(dogru).split(" "); return yazilan.split(/\s+/).map(function (w) { return d.indexOf(sade(w)) >= 0 ? kac(w) : "<mark>" + kac(w) + "</mark>"; }).join(" "); }

  /* ---------- soru üretimi ---------- */
  function secS(u, q, ek, ad) { return Object.assign({ tip: "sec", s: q.s, sec: q.sec, a: q.a, kim: ad ? ["q", u.id + "." + ad] : null }, ek); }
  function gramerS(u) { return u.sorular.map(function (q, i) { return secS(u, q, null, "g" + i); }); }
  function yazmaliS(u) { return u.yazmali.map(function (q, i) { return { tip: "yaz", s: q.s, c: q.c, a: q.a, kati: /kısa|uzun|kısalt/i.test(q.s), kim: ["q", u.id + ".y" + i] }; }); }
  function okumaS(u) { return u.okuma.sorular.map(function (q, i) { return secS(u, q, { metin: u.okuma.metin, baslik: u.okuma.ad }, "o" + i); }); }
  function dinlemeS(u) { return u.dinleme.sorular.map(function (q) { return secS(u, q, { satir: u.dinleme.satir, baslik: u.dinleme.ad }); }); }
  function bul(u, ad) { var l = { g: gramerS, y: yazmaliS, o: okumaS }[ad[0]]; return l ? l(u)[+ad.slice(1)] : null; }
  function bosalt(x) { // örnek cümlede kelimeyi (tam kelime olarak) boşluğa çevirir
    var f = x.f || x.en, c = x.c.replace(/\*\*/g, ""), r = new RegExp("(^|[^A-Za-z])(" + f.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")(?![A-Za-z])", "i").exec(c), i = r ? r.index + r[1].length : c.toLowerCase().indexOf(f.toLowerCase());
    return [c.slice(0, i) + "___" + c.slice(i + f.length), c.slice(i, i + f.length)];
  }
  function celdir(u, x, a) { return karis(u.kelimeler.filter(function (y) { return y.en !== x.en && y[a] !== x[a]; })).slice(0, 3).map(function (y) { return y[a]; }); }
  function kelS(u, x, tur) {
    var q = { tip: "sec", kim: ["w", u.id + "|" + x.en], a: x.en + ": " + x.tr + ". " + x.c + " (" + x.ct + ")" };
    if (tur === "ters") return Object.assign(q, { s: "“" + x.tr + "” İngilizcede hangisi?", sec: [x.en].concat(celdir(u, x, "en")) });
    if (tur === "yaz") return Object.assign(q, { tip: "yaz", s: x.s + "  " + x.tr + "\nİngilizcesini yaz. (" + x.en.length + " harf, “" + x.en[0] + "” ile başlar)", c: [x.en] });
    if (tur === "bos") { var b = bosalt(x); return Object.assign(q, { tip: "yaz", s: b[0] + "\n(" + x.ct + ")", c: [b[1]], ipucu: b[1][0] + "…" }); }
    if (tur === "kulak") return Object.assign(q, { s: "Dinle. Hangi kelime?", oku: x.en, hemen: true, sec: [x.en].concat(celdir(u, x, "en")) });
    return Object.assign(q, { s: "“" + x.en + "” ne demek?", oku: x.en, sec: [x.tr].concat(celdir(u, x, "tr")) });
  }
  var OZEL = /^(I|I'.*|Mr|Mrs|Ms|Miss|Dr|(Mon|Tues|Wednes|Thurs|Fri|Satur|Sun)day|January|February|March|April|June|July|August|September|October|November|December|English|Turkish|French|German|Spanish|Italian|Japanese|Chinese|London|Turkey|Istanbul|Ankara|England)$/;
  function dizS(x) {
    var l = x.en.replace(/[.!?]+$/, "").split(/\s+/), ilk = l[0].replace(/[,']s?$/, "");
    if (!OZEL.test(ilk) && x.tr.indexOf(ilk) < 0) l[0] = l[0][0].toLowerCase() + l[0].slice(1);
    return { tip: "diz", s: x.tr, tas: l, c: [x.en].concat(x.alt || []) };
  }
  function cevirS(x) { return { tip: "yaz", s: x.tr + "\nİngilizcesini yaz.", c: [x.en].concat(x.alt || []), itiraz: true }; }
  function dikteS(x) { return { tip: "yaz", s: "Dinle, duyduğunu yaz.", oku: x.en, hemen: true, c: [x.en], a: x.tr }; }
  function sinavS(u) {
    var w = karis(u.kelimeler), c = karis(u.cumleler);
    return karis(karis(gramerS(u)).slice(0, 10).concat(karis(yazmaliS(u)).slice(0, 3), [kelS(u, w[0], "ters"), kelS(u, w[1], "bos"), kelS(u, w[2]), dizS(c[0]), dizS(c[1]), cevirS(c[2])])).concat(okumaS(u).slice(0, 3));
  }

  /* ---------- alıştırma çalıştırıcı ----------
     o: {baslik, yol, sorular, anahtar?, geri, sv, sonra(dogru, toplam)?} */
  var tusla = null;
  function calis(o) {
    var i = 0, dogru = 0, yanlis = [], l = o.sorular;
    if (!l.length) return ciz(yol(o.yol) + '<section class="kart orta"><h2>Şimdilik soru yok</h2><a class="d" href="' + o.geri + '">Geri dön</a></section>', o.sv);
    function don() {
      tusla = null; if (SS) SS.cancel();
      if (i >= l.length) return bitir();
      var q = l[i], ic = "";
      if (q.metin) ic += '<div class="metin-kutu" tabindex="0" lang="en"><b>' + kac(q.baslik) + "</b>" + q.metin.map(function (p) { return "<p>" + m(p) + "</p>"; }).join("") + "</div>";
      if (q.satir) ic += dinleKutu(q);
      if (q.oku) ic += '<div class="dugmeler" data-ses' + gizli() + '><button type="button" class="d i" data-soyle="' + kac(q.oku) + '">🔊 Dinle</button><button type="button" class="d i" id="yavas">🐢 Yavaş</button></div>';
      ciz(yol(o.yol) + '<section class="kart calis"><div class="calis-ust"><span>' + kac(o.baslik) + "</span><span>" + (i + 1) + " / " + l.length + "</span></div>" + cubuk(Math.round(i / l.length * 100)) + ic + '<p class="soru">' + m(q.s) + '</p><div id="cevap"></div><div id="sonuc" role="status"></div></section>', o.sv);
      if (q.oku) $("#yavas").onclick = function () { soyle(q.oku, .6); };
      if (q.satir) dinleBagla(q);
      ({ sec: secCiz, yaz: yazCiz, diz: dizCiz })[q.tip](q, $("#cevap"), bitti);
      if (q.hemen) soyle(q.oku);
    }
    function isle(q, ok) {
      kaydet(function (v) {
        var g = gun(); v.gun[g] = (v.gun[g] || 0) + 1; if (!q.kim) return;
        var b = v[q.kim[0]], a = q.kim[1]; if (q.kim[0] === "w" || !ok || b[a]) kutuIsle(b, a, ok);
      });
    }
    function bitti(iyi, dogrusu, yazilan) {
      var q = l[i], s = $("#sonuc"); if (iyi) dogru++; else yanlis.push(q); isle(q, iyi);
      s.innerHTML = '<div class="sonuc ' + (iyi ? "iyi" : "kotu") + '"><b>' + (iyi ? "Doğru!" : "Olmadı, bir bakalım") + "</b>" + (iyi ? "" : (yazilan ? '<span lang="en">Sen: ' + fark(yazilan, dogrusu) + "</span>" : "") + '<span>Doğrusu: <strong lang="en">' + m(dogrusu) + "</strong></span>") + (q.a ? "<span>" + m(q.a) + "</span>" : "") +
        '</div><div class="dugmeler" style="margin-top:12px"><button type="button" class="d" id="ileri">' + (i + 1 < l.length ? "Sıradaki" : "Sonucu gör") + "</button>" + (!iyi && q.itiraz && yazilan ? '<button type="button" class="d i" id="itiraz">Benim cevabım da doğru</button>' : "") + "</div>";
      $("#ileri").onclick = function () { i++; don(); };
      var t = $("#itiraz"); if (t) t.onclick = function () { dogru++; yanlis.pop(); i++; don(); };
      $("#ileri").focus({ preventScroll: true }); s.scrollIntoView({ block: "nearest" });
    }
    function bitir() {
      var y = Math.round(dogru / l.length * 100);
      if (o.anahtar) enIyi(o.anahtar, y);
      Gunluk.test(o.baslik, dogru, l.length);
      if (o.sonra) return o.sonra(dogru, l.length);
      ciz(yol(o.yol) + '<section class="kart orta"><h1>' + kac(o.baslik) + '</h1><div class="puan">' + dogru + " / " + l.length + "</div><p>" + (y === 100 ? "Hepsi doğru. Harika!" : y >= GECER ? "Geçtin! Yanlışlarına da bir göz at." : "Konuya bir kez daha bak, sonra yeniden dene.") + '</p><div class="dugmeler">' + (yanlis.length ? '<button type="button" class="d" id="yan">Yanlışları çöz (' + yanlis.length + ")</button>" : "") + '<button type="button" class="d i" id="yine">Baştan çöz</button><a class="d ' + (yanlis.length ? "i" : "") + '" href="' + o.geri + '">Devam et</a></div></section>', o.sv);
      $("#yine").onclick = function () { calis(Object.assign({}, o, { sorular: l[0].metin || l[0].satir ? l : karis(l) })); };
      if (yanlis.length) $("#yan").onclick = function () { calis(Object.assign({}, o, { sorular: yanlis, anahtar: null })); };
      window.scrollTo(0, 0);
    }
    don(); window.scrollTo(0, 0);
  }
  function secCiz(q, yer, bitti) {
    var s = karis(q.sec.map(function (x, i) { return [x, !i]; }));
    yer.innerHTML = '<div class="sik">' + s.map(function (x, i) { return '<button type="button"><i>' + (i + 1) + "</i><span>" + m(x[0]) + "</span></button>"; }).join("") + "</div>";
    var b = [].slice.call(yer.querySelectorAll("button"));
    function sec(n) {
      if (!b[n] || b[n].disabled) return; tusla = null;
      b.forEach(function (d, j) { d.disabled = true; if (s[j][1]) d.classList.add("dogru"); }); if (!s[n][1]) b[n].classList.add("yanlis");
      bitti(s[n][1], q.sec[0]);
    }
    b.forEach(function (d, n) { d.onclick = function () { sec(n); }; });
    tusla = function (e) { if (/^[1-4]$/.test(e.key)) sec(+e.key - 1); };
  }
  document.addEventListener("keydown", function (e) { if (tusla && !e.ctrlKey && !e.metaKey && !e.altKey && !/^(INPUT|TEXTAREA)$/.test(e.target.tagName)) tusla(e); });
  function yazCiz(q, yer, bitti) {
    yer.innerHTML = '<form><input class="yaz" lang="en" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" aria-label="Cevabın"' + (q.ipucu ? ' placeholder="' + kac(q.ipucu) + '"' : "") + '><div class="dugmeler" style="margin-top:12px"><button class="d">Kontrol et</button><button type="button" class="d i" id="bilmem">Bilmiyorum</button></div></form>';
    var g = yer.querySelector("input"), f = yer.querySelector("form"), ok = false; g.focus({ preventScroll: true });
    function son(iyi) { ok = true; g.readOnly = true; f.querySelector(".dugmeler").hidden = true; bitti(iyi, q.c[0], iyi ? "" : g.value.trim()); }
    f.onsubmit = function (e) { e.preventDefault(); if (ok || !g.value.trim()) return; son(q.c.some(function (c) { return esit(g.value, c, q.kati); })); };
    yer.querySelector("#bilmem").onclick = function () { if (!ok) { g.value = ""; son(false); } };
  }
  function dizCiz(q, yer, bitti) {
    var t = karis(q.tas), n = 0, sec = []; while (t.join(" ") === q.tas.join(" ") && n++ < 6) t = karis(q.tas);
    function c() {
      yer.innerHTML = '<p class="soluk" style="margin-bottom:8px">Kelimelere sırayla dokun. Cümledekine dokunursan geri gider.</p><div class="tas yer" aria-label="Cümlen">' + sec.map(function (j, k) { return '<button type="button" data-geri="' + k + '">' + kac(t[j]) + "</button>"; }).join("") + '</div><div class="tas" style="margin-top:14px">' + t.map(function (w, j) { return '<button type="button" data-al="' + j + '"' + (sec.indexOf(j) >= 0 ? " disabled" : "") + ">" + kac(w) + "</button>"; }).join("") + '</div><div class="dugmeler" style="margin-top:14px"><button type="button" class="d" id="bak"' + (sec.length < t.length ? " disabled" : "") + ">Kontrol et</button></div>";
      [].forEach.call(yer.querySelectorAll("[data-al]"), function (b) { b.onclick = function () { sec.push(+b.dataset.al); c(); }; });
      [].forEach.call(yer.querySelectorAll("[data-geri]"), function (b) { b.onclick = function () { sec.splice(+b.dataset.geri, 1); c(); }; });
      yer.querySelector("#bak").onclick = function () {
        var y = sec.map(function (j) { return t[j]; }).join(" "), iyi = q.c.some(function (x) { return esit(y, x); });
        [].forEach.call(yer.querySelectorAll("button"), function (b) { b.disabled = true; }); yer.querySelector("#bak").hidden = true; bitti(iyi, q.c[0]);
      };
    }
    c();
  }
  function dinleKutu(q) {
    return '<div class="metin-kutu" style="max-height:none"><b lang="en">' + kac(q.baslik) + '</b><div class="dugmeler" data-ses' + gizli() + '><button type="button" class="d" id="dn">▶ Dinle</button><button type="button" class="d i" id="dy">🐢 Yavaş</button><button type="button" class="d i" id="dd">⏹ Durdur</button></div>' + (sesVar() ? "" : "<p>Cihazında İngilizce ses bulunamadı. Konuşmayı okuyarak çalışabilirsin.</p>") +
      "<details" + (sesVar() ? "" : " open") + '><summary>Konuşma metni</summary><div class="konus" lang="en" style="margin-top:10px">' + q.satir.map(function (x) { return "<div><i>" + kac(x[0]) + "</i><span>" + m(x[1]) + "</span></div>"; }).join("") + "</div></details></div>";
  }
  function dinleBagla(q) {
    var k = {}, n = 0, l = q.satir.map(function (x) { if (k[x[0]] === undefined) k[x[0]] = n++; return [x[0], x[1], k[x[0]]]; });
    $("#dn").onclick = function () { soyle(l, .92); }; $("#dy").onclick = function () { soyle(l, .68); }; $("#dd").onclick = function () { if (SS) SS.cancel(); };
  }

  /* ---------- anlatım blokları ---------- */
  var BLOK = {
    p: function (b) { return "<p>" + m(b.m) + "</p>"; },
    baslik: function (b) { return "<h3>" + m(b.m) + "</h3>"; },
    liste: function (b) { return "<ul>" + b.m.map(function (x) { return "<li>" + m(x) + "</li>"; }).join("") + "</ul>"; },
    ipucu: function (b) { return '<p class="ipucu">💡 ' + m(b.m) + "</p>"; },
    ornek: function (b) { return '<div class="orn">' + b.m.map(function (x) { return '<div><b lang="en">' + m(x[0]) + "</b>" + sesD(x[0]) + "<span>" + m(x[1]) + "</span></div>"; }).join("") + "</div>"; },
    tablo: function (b) { return '<div class="tablo"><table><thead><tr>' + b.bas.map(function (x) { return "<th>" + m(x) + "</th>"; }).join("") + "</tr></thead><tbody>" + b.sat.map(function (r) { return "<tr>" + r.map(function (x) { return "<td>" + m(x) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>"; },
    formul: function (b) { return '<div class="formul">' + b.m.map(function (x) { return "<div><small>" + m(x[0]) + "</small><b>" + m(x[1]) + "</b></div>"; }).join("") + "</div>"; },
    konusma: function (b) { return '<div class="konus">' + b.m.map(function (x) { return "<div><i>" + kac(x[0]) + '</i><b lang="en">' + m(x[1]) + "</b><small>" + m(x[2]) + "</small></div>"; }).join("") + "</div>"; },
    kopru: function (b) { return '<div class="kopru">' + [["Türkçe", b.tr], ["İngilizce", b.en]].map(function (x) { return "<div><i>" + x[0] + "</i>" + x[1].map(function (y) { return "<span>" + m(y) + "</span>"; }).join("") + "</div>"; }).join("") + (b.not ? "<p>" + m(b.not) + "</p>" : "") + "</div>"; },
    zaman: function (b) { return '<div class="zaman">' + b.m.map(function (x) { return "<div><small>" + m(x[0]) + "</small><b>" + m(x[1]) + "</b></div>"; }).join("") + "</div>"; }
  };
  function bloklar(l) { return l.map(function (b) { return BLOK[b.t] ? BLOK[b.t](b) : ""; }).join(""); }

  /* ---------- etkinlikler ---------- */
  var ETK = [
    ["Öğren", [["anlatim", "📖", "Konu anlatımı", "Beş ayrı yoldan"], ["kelime", "🃏", "Kelime kartları", "Ünitenin kelimeleri"]]],
    ["Test çöz", [["t1", "🥉", "Test 1: Tanı", "10 soru"], ["t2", "🥈", "Test 2: Kur", "10 soru"], ["t3", "🥇", "Test 3: Kullan", "10 soru"], ["t4", "🏆", "Test 4: Zorla", "10 soru"], ["yazmali", "⌨️", "Yazmalı test", "Şık yok, sen yaz"], ["keltest", "🎯", "Kelime testi", "Anlam, boşluk, yazım"], ["esles", "🔗", "Eşleştirme", "Kelimeyi anlamıyla buluştur"]]],
    ["Dört beceri", [["okuma", "📰", "Okuma", "Metin ve 6 soru"], ["dinleme", "🎧", "Dinleme", "Konuşma ve 6 soru"], ["dikte", "👂", "Dikte", "Duyduğunu yaz"], ["diz", "🧩", "Cümle kur", "Kelimeleri sırala"], ["cevir", "🔁", "Çeviri", "Türkçeden İngilizceye"], ["yazma", "✍️", "Yazma", "Kendi metnin"], ["konusma", "🗣️", "Konuşma", "Sesli cevap ver"]]],
    ["Bitir", [["sinav", "🏁", "Ünite sınavı", "22 karışık soru, geçmek için %70"]]]
  ], ETK_AD = {};
  ETK.forEach(function (g) { g[1].forEach(function (e) { ETK_AD[e[0]] = e[2]; }); });
  function uniteYuzde(id, t) { var n = 0, l = Object.keys(ETK_AD); l.forEach(function (e) { if ((t[id + "." + e] || 0) >= 60) n++; }); return Math.round(n / l.length * 100); }

  function anaEkran() {
    var k = K(), t = k.t, son = null, gm = k.gun[gun()] || 0, n = tekrarListe().length;
    SIRA.forEach(function (s) { SV[s].forEach(function (u) { if (!son && u.var && (t[u.id + ".sinav"] || 0) < GECER && t[u.id + ".anlatim"]) son = u; }); });
    var top = SIRA.reduce(function (x, s) { return x + idler(SV[s]).length; }, 0);
    ciz('<section class="giris"><h1>A1’den B2’ye İngilizce</h1><p>' + top + " ünite, hepsi Türkçe anlatımlı. Her konuyu beş ayrı yoldan öğren; sonra oku, dinle, yaz, konuş ve bol bol test çöz.</p><div class=\"dugmeler\">" +
      (son ? '<a class="d" href="#/' + son.id + '">Kaldığın yer: ' + kac(son.ad) + '</a><a class="d i" href="#/seviye">Seviyeni bul</a>' : '<a class="d" href="#/seviye">Seviyeni bul</a><a class="d i" href="#/a1-01">En baştan başla</a>') + "</div></section>" +
      '<div class="sevler">' + SIRA.map(function (s) {
        var l = idler(SV[s]), y = l.length ? Math.round(l.reduce(function (x, u) { return x + uniteYuzde(u, t); }, 0) / l.length) : 0;
        return '<a class="sev ' + s.toUpperCase() + '" href="#/' + s + '"><span class="no">' + s.toUpperCase() + "</span><h2>" + AD[s][0] + '</h2><span class="say">' + l.length + ' ünite</span><span class="ac">' + AD[s][1] + "</span>" + cubuk(y) + '<span class="say">' + (y ? "%" + y + " tamam" : "Henüz başlamadın") + "</span></a>";
      }).join("") + '</div><div class="liste">' +
      satir("#/tekrar", "🔄", "Tekrar kutusu", (n ? "Bugün tekrarlanacak " + n + " kelime ve soru var." : "Çalıştığın kelimeler ve yanlış soruların, unutmadan önce buraya gelir.") + (gm ? " Bugün " + gm + " soru çözdün." : ""), n) +
      satir("../ingilizce/", "🎈", "Çocuklar için kelime yolu", "Resimli kelimeler, oyunlar ve kural kartları", "›") + satir("../ders/", "📘", "Okuldaki İngilizce dersi", "Sınıfının konuları Dersler bölümünde", "›") + "</div>" +
      '<section class="kart"><h2>Bir üniteyi nasıl çalışmalı?</h2><div class="anlat">' + bloklar([{ t: "liste", m: ["**Anla.** Konuyu oku. Bir anlatım oturmadıysa öbür yola geç: Türkçeden köprü, sahne, şema, hazır kalıp.", "**Hatırla.** Testleri çöz. Bakmadan hatırlamaya çalışmak bilgiyi kalıcı yapar.", "**Kullan.** Oku, dinle, yaz, konuş. Dördüne de yer ver.", "**Dön.** Tekrar kutusu kelimeleri 1, 3, 7, 14 ve 30 gün sonra yeniden sorar."] }]) + "</div></section>");
  }

  function seviyeEkrani(s) {
    var t = K().t, l = SV[s], h = "", S = s.toUpperCase();
    for (var i = 0; i < l.length; i += 6) {
      var g = l.slice(i, i + 6), b = i / 6 + 1, p = t[s + ".ara" + b];
      h += '<section class="liste"><h2>' + (i + 1) + "-" + (i + g.length) + ". üniteler</h2>" + g.map(function (u) {
        var y = uniteYuzde(u.id, t);
        return u.var ? satir("#/" + u.id, u.simge, u.no + ". " + kac(u.ad), kac(u.konu), (t[u.id + ".sinav"] || 0) >= GECER ? "✅" : y ? "%" + y : "") : '<div class="satir"><span class="r">⏳</span><span><b>' + u.no + ". " + kac(u.ad) + "</b><small>Hazırlanıyor</small></span><span></span></div>";
      }).join("") + (idler(g).length === g.length ? satir("#/" + s + "/ara" + b, "📝", b + ". ara sınav", "Bu altı üniteden 24 soru", p === undefined ? "" : "%" + p) : "") + "</section>";
    }
    var sp = t[s + ".sinav"];
    ciz(yol([[S, ""]]) + '<section class="giris"><h1>' + S + " " + AD[s][0] + "</h1><p>" + AD[s][1] + '</p><div class="dugmeler"><a class="d i" href="#/' + s + '/kelimeler">📒 Kelime defteri</a><a class="d i" href="#/' + s + '/hatalar">⚠️ Sık yapılan hatalar</a></div></section>' + h +
      (idler(l).length === l.length ? '<section class="kart"><h2>🎓 ' + S + " bitirme sınavı</h2><p>Bütün seviyeden 54 soru: dil bilgisi, kelime, cümle kurma ve okuma. Geçmek için %70." + (sp !== undefined ? " En iyi sonucun: %" + sp + "." : "") + '</p><div class="dugmeler"><a class="d" href="#/' + s + '/bitirme">Sınava gir</a></div></section>' : ""), s);
  }

  function uniteEkrani(u) {
    var b = BIRIM[u.id], t = K().t, l = SV[b.sv], sonraki = l[b.no] || (SV[SIRA[SIRA.indexOf(b.sv) + 1]] || [])[0];
    ciz(yol([[b.sv.toUpperCase(), "#/" + b.sv], [b.no + ". ünite", ""]]) + '<section class="giris"><h1>' + u.simge + " " + kac(u.ad) + "</h1><p>" + m(u.ozet) + '</p><div class="dugmeler"><a class="d" href="#/' + u.id + '/anlatim">Konuyu oku</a></div></section><section class="kart"><h2>Bu üniteden sonra</h2><div class="anlat">' + bloklar([{ t: "liste", m: u.hedef }]) + "</div></section>" +
      ETK.map(function (g) { return '<section class="liste"><h2>' + g[0] + '</h2><div class="ikili">' + g[1].map(function (e) { var p = t[u.id + "." + e[0]]; return satir("#/" + u.id + "/" + e[0], e[1], e[2], e[3], p === undefined ? "" : p >= 100 ? "✅" : "%" + p); }).join("") + "</div></section>"; }).join("") +
      (sonraki && sonraki.var ? '<div class="dugmeler"><a class="d i" href="#/' + sonraki.id + '">Sonraki ünite: ' + kac(sonraki.ad) + " ›</a></div>" : ""), b.sv);
  }

  function hataHtml(l) { return l.map(function (x) { return '<div class="hata"><span lang="en">❌ <s>' + m(x.yanlis) + '</s></span><span lang="en">✅ <b>' + m(x.dogru) + '</b></span><span class="soluk">' + m(x.neden) + "</span></div>"; }).join(""); }
  function kelHtml(u) {
    var w = K().w;
    return u.kelimeler.map(function (x) { var k = w[u.id + "|" + x.en]; return '<div class="kel"><span class="r" aria-hidden="true">' + kac(x.s) + '</span><span><b lang="en">' + kac(x.en) + "</b> " + (x.ok ? '<span class="soluk">[' + kac(x.ok) + "]</span> " : "") + (k ? (k[0] >= 3 ? "✅" : "🔄") : "") + "<small>" + kac(x.tr) + '</small><small lang="en">' + m(x.c) + "</small></span>" + sesD(x.en) + "</div>"; }).join("");
  }

  function anlatim(u, b, p) {
    var TUR = { kopru: "Türkçeden köprü", sahne: "Sahne", formul: "Şema", kalip: "Hazır kalıplar" }, gor = {};
    var S = [["Düz anlatım", bloklar(u.anlatim)]].concat(u.yollar.map(function (y) { return [TUR[y.tur], "<h2>" + m(y.ad) + "</h2>" + bloklar(y.bloklar), y.soru]; })).concat([["Sık hatalar", "<h2>Türklerin en çok takıldığı yerler</h2>" + hataHtml(u.hatalar)]]);
    function ac(n) {
      gor[n] = 1; var s = S[n], var2 = n + 1 < S.length;
      ciz(yol(p) + '<section class="giris"><h1>' + u.simge + " " + kac(u.ad) + "</h1><p>" + m(u.konu) + '</p></section><div class="sekmeler" role="tablist">' + S.map(function (x, j) { return '<button type="button" role="tab" aria-selected="' + (j === n) + '">' + x[0] + "</button>"; }).join("") + '</div><section class="kart anlat">' + s[1] + "</section>" + (s[2] ? '<section class="kart calis"><h3>Anladın mı?</h3><p class="soru">' + m(s[2].s) + '</p><div id="cevap"></div><div id="sonuc" role="status"></div></section>' : "") +
        '<div class="dugmeler">' + (var2 ? '<button type="button" class="d" id="sonraki">Sonraki: ' + S[n + 1][0] + "</button>" : "") + '<a class="d ' + (var2 ? "i" : "") + '" href="#/' + u.id + '/t1">Test 1’e geç</a></div>', b.sv);
      tum(".sekmeler button", function (d) { d.onclick = function () { ac([].indexOf.call(d.parentNode.children, d)); }; });
      var sec = $(".sekmeler [aria-selected=true]"); sec.parentNode.scrollLeft = sec.offsetLeft - 60;
      if (s[2]) secCiz(s[2], $("#cevap"), function (iyi, d) { $("#sonuc").innerHTML = '<div class="sonuc ' + (iyi ? "iyi" : "kotu") + '"><b>' + (iyi ? "Doğru!" : "Doğrusu: " + m(d)) + "</b><span>" + m(s[2].a) + "</span></div>"; });
      if (var2) $("#sonraki").onclick = function () { ac(n + 1); window.scrollTo(0, 0); };
      enIyi(u.id + ".anlatim", Math.round(Object.keys(gor).length / S.length * 100));
    }
    ac(0);
  }

  function kelimeKart(u, b, p) {
    var d = u.kelimeler.slice(), bil = 0, acikMi = false;
    function c() {
      if (!d.length) {
        enIyi(u.id + ".kelime", 100);
        return ciz(yol(p) + '<section class="kart orta"><h1>Desteyi bitirdin!</h1><p>Şimdi bakmadan hatırlamayı dene.</p><div class="dugmeler"><a class="d" href="#/' + u.id + '/keltest">Kelime testi</a><a class="d i" href="#/' + u.id + '">Üniteye dön</a></div></section><section class="kart"><h2>Bütün kelimeler</h2><div>' + kelHtml(u) + "</div></section>", b.sv);
      }
      var x = d[0], a = u.id + "|" + x.en;
      ciz(yol(p) + '<section class="calis"><div class="calis-ust"><span>Kelime kartları</span><span>' + bil + " / " + u.kelimeler.length + "</span></div>" + cubuk(Math.round(bil / u.kelimeler.length * 100)) + '<button type="button" class="kkart" id="cevir"><span class="r" aria-hidden="true">' + kac(x.s) + '</span><span class="en" lang="en">' + kac(x.en) + "</span>" + (x.ok ? '<span class="soluk">yaklaşık okunuşu: ' + kac(x.ok) + "</span>" : "") + (acikMi ? "<b>" + kac(x.tr) + '</b><span lang="en">' + m(x.c) + '</span><span class="soluk">' + m(x.ct) + "</span>" : '<span class="soluk">Anlamını düşün, sonra dokun</span>') + '</button><div class="dugmeler">' + (acikMi ? '<button type="button" class="d" id="bil">Biliyordum</button><button type="button" class="d i" id="tek">Yine göster</button>' : "") + '<button type="button" class="d i" data-ses data-soyle="' + kac(acikMi ? x.en + ". " + x.c : x.en) + '"' + gizli() + ">🔊 Dinle</button></div></section>" + '<details class="kart"><summary>Bütün kelimeleri listele</summary>' + kelHtml(u) + "</details>", b.sv);
      $("#cevir").onclick = function () { acikMi = !acikMi; c(); };
      if (!acikMi) return;
      $("#bil").onclick = function () { kaydet(function (v) { if (!v.w[a]) v.w[a] = [1, gun()]; }); bil++; d.shift(); acikMi = false; c(); };
      $("#tek").onclick = function () { kaydet(function (v) { kutuIsle(v.w, a, false); }); d.splice(Math.min(4, d.length), 0, d.shift()); acikMi = false; c(); };
    }
    c();
  }

  function eslestir(u, b, p) {
    var tur = 0, hata = 0, d = karis(u.kelimeler), n = Math.floor(d.length / 5);
    function c() {
      if (tur >= n) {
        var y = Math.max(0, Math.round(100 - hata * 100 / (n * 5))); enIyi(u.id + ".esles", y);
        ciz(yol(p) + '<section class="kart orta"><h1>Eşleştirme bitti</h1><div class="puan">%' + y + "</div><p>" + (hata ? hata + " yanlış deneme yaptın." : "Hiç yanlışsız!") + '</p><div class="dugmeler"><button type="button" class="d" id="yine">Yeniden oyna</button><a class="d i" href="#/' + u.id + '">Üniteye dön</a></div></section>', b.sv);
        $("#yine").onclick = function () { eslestir(u, b, p); }; return;
      }
      var l = d.slice(tur * 5, tur * 5 + 5), sol = null, kalan = 5;
      function sut(a, y) { return "<div" + (a === "a" ? ' lang="en"' : "") + ">" + karis(l).map(function (x) { return '<button type="button" data-' + a + '="' + kac(x.en) + '">' + kac(x[y]) + "</button>"; }).join("") + "</div>"; }
      ciz(yol(p) + '<section class="kart calis"><div class="calis-ust"><span>Eşleştirme</span><span>' + (tur + 1) + " / " + n + '</span></div><p>Önce İngilizceye, sonra anlamına dokun.</p><div class="es">' + sut("a", "en") + sut("b", "tr") + "</div></section>", b.sv);
      tum("[data-a]", function (e) { e.onclick = function () { tum("[data-a]", function (z) { z.classList.remove("sec"); }); sol = e; e.classList.add("sec"); }; });
      tum("[data-b]", function (e) {
        e.onclick = function () {
          if (!sol) return; var s = sol, iyi = s.dataset.a === e.dataset.b;
          kaydet(function (v) { kutuIsle(v.w, u.id + "|" + s.dataset.a, iyi); });
          if (!iyi) { hata++; e.classList.add("yan"); setTimeout(function () { e.classList.remove("yan"); }, 500); return; }
          [s, e].forEach(function (z) { z.classList.remove("sec"); z.classList.add("ok"); z.disabled = true; }); sol = null;
          if (!--kalan) { tur++; setTimeout(function () { if (e.isConnected) c(); }, 450); }
        };
      });
    }
    c();
  }

  function yazmaEkrani(u, b, p) {
    var a = "ing-kurs-yazi-" + u.id, y = u.yazma, ilk = ""; try { ilk = localStorage.getItem(a) || ""; } catch (e) { /* geç */ }
    ciz(yol(p) + '<section class="giris"><h1>✍️ Yazma</h1><p>' + m(y.gorev) + '</p></section><section class="kart"><h3>Şöyle başlayabilirsin</h3><div class="formul" lang="en">' + y.kalip.map(function (x) { return "<div><b>" + m(x) + "</b></div>"; }).join("") + '</div><textarea class="yaz" lang="en" spellcheck="false" aria-label="Yazın"></textarea><p class="soluk"><span id="ks"></span> · Yazın yalnız bu cihazda durur.</p><div class="dugmeler"><button type="button" class="d" id="bak">Kontrol et</button></div><div id="sonuc" class="anlat"></div></section>', b.sv);
    var t = $("textarea"); t.value = ilk;
    function say() { var n = (t.value.match(/[A-Za-z'’]+/g) || []).length; $("#ks").textContent = n + " kelime"; return n; } say();
    t.oninput = function () { say(); try { localStorage.setItem(a, t.value); } catch (e) { /* geç */ } };
    $("#bak").onclick = function () {
      var v = t.value.trim(), h = []; if (say() < 5) { $("#sonuc").innerHTML = "<p>Önce birkaç cümle yaz.</p>"; return; }
      if (/(^|[\s"“(])i(?=[\s'’,]|$)/.test(v)) h.push("“Ben” anlamındaki **I** hep büyük yazılır.");
      if (/(^|[.!?]\s+)[a-z]/.test(v)) h.push("Küçük harfle başlayan bir cümle var.");
      if (!/[.!?]["”']?$/.test(v)) h.push("Son cümlenin sonunda nokta yok.");
      if (/[çğışöüÇĞİŞÖÜ]/.test(v)) h.push("Türkçe harf içeren bir kelime var. Özel ad değilse kontrol et.");
      if (/\b([a-z]+)\s+\1\b/i.test(v.replace(/\b(had had|that that)\b/gi, ""))) h.push("Aynı kelime iki kez yan yana yazılmış.");
      if (/\ba\s+(apple|egg|orange|hour|umbrella|idea|old|easy|important|interesting|exam|English)\b/i.test(v)) h.push("Ünlü sesle başlayan kelimeden önce **an** gelir.");
      if (/(^|[.,]\s+|\band\s+|\bbut\s+)(he|she|it)\s+(have|do|go|like|want|work|live|play)\b/i.test(v)) h.push("he, she, it ile geniş zamanda fiile **-s** gelir: has, does, goes, likes.");
      if (/\b(I|you|we|they|he|she)\s+(happy|tired|ready|hungry|ill|late|sad|busy)\b/i.test(v)) h.push("**am, is** ya da **are** unutulmuş olabilir.");
      $("#sonuc").innerHTML = "<h3>" + (h.length ? "Bir daha bak" : "Basit yazım hatası bulunmadı") + "</h3>" + (h.length ? bloklar([{ t: "liste", m: h }]) : "") + '<p class="soluk">Program yalnız birkaç basit hatayı yakalar. Gerisini kendin denetle:</p><div>' + y.kontrol.map(function (x) { return '<label class="onay"><input type="checkbox"><span>' + m(x) + "</span></label>"; }).join("") + '</div><details><summary>Örnek cevabı göster</summary><p lang="en" style="margin-top:8px;white-space:pre-line">' + m(y.ornek) + "</p></details>";
      enIyi(u.id + ".yazma", 100);
    };
  }

  var saat = null;
  function konusmaEkrani(u, b, p) {
    var q = u.konusma, T = [60, 45, 30], n = 0;
    function iki(en, tr) { return '<div><b lang="en">' + m(en) + "</b>" + sesD(en) + (tr ? "<span>" + m(tr) + "</span>" : "") + "</div>"; }
    ciz(yol(p) + '<section class="giris"><h1>🗣️ Konuşma</h1><p>' + m(q.gorev) + "</p></section>" + q.sorular.map(function (x) { return '<section class="kart"><div class="orn">' + iki(x[0], x[1]) + '</div><details><summary>Örnek cevap</summary><div class="orn" style="margin-top:8px">' + iki(x[2]) + "</div></details></section>"; }).join("") +
      '<section class="kart"><h2>Gölge konuşma</h2><p>Cümleyi dinle ya da oku, hemen ardından aynı ritimle tekrarla.</p><div class="orn">' + u.cumleler.slice(0, 8).map(function (x) { return iki(x.en, x.tr); }).join("") + "</div></section>" +
      '<section class="kart orta"><h2>Akıcılık turu</h2><p>Aynı konuda üç kez konuş: 60, 45 ve 30 saniye. Her turda aynı şeyi daha kısa sürede söyle.</p><div class="sure" id="sure">60</div><div class="dugmeler"><button type="button" class="d i" id="bas">1. turu başlat</button></div></section><div class="dugmeler"><button type="button" class="d" id="tamam">Konuşmayı yaptım</button></div>', b.sv);
    var d = $("#bas"), s = $("#sure");
    d.onclick = function () {
      var k = T[n]; d.disabled = true; s.textContent = k;
      saat = setInterval(function () {
        s.textContent = --k; if (k > 0) return; clearInterval(saat); d.disabled = false; n = (n + 1) % 3;
        s.textContent = n ? T[n] : "👏"; d.textContent = n ? n + 1 + ". turu başlat" : "Baştan başla";
      }, 1000);
    };
    $("#tamam").onclick = function () { enIyi(u.id + ".konusma", 100); location.hash = "#/" + u.id; };
  }

  function etkinlik(u, e) {
    var b = BIRIM[u.id], ad = ETK_AD[e]; if (!ad) return uniteEkrani(u);
    var p = [[b.sv.toUpperCase(), "#/" + b.sv], [u.ad, "#/" + u.id], [ad, ""]], w = karis(u.kelimeler), c = karis(u.cumleler);
    var OZELLER = { anlatim: anlatim, kelime: kelimeKart, esles: eslestir, yazma: yazmaEkrani, konusma: konusmaEkrani };
    if (OZELLER[e]) return OZELLER[e](u, b, p);
    if (e === "dikte" && !sesVar()) return ciz(yol(p) + '<section class="kart orta"><h2>Cihazında İngilizce ses yok</h2><p>Dikte için cihazın konuşma sesi gerekir. Telefonunun ya da bilgisayarının ayarlarından İngilizce ses ekleyebilir, şimdilik “Çeviri” ile çalışabilirsin.</p><div class="dugmeler"><a class="d" href="#/' + u.id + '/cevir">Çeviriye geç</a></div></section>', b.sv);
    var T = ["anlam", "bos", "ters", "yaz"].concat(sesVar() ? ["kulak"] : []), l;
    if (/^t[1-4]$/.test(e)) l = gramerS(u).slice((+e[1] - 1) * 10, +e[1] * 10);
    else l = { yazmali: function () { return yazmaliS(u); }, keltest: function () { return w.map(function (x, i) { return kelS(u, x, T[i % T.length]); }); }, okuma: function () { return okumaS(u); }, dinleme: function () { return dinlemeS(u); }, diz: function () { return c.map(dizS); }, cevir: function () { return c.map(cevirS); }, dikte: function () { return c.slice(0, 10).map(dikteS); }, sinav: function () { return sinavS(u); } }[e]();
    calis({ baslik: ad, yol: p, sorular: l, anahtar: u.id + "." + e, geri: "#/" + u.id, sv: b.sv });
  }

  /* ---------- sınavlar ---------- */
  function karma(us, gramer, ek) { // her üniteden "gramer" kadar dil bilgisi, "ek" kadar kelime, cümle ya da yazmalı soru
    var l = [];
    us.forEach(function (u) { l = l.concat(karis(gramerS(u)).slice(0, gramer), karis([kelS(u, karis(u.kelimeler)[0], "bos"), dizS(karis(u.cumleler)[0]), karis(yazmaliS(u))[0]]).slice(0, ek)); });
    return karis(l);
  }
  function araSinav(s, no) {
    var l = SV[s].slice((no - 1) * 6, no * 6), i = idler(l); if (i.length < l.length) return seviyeEkrani(s);
    return hepsi(i).then(function (us) { calis({ baslik: s.toUpperCase() + " " + no + ". ara sınav", yol: [[s.toUpperCase(), "#/" + s], [no + ". ara sınav", ""]], sorular: karma(us, 2, 2), anahtar: s + ".ara" + no, geri: "#/" + s, sv: s }); });
  }
  function bitirme(s) {
    var i = idler(SV[s]); if (i.length < SV[s].length) return seviyeEkrani(s);
    return hepsi(i).then(function (us) { calis({ baslik: s.toUpperCase() + " bitirme sınavı", yol: [[s.toUpperCase(), "#/" + s], ["Bitirme sınavı", ""]], sorular: karma(us, 1, 1).concat(okumaS(karis(us.slice(12))[0])), anahtar: s + ".sinav", geri: "#/" + s, sv: s }); });
  }
  function seviyeBul() {
    var P = [["Seviyeni bul", ""]];
    ciz(yol(P) + '<section class="giris"><h1>Seviyeni bul</h1><p>Her seviyeden 12 soru çıkar. 8 doğru yapınca bir üst seviyeye geçersin; yapamadığın yerde durur, nereden başlayacağını söyleriz.</p><div class="dugmeler"><button type="button" class="d" id="bas">Başla</button></div></section>');
    $("#bas").onclick = function () { tur(0); };
    function tur(n) {
      var s = SIRA[n], l = karis(idler(SV[s])).slice(0, 12), h = location.hash; if (l.length < 12) return son(n);
      ciz('<p class="bekle">Yükleniyor…</p>');
      hepsi(l).then(function (us) {
        if (location.hash !== h) return;
        calis({ baslik: "Seviye testi: " + s.toUpperCase(), yol: P, geri: "#/", sv: s, sorular: us.map(function (u) { var q = karis(u.sorular.slice(8, 30))[0]; return { tip: "sec", s: q.s, sec: q.sec, a: q.a }; }), sonra: function (d) { if (d < 8) son(n); else if (n < 3) tur(n + 1); else son(4); } });
      }).catch(hata);
    }
    function son(n) {
      var s = SIRA[Math.min(n, 3)];
      ciz(yol(P) + '<section class="kart orta"><p>Sana uygun başlangıç</p><div class="puan">' + s.toUpperCase() + "</div><p>" + (n > 3 ? "B2 sorularını da geçtin. B2 ara sınavlarıyla eksik kalan konuları bulabilirsin." : n ? SIRA[n - 1].toUpperCase() + " sorularını geçtin; yeni şeyler " + s.toUpperCase() + " ünitelerinde başlıyor." : "Temelden başla. İlk üniteler hızlı geçer.") + ' Bu kısa test yol gösterir, resmî belge değildir.</p><div class="dugmeler"><a class="d" href="#/' + s + '">' + s.toUpperCase() + " ünitelerine git</a></div></section>", s); window.scrollTo(0, 0);
    }
  }

  /* ---------- tekrar kutusu, defterler ---------- */
  function tekrarListe() {
    var v = K(), l = [];
    ["w", "q"].forEach(function (b) { Object.keys(v[b]).forEach(function (a) { var x = v[b][a], id = a.split(/[|.]/)[0]; if (BIRIM[id] && BIRIM[id].var && !(b === "q" && x[0] > 3) && vadeli(x)) l.push([b, a, x, id]); }); });
    return l;
  }
  function tekrar() {
    var l = tekrarListe().sort(function (a, b) { return a[2][0] - b[2][0] || a[2][1] - b[2][1]; }).slice(0, 20), P = [["Tekrar kutusu", ""]], id = {};
    if (!l.length) return ciz(yol(P) + '<section class="kart orta"><h1>Kutun boş</h1><p>Bugün tekrarlanacak bir şey yok. Yeni bir ünite çalışınca kelimeler yarından başlayarak buraya gelir.</p><div class="dugmeler"><a class="d" href="#/">Ünitelere dön</a></div></section>');
    l.forEach(function (x) { id[x[3]] = 1; });
    return hepsi(Object.keys(id)).then(function (us) {
      var U = {}; us.forEach(function (u) { U[u.id] = u; });
      calis({ baslik: "Tekrar kutusu", yol: P, geri: "#/", sorular: karis(l.map(function (x) {
        var u = U[x[3]], a = x[1].slice(x[3].length + 1); if (x[0] === "q") return bul(u, a);
        var w = u.kelimeler.filter(function (y) { return y.en === a; })[0]; return w && kelS(u, w, ["anlam", "ters", "bos", "yaz"][Math.min(3, x[2][0])]);
      }).filter(Boolean)) });
    });
  }
  function defter(s, hataMi) {
    return hepsi(idler(SV[s])).then(function (us) {
      ciz(yol([[s.toUpperCase(), "#/" + s], [hataMi ? "Sık yapılan hatalar" : "Kelime defteri", ""]]) + '<section class="giris"><h1>' + (hataMi ? "⚠️ Sık yapılan hatalar" : "📒 " + s.toUpperCase() + " kelime defteri") + "</h1><p>" + (hataMi ? "Çoğu Türkçenin yapısından gelen, görünce kolayca düzelen hatalar." : us.reduce(function (n, u) { return n + u.kelimeler.length; }, 0) + " kelime. ✅ öğrendiklerin, 🔄 çalıştıkların.") + "</p></section>" +
        us.map(function (u, i) { return '<details class="kart"' + (i ? "" : " open") + "><summary>" + u.simge + " " + BIRIM[u.id].no + ". " + kac(u.ad) + "</summary><div" + (hataMi ? ' class="anlat"' : "") + ">" + (hataMi ? hataHtml(u.hatalar) : kelHtml(u)) + "</div></details>"; }).join(""), s);
    });
  }

  /* ---------- yönlendirme ---------- */
  function hata() { ciz('<section class="kart orta"><h2>Sayfa yüklenemedi</h2><p>İnternet bağlantını kontrol et.</p><div class="dugmeler"><button type="button" class="d" id="yen">Yeniden dene</button></div></section>'); $("#yen").onclick = git; }
  function git() {
    clearInterval(saat); tusla = null; if (SS) SS.cancel();
    var h = location.hash, y = h.replace(/^#\/?/, "").split("/"), a = y[0], b = y[1] || "", r;
    document.title = (BIRIM[a] ? BIRIM[a].ad + " · " : AD[a] ? a.toUpperCase() + " " : "") + "İngilizce · Ders Arkadaşım";
    if (BIRIM[a] && BIRIM[a].var) Gunluk.konu("kurs-" + a, BIRIM[a].sv.toUpperCase() + " · " + BIRIM[a].no + ". ünite: " + BIRIM[a].ad);
    else if (a === "tekrar") Gunluk.konu("kurs-tekrar", "A1-B2 tekrar kutusu");
    else if (a === "seviye") Gunluk.konu("kurs-seviye", "Seviyeni bul");
    else if (AD[a] && b) Gunluk.konu("kurs-" + a + "-" + b, a.toUpperCase() + " " + (b === "kelimeler" ? "kelime defteri" : b === "hatalar" ? "sık yapılan hatalar" : b === "bitirme" ? "bitirme sınavı" : "ara sınavı"));
    else Gunluk.konu(null);
    if (a === "seviye") r = seviyeBul(); else if (a === "tekrar") r = tekrar();
    else if (AD[a]) r = b === "kelimeler" ? defter(a) : b === "hatalar" ? defter(a, true) : b === "bitirme" ? bitirme(a) : /^ara[1-4]$/.test(b) ? araSinav(a, +b[3]) : seviyeEkrani(a);
    else if (BIRIM[a] && BIRIM[a].var) r = yukle(a).then(function (u) { if (location.hash !== h) return; if (b) etkinlik(u, b); else uniteEkrani(u); });
    else r = anaEkran();
    if (r && r.catch) r.catch(function (e) { if (window.console) console.error(e); hata(); });
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", git);
  if (window.Hesap) Hesap.baslat({ sayfa: "ingilizce", yer: "#hesap-yer" });
  git();
})();
