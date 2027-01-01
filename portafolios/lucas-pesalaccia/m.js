(()=>{
const $=(s,e=document)=>[...e.querySelectorAll(s)],id=x=>document.getElementById(x),mov=document.documentElement.classList.contains('mov'),on=b=>b.getAttribute('aria-pressed')==='true';
const av=id('av'),ar=id('arma'),M=Marco(id('marco'),{cambia(n,piso){ar.hidden=!n;av.textContent=piso?'Se cayó un piso. Mejor lo vemos antes de construir.':n===0?'Tocá una columna del edificio y sacala.':n===1?'El peso se fue a las de al lado. En rojo, las que ahora trabajan de más.':n<4?'Cada una que falta le pasa su parte a las que quedan.':'Por esto se calcula antes de construir.'}});
id('otra').onclick=()=>M.otra();ar.onclick=()=>M.arma();window.__M=M;
const E=id('inicio'),P=$('.p'),ba=document.querySelector('.barra');let a=-1;
const sc=()=>{const r=E.getBoundingClientRect(),q=Math.max(0,Math.min(.999,-r.top/(r.height-innerHeight))),k=Math.floor(q*5);if(k!==a){a=k;P.forEach((p,i)=>p.classList.toggle('on',i===k));M.paso(k)}ba.classList.toggle('on',r.bottom<60)};
addEventListener('scroll',sc,{passive:true});sc();
const O=$('button.ob');O.forEach(b=>b.onclick=()=>b.setAttribute('aria-pressed',!on(b)));
if(mov){const o=new IntersectionObserver(([e])=>{if(e.isIntersecting){o.disconnect();setTimeout(()=>O[0].setAttribute('aria-pressed',true),500)}},{threshold:.6});o.observe(O[0]);
const m=id('m2'),z=new IntersectionObserver(([e])=>{if(!e.isIntersecting)return;z.disconnect();const t=performance.now(),f=n=>{const u=Math.min(1,(n-t)/1500),v=Math.round(20000*(1-(1-u)**3));m.textContent=v.toLocaleString('es-AR');u<1&&requestAnimationFrame(f)};requestAnimationFrame(f)},{threshold:.6});z.observe(m)}
const G=$('.ops'),m=id('msj'),ir=id('ir');
function msj(){const g=G.map(x=>$('button',x).findIndex(on)),w=['una casa','un edificio','una nave','una obra ya construida'][g[0]];
m.textContent=g[0]===3?`Hola Lucas! Tengo ${w} y necesito revisar la estructura. ${['Tengo los planos','Todavía no tengo planos','Ya empezamos con los cambios'][g[1]]}. Me pasás presupuesto?`:`Hola Lucas! Quiero hacer ${w}. ${['Ya tengo los planos de arquitectura','Por ahora es una idea','La obra ya empezó'][g[1]]}. Me pasás presupuesto para la estructura?`;ir.href='https://wa.me/5491124039793?text='+encodeURIComponent(m.textContent)}
G.forEach(x=>$('button',x).forEach(b=>b.onclick=()=>{$('button',x).forEach(z=>z.setAttribute('aria-pressed',z===b));msj()}));msj();
})();
