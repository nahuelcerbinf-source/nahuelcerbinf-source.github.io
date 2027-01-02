/* Motor de los bocetos. Cada tienda trae su datos.js (TIENDA) y su tema.css. */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const T=TIENDA,P=T.productos,plata=n=>'$'+Math.round(n).toLocaleString('es-AR');
const im=(i,a='',l='lazy')=>`<img src="img/${i}.webp" alt="${a}" loading="${l}">`,EJ=t=>`<span class="ej">${t||'Ejemplo'}</span>`;
const pinta=p=>`style="--c:${p.col};--a:${p.ac}"`,nota=(t,x,c='')=>`<p class="nt ${c}"><b>${t}</b>${x}</p>`,tn=s=>s.charAt(0).toUpperCase()+s.slice(1);
const prod=id=>P.find(p=>p.id==id),off=q=>T.cantidad.reduce((a,[n,d])=>q>=n?d:a,0);
let carro=[],cat='todo',sel={},dia=null,cant=1,cupon=false,cajas={},env={cp:0,tab:0,op:0},pausa=false;
const ki=p=>sel[p.id]??p.def;

/* ---- íconos propios: van con el color del texto donde están; en los envíos, sobre un círculo del color del botón de comprar ---- */
const ICO={carro:'<path class="r" d="M5.7 6.2h15.5l-1.9 7.9a1.6 1.6 0 0 1-1.6 1.2H8.8a1.6 1.6 0 0 1-1.6-1.3z"/><path d="M1.8 3h2.3a1.2 1.2 0 0 1 1.2 1l1.9 10"/><circle class="m" cx="9.6" cy="19.6" r="1.4"/><circle class="m" cx="17" cy="19.6" r="1.4"/>',
camion:'<path class="r" d="M1.5 5.2h12.6v11.6H1.5z"/><path d="M14.1 9h4.1l4.3 4.3v3.5h-8.4z"/><circle class="m" cx="6.2" cy="17.6" r="2"/><circle class="m" cx="17.6" cy="17.6" r="2"/>',
caja:'<path class="r" d="M3.4 7.8 12 3.2l8.6 4.6v8.6L12 21l-8.6-4.6z"/><path d="M3.4 7.8 12 12.4l8.6-4.6M12 12.4V21M7.7 5.5l8.6 4.6"/>',
casa:'<path class="r" d="M4.5 10.2V20h15v-9.8L12 3.8z"/><path d="M2 12.2 12 3.8l10 8.4M9.8 20v-5.6h4.4V20"/>',
local:'<path class="r" d="M3.2 4h17.6l1.4 5.2H1.8z"/><path d="M4 9.2V20h16V9.2M7.9 9.2 8.6 4M16.1 9.2 15.4 4M13 20v-6.2h4V20"/>',
tarjeta:'<path class="r" d="M2.5 5h19v14h-19z"/><path d="M2.5 9.6h19M6 15.2h4.5"/>',
oferta:'<path class="r" d="M12.4 2.8h8.8v8.8l-9.6 9.6-8.8-8.8z"/><circle class="m" cx="17" cy="7" r="1.3"/><path d="m9.2 11.6 3.4 3.4"/>'};
const ico=n=>`<svg class="ico ico-${n}" viewBox="0 0 24 24" aria-hidden="true">${ICO[n]}</svg>`,chip=n=>`<span class="chip">${ico(n)}</span>`;

/* Próximos cinco días hábiles, desde mañana, hora argentina */
const D=(()=>{const a=new Date(Date.now()-3*36e5),d=new Date(Date.UTC(a.getUTCFullYear(),a.getUTCMonth(),a.getUTCDate())),o=[];
 while(o.length<5){d.setUTCDate(d.getUTCDate()+1);const k=d.toISOString().slice(5,10);if(d.getUTCDay()%6&&!['12-25','01-01'].includes(k))o.push({s:['dom','lun','mar','mié','jue','vie','sáb'][d.getUTCDay()],n:d.getUTCDate()+'/'+(d.getUTCMonth()+1)})}return o})();

const ops=(p,k)=>p.op?`<div><p class="et">${p.op}${p.ej?EJ('Propuesta'):''}</p><div class="ops">${p.v.map((v,i)=>`<button data-op="${i}" aria-pressed="${i==k}">${v.t}${v.no?' <small>sin stock</small>':''}</button>`).join('')}</div></div>`:'';
const agotado=p=>p.v.every(v=>v.no),gustos=p=>p.gusto?`<p class="gu">${p.gusto.map(g=>`<span>${g}</span>`).join('')}</p>`:'';
const ahorro=(p,v)=>v.x&&p.v[0].p*v.x>v.p?`Ahorrás ${plata(p.v[0].p*v.x-v.p)} contra ${v.x} x ${p.v[0].n}`:'';
const card=p=>`<article class="p" ${pinta(p)}><div class="im">${im(p.img[0],p.n)}${p.num?`<span class="num">${p.num}</span>`:''}${agotado(p)?'<span class="ago">Sin stock</span>':''}</div><div class="tx"><h3><a href="#/p/${p.id}">${p.n}</a></h3><p class="c">${p.corta}</p>${gustos(p)}<p class="pr">${(x=>(new Set(x).size>1?'Desde ':'')+plata(Math.min(...x)))(p.v.filter(v=>!v.no||agotado(p)).map(v=>v.p))}</p></div></article>`;

/* ---- armador de caja: sabores uno por uno ---- */
const caja=p=>cajas[p.id]??=[],tope=p=>p.v[ki(p)].u;
function armador(p){const c=caja(p),u=tope(p),f=u-c.length;return `<div class="arma" data-arma="${p.id}">
<div class="bandeja" style="--n:${u/2}">${Array.from({length:u},(_,i)=>c[i]!=null?`<button data-saca="${i}" aria-label="Sacar ${T.sabores[c[i]].n}">${im(T.sabores[c[i]].i)}</button>`:'<span></span>').join('')}</div>
<p class="falta" aria-live="polite">${f?`Te ${f==1?'falta':'faltan'} ${f} ${f==1?'alfajor':'alfajores'}`:'Caja completa'}<span><button class="lk" data-azar>Sorprendeme</button>${c.length?' <button class="lk" data-vacia>Vaciar</button>':''}</span></p></div>`}
const sabores=p=>`<div class="sabores">${T.sabores.map((s,i)=>{const n=caja(p).filter(x=>x==i).length;return `<button data-sabor="${i}" data-de="${p.id}" class="${n?'si':''}" style="--s:${s.col}"><span class="fo">${im(s.i,'')}${n?`<i>${n}</i>`:''}</span><b>${s.n}</b><small>${s.d}</small></button>`}).join('')}<button data-azar style="--s:var(--caja)"><span class="fo sor">¡Sorpresa!</span><b>Elegí por mí</b><small>Completa lo que falta</small></button></div>`;
const cierre=p=>{const v=p.v[ki(p)],f=v.u-caja(p).length;return `<div class="cierre"><b>${f?`Caja ${v.t}: te ${f==1?'falta':'faltan'} ${f}`:`Caja ${v.t} completa`}</b><button class="btn" data-hadd ${f?'disabled':''}>Agregar al carrito, ${plata(v.p)}</button></div>`};

