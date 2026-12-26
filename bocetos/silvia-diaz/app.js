const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const T=TIENDA,P=T.productos,src=i=>(window.IMG&&IMG[i])||`img/${i}.webp`,$$$=n=>'$'+Math.round(n).toLocaleString('es-AR');
const im=(i,a='',l='lazy')=>`<img src="${src(i)}" alt="${a}" loading="${l}">`,EJ=t=>`<span class="ej">${t||'Ejemplo'}</span>`;
let bolsa=[],cat='todo',sel={},dia=null,cant=1,cupon=false;
/* Próximos cinco días hábiles, desde mañana, hora argentina */
function dias(){const a=new Date(Date.now()-3*36e5),d=new Date(Date.UTC(a.getUTCFullYear(),a.getUTCMonth(),a.getUTCDate())),o=[];
 while(o.length<5){d.setUTCDate(d.getUTCDate()+1);const k=d.toISOString().slice(5,10);if(d.getUTCDay()%6&&!T.feriados.includes(k))o.push({s:['dom','lun','mar','mié','jue','vie','sáb'][d.getUTCDay()],n:d.getUTCDate()+'/'+(d.getUTCMonth()+1)})}return o}
const D=dias(),tn=s=>s.charAt(0).toUpperCase()+s.slice(1);
const nota=(t,x,c='')=>`<p class="nt ${c}"><b>${t}</b>${x}</p>`;
const ops=(p,k)=>p.op?`<div><p class="et">${p.op}${p.ej?EJ('Propuesta'):''}</p><div class="ops">${p.v.map((v,i)=>`<button data-op="${i}" aria-pressed="${i==k}">${v.t}</button>`).join('')}</div></div>`:'';
const pinta=p=>`style="--c:${p.col};--a:${p.ac}"`,off=q=>T.cantidad.reduce((a,[n,d])=>q>=n?d:a,0);
const card=p=>`<article class="p" ${pinta(p)}><div class="im">${im(p.img[0],p.n)}</div><div class="tx"><h3><a href="#/p/${p.id}">${p.n}</a></h3><p class="c">${p.corta}</p><p class="pr">${p.v.length>1&&p.v[0].p!=p.v[1].p?'Desde ':''}${$$$(Math.min(...p.v.map(v=>v.p)))}</p></div></article>`;
const resena=`<section class="op"><div class="w"><div class="nota5"><strong>4,8</strong><span class="est" aria-hidden="true">★★★★★</span><br>17 reseñas en Google<br><a class="lk" href="${T.maps}" target="_blank" rel="noopener">Leerlas en Google</a></div><div><blockquote>“Los mejores chocolates del planeta, mucha variedad y excelente atención”</blockquote><cite>Valentina Bucci, testimonio publicado en la tienda</cite></div>
${nota('Las opiniones, a la vista','El 4,8 y las 17 reseñas son reales, vistas el 26/12/2026. Si querés, acá entran solas las que Google permite mostrar, con el nombre de quien escribió y el link.')}</div></section>`;

function hero(k){const p=P[0],v=p.v[k];return `<div class="f">${im(v.i,'Caja de '+v.n,'eager')}</div><div class="t"><h1>Bombones pintados a mano, con cacao de origen</h1><p>Hechos por Silvia Díaz en La Plata. Elegí el tamaño de tu caja.</p>${ops(p,k)}<p class="precio">${$$$(v.p)}</p><button class="btn" data-hadd>Agregar la caja de ${v.n}</button>${nota('La portada ya vende','Hoy el primer producto aparece casi tres pantallas más abajo en el celular. Acá se elige la caja y se compra desde el primer momento.')}</div>`}
function home(){return `<div class="hero" id="hero" ${pinta(P[0])}>${hero(sel.bombones??3)}</div><div class="cinta"></div>
<div class="w datos"><p><b>Entregas en la zona</b><span>La Plata, City Bell y alrededores</span></p><p><b>Pagás como quieras</b><span>Efectivo, tarjeta, transferencia o billetera virtual</span></p><p><b>Cacao de origen</b><span>República del Cacao y Valrhona</span></p></div>
<section id="productos" style="padding-top:26px"><div class="w"><h2>Elegí qué regalar</h2>${nota('Todo junto y con filtro','Mostramos los productos que tenés cargados, con el precio de hoy y los nombres corregidos. Las cuatro cajas de bombones pasan a ser una, con tamaños.','sep')}<div class="filtros">${T.cats.map(c=>`<button data-cat="${c[0]}" aria-pressed="${c[0]==cat}">${c[1]}</button>`).join('')}</div><div class="g">${P.filter(p=>cat=='todo'||p.cat==cat).map(card).join('')}</div></div></section>
${resena}
<section class="ev" id="eventos"><div class="w"><div class="f">${im('evento1','Cajitas de bombones para un evento')}</div><div class="f">${im('evento2','Mesa de chocolates en un evento')}</div><div class="t"><h2>Bodas, cumpleaños y regalos de empresa</h2><p>Sabores, formas y presentación a tu medida. Contás qué festejás y te armamos el presupuesto.</p><a class="btn claro" href="${T.real}eventos-y-presupuestos/" target="_blank" rel="noopener">Pedir presupuesto</a>${nota('Eventos con lugar propio','Hoy están mezclados entre los productos, sin precio. Acá tienen su espacio y llevan directo a pedir presupuesto.')}</div></div></section>
<section id="preguntas"><div class="w"><h2 style="margin-bottom:14px">Antes de comprar</h2>
<details open><summary>¿Hacen envíos?</summary><p>Sí, en La Plata, City Bell y alrededores.</p></details>
<details><summary>¿Cuánto duran y cómo los guardo?</summary><p>Son artesanales: el plazo está en cada envase. Guardalos en un lugar fresco y seco, fuera de la heladera.</p></details>
<details><summary>¿Puedo elegir la presentación para regalo?</summary><p>Sí, hay distintas presentaciones. Consultanos y la armamos a tu gusto.</p></details>
<details><summary>¿Cómo puedo pagar?</summary><p>Con efectivo, tarjeta de débito o crédito, transferencia o billetera virtual.</p></details></div></section>`}

