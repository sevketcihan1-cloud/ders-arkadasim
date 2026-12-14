/* Hareketli anlatım oynatıcısı.
   ANLATIM[konuId] = { ad, arka, sahneler: [ { t: altyazı, s: saniye, o: [nesneler], sor: {sec:[..], d, iyi, kotu} } ] }
   Nesne: HA.o(anahtar, x%, y%, html, {g: giriş, d: gecikme sn, c: sınıf})
   Aynı anahtarlı nesne sonraki sahnede de varsa yerinde kalır ya da yeni yerine kayar; yoksa solarak çıkar. */
(function () {
  var stil = document.createElement("style");
  stil.textContent =
    ".ha{margin:4px 0 6px}" +
    ".ha-sahne{position:relative;width:100%;aspect-ratio:16/9;border-radius:18px;overflow:hidden;container-type:inline-size;background:linear-gradient(#8fd3ff 0%,#c9ecff 58%,#9bd67a 58%,#7cc463 100%);box-shadow:0 6px 18px rgba(0,0,0,.14);font-family:'Nunito','Segoe UI',system-ui,sans-serif;color:#22303f}" +
    ".ha-o{position:absolute;transform:translate(-50%,-50%);transition:left .9s cubic-bezier(.3,1.2,.5,1),top .9s cubic-bezier(.3,1.2,.5,1),opacity .4s;white-space:nowrap;text-align:center}" +
    ".ha-o.cik{opacity:0}" +
    ".ha-i{display:block;animation:ha-pop .6s cubic-bezier(.2,1.5,.4,1) both;animation-delay:var(--d,0s)}" +
    ".ha-i.dus{animation-name:ha-dus;animation-duration:.8s}.ha-i.sol{animation-name:ha-sol}.ha-i.sag{animation-name:ha-sag}.ha-i.sol-, .ha-i.belir{animation-name:ha-belir}" +
    ".ha-i.salla{animation:ha-pop .6s cubic-bezier(.2,1.5,.4,1) both,ha-salla 1.2s ease-in-out .6s infinite}" +
    ".ha-i.nabiz{animation:ha-pop .6s cubic-bezier(.2,1.5,.4,1) both,ha-nabiz 1.4s ease-in-out .6s infinite}" +
    "@keyframes ha-pop{from{opacity:0;transform:scale(.3)}}@keyframes ha-dus{from{opacity:0;transform:translateY(-30cqw) rotate(-30deg)}}@keyframes ha-sol{from{opacity:0;transform:translateX(-40cqw)}}@keyframes ha-sag{from{opacity:0;transform:translateX(40cqw)}}@keyframes ha-belir{from{opacity:0}}" +
    "@keyframes ha-salla{50%{transform:rotate(9deg)}}@keyframes ha-nabiz{50%{transform:scale(1.12)}}" +
    ".ha-kutu{background:#fff;border:.45cqw solid #22303f;border-radius:1.8cqw;padding:.7cqw 2.2cqw;font-weight:900;font-size:3.6cqw;line-height:1.2}" +
    ".ha-kutu.koyu{background:#22303f;color:#fff;border-color:#22303f}.ha-kutu.sari{background:#ffe066}.ha-kutu.yesil{background:#c8f7c5;border-color:#15803d}.ha-kutu.mor{background:#7a4fd6;color:#fff;border-color:#7a4fd6}.ha-kutu.turuncu{background:#ff7a59;color:#fff;border-color:#ff7a59}" +
    ".ha-top{width:8cqw;height:8cqw;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:5cqw;color:#fff;background:#7a4fd6}" +
    ".ha-e{font-size:8cqw;line-height:1}" +
    ".ha-alt{background:#1f2a37;color:#fff;border-radius:14px;padding:12px 16px;margin-top:8px;font-size:clamp(16px,2.6vw,21px);line-height:1.4;font-weight:700;text-align:center;min-height:3.6em;display:flex;align-items:center;justify-content:center}" +
    ".ha-cubuk{height:8px;background:#ddd6c6;border-radius:8px;overflow:hidden;margin-top:8px}.ha-cubuk i{display:block;height:100%;width:0;background:#7a4fd6}" +
    ".ha-dug{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-top:10px}" +
    ".ha-dug button,.ha-sor button{font:inherit;font-weight:800;border:0;border-radius:12px;padding:10px 16px;background:#7a4fd6;color:#fff;cursor:pointer}" +
    ".ha-dug button.ik{background:#fff;color:#22303f;border:2px solid #cfc7b5}" +
    ".ha-sor{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin-top:10px}.ha-sor button{background:#fff;color:#22303f;border:3px solid #7a4fd6;font-size:1.1rem;min-width:84px}" +
    ".ha-sor button.dogru{background:#16a34a;border-color:#16a34a;color:#fff}.ha-sor button.yanlis{background:#fee2e2;border-color:#dc2626;color:#991b1b}" +
    "@media (prefers-reduced-motion:reduce){.ha-i{animation:none!important}.ha-o{transition:none}}";
  document.head.appendChild(stil);

  var HA = window.HA = {};
  HA.o = function (k, x, y, h, a) { a = a || {}; return { k: k, x: x, y: y, h: h, g: a.g || "", d: a.d || 0, c: a.c || "" }; };
  HA.kutu = function (m, renk, fs) { return '<div class="ha-kutu ' + (renk || "") + '"' + (fs ? ' style="font-size:' + fs + 'cqw"' : "") + ">" + m + "</div>"; };
  HA.top = function (m, renk, boy) { boy = boy || 8; return '<div class="ha-top" style="background:' + (renk || "#7a4fd6") + ";width:" + boy + "cqw;height:" + boy + "cqw;font-size:" + boy * 0.62 + 'cqw">' + m + "</div>"; };
  HA.e = function (m, fs) { return '<div class="ha-e"' + (fs ? ' style="font-size:' + fs + 'cqw"' : "") + ">" + m + "</div>"; };
  function svg(boy, en, ic) { return '<svg viewBox="0 0 ' + en + " " + boy + '" style="width:' + en / 10 + "cqw;height:" + boy / 10 + 'cqw;display:block;overflow:visible">' + ic + "</svg>"; }
  /* n dilimli daire; dolu: boyalı dilim sayısı; ayri: dilimler birbirinden ayrık */
  HA.pizza = function (n, dolu, boy, renk, ayri) {
    boy = boy || 180; var r = boy / 2 - 6, c = boy / 2, ic = "", bos = "#fff3d6";
    if (n === 1) ic = '<circle cx="' + c + '" cy="' + c + '" r="' + r + '" fill="' + (dolu ? renk || "#ffb347" : bos) + '" stroke="#7a3e12" stroke-width="5"/>';
    for (var i = 0; n > 1 && i < n; i++) {
      var a0 = (i / n) * 2 * Math.PI - Math.PI / 2, a1 = ((i + 1) / n) * 2 * Math.PI - Math.PI / 2, am = (a0 + a1) / 2, kay = ayri ? 7 : 0, ox = Math.cos(am) * kay, oy = Math.sin(am) * kay;
      ic += '<path d="M' + (c + ox) + " " + (c + oy) + " L" + (c + ox + r * Math.cos(a0)) + " " + (c + oy + r * Math.sin(a0)) + " A" + r + " " + r + " 0 " + (n === 2 ? 1 : 0) + " 1 " + (c + ox + r * Math.cos(a1)) + " " + (c + oy + r * Math.sin(a1)) + 'Z" fill="' + (i < dolu ? renk || "#ffb347" : bos) + '" stroke="#7a3e12" stroke-width="5" stroke-linejoin="round"/>';
    }
    return svg(boy, boy, ic);
  };
  /* kesir şeridi */
  HA.serit = function (n, dolu, en, renk) {
    en = en || 420; var h = 64, w = en / n, ic = "";
    for (var i = 0; i < n; i++) ic += '<rect x="' + i * w + '" y="0" width="' + w + '" height="' + h + '" fill="' + (i < dolu ? renk || "#7a4fd6" : "#fff") + '" stroke="#22303f" stroke-width="5"/>';
    return svg(h, en, ic);
  };
  HA.saat = function (sa, dk, boy) {
    boy = boy || 220; var c = boy / 2, r = c - 8, ic = '<circle cx="' + c + '" cy="' + c + '" r="' + r + '" fill="#fff" stroke="#22303f" stroke-width="7"/>';
    for (var i = 1; i <= 12; i++) { var a = (i / 12) * 2 * Math.PI - Math.PI / 2; ic += '<text x="' + (c + (r - 22) * Math.cos(a)) + '" y="' + (c + (r - 22) * Math.sin(a) + 9) + '" text-anchor="middle" font-size="25" font-weight="900" fill="#22303f">' + i + "</text>"; }
    var ad = (dk / 60) * 2 * Math.PI - Math.PI / 2, as = ((sa % 12) / 12 + dk / 720) * 2 * Math.PI - Math.PI / 2;
    ic += '<line x1="' + c + '" y1="' + c + '" x2="' + (c + r * 0.5 * Math.cos(as)) + '" y2="' + (c + r * 0.5 * Math.sin(as)) + '" stroke="#e0732b" stroke-width="11" stroke-linecap="round"/><line x1="' + c + '" y1="' + c + '" x2="' + (c + r * 0.74 * Math.cos(ad)) + '" y2="' + (c + r * 0.74 * Math.sin(ad)) + '" stroke="#7a4fd6" stroke-width="7" stroke-linecap="round"/><circle cx="' + c + '" cy="' + c + '" r="8" fill="#22303f"/>';
    return svg(boy, boy, ic);
  };
  /* satır x sütun simge dizisi */
  HA.dizi = function (satir, sutun, simge, fs, grup) {
    fs = fs || 5; var h = '<div style="display:grid;grid-template-columns:repeat(' + sutun + ",auto);gap:.6cqw " + (grup ? "2.4" : ".6") + "cqw;font-size:" + fs + 'cqw;line-height:1.05">';
    for (var i = 0; i < satir * sutun; i++) h += "<span>" + simge + "</span>";
    return h + "</div>";
  };
  HA.aci = function (derece, boy) {
    boy = boy || 220; var cx = 30, cy = boy - 30, L = boy - 50, a = (-derece * Math.PI) / 180, x2 = cx + L * Math.cos(a), y2 = cy + L * Math.sin(a), yr = 46;
    var ic = '<path d="M' + (cx + yr) + " " + cy + " A" + yr + " " + yr + " 0 0 0 " + (cx + yr * Math.cos(a)) + " " + (cy + yr * Math.sin(a)) + '" fill="none" stroke="#e0732b" stroke-width="7"/>' +
      (derece === 90 ? '<path d="M' + (cx + 30) + " " + cy + " V" + (cy - 30) + " H" + cx + '" fill="#ffe066" stroke="#e0732b" stroke-width="6"/>' : "") +
      '<line x1="' + cx + '" y1="' + cy + '" x2="' + (cx + L) + '" y2="' + cy + '" stroke="#22303f" stroke-width="9" stroke-linecap="round"/><line x1="' + cx + '" y1="' + cy + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#7a4fd6" stroke-width="9" stroke-linecap="round"/><circle cx="' + cx + '" cy="' + cy + '" r="9" fill="#22303f"/>';
    return '<svg viewBox="' + (derece > 90 ? -L : 0) + " 0 " + (derece > 90 ? L * 2 + 60 : boy) + " " + boy + '" style="width:' + (derece > 90 ? (L * 2 + 60) / 10 : boy / 10) + "cqw;height:" + boy / 10 + 'cqw;display:block;overflow:visible">' + ic + "</svg>";
  };
  /* a x b birim kare; cit: çevreyi vurgula */
  HA.izgara = function (a, b, kare, renk, cit) {
    kare = kare || 40; var ic = "";
    for (var y = 0; y < b; y++) for (var x = 0; x < a; x++) ic += '<rect x="' + x * kare + '" y="' + y * kare + '" width="' + kare + '" height="' + kare + '" fill="' + (renk || "#a7e3a0") + '" stroke="#fff" stroke-width="3"/>';
    ic += '<rect x="0" y="0" width="' + a * kare + '" height="' + b * kare + '" fill="none" stroke="' + (cit ? "#b45309" : "#22303f") + '" stroke-width="' + (cit ? 10 : 5) + '"' + (cit ? ' stroke-dasharray="14 8"' : "") + "/>";
    return svg(b * kare, a * kare, ic);
  };

  HA.kur = function (yer, A, kid, V) {
    var SL = window.HA_SES || {}, sesli = true, ses = null, sesAd = "";
    var S = A.sahneler.map(function (x, n) { var d = SL[kid + "-" + n]; if (!d) return x; var y = {}; for (var k in x) y[k] = x[k]; y.s = Math.max(4, d + 1.2); y.ses = kid + "-" + n; return y; });
    var varSes = S.some(function (x) { return x.ses; });
    function sus() { if (ses) { ses.pause(); ses = null; } sesAd = ""; }
    function cal(ad, bastan) {
      if (V) { if (ad && SL[ad] && bastan !== false) V.olay(ad); return; }
      if (!sesli || !ad || !SL[ad]) { sus(); return; }
      if (ses && sesAd === ad && !bastan) { var p = ses.play(); if (p && p.catch) p.catch(function () {}); return; }
      sus(); sesAd = ad; ses = new Audio("anlatim/ses/" + ad + ".mp3?v=1"); var q = ses.play(); if (q && q.catch) q.catch(function () {});
    }
    var i = 0, oynuyor = false, basla = 0, gecen = 0, zam = null, bekliyor = false, canli = {};
    var toplam = S.reduce(function (a, x) { return a + x.s; }, 0);
    yer.innerHTML = '<div class="ha"><div class="ha-sahne"' + (A.arka ? ' style="background:' + A.arka + '"' : "") + '></div><div class="ha-alt" aria-live="polite"></div><div class="ha-sor" hidden></div><div class="ha-cubuk"><i></i></div><div class="ha-dug"><button type="button" data-ha="oynat">▶ Oynat</button><button type="button" class="ik" data-ha="geri">◀ Önceki</button><button type="button" class="ik" data-ha="ileri">Sonraki ▶</button><button type="button" class="ik" data-ha="bastan">↺ Baştan</button>' + (varSes ? '<button type="button" class="ik" data-ha="ses">🔊 Ses açık</button>' : "") + '</div></div>';
    var sahne = yer.querySelector(".ha-sahne"), alt = yer.querySelector(".ha-alt"), sorK = yer.querySelector(".ha-sor"), cub = yer.querySelector(".ha-cubuk i"), oyn = yer.querySelector('[data-ha="oynat"]');
    function ciz() {
      var x = S[i], yeni = {};
      (x.o || []).forEach(function (n) {
        var el = canli[n.k];
        if (!el) { el = document.createElement("div"); el.className = "ha-o " + n.c; el.innerHTML = '<span class="ha-i ' + n.g + '" style="--d:' + n.d + 's">' + n.h + "</span>"; el._h = n.h; sahne.appendChild(el); }
        else if (el._h !== n.h) { el.firstChild.innerHTML = n.h; el._h = n.h; el.className = "ha-o " + n.c; }
        el.style.left = n.x + "%"; el.style.top = n.y + "%";
        yeni[n.k] = el;
      });
      Object.keys(canli).forEach(function (k) { if (!yeni[k]) { var e = canli[k]; e.classList.add("cik"); setTimeout(function () { if (e.parentNode) e.parentNode.removeChild(e); }, 400); } });
      canli = yeni;
      alt.textContent = x.t;
      bekliyor = false; sorK.hidden = true; sorK.innerHTML = "";
      if (x.sor) {
        bekliyor = !V; sorK.hidden = false;
        x.sor.sec.forEach(function (m, j) { var b = document.createElement("button"); b.type = "button"; b.textContent = m; b.addEventListener("click", function () { if (j === x.sor.d) { b.className = "dogru"; alt.textContent = x.sor.iyi || "Doğru! 🎉"; bekliyor = false; cal(x.ses + "-iyi", true); setTimeout(function () { if (S[i] === x) sonraki(true); }, sesli && SL[x.ses + "-iyi"] ? SL[x.ses + "-iyi"] * 1000 + 700 : 1600); } else { b.className = "yanlis"; alt.textContent = x.sor.kotu || "Bir daha düşün. İpucu sahnede!"; cal(x.ses + "-kotu", true); } }); sorK.appendChild(b); });
      }
      ilerle();
    }
    function onceki() { var a = 0; for (var k = 0; k < i; k++) a += S[k].s; return a; }
    function ilerle() { var g = oynuyor && !bekliyor ? gecen + (Date.now() - basla) / 1000 : gecen; cub.style.width = Math.min(100, ((onceki() + Math.min(g, S[i].s)) / toplam) * 100) + "%"; }
    function dugme() { oyn.textContent = oynuyor ? "⏸ Duraklat" : i === S.length - 1 && gecen >= S[i].s ? "↺ Yeniden izle" : "▶ Oynat"; }
    function kur() {
      clearTimeout(zam); if (!oynuyor) { if (ses) ses.pause(); return; }
      cal(S[i].ses, gecen === 0);
      if (bekliyor) return;
      basla = Date.now();
      zam = setTimeout(function () {
        var x = S[i];
        if (V && x.sor) { // videoda soru: biraz düşünme süresi, sonra doğru cevap gösterilir
          zam = setTimeout(function () {
            sorK.children[x.sor.d].className = "dogru"; alt.textContent = x.sor.iyi || "Doğru!"; cal(x.ses + "-iyi", true);
            zam = setTimeout(function () { sonraki(false); }, ((SL[x.ses + "-iyi"] || 2) + 1.2) * 1000);
          }, 3500);
          return;
        }
        sonraki(false);
      }, Math.max(0, S[i].s - gecen) * 1000);
    }
    function sonraki(zorla) {
      gecen = 0;
      if (i < S.length - 1) { i++; ciz(); if (zorla) oynuyor = true; kur(); } else { oynuyor = false; gecen = S[i].s; ilerle(); sus(); if (V) V.bitti(); }
      dugme();
    }
    function git(n) { i = Math.max(0, Math.min(S.length - 1, n)); gecen = 0; ciz(); kur(); dugme(); }
    yer.addEventListener("click", function (e) {
      var b = e.target.closest("[data-ha]"); if (!b) return;
      var ne = b.getAttribute("data-ha");
      if (ne === "oynat") {
        if (oynuyor) { if (!bekliyor) gecen += (Date.now() - basla) / 1000; oynuyor = false; clearTimeout(zam); if (ses) ses.pause(); }
        else { if (i === S.length - 1 && gecen >= S[i].s) { i = 0; gecen = 0; ciz(); } oynuyor = true; kur(); }
        dugme();
      } else if (ne === "ses") { sesli = !sesli; b.textContent = sesli ? "🔊 Ses açık" : "🔇 Ses kapalı"; if (sesli) { if (oynuyor) cal(S[i].ses, true); } else sus(); }
      else if (ne === "geri") git(i - 1); else if (ne === "ileri") git(i + 1); else git(0);
    });
    var sayac = setInterval(function () { if (!document.body.contains(sahne)) { clearInterval(sayac); clearTimeout(zam); sus(); return; } ilerle(); }, 200);
    ciz(); oynuyor = true; kur(); dugme();
  };
})();
