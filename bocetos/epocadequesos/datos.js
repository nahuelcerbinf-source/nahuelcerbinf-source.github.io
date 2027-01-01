/* DUDA: "¿Qué trae cada picada y para cuántos alcanza?"
   DE DÓNDE SALE: reseñas de Google leídas el 1/1/2027. Emiliano Gioia: le dijeron que era para dos y era para tres o cuatro. Sandra Mancinelli: esperaba todas las variedades del mostrador y vino poco variada. Delfina Rey y Marco Di Croce: pidieron la de dos y sobró. Camila Valle: le discutieron la cantidad.
   Nombres, contenidos y cantidad de personas: epocadequesos.com/picadasycombos, 1/1/2027. Ningún precio de estas picadas está publicado: no se inventan. */
const WEB='https://epocadequesos.com/';
/* id, nombre, categoría, foto, personas, qué trae [texto, etiqueta para buscar] , foto alineada, nota */
const PROD=[
['tandilera','Tandilera','picadas','pi1',4,[['Variedad de quesos','Quesos'],['Fiambres','Fiambres'],['Salames','Salamines']],'50% 50%','En la foto se ven también aceitunas, pepinitos y cebollitas.'],
['la-posta','La Posta','combos','co2',0,[['Bondiola','Bondiola'],['Lomo crudo','Lomo'],['Salamín','Salamines'],['Chistorra','Chistorra'],['Queso sardo','Sardo'],['Queso banquete','Banquete'],['Queso morbier','Morbier'],['Frutos secos','Frutos secos']],'50% 78%'],
['ranchera','Ranchera','combos','co4',0,[['Queso gruyere','Gruyere'],['Queso cinco pimientas','Saborizados'],['Sardo','Sardo'],['Queso con orégano y albahaca','Saborizados'],['Queso con frutas secas','Frutos secos'],['Chistorra','Chistorra'],['Chorizo','Chorizo'],['Lomo cocido y lomo crudo','Lomo'],['Bondiola','Bondiola'],['Jamón crudo','Jamón crudo'],['Longaniza','Longaniza']],'60% 50%'],
['ramo-regalo','Ramo regalo','regalos','co3',0,[['Queso Justilape','Quesos'],['Queso messonier','Messonier'],['Queso ahumado','Ahumado'],['Chistorra','Chistorra'],['Salame especial','Salamines'],['Holstein','Holstein'],['Fuet','Fuet']],'45% 50%'],
['abuela-tere','Abuela Tere','regalos','tere',0,[['Queso andaluz','Andaluz'],['Longaniza','Longaniza'],['Spianata','Spianata'],['Hormita saborizada','Hormitas'],['Hormita holandita','Hormitas'],['Sardo','Sardo'],['Escabeche','Escabeche']],'50% 82%'],
['quesera','Quesera','picadas','pi3',3,[['Selección de quesos','Quesos']],'50% 50%','Solo quesos, sin fiambre. En la foto se ven nueces en el centro.'],
['reloj','Reloj','picadas','pi2',3,[['Variedad de quesos','Quesos'],['Fiambres','Fiambres'],['Salames','Salamines']],'50% 60%','En la foto se ven también aceitunas y pepinitos.'],
['picnic','Picnic','picadas','pi4',2,[['Variedad de salamines','Salamines'],['Quesos','Quesos']],'50% 50%'],
['campesina','Campesina','picadas','pi5',2,[['Variedad de quesos','Quesos'],['Fiambres','Fiambres'],['Salames','Salamines']],'60% 50%','En la foto se ven también aceitunas, pepinitos y cebollitas.'],
['brochette','Brochette','regalos','co1',0,[['Chistorra','Chistorra'],['Fuet','Fuet'],['Holstein','Holstein'],['Jamón crudo','Jamón crudo'],['Variedad de quesos','Quesos']],'50% 50%','Viene pinchado en palitos y envuelto como un ramo.'],
['todo-fiambre','Todo fiambre','combos','co5',0,[['Lomo serrano','Lomo'],['Holstein','Holstein'],['Spianata','Spianata'],['Chistorra','Chistorra'],['Bondiola','Bondiola'],['Salame bastón','Salamines']],'50% 80%'],
['tres-quesos','Tres quesos','quesos','3q',0,[['Brie','Brie'],['Romano','Romano'],['Messonier','Messonier']],'50% 66%'],
['cuatro-quesos','Cuatro quesos','quesos','4q',0,[['Queso saborizado','Saborizados'],['Tandileros','Tandileros'],['Cheddar','Cheddar'],['Messonier','Messonier']],'50% 62%'],
['cinco-quesos','Cinco quesos','quesos','5q',0,[['Messonier, en tres variedades','Messonier'],['Ahumado','Ahumado'],['Romano','Romano']],'50% 92%'],
['fondue','Fondue','fondue','fondue',0,[['Fondue de quesos','Quesos'],['En la foto, con pan para mojar','']],'50% 50%'],
['fondue-acompanada','Fondue acompañada','fondue','fondue2',0,[['Fondue de quesos','Quesos'],['Cazuelitas de fiambre','Fiambres'],['En la foto, con pan para mojar','']],'50% 50%'],
['combo-1','Combo 1','combos','c1',0,[['Queso al pesto','Saborizados'],['Ahumado con ajo y pimienta','Ahumado'],['Tandilerito','Tandileros'],['Gorgonzola','Gorgonzola'],['Salamines especiales','Salamines']],'50% 88%'],
['combo-2','Combo 2','combos','c2',0,[['Fuet','Fuet'],['Salamines','Salamines'],['Hormita de queso','Hormitas']],'50% 84%'],
['combo-3','Combo 3','combos','c3',0,[['Salamines','Salamines'],['Fuet','Fuet'],['Queso banquete','Banquete'],['Queso saborizado','Saborizados']],'45% 50%'],
['combo-4','Combo 4','combos','c4',0,[['Horma de queso ahumado','Ahumado'],['Salamines','Salamines'],['Dulce de leche, 1 kg','Dulce de leche']],'50% 50%'],
['combo-5','Combo 5','combos','c5',0,[['Queso caciocavallo','Caciocavallo'],['Berenjena en escabeche','Escabeche'],['Salame especial','Salamines']],'50% 50%'],
['combo-6','Combo 6','combos','c6',0,[['Queso embriago','Embriago'],['Longaniza real','Longaniza'],['Lomo cocido','Lomo']],'65% 50%'],
['combo-7','Combo 7','combos','c7',0,[['Tandilero de gorgonzola con frutos secos','Gorgonzola'],['Tandilero de cabra con frutos secos','Cabra'],['Salame especial','Salamines']],'70% 50%'],
['combo-8','Combo 8','combos','c8',0,[['Jamón crudo','Jamón crudo'],['Bondiola','Bondiola'],['Salamines','Salamines'],['Quesos saborizados','Saborizados']],'60% 50%']
].map(([id,n,cat,i,per,trae,pos,nota])=>({id,n,cat,i,per,trae,pos,nota}));
const CATS=[['todo','Todo'],['picadas','Picadas'],['combos','Combos'],['quesos','Solo quesos'],['regalos','Para regalar'],['fondue','Fondue']];
const GUSTOS=['Chistorra','Bondiola','Jamón crudo','Salamines','Ahumado','Saborizados','Messonier','Brie','Gorgonzola','Frutos secos','Escabeche','Dulce de leche'];
const OPI=[
['Andrea M. Bustos',5,'La picada, muy variada. Se quedó con el queso verde.','Hace 3 semanas'],
['Delfina Rey',5,'Pidió la picada para dos y alcanzaba para una persona más.','Hace 5 meses'],
['José Faur',5,'Fiambres ricos, pero los quesos son lo mejor de la casa.','Hace 5 meses'],
['Verónica Formoso',5,'Variedad en quesos y fiambres, y además dulces, conservas y chocolates.','Hace 5 meses'],
['Santiago Bocco',4,'En el almacén encontró quesos de la zona muy buenos.','Hace un mes'],
['Marco Di Croce',5,'Eran dos, pidieron la de dos y les sobró.','Hace 3 meses'],
['Washington Sarlanga',5,'Picadas ricas y abundantes. Un poco caras, y aun así la recomienda.','Hace 2 semanas'],
['Loli Laspina',5,'Probó la fondue y se llevó quesos y fiambres de la tienda.','Hace 4 meses'],
['Santiago Banegas',4,'La calidad de los productos fue mejor de lo que esperaba.','Hace un mes'],
['Maryelin Espinoza',5,'Mucha variedad de fiambres y todo fresco.','Hace 3 meses'],
['Guadalupe Santeiro',5,'Salames, quesos y fiambres de la mejor calidad.','Hace 4 meses'],
['Fernando Barrios',5,'Entrás a mirar la casa y salís con una picada para cuatro.','Hace 2 semanas']];
const MAPA='https://www.google.com/maps/place/%C3%89poca+de+Quesos/@-37.3278371,-59.1408102,17z/data=!4m8!3m7!1s0x95911f9a30748af7:0xbcd132c8cd352cd6!8m2!3d-37.3278371!4d-59.1408102!9m1!1b1';
const ENT=[['retiro','Lo paso a buscar','Por la esquina, 14 de Julio 604, Tandil.'],['tandil','Envío en Tandil','Te pasan el costo y el día antes de pagar.'],['pba','Envío en la Provincia de Buenos Aires','Te pasan el costo y cómo viaja antes de pagar.']];
const FAQ=[
['¿Cuánto sale cada picada?','Anotá lo que querés y mandá el pedido. Te contestan con el total y el envío, y recién ahí decidís y pagás.'],
['¿Mandan a mi ciudad?','Hacen envíos en Tandil y a toda la Provincia de Buenos Aires. El costo depende de dónde estés y te lo dicen antes de pagar.'],
['¿Para cuántos alcanza?','Las picadas dicen para cuántas personas son: dos, tres o cuatro. En los combos ves todo lo que traen; cuánto pesa cada cosa te lo dicen al confirmar el pedido.'],
['¿Se puede regalar?','Sí. El Ramo regalo, la Abuela Tere y la Brochette son los que mejor quedan para llegar con algo en la mano.'],
['¿También se come ahí?','Sí, tiene bar con mesas adentro y en el patio. La carta con precios está más abajo, en Para venir a comer.']];
