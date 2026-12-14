# -*- coding: utf-8 -*-
"""Konu anlatimlarini sesin dogru okuyacagi duz metne cevirir.
Kullanim: python -X utf8 kurulum/ses_metin.py  -> ses-metin/<konu-id>.txt + rapor"""
import io, re, os, json, glob, sys

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def js_oku(yol):
    s = io.open(yol, encoding="utf8").read()
    a = s.index("DERS_EKLE(") + len("DERS_EKLE(")
    s = s[a:s.rindex(")")]
    out, i, n = [], 0, len(s)
    while i < n:
        c = s[i]
        if c in "\"'":
            j = i + 1; buf = []
            while s[j] != c:
                if s[j] == "\\": buf.append(s[j:j+2]); j += 2
                else: buf.append(s[j]); j += 1
            t = "".join(buf)
            if c == "'": t = t.replace('\\\'', "'").replace('"', '\\"')
            out.append('"' + t + '"'); i = j + 1
        elif c == "/" and s[i+1] == "/":
            i = s.index("\n", i)
        elif c == "/" and s[i+1] == "*":
            i = s.index("*/", i) + 2
        elif c.isalpha() or c == "_":
            j = i
            while s[j].isalnum() or s[j] == "_": j += 1
            w = s[i:j]; k = j
            while s[k] in " \t": k += 1
            out.append('"' + w + '"' if s[k] == ":" else w); i = j
        else:
            out.append(c); i += 1
    t = "".join(out)
    t = re.sub(r",(\s*[\]}])", r"\1", t)
    return json.loads(t)

BIR = ["", "bir", "iki", "üç", "dört", "beş", "altı", "yedi", "sekiz", "dokuz"]
ON = ["", "on", "yirmi", "otuz", "kırk", "elli", "altmış", "yetmiş", "seksen", "doksan"]
def uc(n):
    y, o, b = n // 100, n // 10 % 10, n % 10
    p = []
    if y: p.append(("" if y == 1 else BIR[y] + " ") + "yüz")
    if o: p.append(ON[o])
    if b: p.append(BIR[b])
    return " ".join(p)
def say(n):
    n = int(n)
    if n == 0: return "sıfır"
    p = []
    for ad, k in (("milyar", 10**9), ("milyon", 10**6), ("bin", 1000), ("", 1)):
        q = n // k % 1000
        if not q: continue
        if ad == "bin" and q == 1: p.append("bin")
        else: p.append((uc(q) + " " + ad).strip())
    return " ".join(p)
def rakamlar(s):
    return ", ".join(say(c) for c in s)
SIRA_EK = {"bir": "birinci", "iki": "ikinci", "üç": "üçüncü", "dört": "dördüncü", "beş": "beşinci", "altı": "altıncı", "yedi": "yedinci", "sekiz": "sekizinci", "dokuz": "dokuzuncu", "on": "onuncu", "yirmi": "yirminci", "otuz": "otuzuncu", "kırk": "kırkıncı", "elli": "ellinci", "altmış": "altmışıncı", "yetmiş": "yetmişinci", "seksen": "sekseninci", "doksan": "doksanıncı", "yüz": "yüzüncü", "bin": "bininci", "milyon": "milyonuncu", "sıfır": "sıfırıncı"}
def sira(n):
    w = say(n).split(" ")
    w[-1] = SIRA_EK[w[-1]]
    return " ".join(w)
AY = ["", "Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"]
BIRIM = [("km", "kilometre"), ("cm", "santimetre"), ("mm", "milimetre"), ("dm", "desimetre"), ("kg", "kilogram"), ("mg", "miligram"), ("mL", "mililitre"), ("ml", "mililitre"), ("TL", "lira"), ("dk", "dakika"), ("sn", "saniye"), ("m", "metre"), ("g", "gram"), ("L", "litre"), ("l", "litre"), ("t", "ton")]
EMOJI = re.compile("[\U0001F000-\U0001FAFF☀-➿️⃣‍⬀-⯿\U000E0020-\U000E007F]")

SERT = "çfhkpsşt"
def unlu_son(w):
    for c in reversed(w):
        if c in "aıoueiöü": return c
    return "e"