function ficha(p){const k=sel[p.id]??p.def,v=p.v[k];const fs=[v.i,...p.img.filter(i=>i!=v.i)];
return `<div class="w"><p class="mig"><a href="#/">Inicio</a> / ${p.n}</p><div class="fi"><div class="gal ${fs.length<2?'una':''}">${fs.length>1?`<div class="m">${fs.map((f,i)=>`<button data-f="${f}" aria-pressed="${!i}" aria-label="Foto ${i+1}">${im(f)}</button>`).join('')}</div>`:''}<div class="gr" id="gr">${im(fs[0],p.n+' '+v.n,'eager')}</div></div>
<div class="co" ${pinta(p)}>
<div class="tj lleno pre"><h1>${p.n}</h1><p class="precio">${$$$(v.p)}</p><p class="pas"><b>${$$$(v.p*(1-T.transferencia/100))}</b> con transferencia</p>${EJ('Ejemplo con '+T.transferencia+'%')}<p class="pago">Tarjeta, transferencia, efectivo o billetera virtual</p></div>
${p.op?`<div class="tj">${ops(p,k)}</div>`:''}
<div class="tj"><p class="et">¿Para qué día lo querés? ${EJ('Propuesta')}</p><div class="dias">${D.map((d,i)=>`<button data-dia="${i}" aria-pressed="${dia===i}">${tn(d.s)}<b>${d.n}</b></button>`).join('')}</div><p class="ay">Entregas coordinadas en La Plata, City Bell y alrededores.</p></div>
<div class="add"><div class="cant"><button data-q="-1" aria-label="Quitar uno">−</button><span>${cant}</span><button data-q="1" aria-label="Sumar uno">+</button></div><button class="btn" data-add>Agregar a la bolsa</button></div>
<div class="tj lleno"><h2>Llevá más y pagá menos ${EJ('Ejemplo')}</h2><p class="su">Para varios regalos. Podés combinar productos distintos.</p><div class="lv">${T.cantidad.map(([n,d],i,a)=>`<div class="${i==a.length-1?'mj':''}"><span>Llevando ${n}${i==a.length-1?' o más':''}</span><strong>${d}% OFF</strong><span>Total ${n} u.</span><b>${$$$(v.p*n*(1-d/100))}</b><s>${$$$(v.p*n)}</s><button data-lv="${n}" aria-label="Agregar ${n} unidades">Agregar ${n}</button></div>`).join('')}</div></div>
${nota('Qué cambia en este producto',p.nota)}${nota('Lo que decidís vos','El descuento por transferencia, los de cantidad y los días de entrega son ejemplos. Se cargan los tuyos, y si no querés alguno, se saca.')}
<div class="tj lleno"><h2>Cómo es</h2><p>${p.d}</p></div>
<div class="tj dato"><b>Qué trae</b><p>${p.trae}</p></div>
<div class="dos"><div class="tj dato"><b>Cómo guardarlo</b><p>En un lugar fresco y seco, fuera de la heladera. El plazo está en el envase.</p></div><div class="tj dato"><b>Para regalo</b><p>Hay distintas presentaciones. Consultanos y la armamos a tu gusto.</p></div></div></div></div></div>
${resena}<section><div class="w"><h2 style="margin-bottom:24px">También para regalar</h2><div class="g rel">${P.filter(x=>x!=p).slice(0,4).map(card).join('')}</div></div></section>
<div class="fija" ${pinta(p)}><b>${$$$(v.p*cant)}</b><button class="btn" data-add>Agregar a la bolsa</button></div>`}

