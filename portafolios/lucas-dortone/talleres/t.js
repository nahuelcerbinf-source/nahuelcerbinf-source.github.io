const $=i=>document.getElementById(i),mov=document.documentElement.classList.contains('mov'),R=Math.PI/180,LA=-38,LO=-57.55,DM=54,TZ=3;
const M=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'],GC=[266.4,-29];
// día 15 del mes, hora local (puede pasar de 24)
const jd=(m,h)=>Date.UTC(2027,m,15,0,0,0)/864e5+2440587.5+(h+TZ)/24;
const lst=j=>((280.46061837+360.98564736629*(j-2451545)+LO)%360+360)%360;
const alt=(ra,de,L)=>{const H=(L-ra)*R,s=Math.sin(LA*R)*Math.sin(de*R)+Math.cos(LA*R)*Math.cos(de*R)*Math.cos(H),a=Math.asin(s),z=Math.atan2(-Math.cos(de*R)*Math.sin(H),Math.sin(de*R)*Math.cos(LA*R)-Math.cos(de*R)*Math.sin(LA*R)*Math.cos(H));return[a/R,(z/R+360)%360]};
const sol=j=>{const n=j-2451545,g=(357.528+.9856003*n)*R,l=(280.46+.9856474*n+1.915*Math.sin(g)+.02*Math.sin(2*g))*R,e=23.439*R;return[Math.atan2(Math.cos(e)*Math.sin(l),Math.cos(l))/R,Math.asin(Math.sin(e)*Math.sin(l))/R]};
const altSol=(m,h)=>{const j=jd(m,h),s=sol(j);return alt(s[0],s[1],lst(j))[0]};
const hora=h=>{h=((h%24)+24)%24;let a=Math.floor(h),b=Math.round((h-a)*60/5)*5;if(b==60){b=0;a=(a+1)%24}return a+':'+String(b).padStart(2,0)};
const RU=['norte','noreste','este','sudeste','sur','sudoeste','oeste','noroeste'];
let mes=6,h=21.5,hv=h,pend=0,D,S;
const cv=$('pl'),g=cv.getContext('2d');
// disco: polo sur en el centro; ángulo 0 arriba, positivo hacia la derecha
const pt=(ra,de,L,r)=>{const q=(de+90)/(90+DM)*r,a=(L-ra)*R;return[q*Math.sin(a),-q*Math.cos(a)]};
const pre=()=>{const d=Math.min(devicePixelRatio||1,2);S=Math.round(cv.clientWidth*d);if(!S)return;cv.width=cv.height=S;D=document.createElement('canvas');D.width=D.height=S;const c=D.getContext('2d'),r=S/2*.985;c.translate(S/2,S/2);
 c.beginPath();c.arc(0,0,r,0,7);c.clip();c.fillStyle='#16213c';c.fillRect(-S,-S,2*S,2*S);
 CIELO.v.forEach((p,i)=>{c.beginPath();p.forEach(l=>{for(let k=0;k<l.length;k+=2){const q=pt(l[k],l[k+1],0,r);k?c.lineTo(...q):c.moveTo(...q)}c.closePath()});c.fillStyle=['#8fb0e02e','#a9c0e838','#cfd6f040','#ffe9c958'][i];c.filter=`blur(${S/260}px)`;c.fill('evenodd')});c.filter='none';
 for(const[a,b,w]of[[80,-69,.026],[15,-72.8,.014]]){const q=pt(a,b,0,r),y=c.createRadialGradient(...q,0,...q,w*S);y.addColorStop(0,'#dfe7ff88');y.addColorStop(1,'#dfe7ff00');c.fillStyle=y;c.fillRect(-S,-S,2*S,2*S)}
 c.strokeStyle='#ffffff8a';c.lineWidth=S/900;for(const n in CIELO.l){if(n=='CMa')continue;CIELO.l[n].forEach(l=>{c.beginPath();l.forEach((a,k)=>{const q=pt(a[0],a[1],0,r);k?c.lineTo(...q):c.moveTo(...q)});c.stroke()})}
 c.fillStyle='#fff';const E=CIELO.e;for(let k=0;k<E.length;k+=3){const q=pt(E[k],E[k+1],0,r);c.globalAlpha=Math.min(1,1.15-E[k+2]*.14);c.beginPath();c.arc(...q,S/900*Math.max(.55,4.1-E[k+2]*.72),0,7);c.fill()}c.globalAlpha=1};
