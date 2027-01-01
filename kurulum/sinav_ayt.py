"""AYT Matematik: konu anlatımları (sinav_ayt_konu.py), testler ve 20 deneme. TYT ile ortak konuların soruları sinav_uret/sinav_zor kalıplarından gelir.
Kullanım: python -X utf8 kurulum/sinav_ayt.py   Denetim: sinav_ayt_cozucu.py (yalnız yayınlanan metinden yeniden çözer)."""
from sinav_uret import *
from sinav_zor import ZOR, G, svg, yz, cz, INCE
AK, AZ = {}, {}
def A(k):
    def s(f): AK.setdefault(k, []).append(f); return f
    return s
def B(k):
    def s(f): AZ.setdefault(k, []).append(f); return f
    return s
def Q(r, s, d, yan, c, **a): return S(r, s, d, yan, c, d, **a)
def pol(c, v="x"):
    n = len(c)-1; s = ""
    for i, a in enumerate(c):
        if not a: continue
        d = n-i; t = ("" if abs(a) == 1 and d else y(abs(a)))+((v+(us(d) if d > 1 else "")) if d else ""); s += (("−" if a < 0 else "") if not s else (" − " if a < 0 else " + "))+t
    return s or "0"
def deg(c, x): return sum(a*F(x)**(len(c)-1-i) for i, a in enumerate(c))
def tur(c): n = len(c)-1; return [a*(n-i) for i, a in enumerate(c[:-1])]
def nz(r, a, b): return r.choice([i for i in range(a, b+1) if i])
ALT = str.maketrans("0123456789", "₀₁₂₃₄₅₆₇₈₉")
def al_(n): return str(n).translate(ALT)
n_ = lambda p, q: f"({y(p)}, {y(q)})"
par = lambda a: f"({y(a)})" if a < 0 else y(a)
E = dict(eksi=True); C_ = math.comb

# ---------------- polinom
@A("polinom")
def _(r):
    c = [nz(r, -3, 3), nz(r, -5, 5), nz(r, -6, 6), nz(r, -9, 9)]; a = nz(r, -3, 3); d = deg(c, a)
    return Q(r, f"P(x) = {pol(c)} polinomunun {pol([1, -a])} ile bölümünden kalan kaçtır?", d, [deg(c, -a), c[3], d+a, -d], f"Böleni sıfır yapan x = {y(a)} değeri polinomda yerine yazılır: P({y(a)}) = {y(d)}.", **E)
@A("polinom")
def _(r):
    a = nz(r, -4, 4); b, c = nz(r, -6, 6), nz(r, -3, 3)*a; m = F(-(a**3+b*a+c), a*a)
    if m.denominator > 1 or abs(m) > 20: return
    return Q(r, f"P(x) = x³ + mx² {'+' if b > 0 else '−'} {abs(b) if abs(b) > 1 else ''}x {isr(c)} polinomunun bir çarpanı {pol([1, -a])} olduğuna göre m kaçtır?", m, [-m, m+a, m-a, m+b], f"Çarpan olduğu için P({y(a)}) = 0 olmalıdır. {y(a**3)} + {a*a if abs(a) > 1 else ''}m {isr(b*a)} {isr(c)} = 0 eşitliğinden m = {y(m)}.", **E)
@A("polinom")
def _(r):
    a, b, n, c = R(r, 2, 4), nz(r, -3, 3), R(r, 2, 4), nz(r, -9, 9); d = F(a+b)**n+c
    if abs(a+b) < 2: return
    return Q(r, f"P(x) = ({pol([a, b])}){us(n)} {isr(c)} polinomunun katsayılarının toplamı kaçtır?", d, [F(b)**n+c, d-c, a+b+c, d+1], f"Katsayılar toplamı x yerine 1 yazılarak bulunur: P(1) = {par(a+b)}{us(n)} {isr(c)} = {y(d)}.", **E)
@A("polinom")
def _(r):
    m, n, k, l = R(r, 2, 6), R(r, 1, 6), R(r, 2, 4), R(r, 1, 3); d = m*k+n*l
    return Q(r, f"P(x) polinomunun derecesi {m}, Q(x) polinomunun derecesi {n} olduğuna göre P(x){us(k)} · Q(x){us(l) if l > 1 else ''} polinomunun derecesi kaçtır?", d, [m+n, m**k+n, (m+n)*k, m*n], f"Üs alınca derece üsle çarpılır, çarpımda dereceler toplanır: {m} · {k} + {n} · {l} = {d}.")
@A("polinom")
def _(r):
    a, t = nz(r, -4, 4), nz(r, -4, 4); c = [R(r, 1, 3), nz(r, -5, 5), nz(r, -9, 9)]; d = deg(c, t-a)
    return Q(r, f"P({pol([1, a])}) = {pol(c)} olduğuna göre P({y(t)}) kaçtır?", d, [deg(c, t), deg(c, t+a), d+a, d-2], f"{pol([1, a])} = {y(t)} ise x = {y(t-a)}. Bu değer sağ tarafta yazılır: P({y(t)}) = {y(d)}.", **E)
@B("polinom")
def _(r):
    a, b = r.sample([-3, -2, -1, 1, 2, 3, 4], 2); m, n = nz(r, -5, 5), nz(r, -9, 9); u, v = m*a+n, m*b+n
    return Q(r, f"Bir P(x) polinomunun {pol([1, -a])} ile bölümünden kalan {y(u)}, {pol([1, -b])} ile bölümünden kalan {y(v)} olduğuna göre P(x) polinomunun ({pol([1, -a])}) · ({pol([1, -b])}) ile bölümünden kalan polinomun sabit terimi kaçtır?", n, [u*v, u+v, m, -n], f"Kalan mx + n biçimindedir. P({y(a)}) = {y(u)} ve P({y(b)}) = {y(v)} koşullarından m = {y(m)}, n = {y(n)} bulunur.", **E)
@B("polinom")
def _(r):
    a, b, c = sorted(r.sample(range(-4, 6), 3)); k = nz(r, -9, 9); t = R(r, -4, 6); d = (t-a)*(t-b)*(t-c)+k
    if t in (a, b, c) or abs(d) > 150: return
    return Q(r, f"Başkatsayısı 1 olan üçüncü dereceden bir P(x) polinomu için P({y(a)}) = P({y(b)}) = P({y(c)}) = {y(k)} olduğuna göre P({y(t)}) kaçtır?", d, [d-k, k, -d, d+k], f"P(x) − {par(k)} polinomunun kökleri {y(a)}, {y(b)} ve {y(c)} olur. P({y(t)}) = {par(t-a)} · {par(t-b)} · {par(t-c)} {isr(k)} = {y(d)}.", **E)
@B("polinom")
def _(r):
    a, b = nz(r, -5, 7), nz(r, -5, 7); s, p = a+b, a*b; d = a**3+b**3
    if a == b or s == 0: return
    return Q(r, f"x + y = {y(s)} ve x · y = {y(p)} olduğuna göre x³ + y³ kaçtır?", d, [s**3, s**3+3*p*s, s*s-2*p, d+p], f"x³ + y³ = (x + y)³ − 3xy · (x + y) = {y(s**3)} − {par(3*p*s)} = {y(d)}.", **E)
# ---------------- ikinci dereceden denklem ve eşitsizlik
@A("ikinci")
def _(r):
    a, b = nz(r, -7, 9), nz(r, -7, 9); s, p = a+b, a*b
    if a == b or s == 0: return
    return Q(r, f"{pol([1, -s, p])} = 0 denkleminin köklerinin kareleri toplamı kaçtır?", s*s-2*p, [s*s, s*s+2*p, s*s-p, s-2*p], f"Kökler toplamı {y(s)}, kökler çarpımı {y(p)}. Kareler toplamı {par(s)}² − 2 · {par(p)} = {s*s-2*p}.")
@A("ikinci")
def _(r):
    a = nz(r, -9, 9)
    return Q(r, f"x² {isr(-2*a)}x + m = 0 denkleminin birbirine eşit iki kökü olduğuna göre m kaçtır?", a*a, [2*abs(a), 4*a*a, abs(a), a*a+1], f"Eşit iki kök için diskriminant sıfırdır: {par(-2*a)}² − 4m = 0. {4*a*a} = 4m, m = {a*a}.")
@A("ikinci")
def _(r):
    a, b = nz(r, -8, 9), nz(r, -8, 9)
    if a == b or a+b in (0, 1, -1): return
    return Q(r, f"x² {isr(-a-b)}x + n = 0 denkleminin köklerinden biri {y(a)} olduğuna göre öteki kök kaçtır?", b, [-b, a+b, -a-b, a*b], f"Kökler toplamı {y(a+b)} olur. Öteki kök {y(a+b)} − {par(a)} = {y(b)}.", **E)
@A("ikinci")
def _(r):
    a = R(r, -6, 4); b = a+R(r, 2, 9); s = a+b
    if s == 0 or a*b == 0: return
    return Q(r, f"{pol([1, -s, a*b])} < 0 eşitsizliğini sağlayan kaç farklı x tam sayısı vardır?", b-a-1, [b-a, b-a+1, abs(s), b-a-2], f"İfadenin kökleri {y(a)} ve {y(b)}. Kökler arasında ifade negatiftir: {y(a)} < x < {y(b)}. Uçlar alınmaz, {b-a-1} tam sayı vardır.")
@A("ikinci")
def _(r):
    a, b = nz(r, -8, 9), nz(r, -8, 9); s, p = a+b, a*b
    if s == 0 or a == b: return
    d = F(s, p); return Q(r, f"{pol([1, -s, p])} = 0 denkleminin kökleri x₁ ve x₂ olduğuna göre {{1/x₁}} + {{1/x₂}} toplamı kaçtır?", d, [F(p, s), -d, F(1, p), F(1, s)], f"Payda eşitlenince kökler toplamı bölü kökler çarpımı elde edilir: {par(s)} ÷ {par(p)} = {y(d)}.", **E)
@B("ikinci")
def _(r):
    a, b, c = sorted(r.sample(range(1, 15), 3)); d = a+c-b
    if b-a < 2: return
    return Q(r, f"{{(x − {a}) · (x − {b})/x − {c}}} ≤ 0 eşitsizliğini sağlayan kaç farklı pozitif x tam sayısı vardır?", d, [d+1, d-1, c-b, a, c], f"Kritik değerler {a}, {b} ve {c}. İşaret tablosundan x ≤ {a} ya da {b} ≤ x < {c} bulunur; {c} paydayı sıfır yaptığı için alınmaz. Pozitif tam sayılar: {a} + {c-b} = {d}.")
@B("ikinci")
def _(r):
    a, k = R(r, 3, 20), R(r, 1, 12); b = a+k; yer = r.choice(["bir bahçenin", "bir salonun", "bir tarlanın"])
    return Q(r, f"Dikdörtgen biçimindeki {yer} uzun kenarı kısa kenarından {k} m fazla, alanı {a*b} m²’dir. Çevresi kaç metredir?", 2*(a+b), [a+b, 2*a+b, 4*a, 4*b], f"Kısa kenar x olsun: x² + {k if k > 1 else ''}x − {a*b} = 0. Pozitif kök x = {a}, uzun kenar {b}. Çevre 2 · ({a} + {b}) = {2*(a+b)}.", adim=2)