def ek_uydur(w, ek):
    v = unlu_son(w)
    yuksek = {"a": "ı", "ı": "ı", "e": "i", "i": "i", "o": "u", "u": "u", "ö": "ü", "ü": "ü"}[v]
    dusuk = "a" if v in "aıou" else "e"
    ek = "".join(yuksek if c in "ıiuü" else dusuk if c in "ae" else c for c in ek)
    if ek[0] in "dt": ek = ("t" if w[-1] in SERT else "d") + ek[1:]
    unlu_biter = w[-1] in "aıoueiöü"
    if ek[0] in "aıoueiöü" and unlu_biter: ek = ("s" if ek[0] in "ıiuü" else "y") + ek
    if ek[0] == "n" and not unlu_biter: ek = ek[1:]
    return w + ek
def kesir(m):
    pay, payda = say(m[1]), say(m[2])
    return ek_uydur(payda, "de") + " " + (ek_uydur(pay, m[3]) if m[3] else pay)

def cevir(t):
    t = t.replace("**", "")
    t = re.sub(r"(?<=\w) ➡️? (?=\w)", "→", t)
    t = EMOJI.sub("", t)
    t = t.replace("’", "'").replace("‘", "'")
    t = t.replace("T.C.", "Te ce").replace("TBMM", "Te be me me").replace("5N1K", "beş ne bir ka").replace("DNA", "de-ne-a")
    t = re.sub(r"\b\d{1,3}(?:[ \u00a0]\d{3})+\b", lambda m: re.sub(r"\s", "", m[0]), t)
    t = re.sub(r"\b(\d{1,2})\.(\d{1,2})\.(\d{4})\b", lambda m: "%s %s %s" % (say(m[1]), AY[int(m[2])] if 1 <= int(m[2]) <= 12 else say(m[2]), say(m[3])), t)
    t = re.sub(r"\b([01]?\d|2[0-3])[.:]([0-5]\d)\b(?![.,]\d)", lambda m: say(m[1]) + ("" if m[2] == "00" else " " + ("sıfır " if m[2][0] == "0" else "") + say(m[2])), t)
    t = re.sub(r"(?<=\d)\.(?=\d{3}\b)", "", t)
    t = re.sub(r"%\s?(\d+)", lambda m: "yüzde " + m[1], t)
    t = re.sub(r"(\d+)\s?°C", lambda m: m[1] + " santigrat derece", t)
    t = re.sub(r"(\d+)\s?°", lambda m: m[1] + " derece", t)
    for k, u in BIRIM:
        t = re.sub(r"(\d)\s?" + k + r"(?![A-Za-zçğıöşüÇĞİÖŞÜ])(²|³)?", lambda m: m[1] + " " + u + ({"²": "kare", "³": "küp"}.get(m[2], "")), t)
    t = re.sub(r"(\d+),(\d+)", lambda m: say(m[1]) + " virgül " + (say(m[2]) if m[2][0] != "0" else rakamlar(m[2]).replace(",", "")), t)
    t = re.sub(r"(\d+)\s?/\s?(\d+)(?:'([a-zçğıöşü]+))?", kesir, t)
    t = re.sub(r"(?<=[\d\)\?])\s*[×x]\s*(?=[\d\(\?])", " çarpı ", t)
    t = re.sub(r"(?<=[\d\)\?])\s*[÷:]\s*(?=[\d\(\?])", " bölü ", t)
    t = re.sub(r"(?<=[\d\)\?])\s*\+\s*(?=[\d\(\?])", " artı ", t)
    t = re.sub(r"(?<=[\d\)\?])\s*[−–-]\s*(?=[\d\(\?])", " eksi ", t)
    t = re.sub(r"\s*=\s*", " eşittir ", t)
    t = re.sub(r"\s*<\s*", " küçüktür ", t); t = re.sub(r"\s*>\s*", " büyüktür ", t)
    t = re.sub(r" \+ ", " artı ", t); t = re.sub(r" [×] ", " çarpı ", t); t = re.sub(r" [−] ", " eksi ", t); t = re.sub(r" ÷ ", " bölü ", t)
    t = re.sub(r"^× ", "Çarpı ", t)
    t = re.sub(r" [–—] ", ", ", t); t = t.replace("—", "").replace(" / ", " ").replace("/", " ")
    t = t.replace("■", "kutu").replace("[", "").replace("]", "").replace("(°C)", "").replace("°", "derece")
    t = t.replace("➕", " artı ").replace("→", ", sonra ").replace("•", ",")
    t = re.sub(r"\b(\d+)\. (?=[a-zçğıöşü])", lambda m: sira(m[1]) + " ", t)
    t = re.sub(r"\b(\d+)'(?=[a-zçğıöşü])", lambda m: say(m[1]), t)
    t = re.sub(r"\b\d+\b", lambda m: say(m[0]) if len(m[0]) < 10 and not (m[0][0] == "0" and len(m[0]) > 1) else rakamlar(m[0]), t)
    t = re.sub(r"(?<=[a-zçğıöşü])(?=\d)|(?<=\d)(?=[a-zçğıöşü])", " ", t)
    t = re.sub(r"\d+", lambda m: say(m[0]), t)
    t = re.sub(r"[ \t]+", " ", t).strip()
    return t

