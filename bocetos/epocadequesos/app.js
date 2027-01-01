const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const mq=matchMedia('(prefers-reduced-motion:reduce)'),quieto={get matches(){return mq.matches&&!/animada/.test(location.search)}},/* ?animada la muestra con movimiento aunque la compu lo tenga apagado */
 marca=()=>document.documentElement.classList.toggle('quieto',quieto.matches),prod=id=>PROD.find(p=>p.id==id);
const CAR=$('#ab .ico').outerHTML,num=['','una','dos','tres','cuatro'];
const im=(i,a='',x='')=>`<img src="img/${i}.webp" alt="${a}" ${x||'loading="lazy"'}>`;
const para=p=>p.per?`Para ${num[p.per]} personas`:{quesos:'Solo quesos',fondue:'Para compartir',regalos:'Para regalar'}[p.cat]||(p.id=='todo-fiambre'?'Combo de fiambres':'Combo de quesos y fiambres');
let ped=[],cat='todo',gusto='',ent=0,ult=0,el='la-posta';
try{ped=JSON.parse(sessionStorage.eq||'[]').filter(b=>prod(b.id))}catch(e){}
const unid=()=>ped.reduce((a,b)=>a+b.q,0),guarda=()=>{try{sessionStorage.eq=JSON.stringify(ped)}catch(e){}};
const raya='<span class="raya"><i>$</i><u></u></span>';

/* ---- la hoja de la libreta: se escribe renglón por renglón ---- */
const hoja=(p,tit='h3')=>`<div class="hoja" data-hoja><p class="per">${para(p)}</p><${tit} class="nom">${p.n}</${tit}><ul>${p.trae.map(([t],i)=>`<li style="--i:${i}"><span>${t}</span></li>`).join('')}</ul>${p.nota?`<p class="nota">${p.nota}</p>`:''}
<div class="cta"><p class="precio">${raya}<small>Te pasan el precio antes de pagar</small></p><button class="btn" data-mas="${p.id}">${CAR}Agregar al pedido</button></div></div>`;
const elige=()=>{const p=prod(el);return `<div class="lam">${im(p.i,p.n,`style="object-position:${p.pos}"`)}</div>${hoja(p,'h2')}`};
const tiraP=()=>PROD.map(p=>`<button data-el="${p.id}" aria-pressed="${p.id==el}">${im('t-'+p.i)}<span>${p.n}</span></button>`).join('');

/* ---- listado ---- */
const pasa=p=>(cat=='todo'||p.cat==cat)&&(!gusto||p.trae.some(t=>t[1]==gusto));
const card=p=>`<article class="p"><a class="f" href="#/p/${p.id}" tabindex="-1" aria-hidden="true">${im(p.i,'',`loading="lazy" style="object-position:${p.pos}"`)}</a><p class="per">${para(p)}</p><h3><a href="#/p/${p.id}">${p.n}</a></h3><p class="tr">${p.trae.filter(t=>t[1]).map((t,i)=>{const x=i?t[0][0].toLowerCase()+t[0].slice(1):t[0];return gusto&&t[1]==gusto?`<mark>${x}</mark>`:x}).join(', ')}.</p><div class="pb">${raya}<button class="btn ch" data-mas="${p.id}" aria-label="Agregar ${p.n} al pedido">${CAR}Agregar</button></div></article>`;
const lista=()=>{const L=PROD.filter(pasa);return `<div class="fil" role="group" aria-label="Tipo">${CATS.map(c=>`<button data-c="${c[0]}" aria-pressed="${c[0]==cat}">${c[1]}</button>`).join('')}</div>
<div class="gus" role="group" aria-label="Que tenga"><b>Que tenga</b>${GUSTOS.map(g=>{const n=PROD.filter(p=>(cat=='todo'||p.cat==cat)&&p.trae.some(t=>t[1]==g)).length;return `<button data-g="${g}" aria-pressed="${g==gusto}" ${n||g==gusto?'':'disabled'}>${g.toLowerCase()}</button>`}).join('')}</div>
${L.length?`<div class="g">${L.map(card).join('')}</div>`:`<p class="nada">No hay nada con ${gusto.toLowerCase()} en ${CATS.find(c=>c[0]==cat)[1].toLowerCase()}. <button class="lk" data-c="todo">Buscar en todo</button></p>`}`};

