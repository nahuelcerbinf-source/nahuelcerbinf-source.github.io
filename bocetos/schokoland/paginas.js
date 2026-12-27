TIENDA.contacto={h:'Hablemos',p:'Para un regalo, un pedido grande o una consulta.',datos:[['Teléfono','011 3838-8609'],['El local','Ricardo Gutiérrez 1410, Olivos.'],['Envíos','Con Treggo.'],['Pagos','5% de descuento en efectivo.']]};
TIENDA.paginas={
sabores:{img:'sl2',col:'#3d1d14',ac:'#c4ee6c',h1:'Qué hay adentro',p:'Los rellenos y sabores que hoy figuran en la tienda, juntos en un solo lugar.',cta:['Elegir una caja','#/p/domos'],nota:['Los sabores, sin buscar','Hoy hay que abrir ficha por ficha para saber qué hay.'],
 bloques:[
 {h:'En la caja de domos',img:'d9c',p:['Pecán con banana, naranja con ron y Grand Marnier, pistacho, maracuyá y mango, frutos del bosque.','Flan con dulce de leche, Nutella, dulce de leche y marroc.']},
 {h:'En tableta especial',img:'esp',inv:1,p:['Picante, keto, 0% azúcar, frambuesa, cardamomo y ristretto.','Café con leche, mora, caramel, cacao 100%, lemon pie y almendras.']},
 {h:'En barrita',img:'nut',p:['Baileys, whisky, Nutella o dulce de leche.']},
 {frase:'Arte en chocolate belga.'}]},
regalos:{img:'sl4',col:'#8c1f45',ac:'#ffd1dc',h1:'Para regalar',p:'Figuras, corazones y cajas de chocolate.',cta:['Ver la bombonera','#/p/bombonera'],nota:['Una página para fechas','Sirve para compartir en Instagram antes de cada fecha especial.'],
 bloques:[
 {h:'La bombonera corazón',img:'bom',p:['Se abre como una caja y se come entera.','Adentro entran hasta 9 bombones, que se suman aparte.']},
 {h:'Figuras',img:'car2',inv:1,p:['Cartera, stiletto y botita, con leche o semi amargo.','Perros y gatos de 50 a 60 g.']},
 {h:'Según cuánto querés gastar',lista:[['Un detalle','Corazón Love, $6.120'],['Para agradecer','Caja de 5 domos, $15.470'],['Para quedar bien','Caja de 9 domos, $28.240'],['Para sorprender','Bombonera corazón, desde $42.560']]}]},
local:{img:'sl3',col:'#3f6109',ac:'#eaffb0',h1:'La chocolatería en Olivos',p:'Ricardo Gutiérrez 1410, Olivos.',cta:['Ver cómo escribir','#/contacto'],nota:['El local, visible','La dirección hoy está solo al pie, en letra chica.'],
 bloques:[
 {h:'Chocolates con vuelo creativo',img:'dom',p:['Bombones, tabletas, figuras, grageas y productos para la casa, con chocolate belga.']},
 {h:'Pedidos especiales',img:'mama',inv:1,p:['Propuesta: contar acá cómo se encargan bombones para casamientos, empresas o fechas como el Día de la Madre.']},
 {h:'Antes de ir',lista:[['Dirección','Ricardo Gutiérrez 1410, Olivos.'],['Teléfono','011 3838-8609'],['Propuesta','Sumar acá los días y horarios de atención.']]}]}};
TIENDA.mejoras={intro:'Usé tus fotos, tus productos y tus precios de hoy. Esto es lo que cambia, y por qué le hace más fácil comprar a tu cliente.',puntos:[
['La portada vende','Un carrusel angosto de fotos, sin precio ni botón.','Foto a lo ancho, la caja de domos, cuántos trae, su precio y el botón.','Quien llega desde Instagram puede comprar sin buscar.','#/'],
['Descripciones','Los domos son una lista con guiones y fichas como Cericette o el alfajor Dubai no dicen nada.','Cada producto cuenta qué es, qué trae y qué falta confirmar.','Nadie compra un bombón sin saber de qué es.','#/p/dubai'],
['Elegir el chocolate y el sabor','Las opciones están escritas en el texto y no se pueden elegir.','Son botones: chocolate, sabor, relleno o cantidad.','El pedido llega completo y sin ida y vuelta por mensaje.','#/p/especiales'],
['Los nueve rellenos','La lista de sabores es un renglón con guiones dentro de la ficha.','Se toca un domo, se abre y se ve el relleno con su nombre.','Se antoja antes de leer, y la caja se agrega ahí mismo.','#/'],
['Una sola caja de domos','Cuatro productos separados para la misma caja.','Una ficha con 5, 9, 20 o 25.','Con los precios juntos es fácil animarse a la más grande.','#/p/domos'],
['Tu 4,8 de Google','La tienda no muestra ninguna opinión.','El puntaje y las reseñas están en la tienda.','Da confianza antes de pagar un regalo.','#/'],
['Los regalos a la vista','Las figuras quedan escondidas en una categoría.','Tienen su franja en la portada y su página.','Son las compras de mayor precio.','#/regalos'],
['Para revisar','Stiletto y cartera están cargados dos veces y la foto de tableta simple es una sola.','Junté las repetidas en una sola ficha.','Menos dudas antes de pagar.','#/p/cartera']]};

TIENDA.secciones={...(TIENDA.secciones||{}),porque:()=>`<section class="porq"><div class="w"><a href="porque/"><span><b>¿Por qué cambié cada cosa?</b>Tu tienda de hoy y la propuesta, lado a lado. Son cuatro cambios.<i>Ver el porqué</i></span><img src="porque/h1.webp" alt="" loading="lazy"><img src="porque/a1.webp" alt="" loading="lazy"></a></div></section>`};
TIENDA.orden=[...TIENDA.orden.filter(x=>x!='preguntas'),'porque','preguntas'];
