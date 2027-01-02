/* LGS denemeleri. Sorular lgs/icerik/d<n>.json (kurulum/lgs_uret.py üretir). Kayıt yalnız bu cihazda tutulur. */
(function () {
  "use strict";
  var SURUM = 2, ANAHTAR = "ders-arkadasim-lgs-v1", HARF = "ABCD", el = document.getElementById("sayfa"), VERI = {}, KONU = null, saat = 0;
  var DENEME = [0, "1. dönem konuları", "1. dönem konuları"].concat(Array(8).fill("Bütün yıl"));
  var DERS = { tur: ["Türkçe", 20], ink: ["T.C. İnkılap Tarihi ve Atatürkçülük", 10], din: ["Din Kültürü ve Ahlak Bilgisi", 10], ing: ["İngilizce", 10], mat: ["Matematik", 20], fen: ["Fen Bilimleri", 20] };
  var OTURUM = { sozel: { ad: "Sözel", dk: 75, soru: 50, ders: ["tur", "ink", "din", "ing"] }, sayisal: { ad: "Sayısal", dk: 80, soru: 40, ders: ["mat", "fen"] } };
  var SIM = { tur: "📖", ink: "🏛️", din: "🤲", ing: "💬", mat: "🧮", fen: "🔬" };
  var kayit = {};
  try { kayit = JSON.parse(localStorage.getItem(ANAHTAR)) || {}; } catch (e) { kayit = {}; }
  function kaydet() { try { localStorage.setItem(ANAHTAR, JSON.stringify(kayit)); } catch (e) { /* kayıt kapalı */ } }
  function kac(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function metin(s) { return kac(s).replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>").replace(/\{([^{}\/]+)\/([^{}]+)\}/g, '<span class="kesir"><span>$1</span><span class="gizli">bölü</span><span>$2</span></span>').replace(/ ([·×÷]) (?=\S)/g, "\u00a0$1\u00a0").replace(/ =(?= )/g, "\u00a0="); }
  function sor(q) { return el.querySelector(q); }
  function sayi(n) { return (Math.round(n * 100) / 100).toString().replace(".", ",").replace("-", "−"); }
  function sureYaz(s) { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ":" + ("0" + s % 60).slice(-2); }
  function yol(l) { return '<nav class="yol" aria-label="Neredesin"><a href="#/">LGS Denemeleri</a>' + l.map(function (x) { return "<span>›</span><span>" + kac(x) + "</span>"; }).join("") + "</nav>"; }
  function saatDur() { clearInterval(saat); saat = 0; }
  function odakla() { scrollTo(0, 0); var h = sor("h1"); if (h) h.focus({ preventScroll: true }); }
  function al(ad) { return VERI[ad] || (VERI[ad] = fetch(ad + "?v=" + SURUM).then(function (r) { if (!r.ok) throw r; return r.json(); }).catch(function (e) { delete VERI[ad]; throw e; })); }
  function kod(d, k) { return "8" + d + "-" + ("0" + k).slice(-2); }
  function dizi(V, o) { var S = []; OTURUM[o].ders.forEach(function (d) { V[d].forEach(function (q, i) { S.push({ q: q, d: d, no: i + 1 }); }); }); return S; }
  function sonuc(S, c, ders) { // üç yanlış bir doğruyu götürür
    var r = { d: 0, y: 0, b: 0 };
    S.forEach(function (x, i) { if (ders && x.d !== ders) return; if (c[i] === undefined) r.b++; else if (c[i] === x.q.d) r.d++; else r.y++; });
    r.net = r.d - r.y / 3; return r;
  }
  function grafik(r) { // sütun grafiği
    var C = window.CIZIM, en = Math.max.apply(null, r.veri.map(function (v) { return v[1]; })), w = 300, a = (w - 20) / r.veri.length, h = C.Y(w / 2, 16, r.baslik, 13);
    r.veri.forEach(function (v, i) { var y = 130 * v[1] / en, x = 10 + a * i; h += C.R(x + a * .2, 180 - y, a * .6, y, C.D, 1.5) + C.Y(x + a / 2, 174 - y, v[1], 13) + C.Y(x + a / 2, 198, v[0], 11.5); });
    return C.S(w, 206, h + C.C(6, 180, w - 6, 180, 2));
  }
  function govde(x) {
    var q = x.q, h = "";
    if (q.m) h += '<p class="metin">' + metin(q.m) + "</p>";
    if (q.t) h += '<div class="kay"><table class="tb">' + q.t.map(function (r, i) { return "<tr>" + r.map(function (c) { return i ? "<td>" + metin(c) + "</td>" : '<th scope="col">' + metin(c) + "</th>"; }).join("") + "</tr>"; }).join("") + "</table></div>";
    if (q.r) h += '<div class="resim">' + (q.r.tur === "grafik" ? grafik : window.RESIM58[q.r.tur])(q.r) + "</div>";
    return h + '<p class="soru">' + metin(q.s) + "</p>";
  }

  function cozumlu(x, c) { // soru, doğru cevap, öğrencinin cevabı ve çözüm
    return govde(x) + '<div class="siklar">' + x.q.o.map(function (s, j) { return '<button type="button" disabled class="' + (j === x.q.d ? "dogru" : j === c ? "yanlis" : "") + '"><b>' + HARF[j] + ")</b><span>" + metin(s) + (j === c ? " <small>(senin cevabın)</small>" : j === x.q.d ? " <small>(doğru cevap)</small>" : "") + "</span></button>"; }).join("") + '</div><div class="ipucu"><b>Çözüm:</b> ' + metin(x.q.c) + '</div><div class="dugmeler"><a class="d i" href="../ders/#konu-' + kod(x.d, x.q.k) + '">Konuyu aç: ' + kac(KONU[kod(x.d, x.q.k)] || "") + "</a></div>";
  }

  /* ---------- Yanlışlarım: biten oturumlarda yanlış işaretlenen (istenirse boş bırakılan) sorular. Burada doğru çözülen, oturum kaydının t alanına yazılır ve listeden çıkar; net değişmez ---------- */
  function bitenler() { var L = []; for (var n = 1; n < DENEME.length; n++) Object.keys(OTURUM).forEach(function (o) { var d = kayit[n + "-" + o]; if (d && d.bitti) L.push([n, o, d]); }); return L; }
  function yanlislar() { // -> {y: yanlışlar, b: boşlar}
    var B = bitenler();
    return Promise.all([al("icerik/konular.json")].concat(B.map(function (x) { return al("icerik/d" + x[0] + ".json"); }))).then(function (v) {
      var r = { y: [], b: [] }; KONU = v[0];
      B.forEach(function (x, j) { var d = x[2]; dizi(v[j + 1], x[1]).forEach(function (z, i) { if (d.c[i] === z.q.d || d.t && d.t[i]) return; z.n = x[0]; z.i = i; z.kay = d; z.k = kod(z.d, z.q.k); r[d.c[i] === undefined ? "b" : "y"].push(z); }); });
      return r;
    });
  }
  function satir(adres, sim, ad, alt, n) { return '<a class="satir" href="' + adres + '"><span class="r" aria-hidden="true">' + sim + "</span><span><b>" + kac(ad) + "</b><small>" + alt + '</small></span><span class="y">' + n + " soru</span></a>"; }
  function yanlisSayfa(R, id) { // boş: dersler; ders: konuları; konu kodu: doğrudan çözülür
    var ders = id && (DERS[id] ? id : id.slice(1, 4)), konu = id && !DERS[id] ? id : "", T = kayit.bos ? R.y.concat(R.b) : R.y;
    var L = T.filter(function (x) { return konu ? x.k === konu : !ders || x.d === ders; }), Y = [["Yanlışlarım", "#/yanlis"]], G = {};
    if (ders) Y.push([DERS[ders][0], "#/yanlis/" + ders]); if (konu) Y.push([KONU[konu] || konu, ""]);
    var ust = '<nav class="yol" aria-label="Neredesin"><a href="#/">LGS Denemeleri</a>' + Y.map(function (y, i) { return "<span>›</span>" + (i < Y.length - 1 ? '<a href="' + y[1] + '">' + kac(y[0]) + "</a>" : "<span>" + kac(y[0]) + "</span>"); }).join("") + "</nav>";
    if (konu && L.length) return tekrar(ust, L, ders, konu);
    L.forEach(function (x) { var k = ders ? x.k : x.d; G[k] = (G[k] || 0) + 1; });
    var sira = ders ? Object.keys(G).sort(function (a, b) { return G[b] - G[a] || (a < b ? -1 : 1); }) : Object.keys(DERS).filter(function (k) { return G[k]; });
    var bosN = R.b.filter(function (x) { return konu ? x.k === konu : !ders || x.d === ders; }).length, bitti = bitenler().length;
    el.innerHTML = ust + '<section class="giris"><h1 tabindex="-1">' + (ders ? DERS[ders][0] + ": yanlışların" : "Yanlışlarım") + "</h1><p>" +
      (!bitti ? "Bir oturumu bitirince yanlış yaptığın sorular burada toplanır. Önce bir deneme çöz." : !L.length ? (konu ? "Bu konuda" : ders ? "Bu derste" : "Listende") + " bekleyen yanlışın yok." : ders ? L.length + " soru var. En çok yanlış yaptığın konu en üstte." : "Bitirdiğin oturumlarda yapamadığın " + L.length + " soru var. Doğru çözdüğün soru listeden çıkar, deneme netin değişmez.") + "</p>" +
      (L.length || !bitti || ders ? '<div class="dugmeler">' + (L.length ? '<button type="button" class="d" data-karisik>' + (L.length > 10 ? "Karışık 10 soru çöz" : "Hepsini karışık çöz") + "</button>" : ders ? '<a class="d" href="#/yanlis">Öteki dersler</a>' : '<a class="d" href="#/">Denemelere git</a>') + "</div>" : "") +
      (sira.length ? '<div class="ikili">' + sira.map(function (k) { return ders ? satir("#/yanlis/" + k, SIM[ders], KONU[k] || k, "Bu konudakileri çöz", G[k]) : satir("#/yanlis/" + k, SIM[k], DERS[k][0], "Konularını gör", G[k]); }).join("") + "</div>" : "") + "</section>" +
      (bosN ? '<section class="kart"><p>Boş bıraktığın ' + bosN + " soru " + (kayit.bos ? "da listede." : "listede yok.") + '</p><div class="dugmeler"><button type="button" class="d i" data-bos>' + (kayit.bos ? "Boşları listeden çıkar" : "Boşları da ekle") + "</button></div></section>" : "");
    el.onclick = function (e) {
      if (e.target.closest("[data-karisik]")) tekrar(ust, L, ders, "");
      else if (e.target.closest("[data-bos]")) { if (kayit.bos) delete kayit.bos; else kayit.bos = 1; kaydet(); yanlisSayfa(R, id); }
    };
    odakla();
  }
  function tekrar(ust, L, ders, konu) {
    var S = L.slice(), no = 0, dogru = 0, cevap;
    for (var i = S.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), g = S[i]; S[i] = S[j]; S[j] = g; }
    S = S.slice(0, 10);
    function goster() {
      var x = S[no]; cevap = undefined;
      el.innerHTML = ust + '<section class="kart"><h1 tabindex="-1" style="font-size:22px">Soru ' + (no + 1) + " / " + S.length + '</h1><p class="soluk">' + DERS[x.d][0] + ", Deneme " + x.n + ", soru " + x.no + '</p><div id="alan" style="display:grid;gap:14px;grid-template-columns:minmax(0,1fr)">' + govde(x) + '<div class="siklar">' + x.q.o.map(function (s, i) { return '<button type="button" data-sec="' + i + '"><b>' + HARF[i] + ")</b><span>" + metin(s) + "</span></button>"; }).join("") + "</div></div></section>";
      odakla();
    }
    function son() {
      var n = L.length - dogru;
      el.innerHTML = ust + '<section class="kart"><h1 tabindex="-1">' + S.length + " sorudan " + dogru + " doğru</h1><p>" + (dogru ? dogru + " soru listenden çıktı. " : "") + (n ? "Burada " + n + " soru kaldı." : "Burada bekleyen soru kalmadı.") + '</p><div class="dugmeler">' + (n ? '<button type="button" class="d" data-yine>Kalanları çöz</button>' : "") + '<a class="d i" href="#/yanlis' + (ders ? "/" + ders : "") + '" data-liste>Listeye dön</a><a class="d i" href="#/">Denemeler</a></div></section>';
      odakla();
    }
    el.onclick = function (e) {
      var a = e.target.closest("[data-sec]"), x = S[no];
      if (a && cevap === undefined) {
        cevap = +a.dataset.sec; var iyi = cevap === x.q.d;
        if (iyi) { dogru++; (x.kay.t = x.kay.t || {})[x.i] = 1; kaydet(); }
        sor("#alan").innerHTML = cozumlu(x, cevap) + '<div class="kart" id="durum"><p tabindex="-1"><b>' + (iyi ? "Doğru. Bu soru listenden çıktı." : "Yanlış. Soru listende kalıyor, çözümünü oku.") + '</b></p><div class="dugmeler"><button type="button" class="d" data-ileri>' + (no < S.length - 1 ? "Sonraki soru" : "Bitir") + "</button></div></div>";
        sor("#durum p").focus({ preventScroll: true }); sor(".siklar").scrollIntoView({ block: "start" });
      } else if (e.target.closest("[data-ileri]")) { if (++no < S.length) goster(); else son(); }
      else if (e.target.closest("[data-yine]") || e.target.closest("[data-liste]") && location.hash === e.target.closest("[data-liste]").getAttribute("href")) { e.preventDefault(); if (e.target.closest("[data-yine]")) tekrar(ust, L.filter(function (z) { return !(z.kay.t && z.kay.t[z.i]); }), ders, konu); else ac(); }
    };
    goster();
  }

  function ana() {
    var h = '<section class="giris"><h1 tabindex="-1">LGS denemeleri</h1><p>Gerçek sınavdaki gibi iki oturum: sözel ve sayısal. Bitirince netini, çözümleri ve çalışman gereken konuları görürsün.</p><a class="satir" href="#/yanlis"><span class="r" aria-hidden="true">↻</span><span><b>Yanlışlarım</b><small>Yapamadığın soruları yeniden çöz</small></span><span class="y" id="yanlis-n"></span></a></section>';
    for (var n = 1; n < DENEME.length; n++) {
      h += '<section class="kart"><h2>Deneme ' + n + '</h2><p class="soluk">' + DENEME[n] + '</p><div class="oturum">' + Object.keys(OTURUM).map(function (o) {
        var O = OTURUM[o], d = kayit[n + "-" + o], son = !d ? O.soru + " soru, " + O.dk + " dakika" : d.bitti ? "Bitti, net " + sayi(d.net) : "Yarım kaldı, " + sureYaz(d.kalan);
        return '<a class="satir" href="#/' + n + "-" + o + '"><span class="r" aria-hidden="true">' + (o === "sozel" ? "📖" : "🧮") + "</span><span><b>" + O.ad + "</b><small>" + son + "</small></span></a>";
      }).join("") + "</div></section>";
    }
    h += '<section class="kart"><h2>Bilmen gerekenler</h2><ul class="kural"><li>Soru sayıları ve süreler 2026 LGS düzenine göredir. 2027 kılavuzu yayımlanınca buna göre düzeltilir.</li><li>Her derste üç yanlış bir doğruyu götürür. Bilmediğin soruyu boş bırakabilirsin.</li><li>Burada net hesaplanır, LGS puanı hesaplanmaz. Gerçek puan o yıl sınava giren herkesin sonucuna bağlıdır.</li><li>Cevapların yalnız bu cihazda saklanır.</li></ul></section>';
    el.innerHTML = h;
    if (bitenler().length) yanlislar().then(function (R) { var y = sor("#yanlis-n"); if (y) y.textContent = R.y.length + (kayit.bos ? R.b.length : 0) + " soru"; }, function () { /* sayı yazılmaz */ });
  }

  function giris(n, o, S) {
    var O = OTURUM[o], a = n + "-" + o;
    el.innerHTML = yol(["Deneme " + n, O.ad]) + '<section class="kart"><h1 tabindex="-1">Deneme ' + n + ": " + O.ad + "</h1><p>" + O.soru + " soru, " + O.dk + " dakika. " + DENEME[n] + '.</p><ul class="kural">' + O.ders.map(function (d) { return "<li>" + DERS[d][0] + ": " + DERS[d][1] + " soru</li>"; }).join("") + '<li>Yanına boş kâğıt ve kalem al. Hesap makinesi kullanma.</li><li>Sayfadan çıkarsan süre durur, kaldığın yerden sürdürürsün.</li><li>İşaretini kaldırmak için aynı şıkka yeniden dokun.</li></ul><div class="dugmeler"><button type="button" class="d" data-basla>Başla</button></div></section>';
    el.onclick = function (e) { if (e.target.closest("[data-basla]")) { kayit[a] = { c: {}, no: 0, kalan: O.dk * 60 }; kaydet(); sinav(n, o, S); } };
  }

  function sinav(n, o, S) {
    var d = kayit[n + "-" + o], O = OTURUM[o], son = Date.now(), bas = 0;
    el.innerHTML = '<div class="sinav-ust"><b>' + O.ad + " " + n + '</b><span class="sure" role="timer" aria-label="Kalan süre"></span><button type="button" class="d i" data-bitir>Sınavı bitir</button></div><div id="bitir-kutu" aria-live="polite"></div><section class="kart" id="soru-kutu"></section><section class="kart"><h2>Sorular</h2>' + O.ders.map(function (x) {
      var h = "<h3>" + DERS[x][0] + '</h3><div class="nolar">'; for (var i = 0; i < DERS[x][1]; i++, bas++) h += '<button type="button" data-git="' + bas + '" data-no="' + (i + 1) + '"></button>'; return h + "</div>";
    }).join("") + "</section>";
    function boya() { el.querySelectorAll(".nolar [data-git]").forEach(function (b, i) { var v = d.c[i] !== undefined; b.textContent = b.dataset.no; b.className = v ? "dolu" : ""; b.setAttribute("aria-pressed", i === d.no); b.setAttribute("aria-label", DERS[S[i].d][0] + " soru " + b.dataset.no + (v ? ", işaretli" : ", boş")); }); }
    function goster(odak) {
      var x = S[d.no], c = d.c[d.no];
      sor("#soru-kutu").innerHTML = '<h1 tabindex="-1" style="font-size:22px">' + DERS[x.d][0] + ", soru " + x.no + " / " + DERS[x.d][1] + "</h1>" + govde(x) + '<div class="siklar">' + x.q.o.map(function (s, i) { return '<button type="button" data-sec="' + i + '" aria-pressed="' + (i === c) + '"><b>' + HARF[i] + ")</b><span>" + metin(s) + "</span></button>"; }).join("") + '</div><div class="dugmeler"><button type="button" class="d i" data-git="' + (d.no - 1) + '"' + (d.no ? "" : " disabled") + '>‹ Önceki</button>' + (d.no < S.length - 1 ? '<button type="button" class="d" data-git="' + (d.no + 1) + '">Sonraki ›</button>' : '<button type="button" class="d" data-bitir>Sınavı bitir</button>') + "</div>";
      boya(); if (odak) odakla();
    }
    function bitir(doldu) { saatDur(); d.bitti = 1; if (doldu) d.doldu = 1; d.kalan = Math.max(0, d.kalan); d.net = O.ders.reduce(function (t, x) { return t + sonuc(S, d.c, x).net; }, 0); kaydet(); sonucSayfa(n, o, S); }
    function tik() {
      var t = Date.now(), g = (t - son) / 1000; son = t;
      if (document.hidden || g > 5) g = 0; // ekran kapalıyken geçen zaman sayılmaz
      d.kalan -= g; var x = sor(".sure"); x.textContent = "⏱ " + sureYaz(d.kalan); x.classList.toggle("az", d.kalan < 300); kaydet();
      if (d.kalan <= 0) bitir(true);
    }
    el.onclick = function (e) {
      var a = e.target.closest("[data-sec]"), g = e.target.closest("[data-git]"), k = sor("#bitir-kutu");
      if (a) { var v = +a.dataset.sec; if (d.c[d.no] === v) delete d.c[d.no]; else d.c[d.no] = v; kaydet(); el.querySelectorAll("[data-sec]").forEach(function (b) { b.setAttribute("aria-pressed", +b.dataset.sec === d.c[d.no]); }); boya(); }
      else if (g) { d.no = +g.dataset.git; k.innerHTML = ""; kaydet(); goster(true); }
      else if (e.target.closest("[data-bitir]")) { var bos = sonuc(S, d.c).b; k.innerHTML = '<div class="kart"><p><b>' + (bos ? bos + " soru boş. " : "") + 'Sınavı bitirmek istiyor musun?</b></p><div class="dugmeler"><button type="button" class="d" data-evet>Evet, bitir</button><button type="button" class="d i" data-hayir>Devam et</button></div></div>'; scrollTo(0, 0); k.querySelector("button").focus({ preventScroll: true }); }
      else if (e.target.closest("[data-evet]")) bitir();
      else if (e.target.closest("[data-hayir]")) k.innerHTML = "";
    };
    goster(true); saatDur(); tik(); if (!d.bitti) saat = setInterval(tik, 1000);
  }

  function sonucSayfa(n, o, S) {
    saatDur(); var O = OTURUM[o], d = kayit[n + "-" + o], K = {}, t = sonuc(S, d.c), oteki = o === "sozel" ? "sayisal" : "sozel", D2 = kayit[n + "-" + oteki];
    S.forEach(function (x, i) { var k = kod(x.d, x.q.k), y = K[k] = K[k] || { n: 0, d: 0 }; y.n++; if (d.c[i] === x.q.d) y.d++; });
    var eksik = Object.keys(K).filter(function (k) { return K[k].d < K[k].n; }), sira = 0;
    el.innerHTML = yol(["Deneme " + n, O.ad]) + '<section class="kart"><h1 tabindex="-1">Netin ' + sayi(d.net) + " / " + O.soru + "</h1><p>" + (d.doldu ? "Süre doldu. " : "") + t.d + " doğru, " + t.y + " yanlış, " + t.b + " boş. Kullandığın süre " + Math.round((O.dk * 60 - d.kalan) / 60) + ' dakika.</p><div class="kay"><table class="tb"><tr><th scope="col">Ders</th><th scope="col">D</th><th scope="col">Y</th><th scope="col">B</th><th scope="col">Net</th></tr>' + O.ders.map(function (x) { var r = sonuc(S, d.c, x); return '<tr><td style="white-space:normal;text-align:left">' + DERS[x][0] + "</td><td>" + r.d + "</td><td>" + r.y + "</td><td>" + r.b + "</td><td><b>" + sayi(r.net) + "</b></td></tr>"; }).join("") + "</table></div>" + (D2 && D2.bitti ? "<p>İki oturumun toplam neti: <b>" + sayi(d.net + D2.net) + " / 90</b></p>" : "") + '<div class="dugmeler">' + (D2 && D2.bitti ? "" : '<a class="d" href="#/' + n + "-" + oteki + '">' + OTURUM[oteki].ad + " oturuma geç</a>") + '' + (t.y ? '<a class="d i" href="#/yanlis">Yanlışlarını çöz</a>' : "") + '<button type="button" class="d i" data-sil>Yeniden çöz</button></div><div id="sil-kutu" aria-live="polite"></div></section>' +
      '<section class="kart"><h2>Soruları incele</h2><p>Numaraya dokun: çözümü açılır.</p>' + O.ders.map(function (x) { var h = "<h3>" + DERS[x][0] + '</h3><div class="nolar">'; for (var i = 0; i < DERS[x][1]; i++, sira++) { var c = d.c[sira], iyi = c === S[sira].q.d, bos = c === undefined; h += '<button type="button" data-bak="' + sira + '" class="' + (bos ? "" : iyi ? "iyi" : "kotu") + '" aria-label="' + DERS[x][0] + " soru " + (i + 1) + (bos ? ", boş" : iyi ? ", doğru" : ", yanlış") + '">' + (i + 1) + (bos ? "" : iyi ? " ✓" : " ✗") + "</button>"; } return h + "</div>"; }).join("") + '<div id="bak" aria-live="polite"></div></section>' +
      (eksik.length ? '<section class="giris"><h2>Çalışman gereken konular</h2><div class="ikili konu">' + eksik.map(function (k) { return '<a class="satir" href="../ders/#konu-' + k + '"><span><b>' + kac(KONU[k] || k) + "</b><small>" + DERS[k.slice(1, 4)][0] + '</small></span><span class="y">' + K[k].d + "/" + K[k].n + "</span></a>"; }).join("") + "</div></section>" : "");
    el.onclick = function (e) {
      var b = e.target.closest("[data-bak]");
      if (b) {
        var i = +b.dataset.bak, x = S[i], c = d.c[i];
        el.querySelectorAll("[data-bak]").forEach(function (y, j) { y.setAttribute("aria-pressed", j === i); });
        sor("#bak").innerHTML = '<div style="display:grid;gap:14px;grid-template-columns:minmax(0,1fr)"><h3>' + DERS[x.d][0] + ", soru " + x.no + "</h3>" + cozumlu(x, c) + "</div>";
        sor("#bak").scrollIntoView({ block: "start" });
      } else if (e.target.closest("[data-sil]")) sor("#sil-kutu").innerHTML = '<p>Bu oturumun cevapları ve neti silinir.</p><div class="dugmeler"><button type="button" class="d" data-sil-evet>Sil ve baştan başla</button></div>';
      else if (e.target.closest("[data-sil-evet]")) { delete kayit[n + "-" + o]; kaydet(); giris(n, o, S); odakla(); }
    };
    odakla();
  }

  function ac() {
    saatDur(); el.onclick = null;
    var m = /^#\/(\d+)-(sozel|sayisal)$/.exec(location.hash), yer = location.hash, yn = /^#\/yanlis(?:\/(8?(?:tur|ink|din|ing|mat|fen)(?:-\d+)?))?$/.exec(yer);
    if (yn && yn[1] && (yn[1][0] === "8") !== (yn[1].indexOf("-") > 0)) yn = null;
    document.title = (yn ? "Yanlışlarım · " : "") + "LGS Denemeleri · Ders Arkadaşım";
    function hata() { if (location.hash === yer) el.innerHTML = '<p class="bekle">Sorular yüklenemedi. İnternetini kontrol edip yeniden dene.</p><div class="dugmeler" style="justify-content:center"><button type="button" class="d" onclick="location.reload()">Yeniden dene</button></div>'; }
    if (yn) { el.innerHTML = '<p class="bekle">Yükleniyor…</p>'; yanlislar().then(function (R) { if (location.hash === yer) yanlisSayfa(R, yn[1] || ""); }, hata); return; }
    if (!m || !DENEME[+m[1]]) { ana(); scrollTo(0, 0); return; }
    el.innerHTML = '<p class="bekle">Yükleniyor…</p>';
    Promise.all([al("icerik/d" + m[1] + ".json"), al("icerik/konular.json")]).then(function (v) {
      if (location.hash !== yer) return; KONU = v[1]; var n = +m[1], o = m[2], S = dizi(v[0], o), d = kayit[n + "-" + o];
      if (!d) { giris(n, o, S); odakla(); } else if (d.bitti) sonucSayfa(n, o, S); else sinav(n, o, S);
    }, hata);
  }
  addEventListener("hashchange", ac); ac();
})();
