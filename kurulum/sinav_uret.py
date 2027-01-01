"""TYT Matematik: 20 deneme (40'ar soru) + konu başına 2 ek test (10'ar soru) ve 1 zor test (8 soru) üretir.
Denemelerdeki zor soru sayısı 12'den 26'ya çıkar; zor kalıplar sinav_zor.py içindedir.
Her kalıp cevabı bir formülle (d) ve ondan bağımsız bir yolla (k: tarama/sayma/başka hesap) bulur; ikisi tutmazsa durur.
Kullanım: python -X utf8 kurulum/sinav_uret.py [--ornek]   Tohum sabittir, çıktı hep aynıdır."""
import json, math, random, sys, itertools as I
from fractions import Fraction as F
from pathlib import Path
K = Path(__file__).resolve().parent.parent / "sinav" / "icerik"
KALIP = {}
def T(konu):
    def s(f): KALIP.setdefault(konu, []).append(f); return f
    return s
US = str.maketrans("0123456789-", "⁰¹²³⁴⁵⁶⁷⁸⁹⁻")
def us(n): return str(n).translate(US)
def y(x):  # sayı yazımı
    if isinstance(x, str): return x
    x = F(x); e = "−" if x < 0 else ""; x = abs(x)
    return e + (str(x.numerator) if x.denominator == 1 else "{%d/%d}" % (x.numerator, x.denominator))
def on(x):  # ondalık yazım
    x = F(x); s = ("%.4f" % float(x)).rstrip("0").rstrip("."); assert F(s) == x; return s.replace(".", ",").replace("-", "−")
def isr(x): return ("+ " if x >= 0 else "− ") + y(abs(x))
def dogr(n, b=""):  # x'li terim
    return ("" if n == 1 else "−" if n == -1 else y(n)) + "x" + (" " + isr(b) if b != "" and b else "")
def tek(l): l = list(l); assert len(l) == 1, l; return l[0]
def tekse(l): l = list(l); return l[0] if len(l) == 1 else None
def S(r, s, d, yan, c, k, yaz=y, adim=1, eksi=False, ust=10**9):
    """s soru, d cevap, yan olası yanlışlar, c çözüm, k bağımsız kontrol, ust şıkların üst sınırı"""
    assert d == k, ("DENETİM TUTMADI", s, d, k)
    if isinstance(d, str): L = list(dict.fromkeys(v for v in yan if v != d)); r.shuffle(L); L = L[:4]; assert len(L) == 4, (s, yan)
    else:
        if F(d).denominator > 1: adim = F(1, F(d).denominator)
        uy = lambda v: v != d and v <= ust and (eksi or v > 0 or (v == 0 and ust == 9))
        asil = [v for v in dict.fromkeys(yan) if uy(v)]; r.shuffle(asil); ek = [d+i*adim for i in (1, -1, 2, -2, 3, -3, 4, -4) + ((F(1, 2), -F(1, 2), F(3, 2), -F(3, 2)) if ust < 1 else ())]; ek = [v for v in ek if uy(v) and v not in asil]
        # doğru cevap sıralı şıklarda hep aynı yere düşmesin: kaç şıkkın küçük olacağı önce seçilir
        kuc, buy = ([v for v in asil+ek if (v < d) == b] for b in (True, False)); g = r.choice([n for n in range(5) if n <= len(kuc) and 4-n <= len(buy)])
        L = kuc[:g]+buy[:4-g]; r.shuffle(L)
    return {"s": s, "sec": [yaz(v) for v in [d] + L], "c": c}
bin_ = lambda n: f"{n:,}".replace(",", " ")
def daire(a, n=4000):  # yarıçapı a olan dairenin alanı ÷ π, dilim dilim toplanarak
    return sum(2*math.sqrt(a*a-(-a+(i+.5)*2*a/n)**2)*2*a/n for i in range(n))/math.pi
R = lambda r, a, b: r.randint(a, b)

