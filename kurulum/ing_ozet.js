/* plan.txt ve icerik/*.json dosyalarından ozet.js üretir, sayıları yazar. Kullanım: bun kurulum/ing_ozet.js */
const fs = require("fs"), K = __dirname + "/../ingilizce-kursu/", o = { surum: Date.now().toString(36) }, say = { unite: 0, soru: 0, uretilen: 0, kelime: 0 };
for (const r of fs.readFileSync(K + "plan.txt", "utf8").split(/\r?\n/)) {
  const m = /^([ab][12])-\d\d \| /.exec(r); if (!m) continue;
  const p = r.split(" | "), u = { id: p[0].trim(), ad: p[1], konu: p[2], simge: "📘" }, d = K + "icerik/" + u.id + ".json";
  if (fs.existsSync(d)) {
    const k = JSON.parse(fs.readFileSync(d, "utf8"));
    Object.assign(u, { ad: k.ad, konu: k.konu, simge: k.simge, var: 1 });
    say.unite++; say.kelime += k.kelimeler.length;
    say.soru += k.sorular.length + k.yazmali.length + k.okuma.sorular.length + k.dinleme.sorular.length + k.yollar.length;
    say.uretilen += k.kelimeler.length * 4 + k.cumleler.length * 2 + 10; // kelime alıştırmaları, cümle kurma, çeviri, dikte
  }
  (o[m[1]] = o[m[1]] || []).push(u);
}
fs.writeFileSync(K + "ozet.js", "/* kurulum/ing_ozet.js üretir, elle değiştirme */\nwindow.ING_OZET=" + JSON.stringify(o) + ";\n");
console.log(say);
