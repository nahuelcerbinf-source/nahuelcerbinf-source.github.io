// Reales: nombres, capacidad y servicios. DE EJEMPLO: precios por noche en dólares [domingo a jueves, viernes y sábado, Carnaval], noches ocupadas (o) y seña.
const CAB=[{n:'María Teresa',c:6,i:'teresa',p:[150,180,220],o:[5,6,7,8,20,21,22]},
{n:'Delia',c:5,i:'delia',p:[110,130,160],o:[1,2,3,4,12,13,20,21]},
{n:'Esperanza',c:5,i:'esperanza',p:[110,130,160],o:[10,11,12,13,17,18,19]}];
const SENA=.3,DIAS=28,CARN=[6,7,8]; // febrero de 2027 empieza lunes
const TX={es:{
aviso:'Propuesta de Nahuel Cerbin. No es la página oficial de Las Blanquitas. Los precios y las fechas ocupadas son de ejemplo.',
nav:'Cabañas',otro:'Português',otroA:'Ver em português',h1:'Tres cabañas blancas y una piscina climatizada',baj:'En Punta del Diablo, a 500 metros de la playa de La Viuda.',ver:'Ver fechas libres',
h_fechas:'Febrero en Las Blanquitas',somos:'Cuántos son',tope:'Entre las tres cabañas entran hasta 16.',menos:'Una persona menos',mas:'Una persona más',
p1:'Tocá el día que llegan.',p2:d=>`Llegan el ${d}. Ahora tocá el día que se van.`,p3:(a,b,n)=>`Del ${a} al ${b} de febrero, ${n} ${n>1?'noches':'noche'}. Para cambiar, tocá otro día.`,
nota:'El precio de cada día es el de una noche para todo el grupo, en dólares. La franja amarilla es Carnaval. Precios y días llenos, de ejemplo.',dias:['lun','mar','mié','jue','vie','sáb','dom'],lleno:'Lleno',solo:n=>`Solo ${n}. Ver todas`,salida:'Salida',carn:'Carnaval',dia:d=>`${d} de febrero`,desde:'desde',
vacio:'Elegí las fechas',vacioP:'Acá aparece qué cabaña les queda libre, el total y el mensaje listo para mandar.',
entran:c=>`Entran hasta ${c}`,sena:s=>`Seña ${s}, el resto al llegar.`,pedir:'Consultar',tit:k=>k>1?`Tienen ${k} opciones`:'Tienen una opción',ej:'Total por toda la estadía, de ejemplo.',
h_cab:'Cada una con su nombre',fechas_de:'Ver sus fechas',r_mt:'Hasta 6 personas, dos plantas',d_mt:'La más grande, con techo de quincha y deck arriba para colgar la hamaca.',
r_de:'Hasta 5 personas, 2 dormitorios',d_de:'Una cama queen, una de una plaza y sofá cama en el living. Sale directo a la piscina.',r_es:'Para 4 o 5 personas',d_es:'Al lado de Delia y con el mismo deck frente a la piscina. Ideal para venir dos familias.',h_dentro:'Delia por dentro',
h_comp:'Lo que hay para todos',t_pi:'Piscina climatizada',d_pi:'«La piscina calentita siempre», contó Miguelangel, de Montevideo, en Airbnb.',t_pa:'Parrillero techado',d_pa:'Con mesa en el deck. Además hay wifi, DirecTV y alarma. Las mascotas pueden venir.',t_pl:'La Viuda a 500 metros',d_pl:'Se va caminando. Unos diez minutos.',
h_fin:'Y a la tarde, esto.',pie1:'Propuesta hecha por',pie2:', con las fotos y los datos que publica el complejo. No toma reservas. Los precios, las fechas ocupadas y la seña son de ejemplo.',
wa_t:'Así les llega la consulta',wa_n:'En la página real, este botón abre su WhatsApp con el mensaje ya escrito. Acá no se manda nada.',cerrar:'Cerrar',y:' y ',
msg:(c,a,b,n,p,t,s)=>`Hola! Somos ${p} y queremos reservar ${c}.\nDel ${a} al ${b} de febrero, ${n} ${n>1?'noches':'noche'}.\nTotal ${t}, seña ${s}.\nSigue libre?`,
a_tapa:'Las cabañas Esperanza y Delia frente a la piscina',a_teresa:'Frente de la cabaña María Teresa, con techo de quincha',a_hamaca:'Hamaca en el deck de arriba',a_delia:'Frente de la cabaña Delia',a_esperanza:'La cabaña Esperanza junto a la piscina',a_living:'Living con sofá cama y televisión',a_cocina:'Cocina con barra de madera',a_dorm:'Dormitorio con cama queen',a_piscina:'La piscina y la pérgola blanca',a_parr:'Parrillero y mesa en el deck',a_playa:'Playa de Punta del Diablo',a_tarde:'Atardecer visto desde el deck, con la hamaca'},
pt:{
aviso:'Proposta de Nahuel Cerbin. Não é a página oficial de Las Blanquitas. Os preços e as datas ocupadas são de exemplo.',
nav:'Cabanas',otro:'Español',otroA:'Ver en español',h1:'Três cabanas brancas e uma piscina aquecida',baj:'Em Punta del Diablo, a 500 metros da praia de La Viuda.',ver:'Ver datas livres',
h_fechas:'Fevereiro em Las Blanquitas',somos:'Quantas pessoas',tope:'As três cabanas juntas recebem até 16.',menos:'Uma pessoa a menos',mas:'Uma pessoa a mais',
p1:'Toque no dia da chegada.',p2:d=>`Chegada no dia ${d}. Agora toque no dia da saída.`,p3:(a,b,n)=>`De ${a} a ${b} de fevereiro, ${n} ${n>1?'noites':'noite'}. Para mudar, toque em outro dia.`,
nota:'O preço de cada dia é o de uma noite para o grupo todo, em dólares. A faixa amarela é Carnaval. Preços e dias cheios, de exemplo.',dias:['seg','ter','qua','qui','sex','sáb','dom'],lleno:'Cheio',solo:n=>`Só ${n}. Ver todas`,salida:'Saída',carn:'Carnaval',dia:d=>`${d} de fevereiro`,desde:'a partir de',
vacio:'Escolha as datas',vacioP:'Aqui aparecem a cabana livre, o total e a mensagem pronta para enviar.',
entran:c=>`Até ${c} pessoas`,sena:s=>`Sinal de ${s}, o restante na chegada.`,pedir:'Consultar',tit:k=>k>1?`Vocês têm ${k} opções`:'Vocês têm uma opção',ej:'Total da estadia inteira, de exemplo.',
h_cab:'Cada uma com seu nome',fechas_de:'Ver suas datas',r_mt:'Até 6 pessoas, dois andares',d_mt:'A maior, com telhado de palha e um deck no andar de cima para pendurar a rede.',
r_de:'Até 5 pessoas, 2 quartos',d_de:'Uma cama queen, uma de solteiro e sofá-cama na sala. Sai direto para a piscina.',r_es:'Para 4 ou 5 pessoas',d_es:'Ao lado da Delia e com o mesmo deck em frente à piscina. Ideal para duas famílias.',h_dentro:'A Delia por dentro',
h_comp:'O que é de todos',t_pi:'Piscina aquecida',d_pi:'Fica entre as três cabanas, com deck e espreguiçadeiras.',t_pa:'Churrasqueira coberta',d_pa:'Com mesa no deck. Tem também wifi, DirecTV e alarme. Animais são bem-vindos.',t_pl:'La Viuda a 500 metros',d_pl:'Dá para ir a pé. Uns dez minutos.',
h_fin:'E no fim da tarde, isto.',pie1:'Proposta feita por',pie2:', com as fotos e os dados que o complexo publica. Não aceita reservas. Os preços, as datas ocupadas e o sinal são de exemplo.',
wa_t:'É assim que a consulta chega',wa_n:'Na página real, este botão abre o WhatsApp deles com a mensagem já escrita. Aqui nada é enviado.',cerrar:'Fechar',y:' e ',
msg:(c,a,b,n,p,t,s)=>`Olá! Somos ${p} e queremos reservar ${c}.\nDe ${a} a ${b} de fevereiro, ${n} ${n>1?'noites':'noite'}.\nTotal ${t}, sinal ${s}.\nAinda está livre?`,
a_tapa:'As cabanas Esperanza e Delia em frente à piscina',a_teresa:'Frente da cabana María Teresa, com telhado de palha',a_hamaca:'Rede no deck de cima',a_delia:'Frente da cabana Delia',a_esperanza:'A cabana Esperanza ao lado da piscina',a_living:'Sala com sofá-cama e televisão',a_cocina:'Cozinha com balcão de madeira',a_dorm:'Quarto com cama queen',a_piscina:'A piscina e o pergolado branco',a_parr:'Churrasqueira e mesa no deck',a_playa:'Praia de Punta del Diablo',a_tarde:'Pôr do sol visto do deck, com a rede'}};
const $=q=>document.querySelector(q),$$=q=>[...document.querySelectorAll(q)],usd=n=>'USD '+Math.round(n).toLocaleString('es-UY');
let L='es',per=8,a=6,b=9,solo=null;
// Todas las combinaciones de cabañas, sin sumar una que no haga falta.
const COMB=[[0],[1],[2],[1,2],[0,1],[0,2],[0,1,2]],cap=k=>k.reduce((s,i)=>s+CAB[i].c,0);
const sirve=k=>cap(k)>=per&&(k.length==1||k.every(i=>cap(k)-CAB[i].c<per))&&(solo===null||k.includes(solo));
const noche=d=>CARN.includes(d)?2:[4,5].includes((d-1)%7)?1:0,precio=(k,d)=>k.reduce((s,i)=>s+CAB[i].p[noche(d)],0);
const rango=(x,y)=>Array.from({length:y-x},(_,i)=>x+i),total=(k,x,y)=>rango(x,y).reduce((s,d)=>s+precio(k,d),0);
const libres=(x,y)=>COMB.filter(k=>sirve(k)&&rango(x,y).every(d=>k.every(i=>!CAB[i].o.includes(d)))).sort((p,q)=>total(p,x,y)-total(q,x,y));
const nombre=k=>{const n=k.map(i=>CAB[i].n);return n.length<2?n[0]:n.slice(0,-1).join(', ')+TX[L].y+n.at(-1)};
function pinta(){const t=TX[L];
  $('#n').textContent=per;$('#menos').disabled=per<2;$('#mas').disabled=per>15;
  if(solo!==null&&CAB[solo].c<per)solo=null;
  if(b&&!libres(a,b).length)b=null;if(a&&!b&&!libres(a,a+1).length)a=null;
  $('#paso').textContent=!a?t.p1:!b?t.p2(a):t.p3(a,b,b-a);
  $('#solo').hidden=solo===null;if(solo!==null)$('#solo').textContent=t.solo(CAB[solo].n);
  let h=t.dias.map(d=>`<span class="ds">${d}</span>`).join('');
  for(let d=1;d<=DIAS;d++){const l=d<DIAS?libres(d,d+1):[],sale=a&&!b&&d>a&&libres(a,d).length,ok=l.length||sale;
    const p=l.length?precio(l[0],d):0,cl=[CARN.includes(d)?'carn':'',a==d||b==d?'punta':a&&b&&d>a&&d<b?'medio':'',a==d?'ini':b==d?'fin':''].join(' ');
    const sub=d==DIAS||d==b||(sale&&!l.length)?t.salida:l.length?p:t.lleno;
    h+=`<button type="button" class="${cl}" data-d="${d}" ${ok?'':'disabled'} aria-pressed="${!!(a==d||b==d)}" aria-label="${t.dia(d)}, ${l.length?t.desde+' '+usd(p):sub}${CARN.includes(d)?', '+t.carn:''}"><b>${d}</b><small>${sub}</small></button>`}
  $('#mes').innerHTML=h;
  const e=$('#opciones');if(!b){e.innerHTML=`<h3>${t.vacio}</h3><p>${t.vacioP}</p>`;return}
  const o=libres(a,b);e.innerHTML=`<h3>${t.tit(o.length)}</h3>`+o.map((k,i)=>{const s=total(k,a,b);return `<div class="op"><div class="fo">${k.map(x=>`<img src="img/${CAB[x].i}.jpg" alt="">`).join('')}</div><div><h4>${nombre(k)}</h4><p>${t.entran(cap(k))}</p></div><p class="tot">${usd(s)}</p><p class="s">${t.sena(usd(s*SENA))}</p><button type="button" class="btn" data-o="${i}">${t.pedir}</button></div>`}).join('')+`<p class="s">${t.ej}</p>`}