@B("ikinci")
def _(r):
    a, b, k = nz(r, -6, 7), nz(r, -6, 7), nz(r, -3, 4); s, p = a+b, a*b; d = (a+k)*(b+k)
    if s == 0 or a == b or d == 0: return
    return Q(r, f"{pol([1, -s, p])} = 0 denkleminin kökleri x₁ ve x₂ olduğuna göre kökleri x₁ {isr(k)} ve x₂ {isr(k)} olan, başkatsayısı 1 olan ikinci dereceden denklemin sabit terimi kaçtır?", d, [p+k, p+k*k, p+k*s, p-k], f"Sabit terim yeni köklerin çarpımıdır: x₁x₂ + {par(k)} · (x₁ + x₂) + {k*k} = {y(p)} + {par(k*s)} + {k*k} = {y(d)}.", **E)
# ---------------- parabol
@A("parabol")
def _(r):
    a, c = nz(r, -6, 6), nz(r, -9, 12); d = c-a*a
    return Q(r, f"y = {pol([1, -2*a, c])} parabolünün tepe noktasının ordinatı kaçtır?", d, [c, a, c+a*a, -d], f"Tepe noktasının apsisi {y(a)}. Ordinatı {a*a} − {2*a*a} {isr(c)} = {y(d)}.", **E)
@A("parabol")
def _(r):
    a, b = sorted((nz(r, -8, 9), nz(r, -8, 9)))
    if b-a < 2 or a+b == 0: return
    return Q(r, f"y = {pol([1, -a-b, a*b])} parabolünün x eksenini kestiği noktalar arasındaki uzaklık kaç birimdir?", b-a, [abs(a+b), abs(a*b), b-a+1, b-a-1], f"{pol([1, -a-b, a*b])} = 0 denkleminin kökleri {y(a)} ve {y(b)}. Uzaklık {y(b)} − {par(a)} = {b-a}.")
@A("parabol")
def _(r):
    a, p, q = nz(r, -4, 4), nz(r, -4, 4), nz(r, -9, 9); c = a*p*p+q
    return Q(r, f"Tepe noktası T{n_(p, q)} olan ve y eksenini {n_(0, c)} noktasında kesen parabolün denklemi y = a · (x − r)² + k biçiminde yazılıyor. a kaçtır?", a, [-a, a+1, c-q, q], f"r = {y(p)} ve k = {y(q)} olur. x = 0 için {p*p if p*p > 1 else ''}a {isr(q)} = {y(c)}, buradan a = {y(a)}.", **E)
@A("parabol")
def _(r):
    a, m = nz(r, -4, 4), nz(r, -7, 7); return Q(r, f"y = {pol([a, -2*a*m, nz(r, -9, 9)])} parabolünün simetri ekseni x = k doğrusu olduğuna göre k kaçtır?", m, [-m, 2*m, -2*m, a*m], f"Simetri ekseni x = −b ÷ 2a doğrusudur: k = {y(2*a*m)} ÷ {par(2*a)} = {y(m)}.", **E)
@A("parabol")
def _(r):
    m, c = nz(r, -7, 7), nz(r, -9, 9); d = m*m+c; return Q(r, f"f(x) = {pol([-1, 2*m, c])} fonksiyonunun alabileceği en büyük değer kaçtır?", d, [c, m, m*m, d+m], f"Kollar aşağı doğru olduğundan en büyük değer tepe noktasındadır. x = {y(m)} için f({y(m)}) = {y(d)}.", **E)
@B("parabol")
def _(r):
    n, h = R(r, 1, 6), R(r, 0, 12); d = 5*n*n+h; ek = f" {h} m yükseklikteki bir platformdan" if h else " yerden"
    return Q(r, f"Bir top{ek} yukarı doğru atılıyor. Topun t saniye sonra yerden yüksekliği metre olarak h(t) = {pol([-5, 10*n]+[h], 't')} ile veriliyor. Topun yerden yüksekliği en çok kaç metre olur?", d, [5*n*n if h else 10*n, 10*n+h, n, d+5], f"Tepe noktası t = {10*n} ÷ 10 = {n} anındadır. h({n}) = {10*n*n} − {5*n*n} + {h} = {d}.")
@B("parabol")
def _(r):
    u, v, m = nz(r, -5, 6), nz(r, -5, 6), nz(r, -4, 4); n = nz(r, -6, 6); b, c = m-u-v, n+u*v
    if u == v or u+v == 0 or b == 0 or c == 0: return
    return Q(r, f"y = {pol([1, b, c])} parabolü ile y = {pol([m, n])} doğrusunun kesiştiği iki noktanın apsisleri toplamı kaçtır?", u+v, [-u-v, u*v, -b, m], f"Ortak noktalarda {pol([1, b, c])} = {pol([m, n])}. Düzenlenince {pol([1, -u-v, u*v])} = 0 olur; kökler toplamı {y(u+v)}.", **E)
@B("parabol")
def _(r):
    p, q = R(r, -4, -1), R(r, 1, 5); a = r.choice([1, 2, -1, -2]); c = a*p*q; t = R(r, p-1, q+2)
    if t in (p, q, 0): return
    d = a*(t-p)*(t-q); X = lambda v: 150+22*v; tp = F(p+q, 2); ust = abs(float(a*(tp-p)*(tp-q))); o = 75/max(ust, abs(c)); yy = lambda v: (110 if a > 0 else 105)-o*v
    L = [p-.7+(q-p+1.4)*i/40 for i in range(41)]; ic = cz("M10 %gH290" % yy(0), INCE)+cz("M150 10V205", INCE)+cz("M"+"L".join(f"{X(v):.1f} {yy(a*(v-p)*(v-q)):.1f}" for v in L))+yz(X(p)-12, yy(0)+(17 if a > 0 else -6), y(p), 14)+yz(X(q)+12, yy(0)+(17 if a > 0 else -6), y(q), 14)+yz(150+(17 if p+q <= 0 else -17), yy(c)+(16 if a > 0 else -6), y(c), 14)
    return G(Q(r, f"Şekilde f(x) parabolünün grafiği verilmiştir. Buna göre f({y(t)}) kaçtır?", d, [-d, c, d+a, F(d, a)], f"Kökler {y(p)} ve {y(q)} olduğundan f(x) = a · ({pol([1, -p])}) · ({pol([1, -q])}). f(0) = {y(c)} ile a = {y(a)}. f({y(t)}) = {par(a)} · {par(t-p)} · {par(t-q)} = {y(d)}.", **E), svg(300, 215, f"Parabol: x eksenini {y(p)} ve {y(q)} noktalarında, y eksenini {y(c)} noktasında kesiyor", ic))
# ---------------- diziler
@A("dizi")
def _(r):
    a, e = R(r, -9, 20), nz(r, -5, 7); m, n, k = sorted(r.sample(range(2, 21), 3)); f = lambda i: a+(i-1)*e
    return Q(r, f"Bir aritmetik dizide a{al_(m)} = {y(f(m))} ve a{al_(n)} = {y(f(n))} olduğuna göre a{al_(k)} kaçtır?", f(k), [f(k)+e, f(k)-e, f(n)+e, f(m)+f(n)], f"Ortak fark ({y(f(n))} − {par(f(m))}) ÷ ({n} − {m}) = {y(e)}. a{al_(k)} = {y(f(n))} + {k-n} · {par(e)} = {y(f(k))}.", **E)
@A("dizi")
def _(r):
    a, q = R(r, 1, 9), r.choice([2, 3]); m = R(r, 2, 3); n = m+R(r, 2, 3); f = lambda i: a*q**(i-1)
    return Q(r, f"Pozitif terimli bir geometrik dizide a{al_(m)} = {f(m)} ve a{al_(n)} = {f(n)} olduğuna göre a₁ kaçtır?", a, [a*q, q, a+q, a+1], f"Ortak çarpan r olsun. r{us(n-m)} = {f(n)} ÷ {f(m)} = {q**(n-m)}, r = {q}. a₁ = {f(m)} ÷ {q**(m-1)} = {a}.")
@A("dizi")
def _(r):
    a, e, n = R(r, 1, 12), R(r, 2, 8), R(r, 8, 30); s = a+(n-1)*e; d = F(n*(a+s), 2)
    return Q(r, f"İlk terimi {a}, ortak farkı {e} olan aritmetik dizinin ilk {n} teriminin toplamı kaçtır?", d, [n*s, d+s, d-s, n*(a+s)], f"{n}. terim {a} + {n-1} · {e} = {s}. Toplam {n} · ({a} + {s}) ÷ 2 = {y(d)}.")
@A("dizi")
def _(r):
    a, q, n = R(r, 1, 6), r.choice([2, 3]), R(r, 4, 7); d = a*(q**n-1)//(q-1)
    if d > 2500: return
    return Q(r, f"İlk terimi {a}, ortak çarpanı {q} olan geometrik dizinin ilk {n} teriminin toplamı kaçtır?", d, [a*q**n, a*q**(n-1), d+a, d-a], f"Toplam {a} · ({q}{us(n)} − 1) ÷ ({q} − 1) = {d}.", adim=a)
@A("dizi")
def _(r):
    a, p, c, n = R(r, 1, 5), R(r, 2, 3), nz(r, -3, 5), R(r, 4, 5); L = [a]
    while len(L) < n: L.append(p*L[-1]+c)
    if L[1] == L[0] or min(L) < 0: return
    return Q(r, f"a₁ = {a} ve her n pozitif tam sayısı için aₙ₊₁ = {p} · aₙ {isr(c)} olduğuna göre a{al_(n)} kaçtır?", L[-1], [L[-2], L[-1]-c, p*L[-1]+c, L[-1]+p], "Terimler sırayla hesaplanır: "+", ".join(map(str, L))+".")
@B("dizi")
def _(r):
    p, b, k = R(r, 1, 3), nz(r, -5, 7), R(r, 4, 15); f = lambda n: p*n*n+b*n; d = f(k)-f(k-1)
    if f(1) <= 0: return
    return Q(r, f"Bir dizinin ilk n teriminin toplamı Sₙ = {pol([p, b, 0], 'n')} olduğuna göre a{al_(k)} kaçtır?", d, [f(k), d+2*p, d-2*p, f(k-1)], f"a{al_(k)} = S{al_(k)} − S{al_(k-1)} = {f(k)} − {f(k-1)} = {d}.")
@B("dizi")
def _(r):
    a = R(r, 1, 12); q = F(R(r, 2, 5), R(r, 1, 3)); x = a; u, v = x*q-x, x*q*q-x
    if q <= 1 or u.denominator > 1 or v.denominator > 1 or v == 2*u: return
    return Q(r, f"x, x + {y(u)} ve x + {y(v)} sayıları bu sırayla bir geometrik dizinin ardışık üç terimi olduğuna göre x kaçtır?", x, [u, v-u, x+1, 2*x], f"Ortadaki terimin karesi öteki ikisinin çarpımıdır: (x + {y(u)})² = x · (x + {y(v)}). {y(u*u)} = {y(v-2*u) if v-2*u != 1 else ''}x, x = {x}.")
