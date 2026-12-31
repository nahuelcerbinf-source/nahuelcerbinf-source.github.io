const TIENDA={hoy:'la Tableta Dubai',
 nombre:'Silvia Díaz Chocolatier',real:'https://silviadiazchocolatierr.mitiendanube.com/',
 transferencia:5,/* ejemplo: unidades en el carrito y % de descuento */
 cantidad:[[2,5],[3,10],[4,15]],
 cupon:false,pagos:'Efectivo, tarjeta, transferencia o billetera virtual',
 coordina:'Entregas coordinadas en La Plata, City Bell y alrededores.',
 suCantidad:'Para varios regalos. Podés combinar productos distintos.',
 decidis:'El descuento por transferencia, los de cantidad y los días de entrega son ejemplos. Se cargan los tuyos, y si no querés alguno, se saca.',
 sumar:{id:'bombones',k:0,off:10},
 hero:{h1:'¿Para cuántos es el regalo?',p:'Hechos por Silvia Díaz en La Plata. Elegí el tamaño de tu caja.',nota:['La portada ya vende','Hoy el primer producto aparece casi tres pantallas más abajo en el celular. Acá se elige la caja y se compra desde el primer momento.']},
 datos:[['Entregas en la zona','La Plata, City Bell y alrededores'],['Pagás como quieras','Efectivo, tarjeta, transferencia o billetera virtual'],['Cacao de origen','República del Cacao y Valrhona']],
 tProductos:'Elegí qué regalar',nProductos:['Todo junto y con filtro','Mostramos los productos que tenés cargados, con el precio de hoy y los nombres corregidos. Las cuatro cajas de bombones pasan a ser una, con tamaños.'],
 tMas:'También para regalar',
 dos:[['Cómo guardarlo','En un lugar fresco y seco, fuera de la heladera. El plazo está en el envase.'],['Para regalo','Hay distintas presentaciones. Consultanos y la armamos a tu gusto.']],
 resenas:{puntaje:'4,8',cuantas:'17 reseñas en Google',url:'https://www.google.com/maps/search/?api=1&query=Silvia+D%C3%ADaz+Chocolatier+La+Plata',
  lista:[["Toni M", "Destaca la calidad, el packaging y la variedad, también para regalos de empresa. Silvia ayuda a elegir."],
   ["Sergio Cairoli", "Trato cordial, precios lógicos y una dueña que sabe de lo que habla."],
   ["Analia Scazzola", "Nota que cada detalle está pensado, en los productos y en la atención."],
   ["Maria Elicabe", "Mucha variedad, ideal para regalar, y muy bien atendida."],
   ["Valen Bucci", "De los mejores que probó: finos, delicados y con mucho para elegir."],
   ["Eugenia Palacios", "Para ella es arte en chocolate, con una presentación impecable."],
   ["Moni Castrome", "Le parecieron riquísimos, y suma la presentación y la atención."],
   ["Ana Fernandez", "Le gusta todo lo que hacen con chocolate, también los alfajores."],
   ["German", "Se queda con la calidad y con la atención."],
   ["Manuela Casal", "La atención le gustó tanto como los chocolates."],
   ["Enrique Morosini", "Para él, son una exquisitez."],
   ["Natalia", "Lindos de ver y una delicia para comer."],
   ["Juan Javier Cuesta", ""],
   ["Horacio", ""],
   ["Pablo Marise", ""],
   ["Estudio Cacao", ""]],
  fuente:"Google",pie:"Las 16 de 5 estrellas, contadas en pocas palabras. Las 17 completas, en Google.",pal:[["#4d1230", "#ecc987"], ["#43231c", "#f3b9c1"], ["#2f4420", "#dfe29a"], ["#5a2c1a", "#f0c29c"], ["#5d2b38", "#dfe29a"], ["#33201a", "#efd2a2"], ["#1c1b20", "#f3b9c1"], ["#41521f", "#f6c6cc"], ["#2c1a13", "#ecc987"]],
  nota:['Las opiniones van pasando solas','El 4,8 y las 17 reseñas son reales, vistas el 26/12/2026. En tu tienda se conectan con Google y entran con el nombre de quien escribió, sus palabras exactas y el link.']},
 franja:{img:['evento1','evento2'],h:'Bodas, cumpleaños y regalos de empresa',p:'Sabores, formas y presentación a tu medida. Contás qué festejás y te armamos el presupuesto.',b:'Ver eventos y regalos',url:'#/eventos',nota:['Eventos con lugar propio','Hoy están mezclados entre los productos, sin precio. Acá tienen su espacio y llevan directo a pedir presupuesto.']},
 faq:[['¿Hacen envíos?','Sí, en La Plata, City Bell y alrededores.'],['¿Cuánto duran y cómo los guardo?','Son artesanales: el plazo está en cada envase. Guardalos en un lugar fresco y seco, fuera de la heladera.'],['¿Puedo elegir la presentación para regalo?','Sí, hay distintas presentaciones. Consultanos y la armamos a tu gusto.'],['¿Cómo puedo pagar?','Con efectivo, tarjeta de débito o crédito, transferencia o billetera virtual.']],
 cats:[['todo','Todo'],['bombones','Bombones'],['tabletas','Tabletas y barritas'],['degustacion','Cajas degustación'],['latas','Latas y al peso']],
 productos:[
 {id:'bombones',col:'#4d1230',ac:'#ecc987',cat:'bombones',n:'Caja de bombones pintados a mano',corta:'De 2 a 16 piezas surtidas',op:'Tamaño',
  v:[{t:'x2',n:'2 bombones',p:8000,i:'x2'},{t:'x4',n:'4 bombones',p:14000,i:'x4'},{t:'x9',n:'9 bombones',p:24000,i:'x9'},{t:'x16',n:'16 bombones',p:43500,i:'x16'}],def:3,
  img:['x16','x9','x4','x2'],
  d:'Una caja surtida donde cada bombón está pintado a mano. Elegís el tamaño y nosotros armamos la combinación del día.',
  trae:'Bombones surtidos de diseño. Los modelos cambian según lo que haya disponible, así que cada caja es distinta.',
  nota:'Hoy son cuatro productos separados y los cuatro dicen "BOMOBONES". Acá es uno solo, con el tamaño en botones. Un dato para mirar: la caja x16 sale $2.719 por bombón y la x9, $2.667. La grande conviene menos que la mediana.'},
 {id:'degustacion',col:'#43231c',ac:'#f3b9c1',cat:'degustacion',n:'Caja degustación',corta:'Bombones, flores, almendras y frutos rojos',op:'Tamaño',
  v:[{t:'200 g',n:'200 g',p:35000,i:'deg200a'},{t:'320 g',n:'320 g',p:48000,i:'deg320a'}],def:1,img:['deg320a','deg320c','deg200a','deg200b'],
  d:'Un recorrido por la chocolatería en una sola caja. Para regalar cuando no sabés qué le gusta, o para probar de todo.',
  trae:'Bombones, flores de chocolate, almendras y frutos rojos.',
  nota:'Tenés muy buenas fotos de esta caja abierta. Acá se ven todas juntas y el cliente compara los dos tamaños sin salir de la página.'},
 {id:'dubai',col:'#2f4420',ac:'#dfe29a',cat:'tabletas',n:'Tableta Dubai',corta:'Crema de pistacho y masa kataifi',v:[{t:'',n:'',p:38000,i:'dubai'}],def:0,img:['dubai'],
  d:'Chocolate relleno de crema de pistacho, con el crujiente de la masa kataifi. Viene en su estuche.',
  trae:'Una tableta rellena de crema de pistacho y kataifi.',
  nota:'Hoy la descripción es una línea debajo del botón. Falta un dato que la gente pregunta: cuánto pesa la tableta.'},
 {id:'flores',col:'#5a2c1a',ac:'#f0c29c',cat:'bombones',n:'Flores de chocolate x12',corta:'Surtidas, en caja',v:[{t:'',n:'',p:25000,i:'flores'}],def:0,img:['flores'],
  d:'Doce flores de chocolate surtidas en una caja blanca.',trae:'12 flores de chocolate surtidas.',
  nota:'Mismo precio y misma foto que hoy. Cambia el nombre, para que se entienda sin abrir la ficha.'},
 {id:'barritas',col:'#5d2b38',ac:'#dfe29a',cat:'tabletas',n:'Barritas rellenas x3',corta:'Surtidas',v:[{t:'',n:'',p:26000,i:'barritas1'}],def:0,img:['barritas1','barritas2'],
  d:'Tres barritas de chocolate rellenas, surtidas.',trae:'3 barritas de chocolate con relleno surtido.',
  nota:'La foto de la barrita cortada muestra el relleno: va primera. Faltaría contar qué sabores hay.'},
 {id:'tableta',col:'#33201a',ac:'#efd2a2',cat:'tabletas',n:'Tableta de chocolate 75 g',corta:'Con o sin inclusiones',op:'Elegí cómo',ej:1,
  v:[{t:'Con inclusiones',n:'Con inclusiones',p:12000,i:'tab2'},{t:'Sin inclusiones',n:'Sin inclusiones',p:12000,i:'tab1'}],def:0,img:['tab2','tab1'],
  d:'La tableta de la casa, lisa o con frutos secos por encima.',trae:'1 tableta de 75 g en su estuche.',
  nota:'Hoy dice "con o sin inclusiones" pero no se puede elegir. Acá el cliente lo marca y a vos te llega en el pedido.'},
 {id:'lata',col:'#1c1b20',ac:'#f3b9c1',cat:'latas',n:'Lata especial 300 g',corta:'Bombones, lajas y chocolate rústico',v:[{t:'',n:'',p:55000,i:'lata1'}],def:0,img:['lata1'],
  d:'La lata pintada de la casa con un surtido de bombones, lajas y chocolate rústico.',trae:'300 g de chocolates de distintos sabores, con cacao de Ecuador, Bélgica y nacional.',
  nota:'Vale $55.000 y hoy no está en los destacados de la portada.'},
 {id:'lajas',col:'#41521f',ac:'#f6c6cc',cat:'latas',n:'Lata de lajas 300 g',corta:'Láminas finas de distintos sabores',v:[{t:'',n:'',p:45000,i:'lajas1'}],def:0,img:['lajas1','lajas2'],
  d:'Láminas finas de chocolate en distintos sabores, dentro de la lata de la casa.',trae:'300 g de lajas de distintos sabores, con chocolate de Ecuador, Bélgica y nacional.',
  nota:'Tampoco aparece hoy en la portada.'},
 {id:'rustico',col:'#2c1a13',ac:'#ecc987',cat:'latas',n:'Chocolate rústico al peso',corta:'Desde 100 g',op:'Cantidad',ej:1,
  v:[{t:'100 g',n:'100 g',p:15000,i:'rustico'},{t:'250 g',n:'250 g',p:37500,i:'rustico'},{t:'500 g',n:'500 g',p:75000,i:'rustico'},{t:'1 kg',n:'1 kg',p:150000,i:'rustico'}],def:0,img:['rustico'],
  d:'Chocolate en trozos irregulares, que se vende por peso.',trae:'La cantidad que elijas, en caja.',
  nota:'Hoy se ve "$150.000" porque es el precio del kilo, y asusta. Acá arranca en 100 g, con el mismo precio por kilo.'}
 ]};
