const CA='<svg class="ca" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 4h3l2.6 11h10.6l2.3-8H6.2"/><circle cx="9" cy="19.5" r="1.4"/><circle cx="17" cy="19.5" r="1.4"/></svg>';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],plata=n=>'$'+Math.round(n).toLocaleString('es-AR');
const QUIETO=matchMedia('(prefers-reduced-motion:reduce)').matches&&!/animada/.test(location.search);document.documentElement.classList.toggle('quieto',QUIETO);
let i=0,ex=new Set(),gusto='',carro=[],modo='envio',cp='',cupon=false,ocupado=false,cerrada=false;
const OTROS={};CARTA.forEach(c=>c[2].forEach(x=>OTROS[x[0]]={n:x[1],p:x[2],im:x[4],cat:c[0]}));BEBIDAS.forEach(x=>OTROS[x[0]]={n:x[1],p:x[2],im:x[3],cat:'Bebidas'});
const nom=o=>o.cat!='Empanadas'?o.n:'Empanada '+(o.n=='Especial'?'especial':'de '+o.n.toLowerCase());
const Z=()=>PIZZAS[i],total=()=>Z().p+EXTRAS.reduce((a,e)=>a+(ex.has(e.id)?e.p:0),0);

/* la pizza */
const cae=e=>e.pos.map(([x,y,r],j)=>`<img class="x x-${e.id}" src="img/${e.im}.webp" alt="" style="left:${x}%;top:${y}%;width:${e.w}%;--r:${r}deg;--d:${j*70}ms">`).join('');
function pinta(dir=0){const p=Z(),v=$$('#pz .pz'),a=v.pop(),d=document.createElement('div');v.forEach(o=>o.remove());d.className='pz'+(dir?(dir>0?' ent-d':' ent-i'):'');
 d.innerHTML=`<img class="base" src="img/p-${p.id}.webp" alt="Pizza ${p.n}" width="800" height="800" draggable="false">`;
 if(a){if(dir&&!QUIETO){a.className='pz '+(dir>0?'sal-i':'sal-d');setTimeout(()=>a.remove(),480)}else a.remove()}
 $$('#pz .caja').forEach(c=>c.remove());$('#pz').append(d);$('#nom').textContent=p.n;$('#ing').textContent=p.d;
 $('#gusto').innerHTML=p.id=='singluten'?`<p>¿De qué gusto la querés?</p><div>${PIZZAS.slice(0,-1).map(q=>`<button type="button" data-g="${q.n}" aria-pressed="${gusto==q.n}">${q.n}</button>`).join('')}</div>`:'';
 $$('#tira button').forEach((b,j)=>{b.setAttribute('aria-pressed',j==i);if(j==i){const t=$('#tira');t.scrollTo({left:b.offsetLeft-t.clientWidth/2+b.offsetWidth/2,behavior:QUIETO?'auto':'smooth'})}});botones()}
function botones(){$$('#ext button').forEach(b=>{const on=ex.has(b.dataset.e);b.setAttribute('aria-pressed',on);b.querySelector('i').textContent=on?'Sacar':'+ '+plata(EXTRAS.find(e=>e.id==b.dataset.e).p)});
 const falta=Z().id=='singluten'&&!gusto;$('#pre').innerHTML=`<b>${plata(total())}</b>${ex.size?`<span>con ${EXTRAS.filter(e=>ex.has(e.id)).map(e=>e.n.toLowerCase()).join(' y ')}</span>`:''}`;
 $('#add').innerHTML=falta?'Elegí el gusto':CA+'Agregar a mi pedido';$('#add').classList.toggle('esp',falta)}
function ir(n,dir){if(ocupado||n==i)return;i=(n+PIZZAS.length)%PIZZAS.length;ex.clear();gusto='';pinta(dir)}
$('#tira').innerHTML=PIZZAS.map((p,j)=>`<button type="button" data-i="${j}" aria-label="${p.n}, ${plata(p.p)}"><img src="img/t-${p.id}.webp" alt="" width="150" height="150"></button>`).join('');
$('#ext').innerHTML=EXTRAS.map(e=>`<button type="button" data-e="${e.id}"><span><img src="img/${e.im}.webp" alt=""></span><b>${e.n}</b><i></i></button>`).join('');
$('#tira').onclick=e=>{const b=e.target.closest('[data-i]');if(b)ir(+b.dataset.i,+b.dataset.i>i?1:-1)};
$$('[data-paso]').forEach(b=>b.onclick=()=>ir(i+ +b.dataset.paso,+b.dataset.paso));
$('#ext').onclick=e=>{const b=e.target.closest('[data-e]');if(!b||ocupado)return;const x=EXTRAS.find(q=>q.id==b.dataset.e);
 if(ex.has(x.id)){ex.delete(x.id);$$('.pz:last-child .x-'+x.id).forEach(o=>{o.classList.add('va');setTimeout(()=>o.remove(),QUIETO?0:260)})}else{ex.add(x.id);$('#pz .pz:last-child').insertAdjacentHTML('beforeend',cae(x))}botones()};
