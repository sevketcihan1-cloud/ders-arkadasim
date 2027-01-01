"""AYT Matematik sorularını YALNIZ YAZILI METNİNDEN, üreteçten habersiz ve çoğunlukla sayısal yollarla (deneme, tarama, sayısal türev/integral, koordinat) yeniden çözer.
TYT ile ortak konuların soruları sinav_cozucu.py çözücüleriyle denetlenir. Kullanım: python -X utf8 kurulum/sinav_ayt_cozucu.py"""
import math, re, sys, itertools as I
from collections import Counter
import sinav_cozucu as T
from sinav_cozucu import F, N, oku, sayi, esitlikler, ev, yakin
ALT = str.maketrans("₀₁₂₃₄₅₆₇₈₉₋", "0123456789-"); US = str.maketrans("⁰¹²³⁴⁵⁶⁷⁸⁹⁻", "0123456789-")
C = []
def D(a):
    def s(f): C.append((re.compile(a), f)); return f
    return s
def s_(x): return F(-1)*sayi(x[1:]) if x[0] == "−" else sayi(x)
NO = r"(−?(?:\{\d+/\d+\}|\d+))"; NK = r"\("+NO+", "+NO+r"\)"
def py(e):
    e = re.sub(r"\{([^{}/]+)/([^{}]+)\}", r"((\1)÷(\2))", e); e = re.sub(r"(?<=\d)π", "·p", e).replace("π", "p")
    return e
def g(e, v="x"):  # metindeki ifade → fonksiyon
    e = py(e).replace(v, "x") if v != "x" else py(e); e = re.sub(r"(?<=[\d)])(?=[xp(√])|(?<=x)(?=\()", "·", e)
    return lambda t: ev(e, x=t if isinstance(t, float) else F(t), p=math.pi)
def kat(f): c = f(0); return ((f(1)+f(-1))/2-c, (f(1)-f(-1))/2, c)
def kok(f):
    a, b, c = kat(f)
    if not a: return [-c/b]
    q = math.sqrt(b*b-4*a*c); return [float((-b-q)/(2*a)), float((-b+q)/(2*a))]
def sifir(f, a=-60, b=60): return T.tek(v for v in range(a, b) if f(v) == 0)
def tu(f, t): h = F(1, 10**9); return (f(t+h)-f(t-h))/(2*h)
def lin(f): return -f(0)/(f(1)-f(0))  # doğrusal f(m) = 0
def sim(f, a, b): a, b = F(a), F(b); return (b-a)*(f(a)+4*f((a+b)/2)+f(b))/6  # ikinci derece için kesin
def dv(x): return float(x)
def ac(e):  # parantez içini polinom olarak açar: {üs: katsayı}
    P = Counter()
    for m in re.finditer(r"([+−]?)\s*(\{(\d+)/x\}|(\d*)(x?)([²³⁴⁵⁶⁷⁸⁹]?))", e.strip()):
        if not m[2]: continue
        i = -1 if m[1] == "−" else 1
        if m[3]: P[-1] += i*int(m[3])
        else: P[(int(m[6].translate(US)) if m[6] else 1) if m[5] else 0] += i*int(m[4] or 1)
    return P
def kuv(e, n):
    R = Counter({0: 1}); P = ac(e)
    for _ in range(int(n.translate(US))):
        Y = Counter()
        for a, u in R.items():
            for b, v in P.items(): Y[a+b] += u*v
        R = Y
    return R
def pol(d): return math.radians(d)
def kar(a, b, A): return math.hypot(a-b*math.cos(pol(A)), b*math.sin(pol(A)))
# polinom
@D(r"bir P\(x\) polinomunun|^Bir P\(x\) polinomunun")
def _(m, q):
    L = re.findall(r"(x [+−] \d+) ile bölümünden kalan "+NO, q); (a, u), (b, v) = [(sifir(g(e)), s_(k)) for e, k in L]; return u+(v-u)*(0-a)/F(b-a)
@D(r"P\(x\) = ([^=]+?) polinomunun (x [+−] \d+) ile bölümünden kalan kaç")
def _(m, q): return g(m[1])(sifir(g(m[2])))
@D(r"P\(x\) = (x³ \+ mx².+?) polinomunun bir çarpanı (x [+−] \d+)")
def _(m, q): a = sifir(g(m[2])); return lin(lambda M: g(m[1].replace("mx²", "0"))(a)+M*a*a)
@D(r"P\(x\) = (.+?) polinomunun katsayılarının toplamı")
def _(m, q): k = re.match(r"\((.+?)\)([⁰-⁹²³])( [+−] \d+)", m[1]); return sum(kuv(k[1], k[2]).values())+s_(k[3].replace(" ", "").replace("+", ""))
@D(r"derecesi (\d+), Q\(x\) polinomunun derecesi (\d+) olduğuna göre P\(x\)(\S) · Q\(x\)(\S?) ")
def _(m, q):
    u = lambda c: int((c or "¹").translate(US)); P = Counter({0: 1}); return len("".join(["p"*int(m[1])]*u(m[3])+["q"*int(m[2])]*u(m[4])))
