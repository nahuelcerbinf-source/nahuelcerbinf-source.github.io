(()=>{
const mov=document.documentElement.classList.contains('mov'),$=s=>document.querySelector(s),
P=$('#pista'),C=[...document.querySelectorAll('.clip')],cab=$('#cab'),r=$('#t'),N=C.length,
tit=$('#tit'),rol=$('#rol'),ver=$('#ver'),num=$('#num'),pp=$('#pp');
let t=0,W=0,H=0,act=-1,play=mov,visto=true,raf=0,a=0;
// La tira entera mide siempre lo mismo: lo que se abre un clip se cierra el de al lado.
function pinta(){
  const ab=Math.min(H*.5625,W*.62),an=(W-ab)/(N-1);let x=0;
  C.forEach((c,i)=>{const w=an+(ab-an)*Math.max(0,1-Math.abs(i-t));c.style.width=w+'px';c.style.transform=`translateX(${x}px)`;x+=w});
  cab.style.transform=`translateX(${Math.max(13,Math.min(W-13,t/(N-1)*W))}px)`;
  const n=Math.round(t);if(n!==act){act=n;const c=C[n];tit.textContent=c.dataset.t;rol.textContent=c.dataset.r;ver.href=c.href;num.textContent=`${n+1} de ${N}`;r.setAttribute('aria-valuetext',c.dataset.t)}
  r.value=t;
}
const mide=()=>{W=P.clientWidth;H=P.clientHeight;pinta()};new ResizeObserver(mide).observe(P);mide();
const btn=()=>{pp.classList.toggle('pausa',!play);pp.setAttribute('aria-label',play?'Pausar':'Reproducir')};
// reproduce: se queda en cada clip y pasa al siguiente
let base=0,t0=0;
function paso(n){raf=0;if(!play||!visto)return;const s=(n-t0)/1000,q=s/2.6,k=Math.floor(q),f=Math.max(0,(q-k-.68)/.32);
  let v=base+k+f*f*(3-2*f);if(v>N-1+.3){base=0;t0=n;v=0}t=Math.min(N-1,v);pinta();raf=requestAnimationFrame(paso)}
const arr=()=>{if(play&&visto&&!raf){base=Math.round(t);if(base===N-1)base=0;t0=performance.now();raf=requestAnimationFrame(paso)}};
const para=()=>{play=false;cancelAnimationFrame(raf);raf=0;btn()};
pp.onclick=()=>{if(play)para();else{play=true;btn();arr()}};
new IntersectionObserver(([e])=>{visto=e.isIntersecting;if(!visto){cancelAnimationFrame(raf);raf=0}else arr()}).observe(P);
let baja=false,x0=0,y0=0,movio=false,eraTouch=false;
const de=e=>{const b=P.getBoundingClientRect();t=Math.max(0,Math.min(N-1,(e.clientX-b.left)/b.width*(N-1)));pinta()};
P.addEventListener('pointerdown',e=>{baja=true;movio=false;x0=e.clientX;y0=e.clientY});
addEventListener('pointermove',e=>{if(!baja)return;if(!movio&&Math.abs(e.clientX-x0)>5){movio=true;para()}if(movio)de(e)});
const fin=()=>{if(baja&&movio){const d=Math.round(t),o=t,i=performance.now();const s=n=>{if(baja||play)return;const q=Math.min(1,(n-i)/220);t=o+(d-o)*q;pinta();if(q<1)requestAnimationFrame(s)};requestAnimationFrame(s)}baja=false};
addEventListener('pointerup',fin);addEventListener('pointercancel',fin);
// un toque: si el clip ya esta abierto va al video, si no lo abre
C.forEach((c,i)=>c.addEventListener('click',e=>{if(movio){e.preventDefault();return}if(i!==Math.round(t)){e.preventDefault();para();const o=t,z=performance.now();const s=n=>{const q=Math.min(1,(n-z)/350);t=o+(i-o)*(1-(1-q)*(1-q));pinta();if(q<1&&!baja)requestAnimationFrame(s)};requestAnimationFrame(s)}}));
P.addEventListener('dragstart',e=>e.preventDefault());
r.addEventListener('input',()=>{para();t=+r.value;pinta()});
r.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key];if(d){e.preventDefault();para();t=Math.max(0,Math.min(N-1,Math.round(t)+d));pinta()}});
btn();arr();
// pistas que entran
const L=$('.pistas');if(mov){L.classList.add('fuera');new IntersectionObserver(([e],o)=>{if(e.isIntersecting){L.classList.remove('fuera');o.disconnect()}},{threshold:.25}).observe(L)}
// mensaje
const o=[...document.querySelectorAll('.ops button')],m=$('#msj'),av=$('#aviso');
const arma=()=>m.textContent='Hola TOMH! Quiero grabar '+o.find(b=>b.getAttribute('aria-pressed')==='true').textContent+'. Podemos hablar?';
o.forEach(b=>b.onclick=()=>{o.forEach(x=>x.setAttribute('aria-pressed',x===b));arma()});arma();
$('#ir').addEventListener('click',()=>navigator.clipboard?.writeText(m.textContent).then(()=>av.textContent='Mensaje copiado. Pegalo en el chat.',()=>av.textContent='Copiá el mensaje y pegalo en el chat.'));
})();
