TIENDA.contacto={h:'Hablemos',p:'Para reservar una picada o preguntar por algo del almacén.',datos:[['WhatsApp','3487 22-9783'],['El local','Rivadavia 501, Zárate.'],['Instagram','@fiume.almacen.gourmet'],['Facebook','Fiume Almacén Gourmet']]};
TIENDA.paginas={reservar:{img:'toscana',col:'#2f4a2c',ac:'#f3d9a4',h1:'Cómo se reserva una picada',p:'Se arma el mismo día que la retirás, con los panes recién horneados.',cta:['Ver las picadas','#/'],nota:['Una sola vez y bien claro','Hoy las instrucciones están repetidas dentro de cada ficha, y "Cómo comprar" habla de pagar en la web algo que figura sin stock.'],
 bloques:[
 {h:'Lo que hay que decir',lista:[['1','Nombre y apellido.'],['2','Qué picada y de qué tamaño.'],['3','Qué día.'],['4','Turno: mañana o tarde.']]},
 {h:'Comen o pican',img:'siciliana',p:['Cada picada dice para cuántos es, con dos números.','El primero es para cuando es la cena. El segundo, para cuando es antes de comer.']},
 {frase:'Los panes se hornean en el momento.'},
 {h:'Cómo se paga',img:'veneto',inv:1,p:['Con Mercado Pago, tarjeta de débito o crédito, o en efectivo al retirar.','La entrega se coordina por WhatsApp.']}]},
almacen:{img:'queso',col:'#7a4a22',ac:'#ffe2b0',h1:'El almacén de Rivadavia 501',p:'Fiambrería, quesería y productos gourmet, además de las picadas.',cta:['Preguntar por algo','#/contacto'],nota:['El resto también vende','Tu tienda tiene cientos de productos sin precio. Acá se cuentan los rubros, para que sepan que están.'],
 bloques:[
 {h:'Fiambres y quesos',img:'morta',p:['Mortadelas, salames y embutidos, y quesos como el Morbier o el Camembert.']},
 {h:'Lo que vas a encontrar',lista:[['Para la tabla','Conservas, snacks, aderezos, salsas y panificados.'],['Para cocinar','Pastas artesanales, aceites, vinagres, sales y especias.'],['Para lo dulce','Dulces, mermeladas y chocolates.'],['Para tomar','Vinoteca, cervezas, aperitivos, gaseosas y aguas.'],['Para regalar','Box y gift card.'],['Propuesta','Cargar precios, para que esto también se pueda pedir por la web.']]},
 {frase:'Un Box Fiume se puede armar con cualquier producto del local.'}]}};
TIENDA.mejoras={intro:'Usé tus fotos, tus picadas y tus precios de hoy. Esto es lo que cambia, y por qué le hace más fácil comprar a tu cliente.',puntos:[
['Ver qué trae','La lista de lo que lleva cada picada está aparte de la foto.','Se toca un punto sobre la foto y una banderita dice qué es.','El cliente ve lo que va a comer antes de pedir.','#/'],
['Las picadas en la portada','La portada abre con fiambres y quesos sin precio. Las picadas están más abajo.','La primera pantalla muestra una picada, su precio y el botón.','Quien llega desde Instagram ve lo que vino a buscar.','#/'],
['Pedir en vez de "Sin stock"','Las diez fichas de picadas dicen "Sin stock", aunque se piden por WhatsApp.','Se elige el día y se pide, aclarando que se confirma por WhatsApp.','"Sin stock" hace pensar que no hay, y la persona se va.','#/p/trentino'],
['La Puglia en una sola ficha','Son tres fichas casi iguales.','Una ficha, con los tres tamaños y sus precios.','Comparar en un solo lugar hace que se decida más rápido.','#/p/puglia'],
['Elegir según quién viene','Para saber cuál no lleva fiambres o cuál es sin TACC hay que entrar una por una.','En la portada se toca cuántos cenan y quién viene, y aparece la picada con su precio.','La duda se resuelve sin escribirte ni abandonar.','#/'],
['Tu 4,8 de Google','La tienda no muestra ninguna opinión.','El puntaje y las reseñas están en la portada y en cada picada.','Comida para recibir gente se compra con confianza.','#/'],
['Cómo se reserva','Las instrucciones están repetidas en cada ficha.','Tienen su página, corta y clara.','Llegan pedidos completos y hay menos ida y vuelta.','#/reservar'],
['Para revisar','Los productos del almacén no tienen precio, y "Cómo comprar" manda a usar el carrito.','Cargué solo las picadas. El resto se cuenta por rubro.','Con precios cargados, el almacén también se podría vender por la web.','#/almacen']]};