@B("dizi")
def _(r):
    n = R(r, 3, 6); H = 2**(n-1)*R(r, 1, 10); d = H+2*sum(F(H, 2**i) for i in range(1, n))
    if H > 320: return
    return Q(r, f"{H} m yükseklikten bırakılan bir top, yere her çarpışında düştüğü yüksekliğin yarısı kadar yükseliyor. Top yere {n}. kez çarptığı ana kadar toplam kaç metre yol alır?", d, [2*H, d-H, 3*H, F(d+H, 2)], f"İlk düşüş {H} m. Sonra her sıçrayışta çıkış ve iniş vardır: {H} + 2 · ({' + '.join(y(F(H, 2**i)) for i in range(1, n))}) = {y(d)}.")
# ---------------- binom ve olasılık
@A("binom")
def _(r):
    a, b, n = R(r, 1, 4), nz(r, -3, 4), R(r, 3, 6); d = (a+b)**n
    if a+b < 2 or d > 5000: return
    return Q(r, f"({pol([a, b])}){us(n)} ifadesinin açılımındaki katsayıların toplamı kaçtır?", d, [2**n, (a+b)*n, b**n, d+1], f"x yerine 1 yazılır: ({a} {isr(b)}){us(n)} = {a+b}{us(n)} = {d}.", adim=a+b)
@A("binom")
def _(r):
    a, b, n = R(r, 1, 3), nz(r, -3, 3), R(r, 4, 6); k = R(r, 2, n-1); d = C_(n, k)*a**k*b**(n-k)
    if abs(d) > 3000: return
    return Q(r, f"({pol([a, b])}){us(n)} ifadesinin açılımında x{us(k)} teriminin katsayısı kaçtır?", d, [C_(n, k), -d, C_(n, k)*a**k, C_(n, k)*b**(n-k)], f"x{us(k)} terimi {n} çarpanın {k} tanesinden x seçilerek oluşur: {C_(n, k)} · {a**k} · {par(b**(n-k))} = {y(d)}.", **E)
@A("binom")
def _(r):
    p, q = F(R(r, 1, 4), 5), F(R(r, 1, 3), r.choice([4, 7])); a, b = r.sample(["Ada", "Efe", "Nil", "Can"], 2); d = p*(1-q)
    return Q(r, f"Bir soruyu birbirinden bağımsız olarak {a} {y(p)}, {b} {y(q)} olasılıkla çözüyor. Soruyu {a} adlı öğrencinin çözüp {b} adlı öğrencinin çözememesi olasılığı kaçtır?", d, [p*q, (1-p)*q, 1-p*q, (1-p)*(1-q)], f"{b} adlı öğrencinin çözememe olasılığı 1 − {y(q)} = {y(1-q)}. Bağımsız olaylarda olasılıklar çarpılır: {y(p)} · {y(1-q)} = {y(d)}.", ust=F(99, 100))
@A("binom")
def _(r):
    s, a = R(r, 4, 10), R(r, 1, 6); L = [(i, s-i) for i in range(1, 7) if 1 <= s-i <= 6]; u = sum(a in t for t in L)
    if not u or u == len(L): return
    d = F(u, len(L)); return Q(r, f"Atılan iki zarın üst yüzüne gelen sayıların toplamının {s} olduğu biliniyor. Zarlardan en az birinin {a} gelmiş olma olasılığı kaçtır?", d, [F(u, 36), F(len(L), 36), 1-d, F(1, 6)], f"Toplamı {s} olan {len(L)} durum vardır. Bunların {u} tanesinde {a} bulunur: {u} ÷ {len(L)} = {y(d)}.", ust=F(99, 100))
@A("binom")
def _(r):
    n = R(r, 6, 25); return Q(r, f"Bir toplantıdaki herkes birbiriyle bir kez tokalaşmış ve toplam {C_(n, 2)} tokalaşma olmuştur. Toplantıda kaç kişi vardır?", n, [n-1, n+1, 2*n, n+2], f"n · (n − 1) ÷ 2 = {C_(n, 2)} olmalıdır. {n} · {n-1} ÷ 2 = {C_(n, 2)} olduğundan n = {n}.")
@B("binom")
def _(r):
    n, a = r.choice([3, 6, 9]), nz(r, -3, 3); k = 2*n//3; d = C_(n, k)*a**k
    if abs(d) > 9000: return
    return Q(r, f"(x² {'+' if a > 0 else '−'} {{{abs(a)}/x}}){us(n)} ifadesinin açılımındaki sabit terim kaçtır?", d, [C_(n, k), C_(n, k)*abs(a), a**k, 2*d, d+C_(n, k)], f"İkinci terim k kez seçilirse x kuvveti 2 · ({n} − k) − k olur. Sıfır olması için k = {k}. Sabit terim {C_(n, k)} · {a**k} = {d}.")
@B("binom")
def _(r):
    p, q = F(R(r, 1, 4), 5), F(R(r, 1, 3), r.choice([4, 6, 7])); d = 1-(1-p)*(1-q)
    return Q(r, f"Bir hedefe birer kez atış yapan iki okçunun hedefi vurma olasılıkları {y(p)} ve {y(q)} olarak veriliyor. Atışlar bağımsız olduğuna göre hedefin vurulma olasılığı kaçtır?", d, [p*q, (1-p)*(1-q), 1-p*q, p+q if p+q < 1 else p*(1-q)], f"İkisinin de vuramama olasılığı {y(1-p)} · {y(1-q)} = {y((1-p)*(1-q))}. Hedefin vurulma olasılığı 1 − {y((1-p)*(1-q))} = {y(d)}.", ust=F(99, 100))
@B("binom")
def _(r):
    a, b, c, e = (R(r, 1, 6) for _i in range(4)); p, q = F(a, a+b), F(c, c+e); d = (p+q)/2
    if p == q: return
    return Q(r, f"Birinci torbada {a} kırmızı ve {b} beyaz, ikinci torbada {c} kırmızı ve {e} beyaz top vardır. Rastgele seçilen bir torbadan rastgele bir top çekiliyor. Topun kırmızı olma olasılığı kaçtır?", d, [F(a+c, a+b+c+e), p*q, p+q if p+q < 1 else p*q/2, 1-d], f"Her torbanın seçilme olasılığı {{1/2}}. {{1/2}} · {y(p)} + {{1/2}} · {y(q)} = {y(d)}.", ust=F(99, 100))
# ---------------- logaritma
lg = lambda b: "log"+al_(b)
@A("log")
def _(r):
    a, b = r.sample([2, 3, 5, 7], 2); m, n = R(r, 2, 6 if a == 2 else 4), R(r, 2, 6 if b == 2 else 3)
    return Q(r, f"{lg(a)} {a**m} + {lg(b)} {b**n} işleminin sonucu kaçtır?", m+n, [m*n, a+b, m+n+1, abs(m-n)], f"{a}{us(m)} = {a**m} ve {b}{us(n)} = {b**n} olduğundan toplam {m} + {n} = {m+n}.")
@A("log")
def _(r):
    b, k, c = r.choice([2, 3, 4, 5]), R(r, 2, 4), nz(r, -9, 9); a = r.choice([1, 2, 3]); x = F(b**k-c, a)
    if x.denominator > 1: return
    return Q(r, f"{lg(b)} ({pol([a, c])}) = {k} olduğuna göre x kaçtır?", x, [b**k, b*k-c, x+c, k**b], f"{pol([a, c])} = {b}{us(k)} = {b**k}. Buradan x = {y(x)}.", **E)
@A("log")
def _(r):
    i, j = R(r, 1, 4), R(r, 1, 3); N_ = 2**i*3**j; f = lambda u, v: " + ".join(("" if c == 1 else str(c))+h for c, h in ((u, "a"), (v, "b")) if c)
    Y = [f(j, i), f(i+1, j), f(i, j+1), f(i+1, j+1), f(i+2, j)]
    return Q(r, f"log 2 = a ve log 3 = b olduğuna göre log {N_} ifadesinin a ve b türünden eşiti aşağıdakilerden hangisidir?", f(i, j), Y, f"{N_} = 2{us(i) if i > 1 else ''} · 3{us(j) if j > 1 else ''}. Çarpımın logaritması toplama dönüşür: {f(i, j)}.")
