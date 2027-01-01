const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const mq=matchMedia('(prefers-reduced-motion:reduce)'),quieto=()=>mq.matches&&!/animada/.test(location.search); /* ?animada la mueve aunque la compu lo tenga apagado */
const prod=id=>PROD.find(p=>p.id==id),CAR=$('#ab .ico').outerHTML,raya='<span class="raya"><i>$</i><u></u></span>';
const im=(i,a='',x='')=>`<img src="img/${i}.webp" alt="${a}" ${x||'loading="lazy"'}>`;
const mt=n=>String(n).replace('.',','),cap=s=>s[0].toUpperCase()+s.slice(1);
const med=p=>p.m?(p.m[1]?`${p.m[0]} × ${p.m[1]}${p.m[2]?` × ${p.m[2]}`:''} cm`:`${p.m[0]} × ${p.m[2]} cm`):p.mx||'La medida la elegís vos';
const fecha=d=>{const x=new Date;x.setDate(x.getDate()+d);return x.toLocaleDateString('es-AR',{day:'numeric',month:'long'})};
const plazo=p=>p.g=='sofa'?[20,30]:[25,40];
/* estado: medidas de los cuartos, lo elegido en cada uno y el pedido */
const cu=CUARTOS.map(c=>({...c,el:c.op[0],ab:false}));let ped=[],cat='todo',ent=0,paso=-1,casa=null;
try{const s=JSON.parse(sessionStorage.bm||'{}');ped=(s.ped||[]).filter(b=>prod(b.id));(s.cu||[]).forEach((c,i)=>{if(cu[i].op.includes(c.el))Object.assign(cu[i],{w:c.w,d:c.d,el:c.el,ab:c.ab})})}catch(e){}
const guarda=()=>{try{sessionStorage.bm=JSON.stringify({ped,cu:cu.map(({w,d,el,ab})=>({w,d,el,ab}))})}catch(e){}},unid=()=>ped.reduce((a,b)=>a+b.q,0),esta=(id,v='')=>ped.some(b=>b.id==id&&b.v==v);

/* ---- la casa: cuánto lugar queda, con las medidas publicadas ---- */
function cuenta(c){const W=Math.round(c.w*100),D=Math.round(c.d*100);
 if(c.id=='living'){const m=prod(c.el).m,pas=D-m[1]-40,lat=W-m[0];if(lat<0||D<m[1])return['no',lat<0?`Le faltan ${-lat} cm de ancho`:`Le faltan ${m[1]-D} cm de fondo`,'No hay que buscar otro: se fabrica a tu medida.'];
  return[pas<60?'ju':'si',pas<0?'Entra el sillón, pero no el rack':`Quedan ${pas} cm entre el sillón y el rack`,pas<60?'Queda justo para pasar. Pedilo con menos fondo.':'Pasás cómodo.']}
 if(c.id=='comedor'){const L=c.ab&&c.el=='doblecubo'?200:160,q=Math.floor(Math.min(W-L,D-90)/2);return q<0?['no','La mesa no entra','Probá con la redonda nórdica, o pedila a medida.']:[q<75?'ju':'si',`Quedan ${q} cm entre la mesa y la pared`,q<75?'Te sentás, pero no se pasa por atrás.':'Te sentás y se pasa por atrás.']}
 if(c.id=='dormitorio'){const q=Math.floor((W-c.el)/2);return q<0?['no','Esa cama no entra a lo ancho','Probá con una más angosta.']:[q<50?'ju':'si',`Quedan ${q} cm de cada lado de la cama`,q<50?'Es poco para una mesa de luz.':'Entra una mesa de luz de cada lado.']}
 const q=W-120;return q<0?['no','No entra contra esa pared','Se puede hacer más angosto.']:['si',`Te sobran ${q} cm de pared`,'Para una biblioteca o una poltrona.']}