const estre=n=>`<span class="est" role="img" aria-label="${n} estrellas">${'★'.repeat(n)}<i>${'★'.repeat(5-n)}</i></span>`;
const opis=()=>`<section class="opi" id="opiniones"><div class="w"><div class="oh"><strong>4,4</strong><p>en Google, con 16.738 reseñas<br><a href="${MAPA}" target="_blank" rel="noopener">Leerlas en Google</a></p></div></div><div class="giro" tabindex="0" role="group" aria-label="Reseñas, pasan solas"><div class="tren">${[0,1].map(v=>`<div ${v?'aria-hidden="true"':''}>${OPI.map(o=>`<figure><figcaption>${o[0]}</figcaption>${estre(o[1])}<blockquote>${o[2]}</blockquote><small>${o[3]}</small></figure>`).join('')}</div>`).join('')}</div></div><div class="w"><p class="pr">Reseñas de 4 y 5 estrellas sobre el almacén y el bar, contadas con nuestras palabras.</p></div></section>`;

const inicio=()=>`<section class="viaje" id="viaje"><div class="fijo"><div class="noche">${im('noche','Época de Quesos de noche, con la puerta abierta y el mostrador iluminado','fetchpriority="high"')}</div><div class="velo"></div>
<div class="dentro">${im('mostrador','El mostrador de Época de Quesos lleno de hormas','')}</div>
<div class="t1"><h1>Llevate Tandil a tu mesa</h1><p>Picadas, quesos y fiambres de la única esquina sin ochava de Tandil. Mirá qué trae cada una y armá tu pedido.</p><div><a class="btn" href="#/" data-ir="libreta">Ver qué trae cada picada</a></div><p class="goo"><span class="est" aria-hidden="true">★</span> 4,4 en Google, 16.738 reseñas</p></div>
<div class="t2"><p class="fat">Pasen y vean</p><ol><li><b>1860</b> Posta de carretas</li><li><b>1920</b> Almacén</li><li><b>1970</b> Tapera</li><li><b>1990</b> Época de Quesos</li></ol></div></div></section>
<section class="lib" id="libreta"><div class="w"><p class="fat tl">¿Qué trae cada una?</p><p class="bl">Tocá una y te la anotamos en la libreta.</p><div class="tirw"><button class="fl" data-fl="-1" aria-label="Anteriores">‹</button><div class="tir" id="tir">${tiraP()}</div><button class="fl" data-fl="1" aria-label="Siguientes">›</button></div><div class="dos" id="el">${elige()}</div></div></section>
<section class="cat" id="catalogo"><div class="w"><h2 class="fat">Todo lo que te podés llevar</h2><p class="mu">En esta muestra los precios van en blanco, porque la casa no los publica.</p><div id="ls">${lista()}</div></div></section>
<section class="como"><div class="w"><h2 class="fat">Cómo llega a tu casa</h2><ol><li><b>Anotás</b>Elegís las picadas y cómo las querés recibir.</li><li><b>Te contestan</b>Te pasan el total, el envío y el día. Todavía no pagaste nada.</li><li><b>Confirmás</b>Pagás y te lo preparan en el mostrador.</li></ol><p class="env">Envíos en Tandil y a toda la Provincia de Buenos Aires, o lo pasás a buscar por la esquina.</p></div></section>
${opis()}
<section class="casa" id="casa"><div class="cf">${im('pared','La pared de la esquina, con la historia pintada')}</div><div class="ct"><h2 class="fat">Una esquina con historia</h2><p>Fue posta de carretas y pulpería, después almacén, y terminó hecha una tapera tapada de yuyos. En 1990 Teresita Inza la encontró así y fundó Época de Quesos.</p><p>Hoy la sigue su hija Victoria, con la familia. Los quesos salen de cuatro tambos que trabajan para la casa.</p><p>Es la única esquina sin ochava que queda en Tandil.</p></div></section>
<section class="bar" id="bar"><div class="w"><div class="bf">${im('patio','El patio del bar, con mesas bajo los árboles')}${im('matera','La matera, con el horno y el fogón')}</div><div class="carta"><h2>Para venir a comer</h2><dl>${[['La Tandilera','Quesos y fiambres elaborados en Tandil','$55.000'],['La preferida de Teresita','Cortados a cuchillo, con milanesita de queso, tortilla con chistorra y ensalada frutal','$95.000'],['La gran Época','Quesos, fiambres y escabeches, y después lomo suizo, omelette de brie y milanesa de queso de cabra','$115.000'],['Fondue de quesos','','$50.000']].map(c=>`<div><dt>${c[0]}</dt><dd class="pz">${c[2]}</dd><dd>${c[1]}</dd></div>`).join('')}</dl><p>Cada tabla rinde para tres personas como copetín. Precios de la carta del bar de diciembre de 2026, para comer en el lugar.</p></div></div></section>
<section class="faq" id="preguntas"><div class="w"><h2 class="fat">Antes de pedir</h2><div>${FAQ.map((f,i)=>`<details ${i?'':'open'}><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join('')}</div></div></section>
<a class="pq" href="porque/"><span>¿Sos de Época de Quesos?</span> Mirá por qué armé así cada parte</a>`;

const ficha=p=>{const T=new Set(p.trae.map(t=>t[1]).filter(Boolean)),par=PROD.filter(x=>x!=p).map(x=>({x,n:new Set(x.trae.map(t=>t[1]).filter(t=>T.has(t))).size+(x.cat==p.cat?.5:0)})).sort((a,b)=>b.n-a.n).slice(0,4).map(o=>o.x);
return `<section class="lib fic"><div class="w"><p class="mig"><a href="#/">Inicio</a> / <a href="#/" data-cat="${p.cat}">${CATS.find(c=>c[0]==p.cat)[1]}</a></p><div class="dos">${`<div class="lam">${im(p.i,p.n,`style="object-position:${p.pos}"`)}</div>${hoja(p,'h1')}`}</div></div></section>
<section class="dat"><div class="w"><div><h2>Cuánto sale</h2><p>Mandás el pedido y te contestan con el total y el envío. Recién ahí decidís.</p></div><div><h2>Cómo lo recibís</h2><p>Retiro en 14 de Julio 604, Tandil. Envíos en Tandil y a toda la Provincia de Buenos Aires.</p></div><div><h2>${p.per?'Para cuántos':'Cuánto trae'}</h2><p>${p.per?`La casa la calcula para ${num[p.per]} personas.`:p.cat=='fondue'?'Te dicen para cuántos es al confirmar el pedido.':'Cuánto pesa cada cosa te lo dicen al confirmar el pedido.'}</p></div></div></section>
<section class="cat"><div class="w"><h2 class="fat">Se parece a</h2><div class="g">${par.map(card).join('')}</div></div></section>${opis()}`};

const filas=(ed)=>ped.map((b,i)=>{const p=prod(b.id);return `<div class="it">${im('t-'+p.i)}<div><b>${p.n}</b><small>${para(p)}</small>${ed?`<div class="cant"><button data-b="${i},-1" aria-label="Sacar una ${p.n}">−</button><span>${b.q}</span><button data-b="${i},1" aria-label="Sumar una ${p.n}">+</button></div>`:''}</div><span class="px">${ed?'':b.q+' u.'}${raya}</span></div>`}).join('');
const gente=()=>ped.reduce((a,b)=>a+prod(b.id).per*b.q,0);
function pc(){const n=unid();$('#n').textContent=n;$('#li').innerHTML=n?filas(1)+(gente()?`<p class="gen">Con las picadas que elegiste comen ${gente()} personas.</p>`:''):'<p class="vac">Todavía no anotaste nada.</p>';
$('#pie').innerHTML=n?`<p class="tot"><b>Total</b>${raya}</p><p class="ay">El total y el costo del envío te los pasan antes de pagar.</p><button class="btn" data-seguir>Seguir con el pedido</button>`:'<button class="btn" data-x>Ver las picadas</button>'}
const pedido=()=>{if(!ped.length)return `<section class="ped"><div class="w"><h1 class="fat">Tu pedido está vacío</h1><p><a class="btn" href="#/" data-ir="catalogo">Ver las picadas</a></p></div></section>`;
const e=ENT[ent];return `<section class="ped"><div class="w"><p class="mig"><a href="#/" data-ir="catalogo">Seguir eligiendo</a></p><h1 class="fat">Revisá tu pedido</h1><div class="pc"><div><h2>¿Cómo lo querés recibir?</h2><div class="ent" role="group" aria-label="Entrega">${ENT.map((x,i)=>`<button data-ent="${i}" aria-pressed="${i==ent}"><i></i><span><b>${x[1]}</b><small>${x[2]}</small></span></button>`).join('')}</div><h2>Lo que anotaste</h2>${filas(1)}</div>
<div class="hoja msj"><p class="per">Así le llega a la casa</p><p class="man">Hola! Quiero pedir:</p><ul>${ped.map((b,i)=>`<li style="--i:${i}"><span>${b.q} ${prod(b.id).n}</span></li>`).join('')}<li style="--i:${ped.length}"><span>${e[1]}</span></li></ul><p class="man">¿Me pasan el total?</p><div class="fin"><b>Hasta acá llega la muestra.</b> No se mandó ni se compró nada. En la tienda de verdad, con los precios cargados, acá se paga.</div></div></div></div></section>`};

const actual=()=>PROD.find(p=>location.hash=='#/p/'+p.id);
function pintar(arriba){const p=actual();$('#nav').classList.remove('ab');$('#mn').setAttribute('aria-expanded',false);document.body.className=p?'v-ficha':location.hash=='#/pedido'?'v-ped':'v-ini';
$('#vista').innerHTML=p?ficha(p):location.hash=='#/pedido'?pedido():inicio();document.title=(p?p.n+' | ':'')+'Propuesta para Época de Quesos';if(arriba)scrollTo(0,0);pc();medir();mirar()}
function ir(id){const f=()=>{const e=$('#'+id);if(!e)return;scrollTo({top:e.getBoundingClientRect().top+scrollY-$('header').offsetHeight+(id=='libreta'?14:0),behavior:'auto'})};if($('#'+id)&&(document.body.className=='v-ini'||id=='contacto'))f();else{location.hash='#/';requestAnimationFrame(()=>setTimeout(f,60))}}

/* ---- la hoja se escribe cuando se ve ---- */
let io;function mirar(){io?.disconnect();io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('va');io.unobserve(e.target)}}),{threshold:.25});$$('.hoja').forEach(h=>quieto.matches?h.classList.add('va'):io.observe(h))}

/* ---- el viaje: de la vereda a la puerta y de la puerta al mostrador ---- */
const PX=.4,PY=.712,AR=2048/1118;let g={};
function medir(){const v=$('#viaje');if(!v)return;const f=$('.fijo'),W=f.clientWidth,H=f.clientHeight,an=W>820;
 const w=an?Math.max(W*1.16,H*AR*1.12):H*AR*1.02,h=w/AR,dx=an?W*.66:W*.5,dy=an?H*.66:H*.74;
 let x=dx-PX*w,y=dy-PY*h;y=Math.min(0,Math.max(H-h,y));g={W,H,w,h,x,y,px:x+PX*w,py:y+PY*h};
 const n=$('.noche');n.style.cssText=`width:${w}px;height:${h}px;left:${x}px;top:${y}px;transform-origin:${PX*100}% ${PY*100}%`;anda()}
const sua=(a,b,t)=>{t=Math.min(1,Math.max(0,(t-a)/(b-a)));return t*t*(3-2*t)};
function anda(){const v=$('#viaje');if(!v)return;if(quieto.matches){return}
 const r=v.getBoundingClientRect(),p=Math.min(1,Math.max(0,-(r.top-$('header').offsetHeight)/(r.height-g.H))),z=sua(0,.72,p),s=1+z*z*7.5;
 $('.noche').style.transform=`translate(${(g.W/2-g.px)*sua(0,.5,p)}px,${(g.H*.52-g.py)*sua(0,.5,p)}px) scale(${s})`;
 const a=$('.t1');a.style.opacity=1-sua(.03,.2,p);a.style.transform=`translateY(${-60*sua(0,.25,p)}px)`;a.style.visibility=p>.21?'hidden':'';$('.velo').style.opacity=1-sua(.05,.35,p);
 const d=$('.dentro'),o=sua(.5,.7,p);d.style.opacity=o;d.style.visibility=o?'visible':'hidden';$('img',d).style.transform=`scale(${1.35-.35*sua(.5,1,p)})`;
 $('.t2').style.opacity=sua(.7,.8,p);$$('.t2 li').forEach((l,i)=>{const k=sua(.74+i*.045,.8+i*.045,p);l.style.opacity=k;l.style.transform=`translateY(${(1-k)*14}px)`})}
let pend=0;addEventListener('scroll',()=>{if(!pend){pend=1;requestAnimationFrame(()=>{pend=0;anda()})}},{passive:true});
let aw=innerWidth,ah=innerHeight;addEventListener('resize',()=>{if(innerWidth!=aw||Math.abs(innerHeight-ah)>120){aw=innerWidth;ah=innerHeight;medir()}});

let tt;function agrega(id){const b=ped.find(x=>x.id==id);b?b.q++:ped.push({id,q:1});guarda();pc();const p=prod(id),a=$('#av');a.innerHTML=`${im('t-'+p.i,'','')}<div><b>${p.n}</b><span>Ya está en tu pedido</span></div><button class="lk" data-ver>Ver pedido</button>`;a.hidden=false;clearTimeout(tt);tt=setTimeout(()=>a.hidden=true,5000);
 if(!quieto.matches){$('#n').animate({transform:['none','scale(1.5)','none']},{duration:380});$('#ab .ico').animate({transform:['none','rotate(-12deg)','rotate(9deg)','none']},{duration:420})}}
document.addEventListener('click',e=>{const t=e.target.closest('button,a');if(!t)return;const d=t.dataset;
 if(d.mas)agrega(d.mas);
 else if(d.el){el=d.el;const b=$('#el');b.innerHTML=elige();$$('#tir button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.el==el));const h=$('.hoja',b);requestAnimationFrame(()=>requestAnimationFrame(()=>h.classList.add('va')));const q=$('#tir'),r=t.offsetLeft-q.clientWidth/2+t.offsetWidth/2;q.scrollTo({left:r,behavior:quieto.matches?'auto':'smooth'});}
 else if(d.fl)$('#tir').scrollBy({left:d.fl*$('#tir').clientWidth*.8,behavior:quieto.matches?'auto':'smooth'});
 else if(d.cat){e.preventDefault();cat=d.cat;gusto='';if(document.body.className=='v-ini'){$('#ls').innerHTML=lista();$('#nav').classList.remove('ab');ir('catalogo')}else ir('catalogo')}
 else if(d.c){cat=d.c;$('#ls').innerHTML=lista();$(`[data-c="${cat}"]`)?.focus({preventScroll:true})}
 else if(d.g){gusto=gusto==d.g?'':d.g;$('#ls').innerHTML=lista();$(`[data-g="${d.g}"]`)?.focus({preventScroll:true})}
 else if(d.ir){e.preventDefault();$('#nav').classList.remove('ab');ir(d.ir)}
 else if(d.b){const [i,n]=d.b.split(',').map(Number);ped[i].q+=n;if(ped[i].q<1)ped.splice(i,1);guarda();if(location.hash=='#/pedido'&&!$('#car').open){const y=scrollY;pintar();scrollTo(0,y)}else pc()}
 else if(d.ent){ent=+d.ent;const y=scrollY;pintar();scrollTo(0,y);$(`[data-ent="${ent}"]`).focus({preventScroll:true})}
 else if('ver' in d||t.id=='ab'){$('#av').hidden=true;pc();$('#car').open||$('#car').showModal()}
 else if('seguir' in d){$('#car').close();location.hash='#/pedido'}
 else if('x' in d)$('#car').close();
 else if(t.id=='mn'){t.setAttribute('aria-expanded',$('#nav').classList.toggle('ab'))}
});
$('#car').addEventListener('click',e=>{if(e.target==$('#car'))$('#car').close()});
addEventListener('hashchange',()=>{if(!location.hash||location.hash.startsWith('#/'))pintar(true)});mq.addEventListener('change',()=>{marca();pintar()});
marca();pintar();document.fonts?.ready.then(medir);