/* ---- portada ---- */
function hero(){const p=P[0],k=ki(p),v=p.v[k];if(T.portadaHtml)return T.portadaHtml(p,k,v);const cta=p.arma?(caja(p).length<v.u?`<button class="btn" data-ircaja>Elegí tus sabores</button>`:`<button class="btn" data-hadd>Agregar la caja al carrito</button>`):`<button class="btn" data-hadd>${T.hero.cta||'Agregar la caja de'} ${v.n}</button>`;
return `<div class="f">${im(T.hero.img||v.i,'','eager')}</div><div class="t"><h1>${T.hero.h1}</h1><p>${T.hero.p}</p>${T.hero.prod?`<p class="et hp">${T.hero.prod}</p>`:''}${ops(p,k)}${p.arma?armador(p):''}<p class="precio">${plata(v.p)}${p.arma?`<small>${plata(v.p/v.u)} cada alfajor</small>`:''}</p>${ahorro(p,v)?`<p class="aho">${ahorro(p,v)}</p>`:''}${cta}${nota(...T.hero.nota)}</div>`}
const resena=()=>{if(!T.resenas)return '';const R=T.resenas;return `<section class="op" id="opiniones"><div class="w">${R.puntaje||R.titulo?`<div class="nota5">${R.puntaje?`<strong>${R.puntaje}</strong><span class="est" aria-hidden="true">★★★★★</span><br>`:`<h2>${R.titulo}</h2>`}${R.cuantas}<br><a class="lk" href="${R.url}" target="_blank" rel="noopener">${R.leer||"Leerlas en Google"}</a></div>`:''}
<div class="giro" role="group" aria-label="Opiniones, pasan solas"><div class="ops-r">${Array.from({length:Math.max(2,Math.ceil(16/R.lista.length))},(_,v)=>R.lista.map(([de,t,cuando,e=5],i)=>{const [c,a]=R.pal[i%R.pal.length];return `<figure ${v?'aria-hidden="true"':''} style="--c:${c};--a:${a}"><figcaption><b>${de}</b>${R.puntaje?`<span class="est" role="img" aria-label="${e} estrellas">${"★".repeat(e)+"☆".repeat(5-e)}</span>`:''}</figcaption>${t?`<blockquote>${t}</blockquote>`:''}<small>${!cuando||typeof cuando=="number"||cuando.toLowerCase().includes(R.fuente.toLowerCase())?'En '+R.fuente:cuando+', en '+R.fuente}</small></figure>`}).join('')).join('')}</div></div><p class="pie-r">${R.pie}</p><button class="pau" data-pausa>${pausa?'Seguir':'Pausar'}</button>
${nota(...R.nota)}</div></section>`};
/* las opiniones corren sin parar, a unos 50 px por segundo: se lee cada una sin tocar nada */
let corre=0,antes=0;(function paso(t){const r=$('.ops-r');if(r){const n=T.resenas.lista.length,f=r.children,largo=f[n].offsetLeft-f[0].offsetLeft;if(!pausa&&antes)corre+=Math.min(t-antes,60)*(innerWidth>820?.05:.04);if(largo)corre%=largo;r.style.transform=`translate3d(${-corre}px,0,0)`}antes=t;requestAnimationFrame(paso)})(0);

/* Secciones de la portada. Cada tienda elige cuáles van y en qué orden (T.orden), y puede sumar las suyas (T.secciones). */
const grilla=()=>{const L=P.filter(p=>cat=='todo'||p.cat==cat);
 if(T.grilla=='estantes'&&cat=='todo')return T.cats.slice(1).map(c=>{const X=P.filter(p=>p.cat==c[0]);return X.length?`<div class="est-t"><h3>${c[1]}</h3>${c[2]?`<p>${c[2]}</p>`:''}</div><div class="fila">${X.map(card).join('')}</div>`:''}).join('');
 return `<div class="g">${L.map(card).join('')}</div>`};
