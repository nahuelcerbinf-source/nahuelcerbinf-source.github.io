// Todo sale de la web del hotel, de Google Maps y de notas de prensa (ver FOTOS.txt en la carpeta del proyecto).
const PARADAS=[
{n:'Ostende, puro médano',t:'Así se veía en sus primeros años. Alrededor no había nada más que arena.'},
{n:'El hotel, hacia 1935',t:'La arena llegó a tapar la planta baja. En 1931, Carlos Gesell tuvo que entrar por el primer piso, por una pasarela.'},
{n:'El mirador, hoy',t:'El mismo techo, la misma esquina. Pasá.'},
{i:'comedor',a:'Comedor del hotel con piso en damero y mesas servidas',n:'El comedor',t:'Acá se desayuna y se cena. Las dos cosas ya vienen con la habitación.',f:[600,130],m:560,z:3},
{i:'pasarela',a:'Pasarela de madera que baja a las carpas y al mar',n:'La bajada al mar',t:'La playa está a una cuadra. Tenés tu carpa en el balneario del hotel, también incluida.',f:[600,290],m:620,z:3.2},
{i:'pileta',a:'Pileta rodeada de plantas',n:'La pileta',t:'Climatizada, con guardavidas y un sector para los chicos.',f:[440,290],m:620,z:2.6},
{i:'cuarto51',a:'Habitación antigua con cama de hierro verde y un cuadro de cisnes',n:'La habitación 51',t:'Acá paró Antoine de Saint-Exupéry, el de El Principito, dos veranos seguidos. Se conserva como estaba.',f:[858,268],m:800,z:3.4},
{i:'bar',a:'Barra de madera del bar con botellas iluminadas',n:'El bar',t:'Tragos de autor en la barra de siempre.',f:[560,160],m:620,z:2.8},
{i:'carpas',a:'Carpas blancas en la playa al atardecer',n:'Las carpas al atardecer',t:'Casi todos se van. Vos te quedás un rato más.',f:[610,300],m:610,z:2.4},
{i:'cine',a:'Gente mirando una pantalla de cine en la playa, de noche, con la luna sobre el mar',n:'Cinemar',t:'Cine en la playa, con el mar de fondo.',f:[1005,232],m:930,z:9}];
const HAB=[
{id:'antiguas',n:'Antigua',b:'Muebles de principios del siglo XX, piso de madera original y ropero antiguo.',f:['ant1','ant2','ant3'],q:[['Para','2 o 3 personas'],['Aire acondicionado','No tiene'],['Desayuno','Incluido'],['Cena','Incluida'],['Carpa en la playa','Incluida']],max:3},
{id:'standard',n:'Standard',b:'Más moderna, con placard, alfombra y aire.',f:['std1','std2','std3'],q:[['Para','2, 3 o 4 personas'],['Aire acondicionado','Sí'],['Desayuno','Incluido'],['Cena','Incluida'],['Carpa en la playa','Incluida']],max:4},
{id:'apart',n:'Apart',b:'Departamento con cocina: heladera, microondas y vajilla. Hay de uno, dos y tres ambientes.',f:['ap1','ap2','ap4','ap3'],q:[['Para','De 2 a 6 personas'],['Aire acondicionado','Sí, central'],['Desayuno','Incluido'],['Cena','Si querés, aparte'],['Carpa en la playa','Incluida']],max:6}];
const AG=[
{d:'2027-01-06',h:'18.30',n:'Primeras páginas, con Eugenia Zicavo',l:'Balneario'},
{d:'2027-01-09',h:'18.30',n:'La tierra blanda, de Paul Dougall',l:'Bar del hotel'},
{d:'2027-01-13',h:'18.30',n:'Mauricio Kartun conversa con Hinde Pomeraniec',l:'Balneario'},
{d:'2027-01-16',h:'18.30',n:'Memoria de Buenos Aires, con Natalia Kerbabian',l:'Balneario'},
{d:'2027-01-20',h:'18.30',n:'El poder del no tiempo, con Diego Golombek',l:'Balneario'},
{d:'2027-01-22',h:'19.30',n:'Cinemar: Ábalos, una historia de 5 hermanos',l:'Balneario, con folklore en vivo'},
{d:'2027-01-28',h:'20',n:'Los pasteleros, de Ricardo Tamburrano',l:'Balneario, mayores de 13, con inscripción'}];
const OPS=[
['Belen Quiros','Hermoso hotel de época, conservado impecable. Es un lugar ideal para descansar y relajarse, muy recomendable.',5],
['NicolasCero','Es un lugar ideal para un detox digital y para reconectar con lo que uno necesita; en mi caso, me hizo muy bien.',5],
['Hugo Pisa','Un lugar cálido en el que se respira historia y literatura. La pileta increíble. A una cuadra de la playa. Ideal para ir en familia o pareja.',4],
['Sandra Fernández Gómez','Las habitaciones se ven chicas pero resultan cómodas. La comida riquísima. Todo súper organizado y con la mejor onda.',5],
['Esteban Falcato','Un hotel tradicional y maravilloso, escenario de historias increíbles y de personajes legendarios!',5],
['Gabriel Z','Es un lugar para no perderlo, muy hermoso y con una gran historia',5]];
const ALB=[
['obra','1913','La piedra fundamental de Ostende, en abril.','Archivo Municipal de Madariaga'],
['bohm','Década del 30','El hotel y las primeras casas, entre los médanos.','Foto Böhm, archivo del hotel'],
['duenos','1940','Los dueños del hotel, con el mirador atrás.','Archivo Picollo'],
['playa40','Hacia 1940','Un día de playa junto al muelle.','Archivo Schleiter'],
['bioy','Años 40','Adolfo Bioy Casares y Silvina Ocampo en la playa. El hotel les inspiró la novela Los que aman, odian.','Archivo Atlántida'],
['folleto','Década del 30','El folleto: "El Verano Ideal. Aire yodado para sus hijos".','Archivo Municipal de Madariaga']];
