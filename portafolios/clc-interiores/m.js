(()=>{
const mov=document.documentElement.classList.contains('mov'),$=(s,e=document)=>[...e.querySelectorAll(s)];
// cortinas: k va de 0 (cerradas) a 1 (abiertas)
const v=document.getElementById('ventana'),r=document.getElementById('abre');let k=.82,turno=0;
const pon=x=>{k=Math.max(0,Math.min(1,x));v.style.setProperty('--k',k);r.value=Math.round(k*100)};
const suave=x=>{v.classList.add('va');pon(x)};
const espera=ms=>new Promise(f=>setTimeout(f,mov?ms:0));
let d=null;
v.addEventListener('pointerdown',e=>{turno++;const b=v.getBoundingClientRect();d={x:e.clientX,k,s:e.clientX<b.left+b.width/2?1:-1,w:b.width*.42,m:0};v.setPointerCapture(e.pointerId)});
v.addEventListener('pointermove',e=>{if(!d)return;const q=e.clientX-d.x;if(Math.abs(q)>4){d.m=1;v.classList.remove('va')}if(d.m)pon(d.k-q*d.s/d.w)});
v.addEventListener('pointerup',()=>{if(d&&!d.m)suave(k>.5?0:1);d=null});
v.addEventListener('pointercancel',()=>d=null);
r.addEventListener('input',()=>{turno++;suave(r.value/100)});
// elegir tela: se cierran, cambia el genero y se vuelven a abrir
const ts=$('.telas button');
const viste=t=>document.body.dataset.tela=t;
ts.forEach(b=>b.onclick=async()=>{const n=++turno;ts.forEach(x=>x.setAttribute('aria-pressed',x===b));
  if(mov){suave(0);await espera(780);if(n!==turno){viste(b.dataset.t);return}}
  viste(b.dataset.t);await espera(260);if(n===turno)suave(.82)});
if(mov){pon(0);const n=turno;setTimeout(()=>{if(n===turno)suave(.82)},650)}
// barra
const h=document.querySelector('.ficha h1'),ba=document.querySelector('.barra');
new IntersectionObserver(([e])=>ba.classList.toggle('on',!e.isIntersecting&&e.boundingClientRect.top<0)).observe(document.querySelector('.inicio'));
// cocina
const ps=$('.foto button'),da=document.querySelector('.dato');
const ve=b=>{ps.forEach(x=>x.setAttribute('aria-pressed',x===b));da.children[0].textContent=b.dataset.h;da.children[1].textContent=b.dataset.p};
ps.forEach(b=>{b.setAttribute('aria-label',b.dataset.h);b.onclick=()=>ve(b)});ve(ps[0]);
// mensaje
const o=$('.ops button'),m=document.getElementById('msj'),av=document.getElementById('aviso');
const arma=()=>{const l=o.filter(y=>y.getAttribute('aria-pressed')==='true').map(y=>y.textContent);
  m.textContent='Hola Cayetano! Vi tu trabajo y quiero cambiar '+(l.length?l.length>1?l.slice(0,-1).join(', ')+' y '+l.at(-1):l[0]:'un ambiente de mi casa')+'. Podemos hablar?'};
arma();o.forEach(x=>x.onclick=()=>{x.setAttribute('aria-pressed',x.getAttribute('aria-pressed')!=='true');arma()});
document.getElementById('ir').addEventListener('click',()=>{navigator.clipboard?.writeText(m.textContent).then(()=>av.textContent='Mensaje copiado. Pegalo en el chat.',()=>av.textContent='Copiá el mensaje de arriba y pegalo en el chat.')});
})();