const SEC={
sabores:()=>P[0].arma?`<section id="sabores" class="zs"><div class="w"><h2>${T.tSabores}</h2><p class="baj">${T.bSabores}</p>${nota(...T.nSabores)}<div id="gs">${sabores(P[0])+cierre(P[0])}</div></div></section>`:'',
datos:()=>T.datos?`<div class="w datos">${T.datos.map(d=>`<p><b>${d[0]}</b><span>${d[1]}</span></p>`).join('')}</div>`:'',
extra:()=>T.extra?T.extra():'',
productos:()=>`<section id="productos" style="padding-top:26px"><div class="w"><h2>${T.tProductos}</h2>${nota(...T.nProductos,'sep')}<div class="filtros">${T.cats.map(c=>`<button data-cat="${c[0]}" aria-pressed="${c[0]==cat}">${c[1]}</button>`).join('')}</div><div class="gg gr-${T.grilla||'color'}">${grilla()}</div></div></section>`,
resenas:()=>resena(),
franja:()=>T.franja?`<section class="ev" id="franja"><div class="w">${T.franja.img.map(i=>`<div class="f">${im(i,'')}</div>`).join('')}<div class="t"><h2>${T.franja.h}</h2><p>${T.franja.p}</p><a class="btn claro" href="${T.franja.url}">${T.franja.b}</a>${nota(...T.franja.nota)}</div></div></section>`:'',
preguntas:()=>`<section id="preguntas"><div class="w"><h2 style="margin-bottom:14px">Antes de comprar</h2>${T.faq.map((f,i)=>`<details ${i?'':'open'}><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join('')}</div></section>`,...T.secciones};
const home=()=>`<div class="hero ${P[0].arma?'con-caja':''} ${T.portada?'h-'+T.portada:''}" id="hero" ${pinta(P[0])}>${hero()}</div><div class="cinta"></div>
${(T.orden||['sabores','datos','extra','productos','resenas','franja','preguntas']).map(s=>SEC[s]()).join('\n')}`;

/* ---- envíos, como en Para Campeones ---- */
const E=T.envio,zona=()=>E.cps[env.cp],opcion=()=>zona().tabs[env.tab][env.op];
const envios=()=>`<div class="env"><div class="cp"><span>Entregas${/^\d/.test(zona().cp)?' para el CP':''}: <b>${zona().cp}</b> ${EJ('Ejemplo')}</span><button class="lk" data-cp>Cambiar CP</button></div>
<div class="tabs"><button data-tab="0" aria-pressed="${env.tab==0}">${ico('casa')}Envío a domicilio</button><button data-tab="1" aria-pressed="${env.tab==1}">${ico('local')}Retiro o sucursal</button></div>
${zona().tabs[env.tab].map((o,i)=>`<button class="eo" data-eo="${i}" aria-pressed="${env.op==i}"><i></i><span><b>${o.n}</b><small>${o.d}</small></span><b>${o.p?plata(o.p):o.p===0?'Gratis':'A definir'}</b></button>`).join('')}<p class="ay">${E.aclara}</p></div>`;

/* ---- ficha ---- */
/* lo que se paga por n unidades, con los descuentos que ya aplica el carrito de esa tienda */
const aPagar=(p,k,n)=>{const g=carro,e0={...env};try{carro=[{id:p.id,k,q:n,d:'',s:null,vn:p.v[k].n}];const c=cuentas();return c.sub-c.des}catch(e){return p.v[k].p*n}finally{carro=g;Object.assign(env,e0);/* hay tiendas que en cuentas() también ajustan los envíos: se recalcula con el carrito de verdad */try{cuentas()}catch(e){}}};
/* packs antes del botón: T.packs={n:[1,3,6],h:'¿Cuántas botellas?',nom:p=>['botella','botellas']}, solo si la tienda ya da ese descuento */
const packsAntes=p=>{const k=ki(p),u=p.v[k].p,m=T.packs.nom(p);return `<div class="pk"><p class="et">${T.packs.h}</p><div class="pks" role="group" aria-label="${T.packs.h}">${T.packs.n.map(n=>{const t=aPagar(p,k,n),a=u*n-t;return `<button data-pack="${n}" aria-pressed="${cant==n}"><i class="ra"></i><span class="nb"><b>${n} ${m[n>1?1:0]}</b>${n>1?`<small>${plata(t/n)} cada ${T.packs.una||'uno'}</small>`:''}</span>${a?`<em>Ahorrás ${plata(a)}</em>`:''}<span class="to"><b>${plata(t)}</b>${a?`<s>${plata(u*n)}</s>`:''}</span></button>`}).join('')}</div></div>`};
/* ---- sin stock, pero con salida: si la opción elegida no tiene stock, en lugar del botón apagado van hasta tres que sí hay. Sale solo de los datos; T.salidas=0 lo apaga, y T.salidas={id:0} o {id:['otro','otro2']} lo corrige en un producto ---- */
const raizSt=s=>(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/^[\d\s]+(?=[a-z])/,'').split(/[ ,]/)[0].replace(/[ao]s?$/,'');
const liso=t=>(t||'').trim().toLowerCase().replace(/[ao]s?(?= |$)/g,'');
const partesSt=(x,v)=>{const e=(x.op||'').split(/,| y /).map(t=>t.trim().toLowerCase());let n=(v.n||'').split(/,\s*/);if(e.length>1&&n.length<2)n=(v.n||'').split(/\s+/);
 const it=n.findIndex(t=>/^talle\s|^rn$|meses|\baños/i.test(t)),ie=e.findIndex(t=>/^talle/.test(t)),ic=e.findIndex(t=>/^color/.test(t));
 const ta=it>=0?n[it]:ie>=0?(e.length>1?n[n.length-1]:v.n):'';return {ta:ta.replace(/^talle\s*/i,'').toLowerCase().trim(),co:ic<0?'':n.length>1?n[ic]:v.n||'',n}};
const salidasSt=(p,v)=>{const r=[],yo=partesSt(p,v),usa=(o,t)=>{if(o&&r.length<3&&!r.some(q=>q.x==o.x&&q.k==o.k))r.push({...o,t})};
 const hay=x=>x.arma?[]:x.v.map((u,k)=>({x,v:u,k,q:partesSt(x,u)})).filter(o=>!o.v.no),dp=o=>Math.abs(o.v.p-v.p),mismos=hay(p).filter(o=>!yo.ta||o.q.ta==yo.ta);
 const nm=t=>t.toLowerCase().trim(),igual=o=>o.q.n.filter(t=>t&&yo.n.some(z=>nm(z)==nm(t))).length,tipo=o=>raizSt(o.x.n)==raizSt(p.n),pocas=o=>!v.p||!o.v.p||o.v.p>=v.p*.4&&o.v.p<=v.p*2.5,fija=T.salidas?.[p.id];usa(mismos.sort((a,b)=>igual(b)-igual(a)||dp(a)-dp(b))[0],yo.co||yo.ta?'El mismo modelo':/tama|medida|peso|capac|ancho/i.test(p.op||'')?'El mismo, en otro tamaño':'El mismo, en otra versión');
 const otros=P.filter(x=>x!=p&&(!fija||fija.includes(x.id))).flatMap(hay).filter(o=>fija||pocas(o)),cat=o=>!!fija||o.x.cat==p.cat,orden=(a,b)=>cat(b)-cat(a)||tipo(b)-tipo(a)||igual(b)-igual(a)||dp(a)-dp(b),uno=L=>L.filter((o,i)=>L.findIndex(z=>z.x==o.x)==i);
 if(yo.ta){const L=uno(otros.filter(o=>cat(o)&&o.q.ta==yo.ta).sort((a,b)=>tipo(b)-tipo(a)||(!!yo.co&&raizSt(b.q.co)==raizSt(yo.co))-(!!yo.co&&raizSt(a.q.co)==raizSt(yo.co))||dp(a)-dp(b)));L.slice(0,3).forEach(o=>usa(o,'Hay en tu talle'));return r}
 const mc=yo.co&&otros.filter(o=>o.q.co&&raizSt(o.q.co)==raizSt(yo.co)&&(liso(o.q.co)==liso(yo.co)||/^(negr|blanc|marr|verd|azul|roj|bord|gris|suel|chocolat|beig|natural|ros|celest|amarill|vison|camel|caramel|habano|violet|lila|naranj)/.test(raizSt(yo.co)))&&(cat(o)||o.v.p>v.p*.5&&o.v.p<v.p*1.5)&&!/accesor/i.test(o.x.cat||'')).sort(orden)[0];
 if(mc)usa(mc,liso(mc.q.co)==liso(yo.co)?'El mismo color':'Un color parecido');
 uno(otros.filter(o=>cat(o)&&o.x!=mc?.x).sort(orden)).forEach(o=>usa(o,!tipo(o)?'Otra opción':p.op&&yo.co?'Otro modelo parecido':'Otra opción parecida'));return r};
const filaSt=(p,v)=>o=>{const d=o.v.p-v.p,q=`${im(o.v.i,'')}<span><small>${o.t}</small><b>${o.x.n}</b>${o.v.n?`<i>${tn(o.v.n)}</i>`:''}</span>${o.v.p?`<span class="pq"><b>${plata(o.v.p)}</b>${v.p?`<small>${d?plata(Math.abs(d))+(d<0?' menos':' más'):'Sale lo mismo'}</small>`:''}</span>`:''}`;return o.x==p?`<button data-hay="${p.id},${o.k}">${q}</button>`:`<a href="#/p/${o.x.id}" data-pre="${o.x.id},${o.k}">${q}</a>`};
/* el sello y la foto gris, solo si esa foto es de lo que no hay: si falta un talle, la foto sigue igual */
const conSalida=(p,h)=>{const v=p.v[ki(p)];if(!v.no||p.arma||T.salidas===0||T.salidas?.[p.id]===0)return h;const S=salidasSt(p,v);if(!S.length)return h;const yo=partesSt(p,v),sello=p.v.every(u=>u.no)||(yo.ta?!!yo.co&&!p.v.some(u=>!u.no&&liso(partesSt(p,u).co)==liso(yo.co)):!p.v.some(u=>!u.no&&u.i==v.i));
 h=h.replace('<div class="fi ',`<div class="fi agot-st ${sello?'gris-st ':''}`).replace('<div class="fija"','<div class="fija nada-st"').replace('<div class="add">',()=>`<div class="hay-st"><p class="et">${yo.ta&&yo.n.length<2?`No queda en talle ${yo.ta.length<4?yo.ta.toUpperCase():yo.ta}.`:v.n&&p.v.length>1?`${tn(v.n)}: sin stock.`:'Está sin stock.'} Hoy sí hay:</p>${S.map(filaSt(p,v)).join('')}</div><div class="add">`);
 return sello?h.replace(/(<div class="gr" id="gr">)(<img[^>]*>)/,'$1$2<span class="sello-st">Sin stock</span>'):h};
