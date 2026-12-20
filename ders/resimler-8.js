/* 8. sınıf için eklenen çizimler. Yardımcılar resimler.js'ten gelir; alanlar kurulum/ICERIK_5-8.md'de anlatılır. */
(function () {
  "use strict";
  var c = window.CIZIM, S = c.S, e = c.e, Y = c.Y, C = c.C, R = c.R, N = c.N, bol = c.bol, ok = c.ok, M = c.M, D = c.D, K = c.K, A = c.A, Z = window.RESIM58;
  var KIR = "#c2410c", YES = "#1b8048", MOR = "#7440bf", SU = "color-mix(in srgb, #2a7fd4 35%, var(--kagit))", SARI = "#f2c94c", SOLUK = "color-mix(in srgb, var(--murekkep) 18%, var(--kagit))";
  var GR = [D, KIR, YES];
  function cok(k, f, r, g) { return '<polygon points="' + k.map(function (p) { return (+p[0]).toFixed(1) + "," + (+p[1]).toFixed(1); }).join(" ") + '" fill="' + (f || "none") + '" stroke="' + (r || M) + '" stroke-width="' + (g === undefined ? 2.5 : g) + '" stroke-linejoin="round"/>'; }
  function yol(d, r, g, t, f) { return '<path d="' + d + '" fill="' + (f || "none") + '" stroke="' + (r || M) + '" stroke-width="' + (g || 2.5) + '" stroke-linejoin="round" stroke-linecap="round"' + (t ? ' stroke-dasharray="' + t + '"' : "") + "/>"; }
  function elips(x, y, rx, ry, f, g) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + (f || "none") + '" stroke="' + M + '" stroke-width="' + (g === undefined ? 2.5 : g) + '"/>'; }
  function okR(x1, y1, x2, y2, r, g) { var a = Math.atan2(y2 - y1, x2 - x1), p = function (d) { return [x2 - 11 * Math.cos(a + d), y2 - 11 * Math.sin(a + d)]; }; return C(x1, y1, x2 - 6 * Math.cos(a), y2 - 6 * Math.sin(a), g || 3.5, r) + cok([[x2, y2], p(0.5), p(-0.5)], r || M, r || M, 1); }
  function sy(n) { return String(Math.round(n * 1000) / 1000).replace("-", "−").replace(".", ","); }
  function esle(h) { return { A: "T", T: "A", G: "S", S: "G" }[h]; }

  /* koordinat düzlemi ve sayı eksenli grafik: her adım eşit karedir */
  Z.koordinat = function (r) {
    var ax = r.adimx || 1, ay = r.adimy || 1, nx = Math.round((r.x[1] - r.x[0]) / ax), ny = Math.round((r.y[1] - r.y[0]) / ay), b = Math.min(30, 300 / nx, 300 / ny), sol = 46, ust = 30;
    var X = function (v) { return sol + (v - r.x[0]) / ax * b; }, T = function (v) { return ust + (r.y[1] - v) / ay * b; }, ic = "", i, ox = r.x[0] <= 0 && r.x[1] >= 0 ? 0 : r.x[0], oy = r.y[0] <= 0 && r.y[1] >= 0 ? 0 : r.y[0], sag = X(r.x[1]), alt = T(r.y[0]);
    for (i = 0; i <= nx; i++) ic += C(X(r.x[0] + i * ax), ust, X(r.x[0] + i * ax), alt, 1, SOLUK);
    for (i = 0; i <= ny; i++) ic += C(sol, T(r.y[0] + i * ay), sag, T(r.y[0] + i * ay), 1, SOLUK);
    ic += ok(X(ox) === sol ? sol : sol - 8, T(oy), sag + 16, T(oy)) + ok(X(ox), T(oy) === alt ? alt : alt + 8, X(ox), ust - 14);
    var uz = 0, atla, v; for (i = 0; i <= nx; i++) uz = Math.max(uz, sy(r.x[0] + i * ax).length); atla = uz * 7 > b - 2 ? 2 : 1;
    for (i = 0; i <= nx; i++) { v = r.x[0] + i * ax; if (Math.abs(v - ox) > 1e-9 && Math.round((v - ox) / ax) % atla === 0) ic += Y(X(v), T(oy) + 15, sy(v), 11); }
    atla = b < 15 ? 2 : 1;
    for (i = 0; i <= ny; i++) { v = r.y[0] + i * ay; if (Math.abs(v - oy) > 1e-9 && Math.round((v - oy) / ay) % atla === 0) ic += Y(X(ox) - 6, T(v) + 4, sy(v), 11, { yer: "end" }); }
    ic += Y(X(ox) - 6, T(oy) + 14, ox === oy ? sy(ox) : "", 11, { yer: "end" });
    var adx = r.adx === undefined ? "x" : r.adx, ady = r.ady === undefined ? "y" : r.ady;
    if (adx.length > 2) ic += Y(sag + 14, (T(oy) === alt ? alt + 34 : T(oy) - 8), adx, 12, { yer: "end" }); else ic += Y(sag + 24, T(oy) + 5, adx, 14);
    ic += Y(X(ox) + (ady.length > 2 ? -30 : 12), ust - 12, ady, ady.length > 2 ? 12 : 14, { yer: ady.length > 2 ? "start" : "middle" });
    if (ady.length > 2 && X(ox) === sol) ic = ic.replace(/$/, "");
    [[r.sekil, A, D], [r.sekil2, "none", KIR]].forEach(function (q) {
      if (!q[0]) return; var n = q[0].length, cx = 0, cy = 0; q[0].forEach(function (p) { cx += X(p[1]) / n; cy += T(p[2]) / n; });
      ic += n > 2 ? cok(q[0].map(function (p) { return [X(p[1]), T(p[2])]; }), q[1] === "none" ? "none" : "color-mix(in srgb, var(--ders) 25%, transparent)", q[2], 3) : n === 2 ? C(X(q[0][0][1]), T(q[0][0][2]), X(q[0][1][1]), T(q[0][1][2]), 3.5, q[2]) : N(X(q[0][0][1]), T(q[0][0][2]), 4.5, q[2], 0);
      q[0].forEach(function (p) { var x = X(p[1]), y = T(p[2]), u = Math.hypot(x - cx, y - cy) || 1; if (p[0]) ic += Y(x + (n === 1 ? 10 : (x - cx) / u * 12), y + (n === 1 ? -7 : (y - cy) / u * 12 + 4), p[0], 13, { renk: q[2] }); });
    });
    if (r.eksen) ic += C(X(r.eksen[0]), T(r.eksen[1]), X(r.eksen[2]), T(r.eksen[3]), 3, MOR, "8 6");
    (r.dogru || []).forEach(function (q, i) {
      var dx = q[2] - q[0], dy = q[3] - q[1], t = []; // doğruyu çerçevenin kenarlarına kadar uzat
      if (dx) [r.x[0], r.x[1]].forEach(function (x) { var k = (x - q[0]) / dx, y = q[1] + k * dy; if (y >= r.y[0] - 1e-9 && y <= r.y[1] + 1e-9) t.push(k); });
      if (dy) [r.y[0], r.y[1]].forEach(function (y) { var k = (y - q[1]) / dy, x = q[0] + k * dx; if (x >= r.x[0] - 1e-9 && x <= r.x[1] + 1e-9) t.push(k); });
      var a = Math.min.apply(null, t), z = Math.max.apply(null, t), P = function (k) { return [X(q[0] + k * dx), T(q[1] + k * dy)]; }, p = P(a), s = P(z);
      ic += C(p[0], p[1], s[0], s[1], 3.5, GR[i % 3]);
      if (q[4]) { var u = p[1] < s[1] ? p : s; ic += Y(Math.min(Math.max(u[0] + (u[0] > sag - 20 ? -14 : 14), sol + 8), sag + 6), Math.max(u[1] + 16, ust + 14), q[4], 14, { renk: GR[i % 3] }); }
    });
    (r.kirik || []).forEach(function (q, i) {
      var p = q.filter(function (x) { return typeof x !== "string"; }).map(function (x) { return [X(x[0]), T(x[1])]; }), ad = q[q.length - 1], s = p[p.length - 1], j;
      for (j = 1; j < p.length; j++) ic += C(p[j - 1][0], p[j - 1][1], p[j][0], p[j][1], 3.5, GR[i % 3]);
      if (typeof ad === "string" && ad) ic += Y(s[0] + 4, s[1] - 8, ad, 14, { renk: GR[i % 3] });
    });
    if (r.dikuc) { var d = r.dikuc, w = r.dikyazi || []; ic += C(X(d[0]), T(d[1]), X(d[2]), T(d[1]), 2.5, KIR, "6 5") + C(X(d[2]), T(d[1]), X(d[2]), T(d[3]), 2.5, KIR, "6 5") + Y((X(d[0]) + X(d[2])) / 2, T(d[1]) + (d[3] >= d[1] ? 15 : -6), w[0] || "", 13, { renk: KIR }) + Y(X(d[2]) + (d[2] >= d[0] ? 7 : -7), (T(d[1]) + T(d[3])) / 2 + 4, w[1] || "", 13, { renk: KIR, yer: d[2] >= d[0] ? "start" : "end" }); }
    (r.nokta || []).forEach(function (p) { ic += N(X(p[1]), T(p[2]), 5, KIR, 0) + Y(X(p[1]) + 9, T(p[2]) - 7, p[0], 14, { yer: "start" }); });
    return S(Math.round(sag + 34), Math.round(alt + (adx.length > 2 && T(oy) === alt ? 42 : 24)), ic);
  };

  /* dik üçgen ve kenarlarına çizilen kareler; a dikey, b yatay dik kenar */
  Z.pisagor = function (r) {
    var a = r.a, b = r.b, h = Math.sqrt(a * a + b * b), s = 290 / (2 * a + b), X = function (x) { return 12 + (x + a) * s; }, T = function (y) { return 10 + (a + b - y) * s; }, P = function (l) { return l.map(function (p) { return [X(p[0]), T(p[1])]; }); }, ic = "", i, k = r.kenar || [], l = r.alan || [];
    s = Math.min(s, 270 / (a + 2 * b));
    ic += cok(P([[-a, 0], [0, 0], [0, a], [-a, a]]), A) + cok(P([[0, 0], [b, 0], [b, -b], [0, -b]]), A) + cok(P([[0, a], [b, 0], [a + b, b], [a, a + b]]), "color-mix(in srgb, " + SARI + " 40%, var(--kagit))");
    if (r.izgara) {
      for (i = 1; i < a; i++) ic += C(X(-i), T(0), X(-i), T(a), 1) + C(X(-a), T(i), X(0), T(i), 1);
      for (i = 1; i < b; i++) ic += C(X(i), T(0), X(i), T(-b), 1) + C(X(0), T(-i), X(b), T(-i), 1);
      if (Math.abs(h - Math.round(h)) < 1e-6) for (i = 1; i < h; i++) { var t = i / h; ic += C(X(b * t), T(a - a * t), X(a + b * t), T(a + b - a * t), 1) + C(X(a * t), T(a + b * t), X(b + a * t), T(b * t), 1); }
    }
    ic += cok(P([[0, 0], [b, 0], [0, a]]), K, M, 3.5) + yol("M" + (X(0) + 11) + " " + T(0) + "v-11h-11", M, 2);
    var yz = function (x, y, t, b2) { return t ? '<rect x="' + (X(x) - t.length * 4.6 - 3) + '" y="' + (T(y) - 10) + '" width="' + (t.length * 9.2 + 6) + '" height="20" rx="4" fill="var(--kagit)"/>' + Y(X(x), T(y) + 5, t, b2) : ""; };
    ic += yz(-a / 2, a / 2, l[0], 15) + yz(b / 2, -b / 2, l[1], 15) + yz((a + b) / 2, (a + b) / 2, l[2], 15);
    if (k[0]) ic += Y(X(0) - 5, T(a * .18) + 2, k[0], 14, { yer: "end", renk: KIR }); if (k[1]) ic += Y(X(b / 2), T(0) + 17, k[1], 14, { renk: KIR });
    if (k[2]) ic += Y(X(b / 2) + 16 * a / h, T(a / 2) - 13 * b / h + 5, k[2], 14, { renk: KIR });
    return S(Math.round(X(a + b) + 12), Math.round(T(-b) + 12), ic);
  };

  /* ölçü yazılı silindir, koni, dik prizma ve piramit */
  Z.cisim = function (r) {
    var y = r.yazi || {}, g = r.goster || [], var1 = function (x) { return y[x] || g.indexOf(x) >= 0; }, u = r.r || 3, n = r.n || 4, o = Math.min(150 / r.h, 85 / u), H = Math.max(50, r.h * o), W = Math.max(34, u * o), cx = 130, t = 24, a = t + H, ry = W * 0.32, ic = "", i;
    var yz = function (x, yy, m, yer) { return m ? Y(x, yy, m, 14, { yer: yer || "middle", renk: KIR }) : ""; };
    if (r.ad === "silindir") {
      t += ry; a = t + H;
      ic += yol("M" + (cx - W) + " " + t + "V" + a + "A" + W + " " + ry + " 0 0 0 " + (cx + W) + " " + a + "V" + t, M, 2.5, "", A) + yol("M" + (cx - W) + " " + a + "A" + W + " " + ry + " 0 0 1 " + (cx + W) + " " + a, M, 2, "6 5") + elips(cx, t, W, ry, K);
      if (var1("r")) ic += C(cx, t, cx + W, t, 2.5, KIR) + N(cx, t, 3, KIR, 0) + yz(cx, t - ry - 5, y.r);
      if (var1("h")) ic += C(cx + W + 14, t, cx + W + 14, a, 2.5, KIR) + C(cx + W + 9, t, cx + W + 19, t, 2.5, KIR) + C(cx + W + 9, a, cx + W + 19, a, 2.5, KIR) + yz(cx + W + 22, (t + a) / 2 + 5, y.h, "start");
      return S(290, a + ry + 12, ic);
    }
    if (r.ad === "koni") {
      ic += yol("M" + (cx - W) + " " + a + "L" + cx + " " + t + "L" + (cx + W) + " " + a + "A" + W + " " + ry + " 0 0 1 " + (cx - W) + " " + a, M, 2.5, "", A) + yol("M" + (cx - W) + " " + a + "A" + W + " " + ry + " 0 0 1 " + (cx + W) + " " + a, M, 2, "6 5");
      if (var1("h")) ic += C(cx, t, cx, a, 2.5, KIR, "6 5") + yz(cx - 6, (t + a) / 2 + 14, y.h, "end");
      if (var1("r")) ic += C(cx, a, cx + W, a, 2.5, KIR, "6 5") + yz(cx + W / 2, a + 15, y.r);
      if (var1("h") && var1("r")) ic += yol("M" + cx + " " + (a - 10) + "h10v10", KIR, 2);
      if (var1("anadogru")) ic += C(cx, t, cx + W, a, 3.5, KIR) + yz(cx + W / 2 + 9, (t + a) / 2, y.anadogru, "start");
      return S(270, a + ry + 14, ic);
    }
    var bas = n === 4 ? Math.PI * 0.2 : n === 3 ? Math.PI * 0.5 : Math.PI * 0.5 + (n % 2 ? 0 : Math.PI / n), p = [], gor = [];
    if (r.ad === "prizma") t += ry; a = t + H;
    for (i = 0; i < n; i++) { var q = bas + i * 2 * Math.PI / n + (n === 4 && i % 2 ? Math.PI * 0.1 : 0); p.push([cx + W * Math.cos(q), a + ry * Math.sin(q)]); }
    if (n === 4) p = [[.5, .75], [-.95, .75], [-.5, -.75], [.95, -.75]].map(function (q) { return [cx + W * q[0], a + ry * q[1]]; });
    for (i = 0; i < n; i++) { var m = p[i], z = p[(i + 1) % n]; gor.push((m[0] + z[0]) / 2 === cx && (m[1] + z[1]) / 2 === a ? false : (z[0] - m[0]) < -0.5); } // tabanı saat yönünde gezerken sola giden kenar öndedir
    var ust = r.ad === "prizma" ? p.map(function (q2) { return [q2[0], q2[1] - H]; }) : null, tep = [cx, t];
    for (i = 0; i < n; i++) if (gor[i]) ic += cok(ust ? [p[i], p[(i + 1) % n], ust[(i + 1) % n], ust[i]] : [p[i], p[(i + 1) % n], tep], A, M, 2.5);
    if (ust) ic += cok(ust, K, M, 2.5);
    for (i = 0; i < n; i++) {
      var s2 = p[(i + 1) % n]; if (!gor[i]) ic += C(p[i][0], p[i][1], s2[0], s2[1], 2, M, "6 5");
      if (!gor[i] && !gor[(i + n - 1) % n]) ic += C(p[i][0], p[i][1], (ust ? ust[i] : tep)[0], (ust ? ust[i] : tep)[1], 2, M, "6 5");
    }
    var on = 0, enA = -1e9; for (i = 0; i < n; i++) { var oy = (p[i][1] + p[(i + 1) % n][1]) / 2; if (gor[i] && oy > enA) { enA = oy; on = i; } }
    var F = p[on], G = p[(on + 1) % n], o2 = [(F[0] + G[0]) / 2, (F[1] + G[1]) / 2], sagX = Math.max.apply(null, p.map(function (v) { return v[0]; }));
    if (ust) { var sy1 = p.filter(function (v) { return v[0] > sagX - 1; })[0][1]; if (var1("h")) ic += C(sagX + 14, sy1 - H, sagX + 14, sy1, 2.5, KIR) + C(sagX + 9, sy1 - H, sagX + 19, sy1 - H, 2.5, KIR) + C(sagX + 9, sy1, sagX + 19, sy1, 2.5, KIR) + yz(sagX + 22, (t + a) / 2 + 5, y.h, "start"); }
    else {
      if (var1("h")) ic += C(cx, t, cx, a, 2.5, KIR, "6 5") + N(cx, a, 3, KIR, 0) + yz(cx + 6, (t + a) / 2 + 22, y.h, "start");
      if (var1("yanyukseklik")) ic += C(cx, t, o2[0], o2[1], 3, YES) + (y.yanyukseklik ? Y(cx - W * .6, (t + a) / 2 - 8, y.yanyukseklik, 14, { yer: "end", renk: YES }) : "");
    }
    if (y.a) ic += yz(o2[0] + (o2[0] < cx - 4 && n !== 4 ? -16 : 0), o2[1] + 18, y.a);
    return S(280, a + ry + 24, ic);
  };

  /* açınımlar: ölçüler gerçek orana göre hesaplanır */
  Z.cisimacinim = function (r) {
    var y = r.yazi || {}, ic = "", s, i, yz = function (x, yy, m, yer) { return m ? Y(x, yy, m, 14, { yer: yer || "middle", renk: KIR }) : ""; };
    var cokgen = function (x1, y1, x2, y2, n) { var l = [[x1, y1], [x2, y2]], a = Math.atan2(y2 - y1, x2 - x1), u = Math.hypot(x2 - x1, y2 - y1), j; for (j = 0; j < n - 2; j++) { a += 2 * Math.PI / n; var z = l[l.length - 1]; l.push([z[0] + u * Math.cos(a), z[1] + u * Math.sin(a)]); } return l; };
    if (r.ad === "silindir") {
      var W = 2 * Math.PI * r.r; s = Math.min(250 / W, 210 / (r.h + 4 * r.r)); var w = W * s, h = r.h * s, q = r.r * s, x = 16, t = 10 + 2 * q;
      ic += R(x, t, w, h, A, 2.5) + N(x + w / 2, t - q, q, K, 2.5) + N(x + w / 2, t + h + q, q, K, 2.5) + yz(x + w / 4 - 4, t - 6, y.en) + yz(x + w + 8, t + h / 2 + 5, y.h, "start");
      if (y.r) ic += C(x + w / 2, t - q, x + w / 2 + q, t - q, 2.5, KIR) + N(x + w / 2, t - q, 2.5, KIR, 0) + yz(x + w / 2 + q + 6, t - q + 5, y.r, "start");
      return S(Math.round(w + 90), Math.round(h + 4 * q + 20), ic);
    }
    if (r.ad === "koni") {
      var ac = 2 * Math.PI * r.r / r.l; s = 120 / r.l; var L = 120, cx = 140, cy = ac > Math.PI ? 128 : 18 + (ac > Math.PI ? L : 0), b0 = Math.PI / 2 - ac / 2, b1 = Math.PI / 2 + ac / 2, p0 = [cx + L * Math.cos(b0), cy + L * Math.sin(b0)], p1 = [cx + L * Math.cos(b1), cy + L * Math.sin(b1)], ra = r.r * s;
      ic += yol("M" + cx + " " + cy + "L" + p0.join(" ") + "A" + L + " " + L + " 0 " + (ac > Math.PI ? 1 : 0) + " 1 " + p1.join(" ") + "Z", M, 2.5, "", A) + N(cx, cy + L + ra, ra, K, 2.5);
      ic += yz((cx + p0[0]) / 2 + 8, (cy + p0[1]) / 2 - 4, y.l, "start") + yz(cx - 46, cy + L + 18, y.yay, "end");
      if (y.r) ic += C(cx, cy + L + ra, cx + ra, cy + L + ra, 2.5, KIR) + yz(cx + ra + 6, cy + L + ra + 5, y.r, "start");
      if (y.aci) ic += yz(cx, cy + 34, y.aci);
      return S(290, Math.round(cy + L + 2 * ra + 10), ic);
    }
    var n = r.n || 4, a = r.a, v = r.ad === "prizma" ? r.h : r.y;
    if (r.ad === "prizma") {
      var kb = cokgen(0, 0, a, 0, n), de = Math.max.apply(null, kb.map(function (p) { return p[1]; })); s = Math.min(270 / (n * a), 230 / (v + 2 * de)); var T = 10 + de * s, j = Math.floor((n - 1) / 2);
      for (i = 0; i < n; i++) ic += R(10 + i * a * s, T, a * s, v * s, A, 2.5);
      ic += cok(kb.map(function (p) { return [10 + j * a * s + p[0] * s, T + v * s + p[1] * s]; }), K) + cok(kb.map(function (p) { return [10 + j * a * s + p[0] * s, T - p[1] * s]; }), K);
      return S(Math.round(n * a * s + 70), Math.round(v * s + 2 * de * s + 20), ic + yz(16 + n * a * s, T + v * s / 2 + 5, y.h, "start") + yz(10 + (n - .5) * a * s, T + v * s + 18, y.a));
    }
    var tb = cokgen(0, 0, a, 0, n), P = [], ox = 0, oy = 0; tb.forEach(function (p) { ox += p[0] / n; oy += p[1] / n; });
    tb.forEach(function (p, k2) { var z = tb[(k2 + 1) % n], mx = (p[0] + z[0]) / 2, my = (p[1] + z[1]) / 2, d = Math.hypot(mx - ox, my - oy); P.push([p, z, [mx + (mx - ox) / d * v, my + (my - oy) / d * v], [mx, my]]); });
    var hp = []; P.forEach(function (t2) { hp.push(t2[2]); }); hp = hp.concat(tb); var x0 = Math.min.apply(null, hp.map(function (p) { return p[0]; })), x1 = Math.max.apply(null, hp.map(function (p) { return p[0]; })), y0 = Math.min.apply(null, hp.map(function (p) { return p[1]; })), y1 = Math.max.apply(null, hp.map(function (p) { return p[1]; }));
    s = Math.min(260 / (x1 - x0), 240 / (y1 - y0)); var Q = function (p) { return [14 + (p[0] - x0) * s, 10 + (p[1] - y0) * s]; };
    P.forEach(function (t2) { ic += cok([Q(t2[0]), Q(t2[1]), Q(t2[2])], A); }); ic += cok(tb.map(Q), K);
    var f = Q(P[0][2]), g = Q(P[0][3]); if (y.y) ic += C(f[0], f[1], g[0], g[1], 2.5, KIR, "6 5") + yz(f[0] + 4, f[1] + (g[1] - f[1]) * .85, y.y, "start"); if (y.a) ic += yz(g[0], g[1] + 17, y.a);
    return S(Math.round((x1 - x0) * s + 28), Math.round((y1 - y0) * s + 20), ic);
  };

  /* cebirsel çarpımın alan modeli; kesik: köşesinden kare kesilmiş kare */
  Z.alanmodeli = function (r) {
    var ic = "", i, j;
    if (r.kesik) { var B = 170, b = 62, k = r.kesik; ic = yol("M40 24H" + (40 + B - b) + "V" + (24 + b) + "H" + (40 + B) + "V" + (24 + B) + "H40Z", M, 3, "", A) + yol("M" + (40 + B - b) + " 24H" + (40 + B) + "V" + (24 + b), M, 2, "6 5"); return S(262, 226, ic + Y(28, 24 + B / 2 + 5, k[0], 16) + Y(40 + B / 2, 24 + B + 20, k[0], 16) + Y(40 + B - b / 2, 17, k[1], 16, { renk: KIR }) + Y(40 + B + 14, 24 + b / 2 + 5, k[1], 16, { renk: KIR })); }
    var o = r.oran || r.ust.map(function () { return 1; }), q = r.oransol || (r.sol.length === o.length ? o : r.sol.map(function () { return 1; })), t = function (l) { return l.reduce(function (x, y) { return x + y; }, 0); }, w = 230 / t(o), h = Math.min(w, 190 / t(q)), y = 28, sol = 50;
    var ren = [A, "color-mix(in srgb, " + SARI + " 35%, var(--kagit))", "color-mix(in srgb, " + YES + " 25%, var(--kagit))"];
    for (i = 0; i < r.sol.length; i++) { var x = sol; for (j = 0; j < r.ust.length; j++) { var gz = (r.gizli || []).some(function (g) { return g[0] === i && g[1] === j; }), m = gz ? "?" : (r.ic && r.ic[i] ? r.ic[i][j] : ""); ic += R(x, y, o[j] * w, q[i] * h, ren[(i + j) % 3], 2.5) + Y(x + o[j] * w / 2, y + q[i] * h / 2 + 6, m, Math.min(17, o[j] * w * 1.6 / Math.max(1, m.length))); if (!i) ic += Y(x + o[j] * w / 2, 20, r.ust[j], 16, { renk: KIR }); x += o[j] * w; } ic += Y(sol - 8, y + q[i] * h / 2 + 6, r.sol[i], 16, { renk: KIR, yer: "end" }); y += q[i] * h; }
    return S(sol + 240, Math.round(y + 8), ic);
  };

  /* birden çok veri grubu: yan yana sütun ya da üst üste çizgi */
  Z.cokgrafik = function (r) {
    var n = r.veri.length, g = r.grup.length, en = 0, ar = Math.max(g * 16 + 12, Math.min(64, 290 / n)), W = 44 + n * ar, ic = "", F = [D, SARI, YES]; r.veri.forEach(function (v) { v.slice(1).forEach(function (x) { en = Math.max(en, x); }); });
    var b = Math.pow(10, Math.floor(Math.log(en) / Math.LN10)), ad = [1, 2, 5, 10].map(function (k) { return k * b / (en / b < 2 ? 10 : en / b < 4 ? 4 : 2); }).filter(function (k) { return en / k <= 6; })[0] || b, ust = Math.ceil(en / ad) * ad, T = function (v) { return 190 - v / ust * 130; }, v, w = (ar - 12) / g;
    ad = ust / Math.round(ust / ad);
    if (r.baslik) ic += Y(W / 2 + 10, 16, r.baslik, Math.min(14, W * 1.75 / r.baslik.length));
    for (v = 0; v <= ust + 1e-9; v += ad) ic += C(40, T(v), W + 4, T(v), 1, SOLUK) + Y(35, T(v) + 4, sy(v), 11, { yer: "end" });
    r.veri.forEach(function (s, i) {
      var x = 46 + i * ar; ic += Y(x + ar / 2 - 6, 206, s[0], Math.min(12, ar * 1.7 / s[0].length));
      s.slice(1).forEach(function (d, j) { if (r.bicim !== "cizgi") ic += R(x + j * w, T(d), w - 2, 190 - T(d), F[j], 1.5) + Y(x + j * w + w / 2 - 1, T(d) - 4, sy(d), Math.min(11, w * 1.5 / sy(d).length)); });
    });
    if (r.bicim === "cizgi") r.grup.forEach(function (_, j) { var P = r.veri.map(function (s, i) { return [46 + i * ar + ar / 2 - 6, T(s[j + 1])]; }); P.forEach(function (p, i) { if (i) ic += C(P[i - 1][0], P[i - 1][1], p[0], p[1], 3, GR[j], j ? (j > 1 ? "2 6" : "9 5") : ""); }); P.forEach(function (p) { ic += j === 1 ? R(p[0] - 4.5, p[1] - 4.5, 9, 9, GR[j], 1.5) : N(p[0], p[1], 5, GR[j], 1.5); }); });
    ic += C(40, 190, W + 4, 190, 2.5) + C(40, 44, 40, 190, 2.5); var lx = 44; r.grup.forEach(function (a, j) { ic += R(lx, 24, 11, 11, r.bicim === "cizgi" ? GR[j] : F[j], 1.5) + Y(lx + 16, 34, a, 12, { yer: "start" }); lx += 28 + a.length * 7.4; });
    return S(Math.round(Math.max(W + 10, lx)), 214, ic);
  };

  /* çaprazlama karesi: ic yazılmazsa hesaplanır */
  Z.punnett = function (r) {
    var b = 62, ic = "", i, j; r.ust.forEach(function (u, j2) { ic += Y(62 + b * j2 + b / 2, 34, u, 20, { renk: KIR }); });
    for (i = 0; i < r.sol.length; i++) { ic += Y(42, 46 + b * i + b / 2 + 7, r.sol[i], 20, { renk: KIR }); for (j = 0; j < r.ust.length; j++) { var t = r.ic ? r.ic[i][j] : [r.ust[j], r.sol[i]].sort(function (x, y) { return x === "Y" ? 1 : y === "Y" ? -1 : x < y ? -1 : 1; }).join(""); if ((r.gizli || []).some(function (g) { return g[0] === i && g[1] === j; })) t = "?"; ic += R(62 + b * j, 46 + b * i, b, b, (i + j) % 2 ? K : A, 2.5) + Y(62 + b * j + b / 2, 46 + b * i + b / 2 + 7, t, 20); } }
    return S(62 + b * r.ust.length + 14, 46 + b * r.sol.length + 10, ic);
  };

  /* DNA: merdiven biçimi; nukleotid tek birim; esleme kendini eşleme */
  var BAZ = { A: "#f2c94c", T: "#7fb2ee", G: "#8fcf9f", S: "#f0a58a" };
  function merdiven(sol, sag, t0, dUst, dAlt) {
    var ic = "", a = 44, i, bes = function (x, y, ters, f) { var l = []; for (var k = 0; k < 5; k++) { var q = (ters ? 1 : -1) * Math.PI / 2 + k * 2 * Math.PI / 5; l.push([x + 10 * Math.cos(q), y + 10 * Math.sin(q)]); } return cok(l, f, M, 1.8); };
    for (i = 0; i < sol.length; i++) {
      var x = 34 + i * a, baz = function (h, y, dolu) { return '<rect x="' + (x - 13) + '" y="' + y + '" width="26" height="28" fill="' + (BAZ[h] || "var(--kagit)") + '" stroke="' + M + '" stroke-width="1.8"' + (dolu ? "" : ' stroke-dasharray="4 3"') + "/>" + Y(x, y + 19, h, 15, { renk: BAZ[h] ? "#1b2233" : M }); };
      if (sol[i] !== " ") { ic += C(x, t0 + 8, x + a / 2, t0 + 8, 2.5) + bes(x, t0 + 12, true, dUst ? "#b9c4dc" : K) + N(x + a / 2, t0 + 8, 7, dUst ? "#e58b6d" : K, 1.8) + baz(sol[i], t0 + 24, dUst); if (i) ic += C(x - a / 2 + 7, t0 + 8, x - 9, t0 + 10, 2.5); }
      if (sag[i] !== " ") { ic += C(x, t0 + 100, x + a / 2, t0 + 100, 2.5) + bes(x, t0 + 96, false, dAlt ? "#b9c4dc" : K) + N(x + a / 2, t0 + 100, 7, dAlt ? "#e58b6d" : K, 1.8) + baz(sag[i], t0 + 55, dAlt); if (i) ic += C(x - a / 2 + 7, t0 + 100, x - 9, t0 + 98, 2.5); }
    }
    return ic;
  }
  Z.dna = function (r) {
    if (r.nukleotid) { var w = r.adsiz ? ["1", "2", "3"] : ["Fosfat", "Şeker", r.baz ? "Baz (" + r.baz + ")" : "Organik baz"], l = []; for (var k = 0; k < 5; k++) { var q = -Math.PI / 2 + k * 2 * Math.PI / 5; l.push([135 + 30 * Math.cos(q), 70 + 30 * Math.sin(q)]); } return S(290, 130, C(66, 56, 110, 62, 3) + C(160, 70, 196, 70, 3) + N(48, 52, 22, "#e58b6d", 2.5) + cok(l, "#b9c4dc") + R(196, 50, 64, 40, BAZ[r.baz] || "#f2c94c", 2.5) + Y(48, 96, w[0], 14) + Y(135, 122, w[1], 14) + Y(228, 112, w[2], 14)); }
    var n = r.sol.length, W = 34 + n * 44 + 4;
    if (r.esleme) { var es = function (s) { return s.split("").map(esle).join(""); }; return S(Math.max(W, 250), 262, Y(8, 14, "1. yeni DNA", 12, { yer: "start" }) + merdiven(r.sol, es(r.sol), 18, true, false) + Y(8, 144, "2. yeni DNA", 12, { yer: "start" }) + merdiven(es(r.sag), r.sag, 148, false, true)); }
    return S(W, 112, merdiven(r.sol, r.sag, 2, true, true));
  };

  /* Dünya'nın yörüngesi: eksen her konumda aynı yöne eğik. Sıra: sol, ön, sağ, arka */
  Z.mevsim = function (r) {
    var P = [[52, 108, "21 Haziran"], [180, 168, "23 Eylül"], [308, 108, "21 Aralık"], [180, 44, "21 Mart"]], ad = r.ad, ic = '<ellipse cx="180" cy="106" rx="128" ry="62" fill="none" stroke="' + M + '" stroke-width="1.8" stroke-dasharray="6 5"/>', yon = ["M{x} {u}A20 20 0 0 1 {x} {a}Z", "M{s} {y}A20 20 0 0 1 {g} {y}Z", "M{x} {u}A20 20 0 0 0 {x} {a}Z", "M{s} {y}A20 20 0 0 0 {g} {y}Z"];
    for (var i = 0; i < 12; i++) { var q = i * Math.PI / 6; ic += C(180 + 22 * Math.cos(q), 106 + 22 * Math.sin(q), 180 + 30 * Math.cos(q), 106 + 30 * Math.sin(q), 2.5, "#e0a100"); }
    ic += N(180, 106, 18, SARI, 2) + Y(180, 110, "Güneş", 10, { renk: "#1b2233" });
    P.forEach(function (p, j) {
      var x = p[0], y = p[1], d = yon[j].replace(/{x}/g, x).replace("{u}", y - 20).replace("{a}", y + 20).replace(/{y}/g, y).replace("{s}", x - 20).replace("{g}", x + 20), sn = Math.sin(0.41), cs = Math.cos(0.41);
      ic += N(x, y, 20, "#33415f", 0) + '<path d="' + d + '" fill="#9fc6f5"/>' + N(x, y, 20, "none", 2) + C(x - 31 * sn, y + 31 * cs, x + 31 * sn, y - 31 * cs, 2.5, KIR) + C(x - 20 * cs, y - 20 * sn, x + 20 * cs, y + 20 * sn, 2, "#fff");
      if (j !== 3) ic += '<rect x="' + (x - 40) + '" y="' + (y + 34) + '" width="80" height="17" rx="4" fill="var(--kagit)"/>'; var t = ad ? ad[j] : !r.konum || r.konum.indexOf(p[2]) >= 0 ? p[2] : ""; ic += j === 3 ? Y(x + 40, y - 14, t, 13, { yer: "start" }) : Y(x, y + 46, t, 13);
    });
    return S(364, 224, ic + ok(112, 166, 138, 172) + ok(250, 48, 224, 42));
  };
  /* aynı kalınlıktaki ışın demetinin dik ve eğik gelişte aydınlattığı alan */
  Z.isinyuzey = function (r) {
    var ic = "", G = 165; r.aci.forEach(function (a, i) {
      var q = a * Math.PI / 180, cx = 14 + i * G + 70, w = 44 / Math.sin(q), L = 92, j; ic += C(cx - 68, 128, cx + 78, 128, 3) + '<rect x="' + (cx - w / 2) + '" y="125" width="' + w + '" height="9" fill="' + SARI + '" stroke="' + M + '" stroke-width="1.5"/>';
      for (j = 0; j < 4; j++) { var x = cx - w / 2 + w * j / 3; ic += okR(x - L * Math.cos(q), 124 - L * Math.sin(q), x, 124, "#d08700", 2.5); }
      ic += Y(cx, 156, (r.yazi || [])[i] || a + "°", 14);
    });
    return S(14 + r.aci.length * G + (r.aci.some(function (a) { return a < 60; }) ? 10 : 0), 166, '<g transform="translate(8,6)">' + ic + "</g>");
  };

  /* makara ve palanga: ipler eşit aralıklı dikey çizgiler, aralarındaki dönüşler makara */
  Z.makara = function (r) {
    var w = 34, n = r.ad === "sabit" ? 1 : r.ad === "hareketli" ? 2 : r.ip, yukari = r.ad === "hareketli", top = yukari ? n : n + 1, x0 = 60, ic = "", i, TA = 62, TB = 150, sonTur = yukari ? "alt" : "ust", hr = [], X = function (k) { return x0 + k * w; }, tur = function (k) { return (top - 2 - k) % 2 === 0 ? sonTur : sonTur === "alt" ? "ust" : "alt"; };
    ic += R(20, 6, (top - 1) * w + 80, 10, SOLUK, 2); for (i = 0; i < ((top - 1) * w + 80) / 14 - 1; i++) ic += C(26 + i * 14, 6, 20 + i * 14 + 14, -0, 1.5);
    for (i = 0; i < top; i++) { var a = i === 0 ? null : tur(i - 1), b = i < top - 1 ? tur(i) : null, y1 = (a || b) === "ust" || b === "ust" ? TA : 16, y2 = a === "alt" || b === "alt" ? TB : null; if (i === 0) { y1 = b === "ust" ? TA : 16; y2 = b === "alt" ? TB : (n === 1 ? TB + 34 : TB - 12); } if (i === top - 1) { if (yukari) { y1 = 60; y2 = TB; } else { y1 = TA; y2 = 132; } } ic += C(X(i), y1, X(i), y2 || TB, 2.5, KIR); }
    for (i = 0; i < top - 1; i++) { var t = tur(i), y = t === "ust" ? TA : TB, cx = X(i) + w / 2; if (t === "ust") ic += C(cx, 16, cx, y, 3); else hr.push(cx); ic += N(cx, y, w / 2, A, 2.5) + N(cx, y, 3, M, 0); }
    if (n === 1) ic += R(X(0) - 22, TB + 34, 44, 30, A, 2.5) + Y(X(0), TB + 54, r.yuk || "Yük", Math.min(13, 76 / String(r.yuk || "Yük").length));
    else { var bas = Math.min(hr[0], tur(0) === "ust" ? X(0) : hr[0]), son = hr[hr.length - 1], mx = (bas + son) / 2; hr.forEach(function (h) { ic += C(h, TB, h, TB + 30, 3); }); if (tur(0) === "ust") ic += C(X(0), TB - 12, X(0), TB + 30, 2.5, KIR); ic += C(bas, TB + 30, son, TB + 30, 4) + C(mx, TB + 30, mx, TB + 44, 3) + R(mx - 24, TB + 44, 48, 30, A, 2.5) + Y(mx, TB + 64, r.yuk || "Yük", Math.min(13, 80 / String(r.yuk || "Yük").length)); }
    var fx = X(top - 1); ic += yukari ? okR(fx, 78, fx, 34, YES) : okR(fx, 126, fx, 164, YES);
    return S((top - 1) * w + 130, TB + 82, ic + Y(fx + 10, yukari ? 56 : 152, r.kuvvet || "F", 15, { yer: "start", renk: YES }));
  };

  Z.kaldirac = function (r) {
    var b = 280 / r.boy, X = function (v) { return 34 + v * b; }, ic = R(34, 88, 280, 9, A, 2.5), i, s = X(r.destek);
    for (i = 0; i <= r.boy; i++) ic += C(X(i), 88, X(i), 97, 1.5);
    ic += cok([[s, 98], [s - 15, 126], [s + 15, 126]], K) + C(10, 127, 338, 127, 2.5) + (r.adsiz ? "" : Y(s, 144, "Destek", 12));
    var y = X(r.yuk[0]); ic += R(y - 19, 56, 38, 31, SOLUK, 2.5) + Y(y, 48, r.yuk[1], 13);
    if (r.kuvvet) { var k = X(r.kuvvet[0]), up = r.kuvvet[2] === "yukari"; ic += up ? okR(k, 84, k, 36, YES) : okR(k, 34, k, 85, YES); ic += Y(k + (r.kuvvet[0] > r.boy - 1 ? -9 : 9), 46, r.kuvvet[1], 15, { renk: YES, yer: r.kuvvet[0] > r.boy - 1 ? "end" : "start" }); }
    return S(348, 152, ic);
  };
  Z.egikduzlem = function (r) {
    var s = Math.min(240 / r.yatay, 130 / r.dikey), W = r.yatay * s, H = r.dikey * s, x = 30, a = 40 + H, q = Math.atan2(H, W), y = r.yazi || [], mx = x + W * .45, my = a - H * .45, d = q * 180 / Math.PI;
    var ic = cok([[x, a], [x + W, a], [x + W, a - H]], A, M, 3) + yol("M" + (x + W - 11) + " " + a + "v-11h11", M, 2) + '<g transform="translate(' + mx + "," + my + ") rotate(" + -d + ')"><rect x="-17" y="-29" width="34" height="27" fill="' + K + '" stroke="' + M + '" stroke-width="2.5"/></g>' + okR(mx + 12 * Math.cos(q) - 17 * Math.sin(q), my - 12 * Math.sin(q) - 17 * Math.cos(q), mx + 62 * Math.cos(q) - 17 * Math.sin(q), my - 62 * Math.sin(q) - 17 * Math.cos(q), YES);
    ic += Y(x + W * .3 - 10 * Math.sin(q), a - H * .3 + 20 + 10 * Math.cos(q) - 6, y[0] || "", 14, { renk: KIR }) + Y(x + W + 8, a - H / 2 + 5, y[1] || "", 14, { yer: "start", renk: KIR }) + Y(mx + 52 * Math.cos(q) - 34 * Math.sin(q), my - 52 * Math.sin(q) - 30 * Math.cos(q), y[2] || "", 15, { renk: YES }) + Y(x + W / 2, a + 18, y[3] || "", 14, { renk: KIR });
    return S(Math.round(x + W + 66), Math.round(a + 26), ic);
  };
  Z.cikrik = function (r) {
    var y = r.yazi || [], o = r.olcu || [], B = 68, k = Math.max(12, Math.min(46, B * r.silindir / r.kol)), cx = 100, cy = 82;
    return S(230, 222, N(cx, cy, B, A, 2.5) + N(cx, cy, k, K, 2.5) + N(cx, cy, 3, M, 0) + C(cx - k, cy, cx - k, 176, 2.5, KIR) + R(cx - k - 21, 176, 42, 30, SOLUK, 2.5) + Y(cx - k, 196, y[1] || "Yük", Math.min(13, 74 / String(y[1] || "Yük").length)) + okR(cx + B, cy, cx + B, cy + 66, YES) + Y(cx + B + 10, cy + 56, y[0] || "F", 15, { yer: "start", renk: YES }) + C(cx, cy, cx + B, cy, 2, MOR, "5 4") + (o[0] ? Y(cx + (B + k) / 2 + 2, cy - 6, o[0], 12, { renk: MOR }) : "") + (o[1] ? C(cx, cy, cx, cy - k, 2, MOR) + Y(cx - 4, cy - k / 2 + 4, o[1], 12, { renk: MOR, yer: "end" }) : ""));
  };

  /* sıvı kapları: sivi ve nokta derinliği birimle, en çok 10 */
  Z.kap = function (r) {
    var ic = "", G = r.kaplar.length > 2 ? 106 : 150; r.kaplar.forEach(function (k, i) {
      var cx = 12 + G * i + G / 2 - 4, al = 148, H = 124, ya = k.bicim === "genisleyen" ? 24 : k.bicim === "daralan" ? 42 : 34, yu = k.bicim === "genisleyen" ? 46 : k.bicim === "daralan" ? 22 : 34, en = function (h) { return ya + (yu - ya) * h / H; }, b = 11.5, h = k.sivi * b, s = en(h), us = al - h;
      ic += '<polygon points="' + [[cx - ya, al], [cx + ya, al], [cx + s, us], [cx - s, us]].map(function (p) { return p.join(","); }).join(" ") + '" fill="' + (k.koyu ? "color-mix(in srgb, #9a5b12 45%, var(--kagit))" : SU) + '"/>' + C(cx - s, us, cx + s, us, 2, "#2a7fd4") + yol("M" + (cx - yu) + " " + (al - H) + "L" + (cx - ya) + " " + al + "H" + (cx + ya) + "L" + (cx + yu) + " " + (al - H), M, 3);
      (k.nokta || []).forEach(function (n) { var y = us + n[1] * b; if (n[1] >= k.sivi) y = al - 5; ic += N(cx, y, 4, KIR, 0) + Y(cx + 8, y + 5, n[0], 13, { yer: "start" }); });
      (k.delik || []).forEach(function (d) { var y = us + d * b, x = cx + en(al - y), L = 12 + d * 4; ic += yol("M" + x + " " + y + "Q" + (x + L * .7) + " " + (y + 1) + " " + (x + L) + " " + (y + 18), "#2a7fd4", 3.5); });
      ic += Y(cx, 168, k.ad || k.renk || "", 13);
    });
    return S(12 + G * r.kaplar.length + 8, 178, ic);
  };
  Z.cendere = function (r) {
    var y = r.yazi || ["F₁", "F₂"], o = r.olcu || [], a = Math.max(15, 44 * Math.sqrt(r.kucuk / r.buyuk)), b = 44, x1 = 70, x2 = 210;
    return S(290, 186, yol("M" + (x1 - a) + " 78V164H" + (x2 + b) + "V78H" + (x2 - b) + "V128H" + (x1 + a) + "V78Z", "none", 1, "", SU) + yol("M" + (x1 - a) + " 50V164H" + (x2 + b) + "V50M" + (x2 - b) + " 50V128H" + (x1 + a) + "V50", M, 3) + R(x1 - a, 68, 2 * a, 11, SOLUK, 2.5) + R(x2 - b, 68, 2 * b, 11, SOLUK, 2.5) + okR(x1, 22, x1, 66, YES) + okR(x2, 66, x2, 18, KIR) + Y(x1 - 9, 34, y[0], 15, { renk: YES, yer: "end" }) + Y(x2 + 10, 34, y[1], 15, { renk: KIR, yer: "start" }) + Y(x1, 182, o[0] || "", 13) + Y(x2, 182, o[1] || "", 13));
  };

  /* oklu ağ: besin ağı ve madde döngüsü. dugum [ad, sütun, satır], ok [nereden, nereye, yazı] */
  Z.besinagi = function (r) {
    var sx = Math.max.apply(null, r.dugum.map(function (d) { return d[1]; })), sy2 = Math.max.apply(null, r.dugum.map(function (d) { return d[2]; })), gx = sx ? Math.min(130, 250 / sx) : 0, gy = 66, ic = "", P = r.dugum.map(function (d) { var l = bol(d[0], 12), w = Math.max.apply(null, l.map(function (s) { return s.length; })) * 7.4 + 14; return { x: 56 + d[1] * gx, y: 24 + d[2] * gy, w: w, h: 12 + l.length * 15, l: l }; });
    r.ok.forEach(function (o) {
      var a = P[o[0]], b = P[o[1]], dx = b.x - a.x, dy = b.y - a.y, u = Math.hypot(dx, dy), kn = function (q) { return Math.min(q.w / 2 / Math.max(1e-6, Math.abs(dx / u)), q.h / 2 / Math.max(1e-6, Math.abs(dy / u))) + 4; }, t = kn(a), z = kn(b);
      ic += okR(a.x + dx / u * t, a.y + dy / u * t, b.x - dx / u * z, b.y - dy / u * z, M, 2.5);
      if (o[2]) { var m = [(a.x + dx / u * t + b.x - dx / u * z) / 2, (a.y + dy / u * t + b.y - dy / u * z) / 2], g = o[2].length * 6.3 + 6; ic += '<rect x="' + (m[0] - g / 2) + '" y="' + (m[1] - 8) + '" width="' + g + '" height="16" rx="4" fill="var(--kagit)"/>' + Y(m[0], m[1] + 4, o[2], 11, { renk: KIR }); }
    });
    P.forEach(function (p) { ic += R(p.x - p.w / 2, p.y - p.h / 2, p.w, p.h, A, 2, 8); p.l.forEach(function (s, j) { ic += Y(p.x, p.y + 5 + (j - (p.l.length - 1) / 2) * 15, s, 13); }); });
    return S(Math.round(112 + sx * gx), Math.round(48 + sy2 * gy), ic);
  };

  /* 18 gruplu boş tablo: yer [harf, grup, periyot] */
  var eskiPeriyodik = Z.periyodik;
  Z.periyodik = function (r) {
    if (!r.genis) return eskiPeriyodik(r);
    var b = 19, ic = "", p, g, yr = {}, ren = { m: A, y: "color-mix(in srgb, " + YES + " 45%, var(--kagit))", a: "color-mix(in srgb, " + SARI + " 60%, var(--kagit))", s: "color-mix(in srgb, " + MOR + " 35%, var(--kagit))" }, ym = { "13,2": 1, "14,3": 1, "14,4": 1, "15,4": 1, "15,5": 1, "16,5": 1, "16,6": 1 }, am = { "17,6": 1 };
    (r.yer || []).forEach(function (y) { yr[y[1] + "," + y[2]] = y[0]; });
    for (g = 1; g <= 18; g++) ic += Y(22 + (g - .5) * b, 12, g, 9); for (p = 1; p <= 7; p++) ic += Y(11, 18 + (p - .5) * b + 4, p, 11);
    for (p = 1; p <= 7; p++) for (g = 1; g <= 18; g++) {
      if (p === 1 && g > 1 && g < 18 || p < 4 && p > 1 && g > 2 && g < 13) continue; var k = g + "," + p, t = g === 18 ? "s" : ym[k] ? "y" : am[k] || p === 1 || (g > 13 && g + p * -1 >= 12 && g >= 12 + p && !(g === 14 && p > 2)) ? "a" : "m";
      ic += R(22 + (g - 1) * b, 18 + (p - 1) * b, b, b, r.sinif ? ren[t] : K, 1.2); if (yr[k]) ic += (r.sinif ? "" : R(22 + (g - 1) * b, 18 + (p - 1) * b, b, b, SARI, 1.8)) + Y(22 + (g - .5) * b, 18 + (p - .5) * b + 5, yr[k], Math.min(13, 24 / yr[k].length), { renk: r.sinif ? M : "#1b2233" });
    }
    var H = 18 + 7 * b + 6; if (r.sinif && !r.adsiz) { [["m", "Metal"], ["y", "Yarı metal"], ["a", "Ametal"], ["s", "Soy gaz"]].forEach(function (q, i) { var x = 22 + [0, 68, 162, 238][i]; ic += R(x, H + 2, 12, 12, ren[q[0]], 1.5) + Y(x + 17, H + 13, q[1], 12, { yer: "start" }); }); H += 22; }
    return S(22 + 18 * b + 6, H, ic);
  };

  Z.carpanagaci = function (r) {
    var l = [], n = r.sayi, p = 2, ic = "", no = 0, gz = r.gizli || [], yz = function (x, y, t, asal) { no++; var m = gz.indexOf(no) >= 0 ? "?" : String(t); return (asal ? N(x, y, 16, A, 2) : R(x - 21, y - 15, 42, 30, K, 2, 7)) + Y(x, y + 5, m, 14); };
    while (n > 1) { while (n % p) p++; l.push([n, p]); n /= p; } var x = 60, y = 22; l.pop(); ic += "";
    var cz = "", ky = yz(x, y, r.sayi); l.forEach(function (q, i) { var s = i === l.length - 1; cz += C(x, y + 14, x - 34, y + 38, 2.5) + C(x, y + 14, x + 40, y + 38, 2.5); ky += yz(x - 34, y + 52, q[1], true) + yz(x + 40, y + 52, q[0] / q[1], s); x += 40; y += 52; });
    return S(x + 34, y + 24, cz + ky);
  };
  Z.ph = function (r) {
    var b = 23, ic = "", i, rn = ["#d9363e", "#e2543b", "#ea7336", "#f09335", "#f2b33a", "#f1cf45", "#cfd650", "#7dbf5a", "#4fb17c", "#3aa39c", "#3b8fb6", "#3f78bd", "#4b62b5", "#5a50a6", "#653f94"];
    for (i = 0; i <= 14; i++) ic += '<rect x="' + (8 + i * b) + '" y="58" width="' + b + '" height="26" fill="' + rn[i] + '" stroke="' + M + '" stroke-width="1"/>' + Y(8 + (i + .5) * b, 100, i, 12);
    (r.isaret || []).forEach(function (s, j) { var x = 8 + (s[1] + .5) * b, y = j % 2 ? 18 : 38; ic += ok(x, y + 4, x, 57) + Y(Math.min(Math.max(x, s[0].length * 3.6 + 4), 356 - s[0].length * 3.6), y, s[0], 12); });
    return S(361, 120, ic + (r.adsiz ? "" : Y(8, 116, "Asit", 12, { yer: "start" }) + Y(8 + 7.5 * b, 116, "Nötr", 12) + Y(353, 116, "Baz", 12, { yer: "end" })));
  };
  /* yumuşak zeminde iz: [ad, en, boy, iz derinliği 0-5] */
  Z.zeminiz = function (r) {
    var ic = "", x = 34, b = 17, yo = "M6 110"; r.cisim.forEach(function (q) { var w = q[1] * b, h = q[2] * b, d = q[3] * 7; yo += "H" + x + "v" + d + "h" + w + "v" + -d; ic += R(x, 110 + d - h, w, h, A, 2.5) + Y(x + w / 2, 110 + d - h / 2 + 5, q[0], 14); x += w + 40; });
    var W = x - 4; return S(W, 166, yol(yo + "H" + (W - 6) + "V158H6Z", M, 2.5, "", "color-mix(in srgb, " + SARI + " 40%, var(--kagit))") + ic);
  };
  Z.ekopiramit = function (r) {
    var n = r.kat.length, h = 40, ic = "", W = 290, i; for (i = 0; i < n; i++) { var y = 8 + (n - 1 - i) * h, u = function (yy) { return 16 + 120 * (yy - 8) / (n * h); }, a = u(y) , b = u(y + h); ic += cok([[W / 2 - a, y], [W / 2 + a, y], [W / 2 + b, y + h], [W / 2 - b, y + h]], i % 2 ? K : A) + (r.kat[i].length * 7.6 > a + b ? Y(W / 2 + a + 12, y + h / 2 + 5, r.kat[i], 13, { yer: "start" }) : Y(W / 2, y + h / 2 + 5, r.kat[i], 13)); }
    return S(W, 16 + n * h, ic);
  };
  /* yalıtkan saplı küreler: [ad, artı, eksi]; cubuk "+" ya da "-" solda; toprak: topraklanan kürenin sırası */
  Z.kureler = function (r) {
    var ic = "", a = r.cubuk ? 112 : 46, G = r.degme ? 60 : 92; if (r.cubuk) { ic += R(8, 46, 58, 16, SOLUK, 2, 8); for (var i = 0; i < 4; i++) ic += Y(18 + i * 13, 59, r.cubuk === "-" ? "−" : "+", 15, { renk: r.cubuk === "-" ? "#2456d6" : KIR }); }
    r.kure.forEach(function (k, j) {
      var x = a + j * G, l = [], m; for (m = 0; m < Math.max(k[1], k[2]); m++) { if (m < k[1]) l.push("+"); if (m < k[2]) l.push("−"); }
      ic += R(x - 3, 84, 6, 46, SOLUK, 1.5) + R(x - 20, 130, 40, 7, SOLUK, 2) + N(x, 54, 30, A, 2.5); l.forEach(function (s, q) { var st = l.length > 4 ? 4 : l.length, sa = Math.floor(q / 4), al = Math.min(st, l.length - sa * 4); ic += Y(x + (q % 4 - (al - 1) / 2) * 12, 59 + (sa - (Math.ceil(l.length / 4) - 1) / 2) * 16, s, 15, { renk: s === "+" ? KIR : "#2456d6" }); });
      ic += Y(x, 154, k[0], 14); if (r.toprak === j + 1) ic += yol("M" + (x + 30) + " 54h16v62", M, 2.5) + C(x + 34, 116, x + 58, 116, 3) + C(x + 38, 122, x + 54, 122, 3) + C(x + 42, 128, x + 50, 128, 3);
    });
    return S(a + (r.kure.length - 1) * G + (r.toprak === r.kure.length ? 66 : 40), 160, ic);
  };
  /* iç içe sayı kümeleri: ic en içten dışa, yan ayrı bölge, dis hepsini kapsayan */
  Z.kumeler = function (r) {
    var n = r.ic.length, ic = R(4, 4, 342, 50 + n * 34, K, 2.5, 14) + Y(175, 24, r.dis, 14), W = r.yan ? 210 : 320, i; for (i = n - 1; i >= 0; i--) { var k = n - 1 - i; ic += R(14 + k * 12, 34 + k * 26, W - k * 24, 12 + n * 34 - k * 32 - 4, i % 2 ? K : A, 2, 12) + Y(14 + W / 2, 52 + k * 26, r.ic[i], 13); }
    if (r.yan) ic += R(234, 34, 102, 8 + n * 34, "color-mix(in srgb, " + SARI + " 35%, var(--kagit))", 2, 12) + Y(285, 42 + n * 17, r.yan, Math.min(13, 170 / r.yan.length));
    return S(350, 60 + n * 34, ic);
  };

  /* iki uçlu eşitsizlik */
  var eskiEsit = Z.esitsizlik;
  Z.esitsizlik = function (r) {
    if (!r.aralik) return eskiEsit(r);
    var n = r.son - r.bas, dx = 300 / n, X = function (v) { return 30 + (v - r.bas) * dx; }, ic = C(10, 44, 350, 44, 3), i, a = r.aralik;
    for (i = 0; i <= n; i++) ic += C(X(r.bas + i), 37, X(r.bas + i), 51, 2) + Y(X(r.bas + i), 70, sy(r.bas + i), 13);
    ic += C(X(a[0]), 44, X(a[1]), 44, 7, D); a.forEach(function (v, j) { ic += '<circle cx="' + X(v) + '" cy="44" r="8" fill="' + (r.dolu[j] ? D : K) + '" stroke="' + D + '" stroke-width="3.5"/>'; });
    return S(360, 80, ic);
  };

  /* Harita: kıyılar enlem boylamla, sadeleştirilmiş. Ülke sınırı çizilmez. */
  var DENIZ = [
    [[7,43.6],[7,36.9],[9.8,37.3],[11,37],[10.6,35.8],[10.1,33.9],[11,33.2],[13.2,32.9],[15.2,32.3],[16.6,31.2],[19,30.3],[20,31],[20.1,32.1],[21.6,32.9],[22.6,32.8],[24,32.1],[25.2,31.6],[27.2,31.3],[29,30.9],[29.9,31.2],[31,31.6],[32.3,31.3],[33.2,31.1],[34.4,31.5],[35,32.8],[35.5,33.9],[35.8,34.4],[35.8,35.5],[35.95,36.1],[36.2,36.6],[36.1,36.9],[35.6,36.6],[35.3,36.55],[34.6,36.8],[33.95,36.3],[32.8,36.05],[32.3,36.25],[32,36.55],[30.7,36.85],[30.5,36.4],[30.4,36.2],[29.6,36.2],[29.1,36.65],[28.2,36.75],[27.4,36.7],[28.2,37],[27.4,37],[27.2,37.35],[27.25,37.85],[26.3,38.2],[26.4,38.6],[27.1,38.45],[26.75,38.7],[26.95,39],[26.7,39.3],[26.95,39.55],[26.07,39.48],[26.2,40],[26.4,40.15],[26.75,40.4],[27.3,40.4],[27.8,40.5],[28,40.35],[28.9,40.4],[29.15,40.45],[28.9,40.6],[29.9,40.71],[29.9,40.76],[29.2,40.88],[29.02,41],[28.95,41],[28.2,41.07],[27.5,40.97],[27.1,40.6],[26.65,40.42],[26.35,40.18],[26.18,40.04],[26.2,40.32],[26.8,40.62],[26.05,40.7],[25.9,40.85],[24.4,40.93],[23.8,40.7],[24.3,40.15],[23.7,40.2],[23.4,39.95],[22.9,40.45],[22.9,40.62],[22.6,40.45],[22.65,39.95],[23.3,39.1],[24.2,38.2],[24,37.65],[23.6,37.95],[23,37.9],[23.4,37.35],[22.8,37.5],[23.1,36.5],[22.5,36.7],[22.4,36.45],[21.9,36.8],[21.6,37.2],[21.2,37.8],[21.7,38.3],[21.1,38.4],[20.7,38.95],[20.2,39.6],[19.4,40.4],[19.4,41.3],[19.5,41.9],[18.6,42.4],[17.2,43.1],[15.9,43.7],[14.9,44.7],[14.4,45.3],[13.6,45],[13.7,45.7],[12.4,45.4],[12.4,44.3],[13.6,43.6],[14.2,42.4],[16.1,41.8],[15.9,41.5],[18.5,40.2],[18.3,39.8],[17,40.5],[16.6,39.8],[17.1,39],[16.1,38],[15.7,38.1],[16.1,38.8],[15.6,40],[14.3,40.8],[12.3,41.7],[10.5,42.9],[10.2,44],[8.8,44.4]],
    [[29.05,41.2],[30.2,41.2],[31.4,41.3],[31.8,41.47],[32.4,41.75],[33.75,41.98],[35.15,42.05],[36,41.72],[36.35,41.3],[37.3,41.13],[37.9,41],[38.4,40.93],[39.7,41],[40.5,41.05],[41.6,41.65],[41.6,42.2],[41,43],[39,44.1],[37.7,44.7],[36.6,45.2],[35.4,45.05],[34.4,44.6],[33.5,44.5],[32.5,45.35],[33.6,46.1],[31.5,46.6],[30.7,46.45],[29.6,45.3],[28.65,44.2],[27.95,43.2],[27.5,42.5],[28,41.9],[28.9,41.3]],
    [[36.6,45.4],[37.5,45.6],[38.2,46.9],[37.5,47.1],[35.2,46.4],[35.2,45.6]],
    [[47.5,43],[47,44.5],[49,46.5],[51.5,47],[53,46.5],[53,45.2],[51,44.5],[50.3,44.3],[52.7,42.5],[52.5,41.7],[53.2,40],[53.9,38.9],[53.8,37],[51.5,36.7],[50,37.4],[48.9,37.8],[48.9,38.5],[49.4,39.3],[49.6,40.2],[50.3,40.4],[49.2,41],[48.5,42]],
    [[32.5,29.9],[33.2,28.7],[34.3,27.8],[34.5,28.4],[34.95,29.5],[34.7,28.2],[35.3,28],[36.7,26],[38,24.1],[39.1,22],[39.15,21.5],[40.5,19.7],[42.3,17],[42.8,15],[43.3,12.7],[45,12.8],[48,14],[52,15.6],[55,17.3],[57.8,19],[62,20],[62,10],[51,11.8],[43.2,11.8],[43,12.8],[41.2,14.6],[39.5,15.5],[38.6,18],[37.3,19],[37.3,20.5],[36.9,22],[35.6,24],[34.5,26],[33.6,27.5]],
    [[48,30],[48.7,28.5],[50.1,26.7],[50.2,25.5],[50.8,24.8],[51.3,26.1],[51.6,24.8],[52.5,24.2],[54.3,24.3],[56.2,26.1],[56.5,26.9],[54.7,26.5],[52.6,27.5],[51,28.8],[50.2,30.1],[49,30.4]]
  ], ADA = [[[32.3,35.05],[32.6,34.65],[33.7,34.95],[34.05,35],[33.9,35.25],[34.55,35.65],[33.2,35.35],[32.9,35.15]],[[23.6,35.5],[23.6,35.25],[24.8,34.95],[26.3,35.1],[25.7,35.35],[24.5,35.4]],[[27.75,36.1],[28.2,36.45],[28.05,36.05]],[[25.9,39.2],[26.4,39.37],[26.6,39.05],[26.2,39]],[[25.9,38.55],[26.12,38.4],[26,38.18]],[[26.65,37.75],[27,37.78],[26.9,37.68]],[[25.7,40.15],[25.95,40.22],[25.9,40.1]],[[25.97,39.85],[26.08,39.83],[26,39.78]],[[25.05,39.95],[25.4,40],[25.3,39.8]],[[12.5,38],[15.5,38.2],[15.1,36.7],[14,37.1],[12.5,37.6]],[[8.2,40.9],[9.3,41.2],[9.7,40],[9.5,39.1],[8.4,39]]],
  BAK = { anadolu: [25, 45.2, 35.2, 42.7], marmara: [25.4, 30.6, 39.2, 41.9], balkan: [13, 46, 31.5, 47.5], osmanli: [8, 52, 12.5, 47.5], ortadogu: [24, 56, 27, 45], arabistan: [31, 57, 12.5, 35] },
  YER = {"İstanbul":[28.97,41.02],"Ankara":[32.85,39.93],"İzmir":[27.14,38.42],"Selanik":[22.94,40.64],"Manastır":[21.33,41.03],"Sofya":[23.32,42.7],"Şam":[36.3,33.51],"Samsun":[36.33,41.29],"Havza":[35.67,40.97],"Amasya":[35.83,40.65],"Erzurum":[41.27,39.9],"Sivas":[37.02,39.75],"Balıkesir":[27.89,39.65],"Alaşehir":[28.52,38.35],"Eskişehir":[30.52,39.78],"Kütahya":[29.98,39.42],"Afyon":[30.54,38.76],"Bursa":[29.06,40.19],"Mudanya":[28.88,40.37],"Edirne":[26.56,41.67],"Çanakkale":[26.41,40.15],"Gelibolu":[26.67,40.41],"Konya":[32.48,37.87],"Adana":[35.32,37],"Mersin":[34.64,36.8],"Antalya":[30.7,36.89],"Antep":[37.38,37.07],"Gaziantep":[37.38,37.07],"Maraş":[36.94,37.58],"Kahramanmaraş":[36.94,37.58],"Urfa":[38.79,37.16],"Şanlıurfa":[38.79,37.16],"Hatay":[36.16,36.2],"Kars":[43.1,40.6],"Gümrü":[43.85,40.79],"Ardahan":[42.7,41.11],"Batum":[41.64,41.64],"Sarıkamış":[42.57,40.33],"Trabzon":[39.72,41],"Van":[43.38,38.5],"Diyarbakır":[40.23,37.91],"Muş":[41.5,38.74],"Bitlis":[42.11,38.4],"Elazığ":[39.22,38.67],"Malatya":[38.31,38.35],"Kayseri":[35.49,38.73],"Aydın":[27.84,37.85],"Uşak":[29.4,38.68],"Dumlupınar":[30,38.86],"Polatlı":[32.15,39.58],"Sakarya":[32,39.55],"İnönü":[30.14,39.81],"İzmit":[29.93,40.77],"Zonguldak":[31.79,41.45],"İnebolu":[33.76,41.97],"Kastamonu":[33.78,41.38],"Musul":[43.13,36.34],"Kerkük":[44.39,35.47],"Bağdat":[44.37,33.31],"Kutülamare":[45.82,32.5],"Basra":[47.8,30.5],"Halep":[37.16,36.2],"Beyrut":[35.5,33.89],"Kudüs":[35.22,31.78],"Gazze":[34.45,31.5],"Süveyş":[32.55,29.97],"Kahire":[31.24,30.04],"İskenderiye":[29.92,31.2],"Trablusgarp":[13.19,32.88],"Bingazi":[20.07,32.12],"Derne":[22.64,32.76],"Tobruk":[23.96,32.08],"Medine":[39.61,24.47],"Mekke":[39.83,21.42],"Taif":[40.42,21.27],"Cidde":[39.19,21.49],"Yemen":[44.2,15.37],"Sana":[44.2,15.37],"Atina":[23.73,37.98],"Belgrad":[20.46,44.8],"Bükreş":[26.1,44.43],"Üsküp":[21.43,42],"Tiran":[19.82,41.33],"İşkodra":[19.5,42.07],"Yanya":[20.85,39.66],"Kosova":[21.17,42.66],"Saraybosna":[18.41,43.86],"Sivastopol":[33.52,44.6],"Tahran":[51.39,35.69],"Tebriz":[46.29,38.08],"Bakü":[49.87,40.4],"Tiflis":[44.79,41.72],"Erivan":[44.51,40.18],"Lefkoşa":[33.36,35.17],"Roma":[12.5,41.9],"Viyana":[16.37,48.2],"Galiçya":[24,47.3],"Kafkasya":[43,42],"Hicaz":[39.3,23.2],"Medyen":[35.2,28.5],"Petra":[35.44,30.33],"Hayber":[39.29,25.7],"Busra":[36.48,32.52],"Gediz":[29.39,39.04],"Kocatepe":[30.35,38.65],"Söğüt":[30.18,40.02],"Nevşehir":[34.71,38.62],"Hacıbektaş":[34.56,38.94]};
  var hKes = 0;
  Z.harita = function (r) {
    var b = BAK[r.taban], k = Math.cos((b[2] + b[3]) / 2 * Math.PI / 180), s = Math.min(350 / ((b[1] - b[0]) * k), 330 / (b[3] - b[2])), W = (b[1] - b[0]) * k * s, H = (b[3] - b[2]) * s, id = "hrt" + (++hKes), DZ = "color-mix(in srgb, #2a7fd4 28%, var(--kagit))", KR = "color-mix(in srgb, #d9b66a 35%, var(--kagit))";
    var P = function (p) { return [(p[0] - b[0]) * k * s, (b[3] - p[1]) * s]; }, bl = function (l, f) { return '<polygon points="' + l.map(function (p) { p = P(p); return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(" ") + '" fill="' + f + '" stroke="' + M + '" stroke-width="1" stroke-linejoin="round"/>'; };
    var yer = r.yer.map(function (y) { var n = typeof y[2] === "number" ? [y[2], y[3]] : YER[y[0]]; return { ad: y[0], tur: y[1], p: P(n), m: r.gizli && r.gizli.indexOf(y[0]) >= 0 ? (r.harf ? "KLMNPRS".charAt(r.gizli.indexOf(y[0])) : "?") : typeof y[2] === "string" ? y[2] : y[0] }; });
    var ic = R(0, 0, W, H, KR, 0), dolu = []; DENIZ.forEach(function (l) { ic += bl(l, DZ); }); ADA.forEach(function (l) { ic += bl(l, KR); });
    var q1 = P([29.1, 41.22]), q2 = P([28.98, 41]); ic += C(q1[0], q1[1], q2[0], q2[1], Math.max(2, s * .035), "#5f9fdc");
    var deniz = { anadolu: [["Karadeniz", 39, 41.85], ["Akdeniz", 31.2, 35.6]], marmara: [["Karadeniz", 29.5, 41.55], ["Marmara Denizi", 28.1, 40.75], ["Ege", 25.75, 39.5]], balkan: [["Karadeniz", 34, 43.4], ["Akdeniz", 27, 33.6]], osmanli: [["Karadeniz", 34, 43.4], ["Akdeniz", 19, 34.4], ["Kızıldeniz", 37.2, 22.8]], ortadogu: [["Karadeniz", 35, 43.4], ["Akdeniz", 29.5, 33.8], ["Hazar", 51, 41.6]], arabistan: [["Kızıldeniz", 37, 23], ["Basra Körfezi", 51.7, 27.1]] }[r.taban];
    deniz.forEach(function (d) { var p = P([d[1], d[2]]); ic += Y(Math.min(Math.max(p[0], 28), W - 28).toFixed(1), p[1].toFixed(1), d[0], 9.5, { renk: "#2a6db0" }); });
    yer.forEach(function (y) { dolu.push([y.p[0] - 6, y.p[1] - 6, y.p[0] + 6, y.p[1] + 6]); });
    (r.ok || []).forEach(function (o) { var a = yer[o[0]].p, z = yer[o[1]].p, u = Math.hypot(z[0] - a[0], z[1] - a[1]) || 1, f = Math.min(9, u / 4); ic += okR(a[0] + (z[0] - a[0]) / u * f, a[1] + (z[1] - a[1]) / u * f, z[0] - (z[0] - a[0]) / u * f, z[1] - (z[1] - a[1]) / u * f, o[2] === "dusman" ? "#b3261e" : "#1d4fb8", 2.8); for (var t = .15; t < 1; t += .14) { var x = a[0] + (z[0] - a[0]) * t, yy = a[1] + (z[1] - a[1]) * t; dolu.push([x - 3, yy - 3, x + 3, yy + 3]); } });
    yer.forEach(function (y) {
      var x = y.p[0], t = y.p[1], g = y.m.length * 6.7 + 3, en = 1e9, sec = null, ortak = y.tur === "bolge";
      if (y.tur === "sehir") ic += N(x, t, 4, KIR, 1.5); else if (y.tur === "savas") ic += C(x - 5, t - 5, x + 5, t + 5, 3.2, "#b3261e") + C(x + 5, t - 5, x - 5, t + 5, 3.2, "#b3261e"); else if (y.tur === "cephe") ic += cok([[x, t - 7], [x + 7, t + 5], [x - 7, t + 5]], SARI, M, 1.8);
      var ad = ortak ? [[x - g / 2, t - 6]] : [[x + 8, t - 6], [x - 8 - g, t - 6], [x - g / 2, t - 20], [x - g / 2, t + 8], [x + 6, t - 17], [x + 6, t + 5], [x - 6 - g, t - 17], [x - 6 - g, t + 5], [x - g / 2, t - 31], [x - g / 2, t + 19]];
      ad.forEach(function (a, i) { var c2 = [a[0], a[1], a[0] + g, a[1] + 13], z = i * .5; if (c2[0] < 1 || c2[2] > W - 1 || c2[1] < 1 || c2[3] > H - 1) z += 400; dolu.forEach(function (d) { var ox = Math.min(c2[2], d[2]) - Math.max(c2[0], d[0]), oy = Math.min(c2[3], d[3]) - Math.max(c2[1], d[1]); if (ox > 0 && oy > 0) z += ox * oy; }); if (z < en) { en = z; sec = c2; } });
      dolu.push(sec); ic += '<rect x="' + sec[0].toFixed(1) + '" y="' + sec[1].toFixed(1) + '" width="' + g.toFixed(1) + '" height="13.5" rx="3" fill="var(--kagit)" fill-opacity=".82"/>' + Y((sec[0] + g / 2).toFixed(1), (sec[1] + 10.5).toFixed(1), y.m, 11.5);
    });
    return S(Math.round(W + 8), Math.round(H + 24), '<defs><clipPath id="' + id + '"><rect width="' + W.toFixed(1) + '" height="' + H.toFixed(1) + '" rx="8"/></clipPath></defs><g transform="translate(4,4)"><g clip-path="url(#' + id + ')">' + ic + '</g><rect width="' + W.toFixed(1) + '" height="' + H.toFixed(1) + '" rx="8" fill="none" stroke="' + M + '" stroke-width="2"/></g>' + Y(W / 2 + 4, H + 19, "Şematik harita; ölçekli değildir.", 10, { kalin: false }));
  };

  /* cümlenin ögeleri: [metin, etiket]; gizli: etiketi ? olacak parçaların sırası (0'dan) */
  Z.oge = function (r) {
    var x = 8, y = 8, ic = "", rn = [A, "color-mix(in srgb, " + SARI + " 40%, var(--kagit))", "color-mix(in srgb, " + YES + " 25%, var(--kagit))", "color-mix(in srgb, " + MOR + " 22%, var(--kagit))", "color-mix(in srgb, " + KIR + " 22%, var(--kagit))", K], en = 0, et = [];
    r.parca.forEach(function (p, i) {
      var g = (r.gizli || []).indexOf(i) >= 0, m = g ? "?" : p[1] || "", w = Math.max(p[0].length * 8.3, m.length * 7.4) + 18; if (x + w > 348 && x > 8) { x = 8; y += 68; }
      if (m && m !== "?" && et.indexOf(m) < 0) et.push(m); ic += R(x, y, w, 32, g || !m ? K : rn[et.indexOf(m) % 6], 2, 7) + Y(x + w / 2, y + 21, p[0], 15) + (m ? Y(x + w / 2, y + 48, m, 13, { renk: g ? KIR : M }) : ""); x += w + 6; en = Math.max(en, x);
    });
    return S(Math.round(en + 4), y + (r.parca.some(function (p) { return p[1]; }) || r.gizli ? 58 : 42), ic);
  };
  /* kaynak kutusu; not zorunlu: uydurma metin gerçek belge sanılmasın */
  Z.belge = function (r) {
    var l = bol(r.metin, 46), y = 46, ic = "", h = 46 + (r.baslik ? 22 : 0) + l.length * 18 + (r.kimden ? 22 : 0) + 24, simge = { gazete: "📰", mektup: "✉️", kanun: "📜", ani: "📖", afis: "📌", tutanak: "📝", soylev: "🎙️" };
    ic += R(5, 5, 350, h, "color-mix(in srgb, #d9b66a 18%, var(--kagit))", 2, 6) + Y(16, 28, simge[r.cins] + " " + { gazete: "Gazete", mektup: "Mektup", kanun: "Kanun", ani: "Anı", afis: "Duyuru", tutanak: "Tutanak", soylev: "Konuşma" }[r.cins], 13, { yer: "start" }) + (r.tarih ? Y(344, 28, r.tarih, 12, { yer: "end" }) : "") + C(16, 35, 344, 35, 1.2);
    if (r.baslik) { y += 12; ic += Y(180, y, r.baslik, Math.min(15, 600 / r.baslik.length)); y += 10; } y += 8;
    l.forEach(function (s) { ic += Y(18, y, s, 13.5, { yer: "start", kalin: false }); y += 18; }); if (r.kimden) { y += 2; ic += Y(344, y, r.kimden, 13, { yer: "end" }); y += 16; }
    return S(360, h + 10, ic + Y(18, h - 5, r.not, 11, { yer: "start", renk: KIR }));
  };
  Z.nedensonuc = function (r) {
    var f = function (l) { return l.map(function (t) { return bol(t, 15); }); }, a = f(r.sebep), b = f(r.sonuc), o = bol(r.olay, 11), yk = function (l) { return l.reduce(function (t, q) { return t + q.length * 15 + 12 + 8; }, -8); }, H = Math.max(yk(a), yk(b), o.length * 16 + 20), ic = Y(62, 14, "Sebepler", 12) + Y(302, 14, "Sonuçlar", 12), m = 24 + H / 2;
    [[a, 5, 0], [b, 245, 1]].forEach(function (q) { var y = 24 + (H - yk(q[0])) / 2; q[0].forEach(function (s) { var h = s.length * 15 + 12; ic += q[2] ? ok(228, m, 243, y + h / 2) : ok(121, y + h / 2, 134, m); ic += R(q[1], y, 115, h, q[2] ? "color-mix(in srgb, " + YES + " 20%, var(--kagit))" : "color-mix(in srgb, " + SARI + " 30%, var(--kagit))", 2, 7); s.forEach(function (t, i) { ic += Y(q[1] + 57.5, y + 17 + i * 15, t, 12); }); y += h + 8; }); });
    ic += R(136, m - o.length * 8 - 10, 92, o.length * 16 + 20, A, 2.5, 9); o.forEach(function (t, i) { ic += Y(182, m - o.length * 8 + 12 + i * 16, t, 12.5); }); return S(365, H + 32, ic);
  };
  window.RESIM8 = { yer: YER, taban: BAK };
})();
