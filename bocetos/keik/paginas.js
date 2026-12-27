TIENDA.paginas={sobre:{img:'p26_0',col:'#8e0000',ac:'#f6d9d3',h1:'Pastelería vegana en Martínez',p:'Dulces que cuidan a los animales y se disfrutan con todos los sentidos.',cta:['Ver lo que hay para pedir','#/'],nota:['Sobre Keik, con fotos','Hoy es un solo bloque de texto, sin fotos ni botón.'],
 bloques:[
 {h:'Lo que nos importa',img:'p4_0',p:['Ingredientes de primera calidad, elegidos con cuidado, y una presentación prolija.','La idea es mostrar que lo vegano puede ser igual de rico, o más, que lo de siempre.']},
 {frase:'Sabor que sorprende, conciencia que inspira.'},
 {h:'El local',img:'p22_0',inv:1,p:['Estamos en Córdoba 804, Martínez.','En la web se pide con anticipación. Para retirar en el día, preguntá el catálogo por WhatsApp.']}]},
personalizadas:{img:'p11_0',col:'#4a261c',ac:'#f3d3b8',h1:'Tortas personalizadas',p:'Una torta pensada para vos y para tu festejo, toda vegana.',cta:['Pedir una torta','#/contacto'],nota:['El pedido, paso a paso','Hoy hay que leer un párrafo largo en una ficha sin precio. Además ahí el mail está escrito como "vegan@".'],
 bloques:[
 {h:'Qué mandar',lista:[['1','La fecha del evento.'],['2','Cuántas personas son.'],['3','Uno o más diseños de referencia: foto, idea o temática.']]},
 {h:'Bizcochuelo y relleno',img:'p8_0',p:['Bizcochuelo de vainilla, limón o chocolate.','Rellenos: dulce de leche, mousse de chocolate, crema de limón, mousse de maní, crema de café o crema con duraznos, frutillas, chocolate, praliné u Oreo.','Si querés otro relleno, comentalo.']},
 {h:'Para acompañar',img:'p28_0',inv:1,p:['Podés sumar cupcakes, cookies decoradas o una mesa dulce con la misma temática.','Se confirma con el 50% al reservar y el resto un día antes de la entrega.']}]},
eventos:{img:'p17_1',col:'#8e0000',ac:'#ffe3b5',h1:'Mesa dulce para eventos',p:'Cumpleaños, casamientos, reuniones de trabajo, bautismos y más.',cta:['Pedir presupuesto','#/contacto'],nota:['Una página para pedir presupuesto','El menú dice "Catering / Eventos" y la página aparece sin texto. Acá está cómo se pide.'],
 bloques:[
 {h:'Lo que más eligen',img:'p24_0',p:['Tortas enteras o personalizadas, mix de bocaditos, shots dulces, budines y alfajorcitos.']},
 {h:'Qué contarnos',lista:[['Cuándo y dónde','Fecha, horario, lugar y cuánto dura.'],['Qué festejan','Cumpleaños, casamiento, reunión u otra cosa.'],['Cuántos son','Adultos y chicos.'],['Qué necesitan','Preferencias, por ejemplo opciones sin gluten.']]},
 {frase:'Se confirma una semana antes, con el 50% del presupuesto.'}]}};
TIENDA.mejoras={intro:'Usé tus fotos, tus productos y tus precios de hoy. Esto es lo que cambia, y por qué le hace más fácil comprar a tu cliente.',puntos:[
['La torta crece con la mesa','La portada es un carrusel y unos carteles. No se ve ningún producto con precio.','Se elige cuántos son y la torta se agranda a escala, con porciones, precio y botón.','Quien llega desde Instagram ya puede elegir.','#/'],
['Sin gluten, sin confusiones','Lo de celíacos está repartido entre nombres en mayúsculas y descripciones.','Se marca si alguien evita el gluten y quedan solo las opciones que sirven.','Se decide sin escribir para preguntar, y sin confundirse.','#/'],
['Porciones a la vista','El nombre dice "Disponible en 3 tamaños" y las porciones están en un desplegable.','Cada botón dice el tamaño y para cuántos alcanza.','Elegir según los invitados es lo primero que se hace.','#/p/carrot'],
['Tu 5,0 de Google','La tienda no muestra ninguna opinión.','El puntaje está en la portada, en cada producto y antes de pagar.','Quien no probó, confía más.','#/'],
['El pedido del día','Que hay catálogo por WhatsApp para retirar en el día se dice en un cartel del carrusel.','Tiene su bloque fijo con un botón.','La venta urgente no se pierde.','#/'],
['Eventos con instrucciones','La página de Catering aparece sin texto.','Explica qué mandar, cuándo confirmar y cuánto se seña.','Los pedidos grandes llegan completos.','#/eventos'],
['Para revisar','La cheesecake dice "2 tamaños" en la descripción y se venden 3, la del Brookie no aclara lo del gluten y cuatro budines no tienen foto.','Mostré los 3 tamaños con su precio y no marqué el Brookie como sin gluten.','En comida, un dato claro evita problemas.','#/p/brookie']]};
/* La torta crece: cuántos son y qué necesitan. Medidas y porciones son las de cada ficha; el gluten, lo que declara la tienda. */
TIENDA.ficha='clara';TIENDA.orden=['productos','resenas','franja','preguntas'];
const KT={n:8,g:0,t:'carrot',a:'alfacookie',
 /* id: [nombre corto, alto/ancho del recorte, dónde apoya la velita] */
 L:{carrot:['Carrot',.59,.08],matilda:['Matilda',.86,.28],mousse:['Mousse',.48,.1],chocotorta:['Chocotorta',.74,.13],cheesecake:['Cheesecake',.66,.27],dubai:['Dubai',.79,.24],brownietorta:['Brownie',.83,.14],dosmousses:['Dos Mousses',.5,.07]},
 apto:['alfacookie','chips','trufas','browniesg','keto']};
