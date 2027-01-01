"""Zor soru kalıpları: çok adımlı, şekilli, tablolu, öncüllü. sinav_uret.py kullanır.
Her kalıpta cevap yine iki ayrı yoldan bulunur; şeklin verisi aria-label içinde yazılıdır (hem ekran okuyucu hem denetleyici oradan okur)."""
from sinav_uret import *
from sinav_uret import mantik_deger
ZOR = {}
def Z(konu):
    def s(f): ZOR.setdefault(konu, []).append(f); return f
    return s
def G(q, g): return dict(q, g=g)
def svg(w, h, ad, ic): return f'<svg viewBox="0 0 {w} {h}" width="{w}" role="img" aria-label="{ad}"><g fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">{ic}</g></svg>'
def yz(x, yy, s, b=15, an="middle"): return f'<text x="{x:g}" y="{yy:g}" font-size="{b}" font-weight="800" text-anchor="{an}" fill="currentColor" stroke="none">{s}</text>'
def cz(p, ek=""): return f'<path d="{p}"{ek}/>'
INCE = ' stroke-width="1" opacity=".35"'
def sutun(ad, L, birim):
    m = max(v for _, v in L); w = 62*len(L)+20; ic = cz(f"M10 170H{w-10}")
    for i, (a, v) in enumerate(L):
        h = 130*v/m; x = 20+62*i; ic += f'<rect x="{x}" y="{170-h:.1f}" width="42" height="{h:.1f}" fill="currentColor" fill-opacity=".22"/>'+yz(x+21, 164-h, v)+yz(x+21, 189, a, 13)
    return svg(w, 198, f"{ad}: "+", ".join(f"{a} {v}" for a, v in L)+f" {birim}", ic)
def tablo(ad, bas, sat): return f'<table class="tb" aria-label="{ad}"><thead><tr>'+"".join(f"<th>{b}</th>" for b in bas)+"</tr></thead><tbody>"+"".join("<tr>"+"".join(f"<td>{v}</td>" for v in s)+"</tr>" for s in sat)+"</tbody></table>"
OPS = {(1, 0, 0): "Yalnız I", (0, 1, 0): "Yalnız II", (0, 0, 1): "Yalnız III", (1, 1, 0): "I ve II", (1, 0, 1): "I ve III", (0, 1, 1): "II ve III", (1, 1, 1): "I, II ve III"}
def ucl(r, giris, L, orn):  # L: (ifade, doğru mu, f); orn: denenecek değerler
    t = tuple(int(x[1]) for x in L)
    if not any(t): return
    k = tuple(int(all(x[2](*o) for o in orn)) for x in L)
    ters = lambda f: next(o for o in orn if not f(*o)); AD = ("a", "b") if len(orn[0]) == 2 else ("x",)
    yanlis = [f"{n}. ifade {', '.join(f'{a} = {y(v)}' for a, v in zip(AD, ters(x[2])))} için sağlanmaz." for n, x in zip(("I", "II", "III"), L) if not x[1]]
    c = " ".join(yanlis)+(" " if yanlis else "Üç ifade de koşula uyan bütün değerlerde sağlanır. ")+f"Her zaman doğru olan: {OPS[t]}."
    return S(r, f"{giris}\n"+"\n".join(f"{n}. {x[0]}" for n, x in zip(("I", "II", "III"), L))+"\nifadelerinden hangileri her zaman doğrudur?", OPS[t], list(OPS.values()), c, OPS[k])

# kesir
@Z("kesir")
def _(r):
    q, v = r.sample([3, 4, 5, 6, 8, 10, 12], 2); p, u = R(r, 1, q-1), R(r, 1, v-1); a, b = F(p, q), F(u, v); T = R(r, 2, 15)*math.lcm(q, v)
    if a <= b or a.denominator != q or b.denominator != v or T > 400: return
    x = T*(a-b)
    return S(r, f"Bir deponun {y(a)} kadarı doludur. Depodan {x} litre su çekilince deponun {y(b)} kadarı dolu kalıyor. Deponun tamamı kaç litre su alır?", T, [x/a, x/b, T-x, T+x, T*a], f"Çekilen su deponun {y(a)} − {y(b)} = {y(a-b)} kadarıdır. Tamamı {x} ÷ {y(a-b)} = {T} litre.", tek(t for t in range(1, 1500) if t*a-x == t*b), adim=math.lcm(q, v), yaz=lambda z: y(round(z)))
@Z("kesir")
def _(r):
    a, b, c = (F(1, R(r, 2, 6)) for _i in "abc"); k = (1-a)*(1-b)*c; T = R(r, 1, 12)*k.denominator
    if T > 1800 or T < 100 or len({a, b, c}) < 2: return
    x = k*T
    return S(r, f"Bir çuval pirincin önce {y(a)} kadarı, sonra kalanın {y(b)} kadarı, en son da kalanın {y(c)} kadarı satılıyor. Son satışta {x} kg pirinç satıldığına göre başlangıçta çuvalda kaç kilogram pirinç vardı?".replace("Bir çuval pirincin", "Bir depodaki pirincin").replace("çuvalda", "depoda"), T, [x/c, x/(c*(1-b)) if (x/(c*(1-b))).denominator == 1 else T+k.denominator, T-x], f"İlk satıştan sonra {y(1-a)}, ikinciden sonra {y(1-a)} · {y(1-b)} = {y((1-a)*(1-b))} kadarı kalır. Son satış bütünün {y((1-a)*(1-b))} · {y(c)} = {y(k)} kadarıdır. {x} ÷ {y(k)} = {T}.", tek(t for t in range(1, 4000) if (lambda m: (m-m*b)*c)(t-t*a) == x), adim=k.denominator, yaz=lambda z: y(round(z)))
@Z("kesir")
def _(r):
    n, i = R(r, 4, 8), R(r, 1, 7); a = F(R(r, 1, 5), r.choice([2, 3, 4, 6])); b = a+F(R(r, 1, 5), r.choice([2, 3, 4, 6]))
    if i >= n or i*2 == n: return
    st = (b-a)/n; d = a+i*st
    if d.denominator > 48: return
    X = lambda j: 30+240*j/n; ic = cz("M10 60H290")+"".join(cz(f"M{X(j):.1f} 50V70") for j in range(n+1))+yz(X(0), 95, "A")+yz(X(n), 95, "B")+yz(X(i), 38, "K")+f'<circle cx="{X(i):.1f}" cy="60" r="5" fill="currentColor"/>'
    return G(S(r, f"Sayı doğrusunda A ile B noktalarının arası {n} eş parçaya bölünmüştür. A noktası {y(a)}, B noktası {y(b)} sayısına karşılık geldiğine göre K noktasına karşılık gelen sayı kaçtır?", d, [d+st, d-st, a+(n-i)*st, (a+b)/2], f"Bir parça ({y(b)} − {y(a)}) ÷ {n} = {y(st)}. K, A noktasından {i} parça sonradır: {y(a)} + {i} · {y(st)} = {y(d)}.", (a*(n-i)+b*i)/n), svg(300, 105, f"Sayı doğrusu: K, A noktasından sonraki {i}. çizgidedir", ic))
# üslü köklü
@Z("uslu-koklu")
def _(r):
    t, a, b = r.choice([2, 3, 5]), *r.sample([3, 5, 6, 7, 10, 11], 2); z = r.random() < .5
    d = a*b*b if z else a*t*t
    if t in (a, b): return
    if z: return S(r, f"{t}ˣ = {a} ve {t}ʸ = {b} olduğuna göre {t}ˣ⁺²ʸ kaçtır?", d, [a+2*b, 2*a*b, a*a*b, a+b*b], f"{t}ˣ⁺²ʸ = {t}ˣ · ({t}ʸ)² = {a} · {b*b} = {d}.", round(t**(math.log(a, t)+2*math.log(b, t))), adim=b)
    return S(r, f"{t}ˣ = {a} olduğuna göre {t}ˣ⁺² + {t}ˣ kaçtır?", d+a, [d, a+t*t, 2*a+t*t, a*a+a], f"{t}ˣ⁺² = {t*t} · {t}ˣ = {d}. Toplam {d} + {a} = {d+a}.", round(t**(math.log(a, t)+2)+a), adim=a)
@Z("uslu-koklu")
def _(r):
    n = R(r, 2, 10); c = r.choice([i for i in range(2, 60) if n**4 % i == 0]); b = n**4//c
    if b == c or math.isqrt(b)**2 == b or b > 900: return
    return S(r, f"Kenar uzunlukları √{b} cm ve √{c} cm olan dikdörtgen ile bir karenin alanları eşittir. Karenin çevresi kaç santimetredir?", 4*n, [n, 4*n*n, n*n, 2*n], f"Dikdörtgenin alanı √{b*c} = {n*n} cm². Karenin kenarı √{n*n} = {n} cm, çevresi {4*n} cm.", 4*round((math.sqrt(b)*math.sqrt(c))**.5), adim=4)
@Z("uslu-koklu")
def _(r):
    n, kal = R(r, 4, 9), r.choice([F(1, 10), F(1, 5), F(3, 10), F(1, 2)]); d = kal*2**n; k = kal
    for _i in range(n): k += k
    return S(r, f"Kalınlığı {on(kal)} mm olan bir kâğıt art arda {n} kez ikiye katlanıyor. Katlanmış kâğıdın kalınlığı kaç milimetre olur?", d, [kal*2*n, d*2, d/2, kal*n, d-kal], f"Her katlamada kalınlık 2 katına çıkar: {on(kal)} · 2{us(n)} = {on(kal)} · {2**n} = {on(d)}.", k, yaz=on)
