# Yeni lise sınıfını ana sayfaya ekler, sürümü artırır: python -X utf8 kurulum/lise_yayin.py 10
import re, sys
n = int(sys.argv[1]); o = n - 1
SATIR = {10: "Matematik, Fizik, Kimya, Edebiyat, Felsefe", 11: "Matematik, Fizik, Kimya, Edebiyat, Tarih", 12: "Matematik, Fizik, Kimya, Edebiyat, İnkılap"}
t = open("index.html", encoding="utf8").read()
assert "sinif=%d" % n not in t, "zaten ekli"
def d(a, b, k=1):
    global t
    assert t.count(a) == k, (a, t.count(a)); t = t.replace(a, b)
d(f"3. sınıftan {o}. sınıfa", f"3. sınıftan {n}. sınıfa", 4)
a = f'<a href="lise/?sinif={o}" aria-label="{o}. sınıf dersleri">{o}</a>'
d(a, a + a.replace(str(o), str(n)))
m = re.search(rf'<a href="lise/\?sinif={o}"><b>.*?</a>', t).group(0)
d(m, m + f'<a href="lise/?sinif={n}"><b>{n}</b><span><strong>{n}. sınıf</strong><br>{SATIR[n]}</span></a>')
open("index.html", "w", encoding="utf8", newline="\n").write(t)
j = open("lise/lise.js", encoding="utf8").read(); s = int(re.search(r"surum: (\d+)", j).group(1))
open("lise/lise.js", "w", encoding="utf8", newline="\n").write(j.replace(f"surum: {s}", f"surum: {s+1}"))
h = open("lise/index.html", encoding="utf8").read(); assert f"lise.js?v={s}" in h
open("lise/index.html", "w", encoding="utf8", newline="\n").write(h.replace(f"lise.js?v={s}", f"lise.js?v={s+1}"))
print("sürüm", s + 1)
