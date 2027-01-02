/* Üniversite sınavı bölümü.
   icerik/sinavlar.json: yıllar, ÖSYM'nin kendi sayfalarına bağlantılar ve "kaçıncı soru hangi konudan" listesi.
   ÖSYM sorularının metni, görseli ve cevabı burada TUTULMAZ (telif ÖSYM'de, yazılı izin gerekir).
   icerik/<ders>-deneme.json (20 × 40 soru) ve icerik/<ders>-ek.json (konu başına 2 × 10 soru + 8 soruluk zor test): kurulum/sinav_uret.py üretir, sinav_cozucu.py denetler.
   AYT dosyalarını kurulum/sinav_ayt.py, biyolojiyi sinav_biy.py, kimyayı sinav_kim.py, TYT Fen’i sinav_fen.py üretir; aynı adların sonu _cozucu.py olanları denetler. AYT denemelerinde TYT ile ortak konular da vardır.
   Lise sayfası (../lise/) da bu dosyayı kullanır: önce lise.js window.LISE'yi kurar. Orada deneme, çıkmış sınav, alan ve plan yoktur;
   dersler lise/icerik/liste.json'dan gelir, konu metinleri ders açılınca yüklenir (kurulum/lise_uret.py).
   icerik/<ders>.json: özgün konu anlatımı, örnek ve benzer sorular. {3/4} yazımı kesir çizer. Doğru şık ilk sıradadır. */
