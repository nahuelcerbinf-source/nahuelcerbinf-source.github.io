TIENDA.contacto={h:'Contacto',p:'Para pedidos, regalos o consultas sobre las cajas.',datos:[['WhatsApp','11 2264-6967'],['Instagram','@alfajores_de_siato'],['Envíos','Gratis superando los $23.000.']]};
TIENDA.paginas={nosotros:{img:'mano',col:'#171310',ac:'#e8b96a',h1:'Alfajores De Siato',p:'Alfajores artesanales premium, rellenos con extra dulce de leche.',cta:['Ver las cajas','#/'],nota:['Una página para contar la marca','Hoy la tienda tiene tres líneas de presentación arriba de la portada. Acá tienen su lugar.'],
 bloques:[
 {h:'Cómo los hacen',img:'n-corte',p:['Son artesanales, con materias primas de primera calidad.','La idea es juntar el sabor de siempre con un toque propio.']},
 {frase:'Rellenos con extra dulce de leche.'},
 {h:'Dos baños',img:'b-corte',inv:1,p:['Chocolate negro en envoltorio dorado y chocolate blanco en envoltorio plateado. Cada alfajor pesa 70 gramos.']},
 {h:'Falta cargar',lista:[['Propuesta','Sumar desde cuándo existe la marca y dónde se hacen.'],['Propuesta','Sumar ingredientes, alérgenos y cuántos días duran.']]}]},
pedir:{img:'n-caja',col:'#3a2016',ac:'#f0c982',h1:'Cómo se pide',p:'Elegís la caja, pagás como prefieras y llega a tu casa o a un punto de retiro.',cta:['Elegir mi caja','#/'],nota:['Las dudas, antes del carrito','Envío gratis, cupón y medios de pago hoy están repartidos. Acá se leen juntos.'],
 bloques:[
 {h:'En cuatro pasos',lista:[['1','Elegís negro, blanco o mixta, de 6 o de 12.'],['2','Cargás tu código postal y ves cuánto sale el envío.'],['3','Pagás con tarjeta, débito, transferencia o Mercado Pago.'],['4','Lo recibís a domicilio o lo retirás en un punto.']]},
 {h:'Envío gratis',img:'m-caja',p:['Superando los $23.000 no pagás envío. Se llega con dos cajas de 12 o con tres de 6.']},
 {h:'Tu primera caja',img:'b-paquete',inv:1,p:['Con el código BIENVENIDA10 tenés 10% de descuento.']}]}};
TIENDA.mejoras={intro:'Usé tus fotos, tus cajas y tus precios de hoy. Esto es lo que cambia, y por qué le hace más fácil comprar a tu cliente.',puntos:[
['La caja en la portada','La portada abre con un párrafo en letra chica, sin una foto grande.','La caja mixta, el precio y el botón están en la primera pantalla.','Quien llega desde Instagram ya puede comprar.','#/'],
['Tres cajas claras','Son seis productos con nombres largos, dos por cada sabor.','Tres cajas, y adentro se elige de 6 o de 12.','Se compara más rápido y el tamaño grande queda a un toque.','#/p/mixta'],
['El peso, sobre el yunque','Para saber cuánto sale cada alfajor hay que hacer la cuenta.','Se elige la caja y los alfajores caen sobre el yunque del logo, con los gramos y el precio de cada uno.','La de 12 se ve como la que más conviene.','#/'],
['El envío gratis, con cuentas','Dice "superando los $23.000", sin decir con cuántas cajas se llega.','La portada dice con cuántas cajas se llega y el carrito lo descuenta solo.','Da un motivo para sumar otra caja.','#/pedir'],
['Página de marca y de pedido','Solo hay inicio, productos y contacto.','Se cuenta quiénes son y cómo se compra.','Contesta dudas antes de que se vayan.','#/nosotros'],
['Opiniones','La tienda no muestra ninguna y no encontré una ficha de Google Maps de la marca, solo de distribuidores.','Falta cargar: con la ficha propia, las reseñas van en la portada.','Las opiniones de otros dan confianza para probar algo nuevo.',''],
['Para revisar','Las descripciones de las cajas de blancos y mixtas dicen que el baño es de chocolate negro.','Cada caja describe su chocolate.','Un texto que no coincide con la foto hace dudar antes de pagar.','#/p/blanco']]};

TIENDA.secciones={...(TIENDA.secciones||{}),porque:()=>`<section class="porq"><div class="w"><a href="porque/"><span><b>¿Por qué cambié cada cosa?</b>Tu tienda de hoy y la propuesta, lado a lado. Son cuatro cambios.<i>Ver el porqué</i></span><img src="porque/h1.webp" alt="" loading="lazy"><img src="porque/a1.webp" alt="" loading="lazy"></a></div></section>`};
TIENDA.orden=[...TIENDA.orden.filter(x=>x!='preguntas'),'porque','preguntas'];
