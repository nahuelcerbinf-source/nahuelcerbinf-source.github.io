(()=>{
const mov=document.documentElement.classList.contains('mov'),$=(s,e=document)=>[...e.querySelectorAll(s)],id=i=>document.getElementById(i);
const L={
 ambar:['dunas','Las dunas de Fiambalá, en Catamarca.','Viajaron hasta ahí para una sola sesión, con el sol bajo y el viento moviendo la tela.','Mujer con un velo al viento en las dunas','55% 55%'],
 rojo:['whynot','Victoria Whynot, una noche de junio.','Resumen de la fiesta, filmado desde la cabina y la pista.','DJ tocando con luces rojas','50% 62%'],
 rosa:['rosa','Publicidad para una fiesta bizarra.','Todo rosa, del fondo al zapato.','Modelo vestida de rosa sobre fondo rosa','50% 40%'],
 azul:['kolombo','Kolombo pasó por La Rioja.','La película de esa noche, para Desierto.','Kolombo saludando con luz azul','50% 48%'],
 agua:['muertos','Homenaje a la Noche de los Muertos.','Un bote lleno de flores y velas en medio del agua, para Finca DN.','Mujer maquillada de calavera en un bote con flores','50% 40%'],
 sol:['preboda','Gabi y Rafa, antes del casamiento.','Sesión preboda con la última luz del día.','Pareja corriendo de espaldas al atardecer','50% 42%'],
 negro:['vino','Foto producto para una bodega.','Poca luz, puesta justo donde brilla.','Botella de vino y copa con uvas sobre negro','50% 60%']};
// prender una luz: la foto se abre como un foco
const ini=id('inicio'),fo=id('foto'),tx=id('txt'),lu=$('#luces button');
const pre=()=>Object.values(L).forEach(v=>{new Image().src='img/'+v[0]+'.webp'});
const prende=b=>{const v=L[b.dataset.c];lu.forEach(x=>x.setAttribute('aria-pressed',x===b));ini.dataset.l=b.dataset.c;tx.querySelector('.t').textContent=v[1];tx.querySelector('.d').textContent=v[2];
  const im=new Image();im.src='img/'+v[0]+'.webp';im.alt=v[3];im.style.setProperty('--p',v[4]);fo.append(im);
  const lim=()=>{while(fo.children.length>1&&fo.lastChild===im)fo.firstChild.remove()};
  if(!mov)return lim();
  const a=fo.getBoundingClientRect(),q=b.getBoundingClientRect(),x=q.left+20-a.left,y=q.top+20-a.top;
  im.animate([{clipPath:`circle(0px at ${x}px ${y}px)`,filter:'brightness(2.2)'},{clipPath:`circle(160vmax at ${x}px ${y}px)`,filter:'brightness(1)'}],{duration:900,easing:'cubic-bezier(.5,0,.2,1)'}).onfinish=lim};
lu.forEach(b=>b.onclick=()=>prende(b));
if('requestIdleCallback'in window)requestIdleCallback(pre);else setTimeout(pre,1500);
// qué filma
const T={preboda:'Sesión previa, fotos del día y la película de la fiesta.',musico:'Hernán Robles, músico de Chilecito. Fotos para su próximo disco.',vino:'Para la gráfica de tu local, las redes o el catálogo de venta.',gym:'Un gimnasio de La Rioja mostrado con su propia luz.',dunas:'Dunas, un bote con flores, un video hecho solo con efectos de sonido. Eso también lo hizo.'};
const co=$('.cosas button'),ca=id('caso'),ci=ca.querySelector('img'),cc=ca.querySelector('figcaption');
const caso=(b,a)=>{co.forEach(x=>x.setAttribute('aria-pressed',x===b));ci.src='img/'+b.dataset.i+'.webp';ci.alt=b.dataset.a;cc.textContent=T[b.dataset.i];if(mov&&a)ci.animate([{filter:'brightness(0)'},{filter:'brightness(1.5)',offset:.6},{filter:'brightness(1)'}],{duration:600})};
co.forEach(b=>b.onclick=()=>caso(b,1));caso(co[0]);
new IntersectionObserver(([e])=>document.querySelector('.barra').classList.toggle('on',!e.isIntersecting&&e.boundingClientRect.top<0)).observe(ini);
const o=$('.ops button'),m=id('msj'),av=id('aviso'),fe=id('fecha');
const arma=()=>{const b=o.find(x=>x.getAttribute('aria-pressed')==='true'),f=fe.value.split('-');m.textContent='Hola Facu! '+b.dataset.m+(f.length===3?` Sería el ${+f[2]}/${+f[1]}/${f[0]}.`:'')+' Podemos hablar?'};
o.forEach(b=>b.onclick=()=>{o.forEach(x=>x.setAttribute('aria-pressed',x===b));arma()});fe.oninput=arma;arma();
id('ir').addEventListener('click',()=>{navigator.clipboard?.writeText(m.textContent).then(()=>av.textContent='Mensaje copiado. Pegalo en el chat.',()=>av.textContent='Copiá el mensaje de arriba y pegalo en el chat.')});
})();