document.addEventListener('click',e=>{const h=e.target.closest?.('[data-hay]'),f=e.target.closest?.('.gris-st [data-f]');if(h){const [i,k]=h.dataset.hay.split(',');sel[i]=+k;redibujar()}if(f){const p=actual();$('.gris-st').classList.toggle('otra-st',f.dataset.f!=p.v[ki(p)].i)}});
/* ?ver=cruz,1 abre ese producto con esa opción elegida */
{const [i,k]=(new URLSearchParams(location.search).get('ver')||'').split(',');if(i&&prod(i)?.v[+k])sel[i]=+k}
function ficha(p){const k=ki(p),v=p.v[k],fs=[...new Set([v.i,...p.img])],lleno=!v.no&&(!p.arma||caja(p).length==v.u),bt=lleno?'Agregar al carrito':v.no?'Sin stock':'Completá la caja';
return conSalida(p,`<div class="w"><p class="mig"><a href="#/">Inicio</a> / ${p.n}</p><div class="fi ${T.ficha?'f-'+T.ficha:''}"><div class="gal ${fs.length<2?'una':''}">${fs.length>1?`<div class="m">${fs.map((f,i)=>`<button data-f="${f}" aria-pressed="${!i}" aria-label="Foto ${i+1}">${im(f)}</button>`).join('')}</div>`:''}<div class="gr" id="gr">${im(fs[0],p.n+' '+v.n,'eager')}</div></div>
<div class="co" ${pinta(p)}>
<div class="tj lleno pre"><h1>${p.n}</h1>${T.resenas?.puntaje?`<button class="rg" data-ir="opiniones"><span aria-hidden="true">★★★★★</span> ${T.resenas.puntaje} en Google, ${T.resenas.cuantas.replace(" en Google","")}</button>`:""}${gustos(p)}<p class="precio">${v.an?`<s>${plata(v.an)}</s> `:''}${plata(v.p)}</p>${ahorro(p,v)?`<p class="aho">${ahorro(p,v)}</p>`:''}<p class="pas"><b>${plata(v.p*(1-T.transferencia/100))}</b> con transferencia</p>${EJ(T.trans||'Ejemplo con '+T.transferencia+'%')}<p class="pago">${T.pagos}</p></div>
${p.op?`<div class="tj">${ops(p,k)}</div>`:''}
${p.arma?`<div class="tj"><p class="et">Elegí los sabores ${EJ('Propuesta')}</p>${armador(p)}${sabores(p)}</div>`:''}
${E?'':`<div class="tj"><p class="et">¿Para qué día lo querés? ${EJ('Propuesta')}</p><div class="dias">${D.map((d,i)=>`<button data-dia="${i}" aria-pressed="${dia===i}">${tn(d.s)}<b>${d.n}</b></button>`).join('')}</div><p class="ay">${T.coordina}</p></div>`}
${lleno&&T.packs?packsAntes(p):''}<div class="add"><div class="cant"><button data-q="-1" aria-label="Quitar uno">−</button><span>${cant}</span><button data-q="1" aria-label="Sumar uno">+</button></div><button class="btn" data-add ${lleno?'':'disabled'}>${bt}</button></div>
${T.packs?'':`<div class="tj lleno"><h2>Llevá más y pagá menos ${EJ()}</h2><p class="su">${T.suCantidad}</p><div class="lv">${T.cantidad.map(([n,d],i,a)=>`<div class="${i==a.length-1?'mj':''}"><span>Llevando ${n}${i==a.length-1?' o más':''}</span><strong>${d}% OFF</strong><span>Total ${n} u.</span><b>${plata(v.p*n*(1-d/100))}</b><s>${plata(v.p*n)}</s><button data-lv="${n}" ${lleno?'':'disabled'} aria-label="Agregar ${n} unidades">Agregar ${n}</button></div>`).join('')}</div></div>`}
${E?`<details class="tj sale"><summary>${chip('camion')}¿Cuánto me sale el envío?</summary><div data-env>${envios()}</div></details><div class="tj dato"><b>${chip('caja')}¿Cuándo sale mi pedido?</b><p>${E.cuando}</p></div>`:''}
${nota('Qué cambia en este producto',p.nota)}${nota('Lo que decidís vos',T.decidis)}
<div class="tj lleno"><h2>Cómo es</h2><p>${p.d}</p>${p.ficha?`<dl class="fic">${p.ficha.map(f=>`<div><dt>${f[0]}</dt><dd>${f[1]}</dd></div>`).join('')}</dl>`:''}</div>
${T.enFicha?T.enFicha(p,k):''}<div class="tj dato"><b>Qué trae</b><p>${p.trae}</p></div>
<div class="dos">${T.dos.map(d=>`<div class="tj dato"><b>${d[0]}</b><p>${d[1]}</p></div>`).join('')}</div></div></div></div>
${resena()}<section${T.grilla=='limpia'?' class="gr-limpia"':''}><div class="w"><h2 style="margin-bottom:24px">${T.tMas}</h2><div class="g rel">${P.filter(x=>x!=p).slice(0,4).map(card).join('')}</div></div></section>
<div class="fija" ${pinta(p)}><b>${plata(v.p*cant)}</b><button class="btn" data-add ${lleno?'':'disabled'}>${bt}</button></div>`)}

/* ---- cuentas del carrito ---- */
const precio=b=>prod(b.id).v[b.k].p*(b.promo?1-T.sumar.off/100:1),unidades=()=>carro.reduce((a,b)=>a+b.q,0);
function cuentas(){const n=carro.reduce((a,b)=>a+(b.promo?0:b.q),0),base=carro.reduce((a,b)=>a+(b.promo?0:precio(b)*b.q),0),sub=carro.reduce((a,b)=>a+precio(b)*b.q,0),o=off(n),des=Math.round(base*o/100),en=E?opcion().p||0:0;return {o,sub,des,en,tot:sub-des+en}}
const filas=c=>`<div class="ds"><span>${E?'Subtotal (sin envío):':'Subtotal:'}</span><span>${plata(c.sub)}</span></div>${c.o?`<div class="ds"><span>Llevando más, ${c.o}% ${EJ()}</span><span>−${plata(c.des)}</span></div>`:''}<div class="ds"><span>${E?'Envío:':'Entrega:'}</span><span>${E?(c.en?plata(c.en):opcion().p===0?'Gratis':'A definir'):T.corta?T.corta(c.sub):/c[oó]digo postal/.test(T.coordina||'')?'Según tu código postal':'A coordinar'}</span></div><div class="tot"><span>${T.totn||"Total:"}</span><span id="tot">${plata(c.tot)}</span></div>`;
const detalle=b=>{const p=prod(b.id),v=p.v[b.k];const vn=b.vn??v.n;return `${vn?`<small>${vn}</small>`:''}${b.s?`<small>${resumen(b.s)}</small>`:''}${b.d?`<small>Para el ${b.d}, a confirmar</small>`:''}${b.promo?EJ('Ejemplo con '+T.sumar.off+'%'):''}`};
const resumen=s=>T.sabores.map((x,i)=>[s.filter(y=>y==i).length,x.n]).filter(x=>x[0]).map(x=>x.join(' ')).join(', ');
/* TIENDA.tope=1: el carrito no deja pasar el stock real de cada opción (productos[].v[].stock) y avisa cuántas quedan */
const queda=b=>T.tope?prod(b.id).v[b.k].stock??1/0:1/0,lleva=b=>carro.reduce((a,x)=>a+(x.id==b.id&&x.k==b.k?x.q:0),0),lleno1=b=>lleva(b)>=queda(b);
function pc(){if(T.tope){for(const b of carro)b.q-=Math.max(0,lleva(b)-queda(b));for(let i=carro.length;i--;)if(carro[i].q<1)carro.splice(i,1)}
const n=unidades();$('#n').textContent=n;$('#vn').textContent=n;$('#ver-c').hidden=!n||location.hash=='#/compra';$('#pie').hidden=!n;
const s=T.sumar,sp=s&&prod(s.id),sv=sp&&sp.v[s.k||0],ya=!sv||carro.some(b=>b.promo);
$('#li').innerHTML=n?carro.map((b,i)=>`<div class="it"><div class="f">${im(prod(b.id).v[b.k].i)}</div><div>${prod(b.id).n}${detalle(b)}<div class="cant"><button data-b="${i},-1" aria-label="Quitar uno">−</button><span>${b.q}</span><button data-b="${i},1" aria-label="Sumar uno"${lleno1(b)?' disabled style="opacity:.35"':''}>+</button></div>${lleno1(b)?`<small>${queda(b)==1?'Queda 1':'Quedan '+queda(b)} en stock</small>`:''}</div><b>${plata(precio(b)*b.q)}</b></div>`).join('')
+(ya?'':`<div class="suma" ${pinta(sp)}><p>${ico('oferta')}¡Descuento exclusivo para vos! ${EJ()}</p><div><div class="f">${im(sv.i)}</div><div><b>${sp.n}</b>${sv.n?`<small>${sv.n}</small>`:''}<p><s>${plata(sv.p)}</s> <strong>${plata(sv.p*(1-s.off/100))}</strong></p><button data-promo>Agregar al carrito</button></div></div></div>`)
+(E?envios():''):'<p style="padding:28px 0">Todavía no agregaste nada.</p>';
$('#cu').innerHTML=n?filas(cuentas()):''}
function sumar(p,k,q){if(lleno1({id:p.id,k})){$('#ver-c').click();return}q=Math.min(q,queda({id:p.id,k})-lleva({id:p.id,k}));const d=E||dia==null?'':D[dia].n,s=p.arma?[...caja(p)].sort((a,b)=>a-b):null,vn=p.v[k].n,x=carro.find(b=>b.id==p.id&&b.k==k&&b.vn==vn&&b.d==d&&!b.promo&&''+b.s==''+s);x?x.q+=q:carro.push({id:p.id,k,q,d,s,vn});if(p.arma)cajas[p.id]=[];pc();aviso(p,k,q);if(p.arma)redibujar()}
let tt;function aviso(p,k,q){const v=p.v[k];$('#cup').hidden=true;$('#av').innerHTML=`<div class="f">${im(v.i,'','eager')}</div><div>${p.n}<small>${q} x ${plata(v.p)}</small><p><b>¡Agregado al carrito!</b> <button data-ver>Ver carrito</button></p></div><button class="x" data-xa aria-label="Cerrar">×</button>`;$('#av').hidden=false;clearTimeout(tt);tt=setTimeout(()=>$('#av').hidden=true,7000)}
const abrir=()=>{$('#av').hidden=true;pc();$('#car').open||$('#car').showModal()};