@A("log")
def _(r):
    b = r.choice([6, 10, 12, 15, 20]); k = R(r, 2, 3); N_ = b**k; L = [i for i in range(2, N_) if N_ % i == 0 and i != N_//i and round(math.log(i, b), 9) % 1]; u = r.choice(L)
    if max(u, N_//u) > 600: return
    return Q(r, f"{lg(b)} {u} + {lg(b)} {N_//u} işleminin sonucu kaçtır?", k, [k+1, b, 2*k, k-1], f"Tabanlar aynı olduğundan sayılar çarpılır: {u} · {N_//u} = {N_} = {b}{us(k)}. Sonuç {k}.")
@A("log")
def _(r):
    a, b, k = r.choice([2, 3]), r.choice([2, 3, 5]), R(r, 1, 3); i = a**k
    if b**i > 7000 or i < 2: return
    return Q(r, f"{lg(a)} ({lg(b)} {b**i}) işleminin sonucu kaçtır?", k, [i, k+1, b, a*k+1], f"Önce içteki logaritma: {b}{us(i)} = {b**i} olduğundan {i}. Sonra {a}{us(k)} = {i} olduğundan sonuç {k}.")
@B("log")
def _(r):
    b, m = r.choice([2, 3]), R(r, 2, 6); N_ = b**m; x = r.choice([i for i in range(2, N_+1) if N_ % i == 0]); k = x-N_//x
    if k <= 0: return
    return Q(r, f"{lg(b)} x + {lg(b)} (x − {k}) = {m} denklemini sağlayan x değeri kaçtır?", x, [N_//x, k, N_, x+k], f"x · (x − {k}) = {b}{us(m)} = {N_}. Bu denklemin kökleri {x} ve {y(-(N_//x))}. Logaritmanın içi pozitif olacağından x = {x}.")
@B("log")
def _(r):
    a = F(R(r, 20, 60), 10); k = R(r, 1, 4); d = 10**k
    return Q(r, f"Bir ölçekte büyüklük, sarsıntının genliğinin 10 tabanında logaritması alınarak bulunuyor. Büyüklüğü {on(a+k)} olan sarsıntının genliği, büyüklüğü {on(a)} olan sarsıntının genliğinin kaç katıdır?", d, [k, 10*k, d*10, 2**k, d*100]+([d//10] if k > 1 else []), f"Büyüklükler farkı {on(a+k)} − {on(a)} = {k}. Genliklerin oranı 10{us(k)} = {d}." if k > 1 else f"Büyüklükler farkı {on(a+k)} − {on(a)} = 1. Genliklerin oranı 10.", adim=10)
@B("log")
def _(r):
    b, k = r.choice([(2, 3), (2, 4), (2, 5), (2, 6), (3, 2), (3, 3), (3, 4), (4, 2), (4, 3), (5, 2), (5, 3)]); N_ = b**k
    return Q(r, f"{lg(b)} {b+1} · {lg(b+1)} {b+2} · … · {lg(N_-1)} {N_} çarpımının sonucu kaçtır?", k, [N_-b, b, k+1, N_], f"Taban değiştirilince ara terimler sadeleşir ve {lg(b)} {N_} kalır. {b}{us(k)} = {N_} olduğundan sonuç {k}.")
# ---------------- limit ve süreklilik
@A("limit")
def _(r):
    c, a = [R(r, 1, 3), nz(r, -6, 6), nz(r, -9, 9)], nz(r, -4, 5); d = deg(c, a)
    return Q(r, f"x sayısı {y(a)} değerine yaklaşırken {pol(c)} ifadesinin limiti kaçtır?", d, [deg(c, -a), deg(tur(c), a), c[2], d+a], f"Polinomlarda limit, değerin kendisidir. x = {y(a)} yazılır: {y(d)}.", **E)
@A("limit")
def _(r):
    a, b = nz(r, -7, 7), nz(r, -7, 7)
    if a+b == 0 or a == b: return
    return Q(r, f"x sayısı {y(a)} değerine yaklaşırken {{{pol([1, -a-b, a*b])}/{pol([1, -a])}}} ifadesinin limiti kaçtır?", a-b, [0, b-a, a+b, a], f"Pay ({pol([1, -a])}) · ({pol([1, -b])}) biçiminde çarpanlara ayrılır ve sadeleşir. {pol([1, -b])} ifadesinde x = {y(a)} yazılır: {y(a-b)}.", **E)
@A("limit")
def _(r):
    a, b = nz(r, -9, 9), R(r, 1, 6); d = F(a, b); return Q(r, f"x sonsuza giderken {{{pol([a, nz(r, -9, 9), nz(r, -9, 9)])}/{pol([b, nz(r, -9, 9), nz(r, -9, 9)])}}} ifadesinin limiti kaçtır?", d, [F(b, a), 0, a, -d], f"Payın ve paydanın dereceleri eşit olduğundan limit başkatsayıların oranıdır: {y(a)} ÷ {b} = {y(d)}.", **E)
@A("limit")
def _(r):
    a, m, n, p = nz(r, -4, 5), nz(r, -5, 6), nz(r, -9, 9), nz(r, -4, 4); q = m*a+n-p*a
    if q == 0: return
    return Q(r, f"f fonksiyonu x < {y(a)} için f(x) = mx {isr(n)}, x ≥ {y(a)} için f(x) = {pol([p, q])} biçiminde tanımlanıyor. f bütün gerçek sayılarda sürekli olduğuna göre m kaçtır?", m, [-m, p, m+1, m+a], f"Soldan limit {y(a)}m {isr(n)}, sağdan limit {y(p*a+q)} olur. Eşitlenince m = {y(m)}.", **E)
@A("limit")
def _(r):
    a, k, sag = nz(r, -5, 7), R(r, 2, 6), r.random() < .5; d = k*a+(1 if sag else -1)
    return Q(r, f"x sayısı {y(a)} değerine {'sağdan' if sag else 'soldan'} yaklaşırken {k}x + {{|{pol([1, -a])}|/{pol([1, -a])}}} ifadesinin limiti kaçtır?", d, [k*a, k*a-(1 if sag else -1), k+a, d+2], f"{'Sağdan' if sag else 'Soldan'} yaklaşırken {pol([1, -a])} {'pozitif' if sag else 'negatif'} olduğundan kesrin değeri {'1' if sag else '−1'} olur. Limit {y(k*a)} {'+' if sag else '−'} 1 = {y(d)}.", **E)
@B("limit")
def _(r):
    c, s = nz(r, -6, 6), nz(r, -6, 6); L = c-s
    if L == 0 or c+s == 0: return
    return Q(r, f"a ve b gerçek sayılar olmak üzere x sayısı {y(c)} değerine yaklaşırken {{x² + ax + b/{pol([1, -c])}}} ifadesinin limiti {y(L)} olduğuna göre b kaçtır?", c*s, [-c*s, -c-s, c+L, c*L], f"Payda sıfıra gittiğinden pay da sıfır olmalıdır, yani {y(c)} payın bir köküdür. Öteki kök s ise limit {y(c)} − s = {y(L)}, s = {y(s)}. b kökler çarpımıdır: {y(c*s)}.", **E)
@B("limit")
def _(r):
    k, a = R(r, 2, 9), R(r, 1, 9); d = F(a, 2*k)
    return Q(r, f"x sayısı 0 değerine yaklaşırken {{√({pol([a, k*k])}) − {k}/x}} ifadesinin limiti kaçtır?", d, [F(1, 2*k), F(a, k), F(1, k), 2*d], f"Pay ve payda √({pol([a, k*k])}) + {k} ile çarpılır. Pay {'' if a == 1 else a}x olur ve x sadeleşir: {a} ÷ ({k} + {k}) = {y(d)}.")
@B("limit")
def _(r):
    a, n = nz(r, -5, 5), r.choice([3, 3, 4]); d = F(n*a**(n-1))
    if n == 4 and abs(a) > 4: return
    return Q(r, f"x sayısı {y(a)} değerine yaklaşırken {{x{us(n)} {isr(-a**n)}/{pol([1, -a])}}} ifadesinin limiti kaçtır?", d, [a**(n-1), a**n, 0, n*a], f"Bu limit x{us(n)} fonksiyonunun x = {y(a)} noktasındaki türevidir: {n} · {par(a)}{us(n-1)} = {y(d)}.", **E)
# ---------------- türev
fx = "fonksiyonu için"
@A("turev")
def _(r):
    c, t = [nz(r, -3, 4), nz(r, -6, 6), nz(r, -9, 9), nz(r, -9, 9)], nz(r, -3, 3); d = deg(tur(c), t)
    return Q(r, f"f(x) = {pol(c)} {fx} f′({y(t)}) kaçtır?", d, [deg(c, t), deg(tur(c), -t), d+c[3], deg(tur(tur(c)), t)], f"f′(x) = {pol(tur(c))}. f′({y(t)}) = {y(d)}.", **E)
@A("turev")
def _(r):
    a, b, c, e, t = R(r, 1, 4), nz(r, -6, 6), R(r, 1, 4), nz(r, -6, 6), nz(r, -3, 3); u, v = a*t+b, c*t+e; d = a*v+c*u
    return Q(r, f"f(x) = ({pol([a, b])}) · ({pol([c, e])}) {fx} f′({y(t)}) kaçtır?", d, [a*c, u*v, a*v-c*u, a*u+c*v], f"Çarpımın türevi: {a} · ({pol([c, e])}) + ({pol([a, b])}) · {c}. x = {y(t)} için {a} · {par(v)} + {par(u)} · {c} = {y(d)}.", **E)
@A("turev")
def _(r):
    a, b, n, t = R(r, 2, 5), nz(r, -7, 7), R(r, 3, 5), nz(r, -2, 3); u = a*t+b; d = n*a*u**(n-1)
    if abs(u) > 3 or u == 0: return
    return Q(r, f"f(x) = ({pol([a, b])}){us(n)} {fx} f′({y(t)}) kaçtır?", d, [n*u**(n-1), u**n, a*u**(n-1), n*a*u], f"Zincir kuralı: f′(x) = {n} · ({pol([a, b])}){us(n-1)} · {a}. x = {y(t)} için {n} · {par(u)}{us(n-1)} · {a} = {y(d)}.", **E)
@A("turev")
def _(r):
    c, t = [nz(r, -3, 4), nz(r, -6, 6), nz(r, -9, 9), nz(r, -9, 9)], nz(r, -4, 4); d = deg(tur(tur(c)), t)
    return Q(r, f"f(x) = {pol(c)} {fx} f″({y(t)}) kaçtır?", d, [deg(tur(c), t), 6*c[0], d+2*c[1], deg(c, t)], f"f′(x) = {pol(tur(c))} ve f″(x) = {pol(tur(tur(c)))}. f″({y(t)}) = {y(d)}.", **E)
@A("turev")
def _(r):
    a, b, c, e, t = R(r, 1, 5), nz(r, -6, 6), R(r, 1, 3), nz(r, -5, 5), nz(r, -2, 3); v = c*t+e; w = a*e-b*c
    if v == 0 or w == 0 or abs(v) > 5: return
    d = F(w, v*v); return Q(r, f"f(x) = {{{pol([a, b])}/{pol([c, e])}}} {fx} f′({y(t)}) kaçtır?", d, [F(a, c), -d, F(w, v), F(a*t+b, v)], f"Bölümün türevinde pay {a} · ({pol([c, e])}) − {c} · ({pol([a, b])}) = {y(w)} olur. Payda x = {y(t)} için {par(v)}² = {v*v}. Sonuç {y(w)} ÷ {v*v} = {y(d)}.", **E)
@B("turev")
def _(r):
    t, g, gt, ft = nz(r, -3, 5), nz(r, -6, 9), nz(r, -5, 6), nz(r, -5, 6); c = nz(r, -6, 6)
    if t == g: return
    return Q(r, f"Türevlenebilen f ve g fonksiyonları için g({y(t)}) = {y(g)}, g′({y(t)}) = {y(gt)}, f′({y(g)}) = {y(ft)} ve f′({y(t)}) = {y(c)} olduğuna göre (f∘g)′({y(t)}) kaçtır?", ft*gt, [c*gt, ft+gt, ft*g, -ft*gt], f"Zincir kuralı: (f∘g)′({y(t)}) = f′(g({y(t)})) · g′({y(t)}) = f′({y(g)}) · {par(gt)} = {par(ft)} · {par(gt)} = {y(ft*gt)}.", **E)
@B("turev")
def _(r):
    a, b = nz(r, -6, 6), nz(r, -9, 9); p, q = r.sample([-2, -1, 1, 2, 3], 2); f = lambda x: 3*x*x+2*a*x+b
    return Q(r, f"f(x) = x³ + ax² + bx {fx} f′({y(p)}) = {y(f(p))} ve f′({y(q)}) = {y(f(q))} olduğuna göre a + b kaçtır?", a+b, [a*b, a-b, b, a], f"f′(x) = 3x² + 2ax + b. Verilenler yazılınca iki denklem çıkar; taraf tarafa çıkarılıp çözülürse a = {y(a)}, b = {y(b)}. Toplam {y(a+b)}.", **E)
@B("turev")
def _(r):
    c, t, k = [nz(r, -3, 3), nz(r, -7, 7), nz(r, -9, 9)], nz(r, -4, 4), R(r, 2, 5); m = deg(tur(c), t)
    if m == 0: return
    return Q(r, f"f(x) = {pol(c)} fonksiyonu veriliyor. h sayısı 0 değerine yaklaşırken {{f({y(t)} + {k}h) − f({y(t)})/h}} ifadesinin limiti kaçtır?", k*m, [m, deg(c, t), F(m, k), k*deg(c, t)], f"Bu limit türev tanımından {k} · f′({y(t)}) değerine eşittir. f′(x) = {pol(tur(c))}, f′({y(t)}) = {y(m)}. Sonuç {k} · {par(m)} = {y(k*m)}.", **E)
# ---------------- türev uygulamaları
@A("turev-uyg")
def _(r):
    c, t = [R(r, 1, 3), nz(r, -6, 6), nz(r, -9, 9)], nz(r, -3, 4); m = deg(tur(c), t); d = deg(c, t)-m*t
    if m == 0: return
    return Q(r, f"y = {pol(c)} eğrisine apsisi {y(t)} olan noktasından çizilen teğet, y eksenini hangi ordinatta keser?", d, [deg(c, t), m, c[2], -d], f"Değme noktasının ordinatı {y(deg(c, t))}, teğetin eğimi {y(m)}. x = 0 için y = {y(deg(c, t))} − {par(m)} · {par(t)} = {y(d)}.", **E)
@A("turev-uyg")
def _(r):
    p = R(r, -5, 3); q = p+R(r, 1, 6); 
    if (p+q) % 2: return
    b, mak = nz(r, -9, 9), r.random() < .5; c = [1, F(-3*(p+q), 2), 3*p*q, b]; d = p if mak else q
    return Q(r, f"f(x) = {pol(c)} fonksiyonunun yerel {'maksimum' if mak else 'minimum'} noktasının apsisi kaçtır?", d, [q if mak else p, -d, p+q, p*q], f"f′(x) = 3 · {'('+pol([1, -p])+')' if p else 'x'} · {'('+pol([1, -q])+')' if q else 'x'}. Türev {y(p)} noktasında artıdan eksiye, {y(q)} noktasında eksiden artıya geçer. Aranan apsis {y(d)}.", **E)
@A("turev-uyg")
def _(r):
    p = R(r, -5, 3); q = p+2*R(r, 1, 4); c = [1, F(-3*(p+q), 2), 3*p*q, nz(r, -9, 9)]; d = q-p-1
    return Q(r, f"f(x) = {pol(c)} fonksiyonunun türevinin negatif olduğu kaç farklı x tam sayısı vardır?", d, [d+2, d+1, abs(p+q), d+3], f"f′(x) = {pol(tur(c))} ifadesinin kökleri {y(p)} ve {y(q)}. Türev kökler arasında negatiftir; aradaki tam sayı sayısı {d}.")
@A("turev-uyg")
def _(r):
    c, t = [R(r, 1, 2), nz(r, -3, 6), R(r, 1, 9), 0], R(r, 2, 6); d = deg(tur(c), t)
    if d <= 0: return
    return Q(r, f"Doğrusal bir yolda hareket eden bir cismin t saniyede aldığı yol metre olarak s(t) = {pol(c, 't')} ile veriliyor. Cismin {t}. saniyedeki anlık hızı saniyede kaç metredir?", d, [deg(c, t), deg(c, t)/t, deg(tur(tur(c)), t), d+c[2]], f"Anlık hız yolun türevidir: {pol(tur(c), 't')}. t = {t} için {y(d)}.")
@A("turev-uyg")
def _(r):
    p = R(r, 1, 4); b = nz(r, -9, 9); u, v = -R(r, 0, p+2), R(r, p+1, 2*p+2); f = lambda x: x**3-3*p*p*x+b; L = [u, v]+([-p] if u < -p else [])+[p]; d = max(map(f, L))
    return Q(r, f"f(x) = {pol([1, 0, -3*p*p, b])} fonksiyonunun [{y(u)}, {y(v)}] kapalı aralığında alabileceği en büyük değer kaçtır?", d, [min(map(f, L)), f(u), f(v), f(p), f(-p)], f"Türevin aralıktaki kökleri ve uç noktalar denenir: "+", ".join(f"f({y(x)}) = {y(f(x))}" for x in sorted(set(L)))+f". En büyüğü {y(d)}.", **E)
@B("turev-uyg")
def _(r):
    L = 4*R(r, 5, 40); return Q(r, f"Bir kenarı düz bir ırmak olan dikdörtgen biçimindeki bir tarlanın ırmak dışındaki üç kenarına toplam {L} m çit çekilecektir. Tarlanın alanı en çok kaç metrekare olabilir?", L*L//8, [L*L//16, L*L//4, L*L//9, L//4], f"Irmağa dik kenar x olsun. Alan x · ({L} − 2x), türevi {L} − 4x. Türev x = {L//4} için sıfırdır: {L//4} · {L//2} = {L*L//8}.", adim=L//4)
@B("turev-uyg")
def _(r):
    p, q = nz(r, -5, 3), nz(r, -2, 6)
    if p >= q or (p+q) % 2: return
    a, b = F(-3*(p+q), 2), 3*p*q; return Q(r, f"f(x) = x³ + ax² + bx + 1 fonksiyonunun yerel ekstremum noktalarının apsisleri {y(p)} ve {y(q)} olduğuna göre a + b kaçtır?", a+b, [a-b, p+q+p*q, b, -a-b], f"f′(x) = 3x² + 2ax + b denkleminin kökleri {y(p)} ve {y(q)}. Kökler toplamı ve çarpımından a = {y(a)}, b = {y(b)}. Toplam {y(a+b)}.", **E)
@B("turev-uyg")
def _(r):
    k = R(r, 1, 8); return Q(r, f"Bir kenarı {6*k} cm olan kare biçimindeki kartonun köşelerinden eş kareler kesilip kenarlar yukarı katlanarak üstü açık bir kutu yapılacaktır. Kutunun hacmi en çok kaç santimetreküp olabilir?", 16*k**3, [8*k**3, 27*k**3, 36*k**3, 12*k**3], f"Kesilen karenin kenarı x olsun. Hacim x · ({6*k} − 2x)². Türevi x = {k} için sıfır olur ve hacim en büyüktür: {k} · {4*k}² = {16*k**3}.", adim=k)
# ---------------- integral
inte = lambda c, a, b: sum(k*(F(b)**(len(c)-i)-F(a)**(len(c)-i))/(len(c)-i) for i, k in enumerate(c))
def IN(a, b): return f"∫{al_(a) if a >= 0 else '₋'+al_(-a)}{us(b)}"
@A("integral")
def _(r):
    a = R(r, 0, 2); b = a+R(r, 1, 3); c = [3*nz(r, -2, 3), 2*nz(r, -4, 5), nz(r, -6, 7)]; d = inte(c, a, b)
    return Q(r, f"{IN(a, b)} ({pol(c)}) dx belirli integralinin değeri kaçtır?", d, [deg(c, b)-deg(c, a), inte(c, 0, b), -d, d+c[2]], f"Ters türev {pol([F(c[0], 3), F(c[1], 2), c[2], 0])}. Üst sınırdaki değerden alt sınırdaki değer çıkarılır: {y(inte(c, 0, b))} − {par(inte(c, 0, a))} = {y(d)}.", **E)
@A("integral")
def _(r):
    m, n, a = R(r, 1, 5), R(r, 0, 8), R(r, 0, 4); b = a+R(r, 2, 6); d = F((m*a+n+m*b+n)*(b-a), 2)
    return Q(r, f"y = {pol([m, n])} doğrusu, x ekseni, x = {a} ve x = {b} doğruları arasında kalan bölgenin alanı kaç birimkaredir?", d, [(m*b+n)*(b-a), (m*a+n)*(b-a) or d+2, 2*d, d+b-a], f"Bölge paralel kenarları {m*a+n} ve {m*b+n}, yüksekliği {b-a} olan bir yamuktur (a = 0 ve n = 0 ise üçgen). Alan ({m*a+n} + {m*b+n}) · {b-a} ÷ 2 = {y(d)}.".replace(" (a = 0 ve n = 0 ise üçgen)", "") if m*a+n else f"Bölge dik kenarları {b-a} ve {m*b+n} olan bir dik üçgendir. Alan {b-a} · {m*b+n} ÷ 2 = {y(d)}.")
@A("integral")
def _(r):
    c = [3*nz(r, -2, 2), 2*nz(r, -4, 4), nz(r, -5, 5)]; a, b = r.sample([-1, 0, 1, 2, 3], 2); u = nz(r, -9, 9); d = u+inte(c, a, b)
    return Q(r, f"f′(x) = {pol(c)} ve f({y(a)}) = {y(u)} olduğuna göre f({y(b)}) kaçtır?", d, [inte(c, a, b), inte(c, 0, b), d-u if d != u else d+3, deg(c, b)], f"f(x) = {pol([F(c[0], 3), F(c[1], 2), c[2], 0])} + C. f({y(a)}) = {y(u)} koşulundan C = {y(u-inte(c, 0, a))}. f({y(b)}) = {y(d)}.", **E)
@A("integral")
def _(r):
    a, b, c = sorted(r.sample(range(0, 9), 3)); m, n, k = nz(r, -9, 12), nz(r, -9, 12), R(r, 2, 5); d = k*(m+n)
    if m+n == 0: return
    return Q(r, f"{IN(a, b)} f(x) dx = {y(m)} ve {IN(b, c)} f(x) dx = {y(n)} olduğuna göre {IN(a, c)} {k} · f(x) dx kaçtır?", d, [m+n, k*(m-n), k*m+n, k*m*n], f"Ardışık aralıkların integralleri toplanır, sabit çarpan dışarı çıkar: {k} · ({y(m)} {isr(n)}) = {y(d)}.", **E)
@A("integral")
def _(r):
    a = R(r, -5, 4); w = R(r, 1, 6); b = a+w; d = F(w**3, 6)
    if a*b == 0 or a+b == 0: return
    return Q(r, f"y = {pol([1, -a-b, a*b])} parabolü ile x ekseni arasında kalan sınırlı bölgenin alanı kaç birimkaredir?", d, [F(w**3, 3), F(w*w, 2), 2*d+1, F(w**3, 2)], f"Parabol x eksenini {y(a)} ve {y(b)} noktalarında keser. Bu aralıktaki integral {y(-d)} çıkar; alan pozitif alınır: {y(d)}.")
@B("integral")
def _(r):
    k, p = R(r, 1, 6), R(r, 1, 3); d = F((k)**3*p, 6)
    return Q(r, f"y = {pol([p, 0, 0])} eğrisi ile y = {pol([p*k, 0])} doğrusu arasında kalan sınırlı bölgenin alanı kaç birimkaredir?", d, [F(p*k**3, 3), F(p*k**3, 2), 2*d+1, F(k*k, 2)+1], f"Kesişim noktaları x = 0 ve x = {k}. Üstteki doğrudan alttaki eğri çıkarılıp integral alınır: {y(F(p*k**3, 2))} − {y(F(p*k**3, 3))} = {y(d)}.")
@B("integral")
def _(r):
    k, a = R(r, 2, 6), nz(r, -6, 9); M = k*k+a*k
    return Q(r, f"a bir gerçek sayı olmak üzere {IN(0, k)} (2x + a) dx = {y(M)} olduğuna göre a kaçtır?", a, [-a, M, a+k, a-1], f"Ters türev x² + ax. Sınırlar yazılınca {k*k} + {k}a = {y(M)}, a = {y(a)}.", **E)
@B("integral")
def _(r):
    a, b, h, k = R(r, 2, 6), R(r, 2, 6), R(r, 1, 6), R(r, 1, 6); d = F(a*h-b*k, 2); t = a+b; X = lambda v: 30+240*v/t; o = 75/max(h, k); Y = 95
    if d == 0 or abs(X(a/2)-X(0)) < 20: return
    ic = cz(f"M14 {Y}H290", INCE)+cz("M30 10V185", INCE)+cz(f"M{X(0):.1f} {Y}L{X(a/2):.1f} {Y-o*h:.1f}L{X(a):.1f} {Y}L{X(a+b/2):.1f} {Y+o*k:.1f}L{X(t):.1f} {Y}")+cz(f"M30 {Y-o*h:.1f}H{X(a/2):.1f}M30 {Y+o*k:.1f}H{X(a+b/2):.1f}", INCE)+yz(17, Y-o*h+5, y(h), 13)+yz(15, Y+o*k+5, y(-k), 13)+yz(X(a)+9, Y-7, a, 13)+yz(X(t), Y-7, t, 13)
    return G(Q(r, f"Şekilde [0, {t}] aralığında tanımlı f fonksiyonunun doğru parçalarından oluşan grafiği verilmiştir. Buna göre {IN(0, t)} f(x) dx kaçtır?", d, [F(a*h+b*k, 2), -d, a*h-b*k, F(a*h, 2)], f"x ekseninin üstündeki üçgenin alanı {a} · {h} ÷ 2 = {y(F(a*h, 2))}, altındakinin alanı {b} · {k} ÷ 2 = {y(F(b*k, 2))}. Alttaki alan eksi sayılır: {y(F(a*h, 2))} − {y(F(b*k, 2))} = {y(d)}.", **E), svg(300, 190, f"Grafik: 0 ile {a} arasında tepe değeri {h} olan üçgen, {a} ile {t} arasında en küçük değeri {y(-k)} olan üçgen", ic))
# ---------------- trigonometri
@A("trig")
def _(r):
    a, b, c = r.choice(UC); a, b = r.sample([a, b], 2); n, d = r.choice([("cos x", F(b, c)), ("tan x", F(a, b)), ("cot x", F(b, a))])
    return Q(r, f"x bir dar açı ve sin x = {y(F(a, c))} olduğuna göre {n} kaçtır?", d, [v for v in (F(b, c), F(a, b), F(b, a), F(c, b), F(c, a)) if v != d], f"Karşı dik kenar {a}, hipotenüs {c} olan dik üçgende öteki dik kenar {b} olur. {n} = {y(d)}.")
@A("trig")
def _(r):
    a, b, c = r.choice(UC); a, b = r.sample([a, b], 2); s = r.random() < .5; d = F(2*a*b, c*c) if s else F(b*b-a*a, c*c)
    return Q(r, f"x bir dar açı ve sin x = {y(F(a, c))} olduğuna göre {'sin 2x' if s else 'cos 2x'} kaçtır?", d, [F(2*a, c), F(a*b, c*c), F(2*a*b, c*c), F(b*b-a*a, c*c), F(a*a, c*c)], (f"cos x = {y(F(b, c))}. sin 2x = 2 · {y(F(a, c))} · {y(F(b, c))} = {y(d)}." if s else f"cos 2x = 1 − 2 · sin² x = 1 − 2 · {y(F(a*a, c*c))} = {y(d)}."), **E)
TB = {("sin", 30): F(1, 2), ("cos", 60): F(1, 2), ("sin", 90): 1, ("cos", 0): 1, ("tan", 45): 1, ("sin", 150): F(1, 2), ("cos", 120): F(-1, 2), ("cos", 180): -1, ("sin", 270): -1, ("tan", 135): -1, ("sin", 210): F(-1, 2), ("cos", 300): F(1, 2)}
@A("trig")
def _(r):
    (f, a), (g, b), (h, c) = r.sample(list(TB), 3); m, n, p = 2*R(r, 1, 5), 2*R(r, 1, 5), R(r, 1, 4)*2; u, v, w = TB[f, a], TB[g, b], TB[h, c]; d = m*u+n*v-p*w
    return Q(r, f"{m} · {f} {a}° + {n} · {g} {b}° − {p} · {h} {c}° işleminin sonucu kaçtır?", d, [m*u+n*v+p*w, m+n-p, m*u-n*v-p*w, -d], f"{f} {a}° = {y(u)}, {g} {b}° = {y(v)}, {h} {c}° = {y(w)}. Sonuç {y(m*u)} {isr(n*v)} {isr(-p*w)} = {y(d)}.", **E)
def pi_(q): q = F(q); return ("" if q.numerator == 1 else str(q.numerator))+"π" if q.denominator == 1 else "{%sπ/%d}" % ("" if q.numerator == 1 else q.numerator, q.denominator)
@A("trig")
def _(r):
    b, tn = R(r, 2, 9), r.random() < .3; d = F(1 if tn else 2, b); Y = [pi_(v) for v in (F(2, b), F(1, b), F(b), F(2*b), F(4, b), F(1, 2*b)) if v != d]
    return Q(r, f"f(x) = {R(r, 2, 7)} · {'tan' if tn else r.choice(['sin', 'cos'])}({b}x + {R(r, 1, 9)}) + {R(r, 1, 9)} fonksiyonunun esas periyodu aşağıdakilerden hangisidir?", pi_(d), Y, f"{'Tanjantın periyodu π' if tn else 'Sinüs ve kosinüsün periyodu 2π'} sayısının, x katsayısına bölümüdür. Katsayı {b} olduğundan periyot {pi_(d)}.")
@A("trig")
def _(r):
    f, s, L = r.choice([("sin", "1", (30, 150)), ("sin", "−1", (210, 330)), ("cos", "1", (60, 300)), ("cos", "−1", (120, 240)), ("sin", "√3", (60, 120)), ("cos", "√3", (30, 330)), ("sin", "√2", (45, 135)), ("cos", "√2", (45, 315)), ("sin", "−√3", (240, 300)), ("cos", "−√3", (150, 210)), ("sin", "−√2", (225, 315)), ("cos", "−√2", (135, 225))]); t = r.random() < .5; d = sum(L) if t else L[1]-L[0]
    return Q(r, f"0° ≤ x < 360° olmak üzere 2 · {f} x = {s} denkleminin {'köklerinin toplamı' if t else 'en büyük kökü ile en küçük kökünün farkı'} kaç derecedir?", d, [L[0], L[1], sum(L), L[1]-L[0], 180], f"Denklemi sağlayan açılar {L[0]}° ve {L[1]}°. {'Toplam' if t else 'Fark'} {d}.", adim=30)
@B("trig")
def _(r):
    u, v = r.sample(UC[:4], 2); a, b, c = u; p, q, s = v; a, b = r.sample([a, b], 2); p, q = r.sample([p, q], 2); k = r.random() < .5; d = F(a*q+b*p, c*s) if k else F(b*q-a*p, c*s)
    return Q(r, f"x ve y dar açılar, sin x = {y(F(a, c))} ve sin y = {y(F(p, s))} olduğuna göre {'sin(x + y)' if k else 'cos(x + y)'} kaçtır?", d, [F(a*q-b*p, c*s), F(b*q+a*p, c*s), F(a*p, c*s), F(a*q+b*p, c*s), F(b*q-a*p, c*s)], f"cos x = {y(F(b, c))} ve cos y = {y(F(q, s))}. "+(f"{y(F(a, c))} · {y(F(q, s))} + {y(F(b, c))} · {y(F(p, s))} = {y(d)}." if k else f"{y(F(b, c))} · {y(F(q, s))} − {y(F(a, c))} · {y(F(p, s))} = {y(d)}."), **E)
@B("trig")
def _(r):
    a, b, c = r.choice(UC); a, b = r.sample([a, b], 2); k = R(r, 0, 9); return Q(r, f"f(x) = {a} · sin x + {b} · cos x + {k} fonksiyonunun alabileceği en büyük değer kaçtır?", c+k, [a+b+k, c, a+k, b+k], f"{a} · sin x + {b} · cos x ifadesinin en büyük değeri √({a*a} + {b*b}) = {c}. Sonuç {c} + {k} = {c+k}.")
@B("trig")
def _(r):
    p, q = R(r, 1, 9), R(r, 2, 9); v = F(p, q)
    if v*v >= 2 or v == 1: return
    d = v*v-1; return Q(r, f"sin x + cos x = {y(v)} olduğuna göre sin 2x kaçtır?", d, [v*v, 1-v*v, v*v/2, 2*v if 2*v < 1 else v*v-2], f"İki tarafın karesi alınır: 1 + 2 · sin x · cos x = {y(v*v)}. sin 2x = {y(v*v)} − 1 = {y(d)}.", **E)
# ---------------- sinüs ve kosinüs teoremi
K60 = [(5, 8, 7), (3, 8, 7), (7, 15, 13), (8, 15, 13), (5, 21, 19), (16, 21, 19)]; K120 = [(3, 5, 7), (7, 8, 13), (5, 16, 19)]
@A("ucgen-trig")
def _(r):
    g = r.random() < .6; a, b, c = r.choice(K60 if g else K120); k = R(r, 1, 3); a, b, c = a*k, b*k, c*k; a, b = r.sample([a, b], 2); A_ = 60 if g else 120
    return Q(r, f"ABC üçgeninde |AB| = {a} cm, |AC| = {b} cm ve A açısı {A_}° olduğuna göre |BC| kaç santimetredir?", c, [a+b-c, abs(a-b), a+b, max(a, b)], f"Kosinüs teoremi: |BC|² = {a*a} + {b*b} {'−' if g else '+'} {a*b} = {c*c}. |BC| = {c}.")
@A("ucgen-trig")
def _(r):
    a, b, A_ = R(r, 3, 20), 2*R(r, 2, 10), r.choice([30, 150]); d = F(a*b, 4); return Q(r, f"Kenar uzunluklarından ikisi {a} cm ve {b} cm, bu iki kenar arasındaki açısı {A_}° olan üçgenin alanı kaç santimetrekaredir?", d, [2*d, 4*d, F(a+b, 2), d+a], f"Alan iki kenar ile aradaki açının sinüsünün çarpımının yarısıdır: {a} · {b} · {{1/2}} ÷ 2 = {y(d)}.")
@A("ucgen-trig")
def _(r):
    a, A_ = R(r, 3, 25), r.choice([30, 150]); return Q(r, f"Bir üçgenin {A_}° olan açısının karşısındaki kenarın uzunluğu {a} cm’dir. Bu üçgenin çevrel çemberinin yarıçapı kaç santimetredir?", a, [2*a, F(a, 2), a+1, 3*a], f"Sinüs teoremi: {a} ÷ {{1/2}} = 2R. 2R = {2*a}, R = {a}.")
@A("ucgen-trig")
def _(r):
    k = R(r, 2, 15); A_, B_, v = r.choice([(30, 45, 2), (30, 60, 3), (45, 60, 0), (30, 135, 2), (30, 120, 3)]); a = k if v else 2*k; f = lambda n, t: f"{n}√{t}"; d = f(k, v) if v else f(k, 6)
    return Q(r, f"ABC üçgeninde A açısı {A_}°, B açısı {B_}° ve |BC| = {a} cm olduğuna göre |AC| kaç santimetredir?", d, [f(k, 2), f(k, 3), f(k, 6), f(2*k, 2), f(2*k, 3), f(k+1, 2)], f"Sinüs teoremi: |BC| ÷ sin {A_}° = |AC| ÷ sin {B_}°. Değerler yazılınca |AC| = {d}.")
@A("ucgen-trig")
def _(r):
    a, b, c = (R(r, 3, 12) for _i in range(3)); d = F(b*b+c*c-a*a, 2*b*c)
    if 2*max(a, b, c) >= a+b+c or d == 0 or d.denominator > 40: return
    return Q(r, f"Kenar uzunlukları |BC| = {a}, |AC| = {b} ve |AB| = {c} birim olan ABC üçgeninde cos A kaçtır?", d, [-d, F(a*a+c*c-b*b, 2*a*c), F(a*a+b*b-c*c, 2*a*b), F(b, c) if b < c else F(c, b)*F(1, 2)], f"Kosinüs teoremi: cos A = ({b*b} + {c*c} − {a*a}) ÷ (2 · {b} · {c}) = {y(d)}.", ust=F(99, 100), **E)
@B("ucgen-trig")
def _(r):
    g = r.random() < .6; a, b, c = r.choice(K60 if g else K120); t = R(r, 2, 5); A_ = 60 if g else 120; a, b = r.sample([a, b], 2)
    return Q(r, f"Aynı limandan aynı anda ayrılan iki tekne, aralarında {A_}° açı olan doğrusal rotalarda saatte {a} km ve {b} km sabit hızla ilerliyor. {t} saat sonra tekneler arasındaki uzaklık kaç kilometre olur?", c*t, [(a+b)*t, c, abs(a-b)*t, max(a, b)*t], f"{t} saatte {a*t} km ve {b*t} km yol alınır. Kosinüs teoremi: {(a*t)**2} + {(b*t)**2} {'−' if g else '+'} {a*b*t*t} = {(c*t)**2}. Uzaklık {c*t}.")
@B("ucgen-trig")
def _(r):
    a, b = R(r, 4, 20), R(r, 4, 20); e = R(r, abs(a-b)+1, a+b-1); f2 = 2*(a*a+b*b)-e*e; f = math.isqrt(f2)
    if f*f != f2 or f == e or a == b: return
    return Q(r, f"Kenar uzunlukları {a} cm ve {b} cm olan bir paralelkenarın köşegenlerinden biri {e} cm’dir. Öteki köşegen kaç santimetredir?", f, [e+2, a+b, 2*max(a, b), abs(a+b-e)], f"Komşu açıların kosinüsleri zıt işaretlidir. İki kosinüs teoremi toplanınca köşegenlerin kareleri toplamı 2 · ({a*a} + {b*b}) = {2*(a*a+b*b)} olur. {2*(a*a+b*b)} − {e*e} = {f2}, köşegen {f}.")
@B("ucgen-trig")
def _(r):
    k = R(r, 5, 40); f = lambda n, t=3: f"{n}√{t}"
    return Q(r, f"Düz bir arazideki kulenin tepesi bir noktadan 30° açıyla görülüyor. Kuleye doğru {2*k} m yürüyünce aynı tepe 60° açıyla görülüyor. Göz yüksekliği sayılmazsa kulenin yüksekliği kaç metredir?", f(k), [f(2*k), f(k, 2), f(3*k), f(k+1), f(k+5)], f"İki bakış noktası ile tepenin oluşturduğu üçgen ikizkenardır, bu yüzden ikinci noktadan tepeye uzaklık {2*k} m’dir. Yükseklik {2*k} · sin 60° = {f(k)}.")
# ---------------- doğrunun analitiği
@A("analitik")
def _(r):
    p, q, s, t = (R(r, -9, 9) for _i in range(4))
    if p == s or q == t or 0 in (p, q, s, t): return
    d = F(t-q, s-p); return Q(r, f"A{n_(p, q)} ve B{n_(s, t)} noktalarından geçen doğrunun eğimi kaçtır?", d, [1/d, -d, -1/d, F(t+q, s+p) if s+p else d+1], f"Eğim düşey farkın yatay farka oranıdır: ({y(t)} − {par(q)}) ÷ ({y(s)} − {par(p)}) = {y(d)}.", **E)
@A("analitik")
def _(r):
    m, n, p, q, t = nz(r, -5, 5), nz(r, -9, 9), nz(r, -6, 6), nz(r, -9, 9), nz(r, -6, 6); d = q+m*(t-p)
    if t == p: return
    return Q(r, f"y = {pol([m, n])} doğrusuna paralel olan ve A{n_(p, q)} noktasından geçen doğru üzerindeki apsisi {y(t)} olan noktanın ordinatı kaçtır?", d, [m*t+n, q-m*(t-p), d+m, m*t], f"Paralel doğruların eğimleri eşittir: {y(m)}. Ordinat {y(q)} + {par(m)} · ({y(t)} − {par(p)}) = {y(d)}.", **E)
@A("analitik")
def _(r):
    a, b = r.choice([(1, 2), (2, 3), (3, 2), (1, 3), (3, 4), (4, 3), (1, 4), (5, 2)]); g = r.choice([1, -1]); k, q = nz(r, -3, 3), nz(r, -9, 9); p = a*k; d = q+F(b, a)*g*p
    return Q(r, f"Eğimi {y(F(a, b)*g)} olan bir doğruya dik olan ve A{n_(p, q)} noktasından geçen doğru, y eksenini hangi ordinatta keser?", d, [q-F(b, a)*g*p, q, q+p, d+1], f"Dik doğruların eğimleri çarpımı −1 olduğundan aranan eğim {y(-F(b, a)*g)}. x = 0 için y = {y(q)} − {par(-F(b, a)*g)} · {par(p)} = {y(d)}.", **E)
@A("analitik")
def _(r):
    a, b, h = r.choice(UC[:3]); b *= r.choice([1, -1]); p, q, c = R(r, -6, 7), R(r, -6, 7), nz(r, -30, 30); u = abs(a*p+b*q+c)
    if u % h or u == 0 or p*q == 0: return
    return Q(r, f"A{n_(p, q)} noktasının {a}x {isr(b)}y {isr(c)} = 0 doğrusuna uzaklığı kaç birimdir?", F(u, h), [u, F(u, h)+1, h, F(abs(c), h)], f"Noktanın koordinatları yazılınca mutlak değer {u} olur. Uzaklık {u} ÷ √({a*a} + {b*b}) = {u} ÷ {h} = {u//h}.")
@A("analitik")
def _(r):
    u, v, a, b = nz(r, -7, 8), nz(r, -7, 8), nz(r, -4, 5), nz(r, -4, 5)
    if a == b or u+v == 0 or not v-a*u or not v-b*u: return
    return Q(r, f"y = {pol([a, v-a*u])} ve y = {pol([b, v-b*u])} doğrularının kesiştiği noktanın koordinatları toplamı kaçtır?", u+v, [u, v, u*v, -u-v], f"Ordinatlar eşitlenince x = {y(u)}, yerine yazınca y = {y(v)} bulunur. Toplam {y(u+v)}.", **E)
@B("analitik")
def _(r):
    a, b, k = R(r, 1, 9), R(r, 1, 9), R(r, 1, 6); c = math.lcm(a, b)*k; d = F(c*c, 2*a*b)
    if a == b or c > 90: return
    g = lambda n, h: ("" if n == 1 else str(n))+h
    return Q(r, f"{g(a, 'x')} + {g(b, 'y')} = {c} doğrusu ile koordinat eksenleri arasında kalan üçgenin alanı kaç birimkaredir?", d, [2*d, c, F(c, a)+F(c, b), d/2], f"Doğru eksenleri x = {c//a} ve y = {c//b} noktalarında keser. Alan {c//a} · {c//b} ÷ 2 = {y(d)}.")
@B("analitik")
def _(r):
    a, b, h = r.choice(UC[:3]); k, c, d = R(r, 2, 3), nz(r, -30, 30), R(r, 1, 9); e = c+r.choice([1, -1])*d*h
    if e == 0: return
    return Q(r, f"{a}x + {b}y {isr(c)} = 0 ve {a*k}x + {b*k}y {isr(e*k)} = 0 paralel doğruları arasındaki uzaklık kaç birimdir?", d, [F(abs(e*k-c), h), abs(c-e), d+1, d*k], f"İkinci denklem {k} ile sadeleştirilir: {a}x + {b}y {isr(e)} = 0. Uzaklık |{y(c)} − {par(e)}| ÷ {h} = {abs(c-e)} ÷ {h} = {d}.")
@B("analitik")
def _(r):
    P = [(R(r, -6, 8), R(r, -6, 8)) for _i in range(3)]; (a, b), (c, e), (f, g) = P; d = F(abs(a*(e-g)+c*(g-b)+f*(b-e)), 2)
    if d < 3 or 0 in (a, b, c, e, f, g): return
    u, v = (c-a)*(g-b), (f-a)*(e-b)
    return Q(r, f"Köşeleri A{n_(a, b)}, B{n_(c, e)} ve C{n_(f, g)} olan üçgenin alanı kaç birimkaredir?", d, [2*d, d+1, d/2, F(abs(u)+abs(v), 2)], f"A noktasından B ve C noktalarına gidilirken farklar {n_(c-a, e-b)} ve {n_(f-a, g-b)}. Alan, çapraz çarpımların farkının yarısıdır: |{y(u)} − {par(v)}| ÷ 2 = {y(d)}.")
# ---------------- çemberin analitiği
cd = lambda a, b, c: f"x² + y² {isr(-2*a)}x {isr(-2*b)}y {isr(c)} = 0"
@A("cember-an")
def _(r):
    a, b, R_ = nz(r, -6, 6), nz(r, -6, 6), R(r, 2, 11); c = a*a+b*b-R_*R_
    if c == 0: return
    return Q(r, f"{cd(a, b, c)} çemberinin yarıçapı kaç birimdir?", R_, [R_*R_, 2*R_, abs(c), R_+1], f"Merkez {n_(a, b)}. Yarıçap √({a*a} + {b*b} {isr(-c)}) = √{R_*R_} = {R_}.")
@A("cember-an")
def _(r):
    a, b, h = r.choice(UC[:3]); a, b = r.sample([a, b], 2); p, q = nz(r, -6, 6), nz(r, -6, 6); u, v = p+r.choice([a, -a]), q+r.choice([b, -b])
    return Q(r, f"Merkezi M{n_(p, q)} olan ve A{n_(u, v)} noktasından geçen çemberin yarıçapı kaç birimdir?", h, [h*h, a+b, a, b], f"Yarıçap |MA| uzunluğudur: √({a*a} + {b*b}) = {h}.")
@A("cember-an")
def _(r):
    a, b, x = nz(r, -9, 9), nz(r, -9, 9), r.random() < .5; R_ = abs(b if x else a)
    if abs(a) == abs(b) or R_ < 2: return
    return Q(r, f"Merkezi M{n_(a, b)} olan ve {'x' if x else 'y'} eksenine teğet olan çemberin sınırladığı dairenin alanı kaç birimkaredir?", R_*R_, [(a if x else b)**2, 2*R_, a*a+b*b, R_], f"{'x' if x else 'y'} eksenine teğet olduğundan yarıçap merkezin {'ordinatının' if x else 'apsisinin'} mutlak değeridir: {R_}. Alan π · {R_}² = {R_*R_}π.", yaz=PI, adim=R_)
@A("cember-an")
def _(r):
    a, b, R_ = nz(r, -8, 8), nz(r, -8, 8), R(r, 2, 9); c = a*a+b*b-R_*R_
    if c == 0 or a+b == 0: return
    return Q(r, f"{cd(a, b, c)} çemberinin merkezinin koordinatları toplamı kaçtır?", a+b, [-a-b, 2*a+2*b, a-b, c], f"Merkezin koordinatları, x ve y katsayılarının yarılarının ters işaretlisidir: {n_(a, b)}. Toplam {y(a+b)}.", **E)
@A("cember-an")
def _(r):
    a, b, h = r.choice(UC[:3]); k = R(r, 1, 2); a, b = r.sample([a*k, b*k], 2); h *= k; p, q, R_ = nz(r, -6, 6), nz(r, -6, 6), R(r, 1, h-1); uz = r.random() < .5; d = h+R_ if uz else h-R_
    return Q(r, f"Merkezi M{n_(p, q)}, yarıçapı {R_} birim olan çember üzerindeki noktaların A{n_(p+a, q-b)} noktasına uzaklığı en {'çok' if uz else 'az'} kaç birimdir?", d, [h, h-R_, h+R_, R_], f"|MA| = √({a*a} + {b*b}) = {h}. En {'uzak' if uz else 'yakın'} nokta bu doğru üzerindedir: {h} {'+' if uz else '−'} {R_} = {d}.")
@B("cember-an")
def _(r):
    a, b, h = r.choice(UC[:4]); a, b = r.sample([a, b], 2); p, x = nz(r, -9, 9), r.random() < .5; m = (p, a*r.choice([1, -1])); m = m if x else m[::-1]
    return Q(r, f"Merkezi M{n_(*m)} ve yarıçapı {h} birim olan çemberin {'x' if x else 'y'} eksenini kestiği iki nokta arasındaki uzaklık kaç birimdir?", 2*b, [b, 2*a, 2*h, h+a], f"Merkezin {'x' if x else 'y'} eksenine uzaklığı {a}. Kirişin yarısı √({h*h} − {a*a}) = {b}, tamamı 2 · {b} = {2*b}.", adim=2)
@B("cember-an")
def _(r):
    a, b, h = r.choice(UC[:3]); p, q, c = nz(r, -6, 6), nz(r, -6, 6), nz(r, -40, 40); u = abs(a*p+b*q+c)
    if u == 0 or u % h: return
    return Q(r, f"Merkezi M{n_(p, q)} olan ve {a}x + {b}y {isr(c)} = 0 doğrusuna teğet olan çemberin yarıçapı kaç birimdir?", u//h, [u, h, u//h+1, 2*(u//h)], f"Yarıçap, merkezin teğete uzaklığıdır: {u} ÷ √({a*a} + {b*b}) = {u} ÷ {h} = {u//h}.")
@B("cember-an")
def _(r):
    p, q, R_ = nz(r, -5, 5), nz(r, -5, 5), R(r, 2, 9); a, b = R(r, 1, 14), R(r, 1, 14); k = a*a+b*b-R_*R_; d = math.isqrt(max(k, 0))
    if k <= 0 or d*d != k: return
    return Q(r, f"{'(x '+isr(-p)+')² + (y '+isr(-q)+')²'} = {R_*R_} çemberine A{n_(p+a, q+b)} noktasından çizilen teğet parçasının uzunluğu kaç birimdir?", d, [R_, a+b, d+1, d+2], f"Merkezin A noktasına uzaklığının karesi {a*a} + {b*b} = {a*a+b*b}. Teğet yarıçapa diktir: √({a*a+b*b} − {R_*R_}) = {d}.")
# ---------------- piramit, koni, küre
@A("koni")
def _(r):
    a, h = R(r, 2, 12), R(r, 2, 15); d = F(a*a*h, 3)
    if d.denominator > 1: return
    return Q(r, f"Taban yarıçapı {a} cm, yüksekliği {h} cm olan dik koninin hacmi kaç santimetreküptür?", d, [3*d, F(a*h), 2*d, a*a], f"Koninin hacmi taban alanı ile yüksekliğin çarpımının üçte biridir: π · {a*a} · {h} ÷ 3 = {y(d)}π.", yaz=PI)
@A("koni")
def _(r):
    a = 3*R(r, 1, 5); d = 4*a**3//3; return Q(r, f"Yarıçapı {a} cm olan kürenin hacmi kaç santimetreküptür?", d, [4*a*a, a**3, d//4, 2*d], f"Kürenin hacmi 4 · π · {a}³ ÷ 3 = {d}π.", yaz=PI, adim=a)
@A("koni")
def _(r):
    a, h = R(r, 2, 15), R(r, 2, 15); d = F(a*a*h, 3)
    if d.denominator > 1: return
    return Q(r, f"Tabanı bir kenarı {a} cm olan kare, yüksekliği {h} cm olan dik piramidin hacmi kaç santimetreküptür?", d, [3*d, F(a*a*h, 2), a*h, 2*d], f"Piramidin hacmi {a*a} · {h} ÷ 3 = {y(d)}.")
@A("koni")
def _(r):
    a, h, l = r.choice(UC); k = R(r, 1, 3); a, h = r.sample([a*k, h*k], 2); l *= k; d = a*l
    return Q(r, f"Taban yarıçapı {a} cm, yüksekliği {h} cm olan dik koninin yanal alanı kaç santimetrekaredir?", d, [a*h, 2*d, d+a*a, a*a], f"Ana doğru √({a*a} + {h*h}) = {l} cm. Yanal alan π · {a} · {l} = {d}π.", yaz=PI, adim=a)
@A("koni")
def _(r):
    a = R(r, 2, 15); return Q(r, f"Yüzey alanı {4*a*a}π cm² olan kürenin yarıçapı kaç santimetredir?", a, [2*a, a*a, 4*a, a+1], f"4πr² = {4*a*a}π ise r² = {a*a}, r = {a}.")
@B("koni")
def _(r):
    b, k = R(r, 1, 4), R(r, 2, 6); return Q(r, f"Yarıçapı {b*k} cm olan dolu bir metal küre eritilip yarıçapı {b} cm olan eş küçük küreler dökülüyor. Metal kaybı olmadığına göre kaç küçük küre elde edilir?", k**3, [k, k*k, 3*k, 4*k], f"Uzunluklar oranı {b*k} ÷ {b} = {k}. Hacimler oranı {k}³ = {k**3}.")
@B("koni")
def _(r):
    a, h, b = R(r, 2, 12), R(r, 3, 24), R(r, 2, 12); d = F(a*a*h, 3*b*b)
    if d.denominator > 1 or a == b: return
    return Q(r, f"Taban yarıçapı {a} cm, yüksekliği {h} cm olan koni biçimindeki bir kap ağzına kadar su doludur. Suyun tamamı, taban yarıçapı {b} cm olan boş bir silindire taşmadan dökülürse suyun yüksekliği kaç santimetre olur?", d, [3*d, h, d+1, F(a*h, b) if (a*h) % b == 0 else d+2], f"Koninin hacmi π · {a*a} · {h} ÷ 3 = {y(F(a*a*h, 3))}π. Silindirin taban alanı {b*b}π. Yükseklik {y(F(a*a*h, 3))} ÷ {b*b} = {y(d)}.")
@B("koni")
def _(r):
    k = R(r, 2, 5); i = R(r, 1, k-1); d = F(i, k)**3
    if math.gcd(i, k) > 1: return
    return Q(r, f"Tepesi aşağıda duran dik koni biçimindeki bir bardağın yüksekliğinin {y(F(i, k))} kadarına su doldurulmuştur. Su, bardağın hacminin kaçta kaçını kaplar?", d, [F(i, k), F(i, k)**2, 1-d, F(i, 3*k)], f"Su, bardağa benzer küçük bir konidir ve benzerlik oranı {y(F(i, k))}. Hacimler oranı bu oranın küpüdür: {y(F(i, k))} · {y(F(i, k))} · {y(F(i, k))} = {y(d)}.", ust=F(99, 100))

def planlar(Y):  # 2023 AYT'de limit, türev ve integral sorulmadı; denemeler onun yerine 2021'i örnek alır
    return [next(t for t in x["testler"] if t["ders"] == "ayt-mat")["konu"] for x in Y["yillar"] if x["y"] in (2026, 2025, 2024, 2022, 2021)]
def main():
    from sinav_ayt_konu import KONU
    from collections import Counter
    r = random.Random(20270102); oku = lambda a: json.loads((K/a).read_text("utf8")); PL = planlar(oku("sinavlar.json"))
    KK = {**KALIP, **AK}; ZZ = {**ZOR, **AZ}; say = {}; ek = oku("tyt-mat-ek.json")
    gor = {q["s"]+q.get("g", "") for d in oku("tyt-mat-deneme.json") for q in d} | {q["s"]+q.get("g", "") for t in ek.values() for x in t for q in x} | {q["s"] for k in oku("tyt-mat.json")["konular"] for q in k["soru"]}
    def al(konu, kacin, zor=False):
        B_ = (ZZ if zor else KK)[konu]; L = sorted(range(len(B_)), key=lambda i: (i in kacin, say.get((zor, konu, i), 0), r.random()))
        for i in L:
            for _d in range(3000):
                q = B_[i](r)
                if not q or len(set(q["sec"])) != 5 or q["s"]+q.get("g", "") in gor: continue
                gor.add(q["s"]+q.get("g", "")); say[zor, konu, i] = say.get((zor, konu, i), 0)+1; kacin.add(i); return dict(q, k=konu, **({"z": 1} if zor else {}))
        raise SystemExit(f"{konu}: kalıp tükendi")
    def test(k, n, zor):
        kac = set(); L = []
        for _q in range(n):
            if len(kac) == len((AZ if zor else AK)[k]): kac.clear()
            L.append({a: b for a, b in al(k, kac, zor).items() if a != "k"})
        return L
    assert set(AK) == set(AZ) == {k["id"] for k in KONU} and all(len(AK[k]) == 5 and len(AZ[k]) == 3 for k in AK)
    D = {"id": "ayt-mat", "ad": "AYT Matematik", "konular": [dict(k, soru=test(k["id"], 5, False)+test(k["id"], 1, True)) for k in KONU]}
    ek = {k["id"]: [test(k["id"], 10, False), test(k["id"], 10, False), test(k["id"], 8, True)] for k in KONU}; den = []
    for n in range(20):
        plan = PL[n % 5]; zs = set(r.sample(range(40), 14+n*14//19)); kul = {}; den.append([al(k, kul.setdefault((k, i in zs), set()), i in zs) for i, k in enumerate(plan)])
    for ad, v in (("ayt-mat.json", D), ("ayt-mat-ek.json", ek), ("ayt-mat-deneme.json", den)): (K/ad).write_text(json.dumps(v, ensure_ascii=False, separators=(",", ":")), "utf8", newline="\n")
    print(len(KONU), "konu,", sum(len(k["soru"]) for k in D["konular"])+sum(len(x) for t in ek.values() for x in t), "test sorusu,", 40*len(den), "deneme sorusu,", sum(map(len, AK.values()))+sum(map(len, AZ.values())), "yeni kalıp")
if __name__ == "__main__": main()
