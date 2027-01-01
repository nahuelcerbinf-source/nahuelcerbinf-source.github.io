/* precios y descripciones de la carta publicada en menu.fu.do/akarisushibar, leída el 1/1/2027.
   marcas: c lleva pescado crudo o ahumado, p pescado, m mariscos, q queso crema, k carne, ? consultar */
const u4=(a,b)=>[['4 piezas',a],['8 piezas',b]],u1=p=>[['',p]],nig=(a,b)=>[['2 piezas',a],['5 piezas',b]],mk=(a,b)=>[['6 piezas',a],['12 piezas',b]],tk=(a,b)=>[['1 cono',a],['2 conos',b]];
const CARTA=[
['rolls','Rolls','Arroz por fuera, relleno adentro.',[
 ['philadelphia','Philadelphia','Salmón rosado, palta y queso crema','s441',u4(15100,25700),'cpq'],
 ['newyork','New York','Salmón rosado y palta','s485',u4(15100,25700),'cp'],
 ['california','California','Kanikama, pepino y palta','s443',u4(8300,14900),'pm'],
 ['boston','Boston','Salmón rosado cocido al vapor','s445',u4(13800,24800),'p'],
 ['vegetariano','Vegetariano','Rúcula, tomate confitado y queso crema','s439',u4(8600,15000),'q'],
 ['midori','Midori','Salmón rosado con guacamole y batata frita arriba','s446',u4(23700,38700),'cp'],
 ['tartare','Tartare','Palta, pepino y queso crema, con salmón picado arriba','s442',u4(12600,20400),'cpq'],
 ['skin','Salmon Skin','Piel de salmón grillada','f79',u4(11700,20800),'p']]],
['especiales','Rolls especiales','Más relleno, envueltos en salmón o fritos.',[
 ['shrimp','Shrimp','Langostino, palta y queso crema','f113',u4(15400,24400),'mq'],
 ['ebiroll','Ebifurai roll','Langostino crocante con salsa de mostaza','f115',u4(15400,24400),'m'],
 ['rainbow','Rainbow','Salmón, palta y queso crema, envuelto en salmón','f119',u4(23700,38700),'cpq'],
 ['ebitempura','Ebi Tempura','Langostino en tempura, envuelto en salmón','f117',u4(20300,32500),'cpm'],
 ['smoke','Smoke','Langostino, palta y queso crema, envuelto en salmón ahumado','f121',u4(27500,49800),'cpmq'],
 ['sakeebi','Sake-ebi','Langostinos con salmón, envuelto en salmón ahumado y con caviar','f127',u4(27500,49800),'cpm'],
 ['tuna','Tuna Roll','Crema de atún natural','f123',u4(13500,24400),'p'],
 ['yasai','Yasai','Espinaca, zanahoria, shiitake, jengibre y brotes de soja','f125',u4(10100,17400),''],
 ['hotshrimp','Hotshrimp','Langostino y queso crema, rebozado y frito','f132',[['8 piezas',29600]],'mq'],
 ['spice','Spice salmon tempura','Salmón picante envuelto en masa de tempura','f133',[['8 piezas',30300]],'cp']]],
['piezas','Nigiris, makis y más','La pieza clásica: arroz y pescado, o alga por fuera.',[
 ['nsalmon','Nigiri de salmón','Bocado de arroz con una lonja de salmón arriba','nsal',nig(10300,21000),'cp'],
 ['nebi','Nigiri Ebi','Bocado de arroz con langostino arriba','f97',nig(11900,23800),'m'],
 ['ntamago','Nigiri Tamagoyaki','Bocado de arroz con omelette japonés','f91',nig(6500,14300),''],
 ['ntako','Nigiri Tako','Bocado de arroz con pulpo','f95',nig(13400,28200),'m'],
 ['nskin','Nigiri Salmón Skin','Bocado de arroz con piel de salmón grillada','f89',nig(7500,15800),'p'],
 ['npesca','Nigiri pesca del día','Bocado de arroz con el pescado del día','f101',nig(8000,15000),'cp'],
 ['sakemaki','Sakemaki','Rollito de alga con salmón rosado','f58',mk(13600,24100),'cp'],
 ['kappamaki','Kappamaki','Rollito de alga con pepino','f52',mk(4100,6900),''],
 ['tamagomaki','Tamagomaki','Rollito de alga con omelette japonés','f56',mk(6000,10500),''],
 ['kanimaki','Kanimaki','Rollito de alga con kanikama','f54',mk(5200,8100),'pm'],
 ['makiveg','Maki vegetariano','Rollo grande de alga con verduras de estación','f60',[['8 piezas',18800]],''],
 ['geishas','Geishas','Arrolladitos de salmón, sin arroz, con queso crema y palta','f136',[['5 piezas',26400],['10 piezas',42400]],'cpq'],
 ['tsalmon','Temaki de salmón','Cono de alga con arroz, salmón, palta y queso crema','f137',tk(17800,25800),'cpq'],
 ['tlango','Temaki de langostino','Cono de alga con arroz, langostino, palta y queso crema','f139',tk(17500,25200),'mq'],
 ['tahumado','Temaki de salmón ahumado','Cono de alga con arroz, salmón ahumado, palta y queso crema','f141',tk(20300,30500),'cpq']]],
['entradas','Entradas','Para empezar o para compartir.',[
 ['degustacion','Degustación','Gyoza, harumaki, ebifurai y dados de salmón','f15',u1(44300),'pmk'],
 ['gyoza','Gyoza de cerdo','Empanaditas japonesas','f11',[['5 piezas',13600]],'k'],
 ['gyozaveg','Gyoza vegetariana','Empanaditas japonesas de verdura','f12',[['5 piezas',13600]],''],
 ['harucarne','Harumaki de carne','Arrolladitos crocantes de carne','f10',[['4 piezas',13200]],'k'],
 ['haruveg','Harumaki de vegetales','Arrolladitos crocantes de vegetales','f309',[['4 piezas',13200]],''],
 ['ebifurai','Ebifurai','Langostinos rebozados y fritos','f13',u1(29600),'m'],
 ['karaage','Karaage','Pollo frito crocante con mayonesa de chile','f23',u1(28100),'k'],
 ['ebikushi','Ebinokushiyaki','Brochettes de langostino y panceta','f22',u1(37800),'mk'],
 ['nikuman','Nikuman','Pan al vapor relleno','f337',u1(6700),'k'],
 ['onigiri','Onigiri','Triángulo de arroz con alga. El relleno, a consultar','f283',[['2 piezas',9100]],'?'],
 ['miso','Misoshiru','Sopa de miso','f17',u1(5700),'?'],
 ['tsal','Tiraditos de salmón','Cortes finos marinados en coco y limón','f24',u1(54000),'cp'],
 ['tlan','Tiraditos de langostinos','Langostinos marinados en coco y limón','f25',u1(50300),'m'],
 ['tmix','Tiraditos mixto especial','Salmón, pulpo y langostinos marinados en coco y limón','f26',u1(70900),'cpm']]],
['cocina','Platos calientes','Woks, tempura y platos principales.',[
 ['yakimeshi','Yakimeshi','Arroz salteado con verduras y huevo. Podés sumarle carne aparte','f28',u1(17400),''],
 ['yakisoba','Yakisoba','Fideos salteados con verduras. Podés sumarle carne aparte','f29',u1(17400),''],
 ['teppanyaki','Teppanyaki','Vegetales salteados con arroz. Podés sumarle carne aparte','f27',u1(14700),''],
 ['tofusteak','TofuSteak','Tofu frito con vegetales y champiñones','f36',u1(23000),''],
 ['toriyaki','Toriyaki','Pollo con salsa teriyaki, champiñones y vegetales','f37',u1(24500),'k'],
 ['butayaki','Butayaki','Cerdo con salsa de jengibre y vegetales','f42',u1(24100),'k'],
 ['nikuyaki','Nikuyaki','Lomo con salsa tonkatsu y vegetales','f38',u1(33800),'k'],
 ['ebikarai','Ebikarai','Langostinos picantes con cebolla','f41',u1(30800),'m'],
 ['seafood','Sea Food','Frutos de mar con salsa de coco y vegetales','f39',u1(33800),'m'],
 ['tonkatsu','Tonkatsu','Milanesa de cerdo rebozada en panko','f50',u1(21600),'k'],
 ['yakizake','Yakizake','Salmón a la plancha con teriyaki, vegetales y arroz','f47',u1(55000),'p'],
 ['tempveg','Tempura de vegetales','Vegetales fritos en masa liviana','f43',u1(22800),''],
 ['templan','Tempura de langostinos','Langostinos fritos en masa liviana','f45',u1(52400),'m'],
 ['tempmix','Tempura mixta','Vegetales, langostinos y salmón fritos en masa liviana','f46',u1(72400),'pm']]],
['ramen','Ramen','Se sirve solo en el salón.',[
 ['rmisso','Misso Ramen','','',u1(23400),'?',1],['rshoyu','Shoyu Ramen','','',u1(23400),'?',1],['rtonkotsu','Tonkotsu Ramen','','',u1(23400),'?',1],['rveg','Misso vegetariano Ramen','','',u1(23400),'',1]]],
['postres','Postres','De su propia pastelería.',[
 ['degakari','Degustación Akari','Dos bochas de helado, dorayaki, manju y otras delicias','f157',u1(21300),''],
 ['kyoto','Torta Kyoto','Chocolate blanco, coco, arándanos y frutos rojos','f159',u1(12400),''],
 ['lemon','Lemon Roll','Bizcochuelo con crema de limón y merengue','f162',u1(12400),''],
 ['matcha','Matcha','Mousse de té verde y chocolate blanco','f166',u1(12400),''],
 ['cheese','Cheesecake japonés','Esponjoso, distinto al de siempre','f164',u1(12400),''],
 ['mango','Mango y maracuyá','Mousses con bizcochuelo de vainilla','f165',u1(12400),''],
 ['panda','Choco Panda','Mousse de chocolate blanco y negro','f161',u1(12400),''],
 ['azafran','Choco Azafrán','Mousse de chocolate con alma de azafrán','f160',u1(12400),''],
 ['moka','Moka','Mousse de café y chocolate','f163',u1(12400),'']]],
['bebidas','Para tomar','',[
 ['agua','Agua 500 cc','Con gas o sin gas','',u1(5200),''],['pepsi','Gaseosa 500 cc','Línea Pepsi','',u1(5200),''],['h2o','Agua saborizada','Pomelo, limón o manzana','',u1(5200),''],['jugo','Jugo Los Naranjos','Naranja, con frutilla, o limón, menta y jengibre','',u1(6800),''],
 ['corona','Corona porrón','','',u1(7400),''],['stella','Stella Artois porrón','','',u1(7400),''],['sapporo','Sapporo lata','Cerveza japonesa, según haya','',u1(11500),''],['sake','Jarrito de sake 180 ml','Tibio o frío, según haya','',u1(15400),'']]]];