/* ---- resumen antes de pagar ---- */
const compra=()=>{if(!carro.length)return `<div class="w" style="padding:60px 0"><h1>Tu carrito está vacío</h1><p style="margin:14px 0 22px">Agregá algo para ver cómo sigue la compra.</p><a class="btn" href="#/">Ver productos</a></div>`;
const c=cuentas();return `<div class="w comp"><p class="mig"><a href="#/">Seguir comprando</a></p><h1>Revisá tu pedido</h1><div class="cq"><div>
<div class="tj"><h2>Tu compra</h2>${carro.map(b=>`<div class="it"><div class="f">${im(prod(b.id).v[b.k].i)}</div><div>${b.q} x ${prod(b.id).n}${detalle(b)}</div><b>${plata(precio(b)*b.q)}</b></div>`).join('')}</div>
<div class="tj"><h2>Entrega</h2>${E?`<p><b>${opcion().n}</b><br>${(opcion().d||'').replace(/\.$/,'')}. ${/^\d/.test(zona().cp)?'CP ':''}${zona().cp.replace(/^./,c=>c.toUpperCase())}.</p>`:`<p>${T.coordina}</p>`}</div>
${T.pagos?`<div class="tj"><h2>Pago</h2><p>${T.pagos}.</p></div>`:''}</div>
<div class="tj re"><h2>Total</h2>${filas(c)}${T.resenas?.puntaje?`<p class="conf"><span class="est" aria-hidden="true">★★★★★</span> ${T.resenas.puntaje} en Google</p>`:''}<div class="fin"><b>Hasta acá llega el boceto.</b> No se compró nada. En la tienda de verdad, acá se completan los datos y ${T.cobra||'se paga con Tiendanube, como siempre'}.</div><a class="lk" href="${T.real}" target="_blank" rel="noopener">Ir a la tienda real</a></div></div></div>`};

