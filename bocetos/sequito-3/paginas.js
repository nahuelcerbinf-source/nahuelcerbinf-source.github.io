TIENDA.paginas={
historia:{img:'banner',col:'#19142e',ac:'#cbb8ff',h1:'Nació en un asado',p:'Sin plan de negocios ni destilería a la vista: amigos que querían combinar lo que sabían hacer con los buenos momentos.',cta:['Ver los gin','#/'],nota:['Tu historia merece una página','Hoy está en un párrafo al final de la portada y el enlace de quiénes somos lleva a Instagram.'],
 bloques:[
 {h:'Curiosidad científica',img:'pea',p:['Con el tiempo la idea creció. La curiosidad científica, las ganas de crear y de sorprender dieron forma a Séquito Gin.','Se destila de manera artesanal en Esperanza, Santa Fe.']},
 {frase:'Sin azúcares agregados.'},
 {h:'Los botánicos de base',img:'rueda',inv:1,p:['Enebro, jengibre, romero, clavo de olor y pieles de naranja y limón.','El Rubí va por otro camino: mora, pimienta de Jamaica y cascarilla de cacao.']},
 {h:'Los gin',lista:[['Clásico','London Dry herbal y cítrico. $20.000.'],['Pea Flower','Cambia de color con la tónica. $25.000.'],['Rubí','Frutal, con mora. $25.000.'],['Givré','Con brillo, en nueve colores. $22.000.']]}]},
regalos:{img:'combo',col:'#2b1d52',ac:'#d9ccff',h1:'Para regalar',p:'La bolsa con botella y copa, el mini box de tres o una caja de seis.',cta:['Ver el combo','#/p/combo'],nota:['Fin de año y cumpleaños','Los regalos estaban mezclados en la lista, sin una página que los junte.'],
 bloques:[
 {h:'Combo gin y copa',img:'clasico2',p:['Botella de 750 ml a elección, copa de 490 ml con el logo y bolsa con manija. $35.000.']},
 {h:'Mini box de tres',img:'mini',inv:1,p:['Tres botellas de 100 ml a elección en una caja blanca con manija. $20.000.']},
 {h:'Y además',lista:[['Caja de 6','De un gin o surtida, desde $108.000.'],['Copa con logo','$7.000.'],['Rueda de botánicos','$6.000.']]}]},
envios:{img:'mini2',col:'#19142e',ac:'#cbb8ff',h1:'Envíos y pagos',p:'Envíos a todo el país desde Esperanza.',cta:['Elegir un gin','#/'],nota:['Antes del último paso','El envío y los pagos se descubrían recién al comprar.'],
 bloques:[
 {h:'Envíos',lista:[['A todo el país','El costo y el plazo se confirman antes de pagar.'],['Destilería','Zeballos 446, Esperanza.']]},
 {h:'Cómo se paga',lista:[['Pago Nube','Tarjeta de crédito, débito o transferencia.'],['Cuotas','Con tarjeta, con interés, como hoy en la tienda.'],['Por cantidad','10% comprando 6 o más.']]},
 {frase:'Venta solo a mayores de 18 años.'}]}};
TIENDA.mejoras={intro:'Usé tus fotos, tus productos y tus precios de hoy. Esto es lo que cambia para que tu gin se entienda y se compre sin escribirte primero.',puntos:[
['El color se ve','La portada es una frase sobre blanco y una foto de picos de botellas, sin precio.','La persona suma tónica y ve cambiar la copa, con la botella y el botón al lado.','Lo que te distingue se entiende en segundos.','#/'],
['Cada gin, en su copa','Para comparar hay que entrar a cada ficha.','Cambiando de gin cambian la copa, la botella y los botánicos.','Elegir es más fácil y se animan a probar otro.','#/'],
['Los colores del Givré','Nueve colores nombrados dentro del texto.','Cada uno se ve en la copa.','Nadie elige un color a ciegas.','#/'],
['El 10% por seis','Un cartel chico sobre la foto.','Se calcula solo en el carrito.','Invita a llevar la caja.','#/p/pea'],
['El logo','Muy chico, casi no se leía.','Grande y nítido arriba.','La marca queda en la memoria.','#/'],
['Regalos y eventos','Cajas, combo y Bag in Box mezclados en la lista.','Tienen su página y su lugar en la portada.','Cada compra puede ser más grande.','#/regalos'],
['Para completar','El envío no muestra costo y el mini box no deja elegir las variedades.','Lo dejé avisado donde corresponde.','Con esos datos se compra sin preguntar.','#/envios']]};
/* el 10% es por botella y por gin, como lo anuncia la tienda */
addEventListener('DOMContentLoaded',()=>{
 cuentas=()=>{const q={};carro.forEach(b=>{if(!b.promo&&prod(b.id).cat=='botellas')q[b.id]=(q[b.id]||0)+b.q});const sub=carro.reduce((a,b)=>a+precio(b)*b.q,0),des=Math.round(carro.reduce((a,b)=>a+(!b.promo&&q[b.id]>=6?precio(b)*b.q*.1:0),0)),en=E?opcion().p||0:0;return {o:des?10:0,sub,des,en,tot:sub-des+en}};
 const f=document.querySelector('footer .w');if(f)f.insertAdjacentHTML('beforeend','<p class="f18"><b>Venta solo a mayores de 18 años.</b> Tomá con moderación.</p>');pc()});
/* en las tarjetas de las otras páginas, el precio de la botella de 750 ml */
addEventListener('DOMContentLoaded',()=>{const pone=()=>document.querySelectorAll('#vista article.p').forEach(a=>{const p=prod((a.querySelector('h3 a').getAttribute('href')||'').slice(4)),r=a.querySelector('.pr');if(p&&p.cat=='botellas'&&r.textContent.startsWith('Desde'))r.textContent=plata(p.v[0].p)});new MutationObserver(pone).observe(document.querySelector('#vista'),{childList:true,subtree:true});pone()});