const lleva=c=>c.id=='living'?[[c.el],['eleonor']]:c.id=='comedor'?[[c.el]]:c.id=='dormitorio'?[['respaldo',`Para cama de ${mt((c.el/100).toFixed(2))} m`],['paloma']]:[['rex']];
const opc=c=>c.id=='dormitorio'?`<div class="op tx" role="group" aria-label="Ancho del colchón"><b>Tu colchón</b>${c.op.map(o=>`<button data-op="${o}" aria-pressed="${o==c.el}">${mt((o/100).toFixed(2))} m</button>`).join('')}</div>`:c.op.length>1?`<div class="op" role="group" aria-label="Modelo">${c.op.map(o=>{const p=prod(o);return `<button data-op="${o}" aria-pressed="${o==c.el}">${im('t-'+p.i[0],'','')}<span>${p.n.replace(/^(Esquinero|Juego de comedor|Mesa extensible|Sofá) /,'').replace(' con puff','').replace('Camastro Cama','Camastro')}</span></button>`}).join('')}</div>`:'';
const met=(c,k,t)=>`<div class="mt"><span>${t}</span><button data-m="${k},-1" aria-label="Menos ${t.toLowerCase()}">−</button><b>${mt(c[k])} m</b><button data-m="${k},1" aria-label="Más ${t.toLowerCase()}">+</button></div>`;
const fila=([id,v=''])=>{const p=prod(id),y=esta(id,v);return `<div class="lle"><a href="#/p/${id}">${p.n}</a><button class="btn ch ${y?'ya':''}" data-mas="${id}" data-v="${v}" aria-label="Sumar ${p.n}">${y?'Sumado':CAR+'Sumar'}</button></div>`};
function panel(i){const c=cu[i],[e,a,b]=cuenta(c);return `<h2>${c.n}</h2><div class="mts">${met(c,'w','Ancho')}${met(c,'d','Fondo')}</div>${opc(c)}${c.el=='doblecubo'?`<button class="ab" data-ab aria-pressed="${c.ab}">${c.ab?'Cerrar la mesa: 160 cm, 6 sillas':'Abrir la mesa: 200 cm, 8 sillas'}</button>`:''}<p class="cu ${e}" aria-live="polite"><b>${a}</b><span>${b}</span></p><div class="lls">${lleva(c).map(fila).join('')}</div>`}
const fin=()=>{const n=unid();return `<h2>${n?'Así queda tu casa':'Tu casa, amueblada'}</h2><p class="pf">${n?`Elegiste ${n} ${n==1?'mueble':'muebles'}. Mandás la lista con las medidas de cada cuarto y te pasan el precio.`:'Cada mueble está dibujado con la medida que publica BeraMas. Lo que no entre, se hace a tu medida.'}</p><button class="btn" ${n?'data-ver':'data-ir="catalogo"'}>${n?CAR+'Ver mi lista':'Ver todos los muebles'}</button>`};

const pasa=p=>cat=='todo'||p.c==cat;
const card=p=>`<article class="p"><a class="f" href="#/p/${p.id}" tabindex="-1" aria-hidden="true">${im(p.i[0])}</a><h3><a href="#/p/${p.id}">${p.n}</a></h3><p class="me">${med(p)}</p><div class="pb">${raya}<button class="btn ch" data-mas="${p.id}" aria-label="Sumar ${p.n}">${CAR}Sumar</button></div></article>`;
const lista=()=>`<div class="fil" role="group" aria-label="Ambiente">${CATS.map(c=>`<button data-c="${c[0]}" aria-pressed="${c[0]==cat}">${c[1]}</button>`).join('')}</div><div class="g">${PROD.filter(pasa).map(card).join('')}</div>`;
const estre=n=>`<span class="est" role="img" aria-label="${n} estrellas">${'★'.repeat(n)}<i>${'★'.repeat(5-n)}</i></span>`;
const opis=()=>`<section class="opi"><div class="w oh"><strong>4,3</strong><p>en Google, con 54 reseñas<br><a href="${MAPA}" target="_blank" rel="noopener">Leerlas en Google</a></p></div><div class="giro" tabindex="0" role="group" aria-label="Reseñas, pasan solas"><div class="tren">${[0,1].map(v=>`<div ${v?'aria-hidden="true"':''}>${OPI.map(o=>`<figure>${estre(o[1])}<blockquote>${o[2]}</blockquote><figcaption>${o[0]}, ${o[3]}</figcaption></figure>`).join('')}</div>`).join('')}</div></div><p class="w pr">Reseñas de 4 y 5 estrellas, contadas con nuestras palabras.</p></section>`;
const comoS=()=>`<section class="como" id="como"><div class="w"><h2>Si señás hoy</h2><ol><li><b>Hoy</b>Dejás la seña con la medida, la tela y el color ya elegidos.</li><li><b>${cap(fecha(20))} al ${fecha(30)}</b>Está listo tu sillón.</li><li><b>${cap(fecha(25))} al ${fecha(40)}</b>Están listos los muebles de madera.</li><li><b>Y a tu casa</b>Coordinás el día, pagás el resto y te lo llevan.</li></ol><p>Son los plazos que publica BeraMas, contados en días corridos: 20 a 30 para sofás y 25 a 40 para muebles. El día exacto te lo confirman con la seña.</p></div></section>`;

