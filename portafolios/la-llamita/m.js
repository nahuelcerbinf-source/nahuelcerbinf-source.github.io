const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],id=i=>document.getElementById(i),mov=document.documentElement.classList.contains('mov'),hero=$('.hero');
const grupo=(c,f)=>{const b=[...c.querySelectorAll('button')];b.forEach((x,i)=>x.onclick=()=>{b.forEach(y=>y.setAttribute('aria-pressed',y===x));f(i,x)})};
new IntersectionObserver(e=>$('.barra').classList.toggle('si',!e[0].isIntersecting),{rootMargin:'-80px'}).observe(hero);
const api=Torneta(id('pz'),mov),T=api.T,NO={taza:'una taza',mate:'un mate',plato:'un plato',maceta:'una maceta',frasco:'un frasco'},CO=[['rojo','roja'],['azul','azul'],['verde','verde'],['amarillo','amarilla'],['negro','negra']],DI=['','con rayas','con lunares','con damero'];
let fo='frasco',co=0,di=0,hecha=0,tm=0,paso=0;
const pP=$$('.pasos button'),pan=[id('p0'),id('p1'),id('p2')],fem=()=>fo==='taza'||fo==='maceta';
const pieza=()=>`${NO[fo]} ${CO[co][+fem()]}${di?' '+DI[di]:''}`;
const ir=p=>{clearTimeout(tm);paso=p;pP.forEach((b,i)=>b.setAttribute('aria-pressed',i===p));pan.forEach((x,i)=>x.hidden=i!==p);hero.classList.remove('fuego');api.modo=p;T.E=0;hero.dataset.c=p?co:0;
 if(p===0){T.L=3;T.F=0;T.B.set('#857b6e');api.gira=2.6}
 if(p===1){T.L=1-id('nv').value/100;T.F=0;T.B.set('#e6dac6');api.gira=.7}
 if(p===2){T.L=1-id('nv').value/100;T.B.set('#e6dac6');hecha=1;const ver=()=>{hero.classList.remove('fuego');T.E=0;T.F=1;id('fin').textContent=`Te quedó ${pieza()}.`;api.pi()};
  if(mov){hero.classList.add('fuego');T.E=1.25;api.gira=.35;id('fin').textContent='Está en el horno.';tm=setTimeout(ver,2300)}else ver();escribir()}
 api.pi()};
pP.forEach((b,i)=>b.onclick=()=>ir(i));id('otra').onclick=()=>{api.pon(fo);ir(0)};
grupo($('#p0 .ch'),(i,x)=>{fo=x.dataset.f;api.pon(fo);escribir()});
grupo($('.co'),(i,x)=>{co=i;hero.dataset.c=i;T.G.set(x.style.getPropertyValue('--c'));api.pi();escribir()});
grupo($('#p1 .ch'),i=>{di=i;api.disenio=i;escribir()});
id('nv').oninput=e=>{T.L=1-e.target.value/100;api.pi()};
api.alTocar=()=>id('ay').textContent='Así. Cuando te guste, esmaltala.';
// mensaje
const g=[0,0],O=$$('.ops');O.forEach((c,k)=>grupo(c,i=>{g[k]=i;escribir()}));
function escribir(){const a=hecha?`Hice ${pieza()} en su página y me dieron ganas. `:'';id('msj').textContent=`Hola chicas! ${a}${['Quiero ir a las clases del taller','Quiero aprender desde mi casa','Quiero comprar una pieza'][g[0]]}. ${g[0]===2?'Me cuentan qué tienen?':['Nunca toqué arcilla','Algo de cerámica ya hice','Ya hago cerámica y tengo horno'][g[1]]+'. '+(g[0]?'Con qué curso me conviene empezar?':'Qué días hay lugar?')}`}
id('ir').onclick=()=>{const t=id('msj').textContent,a=id('aviso');(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>a.textContent='Mensaje copiado. Pegalo en el chat.',()=>a.textContent='Mantené apretado el mensaje para copiarlo.')};
grupo($('.fi'),(i,x)=>{$$('#ti li').forEach(l=>l.hidden=x.dataset.g&&l.dataset.g!==x.dataset.g);id('ti').scrollTo(0,0)});
escribir();
if(mov){api.T.L=3;api.gira=2.6;setTimeout(()=>api.pon('frasco'),350)}else api.pon('frasco',1);
