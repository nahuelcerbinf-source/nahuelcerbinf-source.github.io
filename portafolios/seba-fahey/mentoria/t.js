const $=i=>document.getElementById(i),mov=document.documentElement.classList.contains('mov'),ME=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'],K=[['#d5141f','#fff'],['#170607','#ffe8d4'],['#fff3e4','#170607'],['#a3430b','#fff']];
let P=[2,2.25,2.5,2.75],V=[...P],pend=0;const cv=$('cu'),g=cv.getContext('2d'),li=$('li');
ME.forEach((m,i)=>{const s=document.createElement('span');s.textContent=m[0].toUpperCase()+m.slice(1,3);s.style.left=(i+.5)/12*100+'%';li.append(s)});
const B=K.map((k,i)=>{const b=document.createElement('button');b.type='button';b.textContent=i+1;b.style.setProperty('--k',k[0]);b.style.setProperty('--t',k[1]);b.setAttribute('role','slider');b.setAttribute('aria-label','Canción '+(i+1));b.setAttribute('aria-valuemin',1);b.setAttribute('aria-valuemax',12);li.append(b);
 b.addEventListener('pointerdown',e=>{b.setPointerCapture(e.pointerId);b.a=1;fr()});b.addEventListener('pointermove',e=>{if(!b.a)return;const r=li.getBoundingClientRect();mv(i,(e.clientX-r.left)/r.width*12-.5)});for(const n of['pointerup','pointercancel'])b.addEventListener(n,()=>{if(b.a){b.a=0;mv(i,Math.round(P[i]))}});
 b.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1,ArrowUp:1,ArrowDown:-1}[e.key];if(d){e.preventDefault();fr();mv(i,Math.round(P[i])+d)}});return b});
let au=0;const fr=()=>clearTimeout(au),mv=(i,v)=>{P[i]=Math.max(0,Math.min(11,v));txt();pi()};
// cada tema sube rápido y baja; si el anterior sigue vivo, lo levanta
const cur=(p,t,base)=>t<p?0:(1-Math.exp(-(t-p)*7))*Math.exp(-(t-p)*.95)*(1+base)+base*.35*(1-Math.exp(-(t-p)*2))*Math.exp(-(t-p)*.16);
const dib=()=>{pend=0;let q=0;V=V.map((v,i)=>{const d=P[i]-v;if(Math.abs(d)>.004)q=1;return mov&&Math.abs(d)>.004?v+d*.14:P[i]});const u={};V.forEach((v,i)=>{const k=Math.round(v*1.6);u[k]=(u[k]||0)+1;B[i].style.left=(v+.5)/12*100+'%';B[i].style.top=(-26-(u[k]-1)*30)+'px';B[i].style.zIndex=9-u[k]});
 const d=Math.min(devicePixelRatio,2),w=cv.clientWidth,h=cv.clientHeight;cv.width=w*d;cv.height=h*d;g.scale(d,d);const mg=innerWidth>900?22:12,an=w-mg*2,o=[0,1,2,3].sort((a,b)=>V[a]-V[b]),nn=260,ac=new Float32Array(nn+1);
 o.forEach((id,k)=>{const p=V[id];let b=0;for(let j=0;j<k;j++){const di=p-V[o[j]];if(di>.7)b+=.62*Math.exp(-Math.max(0,di-3)*.5)}const ar=[];g.beginPath();for(let i=0;i<=nn;i++){const t=i/nn*12-.5,y=cur(p,t,b);ar.push(ac[i]);ac[i]+=y;const X=mg+i/nn*an,Y=h-ac[i]*h*.205;i?g.lineTo(X,Y):g.moveTo(X,Y)}for(let i=nn;i>=0;i--)g.lineTo(mg+i/nn*an,h-ar[i]*h*.205);g.closePath();g.fillStyle=K[id][0];g.fill()});
 if(q)pi()};
const pi=()=>{if(!pend)pend=requestAnimationFrame(dib)};
const txt=()=>{const r=P.map(Math.round).sort((a,b)=>a-b),d=r.slice(1).map((v,i)=>v-r[i]),mi=Math.min(...d),ma=Math.max(...d),un=[...new Set(r)].map(i=>ME[i]);B.forEach((b,i)=>{b.setAttribute('aria-valuenow',Math.round(P[i])+1);b.setAttribute('aria-valuetext',ME[Math.round(P[i])])});
 $('re').textContent=r[3]-r[0]<2?'Todas juntas. Hay un pico enorme y después nada, el resto del año nadie se entera de que existís.':mi==0?'Dos salen el mismo mes y se tapan entre ellas. Separalas y cada una tiene su momento.':ma>4?'Hay un silencio de '+ma+' meses. Cuando sale la próxima, hay que empezar casi de cero.':mi>=2?'Así cada canción empuja a la anterior. Siempre hay algo nuevo y la gente vuelve a escuchar lo viejo.':'Va bien. Si las separás un poco más, cada una respira.';
 $('msj').textContent='Hola Seba! Tengo cuatro canciones y pensaba sacarlas en '+(un.length>1?un.slice(0,-1).join(', ')+' y '+un.at(-1):un[0])+'. Cómo es la mentoría?'};
new ResizeObserver(pi).observe(cv);txt();pi();
const fin=()=>{P=[2,4,7,9];txt();pi()};mov?au=setTimeout(fin,2600):fin();
