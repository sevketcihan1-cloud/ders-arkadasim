/* 5-8. sınıf resimleri. Her işlev çizimin SVG'sini döndürür; türler kurulum/ICERIK_5-8.md'de anlatılır. */
(function () {
  "use strict";
  var M = "var(--murekkep)", D = "var(--ders)", K = "var(--kagit)", A = "color-mix(in srgb, var(--ders) 22%, var(--kagit))";
  var RENK = ["var(--ders)", "#f2b01e", "#1b8048", "#c2410c", "#7440bf", "#0c8585"];
  function S(w, h, ic) { return '<svg viewBox="0 0 ' + w + " " + h + '" width="' + w + '" height="' + h + '" role="img" font-family="Nunito,sans-serif">' + ic + "</svg>"; }
  function e(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function Y(x, y, t, b, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" text-anchor="' + (o.yer || "middle") + '" font-size="' + (b || 13) + '" font-weight="' + (o.kalin === false ? 600 : 800) + '" fill="' + (o.renk || M) + '">' + e(t) + "</text>"; }
  function C(x1, y1, x2, y2, k, r, t) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (r || M) + '" stroke-width="' + (k || 3) + '" stroke-linecap="round"' + (t ? ' stroke-dasharray="' + t + '"' : "") + "/>"; }
  function R(x, y, w, h, f, k, rx) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 0) + '" fill="' + (f || K) + '" stroke="' + M + '" stroke-width="' + (k === undefined ? 2 : k) + '"/>'; }
  function N(x, y, r, f, k) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (f || K) + '" stroke="' + M + '" stroke-width="' + (k === undefined ? 3 : k) + '"/>'; }
  /* Uzun yazıyı satırlara böler */
  function bol(t, en) { var l = [], s = ""; String(t).split(" ").forEach(function (w) { if (s && (s + " " + w).length > en) { l.push(s); s = w; } else s = s ? s + " " + w : w; }); l.push(s); return l; }
  function ok(x1, y1, x2, y2) { var a = Math.atan2(y2 - y1, x2 - x1), p = function (d) { return (x2 - 10 * Math.cos(a + d)).toFixed(1) + "," + (y2 - 10 * Math.sin(a + d)).toFixed(1); }; return C(x1, y1, x2, y2, 3) + '<polygon points="' + x2 + "," + y2 + " " + p(0.5) + " " + p(-0.5) + '" fill="' + M + '"/>'; }

  window.RESIM58 = {
    kareli: function (r) {
      var b = Math.min(30, 320 / r.en), n = r.boyali === undefined ? r.en * r.boy : r.boyali, ic = "", i = 0;
      for (var y = 0; y < r.boy; y++) for (var x = 0; x < r.en; x++) ic += R(2 + x * b, 2 + y * b, b, b, i++ < n ? A : K, 1.5);
      return S(r.en * b + 4, r.boy * b + 4, ic);
    },
    yuzluk: function (r) { var ic = ""; for (var i = 0; i < 100; i++) ic += R(2 + (i % 10) * 17, 2 + Math.floor(i / 10) * 17, 17, 17, i < r.n ? D : K, 1); return S(174, 174, ic); },
    olculu: function (r) {
      var w = r.ad === "kare" ? 120 : 190, h = r.ad === "kare" ? 120 : 105;
      return S(w + 110, h + 46, R(55, 30, w, h, A, 3) + Y(55 + w / 2, 21, r.en, 15) + '<text x="' + (55 + w + 10) + '" y="' + (35 + h / 2) + '" font-size="15" font-weight="800" fill="' + M + '">' + e(r.boy) + "</text>");
    },
    cubukmodel: function (r) {
      var sol = r.satir.some(function (s) { return s.ad; }) ? 84 : 10, en = 0, ic = "", y = r.toplam ? 38 : 8;
      r.satir.forEach(function (s) { en = Math.max(en, s.parca.reduce(function (a, p) { return a + p.oran; }, 0)); });
      var b = 270 / en;
      if (r.toplam) ic += '<path d="M' + sol + " 32 V24 H" + (sol + 270) + ' V32" fill="none" stroke="' + M + '" stroke-width="2"/>' + Y(sol + 135, 17, r.toplam, 14);
      r.satir.forEach(function (s) {
        var x = sol; if (s.ad) ic += Y(sol - 8, y + 26, s.ad, s.ad.length > 10 ? 10 : 13, { yer: "end" });
        s.parca.forEach(function (p) { var w = p.oran * b; ic += R(x, y, w, 40, p.dolu ? A : K, 2) + Y(x + w / 2, y + 25, p.m, p.m.length * 8 > w ? Math.max(8, w / p.m.length * 1.5) : 14); x += w; });
        y += 50;
      });
      return S(sol + 282, y, ic);
    },
    dogrular: function (r) {
      if (r.durum === "paralel") return S(240, 120, C(15, 35, 225, 35, 4) + C(15, 85, 225, 85, 4) + Y(228, 24, "d", 14) + Y(228, 74, "k", 14));
      var t = (r.durum === "dik" ? 90 : r.derece) * Math.PI / 180, dx = 68 * Math.cos(t), dy = 68 * Math.sin(t);
      var ic = C(20, 80, 220, 80, 4) + C((120 - dx).toFixed(1), (80 + dy).toFixed(1), (120 + dx).toFixed(1), (80 - dy).toFixed(1), 4);
      if (r.durum === "dik") ic += '<path d="M120 62 H138 V80" fill="none" stroke="' + D + '" stroke-width="3"/>';
      else { var q = 30; ic += '<path d="M' + (120 + q) + " 80 A" + q + " " + q + " 0 0 0 " + (120 + q * Math.cos(t)).toFixed(1) + " " + (80 - q * Math.sin(t)).toFixed(1) + '" fill="none" stroke="' + D + '" stroke-width="3"/>' + Y((120 + 54 * Math.cos(t / 2)).toFixed(1), (84 - 48 * Math.sin(t / 2)).toFixed(1), r.derece + "°", 14); }
      return S(240, 160, ic);
    },
    cember: function (r) {
      var ic = N(90, 90, 74, "none", 4) + N(90, 90, 4, M, 0), t = r.m || "";
      if (r.goster === "yaricap") ic += C(90, 90, 164, 90, 4, D) + Y(128, 82, t, 14);
      else if (r.goster === "cap") ic += C(16, 90, 164, 90, 4, D) + N(90, 90, 4, M, 0) + Y(90, 80, t, 14);
      else if (r.goster === "kiris") ic += C(37, 38, 143, 38, 4, D) + Y(90, 58, t, 14);
      else ic += Y(90, 78, t || "O", 15);
      return S(180, 180, ic);
    },
    pasta: function (r) {
      var top = r.veri.reduce(function (a, v) { return a + v[1]; }, 0), a = -Math.PI / 2, ic = r.baslik ? Y(160, 16, r.baslik, Math.min(13, 560 / r.baslik.length)) : "";
      r.veri.forEach(function (v, i) {
        var b = a + v[1] / top * 2 * Math.PI, o = (a + b) / 2;
        ic += '<path d="M90 110 L' + (90 + 76 * Math.cos(a)).toFixed(1) + " " + (110 + 76 * Math.sin(a)).toFixed(1) + " A76 76 0 " + (b - a > Math.PI ? 1 : 0) + " 1 " + (90 + 76 * Math.cos(b)).toFixed(1) + " " + (110 + 76 * Math.sin(b)).toFixed(1) + ' Z" fill="' + RENK[i] + '" stroke="var(--kagit)" stroke-width="3"/>';
        ic += R(184, 42 + i * 26, 16, 16, RENK[i], 0, 4) + Y(206, 55 + i * 26, v[0] + ": " + String(v[1]).replace(".", ","), 13, { yer: "start" }); a = b;
      });
      return S(340, 200, ic);
    },
    akis: function (r) {
      var y = 4, ic = "", W = 320;
      r.adim.forEach(function (t, i) {
        var l = bol(t, 36), h = 18 + l.length * 18;
        if (i) { ic += ok(W / 2, y, W / 2, y + 20); y += 22; }
        ic += R(6, y, W - 12, h, A, 2, 12); l.forEach(function (s, j) { ic += Y(W / 2, y + 22 + j * 18, s, 14); }); y += h;
      });
      return S(W, y + 4, ic);
    },
    // akış şeması: adim [{s: "uc" | "veri" | "islem" | "karar", m, hayir}]; karar kutusunda "Evet" aşağı, "Hayır" sağa gider
    sema: function (r) {
      var y = 4, ic = "", karar = r.adim.some(function (a) { return a.s === "karar"; }), W = karar ? 350 : 250, X = karar ? 115 : 125, son = 0;
      r.adim.forEach(function (a, i) {
        var l = bol(a.m, a.s === "karar" ? 15 : 22), h = (a.s === "karar" ? 46 : 18) + l.length * 18, g = 105, o = y + h / 2, f = '" fill="' + (a.s === "karar" ? A : K) + '" stroke="' + M + '" stroke-width="2" stroke-linejoin="round"/>';
        if (a.s === "uc") ic += '<ellipse cx="' + X + '" cy="' + o + '" rx="70" ry="' + h / 2 + f;
        else if (a.s === "islem") ic += R(X - g, y, 2 * g, h, K, 2, 0);
        else ic += '<polygon points="' + (a.s === "veri" ? [[X - g + 14, y], [X + g, y], [X + g - 14, y + h], [X - g, y + h]] : [[X, y], [X + g, o], [X, y + h], [X - g, o]]).map(function (p) { return p.join(","); }).join(" ") + f;
        l.forEach(function (s, j) { ic += Y(X, o + 5 + (j - (l.length - 1) / 2) * 18, s, 13); });
        if (a.s === "karar" && a.hayir) { var hl = bol(a.hayir, 13), hh = 16 + hl.length * 17, ty = o + h / 2 + 10; ic += C(X + g, o, 290, o, 3) + ok(290, o, 290, ty) + Y(256, o - 7, "Hayır", 12) + R(236, ty, 108, hh, K, 2, 0); hl.forEach(function (s, j) { ic += Y(290, ty + 20 + j * 17, s, 12); }); son = ty + hh; }
        y += h; if (i < r.adim.length - 1) { ic += ok(X, y, X, y + 24); if (a.s === "karar") ic += Y(X - 22, y + 16, "Evet", 12); y += 26; }
      });
      return S(W, Math.max(y, son) + 4, ic);
    },
    // ölçekli çokgen: k [[ad, x, y]] (y yukarı), kenar/aci köşe sırasıyla yazı, kos köşegenler, yuk [köşe no, dikme ayağının x'i, yazı]
    geo: function (r) {
      var xs = r.k.map(function (p) { return p[1]; }), ys = r.k.map(function (p) { return p[2]; }), n = r.k.length;
      if (r.yuk) xs.push(r.yuk[1]);
      var x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys), b = Math.min(230 / (x1 - x0), 150 / (y1 - y0)), W = (x1 - x0) * b + 100, H = (y1 - y0) * b + 64;
      var P = r.k.map(function (p) { return [50 + (p[1] - x0) * b, 32 + (y1 - p[2]) * b]; }), cx = 0, cy = 0, ic = "";
      P.forEach(function (p) { cx += p[0] / n; cy += p[1] / n; });
      var it = function (x, y, d) { var u = Math.hypot(x - cx, y - cy) || 1; return [x + (x - cx) / u * d, y + (y - cy) / u * d]; };
      ic += '<polygon points="' + P.map(function (p) { return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(" ") + '" fill="' + A + '" stroke="' + M + '" stroke-width="3" stroke-linejoin="round"/>';
      if (r.kos) { ic += C(P[0][0], P[0][1], P[2][0], P[2][1], 2.5, D) + C(P[1][0], P[1][1], P[3][0], P[3][1], 2.5, D); }
      if (r.yuk) {
        var T = P[r.yuk[0]], fx = 50 + (r.yuk[1] - x0) * b, fy = 32 + (y1 - y0) * b, alt = P.filter(function (p) { return Math.abs(p[1] - fy) < 1; }).map(function (p) { return p[0]; }), a0 = Math.min.apply(null, alt), a1 = Math.max.apply(null, alt), yon = fx > (a0 + a1) / 2 ? -1 : 1;
        if (fx < a0 - 1) ic += C(fx, fy, a0, fy, 2, M, "6 6"); if (fx > a1 + 1) ic += C(a1, fy, fx, fy, 2, M, "6 6");
        ic += C(T[0], T[1], fx, fy, 2.5, "#c2410c", "6 6") + '<path d="M' + (fx + yon * 11) + " " + fy + "v-11h" + -yon * 11 + '" fill="none" stroke="#c2410c" stroke-width="2"/>';
        if (fx < a0 - 1 || fx > a1 + 1) yon = -yon;
        if (r.yuk[2]) ic += '<text x="' + (fx + yon * 8) + '" y="' + ((T[1] + fy) / 2 + 5) + '" text-anchor="' + (yon > 0 ? "start" : "end") + '" font-size="14" font-weight="800" fill="#c2410c">' + e(r.yuk[2]) + "</text>";
      }
      r.k.forEach(function (p, i) {
        var q = it(P[i][0], P[i][1], 15), s = P[(i + 1) % n], mx = (P[i][0] + s[0]) / 2, my = (P[i][1] + s[1]) / 2, t = (r.kenar || [])[i], a = (r.aci || [])[i];
        if (p[0]) ic += Y(q[0], q[1] + 5, p[0], 14);
        if (t) { var ux = s[1] - P[i][1], uy = P[i][0] - s[0], l = Math.hypot(ux, uy); if ((mx - cx) * ux + (my - cy) * uy < 0) { ux = -ux; uy = -uy; } ic += Y(mx + ux / l * 16, my + uy / l * 14 + 5, t, 13, { yer: ux / l > .5 ? "start" : ux / l < -.5 ? "end" : "middle" }); }
        if (a) { var v = it(P[i][0], P[i][1], -(a.length > 3 ? 32 : 28)); ic += Y(v[0], v[1] + 5, a, 13); }
      });
      if (r.kos) ic += Y(cx + 11, cy - 8, "O", 13);
      return S(Math.round(W), Math.round(H), ic);
    },
    // iki paralel doğru ve kesen; ust/alt açı yazıları: [sağ üst, sol üst, sol alt, sağ alt]
    kesen: function (r) {
      var a = r.derece * Math.PI / 180, k = 100 / Math.tan(a), ic = "", ux = 170 + k / 2, ax = 170 - k / 2, t = 42 / Math.tan(a);
      [[70, "d"], [170, "k"]].forEach(function (d) { ic += C(22, d[0], 318, d[0], 3) + Y(332, d[0] + 5, d[1], 14); });
      ic += C(ax - t, 212, ux + t, 28, 3, D);
      [[ux, 70, r.ust], [ax, 170, r.alt]].forEach(function (p) {
        (p[2] || []).forEach(function (m, i) { if (!m) return; var o = [a / 2, (Math.PI + a) / 2, Math.PI + a / 2, (3 * Math.PI + a) / 2 - 0][i]; if (i === 3) o = Math.PI + (Math.PI + a) / 2; var w = i % 2 ? Math.PI - a : a, u = Math.max(27, 13 / Math.sin(w / 2)); ic += Y(p[0] + u * Math.cos(o), p[1] - u * Math.sin(o) + 5, m, 13); });
      });
      return S(350, 228, ic);
    },
    // cisme etki eden kuvvetler; sol/sag/yukari/asagi [[yazı, büyüklük]], okların boyu büyüklükle orantılı
    kuvvet: function (r) {
      var en = 0, ic = "", yan = Math.max((r.sol || []).length, (r.sag || []).length, 1), dik = (r.yukari || r.asagi) ? 1 : 0, h = Math.max(56, yan * 34), ust = r.yukari ? 92 : 22, H = ust + h + (r.asagi ? 92 : 22), cy = ust + h / 2;
      ["sol", "sag", "yukari", "asagi"].forEach(function (y) { (r[y] || []).forEach(function (k) { en = Math.max(en, k[1]); }); });
      ic += R(135, ust, 70, h, A, 2.5, 6) + Y(170, cy + 5, r.cisim || "", r.cisim && r.cisim.length > 7 ? 11 : 13);
      [["sol", -1, 135], ["sag", 1, 205]].forEach(function (y) { var l = r[y[0]] || []; l.forEach(function (k, i) { var o = cy + (i - (l.length - 1) / 2) * 34, u = Math.max(26, 112 * k[1] / en); ic += N(y[2], o, 3, M, 0) + ok(y[2], o, y[2] + y[1] * u, o) + Y(y[2] + y[1] * (u / 2 + 2), o - 8, k[0], 13); }); });
      [["yukari", -1, ust], ["asagi", 1, ust + h]].forEach(function (y) { (r[y[0]] || []).forEach(function (k) { var u = Math.max(26, 76 * k[1] / en); ic += N(170, y[2], 3, M, 0) + ok(170, y[2], 170, y[2] + y[1] * u) + Y(180, y[2] + y[1] * u / 2 + 5, k[0], 13, { yer: "start" }); }); });
      return S(340, H, ic);
    },
    // Güneş ya da Ay tutulması (boyutlar ölçekli değil); adsiz: gök cisimlerinin adı yazılmaz
    tutulma: function (r) {
      var g = r.ad === "gunes", yz = function (x, t) { return r.adsiz ? "" : Y(x, 128, t, 13); }, ic = N(42, 60, 34, "#f2b01e", 2) + yz(42, "Güneş");
      if (g) ic += '<polygon points="190,51 290,57 290,63 190,69" fill="' + M + '" opacity=".45"/>' + N(190, 60, 9, "#8b93a7", 2) + N(310, 60, 24, "#4f8fd9", 2) + '<ellipse cx="290" cy="60" rx="4" ry="7" fill="#1b2440"/>' + yz(190, "Ay") + yz(310, "Dünya");
      else ic += '<polygon points="190,36 340,54 340,66 190,84" fill="' + M + '" opacity=".35"/>' + N(190, 60, 24, "#4f8fd9", 2) + N(300, 60, 9, "#b5573a", 2) + yz(190, "Dünya") + yz(300, "Ay");
      ic += C(82, 60, 150, 60, 2, "#f2b01e", "5 5");
      return S(350, r.adsiz ? 104 : 138, ic);
    },
    // ışığın düz aynada yansıması: aci = gelme açısı; gel/yan/yuzey açı yazıları; ad: [gelen, yansıyan, normal] yazıları
    yansima: function (r) {
      var a = r.aci * Math.PI / 180, L = Math.min(150, 130 / Math.max(Math.sin(a), 0.01)), dx = L * Math.sin(a), dy = L * Math.cos(a), O = 190, ic = "", ad = r.ad || ["gelen ışın", "yansıyan ışın", "normal"], T = "#c2410c";
      for (var i = 0; i < 17; i++) ic += C(26 + i * 18, O + 12, 36 + i * 18, O + 2, 1.5);
      ic += C(20, O, 320, O, 4) + Y(298, O + 30, "ayna", 13) + C(170, O, 170, 26, 2, M, "6 6") + Y(170, 18, ad[2], 13);
      ic += ok(170 - dx, O - dy, 170 - dx * .42, O - dy * .42) + C(170 - dx * .5, O - dy * .5, 170, O, 3) + ok(170, O, 170 + dx, O - dy);
      ic += Y(Math.max(44, 170 - dx), O - dy - 9, ad[0], 13) + Y(Math.min(292, 170 + dx), O - dy - 9, ad[1], 13);
      var y = function (o, t, u) { return t ? '<text x="' + (170 + u * Math.sin(o)) + '" y="' + (O - u * Math.cos(o) + 5) + '" text-anchor="middle" font-size="14" font-weight="800" fill="' + T + '">' + e(t) + "</text>" : ""; };
      ic += y(-a / 2, r.gel, Math.max(52, 17 / Math.sin(a / 2))) + y(a / 2, r.yan, Math.max(52, 17 / Math.sin(a / 2))) + y(-(a + Math.PI / 2) / 2, r.yuzey, Math.max(46, 17 / Math.sin((Math.PI / 2 - a) / 2)));
      return S(340, 226, ic);
    },
    // paralel ışınların aynadan yansıması; ad: duz, cukur, tumsek
    ayna: function (r) {
      var ic = "", sek = { duz: "M210 20V160", cukur: "M190 20Q250 90 190 160", tumsek: "M230 20Q170 90 230 160" }[r.ad];
      [45, 90, 135].forEach(function (y, i) {
        var s = (i - 1), x = r.ad === "duz" ? 210 : r.ad === "cukur" ? (s ? 211 : 220) : (s ? 209 : 200);
        ic += ok(20, y, 120, y) + C(110, y, x, y, 3);
        if (r.ad === "cukur") ic += s ? ok(x, y, 110, 90 - s * 22 * (x - 110) / (x - 110)) : ""; else if (r.ad === "tumsek") ic += s ? ok(x, y, 120, y + s * 36) : "";
      });
      if (r.ad === "cukur") { ic = ""; [45, 90, 135].forEach(function (y, i) { var s = i - 1, x = s ? 211 : 220; ic += ok(20, y, 110, y) + C(100, y, x, y, 3); if (s) ic += '<g stroke-dasharray="none">' + ok(x, y, 130, 90 - s * 11).replace(/var\(--murekkep\)/g, "#c2410c") + "</g>"; }); ic += N(147, 90, 5, "#f2b01e", 2); }
      if (r.ad === "tumsek") ic = ic.replace(/(<line x1="209"[^>]*stroke=")[^"]*/g, "$1#c2410c");
      if (r.ad === "duz") { ic = ""; [40, 90, 140].forEach(function (y) { ic += ok(20, y, 120, y) + C(110, y, 210, y, 3); }); }
      ic += '<path d="' + sek + '" fill="none" stroke="' + D + '" stroke-width="6" stroke-linecap="round"/>';
      return S(270, 178, ic);
    },
    // beyaz ışığın prizmada renklere ayrılması
    prizma: function () {
      var R7 = ["#e02b2b", "#f2811d", "#f2c81e", "#2f9e44", "#2b7be0", "#4b3fb5", "#8a3fc0"], ic = "";
      R7.forEach(function (c, i) { ic += '<polygon points="' + [[186, 84 + i * 3], [330, 62 + i * 15], [330, 77 + i * 15], [186, 87 + i * 3]].map(function (p) { return p.join(","); }).join(" ") + '" fill="' + c + '"/>'; });
      ic += ok(14, 118, 112, 96) + Y(56, 92, "beyaz ışık", 13) + '<polygon points="150,20 220,150 80,150" fill="' + A + '" fill-opacity=".85" stroke="' + M + '" stroke-width="3" stroke-linejoin="round"/>' + Y(150, 170, "prizma", 13) + Y(290, 52, "kırmızı", 12) + Y(296, 186, "mor", 12);
      return S(340, 194, ic);
    },
    // çizgi grafiği: veri [[ad, sayı]]
    cizgi: function (r) {
      var v = r.veri, n = v.length, en = Math.max.apply(null, v.map(function (x) { return x[1]; })) || 1, ar = Math.min(62, 270 / n), W = 64 + n * ar, ic = "", P = v.map(function (x, i) { return [58 + ar * (i + .25), 168 - x[1] / en * 118]; });
      if (r.baslik) ic += Y(W / 2, 16, r.baslik, Math.min(13, W * 1.75 / r.baslik.length));
      ic += C(38, 26, 38, 168, 2) + C(38, 168, W - 6, 168, 2);
      P.forEach(function (p, i) { if (i) ic += C(P[i - 1][0], P[i - 1][1], p[0], p[1], 3.5, D); });
      P.forEach(function (p, i) { ic += C(p[0], 165, p[0], 171, 2) + N(p[0], p[1], 5, D, 2) + Y(p[0], p[1] - 11, String(v[i][1]).replace(".", ","), 13) + Y(p[0], 187, v[i][0], Math.min(12, ar * 1.6 / String(v[i][0]).length)); });
      return S(W, 196, ic);
    },
    zaman: function (r) {
      var ic = "", y = 18; r.olay.forEach(function (o, i) {
        var l = bol(o[1], 24); if (i < r.olay.length - 1) ic += C(112, y, 112, y + Math.max(40, l.length * 18 + 14), 4, D);
        ic += Y(96, y + 5, o[0], 13, { yer: "end" }) + N(112, y, 7, D, 2); l.forEach(function (s, j) { ic += Y(128, y + 5 + j * 18, s, 13, { yer: "start", kalin: false }); }); y += Math.max(40, l.length * 18 + 14);
      });
      return S(330, y - 10, ic);
    },
    venn: function (r) {
      var ic = '<ellipse cx="125" cy="105" rx="115" ry="78" fill="' + A + '" stroke="' + M + '" stroke-width="3"/><ellipse cx="255" cy="105" rx="115" ry="78" fill="color-mix(in srgb, #f2b01e 22%, transparent)" stroke="' + M + '" stroke-width="3"/>' + Y(90, 18, r.a, 15) + Y(290, 18, r.b, 15);
      function yaz(l, x, en) { var s = []; l.forEach(function (t) { s = s.concat(bol(t, en)); }); s.forEach(function (t, i) { ic += Y(x, 110 + (i - (s.length - 1) / 2) * 18, t, 12); }); }
      yaz(r.ayriA, 73, 13); yaz(r.ortak, 190, 11); yaz(r.ayriB, 307, 13); return S(380, 190, ic);
    },
    devre: function (r) {
      var W = 300, ic = "", sol = 40, sag = 260, ust = 36, alt = 136, i, x, g = r.pil * 26, bx = 150 - g / 2;
      ic += C(sol, alt, bx, alt) + C(bx + g, alt, 205, alt) + C(sol, alt, sol, ust) + C(sag, ust, sag, alt) + C(242, alt, sag, alt);
      for (i = 0; i < r.pil; i++) { x = bx + i * 26; ic += C(x + 6, alt - 16, x + 6, alt + 16, 3) + C(x + 16, alt - 8, x + 16, alt + 8, 6) + C(x, alt, x + 6, alt) + C(x + 16, alt, x + 26, alt); }
      ic += N(205, alt, 4, M, 0) + N(242, alt, 4, M, 0) + (r.anahtar ? C(205, alt, 242, alt, 4, D) : C(205, alt, 236, alt - 20, 4, D));
      var ar = (sag - sol) / (r.ampul + 1), on = sol;
      for (i = 1; i <= r.ampul; i++) { x = sol + ar * i; ic += C(on, ust, x - 17, ust); ic += N(x, ust, 17, r.anahtar ? "#ffe27a" : K, 3) + C(x - 12, ust - 12, x + 12, ust + 12, 2) + C(x + 12, ust - 12, x - 12, ust + 12, 2); on = x + 17; }
      return S(W, 166, ic + C(on, ust, sag, ust));
    },
    ay: function (r) {
      var e1 = { yeniay: 0, "hilal-buyuyen": 1, ilkdordun: 2, "siskin-buyuyen": 3, dolunay: 4, "siskin-kuculen": 5, sondordun: 6, "hilal-kuculen": 7 }[r.evre], Q = 58, ic = '<rect width="160" height="150" rx="16" fill="#16213d"/><circle cx="80" cy="75" r="58" fill="#3a4666"/>';
      if (e1 === 4) ic += '<circle cx="80" cy="75" r="58" fill="#f7efcf"/>';
      else if (e1) { var sag = e1 < 4, siskin = e1 === 3 || e1 === 5, dor = e1 === 2 || e1 === 6, x = dor ? 0 : Q * 0.55; ic += '<path d="M80 17 A58 58 0 0 ' + (sag ? 1 : 0) + " 80 133 " + (dor ? "Z" : "A" + x.toFixed(1) + " 58 0 0 " + ((siskin ? sag : !sag) ? 1 : 0) + ' 80 17 Z') + '" fill="#f7efcf"/>'; }
      return S(160, 150, ic);
    },
    olasilik: function (r) { var x = 30 + r.yer * 300; return S(360, 88, C(30, 44, 330, 44, 5) + C(30, 34, 30, 54) + C(180, 36, 180, 52) + C(330, 34, 330, 54) + N(x, 44, 10, D, 2) + Y(34, 76, "İmkânsız (0)", 12) + Y(326, 76, "Kesin (1)", 12) + Y(180, 76, "Yarı yarıya", 12)); },
    dinamometre: function (r) {
      var n = r.son <= 12 ? Math.ceil(r.son) : 10, d = r.son / n, ic = C(60, 4, 60, 20) + R(38, 20, 44, 150, A, 3, 8), y = function (v) { return 34 + v / r.son * 120; };
      for (var i = 0; i <= n; i++) ic += C(66, y(i * d), 78, y(i * d), 2) + Y(94, y(i * d) + 4, String(+(i * d).toFixed(2)).replace(".", ","), 11, { yer: "start" });
      return S(140, 226, ic + C(44, y(r.deger).toFixed(1), 66, y(r.deger).toFixed(1), 5, "var(--yanlis)") + C(60, 170, 60, 186) + '<path d="M60 186 q12 4 8 16 q-6 10 -16 2" fill="none" stroke="' + M + '" stroke-width="3"/>' + Y(110, 216, "newton", 12));
    },
    hucre: function (r) {
      var b = r.ad === "bitki", ic = b ? R(8, 12, 200, 140, "#cfe8c4", 6, 10) + R(16, 20, 184, 124, "#eef8e8", 2, 8) + '<ellipse cx="125" cy="95" rx="62" ry="38" fill="#cfe4f7" stroke="' + M + '" stroke-width="2"/><ellipse cx="45" cy="118" rx="14" ry="8" fill="#3f9b46"/><ellipse cx="170" cy="38" rx="14" ry="8" fill="#3f9b46"/><ellipse cx="90" cy="36" rx="14" ry="8" fill="#3f9b46"/>' + N(48, 62, 20, "#c9a3e0", 2)
        : '<ellipse cx="108" cy="82" rx="98" ry="70" fill="#fdeee2" stroke="' + M + '" stroke-width="4"/>' + N(108, 82, 26, "#c9a3e0", 2) + N(52, 100, 8, "#cfe4f7", 2) + N(160, 60, 7, "#cfe4f7", 2);
      var et = b ? [["Hücre duvarı", 22, 206, 22], ["Hücre zarı", 44, 200, 46], ["Kloroplast", 70, 178, 42], ["Koful", 94, 180, 94], ["Sitoplazma", 118, 186, 130], ["Çekirdek", 142, 60, 76]] : [["Hücre zarı", 36, 190, 44], ["Koful", 64, 166, 62], ["Çekirdek", 92, 132, 88], ["Sitoplazma", 122, 150, 118]];
      et.forEach(function (x) { ic += C(236, x[1], x[2], x[3], 1.5) + Y(240, x[1] + 4, x[0], 12, { yer: "start" }); }); return S(330, 166, ic);
    }
  };
})();
