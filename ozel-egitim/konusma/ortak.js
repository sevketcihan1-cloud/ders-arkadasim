/* Konuş, Benim sözlerim, Karşılıklı konuş, Konuşma panosu: ortak parçalar */
"use strict";
const $=i=>document.getElementById(i),M='../medya/';
const cal=new Audio();cal.preload='auto';let sira=0;
const sus=()=>{sira++;cal.onended=null;cal.pause()};
/* her öğe: ses adı (SES'ten), dosya adı ya da {d:dosya,y:1} (y = yavaş) */
const soyle=(l,bitti)=>{const no=++sira;l=[].concat(l);const ileri=()=>{if(no!==sira)return;let d=l.shift();if(!d){bitti&&bitti();return}
 const y=d.y,f=d.d||d;cal.onended=()=>setTimeout(ileri,220);cal.src=M+(SES[f]||f);cal.preservesPitch=cal.webkitPreservesPitch=true;cal.defaultPlaybackRate=cal.playbackRate=y?.68:1;
 const p=cal.play();if(p)p.catch(e=>{if(e.name!=='AbortError')ileri()})};ileri()};
const foto=(f,ad,c='resim')=>`<img${c?` class="${c}"`:''} src="${M+f}" alt="${ad||''}" width="560" height="560">`;
const nokta=(i,n)=>`<div class="nokta" role="img" aria-label="${n} adımın ${i+1}. adımı">${Array.from({length:n},(_,k)=>`<i class="${k<=i?'d':''}"></i>`).join('')}</div>`;
const bas=(k,q,f)=>{const e=k.querySelector(`[data-x=${q}]`);if(e)e.onclick=()=>f(e)};
/* Türkçe hece: her ünlünün önündeki tek ünsüz o ünlüye bağlanır */
const heceBol=s=>{const o=[],U='aeıioöuüAEIİOÖUÜ';let b=0;const u=[...s].map((c,i)=>U.includes(c)?i:-1).filter(i=>i>=0);for(let j=1;j<u.length;j++){const k=u[j]-u[j-1]===1?u[j]:u[j]-1;o.push(s.slice(b,k));b=k}o.push(s.slice(b));return o};
/* cihazda duran küçük sayaçlar */
const oku=(k,v)=>{try{return JSON.parse(localStorage.getItem(k))??v}catch(e){return v}},yaz=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const BUGUN=()=>{const t=new Date();return t.getFullYear()+'-'+(t.getMonth()+1)+'-'+t.getDate()};
const SAY='konusma-sayac';
const kacKez=s=>{const v=oku(SAY,{});return v.g===BUGUN()?s?(v.s||{})[s]||0:Object.values(v.s||{}).reduce((a,b)=>a+b,0):0};
const soyledi=s=>{let v=oku(SAY,{});if(v.g!==BUGUN())v={g:BUGUN(),s:{}};v.s[s]=(v.s[s]||0)+1;yaz(SAY,v)};
const BENIM='konusma-sozlerim',HEPSI=()=>Object.values(SOZ).flatMap(k=>k.l);
const benim=()=>oku(BENIM,[]).map(s=>HEPSI().find(x=>x[0]===s)).filter(Boolean);