# temel
@Z("temel")
def _(r):
    N = r.choice([24, 30, 36, 40, 42, 48, 54, 56, 60, 64, 66, 70, 72, 80, 84, 90, 96, 100, 108, 120]); p = max(i for i in range(1, N) if N % i == 0 and i*i <= N); d = (N+1)-(p+N//p); L = [a+N//a for a in range(1, N+1) if N % a == 0]
    return S(r, f"a ve b pozitif tam sayılar olmak üzere a · b = {N} eşitliği sağlanıyor. a + b toplamının alabileceği en büyük değer ile en küçük değerin farkı kaçtır?", d, [N+1, p+N//p, N-1, d+p], f"Çarpanlar birbirinden uzaklaştıkça toplam büyür: en büyük 1 + {N} = {N+1}, en küçük {p} + {N//p} = {p+N//p}. Fark {N+1} − {p+N//p} = {d}.", max(L)-min(L), adim=2)
@Z("temel")
def _(r):
    k, f = R(r, 1, 7), r.random() < .5; L = [(a, b) for a in range(1, 10) for b in range(1, 10) if a-b == k]
    if f: return S(r, f"AB ve BA iki basamaklı doğal sayılardır. AB − BA = {9*k} koşulunu sağlayan kaç farklı AB sayısı vardır?", 9-k, [k, 9, 10-k], f"AB − BA = 9 · (A − B) olduğundan A − B = {k}. B en az 1, A en çok 9 olduğundan B, 1 ile {9-k} arasında değer alır: {9-k} sayı.", sum(10*a+b-10*b-a == 9*k for a in range(1, 10) for b in range(1, 10)))
    return S(r, f"AB ve BA iki basamaklı doğal sayılardır. AB − BA = {9*k} koşulunu sağlayan en büyük AB sayısının rakamları toplamı kaçtır?", 18-k, [9+k, 9-k, k, 18], f"AB − BA = 9 · (A − B) olduğundan A − B = {k}. En büyük sayı için A = 9, B = {9-k}; rakamlar toplamı {18-k}.", sum(max(L)))
@Z("temel")
def _(r):
    P = [("a + b < 0", 1, lambda a, b: a+b < 0), ("a · b < 0", 1, lambda a, b: a*b < 0), ("a − b > 0", 0, lambda a, b: a-b > 0), ("a² > b²", 1, lambda a, b: a*a > b*b), ("a + 2b > 0", 0, lambda a, b: a+2*b > 0), ("a² · b > 0", 1, lambda a, b: a*a*b > 0), ("b − a > 2b", 1, lambda a, b: b-a > 2*b), ("a + b² > 0", 0, lambda a, b: a+b*b > 0), ("a³ + b³ > 0", 0, lambda a, b: a**3+b**3 > 0)]
    return ucl(r, "a ve b tam sayılar, a < 0 < b ve |a| > |b| olduğuna göre", r.sample(P, 3), [(a, b) for a in range(-12, 0) for b in range(1, 12) if -a > b])
# bölünebilme
@Z("bolunebilme")
def _(r):
    a, b, c = sorted(r.sample([2, 3, 4, 5, 6, 8, 9, 10, 12, 15], 3)); L = math.lcm(a, b, c); d = F(L**3, a*b*c)
    if d > 999 or d < 6: return
    return S(r, f"Ayrıtları {a} cm, {b} cm ve {c} cm olan dikdörtgenler prizması biçimindeki özdeş kutular aynı yönde dizilerek içi dolu bir küp oluşturulacaktır. En az kaç kutu gerekir?", d, [L, L*L//(a*b) if L*L % (a*b) == 0 else L+2, L//a+L//b+L//c, d*2], f"Küpün ayrıtı en az EKOK({a}, {b}, {c}) = {L} cm olmalıdır. Kutu sayısı ({L} ÷ {a}) · ({L} ÷ {b}) · ({L} ÷ {c}) = {d}.", next(F(e**3, a*b*c) for e in range(1, 999) if e % a == e % b == e % c == 0), adim=6)
@Z("bolunebilme")
def _(r):
    a, b, c = sorted(r.sample([3, 4, 5, 6, 8, 9, 10, 12], 3)); L = math.lcm(a, b, c); k = R(r, 1, a-1); m = R(r, 1, 6); N = L*m+k; lo = N//10*10-10*R(r, 0, 2); hi = lo+40
    U = [x for x in range(lo+1, hi) if x % a == x % b == x % c == k]
    if len(U) != 1 or not 60 <= N <= 500 or L < 24: return
    return S(r, f"Bir kamptaki öğrenciler {a} kişilik, {b} kişilik ya da {c} kişilik gruplara ayrıldığında her seferinde {k} öğrenci artıyor. Öğrenci sayısı {lo} ile {hi} arasında olduğuna göre kampta kaç öğrenci vardır?", N, [L*m, N-2*k, N+k, N+a], f"Öğrenci sayısının {k} eksiği {a}, {b} ve {c} ile tam bölünür. EKOK = {L}. Aralığa uyan kat {L*m}, öğrenci sayısı {L*m} + {k} = {N}.", U[0])
@Z("bolunebilme")
def _(r):
    g, p, q = R(r, 2, 15), *r.sample(range(2, 12), 2)
    if math.gcd(p, q) > 1: return
    A, B, e = g*p, g*q, g*p*q
    return S(r, f"En büyük ortak böleni {g}, en küçük ortak katı {e} olan iki doğal sayıdan biri {A} olduğuna göre diğeri kaçtır?", B, [e//g, e-A, q, B+g, A+g], f"İki sayının çarpımı EBOB ile EKOK çarpımına eşittir: {A} · x = {g} · {e}. x = {g*e} ÷ {A} = {B}.", tek(x for x in range(1, e+1) if math.gcd(x, A) == g and math.lcm(x, A) == e), adim=g)
# eşitsizlik
@Z("esitsizlik")
def _(r):
    a, c = R(r, 10, 30)*20, R(r, 10, 30)*20; b, e = R(r, 3, 12), R(r, 3, 12)
    if a <= c or b >= e: return
    s = F(a-c, e-b); d = math.floor(s)+1
    if d > 400: return
    return S(r, f"Araç kiralayan iki firmadan birincisi günlük {a} TL ve kilometre başına {b} TL, ikincisi günlük {c} TL ve kilometre başına {e} TL alıyor. Bir gün için araç kiralayan birinin birinci firmada daha az ödemesi için en az kaç tam kilometre yol gitmesi gerekir?", d, [d-1, F(a+c, e+b) if F(a+c, e+b).denominator == 1 else d+5, a-c, d+1], f"{a} + {b}x < {c} + {e}x olmalıdır. {a-c} < {e-b}x, yani x > {y(s)}. En küçük tam sayı {d}.", next(x for x in range(1, 3000) if a+b*x < c+e*x))
@Z("esitsizlik")
def _(r):
    if r.random() < .5:
        P = [("x² < x", 1, lambda x: x*x < x), ("{1/x} > 1", 1, lambda x: 1/x > 1), ("x³ > x²", 0, lambda x: x**3 > x*x), ("2x < 1", 0, lambda x: 2*x < 1), ("x + 1 < 2", 1, lambda x: x+1 < 2), ("x² + x > 1", 0, lambda x: x*x+x > 1), ("1 − x > 0", 1, lambda x: 1-x > 0)]; g, o = "0 < x < 1", [(F(i, 40),) for i in range(1, 40)]
    else:
        P = [("x² > x", 1, lambda x: x*x > x), ("x³ > x", 1, lambda x: x**3 > x), ("{1/x} > −1", 0, lambda x: 1/x > -1), ("x + 1 < 0", 0, lambda x: x+1 < 0), ("x² < 1", 1, lambda x: x*x < 1), ("2x > −1", 0, lambda x: 2*x > -1), ("x³ < x²", 1, lambda x: x**3 < x*x)]; g, o = "−1 < x < 0", [(F(-i, 40),) for i in range(1, 40)]
    return ucl(r, f"x bir gerçek sayı ve {g} olduğuna göre", r.sample(P, 3), o)
@Z("esitsizlik")
def _(r):
    p, m, L = R(r, -5, 9), R(r, 2, 4), R(r, -12, 0); U = L+R(r, 8, 24)
    if not p: return
    d = math.floor(F(p-L, m))-math.floor(F(p-U, m)); ust, alt = math.floor(F(p-L, m)), math.floor(F(p-U, m))+1
    return S(r, f"{y(L)} ≤ {y(p)} − {m}x < {y(U)} eşitsizliğini sağlayan kaç farklı x tam sayısı vardır?", d, [d+1, d-1, U-L, d+2], f"Her yandan {y(p)} çıkarılıp −{m} ile bölünür, yön değişir: {y(F(p-U, m))} < x ≤ {y(F(p-L, m))}. x en az {y(alt)}, en çok {y(ust)} olur: {d} tam sayı.", sum(L <= p-m*x < U for x in range(-99, 99)))
# küme mantık
@Z("kume-mantik")
def _(r):
    a, b, c, ab, ac, bc = (R(r, 1, 9) for _i in range(6)); u, h = R(r, 1, 5), R(r, 0, 6); A, B, C = a+ab+ac+u, b+ab+bc+u, c+ac+bc+u; t = ab+ac+bc; N = a+b+c+t+u+h; d = a+b+c
    return S(r, f"Bir grupta {A} kişi İngilizce, {B} kişi Almanca, {C} kişi Fransızca biliyor. Bu dillerden yalnız ikisini bilen {t} kişi, üçünü de bilen {u} kişi vardır. Yalnız bir dil bilen kaç kişidir?", d, [A+B+C-t-u, A+B+C-2*t, A+B+C-t-2*u, d+u], f"Toplamda iki dil bilen 2 kez, üç dil bilen 3 kez sayılır: {A+B+C} − 2 · {t} − 3 · {u} = {d}.", A+B+C-2*t-3*u)
@Z("kume-mantik")
def _(r):
    p, q, o = R(r, 2, 12), R(r, 2, 12), R(r, 1, 9); A, B, U = p+o, q+o, p+q+o
    if A == B: return
    return S(r, f"A kümesi {A}, B kümesi {B}, A ∪ B kümesi {U} elemanlıdır. Bu kümelerden yalnız birine ait olan kaç eleman vardır?", p+q, [o, U, A+B-U+p, A+B, p, q], f"s(A ∩ B) = {A} + {B} − {U} = {o}. Yalnız birine ait olanlar {U} − {o} = {p+q}.", (A-(A+B-U))+(B-(A+B-U)))
@Z("kume-mantik")
def _(r):
    on_, (p, q, s) = r.choice([("p ⇒ (q ∨ s)", (True, False, False)), ("(p ∧ q) ⇒ s", (True, True, False)), ("p ∨ (q ⇒ s)", (False, True, False)), ("q ⇒ (p ∨ s)", (False, True, False)), ("(p ∧ s) ⇒ q", (True, False, True)), ("s ∨ (p ⇒ q)", (True, False, False))])
    ist = r.random() < .5; L = r.sample([n for n in ON if "(" not in n], 14); uy = [n for n in L if bool(ON[n](p, q, s)) == ist]; de = [n for n in L if bool(ON[n](p, q, s)) != ist]
    if not uy or len(de) < 4: return
    f = {"p ⇒ (q ∨ s)": lambda p, q, s: not p or q or s, "(p ∧ q) ⇒ s": lambda p, q, s: not (p and q) or s, "p ∨ (q ⇒ s)": lambda p, q, s: p or not q or s, "q ⇒ (p ∨ s)": lambda p, q, s: not q or p or s, "(p ∧ s) ⇒ q": lambda p, q, s: not (p and s) or q, "s ∨ (p ⇒ q)": lambda p, q, s: s or not p or q}[on_]
    v = tek(x for x in I.product((True, False), repeat=3) if not f(*x)); D = {True: "doğru", False: "yanlış"}; d = uy[0]
    return S(r, f"{on_} önermesi yanlış olduğuna göre aşağıdaki önermelerden hangisi {'doğrudur' if ist else 'yanlıştır'}?", d, de[:4], f"Önermenin yanlış olabilmesi için p {D[p]}, q {D[q]}, s {D[s]} olmalıdır. Bu değerlerle {d} {D[ist]}, ötekiler {D[not ist]} çıkar.", tek(n for n in [d]+de[:4] if bool(mantik_deger(n, dict(zip("pqs", v)))) == ist))
# fonksiyon
@Z("fonksiyon")
def _(r):
    Y = [R(r, 0, 6) for _i in range(7)]; a = R(r, 0, 6); t = r.random() < .6; b = R(r, 0, 6)
    if any(abs(p-q) > 3 for p, q in zip(Y, Y[1:])) or len(set(Y)) < 4 or Y[a] == a or a == b: return
    X = lambda x: 35+36*x; V = lambda v: 245-36*v; ic = "".join(cz(f"M{X(i)} {V(0)}V{V(6)}M{X(0)} {V(i)}H{X(6)}", INCE) for i in range(7))+cz(f"M{X(0)} {V(6)-12}V{V(0)}H{X(6)+14}")+cz("M"+"L".join(f"{X(i)} {V(v)}" for i, v in enumerate(Y)), ' stroke-width="4"')+"".join(f'<circle cx="{X(i)}" cy="{V(v)}" r="4" fill="currentColor"/>' for i, v in enumerate(Y))+"".join(yz(X(i), V(0)+19, i, 13)+(yz(X(0)-12, V(i)+5, i, 13) if i else "") for i in range(7))
    d = Y[Y[a]] if t else 2*Y[a]+Y[b]; s = f"(f∘f)({a})" if t else f"2 · f({a}) + f({b})"
    g = svg(280, 272, "f fonksiyonunun grafiği şu noktalardan geçer: "+", ".join(f"({i}; {v})" for i, v in enumerate(Y)), ic)
    return G(S(r, f"Aşağıda f fonksiyonunun grafiği verilmiştir. Buna göre {s} kaçtır?", d, [Y[a], Y[a]**2, Y[b], a] if t else [Y[a]+Y[b], 2*(Y[a]+Y[b]), Y[a]+2*Y[b]], f"Grafikten f({a}) = {Y[a]} okunur. "+(f"f({Y[a]}) = {d} olduğundan cevap {d}." if t else f"f({b}) = {Y[b]}. 2 · {Y[a]} + {Y[b]} = {d}."), next(v for i, v in enumerate(Y) if i == dict(enumerate(Y))[a]) if t else Y[a]+Y[b]+Y[a], ust=9 if t else 10**9), g)
@Z("fonksiyon")
def _(r):
    a, b, k = R(r, 2, 6), R(r, -6, 6), R(r, 1, 6)
    if not b: return
    d = a*k+b
    return S(r, f"f(x) = ax + b fonksiyonunda a pozitif bir sayıdır. (f∘f)(x) = {dogr(a*a, a*b+b)} olduğuna göre f({k}) kaçtır?", d, [a*a*k+a*b+b, a*k-b, d+a, a*k+a*b+b], f"(f∘f)(x) = a²x + ab + b. a² = {a*a} ise a = {a}; {a+1}b = {y(a*b+b)} ise b = {y(b)}. f({k}) = {a} · {k} {isr(b)} = {y(d)}.", tek(p*k+q for p in range(1, 20) for q in range(-50, 50) if p*p == a*a and p*q+q == a*b+b), eksi=True)
@Z("fonksiyon")
def _(r):
    t, v2 = R(r, 2, 8), R(r, 1, 3); v1 = v2+R(r, 1, 3); kal = R(r, 2, 9); h1, h2 = kal+v1*t, kal+v2*t
    return S(r, f"Boyları {h1} cm ve {h2} cm olan iki mum aynı anda yakılıyor. Birincinin boyu saatte {v1} cm, ikincinin boyu saatte {v2} cm kısalıyor. Kaç saat sonra mumların boyları eşit olur?", t, [h1-h2, kal, v1+v2], f"{h1} − {v1} · t = {h2} − {v2} · t olmalıdır. Başta {h1-h2} cm olan fark saatte {v1-v2} cm azalır: {h1-h2} ÷ {v1-v2} = {t}. Bu anda iki mum da {kal} cm’dir.", tek(s for s in range(1, 99) if h1-v1*s == h2-v2*s and h1-v1*s > 0))
# problem
@Z("problem")
def _(r):
    a, b, c = R(r, 3, 24), R(r, 3, 24), R(r, 4, 40); h = F(1, a)+F(1, b)-F(1, c)
    if a >= b or h <= 0 or h.numerator != 1 or h.denominator > 40 or c in (a, b): return
    d = h.denominator
    return S(r, f"Boş bir havuzu A musluğu tek başına {a} saatte, B musluğu tek başına {b} saatte dolduruyor. Dipteki C musluğu dolu havuzu tek başına {c} saatte boşaltıyor. Havuz boşken üç musluk birlikte açılırsa havuz kaç saatte dolar?", d, [a+b-c, (a+b)//2, abs(c-a), F(a*b, a+b) if F(a*b, a+b).denominator == 1 else d+2], f"Bir saatte havuzun {{1/{a}}} + {{1/{b}}} − {{1/{c}}} = {y(h)} kadarı dolar. Tamamı {d} saatte dolar.", tek(t for t in range(1, 200) if t*(b*c+a*c-a*b) == a*b*c))
@Z("problem")
def _(r):
    a, b = R(r, 6, 30), R(r, 6, 40); t = R(r, 2, 9); d = b*(1-F(t, a)-F(t, b))
    if a == b or d.denominator > 1 or d < 2: return
    return S(r, f"Bir işi Arda tek başına {a} günde, Beren tek başına {b} günde bitiriyor. İkisi birlikte {t} gün çalıştıktan sonra Arda ayrılıyor. Kalan işi Beren tek başına kaç günde bitirir?", d, [b-t, d+t, a-t, F(d*a, b) if F(d*a, b).denominator == 1 else d+3], f"{t} günde işin {t} · ({{1/{a}}} + {{1/{b}}}) = {y(F(t, a)+F(t, b))} kadarı biter, {y(d/b)} kadarı kalır. Beren bunu {b} · {y(d/b)} = {d} günde bitirir.", tek(g for g in range(1, 99) if F(t, a)+F(t+g, b) == 1))
@Z("problem")
def _(r):
    k1, k2, t = R(r, 3, 7), R(r, 2, 4), R(r, 2, 18); x = F(t*(k2-1), k1-k2) if k1 > k2 else F(1, 2)
    if x.denominator > 1 or not 2 <= x <= 20 or k1*x > 80: return
    return S(r, f"Bugün bir babanın yaşı oğlunun yaşının {k1} katıdır. {t} yıl sonra babanın yaşı oğlunun yaşının {k2} katı olacaktır. Bugün ikisinin yaşları toplamı kaçtır?", (k1+1)*x, [k1*x, (k1+1)*x+2*t, (k1+1)*x+t, (k2+1)*x], f"Oğul x yaşında olsun: {k1}x + {t} = {k2} · (x + {t}) ise x = {x}. Yaşlar {x} ve {k1*x}, toplamı {(k1+1)*x}.", tek(s+b for s in range(1, 60) for b in range(1, 120) if b == k1*s and b+t == k2*(s+t)), adim=k1+1) if 18 <= (k1-1)*x <= 50 else None
@Z("problem")
def _(r):
    a, b, c = (R(r, 2, 16)*5 for _i in "abc"); P, Q, W = a+b, b+c, a+c; d = a+b+c
    if len({a, b, c}) < 3: return
    return G(S(r, "Tabloda bir kırtasiyedeki üç paketin içindekiler ve fiyatları verilmiştir. Ürünlerin tek tek fiyatları her pakette aynı olduğuna göre bir kalem, bir silgi ve bir defter birlikte kaç TL’dir?", d, [P+Q+W, F(P+Q+W, 3) if (P+Q+W) % 3 == 0 else d+10, P, W], f"Üç paket toplanınca her üründen ikişer tane olur: {P} + {Q} + {W} = {2*d}. Birer tanesi {2*d} ÷ 2 = {d} TL.", tek(p+q+s for p in range(5, P, 5) for q in [P-p] for s in [Q-q] if s > 0 and p+s == W), adim=5), tablo(f"Paketler: 1. paket 1 kalem 1 silgi {P} TL, 2. paket 1 silgi 1 defter {Q} TL, 3. paket 1 kalem 1 defter {W} TL", ["Paket", "Kalem", "Silgi", "Defter", "Fiyat"], [[1, 1, 1, "–", f"{P} TL"], [2, "–", 1, 1, f"{Q} TL"], [3, 1, "–", 1, f"{W} TL"]]))
@Z("problem")
def _(r):
    c = R(r, 1, 6); a, b = R(r, c+2, 20), R(r, c+2, 20); d = a+b-c-2
    return S(r, f"Bir kuyrukta Ece baştan {a}. sırada, Mert sondan {b}. sıradadır. İkisinin arasında {c} kişi olduğuna göre kuyrukta en az kaç kişi vardır?", d, [a+b+c, a+b-1, a+b, a+b-c], f"En az kişi, Mert Ece’nin önündeyken olur. O zaman Mert baştan {a} − {c} − 1 = {a-c-1}. sıradadır. Toplam {a-c-1} + {b} − 1 = {d}.", min(n for n in range(max(a, b), 99) if abs((n+1-b)-a)-1 == c))
@Z("problem")
def _(r):
    m, n, p = r.choice([3, 4, 5]), R(r, 7, 29), R(r, 4, 30)*10; d = (n-n//m)*p
    if n % m == 0: return
    return S(r, f"Bir mağaza aynı fiyattaki tişörtlerde “{m} al, {m-1} öde” kampanyası yapıyor. Tanesi {p} TL olan tişörtten {n} tane alan biri bu kampanyayla en az kaç TL öder?", d, [n*p, (n-n//m-1)*p, (n-n//m+1)*p, F(n*p*(m-1), m) if F(n*p*(m-1), m).denominator == 1 else d+2*p], f"{n} tişörtte {n//m} tam grup vardır, her grupta 1 tişört bedava olur. {n} − {n//m} = {n-n//m} tişört ödenir: {n-n//m} · {p} = {d}.", p*sum(1 for i in range(1, n+1) if i % m), adim=p)
@Z("problem")
def _(r):
    a, f, n = R(r, 2, 15), R(r, 2, 6), R(r, 6, 20); son = a+f*(n-1); d = F(n*(a+son), 2)
    return S(r, f"Kumbarasına ilk gün {a} TL atan Defne, sonraki her gün bir önceki günden {f} TL fazla para atıyor. {n} günün sonunda kumbarada kaç TL birikir?", d, [n*son, d-son, d+son+f, n*a+f*n], f"Son gün {a} + {n-1} · {f} = {son} TL atar. Toplam {n} · ({a} + {son}) ÷ 2 = {d}.", sum(a+f*i for i in range(n)), adim=n)
# oran
@Z("oran")
def _(r):
    a, b, n = R(r, 4, 20)*3, R(r, 4, 20)*3, R(r, 4, 30)
    if a == b or a*n % b: return
    return S(r, f"Birbirine geçmiş iki dişli çarktan birinde {a}, diğerinde {b} diş vardır. {a} dişli çark {n} tam tur attığında {b} dişli çark kaç tur atar?", a*n//b, [F(b*n, a) if b*n % a == 0 else n, n, abs(a-b), a*n//b+2], f"İki çarktan geçen diş sayısı eşittir: {a} · {n} = {b} · x, x = {a*n//b}.", tek(t for t in range(1, 999) if t*b == n*a))
@Z("oran")
def _(r):
    p, q, s, t = (R(r, 2, 7) for _i in "pqst")
    if math.gcd(p, q) > 1 or math.gcd(s, t) > 1 or q == s: return
    L = math.lcm(q, s); A, B, C = p*L//q, L, t*L//s; k = R(r, 2, 9)
    if A+B+C > 110: return
    return S(r, f"{{a/b}} = {{{p}/{q}}} ve {{b/c}} = {{{s}/{t}}} olmak üzere a + b + c = {(A+B+C)*k} olduğuna göre c kaçtır?", C*k, [A*k, B*k, k, t*k], f"b sayısı {q} ile {s} için ortak kat olan {L} yapılır: a : b : c = {A} : {B} : {C}. Bir pay {(A+B+C)*k} ÷ {A+B+C} = {k}, c = {C} · {k} = {C*k}.", tek(c for c in range(1, 1200) if F(c*s, t)*F(p, q)+F(c*s, t)+c == (A+B+C)*k), adim=k)
@Z("oran")
def _(r):
    ki = r.choice([4, 6]); M = [("Un", R(r, 4, 12)*50), ("Süt", R(r, 2, 8)*50), ("Şeker", R(r, 1, 5)*50)]; kat = [F(R(r, 2, 14), 2) for _i in M]; V = [m*k for (_a, m), k in zip(M, kat)]; d = ki*min(kat)
    if len(set(kat)) < 3 or any(v.denominator > 1 for v in V): return
    i = kat.index(min(kat))
    return G(S(r, f"Tabloda {ki} kişilik bir kek tarifi için gereken malzemeler ile evdeki miktarlar verilmiştir. Evdeki malzemelerle tarif bozulmadan en çok kaç kişilik kek yapılabilir?", d, [ki*max(kat), ki*sorted(kat)[1], d+ki, min(kat) if min(kat).denominator == 1 else d-1], f"Evdeki miktar ÷ gereken miktar her malzeme için bulunur: {'; '.join(f'{v} ÷ {m} = {y(k)}' for (_a, m), v, k in zip(M, V, kat))}. En küçük oran belirler: {ki} · {y(kat[i])} = {d}.", max(n for n in range(1, 99) if all(F(m*n, ki) <= v for (_a, m), v in zip(M, V)))), tablo(f"{ki} kişilik gereken ve evdeki miktarlar: "+", ".join(f"{a} {m} g gerekir {v} g var" for (a, m), v in zip(M, V)), ["Malzeme", "Gereken", "Evdeki"], [[a, f"{m} g", f"{v} g"] for (a, m), v in zip(M, V)]))
# yüzde
@Z("yuzde")
def _(r):
    a, b = r.choice([10, 20, 30, 40, 50, 60]), r.choice([5, 10, 20, 25, 30, 40, 50]); d = 100-F((100-a)*(100-b), 100)
    if d.denominator > 1: return
    return S(r, f"Bir mağaza etiket fiyatına %{a} indirim yapıyor. Kasada, indirimli fiyat üzerinden ayrıca %{b} indirim uygulanıyor. Müşteri etiket fiyatına göre toplam yüzde kaç indirim almış olur?", d, [a+b, 100-d, F(a*b, 100), F(a+b, 2)], f"Etiket 100 TL olsun. İlk indirimden sonra {100-a} TL, ikincisinden sonra {y((100-a)*F(100-b, 100))} TL ödenir. Toplam indirim %{d}.", a+F((100-a)*b, 100), yaz=lambda v: y(round(v)))
@Z("yuzde")
def _(r):
    a, b, M = r.choice([20, 25, 30, 40, 50, 60, 80]), r.choice([10, 15, 20, 25, 30]), R(r, 2, 40)*25; o = F((100+a)*(100-b), 10000)-1; x = M*o
    if o <= 0 or x.denominator > 1: return
    return S(r, f"Bir satıcı bir ürüne maliyetinin %{a} fazlası olan bir etiket fiyatı koyuyor. Ürünü etiket fiyatı üzerinden %{b} indirimle satınca {x} TL kâr ediyor. Ürünün maliyeti kaç TL’dir?", M, [x*F(100, a-b) if a > b and (x*F(100, a-b)).denominator == 1 else M+50, M+x, M*F(100+a, 100) if (M*F(100+a, 100)).denominator == 1 else M-25], f"Maliyet 100 birim olsun. Etiket {100+a}, satış {100+a} · {y(F(100-b, 100))} = {y(100+100*o)} birimdir. Kâr {y(100*o)} birim = {x} TL olduğundan 100 birim {M} TL’dir.", tek(m for m in range(1, 3000) if F(m*(100+a)*(100-b), 10000)-m == x), adim=25)
@Z("yuzde")
def _(r):
    V = [R(r, 4, 30)*10 for _i in range(5)]; i = R(r, 0, 3); p = F(100*(V[i+1]-V[i]), V[i])
    if p <= 0 or p.denominator > 1 or p > 150: return
    Yl = [2021+j for j in range(5)]
    return G(S(r, f"Grafikte bir köyde yıllara göre üretilen zeytinyağı miktarı ton olarak verilmiştir. Üretim {Yl[i]} yılından {Yl[i+1]} yılına yüzde kaç artmıştır?", p, [V[i+1]-V[i], F(100*(V[i+1]-V[i]), V[i+1]) if F(100*(V[i+1]-V[i]), V[i+1]).denominator == 1 else p+5, 100+p], f"Artış {V[i+1]} − {V[i]} = {V[i+1]-V[i]} ton. Başlangıca oranı {V[i+1]-V[i]} ÷ {V[i]} = {y(p/100)}, yani %{p}.", tek(q for q in range(1, 300) if V[i]*(100+q) == 100*V[i+1]), adim=5), sutun("Yıllara göre üretim", list(zip(Yl, V)), "ton"))
# hareket
@Z("hareket")
def _(r):
    t1, m, t2 = R(r, 1, 3), R(r, 1, 2), R(r, 1, 3); v1, v2 = R(r, 4, 11)*10, R(r, 4, 11)*10; T = t1+m+t2; yol = v1*t1+v2*t2; d = F(yol, T)
    if d.denominator > 1 or v1 == v2: return
    X = lambda t: 50+230*t/T; V = lambda s: 170-140*s/yol; p = [(0, 0), (t1, v1*t1), (t1+m, v1*t1), (T, yol)]
    ic = cz(f"M50 20V170H295")+cz("M"+"L".join(f"{X(a):.1f} {V(b):.1f}" for a, b in p), ' stroke-width="4"')+"".join(cz(f"M50 {V(b):.1f}H{X(a):.1f}V170", INCE+' stroke-dasharray="5 4"')+yz(X(a), 190, a, 13) for a, b in p[1:])+yz(44, V(v1*t1)+5, v1*t1, 13, "end")+yz(44, V(yol)+5, yol, 13, "end")+yz(290, 208, "Zaman (saat)", 13, "end")+yz(50, 12, "Yol (km)", 13)
    return G(S(r, "Grafikte bir aracın aldığı yolun zamana göre değişimi verilmiştir. Aracın bütün yolculuktaki ortalama hızı saatte kaç kilometredir?", d, [F(v1+v2, 2) if (v1+v2) % 2 == 0 else v1, F(yol, t1+t2) if yol % (t1+t2) == 0 else v2, v1, v2], f"Araç {T} saatte toplam {yol} km yol almıştır; durduğu süre de zamana katılır. {yol} ÷ {T} = {d}.", tek(h for h in range(1, 200) if h*T == yol), adim=5), svg(300, 215, "Yol zaman grafiği: "+", ".join(f"{a}. saatte {b} km" for a, b in p), ic))
@Z("hareket")
def _(r):
    v1, v2, T = R(r, 4, 12)*10, R(r, 4, 12)*10, R(r, 2, 6); t = F(v2*T, v1)
    if v1 <= v2 or t.denominator > 1: return
    d = (v1+v2)*T
    return S(r, f"A ve B kentlerinden aynı anda birbirine doğru yola çıkan iki aracın hızları saatte {v1} km ve {v2} km’dir. A kentinden çıkan ve hızı {v1} km olan araç, karşılaştıktan {t} saat sonra B kentine varıyor. İki kent arası kaç kilometredir?", d, [(v1+v2)*t, v1*T, v2*T, v1*t], f"Karşılaşmadan sonra birinci araç {v1} · {t} = {v1*t} km gider. Bu yolu ikinci araç karşılaşana dek {v1*t} ÷ {v2} = {T} saatte almıştır. Uzaklık ({v1} + {v2}) · {T} = {d}.", tek(D for D in range(10, 2000, 10) if F(D, v1)-F(D, v1+v2) == t), adim=v1+v2)
@Z("hareket")
def _(r):
    a, b, t = R(r, 3, 9), R(r, 2, 8), R(r, 4, 20)*10; L = (a-b)*t; z = r.random() < .5
    if a <= b or not 200 <= L <= 1000: return
    if z and L % (a+b) == 0: return S(r, f"Çevresi {L} m olan dairesel bir pistte aynı noktadan, aynı anda zıt yönde koşmaya başlayan iki sporcunun hızları saniyede {a} m ve {b} m’dir. İlk kez kaç saniye sonra karşılaşırlar?", L//(a+b), [t, F(L, a) if L % a == 0 else t+5, F(L, b) if L % b == 0 else t+10], f"Zıt yönde aradaki yol saniyede {a} + {b} = {a+b} m kapanır. {L} ÷ {a+b} = {L//(a+b)}.", next(s for s in range(1, 999) if (a*s+b*s) % L == 0), adim=5)
    return S(r, f"Çevresi {L} m olan dairesel bir pistte aynı noktadan, aynı anda aynı yönde koşmaya başlayan iki sporcunun hızları saniyede {a} m ve {b} m’dir. Hızlı olan, diğerine ilk kez kaç saniye sonra yetişir?", t, [F(L, a+b) if L % (a+b) == 0 else t+20, F(L, a) if L % a == 0 else t-10, L], f"Hızlı sporcu bir tur fark atmalıdır. Fark saniyede {a} − {b} = {a-b} m açılır: {L} ÷ {a-b} = {t}.", next(s for s in range(1, 2000) if (a*s-b*s) % L == 0), adim=10)
# tekrar
@Z("tekrar")
def _(r):
    n, kare = R(r, 12, 90), r.random() < .5; ic = ""; x0 = 12
    for j in (1, 2, 3):
        if kare:
            ic += "".join(cz(f"M{x0+28*i} 30h28v28h-28z") for i in range(j)); w = 28*j
        else:
            P = [(x0+16*i, 58 if i % 2 == 0 else 30) for i in range(j+2)]; ic += cz("M"+"L".join(f"{a} {b}" for a, b in P)+"M"+"L".join(f"{a} {b}" for a, b in P[::2])+("M"+"L".join(f"{a} {b}" for a, b in P[1::2]) if j > 1 else "")); w = 16*(j+1)
        ic += yz(x0+w/2, 84, f"{j}. adım", 13); x0 += w+30
    b = 3 if kare else 2; d = b*n+1; ters = r.random() < .5
    g = svg(x0, 92, f"Eş çubuklarla yan yana {'kareler' if kare else 'üçgenler'}: 1. adımda {b+1}, 2. adımda {2*b+1}, 3. adımda {3*b+1} çubuk", ic)
    c = f"İlk adımda {b+1} çubuk vardır, her yeni adım {b} çubuk ekler. n. adımda {b}n + 1 çubuk olur. "
    if ters: return G(S(r, f"Eş çubuklar yan yana getirilerek şekildeki örüntü oluşturuluyor. Kaçıncı adımda {d} çubuk kullanılır?", n, [F(d, b+1) if d % (b+1) == 0 else n+2, n+1, n-1], c+f"{b}n + 1 = {d} ise n = {n}.", next(i for i in range(1, 200) if (b+1)+b*(i-1) == d)), g)
    return G(S(r, f"Eş çubuklar yan yana getirilerek şekildeki örüntü oluşturuluyor. {n}. adımda kaç çubuk kullanılır?", d, [(b+1)*n, b*n, d+b, b*n-1], c+f"{b} · {n} + 1 = {d}.", (b+1)+sum(b for _i in range(n-1))), g)
@Z("tekrar")
def _(r):
    a, b = r.sample([4, 5, 6, 8, 9, 10, 12, 15], 2); g, t = R(r, 0, 6), R(r, 1, 3); L = math.lcm(a, b)*t; k = L % 7
    if not k or math.lcm(a, b) in (a, b): return
    j = g; u = s = 0
    while u < t:
        s += 1; j = (j+1) % 7; u += s % a == 0 and s % b == 0
    return S(r, f"Bir hastanede Deniz {a} günde bir, Umut {b} günde bir nöbet tutuyor. İkisi {GUN[g]} günü birlikte nöbet tuttuktan sonra {['ilk', 'ikinci', 'üçüncü'][t-1]} kez hangi gün yeniden birlikte nöbet tutarlar?", GUN[(g+k) % 7], GUN, f"EKOK({a}, {b}) = {math.lcm(a, b)} günde bir birlikte nöbet tutarlar. {L} = 7 · {L//7} + {k}. {GUN[g].capitalize()} gününden {k} gün sonrası {GUN[(g+k) % 7]}.", GUN[j])
@Z("tekrar")
def _(r):
    n = R(r, 30, 250); m = next(i for i in range(1, 99) if i*(i+1)//2 >= n); k = [i for i in range(1, 40) for _i in range(i)][n-1]; o = (m-1)*m//2
    return S(r, f"1, 2, 2, 3, 3, 3, 4, 4, 4, 4, … dizisinde her sayma sayısı kendi değeri kadar yazılıyor. Bu dizinin {n}. terimi kaçtır?", m, [m-1, m+1, m+2], f"1 sayısından {m-1} sayısına kadar yazılan terimler {m-1} · {m} ÷ 2 = {o} tanedir. {m} sayısı {o+1}. terimden {o+m}. terime kadar sürer, {n}. terim {m}.", k)
# istatistik
@Z("istatistik")
def _(r):
    V = [R(r, 4, 30) for _i in range(5)]; M = R(r, 8, 30); d = 6*M-sum(V)
    if not 1 <= d <= 60 or len(set(V)) < 4: return
    return G(S(r, f"Grafikte bir kitapçının beş günde sattığı kitap sayıları verilmiştir. Altı günün ortalamasının {M} olması için cumartesi günü kaç kitap satılmalıdır?", d, [M, 5*M-sum(V), abs(M-F(sum(V), 5)) if sum(V) % 5 == 0 else d+2, d+6], f"Beş günün toplamı {' + '.join(map(str, V))} = {sum(V)}. Altı günde 6 · {M} = {6*M} kitap gerekir. {6*M} − {sum(V)} = {d}.", tek(x for x in range(300) if F(sum(V)+x, 6) == M)), sutun("Satılan kitap sayısı", list(zip(["Pzt", "Sal", "Çar", "Per", "Cum"], V)), "kitap"))
@Z("istatistik")
def _(r):
    m, o = R(r, 4, 12), R(r, 6, 16); d = 5*o-(1+2+m+m+1)
    if d <= m+1 or m < 3: return
    k = max(5*o-a-b-m-c for a in range(1, m) for b in range(a+1, m) for c in range(m+1, 5*o) if 5*o-a-b-m-c > c)
    return S(r, f"Birbirinden farklı beş pozitif tam sayının medyanı {m}, aritmetik ortalaması {o}’dir. Bu sayıların en büyüğü en çok kaç olabilir?".replace(f"{o}’dir", f"{o} olarak veriliyor"), d, [5*o-5*m if 5*o > 5*m else d-2, d+1, d-1, 5*o-(1+2+m)], f"Toplam 5 · {o} = {5*o}. En büyüğün çok olması için ötekiler en küçük seçilir: 1, 2, {m} ve {m+1}. {5*o} − {1+2+m+m+1} = {d}.", k)
@Z("istatistik")
def _(r):
    n, a = R(r, 8, 30), R(r, 50, 85); x, z = R(r, 30, 99), R(r, 30, 99); d = a+F(x-z, n)
    if d.denominator > 1 or x == z: return
    return S(r, f"{n} kişilik bir sınıfın not ortalaması {a} olarak hesaplanıyor. Sonra, {x} olan bir notun yanlışlıkla {z} yazıldığı anlaşılıyor. Doğru ortalama kaçtır?", d, [a-F(x-z, n), a, a+abs(x-z), d+1], f"Hatalı toplam {n} · {a} = {n*a}. Doğru toplam {n*a} − {z} + {x} = {n*a-z+x}. Ortalama {n*a-z+x} ÷ {n} = {d}.", F(n*a-z+x, n))
# olasılık
@Z("olasilik")
def _(r):
    n, y_ = R(r, 4, 6), r.random() < .5; ad = ["Ali", "Banu", "Can", "Defne", "Efe", "Figen"][:n]; yan = 2*math.factorial(n-1); d = yan if y_ else math.factorial(n)-yan; p, q = r.sample(ad, 2)
    k = sum((abs(s.index(p)-s.index(q)) == 1) == y_ for s in I.permutations(ad)); NE = {"Ali": "Ali", "Banu": "Banu", "Can": "Can", "Defne": "Defne", "Efe": "Efe", "Figen": "Figen"}
    return S(r, f"{', '.join(ad[:-1])} ve {ad[-1]} düz bir sıraya yan yana oturacaktır. {p} ile {q} {'yan yana olacak' if y_ else 'yan yana olmayacak'} biçimde kaç farklı oturma düzeni vardır?", d, [math.factorial(n), math.factorial(n-1), yan, math.factorial(n)-math.factorial(n-1)], f"{p} ile {q} tek kişi sayılırsa {n-1}! = {math.factorial(n-1)} sıralama, kendi aralarında 2 sıralama vardır: {yan}."+("" if y_ else f" Bütün düzenler {n}! = {math.factorial(n)}. {math.factorial(n)} − {yan} = {d}."), k, adim=12)
@Z("olasilik")
def _(r):
    a, b, k = R(r, 2, 6), R(r, 2, 6), R(r, 2, 4); n = a+b
    if b < k or a < 2: return
    d = math.comb(n, k)-math.comb(b, k)
    return S(r, f"{a} kadın ve {b} erkek arasından {k} kişilik bir kurul seçilecektir. Kurulda en az bir kadın olacak biçimde kaç farklı seçim yapılabilir?", d, [math.comb(n, k), math.comb(b, k), a*math.comb(n-1, k-1), math.comb(a, k) or d+3, a*math.comb(b, k-1)], f"Bütün seçimler {math.comb(n, k)}, hiç kadın olmayan seçimler {math.comb(b, k)} tanedir. {math.comb(n, k)} − {math.comb(b, k)} = {d}.", sum("K" in s for s in I.combinations("K"*a+"E"*b, k)), adim=5)
@Z("olasilik")
def _(r):
    m, n = R(r, 3, 5), R(r, 2, 4); i, j = R(r, 1, m-1), R(r, 1, n-1); d = math.comb(i+j, i)*math.comb(m-i+n-j, m-i); U = 44
    def yol(x0, y0, x1, y1): return 1 if (x0, y0) == (x1, y1) else (yol(x0+1, y0, x1, y1) if x0 < x1 else 0)+(yol(x0, y0+1, x1, y1) if y0 < y1 else 0)
    X = lambda x: 30+U*x; V = lambda v: 30+U*(n-v); ic = "".join(cz(f"M{X(x)} {V(0)}V{V(n)}") for x in range(m+1))+"".join(cz(f"M{X(0)} {V(v)}H{X(m)}") for v in range(n+1))+"".join(f'<circle cx="{X(a)}" cy="{V(b)}" r="6" fill="currentColor"/>' for a, b in ((0, 0), (i, j), (m, n)))+yz(14, V(0)+18, "A")+yz(X(m)+15, V(n)-8, "B")+yz(X(i)+14, V(j)-8, "K")
    return G(S(r, "Şekildeki çizgiler bir mahallenin sokaklarıdır. A noktasından B noktasına yalnız sağa ve yukarı giderek, K noktasına uğramak koşuluyla kaç farklı yoldan gidilebilir?", d, [math.comb(m+n, m), math.comb(i+j, i)+math.comb(m-i+n-j, m-i), m*n, math.comb(m+n, m)-d], f"A ile K arası {i} sağ, {j} yukarı adımdır: {math.comb(i+j, i)} yol. K ile B arası {m-i} sağ, {n-j} yukarı adımdır: {math.comb(m-i+n-j, m-i)} yol. Çarpım {d}.", yol(0, 0, i, j)*yol(i, j, m, n), adim=2), svg(X(m)+34, V(0)+26, f"Izgara: K, A noktasının {i} birim sağında ve {j} birim yukarısında; B, K noktasının {m-i} birim sağında ve {n-j} birim yukarısında", ic))
# üçgen
@Z("ucgen")
def _(r):
    a, b = R(r, 20, 70), R(r, 20, 70); d = a+b
    if d > 130 or a == b: return
    ra, rb = math.radians(a), math.radians(b); mx, my = 60, 40+100; ax, ay = mx+100/math.tan(ra), 40; bx, by = mx+80/math.tan(rb), my+80; w = max(ax, bx)
    sx = 20
    def ac(px, py, aci, yon): h = math.radians(aci/2); u = max(36, 15/math.sin(h)); return px-u*math.cos(h), py+yon*u*math.sin(h)+5  # küçük açıda yazı çizgiye değmesin
    g = svg(round(w+110), 250, f"Paralel d1 ve d2 doğruları arasında K köşeli kırık çizgi: A köşesindeki açı {a} derece, B köşesindeki açı {b} derece", cz(f"M{sx} 40H{w+90:.0f}M{sx} {by:.0f}H{w+90:.0f}")+cz(f"M{ax:.1f} 40L{mx} {my}L{bx:.1f} {by}", ' stroke-width="4"')+yz(*ac(ax, 40, a, 1), f"{a}°", 14)+yz(*ac(bx, by, b, -1), f"{b}°", 14)+yz(mx+24, my+5, "x")+yz(mx-16, my+5, "K")+yz(ax, 30, "A")+yz(bx, by+20, "B")+yz(w+98, 34, "d₁", 14)+yz(w+98, by-6, "d₂", 14))
    return G(S(r, f"Şekilde d₁ ve d₂ doğruları paraleldir. A köşesindeki açı {a}°, B köşesindeki açı {b}° olduğuna göre K köşesindeki x açısı kaç derecedir?", d, [180-d, 180-a, 180-b, 360-d, abs(a-b), 90], f"K noktasından bu doğrulara bir paralel çizilir. x açısı ters açılar olan {a}° ve {b}° parçalarına ayrılır: {a} + {b} = {d}.", round(math.degrees(math.atan2(100, ax-mx)+math.atan2(80, bx-mx))), adim=5, ust=359), g)
@Z("ucgen")
def _(r):
    a = R(r, 10, 29)*2; C = (180-a)//2; d = C-a
    if d < 4: return
    h = 150; t = h*math.tan(math.radians(a/2)); cx = 150; B, Cc, A = (cx-t, 175), (cx+t, 175), (cx, 25); bc = 2*t; cd = 2*bc*math.cos(math.radians(C)); bo = math.hypot(t, h); D = (Cc[0]+(A[0]-Cc[0])*cd/bo, Cc[1]+(A[1]-Cc[1])*cd/bo)
    k = round(math.degrees(math.atan2(B[1]-A[1], A[0]-B[0])-math.atan2(B[1]-D[1], D[0]-B[0])))
    g = svg(300, 200, f"ABC üçgeni: AB ile AC eşit, D noktası AC üzerinde, BD ile BC eşit, A açısı {a} derece", cz(f"M{A[0]} {A[1]}L{B[0]:.1f} {B[1]}H{Cc[0]:.1f}Z")+cz(f"M{B[0]:.1f} {B[1]}L{D[0]:.1f} {D[1]:.1f}")+yz(A[0], 18, "A")+yz(B[0]-14, 184, "B")+yz(Cc[0]+14, 184, "C")+yz(D[0]+15, D[1]+2, "D"))
    return G(S(r, f"ABC üçgeninde |AB| = |AC| ve D noktası AC kenarı üzerindedir. |BD| = |BC| ve A açısı {a}° olduğuna göre ABD açısı kaç derecedir?", d, [a, C, 180-2*a, 90-a], f"B = C = (180 − {a}) ÷ 2 = {C}°. BDC üçgeni ikizkenar olduğundan DBC açısı 180 − 2 · {C} = {a}°. ABD açısı {C} − {a} = {d}°.", k, adim=4, ust=179), g)
@Z("ucgen")
def _(r):
    b, c, p = R(r, 4, 20), R(r, 4, 20), R(r, 2, 15); q = F(p*c, b)
    if b == c or q.denominator > 1 or p+q >= b+c or abs(b-c) >= p+q: return
    return S(r, f"ABC üçgeninde A açısının iç açıortayı BC kenarını D noktasında kesiyor. |AB| = {b} cm, |AC| = {c} cm ve |BD| = {p} cm olduğuna göre |BC| kaç santimetredir?", p+q, [q, F(p*b, c)+p if F(p*b, c).denominator == 1 else p+q+2, p+c-b if p+c-b > 0 else p+q-1, 2*p], f"Açıortay karşı kenarı komşu kenarlar oranında böler: {p} ÷ |DC| = {b} ÷ {c}, |DC| = {q}. |BC| = {p} + {q} = {p+q}.", tek(x for x in range(p+1, 400) if p*c == (x-p)*b))
# dik üçgen
@Z("dik-ucgen")
def _(r):
    a, b, c = r.choice(UC[:5]); k = R(r, 1, 4); a, b = r.choice([(a, b), (b, a)]); a, b, c = a*k, b*k, c*k; H = b+c
    if H > 90: return
    return S(r, f"Yere dik duran {H} m uzunluğundaki bir direk fırtınada bir yerinden kırılıyor ve tepesi, direğin dibinden {a} m uzakta yere değiyor. Direk yerden kaç metre yüksekte kırılmıştır?", b, [c, H-a, F(H, 2) if H % 2 == 0 else b+k, b+k], f"Kırılma yüksekliği h olsun; kırılan parça {H} − h hipotenüstür: h² + {a}² = ({H} − h)². Buradan h = ({H}² − {a}²) ÷ (2 · {H}) = {b}.", tek(h for h in range(1, H) if h*h+a*a == (H-h)**2))
@Z("dik-ucgen")
def _(r):
    a, b, c = r.choice(UC[:5]); k = R(r, 1, 3); a, b = r.choice([(a, b), (b, a)]); f, ar, d = a*k, b*k, c*k; h1 = R(r, 2, 14); h2 = h1+f
    if d > 60: return
    o = 190/max(ar, h2); x2 = 30+ar*o
    g = svg(round(x2+45), round(h2*o+45), f"Yere dik iki direk: boyları {h1} m ve {h2} m, aralarındaki uzaklık {ar} m", cz(f"M10 {h2*o+20:.0f}H{x2+30:.0f}")+cz(f"M30 {h2*o+20:.1f}V{(h2-h1)*o+20:.1f}M{x2:.1f} {h2*o+20:.1f}V20", ' stroke-width="5"')+cz(f"M30 {(h2-h1)*o+20:.1f}L{x2:.1f} 20", ' stroke-dasharray="6 5"')+yz(14, h2*o+14, h1, 14)+yz(x2+18, h2*o+14, h2, 14)+yz((30+x2)/2, h2*o+39, ar, 14))
    return G(S(r, f"Yere dik iki direğin boyları {h1} m ve {h2} m, aralarındaki uzaklık {ar} m’dir. Direklerin tepeleri arasına gerilen telin uzunluğu en az kaç metredir?", d, [ar, ar+f, h1+h2, d+k], f"Boy farkı {h2} − {h1} = {f} m. Gergin tel, dik kenarları {ar} ve {f} olan üçgenin hipotenüsüdür: {ar}² + {f}² = {d}², tel {d} m.", math.isqrt(ar*ar+(h2-h1)**2)), g)
@Z("dik-ucgen")
def _(r):
    m, n, k = R(r, 1, 5), R(r, 2, 6), R(r, 1, 4)
    if m >= n: return
    p, q, h = m*m*k, n*n*k, m*n*k
    return S(r, f"A açısı 90° olan ABC üçgeninde A köşesinden BC kenarına indirilen dikme BC kenarını D noktasında kesiyor. |BD| = {p} cm ve |DC| = {q} cm olduğuna göre ABC üçgeninin alanı kaç santimetrekaredir?", F(h*(p+q), 2), [h*(p+q), 2*p*q, h, p*q, p*q+h], f"|AD|² = {p} · {q} = {p*q}, |AD| = {h} cm. Alan ({p} + {q}) · {h} ÷ 2 = {y(F(h*(p+q), 2))}.", tek(F(x*(p+q), 2) for x in range(1, 400) if (p*p+x*x)+(q*q+x*x) == (p+q)**2), adim=h) if h*(p+q) % 2 == 0 and h*(p+q) < 2600 else None
# çokgen
@Z("cokgen")
def _(r):
    a, b = R(r, 7, 20), R(r, 6, 16); c, e = R(r, 2, a-3), R(r, 2, b-3); t = r.random() < .6; d = a*b-c*e; o = 190/max(a, b); W, H, w, h = a*o, b*o, c*o, e*o
    g = svg(round(W+90), round(H+60), f"Dikdörtgenin sağ üst köşesinden dikdörtgen kesilmiş şekil: alt kenar {a} cm, sol kenar {b} cm, kesilen parçanın yatay kenarı {c} cm, dikey kenarı {e} cm", cz(f"M40 {H+25:.1f}H{40+W:.1f}V{25+h:.1f}H{40+W-w:.1f}V25H40Z")+yz(40+W/2, H+46, a)+yz(22, 30+H/2, b)+yz(40+W-w/2, 18+h, c)+yz(28+W-w, 30+h/2, e))
    if abs(a*b-2*c*e) < 5: return
    if t: return G(S(r, f"Kenarları {a} cm ve {b} cm olan dikdörtgenin bir köşesinden, kenarları {c} cm ve {e} cm olan bir dikdörtgen kesilip çıkarılıyor. Kalan şeklin alanı kaç santimetrekaredir?", d, [a*b, c*e, (a-c)*(b-e), d+c], f"{a} · {b} − {c} · {e} = {d}.", (a-c)*b+c*(b-e), adim=2), g)
    return G(S(r, f"Kenarları {a} cm ve {b} cm olan dikdörtgenin bir köşesinden, kenarları {c} cm ve {e} cm olan bir dikdörtgen kesilip çıkarılıyor. Kalan şeklin çevresi kaç santimetredir?", 2*(a+b), [2*(a+b)-c-e, 2*(a+b)-2*(c+e), 2*(a+b)+c+e, d], f"Kesilen köşede kaybolan {c} cm ve {e} cm yerine aynı uzunlukta iki yeni kenar gelir. Çevre değişmez: 2 · ({a} + {b}) = {2*(a+b)}.", a+(b-e)+c+e+(a-c)+b, adim=2), g)
@Z("cokgen")
def _(r):
    b, a = R(r, 4, 15), R(r, 5, 20)*2; P = a+2*b
    if a <= b: return
    return S(r, f"Dikdörtgen biçimindeki bir kâğıt, kısa kenarları üst üste gelecek biçimde ikiye katlanıyor. Katlanmış kâğıdın çevresi {P} cm, kâğıdın kısa kenarı {b} cm olduğuna göre kâğıdın açık hâlinin alanı kaç santimetrekaredir?", a*b, [a*b//2, P*b, (P-b)*b, (P-2*b)*2*b], f"Katlanmış kâğıdın kenarları {b} ve {P} ÷ 2 − {b} = {a//2} cm’dir. Açık kâğıdın uzun kenarı 2 · {a//2} = {a} cm, alanı {a} · {b} = {a*b}.", tek(x*b for x in range(1, 400) if 2*(F(x, 2)+b) == P), adim=b)
@Z("cokgen")
def _(r):
    m, n = r.choice([(3, 4), (3, 5), (3, 6), (4, 5), (4, 6), (5, 6), (3, 8), (4, 8), (5, 8), (3, 9), (3, 10), (4, 10), (5, 10), (4, 9), (3, 12), (4, 12), (5, 5), (6, 8), (5, 9), (6, 9), (6, 10)]); ic = lambda k: 180-F(360, k); d = 360-ic(m)-ic(n); AD = {3: "eşkenar üçgen", 4: "kare", 5: "düzgün beşgen", 6: "düzgün altıgen", 8: "düzgün sekizgen", 9: "düzgün dokuzgen", 10: "düzgün ongen", 12: "düzgün on ikigen"}
    return S(r, f"Bir {AD[m]} ile bir {AD[n]}, birer kenarları çakışacak ve iç bölgeleri kesişmeyecek biçimde yan yana çiziliyor. Ortak kenarın bir ucunda, iki çokgenin dışında kalan açı kaç derecedir?", d, [ic(m)+ic(n), ic(n)-ic(m), ic(n), ic(m), d-10], f"İç açılar {ic(m)}° ve {ic(n)}°. Bir nokta çevresi 360° olduğundan dışarıda 360 − {ic(m)} − {ic(n)} = {d}° kalır.", F(360, m)+F(360, n), adim=6, ust=359)
# katı
@Z("kati")
def _(r):
    a, x = R(r, 8, 30), R(r, 1, 8); k = a-2*x
    if k < 2 or k*k*x > 4000: return
    return S(r, f"Kenarı {a} cm olan kare biçimindeki bir kartonun köşelerinden, kenarı {x} cm olan kareler kesiliyor. Kalan kenarlar yukarı katlanarak üstü açık bir kutu yapılıyor. Kutunun hacmi kaç santimetreküptür?", k*k*x, [(a-x)**2*x, a*a*x, k*k, a*a-4*x*x], f"Kutunun taban ayrıtı {a} − 2 · {x} = {k} cm, yüksekliği {x} cm’dir. Hacim {k} · {k} · {x} = {k*k*x}.", sum(1 for _i in range(x))*sum(k for _i in range(k)), adim=k)
@Z("kati")
def _(r):
    a, b, h = R(r, 2, 12), R(r, 2, 12), R(r, 3, 36); d = F(a*a*h, b*b)
    if a == b or d.denominator > 1 or not 2 <= d <= 60 or math.gcd(a, b) == a == 1: return
    return S(r, f"Taban yarıçapı {a} cm, yüksekliği {h} cm olan silindir biçimindeki bir kap ağzına kadar su doludur. Bu su, taban yarıçapı {b} cm olan silindir biçimindeki boş ve yeterince yüksek bir kaba dökülüyor. Kaptaki suyun yüksekliği kaç santimetre olur?", d, [F(a*h, b) if F(a*h, b).denominator == 1 else h, h, F(b*h, a) if F(b*h, a).denominator == 1 else d+2], f"Suyun hacmi değişmez: {a}² · {h} = {b}² · x. {a*a*h} ÷ {b*b} = {d}.", tek(x for x in range(1, 2000) if b*b*x == a*a*h))
@Z("kati")
def _(r):
    a, b, t = R(r, 3, 10), R(r, 1, 6), r.random() < .6
    if b >= a: return
    if t:
        H = {p for p in I.product(range(a), repeat=3) if not all(v >= a-b for v in p)}; k = sum((p[0]+i, p[1]+j, p[2]+l) not in H for p in H for i, j, l in ((1, 0, 0), (-1, 0, 0), (0, 1, 0), (0, -1, 0), (0, 0, 1), (0, 0, -1)))
        return S(r, f"Ayrıtı {a} cm olan bir küpün bir köşesinden ayrıtı {b} cm olan bir küp kesilip çıkarılıyor. Kalan cismin yüzey alanı kaç santimetrekaredir?", 6*a*a, [6*a*a-3*b*b, 6*a*a-6*b*b, 6*a*a+3*b*b, a**3-b**3], f"Köşeden eksilen 3 kare yerine aynı büyüklükte 3 yeni kare yüzey açılır. Yüzey alanı değişmez: 6 · {a}² = {6*a*a}.", k, adim=6)
    return S(r, f"Ayrıtı {a} cm olan bir küpün bir köşesinden ayrıtı {b} cm olan bir küp kesilip çıkarılıyor. Kalan cismin hacmi kaç santimetreküptür?", a**3-b**3, [(a-b)**3, a**3, 6*a*a, a**3-3*b*b], f"{a}³ − {b}³ = {a**3} − {b**3} = {a**3-b**3}.", sum(not all(v >= a-b for v in p) for p in I.product(range(a), repeat=3)), adim=b)

# ---------------- 2018-2026 sınavlarının konu ve düşünme biçimi incelemesinden sonra eklenenler (kurgu ve sayılar bize ait)
@Z("kesir")
def _(r):
    a, b, k = R(r, 2, 9), R(r, 3, 13), R(r, 3, 12)
    if a >= b or math.gcd(a, b) > 1: return
    return S(r, f"Pay ve paydasının toplamı {(a+b)*k} olan bir kesir sadeleştirildiğinde {y(F(a, b))} oluyor. Bu kesrin payı ile paydası arasındaki fark kaçtır?", (b-a)*k, [a*k, b*k, b-a, (a+b)*k//2], f"Pay {a}k, payda {b}k olsun. {a+b}k = {(a+b)*k} ise k = {k}. Fark ({b} − {a}) · {k} = {(b-a)*k}.", tek((a+b)*k-2*p for p in range(1, (a+b)*k) if F(p, (a+b)*k-p) == F(a, b)), adim=b-a)
@Z("uslu-koklu")
def _(r):
    m, n = R(r, 2, 12), R(r, 1, 3); L = [x for x in range(1, 999) if m*m < x < (m+n)**2]
    return S(r, f"n bir doğal sayı olmak üzere √n sayısı {m} sayısından büyük, {m+n} sayısından küçüktür. n kaç farklı değer alabilir?", (m+n)**2-m*m-1, [(m+n)**2-m*m, (m+n)**2-m*m+1, n, (m+n)**2-1], f"Kareler alınır: {m*m} < n < {(m+n)**2}. Aradaki sayılar {(m+n)**2} − {m*m} − 1 = {(m+n)**2-m*m-1} tanedir.", len(L))
@Z("temel")
def _(r):
    b, k, s = R(r, 0, 9), R(r, 1, 7), R(r, 5, 17); A, C = F(s+k, 2), F(s-k, 2)
    if A.denominator > 1 or A > 9 or C < 1: return
    return S(r, f"Üç basamaklı A{b}C sayısı, üç basamaklı C{b}A sayısından {99*k} fazladır. A + C = {s} olduğuna göre A · C çarpımı kaçtır?", A*C, [A, C, A*C+k, s*k], f"Fark 99 · (A − C) = {99*k} olduğundan A − C = {k}. A + C = {s} ile A = {y(A)}, C = {y(C)}. Çarpım {y(A*C)}.", tek(a*c for a in range(1, 10) for c in range(1, 10) if a+c == s and (100*a+10*b+c)-(100*c+10*b+a) == 99*k))
@Z("bolunebilme")
def _(r):
    h, g = R(r, 1, 9), R(r, 0, 9); L = {(-h-g-b) % 9 for b in (0, 5)}; L |= {9} if 0 in L else set(); K2 = {a for a in range(10) for b in range(10) if (1000*h+100*g+10*a+b) % 45 == 0}
    if h == g: return
    M = sorted(L); return S(r, f"Dört basamaklı {h}{g}AB sayısı hem 5 hem 9 ile tam bölünüyor. A yerine yazılabilecek farklı rakamların toplamı kaçtır?", sum(M), [max(M), min(M), sum(M)+5, 9], f"B, 0 ya da 5 olmalıdır. Rakamlar toplamı 9 sayısının katı olacağından A yerine {', '.join(map(str, M))} yazılabilir. Toplam {sum(M)}.", sum(K2))
@Z("esitsizlik")
def _(r):
    m, e = R(r, 8, 40), R(r, 2, 7); yer = r.choice(["Bir seranın sıcaklığı", "Bir akvaryumdaki suyun sıcaklığı", "Bir ilaç dolabının sıcaklığı", "Bir kilerin sıcaklığı"]); f = lambda a, b: f"|x − {a}| ≤ {b}"; L = [(m, e), (m, 2*e), (m-e, 2*e), (m+e, e), (2*m, e), (e, m)]
    ka = [f(a, b) for a, b in L if {x for x in range(-200, 300) if abs(x-a) <= b} == set(range(m-e, m+e+1))]
    return S(r, f"{yer} en az {m-e}°C, en çok {m+e}°C olmalıdır. Uygun x sıcaklıklarının tamamını gösteren eşitsizlik aşağıdakilerden hangisidir?", f(m, e), [f(a, b) for a, b in L[1:5]], f"Aralığın ortası ({m-e} + {m+e}) ÷ 2 = {m}, uçların ortaya uzaklığı {e} birimdir. Ortaya uzaklık en çok {e} olmalıdır: {f(m, e)}.", tek(ka))
@Z("kume-mantik")
def _(r):
    N, a, b = R(r, 20, 60), R(r, 10, 50), R(r, 10, 50); d = a+b-N
    if d < 2 or max(a, b) >= N or a == b: return
    return S(r, f"{N} kişilik bir turda {a} kişi müzeye, {b} kişi kaleye gitmek istiyor. Hem müzeye hem kaleye gitmek isteyen en az kaç kişi vardır?", d, [min(a, b), N-max(a, b), abs(a-b), N-min(a, b)], f"Müzeye gitmek istemeyen {N} − {a} = {N-a} kişi vardır. Kaleyi isteyen {b} kişiden en çok {N-a} tanesi bu gruptadır. Geri kalan {b} − {N-a} = {d} kişi ikisini de ister.", min(i for i in range(min(a, b)+1) if a+b-i <= N))
@Z("fonksiyon")
def _(r):
    u, v, n = R(r, 2, 15), R(r, 1, 12), R(r, 1, 9)
    if u <= v: return
    return S(r, f"f ve g fonksiyonları için f({n}) + g({n}) = {u+v} ve f({n}) − g({n}) = {u-v} olduğuna göre (f · g)({n}) kaçtır?", u*v, [(u+v)*(u-v), u+v, u*u, v*v], f"Eşitlikler toplanır: 2 · f({n}) = {2*u}, f({n}) = {u}. Buradan g({n}) = {v}. Çarpım {u} · {v} = {u*v}.", F((u+v)**2-(u-v)**2, 4))
@Z("problem")
def _(r):
    a, b = r.sample([2, 3, 4, 5], 2); L = math.lcm(a, b); n = L*R(r, 3, 15); t = n//a+n//b
    if n > 180: return
    return S(r, f"Sude bir merdivenin basamaklarını {a}’er {a}’er çıkıp {b}’er {b}’er iniyor. Çıkarken ve inerken toplam {t} adım attığına göre merdivende kaç basamak vardır?".replace("2’er 2’er", "ikişer ikişer").replace("3’er 3’er", "üçer üçer").replace("4’er 4’er", "dörder dörder").replace("5’er 5’er", "beşer beşer"), n, [t*a, t*b, n//a, n//b, t], f"Basamak sayısı {L}k olsun. Çıkışta {L//a}k, inişte {L//b}k adım atılır. {L//a+L//b}k = {t} ise k = {n//L}, basamak sayısı {L} · {n//L} = {n}.", tek(x for x in range(1, 999) if F(x, a)+F(x, b) == t), adim=L)
@Z("oran")
def _(r):
    w, g, c, s = R(r, 4, 15), R(r, 6, 24), R(r, 1, 8), R(r, 2, 12)
    if c >= w or s >= g or w*(g-s) % (w-c): return
    k = w*(g-s)//(w-c)
    if k > 60: return
    is_ = F(w*g); gun = 0
    while is_ > 0: is_ -= w if gun < s else w-c; gun += 1
    return S(r, f"{w} işçi bir işi {g} günde bitirebiliyor. Hepsi birlikte {s} gün çalıştıktan sonra {c} işçi ayrılıyor. Kalan işçiler işi kaç günde tamamlar?", k, [g-s, k+s, g, F(w*g, w-c) if w*g % (w-c) == 0 else k+2], f"Kalan iş {w} · ({g} − {s}) = {w*(g-s)} işçi günüdür. Geriye {w-c} işçi kalır: {w*(g-s)} ÷ {w-c} = {k} gün.", gun-s)
@Z("yuzde")
def _(r):
    p, a, b = 10*R(r, 2, 8), 10*R(r, 1, 9), 10*R(r, 1, 9); d = F(p*a+(100-p)*b, 100)
    if a == b or p == 50: return
    return S(r, f"Bir kütüphanenin üyelerinin %{p} kadarı öğrencidir. Öğrencilerin %{a} kadarı, öğrenci olmayanların %{b} kadarı bu ay kitap almıştır. Bütün üyelerin yüzde kaçı bu ay kitap almıştır?", d, [F(a+b, 2), a+b if a+b < 100 else 99, F(p*a, 100), F((100-p)*b, 100)], f"100 üye düşün: {p} öğrencinin {y(F(p*a, 100))} tanesi, öğrenci olmayan {100-p} kişinin {y(F((100-p)*b, 100))} tanesi kitap almıştır. Toplam {y(d)}.", F(sum(10 for i in range(p//10) for _j in range(a//10))+sum(10 for i in range((100-p)//10) for _j in range(b//10)), 10), ust=100)
@Z("hareket")
def _(r):
    v, u = R(r, 8, 40), R(r, 1, 9); a, b = v+u, v-u; L = math.lcm(a, b); D = L*R(r, 1, 3)
    if b < 5 or D > 400 or D//b > 15 or D//a < 2: return
    return S(r, f"Bir tekne, akıntı yönünde {D} km yolu {D//a} saatte alıyor, aynı yolu akıntıya karşı {D//b} saatte dönüyor. Teknenin durgun sudaki hızı değişmediğine göre akıntının hızı saatte kaç kilometredir?", u, [a-b, v, a, b], f"Akıntı yönünde hız {D} ÷ {D//a} = {a}, akıntıya karşı hız {D} ÷ {D//b} = {b} olur. Fark akıntı hızının 2 katıdır: ({a} − {b}) ÷ 2 = {u}.", tek(x for x in range(1, 60) for z in range(x+1, 90) if (z+x)*(D//a) == D and (z-x)*(D//b) == D))
@Z("tekrar")
def _(r):
    m, n = r.choice([(3, 4), (3, 5), (4, 5), (3, 7), (4, 7), (2, 5), (5, 6)]); renk, harf = ["kırmızı", "sarı", "mavi", "yeşil", "mor", "beyaz"][:m], "ABCDEFG"[:n]; i, j, N = R(r, 1, m), R(r, 1, n), R(r, 60, 300); P = m*n
    i = min(i, m); ilk = next(x for x in range(1, P+1) if (x-i) % m == 0 and (x-j) % n == 0); d = (N-ilk)//P+1
    return S(r, f"Bir şeritteki kareler baştan başlayarak sırayla {', '.join(renk)} renklerine boyanıyor ve bu düzen tekrarlanıyor. Aynı karelere baştan başlayarak sırayla {', '.join(harf)} harfleri yazılıyor ve bu düzen de tekrarlanıyor. İlk {N} karenin kaç tanesi hem {renk[i-1]} renklidir hem de {harf[j-1]} harfi taşır?", d, [N//P, N//m, N//n, N//(m+n)], f"İki düzen birlikte {m} · {n} = {P} karede bir tekrarlanır. Aranan ilk kare {ilk}. karedir, sonrakiler {P} arayla gelir. {N} kareye kadar {d} tane vardır.", sum(renk[x % m] == renk[i-1] and harf[x % n] == harf[j-1] for x in range(N)))
@Z("istatistik")
def _(r):
    L = sorted(r.sample(range(3, 40), 5)); a, b, m, c, e = L; o = F(sum(L), 5)
    if o.denominator > 1 or o == m: return
    return S(r, f"Küçükten büyüğe sıralanmış {a}, {b}, x, {c}, y veri grubunun medyanı {m}, aritmetik ortalaması {y(o)} olduğuna göre y kaçtır?", e, [m, e-m if e-m > 0 else e+5, o, e+abs(o-m)], f"Ortadaki sayı medyandır: x = {m}. Toplam 5 · {y(o)} = {sum(L)}. y = {sum(L)} − {a+b+m+c} = {e}.", tek(t for t in range(1, 200) if F(a+b+m+c+t, 5) == o))
@Z("olasilik")
def _(r):
    n = R(r, 4, 6); A = list("ABCDEF"[:n]); a, b, c = r.sample(A, 3); son = r.random() < .5; f = math.factorial; d = (f(n)-f(n-1))//2
    k = sum(s.index(a) < s.index(b) and s[-1 if son else 0] != c for s in I.permutations(A))
    return S(r, f"Üzerinde {', '.join(A[:-1])} ve {A[-1]} yazan {n} farklı kitap bir rafa soldan sağa dizilecektir. {a} kitabı {b} kitabının solunda olacak (yan yana olmaları gerekmez), {c} kitabı ise {'en sağda' if son else 'en solda'} olmayacaktır. Kaç farklı diziliş vardır?", d, [f(n)//2, f(n), f(n-1), f(n)-f(n-1)], f"Bütün dizilişlerin yarısında {a}, {b} kitabının solundadır: {n}! ÷ 2 = {f(n)//2}. Bunlardan {c} kitabının {'en sağda' if son else 'en solda'} olduğu {n-1}! ÷ 2 = {f(n-1)//2} diziliş çıkarılır. {f(n)//2} − {f(n-1)//2} = {d}.", k, adim=2)
@Z("ucgen")
def _(r):
    P = R(r, 9, 23); L = [(c, sum(1 for b in range(1, c+1) if 1 <= P-c-b <= b)) for c in range(1, P) if 2*c < P and 3*c >= P]; d = sum(n for _c, n in L); k = round(F(P*P if P % 2 == 0 else (P+3)**2, 48))
    return S(r, f"Kenar uzunlukları santimetre türünden tam sayı ve çevresi {P} cm olan, birbirinden farklı kaç üçgen çizilebilir?", d, [P//2, P//3, d+2, len(L)], "En uzun kenar çevrenin yarısından kısa, üçte birinden kısa olmayan bir sayıdır: "+"; ".join(f"en uzun kenar {c} iken {n} üçgen" for c, n in L)+f". Toplam {d}.", k)
@Z("dik-ucgen")
def _(r):
    a, b, c = r.choice(UC[:3]); k = R(r, 1, 4); a, b = r.sample([a*k, b*k], 2); c *= k; g, e = R(r, 2, 9), R(r, 1, b-1)
    return S(r, f"Düz bir arazide yürüyen biri önce {a+g} m doğuya, sonra {e} m kuzeye, sonra {g} m batıya, en son {b-e} m kuzeye gidiyor. Başladığı noktaya uzaklığı kaç metre olur?", c, [a+b, a+2*g+b, a, b], f"Doğuya net {a+g} − {g} = {a} m, kuzeye {e} + {b-e} = {b} m gidilmiştir. √({a*a} + {b*b}) = {c}.", math.isqrt((a+g-g)**2+(e+b-e)**2), adim=k)
@Z("cokgen")
def _(r):
    a, b = R(r, 6, 15), R(r, 4, 12); u, v = R(r, 2, 6), R(r, 2, 6)
    if a <= b or u >= b or v >= b: return
    o = 150/(a+b); A, B = a*o, b*o; ic = f'<rect x="20" y="20" width="{A:.1f}" height="{A:.1f}"/><rect x="{20+A-u*o:.1f}" y="{20+A-v*o:.1f}" width="{B:.1f}" height="{B:.1f}"/><rect x="{20+A-u*o:.1f}" y="{20+A-v*o:.1f}" width="{u*o:.1f}" height="{v*o:.1f}" fill="currentColor" fill-opacity=".25"/>'
    H = {(x, z) for x in range(a) for z in range(a)} | {(x+a-u, z+a-v) for x in range(b) for z in range(b)}
    return G(S(r, f"Kenarları {a} cm ve {b} cm olan iki kare, şekildeki gibi kısmen üst üste konuyor. Üst üste gelen dikdörtgen bölgenin kenarları {u} cm ve {v} cm olduğuna göre iki karenin birlikte kapladığı bölgenin alanı kaç santimetrekaredir?", a*a+b*b-u*v, [a*a+b*b, a*a+b*b-2*u*v, a*a-b*b, (a+b)**2], f"Kareler {a*a} cm² ve {b*b} cm²’dir. Ortak bölge {u} · {v} = {u*v} cm² iki kez sayıldığından bir kez çıkarılır: {a*a} + {b*b} − {u*v} = {a*a+b*b-u*v}.", len(H), adim=u), svg(190, 190, f"Kısmen üst üste gelen iki kare: kenarları {a} ve {b}, ortak bölge {u} ile {v}", ic))
@Z("kati")
def _(r):
    a, b, c = r.sample(range(4, 25), 3); h = R(r, 2, c-1); d = F(b*h, c)
    if d.denominator > 1 or d >= b or d == h: return
    return S(r, f"Ayrıtları {a} cm, {b} cm ve {c} cm olan kapalı bir dikdörtgenler prizması, ayrıtları {a} cm ve {b} cm olan yüzü yere gelecek biçimde duruyor ve içindeki suyun yüksekliği {h} cm’dir. Kap, ayrıtları {a} cm ve {c} cm olan yüzü yere gelecek biçimde çevrilirse suyun yüksekliği kaç santimetre olur?", d, [h, F(a*h, c) if F(a*h, c).denominator == 1 else h+1, c-h, b-d], f"Suyun hacmi {a} · {b} · {h} = {a*b*h} cm³’tür ve değişmez. Yeni taban {a} · {c} = {a*c} cm²: {a*b*h} ÷ {a*c} = {y(d)}.", tek(x for x in range(1, b) if a*c*x == a*b*h))
@Z("daire")
def _(r):
    a = 2*R(r, 2, 12); f = lambda u, v: f"{u} − {v}π"
    if a == 4: return  # 4a = a² olur, iki şık çakışır
    return S(r, f"Kenarı {a} cm olan kare biçimindeki bir levhadan, karenin dört kenarına da teğet olan daire kesilip çıkarılıyor. Kalan parçaların toplam alanı kaç santimetrekaredir?", f(a*a, a*a//4), [f(a*a, a*a), f(a*a, a), f(4*a, a*a//4), f(a*a, a*a//2)], f"Dairenin yarıçapı {a} ÷ 2 = {a//2} cm, alanı {a*a//4}π cm²’dir. Karenin alanı {a*a} cm². Kalan {f(a*a, a*a//4)}.", f(a**2, round(daire(a/2))))
@Z("daire")
def _(r):
    a, n = 5*R(r, 4, 14), 10*R(r, 2, 30); d = F(6*a*n, 100)
    return S(r, f"Yarıçapı {a} cm olan bir tekerlek kaymadan {n} tur dönerek ilerliyor. π sayısı yerine 3 alınırsa tekerlek kaç metre yol alır?", d, [d/2, d*2, d*10], f"Bir turda çevresi kadar yol alır: 2 · 3 · {a} = {6*a} cm. {n} turda {6*a} · {n} = {6*a*n} cm, yani {y(d)} m.", F(sum(6*a for _i in range(n)), 100), adim=6)
@Z("daire")
def _(r):
    a, b, c = r.choice(UC); k = R(r, 1, 3); a, b = r.sample([a*k, b*k], 2); c *= k; o = 80/c; X = 100
    if not .3 < a/c < .85: return
    ic = f'<circle cx="{X}" cy="{X}" r="80"/><circle cx="{X}" cy="{X}" r="{a*o:.1f}"/>'+cz(f"M{X-b*o:.1f} {X-a*o:.1f}H{X+b*o:.1f}")+f'<circle cx="{X}" cy="{X}" r="2.5" fill="currentColor"/>'+yz(X-b*o-9, X-a*o-4, "A")+yz(X+b*o+9, X-a*o-4, "B")+yz(X+11, X+5, "O")
    return G(S(r, f"Merkezleri aynı olan iki çemberin yarıçapları {c} cm ve {a} cm’dir. Büyük çemberin [AB] kirişi küçük çembere teğet olduğuna göre |AB| kaç santimetredir?", 2*b, [b, 2*a, c+a, 2*(c-a)], f"Teğet, değdiği noktadaki yarıçapa diktir ve bu dikme kirişi ortalar. Kirişin yarısı √({c*c} − {a*a}) = {b} cm, |AB| = 2 · {b} = {2*b} cm.", 2*tek(x for x in range(1, c) if x*x+a*a == c*c), adim=2), svg(200, 200, f"Ortak merkezli iki çember: yarıçapları {c} ve {a}, küçük çembere teğet AB kirişi", ic))
@Z("daire")
def _(r):
    p, q, s, t = R(r, -7, 7), R(r, -7, 7), R(r, 2, 9), R(r, 2, 9); x, w = -(p+s), q+t
    if p*q == 0 or p+s == 0: return
    return S(r, f"Dik koordinat düzleminde A({y(p)}; {y(q)}) noktası önce {s} birim sağa, sonra {t} birim yukarı öteleniyor. Elde edilen noktanın y eksenine göre yansıması B noktasıdır. B noktasının koordinatları toplamı kaçtır?", x+w, [p+s+w, w-p+s, x-w, p+q], f"Ötelenen nokta ({y(p+s)}; {y(w)}) olur. y eksenine göre yansımada yalnız x işaret değiştirir: ({y(x)}; {y(w)}). Toplam {y(x+w)}.", int(-(complex(p, q)+s+t*1j).real+(complex(p, q)+s+t*1j).imag), eksi=True)
