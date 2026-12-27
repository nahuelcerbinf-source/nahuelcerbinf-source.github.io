TIENDA.contacto={h:'Escribinos',p:'Para una canasta, un regalo de empresa o una duda.',datos:[['WhatsApp','351 253-1565'],['El local','Río de Janeiro 1117, Villa Allende, Córdoba.'],['Mail','chocolatesagofacba@gmail.com'],['Envíos','A domicilio, coordinando día y horario.']]};
TIENDA.paginas={
historia:{img:'g-pist',col:'#7d1c1f',ac:'#f6d9a8',h1:'Chocolate artesanal desde 1982',p:'Más de 40 años con recetas propias.',cta:['Ver los chocolates','#/'],nota:['Su historia, con fotos','Hoy "Nuestra historia" es un párrafo suelto.'],bloques:[
 {h:'Cómo empezó',img:'rama',p:['Agofa nació en 1982, del espíritu emprendedor y el amor familiar de una gran mujer y madre.','Desde Rafaela, los chocolates llegan hoy a Córdoba.']},
 {frase:'Recetas de fórmula propia.'},
 {h:'De qué están hechos',img:'g-avel',inv:1,p:['Combinan insumos importados de Brasil y Ecuador.','El chocolate en rama figura como libre de gluten y apto celíacos.']},
 {h:'El local',lista:[['Dirección','Río de Janeiro 1117, Villa Allende.'],['Además del chocolate','Café de especialidad, té, yerba, vinos y licores.']]}]},
canastas:{img:'canasta',col:'#535d2a',ac:'#f4e6b4',h1:'Armá tu canasta',p:'Elegís el tamaño y lo que va adentro.',cta:['Pedir mi canasta','#/contacto'],nota:['Para leer en el celular','Estas listas salen de las tres imágenes de la ficha, donde la letra queda muy chica.'],bloques:[
 {h:'Tres tamaños',lista:[['Chica','$15.700'],['Mediana','$26.200'],['Grande','$52.300']]},
 {h:'Bombones rellenos',img:'g-ddl',p:['Dulce de leche, almendras, tiramisú, marroc, banana, ananá, chocolate, avellana, coco, frutos rojos y café.','Pintados: especias, limón, vainilla y limón, pistacho, cereza y nuez.']},
 {h:'Tabletas, trufas y frutas',img:'b-fr',inv:1,p:['Tabletas Bariloche de avellana, almendra, dulce de leche, chocolate, marroc y frutos rojos.','Trufas de especias orientales, Cointreau y licor. Bombones de licor de limoncello y Baileys.','Bombones de fruta, barritas, tarteletas y turrones de marroc.']},
 {h:'Frutos y clásicos',img:'almen',p:['Almendras, cáscaras de naranja, maní, pasas, granos de café, arándanos, cerezas, nueces e higos, todo con chocolate.','Bombón marroc, chocolate en rama y medallones de menta.']},
 {h:'Cómo se pide',lista:[['1','Elegís el tamaño.'],['2','Elegís las variedades.'],['3','Escribís por WhatsApp y te confirman el valor.']]}]},
empresas:{img:'combo3',col:'#4a2618',ac:'#f0cf9d',h1:'Regalos empresariales',p:'Cajas armadas para tu equipo y tus clientes.',cta:['Consultar','#/contacto'],nota:['Una página para vender por cantidad','Hoy es una lista de Combos numerados, sin explicar cómo se pide.'],bloques:[
 {h:'Con champagne',img:'combo1',p:['Salentein Extra Brut de 750 ml y 300 g de confituras Agofa. $45.900.','Se puede cambiar por Sidra 1888, $41.900.']},
 {h:'Con té y dulce de leche',img:'combo2',inv:1,p:['Té en hebras, dulce de leche, garrapiñadas, maní con chocolate y pan de cielo. $48.900.']},
 {h:'Con vino',img:'combo3',p:['Capítulo 1 de Finca del Nunca Jamás, torta de chocolate y confituras. $61.900.']},
 {h:'Con champagne y pan dulce',img:'combo4',inv:1,p:['Salentein Extra Brut de 750 ml, panettone Colsani y confituras. $82.900.']},
 {h:'Cómo pedir por cantidad',lista:[['Propuesta','Contás cuántas cajas y para qué fecha.'],['Propuesta','Se arma el presupuesto y se coordina la entrega.']]}]}};
TIENDA.mejoras={intro:'Usé tus fotos, tus productos y tus precios de hoy. Esto es lo que cambia, y por qué le hace más fácil comprar a tu cliente.',puntos:[
['Se compra desde la portada','La portada es un carrusel sin precios.','La caja de regalo, su precio y el botón están en la primera pantalla.','Quien llega desde Instagram ya puede elegir.','#/'],
['Regalar según el presupuesto','Hay que abrir ficha por ficha para saber qué entra en cada monto.','Se desliza el monto y cambia la caja, con su foto, su peso y su precio.','Quien busca un regalo decide por precio y tamaño.','#/'],
['Menos fichas repetidas','Los bombones rellenos son más de veinte fichas casi iguales, con un renglón cada una.','Una ficha con foto por relleno.','Comparar en un solo lugar hace decidir más rápido.','#/p/relleno'],
['La canasta se entiende','Las variedades están escritas adentro de fotos.','Tienen su página, con texto que se lee en el celular.','La canasta es el regalo más armado a gusto.','#/canastas'],
['Tu 4,7 de Google','La tienda no muestra opiniones.','El puntaje está en la portada y en cada ficha.','Un regalo se compra con confianza.','#/'],
['Los combos dicen qué traen','Se llaman Combo 1, 2, 3 y 4.','Cada botón nombra la bebida y la ficha lista el contenido.','Para regalos de empresa se elige sin preguntar.','#/p/combo'],
['Para revisar','Hay dos estuches de 500 g a $58.300 y $58.500, y la ficha de la rama no dice el peso.','Los dejé como están.','Un dato claro evita la consulta que frena la compra.','#/p/rama']]};

TIENDA.secciones={...(TIENDA.secciones||{}),porque:()=>`<section class="porq"><div class="w"><a href="porque/"><span><b>¿Por qué cambié cada cosa?</b>Tu tienda de hoy y la propuesta, lado a lado. Son cuatro cambios.<i>Ver el porqué</i></span><img src="porque/h1.webp" alt="" loading="lazy"><img src="porque/a1.webp" alt="" loading="lazy"></a></div></section>`};
TIENDA.orden=[...TIENDA.orden.filter(x=>x!='preguntas'),'porque','preguntas'];
