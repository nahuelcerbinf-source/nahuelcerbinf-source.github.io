(()=>{
const $=(s,e=document)=>[...e.querySelectorAll(s)],id=x=>document.getElementById(x),mov=document.documentElement.classList.contains('mov'),cl=x=>Math.max(0,Math.min(1,x)),on=b=>b.getAttribute('aria-pressed')==='true';
let K=null;try{K=Casa(id('c'),mov)}catch(e){id('c').remove()}
const E=$('.et button'),rx=id('rx'),o=$('.ops button'),m=id('msj'),av=id('aviso');
if(K)setTimeout(()=>K.etapa(0,true),mov?500:0);
E.forEach(b=>b.onclick=()=>{b.setAttribute('aria-pressed',!on(b));K?.etapa(+b.dataset.e,on(b));msj()});
rx.onclick=()=>{rx.setAttribute('aria-pressed',!on(rx));rx.textContent=on(rx)?'Ver la casa terminada':'Ver la estructura';K?.estructura(on(rx))};
function msj(){const e=E.filter(on).map(b=>b.dataset.e==='1'?'otro dormitorio':'una galería'),q=o.findIndex(on);
  m.textContent='Hola! '+(q===2?'Estoy por comprar una propiedad y quiero que la revisen antes de firmar.'+(e.length?' Después le sumaría '+e.join(' y ')+'.':''):q===1?'Quiero ampliar mi casa'+(e.length?' con '+e.join(' y '):'')+'.':(q===0?'Ya tengo terreno y quiero':'Quiero')+' hacer mi casa por etapas. Arrancaría con living, cocina, baño y dormitorio'+(e.length?', y después sumaría '+e.join(' y '):'')+'.')+' Cómo seguimos?'}
o.forEach(b=>b.onclick=()=>{const v=!on(b);o.forEach(z=>z.setAttribute('aria-pressed',false));b.setAttribute('aria-pressed',v);msj()});msj();
id('ir').addEventListener('click',()=>{navigator.clipboard?.writeText(m.textContent).then(()=>av.textContent='Mensaje copiado. Pegalo en el chat.',()=>av.textContent='Copiá el mensaje de arriba y pegalo en el chat.')});
// del dicho al hecho: cada foto tapa a la anterior de abajo hacia arriba
const d=document.querySelector('.dicho'),F=$('.pant figure');let pe=false;
const pin=()=>{pe=false;const r=d.getBoundingClientRect(),p=cl(-r.top/(r.height-innerHeight))*2.3;F.forEach((f,i)=>{const k=i?cl((p-i+.75)/.75):1,e=k*k*(3-2*k);f.style.clipPath=`inset(${100*(1-e)}% 0 0 0)`;f.querySelector('img').style.transform=`scale(${1.14-.14*cl((p-i+1)/1.6)})`})};
if(mov){addEventListener('scroll',()=>{if(!pe){pe=true;requestAnimationFrame(pin)}},{passive:true});addEventListener('resize',pin);pin()}
const ba=document.querySelector('.barra');new IntersectionObserver(([e])=>ba.classList.toggle('on',!e.isIntersecting&&e.boundingClientRect.top<0)).observe(id('inicio'));
})();