const ET=[['Cruz del Sur',187,-60,1.5],['Orión',84,0,-1],['Escorpio',247,-31,1.2],['Nubes de Magallanes',52,-74,1.4]];
const dib=()=>{pend=0;if(!D)return;const dif=h-hv;hv+=mov?dif*.16:dif;if(Math.abs(dif)<.002)hv=h;const L=lst(jd(mes,hv)),r=S/2*.985,T=alt(...GC,L);
 g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,S,S);g.translate(S/2,S/2);g.save();g.rotate(L*R);g.drawImage(D,-S/2,-S/2);g.restore();
 // amanecer o anochecer
 const s=altSol(mes,hv),luz=Math.max(0,Math.min(1,(s+18)/20));if(luz){g.beginPath();g.arc(0,0,r,0,7);g.fillStyle=`rgba(140,178,224,${luz*.92})`;g.fill()}
 // lo que queda bajo el horizonte
 g.beginPath();g.arc(0,0,r*1.01,0,7);for(let a=360;a>=0;a-=3){const z=a*R,de=Math.asin(Math.cos(LA*R)*Math.cos(z)),H=Math.atan2(-Math.sin(z),-Math.sin(LA*R)*Math.cos(z)),q=(de/R+90)/(90+DM)*r;const x=q*Math.sin(H),y=-q*Math.cos(H);a==360?g.moveTo(x,y):g.lineTo(x,y)}g.closePath();g.fillStyle='#c5d0dfee';g.fill('evenodd');g.strokeStyle='#141a28';g.lineWidth=S/340;
 g.beginPath();g.arc(0,0,r,0,7);g.stroke();const f=S/27;g.fillStyle='#141a28';g.textAlign='center';g.textBaseline='middle';g.font=`650 ${f*.82}px So`;const sy=(90-52)/(90+DM)*r;g.fillText('SUR',0,sy+f);g.fillStyle=luz>.5?'#141a28':'#fff';g.fillText('NORTE',0,-r+f*1.15);g.fillStyle='#141a28';g.fillText('ESTE',-r*.84,-r*.1);g.fillText('OESTE',r*.84,-r*.1);
 const et=(t,ra,de,o,c)=>{if(alt(ra,de,L)[0]<3||luz>.75)return;const[x,y]=pt(ra,de,L,r);g.font=`600 ${f*.72}px So`;g.fillStyle=c||'#fff';g.strokeStyle='#16213c';g.lineWidth=f*.16;g.lineJoin='round';const yy=y+o*f*1.1;const w=g.measureText(t).width/2,xx=Math.max(-r*.8+w,Math.min(r*.8-w,x));g.strokeText(t,xx,yy);g.fillText(t,xx,yy)};
 if(T[0]>0){const[x,y]=pt(...GC,L,r);g.beginPath();g.arc(x,y,f*.75,0,7);g.strokeStyle='#ff4a36';g.lineWidth=S/190;g.stroke()}ET.forEach(e=>{if(e[0]=='Escorpio')return;et(...e)});et('Centro de la galaxia',...GC,-1.25,'#ffb3a8');
 if(hv!=h)pi()};