const ktMax=v=>+v.t.match(/\d+$/)[0],ktTam=(id,n=KT.n)=>prod(id).v.findIndex(v=>ktMax(v)>=n),ktVa=id=>(KT.g==0||KT.g==1&&prod(id).cat=='gluten')&&ktTam(id)>=0,ktCm=()=>[14,18,22][Math.max(0,ktTam(KT.t))];
function ktCorte(tot,n){const P=a=>[50+46*Math.sin(a),50-46*Math.cos(a)].map(x=>x.toFixed(1)).join(' ');return `<svg class="kt-corte" viewBox="0 0 100 100" role="img" aria-label="Cortada en ${tot}: comen ${n}">${Array.from({length:tot},(_,i)=>`<path d="M50 50L${P(i/tot*2*Math.PI)}A46 46 0 0 1 ${P((i+1)/tot*2*Math.PI)}Z" class="${i<n?'si':''}"/>`).join('')}</svg>`}
function ktCard(){if(KT.g==2){const p=prod(KT.a),v=p.v[0];return `<p class="kt-av">No hay torta apta para celíacos. Para esa persona, Keik tiene esto.</p><h2>${p.n}</h2><p class="kt-med">${p.corta}</p><p class="precio">${plata(v.p)}</p><div class="kt-esp"><button class="btn" data-hadd>Agregar al carrito</button></div><a class="lk" href="#/p/${p.id}">Ver la ficha</a>`}
 const p=prod(KT.t),k=ktTam(KT.t),v=p.v[k],m=ktMax(v),s=m-KT.n;return `<h2>${p.n}</h2><p class="kt-med"><b>${v.t.split(', ')[0]}, ${ktCm()} cm</b> ${v.t.split(', ')[1]} porciones</p><p class="precio">${plata(v.p)}</p><div class="kt-esp"><button class="btn" data-hadd>Agregar al carrito</button></div><div class="kt-por">${ktCorte(m,KT.n)}<p>Cortada en ${m}.<br>${s>0?`Comen ${KT.n} y ${s==1?'sobra 1':'sobran '+s}.`:'Una para cada uno.'}</p></div>${KT.g==1?'<p class="kt-ojo">No apta para celíacos: puede tener contaminación cruzada.</p>':''}<a class="lk" href="#/p/${p.id}" data-pre="${p.id},${k}">Ver la ficha</a>`}
