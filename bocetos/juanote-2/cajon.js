/* Portada de la copia: una caja grande que se llena. Cada alfajor sale del estante y cae en su lugar; al completarla baja la tapa.
   Usa la misma caja del motor (cajas, data-sabor, data-saca, data-azar, data-vacia, data-hadd): el carrito no cambia. */
(()=>{
const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches&&!/animada/.test(location.search);
let antes=0,abierta=0,clave='';
const s=i=>`img/s-${T.sabores[i].i}.webp`,giro=i=>[-4,3,-2,5,2,-5,4,-3,3,-4,2,-2][i%12];
TIENDA.portadaHtml=(p,k,v)=>{const c=caja(p),u=v.u,f=u-c.length,ya=c.length;if(f)abierta=0;const cerrada=!f&&!abierta,de=clave==p.id+k?antes:ya;
 requestAnimationFrame(()=>anima(de,ya,u,cerrada));antes=ya;clave=p.id+k;
 return `<div class="iz3 ${f?"":"lista3"}"><h1>${T.hero.h1}</h1><p class="ba3">Tocá un alfajor y cae en tu caja. Podés repetir.</p>
<div class="est3 ${f?'':'llena'}" id="sabores" role="group" aria-label="Sabores">${T.sabores.map((x,i)=>{const n=c.filter(y=>y==i).length;return `<button data-sabor="${i}" data-de="${p.id}" title="${x.d}" aria-label="${x.n}, ${x.d}${n?`. Pusiste ${n}`:''}" style="--s:${x.col}"><img src="${s(i)}" alt="" draggable="false"><b>${x.n}</b>${n?`<i>${n}</i>`:''}</button>`}).join('')}<button data-azar class="so3"><span>¡Sorpresa!</span><b>Elegí por mí</b></button></div></div>
<div class="de3" data-arma="${p.id}">${ops(p,k)}
<div class="caj3 ${cerrada?'cer':''}" style="--fi:${u/4}"><div class="fon3">${Array.from({length:u},(_,i)=>c[i]!=null?`<button data-saca="${i}" ${cerrada?'tabindex="-1"':''} aria-label="Sacar ${T.sabores[c[i]].n}" style="--r:${giro(i)}deg"><img src="${s(c[i])}" alt="" draggable="false"></button>`:'<span></span>').join('')}</div>
<div class="tap3" aria-hidden="true"><div class="fr3"><img src="img/logo.webp" alt=""><p>${f?'':resumen(c)}</p></div><div class="dr3"></div></div></div>
<p class="fal3" aria-live="polite"><b>${f?(ya?`${ya} de ${u} alfajores`:`Entran ${u} alfajores`):'Caja completa'}</b><span>${f?'<button class="lk" data-azar>Sorprendeme</button>':`<button class="lk" data-tapa3>${cerrada?'Abrir y cambiar':'Cerrar la caja'}</button>`}${ya?' <button class="lk" data-vacia>Vaciar</button>':''}</span></p>
<div class="pag3"><p class="precio">${plata(v.p)}<small>${plata(v.p/u)} cada alfajor</small></p><button class="btn" data-hadd ${f?'disabled':''}>${f?`Te ${f==1?'falta':'faltan'} ${f}`:'Agregar la caja al carrito'}</button></div></div>`};
function anima(de,ya,u,cerrada){if(quieto)return;const L=$$('.fon3>button'),t=$('.tap3');if(!t||ya<=de)return;
 const E=$$('.est3 [data-sabor]'),c=caja(P[0]),un=ya-de==1;
 for(let i=de;i<ya;i++){const b=L[i],o=E[c[i]]?.querySelector('img');if(!b||!o)continue;const im=b.firstElementChild,A=o.getBoundingClientRect(),Z=im.getBoundingClientRect(),dx=A.x+A.width/2-Z.x-Z.width/2,dy=A.y+A.height/2-Z.y-Z.height/2,k=A.width/Z.width;b.style.zIndex=9;
  im.animate([{transform:`translate(${dx}px,${dy}px) scale(${k}) rotate(0deg)`,opacity:1},{transform:`translate(${dx*.45}px,${dy*.45-70}px) scale(1.28) rotate(-10deg)`,offset:.55,easing:'cubic-bezier(.5,0,.9,.6)'},{transform:'translate(0,0) scale(1) rotate(var(--r))',offset:.82},{transform:'translate(0,-5px) scale(1.03) rotate(var(--r))',offset:.91},{transform:'translate(0,0) scale(1) rotate(var(--r))'}],{duration:un?620:560,delay:un?0:(i-de)*85,fill:'backwards',easing:'cubic-bezier(.2,.7,.3,1)'}).onfinish=()=>b.style.zIndex='';}
 if(cerrada){const d=un?560:480+(ya-de)*85;t.animate([{transform:'rotateX(98deg)'},{transform:'rotateX(0deg)',offset:.8},{transform:'rotateX(7deg)',offset:.9},{transform:'rotateX(0deg)'}],{duration:760,delay:d,fill:'backwards',easing:'cubic-bezier(.55,0,.6,1)'})}}
document.addEventListener('click',e=>{if(!e.target.closest('[data-tapa3]'))return;abierta=!abierta;const cerrar=!abierta;antes=caja(P[0]).length;redibujar('[data-tapa3]');
 if(!quieto)$('.tap3').animate(cerrar?[{transform:'rotateX(98deg)'},{transform:'rotateX(0deg)'}]:[{transform:'rotateX(0deg)'},{transform:'rotateX(98deg)'}],{duration:520,easing:'cubic-bezier(.4,0,.3,1)'})});
})();
