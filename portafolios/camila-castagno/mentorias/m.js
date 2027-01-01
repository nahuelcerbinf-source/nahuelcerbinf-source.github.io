(()=>{
const $=(s,e=document)=>[...e.querySelectorAll(s)],id=x=>document.getElementById(x),mov=document.documentElement.classList.contains('mov');
const esc=id('esc'),im=esc.querySelector('img'),v=id('vis'),tira=id('tira'),dev=id('dev');
let x=.5,y=.5,n=0;const fotos=[];
const lim=()=>{const w=v.offsetWidth/esc.clientWidth/2,h=v.offsetHeight/esc.clientHeight/2;x=Math.max(w,Math.min(1-w,x));y=Math.max(h,Math.min(1-h,y))};
const pon=()=>{lim();v.style.transform=`translate(${x*esc.clientWidth-v.offsetWidth/2}px,${y*esc.clientHeight-v.offsetHeight/2}px)`};
let toc=false,ar=null;
const baja=e=>{if(e.target.id==='disp')return;toc=true;ar=e.pointerId;esc.setPointerCapture(ar);va(e)},va=e=>{const r=esc.getBoundingClientRect();x=(e.clientX-r.left)/r.width;y=(e.clientY-r.top)/r.height;pon()};
esc.addEventListener('pointerdown',baja);esc.addEventListener('pointermove',e=>{if(ar===e.pointerId)va(e);else if(e.pointerType==='mouse'&&e.target.id!=='disp'){toc=true;va(e)}});
['pointerup','pointercancel'].forEach(t=>esc.addEventListener(t,()=>ar=null));
// en escritorio el visor sigue al mouse: un clic saca la foto
esc.addEventListener('click',e=>{if(e.target.id!=='disp'&&matchMedia('(hover:hover)').matches)saca()});
v.addEventListener('keydown',e=>{const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(d){e.preventDefault();toc=true;x+=d[0]*.04;y+=d[1]*.04;pon()}else if(e.key==='Enter'||e.key===' '){e.preventDefault();saca()}});
id('disp').onclick=()=>saca();
const lee=()=>{const c=y<.42?'el edificio':y>.62&&Math.abs(x-.45)<.3?'la gente':'el espacio entre la gente y el edificio';return c};
function saca(){toc=true;v.classList.remove('ya');v.offsetWidth;if(mov)v.classList.add('ya');
  const W=esc.clientWidth,H=esc.clientHeight,s=Math.max(W/im.naturalWidth,H/im.naturalHeight),ox=(im.naturalWidth*s-W)/2,oy=(im.naturalHeight*s-H)/2;
  const c=document.createElement('canvas');c.width=320;c.height=400;c.setAttribute('role','img');c.setAttribute('aria-label','Tu foto, con el encuadre en '+lee());
  c.getContext('2d').drawImage(im,(x*W-v.offsetWidth/2+ox)/s,(y*H-v.offsetHeight/2+oy)/s,v.offsetWidth/s,v.offsetHeight/s,0,0,320,400);
  tira.children[n%3].replaceWith(c);fotos[n%3]=lee();n++;
  const dif=new Set(fotos).size;dev.textContent=n===1?'Esa ya es una decisión tuya. Probá otra.':n===2?'Mismo lugar, otra foto. Te queda una.':n===3?(dif>1?'Tres fotos distintas de una sola escena. Eso es tener una mirada, y se entrena.':'Las tres miran hacia '+lee()+'. Ya se nota qué te llama, y desde ahí se empieza.'):'Seguí, entra una nueva cada vez.';msj()}
addEventListener('resize',pon);im.decode?.().catch(()=>0).finally(pon);pon();
// paseo del visor hasta que lo tocan
if(mov){const t0=performance.now();const q=t=>{if(toc)return;const a=(t-t0)/2600;x=.48+.26*Math.sin(a);y=.52+.2*Math.sin(a*1.6+.6);pon();requestAnimationFrame(q)};requestAnimationFrame(q)}
const L=$('#lista button'),o=$('.ops button'),m=id('msj'),une=l=>l.length>1?l.slice(0,-1).join(', ')+' y '+l.at(-1):l[0],on=b=>b.getAttribute('aria-pressed')==='true';
function msj(){const t=L.filter(on).map(b=>b.dataset.n),e=o.find(on);m.textContent='Hola Cami! Hago fotos'+(e?', '+e.textContent:'')+' y me interesa una mentoría'+(t.length?' para trabajar '+une(t):'')+'. Me contás cómo son los encuentros?';
  id('ir').href='https://wa.me/5491140850838?text='+encodeURIComponent(m.textContent)}
L.forEach(b=>b.onclick=()=>{b.setAttribute('aria-pressed',!on(b));msj()});
o.forEach(b=>b.onclick=()=>{const z=!on(b);o.forEach(q=>q.setAttribute('aria-pressed',false));b.setAttribute('aria-pressed',z);msj()});msj();
const ba=document.querySelector('.barra');new IntersectionObserver(([e])=>ba.classList.toggle('on',!e.isIntersecting&&e.boundingClientRect.top<0)).observe(document.querySelector('.inicio'));
})();
