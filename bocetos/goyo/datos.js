const PIZZAS=[
['margherita','Margherita',22000,'Mozzarella, salsa de tomate y albahaca.'],
['jamon','Jamón y Morrones',29000,'Jamón cocido natural, morrones asados, salsa de tomate y mozzarella.'],
['pepperoni','Pepperoni',29000,'Pepperoni, stracciatella y salsa de tomate.'],
['mortadela','Mortadela y Pesto',29000,'Mortadela, pesto de albahaca con nueces y stracciatella.'],
['cebollas','Cebollas',25000,'Cebolla criolla, cebolla morada, ciboulette y mozzarella.'],
['pera','Pera y Queso Azul',25000,'Peras, miel cítrica, queso azul, ciboulette y mozzarella.'],
['papa','Papa y Romero',25000,'Papa, romero, crema de ajo, aceite de oliva y mozzarella.'],
['tres-quesos','Tres Quesos',29000,'Parmesano, provolone ahumado, mozzarella y sweet chilli.'],
['provolone-ahumado','Provolone Ahumado',27000,'Provolone ahumado, mozzarella y salsa de tomate.'],
['tomate','Tomate y Ajo',25000,'Tomates, aceite de ajo, salsa de tomate y mozzarella.'],
['singluten','Chica Sin Gluten',28000,'Se arma del gusto que quieras. No es apta para celíacos.']
].map(([id,n,p,d])=>({id,n,p,d}));
const EXTRAS=[
{id:'jamon',n:'Jamón',p:4500,im:'adicional-jamon',w:27,pos:[[34,33,-12],[67,36,70],[37,68,160],[68,68,250]]},
{id:'morron',n:'Morrón',p:4500,im:'adicional-morron',w:19,pos:[[51,20,0],[21,50,80],[51,51,200],[80,52,140],[52,81,300]]}];
const CARTA=[
['Empanadas','De a una, las que quieras.',[
['e-carne','Carne',4200,'Cortada a cuchillo.','empanada-carne'],['e-jyq','Jamón y queso',4000,'Jamón natural y queso.','empanada-jamon-y-queso'],['e-cebolla','Queso y cebolla',4000,'Queso y cebolla asada.','empanada-queso-y-cebolla'],['e-especial','Especial',4000,'La especial de la semana.','']]],
['Para picar','Mientras sale la pizza.',[
['papas','Papas rejilla',14000,'Con crema ácida y parmesano.','papas-rejilla'],['croquetas','Croquetas de hongos',15000,'Con romesco y alioli. Contiene almendras.','croquetas-de-hongos'],['esparragos','Espárragos',16000,'Con stracciatella, lima y merkén.','esparragos'],['olivas','Olivas rellenas',14000,'Con yogurt natural casero.','olivas-rellenas'],['babaganush','Babaganush',12000,'Con ciboulette y duka. Contiene sésamo y frutos secos.','babaganush'],['faina','Fainá',4500,'Clásica, de garbanzos.','faina-mas-tostada'],['naan','Pan naan',3000,'Contiene sésamo.','adicional-pan-naan']]],
['Postres','Para cerrar la noche.',[
['tiramisu','Tiramisú',15000,'Con mascarpone y cacao.','tiramisu'],['mousse','Mousse de chocolate',15000,'Semiamargo, con almendras, oliva y sal marina.','mousse-de-chocolate'],['membrillo','Queso y membrillo',9000,'Queso criollo con membrillo.','queso-y-dulce-membrillo'],['batata','Queso y batata',9000,'Queso fresco con batata.',''],['cookies','Ginger cookies',20000,'8 unidades.','ginger-cookies'],['helado','Helado soft',7000,'','']]]];
const BEBIDAS=[['coca','Coca-Cola',4500,'coca-cola-lata'],['zero','Coca-Cola Zero',4500,'coca-cola-zero-lata'],['agua','Agua sin gas',4500,'agua-sin-gas'],['agua-gas','Agua con gas',4500,'agua-con-gas'],['heineken','Heineken porrón',7500,'heineken-porron'],['imperial','Imperial porrón',6500,'imperial-golden-porron'],['miller','Miller porrón',6500,'miller-porron'],['estrella','Estrella Galicia lata',7000,'estrella-galicia-lata'],['blue','Blue Moon lata',8000,'blue-moon-lata'],['guinness','Guinness lata',8000,'guinness-lata']];
const RESENAS=[['Delfina Goldmann',5,'Arrancó con una empanada, le gustó mucho y ya piensa volver.'],['Ignacio Romani',5,'Estaba lleno y en cinco minutos tenía mesa. Vuelve por las papas rejilla.'],['Diego Cosarinsky',4,'Pidió la de provolone y le pareció rica.'],['maria cintia leyria',5,'Destaca la materia prima y un menú bien pensado.'],['Candelaria',5,'El local le pareció hermoso y la atención, excelente.'],['Hernan Marcos Plohn',5,'Dice que Goyo llegó para cambiar la escena gastronómica del barrio.'],['Caro Gan',4,'Recomienda ir al local: la pizza muy rica y muy buen servicio.'],['Josefina Delaney',5,'Está contenta de que el barrio sume un lugar así.']];
const ZONA=['1636','1637','1640'],MINIMO=22000,CUPON={c:'GOYO10',off:10,desde:24500};