function idioma(){const t=TX[L];document.documentElement.lang=L=='es'?'es-UY':'pt-BR';$$('[data-t]').forEach(x=>x.textContent=t[x.dataset.t]);$$('[data-a]').forEach(x=>x.alt=t[x.dataset.a]);
  $('#idioma').textContent=t.otro;$('#idioma').setAttribute('aria-label',t.otroA);$('#idioma').lang=L=='es'?'pt':'es';$('#menos').setAttribute('aria-label',t.menos);$('#mas').setAttribute('aria-label',t.mas);pinta()}
$('#idioma').onclick=()=>{L=L=='es'?'pt':'es';idioma()};
$('#menos').onclick=()=>{per--;pinta()};$('#mas').onclick=()=>{per++;pinta()};
$('#solo').onclick=()=>{solo=null;pinta()};
$('#mes').onclick=e=>{const x=e.target.closest('button');if(!x)return;const d=+x.dataset.d;
  if(a&&!b&&d>a&&libres(a,d).length)b=d;else if(d<DIAS&&libres(d,d+1).length){a=d;b=null}else return;
  pinta();$(`[data-d="${d}"]`).focus({preventScroll:true});if(b&&innerWidth<901)$('#opciones').scrollIntoView({block:'nearest'})};
$('#opciones').onclick=e=>{const i=e.target.dataset.o;if(i===undefined)return;const k=libres(a,b)[i],s=total(k,a,b);$('#chat').textContent=TX[L].msg(nombre(k),a,b,b-a,per,usd(s),usd(s*SENA));$('#wa').showModal()};
$('#cabanas').onclick=e=>{const c=e.target.dataset.c;if(c===undefined)return;solo=+c;per=Math.min(per,CAB[c].c);a=b=null;pinta();$('#fechas').scrollIntoView()};
$('#cerrar').onclick=()=>$('#wa').close();
idioma();
