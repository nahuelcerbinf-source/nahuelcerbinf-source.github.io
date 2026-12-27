TIENDA.contacto={h:'Hablemos',p:'Para consultar por un pedido, un sabor o un envío.',datos:[['WhatsApp','11 3231-4669'],['El local','Av. Boedo 2059, CABA'],['Horarios','Lunes a sábado, de 9 a 14 y de 17 a 20'],['Instagram','@mariafranco.gourmet']]};
TIENDA.paginas={premios:{img:'premio',col:'#a8043a',ac:'#f6df8d',h1:'Los pan dulces premiados',p:'Cuatro de la casa ganaron en la Copa Argentina de Pan Dulce.',cta:['Ver los pan dulces','#/'],nota:['Una página para lo que los distingue','Hoy los premios aparecen sueltos al final de cuatro descripciones.'],
 bloques:[
 {h:'Volcán de Pistacho, 2024',img:'volcan3',p:['Ganó en innovación, mejor sabor y mejor textura.','Lleva crema de pistacho adentro y chocolate blanco al pistacho arriba.']},
 {h:'Frambuettone, 2025',img:'frambu2',inv:1,p:['Premiado como mejor panettone.','Frambuesa en la masa y en el relleno, con chocolate blanco y negro.']},
 {h:'Panettone Lemon, 2026',img:'lemon2',p:['Premiado en innovación.','Limón, chocolate blanco y merengue.']},
 {h:'Panettone, 2024',img:'panettone',inv:1,p:['Premiado como mejor panettone.','Chocolate 70%, naranja confitada y almendras.']}]},
pedir:{img:'gran2',col:'#4a2a1d',ac:'#f6d79a',h1:'Retiro y envíos',p:'Retirás gratis en Boedo o, dentro de CABA, te lo llevan en moto.',cta:['Elegir un pan dulce','#/'],nota:['Cómo llega, antes de comprar','Hoy hay que abrir un producto y cargar el código postal para saberlo.'],
 bloques:[
 {h:'Dos formas de recibirlo',lista:[['Retiro en el local','Gratis, en Av. Boedo 2059.'],['Moto en CABA','$8.000.'],['Fecha','Aparece al calcular el envío.'],['Otras zonas','Consultá por WhatsApp.']]},
 {h:'El local',img:'crema',p:['Av. Boedo 2059, CABA.','Lunes a sábado, de 9 a 14 y de 17 a 20.']},
 {frase:'Elegís el pan dulce acá y lo buscás en Boedo.'}]}};
TIENDA.mejoras={intro:'Usé tus fotos, tus productos y tus precios de hoy. Esto es lo que cambia, y por qué le hace más fácil comprar a tu cliente.',puntos:[
['Una portada que ayuda a pedir','No hay banner ni presentación: se entra directo a Destacados.','Una mesa vista desde arriba: se suman personas, el pan dulce se corta y salen el precio y el botón.','Quien llega desde Instagram sabe qué hacés y cuánto pedir.','#/'],
['Cada producto, una sola vez','Destacados y Novedades repiten los mismos pan dulces.','Un catálogo con filtros: premiados, con frutas, chocolate y dulce.','Se recorre menos y se compara mejor.','#/'],
['Cuánto pedir para la mesa','Hay que adivinar qué peso alcanza.','Se elige cuántos son y qué les gusta, y se agrega todo de una. La porción de 100 g es una propuesta.','Ayuda a decidir y puede sumar un segundo pan dulce.','#/'],
['Los premios a la vista','Cuatro premios de la Copa Argentina, escondidos en las descripciones.','Están en la portada, en cada ficha y en una página propia.','Es el motivo más fuerte para elegirte.','#/premios'],
['Tus reseñas de Google','4,5 con 742 reseñas y la tienda no muestra ninguna.','El puntaje y ocho opiniones están antes de comprar.','Da confianza a quien no conoce el local.','#/'],
['Los tamaños juntos','Premium y A la crema tienen dos fichas cada uno.','Una ficha con el tamaño como opción.','El de 1 kg se ve al lado del de medio kilo.','#/p/premium'],
['El menú y los productos','Las categorías de alfajores y Pre-venta navidad hoy no muestran productos.','El menú lleva solo a páginas con contenido.','Nadie llega a una página vacía.','#/'],
['Para revisar','El Frambuettone figura con 600 g en la portada y 650 g en su ficha. El de frutas secas no tiene foto y Bien Nuestro no dice el peso.','Usé 650 g y dejé afuera el de frutas secas hasta tener su foto.','Los datos completos evitan consultas y dudas.','#/p/frambuettone']]};

/* recuadro que lleva a la página del porqué */
TIENDA.secciones={...(TIENDA.secciones||{}),porque:()=>`<section class="porq"><div class="w"><a href="porque/"><span><b>¿Por qué cambié cada cosa?</b>Tu tienda de hoy y la propuesta, lado a lado. Son cuatro cambios.<i>Ver el porqué</i></span><img src="porque/h1.webp" alt="" loading="lazy"><img src="porque/a1.webp" alt="" loading="lazy"></a></div></section>`};
TIENDA.orden.splice(TIENDA.orden.indexOf('preguntas'),0,'porque');