/* ---- portada: la picada vista de arriba, con banderitas ---- */
const Q={
az:['Queso azul','El de las vetas. La picada también lleva brie, Morbier y parmesano.'],
azp:['Queso azul','El de las vetas. Viene con brie, Morbier, feta y otros quesos.'],
brie:['Brie','El queso de cáscara blanca.'],
crudo:['Jamón crudo','En láminas finas, de color rojo oscuro.'],
cocido:['Jamón cocido','Las láminas rosadas, dobladas.'],
pepe:['Pepperoni','Las rodajas rojas, plegadas en abanico.'],
salame:['Salames','La picada lleva fuet y longaniza.'],
milan:['Salame Milán','De grano fino. También hay fuet y longaniza.'],
merce:['Salame mercedino','El de trozos grandes. También hay fuet y longaniza.'],
leber:['Leberwurst','En medias lunas.'],
oliva:['Aceitunas','Van en todas las picadas.'],
nuez:['Frutos secos','Vienen junto con los tomates.'],
tomate:['Tomates secos','Vienen junto con los frutos secos.'],
dip:['Dips y salsas','En cazuelitas, al lado de la tabla.'],
pan:['Panes','Variedad de panes, horneados en el momento.'],
queso:['Quesos en láminas','Entre ellos tybo, cheddar y pategrás.'],
cubos:['Quesos en cubos','Para pinchar mientras se arma el plato.'],
trufa:['Trufa de queso','La bolita con hierbas.'],
pepino:['Pepinillos','Para cortar entre queso y queso.'],
ciruela:['Ciruelas','Fruta seca, junto con higos y dátiles.'],
datil:['Dátiles','Fruta seca, junto con higos y ciruelas.'],
dulce:['Dulce artesanal','Para acompañar los quesos.']};
/* punto: [qué es, x%, y% sobre img/mesa-id.webp]; el primero arranca señalado */
const PT={
trentino:[['az',75,61],['cocido',72,21],['crudo',69,82],['pepe',18,44],['brie',70,38],['tomate',61,62],['leber',4,57],['dip',91,92]],
veneto:[['az',58,69],['crudo',36,20],['cocido',65,45],['leber',5,47],['brie',21,25],['oliva',18,40],['nuez',26,44],['dip',83,26]],
toscana:[['leber',42,29],['cocido',15,19],['pepe',36,59],['az',85,70],['pan',85,32],['cubos',55,35],['oliva',45,39],['dip',6,70]],
siciliana:[['leber',54,27],['salame',36,48],['pepe',19,77],['cubos',76,17],['brie',89,33],['nuez',86,42],['oliva',45,35],['pan',13,22]],
puglia:[['azp',61,87],['queso',32,40],['dulce',81,23],['ciruela',72,45],['pepino',60,50],['oliva',45,43],['datil',7,93],['dip',90,75]],
calabresa:[['milan',41,83],['pepe',85,61],['crudo',8,90],['cocido',55,12],['tomate',39,56],['oliva',60,63],['nuez',22,79],['pan',17,18]],
piemontesa:[['merce',42,40],['trufa',35,47],['pepe',15,42],['az',52,33],['brie',14,55],['oliva',53,45],['dip',91,24],['pan',9,10]],
romagna:[['az',80,38],['cocido',62,13],['crudo',85,58],['pepe',26,57],['salame',50,33],['brie',68,19],['tomate',70,48],['dip',94,82]]};
/* [nombre, aviso, {cenan:[picada, opción]}] */
const ES=[
['De todo','',{1:['veneto',0],2:['trentino',0],4:['toscana',0],6:['siciliana',0]}],
['No come fiambres','Quesos, fruta y dulce. No lleva fiambres ni embutidos.',{2:['puglia',0],4:['puglia',1],6:['puglia',2]}],
['Es celíaco','La tienda la publica sin TACC. Avisalo igual al reservar. Un solo tamaño.',{2:['romagna',0]}],
['Solo fiambres','Jamones, salames y embutidos. Un solo tamaño.',{2:['calabresa',0]}],
['Quesos y salames','Sin jamones. Un solo tamaño.',{1:['piemontesa',0]}]];
const PICAN={1:2,2:4,4:8,6:10};
let fm={e:0,n:2};
const sello=()=>`<span class="sello" aria-hidden="true"><img src="img/logo.webp" alt=""><small>Armada en el día</small></span>`;
TIENDA.portadaHtml=()=>{const E=ES[fm.e],[id,k]=E[2][fm.n],p=prod(id),v=p.v[k],L=PT[id];
return `<div class="fm"><div class="fm-a"><div class="cartel"><h1>Picadas armadas en el día, en Zárate</h1></div>
<p class="fm-q" id="q1">¿Cuántos cenan?</p><div class="fm-n" role="group" aria-labelledby="q1">${[1,2,4,6].map(n=>`<button data-fn="${n}" aria-pressed="${n==fm.n}" ${E[2][n]?'':'disabled'}><b>${n}</b><small>o pican ${PICAN[n]}</small></button>`).join('')}</div></div>
<div class="fm-b"><p class="fm-nom"><a href="#/p/${id}" data-pre="${id},${k}">${p.n}</a></p><p class="fm-p">${plata(v.p)}</p><button class="btn" data-hadd>Reservar</button></div>
<div class="fm-c"><p class="fm-q" id="q2">¿Alguien distinto en la mesa?</p><div class="fm-e" role="group" aria-labelledby="q2">${ES.map((x,i)=>`<button data-fe="${i}" aria-pressed="${i==fm.e}">${x[0]}</button>`).join('')}</div>${E[1]?`<p class="fm-av">${E[1]}</p>`:''}</div>
<div class="fm-f"><div class="foto">${im('mesa-'+id,p.n+' vista de arriba','eager')}${L.map(([q,x,y],i)=>`<button class="pt${i?'':' on'}${x>62?' izq':''}${y<24?' baja':''}" style="left:${x}%;top:${y}%" data-pt="${q}" aria-pressed="${!i}" aria-label="${Q[q][0]}"><i></i><span>${Q[q][0]}</span></button>`).join('')}</div>${sello()}
<p class="que" aria-live="polite"><b>${Q[L[0][0]][0]}</b><span>${Q[L[0][0]][1]}</span><em>Tocá los puntos de la tabla</em></p></div></div>`};
document.addEventListener('click',e=>{const t=e.target.closest('#hero button');if(!t)return;const d=t.dataset,h=$('#hero');
if(d.pt){$$('.pt',h).forEach(b=>{b.classList.toggle('on',b==t);b.classList.remove('clava');b.setAttribute('aria-pressed',b==t)});t.classList.add('clava');$('.que b',h).textContent=Q[d.pt][0];$('.que span',h).textContent=Q[d.pt][1];return}
if(d.fn==null&&d.fe==null&&!('hadd' in d))return;e.stopImmediatePropagation();
if('hadd' in d){const [id,k]=ES[fm.e][2][fm.n];sumar(prod(id),k,1);return}
if(d.fn!=null)fm.n=+d.fn;else{fm.e=+d.fe;const N=ES[fm.e][2];if(!N[fm.n])fm.n=+Object.keys(N)[0]}
h.innerHTML=TIENDA.portadaHtml();$(d.fn!=null?`[data-fn="${fm.n}"]`:`[data-fe="${fm.e}"]`,h).focus({preventScroll:true})});
TIENDA.orden=['productos','resenas','franja','preguntas'];TIENDA.grilla='renglones';TIENDA.ficha='clara';

TIENDA.secciones={...(TIENDA.secciones||{}),porque:()=>`<section class="porq"><div class="w"><a href="porque/"><span><b>¿Por qué cambié cada cosa?</b>Tu tienda de hoy y la propuesta, lado a lado. Son cuatro cambios.<i>Ver el porqué</i></span><img src="porque/h1.webp" alt="" loading="lazy"><img src="porque/a1.webp" alt="" loading="lazy"></a></div></section>`};
TIENDA.orden=[...TIENDA.orden.filter(x=>x!='preguntas'),'porque','preguntas'];
