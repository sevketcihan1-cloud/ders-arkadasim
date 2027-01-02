"""LGS denemeleri: kurulum/lgs/d*.txt -> lgs/icerik/d*.json. Biçim: @test, [M<n> ortak metin], [T tablo], [R resim json], S konu | soru, A doğru | yanlış x3, C çözüm, [H python]"""
import re,json,glob,os,random,math,sys
KOK=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));SAY=dict(tur=20,ink=10,din=10,ing=10,mat=20,fen=20);MAX=dict(tur=27,ink=29,din=21,ing=21,mat=32,fen=32)
hata=[];KOKLER={};hes=0
os.makedirs(KOK+'/lgs/icerik',exist_ok=True)
for f in sorted(glob.glob(KOK+'/kurulum/lgs/d*.txt')):
    ad=os.path.basename(f)[:-4];T={};t=None;ort=None;kal=0;tab=res=None;q=None;harf=None
    random.seed(ad)
    for no,L in enumerate(open(f,encoding='utf8'),1):
        L=L.rstrip('\n').replace('¶','\n')
        if not L.strip(): continue
        y=f'{ad}:{no}'
        if L[0]=='@': t=L[1:].strip();T[t]=[];ort=None;kal=0;continue
        b,_,s=L.partition(' ');s=s.strip()
        if b[0]=='M' and b[1:].isdigit(): ort=s;kal=int(b[1:])
        elif b=='T': tab=[[h.strip() for h in r.split('|')] for r in s.split('//')]
        elif b=='R': res=json.loads(s)
        elif b=='S':
            k,_,x=s.partition(' | ');q={'k':int(k),'s':x};T[t].append(q)
            if not 1<=q['k']<=MAX[t]: hata.append(y+' konu no')
            if kal: q['m']=ort;kal-=1
            if tab:q['t']=tab;tab=None
            if res:q['r']=res;res=None
            if (x,q.get('m')) in KOKLER: hata.append(y+' aynı soru '+KOKLER[(x,q.get('m'))])
            KOKLER[(x,q.get('m'))]=y
        elif b=='A':
            o=[x.strip() for x in s.split(' | ')]
            if len(o)!=4 or len(set(o))!=4: hata.append(y+' şık');continue
            q['o']=o;q['y']=y
        elif b=='C': q['c']=s
        elif b=='H':
            d=eval(s);n=float(q['o'][0].replace('−','-').replace(',','.').replace(' ',''));hes+=1
            if abs(d-n)>1e-6: hata.append(f'{y} hesap {d} != {n}')
        else: hata.append(y+' satır '+L[:40])
    for t,n in SAY.items():
        Q=T.get(t,[])
        if len(Q)!=n: hata.append(f'{ad} {t} {len(Q)} soru')
        yer=[0]*4
        for q in Q:
            if 'o' not in q or 'c' not in q: hata.append(f'{ad} {t} eksik: '+q['s'][:50]);continue
            o=q.pop('o');q.pop('y');dg=o[0]
            sayi=[re.fullmatch(r'−?[\d ]+(,\d+)?|\d\d\.\d\d',x) for x in o]
            if all(sayi): o=sorted(o,key=lambda x:float(x.replace('−','-').replace(' ','').replace(',','.')))
            else:
                en=min(yer);a=random.choice([i for i in range(4) if yer[i]==en]);kl=o[1:];random.shuffle(kl);o=kl[:a]+[dg]+kl[a:]
            q['o']=o;q['d']=o.index(dg);yer[q['d']]+=1
            if q['s'].count('**')%2 or '**' in q['c'] or '"' in q['s']: hata.append(ad+' işaret '+q['s'][:40])
            uz=sorted(len(x) for x in o)
            if len(dg)==uz[-1] and uz[-1]>1.7*uz[-2] and uz[-1]>25: print('uzun şık',ad,t,dg[:60])
        print(ad,t,len(Q),yer)
    json.dump(T,open(f'{KOK}/lgs/icerik/{ad}.json','w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
print('hesapla',hes);print('\n'.join(hata) if hata else 'TAMAM')
K={}
for f in glob.glob(KOK+'/ders/data/8-*.js'):
    s=open(f,encoding='utf8').read()
    for m in re.finditer(r'"id"\s*:\s*"(8(?:tur|ink|din|ing|mat|fen)-\d\d)"\s*,\s*"ad"\s*:\s*"([^"]+)"',s): K[m[1]]=m[2]
eksik=[f'8{t}-{i:02d}' for t,n in MAX.items() for i in range(1,n+1) if f'8{t}-{i:02d}' not in K]
print('konu adı',len(K),eksik or '')
json.dump(K,open(KOK+'/lgs/icerik/konular.json','w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
