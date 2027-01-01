(()=>{
const $=(s,e=document)=>[...e.querySelectorAll(s)],id=x=>document.getElementById(x),mov=document.documentElement.classList.contains('mov'),cl=x=>Math.max(0,Math.min(1,x)),sm=x=>x*x*(3-2*x),on=b=>b.getAttribute('aria-pressed')==='true';
// platos que salen de la cocina en una rueda
const I=id('inicio'),P=id('pant'),W=$('.pal'),D=$('#rueda img'),F=['#eebf8f','#ffb52b','#1f5a3c','#9c2414','#c9b79a'],T=['#56200f','#56200f','#fff1dc','#fff1dc','#56200f'],hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mz=(a,b,t)=>'rgb('+hex(a).map((v,i)=>Math.round(v+(hex(b)[i]-v)*t))+')';
const baj=document.querySelector('.baj');let p=0,giro=0,vel=0,viva=false,raf=0,t0=0;
const dib=()=>{const n=D.length-1,i=Math.min(n-1,Math.floor(p)),f=p-i,t=sm(cl((f-.28)/.44)),q=i+t,R=Math.max(innerWidth,innerHeight)*1.15;
  P.style.setProperty('--f',mz(F[i],F[i+1],t));P.style.setProperty('--t',mz(T[i],T[i+1],t));
  D.forEach((d,k)=>{const a=(k-q)*.66;d.style.visibility=Math.abs(k-q)<1.3?'visible':'hidden';d.style.transform=`translate(${Math.sin(a)*R}px,${(1-Math.cos(a))*R}px) rotate(${giro+(k-q)*150}deg)`});
  baj.style.opacity=cl(1-q*2.5);W.forEach((w,k)=>{const o=cl(1-Math.abs(k-q)*1.8);w.style.opacity=o;w.style.transform=`translateY(${(q-k)*-22}vh)`})};
const mide=()=>{p=cl(-I.getBoundingClientRect().top/(I.offsetHeight-innerHeight))*(D.length-1)};
const paso=t=>{raf=0;if(!viva)return;const dt=Math.min(.05,(t-t0)/1000||.016);t0=t;giro+=dt*(5+vel);vel*=Math.pow(.25,dt);mide();dib();raf=requestAnimationFrame(paso)};
if(mov){new IntersectionObserver(([e])=>{viva=e.isIntersecting;if(viva&&!raf){t0=performance.now();raf=requestAnimationFrame(paso)}}).observe(I);D.forEach(d=>d.onclick=()=>vel+=420);mide();dib()}
// lupa
const M=id('mar'),V=id('vid'),im=M.querySelector('img');let lx=.5,ly=.42;
const lup=()=>{const w=M.clientWidth,h=M.clientHeight,s=Math.max(w/2400,h/3201),iw=2400*s,ih=3201*s,ox=(w-iw)*.5,oy=(h-ih)*.46,z=Math.max(2.1,1/s/Math.min(2,devicePixelRatio||1)*1.15),r=V.offsetWidth/2,x=lx*w,y=ly*h;V.style.transform=`translate(${x-r}px,${y-r}px)`;V.style.backgroundSize=`${iw*z}px ${ih*z}px`;V.style.backgroundPosition=`${-((x-ox)*z-r+7)}px ${-((y-oy)*z-r+7)}px`};
M.addEventListener('pointermove',e=>{const r=M.getBoundingClientRect();lx=cl((e.clientX-r.left)/r.width);ly=cl((e.clientY-r.top)/r.height);lup()});M.addEventListener('pointerdown',e=>{const r=M.getBoundingClientRect();lx=cl((e.clientX-r.left)/r.width);ly=cl((e.clientY-r.top)/r.height);lup()});
M.addEventListener('keydown',e=>{const d={ArrowLeft:[-.04,0],ArrowRight:[.04,0],ArrowUp:[0,-.04],ArrowDown:[0,.04]}[e.key];if(d){e.preventDefault();lx=cl(lx+d[0]);ly=cl(ly+d[1]);lup()}});
addEventListener('resize',lup);lup();
// mensaje
const G=$('.ops'),m=id('msj'),av=id('aviso');
function msj(){const g=G.map(x=>$('button',x).find(on).textContent);m.textContent=`Hola Facu! Quiero renovar las fotos de ${g[0]}, para ${g[1]}. Tenés fecha en estas semanas?`}
G.forEach(x=>$('button',x).forEach(b=>b.onclick=()=>{$('button',x).forEach(z=>z.setAttribute('aria-pressed',z===b));msj()}));msj();
id('ir').addEventListener('click',()=>{navigator.clipboard?.writeText(m.textContent).then(()=>av.textContent='Mensaje copiado. Pegalo en el chat.',()=>av.textContent='Copiá el mensaje de arriba y pegalo en el chat.')});
const ba=document.querySelector('.barra');new IntersectionObserver(([e])=>ba.classList.toggle('on',!e.isIntersecting&&e.boundingClientRect.top<0)).observe(I);
})();