/* ---- navegación ---- */
const actual=()=>P.find(p=>location.hash=='#/p/'+p.id);
/* ---- la barra: tienda original o renovada ---- */
let modo='nueva',hoja=null;const alturas={};
const original=()=>{const h=hoja||(actual()?'producto':'inicio');return `<div class="orig"><div class="og"><p>Así está hoy la tienda, sin cambios. Captura del ${T.capt||'26/12/2026'}.${h=='producto'?` Se muestra ${T.hoy} como ejemplo.`:''}</p><div><button data-hoja="inicio" aria-pressed="${h=='inicio'}">Portada</button><button data-hoja="producto" aria-pressed="${h=='producto'}">Un producto</button></div></div><picture><source media="(max-width:820px)" srcset="img/hoy/cel-${h}.webp"><img src="img/hoy/pc-${h}.webp" alt="${h=='inicio'?'Portada':'Página de producto'} original de ${T.nombre}"></picture></div>`};
function barra(){document.body.classList.toggle('orig-on',modo=='original');$$('[data-modo]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.modo==modo))}
function cambiar(m){if(m==modo)return;alturas[modo]=scrollY;modo=m;hoja=null;if(m=='original')$('#cup').hidden=$('#av').hidden=true;pintar();scrollTo(0,m=='original'?0:alturas.nueva||0)}
function pintar(arriba){if(location.hash=='#/mejoras'&&modo=='original')modo='nueva';if(arriba)hoja=null;$('nav').classList.remove('ab');$('#mn').setAttribute('aria-expanded',false);const p=actual();document.body.classList.toggle('ficha',!!p);$('#vista').innerHTML=modo=='original'?original():location.hash=='#/compra'?compra():p?ficha(p):otra()||home();document.title=(p?p.n+' | ':'')+'Propuesta para '+T.nombre;if(arriba)scrollTo(0,0);pc();mirar();barra()}
function redibujar(foco){const y=scrollY,ab=$('.sale')?.open;if(actual()){pintar();if(ab)$('.sale').open=true;scrollTo(0,y)}else if($('#hero')){$('#hero').innerHTML=hero();if($('#gs'))$('#gs').innerHTML=sabores(P[0])+cierre(P[0]);scrollTo(0,y)}if(foco)$(foco)?.focus({preventScroll:true})}
let ob;function mirar(){ob&&ob.disconnect();const a=$('.add'),f=$('.fija');if(!a)return;ob=new IntersectionObserver(e=>f.classList.toggle('no',e[0].isIntersecting));ob.observe(a)}
const verEnvios=()=>{pc();const z=$('[data-env]');if(z)z.innerHTML=envios()};

document.addEventListener('click',e=>{const t=e.target.closest('button,a');if(!t)return;const d=t.dataset;if(d.pre){const [i,k]=d.pre.split(',');sel[i]=+k}const p=actual(),q=p||P[0];
 if(d.op!=null){sel[q.id]=+d.op;if(q.arma)caja(q).splice(tope(q));redibujar(`[data-op="${d.op}"]`)}
 else if(d.sabor!=null){const z=prod(d.de);if(caja(z).length<tope(z)){caja(z).push(+d.sabor);redibujar(`[data-sabor="${d.sabor}"]`)}}
 else if(d.saca!=null){caja(q).splice(+d.saca,1);redibujar()}
 else if('azar' in d){const c=caja(q);let i=Math.floor(Math.random()*T.sabores.length);while(c.length<tope(q))c.push(i++%T.sabores.length);redibujar('[data-hadd],.add .btn')}
 else if('vacia' in d){cajas[q.id]=[];redibujar()}
 else if('ircaja' in d)$('#sabores').scrollIntoView();
 else if('hadd' in d)sumar(P[0],ki(P[0]),1);
 else if('add' in d){sumar(p,ki(p),cant)}
 else if(d.lv)sumar(p,ki(p),+d.lv);
 else if('promo' in d){carro.push({id:T.sumar.id,k:T.sumar.k||0,q:1,d:'',s:null,promo:1});pc()}
 else if(d.cat){cat=d.cat;const y=scrollY;pintar();scrollTo(0,y);$(`[data-cat="${cat}"]`).focus({preventScroll:true})}
 else if(d.dia){dia=dia===+d.dia?null:+d.dia;$$('[data-dia]').forEach((b,i)=>b.setAttribute('aria-pressed',i===dia))}
 else if(d.q){cant=Math.max(1,Math.min(cant+ +d.q,queda({id:p.id,k:ki(p)})));$('.add .cant span').textContent=cant;$('.fija b').textContent=plata(p.v[ki(p)].p*cant)}
 else if(d.f){$('#gr').innerHTML=im(d.f,p.n,'eager');$$('[data-f]').forEach(b=>b.setAttribute('aria-pressed',b==t))}
 else if('pausa' in d){pausa=!pausa;t.textContent=pausa?'Seguir':'Pausar'}
 else if(d.capa!=null){$$('[data-capa]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.capa==d.capa));$('#zc').innerHTML=T.capa(+d.capa)}
 else if('cp' in d){env={cp:(env.cp+1)%E.cps.length,tab:env.tab,op:0};verEnvios()}
 else if(d.tab){env.tab=+d.tab;env.op=0;verEnvios()}
 else if(d.eo){env.op=+d.eo;verEnvios()}
 else if(d.b){const [i,n]=d.b.split(',').map(Number);carro[i].q+=n;if(carro[i].q<1)carro.splice(i,1);pc()}
 else if(d.ir){e.preventDefault();const f=()=>$('#'+d.ir)?.scrollIntoView();if($('#'+d.ir))f();else{location.hash='#/';setTimeout(f,80)}}
 else if(d.modo)cambiar(d.modo);
 else if(d.hoja){hoja=d.hoja;pintar();scrollTo(0,0)}
 else if(t.id=='mn'){$('#av').hidden=true;const on=$('nav').classList.toggle('ab');t.setAttribute('aria-expanded',on)}
 else if(t.id=='ab'||t.id=='ver-c'||'ver' in d)abrir();
 else if('xa' in d)$('#av').hidden=true;
 else if(t.id=='pagar'){$('#car').close();location.hash='#/compra'}
 else if('x' in d){t.closest('dialog').close();if('mas' in d)location.hash='#/'}
 else if('xc' in d)$('#cup').hidden=true;
});
$('#car').addEventListener('click',e=>{if(e.target==$('#car'))$('#car').close()});
addEventListener('hashchange',()=>{if(location.hash.startsWith('#/')||!location.hash){cant=1;pintar(true)}});
if(T.cupon)addEventListener('scroll',()=>{if(!cupon&&modo=='nueva'&&!location.hash.slice(2)&&scrollY>innerHeight*1.6&&$('#av').hidden){cupon=true;$('#cup').hidden=false}},{passive:true});
pintar();
function cabecera(){const h=$('header'),n=$('nav'),g=h.querySelector('img');if(!g)return;h.classList.remove('hc');g.style.maxHeight=(h.querySelector('.w').clientHeight-(innerWidth<821?12:18))+'px';if(innerWidth<821||!n.lastElementChild)return;if(n.lastElementChild.getBoundingClientRect().right>g.getBoundingClientRect().left-26)h.classList.add('hc')}
cabecera();addEventListener('resize',cabecera);document.fonts&&document.fonts.ready.then(cabecera);$('header img')?.addEventListener('load',cabecera);

/* ---- efectos: el brillo que cruza el botón, el camión que arranca y el carrito que se sacude ----
   Toman el color del texto de cada botón, así salen con los colores de cada tienda. En celular van al tocar.
   Con las animaciones reducidas queda solo el brillo suave y el número del carrito. */
(()=>{if(!Element.prototype.animate)return;
const poco=matchMedia('(prefers-reduced-motion:reduce)'),BOT='.btn,[data-hadd],[data-add],[data-lv],[data-promo],[data-ver],#ver-c,.eo,.tabs button',SUMA='[data-hadd],.add [data-add],.fija [data-add]';
const anim=(e,k,o)=>{try{return e?.animate(k,{composite:'add',...o})}catch(x){}};
function brillo(b,ms=700){if(!b||b.disabled||b.querySelector(':scope>b-rillo'))return;if(getComputedStyle(b).position=='static')b.style.position='relative';
 const x=document.createElement('b-rillo'),y=document.createElement('b-luz');x.setAttribute('aria-hidden','true');x.append(y);b.append(x);
 const a=y.animate({transform:['translateX(-130%) skewX(-18deg)','translateX(330%) skewX(-18deg)']},{duration:poco.matches?ms*1.7:ms,easing:'ease-in-out'});a.onfinish=a.oncancel=()=>x.remove()}
/* el camión y el carrito arrancan, salen por la derecha y vuelven a entrar; los demás íconos saltan */
function arranca(c){const s=c?.querySelector('.ico');if(poco.matches||!s||s.getAnimations().length)return;
 if(s.matches('.ico-camion,.ico-carro')){const x=s.closest('.chip')?30:14;s.animate({transform:['none','translateX(-3px)',`translateX(${x}px)`,`translateX(${-x}px)`,'none'],opacity:[1,1,0,0,1],offset:[0,.2,.55,.56,1]},{duration:750,easing:'ease-in-out'})}
 else s.animate({transform:['none','translateY(-4px) rotate(-7deg)','none','translateY(-2px)','none']},{duration:480,easing:'ease-out'})}
const pasa=t=>{const b=t.closest(BOT);if(b)brillo(b);arranca(t.closest('.sale>summary,.tabs button,.dato')||b)};
document.addEventListener('pointerover',e=>{if(e.pointerType=='touch'||!(e.target instanceof Element))return;const c=e.target.closest(BOT+',.sale>summary,.dato');if(c&&!c.contains(e.relatedTarget))pasa(e.target)});
let toque=null;
document.addEventListener('pointerdown',e=>{if(!(e.target instanceof Element))return;const b=e.target.closest(BOT);if(e.pointerType=='touch')pasa(e.target);if(b&&!b.disabled&&!poco.matches)anim(b,{transform:['none','scale(.965)','none']},{duration:220,easing:'ease-out'})},{passive:true});
document.addEventListener('click',e=>{if(!(e.target instanceof Element))return;const b=e.target.closest('button,a');toque=b?.getBoundingClientRect();
 if(b?.matches('.eo,.tabs button')&&!poco.matches)requestAnimationFrame(()=>$$('.eo[aria-pressed=true]>i').forEach(i=>i.animate({transform:['scale(.5)','scale(1.3)','none']},{duration:320,easing:'ease-out'})))},true);
/* el carrito: cuando sube el número, la foto viaja hasta ahí y se sacude */
const seVe=e=>{if(!e||e.hidden)return false;const r=e.getBoundingClientRect();return r.width>0&&r.bottom>0&&r.top<innerHeight};
const late=()=>{anim($('#n'),{transform:['none','scale(1.45)','scale(.9)','none']},{duration:420,easing:'ease-out'});anim($('#vn'),{transform:['none','scale(1.35)','none']},{duration:380});if(poco.matches)return;
 anim($('#ab'),{transform:['none','rotate(-9deg)','rotate(8deg)','rotate(-5deg)','rotate(3deg)','none']},{duration:620,easing:'ease-out'});
 if(seVe($('#ver-c')))anim($('#ver-c'),{transform:['none','translateY(-9px)','none','translateY(-3px)','none']},{duration:560,easing:'ease-out'})};
let habia=0;
new MutationObserver(()=>{const n=+$('#n').textContent||0,sube=n>habia;habia=n;if(!sube||modo!='nueva')return;
 const h=$('header').getBoundingClientRect(),av=$('#av');if(!av.hidden&&h.bottom>0)av.style.top=Math.round(h.bottom+10)+'px';
 const fin=seVe($('#ab'))?$('#n'):$('#ver-c'),f=av.hidden?null:av.querySelector('.f img');
 if(poco.matches||$('#car').open||!f||!toque||!seVe(fin)){late();return}
 const r=fin.getBoundingClientRect(),v=document.createElement('div'),g=f.cloneNode();v.className='vuela';v.setAttribute('aria-hidden','true');v.append(g);document.body.append(v);
 const x0=toque.left+toque.width/2-28,y0=toque.top+toque.height/2-28,x1=r.left+r.width/2-28,y1=r.top+r.height/2-28;
 const a=v.animate([{transform:`translate(${x0}px,${y0}px) scale(.6)`,opacity:0},{transform:`translate(${x0}px,${y0-26}px) scale(1)`,opacity:1,offset:.22},{transform:`translate(${(x0+x1)/2}px,${Math.min(y0,y1)-14}px) scale(.85)`,opacity:1,offset:.62},{transform:`translate(${x1}px,${y1}px) scale(.25)`,opacity:.5}],{duration:680,easing:'ease-in-out'});
 a.onfinish=()=>{v.remove();late()};a.oncancel=()=>v.remove()
}).observe($('#n'),{childList:true,characterData:true,subtree:true});
/* cada tanto, el botón de comprar que está a la vista vuelve a brillar */
setInterval(()=>{if(document.hidden||poco.matches||modo!='nueva')return;if($('#car').open){brillo($('#pagar'),900);return}
 const b=$$(SUMA).find(b=>{if(b.disabled||!b.offsetWidth)return false;const r=b.getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight});if(b&&!b.matches(':hover')){brillo(b,900);arranca(b)}},5500);
})();

/* ---- el carrito en todos los botones que agregan, y el color del botón de comprar para los íconos de envío ---- */
(()=>{const AG='[data-hadd],[data-add],[data-lv],[data-promo]',DICE=/^\s*(agregar|sumar|llevar|quiero|l[oa]s? quiero|me l[oa]s? llevo|pedir est|las dos por)/i;
/* si con el ícono el texto baja de renglón, se achican los costados, después el ícono y por último la letra */
const PRO=['paddingInline','letterSpacing','fontSize'];
function entra(b){const s=b.querySelector('.ico');if(!s||!b.offsetWidth)return;const lv=b.matches('[data-lv]'),limpia=()=>{PRO.forEach(k=>b.style[k]='');s.style.cssText=''};limpia();
 const der=()=>{const r=b.getBoundingClientRect(),q=b.parentElement.getBoundingClientRect();return r.right-Math.min(innerWidth-8,q.right)};
 s.style.cssText='display:none';const d0=Math.max(0,der()),h0=b.offsetHeight,w0=b.style.whiteSpace;b.style.whiteSpace='nowrap';const h1=b.offsetHeight;b.style.whiteSpace=w0;s.style.cssText='';
 const c=getComputedStyle(b),p=Math.min(parseFloat(c.paddingLeft),parseFloat(c.paddingRight)),f=parseFloat(c.fontSize),aire=p>4?4:-1;
 /* primero se busca un solo renglón; si no hay forma, los mismos renglones que tenía sin el ícono */
 for(const h of new Set([h1,h0])){limpia();const mal=()=>b.offsetHeight>h+2||(lv&&b.scrollWidth>b.clientWidth)||der()>d0+1||s.getBoundingClientRect().left<b.getBoundingClientRect().left+aire;
  if(!mal())return;
  for(let q=p-3;q>=8&&mal();q-=3)b.style.paddingInline=q+'px';
  if(mal())s.style.cssText='width:1.1em;height:1.1em;margin-right:.3em';
  if(mal()&&parseFloat(c.letterSpacing)>.3)b.style.letterSpacing='.01em';
  for(let q=f-.5;q>=Math.max(lv?12:12.5,f*.78)&&mal();q-=.5)b.style.fontSize=q+'px';
  if(!mal())return}
 if(lv){limpia();s.style.cssText='display:block;margin:0 auto 2px'}}
const conIcono=()=>$$('button:has(>.ico-carro),.tabs button');
function carros(){for(const b of $$('button.btn,button[data-hadd],button[data-add],button[data-lv],button[data-promo]')){
  if(b.querySelector('.ico-carro')||/sin stock/i.test(b.textContent)||!(b.matches(AG)||DICE.test(b.textContent)))continue;b.insertAdjacentHTML('afterbegin',ico('carro'));entra(b)}
 $$('.tabs button:not([data-ok])').forEach(b=>{if(b.offsetWidth){b.dataset.ok='';entra(b)}});
 for(const c of [$('#ab'),$('#ver-c')])if(c&&!c.querySelector('.ico'))c.insertAdjacentHTML('afterbegin',ico('carro'));
 const b=$$('.add .btn,.fija .btn').find(x=>x.offsetWidth)||$('#hero .btn')||$('.btn');if(!b||b.matches(':hover'))return;
 const s=getComputedStyle(b),f=s.backgroundColor,g=/, 0\)$|transparent/.test(f)&&/gradient/.test(s.backgroundImage)&&!/url/.test(s.backgroundImage)?s.backgroundImage:'',z=document.documentElement.style;
 if(g||!/, 0\)$|transparent/.test(f)){
  /* si ese color casi no se distingue del fondo de la ficha, se dan vuelta */
  const luz=c=>{const [r,v,a]=(c.match(/rgba?\([^)]*\)/)?.[0].match(/[\d.]+/g)||[255,255,255]).map(x=>(x/=255)<=.03928?x/12.92:((x+.055)/1.055)**2.4);return .2126*r+.7152*v+.0722*a};
  let e=$('.sale'),c='';for(;e&&!c;e=e.parentElement){const x=getComputedStyle(e).backgroundColor;if(!/, 0\)$|transparent/.test(x))c=x}
  const x=luz(g||f),y=luz(c||'rgb(255,255,255)'),igual=(Math.max(x,y)+.05)/(Math.min(x,y)+.05)<1.5;
  z.setProperty('--ico-f',igual?s.color:g||f);z.setProperty('--ico-t',igual?(g?g.match(/rgba?\([^)]*\)/)[0]:f):s.color)}else{z.removeProperty('--ico-f');z.removeProperty('--ico-t')}}
carros();const otra=()=>conIcono().forEach(entra);document.fonts?.ready.then(otra);let an=innerWidth;addEventListener('resize',()=>{if(innerWidth!=an){an=innerWidth;otra()}});new MutationObserver(l=>{if(l.some(m=>[...m.addedNodes].some(n=>n.nodeName!='B-RILLO'&&n.nodeName!='B-LUZ')))carros()}).observe(document.body,{childList:true,subtree:true});
})();

