TIENDA.contacto={h:'Escribinos',p:'Cada sucursal tiene su WhatsApp.',datos:[['Lanús Oeste','11 3211-1637. 2 de Mayo 2802/04.'],['Lomas de Zamora','11 4047-1720. Antonio Sáenz 601.'],['Lanús Este','11 5142-6739. Oncativo 1784.'],['Mail','candelitte@gmail.com'],['Instagram','@candelitte']]};
TIENDA.paginas={
como:{img:'frandelitte2',col:'#8e2747',ac:'#ffd3e2',h1:'Cómo comprar',p:'Elegís en la web y retirás en la sucursal que te quede cerca.',cta:['Ver las tortas','#/'],nota:['Una página que hoy no existe','En el menú de tu tienda, "Cómo comprar" lleva a una página de error. Esta junta las respuestas que ya tenés en las fichas.'],
 bloques:[
 {h:'En cuatro pasos',lista:[['1','Agregás al carrito lo que querés.'],['2','Elegís la sucursal: Lomas de Zamora, Lanús Oeste o Lanús Este.'],['3','Marcás en el calendario la fecha y la franja horaria.'],['4','Pagás y pasás a retirar.']]},
 {h:'Cómo se paga',img:'bocados2',p:['Con tarjetas de crédito o en efectivo.']},
 {h:'La gift card',img:'gift',inv:1,p:['Puede ser física o digital y vale 30 días.','La digital llega por WhatsApp en el día si la compra es antes de las 20. Si no, al día siguiente.']}]},
locales:{img:'gift',col:'#53572c',ac:'#eef0c4',h1:'Nuestras sucursales',p:'Dos en Lanús y una en Lomas de Zamora.',cta:['Escribir a una sucursal','#/contacto'],nota:['Las tres, juntas','Hoy el pie de la tienda nombra dos sucursales para retirar y las fichas nombran tres.'],
 bloques:[
 {h:'Direcciones y WhatsApp',lista:[['Lanús Oeste','2 de Mayo 2802/04. 11 3211-1637.'],['Lomas de Zamora','Antonio Sáenz 601. 11 4047-1720.'],['Lanús Este','Oncativo 1784. 11 5142-6739.']]},
 {frase:'Elegís la sucursal cuando armás el pedido.'},
 {h:'Antes de ir',img:'shots',p:['Para saber el horario de cada local, escribile por WhatsApp a tu sucursal.']}]},
empresas:{img:'cakes2',col:'#4a2a24',ac:'#f8d5b8',h1:'Regalos para empresas',p:'Cajas para equipos y clientes, a pedido.',cta:['Consultar','#/contacto'],nota:['Pedidos de empresas','Los box de fin de año figuran sin precio. Acá queda la consulta.'],
 bloques:[
 {h:'Cómo consultar',img:'bocados',p:['Contanos cuántas cajas necesitás, para qué fecha y desde qué sucursal las retirás.','Te respondemos por WhatsApp con lo que hay disponible.']}]}};
TIENDA.mejoras={intro:'Usé tus fotos, tus productos y tus precios de hoy. Esto es lo que cambia, y por qué le hace más fácil comprar a tu cliente.',puntos:[
['La torta de la casa, adelante','La portada son dos carteles que pasan solos, sin precio ni botón.','La Frandelitte está en la primera pantalla, con precio y para agregar.','Quien llega desde Instagram puede comprar sin buscar.','#/'],
['"Cómo comprar" funciona','El enlace del menú lleva a una página de error.','Hay una página con los pasos, el pago y la gift card.','Menos consultas repetidas y menos gente que se va.','#/como'],
['Elegir descartando','Para saber qué lleva cada torta hay que abrir ficha por ficha.','Se marca lo que no le gusta y quedan las tortas que sirven.','Quien compra para otro decide sin miedo a equivocarse.','#/'],
['Porciones y tamaño a la vista','El dato está dentro de un texto largo.','Cada torta muestra tamaño, porciones y retiro en una lista.','Es lo primero que se pregunta antes de pedir una torta.','#/p/matilda'],
['Desayunos en una sola vista','Se eligen tres cosas, con 15 mini tortas, y lo que trae la caja está en un texto aparte.','Los sabores son botones y lo que trae la caja está arriba.','Armar un regalo lleva menos toques.','#/p/des-grande'],
['Las tres sucursales','Una parte de la tienda nombra dos y otra nombra tres.','Direcciones y WhatsApp de las tres en una página.','Cada cliente escribe al local que le queda cerca.','#/locales'],
['Para revisar','Los box de fiestas tienen fechas de fin de año y los navideños figuran sin precio.','Los dejé afuera y los pedidos de empresas pasan a consulta.','Nadie pierde tiempo con fechas que se vencen.','#/empresas']]};

/* recuadro que lleva a la página del porqué */
TIENDA.secciones={...(TIENDA.secciones||{}),porque:()=>`<section class="porq"><div class="w"><a href="porque/"><span><b>¿Por qué cambié cada cosa?</b>Tu tienda de hoy y la propuesta, lado a lado. Son cuatro cambios.<i>Ver el porqué</i></span><img src="porque/h1.webp" alt="" loading="lazy"><img src="porque/a1.webp" alt="" loading="lazy"></a></div></section>`};
TIENDA.orden.splice(TIENDA.orden.indexOf('preguntas'),0,'porque');