const ktVela=()=>`<svg viewBox="0 0 80 96" aria-hidden="true"><path class="ll" d="M40 3C48 14 51 19 46 26C43 31 36 31 33 26C29 19 34 15 40 3Z"/><path d="M40 27V44" stroke="#3a1512" stroke-width="3"/><text x="40" y="90" text-anchor="middle">${KT.n}</text></svg>`;
const ktEstilo=()=>`--f:${ktCm()/22};--al:${KT.L[KT.t][1]};--v:${KT.L[KT.t][2]}`,ktEn=(n,i)=>KT.n<=n&&KT.n>[0,6,12][i];
function ktAjusta(){if(KT.g<2&&!ktVa(KT.t))KT.t=Object.keys(KT.L).find(ktVa)}
TIENDA.portadaHtml=()=>{ktAjusta();return `<div class="kt w" data-g="${KT.g}">
<div class="kt-izq"><h1>Tortas veganas a pedido en Martínez</h1><p class="kt-baj">Decí cuántos son y mirá a escala la torta que les va.</p>
<p class="et" id="kt-q">¿Cuántos van a comer?</p><div class="kt-num" role="group" aria-labelledby="kt-q"><button data-kn="-1" aria-label="Una persona menos">−</button><output aria-live="polite">${KT.n}</output><button data-kn="1" aria-label="Una persona más">+</button><span>${[6,12,20].map((n,i)=>`<button data-ks="${n}" aria-pressed="${ktEn(n,i)}">Hasta ${n}</button>`).join('')}</span></div>
<p class="et" id="kt-e">¿Alguien evita el gluten?</p><div class="kt-g" role="group" aria-labelledby="kt-e">${['Comen de todo','Sin gluten','Hay un celíaco'].map((t,i)=>`<button data-kg="${i}" aria-pressed="${KT.g==i}">${t}</button>`).join('')}</div>
<p class="kt-al">¿Frutos secos, maní o soja? Preguntá por WhatsApp antes de pedir.</p>${nota(...T.hero.nota)}</div>
<div class="kt-esc"><div class="kt-torta" style="${ktEstilo()}"><i class="kt-plato"></i><img src="img/t-${KT.t}.webp" alt="${prod(KT.t).n}"><div class="kt-vela">${ktVela()}</div><p class="kt-regla"><span>${ktCm()} cm</span></p></div>
<ul class="kt-apto">${KT.apto.map(id=>`<li><button data-ka="${id}" aria-pressed="${id==KT.a}">${im(prod(id).v[0].i,'','eager')}<span>${prod(id).n.replace(' sin gluten','')}</span></button></li>`).join('')}</ul></div>
<div class="kt-card" aria-live="polite">${ktCard()}</div>
<div class="kt-fila" role="group" aria-label="Elegí la torta">${Object.entries(KT.L).map(([id,c])=>`<button data-kt="${id}" aria-pressed="${id==KT.t}" ${ktVa(id)?'':'hidden'}><img src="img/t-${id}.webp" alt=""><span>${c[0]}</span></button>`).join('')}<a href="#/p/lemonred" data-pre="lemonred,${Math.max(0,ktTam('lemonred'))}" ${KT.g==0?'':'hidden'}><img class="red" src="img/p6_0.webp" alt=""><span>Lemon Red</span></a></div></div>`};
function ktPon(){ktAjusta();$('.kt').dataset.g=KT.g;const t=$('.kt-torta'),i=$('img',t);t.style.cssText=ktEstilo();i.src=`img/t-${KT.t}.webp`;i.alt=prod(KT.t).n;$('.kt-vela').innerHTML=ktVela();$('.kt-regla span').textContent=ktCm()+' cm';$('.kt-num output').textContent=KT.n;$('.kt-card').innerHTML=ktCard();
 $$('[data-kt]').forEach(b=>{b.hidden=!ktVa(b.dataset.kt);b.setAttribute('aria-pressed',b.dataset.kt==KT.t)});const l=$('.kt-fila a');l.hidden=KT.g!=0;l.dataset.pre='lemonred,'+Math.max(0,ktTam('lemonred'));
 $$('[data-kg]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.kg==KT.g));$$('[data-ka]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.ka==KT.a));$$('[data-ks]').forEach((b,i)=>b.setAttribute('aria-pressed',ktEn(+b.dataset.ks,i)))}
document.addEventListener('click',e=>{const t=e.target.closest('#hero button');if(!t)return;const d=t.dataset;
 if('hadd' in d){e.stopPropagation();const id=KT.g==2?KT.a:KT.t;sumar(prod(id),KT.g==2?0:ktTam(id),1);return}
 if(d.kn)KT.n=Math.min(20,Math.max(2,KT.n+ +d.kn));else if(d.ks)KT.n=+d.ks;else if(d.kg)KT.g=+d.kg;else if(d.kt)KT.t=d.kt;else if(d.ka)KT.a=d.ka;else return;ktPon()},true);

/* recuadro que lleva a la página del porqué */
TIENDA.secciones={...(TIENDA.secciones||{}),porque:()=>`<section class="porq"><div class="w"><a href="porque/"><span><b>¿Por qué cambié cada cosa?</b>Tu tienda de hoy y la propuesta, lado a lado. Son cuatro cambios.<i>Ver el porqué</i></span><img src="porque/h1.webp" alt="" loading="lazy"><img src="porque/a1.webp" alt="" loading="lazy"></a></div></section>`};
TIENDA.orden.splice(TIENDA.orden.indexOf('preguntas'),0,'porque');