$('#gusto').onclick=e=>{const b=e.target.closest('[data-g]');if(!b)return;gusto=b.dataset.g;$$('#gusto button').forEach(q=>q.setAttribute('aria-pressed',q==b));botones()};
let x0=null,y0=0;const M=$('.mesa');M.addEventListener('pointerdown',e=>{if(!e.target.closest('button')){x0=e.clientX;y0=e.clientY}});addEventListener('pointerup',e=>{if(x0===null)return;const d=e.clientX-x0;if(Math.abs(d)>45&&Math.abs(d)>Math.abs(e.clientY-y0))ir(i+(d<0?1:-1),d<0?1:-1);x0=null});addEventListener('pointercancel',()=>x0=null);

/* al carrito, con la caja que se cierra */
const linea=()=>({t:'pizza',id:Z().id,n:Z().id=='singluten'?'Chica Sin Gluten':'Pizza '+Z().n,g:gusto,ex:[...ex],p:total(),q:1});
const suma=l=>{const k=JSON.stringify([l.id,l.g,(l.ex||[]).slice().sort()]),o=carro.find(c=>c.k==k);o?o.q++:carro.push({...l,k});cuenta()};
$('#add').onclick=()=>{if(ocupado)return;if(Z().id=='singluten'&&!gusto){$('#gusto button').focus();$('#gusto').classList.add('ojo');setTimeout(()=>$('#gusto').classList.remove('ojo'),900);return}
 suma(linea());const fin=()=>{ex.clear();gusto='';ocupado=false;pinta()};
 if(QUIETO){aviso('Tu pizza ya está en el pedido');fin();return}
 ocupado=true;const z=$('#pz'),c=document.createElement('div');c.className='caja';c.innerHTML='<div class="fondo"></div><div class="tapa"><div class="ad"></div><div class="af"><img src="img/logo.webp" alt=""></div></div>';z.prepend(c);z.classList.add('guarda');
 setTimeout(()=>{const a=$('#ab').getBoundingClientRect(),b=z.getBoundingClientRect();z.style.setProperty('--vx',a.left+a.width/2-b.left-b.width/2+'px');z.style.setProperty('--vy',a.top+a.height/2-b.top-b.height/2+'px');z.classList.add('vuela')},1050);
 setTimeout(()=>{z.classList.remove('guarda','vuela');$('#ab').classList.add('late');setTimeout(()=>$('#ab').classList.remove('late'),500);aviso('Tu pizza ya está en el pedido');fin()},1500)};
let ta;function aviso(t){$('#av').textContent=t;$('#av').classList.add('v');clearTimeout(ta);ta=setTimeout(()=>$('#av').classList.remove('v'),2200)}

/* la carta */
const cant=id=>(carro.find(c=>c.id==id&&c.t!='pizza')||{q:0}).q,paso=(id,n)=>`<div class="ps" data-id="${id}">${cant(id)?`<button type="button" data-m="-1" aria-label="Sacar ${n}">−</button><b>${cant(id)}</b><button type="button" data-m="1" aria-label="Sumar ${n}">+</button>`:`<button type="button" class="su" data-m="1" aria-label="Sumar ${n}">${CA}Sumar</button>`}</div>`;
function pasos(){$$('.ps').forEach(o=>{const n=OTROS[o.dataset.id].n;o.outerHTML=paso(o.dataset.id,n)})}
$('#carta').innerHTML='<h2 class="gr">Para acompañar</h2>'+CARTA.map(([t,s,l])=>`<div class="cat"><div class="ct"><h3>${t}</h3><p>${s}</p></div><ul>${l.map(([id,n,p,d,im])=>`<li><div class="pl">${im?`<img src="img/${im}.webp" alt="${n}" loading="lazy" width="360" height="360">`:`<span class="sf">${id=='e-especial'?'Cambia cada semana':'Falta la foto'}</span>`}</div><h4>${n}</h4><p>${d}</p><b class="pp">${plata(p)}</b>${paso(id,n)}</li>`).join('')}</ul></div>`).join('');
$('#frio').innerHTML=`<h2>De la heladera</h2><ul data-corte="libre" tabindex="0" aria-label="Bebidas">${BEBIDAS.map(([id,n,p,im])=>`<li><img src="img/${im}.webp" alt="${n}" loading="lazy" width="360" height="360"><h4>${n}</h4><b class="pp">${plata(p)}</b>${paso(id,n)}</li>`).join('')}</ul>`;
function mueve(k,d){const c=carro.find(o=>o.k==k);if(c){c.q+=d;if(c.q<1)carro=carro.filter(o=>o!=c)}cuenta()}
document.addEventListener('click',e=>{const b=e.target.closest('.ps [data-m]');if(!b)return;const id=b.parentNode.dataset.id,o=OTROS[id];if(+b.dataset.m>0)suma({t:'o',id,n:nom(o),p:o.p,q:1});else mueve(carro.find(c=>c.id==id&&c.t!='pizza').k,-1);const f=$(`.ps[data-id="${id}"] [data-m="${b.dataset.m}"]`)||$(`.ps[data-id="${id}"] button`);f&&f.focus({preventScroll:true})});

