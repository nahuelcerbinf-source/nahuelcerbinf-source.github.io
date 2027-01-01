/* BERAMAS, Berazategui. Tienda desde cero.
DUDA: "Me mudo. ¿Entra en mi casa, y qué me falta?"
DE DÓNDE SALE: sus propios posteos: "Casa nueva... un living por armar" (dic 2026), "¡Mudanza nueva, sofá nuevo!", "Si te vas a vivir solo, hay cosas que no pueden faltar",
"elegir bien desde el principio evita arrepentimientos", y "una de las preguntas que más nos hacen": si hacen a medida.
MEDIDAS: las que ellos publicaron en Instagram. Donde no publicaron, no se pone. PRECIOS: en blanco. PLAZOS: los de su posteo "¿Cómo es comprar en BeraMas?".
m: [ancho, profundidad, alto] en cm */
const CATS=[['todo','Todo'],['living','Living'],['comedor','Comedor'],['dormitorio','Dormitorio'],['estudio','Escritorio']];
const PROD=[
{id:'nube',n:'Esquinero Nube',c:'living',i:['nube'],m:[320,250,100],g:'sofa',t:'Entran hasta 8 personas. Pana con proceso antimanchas y textura antidesgarro, patas metálicas.'},
{id:'yerna',n:'Esquinero Yerna con puff',c:'living',i:['yerna','yerna2'],m:[300,200,100],mx:'Más el puff, de 100 × 100 cm',g:'sofa',t:'Cuatro módulos y un puff suelto, que los movés como te quede mejor.'},
{id:'camastro',n:'Sofá Camastro Cama',c:'living',i:['camastro'],m:[200,90,80],g:'sofa',t:'De día es sillón y de noche, cama. Las fundas tienen cierre: las sacás y van al lavarropas.'},
{id:'black',n:'Esquinero Black',c:'living',i:['black'],g:'sofa',t:'Pana antimanchas, asientos de placa soft de alta densidad y respaldos bien acolchonados.'},
{id:'center',n:'Esquinero Center',c:'living',i:['center'],g:'sofa',t:'Amplio, con rincón redondeado. Elegís la tela, el color y las patas.'},
{id:'sofia',n:'Esquinero Sofía',c:'living',i:['sofia'],g:'sofa',t:'Uno de los más elegidos de la casa, con camastro para estirar las piernas.'},
{id:'circular',n:'Esquinero Circular',c:'living',i:['circular','living'],g:'sofa',t:'El rincón curvo suma un lugar más, justo donde siempre se pierde espacio.'},
{id:'fabri',n:'Sofá Fabri con puff',c:'living',i:['fabri'],g:'sofa',t:'Pensado para ambientes más chicos: ponés el puff adelante y tenés un camastro.'},
{id:'eleonor',n:'Rack Eleonor',c:'living',i:['eleonor','eleonor2'],m:[180,40,70],g:'mueble',t:'Paraíso y laqueado blanco, con 2 cajones y 2 puertas.'},
{id:'homecity',n:'Rack flotante Home City',c:'living',i:['homecity'],m:[180,0,160],g:'mueble',t:'Va colgado a la pared. MDF laqueado en el color que elijas, con 3 espacios abiertos y 2 cerrados.'},
{id:'elevable',n:'Mesa ratona elevable de paraíso',c:'living',i:['jana'],g:'mueble',t:'La tapa sube hasta donde estás sentado: sirve para comer o trabajar desde el sillón.'},
{id:'elevable2',n:'Mesa ratona elevable con blanco',c:'living',i:['parma'],g:'mueble',t:'Sube la tapa y abajo queda lugar para guardar.'},
{id:'listones',n:'Mesa ratona redonda de listones',c:'living',i:['florencia'],g:'mueble',t:'Redonda y sin puntas, para pasar cómodo alrededor.'},
{id:'poltrona',n:'Poltrona Circular',c:'living',i:['poltrona'],g:'sofa',t:'Tapizada en pana, con respaldo firme y curvo. Elegís tela y color.'},
{id:'poltrona2',n:'Poltrona tapizada',c:'living',i:['castor'],g:'sofa',t:'Respaldo envolvente y patas de madera. Elegís tela y color.'},
{id:'doblecubo',n:'Mesa extensible Doble Cubo',c:'comedor',i:['dobrecubo'],m:[160,90],mx:'Abierta, 200 × 90 cm',g:'mueble',t:'Enchapada en paraíso. En la foto, con las sillas Luana, de paraíso macizo y tapizado a elección.'},
{id:'redonda',n:'Mesa redonda con base de listones',c:'comedor',i:['redonda'],g:'mueble',t:'Tapa blanca y pie de madera al medio, así nadie choca con las patas.'},
{id:'exxe',n:'Juego de comedor EXXE',c:'comedor',i:['exxe'],m:[160,90],g:'mueble',t:'Mesa de vidrio con base cromada y laqueada, y 6 sillas tapizadas en chenille gris.'},
{id:'nordica',n:'Mesa nórdica redonda',c:'comedor',i:['nordica'],g:'mueble',t:'Para ambientes chicos: se circula mejor que con una rectangular. Viene en distintas medidas.'},
{id:'julia',n:'Silla Julia',c:'comedor',i:['silla','julia'],g:'mueble',t:'Madera con respaldo de tablitas y asiento tapizado en tela antimanchas.'},
{id:'italy',n:'Vajillero Italy',c:'comedor',i:['italy'],g:'mueble',t:'Paraíso y blanco, con puertas de vidrio esmerilado. También arma un rincón de café.'},
{id:'respaldo',n:'Respaldo capitoné',c:'dormitorio',i:['respaldo'],mx:'Se hace del ancho de tu cama',g:'sofa',t:'Tapizado y con botones. Elegís medida, tela y color.'},
{id:'paloma',n:'Mesa de luz Paloma',c:'dormitorio',i:['mesaluz'],g:'mueble',t:'Tres cajones, patas nórdicas y terminación a elección.'},
{id:'comoda',n:'Cómoda de seis cajones',c:'dormitorio',i:['comoda'],g:'mueble',t:'Seis cajones anchos en blanco y madera. Elegís terminación y medida.'},
{id:'tocador',n:'Tocador con espejo y luces',c:'dormitorio',i:['tocador'],g:'mueble',t:'Espejo con luces, cajones a los dos lados y banquito que se guarda abajo.'},
{id:'rex',n:'Escritorio Rex',c:'estudio',i:['rex','rex2'],m:[120,45,90],g:'mueble',t:'Enchapado en paraíso natural, con cajones laqueados en blanco.'}];
/* cuartos de la casa: w ancho, d fondo, en metros */
const CUARTOS=[
{id:'living',n:'El living',w:4.5,d:4.5,op:['nube','yerna','camastro'],mas:'eleonor',masT:'Con el rack Eleonor enfrente'},
{id:'comedor',n:'El comedor',w:3.5,d:3.5,op:['doblecubo','exxe']},
{id:'dormitorio',n:'El dormitorio',w:3.5,d:3.5,op:[140,160,180]},
{id:'estudio',n:'El escritorio',w:3,d:2.5,op:['rex']}];
const OPI=[['Ariel R.',5,'Linda atención y muebles de calidad. Le hacen cuotas; los precios no le parecieron bajos, pero los recomienda.','hace un mes'],
['Maximiliano M.',5,'Lo atendió Miguel, un groso. Buen precio y muy buena calidad.','hace 2 años'],
['Soledad P.',5,'Compra siempre ahí: le encantan los muebles y dice que son responsables.','hace 3 años'],
['Omar S.',5,'Muy buen ambiente y excelente atención.','hace 3 años'],
['Graciela G.',5,'Excelente calidad y excelente atención.','hace 4 años'],
['Norma A.',5,'Buena atención y precios acordes.','hace 4 años'],
['Sergio M.',4,'Fue a mirar: muy buena atención, y los muebles se ven de buena calidad.','hace 4 años'],
['Mirta S.',5,'Muy buenos precios y buena atención.','hace 5 años'],
['Adriana D.',4,'Muchos muebles, variados y buenos.','hace 5 años'],
['Miriam B.',4,'El vendedor, muy atento. De contado, buenos precios.','hace 6 años'],
['Jesica B.',5,'Le explicaron muy bien cómo elegir un sillón a su medida.','hace 7 años']];
const MAPA='https://www.google.com/maps/search/?api=1&query=BeramasSillones+Av.+Mitre+1110+Berazategui';
const ENT=[['r','Lo paso a buscar','Av. Mitre 1110, Berazategui'],['b','Envío a Berazategui centro','Gratis'],['p','Envío al resto del país','Te pasan el costo según tu zona']];
const FAQ=[['¿Y si en mi casa no entra?','Se hace a tu medida. Pasás el ancho y el fondo que tenés y te lo fabrican de ese tamaño.'],
['¿Puedo elegir la tela y el color?','Sí. También las patas en varios modelos. Hay telas antimanchas y antidesgarro.'],
['¿Cuánto tarda?','Los sofás, entre 20 y 30 días desde que señás. Los muebles, entre 25 y 40. Algunos modelos están listos para entregar: consultá antes de encargar.'],
['¿Cómo se paga?','Dejás una seña para empezar la fabricación y pagás el resto al coordinar la entrega. Las cuotas y los medios de pago te los confirman con el precio.'],
['¿Tiene garantía?','Los sofás tienen 5 años de garantía en la estructura.'],
['¿Puedo ir a probarlo?','Sí, el local está en Av. Mitre 1110, Berazategui.'],
['¿Cómo sé que les escribo a ellos?','El Instagram es @beramassillones y los WhatsApp que publican son 11 3018-0031 y 221 617-4932. Si te escribe otra cuenta pidiendo plata, no les pagues.']];