const actual=()=>P.find(p=>location.hash=='#/p/'+p.id);
function pintar(arriba){const p=actual();document.body.classList.toggle('ficha',!!p);$('#vista').innerHTML=p?ficha(p):home();document.title=(p?p.n+' | ':'')+'Propuesta para '+T.nombre;if(arriba)scrollTo(0,0);mirar()}
let ob;function mirar(){ob&&ob.disconnect();const a=$('.add'),f=$('.fija');if(!a)return;ob=new IntersectionObserver(e=>f.classList.toggle('no',e[0].isIntersecting));ob.observe(a)}
function sumar(p,k,q){const d=dia==null?'':D[dia].n,x=bolsa.find(b=>b.p==p&&b.k==k&&b.d==d);x?x.q+=q:bolsa.push({p,k,q,d});$('#cup').hidden=true;pb();$('#car').open||$('#car').showModal()}
function pb(){const n=bolsa.reduce((a,b)=>a+b.q,0);$('#n').textContent=n;$('#li').innerHTML=bolsa.length?bolsa.map((b,i)=>{const v=b.p.v[b.k];return `<div class="it"><div class="f">${im(v.i,'')}</div><div>${b.p.n}<small>${v.n}</small>${b.d?`<small>Para el ${b.d}, a confirmar</small>`:''}<div class="cant"><button data-b="${i},-1" aria-label="Quitar uno">−</button><span>${b.q}</span><button data-b="${i},1" aria-label="Sumar uno">+</button></div></div><b>${$$$(v.p*b.q)}</b></div>`}).join(''):'<p style="padding:28px 0">Todavía no agregaste nada. Empezá por la caja de bombones.</p>';
const sub=bolsa.reduce((a,b)=>a+b.p.v[b.k].p*b.q,0),o=off(n);$('#sub').textContent=$$$(sub);$('#po').textContent=o+'%';$('#de').textContent='−'+$$$(sub*o/100);$$('.ds').forEach(e=>e.hidden=!o);$('#tot').textContent=$$$(sub-Math.round(sub*o/100));$('#pie').hidden=!bolsa.length}

document.addEventListener('click',e=>{const t=e.target.closest('button,a');if(!t)return;const d=t.dataset,p=actual();
 if(d.op!=null){const q=p||P[0];sel[q.id]=+d.op;if(p){const y=scrollY;pintar();scrollTo(0,y)}else $('#hero').innerHTML=hero(+d.op);$(`[data-op="${d.op}"]`)?.focus({preventScroll:true})}
 else if('hadd' in d)sumar(P[0],sel.bombones??3,1);
 else if('add' in d)sumar(p,sel[p.id]??p.def,cant);
 else if(d.lv)sumar(p,sel[p.id]??p.def,+d.lv);
 else if(d.cat){cat=d.cat;const y=scrollY;pintar();scrollTo(0,y);$(`[data-cat="${cat}"]`).focus({preventScroll:true})}
 else if(d.dia){dia=dia===+d.dia?null:+d.dia;$$('[data-dia]').forEach((b,i)=>b.setAttribute('aria-pressed',i===dia))}
 else if(d.q){cant=Math.max(1,cant+ +d.q);$('.add .cant span').textContent=cant;$('.fija b').textContent=$$$(p.v[sel[p.id]??p.def].p*cant)}
 else if(d.f){$('#gr').innerHTML=im(d.f,p.n,'eager');$$('[data-f]').forEach(b=>b.setAttribute('aria-pressed',b==t))}
 else if(d.b){const [i,q]=d.b.split(',').map(Number);bolsa[i].q+=q;if(bolsa[i].q<1)bolsa.splice(i,1);pb()}
 else if(d.ir){e.preventDefault();const f=()=>$('#'+d.ir)?.scrollIntoView();if(p){location.hash='#/';setTimeout(f,60)}else f()}
 else if(t.id=='ver'){const on=document.body.classList.toggle('notas');t.setAttribute('aria-pressed',on);t.textContent=on?'Ocultar cambios':'Ver qué cambié'}
 else if(t.id=='ab'){pb();$('#car').showModal()}
 else if(t.id=='pagar'){$('#car').close();$('#fin').showModal()}
 else if('x' in d)t.closest('dialog').close();
 else if('xc' in d)$('#cup').hidden=true;
});
$('#car').addEventListener('click',e=>{if(e.target==$('#car'))$('#car').close()});
addEventListener('hashchange',()=>{if(location.hash.startsWith('#/')||!location.hash){cant=1;pintar(true)}});
addEventListener('scroll',()=>{if(!cupon&&!actual()&&scrollY>innerHeight*1.6){cupon=true;$('#cup').hidden=false}},{passive:true});
$('#logo').src=src('logo');pb();pintar();
