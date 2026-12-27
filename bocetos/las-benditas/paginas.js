TIENDA.contacto={h:'Escribinos',p:'Para preguntar un talle, un cambio o una compra por mayor.',datos:[['WhatsApp','223 582-5689'],['El local','Rivas 3378, Mar del Plata.'],['Mail','benditas.shoes1@gmail.com'],['Instagram','@lasbenditas.shoes']]};
const filasT=id=>Object.entries(TIENDA.productos.find(p=>p.id==id).tabla).map(([n,l])=>['Talle '+n,String(l).replace('.',',')+' cm de base']);
TIENDA.paginas={talles:{img:'roma2',col:'#2b3f40',ac:'#c9d4ae',h1:'Cada horma tiene su número',p:'Medí tu pie, del talón al dedo más largo, y buscalo en la tabla del modelo que te gusta.',cta:['Usar la regla','#/'],nota:['Las tablas, juntas','Hoy cada tabla está en texto al final de su ficha, y no todos los modelos la tienen.'],
 bloques:[{h:'Zueco Roma',lista:filasT('roma')},{h:'Zapatillas Ameli y Olivia',lista:filasT('ameli')},{h:'Borcego Tina',lista:filasT('tina')},
 {h:'Los demás modelos',img:'tina2',p:['Todavía no tienen la tabla cargada. Preguntá por WhatsApp antes de comprar.']}]},
historia:{img:'beni',col:'#2b3f40',ac:'#c9d4ae',h1:'Antes fuimos Pisadas del Tiempo',p:'Un emprendimiento familiar de Mar del Plata que empezó en 2010 con zuecos de madera.',cta:['Ver los zapatos','#/'],nota:['La historia, para leer','Hoy es un párrafo en mayúsculas en el medio de la portada.'],
 bloques:[{h:'De los zuecos a todo el calzado',img:'romac',p:['Empezaron con zuecos de madera, con el nombre Pisadas del Tiempo.','Hoy diseñan y fabrican zapatos, botas, zuecos y sandalias de cuero.']},
 {frase:'Cuero, diseño propio y un equipo de familia.'},
 {h:'Por mayor y por menor',img:'charo',inv:1,p:['Venden al público y también a comercios. Las condiciones por mayor se consultan por WhatsApp.']},
 {h:'Dónde estamos',lista:[['Local','Rivas 3378, Mar del Plata.'],['Envíos','A todo el país.']]}]}};
TIENDA.mejoras={intro:'Usé tus fotos, tus productos, tus precios y tus tablas de medidas. Esto es lo que cambia y cómo ayuda a vender.',puntos:[
['El talle se saca solo','La tabla de medidas está en texto suelto, al final de la ficha.','El cliente mueve la regla hasta el largo de su pie y ve el número, con el zapato y el botón al lado.','La duda del talle es lo que más frena comprar zapatos por internet.','#/'],
['Cada horma con su número','Las tablas son distintas y no hay forma de compararlas.','El mismo pie muestra su número en el zueco, la zapatilla y el borcego.','Evita pedir mal y tener que cambiar.','#/talles'],
['La portada vende','En compu, la primera pantalla es un primer plano de una foto, sin precios ni botón.','Zapato, precio, talle y botón en la primera pantalla.','Quien llega de Instagram ya puede elegir.','#/'],
['Un menú que se lee','El menú es chico, gris claro y solo dice Inicio, Productos y Contacto.','Letra oscura y más grande, con talles e historia.','Se encuentra lo que se busca.','#/historia'],
['El 20% en el precio','El descuento por transferencia aparece recién en cada ficha.','Se ve en la portada, al lado del precio.','Baja el precio que se ve antes de decidir.','#/'],
['Filtros por tipo','La portada mezcla todo en una lista muy larga.','Zuecos, botas, zapatillas y sandalias a un toque.','Se llega antes al par que se busca.','#/'],
['Para revisar','La tabla del Roma llega al 41 y se venden talles hasta el 45. Varios modelos no tienen tabla.','Lo dejé avisado en cada ficha.','Con las tablas completas, la regla sirve para todo el catálogo.','#/p/roma']]};