# ---------------- kesir
@T("kesir")
def _(r):
    b, d, f = r.sample([2, 3, 4, 5, 6, 8, 10, 12], 3); a, c, e = (r.choice([i for i in range(1, n) if math.gcd(i, n) == 1]) for n in (b, d, f)); o = math.lcm(b, d, f)
    t = F(a, b) + F(c, d) - F(e, f)
    if t <= 0 or o > 60: return
    p = (a*o//b, c*o//d, e*o//f)
    return S(r, f"{{{a}/{b}}} + {{{c}/{d}}} − {{{e}/{f}}} işleminin sonucu kaçtır?", t, [F(a+c+e, o), F(a, b)+F(c, d)+F(e, f), t+F(1, o), t-F(1, o), t+F(2, o), t+F(3, o)], f"Ortak payda {o}: {{{p[0]}/{o}}} + {{{p[1]}/{o}}} − {{{p[2]}/{o}}} = {{{p[0]+p[1]-p[2]}/{o}}}" + ("." if y(t) == f"{{{p[0]+p[1]-p[2]}/{o}}}" else f" = {y(t)}."), F(p[0]+p[1]-p[2], o))
@T("kesir")
def _(r):
    n, m = R(r, 3, 9), R(r, 3, 6); son = n+m-1; art = r.random() < .5
    if art: d, k, i = F(son+1, n), math.prod(1+F(1, j) for j in range(n, son+1)), "+"
    else: d, k, i = F(n-1, son), math.prod(1-F(1, j) for j in range(n, son+1)), "−"
    ilk, sn = (f"{{{n+1}/{n}}}", f"{{{son+1}/{son}}}") if art else (f"{{{n-1}/{n}}}", f"{{{son-1}/{son}}}")
    return S(r, " · ".join(f"(1 {i} {{1/{j}}})" for j in range(n, son+1)) + " işleminin sonucu kaçtır?", d, [1/d, F(n, son), F(n-1, son+1), F(n+1, son), F(1, son), F(n, son+1)], f"Parantez içleri {ilk} ile başlayıp {sn} ile biter. Ardışık çarpanlarda pay ile payda sadeleşir, geriye {y(d)} kalır.", k)
@T("kesir")
def _(r):
    q = R(r, 4, 9); p = R(r, 1, q-2); b = R(r, 4, 15); ne = r.choice([("Bir depodaki suyun", "kullanılınca", "litre su", "Başlangıçta depoda kaç litre su vardı?"), ("Bir yolun", "gidilince", "km yol", "Yolun tamamı kaç kilometredir?"), ("Bir kasadaki elmaların", "satılınca", "elma", "Başlangıçta kasada kaç elma vardı?")]); kal = (q-p)*b
    if math.gcd(p, q) > 1: return
    return S(r, f"{ne[0]} {{{p}/{q}}} kadarı {ne[1]} geriye {kal} {ne[2]} kalıyor. {ne[3]}", q*b, [F(kal*q, p), kal+p*b+b, kal+b, (q-1)*b, (q+1)*b], f"Kalan kısım {{{q-p}/{q}}} ve {kal} {ne[2].split()[0]}. {{1/{q}}} kadarı {kal} ÷ {q-p} = {b}, tamamı {q} · {b} = {q*b}.", tek(x for x in range(1, 999) if x*(q-p) == kal*q), adim=b, yaz=lambda v: y(v) if F(v).denominator == 1 else y(round(v)+1))
@T("kesir")
def _(r):
    L = sorted({F(a, b) for b in (3, 4, 5, 6, 8, 9, 10, 12) for a in range(1, b)}); i = R(r, 3, len(L)-5); alt, d, ust = L[i], L[i+1], L[i+2]
    yan = L[max(0, i-3):i] + L[i+3:i+6]; r.shuffle(yan); o = math.lcm(alt.denominator, d.denominator, ust.denominator)
    if o > 120 or len(yan) < 4: return
    z = S(r, f"Aşağıdakilerden hangisi {y(alt)} ile {y(ust)} arasındadır?", d, yan, f"Payda {o} yapılınca sınırlar {{{alt*o}/{o}}} ve {{{ust*o}/{o}}} olur. {y(d)} = {{{d*o}/{o}}} bu aralıktadır.", tek(v for v in [d]+yan if float(alt) < float(v) < float(ust)))
    return z
@T("kesir")
def _(r):
    a, b = R(r, 3, 6), R(r, 3, 6); bir = R(r, 2, 9); N = a*b*bir; kal = N - N//a; son = kal - F(kal, b)
    if son.denominator > 1: return
    return S(r, f"{N} sayfalık bir kitabın ilk gün {{1/{a}}} kadarı, ikinci gün kalan sayfaların {{1/{b}}} kadarı okunuyor. Geriye kaç sayfa kalır?", son, [N-N//a-N//b, N//a, kal, kal//b], f"İlk gün {N//a} sayfa okunur, {kal} sayfa kalır. İkinci gün {kal//b} sayfa okunur, geriye {son} sayfa kalır.", N*F(a-1, a)*F(b-1, b), adim=bir)
@T("kesir")
def _(r):
    a, b, c, e = F(R(r, 2, 9), 10), R(r, 2, 9), F(R(r, 3, 12)*2, 10), r.choice([F(1, 10), F(2, 10), F(4, 10), F(5, 10)]); d = a*b + c/e
    return S(r, f"{on(a)} · {b} + {on(c)} ÷ {on(e)} işleminin sonucu kaçtır?", d, [a*b+c*e, (a*b+c)/10, a*b+c/e/10, a*b*10+c/e, d+F(1, 10)*10, d-F(1, 2)], f"Çarpma {on(a*b)}, bölme {on(c)} ÷ {on(e)} = {on(c/e)}. Toplam {on(d)}.", F(int(a*10)*b, 10)+F(int(c*10), int(e*10)), yaz=on)

# ---------------- üslü köklü
@T("uslu-koklu")
def _(r):
    a, b, c = R(r, 3, 9), R(r, 1, 4), R(r, 1, 4); n = a+2*b-3*c
    if not 2 <= n <= 8: return
    return S(r, f"(2{us(a)} · 4{us(b)}) ÷ 8{us(c)} işleminin sonucu kaçtır?", 2**n, [2**(n+1), 2**(n-1), 2**(n+2), 2*n if 2*n not in (2**(n-1), 2**n) else 3*n], f"2 tabanında yazılır: 2{us(a)} · 2{us(2*b)} ÷ 2{us(3*c)} = 2{us(n)} = {2**n}.", F(2**a*4**b, 8**c))
@T("uslu-koklu")
def _(r):
    k = r.choice([2, 3, 5, 6, 7]); a, b, c = r.sample(range(1, 7), 3); n = a+b-c
    if n < 2 or min(a, b, c) < 2: return
    z = math.sqrt(a*a*k)+math.sqrt(b*b*k)-math.sqrt(c*c*k); w = lambda v: f"{v}√{k}"
    return S(r, f"√{a*a*k} + √{b*b*k} − √{c*c*k} işleminin sonucu kaçtır?", w(n), [w(a+b+c), w(n+1), w(n+2), w(n-1) if n > 2 else w(n+4), w(n+3)], f"Kök dışına çıkarılır: {w(a)} + {w(b)} − {w(c)} = {w(n)}.", w(round(z/math.sqrt(k))))
@T("uslu-koklu")
def _(r):
    p, x, t = r.choice([2, 3, 5]), R(r, 2, 5), r.choice([1, 2]); art = r.random() < .6; i = 1 if art else -1; N = p**(x+t)+i*p**x; kat = p**t+i
    if p == 5 and x > 3: return
    return S(r, f"{p}ˣ⁺{us(t)} {'+' if art else '−'} {p}ˣ = {N} olduğuna göre x kaçtır?", x, [x+t], f"{p}ˣ ortak çarpanına alınır: {p}ˣ · ({p**t} {'+' if art else '−'} 1) = {N}. {p}ˣ = {N//kat} ve x = {x}.", tek(v for v in range(12) if p**(v+t)+i*p**v == N))
@T("uslu-koklu")
def _(r):
    m, n = R(r, 11, 98), R(r, 3, 6)
    if m % 10 == 0: return
    a = on(F(m, 10)); s = "0," + "0"*(n-1) + str(m); d = f"{a} · 10{us(-n)}"
    return S(r, f"{s} sayısının bilimsel gösterimi aşağıdakilerden hangisidir?", d, [f"{a} · 10{us(-n+1)}", f"{m} · 10{us(-n-1)}", f"{a} · 10{us(n)}", f"{on(F(m, 100))} · 10{us(-n+1)}", f"{a} · 10{us(-n-1)}"], f"Virgül {n} basamak sağa kaydırılınca {a} elde edilir, üs −{n} olur: {d}. Baştaki sayı 1 ile 10 arasında olmalıdır.", f"{a} · 10{us(-tek(j for j in range(1, 12) if 1 <= F(s.replace(',', '.'))*10**j < 10))}")
@T("uslu-koklu")
def _(r):
    a, b, c = R(r, 2, 9), R(r, 4, 12), R(r, 2, 9); C = c*c; B = b*b-c; A = a*a-b
    if A <= 0 or B <= 0: return
    return S(r, f"√({A} + √({B} + √{C})) işleminin sonucu kaçtır?", a, [a*a, b, c], f"En içten başla: √{C} = {c}, √({B} + {c}) = {b}, √({A} + {b}) = {a}.", round(math.sqrt(A+math.sqrt(B+math.sqrt(C)))))
@T("uslu-koklu")
def _(r):
    a, k, dk, sa = r.choice([3, 5, 7, 9]), R(r, 2, 6), r.choice([20, 30, 60]), R(r, 2, 5); n = sa*60//dk; w = lambda u: f"{a} · 2{us(u)}"
    sure = "her saat" if dk == 60 else f"her {dk} dakikada"
    d = w(k+n); N = a*2**k
    for _i in range(n): N *= 2
    return S(r, f"Bir kaptaki bakteri sayısı {sure} bir 2 katına çıkıyor. Başlangıçta {w(k)} bakteri olduğuna göre {sa} saat sonra kaç bakteri olur?".replace("her saat bir", "her saat"), d, [w(k*n if k*n != k+n else k*n+1), w(k+n+1), w(k+n-1), w(k+n+2), w(n)], f"{sa} saatte {n} kez ikiye katlanır: {w(k)} · 2{us(n)} = {d}.", w(tek(u for u in range(60) if a*2**u == N)))

# ---------------- temel
@T("temel")
def _(r):
    b = R(r, 1, 7); a = R(r, b+1, 9)
    return S(r, f"Rakamları toplamı {a+b} olan iki basamaklı AB sayısı, BA sayısından {9*(a-b)} fazladır. AB kaçtır?", 10*a+b, [10*b+a, 10*(a-1)+b+1, 10*(a+1)+b-1 if a < 9 else 10*(a-2)+b+2], f"AB − BA = 9 · (A − B) = {9*(a-b)}, A − B = {a-b}. A + B = {a+b} olduğundan A = {a}, B = {b} ve AB = {10*a+b}.", tek(10*p+q for p in range(1, 10) for q in range(1, 10) if p+q == a+b and 9*(p-q) == 9*(a-b)), adim=9)
@T("temel")
def _(r):
    n, t, o = r.choice([3, 5, 7]), r.choice(["tam", "tek", "çift"]), R(r, 9, 40); ad = 1 if t == "tam" else 2
    if t == "tek": o |= 1
    if t == "çift": o -= o % 2
    uc = r.choice([1, -1]); d = o + uc*ad*(n//2); sayi = {3: "üç", 5: "beş", 7: "yedi"}[n]
    k = tek(x+(n-1)*ad*(uc == 1) for x in range(1, 99) if (t == "tam" or x % 2 == (t == "tek")) and sum(x+ad*i for i in range(n)) == n*o)
    return S(r, f"Ardışık {sayi} {t} sayının toplamı {n*o} olduğuna göre bu sayıların en {'büyüğü' if uc == 1 else 'küçüğü'} kaçtır?", d, [o, o-uc*ad*(n//2), d+uc*ad], f"Ortadaki sayı {n*o} ÷ {n} = {o}. Ortadan uca {n//2} adım, adımlar {ad} birimdir: {o} {'+' if uc == 1 else '−'} {ad*(n//2)} = {d}.", k, adim=ad)
@T("temel")
def _(r):
    a, b, c, e = R(r, 2, 9), R(r, 2, 6), R(r, 2, 5), R(r, 2, 6); f = r.choice([i for i in range(2, 9) if (e*e) % i == 0] or [1]); d = -a+b*c-e*e//f
    if f == 1: return
    return S(r, f"−{a} − (−{b}) · {c} + {e}² ÷ (−{f}) işleminin sonucu kaçtır?", d, [-a-b*c-e*e//f, -a+b*c+e*e//f, (b-a)*c-e*e//f, a+b*c-e*e//f, d+2, d-2], f"Önce çarpma ve bölme: −(−{b}) · {c} = +{b*c} ve {e*e} ÷ (−{f}) = −{e*e//f}. Sonuç −{a} + {b*c} − {e*e//f} = {y(d)}.", sum([-a, *[b]*c, -F(e*e, f)]), eksi=True)
@T("temel")
def _(r):
    a = R(r, 2, 9); b = R(r, 1, a-1)
    return S(r, f"A ve B birer rakamdır. A + B = {a+b} ve A · B = {a*b} olduğuna göre A² + B² kaçtır?", a*a+b*b, [(a+b)**2, (a+b)**2-a*b, a*a-b*b, a*a+b*b+a*b], f"A² + B² = (A + B)² − 2 · A · B = {(a+b)**2} − {2*a*b} = {a*a+b*b}.", tek({p*p+q*q for p in range(10) for q in range(10) if p+q == a+b and p*q == a*b}), adim=2)
IFD = [("a · b", lambda a, b: a*b), ("a + b", lambda a, b: a+b), ("a² + b", lambda a, b: a*a+b), ("a + b²", lambda a, b: a+b*b), ("3a + 1", lambda a, b: 3*a+1), ("2a + b", lambda a, b: 2*a+b), ("a + 2b", lambda a, b: a+2*b), ("a · b + 1", lambda a, b: a*b+1), ("a · b + a", lambda a, b: a*b+a), ("a · b + b", lambda a, b: a*b+b), ("5b + 3", lambda a, b: 5*b+3), ("a² + b²", lambda a, b: a*a+b*b), ("a + b + 1", lambda a, b: a+b+1), ("4a + 3b", lambda a, b: 4*a+3*b), ("a − b + 2", lambda a, b: a-b+2)]
@T("temel")
def _(r):
    pa, pb = r.choice([(1, 0), (0, 1), (1, 1)]); ist = r.choice([0, 1]); L = r.sample(IFD, len(IFD)); uy = [n for n, f in L if f(pa, pb) % 2 == ist]; de = [n for n, f in L if f(pa, pb) % 2 != ist]
    if not uy or len(de) < 4: return
    d = uy[0]; A = {1: "tek", 0: "çift"}; f = dict(IFD); ta, tb = (1 if pa else 2), (3 if pb else 2)
    k = tek(n for n in [d]+de[:4] if all(f[n](p, q) % 2 == ist for p in range(-7+(pa == 0), 9, 2) for q in range(-7+(pb == 0), 9, 2)))
    giris = f"a {A[pa]}, b {A[pb]} tam sayı" if pa != pb else "a ve b tek tam sayılar"
    return S(r, f"{giris} olduğuna göre aşağıdakilerden hangisi kesinlikle {A[ist]} sayıdır?", d, de[:4], f"Uygun sayılar dene: a = {ta}, b = {tb} için {d} = {y(f[d](ta, tb))} olur ve {A[ist]} sayıdır. Öteki seçenekler bu değerlerle {A[1-ist]} çıkar. Teklik ve çiftlik seçilen sayıya göre değişmez.", k)
@T("temel")
def _(r):
    s = R(r, 3, 16); by = 9 if s > 9 else s; L = [10*a+b for a in range(1, 10) for b in range(10) if a+b == s and a != b]
    bg = 10*by+(s-by); kc = 10*max(1, s-9)+(s-max(1, s-9))
    if bg % 11 == 0 or kc % 11 == 0 or bg == kc: return
    return S(r, f"Rakamları birbirinden farklı ve rakamları toplamı {s} olan en büyük iki basamaklı sayı ile en küçük iki basamaklı sayının farkı kaçtır?", bg-kc, [], f"En büyük sayı {bg}, en küçük sayı {kc}. Fark {bg-kc}.", max(L)-min(L), adim=9)

# ---------------- bölünebilme
@T("bolunebilme")
def _(r):
    m, n = r.choice([(9, 1), (9, 1), (3, 0)]); a, b, c = R(r, 1, 9), R(r, 0, 9), R(r, 0, 9); L = [x for x in range(10) if (a+b+c+x) % m == 0]
    if m == 9:
        if len(L) > 1: return
        return S(r, f"Dört basamaklı {a}{b}A{c} sayısı 9 ile tam bölünüyor. A kaçtır?", 9-(a+b+c) % 9, [(a+b+c) % 9], f"Rakamlar toplamı {a+b+c} + A, 9’un katı olmalıdır. A bir rakam olduğundan A = {L[0]}.", tek(x for x in range(10) if (1000*a+100*b+10*x+c) % 9 == 0), ust=9)
    d = sum(range(-(a+b+c) % 3, 10, 3))
    return S(r, f"Dört basamaklı {a}{b}A{c} sayısı 3 ile tam bölünüyor. A yerine yazılabilecek rakamların toplamı kaçtır?", d, [d-3, d+3, len(L), d+6], f"{a+b+c} + A, 3’ün katı olmalıdır. A şu değerleri alır: {', '.join(map(str, L))}. Toplam {d}.", sum(x for x in range(10) if (1000*a+100*b+10*x+c) % 3 == 0))
@T("bolunebilme")
def _(r):
    a, b = r.sample([6, 8, 9, 10, 12, 15, 16, 18, 20, 24, 25, 30], 2); e = a*b//math.gcd(a, b); s = R(r, 8, 14)
    if e in (a, b) or e > 180: return
    w = lambda t: "%02d.%02d" % (s+t//60, t % 60); yan = [w(v) for v in (e+10, e-5, e+15, e//2+3, 2*e, a+b, e+5) if v != e]
    return S(r, f"Biri {a}, diğeri {b} dakikada bir çalan iki zil saat {s:02d}.00 iken birlikte çalıyor. Bundan sonra ilk kez saat kaçta birlikte çalarlar?", w(e), yan, f"EKOK({a}, {b}) = {e} dakika. {s:02d}.00 + {e} dakika = {w(e)}.", w(next(t for t in range(1, 999) if t % a == 0 and t % b == 0)))
@T("bolunebilme")
def _(r):
    ps = sorted(r.sample([2, 3, 5, 7], r.choice([2, 3]))); u = [R(r, 1, 4) for _i in ps]; N = math.prod(p**k for p, k in zip(ps, u))
    if N > 2500 or sum(u) < 4: return
    d = math.prod(k+1 for k in u); a = " · ".join(f"{p}{us(k) if k > 1 else ''}" for p, k in zip(ps, u))
    return S(r, f"{N} sayısının pozitif tam bölenlerinin sayısı kaçtır?", d, [math.prod(u), sum(u), d-2, 2*d, d+2], f"{N} = {a}. Üsler birer artırılıp çarpılır: {' · '.join(str(k+1) for k in u)} = {d}.", sum(N % i == 0 for i in range(1, N+1)))
@T("bolunebilme")
def _(r):
    m = r.choice([5, 6, 8, 9]); n = m*R(r, 2, 4); q, k = R(r, 5, 20), R(r, m, n-1); N = n*q+k; d = k % m
    if d == 0: return
    L = sorted(r.sample([i for i in range(m) if i != d], min(4, m-1)))
    if r.random() < .5 or len(L) < 4: return S(r, f"Bir doğal sayı {n} ile bölündüğünde bölüm {q}, kalan {k} oluyor. Bu sayı kaçtır?", N, [n*q, n*k+q, n*q-k, N+n], f"Sayı = bölen · bölüm + kalan = {n} · {q} + {k} = {N}.", tek(x for x in range(9999) if divmod(x, n) == (q, k)))
    return S(r, f"Bir doğal sayı {n} ile bölündüğünde {k} kalanını veriyor. Bu sayının {m} ile bölümünden kalan kaçtır?", d, L, f"Sayı {n} · t + {k} biçimindedir. {n}, {m} ile tam bölündüğünden kalan, {k} sayısının {m} ile bölümünden kalandır: {d}.", tek({(n*t+k) % m for t in range(50)}), eksi=True)
@T("bolunebilme")
def _(r):
    g, a, b = R(r, 4, 15), *r.sample(range(2, 10), 2)
    if math.gcd(a, b) > 1: return
    A, B = max(a, b)*g, min(a, b)*g; x = r.random() < .5
    if x: return S(r, f"Kenarları {A} cm ve {B} cm olan dikdörtgen bir karton, hiç artmadan eş karelere bölünecektir. En az kaç kare elde edilir?", a*b, [g, a+b, 2*(a+b), a*b*2], f"Karenin kenarı en büyük olmalıdır: EBOB({A}, {B}) = {g} cm. {A} ÷ {g} = {max(a,b)} ve {B} ÷ {g} = {min(a,b)}, çarpım {a*b}.", min((A//k)*(B//k) for k in range(1, B+1) if A % k == B % k == 0))
    return S(r, f"Kenarları {A} m ve {B} m olan dikdörtgen bir bahçenin çevresine, köşelere de gelmek üzere eşit aralıklarla fidan dikilecektir. En az kaç fidan gerekir?", 2*(a+b), [a*b, a+b, 2*(a+b)+4, 2*(a+b)-4], f"Aralık en büyük olmalıdır: EBOB({A}, {B}) = {g} m. Çevre {2*(A+B)} m, kapalı bir hatta fidan sayısı aralık sayısına eşittir: {2*(A+B)} ÷ {g} = {2*(a+b)}.", min(2*(A+B)//k for k in range(1, B+1) if A % k == B % k == 0))
@T("bolunebilme")
def _(r):
    a, b, c = sorted(r.sample([4, 5, 6, 8, 9, 10, 12], 3)); e = math.lcm(a, b, c); k = R(r, 1, a-1)
    if e > 180: return
    d = math.ceil((100-k)/e)*e+k
    return S(r, f"{a}, {b} ve {c} ile ayrı ayrı bölündüğünde her seferinde {k} kalanını veren en küçük üç basamaklı doğal sayı kaçtır?", d, [d-k, d+e, d-2*k, d+k], f"Sayıdan {k} çıkarılınca {a}, {b} ve {c} ile tam bölünür. EKOK = {e}. Üç basamaklı en küçük uygun sayı {d-k} + {k} = {d}.", next(x for x in range(100, 1000) if x % a == x % b == x % c == k))

# ---------------- eşitsizlik
@T("esitsizlik")
def _(r):
    a, x1, x2 = R(r, 1, 3), R(r, -6, 3), R(r, 4, 12)
    if (a*(x1+x2)) % 2: return
    b, c = a*(x1+x2)//2, a*(x2-x1)//2; t = r.random() < .5
    if b == 0 or x1 == 0: return
    d = x1+x2 if t else x1*x2
    return S(r, f"|{dogr(a, -b)}| = {c} denklemini sağlayan x değerlerinin {'toplamı' if t else 'çarpımı'} kaçtır?", d, [x1*x2 if t else x1+x2, x2, x1, x2-x1, -d], f"{dogr(a, -b)} = {c} ise x = {y(x2)}; {dogr(a, -b)} = −{c} ise x = {y(x1)}. {'Toplam' if t else 'Çarpım'} {y(d)}.", (sum if t else math.prod)(x for x in range(-60, 61) if abs(a*x-b) == c), eksi=True)
@T("esitsizlik")
def _(r):
    a, c = R(r, 2, 7), R(r, 1, 5); s = R(r, -3, 9); b = R(r, -9, 9); m = a-c
    if m <= 0 or not b: return
    e = b+m*s+R(r, 0, m-1); bu = r.random() < .5
    if not e: return
    # ax+b < cx+e  ->  x < (e-b)/m
    sn = F(e-b, m); d = math.ceil(sn)-1
    return S(r, f"{dogr(a, b)} < {dogr(c, e)} eşitsizliğini sağlayan en büyük x tam sayısı kaçtır?", d, [d+1, d-1, -d], f"{dogr(m)} < {y(e-b)}{', yani x < '+y(sn) if m > 1 else ''}. Sınır dahil olmadığından en büyük tam sayı {y(d)}.", max(x for x in range(-99, 99) if a*x+b < c*x+e), eksi=True)
@T("esitsizlik")
def _(r):
    a, b, t = R(r, 1, 9), R(r, 2, 6), r.random() < .5; L = range(a-b, a+b+1); d = a*(2*b+1) if t else 2*b+1
    return S(r, f"|x − {a}| ≤ {b} eşitsizliğini sağlayan {'x tam sayılarının toplamı kaçtır' if t else 'kaç x tam sayısı vardır'}?", d, [d-1, 2*b, 2*b-1, d+a, d-a, d+2], f"−{b} ≤ x − {a} ≤ {b}, yani {y(a-b)} ≤ x ≤ {a+b}. Bu aralıkta {2*b+1} tam sayı vardır" + (f", ortalaması {a}, toplamı {d}." if t else "."), (sum(x for x in range(-50, 50) if abs(x-a) <= b) if t else sum(abs(x-a) <= b for x in range(-50, 50))))
@T("esitsizlik")
def _(r):
    a, b, k, m = R(r, 1, 6), R(r, 2, 8), R(r, 1, 9), R(r, 1, 3); d = k+m*a-1
    return S(r, f"x bir gerçek sayı ve −{a} < x < {b} olduğuna göre {k} − {dogr(m)} ifadesinin alabileceği en büyük tam sayı değeri kaçtır?", d, [d+1, k+m*b-1, k-m*a, k+m*a+1, d-1], f"−{m} ile çarpınca yön değişir, {k} eklenince {y(k-m*b)} < {k} − {dogr(m)} < {k+m*a} bulunur. Sınır dahil olmadığından en büyük tam sayı {d}.", max(math.floor(k-m*F(i, 60)) for i in range(-60*a+1, 60*b)), eksi=True)
@T("esitsizlik")
def _(r):
    a, c = R(r, -6, 1), R(r, -5, 2); b, e = a+R(r, 4, 9), c+R(r, 4, 9); d = (b-1)-(c+1)
    X, Y = range(a+1, b), range(c+1, e)
    return S(r, f"x ve y tam sayılar olmak üzere {y(a)} < x < {y(b)} ve {y(c)} < y < {y(e)} olduğuna göre x − y farkı en çok kaçtır?", d, [b-c, b-c-1, d-1, (b-1)-(e-1), b-1+c+1], f"Farkın en büyük olması için x en büyük ({y(b-1)}), y en küçük ({y(c+1)}) seçilir: {y(b-1)} − ({y(c+1)}) = {y(d)}.", max(p-q for p in X for q in Y), eksi=True)

# ---------------- küme mantık
@T("kume-mantik")
def _(r):
    o, a, b, h = R(r, 3, 12), R(r, 4, 15), R(r, 4, 15), R(r, 1, 6); N = o+a+b+h; A, B = r.choice([("gitar", "piyano"), ("resim", "seramik")]); ne = {"gitar": "çalıyor", "resim": "yapıyor"}[A]
    M = {"gitar": "çalmıyor", "resim": "yapmıyor"}[A]; t = r.choice([0, 1]); d = o if t == 0 else a
    k = tek(x for x in range(N+1) if (a+o)+(b+o)-x == N-h); k = k if t == 0 else (a+o)-k
    son = {0: {"gitar": "Hem gitar hem piyano çalan", "resim": "Hem resim hem seramik yapan"}[A], 1: {"gitar": "Yalnız gitar çalan", "resim": "Yalnız resim yapan"}[A]}[t]
    return S(r, f"{N} kişilik bir kursta {a+o} kişi {A}, {b+o} kişi {B} {ne}; {h} kişi ikisini de {M}. {son} kaç kişidir?", d, [a+b+2*o-N, b, o, a, N-h], f"En az birini yapan {N-h} kişidir. Kesişim {a+o} + {b+o} − {N-h} = {o}" + ("." if t == 0 else f". Yalnız {A}: {a+o} − {o} = {a}."), k)
@T("kume-mantik")
def _(r):
    n, m = R(r, 4, 8), r.choice([1, 2, 3]); t = r.choice(["az", "cok"]); az = t == "az"
    d = 2**n-sum(math.comb(n, i) for i in range(m)) if az else sum(math.comb(n, i) for i in range(m+1))
    k = sum(1 for z in range(2**n) if (bin(z).count("1") >= m if az else bin(z).count("1") <= m)); L = list(range(m)) if az else list(range(m+1))
    say = " + ".join(str(math.comb(n, i)) for i in L)
    return S(r, f"{n} elemanlı bir kümenin en {'az' if az else 'çok'} {m} elemanlı kaç alt kümesi vardır?", d, [2**n, 2**n-d, math.comb(n, m), d+1, d-1], f"Eleman sayısı {', '.join(map(str, L))} olan alt kümeler toplam {say}{' = '+str(sum(math.comb(n, i) for i in L)) if len(L) > 1 else ''} tanedir." + (f" 2{us(n)} = {2**n} alt kümeden çıkarılır: {d}." if az else ""), k)
@T("kume-mantik")
def _(r):
    A, B = (sorted(r.sample(range(1, 10), R(r, 4, 6))) for _i in "ab"); a, b = set(A), set(B); i, ad = r.choice([(a-b, "A \\ B"), (a & b, "A ∩ B"), (b-a, "B \\ A"), (a | b, "A ∪ B")])
    if len(i) < 2 or not a & b: return
    w = lambda L: "{" + ", ".join(map(str, sorted(L))) + "}"
    k = sum(x for x in range(1, 10) if {"A \\ B": x in a and x not in b, "A ∩ B": x in a and x in b, "B \\ A": x in b and x not in a, "A ∪ B": x in a or x in b}[ad])
    return S(r, f"A = {w(A)} ve B = {w(B)} kümeleri veriliyor. {ad} kümesinin elemanlarının toplamı kaçtır?", sum(i), [sum(a & b), sum(a-b), sum(b-a), sum(a | b), sum(a)], f"{ad} = {w(i)}. Toplam {sum(i)}.", k)
ON = {"p ∧ q": lambda p, q, s: p and q, "p ∨ q": lambda p, q, s: p or q, "p ⇒ q": lambda p, q, s: not p or q, "q ⇒ p": lambda p, q, s: not q or p, "p ⇒ s": lambda p, q, s: not p or s, "s ⇒ q": lambda p, q, s: not s or q, "q ∧ s": lambda p, q, s: q and s, "p ∨ s": lambda p, q, s: p or s, "p′ ∧ q": lambda p, q, s: not p and q, "p ∧ q′": lambda p, q, s: p and not q, "q′ ∨ s": lambda p, q, s: not q or s, "(p ∧ q) ⇒ s": lambda p, q, s: not (p and q) or s, "(p ∨ q) ⇒ s": lambda p, q, s: not (p or q) or s, "p ⇒ (q ∧ s)": lambda p, q, s: not p or (q and s), "p′ ∨ s′": lambda p, q, s: not p or not s, "s ∧ p′": lambda p, q, s: s and not p, "q ∨ s": lambda p, q, s: q or s}
import re
def mantik_deger(n, v):  # bağımsız ikinci hesap: metinden çözümleme
    n = re.sub(r"([pqs])(′?)", lambda m: str(v[m[1]] ^ bool(m[2])), n).replace("∧", "and").replace("∨", "or").replace("⇒", "<=")
    n = re.sub(r"(True|False) (and|or|<=) (True|False)", lambda m: str(eval(m[0])), n); n = n.replace("(", "").replace(")", "")
    return eval(n)
@T("kume-mantik")
def _(r):
    p, q, s = (r.random() < .5 for _i in "pqs"); D = {True: "doğru", False: "yanlış"}; ist = r.random() < .5; L = r.sample(list(ON), len(ON)); uy = [n for n in L if bool(ON[n](p, q, s)) == ist]; de = [n for n in L if bool(ON[n](p, q, s)) != ist]
    if not uy or len(de) < 4 or p == q == s: return
    v = {"p": p, "q": q, "s": s}; d = uy[0]
    return S(r, f"p önermesi {D[p]}, q önermesi {D[q]}, s önermesi {D[s]} olduğuna göre aşağıdaki önermelerden hangisi {D[ist]}dur?".replace("yanlışdur", "yanlıştır"), d, de[:4], f"Değerler yerine yazılır. {d} önermesi {D[ist]}, ötekiler {D[not ist]} çıkar. “İse” bağlacı yalnız doğrudan yanlışa giderken yanlıştır.", tek(n for n in [d]+de[:4] if bool(mantik_deger(n, v)) == ist))

# ---------------- fonksiyon
@T("fonksiyon")
def _(r):
    a, b, c, e, x = R(r, 2, 5), R(r, -6, 6), R(r, 1, 3), R(r, -5, 5), R(r, 1, 6)
    if not b or not e: return
    g = c*x+e; d = a*g+b
    return S(r, f"f(x) = {dogr(a, b)} ve g(x) = {dogr(c, e)} olduğuna göre (f∘g)({x}) kaçtır?", d, [c*(a*x+b)+e, (a*x+b)*g, a*x+b+g, d+a, d-a], f"Önce g({x}) = {y(g)}, sonra f({y(g)}) = {y(d)}.", a*c*x+a*e+b, eksi=True)
@T("fonksiyon")
def _(r):
    a, b, c, e, x = R(r, 2, 4), R(r, -5, 5), R(r, 2, 6), R(r, -6, 9), R(r, 1, 6); z = a*x+b
    if not b or not e or z == x: return
    d = c*x+e
    return S(r, f"f({dogr(a, b)}) = {dogr(c, e)} olduğuna göre f({y(z)}) kaçtır?", d, [c*z+e, a*z+b, d+c, d-c], f"{dogr(a, b)} = {y(z)} ise x = {x}. f({y(z)}) = {c} · {x} {isr(e)} = {y(d)}.", F(c*(z-b), a)+e, eksi=True)
@T("fonksiyon")
def _(r):
    m, n, p, h, k = r.choice([-3, -2, 2, 3, 4, 5]), R(r, -6, 8), R(r, 1, 3), R(r, 2, 4), R(r, 0, 12); q = p+h
    if k in (p, q): return
    d = m*k+n; A, B = m*p+n, m*q+n
    return S(r, f"f doğrusal bir fonksiyondur. f({p}) = {y(A)} ve f({q}) = {y(B)} olduğuna göre f({k}) kaçtır?", d, [d+m, d-m, A+B, d+2*m], f"x {h} arttığında sonuç {y(B-A)} değişiyor, yani 1 artışta {y(m)}. f({k}) = {y(d)}.", A+F((B-A)*(k-p), q-p), eksi=True)
@T("fonksiyon")
def _(r):
    a, b, x = R(r, 2, 7), R(r, -9, 9), R(r, 1, 9); N = a*x+b
    if not b: return
    return S(r, f"f(x) = {dogr(a, b)} olduğuna göre f⁻¹({y(N)}) kaçtır?", x, [x+1, x+2], f"{dogr(a, b)} = {y(N)} denklemi çözülür: {dogr(a)} = {y(N-b)}, x = {x}.", tek(v for v in range(-99, 99) if a*v+b == N))
@T("fonksiyon")
def _(r):
    a, b, x = R(r, 6, 16)*5, R(r, 4, 9)*5, R(r, 3, 14); N = a+b*x
    return S(r, f"Bir takside açılış ücreti {a} TL, kilometre başına ücret {b} TL’dir. {N} TL ödeyen yolcu kaç kilometre gitmiştir?", x, [N//b, N//(a+b)], f"{b}x + {a} = {N} ise {b}x = {N-a} ve x = {x}.", tek(v for v in range(200) if a+b*v == N))

# ---------------- problem
@T("problem")
def _(r):
    x, a = R(r, 4, 20), R(r, 2, 4); c = a+R(r, 1, 3); b = R(r, 2, 15); e = c*x-a*x-b
    if e <= 0: return
    return S(r, f"Bir sayının {a} katının {b} fazlası, aynı sayının {c} katının {e} eksiğine eşittir. Bu sayı kaçtır?", x, [b+e], f"{a}x + {b} = {c}x − {e} ise {dogr(c-a)} = {b+e}{f' ve x = {x}' if c-a > 1 else ''}.", tek(v for v in range(300) if a*v+b == c*v-e))
@T("problem")
def _(r):
    k, c, t = r.choice([2, 3]), R(r, 4, 14), R(r, 2, 12); A = k*(c+t)-t
    if not 20 <= A-c <= 40: return
    return S(r, f"Bir anne {A}, çocuğu {c} yaşındadır. Kaç yıl sonra annenin yaşı çocuğun yaşının {k} katı olur?", t, [c+t, t+k], f"t yıl sonra {A} + t = {k} · ({c} + t) olur. Buradan t = {t}.", tek(v for v in range(90) if A+v == k*(c+v)))
@T("problem")
def _(r):
    a, m = R(r, 5, 25), R(r, 4, 20); N, W = a+m, 4*a+2*m; x = r.random() < .5
    return S(r, f"Bir otoparkta araba ve iki tekerlekli motosiklet olmak üzere {N} araç, toplam {W} tekerlek vardır. Kaç {'araba' if x else 'motosiklet'} vardır?", a if x else m, [m if x else a], f"Hepsi motosiklet olsaydı {2*N} tekerlek olurdu. Fazladan {W-2*N} tekerlek arabalardan gelir, araba sayısı {W-2*N} ÷ 2 = {a}" + ("." if x else f", motosiklet sayısı {N} − {a} = {m}."), tek((v if x else N-v) for v in range(N+1) if 4*v+2*(N-v) == W))
@T("problem")
def _(r):
    s, a, b = R(r, 6, 16), R(r, 3, 6), R(r, 1, 5); c = a+r.choice([1, 2]); e = c*s-a*s-b
    if not 0 < e < c: return
    return S(r, f"Bir salondaki sıralara {a} kişi otursa {b} kişi ayakta kalıyor, {c} kişi otursa {e} kişilik yer boş kalıyor. Salonda kaç kişi vardır?".replace("sıralara", "sıraların her birine"), a*s+b, [s, a*s, c*s, a*s-b], f"Sıra sayısı s olsun: {a}s + {b} = {c}s − {e} ise s = {s}. Kişi sayısı {a} · {s} + {b} = {a*s+b}.", tek(n for n in range(300) if (n-b) % a == 0 and (n+e) % c == 0 and (n-b)//a == (n+e)//c > 0))
@T("problem")
def _(r):
    k, d, a, b, e = R(r, 2, 9)*5, R(r, 4, 14)*5, R(r, 2, 4), R(r, 2, 3), R(r, 3, 5); P, Q = a*k+b*d, k+e*d
    if k == d or a*e == b: return
    return S(r, f"{a} kalem ile {b} defter {P} TL, 1 kalem ile {e} defter {Q} TL’dir. Bir defter kaç TL’dir?", d, [k, d+k], f"İkinci bilgi {a} ile çarpılır: {a} kalem + {a*e} defter = {a*Q}. Birincisi çıkarılınca {a*e-b} defter = {a*Q-P}, bir defter {d} TL.", tek(v for v in range(1, 400) if Q-e*v > 0 and a*(Q-e*v)+b*v == P), adim=5)
@T("problem")
def _(r):
    b, f = R(r, 10, 40), R(r, 3, 25); a = b+f; x = r.random() < .5
    return S(r, f"Toplamları {a+b}, farkları {f} olan iki sayıdan {'büyüğü' if x else 'küçüğü'} kaçtır?", a if x else b, [b if x else a, (a+b)//2], f"{'Toplama fark eklenip' if x else 'Toplamdan fark çıkarılıp'} ikiye bölünür: ({a+b} {'+' if x else '−'} {f}) ÷ 2 = {a if x else b}.", tek((v if x else a+b-v) for v in range(200) if v-(a+b-v) == f))
@T("problem")
def _(r):
    x, B = R(r, 5, 40), R(r, 20, 90); A = B+2*x
    return S(r, f"Ece’nin {A} TL’si, Mert’in {B} TL’si vardır. Ece, Mert’e kaç TL verirse paraları eşit olur?", x, [2*x, A-B, (A+B)//2], f"Fark {A-B} TL’dir. Ece verdikçe biri azalıp diğeri arttığı için farkın yarısı verilir: {x} TL.", tek(v for v in range(A) if A-v == B+v))
@T("problem")
def _(r):
    a, b = r.choice([(3, 6), (4, 12), (6, 12), (10, 15), (12, 6), (20, 30), (12, 24), (15, 30), (18, 9), (10, 40), (20, 5), (24, 8), (30, 6), (21, 28), (12, 36), (30, 45), (40, 60), (14, 35)]); d = F(a*b, a+b)
    if d.denominator > 1: return
    return S(r, f"Bir işi Can tek başına {a} günde, Derya tek başına {b} günde bitiriyor. İkisi birlikte çalışırsa iş kaç günde biter?", d, [F(a+b, 2) if (a+b) % 2 == 0 else a+b, a+b, abs(a-b)], f"Bir günde işin {{1/{a}}} + {{1/{b}}} = {y(F(1, a)+F(1, b))} kadarı biter. İşin tamamı {y(d)} gün sürer.", next(g for g in range(1, 99) if g*(b+a) == a*b))
@T("problem")
def _(r):
    N, a, b = r.choice([20, 25, 30, 40, 50]), r.choice([4, 5]), r.choice([1, 2]); D = R(r, N//2+1, N-3); P = a*D-b*(N-D)
    return S(r, f"{N} soruluk bir yarışmada her doğru cevap {a} puan kazandırıyor, her yanlış cevap {b} puan kaybettiriyor. Bütün soruları cevaplayıp {P} puan alan yarışmacının kaç cevabı doğrudur?", D, [N-D, P//a], f"Hepsi doğru olsaydı {a*N} puan alırdı. Her yanlış {a+b} puan eksiltir: ({a*N} − {P}) ÷ {a+b} = {N-D} yanlış, {D} doğru.", tek(v for v in range(N+1) if a*v-b*(N-v) == P))
@T("problem")
def _(r):
    A, C, x, z = R(r, 5, 9)*10, R(r, 2, 4)*10, R(r, 12, 60), R(r, 10, 60); N, P = x+z, A*x+C*z
    return S(r, f"Yetişkin bileti {A} TL, çocuk bileti {C} TL olan bir müzeye bir günde {N} kişi girmiş ve {P} TL toplanmıştır. Kaç çocuk bileti satılmıştır?", z, [x], f"Hepsi yetişkin olsaydı {A*N} TL toplanırdı. Eksik {A*N-P} TL, çocuk başına {A-C} TL farktan gelir: {A*N-P} ÷ {A-C} = {z}.", tek(N-v for v in range(N+1) if A*v+C*(N-v) == P))
@T("problem")
def _(r):
    a, b, k = R(r, 8, 40), R(r, 3, 20), r.choice([2, 3]); B, C = a+b, k*(a+b); N = a+B+C
    return S(r, f"Üç kardeşten ortancanın bilyesi en küçüğün bilyesinden {b} fazla, en büyüğün bilyesi ortancanın bilyesinin {k} katıdır. Toplam {N} bilyeleri olduğuna göre en küçüğün kaç bilyesi vardır?", a, [B, N//3], f"En küçük x olsun: x + (x + {b}) + {k} · (x + {b}) = {N}. {k+2}x = {N-(k+1)*b}, x = {a}.", tek(v for v in range(N) if v+(v+b)+k*(v+b) == N))
@T("problem")
def _(r):
    L, a, b, u = r.choice([8, 10, 12, 15]), R(r, 2, 6)*5, R(r, 7, 12)*5, R(r, 3, 14); P = L*a+u*b
    return S(r, f"Bir ilçede suyun ilk {L} metreküpü metreküp başına {a} TL, sonraki her metreküpü {b} TL’dir. {P} TL fatura gelen evde kaç metreküp su kullanılmıştır?", L+u, [u, P//a, P//b], f"İlk {L} metreküp {L*a} TL tutar. Kalan {P-L*a} TL, {P-L*a} ÷ {b} = {u} metreküp eder. Toplam {L+u}.", tek(v for v in range(200) if min(v, L)*a+max(0, v-L)*b == P))
@T("problem")
def _(r):
    x, a, b = R(r, 3, 20), R(r, 2, 6), R(r, 2, 5); N = (x+a)*b-a
    return S(r, f"Aklımdan bir sayı tuttum. Önce {a} ekledim, sonucu {b} ile çarptım, sonra {a} çıkardım ve {N} buldum. Tuttuğum sayı kaçtır?", x, [x+a, (N+a)//b, (N-a)//b], f"Sondan geriye gidilir: {N} + {a} = {N+a}, {N+a} ÷ {b} = {x+a}, {x+a} − {a} = {x}.", tek(v for v in range(N+9) if (v+a)*b-a == N))

# ---------------- oran
@T("oran")
def _(r):
    p, q = sorted(r.sample(range(2, 10), 2)); k = R(r, 3, 15)
    if math.gcd(p, q) > 1: return
    return S(r, f"{{a/b}} = {{{p}/{q}}} ve a + b = {k*(p+q)} olduğuna göre b − a kaçtır?", k*(q-p), [k*p, k*q, k], f"a = {p}k, b = {q}k yazılır. {p+q}k = {k*(p+q)} ise k = {k}. b − a = {q-p} · {k} = {k*(q-p)}.", tek(b-a for a in range(1, 400) for b in [k*(p+q)-a] if b > 0 and a*q == b*p))
@T("oran")
def _(r):
    a, g, b = R(r, 3, 15), R(r, 4, 20), R(r, 2, 20)
    if a == b or a*g % b: return
    return S(r, f"Aynı hızda çalışan {a} işçi bir işi {g} günde bitiriyor. Aynı hızda çalışan {b} işçi bu işi kaç günde bitirir?", a*g//b, [round(F(b*g, a)), g+a-b, abs(a-b)], f"İşçi sayısı ile süre ters orantılıdır: {a} · {g} = {b} · x, x = {a*g//b}.", tek(v for v in range(1, 400) if F(1, a*g)*b*v == 1))
@T("oran")
def _(r):
    p = sorted(r.sample(range(2, 9), 3)); k = R(r, 4, 30)*10; N = k*sum(p); i = r.choice([0, 2])
    return S(r, f"{N} TL, üç kişiye {p[0]}, {p[1]} ve {p[2]} sayılarıyla doğru orantılı olarak paylaştırılıyor. En {'çok' if i else 'az'} alan kaç TL alır?", k*p[i], [k*p[1], k*p[2-i], k, N//3 if N % 3 == 0 else k*(p[i]+1)], f"Toplam {sum(p)} pay vardır, bir pay {N} ÷ {sum(p)} = {k} TL. {p[i]} · {k} = {k*p[i]}.", N*F(p[i], sum(p)), adim=k)
@T("oran")
def _(r):
    a, b, c = R(r, 2, 12), R(r, 3, 15), R(r, 2, 15)
    if a == c or a*b % c: return
    return S(r, f"x ile y ters orantılıdır. x = {a} iken y = {b} olduğuna göre x = {c} iken y kaçtır?", a*b//c, [b+a-c, round(F(b*c, a))], f"Ters orantıda çarpım sabittir: {a} · {b} = {a*b}. {a*b} ÷ {c} = {a*b//c}.", tek(v for v in range(1, 400) if c*v == a*b))
@T("oran")
def _(r):
    o, c = r.choice([50, 200, 250, 300, 400, 500]), R(r, 2, 18); d = F(o*c, 100)
    if d.denominator > 2: return
    return S(r, f"Ölçeği 1 : {o} 000 olan bir haritada aralarındaki uzaklık {c} cm olan iki kasabanın gerçek uzaklığı kaç kilometredir?", d, [d*10, d/10 if (d*10).denominator == 1 and d.denominator == 1 else d+2, d*2, d+5], f"{c} · {o} 000 = {bin_(o*c*1000)} cm. 100 000 cm 1 km olduğundan uzaklık {on(d)} km.", F(c*o*1000, 100000), yaz=on)

# ---------------- yüzde
@T("yuzde")
def _(r):
    N, a, b = R(r, 2, 20)*100, r.choice([10, 20, 25, 30, 40, 50]), r.choice([10, 20, 25, 30, 40, 50]); d = N*F(100+a, 100)*F(100-b, 100)
    if d.denominator > 1: return
    return S(r, f"{N} TL’lik bir ürüne önce %{a} zam, sonra zamlı fiyat üzerinden %{b} indirim yapılıyor. Son fiyat kaç TL olur?", d, [N*F(100+a-b, 100), N*F(100+a, 100), N*F(100-b, 100), N], f"Zamlı fiyat {N*(100+a)//100} TL. İndirim {y(N*F(100+a, 100)*F(b, 100))} TL, son fiyat {d} TL.", N+F(N*a, 100)-F(b, 100)*(N+F(N*a, 100)), adim=10)
@T("yuzde")
def _(r):
    M, a, z = R(r, 4, 40)*20, r.choice([10, 20, 25, 30, 40, 50]), r.random() < .4; P = M*F(100-a if z else 100+a, 100)
    if P.denominator > 1: return
    return S(r, f"Bir satıcı bir ürünü %{a} {'zararla' if z else 'kârla'} {P} TL’ye satıyor. Ürünün maliyeti kaç TL’dir?", M, [v for v in (P*F(100-a, 100), P*F(100+a, 100), P+a, P-a) if v.denominator == 1], f"Satış fiyatı maliyetin %{100-a if z else 100+a} kadarıdır. Maliyet {P} · 100 ÷ {100-a if z else 100+a} = {M}.", tek(v for v in range(1, 2000) if 100*P == v*(100-a if z else 100+a)), adim=20)
@T("yuzde")
def _(r):
    o, m, e = r.choice([10, 15, 20, 25, 30, 40]), R(r, 2, 12)*50, R(r, 1, 12)*50; d = F(o*m, m+e)
    if d.denominator > 1 or d == o: return
    t = F(o*m, 100)
    if t.denominator > 1: return
    return S(r, f"Tuz oranı %{o} olan {m} g tuzlu suya {e} g saf su ekleniyor. Yeni karışımın tuz oranı yüzde kaçtır?", d, [F(o, 2) if o % 2 == 0 else o-1, o], f"Tuz miktarı {t} g olarak kalır, toplam {m+e} g olur. {t} ÷ {m+e} = %{d}.", 100*t/(m+e))
@T("yuzde")
def _(r):
    a, b = r.sample([10, 15, 20, 25, 30, 40, 50, 60], 2); m, n = R(r, 1, 6)*100, R(r, 1, 6)*100; d = F(a*m+b*n, m+n)
    if d.denominator > 1 or m == n: return
    return S(r, f"Şeker oranı %{a} olan {m} g şerbet ile şeker oranı %{b} olan {n} g şerbet karıştırılıyor. Karışımın şeker oranı yüzde kaçtır?", d, [F(a+b, 2) if (a+b) % 2 == 0 else a+b, F(a*n+b*m, m+n) if F(a*n+b*m, m+n).denominator == 1 else a], f"Şeker {a*m//100} + {b*n//100} = {(a*m+b*n)//100} g, toplam {m+n} g. Oran %{d}.", 100*(F(a, 100)*m+F(b, 100)*n)/(m+n))
@T("yuzde")
def _(r):
    N, a, b = R(r, 4, 40)*10, *r.sample([10, 20, 30, 40, 60, 70, 80, 90], 2); A, B = N*a//100, N*b//100
    return S(r, f"%{a} kadarı {A} olan sayının %{b} kadarı kaçtır?", B, [N, A+b-a, A], f"Sayının %10 kadarı {A} ÷ {a//10} = {N//10}. %{b} kadarı {b//10} · {N//10} = {B}.", A*F(b, a), adim=N//10)

# ---------------- hareket
@T("hareket")
def _(r):
    v, s, dk = r.choice([60, 72, 75, 80, 84, 90, 96, 100, 108, 120]), R(r, 1, 4), r.choice([10, 15, 20, 30, 40, 45, 50]); d = v*(s+F(dk, 60))
    if d.denominator > 1: return
    return S(r, f"Saatte {v} km sabit hızla giden bir araç {s} saat {dk} dakikada kaç kilometre yol alır?", d, [v*s, v*(s+1), round(v*(s+F(dk, 100))), v*s+dk], f"{s} saatte {v*s} km, {dk} dakikada {v} · {y(F(dk, 60))} = {d-v*s} km. Toplam {d} km.", F(v, 60)*(60*s+dk), adim=5)
@T("hareket")
def _(r):
    a, b, t = R(r, 4, 11)*10, R(r, 4, 11)*10, R(r, 2, 6)
    if a == b: return
    return S(r, f"Aralarında {(a+b)*t} km olan iki araç, saatte {a} km ve {b} km sabit hızlarla aynı anda birbirine doğru yola çıkıyor. Kaç saat sonra karşılaşırlar?", t, [], f"Aradaki uzaklık her saat {a} + {b} = {a+b} km azalır. {(a+b)*t} ÷ {a+b} = {t}.", next(h for h in range(1, 50) if a*h+b*h == (a+b)*t))
@T("hareket")
def _(r):
    b, f, t = R(r, 4, 9)*10, R(r, 1, 4)*10, R(r, 2, 6)
    return S(r, f"Saatte {b+f} km hızla giden bir araç, {f*t} km önünde aynı yönde saatte {b} km hızla giden bir araca kaç saat sonra yetişir?", t, [], f"Aradaki fark her saat {f} km azalır. {f*t} ÷ {f} = {t}.", next(h for h in range(1, 50) if (b+f)*h == f*t+b*h))
@T("hareket")
def _(r):
    a, b = r.sample([20, 30, 40, 60, 80, 90, 120, 45, 72, 36, 180], 2); d = F(2*a*b, a+b)
    if d.denominator > 1 or max(a, b) > 3*min(a, b): return
    o = math.lcm(a, b); o = o if o >= 100 else o*2
    return S(r, f"Bir araç A kentinden B kentine saatte {a} km hızla gidip aynı yoldan saatte {b} km hızla dönüyor. Gidiş dönüşteki ortalama hızı saatte kaç kilometredir?", d, [F(a+b, 2) if (a+b) % 2 == 0 else a+b, d+5, d-4], f"Yol {o} km seçilirse gidiş {o//a}, dönüş {o//b} saat sürer. {2*o} ÷ {o//a+o//b} = {d}.", F(2*o, o//a+o//b), adim=2)
@T("hareket")
def _(r):
    v, t, tr = r.choice([10, 15, 20, 25, 30]), R(r, 10, 40), R(r, 8, 25)*10; tn = v*t-tr
    if tn < tr or tn % 10: return
    return S(r, f"Uzunluğu {tr} m olan bir tren, uzunluğu {tn} m olan bir tünele saniyede {v} m sabit hızla giriyor. Trenin önünün tünele girmesinden arkasının çıkmasına kadar kaç saniye geçer?", t, [x for x in (F(tn, v), F(tn-tr, v)) if x.denominator == 1], f"Alınan yol tünel ile trenin uzunlukları toplamıdır: {tn} + {tr} = {v*t} m. {v*t} ÷ {v} = {t}.", next(h for h in range(1, 200) if v*h-tr == tn))
@T("hareket")
def _(r):
    v, t = R(r, 5, 10)*10, R(r, 3, 6); y1 = v-r.choice([10, 20]); d = F(v*t-y1, t-1)
    if d.denominator > 1: return
    return S(r, f"Bir sürücü {v*t} km’lik yolu saatte {v} km sabit hızla gitmeyi planlıyor. İlk bir saat {y1} km hızla gittiğine göre, yolu planladığı sürede bitirmesi için kalan yolda saatteki hızı kaç kilometre olmalıdır?", d, [v, 2*v-y1, v+5], f"Planlanan süre {t} saattir. Kalan {v*t-y1} km, {t-1} saatte gidilmelidir: {d}.", tek(h for h in range(1, 400) if y1+h*(t-1) == v*t), adim=5)

# ---------------- tekrar
GUN = ["pazartesi", "salı", "çarşamba", "perşembe", "cuma", "cumartesi", "pazar"]
@T("tekrar")
def _(r):
    g, n, ileri = R(r, 0, 6), R(r, 40, 400), r.random() < .7; k = n % 7
    if not k: return
    d = GUN[(g+k if ileri else g-k) % 7]; j = g
    for _i in range(n): j = (j+(1 if ileri else 6)) % 7
    return S(r, f"Bugün günlerden {GUN[g]} olduğuna göre {n} gün {'sonra' if ileri else 'önce'} günlerden hangisidir?", d, GUN, f"{n} = 7 · {n//7} + {k}. {GUN[g].capitalize()} gününden {k} gün {'ileri' if ileri else 'geri'} sayılır: {d}.", GUN[j])
@T("tekrar")
def _(r):
    w, n = r.choice(["KALEM", "DENİZ", "YILDIZ", "MASKE", "ÇİZGE", "TAVŞAN", "BULUT", "SİMİT", "GÜNEŞ", "ORMAN", "KÖPRÜ", "FINDIK"]), R(r, 50, 400); L = len(w); k = n % L; d = w[k-1]
    yan = list(dict.fromkeys(w)); yan = yan + [c for c in "RSTN" if c not in yan]
    return S(r, f"{w} sözcüğü boşluk bırakılmadan art arda yazılıyor: {w}{w}… Baştan {n}. harf aşağıdakilerden hangisidir?", d, yan, f"{n} = {L} · {n//L} + {k}. " + (f"Kalan {k} olduğundan sözcüğün {k}. harfi aranır: {d}." if k else f"Kalan 0 olduğundan sözcüğün son harfi aranır: {d}."), (w*200)[n-1])
@T("tekrar")
def _(r):
    a, b, n = R(r, 3, 9), R(r, 2, 6), R(r, 50, 200); p = a+b; d = n//p*a+min(n % p, a)
    return S(r, f"Bir ışık {a} saniye yanıp {b} saniye sönüyor ve bu düzen hiç bozulmadan sürüyor. Işık yanmaya başladığı andan itibaren ilk {n} saniyede toplam kaç saniye yanık kalır?", d, [n//p*a, n//p*b+n % p, n//p*a+n % p, d+a], f"Bir tur {p} saniyedir. {n} = {p} · {n//p} + {n%p}. Tam turlarda {n//p*a} saniye, artan {n%p} saniyede {min(n%p, a)} saniye yanar. Toplam {d}.", sum(t % p < a for t in range(n)))
@T("tekrar")
def _(r):
    a, n = r.choice([2, 3, 7, 8, 4, 9, 13, 17]), R(r, 20, 300); c = []; x = a % 10
    while x not in c: c.append(x); x = x*a % 10
    d = c[(n-1) % len(c)]; yan = [v for v in c if v != d]+[v for v in (5, 6, 1, 0, 2) if v not in c]
    k = n % len(c)
    return S(r, f"{a}{us(n)} sayısının birler basamağındaki rakam kaçtır?", d, yan, f"Kuvvetlerin birler basamağı {', '.join(map(str, c))} diye tekrar eder. {n} sayısının {len(c)} ile bölümünden kalan {k}, " + (f"listenin {k}. elemanı {d}." if k else f"kalan 0 olduğundan listenin son elemanı {d}."), pow(a, n, 10), ust=9)
@T("tekrar")
def _(r):
    a, n, t = R(r, 2, 8), R(r, 8, 40), r.choice([0, 1, 2]); d = [n+1, 2*(n+1), n-1][t]
    s = [f"{a*n} m uzunluğundaki düz bir yolun bir kenarına, iki ucu da dahil olmak üzere {a} m arayla fidan dikiliyor. Kaç fidan gerekir?", f"{a*n} m uzunluğundaki düz bir yolun iki kenarına da, uçlar dahil olmak üzere {a} m arayla direk dikiliyor. Kaç direk gerekir?", f"Aralarında {a*n} m olan iki evin arasına, evlerin yanına dikmeden {a} m arayla ağaç dikiliyor. Kaç ağaç gerekir?"][t]
    return S(r, s, d, [n, n+1, 2*n, n-1], f"{a*n} ÷ {a} = {n} aralık vardır. " + ["Uçlar dahil olduğundan bir eklenir: %d." % d, "Uçlar dahil bir kenarda %d, iki kenarda %d direk gerekir." % (n+1, d), "Uçlar dahil olmadığından bir çıkarılır: %d." % d][t], [len(range(0, a*n+1, a)), 2*len(range(0, a*n+1, a)), len(range(a, a*n, a))][t])
@T("tekrar")
def _(r):
    a, g, b = R(r, 1, 9), R(r, 0, 6), R(r, 15, 30); k = (b-a) % 7
    if not k: return
    j = g
    for _i in range(b-a): j = (j+1) % 7
    return S(r, f"Bir ayın {a}. günü {GUN[g]} olduğuna göre aynı ayın {b}. günü hangi gündür?", GUN[(g+k) % 7], GUN, f"Aradan {b-a} gün geçer. {b-a} sayısının 7 ile bölümünden kalan {k}. {GUN[g].capitalize()} gününden {k} gün sonrası {GUN[(g+k) % 7]}.", GUN[j])

# ---------------- istatistik
@T("istatistik")
def _(r):
    L = r.sample(range(3, 30), 4); x = R(r, 3, 30)
    if (sum(L)+x) % 5 or x in L: return
    o = (sum(L)+x)//5
    return S(r, f"{', '.join(map(str, L))} ve x sayılarının aritmetik ortalaması {o} olduğuna göre x kaçtır?", x, [o], f"Toplam 5 · {o} = {5*o} olmalıdır. Bilinenlerin toplamı {sum(L)}, x = {x}.", tek(v for v in range(200) if F(sum(L)+v, 5) == o))
@T("istatistik")
def _(r):
    n = r.choice([5, 6, 7, 8]); L = [R(r, 2, 20) for _i in range(n)]; s = sorted(L); d = F(s[(n-1)//2]+s[n//2], 2)
    if L == s or d.denominator > 1: return
    h = F(L[(n-1)//2]+L[n//2], 2)
    return S(r, f"{', '.join(map(str, L))} veri grubunun medyanı (ortancası) kaçtır?", d, [h] if h.denominator == 1 else [], f"Küçükten büyüğe: {', '.join(map(str, s))}. " + (f"Ortadaki değer {d}." if n % 2 else f"Ortadaki iki değer {s[n//2-1]} ve {s[n//2]}, ortalamaları {d}."), F(__import__("statistics").median(L)))
@T("istatistik")
def _(r):
    a, b = r.choice([30, 36, 40, 45, 60, 72, 80, 90, 108, 120, 135, 144, 150]), R(r, 4, 30)*3; N = F(b*360, a); ters = r.random() < .5
    if N.denominator > 1 or N > 900: return
    if ters: return S(r, f"{N} kişinin katıldığı bir anketin daire grafiğinde bir seçenek {a}° açılı dilimle gösteriliyor. Bu seçeneği kaç kişi işaretlemiştir?", b, [a, N//4 if N % 4 == 0 else b+6, N-b], f"Dilim bütünün {a} ÷ 360 = {y(F(a, 360))} kadarıdır. {N} · {y(F(a, 360))} = {b}.", N*F(a, 360), adim=3)
    return S(r, f"Bir daire grafiğinde {a}° açılı dilim {b} öğrenciyi gösteriyor. Grafiğin tamamı kaç öğrenciyi gösterir?", N, [N-b, N+b, a*2], f"Dilim bütünün {y(F(a, 360))} kadarıdır. Tamamı {b} ÷ {y(F(a, 360))} = {N}.", tek(v for v in range(1, 1000) if v*a == b*360), adim=10)
@T("istatistik")
def _(r):
    n, a, b = R(r, 4, 9), R(r, 8, 30), R(r, 8, 30); x = n*a-(n-1)*b
    if a == b or not 1 <= x <= 99: return
    return S(r, f"{n} sayının aritmetik ortalaması {a}. Bu sayılardan biri çıkarılınca kalanların ortalaması {b} oluyor. Çıkarılan sayı kaçtır?".replace(f"ortalaması {a}. Bu", f"ortalaması {a} olup bu"), x, [a+b, abs(a-b), a], f"İlk toplam {n} · {a} = {n*a}, kalanların toplamı {n-1} · {b} = {(n-1)*b}. Fark {x}.", tek(v for v in range(200) if F(n*a-v, n-1) == b))
@T("istatistik")
def _(r):
    a, b, p, q = R(r, 5, 25), R(r, 5, 25), R(r, 50, 90), R(r, 50, 90); d = F(a*p+b*q, a+b)
    if d.denominator > 1 or a == b or abs(p-q) < 5: return
    return S(r, f"Bir sınıftaki {a} kızın not ortalaması {p}, {b} erkeğin not ortalaması {q} olduğuna göre sınıfın not ortalaması kaçtır?", d, [F(p+q, 2) if (p+q) % 2 == 0 else (p+q+1)//2], f"Notların toplamı {a} · {p} + {b} · {q} = {a*p+b*q}, öğrenci sayısı {a+b}. Ortalama {d}.", F(sum([p]*a+[q]*b), a+b))
@T("istatistik")
def _(r):
    L = [R(r, 2, 15) for _i in range(7)]; m = [v for v in set(L) if L.count(v) == max(map(L.count, L))]
    if len(m) > 1 or max(map(L.count, L)) < 2: return
    a = max(L)-min(L); d = a+m[0]
    return S(r, f"{', '.join(map(str, L))} veri grubunun açıklığı ile tepe değerinin (modunun) toplamı kaçtır?", d, [a, m[0], max(L)+m[0], sorted(L)[3]+a], f"Açıklık {max(L)} − {min(L)} = {a}. En çok tekrar eden değer {m[0]}. Toplam {d}.", sorted(L)[-1]-sorted(L)[0]+__import__("statistics").mode(L))

# ---------------- olasılık
@T("olasilik")
def _(r):
    n = R(r, 4, 7); sif = r.random() < .5; L = list(range(0 if sif else 1, n+(0 if sif else 1))); b = r.choice([3, 3, 4]) if n > 4 else 3; cf = r.random() < .5 and not sif
    d = math.perm(n, b) if not sif else (n-1)*math.perm(n-1, b-1)
    P = [p for p in I.permutations(L, b) if p[0]]; c = f"{' · '.join(str(n-i) for i in range(b))} = {d}."
    if cf: cs = [v for v in L if v % 2 == 0]; d = len(cs)*math.perm(n-1, b-1); P = [p for p in P if p[-1] % 2 == 0]; c = f"Birler basamağı {len(cs)} yolla seçilir. Öteki basamaklar {' · '.join(str(n-1-i) for i in range(b-1))} = {math.perm(n-1, b-1)} yolla doldurulur. Toplam {d}."
    if sif: c = f"İlk basamak 0 olamaz, {n-1} seçenek vardır. Kalan basamaklar {' · '.join(str(n-1-i) for i in range(b-1))} yolla doldurulur. Toplam {d}."
    return S(r, f"{', '.join(map(str, L))} rakamları kullanılarak rakamları birbirinden farklı, {'üç' if b == 3 else 'dört'} basamaklı kaç {'çift ' if cf else ''}doğal sayı yazılabilir?", d, [n**b, math.perm(n, b), math.comb(n, b), d*2, d//2], c, len(P), adim=6)
@T("olasilik")
def _(r):
    n, k = R(r, 5, 10), r.choice([2, 3]); ne = r.choice(["kişilik bir gruptan {} kişilik bir ekip", "farklı kitap arasından {} kitap", "soruluk bir sınavdan cevaplanacak {} soru"]).format(k); d = math.comb(n, k)
    return S(r, f"{n} {ne} kaç farklı şekilde seçilebilir?", d, [math.perm(n, k), n*k, math.comb(n, k-1), d+n], f"Sıra önemli değildir: ({' · '.join(str(n-i) for i in range(k))}) ÷ {math.factorial(k)} = {d}.", sum(1 for _i in I.combinations(range(n), k)), adim=5)
@T("olasilik")
def _(r):
    a, b = R(r, 2, 7), R(r, 2, 7); n = a+b; t = r.choice([0, 1, 2]); C = list(I.combinations([0]*a+[1]*b, 2)); tum = math.comb(n, 2)
    if a == b: return
    u = [math.comb(a, 2), a*b, math.comb(a, 2)+math.comb(b, 2)][t]; k = F(sum([sum(c) == 0, sum(c) == 1, sum(c) != 1][t] for c in C), len(C)); d = F(u, tum)
    return S(r, f"Bir torbada {a} mavi, {b} kırmızı özdeş top vardır. Torbadan aynı anda rastgele çekilen iki topun {['ikisinin de mavi', 'farklı renkte', 'aynı renkte'][t]} olma olasılığı kaçtır?", d, [1-d, F(a*a, n*n), F(a, n), F(u, n*n), d/2, F(b, n)], f"Bütün durumlar {tum} tanedir. İstenen durumlar {[str(u), f'{a} · {b} = {u}', f'{math.comb(a, 2)} + {math.comb(b, 2)} = {u}'][t]} tanedir. Olasılık {y(d)}.", k, ust=F(99, 100))
@T("olasilik")
def _(r):
    Z = [(a, b) for a in range(1, 7) for b in range(1, 7)]; t, n = r.choice([0, 1, 2, 3]), R(r, 4, 10); f = [lambda a, b: a+b == n, lambda a, b: a+b > n, lambda a, b: a+b < n, lambda a, b: abs(a-b) == n-3][t]
    if t == 3 and n > 8: return
    u = [z for z in Z if f(*z)]; d = F(len(u), 36); m = n-3
    fm = [6-abs(n-7), 36-sum(6-abs(j-7) for j in range(2, n+1)), sum(6-abs(j-7) for j in range(2, n)), 6 if m == 0 else 2*(6-m)][t]
    s = [f"toplamının {n}", f"toplamının {n} sayısından büyük", f"toplamının {n} sayısından küçük", f"farkının {m}"][t]
    return S(r, f"İki zar birlikte atılıyor. Üst yüze gelen sayıların {s} olma olasılığı kaçtır?", d, [d+F(1, 36), d-F(1, 36), d+F(1, 12), d+F(1, 18), F(1, 6), d+F(1, 9)], f"36 durumdan {len(u)} tanesi uygundur" + (": " + ", ".join(f"({a}, {b})" for a, b in u) if len(u) <= 6 else "") + "." + (f" Olasılık {y(d)}."), F(fm, 36), ust=F(35, 36))
@T("olasilik")
def _(r):
    a, b, c = R(r, 2, 6), R(r, 2, 6), R(r, 2, 5); t = r.random() < .5
    if t: return S(r, f"A kentinden B kentine {a}, B kentinden C kentine {b} farklı yol vardır. A kentinden C kentine gidip yine B kentinden geçerek dönen biri, gittiği yolların hiçbirini dönüşte kullanmayacaktır. Bu yolculuk kaç farklı şekilde yapılabilir?", a*b*(a-1)*(b-1), [a*b, (a*b)**2, 2*a*b, a*b*(a-1)+b, a*b*(a*b-1)], f"Gidiş {a} · {b} yolla, dönüş birer yol eksileceği için {b-1} · {a-1} yolla yapılır. Çarpım {a*b*(a-1)*(b-1)}.", sum(1 for p in I.product(range(a), range(b), range(b), range(a)) if p[1] != p[2] and p[0] != p[3]), adim=4)
    return S(r, f"{a} farklı çorba, {b} farklı ana yemek ve {c} farklı tatlı sunan bir lokantada her çeşitten birer tane seçen biri kaç farklı menü oluşturabilir?", a*b*c, [a+b+c, a*b+c, a*b, a*b*c+c], f"Seçimler birbirinden bağımsızdır: {a} · {b} · {c} = {a*b*c}.", sum(1 for _i in I.product(range(a), range(b), range(c))), adim=2)
@T("olasilik")
def _(r):
    n, t, ne = R(r, 3, 5), r.choice([0, 1, 2]), r.choice([("tura", "yazı"), ("yazı", "tura")]); P = list(I.product((0, 1), repeat=n)); m = R(r, 1, n-1)
    f = [lambda p: sum(p) >= 1, lambda p: sum(p) == m, lambda p: 0 < sum(p) < n][t]; d = [1-F(1, 2**n), F(math.comb(n, m), 2**n), 1-F(2, 2**n)][t]
    s = [f"en az bir kez {ne[0]} gelme", f"tam {m} kez {ne[0]} gelme", "hem yazı hem tura görülme"][t]; c = [f"Hiç {ne[0]} gelmeme olasılığı {{1/{2**n}}}. 1 − {{1/{2**n}}} = {y(d)}.", f"Uygun durum sayısı {math.comb(n, m)}, bütün durumlar 2{us(n)} = {2**n}. Olasılık {y(d)}.", f"Hepsi aynı gelen 2 durum vardır. 1 − {{2/{2**n}}} = {y(d)}."][t]
    return S(r, f"Bir madenî para art arda {n} kez atılıyor. Bu atışlarda {s} olasılığı kaçtır?", d, [1-d, F(1, 2), F(1, n), d/2, F(m, n), F(3, 4)], c, F(sum(map(f, P)), len(P)), ust=F(99, 100))

# ---------------- üçgen
@T("ucgen")
def _(r):
    p = sorted(R(r, 1, 9) for _i in range(3)); t = sum(p)
    if 180 % t or math.gcd(*p) > 1 or len(set(p)) < 3: return
    k = 180//t; i = r.choice([0, 2])
    return S(r, f"İç açılarının ölçüleri {p[0]}, {p[1]} ve {p[2]} sayılarıyla orantılı olan üçgenin en {'büyük' if i else 'küçük'} açısı kaç derecedir?", p[i]*k, [p[1]*k, p[2-i]*k, k, 180-p[i]*k], f"{t}k = 180 ise k = {k}. {p[i]} · {k} = {p[i]*k}.", F(180*p[i], t), adim=10, ust=179)
@T("ucgen")
def _(r):
    a, b = sorted(r.sample(range(3, 16), 2)); d = 2*a-1
    return S(r, f"Kenarlarından ikisinin uzunluğu {a} cm ve {b} cm olan bir üçgenin üçüncü kenarı santimetre cinsinden kaç farklı tam sayı değeri alabilir?", d, [2*a+1, 2*a, a+b, 2*a-2], f"{b-a} < x < {a+b} olmalıdır. Uçlar dahil olmadığından {b-a+1} ile {a+b-1} arasında {d} tam sayı vardır.", sum(x+a > b and a+b > x and x+b > a for x in range(1, 99)))
@T("ucgen")
def _(r):
    t, x = R(r, 10, 75)*2, r.random() < .5; u = (180-t)//2
    if x: return S(r, f"Tepe açısı {t}° olan ikizkenar üçgenin taban açılarından biri kaç derecedir?", u, [180-t, t, 90-u], f"(180 − {t}) ÷ 2 = {u}.", tek(v for v in range(1, 90) if 2*v+t == 180), adim=5, ust=179)
    return S(r, f"Taban açılarından biri {u}° olan ikizkenar üçgenin tepe açısı kaç derecedir?", t, [180-u, u, 90-u], f"180 − 2 · {u} = {t}.", tek(v for v in range(1, 180) if 2*u+v == 180), adim=5, ust=179)
@T("ucgen")
def _(r):
    a, b = R(r, 25, 80), R(r, 25, 80)
    if a+b >= 170 or a == b: return
    return S(r, f"Bir ABC üçgeninde C köşesindeki dış açı {a+b}°, A köşesindeki iç açı {a}° olduğuna göre B köşesindeki iç açı kaç derecedir?", b, [180-a-b, 180-a, 180-b], f"Dış açı, kendisine komşu olmayan iki iç açının toplamıdır: {a+b} − {a} = {b}.", 180-a-(180-(a+b)), adim=5, ust=179)
@T("ucgen")
def _(r):
    c, a = R(r, 20, 60), R(r, 7, 28)
    b1, b2 = c-2*a, F(c-a, 2); G = [s for s in ((a, a, b1), (a, b2, b2)) if min(s) > 0 and 2*max(s) < sum(s)]
    if len(G) < 2 or b2.denominator > 1 or b1 == a: return
    m = min(min(s) for s in G); k = min(min(p, q, c-p-q) for p in range(1, c) for q in range(1, c-p) if a in (p, q, c-p-q) and len({p, q, c-p-q}) == 2 and 2*max(p, q, c-p-q) < c)
    return S(r, f"Çevresi {c} cm olan ikizkenar bir üçgenin kenarlarından birinin uzunluğu {a} cm’dir. Buna göre bu üçgenin en kısa kenarı en az kaç santimetredir?", m, [a, b2, b1], f"İki durum vardır: kenarlar {a}, {a}, {b1} ya da {a}, {b2}, {b2} olur. İkisi de üçgen oluşturur. En kısa kenarın en küçük değeri {m}.", k)
@T("ucgen")
def _(r):
    a = R(r, 15, 60)*2; d = 90+a//2; ters = r.random() < .5; B = R(r, 20, 140)
    if a+B >= 170: return
    k = 180-F(B, 2)-F(180-a-B, 2)
    if ters: return S(r, f"ABC üçgeninde B ve C açılarının iç açıortayları I noktasında kesişiyor. BIC açısı {d}° olduğuna göre A açısı kaç derecedir?", a, [180-d, d-90, a//2+45], f"BIC = 90 + A ÷ 2 bağıntısından A = 2 · ({d} − 90) = {a}.", tek(v for v in range(1, 180) if 180-F(180-v, 2) == d), adim=5, ust=179)
    return S(r, f"ABC üçgeninde A açısı {a}°’dir. B ve C açılarının iç açıortayları I noktasında kesiştiğine göre BIC açısı kaç derecedir?", d, [180-a, 180-a//2, 90-a//2, a], f"B + C = {180-a}, yarıları toplamı {(180-a)//2}. BIC = 180 − {(180-a)//2} = {d}.", k, adim=5, ust=179)
@T("ucgen")
def _(r):
    A, B = R(r, 25, 95), R(r, 25, 95); C = 180-A-B
    if C < 20 or len({A, B, C}) < 3: return
    D = {"a": A, "b": B, "c": C}; w = lambda p: " < ".join(p); d = w(sorted(D, key=D.get)); L = [w(p) for p in I.permutations("abc")]
    m = {k: math.sin(math.radians(v)) for k, v in D.items()}
    return S(r, f"ABC üçgeninde A açısı {A}°, B açısı {B}°’dir. Bu açıların karşısındaki kenarlar sırasıyla a ve b, C açısının karşısındaki kenar c olduğuna göre doğru sıralama hangisidir?", d, L, f"C = 180 − {A} − {B} = {C}°. Büyük açının karşısında büyük kenar bulunur: {d}.", w(sorted(m, key=m.get)))

# ---------------- dik üçgen
UC = [(3, 4, 5), (5, 12, 13), (8, 15, 17), (7, 24, 25), (20, 21, 29), (9, 40, 41)]
@T("dik-ucgen")
def _(r):
    a, b, c = r.choice(UC); k = R(r, 1, 6); a, b, c = a*k, b*k, c*k; h = r.random() < .5
    if c > 90 or c < 10: return
    if h: return S(r, f"Dik kenarlarının uzunlukları {a} cm ve {b} cm olan dik üçgenin hipotenüsü kaç santimetredir?", c, [a+b, c+k, c-k, b+k], f"{a}² + {b}² = {a*a+b*b} = {c}², hipotenüs {c} cm.", tek(v for v in range(1, 200) if v*v == a*a+b*b))
    return S(r, f"Hipotenüsü {c} cm, dik kenarlarından biri {a} cm olan dik üçgenin alanı kaç santimetrekaredir?", a*b//2, [a*b, a*c//2, a+b+c, a*b//2+a], f"Diğer dik kenar √({c}² − {a}²) = {b} cm. Alan {a} · {b} ÷ 2 = {a*b//2}.", F(a*math.isqrt(c*c-a*a), 2), adim=k*2)
@T("dik-ucgen")
def _(r):
    a, b, c = r.choice(UC[:3]); k = r.choice([1, 2, 3]); a, b, c = a*k, b*k, c*k; x = r.choice([0, 1])
    s = [f"{c} m uzunluğundaki bir merdiven, alt ucu duvardan {a} m uzakta olacak biçimde dik bir duvara yaslanıyor. Merdivenin üst ucu yerden kaç metre yüksektedir?", f"Bir gemi limandan {a} km doğuya, sonra {b} km kuzeye gidiyor. Geminin limana uzaklığı kaç kilometredir?"][x]
    d = [b, c][x]
    return S(r, s, d, [c-a, a+b, d+k, d-k], ["%d² − %d² = %d², yükseklik %d m." % (c, a, b, b), "%d² + %d² = %d², uzaklık %d km." % (a, b, c, c)][x], round(math.sqrt(c*c-a*a) if x == 0 else math.hypot(a, b)))
@T("dik-ucgen")
def _(r):
    a, b, c = r.choice(UC[:4]); k = r.choice([1, 2, 5, 10]); a, b, c = a*k, b*k, c*k; h = F(a*b, c)
    if h*10 != int(h*10): return
    return S(r, f"Dik kenarları {a} cm ve {b} cm olan dik üçgende hipotenüse ait yükseklik kaç santimetredir?", h, [F(c, 2), F(a+b, 2), h+1, h-1, F(a*b, 2*c)*3], f"Hipotenüs {c} cm. Alan iki yoldan yazılır: {a} · {b} = {c} · h, h = {on(h)}.", F(a*b, 2)*2/c, yaz=on)
@T("dik-ucgen")
def _(r):
    b, g, k = F(R(r, 12, 19), 10), R(r, 1, 4), R(r, 3, 15); d = b*k; ne = r.choice(["ağacın", "direğin", "binanın"])
    return S(r, f"Boyu {on(b)} m olan bir kişinin gölgesi {g} m iken aynı yerde ve aynı anda bir {ne} gölgesi {g*k} m’dir. Bu {ne} boyu kaç metredir?", d, [F(g*k)-b, d+1, d-1, d+F(1, 2)*3, b+g*k], f"Üçgenler benzerdir. Gölge {k} kat olduğundan boy da {k} kattır: {on(b)} · {k} = {on(d)}.", F(g*k)*b/g, yaz=on)
@T("dik-ucgen")
def _(r):
    a, b, k = R(r, 2, 8), R(r, 1, 8), R(r, 1, 4); de, bc = a*k, (a+b)*k
    if a == b: return
    return S(r, f"ABC üçgeninde D noktası AB, E noktası AC kenarı üzerindedir ve DE doğru parçası BC kenarına paraleldir. |AD| = {a} cm, |DB| = {b} cm ve |DE| = {de} cm olduğuna göre |BC| kaç santimetredir?", bc, [round(F(de*b, a)), de+b, round(F(de*(a+b), b))], f"Benzerlik oranı |AD| ÷ |AB| = {a} ÷ {a+b}. {de} ÷ |BC| = {a} ÷ {a+b} ise |BC| = {bc}.", tek(v for v in range(1, 400) if F(de, v) == F(a, a+b)))
@T("dik-ucgen")
def _(r):
    p, q, k = R(r, 1, 4), R(r, 2, 6), R(r, 1, 6)
    if p >= q or math.gcd(p, q) > 1: return
    A, B = p*p*k, q*q*k
    return S(r, f"Benzerlik oranı {{{p}/{q}}} olan iki üçgenden küçüğünün alanı {A} cm² olduğuna göre büyüğünün alanı kaç santimetrekaredir?", B, [F(A*q, p) if A*q % p == 0 else A*q, A*q*q if p > 1 else A*q*2, B-A, A+q], f"Alanlar oranı benzerlik oranının karesidir: {{{p*p}/{q*q}}}. Büyük alan {A} · {q*q} ÷ {p*p} = {B}." if p > 1 else f"Alanlar oranı benzerlik oranının karesidir: {{1/{q*q}}}. Büyük alan {A} · {q*q} = {B}.", A/F(p, q)**2, adim=2)

# ---------------- çokgen
SAYI = {5: "beşgenin", 6: "altıgenin", 7: "yedigenin", 8: "sekizgenin", 9: "dokuzgenin", 10: "ongenin", 12: "on ikigenin"}
@T("cokgen")
def _(r):
    n = r.choice(list(SAYI)); t = r.random() < .5
    if t: return S(r, f"Bir {SAYI[n]} iç açılarının ölçüleri toplamı kaç derecedir?", (n-2)*180, [n*180, (n-1)*180, (n-3)*180, 360], f"({n} − 2) · 180 = {(n-2)*180}.", n*180-360, adim=180)
    if (n*(n-3)//2) < 5: return
    return S(r, f"Bir {SAYI[n]} kaç köşegeni vardır?", n*(n-3)//2, [n*(n-3), n*(n-1)//2, n, n-3], f"Her köşeden {n-3} köşegen çizilir, her köşegen iki kez sayılır: {n} · {n-3} ÷ 2 = {n*(n-3)//2}.", sum((j-i) % n not in (1, n-1) for i, j in I.combinations(range(n), 2)))
@T("cokgen")
def _(r):
    n = r.choice([5, 6, 8, 9, 10, 12, 15, 18, 20, 24, 30, 36]); di = F(360, n); t = r.choice([0, 1, 2])
    if t == 2: return S(r, f"{n} kenarlı düzgün bir çokgenin bir iç açısı kaç derecedir?", 180-di, [di, 180-2*di, 180-di/2 if (di/2).denominator == 1 else 170], f"Bir dış açı 360 ÷ {n} = {di}°. İç açı 180 − {di} = {180-di}°.", F((n-2)*180, n), adim=6)
    a = di if t == 0 else 180-di
    return S(r, f"Bir {'dış' if t == 0 else 'iç'} açısının ölçüsü {a}° olan düzgün çokgenin kaç kenarı vardır?", n, [n//2, n+2, n-2, n-1], (f"360 ÷ {a} = {n}." if t == 0 else f"Dış açı 180 − {a} = {di}°. 360 ÷ {di} = {n}."), tek(m for m in range(3, 400) if (360 == m*a if t == 0 else (m-2)*180 == m*a)))
@T("cokgen")
def _(r):
    a, b, c = r.choice(UC[:5]); k = R(r, 1, 5); a, b, c = a*k, b*k, c*k; t = r.random() < .5
    if c > 75: return
    if t: return S(r, f"Çevresi {2*(a+b)} cm, uzun kenarı {b} cm olan dikdörtgenin köşegeni kaç santimetredir?", c, [a+b, a, c+k, c-k], f"Kısa kenar {a+b} − {b} = {a} cm. {a}² + {b}² = {c}², köşegen {c} cm.", math.isqrt(b*b+(a+b-b)**2))
    return S(r, f"Köşegeni {c} cm, kısa kenarı {a} cm olan dikdörtgenin alanı kaç santimetrekaredir?", a*b, [a*b//2, a*c, 2*(a+b), a*b+a], f"Uzun kenar √({c}² − {a}²) = {b} cm. Alan {a} · {b} = {a*b}.", a*tek(v for v in range(1, 99) if v*v+a*a == c*c), adim=k*2)
@T("cokgen")
def _(r):
    a, c, h = R(r, 3, 12), R(r, 8, 22), R(r, 3, 12)
    if a >= c or (a+c)*h % 2: return
    d = (a+c)*h//2; t = r.random() < .35
    if t: return S(r, f"Paralel kenarlarının uzunlukları {a} cm ve {c} cm olan yamuğun alanı {d} cm² olduğuna göre yüksekliği kaç santimetredir?", h, [h*2, d//(a+c)], f"({a} + {c}) ÷ 2 · h = {d} ise h = {h}.", tek(v for v in range(1, 99) if (a+c)*v == 2*d))
    return S(r, f"Paralel kenarlarının uzunlukları {a} cm ve {c} cm, yüksekliği {h} cm olan yamuğun alanı kaç santimetrekaredir?", d, [(a+c)*h, a*h, c*h], f"({a} + {c}) ÷ 2 · {h} = {d}.", a*h+F((c-a)*h, 2), adim=h)
@T("cokgen")
def _(r):
    a, b, c = r.choice(UC[:4]); k = R(r, 1, 4); a, b, c = a*k, b*k, c*k; t = r.random() < .5
    if c > 60: return
    if t: return S(r, f"Köşegenlerinin uzunlukları {2*a} cm ve {2*b} cm olan eşkenar dörtgenin çevresi kaç santimetredir?", 4*c, [c, 2*(a+b), 4*(a+b), 2*a*b, 2*c], f"Köşegenler birbirini dik ortalar. Kenar √({a}² + {b}²) = {c} cm, çevre {4*c} cm.", 4*math.isqrt(a*a+b*b), adim=4)
    return S(r, f"Bir kenarı {c} cm, köşegenlerinden biri {2*a} cm olan eşkenar dörtgenin alanı kaç santimetrekaredir?", 2*a*b, [4*a*b, a*b, 2*a*c, c*c], f"Köşegenler dik ortalandığından öteki köşegenin yarısı √({c}² − {a}²) = {b} cm. Alan {2*a} · {2*b} ÷ 2 = {2*a*b}.", 4*F(a*math.isqrt(c*c-a*a), 2), adim=2*a)
@T("cokgen")
def _(r):
    p, q = r.choice([10, 20, 30, 40, 50, 60]), r.choice([0, 10, 20, 30, 40, 50]); d = F((100+p)*(100-q), 100)-100
    if d.denominator > 1 or d <= 0: return
    if q == 0: d = F((100+p)**2, 100)-100; return S(r, f"Bir karenin kenar uzunluğu %{p} artırılırsa alanı yüzde kaç artar?", d, [p, 2*p, F(p*p, 100), 100+d], f"Alan (1,{p//10})² = {on(F((100+p)**2, 10000))} katına çıkar. Artış %{d}.", 100*((1+F(p, 100))**2-1), adim=4)
    return S(r, f"Bir dikdörtgenin bir kenarı %{p} artırılıp diğer kenarı %{q} azaltılırsa alanı yüzde kaç artar?", d, [p-q, p+q, p], f"Alan {on(F(100+p, 100))} · {on(F(100-q, 100))} = {on(F((100+p)*(100-q), 10000))} katına çıkar. Artış %{d}.", 100*(1+F(p, 100))*(1-F(q, 100))-100, adim=2)
@T("cokgen")
def _(r):
    a, b, e = R(r, 8, 30), R(r, 6, 25), R(r, 1, 4)
    if a <= b: return
    d = (a+2*e)*(b+2*e)-a*b
    return S(r, f"Kenarları {a} m ve {b} m olan dikdörtgen biçimindeki bir havuzun dört yanına, her yerde {e} m genişliğinde olan dikdörtgen çerçeveli bir yürüyüş yolu yapılıyor. Yolun alanı kaç metrekaredir?", d, [(a+e)*(b+e)-a*b, 2*(a+b)*e, d-e*e, (a+2*e)*(b+2*e)], f"Dış dikdörtgen {a+2*e} m ile {b+2*e} m’dir. Yol {(a+2*e)*(b+2*e)} − {a*b} = {d} m².", 2*(a+b)*e+4*e*e, adim=2)
@T("cokgen")
def _(r):
    a, b, h = R(r, 5, 20), R(r, 4, 16), R(r, 3, 12)
    if a*h % b or a == b or h >= b or a*h//b >= a: return
    return S(r, f"Kenar uzunlukları {a} cm ve {b} cm olan paralelkenarda {a} cm’lik kenara ait yükseklik {h} cm’dir. {b} cm’lik kenara ait yükseklik kaç santimetredir?", a*h//b, [h, round(F(b*h, a)), a*b//h], f"Alan iki yoldan yazılır: {a} · {h} = {b} · x, x = {a*h//b}.", tek(v for v in range(1, 300) if b*v == a*h))

# ---------------- katı
@T("kati")
def _(r):
    a, b, c = sorted(r.sample(range(2, 13), 3)); d = 2*(a*b+b*c+a*c); t = r.random() < .5
    if t: return S(r, f"Ayrıtları {a} cm, {b} cm ve {c} cm olan dikdörtgenler prizmasının yüzey alanı kaç santimetrekaredir?", d, [a*b*c, d//2, 4*(a+b+c), d+2*a], f"2 · ({a*b} + {b*c} + {a*c}) = {d}.", sum(p*q for p, q in I.permutations((a, b, c), 2)), adim=4)
    return S(r, f"Hacmi {a*b*c} cm³ olan dikdörtgenler prizmasının iki ayrıtı {a} cm ve {c} cm olduğuna göre yüzey alanı kaç santimetrekaredir?", d, [d//2, a*b*c, d-2*b, d+2*a], f"Üçüncü ayrıt {a*b*c} ÷ {a*c} = {b} cm. Yüzey alanı 2 · ({a*b} + {b*c} + {a*c}) = {d}.", (lambda x: 2*(a*x+x*c+a*c))(tek(v for v in range(1, 99) if a*v*c == a*b*c)), adim=4)
@T("kati")
def _(r):
    a, t = R(r, 2, 12), r.choice([0, 1])
    if t == 0: return S(r, f"Hacmi {a**3} cm³ olan küpün yüzey alanı kaç santimetrekaredir?", 6*a*a, [4*a*a, a*a, 12*a, a**3, 6*a*a+6*a], f"{a}³ = {a**3} olduğundan ayrıt {a} cm. 6 · {a}² = {6*a*a}.", 6*tek(v for v in range(1, 50) if v**3 == a**3)**2, adim=6)
    return S(r, f"Yüzey alanı {6*a*a} cm² olan küpün hacmi kaç santimetreküptür?", a**3, [a*a, 6*a*a, 12*a, a**3+a], f"Bir yüzün alanı {6*a*a} ÷ 6 = {a*a}, ayrıt {a} cm. Hacim {a}³ = {a**3}.", tek(v**3 for v in range(1, 50) if 6*v*v == 6*a*a), adim=a)
@T("kati")
def _(r):
    a, h, t = R(r, 2, 9), R(r, 3, 15), r.choice([0, 1]); w = lambda v: f"{v}π"
    if t == 0: return S(r, f"Taban yarıçapı {a} cm, yüksekliği {h} cm olan dik silindirin hacmi kaç santimetreküptür?", w(a*a*h), [w(2*a*h), w(a*h), w(4*a*a*h), w(a*h*h if h != a else 7*a), w(a*a*h+a), w(a*a*h+2*a)], f"π · {a}² · {h} = {w(a*a*h)}.", w(round(daire(a)*h)))
    return S(r, f"Taban yarıçapı {a} cm, yüksekliği {h} cm olan dik silindirin yanal alanı kaç santimetrekaredir?", w(2*a*h), [w(a*h), w(a*a*h), w(2*a*(a+h)), w(4*a*h), w(2*a*h+2), w(2*a*h+a)], f"Yanal yüz açılınca kenarları 2π · {a} ve {h} olan dikdörtgen olur: {w(2*a*h)}.", w(round(5000*2*a*math.sin(math.pi/5000)*h/math.pi)))
@T("kati")
def _(r):
    a, b, h = R(r, 2, 8)*10, R(r, 2, 8)*10, R(r, 4, 30); L = F(a*b*h, 1000)
    if L.denominator > 1 or a < b: return
    return S(r, f"Taban ayrıtları {a} cm ve {b} cm olan dikdörtgenler prizması biçimindeki boş bir kaba {L} litre su dökülüyor. Su taşmadığına göre suyun yüksekliği kaç santimetre olur? (1 litre = 1000 cm³)", h, [h*2, h+5, L], f"{L} litre {bin_(L*1000)} cm³. {bin_(L*1000)} ÷ ({a} · {b}) = {h}.", tek(v for v in range(1, 200) if a*b*v == L*1000))
@T("kati")
def _(r):
    a, n = R(r, 1, 9), R(r, 2, 7); d = (4*n+2)*a*a; G = {(i, 0, 0) for i in range(n)}; k = a*a*sum((x+p, yy+q, z+s) not in G for x, yy, z in G for p, q, s in ((1, 0, 0), (-1, 0, 0), (0, 1, 0), (0, -1, 0), (0, 0, 1), (0, 0, -1)))
    return S(r, f"Ayrıtı {a} cm olan {n} eş küp, yüzleri tam çakışacak biçimde tek sıra hâlinde yan yana yapıştırılıyor. Oluşan prizmanın yüzey alanı kaç santimetrekaredir?", d, [6*n*a*a, (5*n+1)*a*a, 4*n*a*a, (4*n+4)*a*a], f"{n} küpün toplam alanı {6*n*a*a}. {n-1} yapışma yerinin her birinde iki yüz kaybolur: {6*n*a*a} − {2*(n-1)*a*a} = {d}.", k, adim=a*a)
@T("kati")
def _(r):
    n, t = R(r, 3, 9), r.choice([0, 1, 2, 3]); say = lambda m: sum(sum(v in (0, n-1) for v in p) == m for p in I.product(range(n), repeat=3))
    d = [(n-2)**3, 6*(n-2)**2, 12*(n-2), 8][t]
    if t == 3: return
    return S(r, f"Dış yüzünün tamamı boyanan bir küp, ayrıtları {n} eşit parçaya bölünerek {n**3} eş küçük küpe ayrılıyor. {['Hiçbir yüzü boyalı olmayan', 'Yalnız bir yüzü boyalı olan', 'Tam iki yüzü boyalı olan'][t]} kaç küçük küp vardır?", d, [(n-2)**3, 6*(n-2)**2, 12*(n-2), 8, (n-1)**3], [f"Boyasız küpler içteki {n-2} · {n-2} · {n-2} = {d} küptür.", f"Her yüzün içinde {n-2} · {n-2} küp vardır, 6 yüzde {d}.", f"Her ayrıtta köşeler dışında {n-2} küp vardır, 12 ayrıtta {d}."][t], say(t))

# ---------------- çember, daire, koordinat
PI = lambda v: y(v)+"π"
@T("daire")
def _(r):
    a = R(r, 3, 20); return S(r, f"Çevresi {2*a}π cm olan dairenin alanı kaç santimetrekaredir?", a*a, [4*a*a, 2*a, a], f"2πr = {2*a}π ise r = {a}. Alan π · {a}² = {a*a}π.", round(daire(a)), yaz=PI, adim=a)
@T("daire")
def _(r):
    a, m = R(r, 3, 18), r.choice([30, 40, 45, 60, 72, 90, 120, 135, 150]); d = F(a*a*m, 360)
    if d.denominator > 1: return
    return S(r, f"Yarıçapı {a} cm olan dairede merkez açısı {m}° olan dilimin alanı kaç santimetrekaredir?", d, [F(2*a*m, 360), a*a, d*2, d/2], f"Dilim dairenin {m} ÷ 360 = {y(F(m, 360))} kadarıdır. Dairenin alanı {a*a}π, dilimin alanı {y(d)}π.", F(sum(1 for _i in range(m))*a*a, 360), yaz=PI)
@T("daire")
def _(r):
    a, b, c = r.choice(UC); k = R(r, 1, 4); a, b = r.sample([a*k, b*k], 2); c *= k
    return S(r, f"Yarıçapı {c} cm olan bir çemberde merkeze uzaklığı {a} cm olan kirişin uzunluğu kaç santimetredir?", 2*b, [b, 2*a, 2*c, c], f"Merkezden inen dikme kirişi ortalar. Kirişin yarısı √({c*c} − {a*a}) = {b} cm, kiriş 2 · {b} = {2*b} cm.", 2*math.isqrt(c*c-a*a), adim=2)
@T("daire")
def _(r):
    a, b, c = r.choice(UC); k = 2*R(r, 1, 4); a, b = r.sample([a*k, b*k], 2); c *= k
    return S(r, f"[AB] çemberin çapı, C ise çember üzerinde bir noktadır. |AC| = {a} cm ve |BC| = {b} cm olduğuna göre çemberin yarıçapı kaç santimetredir?", c//2, [c, (a+b)//2, abs(a-b), c*2], f"Çapı gören çevre açı 90° olduğundan |AB| = √({a*a} + {b*b}) = {c} cm. Yarıçap {c} ÷ 2 = {c//2} cm.", math.isqrt(a*a+b*b)//2)
@T("daire")
def _(r):
    a, b, c = r.choice(UC[:3]); a, b = r.sample([a, b], 2); p, q = R(r, -6, 6), R(r, -6, 6); u, v = p+r.choice([a, -a]), q+r.choice([b, -b])
    return S(r, f"Dik koordinat düzleminde A({y(p)}; {y(q)}) ve B({y(u)}; {y(v)}) noktaları arasındaki uzaklık kaç birimdir?", c, [a+b, a, b, c*c], f"Yatay fark {a}, düşey fark {b} birimdir. √({a*a} + {b*b}) = {c}.", math.isqrt((u-p)**2+(v-q)**2))
@T("daire")
def _(r):
    p, q, m, n = (R(r, -8, 8) for _i in range(4)); d = m+n
    if p == m or q == n or d in (0, p+q): return
    return S(r, f"Dik koordinat düzleminde [AB] doğru parçasının orta noktası M({y(m)}; {y(n)}) ve bir ucu A({y(p)}; {y(q)}) olduğuna göre B noktasının koordinatları toplamı kaçtır?", 2*d-p-q, [d, 2*d, p+q, d-p-q], f"B noktasının koordinatları {y(2*m-p)} ve {y(2*n-q)} olur, çünkü M iki ucun ortalamasıdır. Toplam {y(2*d-p-q)}.", tek(x for x in range(-60, 61) if x+p == 2*m)+tek(x for x in range(-60, 61) if x+q == 2*n), eksi=True)
@T("daire")
def _(r):
    m = 2*R(r, 15, 85)
    return S(r, f"O merkezli çemberin üzerinde A, B ve C noktaları vardır. C noktası büyük AB yayı üzerinde ve AOB açısı {m}° olduğuna göre ACB açısı kaç derecedir?", m//2, [m, 180-m, 90-m//2, 180-m//2], f"ACB açısı, AOB merkez açısıyla aynı yayı gören çevre açıdır: {m} ÷ 2 = {m//2}.", F(360-(360-m), 2))
def main():
    from sinav_zor import ZOR
    r = random.Random(20270101); D = json.loads((K/"tyt-mat.json").read_text("utf8")); Y = json.loads((K/"sinavlar.json").read_text("utf8"))
    PL = [x["testler"][0]["konu"] for x in Y["yillar"][:5]]; gor = {q["s"] for k in D["konular"] for q in k["soru"]}; say = {}
    def al(konu, kacin, zor=False):
        B = (ZOR if zor else KALIP)[konu]; L = [(say.get((zor, konu, i), 0), r.random(), i) for i in range(len(B))]; L.sort(key=lambda x: (x[2] in kacin, x[0], x[1]))
        for _n, _r, i in L:
            for _d in range(400):
                q = B[i](r)
                if not q or q["s"]+q.get("g", "") in gor: continue
                if len(set(q["sec"])) != 5: continue
                gor.add(q["s"]+q.get("g", "")); say[(zor, konu, i)] = say.get((zor, konu, i), 0)+1; kacin.add(i); return dict(q, k=konu, **({"z": 1} if zor else {}))
        raise SystemExit(f"{konu}: kalıp tükendi")
    den = []
    for _n in range(20):
        kul = {}; zs = set(r.sample(range(40), 12+_n*14//19)); den.append([al(k, kul.setdefault((k, i in zs), set()), i in zs) for i, k in enumerate(PL[_n % 5])])
    ek = {}
    for k in KALIP:
        ek[k] = []
        for _t in range(2):
            kacin = set(); t = []
            for _q in range(10):
                if len(kacin) == len(KALIP[k]): kacin.clear()
                t.append({a: b for a, b in al(k, kacin).items() if a != "k"})
            ek[k].append(t)
        kacin = set(); t = []
        for _q in range(8):
            if len(kacin) == len(ZOR[k]): kacin.clear()
            t.append({a: b for a, b in al(k, kacin, True).items() if a != "k"})
        ek[k].append(t)
    if "--ornek" in sys.argv:
        for k in KALIP:
            for i, f in enumerate(KALIP[k]):
                L = {}
                for _n in range(400):
                    q = f(r)
                    if q: L.setdefault(re.sub(r"[\d{}/−,]+|\b(%s)\b" % "|".join(GUN), "#", q["s"])[-45:], q)
                for q in list(L.values())[:6]: print(f"[{k}{i}] {q['s']}\n   {' | '.join(q['sec'])}\n   {q['c']}")
        return
    w = lambda ad, v: (K/ad).write_text(json.dumps(v, ensure_ascii=False, separators=(",", ":")), "utf8", newline="\n")
    w("tyt-mat-deneme.json", den); w("tyt-mat-ek.json", ek)
    print(sum(map(len, den)), "deneme sorusu,", sum(len(t) for v in ek.values() for t in v), "ek test sorusu,", sum(map(len, KALIP.values())), "+", sum(map(len, ZOR.values())), "kalıp; kalıp başına en çok", max(say.values()))
if __name__ == "__main__": main()