/* horario, con la hora de Argentina */
function horario(){const f=new Date(new Date().toLocaleString('en-US',{timeZone:'America/Argentina/Buenos_Aires'})),d=f.getDay(),m=f.getHours()*60+f.getMinutes();
 if(d==1)return 'Los lunes está cerrado. Si pedís ahora, te lo llevamos mañana de 20 a 23 h.';if(m<1110)return 'Hoy tomamos pedidos de 18:30 a 22:45 y entregamos de 20 a 23 h.';if(m<=1365)return 'Estamos tomando pedidos hasta las 22:45. Entregamos de 20 a 23 h.';return `Si pedís ahora, te lo llevamos ${d==0?'el martes':'mañana'} de 20 a 23 h.`}
$('#est').textContent=horario();
const zona=()=>!cp?'':ZONA.includes(cp)?`Sí, llegamos. El envío al ${cp} es sin cargo.`:`Al ${cp} no hacemos envíos. Podés retirar en Rawson 3712, La Lucila.`;
$('#fcp').onsubmit=e=>{e.preventDefault();const v=$('#cp').value.replace(/\D/g,'');if(v.length!=4){$('#rcp').textContent='Escribí los cuatro números de tu código postal.';return}cp=v;modo=ZONA.includes(v)?'envio':'retiro';$('#rcp').textContent=zona();$('#rcp').className=ZONA.includes(v)?'si':'no'};
$('#rs').innerHTML=[0,1].map(v=>RESENAS.map(([n,s,t])=>`<figure${v?' aria-hidden="true"':''}><p aria-label="${s} de 5 estrellas">${'★'.repeat(s)}<i>${'★'.repeat(5-s)}</i></p><blockquote>${t}</blockquote><figcaption>${n}</figcaption></figure>`).join('')).join('');

