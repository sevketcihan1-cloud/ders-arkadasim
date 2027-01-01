# Konu başına soru yeterliliği: python -X utf8 kurulum/sozel_yeter.py edebiyat
import sys, collections, math, sinav_sozel as Z, sinav_esle as S
k = sys.argv[1]; d = Z.DERS[k][0]; duz, G, T = Z.ayir(k); P = collections.defaultdict(list)
for a, y, _, _, L in S.sozel():
    if a == d: P[y] += L
g = collections.Counter(c for p in (list(P.values()) * 3)[:20] for c in p); i = None; B = collections.defaultdict(list); E = collections.Counter()
for s in duz:
    if s[:1] == "#": i = s[2:].split(" | ")[0]; B[i]
    elif s[:1] == "G": B[i].append(0)
    elif s[:1] == "+": B[i][-1] += 1
    elif s[:1] in ("?", "!") and s: E[i] += 1
for a in G: E[a[0]] += len(a[2])
for a in T: E[a[0]] += 3
for i in B: f = sum(B[i]); gr = 34 + g[i]; onc = gr - E[i] - 2 * f; print(f"{i:10} gereken {gr:3} elle {E[i]:3} bilgi {f:3} -> öncüllü en az {onc:3}", "EKSİK" if onc > min(2.2 * f, sum(math.comb(n, 3) for n in B[i])) else "")
print("eksik konu:", set(g) - set(B), "fazla:", set(B) - set(g))