const inicio=()=>`<section id="viaje"><div class="fijo"><canvas id="casa" aria-label="Maqueta de una casa con los muebles a escala" role="img"></canvas><div class="velo"></div>
<div class="t1"><h1>Casa nueva</h1><p>Poné las medidas de tus cuartos y mirá cómo entran los muebles antes de encargarlos.</p><button class="btn" data-pa="1">Empezar por el living</button><p class="goo">Fábrica en Berazategui. Envíos a todo el país.</p></div>
<div class="pn" id="pn" hidden></div>
<div class="pas" role="group" aria-label="Cuartos">${cu.map((c,i)=>`<button data-pa="${i+1}">${cap(c.n.slice(3))}</button>`).join('')}<button data-pa="5">Toda</button></div></div></section>
<section class="tela"><div class="tf">${im('telas','Telas de tapicería en azul, azul oscuro y beige')}</div><div class="tt2"><h2>Un café no lo arruina</h2><p>Hay telas con proceso antimanchas y antidesgarro. El color lo elegís vos, y las patas también.</p><p><b>5 años de garantía</b> en la estructura de los sofás.</p></div></section>
<section class="cat" id="catalogo"><div class="w"><h2>Todos los muebles</h2><p class="mu">En esta muestra los precios van en blanco: falta que la casa los cargue.</p><div id="ls">${lista()}</div></div></section>
${comoS()}${opis()}
<section class="faq" id="preguntas"><div class="w"><h2>Antes de señar</h2><div>${FAQ.map((f,i)=>`<details ${i?'':'open'}><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join('')}</div></div></section>
<a class="pq" href="porque/"><span>¿Sos de BeraMas?</span> Mirá por qué armé así cada parte</a>`;

const cla=p=>/^(Esquinero|Sofá)/.test(p.n)?'s':p.id;
const ficha=p=>{const z=plazo(p),par=PROD.filter(x=>x!=p&&x.c==p.c&&(cla(p)!='s'||cla(x)!='s')).concat(PROD.filter(x=>x.c!=p.c)).slice(0,4),c=cu.find(c=>c.op.includes(p.id)||c.mas==p.id)||(p.id=='respaldo'||p.id=='paloma'?cu[2]:null);
return `<section class="fic"><div class="w"><p class="mig"><a href="#/">Inicio</a> / <a href="#/" data-cat="${p.c}">${CATS.find(c=>c[0]==p.c)[1]}</a></p><div class="dos"><div class="lam n${p.i.length}">${p.i.map((i,k)=>im(i,k?'':p.n,'')).join('')}</div>
<div class="inf"><h1>${p.n}</h1><p class="de">${p.t}</p><dl><div><dt>Medida</dt><dd>${med(p)}${p.m&&p.mx?`<br>${p.mx}`:''}</dd></div><div><dt>A medida</dt><dd>Se fabrica también del tamaño que necesites</dd></div><div><dt>Si señás hoy</dt><dd>Listo entre el ${fecha(z[0])} y el ${fecha(z[1])}<small>Estimado con los plazos que publica la casa</small></dd></div>${p.g=='sofa'&&p.id!='respaldo'&&!/poltrona/.test(p.id)?'<div><dt>Garantía</dt><dd>5 años en la estructura</dd></div>':''}</dl>
<p class="precio">${raya}<small>Te pasan el precio antes de señar</small></p><div class="ac"><button class="btn" data-mas="${p.id}">${CAR}Sumar a mi casa</button>${c?`<button class="btn li" data-prueba="${p.id}">Ver si entra en mi cuarto</button>`:''}</div></div></div></div></section>
<section class="cat"><div class="w"><h2>Va bien con</h2><div class="g g4">${par.map(card).join('')}</div></div></section>${opis()}`};

const filas=()=>{const o=CATS.slice(1).map(([k,n])=>[n,ped.map((b,i)=>[b,i]).filter(([b])=>prod(b.id).c==k)]).filter(x=>x[1].length);return o.map(([n,l])=>`<h3 class="cuh">${n}</h3>${l.map(([b,i])=>{const p=prod(b.id);return `<div class="it">${im('t-'+p.i[0])}<div><b>${p.n}</b><small>${b.v||med(p)}</small><div class="cant"><button data-b="${i},-1" aria-label="Sacar ${p.n}">−</button><span>${b.q}</span><button data-b="${i},1" aria-label="Sumar otro ${p.n}">+</button></div></div>${raya}</div>`}).join('')}`).join('')};
function pc(){const n=unid();$('#n').textContent=n;$('#li').innerHTML=n?filas():'<p class="vac">Todavía está vacía. Empezá por el sillón.</p>';$('#pie').innerHTML=n?`<p class="tot"><b>Total</b>${raya}</p><p class="ay">El total y el envío te los pasan antes de la seña.</p><button class="btn" data-seguir>Pedir el precio</button>`:'<button class="btn" data-x>Ver los muebles</button>'}
const mias=()=>cu.filter(c=>ped.some(b=>prod(b.id).c==c.id));
const pedido=()=>{if(!ped.length)return `<section class="ped"><div class="w"><h1>Tu casa está vacía</h1><p><a class="btn" href="#/" data-ir="catalogo">Ver los muebles</a></p></div></section>`;const e=ENT[ent];
return `<section class="ped"><div class="w"><p class="mig"><a href="#/" data-ir="catalogo">Seguir eligiendo</a></p><h1>Pedí el precio de todo junto</h1><div class="pc"><div><h2>¿Cómo lo recibís?</h2><div class="ent" role="group" aria-label="Entrega">${ENT.map((x,i)=>`<button data-ent="${i}" aria-pressed="${i==ent}"><i></i><span><b>${x[1]}</b><small>${x[2]}</small></span></button>`).join('')}</div><h2>Lo que elegiste</h2>${filas()}</div>
<div class="msj"><p class="per">Así le llega a BeraMas</p><div class="glo"><p>Hola! Me gustaría saber el precio de:</p><ul>${ped.map(b=>`<li>${b.q} × ${prod(b.id).n}${b.v?` (${b.v.toLowerCase()})`:''}</li>`).join('')}</ul><p>${mias().map(c=>`${cap(c.n.slice(3))}: ${mt(c.w)} × ${mt(c.d)} m`).join('<br>')}</p><p>${e[1]}.</p></div><p class="fin"><b>Hasta acá llega la muestra.</b> No se mandó ni se compró nada. En la tienda de verdad, con los precios cargados, acá se paga la seña.</p></div></div></div></section>`};

const actual=()=>PROD.find(p=>location.hash=='#/p/'+p.id);
function pintar(arriba){const p=actual();$('#nav').classList.remove('ab');$('#mn').setAttribute('aria-expanded',false);document.body.className=p?'v-fic':location.hash=='#/pedido'?'v-ped':'v-ini';document.documentElement.classList.toggle('quieto',quieto());
 $('#vista').innerHTML=p?ficha(p):location.hash=='#/pedido'?pedido():inicio();document.title=(p?p.n+' | ':'')+'Propuesta para BeraMas';if(arriba)scrollTo(0,0);pc();paso=-1;casa=null;if($('#casa'))armar()}
function ir(id){const f=()=>{const e=$('#'+id);if(e)scrollTo(0,e.getBoundingClientRect().top+scrollY-$('header').offsetHeight)};if($('#'+id)&&(document.body.className=='v-ini'||id=='contacto'))f();else{location.hash='#/';setTimeout(f,80)}}

/* ---- el recorrido: cada tramo de la página es un cuarto ---- */
function armar(){const cv=$('#casa');try{casa=crearCasa(cv,cu,()=>cv.classList.add('ok'))}catch(e){document.body.classList.add('sin3d');casa=null}
 if(casa){casa.prods(Object.fromEntries(PROD.map(p=>[p.id,p])));casa.quieto(quieto());cu.forEach(c=>casa.llena(c.id,c.el,c.ab))}medir()}
let L=[];
function medir(){const f=$('.fijo');if(!f)return;const W=f.clientWidth,H=f.clientHeight,an=W>820;if(an){const a=Math.min(.46,(Math.max(20,W/2-590)+410)/W);L=[[a*.9,0,1,1],[a,.03,1,.95],[a*.9,0,1,1]]}else{const t=$('.t1').offsetHeight/H,q=$('#pn').hidden?.56:Math.max(.3,$('#pn').offsetHeight/H+.02);L=[[0,Math.min(.55,t+.03),1,.93],[0,.07,1,1-q],[0,.07,1,.66]]}casa?.tam(W,H);anda()}
const lugar=()=>{const v=$('#viaje').getBoundingClientRect();return Math.min(1,Math.max(0,-(v.top-$('header').offsetHeight)/(v.height-$('.fijo').clientHeight)))*5};
const meseta=p=>{const i=Math.min(4,Math.floor(p)),f=p-i,x=Math.min(1,Math.max(0,(f-.22)/.56));return i+(quieto()?Math.round(x):x)};
function anda(){if(!$('#viaje'))return;const k=meseta(lugar()),n=Math.round(k);if(n!=paso){paso=n;pan()}const a=$('.t1'),o=Math.max(0,1-k*3.2);a.style.opacity=o;a.style.visibility=o?'':'hidden';const p=$('#pn');$('.velo').style.opacity=Math.max(0,Math.min(1,k*2-.6,9.4-k*2));if(n){const d=Math.abs(k-n);p.style.opacity=quieto()?1:Math.max(0,Math.min(1,1.9-d*4.6))}casa?.ver(k,L)}
function pan(){const p=$('#pn');p.hidden=!paso;if(paso)p.innerHTML=paso==5?fin():panel(paso-1);$$('.pas button').forEach(b=>b.setAttribute('aria-current',+b.dataset.pa==paso));const t=$('.pas [aria-current=true]');if(t){const q=$('.pas');q.scrollLeft=t.offsetLeft-q.clientWidth/2+t.offsetWidth/2}if($('.fijo').clientWidth<=820&&paso){const H=$('.fijo').clientHeight;L[1]=[0,.07,1,1-Math.max(.3,p.offsetHeight/H+.01)]}}
const irPaso=n=>{const v=$('#viaje'),y=v.getBoundingClientRect().top+scrollY-$('header').offsetHeight,h=v.offsetHeight-$('.fijo').clientHeight;scrollTo({top:y+h*n/5-(n==5?2:0),behavior:quieto()?'auto':'smooth'})};
let pend=0;addEventListener('scroll',()=>{if(!pend){pend=1;requestAnimationFrame(()=>{pend=0;anda()})}},{passive:true});
let aw=innerWidth,ah=innerHeight;addEventListener('resize',()=>{if(innerWidth!=aw||Math.abs(innerHeight-ah)>120){aw=innerWidth;ah=innerHeight;medir()}});

let tt;function agrega(id,v=''){const b=ped.find(x=>x.id==id&&x.v==v);b?b.q++:ped.push({id,v,q:id=='paloma'&&v=='' &&paso==3?2:1});guarda();pc();const p=prod(id),a=$('#av');a.innerHTML=`${im('t-'+p.i[0],'','')}<div><b>${p.n}</b><span>Ya está en tu casa</span></div><button class="lk" data-ver>Ver lista</button>`;a.hidden=false;clearTimeout(tt);tt=setTimeout(()=>a.hidden=true,4500);
 if(!quieto()){$('#n').animate({transform:['none','scale(1.5)','none']},{duration:380});$('#ab .ico').animate({transform:['none','rotate(-12deg)','rotate(9deg)','none']},{duration:420})}}
const refresca=(foco)=>{$('#pn').innerHTML=panel(paso-1);if(foco)$(foco,$('#pn'))?.focus({preventScroll:true})};
document.addEventListener('click',e=>{const t=e.target.closest('button,a');if(!t)return;const d=t.dataset,c=paso>0&&paso<5?cu[paso-1]:null;
 if(d.mas){agrega(d.mas,d.v);if(c&&t.closest('#pn'))refresca(`[data-mas="${d.mas}"]`)}
 else if(d.op){c.el=isNaN(d.op)?d.op:+d.op;guarda();refresca(`[data-op="${d.op}"]`);casa?.llena(c.id,c.el,c.ab)}
 else if(d.m){const [k,s]=d.m.split(',');c[k]=Math.min(7,Math.max(2,c[k]+s*.25));guarda();refresca(`[data-m="${d.m}"]`);casa?.medida(c.id,c.w,c.d);casa?.llena(c.id,c.el,c.ab,false);anda()}
 else if('ab' in d){c.ab=!c.ab;guarda();refresca('[data-ab]');casa?.llena(c.id,c.el,c.ab,false)}
 else if(d.pa)irPaso(+d.pa);
 else if(d.prueba){const i=cu.findIndex(c=>c.op.includes(d.prueba)||c.mas==d.prueba),j=i<0?2:i;if(cu[j].op.includes(d.prueba))cu[j].el=d.prueba;guarda();location.hash='#/';setTimeout(()=>irPaso(j+1),120)}
 else if(d.cat){e.preventDefault();cat=d.cat;if(document.body.className.startsWith('v-ini')){$('#ls').innerHTML=lista();$('#nav').classList.remove('ab')}ir('catalogo')}
 else if(d.c){cat=d.c;$('#ls').innerHTML=lista();$(`[data-c="${cat}"]`).focus({preventScroll:true})}
 else if(d.ir){e.preventDefault();$('#nav').classList.remove('ab');ir(d.ir)}
 else if(d.b){const [i,n]=d.b.split(',').map(Number);ped[i].q+=n;if(ped[i].q<1)ped.splice(i,1);guarda();if(location.hash=='#/pedido'&&!$('#car').open){const y=scrollY;pintar();scrollTo(0,y)}else{pc();if(paso>0)pan()}}
 else if(d.ent){ent=+d.ent;const y=scrollY;pintar();scrollTo(0,y);$(`[data-ent="${ent}"]`).focus({preventScroll:true})}
 else if('ver' in d||t.id=='ab'){$('#av').hidden=true;pc();$('#car').open||$('#car').showModal()}
 else if('seguir' in d){$('#car').close();location.hash='#/pedido'}
 else if('x' in d)$('#car').close();
 else if(t.id=='mn')t.setAttribute('aria-expanded',$('#nav').classList.toggle('ab'))});
$('#car').addEventListener('click',e=>{if(e.target==$('#car'))$('#car').close()});
addEventListener('hashchange',()=>{if(!location.hash||location.hash.startsWith('#/'))pintar(true)});mq.addEventListener('change',()=>pintar());
pintar();document.fonts?.ready.then(medir);