@D(r"P\((x [+−] \d+)\) = (.+?) olduğuna göre P\("+NO)
def _(m, q): return g(m[2])(sifir(lambda v: g(m[1])(v)-s_(m[3])))
@D(r"Başkatsayısı 1 olan üçüncü.+?P\("+NO+r"\) = P\("+NO+r"\) = P\("+NO+r"\) = "+NO+r" olduğuna göre P\("+NO)
def _(m, q):
    a, b, c, k, t = map(s_, m.groups()); return T.tek([t**3-(a+b+c)*t*t+(a*b+b*c+a*c)*t-a*b*c+k])
@D(r"x \+ y = "+NO+r" ve x · y = "+NO)
def _(m, q):
    import cmath
    s, p = map(s_, m.groups()); r = cmath.sqrt(dv(s*s-4*p)); x, y = (dv(s)+r)/2, (dv(s)-r)/2; return (x**3+y**3).real
# ikinci
@D(r"^(x².+?) = 0 denkleminin köklerinin kareleri")
def _(m, q): return sum(v*v for v in kok(g(m[1])))
@D(r"^(x².+?) \+ m = 0 denkleminin birbirine eşit")
def _(m, q): f = g(m[1]); return -min(f(F(v, 2)) for v in range(-60, 61))
@D(r"^(x².+?) \+ n = 0 denkleminin köklerinden biri "+NO)
def _(m, q): f = g(m[1]); r = s_(m[2]); return T.tek(v for v in range(-60, 60) if f(v) == f(r) and v != r)
@D(r"^(x².+?) < 0 eşitsizliğini")
def _(m, q): f = g(m[1]); return sum(f(v) < 0 for v in range(-99, 99))
@D(r"^(x².+?) = 0 denkleminin kökleri x₁ ve x₂ olduğuna göre \{1/x₁\}")
def _(m, q): return sum(1/v for v in kok(g(m[1])))
@D(r"^(\{.+?\}) ≤ 0 eşitsizliğini.+pozitif")
def _(m, q):
    f = g(m[1]); n = 0
    for v in range(1, 200):
        try: n += f(v) <= 0
        except ZeroDivisionError: pass
    return n
