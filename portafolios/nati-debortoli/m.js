(async()=>{
const $=(s,e=document)=>[...e.querySelectorAll(s)],id=x=>document.getElementById(x),mov=document.documentElement.classList.contains('mov'),cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
// acercarse: cuatro fotos del mismo lugar, cada vez mas cerca
const zo=document.querySelector('.zoom'),I=$('.pant img'),no=document.querySelector('.nom'),L=$('.l');
const sm=x=>x*x*(3-2*x);let pend=false;
const pinta=()=>{pend=false;const r=zo.getBoundingClientRect(),h=r.height-innerHeight;if(r.bottom<-50)return;const p=cl(-r.top/h)*3.35;
  I.forEach((e,i)=>{const t=p-i,en=i?sm(cl((t+.28)/.28)):1;e.style.opacity=en;e.style.visibility=t>1.05||en===0?'hidden':'visible';
    e.style.transform=`scale(${i===0?1+1.9*cl(t)**1.6:i===3?1.16-.12*cl((t+.28)/.63):1+.05*0+.62*cl((t+.28)/1.28)**1.5})`});
  no.style.opacity=1-cl(p/.42);no.style.transform=`translateY(${-60*cl(p/.42)}px)`;
  [[.34,.82],[1.1,1.72],[2.9,9]].forEach(([a,b],i)=>L[i].style.opacity=Math.min(cl((p-a)/.18),cl((b-p)/.16)))};
if(mov){addEventListener('scroll',()=>{if(!pend){pend=true;requestAnimationFrame(pinta)}},{passive:true});addEventListener('resize',pinta);pinta()}
// el mundo
const F=[
 ['Mendoza',[-69.1,-32.9],'mendoza','Una postboda en viaje por la cordillera. Lago, río, pastos y cuatro horas de risas.','35% 50%'],
 ['Mar Chiquita',[-62.6,-30.7],'marchiquita','Una preboda en la laguna, con el sol justo entre las manos.','50% 50%'],
 ['Arroyito',[-63.05,-31.42],'arroyito','Mis primeros novios después de la pandemia.','58% 50%'],
 ['Florencia',[11.26,43.77],'florencia','Me llevaron hasta Italia para contar su boda. Terminamos tomando helado.','48% 50%'],
 ['Alpes suizos',[9.8,46.6],'alpes','Cinco días en camioneta. Esta es justo antes de que se largue a nevar.','50% 42%'],
 ['Londres',[-.12,51.5],'londres','Una preboda de tres días, recorriendo la ciudad con ellos.','50% 62%'],
 ['Escocia',[-4.4,56.9],'escocia','Una postboda con kilt, manta y mucho viento.','50% 22%']];
F[0][3]='Una postboda en viaje por la cordillera, con lago, río y montaña.';F[6][3]='Una postboda con kilt y una manta para dos.';
const cv=id('g'),x=cv.getContext('2d'),T=await fetch('mundo.json').then(r=>r.json()).catch(()=>null);
const tierra=T&&G.feature(T,T.objects.land),pais=T?G.feature(T,T.objects.countries).features:[],pr=G.geoOrthographic().clipAngle(90).precision(.6),pa=G.geoPath(pr,x),gr=G.geoGraticule10();
let rot=[62,18],act=-1,mio=null,nomb='',W=0,arco=null,av=1,raf=0;
const mide=()=>{const d=Math.min(2,devicePixelRatio||1);W=cv.clientWidth;cv.width=cv.height=W*d;x.setTransform(d,0,0,d,0,0);pr.translate([W/2,W/2]).scale(W/2-3);dib()};
function dib(){if(!W)return;pr.rotate([rot[0],rot[1]]);x.clearRect(0,0,W,W);
  const s=x.createRadialGradient(W*.36,W*.3,W*.05,W/2,W/2,W*.52);s.addColorStop(0,'#47665b');s.addColorStop(1,'#24362f');
  x.beginPath();pa({type:'Sphere'});x.fillStyle=s;x.fill();
  x.beginPath();pa(gr);x.strokeStyle='#ffffff14';x.lineWidth=1;x.stroke();
  if(tierra){x.beginPath();pa(tierra);x.fillStyle='#dcc6b2';x.fill()}
  if(mio&&mio.f){x.beginPath();pa(mio.f);x.fillStyle='#e88a63';x.fill()}
  const c=[-rot[0],-rot[1]];
  if(arco){x.beginPath();pa({type:'LineString',coordinates:Array.from({length:40},(_,i)=>arco(i/39*av))});x.strokeStyle='#c4532f';x.lineWidth=2.5;x.setLineDash([7,6]);x.stroke();x.setLineDash([])}
  F.forEach((f,i)=>{if(G.geoDistance(f[1],c)>1.5)return;const q=pr(f[1]);x.beginPath();x.arc(q[0],q[1],i===act?8:5.5,0,7);x.fillStyle='#c4532f';x.fill();x.lineWidth=2.5;x.strokeStyle='#fff';x.stroke();
    if(i===act){x.font='600 17px Fig,sans-serif';const w=x.measureText(f[0]).width,l=q[0]+w+30>W?-w-30:12;x.fillStyle='#1c2a26e0';x.beginPath();x.roundRect(q[0]+l,q[1]-15,w+18,30,15);x.fill();x.fillStyle='#fff';x.textBaseline='middle';x.fillText(f[0],q[0]+l+9,q[1]+1)}});
  if(mio&&G.geoDistance(mio.c,c)<1.5){const q=pr(mio.c);x.beginPath();x.moveTo(q[0],q[1]);x.bezierCurveTo(q[0]-22,q[1]-18,q[0]-12,q[1]-38,q[0],q[1]-26);x.bezierCurveTo(q[0]+12,q[1]-38,q[0]+22,q[1]-18,q[0],q[1]);x.fillStyle='#fff';x.fill();x.lineWidth=2;x.strokeStyle='#c4532f';x.stroke()}}
const vuela=(c,ms=1500,dsd=null)=>{cancelAnimationFrame(raf);arco=dsd?G.geoInterpolate(dsd,c):null;const a=[-rot[0],-rot[1]],k=G.geoInterpolate(a,[c[0],c[1]*.75]),t0=performance.now();if(!mov){const z=k(1);rot=[-z[0],-z[1]];av=1;dib();return}
  const q=t=>{const u=cl((t-t0)/ms),z=k(sm(u));av=Math.max(.01,sm(u));rot=[-z[0],-z[1]];dib();if(u<1)raf=requestAnimationFrame(q)};raf=requestAnimationFrame(q)};
const mar=id('marco'),bs=F.map((f,i)=>{const b=document.createElement('button');b.type='button';b.textContent=f[0];b.onclick=()=>{toc=true;ve(i)};id('lug').append(b);return b});
const ve=i=>{if(i===act)return;const d=act>=0?F[act][1]:null;act=i;const f=F[i],im=new Image;im.src=`img/${f[2]}.webp`;im.alt='Foto de Nati en '+f[0];im.style.objectPosition=f[4];im.style.setProperty('--x',matchMedia('(max-width:820px)').matches?'50%':'0%');
  (im.decode?im.decode():Promise.resolve()).catch(()=>0).then(()=>{if(act!==i)return;mar.append(im);setTimeout(()=>{while(mar.children.length>1&&mar.lastChild===im)mar.firstChild.remove()},950)});
  id('tit').textContent=f[0];id('tex').textContent=f[3];bs.forEach((b,k)=>b.setAttribute('aria-pressed',k===i));const l=id('lug');if(l.scrollWidth>l.clientWidth)l.scrollTo({left:bs[i].offsetLeft-l.clientWidth/2+bs[i].offsetWidth/2,behavior:mov?'smooth':'auto'});
  vuela(f[1],d&&G.geoDistance(d,f[1])<.3?700:1700,d)};
let toc=false,ag=null,vel=0;
cv.addEventListener('pointerdown',e=>{toc=true;cancelAnimationFrame(raf);ag={x:e.clientX,y:e.clientY,r:[...rot],m:0};vel=0;cv.setPointerCapture(e.pointerId)});
cv.addEventListener('pointermove',e=>{if(!ag)return;const dx=e.clientX-ag.x,dy=e.clientY-ag.y,k=115/W;ag.m=Math.max(ag.m,Math.hypot(dx,dy));if(ag.m<5)return;const n=ag.r[0]+dx*k;vel=n-rot[0];arco=null;rot=[n,cl(ag.r[1]-dy*k,-75,75)];dib()});
cv.addEventListener('pointerup',e=>{if(!ag)return;const m=ag.m;ag=null;
  if(m<6){const r=cv.getBoundingClientRect(),p=[e.clientX-r.left,e.clientY-r.top];const i=F.reduce((b,f,k)=>{if(G.geoDistance(f[1],[-rot[0],-rot[1]])>1.5)return b;const q=pr(f[1]),d=Math.hypot(q[0]-p[0],q[1]-p[1]);return d<20&&d<b[1]?[k,d]:b},[-1,99])[0];
    const c=pr.invert(p);if(i>=0&&i!==act){ve(i);return}if(!c||Math.hypot(p[0]-W/2,p[1]-W/2)>W/2-3)return;const f=pais.find(z=>G.geoContains(z,c));mio={c,f};nomb=f?f.properties.n:'';arco=null;act=-1;bs.forEach(b=>b.setAttribute('aria-pressed',false));dib();
    id('tit').textContent=f?'Nos vemos en '+nomb:'En el medio del mar';id('tex').textContent=f?'Ya lo sumé al mensaje de abajo.':'Un barco también sirve. Lo sumé al mensaje de abajo.';msj();return}
  if(mov){const q=()=>{vel*=.94;rot[0]+=vel;dib();if(Math.abs(vel)>.05)raf=requestAnimationFrame(q)};q()}});
cv.addEventListener('pointercancel',()=>ag=null);
cv.addEventListener('keydown',e=>{const d={ArrowLeft:[12,0],ArrowRight:[-12,0],ArrowUp:[0,-10],ArrowDown:[0,10]}[e.key];if(d){e.preventDefault();toc=true;cancelAnimationFrame(raf);arco=null;rot=[rot[0]+d[0],cl(rot[1]+d[1],-75,75)];dib()}});
// mensaje
const o=$('.ops button'),m=id('msj'),av2=id('aviso');
function msj(){const q=o.find(b=>b.getAttribute('aria-pressed')==='true');m.textContent='Hola Nati! Vimos tus fotos y queremos que nos acompañes'+(q?' en '+q.textContent:'')+'. '+(mio?nomb?'Va a ser en '+nomb+'. ':'Va a ser arriba de un barco. ':'')+'Tenés fechas?'}
o.forEach(b=>b.onclick=()=>{const v=b.getAttribute('aria-pressed')!=='true';o.forEach(z=>z.setAttribute('aria-pressed',false));b.setAttribute('aria-pressed',v);msj()});msj();
id('ir').addEventListener('click',()=>{navigator.clipboard?.writeText(m.textContent).then(()=>av2.textContent='Mensaje copiado. Pegalo en el chat.',()=>av2.textContent='Copiá el mensaje de arriba y pegalo en el chat.')});
new ResizeObserver(mide).observe(cv);ve(0);document.fonts?.ready.then(dib);
let visto=false;new IntersectionObserver(([e])=>visto=e.isIntersecting,{threshold:.5}).observe(cv);
if(mov)setInterval(()=>{if(visto&&!toc&&!document.hidden)ve([3,4,5,6,0,1,2][[0,3,4,5,6,1,2].indexOf(act)])},4600);
const ba=document.querySelector('.barra');new IntersectionObserver(([e])=>ba.classList.toggle('on',!e.isIntersecting&&e.boundingClientRect.top<0)).observe(zo);
})();