/* ---- cinta que gira arriba de todo con lo que ofrece la tienda. Se prende tienda por tienda con T.gira=[['camion','Envío gratis desde $200.000'],...], solo con datos reales; sin T.gira no aparece. Lleva a donde están las condiciones: T.giraA, la página Cómo comprar o las preguntas ---- */
(()=>{if(!T.gira?.length)return;
const a=document.createElement('a'),una=T.gira.map(([i,t])=>`<span>${ico(i)}${t}</span>`).join(''),quieta=matchMedia('(prefers-reduced-motion:reduce)');
a.className='anuncios';a.href=T.giraA||(document.querySelector('nav [href="#/comprar"]')?'#/comprar':'#/');if(a.getAttribute('href')=='#/')a.dataset.ir='preguntas';a.setAttribute('aria-label',T.gira.map(x=>x[1]).join('. ')+'. Ver las condiciones');$('header').before(a);
let reloj,k=0;
/* la tira se repite hasta pasar el ancho de la pantalla, y va dos veces para que no se note el salto */
const armar=()=>{clearInterval(reloj);
 /* en el celular, la cinta ocupa el aire que le sobra a la barra de la propuesta: la portada no baja */
 const z=document.body.style;z.removeProperty('--barra');if(innerWidth<=820){z.setProperty('--barra','0px');z.setProperty('--barra',Math.ceil($('.aviso').getBoundingClientRect().height)+'px')}
 a.classList.toggle('quieta',quieta.matches);a.innerHTML=`<div aria-hidden="true"><p>${una}</p></div>`;const d=a.firstChild;
 if(quieta.matches){const s=[...d.querySelectorAll('span')],ver=()=>s.forEach((x,i)=>x.hidden=i!=k%s.length);ver();reloj=setInterval(()=>{k++;ver()},4000);return}
 const w=d.firstChild.offsetWidth,n=Math.max(1,Math.ceil(innerWidth/w));d.innerHTML=`<p>${una.repeat(n)}</p>`.repeat(2);d.style.animationDuration=w*n/(innerWidth>820?50:40)+'s'};
armar();document.fonts?.ready.then(armar);quieta.addEventListener('change',armar);let an=innerWidth;addEventListener('resize',()=>{if(innerWidth!=an){an=innerWidth;armar()}});
})();

