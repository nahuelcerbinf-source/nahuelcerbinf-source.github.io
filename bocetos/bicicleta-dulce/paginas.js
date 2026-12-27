TIENDA.contacto={h:'Escribinos',p:'Contanos para quién es, qué le gusta y para qué día lo querés.',datos:[['WhatsApp','11 3031-4307'],['Horario','De lunes a lunes, de 8 a 18.'],['Envíos','Capital y GBA.'],['Pago en persona','En Villa Urquiza.']]};
TIENDA.paginas={historia:{img:'prem3',col:'#1d6a61',ac:'#c9f1ea',h1:'Hola, soy Laura',p:'Creé Bicicleta Dulce para sorprender de una manera distinta a alguien especial.',cta:['Ver los desayunos','#/'],nota:['Tu historia suma confianza','Hoy está en una página de texto sola. Acá se lee con fotos y termina en un botón.'],
 bloques:[
 {h:'Un regalo que se hace entre dos',img:'mix2',p:['Vos contás sus gustos, sus favoritos y sus mañas.','Con eso se arma una idea, se le da forma y se hace realidad.']},
 {frase:'Para mantener el equilibrio hay que seguir avanzando.'},
 {h:'Por qué dulce',img:'clas2',inv:1,p:['La respuesta está adentro de cada desayuno.']}]},
pedir:{img:'clas2',col:'#a5386b',ac:'#ffd9ea',h1:'Cómo se pide',p:'Por la tienda, por WhatsApp o por teléfono.',cta:['Escribir','#/contacto'],nota:['Todo para reservar, en un lugar','Los datos estaban en dos páginas largas. Acá quedan en pasos.'],
 bloques:[
 {h:'En tres pasos',lista:[['1','Elegís el desayuno y la temática.'],['2','Reservás con 48 horas, cuanto antes mejor.'],['3','Decís el horario, con media hora a cuarenta minutos de margen.']]},
 {h:'El envío',img:'mix2',p:['Llega a toda la Capital y GBA, también muy temprano.','El costo se consulta según la dirección.']},
 {h:'El pago',lista:[['Efectivo','10% de descuento, al recibir o en Villa Urquiza.'],['Transferencia','Los datos se pasan al reservar.'],['Mercado Pago','Con 10% de recargo.'],['Desde afuera','PayPal o Western Union, con 7,5% de recargo.']]}]},
tematica:{img:'love2',col:'#8a5708',ac:'#fff0b8',h1:'Tu temática',p:'Cumpleaños, aniversario o un mimo porque sí.',cta:['Contar mi idea','#/contacto'],nota:['Una página para lo que más te distingue','El diseño a pedido sin costo merece su propio lugar.'],
 bloques:[
 {h:'Dos formas de elegir',img:'prem3',p:['Primero el desayuno que va con sus gustos y después la temática.','O al revés: primero la temática y después vemos a qué caja se adapta.']},
 {h:'Si no está, se diseña',img:'sor2',inv:1,p:['El diseño personalizado no tiene costo adicional.','Las temáticas especiales se consultan antes, porque se imprimen en gráfica.']}]}};
TIENDA.mejoras={intro:'Usé tus fotos, tus productos y tus precios de hoy. Esto es lo que cambia, y por qué le hace más fácil comprar a tu cliente.',puntos:[
['Se puede comprar desde la portada','La portada es un banner que pasa solo y los precios aparecen bajando.','El desayuno clásico, su precio y el botón están en la primera pantalla.','Quien llega desde Instagram ya puede elegir.','#/'],
['Comparar qué trae cada uno','Lo que incluye cada desayuno está en un texto largo, dentro de cada ficha.','Una tabla muestra las cajas lado a lado, con su precio.','Se decide sin abrir diez páginas.','#/'],
['Tus 523 reseñas','La tienda no muestra ninguna opinión.','El 5,0 de Google aparece en la portada, en cada producto y antes de pagar.','Quien regala necesita saber que va a llegar bien.','#/'],
['Menos fichas repetidas','Hay 96 productos, con muchos globos, cuadros y chocolatines casi iguales.','Una ficha por cosa, con el modelo a elegir adentro.','Se encuentra lo que se busca.','#/p/cuadro'],
['Elegir el día','El día se arregla después, por mensaje.','En la ficha se marca el día y ya se sabe cómo sigue.','Es un regalo con fecha: es lo primero que se piensa.','#/p/clasico'],
['Sumar a la sorpresa','Los adicionales están en otra sección y se llega con un link dentro del texto.','Al agregar un desayuno se ofrece un globo.','Cada venta puede sumar algo más.','#/p/premium'],
['Para revisar','Hay productos del Día de la Madre 2026 destacados en diciembre.','Los dejé afuera de la muestra.','Una portada al día da sensación de negocio activo.','#/']]};

