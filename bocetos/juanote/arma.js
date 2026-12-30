/* EL ALFAJOR QUE SE ARMA AL BAJAR: queda fijo mientras los fondos pasan por detrás y cada capa cae en su momento.
   Las capas (img/k-*.webp) salen de una foto de la tienda, la del Frutos del bosque cortado (img/a05). Los textos, de su descripción. */
(()=>{
const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches&&!/animada/.test(location.search),SAB=6;
const PASOS=[['tapa1','Primero, la tapa.','El alfajor de frutos del bosque, por dentro.','#fdeedb','#1a120d'],['dulce','Dulce de leche.','De punta a punta.','#c98a4b','#1a120d'],['fruta','Corazón de fruta.','Frutos del bosque, justo en el medio.','#8f0f68','#fff'],['tapa2','Otra tapa encima.','Falta lo mejor.','#fbcd97','#1a120d'],['bano','Y baño de chocolate negro.','Listo para envolver.','#2b170e','#fff']];
TIENDA.extra=()=>`<section class="arm4" id="armado" aria-label="Cómo es un alfajor de frutos del bosque por dentro"><div class="esc4" aria-hidden="true"><div class="alf4">${PASOS.map(([k])=>`<img class="k4" data-k="${k}" src="img/k-${k}.webp" alt="" draggable="false">`).join('')}<img class="env4" src="img/s-a06.webp" alt="" draggable="false"></div></div>
${PASOS.map(([k,h,d,f,t])=>`<div class="pan4" style="--f:${f};--t:${t}"><div><h2>${h}</h2><p>${d}</p></div></div>`).join('')}
<div class="pan4 fin4" style="--f:#fbcd97;--t:#1a120d"><div><h2>Ahora ponelo en tu caja.</h2><p>${TIENDA.sabores[SAB].n}: dulce de leche con corazón frutal y chocolate negro.</p><button class="btn" data-suma4>Sumar uno a mi caja</button></div></div></section>`;
TIENDA.orden=['extra','datos','productos','resenas','franja','preguntas'];
let q=0;const cayo={},lim=x=>Math.max(0,Math.min(1,x));
function mide(){q=0;const s=$('#armado');if(!s)return;const H=innerHeight,P=$$('.pan4',s),r=s.getBoundingClientRect();if(r.top>H||r.bottom<0)return;
 const alf=$('.alf4',s);
 PASOS.forEach(([k],i)=>{const e=$(`[data-k="${k}"]`,s),y=P[i].getBoundingClientRect().top;let t=i?lim((H*.8-y)/(H*.5)):lim((H*.95-y)/(H*.55));if(quieto)t=t>.5?1:0;
  e.style.transform=`translateY(${(-(1-Math.pow(t,1.9))*H*.85).toFixed(1)}px) rotate(${((1-t)*(i%2?7:-7)).toFixed(2)}deg)`;e.style.opacity=t>0?1:0;
  if(t==1&&!cayo[k]){cayo[k]=1;if(!quieto)alf.animate([{transform:'scale(1,1)'},{transform:'scale(1.035,.93)',offset:.3},{transform:'scale(.99,1.025)',offset:.65},{transform:'scale(1,1)'}],{duration:340,easing:'ease-out'})}else if(t<.9)cayo[k]=0});
 /* al final, el envoltorio */
 const w=lim((H*.7-P[5].getBoundingClientRect().top)/(H*.45));alf.style.setProperty('--w',(quieto?(w>.5?1:0):w).toFixed(3))}
const pide=()=>{q=q||requestAnimationFrame(mide)};
addEventListener('scroll',pide,{passive:true});addEventListener('resize',pide);addEventListener('load',()=>{new MutationObserver(pide).observe(document.getElementById('vista'),{childList:true});pide()});
document.addEventListener('click',e=>{if(!e.target.closest('[data-suma4]'))return;const p=P[0],c=caja(p);$('#hero').scrollIntoView({behavior:quieto?'auto':'smooth'});if(c.length>=tope(p))return;
 setTimeout(()=>{c.push(SAB);redibujar()},quieto?60:900)});
})();