/* ---- ícono de la pestaña: la inicial de la tienda sobre el color de su botón de comprar ---- */
(()=>{
 if($('link[rel~="icon"]'))return;
 const letra=(document.title.replace(/^Propuesta para /,'').match(/[\p{L}\p{N}]/u)||['T'])[0].toUpperCase(),c=document.createElement('canvas'),x=c.getContext('2d');
 c.width=c.height=64;
 x.fillStyle='#14181a';x.fillStyle=getComputedStyle(document.documentElement).getPropertyValue('--caja').trim();
 x.beginPath();x.roundRect?x.roundRect(0,0,64,64,14):x.rect(0,0,64,64);x.fill();
 const [r,g,b]=x.getImageData(32,32,1,1).data;
 x.fillStyle=r*.299+g*.587+b*.114>165?'#14181a':'#fff';x.font='700 42px system-ui,Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(letra,32,35);
 const l=document.createElement('link');l.rel='icon';l.type='image/png';l.href=c.toDataURL('image/png');document.head.append(l);
})();

/* ---- el importe dentro del botón de comprar de la ficha. Sale solo; no aparece si el botón no agrega (consultar, sin stock), si no hay precio o si la tienda ya lo escribe. T.importe=0 lo apaga ---- */
(()=>{const DICE=/^\s*(agregar|sumar|llevar|quiero|l[oa]s? quiero|me l[oa]s? llevo)/i;let ocupado=false;
const saca=s=>s&&s.parentNode.removeChild(s);
function importe(){if(ocupado)return;const p=actual(),b=$('.add [data-add]');if(!p||!b||modo!='nueva')return;ocupado=true;
 const k=ki(p),v=p.v[k],s0=b.querySelector(':scope>.imp'),txt=[...b.childNodes].filter(n=>n!=s0).map(n=>n.textContent).join('');
 if(b.disabled||!v.p||T.importe===0||!DICE.test(txt)||/\$/.test(txt))saca(s0);
 else{const t=plata(aPagar(p,k,Math.min(cant,T.tope?T.tope(p):cant)));let s=s0;if(!s){s=document.createElement('span');s.className='imp'}
  if(s.textContent!=t||s!=b.lastElementChild){s.textContent=t;b.append(s);b.classList.remove('imp2');s.style.display='none';const h=b.offsetHeight;s.style.display='';const cabe=()=>b.offsetHeight<=h+3&&b.scrollWidth<=b.clientWidth+1;b.classList.remove('impc');
   /* si no entra al lado, primero queda solo "Agregar"; si tampoco, el importe va abajo */
   if(!cabe()){const n=[...b.childNodes].find(n=>n.nodeType==3&&/^\s*agregar al carrito\s*$/i.test(n.data));if(n){const i=document.createElement('i');i.className='ac';const r=n.splitText(n.data.search(/\sal carrito/i));r.replaceWith(i);i.append(r)}
    if(b.querySelector('.ac'))b.classList.add('impc');if(!cabe()){b.classList.remove('impc');b.classList.add('imp2')}}}
  const f=$('.fija b');if(f&&f.textContent==plata(v.p*cant)&&f.textContent!=t)f.textContent=t}
 $$('[data-pack]').forEach(x=>x.setAttribute('aria-pressed',+x.dataset.pack==cant));
 ocupado=false}
document.addEventListener('click',e=>{const t=e.target.closest?.('[data-pack]');if(t&&T.packs){cant=+t.dataset.pack;$('.add .cant span').textContent=cant;$('.fija b').textContent=plata(aPagar(actual(),ki(actual()),cant))}importe()});
new MutationObserver(l=>{if(l.some(m=>m.type!='childList'||[...m.addedNodes,...m.removedNodes].some(n=>!/^B-/.test(n.nodeName)&&!n.classList?.contains('imp'))))importe()}).observe($('#vista'),{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['disabled']});
let an=innerWidth;addEventListener('resize',()=>{if(innerWidth!=an){an=innerWidth;saca($('.add .imp'));importe()}});document.fonts?.ready.then(()=>{saca($('.add .imp'));importe()});importe()})();
/* menú del celular: si los links quedan del mismo color que el panel (tiendas de encabezado oscuro), el panel toma el color del encabezado */
document.addEventListener('click',e=>{if(!e.target.closest?.('#mn'))return;const n=document.querySelector('header nav.ab'),a=n&&[...n.querySelectorAll('a')].find(x=>x.offsetHeight);if(!a)return;
 const num=c=>(c.match(/[\d.]+/g)||[]).map(Number),lz=c=>{const m=num(c).slice(0,3).map(v=>(v/=255)<=.03928?v/12.92:((v+.055)/1.055)**2.4);return .2126*m[0]+.7152*m[1]+.0722*m[2]},ct=(x,y)=>(Math.max(x,y)+.05)/(Math.min(x,y)+.05),
 fo=x=>{for(;x;x=x.parentElement){const c=getComputedStyle(x).backgroundColor,m=num(c);if(m.length==3||m[3]>.9)return c}return 'rgb(255,255,255)'},t=lz(getComputedStyle(a).color);
 if(ct(t,lz(fo(n)))>=3)return;let f=fo(document.querySelector('header .w')||n.parentElement);if(ct(t,lz(f))<3)f=t>.4?'#151515':'#fff';
 document.head.insertAdjacentHTML('beforeend',`<style>header nav.ab{background:${f}!important;border-color:${t>.4?'#ffffff30':'#00000020'}!important}</style>`)});