/* Portada: se mueve la cantidad de personas y cambia la caja */
let gente=4;
const CAJA=n=>n<2?0:n<3?1:n<5?2:3;
TIENDA.portadaHtml=(p,k,v)=>{const u=[2,4,9,16][k],c=Math.floor(u/gente);return `<div class="f">${im(v.i,'Caja de '+v.n,'eager')}</div><div class="t"><h1>${T.hero.h1}</h1><p>Bombones pintados a mano por Silvia Díaz, en La Plata.</p>
<label class="gen"><span><b id="gn">${gente}</b> ${gente>1?'personas':'persona'}</span><input type="range" min="1" max="8" value="${gente}" id="gente" aria-label="Cantidad de personas" aria-valuetext="${gente} ${gente>1?'personas':'persona'}, caja de ${v.n}" style="--v:${(gente-1)/7}"></label>
<div class="cual" aria-live="polite"><b>Caja de ${v.n}</b><span>${c} para cada uno${u%gente?`, y ${u%gente==1?'sobra 1':'sobran '+u%gente}`:''}</span></div>
<p class="precio">${plata(v.p)}<small>${plata(v.p/u)} cada bombón</small></p><button class="btn" data-hadd>Agregar esta caja</button></div>`};
TIENDA.productos[0].def=2;
;/* sugerencia del carrito: siempre al precio real de la tienda, sin descuento de ejemplo (pedido de Nahuel, 31/12) */
(()=>{if(typeof TIENDA!='object'||!TIENDA.sumar)return;try{TIENDA.sumar.off=0}catch(e){}
const arregla9=()=>{const p=document.querySelector('#li .suma>p');if(p&&/descuento exclusivo/i.test(p.textContent)){const s=p.querySelector('svg');p.textContent=' Para sumar a tu pedido';if(s)p.prepend(s);p.parentNode.querySelectorAll('s').forEach(e=>e.remove())}
document.querySelectorAll('#li .it .ej').forEach(e=>{if(/con 0%/.test(e.textContent))e.remove()})};
const va9=()=>{const l=document.getElementById('car')||document.body;new MutationObserver(arregla9).observe(l,{childList:true,subtree:true});arregla9()};
document.readyState=='loading'?document.addEventListener('DOMContentLoaded',va9):va9()})();