(function () {
  "use strict";
  var LISE = window.LISE, BOLUM = LISE ? "Lise Dersleri" : "Üniversite Sınavı", SURUM = LISE ? LISE.surum : 17;
  var ANAHTAR = LISE ? "ders-arkadasim-lise-v1" : "ders-arkadasim-sinav-v1", el = document.getElementById("sayfa"), HARF = "ABCDE";
  // on: denemenin adres ve kayıt ön eki; TYT'ninki boş, eski kayıtlar geçerli kalsın
  var FFIZ = "fbilim ozkutle fhareket kuvvet fenerji basinc kaldirma isi estatik devre fdalga aydinlanma ayna kirilma".split(" "); // TYT Fen’in fizik konuları
  var DERSLER = [{ id: "tyt-tur", ad: "TYT Türkçe", on: "tur-", dk: 50, yil: "2018–2026 TYT Türkçe testlerinden birine" }, { id: "tyt-sos", ad: "TYT Sosyal Bilimler", on: "sos-", dk: 30, soru: 25, not: "16–20. sorular din kültürü, 21–25. sorular din dersi almayanlar için ek felsefe sorularıdır. Gerçek sınavda bu iki bölümden yalnız birini, toplam 20 soru çözersin; burada hepsine çalışabilirsin.", yil: "2018–2026 TYT Sosyal Bilimler testlerinden birine" }, { id: "tyt-mat", ad: "TYT Matematik", on: "", dk: 75, yil: "2022–2026 TYT Matematik testlerinden birine" }, { id: "tyt-fen", ad: "TYT Fen Bilimleri", on: "fen-", dk: 30, soru: 20, yil: "2018–2026 TYT Fen Bilimleri testlerinden birine" }, { id: "ayt-mat", ad: "AYT Matematik", on: "ayt-", dk: 90, yil: "2021, 2022, 2024, 2025 ve 2026 AYT Matematik testlerinden birine" }, { id: "ayt-biy", ad: "AYT Biyoloji", on: "biy-", dk: 20, soru: 13, yil: "2018–2026 AYT Biyoloji sorularından bir yıla" }, { id: "ayt-kim", ad: "AYT Kimya", on: "kim-", dk: 20, soru: 13, yil: "2018–2026 AYT Kimya sorularından bir yıla" }, { id: "ayt-fiz", ad: "AYT Fizik", on: "fiz-", dk: 25, soru: 14, yil: "2018–2026 AYT Fizik sorularından bir yıla" },
    { id: "ayt-ede", ad: "AYT Edebiyat", on: "ede-", dk: 30, soru: 24, yil: "2018–2026 AYT Türk Dili ve Edebiyatı sorularından bir yıla" }, { id: "ayt-tar", ad: "AYT Tarih", on: "tar-", dk: 24, soru: 21, not: "İlk 10 soru Tarih-1, son 11 soru Tarih-2 içindir.", yil: "2018–2026 AYT Tarih sorularından bir yıla" }, { id: "ayt-cog", ad: "AYT Coğrafya", on: "cog-", dk: 20, soru: 17, not: "İlk 6 soru Coğrafya-1, son 11 soru Coğrafya-2 içindir.", yil: "2018–2026 AYT Coğrafya sorularından bir yıla" }, { id: "ayt-fel", ad: "AYT Felsefe Grubu", on: "fel-", dk: 20, soru: 18, not: "Son 6 soru din kültürü testi yerine felsefe çözenler içindir. Gerçek sınavda bu iki bölümden yalnız birini çözersin.", yil: "2018–2026 AYT Felsefe Grubu sorularından bir yıla" }, { id: "ayt-din", ad: "AYT Din Kültürü", on: "din-", dk: 7, soru: 6, yil: "2018–2026 AYT Din Kültürü sorularından bir yıla" },
    { id: "ydt-ing", ad: "YDT İngilizce", on: "ing-", dk: 30, soru: 20, not: "Gerçek YDT 80 soru ve 120 dakikadır. Bunlar aynı soru türlerinden kurulan kısa denemelerdir, soru başına süre gerçek sınavla aynıdır. 80 soruluk tam denemeler hemen altta.", yil: "YDT’deki soru türlerinin yaklaşık ağırlığına" }];
  // eşit ağırlık öğrencisi Tarih ve Coğrafya’nın yalnız birinci bölümünü çözer: aynı denemelerin baş kısmı, ayrı kayıt ön ekiyle
  var KISA = [{ id: "ayt-tar", ad: "AYT Tarih-1", on: "tarb-", dk: 12, soru: 10, not: "Eşit ağırlıkta yalnız Tarih-1 puana girer. Denemeler bu yüzden 10 soru.", yil: "2018–2026 AYT Tarih-1 sorularından bir yıla" }, { id: "ayt-cog", ad: "AYT Coğrafya-1", on: "cogb-", dk: 7, soru: 6, not: "Eşit ağırlıkta yalnız Coğrafya-1 puana girer. Denemeler bu yüzden 6 soru.", yil: "2018–2026 AYT Coğrafya-1 sorularından bir yıla" }];
  // gerçek sınav uzunluğunda YDT denemeleri: kurulum/sinav_ydt_tam.py üretir, kısa denemelerle ortak soru yok
  var TAM = { id: "ydt-ing", ad: "YDT İngilizce Tam", on: "ingt-", dk: 120, soru: 80, n: 10, dosya: "ydt-ing-tam-deneme", yil: "YDT’deki soru türlerinin yaklaşık ağırlığına" };
  var TYT = ["tyt-tur", "tyt-sos", "tyt-mat", "tyt-fen"], ALAN = { say: { ad: "Sayısal", ac: "Tıp, diş hekimliği, eczacılık, mühendislik, fen", d: ["ayt-mat", "ayt-fiz", "ayt-kim", "ayt-biy"] }, ea: { ad: "Eşit ağırlık", ac: "Hukuk, psikoloji, işletme, iktisat, sınıf öğretmenliği", d: ["ayt-mat", "ayt-ede", "ayt-tar", "ayt-cog"] }, soz: { ad: "Sözel", ac: "Tarih, edebiyat, coğrafya, gazetecilik, Türkçe öğretmenliği", d: ["ayt-ede", "ayt-tar", "ayt-cog", "ayt-fel", "ayt-din"] }, dil: { ad: "Dil", ac: "İngilizce öğretmenliği, mütercim tercümanlık, filoloji", d: ["ydt-ing"] }, hepsi: { ad: "Bütün dersler", ac: "Kararsızsan hepsini gör", d: null } };
  var YDT = { 2026: "2026/YKS/TSK/ydt_ing_2026_kitapcik_Di55.pdf", 2025: "2025/YKS/TSK/yks_ydt_ing_2025_kitapcik_Si42.pdf", 2024: "2024/YKS/TSK/yks_ydt_ing_2024_kitapcik_Sp865a.pdf", 2023: "2023/YKS/TSK/yks_ydt_ing_2023_kitapcik_Sp72a.pdf", 2022: "2022/YKS/TSK/yks_2022_ydt_ingilizce.pdf", 2021: "2021/YKS/TSK/ydt_ingilizce_yks_2021.pdf", 2020: "2020/YKS/TSK/ydt_ingilizce_yks_2020.pdf", 2019: "2019/YKS/TSK/ydt_ingilizce_yks_2019_web.pdf", 2018: "2018/YKS/YDTING01072018.pdf" };
  function dersBul(id) { return DERSLER.filter(function (d) { return d.id === id; })[0]; }
  function onDers(on) { return DERSLER.concat(KISA, TAM).filter(function (d) { return d.on === (on || ""); })[0]; }
  function alanDers() { var a = ALAN[kayit.alan]; return a && a.d ? TYT.concat(a.d).map(dersBul) : DERSLER; }
  function kisalt(D, alan) { return alan === "ea" && KISA.filter(function (d) { return d.id === D.id; })[0] || D; }
  function alanTest(T) { return alanDers().indexOf(dersBul(T.ders)) >= 0 && !(kayit.alan === "ea" && /-2$/.test(T.ad)); } // çıkmış sınavda yalnız seçilen alanın testleri
  var YIL = null, KONU = {}, kayit = { soru: {}, cikmis: {}, deneme: {}, hata: {}, tekrar: {}, yaz: {}, acik: {}, acikg: {} }, EK = [10, 10, 8], DENEME = 20, VERI = {};
  try { var h = JSON.parse(localStorage.getItem(ANAHTAR)); if (h) kayit = { soru: h.soru || {}, cikmis: h.cikmis || {}, deneme: h.deneme || {}, hata: h.hata || {}, tekrar: h.tekrar || {}, yaz: h.yaz || {}, acik: h.acik || {}, acikg: h.acikg || {}, plan: h.plan, ders: h.ders, alan: h.alan, sinif: h.sinif }; } catch (e) {}
  function kaydet() { try { localStorage.setItem(ANAHTAR, JSON.stringify(kayit)); } catch (e) {} }
  function kac(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function metin(s) { return kac(s).replace(/\{([^{}\/]+)\/([^{}]+)\}/g, '<span class="kesir"><span>$1</span><span class="gizli">bölü</span><span>$2</span></span>').replace(/ ([·×÷]) (?=\S)/g, "\u00a0$1\u00a0").replace(/ =(?= )/g, "\u00a0=").replace(/\|[^|\n]{1,14}\|/g, '<span style="white-space:nowrap">$&</span>'); }
  function sor(q) { return el.querySelector(q); }

  /* ---------- sesli okuma: cihazın ücretsiz Türkçe sesi ---------- */
  var US = { "⁰": 0, "¹": 1, "²": 2, "³": 3, "⁴": 4, "⁵": 5, "⁶": 6, "⁷": 7, "⁸": 8, "⁹": 9 };
  function ALTLAR(s) { return s.split("").map(function (c) { return c === "₋" ? "eksi " : "₀₁₂₃₄₅₆₇₈₉".indexOf(c); }).join(""); }
  var EL = "H|He|Li|Be|B|C|N|O|F|Ne|Na|Mg|Al|Si|P|S|Cl|Ar|K|Ca|Ti|V|Cr|Mn|Fe|Co|Ni|Cu|Zn|Br|Ag|I|Ba|Pb|Hg|X|Y|Z", FORMUL = new RegExp("(?:(?:" + EL + ")(?![a-zçğıöşü])[₀-₉]*|[()–=≡](?=[(A-Z])|\\)[₀-₉]*){2,}[²³⁴]?[⁺⁻]?|(?:" + EL + ")[²³⁴]?[⁺⁻]", "g");
  function kimya(s) { // formül, iyon ve birimler harf harf okunur
    return s.replace(/NAD⁺|Na⁺(?= )/g, function (a) { return a === "NAD⁺" ? "NAD artı" : "sodyum"; })
      .replace(/\[([^\]]+)\]/g, "$1 derişimi ").replace(/([1-7])([spdf])([¹²³⁴⁵⁶⁷⁸⁹⁰]+)/g, function (_, n, o, u) { return n + " " + o + " " + u.split("").map(function (c) { return US[c]; }).join("") + " "; })
      .replace(FORMUL, function (f) {
        if (/^[IVX]+$/.test(f) || !/[₀-₉⁺⁻–=≡a-z]/.test(f)) return f;
        return f.replace(/([²³⁴]?)([⁺⁻])$/, function (_, n, i) { return " " + (n ? US[n] + " " : "") + (i === "⁺" ? "artı" : "eksi") + " "; }).replace(/=/g, " çift bağ ").replace(/≡/g, " üçlü bağ ").replace(/[–()]/g, " ").replace(/([A-Z][a-z]?)/g, " $1");
      })
      .replace(/Δ/g, "delta ").replace(/mℓ/g, "m l").replace(/ℓ/g, "l").replace(/ₖ/g, " k").replace(/⇌/g, " denge ").replace(/→/g, ", sonuçta ").replace(/%(\d)/g, "yüzde $1")
      .replace(/ ?°C\/m/g, " santigrat derece bölü molal").replace(/ ?°C/g, " santigrat derece").replace(/M\/s/g, "molar bölü saniye").replace(/\b(mol|g|kJ|J|mg|atm)\/(mol|L|mL|g|kg)\b/g, "$1 bölü $2").replace(/(\d|bölü) (mol|mL|kJ|mmol|M|L|V)(?![a-zçğıöşü])/g, function (_, a, b) { return a + " " + ({ mL: "mililitre", kJ: "kilojul", mmol: "milimol", M: "molar", L: "litre", V: "volt" }[b] || b); });
  }
  var BRM = [["kg · m²/s", "kilogram metre kare bölü saniye"], ["kg · m²", "kilogram metre kare"], ["N · m²/C²", "nivton metre kare bölü kulon kare"], ["N · m", "nivton metre"], ["N · s", "nivton saniye"], ["N/m", "nivton bölü metre"], ["N/C", "nivton bölü kulon"], ["V/m", "volt bölü metre"], ["cal/g°C", "kalori bölü gram santigrat derece"], ["g/cm³", "gram bölü santimetre küp"], ["kg/m³", "kilogram bölü metre küp"], ["km/h", "kilometre bölü saat"], ["cm/s", "santimetre bölü saniye"], ["kWh", "kilovatsaat"], ["cal", "kalori"], ["Pa", "paskal"], ["cd", "kandela"], ["cm²", "santimetre kare"], ["m/s²", "metre bölü saniye kare"], ["km/s", "kilometre bölü saniye"], ["m/s", "metre bölü saniye"], ["rad/s", "radyan bölü saniye"], ["μF", "mikrofarad"], ["μC", "mikrokulon"], ["μJ", "mikrojul"], ["keV", "kilo elektronvolt"], ["eV", "elektronvolt"], ["Hz", "herts"], ["Wb", "veber"], ["kg", "kilogram"], ["km", "kilometre"], ["cm", "santimetre"], ["mm", "milimetre"], ["nm", "nanometre"], ["m²", "metre kare"], ["Å", "angström"], ["Ω", "om"], ["N", "nivton"], ["W", "vat"], ["J", "jul"], ["V", "volt"], ["A", "amper"], ["T", "tesla"], ["C", "kulon"], ["K", "kelvin"], ["g", "gram"], ["m", "metre"], ["s", "saniye"]];
  var BRMR = new RegExp("([\\d⁰¹²³⁴⁵⁶⁷⁸⁹}]|kaç) (" + BRM.map(function (b) { return b[0].replace(/[/]/g, "\\$&"); }).join("|") + ")(?![\\wçğıöşüΩ/²])", "g"), BRMA = {};
  BRM.forEach(function (b) { BRMA[b[0]] = b[1]; });
  function fizik(s) { // yalnız fizik konularında: sayıdan ya da “kaç”tan sonra gelen birimler sözle okunur
    return s.replace(BRMR, function (_, o, b) { return o + " " + BRMA[b]; }).replace(/\bkg\/m³/g, "kilogram bölü metre küp").replace(/\bg\/cm³/g, "gram bölü santimetre küp").replace(/amper’d[ıa]/g, "amper’de").replace(/amper’der/g, "amper’dir").replace(/ : /g, " bölü ").replace(/^(.*)Birimi N · m/, "$1Birimi nivton metre")
      .replace(/ω/g, "omega").replace(/λ/g, "lamda").replace(/sinα/g, "sinüs alfa").replace(/cosα/g, "kosinüs alfa").replace(/F = m · a/g, "kuvvet, kütle çarpı ivme");
  }
  function okunus(s, fiz) {
    return kimya(fiz ? fizik(String(s)) : String(s))
      .replace(/∫([₋₀-₉]+)([⁰¹²³⁴-⁹]+)/g, function (_, a, b) { return ALTLAR(a) + "'den " + b.split("").map(function (c) { return US[c]; }).join("") + "'e integral "; }).replace(/∫/g, " integral ")
      .replace(/\(f∘g\)′/g, "f bileşke g'nin türevi ").replace(/([fg])″/g, "$1'nin ikinci türevi ").replace(/([fg])′/g, "$1'nin türevi ")
      .replace(/log([₀-₉]+)/g, function (_, a) { return ALTLAR(a) + " tabanında logaritma "; }).replace(/logₐ/g, "a tabanında logaritma ").replace(/\blog\b/g, "logaritma").replace(/\bsin(?=[²\s(])/g, "sinüs").replace(/\bcos(?=[²\s(])/g, "kosinüs").replace(/\btan(?=[²\s(])/g, "tanjant").replace(/\bcot(?=[²\s(])/g, "kotanjant")
      .replace(/ₙ₊₁/g, " n artı 1").replace(/ₙ/g, " n").replace(/[₀-₉]+/g, function (a) { return " " + ALTLAR(a); })
      .replace(/f⁻¹/g, "f'nin tersi").replace(/\(?f∘g\)?/g, "f bileşke g ")
      .replace(/([ˣʸᵗⁿ])([⁺⁻])([⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, function (_, h, i, r) { return " üzeri " + { "ˣ": "x", "ʸ": "y", "ᵗ": "t", "ⁿ": "n" }[h] + (i === "⁺" ? " artı " : " eksi ") + r.split("").map(function (c) { return US[c]; }).join("") + " "; })
      .replace(/(⁻?)([⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, function (_, e, r) { var n = r.split("").map(function (c) { return US[c]; }).join(""); return e ? " üzeri eksi " + n + " " : n === "2" ? " kare " : n === "3" ? " küp " : " üzeri " + n + " "; })
      .replace(/ⁿ/g, " üzeri n ").replace(/⁻?([ˣʸᵗ])/g, function (m, h) { return " üzeri " + (m[0] === "⁻" ? "eksi " : "") + { "ˣ": "x", "ʸ": "y", "ᵗ": "t" }[h] + " "; }).replace(/ₒ/g, " cisim ").replace(/ᵢ/g, " görüntü ")
      .replace(/\{([^{}\/]+)\/([^{}]+)\}/g, "$1 bölü $2")
      .replace(/\|([A-Z]′?[A-Z]′?)\|/g, " $1 uzunluğu ").replace(/∩/g, " kesişim ").replace(/∪/g, " birleşim ").replace(/∥/g, " paralel ").replace(/∞/g, " sonsuz ")
      .replace(/\|([^|]+)\|/g, "mutlak değer $1 ")
      .replace(/(\d)√/g, "$1 kök ").replace(/√/g, " karekök ").replace(/π/g, " pi ")
      .replace(/(\d) (?=\d{3}(?!\d))/g, "$1").replace(/(\d)°/g, "$1 derece")
      .replace(/(^|[\s(])−(?=[\dxa-z(])/g, "$1 eksi ").replace(/−/g, " eksi ").replace(/ [·×] /g, " çarpı ").replace(/ ÷ /g, " bölü ").replace(/\+/g, " artı ")
      .replace(/≤/g, " küçük eşittir ").replace(/≥/g, " büyük eşittir ").replace(/</g, " küçüktür ").replace(/>/g, " büyüktür ").replace(/=/g, " eşittir ")
      .replace(/⇒/g, " ise ").replace(/∣/g, " koşul ").replace(/∘/g, " bileşke ").replace(/⇌/g, " denge ").replace(/Δ/g, " delta ").replace(/≈/g, " yaklaşık ").replace(/≠/g, " eşit değildir ").replace(/ [←→] /g, ", ").replace(/′/g, " değil ").replace(/(\d)([a-z])\b/g, "$1 $2").replace(/\s+/g, " ").trim();
  }
  var ses = { no: 0, durum: "dur", sira: 0, liste: [], kutu: null };
  function trSes() { return (window.speechSynthesis ? speechSynthesis.getVoices() : []).filter(function (v) { return /^tr/i.test(v.lang); })[0]; }
  function sesDur() { ses.no++; ses.durum = "dur"; if (window.speechSynthesis) speechSynthesis.cancel(); isaretle(null); dugmeYaz(); }
  function isaretle(x) { el.querySelectorAll(".okunan").forEach(function (o) { o.classList.remove("okunan"); }); if (x) { x.classList.add("okunan"); var r = x.getBoundingClientRect(); if (r.top < 70 || r.bottom > innerHeight) x.scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" }); } }
  function dugmeYaz() { if (!ses.kutu || !ses.kutu.isConnected) return; var b = ses.kutu.querySelector("[data-dinle]"); b.textContent = ses.durum === "okuyor" ? "⏸ Duraklat" : ses.durum === "bekle" ? "▶ Devam et" : "🔊 Konu anlatımını dinle"; ses.kutu.querySelector("[data-bas]").hidden = ses.durum === "dur"; }
  function ingParca(s) { // İngilizce bölümler İngilizce sesle okunur: tırnak içleri ve örnek cümleler
    var L = []; s.split(/“([^”]*)”/).forEach(function (b, i) {
      (i % 2 ? [b] : b.match(/[^.!?:(]+[.!?:(]*(?=\s|$|[a-z])|\S+/gi) || []).forEach(function (c) {
        if (!/[a-zçğıöşü0-9]/i.test(c)) return;
        var en = !/[çğıöşüİ]/i.test(c.replace(/I/g, "")) && (i % 2 || /\b(the|to|is|was|are|you|she|he|we|they|for|of|in|and|my|can|will|by|off|up|out|after|with|if|have|has|had|were|been|do|did|not|no|yes|should|must)\b/i.test(c));
        L.push({ t: en ? c.replace(/\(\d\)/g, "").replace(/-{2,}/g, " blank ") : okunus(c.replace(/-{2,}/g, " boşluk ")), en: en });
      });
    }); return L;
  }
  function soyle() {
    var no = ses.no, p = ses.liste[ses.sira];
    if (!p) return sesDur();
    isaretle(p);
    // Chrome uzun metni yarıda kesebildiği için cümle cümle okunur
    var c = p.closest("[data-ing]") ? ingParca(p.dataset.oku) : (okunus(p.dataset.oku, !!p.closest("[data-fiz]")).match(/[^.!?]+[.!?]*(?=\s|$)|\S+/g) || []).map(function (t) { return { t: t }; }), i = 0;
    (function sonraki() {
      if (no !== ses.no) return;
      if (i >= c.length) { ses.sira++; return soyle(); }
      var x = c[i++], u = new SpeechSynthesisUtterance(x.t), v = x.en ? speechSynthesis.getVoices().filter(function (o) { return /^en/i.test(o.lang); })[0] : trSes(); u.lang = x.en ? "en-US" : "tr-TR"; if (v) u.voice = v; u.rate = +ses.kutu.querySelector("select").value;
      var bas = Date.now(), basladi = false;
      function olmadi() { if (no !== ses.no) return; var k = ses.kutu; sesDur(); bildir(k, "Ses başlatılamadı. Anlatımı aşağıdan okuyabilirsin."); }
      u.onstart = function () { basladi = true; }; u.onerror = olmadi;
      // Bazı uygulama içi tarayıcılar hiç okumadan "bitti" der; konu sessizce geçip gitmesin
      u.onend = function () { if (!basladi && Date.now() - bas < 50) olmadi(); else sonraki(); };
      ses.soz = u; speechSynthesis.speak(u);
    })();
  }
  function bildir(k, m) { k.querySelector("[role=status]").textContent = m; }
  function dinle(kutu) {
    if (ses.kutu !== kutu) { sesDur(); ses.kutu = kutu; }
    bildir(kutu, "");
    if (!window.speechSynthesis) return bildir(kutu, "Bu tarayıcı sesli okuyamıyor. Anlatımı aşağıdan okuyabilirsin.");
    if (ses.durum === "okuyor") { ses.no++; ses.durum = "bekle"; speechSynthesis.cancel(); return dugmeYaz(); } // duraklayınca paragrafın başından sürer; Android'de pause güvenilmez
    if (ses.durum === "dur") { ses.liste = [].slice.call(kutu.closest("[data-anlatim]").querySelectorAll("[data-oku]")); ses.sira = 0; }
    if (speechSynthesis.getVoices().length && !trSes()) return bildir(kutu, "Cihazında Türkçe ses yok. Telefonun ya da bilgisayarın ses ayarlarından Türkçe sesi ekleyebilirsin; anlatım aşağıda yazılı.");
    ses.no++; ses.durum = "okuyor"; dugmeYaz(); soyle();
  }
  if (window.speechSynthesis) speechSynthesis.getVoices();
  window.addEventListener("pagehide", sesDur);

  /* ---------- konu anlatımı (konu sayfasında da, sorunun altında da aynı) ---------- */
  var CIZ = {
    ucgen: '<svg viewBox="0 0 300 170" width="300" role="img" aria-label="Açıları 50, 60 ve 70 derece olan üçgen; karşılarında a, b ve c kenarları"><path d="M30 140H250L154 35Z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><g fill="currentColor" font-size="16" font-weight="800"><text x="50" y="134">50°</text><text x="203" y="134">60°</text><text x="140" y="68">70°</text><text x="14" y="146">A</text><text x="257" y="146">B</text><text x="149" y="27">C</text><text x="212" y="84">a</text><text x="76" y="84">b</text><text x="136" y="160">c</text></g></svg>',
    dik: '<svg viewBox="0 0 300 170" width="300" role="img" aria-label="Dik kenarları 3 ve 4, hipotenüsü 5 olan dik üçgen"><path d="M70 140H214L70 32Z M70 124H86V140" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><g fill="currentColor" font-size="17" font-weight="800"><text x="50" y="92">3</text><text x="138" y="162">4</text><text x="152" y="80">5</text></g></svg>',
    yamuk: '<svg viewBox="0 0 300 170" width="300" role="img" aria-label="Alt tabanı a, üst tabanı c, yüksekliği h olan yamuk"><path d="M40 135H250L200 40H90Z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path d="M90 40V135" stroke="currentColor" stroke-width="2" stroke-dasharray="6 5"/><g fill="currentColor" font-size="17" font-weight="800"><text x="140" y="158">a</text><text x="140" y="30">c</text><text x="98" y="94">h</text></g></svg>'
  };
  function koyu(s) { return metin(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>"); }
  function oku(s) { return kac(String(s).replace(/\*\*/g, "")); }
  function zengin(d, H) { // lise: daha ayrıntılı anlatım ve başka yollar (lise/icerik/<ders>-detay.json)
    if (!d) return "";
    return "<" + H + ">Daha ayrıntılı anlatım</" + H + '><div class="anlat">' + d.d.map(function (p) { return '<p data-oku="' + oku(p) + '">' + koyu(p) + "</p>"; }).join("") + "</div><" + H + ">Başka bir yoldan düşün</" + H + '><div class="yollar">' +
      d.y.map(function (y) { return '<div class="yolk" data-oku="' + oku(y[0] + ". " + y[1]) + '"><b>🧩 ' + metin(y[0]) + "</b><p>" + koyu(y[1]) + "</p></div>"; }).join("") +
      d.w.map(function (w) { var Y = LISE.yaklasim(w[0]); return '<div class="yolk dunya" data-oku="' + oku(Y[0].replace(" · ", ", ") + ". " + Y[1] + " " + w[1]) + '"><b>🌍 ' + kac(Y[0]) + "</b><small>" + kac(Y[1]) + "</small><p>" + koyu(w[1]) + "</p></div>"; }).join("") + "</div>" +
      '<div class="yolsoru"><b>Kendini dene: ' + metin(d.q.s) + '</b><div class="siklar">' + siraYap({ s: d.q.s, sec: d.q.sec }).map(function (x) { return '<button type="button" data-yolsec="' + (x.i ? 0 : 1) + '"><span>' + metin(x.s) + "</span></button>"; }).join("") + '</div><p aria-live="polite" data-yolcvp="' + kac(d.q.c) + '"></p></div>';
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-yolsec]"); if (!b) return;
    var iyi = b.dataset.yolsec === "1", c = b.closest(".yolsoru").querySelector("[data-yolcvp]");
    b.classList.add(iyi ? "dogru" : "yanlis"); if (iyi) b.closest(".siklar").querySelectorAll("button").forEach(function (x) { x.disabled = true; });
    c.innerHTML = iyi ? "✓ Doğru. " + metin(c.dataset.yolcvp) : "Bir daha düşün, sonra başka bir şık dene.";
  });
  function anlatim(k, H) {
    var det = !H && k.det; H = H || "h2";
    return '<div data-anlatim' + (k.ders.id === "ayt-fiz" || /-fiz$/.test(k.ders.id) || FFIZ.indexOf(k.id) >= 0 ? " data-fiz" : /-ing$/.test(k.ders.id) ? " data-ing" : "") + ' style="display:grid;gap:16px"><div class="calar"><button type="button" class="d" data-dinle>🔊 Konu anlatımını dinle</button><button type="button" class="d i" data-bas hidden>■ Bitir</button><label>Hız <select><option value=".8">Yavaş</option><option value="1" selected>Normal</option><option value="1.25">Hızlı</option></select></label><span role="status"></span></div>' +
      '<div class="anlat">' + k.anlat.map(function (p) { return '<p data-oku="' + kac(p) + '">' + metin(p) + "</p>"; }).join("") + "</div>" + (k.sekil ? '<div class="cizim">' + CIZ[k.sekil] + "</div>" : "") + zengin(det, H) +
      "<" + H + ">Çözümlü örnekler</" + H + ">" + k.ornek.concat(det ? det.o : []).map(function (o, i) {
        return '<div class="orn2" data-oku="' + kac("Örnek " + (i + 1) + ". " + o.s + " Çözüm: " + o.a.join(". ") + ". Cevap: " + o.c + ".") + '"><b>' + metin(o.s) + "</b><ol>" + o.a.map(function (a) { return "<li>" + metin(a) + "</li>"; }).join("") + "</ol><div>Cevap: <b>" + metin(o.c) + "</b></div></div>";
      }).join("") + "<" + H + ">Sık yapılan hatalar</" + H + '><div class="hatalar">' + k.hata.concat(det ? det.h : []).map(function (x) { return '<div data-oku="' + kac("Sık yapılan hata: " + x[0] + " Doğrusu: " + x[1]) + '"><p>' + metin(x[0]) + "</p><p>" + metin(x[1]) + "</p></div>"; }).join("") + "</div></div>";
  }

  /* ---------- sayfalar ---------- */
  function yol(l) { return '<nav class="yol" aria-label="Neredesin"><a href="#/">' + BOLUM + "</a>" + l.map(function (x) { return "<span>›</span>" + (x[1] ? '<a href="' + x[1] + '">' + kac(x[0]) + "</a>" : "<span>" + kac(x[0]) + "</span>"); }).join("") + "</nav>"; }
  function veri(ad) { return VERI[ad] || (VERI[ad] = fetch("icerik/" + ad + ".json?v=" + SURUM).then(function (r) { if (!r.ok) throw r; return r.json(); }).catch(function (e) { delete VERI[ad]; throw e; })); }
  function bekle(ad, is) { // sayfa veri gelmeden değiştiyse eski sayfa yenisinin üstüne yazmasın
    var yer = location.hash; el.innerHTML = '<p class="bekle">Yükleniyor…</p>';
    veri(ad).then(function (v) { if (location.hash === yer) is(v); }, function () { if (location.hash === yer) el.innerHTML = '<p class="bekle">Sorular yüklenemedi. İnternetini kontrol edip yeniden dene.</p><div class="dugmeler" style="justify-content:center"><button type="button" class="d" onclick="location.reload()">Yeniden dene</button></div>'; });
  }
  function tam(D) { // lisede konu metinleri ders açılınca gelir
    return !LISE || D.dolu ? Promise.resolve() : Promise.all([veri(D.id), D.det ? veri(D.id + "-detay").catch(function () { return {}; }) : {}]).then(function (v) { v[0].konular.forEach(function (x) { var k = KONU[x.id]; for (var a in x) k[a] = x[a]; k.det = v[1][x.id]; }); D.dolu = true; });
  }
  function testler(k) { return [k.soru ? k.soru.length : k.n].concat(k.ek || EK).map(function (n, t) { var on = k.id + (t ? "-t" + (t + 1) : "") + "-", d = 0, c = 0; for (var i = 0; i < n; i++) { var v = kayit.soru[on + i]; if (v !== undefined) { c++; d += v; } } return { yol: k.id + (t ? "-" + (t + 1) : ""), on: on, n: n, d: d, c: c }; }); }
  function testAdi(t) { return t === 4 ? "Zor test" : "Test " + t; }
  function sekil(q) { return q.g ? '<div class="cizim">' + q.g + "</div>" : ""; } // çizim bizim ürettiğimiz dosyadan gelir, HTML olarak basılır
  function puan(k) { return testler(k).reduce(function (a, t) { return { d: a.d + t.d, n: a.n + t.c, top: a.top + t.n }; }, { d: 0, n: 0, top: 0 }); }
  function konuListe(D) {
    return '<div class="ikili">' + D.konular.map(function (k) { var p = puan(k); return '<a class="satir" href="#/konu/' + k.id + '"><span class="r" aria-hidden="true">' + k.sim + "</span><span><b>" + kac(k.ad) + "</b><small>" + kac(k.ozet) + '</small></span><span class="y">' + (p.n ? p.d + "/" + p.top : "") + "</span></a>"; }).join("") + "</div>";
  }
  function ana(id) {
    if (LISE) return LISE.ana(id);
    if (!id && !kayit.alan) return alanSayfa();
    var AD = alanDers(), D = dersBul(id) || AD.filter(function (d) { return d.id === kayit.ders; })[0] || AD[0], KD = kisalt(D, kayit.alan); if (AD.indexOf(D) < 0) AD = AD.concat(D); if (id && kayit.ders !== D.id) { kayit.ders = D.id; kaydet(); }
    var YN = yanlislar().length;
    el.innerHTML = '<section class="giris"><h1 tabindex="-1">Çözemediğin sorunun konusunu dinle</h1><p>Çıkmış sınavı ÖSYM’nin sitesinde aç, takıldığın sorunun numarasına burada dokun. Konusunu dinle, örneklerini incele, benzerini çöz.</p></section>' +
      '<p class="alanim">' + (kayit.alan ? "Alanın: <b>" + ALAN[kayit.alan].ad + "</b> " : "") + '<a href="#/alan">' + (kayit.alan ? "Değiştir" : "Alanını seç") + "</a></p>" + '<nav class="ders-sec" aria-label="Ders seç">' + AD.map(function (d) { return '<a href="#/ders/' + d.id + '"' + (d === D ? ' aria-current="true"' : "") + ">" + d.ad + "</a>"; }).join("") + "</nav>" + '<div class="ikili">' + planKarti() + (YN ? '<a class="satir" href="#/yanlis"><span class="r" aria-hidden="true">↻</span><span><b>Yanlışlarım</b><small>Yapamadığın soruları yeniden çöz</small></span><span class="y">' + YN + " soru</span></a>" : "") + "</div>" +
      '<section class="giris"><h2>' + KD.ad + ' deneme sınavları</h2><p>Her biri ' + (D.soru && KD.soru || 40) + ' soru, ' + KD.dk + ' dakika. Bitince netini ve hangi konuya dönmen gerektiğini görürsün.' + (KD.not ? "</p><p>" + KD.not : "") + '</p><div class="yillar">' + denemeKartlari(KD) + "</div></section>" +
      (D.id === TAM.id ? '<section class="giris"><h2>YDT tam denemeler</h2><p>Gerçek sınav gibi 80 soru, 120 dakika. Soruları kısa denemelerdekilerden farklıdır. Ara verirsen süre durur.</p><div class="yillar">' + denemeKartlari(TAM) + "</div></section>" : "") +
      '<section class="giris"><h2>Çıkmış sınavlar</h2><div class="yillar">' + YIL.yillar.map(function (y) { return '<a class="yil" href="#/yil/' + y.y + '"><b>' + y.y + "</b><small>" + (y.testler ? y.testler.filter(alanTest).length + " test eşleşti" : "ÖSYM kitapçığı") + "</small></a>"; }).join("") + "</div></section>" +
      '<section class="giris"><h2>' + D.ad + " konuları</h2>" + (D.id === "ayt-mat" ? '<p>AYT’de temel konulardan da soru gelir. Onlar <a href="#/ders/tyt-mat">TYT Matematik</a> bölümünde.</p>' : "") + konuListe(D) + "</section>" + (Object.keys(kayit.hata).length ? '<p><a href="#/hata">⚑ Hatalı bulduğun sorular (' + Object.keys(kayit.hata).length + ")</a></p>" : "");
  }
  function alanKartlari() { return '<div class="ikili">' + Object.keys(ALAN).map(function (a) { return '<button type="button" class="satir" data-alan="' + a + '"' + (kayit.alan === a ? ' aria-current="true"' : "") + '><span class="r" aria-hidden="true">' + { say: "🔬", ea: "⚖️", soz: "📜", dil: "🗣️", hepsi: "📚" }[a] + "</span><span><b>" + ALAN[a].ad + "</b><small>" + ALAN[a].ac + '</small></span><span class="y">' + (kayit.alan === a ? "✓" : "") + "</span></button>"; }).join("") + "</div>"; }
  function alanSayfa() { // alan seçilince yalnız o alanın dersleri görünür; kayıtlar silinmez
    el.innerHTML = '<section class="giris"><h1 tabindex="-1">Hangi alana hazırlanıyorsun?</h1><p>Yalnız sana gereken dersler gelsin. TYT her alanda var. Seçimini istediğin zaman değiştirebilirsin.</p>' + alanKartlari() + "</section>";
    el.onclick = function (e) { var b = e.target.closest("[data-alan]"); if (b) { kayit.alan = b.dataset.alan; kaydet(); if (location.hash === "#/alan") location.hash = "#/"; else git(); } };
  }
  function yil(y) {
    var Y = YIL.yillar.filter(function (x) { return x.y === +y; })[0]; if (!Y) return ana();
    var TL = Y.testler.filter(alanTest), dil = alanDers().indexOf(dersBul("ydt-ing")) >= 0, dis = function (u, a, c) { return '<a class="d ' + c + '" href="' + u + '" target="_blank" rel="noopener">' + a + " ↗</a>"; };
    el.innerHTML = yol([[Y.y + " YKS", ""]]) + '<section class="giris"><h1 tabindex="-1">' + Y.y + ' YKS</h1><p>Kitapçıklar ÖSYM’nin sitesinde, yeni sekmede açılır. Cevap anahtarı kitapçığın sonundadır.</p><div class="dugmeler">' + ["tyt", "ayt"].map(function (a) { return TL.some(function (T) { return T.kitap === a; }) ? dis(Y[a], a.toUpperCase() + " kitapçığı", "") : ""; }).join("") + (dil ? dis("https://dokuman.osym.gov.tr/pdfdokuman/" + YDT[Y.y], "YDT İngilizce kitapçığı", "") : "") + dis(Y.sayfa, "Bütün kitapçıklar", "i") + "</div>" + (dil ? "<p>YDT’de soruları tek tek konularla eşleştirmedik. Takıldığın sorunun türüne göre <a href=\"#/ders/ydt-ing\">YDT İngilizce</a> konularından çalış.</p>" : "") + "</section>" +
      TL.map(function (T, t) { return '<section class="kart" data-t="' + t + '"><h2>' + kac(T.ad) + ': hangi soruda takıldın?</h2><p>Konuları biz eşleştirdik; bir soru birden çok konuya dokunabilir.</p><div class="dugmeler">' + dis(Y[T.kitap] + "#page=" + T.sayfa, "Bu testi kitapçıkta aç", "i") + '</div><div class="nolar">' + T.konu.map(function (_, i) { return '<button type="button" data-no="' + i + '"></button>'; }).join("") + '</div><div data-kutu aria-live="polite"></div></section>'; }).join("");
    var KUTU = TL.map(function (T, t) {
      var s = el.querySelector('[data-t="' + t + '"]'), anah = Y.y + "-" + T.ders + (/-2$|almayan/.test(T.ad) ? "-2" : ""), C = kayit.cikmis[anah] = kayit.cikmis[anah] || {}, sec = -1, ilk = T.ilk || 1; // kimya fen testinin 15., biyoloji 28. sorusundan başlar
      function boya() { s.querySelectorAll("[data-no]").forEach(function (b, i) { var v = C[i + 1], k = KONU[T.konu[i]]; b.className = v === 1 ? "iyi" : v === 0 ? "kotu" : ""; b.textContent = ilk + i + (v === 1 ? " ✓" : v === 0 ? " ✗" : ""); b.setAttribute("aria-pressed", i === sec); b.setAttribute("aria-label", "Soru " + (ilk + i) + ", " + (k ? k.ad : "konu dışı") + (v === 1 ? ", yaptım" : v === 0 ? ", yapamadım" : "")); }); }
      boya();
      return {
        ac: function (i) {
          sesDur(); sec = i; boya(); var k = KONU[T.konu[i]];
          s.querySelector("[data-kutu]").innerHTML = '<div style="display:grid;gap:12px"><h3>Soru ' + (ilk + i) + " · " + (k ? kac(k.ad) : T.dis || "Elips ve vektör") + "</h3>" + (k ? '<div class="dugmeler"><button type="button" class="d" data-yap="0">Çözemedim, konuyu aç</button><button type="button" class="d i" data-yap="1">Çözdüm</button><a class="d i" href="#/test/' + k.id + '">Benzer soru çöz</a></div><div data-anlat></div>' : "<p>" + (T.dis ? "Bu soru, buradaki AYT konularının dışında kalıyor." : "2018’den sonraki AYT’lerde bu konudan soru çıkmadı.") + " Bu soruyu atlayabilirsin.</p>") + "</div>";
        },
        yap: function (v) {
          sesDur(); C[sec + 1] = v; kaydet(); boya();
          s.querySelector("[data-anlat]").innerHTML = v ? '<p class="sonuc i">İşaretlendi. Sıradaki soruya geçebilirsin.</p>' : anlatim(KONU[T.konu[sec]], "h3");
        }
      };
    });
    el.onclick = function (e) {
      var s = e.target.closest("[data-t]"), b = e.target.closest("[data-no]"), y = e.target.closest("[data-yap]");
      if (b) KUTU[+s.dataset.t].ac(+b.dataset.no); else if (y) KUTU[+s.dataset.t].yap(+y.dataset.yap);
    };
  }
  function konu(id) {
    var k = KONU[id]; if (!k) return ana();
    el.innerHTML = yol([[k.ders.ad, "#/ders/" + k.ders.id], [k.ad, ""]]) + '<h1 tabindex="-1">' + k.sim + " " + kac(k.ad) + '</h1><section class="kart">' + anlatim(k) + '</section><section class="giris"><h2>Bu konunun testleri</h2><div class="ikili">' + testler(k).map(function (t, i) { return '<a class="satir" href="#/test/' + t.yol + '"><span class="r" aria-hidden="true">' + (i + 1) + "</span><span><b>" + testAdi(i + 1) + "</b><small>" + t.n + ' soru</small></span><span class="y">' + (t.c ? t.d + "/" + t.n : "") + "</span></a>"; }).join("") + "</div></section>" + (LISE ? LISE.konuAlti(k) : "");
  }
  function siraYap(q) { // sayısal şıklar küçükten büyüğe, ötekiler her soruda aynı kalan karışık sırada
    var deger = function (s) {
      var u = /^(−?)(?:(\d[\d ]*(?:,\d+)?) · )?10([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)$/.exec(s); // 1,8 · 10⁻⁵
      if (u) return (u[1] ? -1 : 1) * (u[2] ? +u[2].replace(/ /g, "").replace(",", ".") : 1) * Math.pow(10, +u[3].split("").map(function (c) { return c === "⁻" ? "-" : US[c]; }).join("")); s = s.replace(/^\+(?=\d)/, "");
      var m = /^(−?)(?:\{(\d*)(π?)\/(\d+)\}|(\d[\d ]*(?:,\d+)?)?(π?)(?:√(\d+))?)$/.exec(s); if (!m || !s) return NaN;
      return (m[1] ? -1 : 1) * (m[4] ? (m[2] || 1) / m[4] * (m[3] ? Math.PI : 1) : (m[5] ? +m[5].replace(/ /g, "").replace(",", ".") : 1) * (m[6] ? Math.PI : 1) * (m[7] ? Math.sqrt(m[7]) : 1));
    };
    var l = q.sec.map(function (s, i) { var c = 7; for (var j = 0; j < (s + q.s).length; j++) c = (c * 31 + (s + q.s).charCodeAt(j)) % 1000003; return { s: s, i: i, v: deger(s), c: c }; });
    var oncul = l.every(function (x) { return /^(Yalnız I{1,3}|I{1,3}(, I{1,3})? ve I{1,3})$/.test(x.s); });
    if (q.sec[0] === "✔ Doğru" || q.sec[0] === "✘ Yanlış") return l.sort(function (a, b) { return (b.s[0] === "✔") - (a.s[0] === "✔"); });
    var ROM = ["I", "II", "III", "IV", "V", "VI"]; if (l.every(function (x) { return ROM.indexOf(x.s) >= 0; })) return l.sort(function (a, b) { return ROM.indexOf(a.s) - ROM.indexOf(b.s); });
    if (oncul) return l.sort(function (a, b) { var o = ["Yalnız I", "Yalnız II", "Yalnız III", "I ve II", "I ve III", "II ve III", "I, II ve III"]; return o.indexOf(a.s) - o.indexOf(b.s); });
    var sayisal = l.every(function (x) { return !isNaN(x.v); });
    return l.sort(function (a, b) { return sayisal ? a.v - b.v : a.c - b.c; });
  }
  function test(yolu) {
    var m = /^(.+?)(?:-([234]))?$/.exec(yolu), id = m[1], T = +(m[2] || 1), k = KONU[id]; if (!k || T > testler(k).length) return ana();
    if (T > 1) return bekle(k.ders.id + "-ek", function (E) { testAc(k, T, E[id][T - 2]); });
    testAc(k, 1, k.soru);
  }
  /* lise: her açılışta değişen on soru; kayda ve yanlışlara girmez */
  function uretKonu(k, E) { var d = k.det || { d: [], o: [], h: [] }, T = k.soru.concat.apply(k.soru, E[k.id]); return { sorular: T.map(function (q) { return { s: q.s, sec: q.sec, d: 0, a: q.c, r: q.sekil }; }), hatalar: k.hata.concat(d.h).map(function (x) { return { yanlis: x[0], dogru: x[1] }; }), ornekler: k.ornek.concat(d.o).map(function (o) { return { soru: o.s, adimlar: o.a, sonuc: o.c }; }), anlatim: d.d.map(function (p) { return { t: "p", m: p }; }) }; }
  function uretilen(tur, id) {
    var k = KONU[id]; if (!LISE || !k) return ana();
    bekle(k.ders.id + "-ek", function (E) {
      var L = k.ders.konular, no = L.indexOf(k), AD = tur === "cesit" ? "Farklı türde sorular" : "Yeni sorular", U = (window.URETEC || {})[id], l = [], g = {}, i = 0, q;
      if (tur === "cesit") l = window.CESIT.uret(uretKonu(k, E), L.slice(Math.max(0, no - 2), no + 3).filter(function (x) { return x !== k; }).map(function (x) { return uretKonu(x, E); }), U ? 6 : 10).concat(U ? window.YENI.uret(uretKonu(k, E), 4, 5) : []);
      else if (U) for (; l.length < 10 && i < 200; i++) { q = U(); if (!g[q.s]) { g[q.s] = 1; l.push(q); } }
      else l = window.YENI.uret(uretKonu(k, E), 10, 5);
      var S = l.map(function (q) { return { q: { s: q.s, sec: [q.sec[q.d]].concat(q.sec.filter(function (x, j) { return j !== q.d; })), c: q.a, koyu: 1 }, k: k }; });
      coz({ yol: [[k.ad, "#/konu/" + id], [AD, ""]], soru: S, yaz: function () {}, bitti: function (dogru) {
        el.innerHTML = yol([[k.ad, "#/konu/" + id], ["Sonuç", ""]]) + '<section class="kart"><h1 tabindex="-1">' + dogru + " / " + S.length + " doğru</h1><p>Her açışta sorular yenilenir.</p>" + '<div class="dugmeler"><button type="button" class="d" data-yine>On yeni soru daha</button><a class="d i" href="#/konu/' + id + '">Konuya dön</a></div></section>';
        el.onclick = function (e) { if (e.target.closest("[data-yine]")) uretilen(tur, id); };
      } });
    });
  }
  function testAc(k, T, SORU) {
    var id = k.id, on = testler(k)[T - 1].on, yer = function (i) { return "test/" + id + (T > 1 ? "-" + T : "") + "/" + (i + 1); };
    coz({
      yol: [[k.ad, "#/konu/" + id], [testAdi(T), ""]], soru: SORU.map(function (q, i) { return { q: q, k: k, yer: yer(i) }; }),
      yaz: function (i, iyi) { kayit.soru[on + i] = iyi ? 1 : 0; delete kayit.tekrar[yer(i)]; },
      bitti: function (dogru) {
        var n = SORU.length, y = dogru === n ? "Hepsi doğru. Bu test tamam." : dogru >= n * 2 / 3 ? "İyi gidiyorsun. Yanlışlarının çözümüne bir daha bak." : "Konuyu bir kez daha dinle, sonra yeniden dene.";
        el.innerHTML = yol([[k.ad, "#/konu/" + id], ["Sonuç", ""]]) + '<section class="kart"><h1 tabindex="-1">' + dogru + " / " + n + " doğru</h1><p>" + y + '</p><div class="dugmeler"><button type="button" class="d" data-yine>Yeniden çöz</button>' + (T < testler(k).length ? '<a class="d" href="#/test/' + id + "-" + (T + 1) + '">Sıradaki test</a>' : "") + (dogru < n ? '<a class="d i" href="#/yanlis/' + id + '">Yanlışlarını çöz</a>' : "") + '<a class="d i" href="#/konu/' + id + '">Konuya dön</a><a class="d i" href="#/">Bütün konular</a></div></section>';
        el.onclick = function (e) { if (e.target.closest("[data-yine]")) testAc(k, T, SORU); };
      }
    });
  }
  function coz(o) { // o.soru: [{q, k, yer}]; her cevapta o.yaz(sıra, doğru mu), sonda o.bitti(doğru sayısı)
    var no = 0, dogru = 0, SORU = o.soru;
    function goster() {
      sesDur(); var q = SORU[no].q, k = SORU[no].k, s = siraYap(q), bitti = false;
      el.innerHTML = yol(o.yol) + '<section class="kart"><h1 tabindex="-1" style="font-size:22px">Soru ' + (no + 1) + " / " + SORU.length + '</h1><p class="soru">' + (q.koyu ? koyu : metin)(q.s) + "</p>" + sekil(q) + '<div class="siklar">' + s.map(function (x, i) { return '<button type="button" data-sik="' + i + '"><b>' + HARF[i] + ")</b><span>" + metin(x.s) + "</span></button>"; }).join("") + '</div><div class="dugmeler" id="alt"><button type="button" class="d i" data-bos>Çözemedim</button></div><div id="sonuc" aria-live="polite" style="display:grid;gap:14px"></div><div id="ders"></div></section>';
      el.onclick = function (e) {
        var b = e.target.closest("[data-sik],[data-bos]");
        if (b && !bitti) {
          bitti = true; var i = b.hasAttribute("data-bos") ? -1 : +b.dataset.sik, iyi = i >= 0 && s[i].i === 0, son = no === SORU.length - 1;
          o.yaz(no, iyi); kaydet(); if (iyi) dogru++;
          el.querySelectorAll("[data-sik]").forEach(function (x, j) { x.disabled = true; if (s[j].i === 0) x.classList.add("dogru"); else if (j === i) x.classList.add("yanlis"); });
          var d = s.map(function (x) { return x.i; }).indexOf(0);
          sor("#sonuc").innerHTML = '<p class="sonuc ' + (iyi ? "i" : "k") + '">' + (iyi ? "Doğru!" : (i < 0 ? "Sorun değil." : "Bu kez olmadı.") + " Doğru cevap " + HARF[d] + ".") + '</p><div class="ipucu"><b>Çözüm:</b> ' + metin(q.c) + "</div>" + (SORU[no].yer ? hataDugme(SORU[no].yer) : "");
          sor("#alt").innerHTML = (iyi ? "" : '<button type="button" class="d" data-ders>🔊 Bu konuyu dinle</button>') + '<button type="button" class="d' + (iyi ? "" : " i") + '" data-son>' + (son ? "Sonucu gör" : "Sıradaki soru") + "</button>" + (iyi ? '<button type="button" class="d i" data-ders>Konuyu dinle</button>' : "");
          return;
        }
        if (e.target.closest("[data-ders]")) { e.target.closest("[data-ders]").remove(); sor("#ders").innerHTML = "<h2>" + kac(k.ad) + "</h2>" + anlatim(k, "h3"); return dinle(sor("#ders .calar")); }
        if (e.target.closest("[data-son]")) { no++; if (no < SORU.length) goster(); else bitir(); }
      };
      basla();
    }
    function bitir() {
      sesDur(); el.onclick = null; o.bitti(dogru);
      basla();
    }
    goster();
  }

  /* ---------- Yanlışlarım: testte yapılamayan, biten denemede yanlış işaretlenen sorular; burada doğru çözülünce listeden çıkar ---------- */
  function yanlislar() { // [{yer, ders}]; kaynak test ve deneme kayıtlarıdır, kayit.tekrar yalnız burada doğru çözülenleri tutar
    var L = [], ekle = function (yer, D) { if (D && !kayit.tekrar[yer]) L.push({ yer: yer, ders: D }); };
    Object.keys(kayit.soru).forEach(function (a) { var m = /^(.+?)(?:-t([234]))?-(\d+)$/.exec(a); if (m && kayit.soru[a] === 0 && KONU[m[1]]) ekle("test/" + m[1] + (m[2] ? "-" + m[2] : "") + "/" + (+m[3] + 1), KONU[m[1]].ders); });
    Object.keys(kayit.deneme).forEach(function (a) { var d = kayit.deneme[a], m = /^([a-z]+-)?\d+$/.exec(a); if (m && d.bitti) Object.keys(d.c).forEach(function (i) { if (d.c[i] > 0) ekle("deneme/" + a + "/" + (+i + 1), dersBul((onDers(m[1]) || {}).id)); }); });
    return L;
  }
  function yanlis(id) { // boş: dersler; ders kimliği: o dersin konuları; konu kimliği: o konunun yanlışları çözülür
    var k = KONU[id], D = k ? k.ders : DERSLER.filter(function (d) { return d.id === id; })[0], L = yanlislar(), yer = location.hash;
    if (!D) {
      el.innerHTML = yol([["Yanlışlarım", ""]]) + '<section class="giris"><h1 tabindex="-1">Yanlışlarım</h1><p>' + (L.length ? "Testte yapamadığın ve bitirdiğin denemelerde yanlış işaretlediğin sorular burada toplanır. Doğru çözdüğün soru listeden çıkar." : "Şu an listende soru yok. Testte yapamadığın ve bitirdiğin denemelerde yanlış işaretlediğin sorular burada toplanır.") + '</p><div class="ikili">' + DERSLER.map(function (d) { var n = L.filter(function (x) { return x.ders === d; }).length; return n ? '<a class="satir" href="#/yanlis/' + d.id + '"><span class="r" aria-hidden="true">↻</span><span><b>' + d.ad + '</b><small>Konu konu ya da karışık çöz</small></span><span class="y">' + n + " soru</span></a>" : ""; }).join("") + "</div></section>";
      return basla();
    }
    L = L.filter(function (x) { return x.ders === D; }); el.innerHTML = '<p class="bekle">Yükleniyor…</p>';
    Promise.all(L.map(function (x) { return hataSoru(x.yer); })).then(function (S) {
      if (location.hash !== yer) return;
      var A = L.map(function (x, i) { return S[i] && { q: S[i].q, k: S[i].q.k ? KONU[S[i].q.k] : KONU[x.yer.split("/")[1].replace(/-[234]$/, "")], yer: x.yer }; }).filter(function (x) { return x && x.k; });
      if (k) return yanlisCoz(D, k, A.filter(function (x) { return x.k === k; }));
      var G = {}; A.forEach(function (x) { G[x.k.id] = (G[x.k.id] || 0) + 1; });
      var K = Object.keys(G).sort(function (a, b) { return G[b] - G[a]; });
      el.innerHTML = yol([["Yanlışlarım", "#/yanlis"], [D.ad, ""]]) + '<section class="giris"><h1 tabindex="-1">' + D.ad + " yanlışların</h1><p>" + (A.length ? A.length + " soru var. En çok yanlış yaptığın konu en üstte." : "Bu derste bekleyen yanlışın yok.") + "</p>" + (A.length ? '<div class="dugmeler"><button type="button" class="d" data-karisik>' + (A.length > 10 ? "Karışık 10 soru çöz" : "Hepsini karışık çöz") + "</button></div>" : "") + '<div class="ikili">' + K.map(function (a) { return '<a class="satir" href="#/yanlis/' + a + '"><span class="r" aria-hidden="true">' + KONU[a].sim + "</span><span><b>" + kac(KONU[a].ad) + '</b><small>Bu konudaki yanlışlarını çöz</small></span><span class="y">' + G[a] + " soru</span></a>"; }).join("") + "</div></section>";
      el.onclick = function (e) { if (e.target.closest("[data-karisik]")) yanlisCoz(D, null, A); };
      basla();
    }, function () { if (location.hash === yer) el.innerHTML = '<p class="bekle">Sorular yüklenemedi. İnternetini kontrol edip yeniden dene.</p>'; });
  }
  function yanlisCoz(D, k, A) {
    if (!A.length) { el.innerHTML = yol([["Yanlışlarım", "#/yanlis"], [D.ad, "#/yanlis/" + D.id], [k.ad, ""]]) + '<section class="kart"><h1 tabindex="-1">Bu konuda bekleyen yanlışın yok</h1><div class="dugmeler"><a class="d" href="#/konu/' + k.id + '">Konuyu aç</a><a class="d i" href="#/yanlis">Yanlışlarım</a></div></section>'; return basla(); }
    A = A.slice(); for (var i = A.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), g = A[i]; A[i] = A[j]; A[j] = g; }
    var S = A.slice(0, 10), kalan = A.length - S.length, Y = [["Yanlışlarım", "#/yanlis"], [D.ad, "#/yanlis/" + D.id], [k ? k.ad : "Karışık", ""]];
    coz({
      yol: Y, soru: S, yaz: function (i, iyi) { if (iyi) kayit.tekrar[S[i].yer] = 1; },
      bitti: function (dogru) {
        var n = S.length - dogru + kalan;
        el.innerHTML = yol(Y) + '<section class="kart"><h1 tabindex="-1">' + dogru + " / " + S.length + " doğru</h1><p>" + (dogru ? dogru + " soru listenden çıktı. " : "") + (n ? (k ? "Bu konuda " : "Bu derste ") + n + " soru kaldı." : k ? "Bu konudaki yanlışların bitti." : "Bu dersteki yanlışların bitti.") + '</p><div class="dugmeler">' + (n ? '<button type="button" class="d" data-yine>Kalanları çöz</button>' : "") + '<a class="d i" href="#/yanlis/' + D.id + '">' + D.ad + ' yanlışların</a><a class="d i" href="#/">Ana sayfa</a></div></section>';
        el.onclick = function (e) { if (e.target.closest("[data-yine]")) yanlisCoz(D, k, A.filter(function (x) { return !kayit.tekrar[x.yer]; })); };
      }
    });
  }

  /* ---------- çalışma planı: bir kez kurulur ve saklanır; yeniden kurulunca yalnız bitmeyenler kalan haftalara dağıtılır ---------- */
  var SINAV = "2027-06-19", AY = "Ocak Şubat Mart Nisan Mayıs Haziran Temmuz Ağustos Eylül Ekim Kasım Aralık".split(" "); // TYT günü, ÖSYM duyurusu: 2027-YKS 19-20 Haziran
  function gunOku(s) { var p = String(s).split("-"); return new Date(+p[0], p[1] - 1, +p[2], 12); }
  function gunKod(d) { return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  function gunFark(a, b) { return Math.round((gunOku(b) - gunOku(a)) / 864e5); }
  function gunEkle(s, n) { var d = gunOku(s); d.setDate(d.getDate() + n); return gunKod(d); }
  function gunYaz(s, kisa) { var d = gunOku(s); return d.getDate() + (kisa ? "" : " " + AY[d.getMonth()]); }
  function konuTamam(k) { var p = puan(k); return p.n === p.top; }
  function konuBitti(k) { return !!((kayit.plan || {}).ok || {})[k.id] || konuTamam(k); }
  function otKod(a) { return a.split("-"); } // "TYT-3" -> ["TYT", "3"]
  function otDers(a, P) { if (otKod(a)[0] === "TAM") return P.ders.indexOf(TAM.id) >= 0 && +otKod(a)[1] <= TAM.n ? [TAM] : []; return DERSLER.filter(function (d) { return d.id.slice(0, 3) === otKod(a)[0].toLowerCase() && P.ders.indexOf(d.id) >= 0; }).map(function (d) { return kisalt(d, P.alan); }); }
  function otBitti(a, P) { return otDers(a, P).every(function (d) { var x = kayit.deneme[d.on + otKod(a)[1]]; return x && x.bitti; }); }
  function planKur(bas, sinav, dersler, ok) {
    var W = Math.max(1, Math.ceil(gunFark(bas, sinav) / 7)), tekrar = W >= 16 ? 4 : W >= 8 ? 2 : W >= 4 ? 1 : 0, C = W - tekrar, P = { bas: bas, sinav: sinav, ders: dersler, alan: kayit.alan, ok: ok, hafta: [], tekrar: tekrar };
    for (var i = 0; i < W; i++) P.hafta.push({ k: [], d: [] });
    var D = DERSLER.filter(function (d) { return dersler.indexOf(d.id) >= 0; }), iki = D.some(function (d) { return /^tyt/.test(d.id); }) && D.some(function (d) { return !/^tyt/.test(d.id); });
    D.forEach(function (d, s) { // her dersin başlangıcı biraz kaydırılır ki yük aynı haftaya yığılmasın; ikisi birden çalışılıyorsa TYT konuları önde başlar, AYT sona kadar sürer
      var tyt = /^tyt/.test(d.id), a = iki && !tyt ? C * .2 : 0, b = iki && tyt ? C * .7 : C, L = d.konular.filter(function (k) { return !ok[k.id] && !konuTamam(k); });
      L.forEach(function (k, j) { P.hafta[Math.min(C - 1, Math.floor(a + (b - a) * (j + (.25 + s * .618) % 1) / L.length))].k.push(k.id); });
    });
    ["TYT", "AYT", "YDT", "TAM"].forEach(function (t) { // denemeler sınava yaklaştıkça sıklaşır; son hafta yeni deneme yok
      var L = [], son = W > 3 ? W - 1 : W, a = Math.min(son - 1, t === "TYT" ? 1 : Math.round(W * (t === "TAM" ? .5 : .25))); if (a < 0) a = 0;
      for (var n = 1; n <= DENEME; n++) { var x = t + "-" + n; if (otDers(x, P).length && !otBitti(x, P)) L.push(x); }
      L.forEach(function (x, j) { P.hafta[Math.min(son - 1, Math.floor(a + (son - a) * Math.pow((j + .5) / L.length, 1 / 1.6)))].d.push(x); });
    });
    return P;
  }
  function planHafta(P) { return Math.floor(gunFark(P.bas, gunKod(new Date())) / 7); }
  function planSay(P, i) { var H = P.hafta[i], K = H.k.filter(function (a) { return KONU[a]; }); return { n: K.length + H.d.length, d: K.filter(function (a) { return konuBitti(KONU[a]); }).length + H.d.filter(function (a) { return otBitti(a, P); }).length }; }
  function planKarti() {
    var P = kayit.plan, y = "", s = "Sınava kalan haftalara göre plan kur";
    if (P) { var i = planHafta(P), x = P.hafta[i] && planSay(P, i); s = gunKod(new Date()) > P.sinav ? "Sınav günü geçti" : "Bu haftanın konuları ve denemeleri"; y = x && x.n ? x.d + "/" + x.n : ""; }
    return '<a class="satir" href="#/plan"><span class="r" aria-hidden="true">🗓️</span><span><b>Çalışma planım</b><small>' + s + '</small></span><span class="y">' + y + "</span></a>";
  }
  function planForm() {
    if (!kayit.alan) return alanSayfa();
    var P = kayit.plan, bugun = gunKod(new Date()), ok = (P || {}).ok || {}, bit = 0; DERSLER.forEach(function (d) { d.konular.forEach(function (k) { if (konuBitti(k)) bit++; }); });
    var gun = P && P.sinav > bugun ? P.sinav : SINAV > bugun ? SINAV : "";
    el.innerHTML = yol([["Çalışma planım", P ? "#/plan" : ""]].concat(P ? [["Yeniden kur", ""]] : [])) + '<section class="kart plan-f"><h1 tabindex="-1">' + (P ? "Planı yeniden kur" : "Çalışma planını kur") + "</h1><p>Konular ve denemeler bugünden sınava kadar haftalara bölünür. Son haftalar tekrara kalır." + (bit ? " Bitirdiğin " + bit + " konu plana alınmaz." : "") + '</p><label>Sınav günü (TYT)<input type="date" value="' + gun + '" min="' + gunEkle(bugun, 1) + '"></label>' + (gun === SINAV ? "<p>2027 YKS 19 ve 20 Haziran’da. Tarihi ÖSYM duyurdu.</p>" : "") +
      "<fieldset><legend>Çalışacağın dersler (" + ALAN[kayit.alan].ad + ")</legend>" + DERSLER.filter(function (d) { return alanDers().indexOf(d) >= 0 || P && P.alan === kayit.alan && P.ders.indexOf(d.id) >= 0; }).map(function (d) { return '<label><input type="checkbox" value="' + d.id + '"' + (!P || P.alan !== kayit.alan || P.ders.indexOf(d.id) >= 0 ? " checked" : "") + "> " + d.ad + "</label>"; }).join("") + '</fieldset><p><a href="#/alan">Alanını değiştir</a></p><p class="sonuc k" id="plan-uyari" aria-live="polite"></p><div class="dugmeler"><button type="button" class="d" data-kur>Planı kur</button>' + (P ? '<button type="button" class="d i" data-plan-vaz>Vazgeç</button>' : "") + "</div></section>";
    el.onclick = function (e) {
      if (e.target.closest("[data-plan-vaz]")) return planSayfa();
      if (!e.target.closest("[data-kur]")) return;
      var g = sor('input[type="date"]').value, L = [].map.call(el.querySelectorAll("fieldset input:checked"), function (x) { return x.value; }), n = g ? gunFark(bugun, g) : 0;
      if (!(n > 0 && n <= 800)) { sor("#plan-uyari").textContent = "Bugünden sonraki bir sınav günü seç."; return; }
      if (!L.length) { sor("#plan-uyari").textContent = "En az bir ders seç."; return; }
      kayit.plan = planKur(bugun, g, L, ok); kaydet(); planSayfa();
    };
    basla();
  }
  function planSayfa() {
    var P = kayit.plan; if (!P) return planForm();
    var simdi = planHafta(P), W = P.hafta.length, kalan = gunFark(gunKod(new Date()), P.sinav), SAY = {}, acik = {};
    YIL.yillar.forEach(function (y) { (y.testler || []).forEach(function (T) { T.konu.forEach(function (k) { SAY[k] = (SAY[k] || 0) + 1; }); }); });
    function konuSatir(a) {
      var k = KONU[a]; if (!k) return ""; var p = puan(k), t = konuTamam(k), b = konuBitti(k);
      return '<div class="is' + (b ? " bitti" : "") + '"><input type="checkbox" data-ok="' + a + '" aria-label="' + kac(k.ad) + ' bitti"' + (b ? " checked" : "") + (t ? " disabled" : "") + '><a href="#/konu/' + a + '"><b>' + kac(k.ad) + "</b><small>" + k.ders.ad + (SAY[a] ? " · 9 sınavda " + SAY[a] + " soru" : "") + '</small></a><span class="y">' + p.n + "/" + p.top + "</span></div>";
    }
    function otSatir(a) {
      var L = otDers(a, P), b = otBitti(a, P), dk = L.reduce(function (s, d) { return s + d.dk; }, 0);
      return '<div class="is' + (b ? " bitti" : "") + '"><span aria-hidden="true">' + (b ? "✓" : "⏱") + "</span><div><b>" + (otKod(a)[0] === "TAM" ? "YDT tam" : otKod(a)[0]) + " denemesi " + otKod(a)[1] + "</b><small>" + dk + ' dakika</small><div class="otl">' + L.map(function (d) { var x = kayit.deneme[d.on + otKod(a)[1]]; return '<a href="#/deneme/' + d.on + otKod(a)[1] + '">' + d.ad.slice(4) + (x && x.bitti ? " ✓" : "") + "</a>"; }).join("") + "</div></div></div>";
    }
    function haftaIc(i) { var H = P.hafta[i]; return (i >= W - P.tekrar ? "<p>Tekrar haftası: yeni konu yok. Yanlışlarını çöz, zayıf konularını yeniden dinle." + (i === W - 1 ? " Son günlerde dinlenmeye de yer ayır." : "") + "</p>" : "") + H.k.map(konuSatir).join("") + H.d.map(otSatir).join("") + (H.k.length + H.d.length ? "" : P.tekrar && i >= W - P.tekrar ? "" : "<p>Bu hafta yeni konu ya da deneme yok. Yanlışlarını çöz.</p>"); }
    function aralik(i) { var a = gunEkle(P.bas, i * 7), b = gunEkle(P.bas, i * 7 + 6); if (b > P.sinav) b = P.sinav; return gunYaz(a, a.slice(0, 7) === b.slice(0, 7)) + "–" + gunYaz(b); }
    function ciz() {
      var geri = { k: [], d: [] }, gecti = kalan < 0, TK = P.hafta.reduce(function (s, H) { return s + H.k.length; }, 0), enc = Math.max.apply(null, P.hafta.map(function (H) { return H.k.length; })), YN = yanlislar().length, T = { n: 0, d: 0 };
      P.hafta.forEach(function (H, i) { var x = planSay(P, i); T.n += x.n; T.d += x.d; if (i < simdi) { H.k.forEach(function (a) { if (KONU[a] && !konuBitti(KONU[a])) geri.k.push(a); }); H.d.forEach(function (a) { if (!otBitti(a, P)) geri.d.push(a); }); } });
      var gn = geri.k.length + geri.d.length;
      el.innerHTML = yol([["Çalışma planım", ""]]) + '<section class="giris"><h1 tabindex="-1">' + (gecti ? "Sınav günü geçti" : kalan ? "Sınava " + kalan + " gün var" : "Sınav bugün, başarılar") + "</h1><p>Konu ve denemelerden bitenler: " + T.d + " / " + T.n + "." + (!gecti && enc > 12 ? " Bazı haftalara " + enc + " konu düşüyor. Ağır gelirse planı daha az dersle yeniden kur." : "") + '</p><div class="cubuk"><i style="width:' + (T.n ? Math.round(100 * T.d / T.n) : 100) + '%"></i></div></section>' +
        (!gecti && P.hafta[simdi] ? '<section class="kart"><h2>Bu hafta (' + aralik(simdi) + ")</h2>" + haftaIc(simdi) + (YN ? '<a class="d i" href="#/yanlis">Yanlışlarını çöz (' + YN + " soru)</a>" : "") + "</section>" : "") +
        (!gecti && gn ? '<section class="kart"><details data-h="g"' + (acik.g ? " open" : "") + "><summary>Önceki haftalardan kalan: " + gn + "</summary>" + geri.k.map(konuSatir).join("") + geri.d.map(otSatir).join("") + "</details><p>Çok birikirse planı yeniden kur; kalanlar önündeki haftalara dağılır.</p></section>" : "") +
        '<section class="giris"><h2>Bütün haftalar</h2>' + P.hafta.map(function (H, i) { var x = planSay(P, i); return '<details class="kart" data-h="' + i + '"' + (acik[i] ? " open" : "") + "><summary>" + (i + 1) + ". hafta, " + aralik(i) + (i === simdi && !gecti ? " (bu hafta)" : "") + ' <span class="y">' + (x.n ? x.d + "/" + x.n : "Tekrar") + "</span></summary>" + haftaIc(i) + "</details>"; }).join("") + "</section>" +
        '<section class="giris"><p>Kutuyu işaretlersen konu bitti sayılır. Bir konunun bütün sorularını çözünce kutu kendiliğinden dolar. Plan yalnız bu cihazda durur.</p><div class="dugmeler"><button type="button" class="d i" data-yeni>Planı yeniden kur</button></div></section>';
    }
    el.onclick = function (e) {
      var c = e.target.closest("[data-ok]"); if (e.target.closest("[data-yeni]")) return planForm();
      if (!c) return; var id = c.dataset.ok, h = c.closest("[data-h]"); h = h ? h.dataset.h : "";
      if (c.checked) P.ok[id] = 1; else delete P.ok[id]; kaydet();
      el.querySelectorAll("details[data-h]").forEach(function (d) { acik[d.dataset.h] = d.open; });
      var yer = scrollY; ciz(); scrollTo(0, yer); var y = sor((h ? 'details[data-h="' + h + '"] ' : "") + '[data-ok="' + id + '"]'); if (y) y.focus({ preventScroll: true });
    };
    ciz(); basla();
  }

  /* ---------- hatalı soru bildirimi: liste yalnız bu cihazda durur, kullanıcı kendisi kopyalar ya da paylaşır ---------- */
  var NEDEN = ["Cevap yanlış", "Birden çok doğru şık var", "Soru anlaşılmıyor", "Çözüm anlaşılmıyor", "Yazım hatası", "Başka"];
  function hataDugme(yer) { return '<div class="hata-b" data-hata="' + yer + '">' + hataIc(yer) + "</div>"; }
  function hataIc(yer) {
    var h = kayit.hata[yer];
    return h ? '<p><b>⚑ Listene eklendi:</b> ' + kac(NEDEN[h.n]) + '</p><div class="dugmeler"><a class="d i" href="#/hata">Listeyi aç</a><button type="button" class="d i" data-hata-sil>Geri al</button></div>' : '<button type="button" class="d i" data-hata-ac>⚑ Bu soruda hata var</button>';
  }
  function hataForm(yer) { return '<fieldset><legend>Sorun ne?</legend>' + NEDEN.map(function (n, i) { return '<label><input type="radio" name="neden" value="' + i + '"' + (i ? "" : " checked") + "> " + n + "</label>"; }).join("") + '</fieldset><label>Notun (istersen)<textarea rows="3" maxlength="400"></textarea></label><div class="dugmeler"><button type="button" class="d" data-hata-yaz>Listeye ekle</button><button type="button" class="d i" data-hata-vaz>Vazgeç</button></div>'; }
  function hataSoru(yer) { // "test/tturk-2/5" ya da "deneme/sos-2/7" -> sorunun kendisi
    var p = yer.split("/"), i = +p[2] - 1, m, D;
    if (p[0] === "acik") { var ka = KONU[p[1]]; if (!ka) return Promise.resolve(null); return veri(ka.ders.id + "-acik").then(function (E) { var q = (E[ka.id] || [])[i]; return q && { q: { s: q.s, sec: [q.c[q.c.length - 1][0]], c: q.c.map(function (x) { return x[0]; }).join(" ") }, ad: ka.ders.ad + ", " + ka.ad + ", açık uçlu soru " + (i + 1) }; }); }
    if (p[0] === "test") { m = /^(.+?)(?:-([234]))?$/.exec(p[1]); var k = KONU[m[1]], T = +(m[2] || 1); if (!k) return Promise.resolve(null); return tam(k.ders).then(function () { return T > 1 ? veri(k.ders.id + "-ek").then(function (E) { return E[k.id][T - 2][i]; }) : k.soru[i]; }).then(function (q) { return q && { q: q, ad: k.ders.ad + ", " + k.ad + ", " + testAdi(T) + ", soru " + (i + 1) }; }); }
    m = /^([a-z]+-)?(\d+)$/.exec(p[1]); D = m && onDers(m[1]); if (!D) return Promise.resolve(null);
    return veri(D.dosya || D.id + "-deneme").then(function (V) { var q = (V[+m[2] - 1] || [])[i]; return q && { q: q, ad: D.ad + ", Deneme " + m[2] + ", soru " + (i + 1) }; });
  }
  function hatalar() {
    var A = Object.keys(kayit.hata).sort(function (a, b) { return kayit.hata[b].z - kayit.hata[a].z; }), yer = location.hash;
    el.innerHTML = '<p class="bekle">Yükleniyor…</p>';
    Promise.all(A.map(hataSoru)).then(function (S) {
      if (location.hash !== yer) return;
      var L = A.map(function (a, i) { return { y: a, h: kayit.hata[a], s: S[i] }; }).filter(function (x) { return x.s; }), posta = (window.SITE_AYARLARI || {}).eposta;
      el.innerHTML = yol([["Hatalı sorular", ""]]) + '<section class="giris"><h1 tabindex="-1">Hatalı bulduğun sorular</h1><p>' + (L.length ? "Liste yalnız bu cihazda durur, kendiliğinden bize ulaşmaz. Kopyalayıp " + (posta ? "<b>" + kac(posta) + "</b> adresine gönderebilirsin." : "siteyi hazırlayana gönderebilirsin.") : "Listen boş. Bir soruyu çözdükten sonra altındaki “Bu soruda hata var” düğmesine dokun, buraya eklensin.") + "</p>" +
        (L.length ? '<div class="dugmeler"><button type="button" class="d" data-kopya>Listeyi kopyala</button>' + (navigator.share ? '<button type="button" class="d i" data-paylas>Paylaş</button>' : "") + '</div><div id="kopya" aria-live="polite"></div>' : "") + "</section>" +
        L.map(function (x) { var q = x.s.q; return '<section class="kart" data-satir="' + x.y + '"><h2>' + kac(x.s.ad) + "</h2><p><b>⚑ " + kac(NEDEN[x.h.n]) + "</b>" + (x.h.not ? ": " + kac(x.h.not) : "") + '</p><p class="soru">' + metin(q.s) + "</p>" + sekil(q) + "<p>Bizdeki doğru cevap: <b>" + metin(q.sec[0]) + '</b></p><details><summary>Öteki şıklar ve çözüm</summary><ul class="kural">' + q.sec.slice(1).map(function (a) { return "<li>" + metin(a) + "</li>"; }).join("") + "</ul><p>" + metin(q.c) + '</p></details><div class="dugmeler"><button type="button" class="d i" data-hata-cikar>Listeden çıkar</button></div></section>'; }).join("");
      var yazi = "Hatalı sorular (" + L.length + ")\n\n" + L.map(function (x, i) { return (i + 1) + ". " + x.s.ad + " [" + x.y + "]\nSorun: " + NEDEN[x.h.n] + (x.h.not ? ". " + x.h.not : "") + "\nSoru: " + x.s.q.s + "\nBizdeki cevap: " + x.s.q.sec[0]; }).join("\n\n");
      function tamam() { sor("#kopya").innerHTML = '<p class="sonuc i">Kopyalandı. Mesaja ya da e-postaya yapıştırabilirsin.</p>'; }
      function elle() { sor("#kopya").innerHTML = '<label>Kopyalanamadı. Yazıyı seçip kendin kopyala:<textarea rows="8" readonly></textarea></label>'; var a = sor("#kopya textarea"); a.value = yazi; a.focus(); a.select(); try { if (document.execCommand("copy")) tamam(); } catch (x) {} } // pano izni olmayan tarayıcıda eski yöntem
      el.onclick = function (e) {
        var c = e.target.closest("[data-hata-cikar]");
        if (c) { delete kayit.hata[c.closest("[data-satir]").dataset.satir]; kaydet(); hatalar(); }
        else if (e.target.closest("[data-kopya]")) { if (navigator.clipboard) navigator.clipboard.writeText(yazi).then(tamam, elle); else elle(); }
        else if (e.target.closest("[data-paylas]")) navigator.share({ title: "Hatalı sorular", text: yazi }).catch(function (x) { if (x.name !== "AbortError") elle(); });
      };
      basla();
    }, function () { if (location.hash === yer) el.innerHTML = '<p class="bekle">Liste yüklenemedi. İnternetini kontrol edip yeniden dene.</p>'; });
  }

  /* ---------- deneme sınavı: süre yalnız sınav açıkken işler; cevap, kalan süre ve sonuç cihazda saklanır ---------- */
  var saat = 0;
  function saatDur() { clearInterval(saat); saat = 0; }
  function sayiYaz(n) { return String(Math.round(n * 100) / 100).replace(".", ",").replace("-", "−"); }
  function sonucu(d, S) { var o = { d: 0, y: 0, b: 0 }; for (var i = 0; i < (S ? S.length : 40); i++) { var c = d.c[i]; if (c === undefined || c === null) o.b++; else if (c === 0) o.d++; else o.y++; } o.net = o.d - o.y / 4; return o; }
  function sureYaz(s) { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ":" + ("0" + s % 60).slice(-2); }
  function denemeKartlari(D) {
    var h = ""; for (var n = 1; n <= (D.n || DENEME); n++) { var d = kayit.deneme[D.on + n]; h += '<a class="yil" href="#/deneme/' + D.on + n + '"><b>' + n + '</b><small>' + (!d ? "Başlamadın" : d.bitti ? "Net " + sayiYaz(sonucu(d, D.soru ? { length: D.soru } : 0).net) : "Yarım kaldı, " + sureYaz(d.kalan)) + "</small></a>"; } return h;
  }
  function deneme(n) {
    var m = /^([a-z]+-)?(\d+)$/.exec(n), D = m && onDers(m[1]); n = m ? +m[2] : 0; if (!(D && n >= 1 && n <= (D.n || DENEME))) return ana();
    bekle(D.dosya || D.id + "-deneme", function (V) {
      var d = kayit.deneme[D.on + n], S = V[n - 1].slice(0, D.soru || 99);
      if (d && d.bitti) return denemeSonuc(D, n, S);
      el.innerHTML = yol([[D.ad, "#/ders/" + D.id], ["Deneme " + n, ""]]) + '<section class="kart"><h1 tabindex="-1">' + D.ad + " Deneme " + n + '</h1><ul class="kural"><li>' + S.length + ' soru, ' + D.dk + " dakika. Soruların konulara dağılımı " + D.yil + ' göre kuruldu.</li><li>4 yanlış 1 doğruyu götürür. Emin değilsen boş bırak.</li><li>Çözümler sınav bitince açılır.</li><li>Ara verirsen süre durur, kaldığın yerden sürdürürsün.</li>' + (D.soru ? "" : "<li>Denemeler ilerledikçe zorlaşır; sırayla çözmen iyi olur.</li>") + '</ul><div class="dugmeler"><button type="button" class="d" data-bas-sinav>' + (d ? "Devam et (" + sureYaz(d.kalan) + " kaldı)" : "Sınavı başlat") + '</button><a class="d i" href="#/">Vazgeç</a></div></section>';
      el.onclick = function (e) { if (e.target.closest("[data-bas-sinav]")) { if (!d) { kayit.deneme[D.on + n] = { c: {}, kalan: D.dk * 60, no: 0 }; kaydet(); } sinav(D, n, S); } };
      basla();
    });
  }
  function sinav(D, n, S) {
    var d = kayit.deneme[D.on + n], son = Date.now();
    el.innerHTML = '<div class="sinav-ust"><b>' + (D.yaz ? YAZILI[n - 1] : (D.soru ? D.ad : D.ad.slice(0, 3)) + " Deneme " + n) + '</b><span class="sure" role="timer" aria-label="Kalan süre"></span><button type="button" class="d i" data-bitir>Sınavı bitir</button></div><div id="bitir-kutu" aria-live="polite"></div><section class="kart" id="soru-kutu"></section><section class="kart"><h2>Sorular</h2><div class="nolar">' + S.map(function (_, i) { return '<button type="button" data-git="' + i + '"></button>'; }).join("") + "</div></section>";
    function goster(odak) {
      var q = S[d.no], s = siraYap(q), c = d.c[d.no];
      sor("#soru-kutu").innerHTML = '<h1 tabindex="-1" style="font-size:22px">Soru ' + (d.no + 1) + " / " + S.length + '</h1><p class="soru">' + metin(q.s) + "</p>" + sekil(q) + '<div class="siklar">' + s.map(function (x, i) { return '<button type="button" data-sec="' + x.i + '" aria-pressed="' + (x.i === c) + '"><b>' + HARF[i] + ")</b><span>" + metin(x.s) + "</span></button>"; }).join("") + '</div><div class="dugmeler"><button type="button" class="d i" data-git="' + (d.no - 1) + '"' + (d.no ? "" : " disabled") + '>‹ Önceki</button><button type="button" class="d" data-git="' + (d.no + 1) + '"' + (d.no < S.length - 1 ? "" : " disabled") + ">Sonraki ›</button></div>";
      boya(); if (odak) { scrollTo(0, 0); sor("h1").focus({ preventScroll: true }); }
    }
    function boya() { el.querySelectorAll(".nolar [data-git]").forEach(function (b, i) { var v = d.c[i] !== undefined; b.textContent = i + 1; b.className = v ? "dolu" : ""; b.setAttribute("aria-pressed", i === d.no); b.setAttribute("aria-label", "Soru " + (i + 1) + (v ? ", işaretli" : ", boş")); }); }
    function tik() {
      var t = Date.now(), g = (t - son) / 1000; son = t;
      if (document.hidden || g > 5) g = 0; // ekran kapalıyken ya da cihaz uyurken geçen zaman sayılmaz
      d.kalan -= g; var x = sor(".sure"); x.textContent = "⏱ " + sureYaz(d.kalan); x.classList.toggle("az", d.kalan < 300); kaydet();
      if (d.kalan <= 0) bitir(true);
    }
    function bitir(sureBitti) { saatDur(); d.bitti = 1; if (sureBitti) d.sureBitti = 1; d.kalan = Math.max(0, d.kalan); if (D.yaz) yaziliIsle(D, n, S); kaydet(); denemeSonuc(D, n, S); }
    el.onclick = function (e) {
      var a = e.target.closest("[data-sec]"), g = e.target.closest("[data-git]"), k = sor("#bitir-kutu");
      if (a) { var v = +a.dataset.sec; if (d.c[d.no] === v) delete d.c[d.no]; else d.c[d.no] = v; kaydet(); el.querySelectorAll("[data-sec]").forEach(function (b) { b.setAttribute("aria-pressed", +b.dataset.sec === d.c[d.no]); }); boya(); }
      else if (g) { d.no = +g.dataset.git; k.innerHTML = ""; kaydet(); goster(true); }
      else if (e.target.closest("[data-bitir]")) { var bos = sonucu(d, S).b; k.innerHTML = '<div class="kart"><p><b>' + (bos ? bos + " soru boş. " : "") + 'Sınavı bitirmek istiyor musun?</b></p><div class="dugmeler"><button type="button" class="d" data-evet>Evet, bitir</button><button type="button" class="d i" data-hayir>Devam et</button></div></div>'; scrollTo(0, 0); }
      else if (e.target.closest("[data-evet]")) bitir();
      else if (e.target.closest("[data-hayir]")) k.innerHTML = "";
    };
    goster(true); saatDur(); tik(); if (!d.bitti) saat = setInterval(tik, 1000);
  }
  function denemeSonuc(D, n, S) {
    saatDur(); var d = kayit.deneme[D.on + n], o = sonucu(d, S), K = {}, sec = -1;
    S.forEach(function (q, i) { var x = K[q.k] = K[q.k] || { n: 0, d: 0 }; x.n++; if (d.c[i] === 0) x.d++; });
    var eksikTek = Object.keys(K).length < 2; // tek konulu provada havuz 20 sorudur, hepsi sorulur
    var eksik = Object.keys(K).filter(function (k) { return K[k].d < K[k].n; }).sort(function (a, b) { return (K[b].n - K[b].d) - (K[a].n - K[a].d); });
    el.innerHTML = yol([[D.ad, "#/ders/" + D.id], [D.yaz ? YAZILI[n - 1] : "Deneme " + n, ""]]) + '<section class="kart"><h1 tabindex="-1">' + (D.yaz ? "Puanın " + yaziliPuan(o, S) + " (" + yaziliNot(yaziliPuan(o, S)) + ")" : "Netin " + sayiYaz(o.net)) + "</h1><p>" + (d.sureBitti ? "Süre doldu. " : "") + o.d + " doğru, " + o.y + " yanlış, " + o.b + ' boş. Kullandığın süre ' + Math.round((D.dk * 60 - d.kalan) / 60) + ' dakika.</p>' + (D.yaz && kayit.yaz[D.on + n].length > 1 ? "<p>Bu yazılıdan aldığın puanlar: " + kayit.yaz[D.on + n].join(", ") + "</p>" : "") + '<div class="dugmeler">' + (D.yaz ? n < 4 ? '<a class="d" href="#/yazili/' + D.id + "-" + (n + 1) + '">Sıradaki yazılı</a>' : "" : n < (D.n || DENEME) ? '<a class="d" href="#/deneme/' + D.on + (n + 1) + '">Sıradaki deneme</a>' : "") + '<button type="button" class="d i" data-sil>' + (D.yaz ? eksikTek ? "Bir daha çöz" : "Yeni sorularla bir daha çöz" : "Bu denemeyi yeniden çöz") + '</button>' + (o.y ? '<a class="d i" href="#/yanlis/' + D.id + '">Yanlışlarını çöz</a>' : "") + '</div><div id="sil-kutu" aria-live="polite"></div></section>' +
      '<section class="kart"><h2>Soruları incele</h2><p>Numaraya dokun: çözümü ve konu anlatımı açılır.</p><div class="nolar">' + S.map(function (_, i) { var c = d.c[i]; return '<button type="button" data-bak="' + i + '" class="' + (c === 0 ? "iyi" : c === undefined ? "" : "kotu") + '" aria-label="Soru ' + (i + 1) + (c === 0 ? ", doğru" : c === undefined ? ", boş" : ", yanlış") + '">' + (i + 1) + (c === 0 ? " ✓" : c === undefined ? "" : " ✗") + "</button>"; }).join("") + '</div><div id="bak" aria-live="polite"></div></section>' +
      (eksik.length ? '<section class="giris"><h2>Çalışman gereken konular</h2><div class="ikili">' + eksik.map(function (k) { return '<a class="satir" href="#/konu/' + k + '"><span class="r" aria-hidden="true">' + KONU[k].sim + "</span><span><b>" + kac(KONU[k].ad) + "</b><small>Konuyu dinle, testlerini çöz</small></span><span class=\"y\">" + K[k].d + "/" + K[k].n + "</span></a>"; }).join("") + "</div></section>" : "");
    el.onclick = function (e) {
      var b = e.target.closest("[data-bak]"), s;
      if (b) {
        sesDur(); sec = +b.dataset.bak; var q = S[sec], c = d.c[sec]; s = siraYap(q);
        el.querySelectorAll("[data-bak]").forEach(function (x, i) { x.setAttribute("aria-pressed", i === sec); });
        sor("#bak").innerHTML = '<div style="display:grid;gap:14px"><h3>Soru ' + (sec + 1) + " · " + kac(KONU[q.k].ad) + '</h3><p class="soru">' + metin(q.s) + "</p>" + sekil(q) + '<div class="siklar">' + s.map(function (x, i) { return '<button type="button" disabled class="' + (x.i === 0 ? "dogru" : x.i === c ? "yanlis" : "") + '"><b>' + HARF[i] + ")</b><span>" + metin(x.s) + (x.i === c ? " <small>(senin cevabın)</small>" : "") + "</span></button>"; }).join("") + '</div><div class="ipucu"><b>Çözüm:</b> ' + metin(q.c) + '</div><div class="dugmeler"><button type="button" class="d" data-ders>🔊 Bu konuyu dinle</button></div>' + hataDugme(q.yer || "deneme/" + D.on + n + "/" + (sec + 1)) + '<div id="ders"></div></div>';
        sor("#bak").scrollIntoView({ block: "start" });
      } else if (e.target.closest("[data-ders]")) { var k = KONU[S[sec].k]; e.target.closest("[data-ders]").remove(); sor("#ders").innerHTML = anlatim(k, "h3"); dinle(sor("#ders .calar")); }
      else if (e.target.closest("[data-sil]")) sor("#sil-kutu").innerHTML = D.yaz ? '<p>' + (eksikTek ? 'Aynı sorular başka sırayla gelir.' : 'Yeni sorular seçilir.') + ' Puanın saklanır, bu provanın cevapları silinir.</p><div class="dugmeler"><button type="button" class="d" data-sil-evet>Yeni prova hazırla</button></div>' : '<p>Bu denemenin cevapları ve neti silinir.</p><div class="dugmeler"><button type="button" class="d" data-sil-evet>Sil ve baştan başla</button></div>';
      else if (e.target.closest("[data-sil-evet]")) { delete kayit.deneme[D.on + n]; Object.keys(kayit.tekrar).forEach(function (a) { if (a.indexOf("deneme/" + D.on + n + "/") === 0) delete kayit.tekrar[a]; }); kaydet(); if (D.yaz) yazili(D.id + "-" + n); else deneme(D.on + n); }
    };
    basla();
  }

  /* ---------- lise yazılı provaları: sorular konu testlerinden karışık seçilir; kayıt seçilen soruların adresini tutar. Yanlışlar konu testindeki yerine yazılır, böylece Yanlışlarım'a düşer ---------- */
  var YAZILI = ["1. dönem 1. yazılı", "1. dönem 2. yazılı", "2. dönem 1. yazılı", "2. dönem 2. yazılı"], YAZ_SORU = 20;
  function yaziliKonu(D, n) { return D.yaz[n - 1].map(function (i) { return D.konular[i - 1]; }); } // D.yaz: kurulum/lise_yazili.txt
  function yaziliAralik(A) { var s = ""; A.forEach(function (x, i) { var bas = A[i - 1] !== x - 1, son = A[i + 1] !== x + 1; s += bas ? (s ? ", " : "") + x : son ? "–" + x : ""; }); return s + (A.length > 1 ? ". konular" : ". konu"); }
  function yaziliKaynak(D, n) { return D.yazk.charAt(n > 2 ? 1 : 0) === "s" ? "Konular bu sitedeki sıraya göre seçildi. Okulundaki kapsamı öğretmenine sor." : n > 2 ? "Konular MEB’in geçen yılki 2. dönem tablosuna ve bu yılın konu sırasına göre seçildi. Yeni tablo yayımlanınca değişebilir." : "Konular MEB’in 2026-2027 konu soru dağılım tablosuna göre seçildi. Her okul tablodaki seçeneklerden birini kullanır; kesin kapsamı öğretmenine sor."; }
  function yaziliPuan(o, S) { return Math.round(o.d * 100 / S.length); }
  function yaziliNot(p) { return p >= 85 ? "Pekiyi" : p >= 70 ? "İyi" : p >= 60 ? "Orta" : p >= 50 ? "Geçer" : "Geçmez"; }
  function yaziliKod(y) { var m = /^test\/(.+?)(?:-(2))?\/(\d+)$/.exec(y); return { k: m[1], t: +(m[2] || 1), i: m[3] - 1, on: m[1] + (m[2] ? "-t2" : "") + "-" + (m[3] - 1) }; }
  function karistir(A) { for (var i = A.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), g = A[i]; A[i] = A[j]; A[j] = g; } return A; }
  function yaziliSec(K) { // konulara eşit pay; her konuda önce hiç çözülmemiş, sonra yanlış yapılmış sorular
    var H = K.map(function (k) {
      var L = []; testler(k).slice(0, 2).forEach(function (t, j) { for (var i = 0; i < t.n; i++) L.push("test/" + k.id + (j ? "-2" : "") + "/" + (i + 1)); });
      return karistir(L).sort(function (a, b) { var s = function (y) { var v = kayit.soru[yaziliKod(y).on]; return v === undefined ? 0 : v ? 2 : 1; }; return s(a) - s(b); });
    }), S = [], sira = karistir(K.map(function (_, i) { return i; }));
    for (var t = 0; S.length < YAZ_SORU; t++) S.push(H[sira[t % K.length]].shift());
    return karistir(S);
  }
  function yaziliIsle(D, n, S) {
    var d = kayit.deneme[D.on + n], a = D.on + n;
    S.forEach(function (q, i) { var c = d.c[i]; if (c === undefined) return; kayit.soru[yaziliKod(q.yer).on] = c === 0 ? 1 : 0; delete kayit.tekrar[q.yer]; });
    kayit.yaz[a] = (kayit.yaz[a] || []).concat(yaziliPuan(sonucu(d, S), S)).slice(-10);
  }
  function yazili(id) {
    var m = /^(\d+-[a-z]+)(?:-([1-4]))?$/.exec(id || ""), B = LISE && m && dersBul(m[1]), n = m && +m[2]; if (!B) return ana();
    var D = { id: B.id, ad: B.ad, on: "y-" + B.id + "-", dk: 40, soru: YAZ_SORU, yaz: true }, yer = location.hash;
    kayit.sinif = B.sinif;
    if (!n) {
      el.innerHTML = yol([[B.ad, "#/ders/" + B.id], ["Yazılı provaları", ""]]) + '<section class="giris"><h1 tabindex="-1">' + B.ad + " yazılı provaları</h1><p>Her prova 100 puan. Bitirdiğin provayı bir daha çözebilirsin; önce görmediğin sorular gelir.</p></section>" + (B.ac ? '<section class="giris"><h2>Açık uçlu provalar</h2><p>Okul yazılısı gibidir: cevabını kâğıda yazarsın, sonra örnek çözümle karşılaştırıp kendine puan verirsin. 8 soru, 40 dakika.</p><div class="ikili">' + YAZILI.map(function (a, i) {
        var y = B.id + "-" + (i + 1), d = kayit.acik[y];
        return '<a class="satir" href="#/acik/' + y + '"><span class="r" aria-hidden="true">✍️</span><span><b>' + a + "</b><small>" + yaziliAralik(B.yaz[i]) + (d && !d.bit ? ", yarım kaldı" : "") + '</small></span><span class="y">' + (d && d.bit ? acikPuan(d) + " puan" : "") + "</span></a>";
      }).join("") + "</div></section>" : "") + '<section class="giris"><h2>Test provaları</h2><p>20 soru, 40 dakika. Puanı site hesaplar.</p><div class="ikili">' + YAZILI.map(function (a, i) {
        var d = kayit.deneme[D.on + (i + 1)], P = kayit.yaz[D.on + (i + 1)];
        return '<a class="satir" href="#/yazili/' + B.id + "-" + (i + 1) + '"><span class="r" aria-hidden="true">📝</span><span><b>' + a + "</b><small>" + yaziliAralik(B.yaz[i]) + (d && !d.bitti ? ", yarım kaldı" : "") + '</small></span><span class="y">' + (P ? P[P.length - 1] + " puan" : "") + "</span></a>";
      }).join("") + "</div></section>"; return;
    }
    el.innerHTML = '<p class="bekle">Yükleniyor…</p>';
    Promise.all([tam(B), veri(B.id + "-ek")]).then(function (v) {
      if (location.hash !== yer) return;
      function ac(L) { return L.map(function (y) { var x = yaziliKod(y), q = x.t > 1 ? (v[1][x.k] || [[]])[0][x.i] : ((KONU[x.k] || {}).soru || [])[x.i], r = { k: x.k, yer: y }; if (!q) return null; for (var a in q) r[a] = q[a]; return r; }); }
      var a = D.on + n, d = kayit.deneme[a], S = d && ac(d.q), K = yaziliKonu(B, n);
      if (d && S.indexOf(null) >= 0) { delete kayit.deneme[a]; d = null; } // kayıttaki soru siteden kaldırılmışsa prova yeniden hazırlanır
      document.title = YAZILI[n - 1] + " · " + B.ad + " · Ders Arkadaşım";
      if (d && d.bitti) return denemeSonuc(D, n, S);
      el.innerHTML = yol([[B.ad, "#/ders/" + B.id], ["Yazılı provaları", "#/yazili/" + B.id], [YAZILI[n - 1], ""]]) + '<section class="kart"><h1 tabindex="-1">' + YAZILI[n - 1] + '</h1><ul class="kural"><li>20 soru, 40 dakika. Her doğru 5 puan, yanlış puan götürmez.</li><li>Çözümler prova bitince açılır.</li><li>Ara verirsen süre durur, kaldığın yerden sürdürürsün.</li><li>Okul yazılılarında çoktan seçmeli soru sorulmaz; sorular açık uçlu ve kısa cevaplıdır. Burada şıklara bakmadan önce cevabını kâğıda yaz.</li></ul><div class="dugmeler"><button type="button" class="d" data-bas-sinav>' + (d ? "Devam et (" + sureYaz(d.kalan) + " kaldı)" : "Provayı başlat") + '</button><a class="d i" href="#/yazili/' + B.id + '">Vazgeç</a></div></section><section class="giris"><h2>Sorular bu konulardan</h2><p>' + yaziliKaynak(B, n) + '</p><div class="ikili">' + K.map(function (k) { return '<a class="satir" href="#/konu/' + k.id + '"><span class="r" aria-hidden="true">' + k.sim + "</span><span><b>" + kac(k.ad) + '</b></span><span class="y"></span></a>'; }).join("") + "</div></section>";
      el.onclick = function (e) { if (!e.target.closest("[data-bas-sinav]")) return; if (!d) { d = kayit.deneme[a] = { q: yaziliSec(K), c: {}, kalan: D.dk * 60, no: 0 }; kaydet(); S = ac(d.q); } sinav(D, n, S); };
      basla();
    }).catch(function () { if (location.hash === yer) el.innerHTML = YUKLENMEDI; });
  }

  /* ---------- açık uçlu sorular: cevap kâğıda yazılır, öğrenci puanlama anahtarındaki adımları işaretleyerek kendine puan verir. #/acik/9-mat-2 sınav, #/acik/9-mat-04 konu ---------- */
  var ACIK_N = 8;
  function acikPuan(d) { var t = 0; d.q.forEach(function (y) { t += (d.p[y] || [0]).reduce(function (a, b) { return a + b; }, 0); }); return Math.round(t * 10 / d.q.length); } // p[yer]: kazanılan adım puanları
  function acikSec(B, n) { // konu ağırlığı verilmişse ona göre, yoksa eşit pay; önce en az görülen sorular
    var K = (B.acw || {})[n], H = {}, S = []; if (!K) for (K = []; K.length < ACIK_N;) K = K.concat(karistir(B.yaz[n - 1].slice())).slice(0, ACIK_N);
    K.slice().sort(function (a, b) { return a - b; }).forEach(function (i) {
      var k = B.konular[i - 1]; if (!H[i]) { H[i] = []; for (var j = 1; j <= B.ac[i - 1]; j++) H[i].push("acik/" + k.id + "/" + j); karistir(H[i]).sort(function (a, b) { return (kayit.acikg[a] || 0) - (kayit.acikg[b] || 0); }); }
      if (H[i].length) S.push(H[i].shift());
    });
    return S;
  }
  function acik(id) {
    var m = /^(\d+-[a-z]+)-(\d\d?)$/.exec(id || ""), B = LISE && m && dersBul(m[1]), k = m && m[2].length === 2 ? KONU[id] : null, n = k ? 0 : m ? +m[2] : 0, yer = location.hash;
    if (!B || !B.ac || !k && !(n >= 1 && n <= 4)) return ana();
    kayit.sinif = B.sinif; el.innerHTML = '<p class="bekle">Yükleniyor…</p>';
    veri(B.id + "-acik").then(function (V) {
      if (location.hash !== yer) return;
      var ad = k ? "Açık uçlu sorular" : YAZILI[n - 1], Y = k ? [[B.ad, "#/ders/" + B.id], [k.ad, "#/konu/" + k.id], [ad, ""]] : [[B.ad, "#/ders/" + B.id], ["Yazılı provaları", "#/yazili/" + B.id], ["Açık uçlu " + ad, ""]], d = kayit.acik[id];
      function soru(y) { var p = y.split("/"); return (V[p[1]] || [])[p[2] - 1]; }
      if (d && !d.q.every(soru)) { delete kayit.acik[id]; d = null; } // kayıttaki soru kaldırılmışsa baştan
      document.title = ad + " · " + (k ? k.ad : B.ad) + " · Ders Arkadaşım";
      function gecti(y, i) { return ((d.p[y] || [])[i] || 0) > 0; }
      function cozum(y, no) {
        var q = soru(y), t = (d.p[y] || [0]).reduce(function (a, b) { return a + b; }, 0);
        return '<section class="kart acik" data-acik="' + y + '"><h2>Soru ' + no + ' <span class="y">' + t + " / 10</span></h2>" + (k ? "" : "<p><small>" + kac(KONU[y.split("/")[1]].ad) + "</small></p>") + '<p class="soru">' + metin(q.s) + "</p>" + (k ? "<details" + (d.p[y] ? " open" : "") + "><summary>Örnek cevabı ve puanlamayı göster</summary>" : "") + '<fieldset class="adimlar"><legend>Örnek cevap: yaptığın adımları işaretle</legend>' + q.c.map(function (c, i) { return '<label><input type="checkbox" data-adim="' + i + '"' + (gecti(y, i) ? " checked" : "") + "><span>" + metin(c[0]) + "</span><b>" + c[1] + " puan</b></label>"; }).join("") + '</fieldset><div class="dugmeler"><button type="button" class="d i" data-hepsi>Hepsini yaptım</button>' + (k ? "" : '<a class="d i" href="#/konu/' + y.split("/")[1] + '">Konuyu aç</a>') + "</div>" + hataDugme(y) + (k ? "</details>" : "") + "</section>";
      }
      function puanla(odak) {
        saatDur();
        el.innerHTML = yol(Y) + '<section class="kart"><h1 tabindex="-1">' + (k ? ad : "Puanın <span data-puan>" + acikPuan(d) + "</span>") + "</h1><p>" + (k ? kac(k.ad) + ". Önce cevabını kâğıda yaz, sonra örnek cevabı aç. Yaptığın adımları işaretleyince puanın çıkar." : "Cevaplarını örnek çözümle karşılaştır ve yaptığın adımları işaretle; puanın kendiliğinden hesaplanır. Cevabın farklı ama doğruysa o adımın puanını da al.") + '</p><div class="dugmeler">' + (k ? '<a class="d i" href="#/konu/' + k.id + '">Konuya dön</a>' : '<button type="button" class="d i" data-yeni>Bir daha çöz</button><a class="d i" href="#/yazili/' + B.id + '">Bütün provalar</a>') + "</div></section>" + d.q.map(function (y, i) { return cozum(y, i + 1); }).join("");
        el.onclick = function (e) {
          var s = e.target.closest("[data-acik]");
          if (e.target.closest("[data-yeni]")) { delete kayit.acik[id]; kaydet(); return acik(id); }
          if (!s || !e.target.closest("[data-hepsi],[data-adim]")) return;
          var y = s.dataset.acik, C = s.querySelectorAll("[data-adim]"); if (e.target.closest("[data-hepsi]")) C.forEach(function (c) { c.checked = true; });
          d.p[y] = soru(y).c.map(function (c, i) { return C[i].checked ? c[1] : 0; }); kaydet();
          s.querySelector("h2 .y").textContent = d.p[y].reduce(function (a, b) { return a + b; }, 0) + " / 10"; var pu = sor("[data-puan]"); if (pu) pu.textContent = acikPuan(d);
        };
        if (odak !== false) basla();
      }
      function kagit() {
        var son = Date.now();
        el.innerHTML = '<div class="sinav-ust"><b>' + ad + '</b><span class="sure" role="timer" aria-label="Kalan süre"></span><button type="button" class="d" data-bitti>Cevaplara bak</button></div><section class="kart"><h1 tabindex="-1">' + B.ad + " " + ad + '</h1><p>Cevaplarını kâğıda tam yaz; gerekçeni ve varsa işlemlerini göster. Her soru eşit puandır.</p><div class="dugmeler"><button type="button" class="d i" data-yazdir>Soruları yazdır</button></div></section>' + d.q.map(function (y, i) { return '<section class="kart acik"><h2>Soru ' + (i + 1) + '</h2><p class="soru">' + metin(soru(y).s) + '</p><div class="yaz-yer"></div></section>'; }).join("") + '<div class="dugmeler"><button type="button" class="d" data-bitti>Bitirdim, cevaplara bak</button></div>';
        function tik() {
          var t = Date.now(), g = (t - son) / 1000; son = t; if (document.hidden || g > 5) g = 0;
          d.kalan = Math.max(0, d.kalan - g); var x = sor(".sure"); x.textContent = d.kalan > 0 ? "⏱ " + sureYaz(d.kalan) : "Süre doldu"; x.classList.toggle("az", d.kalan < 300); kaydet(); if (d.kalan <= 0) saatDur();
        }
        el.onclick = function (e) {
          if (e.target.closest("[data-yazdir]")) return window.print();
          if (!e.target.closest("[data-bitti]")) return; d.bit = 1; d.q.forEach(function (y) { kayit.acikg[y] = (kayit.acikg[y] || 0) + 1; }); kaydet(); puanla();
        };
        saatDur(); tik(); if (d.kalan > 0) saat = setInterval(tik, 1000); basla();
      }
      if (k) { var L = V[k.id].map(function (_, i) { return "acik/" + k.id + "/" + (i + 1); }); d = d || { p: {} }; d.q = L; d.bit = 1; kayit.acik[id] = d; return puanla(); }
      if (d && d.bit) return puanla();
      el.innerHTML = yol(Y) + '<section class="kart"><h1 tabindex="-1">Açık uçlu ' + ad + '</h1><ul class="kural"><li>8 soru, 40 dakika. Kâğıt ve kalem hazırla.</li><li>Gerekçeni ve varsa işlemlerini yaz; okul yazılısında doğru adımlar da puan getirir.</li><li>Bitirince örnek cevapları açıp kendi cevabını adım adım puanlarsın.</li><li>Ara verirsen süre durur, kaldığın yerden sürdürürsün.</li></ul><div class="dugmeler"><button type="button" class="d" data-bas-sinav>' + (d ? "Devam et (" + sureYaz(d.kalan) + " kaldı)" : "Provayı başlat") + '</button><a class="d i" href="#/yazili/' + B.id + '">Vazgeç</a></div></section><section class="giris"><h2>Sorular bu konulardan</h2><p>' + yaziliKaynak(B, n) + '</p><div class="ikili">' + yaziliKonu(B, n).map(function (a) { return '<a class="satir" href="#/konu/' + a.id + '"><span class="r" aria-hidden="true">' + a.sim + "</span><span><b>" + kac(a.ad) + '</b></span><span class="y"></span></a>'; }).join("") + "</div></section>";
      el.onclick = function (e) { if (!e.target.closest("[data-bas-sinav]")) return; if (!d) { d = kayit.acik[id] = { q: acikSec(B, n), p: {}, kalan: 2400 }; kaydet(); } kagit(); };
      basla();
    }).catch(function () { if (location.hash === yer) el.innerHTML = YUKLENMEDI; });
  }
  function basla() { scrollTo(0, 0); var b = sor("h1"); if (b && basla.oldu) b.focus({ preventScroll: true }); basla.oldu = true; }
  el.addEventListener("click", function (e) {
    var ayni = e.target.closest('a[href^="#/"]'); if (ayni && ayni.getAttribute("href") === location.hash) { e.preventDefault(); return git(); } // adres değişmediğinde sayfa yine baştan açılsın
    var d = e.target.closest("[data-dinle]"); if (d) dinle(d.closest(".calar"));
    if (e.target.closest("[data-bas]")) sesDur();
    var h = e.target.closest("[data-hata]"), yer = h && h.dataset.hata; if (!h) return;
    if (e.target.closest("[data-hata-ac]")) { h.innerHTML = hataForm(yer); return h.querySelector("input").focus(); }
    if (e.target.closest("[data-hata-yaz]")) { kayit.hata[yer] = { n: +h.querySelector("input:checked").value, not: h.querySelector("textarea").value.trim(), z: Date.now() }; kaydet(); }
    else if (e.target.closest("[data-hata-sil]")) { delete kayit.hata[yer]; kaydet(); }
    else if (!e.target.closest("[data-hata-vaz]")) return;
    h.innerHTML = hataIc(yer); h.querySelector("a,button").focus();
  });
  function git() {
    sesDur(); saatDur(); el.onclick = null; var m = /^#\/(ders|yil|konu|test|deneme|yazili|acik|alistir|cesit)\/([a-z0-9-]+)$/.exec(location.hash);
    if (location.hash === "#/hata") { document.title = "Hatalı sorular · " + BOLUM + " · Ders Arkadaşım"; return hatalar(); }
    if (LISE) {
      var hl = /^#\/(konu|test|alistir|cesit)\/([a-z0-9-]+)$/.exec(location.hash), kl = hl && (KONU[hl[2]] || KONU[hl[2].replace(/-[234]$/, "")]), yerl = location.hash;
      if (kl && !kl.ders.dolu) {
        el.innerHTML = '<p class="bekle">Yükleniyor…</p>';
        return tam(kl.ders).then(function () { if (location.hash === yerl) git(); }, function () { if (location.hash === yerl) el.innerHTML = '<p class="bekle">Konu yüklenemedi. İnternetini kontrol edip yeniden dene.</p><div class="dugmeler" style="justify-content:center"><button type="button" class="d" onclick="location.reload()">Yeniden dene</button></div>'; });
      }
      if (m && /^(yil|deneme)$/.test(m[1])) m = null;
    } else
    if (location.hash === "#/plan") { document.title = "Çalışma planım · " + BOLUM + " · Ders Arkadaşım"; return planSayfa(); }
    if (!LISE && location.hash === "#/alan") { document.title = "Alan seç · " + BOLUM + " · Ders Arkadaşım"; alanSayfa(); return basla(); }
    m = m || /^#\/(yanlis)(?:\/([a-z0-9-]+))?$/.exec(location.hash);
    ({ ders: ana, yil: yil, konu: konu, test: test, deneme: deneme, yanlis: yanlis, yazili: yazili, acik: acik, alistir: function (id) { uretilen("alistir", id); }, cesit: function (id) { uretilen("cesit", id); } }[m && m[1]] || ana)(m && m[2]);
    var h = sor("h1"); document.title = (m && m[1] === "deneme" ? (onDers(m[2].replace(/\d+$/, "")) || DERSLER[0]).ad + " Deneme " + m[2].replace(/^\D+/, "") + " · " : m && m[1] === "yanlis" ? "Yanlışlarım · " : m && m[1] !== "ders" && h ? h.textContent + " · " : "") + BOLUM + " · Ders Arkadaşım";
    if (h && (!m || m[1] !== "test" && m[1] !== "yanlis")) basla();
  }
  window.SINAV_OKUNUS = okunus; window.SINAV_ING = ingParca;
  var YUKLENMEDI = '<p class="bekle">Sayfa yüklenemedi. İnternetini kontrol edip yeniden dene.</p><div class="dugmeler" style="justify-content:center"><button type="button" class="d" onclick="location.reload()">Yeniden dene</button></div>';
  if (LISE) return veri("liste").then(function (v) {
    DERSLER = v; v.forEach(function (d) { d.konular.forEach(function (k) { k.ders = d; KONU[k.id] = k; }); });
    LISE.kur({ el: el, dersler: v, kayit: kayit, kaydet: kaydet, kac: kac, puan: puan, yanlislar: yanlislar, dersBul: dersBul });
    window.addEventListener("hashchange", git); git();
  }).catch(function () { el.innerHTML = YUKLENMEDI; });
  Promise.all(["sinavlar"].concat(DERSLER.map(function (d) { return d.id; })).map(function (a) { return fetch("icerik/" + a + ".json?v=" + SURUM).then(function (r) { if (!r.ok) throw r; return r.json(); }); })).then(function (v) {
    YIL = v[0]; DERSLER.forEach(function (d, i) { d.konular = v[i + 1].konular; d.konular.forEach(function (k) { k.ders = d; KONU[k.id] = k; }); });
    var al = (/[?&]alan=([a-z]+)/.exec(location.search) || [])[1]; // ana sayfadaki alan düğmeleri: seçimi kaydet, adresi temizle
    if (al && ALAN.hasOwnProperty(al)) { kayit.alan = al; kaydet(); history.replaceState(null, "", location.pathname + location.hash); }
    window.addEventListener("hashchange", git); git();
  }).catch(function () { el.innerHTML = YUKLENMEDI; });
})();