const pi=()=>{if(!pend)pend=requestAnimationFrame(dib)};
// tramo oscuro con el centro a más de 15 grados
const tramo=m=>{let a=null,b=null,mx=-99,hm=0;for(let x=17;x<=31;x+=.1){const T=alt(...GC,lst(jd(m,x)))[0];if(altSol(m,x)<-15&&T>15){a??=x;b=x;if(T>mx){mx=T;hm=x}}}return a==null?null:[a,b,hm,mx]};
const txt=()=>{const j=jd(mes,h),[a,z]=alt(...GC,lst(j)),s=altSol(mes,h),t=tramo(mes),dia=(h%24)<12?16:15;let m=`<b>${dia} de ${M[mes]}, ${hora(h)}.</b> `;
 m+=s>-6?'Todavía hay luz de día.':s>-15?'El cielo todavía no está del todo oscuro.':a<0?'El centro de la galaxia está bajo el horizonte.':a>75?'El centro de la galaxia está casi arriba de tu cabeza.':`El centro de la galaxia está a ${Math.round(a)}° de altura, hacia el ${RU[Math.round(z/45)%8]}.`;
 m+=t&&t[1]-t[0]>.4?` En ${M[mes]} conviene salir entre las ${hora(t[0])} y las ${hora(t[1])}.`:` En ${M[mes]} el centro no se ve de noche, es época de Orión y las Nubes de Magallanes.`;$('re').innerHTML=m+'<span class="ayu" style="display:block">Girá el cielo con el dedo para cambiar la hora.</span>';cv.setAttribute('aria-valuenow',(h%24).toFixed(1));cv.setAttribute('aria-valuetext',hora(h))};
const elige=m=>{mes=m;const t=tramo(m);h=t&&t[1]-t[0]>.4?Math.min(t[2],t[0]+3.5):23;if(Math.abs(h-hv)<.05)hv=h-1;document.querySelectorAll('.ms button').forEach((b,i)=>b.setAttribute('aria-pressed',i==m));txt();pi()};
M.forEach((n,i)=>{const b=document.createElement('button');b.type='button';b.textContent=n[0].toUpperCase()+n.slice(1,3);b.setAttribute('aria-label',n);b.onclick=()=>elige(i);$('ms').append(b)});
let ar=null;const an=e=>{const r=cv.getBoundingClientRect();return Math.atan2(e.clientX-r.left-r.width/2,-(e.clientY-r.top-r.height/2))/R/15};
const mv=d=>{h+=d;if(h<17)h=17;if(h>31)h=31;txt();pi()};
cv.addEventListener('pointerdown',e=>{ar=an(e);cv.setPointerCapture(e.pointerId)});cv.addEventListener('pointermove',e=>{if(ar==null)return;const n=an(e);let d=n-ar;if(d>12)d-=24;if(d<-12)d+=24;ar=n;mv(d)});for(const n of['pointerup','pointercancel'])cv.addEventListener(n,()=>ar=null);
cv.addEventListener('keydown',e=>{const d={ArrowRight:.25,ArrowUp:.25,ArrowLeft:-.25,ArrowDown:-.25}[e.key];if(d){e.preventDefault();mv(d)}});
new ResizeObserver(()=>{if(Math.round(cv.clientWidth*Math.min(devicePixelRatio||1,2))!=S){pre();pi()}}).observe(cv);pre();hv=17;elige(6);document.fonts.ready.then(pi);
const el={m:'presencial',c:document.querySelector('[data-c]').dataset.c},msj=()=>{const t=`Hola Lucas! Quiero hacer el taller ${el.m}. ${el.c}. Cuándo es la próxima fecha?`;$('msj').textContent=t;$('ir').href='https://wa.me/5492235600920?text='+encodeURIComponent(t)};msj();
document.querySelectorAll('.bs').forEach(x=>x.querySelectorAll('button').forEach(b=>b.onclick=()=>{x.querySelectorAll('button').forEach(y=>y.setAttribute('aria-pressed',y==b));b.dataset.m?el.m=b.dataset.m:el.c=b.dataset.c;msj()}));
if(/animada/.test(location.search))document.querySelectorAll('.vo').forEach(a=>a.href='../?animada');
const ba=document.querySelector('.barra'),bb=()=>ba.classList.toggle('on',scrollY>innerHeight*.75);addEventListener('scroll',bb,{passive:true});bb();