/* el pedido */
const sub=()=>carro.reduce((a,c)=>a+c.p*c.q,0),desc=()=>cupon&&sub()>=CUPON.desde?sub()*CUPON.off/100:0;
function cuenta(){$('#n').textContent=carro.reduce((a,c)=>a+c.q,0);if(sub()<CUPON.desde)cupon=false;pasos();if($('#car').open&&!cerrada)pinta_carro()}
const mini=c=>c.t=='pizza'?`<span class="mp"><img src="img/t-${c.id}.webp" alt="">${EXTRAS.filter(e=>c.ex.includes(e.id)).map(e=>e.pos.map(([x,y,r])=>`<img class="m" src="img/${e.im}.webp" alt="" style="left:${x}%;top:${y}%;width:${e.w}%;--r:${r}deg">`).join('')).join('')}</span>`:OTROS[c.id].im?`<img src="img/${OTROS[c.id].im}.webp" alt="">`:'<span></span>';
function sugiere(){const cats=carro.map(c=>c.t=='pizza'?'pizza':OTROS[c.id].cat);if(!cats.includes('pizza'))return '';const id=!cats.includes('Bebidas')?'coca':!cats.includes('Postres')?'tiramisu':!cats.includes('Empanadas')?'e-carne':'';if(!id)return '';const o=OTROS[id];return `<div class="sg"><img src="img/${o.im}.webp" alt=""><p><b>Para sumar a tu pedido</b>${nom(o)}, ${plata(o.p)}</p><button type="button" data-sg="${id}">${CA}Sumar</button></div>`}
function pinta_carro(){const s=sub(),d=desc(),f=MINIMO-s,mal=modo=='envio'&&f>0;
 $('#car').innerHTML=`<div class="ch"><h2>Mi pedido</h2><button type="button" data-x aria-label="Cerrar">×</button></div>`+(carro.length?`<div class="cl">${carro.map(c=>`<div class="li"><div class="mi">${mini(c)}</div><div><b>${c.n}</b>${c.g?`<small>Gusto: ${c.g}</small>`:''}${(c.ex||[]).map(e=>`<small>+ ${EXTRAS.find(q=>q.id==e).n}</small>`).join('')}<em>${plata(c.p*c.q)}</em></div><div class="pq"><button type="button" data-k='${c.k}' data-d="-1" aria-label="Sacar uno">−</button><b>${c.q}</b><button type="button" data-k='${c.k}' data-d="1" aria-label="Sumar uno">+</button></div></div>`).join('')}${sugiere()}
 <div class="md" role="group" aria-label="Cómo lo recibís"><button type="button" data-md="envio" aria-pressed="${modo=='envio'}">Envío sin cargo<small>CP 1636, 1637 y 1640</small></button><button type="button" data-md="retiro" aria-pressed="${modo=='retiro'}">Retiro en el local<small>Rawson 3712, de 19 a 23 h</small></button></div>
 ${s>=CUPON.desde?`<button type="button" class="cu" data-cu aria-pressed="${cupon}">${cupon?'10% de primera compra aplicado':'¿Es tu primera compra? Usá GOYO10 y ahorrás '+plata(s*.1)}</button>`:''}</div>
 <div class="cf">${mal?`<p class="fa">Te faltan <b>${plata(f)}</b> para el envío. Para retirar no hay mínimo.</p>`:''}<p class="r"><span>Subtotal</span><span>${plata(s)}</span></p>${d?`<p class="r"><span>GOYO10</span><span>−${plata(d)}</span></p>`:''}<p class="r"><span>${modo=='envio'?'Envío':'Retiro'}</span><span>Sin cargo</span></p><p class="r to"><span>Total</span><span>${plata(s-d)}</span></p><button type="button" class="btn" data-fin ${mal?'disabled':''}>Finalizar pedido</button></div>`:`<div class="va"><p>Todavía no elegiste nada.</p><button type="button" class="btn" data-x>Elegir una pizza</button></div>`)}
function comanda(){cerrada=true;const s=sub(),d=desc();$('#car').innerHTML=`<div class="ch"><h2>Así llega a la cocina</h2><button type="button" data-x aria-label="Cerrar">×</button></div><div class="cl"><div class="tk"><img src="img/logo.webp" alt="Goyo"><p class="tm">${modo=='envio'?'ENVÍO'+(cp?' CP '+cp:'')+', de 20 a 23 h':'RETIRA EN EL LOCAL, de 19 a 23 h'}</p>${carro.map(c=>`<div><p><b>${c.q} × ${c.n}</b><span>${plata(c.p*c.q)}</span></p>${c.g?`<p class="s">GUSTO: ${c.g}</p>`:''}${(c.ex||[]).map(e=>`<p class="s">CON ${EXTRAS.find(q=>q.id==e).n.toUpperCase()}</p>`).join('')}</div>`).join('')}${d?`<div><p>GOYO10<span>−${plata(d)}</span></p></div>`:''}<p class="tt"><b>TOTAL</b><b>${plata(s-d)}</b></p></div><p class="nt">Cada agregado queda pegado a su pizza, y la sin gluten llega con el gusto elegido. En la tienda real acá sigue el pago, con tarjeta o en efectivo al recibir. Esto es una muestra: no se envió ningún pedido.</p></div><div class="cf"><button type="button" class="btn" data-x>Volver a la tienda</button></div>`;$('#car').scrollTop=0}
$('#ab').onclick=()=>{cerrada=false;pinta_carro();$('#car').showModal()};$('#car').addEventListener('close',()=>cerrada=false);
$('#car').onclick=e=>{if(e.target==$('#car')||e.target.closest('[data-x]'))return $('#car').close();const b=e.target.closest('button');if(!b)return;const D=b.dataset;
 if(D.k)mueve(D.k,+D.d);else if(D.sg){const o=OTROS[D.sg];suma({t:'o',id:D.sg,n:nom(o),p:o.p,q:1})}else if(D.md){modo=D.md;pinta_carro()}else if('cu' in D){cupon=!cupon;pinta_carro()}else if('fin' in D)comanda()};
/* original o renovada */
$$('[data-modo]').forEach(b=>b.onclick=()=>{const o=b.dataset.modo=='original';$('#orig').hidden=!o;$('#nueva').hidden=o;$$('[data-modo]').forEach(q=>q.setAttribute('aria-pressed',q==b));scrollTo(0,0)});
pinta();
