(()=>{
const R=document.documentElement,mov=R.classList.contains('mov'),$=s=>document.querySelector(s),
p=$('.plato'),foto=$('.luz'),L=[...document.querySelectorAll('h1 i')],ini=$('.inicio');
let g=0,vel=mov?14:0,ag=false,ult=0,tUlt=0,visto=true,raf=0,hPint=-99;
const BASE=mov?14:0;
function pinta(){
  p.style.setProperty('--g',g.toFixed(1));
  const h=((g%360)+360)%360;
  if(Math.abs(h-hPint)>2.5){hPint=h;foto.style.filter=`hue-rotate(${h.toFixed(0)}deg) saturate(1.2)`;R.style.setProperty('--h',(176+h)%360|0);p.setAttribute('aria-valuenow',h|0)}
  // las letras saltan como un ecualizador segun la velocidad del plato
  const f=Math.min(1,Math.max(0,(Math.abs(vel)-40)/500));
  L.forEach((l,i)=>l.style.transform=f?`scaleY(${(1+f*.3*Math.sin(g/16+i*1.9)).toFixed(3)})`:'');
}
let a=0;
function paso(t){raf=0;const dt=Math.min(.05,(t-a)/1000||0);a=t;
  if(!ag){vel+=(BASE*(vel<0?-1:1)-vel)*Math.min(1,dt*1.3);g+=vel*dt}
  else if(t-tUlt>90)vel*=.6;
  pinta();
  if(visto&&(ag||Math.abs(vel)>1))raf=requestAnimationFrame(paso)}
const arr=()=>{if(!raf){a=performance.now();raf=requestAnimationFrame(paso)}};
const ang=e=>{const b=p.getBoundingClientRect();return Math.atan2(e.clientY-b.top-b.height/2,e.clientX-b.left-b.width/2)*57.2958};
p.addEventListener('pointerdown',e=>{ag=true;ult=ang(e);tUlt=performance.now();vel=0;p.setPointerCapture(e.pointerId);arr()});
p.addEventListener('pointermove',e=>{if(!ag)return;let n=ang(e),d=n-ult;if(d>180)d-=360;if(d<-180)d+=360;ult=n;const t=performance.now();g+=d;vel=vel*.6+.4*d/Math.max(.008,(t-tUlt)/1000);vel=Math.max(-900,Math.min(900,vel));tUlt=t;if(!raf)pinta()});
['pointerup','pointercancel'].forEach(x=>p.addEventListener(x,()=>{ag=false;if(!mov&&Math.abs(vel)<30)vel=0;arr()}));
p.addEventListener('keydown',e=>{const d={ArrowRight:15,ArrowUp:15,ArrowLeft:-15,ArrowDown:-15}[e.key];if(d){e.preventDefault();g+=d;pinta()}});
new IntersectionObserver(([x])=>{visto=x.isIntersecting;if(visto)arr()}).observe(ini);
pinta();arr();
// barra
const ba=$('.barra'),h1=$('h1');const sc=()=>ba.classList.toggle('llena',h1.getBoundingClientRect().top<130);addEventListener('scroll',sc,{passive:true});sc();
// video: recien se carga cuando lo tocan
$('#play').onclick=()=>{const v=$('.video');v.classList.add('on');v.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/HlG7rryDp1c?autoplay=1" title="Set de Cami Lipski en Fruta" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>'};
// mensaje
const f=$('#f'),m=$('#msj'),av=$('#aviso');
const arma=()=>{const c=$('#ciu').value.trim(),d=$('#dia').value;let s='Hola Cami! Quiero llevarte a '+f.q.value+(c?' en '+c:'');
  if(d)s+=' el '+new Date(d+'T12:00').toLocaleDateString('es-AR',{weekday:'long',day:'numeric',month:'long'}).replace(',','');m.textContent=s+'. Tenés esa fecha libre?';if(!d)m.textContent=s+'. Qué fechas tenés libres?'};
f.addEventListener('input',arma);arma();
f.addEventListener('submit',e=>{e.preventDefault();navigator.clipboard?.writeText(m.textContent).then(()=>av.textContent='Mensaje copiado. Pegalo en el chat.',()=>av.textContent='Copiá el mensaje y pegalo en el chat.');open('https://ig.me/m/camilipski.dj','_blank','noopener')});
})();
