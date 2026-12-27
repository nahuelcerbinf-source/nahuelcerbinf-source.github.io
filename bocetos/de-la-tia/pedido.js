/* Sin precios publicados: se arma un pedido de presupuesto con las medidas, para mandar por WhatsApp (sin número en el boceto) */
const nM=n=>n+(n==1?' mueble':' muebles');
const linea=b=>{const p=prod(b.id),v=p.v[b.k];return `${b.q} x ${p.n}${v.w?`, ${v.w} x ${v.pr||'?'} x ${v.h} cm (ancho, fondo, alto)`:', a medida'}`};
const mensaje=()=>['Hola, quiero un presupuesto:',...carro.map(linea),`Mi pared mide ${pared} cm de ancho.`,...carro.some(b=>prod(b.id).v[b.k].w>pared)?['Lo que no entra, lo necesito a medida de mi pared.']:[]].join('\n');
const lineas=c=>carro.map((b,i)=>`<div class="it"><div class="f">${im(prod(b.id).img[0])}</div><div>${c?'':b.q+' x '}${prod(b.id).n}<small>${medidas(prod(b.id).v[b.k])}</small>${c?`<div class="cant"><button data-b="${i},-1" aria-label="Quitar uno">−</button><span>${b.q}</span><button data-b="${i},1" aria-label="Sumar uno">+</button></div>`:''}</div></div>`).join('');
pc=function(){const n=unidades();$('#n').textContent=n;$('#vn').textContent=n;$('#ver-c').hidden=!n||location.hash=='#/compra';$('#pie').hidden=!n;$('#pagar').textContent='Armar el mensaje de WhatsApp';
$('#li').innerHTML=n?lineas(1):'<p style="padding:28px 0">Todavía no sumaste muebles.</p>';
$('#cu').innerHTML=n?`<div class="ds"><span>Tu pared: ${pared} cm</span></div><div class="ds"><span>Precio:</span><span>Tu precio acá</span></div><div class="tot"><span>Total:</span><span id="tot">${nM(n)}</span></div>`:''};
let tav;aviso=function(p,k,q){$('#av').innerHTML=`<div class="f">${im(p.img[0],'','eager')}</div><div>${p.n}<small>${medidas(p.v[k])}</small><p><b>Sumado al pedido</b> <button data-ver>Ver pedido</button></p></div><button class="x" data-xa aria-label="Cerrar">×</button>`;$('#av').hidden=false;clearTimeout(tav);tav=setTimeout(()=>$('#av').hidden=true,5000)};
ficha=function(p){const k=ki(p),v=p.v[k],fs=p.img;
return `<div class="w"><p class="mig"><a href="#/">Inicio</a> / ${p.n}</p><div class="fi f-clara f-tia"><div class="gal ${fs.length<2?'una':''}">${fs.length>1?`<div class="m">${fs.map((f,i)=>`<button data-f="${f}" aria-pressed="${!i}" aria-label="Foto ${i+1}">${im(f)}</button>`).join('')}</div>`:''}<div class="gr" id="gr">${im(fs[0],p.n,'eager')}</div></div>
<div class="co"><div class="etq"><h1>${p.n}</h1><p class="med">${medidas(v)}</p>${ops(p,k)}<p class="precio">Tu precio acá</p><p class="ay">El precio lo pasan ellos por WhatsApp. Seña del 50% y el resto contra entrega.</p><div class="add"><div class="cant"><button data-q="-1" aria-label="Quitar uno">−</button><span>${cant}</span><button data-q="1" aria-label="Sumar uno">+</button></div><button class="btn" data-add>Pedir presupuesto</button></div></div>
<p class="d">${p.d} ${p.trae}</p><dl class="fic">${p.ficha.map(f=>`<div><dt>${f[0]}</dt><dd>${f[1]}</dd></div>`).join('')}</dl>
${nota('Qué cambia en este producto',p.nota)}${nota('Lo que decidís vos',T.decidis)}</div></div></div>
<section class="enpared"><div class="w"><h2>Probalo en tu pared</h2>${taller(p,v)}</div></section>
<section><div class="w"><h2 style="margin-bottom:24px">${T.tMas}</h2><div class="gg gr-limpia"><div class="g">${[...P.filter(x=>x!=p&&x.cat==p.cat),...P.filter(x=>x.cat!=p.cat)].slice(0,4).map(card).join('')}</div></div></div></section>
<div class="fija"><b hidden></b><span>Tu precio acá</span><button class="btn" data-add>Pedir presupuesto</button></div>`};
const pedidoHtml=()=>{if(!carro.length)return `<div class="w" style="padding:60px 0"><h1>Tu pedido está vacío</h1><p style="margin:14px 0 22px">Sumá un mueble para armar la consulta.</p><a class="btn" href="#/">Ver los muebles</a></div>`;
const t=mensaje();return `<div class="w comp"><p class="mig"><a href="#/">Seguir mirando</a></p><h1>Revisá tu pedido</h1><div class="cq"><div><div class="tj"><h2>Tus muebles</h2>${lineas()}<p class="tot"><span id="tot">${nM(unidades())}</span></p><p>Tu precio acá</p></div></div>
<div class="tj re"><h2>Así le llega al taller</h2><p class="burbuja">${t.replace(/\n/g,'<br>')}</p><a class="btn wa" href="https://wa.me/?text=${encodeURIComponent(t)}" target="_blank" rel="noopener">Consultar por WhatsApp</a><div class="fin"><b>Hasta acá llega el boceto.</b> No se compró nada. En este boceto el botón no lleva el número del taller; en tu tienda abre tu WhatsApp con el pedido escrito.</div><a class="lk" href="${T.real}" target="_blank" rel="noopener">Ir a la tienda real</a></div></div></div>`};
const pintarBase=pintar;
pintar=function(arriba){pintarBase(arriba);if(location.hash=='#/compra'&&modo!='original')$('#vista').innerHTML=pedidoHtml()};
/* la cinta: cambia la pared sin volver a pintar la pantalla, para que la barra no se suelte */
function medir(n){pared=Math.min(400,Math.max(60,n));document.querySelectorAll('.obra').forEach(o=>{const p=prod(o.dataset.obra),v=p.v[+o.dataset.k];o.querySelector('.pl').innerHTML=escena(p,v);o.querySelector('.vd').innerHTML=veredicto(v);o.querySelector('output').textContent=pared+' cm';o.querySelector('input').value=pared})}
document.addEventListener('input',e=>{if(e.target.matches('.regla input'))medir(+e.target.value)});
document.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;const d=t.dataset;
if(t.matches('#hero [data-hadd]')){e.stopPropagation();const p=prod(elegido);sumar(p,ki(p),1)}
else if(d.pared){e.preventDefault();medir(pared+ +d.pared)}
else if(d.mu){elegido=d.mu;const x=t.parentNode.scrollLeft,y=t.parentNode.scrollTop;$('#hero').innerHTML=hero();$('.tira').scrollLeft=x;$('.tira').scrollTop=y;$(`[data-mu="${d.mu}"]`).focus({preventScroll:true})}},true);
pintar();
/* las tarjetas de la base traen $0: se cambia por el aviso */
const sinCero=()=>document.querySelectorAll('.pr').forEach(e=>{if(e.textContent!='Tu precio acá')e.textContent='Tu precio acá'});
new MutationObserver(sinCero).observe(document.body,{childList:true,subtree:true});sinCero();