/* Portada: la bicicleta del logo lleva la tarjeta con el nombre hasta el desayuno elegido.
   El nombre vive solo en esta variable: no se guarda ni se manda a ningún lado. */
const BD={oc:[['Cumpleaños','premium','¡Feliz cumple,','prem2'],['Aniversario','amor','Feliz aniversario,','amor1'],['Para los chicos','infantil','¡Sorpresa,','inf2'],['Un mimo porque sí','clasico','Un mimo para','clas2']],i:0,nom:'',rueda:false};
const bdEsc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
TIENDA.portadaHtml=()=>{const [,id,frase,foto]=BD.oc[BD.i],p=prod(id),v=p.v[0],r=BD.rueda;BD.rueda=false;
return `<div class="bd w${r?' rueda':''}"><div class="bd-t"><h1>${T.hero.h1}</h1><p class="bd-s">Con tu dedicatoria, en Capital y GBA. Se reservan con 48 horas.</p>
<div class="bd-oc" role="group" aria-label="¿Para qué ocasión?">${BD.oc.map((o,i)=>`<button data-oc="${i}" aria-pressed="${i==BD.i}">${o[0]}</button>`).join('')}</div>
<label class="bd-n"><span>¿Cómo se llama?</span><input id="bd-nom" maxlength="14" autocomplete="off" placeholder="Escribí su nombre" value="${bdEsc(BD.nom)}"></label></div>
<div class="bd-e"><div class="bd-via" data-corte="libre"><div class="bd-tj"><i class="bd-broche" aria-hidden="true"></i><small>${frase}</small><b id="bd-tn">${bdEsc(BD.nom)||'su nombre'}</b></div>${im('bici','La bicicleta de Bicicleta Dulce','eager')}</div>
<a class="bd-foto" href="#/p/${id}" data-pre="${id},0">${im(foto,p.n,'eager')}</a></div>
<div class="bd-c"><div><p class="bd-p">${p.n}</p><p class="precio">${plata(v.p)}</p></div><button class="btn" data-hadd>Regalar este desayuno</button><p class="bd-m">${p.corta}. <a href="#/p/${id}" data-pre="${id},0">Ver qué trae</a></p></div>
${nota(...T.hero.nota)}</div>`};
document.addEventListener('click',e=>{const t=e.target.closest('#hero [data-oc],#hero [data-hadd]');if(!t)return;e.stopPropagation();
 if('hadd' in t.dataset)sumar(prod(BD.oc[BD.i][1]),0,1);else{BD.i=+t.dataset.oc;BD.rueda=true;redibujar(`[data-oc="${BD.i}"]`)}},true);
document.addEventListener('input',e=>{if(e.target.id!='bd-nom')return;BD.nom=e.target.value;$('#bd-tn').textContent=BD.nom.trim()||'su nombre'});
TIENDA.orden=['productos','extra','resenas','franja','preguntas'];TIENDA.grilla='limpia';TIENDA.ficha='clara';
TIENDA.hero.nota=['La portada ya vende','Hoy la portada es un banner y el primer precio aparece bajando. Acá se elige la ocasión, se ve la tarjeta con su nombre, el desayuno y cuánto sale.'];
TIENDA.mejoras.puntos[0][2]='Se elige la ocasión, la tarjeta muestra su nombre y están el desayuno, el precio y el botón.';

/* recuadro que lleva a la página del porqué */
TIENDA.secciones={...(TIENDA.secciones||{}),porque:()=>`<section class="porq"><div class="w"><a href="porque/"><span><b>¿Por qué cambié cada cosa?</b>Tu tienda de hoy y la propuesta, lado a lado. Son cuatro cambios.<i>Ver el porqué</i></span><img src="porque/h1.webp" alt="" loading="lazy"><img src="porque/a1.webp" alt="" loading="lazy"></a></div></section>`};
TIENDA.orden.splice(TIENDA.orden.indexOf('preguntas'),0,'porque');
