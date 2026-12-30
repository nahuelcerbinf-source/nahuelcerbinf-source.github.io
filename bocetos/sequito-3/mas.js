/* Prueba de ficha: título corto, tres datos a la vista, 1, 3 o 6 antes del botón y el importe adentro. Solo cambia esta demo. */
(()=>{
/* todo sale de las descripciones de la tienda */
const DATOS={
 pea:['Pasa de azul a violeta cuando le sumás tónica','Lleva enebro, jengibre, romero y cítricos','Sin azúcar agregada'],
 clasico:['Seco, herbal y cítrico','Lleva enebro, jengibre, romero y cítricos','Sin azúcar agregada'],
 rubi:['Frutal y especiado, sin azúcar agregada','Doce horas de infusión con moras','Lleva pimienta de Jamaica y cascarilla de cacao'],
 givre:['Brilla en la copa, con partículas aptas para consumo','Nueve colores: elegís el tuyo por mensaje después de comprar','Sin azúcar agregada'],
 peagivre:['Cambia de color cuando le sumás tónica','Tiene un brillo plateado apto para consumo','Lleva enebro, jengibre, romero y cítricos']};
const PACKS=[1,3,6],suma=(p,n)=>{const b=p.v[ki(p)].p*n;return p.cat=='botellas'&&n>=6?b-Math.round(b*.1):b};
T.sinlv=1;
const boton=(p,n)=>`<span class="q">Agregar${n>1?' '+n:''}<i> al carrito</i></span><span class="imp">${plata(suma(p,n))}</span>`;
const tarjetas=p=>{const u=p.v[ki(p)].p;return PACKS.map(n=>{const t=suma(p,n),a=u*n-t;return `<button data-pack="${n}" aria-pressed="${cant==n}"><i class="ra"></i><span class="nb"><b>${n} ${n>1?'botellas':'botella'}</b><small>${n>1?plata(t/n)+' cada una':'Para probarlo'}</small></span>${a?`<em>Ahorrás ${plata(a)}</em>`:''}<span class="to"><b>${plata(t)}</b>${a?`<s>${plata(u*n)}</s>`:''}</span></button>`}).join('')};
const base=ficha;
ficha=p=>{const d=document.createElement('div');d.innerHTML=base(p);const q=s=>d.querySelector(s),bot=p.cat=='botellas';
 q('.fi').classList.add('nueva');
 q('.pre .pas')?.remove();q('.pre .ej')?.remove();q('.pre .pago')?.remove();q('.co>.tj:has(.lv)')?.remove();
 if(bot){const g=p.ficha.find(f=>f[0]=='Graduación');
  q('.pre h1').textContent=T.corto[p.id];
  q('.pre h1').insertAdjacentHTML('afterend',`<p class="etq"><span>${p.corta}</span><span>${g[1]}</span></p>`);
  q('.pre').insertAdjacentHTML('beforeend',`<ul class="tres">${DATOS[p.id].map(x=>`<li>${x}</li>`).join('')}</ul>`);
  if(p.v.length>1)d.querySelectorAll('.co .ops button').forEach((b,i)=>b.innerHTML=`<b>${p.v[i].t}</b><small>${plata(p.v[i].p)}</small>`);
  q('.co .add').insertAdjacentHTML('beforebegin',`<div class="pk"><p class="et">¿Cuántas botellas?</p><div class="pks" role="group" aria-label="Cuántas botellas">${tarjetas(p)}</div></div>`)}
 q('.add .btn').innerHTML=boton(p,cant);q('.fija .btn').innerHTML=boton(p,cant);q('.fija b').textContent=bot?T.corto[p.id]:p.n;
 q('.add').insertAdjacentHTML('afterend',`<ul class="bajo"><li>${ico('camion')}<span>Envíos a todo el país. El costo se confirma antes de pagar.</span></li><li>${ico('tarjeta')}<span>Tarjeta de crédito, débito o transferencia, con Pago Nube.</span></li></ul>`);
 return d.innerHTML};
/* al elegir cuántas, cambian juntos la tarjeta, el número y el importe del botón */
function alDia(){const p=actual();if(!p||!$('.add'))return;$('.add .cant span').textContent=cant;$$('[data-pack]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.pack==cant));
 for(const b of $$('.add .btn,.fija .btn')){b.querySelector('.q').outerHTML=boton(p,cant).split('<span class="imp">')[0];b.querySelector('.imp').textContent=plata(suma(p,cant))}
 $('.fija>b').textContent=p.cat=='botellas'?T.corto[p.id]:p.n}
document.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;if(t.dataset.pack){cant=+t.dataset.pack;alDia()}else if(t.dataset.q)alDia()});
/* el carrito sugiere la rueda de botánicos a su precio de siempre: la tienda no tiene descuento en ella */
T.sumar.off=0;const pc0=pc;pc=()=>{pc0();const c=$('#li .suma');if(c){c.querySelector('p').textContent='Para preparar el trago';c.querySelector('s').hidden=true}$$('#li .ej').forEach(e=>{if(/ 0%/.test(e.textContent))e.hidden=true})};
pintar()})();