@D(r"kısa kenarından (\d+) m fazla, alanı (\d+) m")
def _(m, q): k, A = int(m[1]), int(m[2]); return T.tek(2*(a+A//a) for a in range(1, 99) if A % a == 0 and A//a-a == k)
@D(r"^(x².+?) = 0 denkleminin kökleri x₁ ve x₂ olduğuna göre kökleri x₁ ([+−]) (\d+)")
def _(m, q): k = int(m[3])*(1 if m[2] == "+" else -1); a, b = kok(g(m[1])); return (a+k)*(b+k)
# parabol
@D(r"^y = (.+?) parabolünün tepe noktasının ordinatı")
def _(m, q): f = g(m[1]); return min(f(F(v, 2)) for v in range(-60, 61))
@D(r"^y = (.+?) parabolünün x eksenini kestiği noktalar arasındaki")
def _(m, q): a, b = kok(g(m[1])); return b-a
@D(r"Tepe noktası T"+NK+r" olan ve y eksenini "+NK)
def _(m, q): p, k, _0, c = map(s_, m.groups()); return lin(lambda a: a*(0-p)**2+k-c)
@D(r"^y = (.+?) parabolünün simetri ekseni")
def _(m, q): f = g(m[1]); return T.tek(v for v in range(-40, 40) if f(v-1) == f(v+1))
@D(r"^f\(x\) = (−x².+?) fonksiyonunun alabileceği en büyük")
def _(m, q): f = g(m[1]); return max(f(F(v, 2)) for v in range(-60, 61))
@D(r"h\(t\) = (.+?) ile veriliyor")
def _(m, q): f = g(m[1], "t"); return max(f(F(v, 10)) for v in range(0, 200))
@D(r"^y = (.+?) parabolü ile y = (.+?) doğrusunun kesiştiği")
def _(m, q): a, b = g(m[1]), g(m[2]); return sum(kok(lambda v: a(v)-b(v)))
@D(r"f\(x\) parabolünün grafiği.+f\("+NO+r"\) kaçtır\? ¦Parabol: x eksenini "+NO+" ve "+NO+" noktalarında, y eksenini "+NO)
def _(m, q): t, p, k, c = map(s_, m.groups()); return c*(1-t/p)*(1-t/k)
# dizi
@D(r"aritmetik dizide a(\S+) = "+NO+r" ve a(\S+) = "+NO+r" olduğuna göre a(\S+) kaç")
def _(m, q): i, j, k = (int(m[x].translate(ALT)) for x in (1, 3, 5)); u, v = s_(m[2]), s_(m[4]); return u+(v-u)*F(k-i, j-i)
@D(r"geometrik dizide a(\S+) = (\d+) ve a(\S+) = (\d+)")
def _(m, q): i, j = int(m[1].translate(ALT)), int(m[3].translate(ALT)); u, v = int(m[2]), int(m[4]); return T.tek(F(u, r**(i-1)) for r in range(2, 20) if u*r**(j-i) == v)
@D(r"ortak farkı (\d+) olan aritmetik dizinin ilk")
def _(m, q): a, e, n = N(q); return sum(a+i*e for i in range(int(n)))
@D(r"ortak çarpanı (\d+) olan geometrik dizinin ilk")
def _(m, q): a, e, n = N(q); return sum(a*e**i for i in range(int(n)))
@D(r"a₁ = (\d+) ve her n .+ aₙ₊₁ = (\d+) · aₙ ([+−]) (\d+) olduğuna göre a(\S+) kaç")
def _(m, q):
    a = int(m[1])
    for _i in range(int(m[5].translate(ALT))-1): a = int(m[2])*a+int(m[4])*(1 if m[3] == "+" else -1)
    return a
@D(r"toplamı Sₙ = (.+?) olduğuna göre a(\S+) kaç")
def _(m, q): f = g(m[1], "n"); k = int(m[2].translate(ALT)); return f(k)-f(k-1)
@D(r"^x, x \+ "+NO+r" ve x \+ "+NO)
def _(m, q): u, v = s_(m[1]), s_(m[2]); return T.tek(x for x in range(1, 999) if (x+u)**2 == x*(x+v))
@D(r"^(\d+) m yükseklikten bırakılan.+yere (\d)\. kez")
def _(m, q):
    h = F(int(m[1])); y = h
    for _i in range(int(m[2])-1): h /= 2; y += 2*h
    return y
# binom
@D(r"^\((.+?)\)([²³⁴⁵⁶⁷⁸⁹]) ifadesinin açılımındaki katsayıların toplamı")
def _(m, q): return sum(kuv(m[1], m[2]).values())
@D(r"^\((.+?)\)(.) ifadesinin açılımında x(.) teriminin")
def _(m, q): return kuv(m[1], m[2])[int(m[3].translate(US))]
@D(r"^\((.+?)\)(.) ifadesinin açılımındaki sabit terim")
def _(m, q): return kuv(m[1], m[2])[0]
@D(r"bağımsız olarak (\S+) (\{\S+\}), (\S+) (\{\S+\}) olasılıkla.+Soruyu (\S+) adlı öğrencinin çözüp")
def _(m, q): assert m[5] == m[1]; p, k = sayi(m[2]), sayi(m[4]); return p-p*k
@D(r"toplamının (\d+) olduğu biliniyor\. Zarlardan en az birinin (\d)")
def _(m, q): L = [z for z in I.product(range(1, 7), repeat=2) if sum(z) == int(m[1])]; return F(sum(int(m[2]) in z for z in L), len(L))
@D(r"toplam (\d+) tokalaşma")
def _(m, q): return T.tek(n for n in range(2, 99) if sum(1 for _ in I.combinations(range(n), 2)) == int(m[1]))
@D(r"iki okçunun hedefi vurma olasılıkları (\{\S+\}) ve (\{\S+\})")
def _(m, q): p, k = sayi(m[1]), sayi(m[2]); return p*k+p*(1-k)+(1-p)*k
@D(r"Birinci torbada")
def _(m, q): a, b, c, e = N(q)[:4]; return F(a, 2*(a+b))+F(c, 2*(c+e))
# log
@D(r"^log(\S+) (\d+) \+ log(\S+) (\d+) işleminin")
def _(m, q): return math.log(int(m[2]))/math.log(int(m[1].translate(ALT)))+math.log(int(m[4]))/math.log(int(m[3].translate(ALT)))
@D(r"^log(\S+) \((\d*x [+−] \d+)\) = (\d) olduğuna")
def _(m, q): f = g(m[2]); return lin(lambda x: f(x)-int(m[1].translate(ALT))**int(m[3]))
@D(r"log 2 = a ve log 3 = b olduğuna göre log (\d+) ")
def _(m, q): return ("ab", math.log10(int(m[1])))
@D(r"^log(\S+) \(log(\S+) (\d+)\) işleminin")
def _(m, q): return math.log(math.log(int(m[3]), int(m[2].translate(ALT))), int(m[1].translate(ALT)))
@D(r"^log(\S+) x \+ log\S+ \(x − (\d+)\) = (\d+) denklemini")
def _(m, q): k = int(m[2]); return T.tek(x for x in range(k+1, 3000) if x*(x-k) == int(m[1].translate(ALT))**int(m[3]))
@D(r"Büyüklüğü (\d+(?:,\d+)?) olan sarsıntının genliği, büyüklüğü (\d+(?:,\d+)?) olan", )
def _(m, q): return 10**dv(sayi(m[1]))/10**dv(sayi(m[2]))
@D(r"^log(\S+) \d+ · log\S+ \d+ · … · log\S+ (\d+) çarpımının")
def _(m, q): b = int(m[1].translate(ALT)); return math.prod(math.log(i+1)/math.log(i) for i in range(b, int(m[2])))
# limit (sürekli olmayan nokta: iki yandan sayısal yaklaşma)
@D(r"^x sayısı "+NO+r" değerine (sağdan|soldan) yaklaşırken (.+?) ifadesinin limiti kaç")
def _(m, q): return ("~", g(m[3])(s_(m[1])+F(1 if m[2] == "sağdan" else -1, 10**10)))
@D(r"^x sayısı "+NO+r" değerine yaklaşırken (.+?) ifadesinin limiti kaç")
def _(m, q):
    f, a = g(m[2]), s_(m[1])
    if "√" in m[2]: return ("~", (f(1e-5)+f(-1e-5))/2)
    h = F(1, 10**6); return ("~", (f(a+h)+f(a-h))/2)
@D(r"^x sonsuza giderken (.+?) ifadesinin")
def _(m, q): return ("~", g(m[1])(10**12))
@D(r"x < "+NO+r" için f\(x\) = mx ([+−]) (\d+), x ≥ \S+ için f\(x\) = (.+?) biçiminde")
def _(m, q): a = s_(m[1]); n = int(m[3])*(1 if m[2] == "+" else -1); return lin(lambda M: M*a+n-g(m[4])(a))
@D(r"x sayısı "+NO+r" değerine yaklaşırken \{x² \+ ax \+ b/(.+?)\} ifadesinin limiti "+NO)
def _(m, q):
    c, L = s_(m[1]), s_(m[3]); assert g(m[2])(c) == 0; h = F(1, 10**6)
    def lim(a): b = -c*c-a*c; return ((c+h)**2+a*(c+h)+b)/h
    a = round(lin(lambda a: lim(a)-L)); return -c*c-a*c
# türev (sayısal)
@D(r"^f\(x\) = (.+?) fonksiyonu için f′\("+NO+r"\) kaçtır")
def _(m, q): return ("~", tu(g(m[1]), s_(m[2])))
@D(r"^f\(x\) = (.+?) fonksiyonu için f″\("+NO+r"\) kaçtır")
def _(m, q): f, t, h = g(m[1]), s_(m[2]), F(1, 10**6); return ("~", (f(t+h)-2*f(t)+f(t-h))/h**2)
@D(r"için g\("+NO+r"\) = "+NO+r", g′\(\S+\) = "+NO+r", (f′.+) olduğuna göre \(f∘g\)′")
def _(m, q): F1 = {s_(a): s_(b) for a, b in re.findall(r"f′\("+NO+r"\) = "+NO, m[4])}; return F1[s_(m[2])]*s_(m[3])
@D(r"^f\(x\) = x³ \+ ax² \+ bx fonksiyonu için f′\("+NO+r"\) = "+NO+r" ve f′\("+NO+r"\) = "+NO)
def _(m, q): p, u, k, v = map(s_, m.groups()); u -= 3*p*p; v -= 3*k*k; a = (u-v)/(2*(p-k)); return a+u-2*a*p
@D(r"^f\(x\) = (.+?) fonksiyonu veriliyor\. h sayısı .+\{f\("+NO+r" \+ (\d)h\)")
def _(m, q): f, t, h = g(m[1]), s_(m[2]), F(1, 10**9); return ("~", (f(t+int(m[3])*h)-f(t))/h)
# türev uygulamaları
@D(r"^y = (.+?) eğrisine apsisi "+NO+r".+y eksenini")
def _(m, q): f, t = g(m[1]), s_(m[2]); return ("~", f(t)-tu(f, t)*t)
@D(r"^y = (.+?) eğrisine apsisi "+NO+r".+eğimi kaç")
def _(m, q): return ("~", tu(g(m[1]), s_(m[2])))
@D(r"^f\(x\) = (.+?) fonksiyonunun yerel (maksimum|minimum) noktasının")
def _(m, q): f = g(m[1]); i = 1 if m[2] == "maksimum" else -1; h = F(1, 50); return T.tek(v for v in range(-30, 30) if i*f(v) > i*f(v-h) and i*f(v) > i*f(v+h))
@D(r"^f\(x\) = (.+?) fonksiyonunun türevinin negatif")
def _(m, q): f = g(m[1]); return sum(tu(f, v) < 0 for v in range(-40, 40))
@D(r"s\(t\) = (.+?) ile veriliyor\. Cismin (\d)\.")
def _(m, q): return ("~", tu(g(m[1], "t"), int(m[2])))
@D(r"^f\(x\) = (.+?) fonksiyonunun \["+NO+", "+NO+r"\] kapalı")
def _(m, q): f, a, b = g(m[1]), s_(m[2]), s_(m[3]); return max(f(a+F(i, 2)) for i in range(int(2*(b-a))+1))
@D(r"toplam (\d+) m çit")
def _(m, q): L = int(m[1]); return max(x*(L-2*x) for x in range(1, L))
@D(r"ekstremum noktalarının apsisleri "+NO+" ve "+NO)
def _(m, q):
    p, k = s_(m[1]), s_(m[2]); a = -(3*p*p-3*k*k)/(2*(p-k)); b = -3*p*p-2*a*p; assert 3*k*k+2*a*k+b == 0; return a+b
@D(r"kenarı (\d+) cm olan kare biçimindeki kartonun")
def _(m, q): a = int(m[1]); return max(F(x, 2)*(a-x)**2 for x in range(1, a))
# integral
SI = r"∫([₋₀-₉]+)([⁰¹²³⁴-⁹]+)"
def sn(m, i): return int(m[i].translate(ALT)), int(m[i+1].translate(US))
@D(r"^"+SI+r" \((.+?)\) dx belirli")
def _(m, q): return sim(g(m[3]), *sn(m, 1))
@D(r"^y = (.+?) doğrusu, x ekseni, x = (\d+) ve x = (\d+)")
def _(m, q): return sim(g(m[1]), int(m[2]), int(m[3]))
@D(r"^f′\(x\) = (.+?) ve f\("+NO+r"\) = "+NO+r" olduğuna göre f\("+NO)
def _(m, q): return s_(m[3])+sim(g(m[1]), s_(m[2]), s_(m[4]))
@D(r"^"+SI+r" f\(x\) dx = "+NO+" ve "+SI+r" f\(x\) dx = "+NO+" olduğuna göre "+SI+r" (\d) ·")
def _(m, q): assert m[2].translate(US) == m[4].translate(ALT) and m[1] == m[7] and m[5] == m[8]; return int(m[9])*(s_(m[3])+s_(m[6]))
@D(r"^y = (.+?) parabolü ile x ekseni arasında")
def _(m, q): f = g(m[1]); a, b = (round(v) for v in kok(f)); return abs(sim(f, a, b))
@D(r"^y = (.+?) eğrisi ile y = (.+?) doğrusu arasında")
def _(m, q): a, b = g(m[1]), g(m[2]); f = lambda v: a(v)-b(v); return abs(sim(f, *[v for v in range(-20, 20) if f(v) == 0]))
@D(r"^a bir gerçek sayı olmak üzere "+SI+r" \(2x \+ a\) dx = "+NO)
def _(m, q): return lin(lambda a: sim(lambda x: 2*x+a, *sn(m, 1))-s_(m[3]))
@D(r"¦Grafik: 0 ile (\d+) arasında tepe değeri (\d+) olan üçgen, \d+ ile (\d+) arasında en küçük değeri "+NO)
def _(m, q): a, h, t, k = map(s_, m.groups()); assert f"[0, {t}]" in q; L = [(0, 0), (a/2, h), (a, 0), ((a+t)/2, k), (t, 0)]; return sum((x2-x1)*(y1+y2)/2 for (x1, y1), (x2, y2) in zip(L, L[1:]))
# trigonometri
FN = {"sin": math.sin, "cos": math.cos, "tan": math.tan, "cot": lambda v: 1/math.tan(v)}
@D(r"^x bir dar açı ve sin x = (\{\S+\}) olduğuna göre (sin|cos|tan|cot) (2?)x")
def _(m, q): return FN[m[2]](math.asin(dv(sayi(m[1])))*int(m[3] or 1))
@D(r"^(\d+) · (\w+) (\d+)° \+ (\d+) · (\w+) (\d+)° − (\d+) · (\w+) (\d+)° işleminin")
def _(m, q): t = lambda i: int(m[i])*FN[m[i+1]](pol(int(m[i+2]))); return t(1)+t(4)-t(7)
@D(r"^f\(x\) = (\d) · (sin|cos|tan)\((\d)x \+ (\d)\)")
def _(m, q):
    w = lambda t: FN[m[2]](int(m[3])*t+int(m[4])); return ("periyot", lambda P: all(abs(w(t)-w(t+P)) < 1e-7 for t in (.13, .37, .71, 1.19, 2.03)), 2*math.pi/int(m[3])/(2 if m[2] == "tan" else 1))
@D(r"360° olmak üzere 2 · (sin|cos) x = (−?)(√?)(\d) denkleminin (köklerinin toplamı|en büyük)")
def _(m, q): v = (math.sqrt(int(m[4])) if m[3] else int(m[4]))*(-1 if m[2] else 1); L = [d for d in range(360) if abs(2*FN[m[1]](pol(d))-v) < 1e-9]; assert len(L) == 2; return sum(L) if "toplamı" in m[5] else L[1]-L[0]
@D(r"sin x = (\{\S+\}) ve sin y = (\{\S+\}) olduğuna göre (sin|cos)\(x \+ y\)")
def _(m, q): return FN[m[3]](math.asin(dv(sayi(m[1])))+math.asin(dv(sayi(m[2]))))
@D(r"^f\(x\) = (\d+) · sin x \+ (\d+) · cos x \+ (\d)")
def _(m, q): a, b, k = (int(m[i]) for i in (1, 2, 3)); return ("~", max(a*math.sin(t/20000)+b*math.cos(t/20000) for t in range(0, 31416))+k)
@D(r"^sin x \+ cos x = (\{\S+\}|\d+)")
def _(m, q): x = math.pi/4+math.acos(dv(sayi(m[1]))/math.sqrt(2)); assert abs(math.sin(x)+math.cos(x)-dv(sayi(m[1]))) < 1e-9; return math.sin(2*x)
# sinüs-kosinüs teoremi (koordinatla)
@D(r"\|AB\| = (\d+) cm, \|AC\| = (\d+) cm ve A açısı (\d+)°")
def _(m, q): return kar(int(m[1]), int(m[2]), int(m[3]))
@D(r"ikisi (\d+) cm ve (\d+) cm, bu iki kenar arasındaki açısı (\d+)°")
def _(m, q): return int(m[1])*int(m[2])*math.sin(pol(int(m[3])))/2
@D(r"üçgenin (\d+)° olan açısının karşısındaki kenarın uzunluğu (\d+)")
def _(m, q): return int(m[2])/math.sin(pol(int(m[1])))/2
@D(r"A açısı (\d+)°, B açısı (\d+)° ve \|BC\| = (\d+)")
def _(m, q): return int(m[3])*math.sin(pol(int(m[2])))/math.sin(pol(int(m[1])))
@D(r"\|BC\| = (\d+), \|AC\| = (\d+) ve \|AB\| = (\d+) birim")
def _(m, q): a, b, c = (int(m[i]) for i in (1, 2, 3)); A = T.tek([round(v, 9) for v in [2*math.asin(math.sqrt((a-b+c)*(a+b-c)/4/b/c))]]); return ("~", math.cos(A))
@D(r"aralarında (\d+)° açı olan .+ saatte (\d+) km ve (\d+) km .+ilerliyor\. (\d) saat")
def _(m, q): t = int(m[4]); return kar(int(m[2])*t, int(m[3])*t, int(m[1]))
@D(r"uzunlukları (\d+) cm ve (\d+) cm olan bir paralelkenarın köşegenlerinden biri (\d+)")
def _(m, q): a, b, e = (int(m[i]) for i in (1, 2, 3)); A = math.degrees(math.acos((a*a+b*b-e*e)/2/a/b)); return ("~", kar(a, b, 180-A))
@D(r"30° açıyla görülüyor\. Kuleye doğru (\d+) m")
def _(m, q): return int(m[1])/(1/math.tan(pol(30))-1/math.tan(pol(60)))
# analitik
@D(r"^A"+NK+" ve B"+NK+r" noktalarından geçen doğrunun eğimi")
def _(m, q): a, b, c, d = map(s_, m.groups()); return (b-d)/(a-c)
@D(r"^y = (.+?) doğrusuna paralel olan ve A"+NK+r" .+ apsisi "+NO)
def _(m, q): f = g(m[1]); p, k, t = s_(m[2]), s_(m[3]), s_(m[4]); return f(t)+k-f(p)
@D(r"^Eğimi "+NO+r" olan bir doğruya dik olan ve A"+NK)
def _(m, q): e, p, k = map(s_, m.groups()); return lin(lambda n: (0-p)*1+(n-k)*e)  # yön vektörleri dik: (−p, n−k)·(1, e) = 0
@D(r"^A"+NK+r" noktasının (\d+)x ([+−]) (\d+)y ([+−]) (\d+) = 0 doğrusuna")
def _(m, q): return uzak(s_(m[1]), s_(m[2]), *kats(m, 3))
def kats(m, i): return int(m[i]), int(m[i+2])*(1 if m[i+1] == "+" else -1), int(m[i+4])*(1 if m[i+3] == "+" else -1)
def uzak(p, k, a, b, c): t = -(a*p+b*k+c)/F(a*a+b*b); return math.hypot(a*t, b*t)  # dikmenin ayağına uzaklık
@D(r"^y = (.+?) ve y = (.+?) doğrularının kesiştiği")
def _(m, q): a, b = g(m[1]), g(m[2]); x = lin(lambda v: a(v)-b(v)); return x+a(x)
@D(r"^(\d*)x \+ (\d*)y = (\d+) doğrusu ile koordinat eksenleri")
def _(m, q): a, b, c = int(m[1] or 1), int(m[2] or 1), int(m[3]); return F(c, a)*F(c, b)/2
@D(r"^(\d+)x ([+−]) (\d+)y ([+−]) (\d+) = 0 ve (\d+)x ([+−]) (\d+)y ([+−]) (\d+) = 0 paralel")
def _(m, q): a, b, c = kats(m, 1); return uzak(F(-c, a), F(0), *kats(m, 6))
@D(r"^Köşeleri A"+NK+", B"+NK+" ve C"+NK)
def _(m, q): v = list(map(s_, m.groups())); P = [v[:2], v[2:4], v[4:]]; k = [math.dist(P[i], P[j]) for i, j in ((0, 1), (1, 2), (0, 2))]; s = sum(k)/2; return ("~", math.sqrt(s*(s-k[0])*(s-k[1])*(s-k[2])))
# çember
CE = r"x² \+ y² ([+−]) (\d+)x ([+−]) (\d+)y ([+−]) (\d+) = 0 çemberinin "
def ce(m): a, b, c = (int(m[i+1])*(1 if m[i] == "+" else -1) for i in (1, 3, 5)); return F(-a, 2), F(-b, 2), c
@D(CE+"yarıçapı")
def _(m, q): p, k, c = ce(m); return math.sqrt(p*p+k*k-c)
@D(CE+"merkezinin koordinatları toplamı")
def _(m, q): p, k, c = ce(m); return p+k
@D(r"^Merkezi M"+NK+" olan ve A"+NK)
def _(m, q): v = list(map(s_, m.groups())); return math.dist(v[:2], v[2:])
@D(r"^Merkezi M"+NK+r" olan ve ([xy]) eksenine teğet")
def _(m, q): return abs(s_(m[2] if m[3] == "x" else m[1]))**2*math.pi
@D(r"^Merkezi M"+NK+r", yarıçapı (\d+) birim olan çember üzerindeki noktaların A"+NK+r" noktasına uzaklığı en (çok|az)")
def _(m, q):
    a, b, r, c, d = dv(s_(m[1])), dv(s_(m[2])), int(m[3]), s_(m[4]), s_(m[5]); t = math.atan2(d-b, c-a); return math.dist((a+r*math.cos(t+(math.pi if m[6] == "çok" else 0)), b+r*math.sin(t+(math.pi if m[6] == "çok" else 0))), (c, d))
@D(r"^Merkezi M"+NK+r" ve yarıçapı (\d+) birim olan çemberin ([xy]) eksenini")
def _(m, q): a, b = s_(m[1]), s_(m[2]); a, b = (a, b) if m[4] == "x" else (b, a); r = kok(lambda v: (v-a)**2+b*b-int(m[3])**2); return r[1]-r[0]
@D(r"^Merkezi M"+NK+r" olan ve (\d+)x ([+−]) (\d+)y ([+−]) (\d+) = 0 doğrusuna teğet")
def _(m, q): return uzak(s_(m[1]), s_(m[2]), *kats(m, 3))
@D(r"^\(x ([+−]) (\d)\)² \+ \(y ([+−]) (\d)\)² = (\d+) çemberine A"+NK)
def _(m, q): a, b = (int(m[i+1])*(-1 if m[i] == "+" else 1) for i in (1, 3)); return math.sqrt((s_(m[6])-a)**2+(s_(m[7])-b)**2-int(m[5]))
# katı cisim (dilimleyerek)
def dilim(f, a, b): return (b-a)*(f(a)+4*f((a+b)/2)+f(b))/6
@D(r"^Taban yarıçapı (\d+) cm, yüksekliği (\d+) cm olan dik koninin (hacmi|yanal)")
def _(m, q): a, h = F(m[1]), F(m[2]); return dv(dilim(lambda t: (a*t/h)**2, F(0), h))*math.pi if m[3] == "hacmi" else math.pi*a*math.hypot(a, h)
@D(r"^Yarıçapı (\d+) cm olan kürenin hacmi")
def _(m, q): a = F(m[1]); return dv(dilim(lambda t: a*a-t*t, -a, a))*math.pi
@D(r"kenarı (\d+) cm olan kare, yüksekliği (\d+) cm olan dik piramidin")
def _(m, q): a, h = F(m[1]), F(m[2]); return dilim(lambda t: (a*t/h)**2, F(0), h)
@D(r"^Yüzey alanı (\d+)π")
def _(m, q): return T.tek(r for r in range(1, 99) if 4*r*r == int(m[1]))
@D(r"^Yarıçapı (\d+) cm olan dolu bir metal küre eritilip yarıçapı (\d+)")
def _(m, q): v = lambda a: dilim(lambda t: a*a-t*t, -a, a); return v(F(m[1]))/v(F(m[2]))
@D(r"^Taban yarıçapı (\d+) cm, yüksekliği (\d+) cm olan koni biçimindeki.+taban yarıçapı (\d+) cm olan boş")
def _(m, q): a, h, b = F(m[1]), F(m[2]), F(m[3]); return dilim(lambda t: (a*t/h)**2, F(0), h)/b**2
@D(r"bir bardağın yüksekliğinin (\{\S+\}) kadarına")
def _(m, q): k = sayi(m[1]); return dilim(lambda t: t*t, F(0), k)/dilim(lambda t: t*t, F(0), F(1))
def deger(s, **v): s = py(s); s = re.sub(r"(?<=[\d)])(?=[pab√(])", "·", s); return float(ev(s, p=math.pi, **v))
def coz(q):
    s = q["s"].replace("\n", " "); v = q["sec"]
    for i, (a, f) in enumerate(C):
        m = a.search(s)
        if m: break
    else: return None, None
    c = f(m, s)
    if isinstance(c, tuple) and c[0] == "ab": return i, [x for x in v if abs(deger(x, a=math.log10(2), b=math.log10(3))-c[1]) < 1e-9]
    if isinstance(c, tuple) and c[0] == "periyot": P = min(deger(x) for x in v if c[1](deger(x))); assert abs(P-c[2]) < 1e-9; return i, [x for x in v if abs(deger(x)-P) < 1e-9]
    t, c = (1e-4, float(c[1])) if isinstance(c, tuple) else (1e-7, float(c)); return i, [x for x in v if abs(deger(x)-c) < t*max(1, abs(c))]
def eski(q):  # TYT ile ortak konu
    s = q["s"]; return next((f(s, N(s.split("¦")[0]), q["sec"]) for i, (a, f) in enumerate(T.C) if (i >= T.ZB) == ("z" in q) and a.search(s)), None)
OR = {"polinom": [2, 1], "ikinci": [19, 5], "parabol": [-4, -8], "dizi": [39, 93], "binom": [24, F(2, 5)], "log": [7, 4], "limit": [6, 3], "turev": [1, 6], "turev-uyg": [1, 100], "integral": [12, F(4, 3)], "trig": [F(24, 25), 360], "ucgen-trig": [7, 15], "analitik": [3, 3], "cember-an": [5, 8], "koni": [12*math.pi, 27]}
def main():
    from sinav_ayt import planlar
    A = oku("ayt-mat.json"); E = oku("ayt-mat-ek.json"); De = oku("ayt-mat-deneme.json"); Y = oku("sinavlar.json"); PL = planlar(Y); tyt = {k["id"] for k in oku("tyt-mat.json")["konular"]}
    id = [k["id"] for k in A["konular"]]; hata = []; es = 0; kul = Counter(); ortak = 0
    if len(De) != 20 or any([q["k"] for q in d] != PL[i % 5] for i, d in enumerate(De)): hata.append("deneme düzeni")
    if set(E) != set(id) or any(list(map(len, t)) != [10, 10, 8] for t in E.values()): hata.append("ek test düzeni")
    if set(id) & tyt or len(set(id)) != 15: hata.append("konu kimliği çakışıyor")
    for x in Y["yillar"]:
        t = next(t for t in x["testler"] if t["ders"] == "ayt-mat"); k = [v for v in t["konu"] if v]
        if len(t["konu"]) != 40 or set(k)-set(id)-tyt: hata.append(("yıl", x["y"]))
    for k in A["konular"]:
        if len(k["anlat"]) < 5 or len(k["ornek"]) != 2 or len(k["hata"]) != 2 or len(k["soru"]) != 6: hata.append(("konu düzeni", k["id"]))
        for o, c in zip(k["ornek"], OR[k["id"]]):
            if not yakin(deger(o["c"]), c): hata.append(("örnek", k["id"], o["c"], c))
            r = coz({"s": o["s"], "sec": [o["c"]]})
            if r[0] is not None: kul["örnek"] += 1; hata += [] if r[1] == [o["c"]] else [("örnek çözüm", o["s"], r)]
            for p in o["a"]:
                for a, b in esitlikler(p):
                    if not yakin(ev(a), ev(b)): hata.append(("örnek adımı", p))
    hep = [(k["id"], f"{k['id']} test 1/{j+1}", q) for k in A["konular"] for j, q in enumerate(k["soru"])]+[(k, f"{k} test {i+2}/{j+1}", q) for k, t in E.items() for i, x in enumerate(t) for j, q in enumerate(x)]+[(q["k"], f"deneme {i+1}/{j+1}", q) for i, d in enumerate(De) for j, q in enumerate(d)]
    hata += [("tekrar", s) for s, n in Counter(q["s"]+q.get("g", "") for _, _, q in hep).items() if n > 1]
    for k, ad, q in hep:
        s = q["sec"]
        if len(set(s)) != 5: hata.append((ad, "şık tekrarı"))
        if "g" in q: q = dict(q, s=q["s"]+" ¦"+re.search(r'aria-label="([^"]+)"', q["g"])[1])
        try:
            if k in tyt:
                c = eski(q); ortak += 1
                uy = [x for x in s if yakin(ev(x), c[1])] if isinstance(c, tuple) else [x for x in s if (x if isinstance(c, str) else sayi(x)) == c]
            else: i, uy = coz(q); kul[i] += 1
            if uy != [s[0]]: hata.append((ad, q["s"], s, uy, q["c"]))
            for a, b in esitlikler(q["c"]):
                es += 1
                if not yakin(ev(a), ev(b)): hata.append((ad, "çözümde", a, b, q["c"]))
            if s[0] not in q["c"] and s[0].replace("−", "") not in q["c"]: hata.append((ad, "çözümde cevap yok", s[0], q["c"]))
        except Exception as e: hata.append((ad, type(e).__name__, str(e)[:120], q["s"], s))
    print(len(hep), "soru metninden yeniden çözüldü (", ortak, "tanesi TYT ile ortak konudan );", es, "çözüm eşitliği; denetlenen örnek:", kul["örnek"], "+ 30 elle; kullanılmayan:", [C[i][0].pattern for i in range(len(C)) if not kul[i]] or "yok")
    print(len(hata), "HATA:", *hata[:int(sys.argv[1]) if len(sys.argv) > 1 else 25], sep="\n") if hata else print("TAMAM"); sys.exit(bool(hata))
if __name__ == "__main__": main()
