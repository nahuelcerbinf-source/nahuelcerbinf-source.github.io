/* Sin precios publicados: el carrito suma botellas y termina en una consulta por WhatsApp con el detalle escrito */
const TP='<span class="tu">Tu precio acá</span>';
const nBot=n=>n+(n==1?' botella':' botellas');
const cajasTxt=n=>{const r=n%4;return r?`Con ${4-r} más ${n>4?'completás otra':'completás la'} caja de 4`:`Son ${n/4} ${n==4?'caja':'cajas'} de 4`};
const mensaje=()=>['Hola, quiero consultar el precio de este pedido:',...carro.map(b=>`${b.q} x ${prod(b.id).n}`),`Total: ${nBot(unidades())}`].join('\n');
const lineas=c=>carro.map((b,i)=>`<div class="it"><div class="f">${im(prod(b.id).v[0].i)}</div><div>${c?'':b.q+' x '}${prod(b.id).n}${c?`<div class="cant"><button data-b="${i},-1" aria-label="Quitar uno">−</button><span>${b.q}</span><button data-b="${i},1" aria-label="Sumar uno">+</button></div>`:''}</div></div>`).join('');
pc=function(){const n=unidades();$('#n').textContent=n;$('#vn').textContent=n;$('#ver-c').hidden=!n||location.hash=='#/compra';$('#pie').hidden=!n;$('#pagar').textContent='Consultar por WhatsApp';
$('#li').innerHTML=n?lineas(1):'<p style="padding:28px 0">Todavía no sumaste botellas.</p>';
$('#cu').innerHTML=n?`<div class="ds"><span>${cajasTxt(n)}</span></div><div class="ds"><span>Precio:</span>${TP}</div><div class="tot"><span>Total:</span><span id="tot">${nBot(n)}</span></div>`:''};
let tav;aviso=function(p,k,q,caja){$('#av').innerHTML=`<div class="f">${im(p.v[k].i,'','eager')}</div><div>${caja?'Tu caja de 4':p.n}<small>${caja?'4 botellas':nBot(q)}</small><p><b>¡Sumado al pedido!</b> <button data-ver>Ver pedido</button></p></div><button class="x" data-xa aria-label="Cerrar">×</button>`;$('#av').hidden=false;clearTimeout(tav);tav=setTimeout(()=>$('#av').hidden=true,5000)};
ficha=function(p){const fs=p.img,bt='Sumar al pedido';
return `<div class="w"><p class="mig"><a href="#/">Inicio</a> / ${p.n}</p><div class="fi f-niven"><div class="gal">${fs.length>1?`<div class="m">${fs.map((f,i)=>`<button data-f="${f}" aria-pressed="${!i}" aria-label="Foto ${i+1}">${im(f)}</button>`).join('')}</div>`:''}<div class="gr" id="gr">${im(fs[0],p.n,'eager')}</div></div>
<div class="co" ${pinta(p)}><h1>${p.n}</h1><button class="rg" data-ir="opiniones"><span aria-hidden="true">★★★★★</span> ${T.resenas.puntaje} en Google, ${T.resenas.cuantas.replace(' en Google','')}</button>
<p class="d">${p.d}</p><dl class="fic">${p.ficha.map(f=>`<div><dt>${f[0]}</dt><dd>${f[1]}</dd></div>`).join('')}</dl>
<p class="precio">Tu precio acá</p><p class="ay">La bodega pasa el precio por WhatsApp. Viene en cajas de 4.</p>
<div class="add"><div class="cant"><button data-q="-1" aria-label="Quitar uno">−</button><span>${cant}</span><button data-q="1" aria-label="Sumar uno">+</button></div><button class="btn" data-add>${bt}</button></div>
${nota('Qué cambia en este producto',p.nota)}${nota('Lo que decidís vos',T.decidis)}</div></div></div>
${resena()}<section><div class="w"><h2 style="margin-bottom:24px">${T.tMas}</h2><div class="g rel">${[...P.filter(x=>x!=p&&x.cat==p.cat),...P.filter(x=>x.cat!=p.cat)].slice(0,4).map(card).join('')}</div></div></section>
<div class="fija" ${pinta(p)}><b hidden></b><span>Tu precio acá</span><button class="btn" data-add>${bt}</button></div>`};
const pedidoHtml=()=>{if(!carro.length)return `<div class="w" style="padding:60px 0"><h1>Tu pedido está vacío</h1><p style="margin:14px 0 22px">Sumá botellas para armar la consulta.</p><a class="btn" href="#/">Ver los vinos</a></div>`;
const t=mensaje();return `<div class="w comp"><p class="mig"><a href="#/">Seguir mirando</a></p><h1>Revisá tu pedido</h1><div class="cq"><div><div class="tj"><h2>Tus botellas</h2>${lineas()}<p class="tot"><span id="tot">${nBot(unidades())}</span></p><p>${cajasTxt(unidades())}. ${TP}</p></div></div>
<div class="tj re"><h2>Así le llega a la bodega</h2><p class="burbuja">${t.replace(/\n/g,'<br>')}</p><a class="btn wa" href="https://wa.me/?text=${encodeURIComponent(t)}" target="_blank" rel="noopener">Consultar por WhatsApp</a><div class="fin"><b>Hasta acá llega el boceto.</b> No se compró nada. En este boceto el botón no lleva el número de la bodega; en tu tienda abre tu WhatsApp con el pedido escrito.</div><a class="lk" href="${T.real}" target="_blank" rel="noopener">Ir a la tienda real</a></div></div></div>`};
const pintarBase=pintar;
pintar=function(arriba){pintarBase(arriba);if(location.hash=='#/compra'&&modo!='original')$('#vista').innerHTML=pedidoHtml()};
/* la caja de la portada */
const entraCaja=()=>{huecos.forEach(id=>{const x=carro.find(b=>b.id==id);x?x.q++:carro.push({id,k:0,q:1,d:'',s:null})});pc();aviso(botella(huecos[0]),0,4,1)};
document.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;const d=t.dataset,pinta_=f=>{$('#hero').innerHTML=hero();$(f)?.focus({preventScroll:true});cae=0};
if(t.matches('#hero [data-hadd]')){e.stopPropagation();entraCaja()}
else if(d.con!=null){conSel=+d.con;huecos=T.con[conSel][2].slice(0,4);cae=1;pinta_(`[data-con="${conSel}"]`)}
else if(d.hueco!=null){const i=+d.hueco,L=T.con[conSel][2];let j=L.indexOf(huecos[i]);do j=(j+1)%L.length;while(huecos.includes(L[j]));huecos[i]=L[j];cae=0;pinta_(`[data-hueco="${i}"]`)}},true);
pintar();
/* las tarjetas de la base traen $0: se cambia por el aviso */
const sinCero=()=>document.querySelectorAll('.pr').forEach(e=>{if(e.textContent!='Tu precio acá')e.textContent='Tu precio acá'});
new MutationObserver(sinCero).observe(document.body,{childList:true,subtree:true});sinCero();