def nokta(t):
    t = t.strip()
    return t if not t or t[-1] in ".!?:…" else t + "."

def cetele(x):
    """'卌 卌 ll' -> 'beşli demet artı beşli demet artı iki çizgi'"""
    if not re.fullmatch(r"[卌l ]+", x.strip()) or not x.strip(): return x
    p = ["beşli demet"] * x.count("卌")
    if x.count("l"): p.append(say(x.count("l")) + " çizgi")
    return " artı ".join(p)

def konu_metni(k):
    par = [nokta(cevir(re.sub(r":\s", ", ", k["ad"])))]
    for b in k["anlatim"]:
        tt = b["t"]
        if tt == "p": par.append(nokta(cevir(b["m"])))
        elif tt == "baslik": par.append(nokta(cevir(b["m"])))
        elif tt == "liste": par.append(" ".join(nokta(cevir(x)) for x in b["m"]))
        elif tt == "ornek": par.append("Bir örnek. " + nokta(cevir(b["m"])))
        elif tt == "ipucu": par.append("Unutma! " + nokta(cevir(b["m"])))
        elif tt == "tablo":
            bas = [cevir(x) for x in b["bas"]]; sat = []
            n2 = len(bas) // 2
            for r in b["sat"]:
                h = [cevir(cetele(x)) for x in r]
                if b["bas"][0].strip() in ("×", "x", "+", "−", "-", "÷"):
                    # işlem tablosu: "altı kere yedi kırk iki"
                    ek = {"×": "kere", "x": "kere", "+": "artı", "−": "eksi", "-": "eksi", "÷": "bölü"}[b["bas"][0].strip()]
                    sat.append(nokta(", ".join("%s %s %s %s" % (h[0], ek, bas[i], h[i]) for i in range(1, len(h)) if h[i].strip())))
                elif len(bas) >= 4 and len(bas) % 2 == 0 and bas[:n2] == bas[n2:]:
                    # yan yana tekrarlanan sütunlar: her çifti ayrı oku
                    for j in range(0, len(h), n2):
                        if h[j].strip(): sat.append(nokta(h[j].rstrip(".") + ": " + ", ".join(x for x in h[j + 1:j + n2] if x.strip())))
                elif len(h) == 2: sat.append(nokta(h[0].rstrip(".") + ": " + h[1]))
                else: sat.append(nokta(h[0].rstrip(".") + ". " + " ".join((bas[i] + (" " if bas[i].endswith("?") else ": ") if bas[i].strip() else "") + nokta(h[i]) for i in range(1, len(h)) if h[i].strip())))
            par.append(" ".join(sat))
    return "\n\n".join(p for p in par if p)

if __name__ == "__main__":
    cik = os.path.join(KOK, "ses-metin-yeni" if "--hepsi" in sys.argv else "ses-metin"); os.makedirs(cik, exist_ok=True)
    hazir = set(os.path.basename(f)[:-4] for f in glob.glob(os.path.join(KOK, "ders", "ses", "*.mp3")))
    top = 0; n = 0; supheli = []
    for f in sorted(glob.glob(os.path.join(KOK, "ders", "data", "[34]-*.js"))):
        d = js_oku(f)
        for u in d["uniteler"]:
            for k in u["konular"]:
                if k["id"] in hazir and "--hepsi" not in sys.argv: continue
                m = konu_metni(k)
                io.open(os.path.join(cik, k["id"] + ".txt"), "w", encoding="utf8").write(m)
                top += len(m); n += 1
                for s in re.findall(r"[^.!?\n]*[^\w\s.,;:!?'\"“”()\-…çğıöşüÇĞİÖŞÜâîûÂÎÛ][^.!?\n]*", m):
                    supheli.append((k["id"], s.strip()[:160]))
    print(n, "konu,", top, "harf")
    io.open(os.path.join(cik, "_supheli.txt"), "w", encoding="utf8").write("\n".join(a + "\t" + b for a, b in supheli))
    print(len(supheli), "supheli cumle")