/* portada: cada roll con sus partes. x, y, ancho en % del roll; dx, dy a dónde se abre */
const ABRE=[
 {id:'philadelphia',n:'441',r:556/536,p:[['salmon','Salmón rosado',21.94,51.12,55.4,62,34,9],['palta','Palta',49.28,27.61,25.36,56,-36,14],['queso','Queso crema',20.68,27.24,33.45,-62,-30,-12]]},
 {id:'california',n:'443',r:615/600,p:[['kani','Kanikama',46.02,23.33,35.93,60,-14,10],['palta','Palta',20.33,20.5,27.8,-58,-32,-14],['pepino','Pepino',20.49,44.67,51.54,-58,40,-8]]},
 {id:'vegetariano',n:'439',r:605/595,p:[['rucula','Rúcula',20.5,22.69,60.17,-66,-26,-9],['tomate','Tomate confitado',47.11,44.2,36.86,62,-22,12],['queso','Queso crema',32.56,62.02,47.27,48,48,7]]}];
const COMBOS=[[10,0,6,4,28000,32400],[15,3,6,6,38500,45900],[30,6,16,8,70900,89000],[45,6,28,11,107300,127900]];
const RESENAS=[['Stella',5,'El salmón es salmón de verdad, no viene triturado como en otros lados donde no sabés qué estás comiendo.'],['Maria Cecilia Flores',5,'Era su primera vez con comida japonesa. Recomienda empezar por las degustaciones.'],['Jose Alessandroni',5,'En Diagonal 74 la moza les explicó todo. Pidieron ramen y un wok con mariscos.'],['López Bozzolo',5,'Compró un combinado de 30 piezas: productos frescos y piezas grandes, bien armadas.'],['Paola Calderón',5,'Para ella es el de más variedad de La Plata: no es solo rolls, hay muchos otros platos.'],['Gisela R.',5,'Lo preparan a la vista, con buen tamaño y mucho relleno. También destaca la atención.'],['Felicitas Rebella',5,'Un tonkatsu y 12 piezas, todo muy abundante. Le dieron ganas de probar la carta entera.'],['Paul Chen',5,'El ramen vegetariano le pareció espectacular, y el servicio impecable.']];
