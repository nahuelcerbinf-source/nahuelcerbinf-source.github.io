TIENDA.contacto={h:'Hablemos',p:'Para elegir un aroma, armar un regalo o ambientar un evento.',datos:[['WhatsApp','299 438-1210'],['Dónde estamos','El Algarrobo y Av. Los Cerezos, Neuquén.'],['Instagram','@romanella.deco'],['Envíos','A todo el país.']]};
TIENDA.paginas={historia:{img:'dif200a',col:'#46302b',ac:'#f5d9c8',h1:'Soy Joha, la fundadora de Romanella',p:'Un espacio para disfrutar de lo sencillo: velas, difusores y sprays hechos a mano en la Patagonia.',cta:['Ver los productos','#/'],nota:['Tu historia, con tus fotos','Hoy "Quiénes somos" es un texto largo, sin imágenes. Acá se lee de un vistazo.'],
 bloques:[
 {h:'Vivir más despacio',img:'vela3',p:['Romanella acompaña el movimiento slow living: parar un rato y valorar lo simple.','Una vela encendida, un ambiente que huele bien, un momento para vos.']},
 {frase:'Aromas, texturas y flores para volver a la calma.'},
 {h:'A mano y con cuidado',img:'sprayb',inv:1,p:['Las velas son de cera de soja y se vierten a mano. Toda la línea es vegana y sin crueldad animal.','Los refills vienen para que el envase se use muchas veces.']},
 {h:'Tu parte',lista:[['Propuesta','Una foto tuya en el taller y dos o tres líneas de cómo empezaste. Es lo que falta para que esta página quede completa.']]}]},
refills:{img:'rv2',col:'#5c5a45',ac:'#f3ecca',h1:'Volvé a llenar lo que ya tenés',p:'El mismo aroma, sin comprar otro envase. Hay refill para la vela, el difusor y el spray.',cta:['Ver los refills','#/p/refill-vela'],nota:['Una página que hoy no existe','El refill es la segunda compra. Si el cliente lo entiende, vuelve.'],
 bloques:[
 {h:'Para la vela',img:'rv1',p:['El kit trae 200 g de cera de soja perfumada y la mecha.','La vela nueva sale $28.750 y el refill, $18.400.']},
 {h:'Para el difusor',img:'rg2',inv:1,p:['En 250 ml, con varillas nuevas, a $24.750.','En un litro, a $78.540: rinde cuatro cargas y ahorra $20.460 contra cuatro de 250 ml.']},
 {h:'Para el spray',img:'rs1',p:['Un litro, a $63.360. Rinde cuatro sprays de 250 ml, que comprados sueltos salen $82.800.']}]}};
TIENDA.mejoras={intro:'Usé tus fotos, tus productos y tus precios de hoy. Esto es lo que cambia, y por qué le hace más fácil comprar a tu cliente.',puntos:[
['Se puede comprar desde la portada','La portada abre con un texto y los productos aparecen al bajar.','La vela, los aromas, el precio y el botón están en la primera pantalla.','Quien llega desde Instagram ve qué vendés sin tener que buscarlo.','#/'],
['A qué huele cada aroma','Hay 27 aromas con nombres como Renacer o Sororidad, y al elegirlos no dice a qué huelen.','En la portada se eligen como tiras de perfumista. En difusores y sprays, cada ficha dice las notas, y hay una página con todos por familia.','Nadie compra un aroma que no se imagina. Así lo elige sabiendo cómo huele.','#/aromas'],
['La cuota que conviene','La ficha dice "12 cuotas de $4.255", que suman $51.060 por una vela de $28.750. Arriba anunciás 3 sin interés.','Se ven el precio, las 3 cuotas sin interés y el 5% por transferencia.','Una cuota que casi duplica el precio frena. Las tuyas sin interés son una ventaja: que se vean.','#/p/vela-clasica'],
['El botón parece un botón','"Agregar al carrito" es un texto suelto al lado de la cantidad.','Es un botón grande, con color, que acompaña al bajar en el celular.','Es lo que más se tiene que ver en la página.','#/p/home-spray'],
['Tu 5,0 de Google, a la vista','Hay testimonios sin fuente, y Google no se nombra.','El 5,0 y las 48 reseñas están en la portada, en cada producto y antes de pagar.','Quien compra un aroma por internet no puede olerlo. La opinión de otros clientes ocupa ese lugar.','#/'],
['Los refills cuentan cuánto se ahorra','Están mezclados con el resto y no explican cuánto rinden.','Tienen su página, y cada uno dice cuánto sale menos.','Es la mejor razón para que alguien vuelva a comprarte.','#/refills'],
['El carrito también vende','Muestra lo que cargaste y nada más.','Avisa cuando agregás algo y ofrece el difusor para el auto con un descuento de ejemplo.','Es el momento justo para sumar algo chico.','#/p/difusor-250'],
['Para completar: el costo de envío','La tienda dice que llega en 3 o 4 días, pero no cuánto sale. En el difusor de 250 ml, Esperanza figura sin precio.','Quedó marcado "A definir", con el lugar listo para cargarlo.','Un costo que aparece al final es de los motivos más comunes para abandonar una compra.','#/p/refill-vela']]};

/* Los aromas de difusor y spray, por familia */
TIENDA.paginas.aromas={img:'dif200a',col:'#46302b',ac:'#f5d9c8',h1:'A qué huele cada aroma',p:'Los difusores, sprays y refills tienen nombre propio. Acá están las notas de cada uno.',cta:['Ver los productos','#/'],nota:['Nombres que ahora se entienden','Hoy se elige un nombre sin saber a qué huele.'],
 bloques:[...new Set(TIENDA.aromas.map(x=>x.f))].map(f=>({h:f,lista:TIENDA.aromas.filter(x=>x.f==f).map(x=>[x.n,x.d])}))};
