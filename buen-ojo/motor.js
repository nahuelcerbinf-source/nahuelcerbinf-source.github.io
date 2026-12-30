/* Cuentas, lectura de avisos y puntaje. Sin pantalla: se puede probar solo. */
(function(g){
const ZONAS=['Centro','Barrio Norte','La Loma','Parque Saavedra','Oeste del casco','Tolosa','Gonnet','City Bell','Los Hornos','Otra'];
const ESTADOS={lista:'Lista para vender',detalles:'Pintura y detalles',media:'Cocina y baño',completa:'A reciclar entera',nose:'No se sabe cómo está'};
const SUBE={nose:'No se sabe',pb:'Planta baja',esc1:'Primer piso por escalera',esc2:'Segundo piso o más por escalera',asc:'Con ascensor'};
const SENALES={'a refaccionar':/a\s+(refaccionar|reciclar|remodelar)|para\s+(refaccionar|reciclar)/i,'dueño apurado':/urgente|apurad|oportunidad|liquid|retasad|baj[oó] de precio/i,'sucesión':/sucesi[oó]n/i,'escucha ofertas':/escucha\w*\s+oferta|precio\s+(charlable|conversable)|negociable/i,'patio o terraza':/patio|terraza|jard[ií]n/i,'apto crédito':/apto\s+(cr[eé]dito|banco)/i,'cochera':/cochera|garage|garaje/i};
const CONTRAS={'sin ascensor':/sin\s+ascensor|por\s+escalera/i,'interno':/\binterno\b|contrafrente/i,'papeles sin resolver':/sin\s+escritura|boleto|cesi[oó]n|sin\s+planos/i,'ocupada':/ocupad[ao]|con\s+inquilin|con\s+renta/i,'humedad':/humedad/i};
const CRIT0={tope:90000,ganMin:3000,ganIdeal:5000,obraMax:2000,zonas:['Centro','Barrio Norte','La Loma','Parque Saavedra'],tipos:['Departamento','PH','Casa'],m2min:35,buenas:['sucesión','dueño apurado','patio o terraza'],malas:['papeles sin resolver','ocupada'],
 gc:8,gv:6,
 m2v:{'Centro':1500,'Barrio Norte':1600,'La Loma':1350,'Parque Saavedra':1400,'Oeste del casco':1200,'Tolosa':1100,'Gonnet':1350,'City Bell':1500,'Los Hornos':850,'Otra':1000},
 obra:{lista:0,detalles:45,media:220,completa:420}};
/* Criterios guardados antes de que él diera sus números */
function migrar(c){if(c.ganMin==null){c.ganMin=CRIT0.ganMin;c.ganIdeal=CRIT0.ganIdeal;c.obraMax=CRIT0.obraMax;delete c.minGan;if(!c.suyo){c.obra={...CRIT0.obra};c.buenas=(c.buenas||[]).filter(x=>x!=='a refaccionar')}}return c}
const num=v=>{if(v===''||v==null)return null;if(typeof v==='number')return isFinite(v)?v:null;
 let s=String(v).replace(/[^\d.,-]/g,'');if(!s)return null;
 if(/,\d{1,2}$/.test(s))s=s.replace(/\./g,'').replace(',','.');
 else if(/^-?\d{1,3}([.,]\d{3})+$/.test(s))s=s.replace(/[.,]/g,'');
 else s=s.replace(/,/g,'.');
 const n=parseFloat(s);return isFinite(n)?n:null};
function zonaDe(c,a,b){if(!c||!a)return null;if(c>=32&&a<32){[c,a]=[a,c];b=null}
 const m=b?(a+b)/2:a;if(m<32||m>72)return null;if(c>=115&&c<=122)return 'Otra';if(c>31)return null;
 if(c<=13)return m<44?'Barrio Norte':m<=60?'Centro':'Parque Saavedra';
 if(c<=19&&m>60)return 'Parque Saavedra';if(m<=50)return 'La Loma';return 'Oeste del casco'}
/* Dónde queda: posiciones de cada calle medidas sobre OpenStreetMap (zoom 15), en la grilla girada 42° con centro en 7 y 44.
   Cubre el casco, 115 a 122, Los Hornos y San Carlos hasta la 160, Villa Elvira hasta la 90 y Tolosa desde la 520. */
const CORTAS={32:-437,33:-393,34:-357.7,35:-322.3,36:-287.2,37:-251.8,38:-215.2,39:-178.2,40:-143,41:-107.8,42:-72.3,43:-37,44:0,45:36,46:69,47:99,48:127,49:151.8,50:174.5,51:196,52:215,53:234,54:256,55:278,56:303.5,57:331.5,58:360.5,59:393.8,60:430.5,61:467.2,62:502.8,63:537.8,64:573.3,65:608.8,66:645.3,67:682.2,68:717.7,69:752.8,70:788,71:823.5,72:867,73:904.3,74:932.5,75:958.5,76:983.7,77:1014,78:1049,79:1084,527:-607,528:-570,529:-532,530:-501,531:-470,532:-445};
const corta=n=>CORTAS[n]??(n>=80&&n<=90?1119.7+(n-80)*35.2:n>=520&&n<=526?-859+(n-520)*35.9:null);
const larga=n=>n>=1&&n<31?(n-7)*35.85:n===31?867:n>=115&&n<=122?-251-(n-115)*37.7:n>=131&&n<=160?1089+(n-137)*35.9:null;
function lugar(p){const c=num(p.calle);let a=num(p.e1),b=num(p.e2),q;if(!c)return null;
 if(!a&&c<=31&&(q=/N[°º]\s*(\d+)/.exec(p.dir||''))){a=33+Math.floor(q[1]/50);b=a+1}
 const esLarga=larga(c)!=null,f=esLarga?corta:larga,o=[a,b].filter(n=>n!=null).map(f).filter(n=>n!=null);if(!o.length||(!esLarga&&corta(c)==null))return null;
 const k=o.reduce((s,n)=>s+n,0)/o.length,u=esLarga?k:corta(c),v=esLarga?larga(c):k,co=Math.cos(42*Math.PI/180),se=Math.sin(42*Math.PI/180);
 const x=(1736+u*co-v*se)/256+11102,y=(1728+u*se+v*co)/256+19772,N=32768;return[Math.atan(Math.sinh(Math.PI*(1-2*y/N)))*180/Math.PI,x/N*360-180]}
/* Zona que no va: de 32 a 44, entre 1 y 5 */
function vetada(p){const c=num(p.calle),o=[num(p.e1),num(p.e2)].filter(n=>n!=null);if(!c||!o.length)return false;const m=o.reduce((s,n)=>s+n,0)/o.length,en=(n,a,b)=>n>=a&&n<=b;
 return en(c,1,5)&&en(m,32,44)||en(c,32,44)&&en(m,1,5)}
/* Lo que no se muestra, salvo que lo destilde en Sus ojos */
const fuera=(p,c)=>(c.sin1a5!==false&&vetada(p))||(c.sinEsc!==false&&p.sube==='esc2');
function comoSube(s,tipo){const esc=/por\s+escalera|sin\s+ascensor/i.test(s),alto=/\b(segundo|tercer|cuarto|quinto|[2-9]\s*(?:°|º|do|er|ro|to)?)\s*piso\b|\bpiso\s*[2-9]\b/i.test(s),uno=/\b(primer|1\s*(?:°|º|er|ro)?)\s*piso\b|\bpiso\s*1\b/i.test(s);
 if(esc&&alto)return'esc2';if(esc&&uno)return'esc1';if(!esc&&/ascensor/i.test(s))return'asc';if(tipo==='Casa'||/planta\s+baja|\bpb\b/i.test(s))return'pb';return'nose'}
function direccion(p){if(p.dir)return p.dir;if(!p.calle)return p.zona||'Sin dirección';return p.e2?`${p.calle} entre ${p.e1} y ${p.e2}`:p.e1?`${p.calle} y ${p.e1}`:`Calle ${p.calle}`}
function leer(txt){const t=String(txt||'').replace(/\u00a0/g,' '),r={senales:[],contras:[],zona:'',tipo:'Departamento',estado:'nose'};let m;
 if(m=t.match(/https?:\/\/[^\s<>"']+/))r.link=m[0].replace(/[),.;]+$/,'');
 const s=t.replace(/https?:\/\/\S+/g,' ');
 if(m=s.match(/(?:u\$[sd]|us\$|usd|d[oó]lares)\s*:?\s*(\d[\d.,]*)(\s*(?:k|mil)\b)?/i)||s.match(/(\d[\d.,]*)(\s*(?:k|mil)\b)?\s*(?:usd|u\$[sd]|us\$|d[oó]lares)/i)){let n=num(m[1].replace(/[.,]+$/,''));if(n!=null&&m[2])n*=1000;r.precio=n}
 const M='(\\d+(?:[.,]\\d+)?)\\s*(?:m2|m²|mts?2?|metros)';
 m=s.match(new RegExp(M+'[^\\d\\n]{0,14}(?:cub|propios)','i'))||s.match(new RegExp('cubiert\\w*\\s*:?\\s*'+M,'i'))||s.match(new RegExp(M,'i'));if(m)r.m2=num(m[1]);
 if(m=s.match(/(\d+)\s*amb/i))r.amb=+m[1];else if(/monoambiente/i.test(s))r.amb=1;else if(m=s.match(/(\d+)\s*dorm/i))r.amb=+m[1]+1;
 if(m=s.match(/(?:calle\s+|av(?:enida|\.)?\s*)?\b(\d{1,3})\s*(?:n[°ºro.]*\s*\d+\s*)?(?:,\s*)?(?:e\/|entre|e\.)\s*(\d{1,3})\s*(?:y|e)\s*(\d{1,3})\b/i)){r.calle=+m[1];r.e1=+m[2];r.e2=+m[3]}
 else if(m=s.match(/\b(?:calle\s+|esquina\s+|av\.?\s+)?(\d{1,3})\s+(?:y|esq\.?)\s+(\d{1,3})\b(?!\s*(?:m2|m²|mts|amb|dorm|ba))/i)){r.calle=+m[1];r.e1=+m[2]}
 for(const z of ['Tolosa','Gonnet','City Bell','Los Hornos','Barrio Norte','La Loma','Parque Saavedra'])if(new RegExp(z,'i').test(s)){r.zona=z;break}
 if(!r.zona)r.zona=zonaDe(r.calle,r.e1,r.e2)||'Otra';
 if(/\bph\b/i.test(s))r.tipo='PH';else if(/depto|departamento|monoambiente/i.test(s))r.tipo='Departamento';else if(/\bcasa\b|chalet/i.test(s))r.tipo='Casa';
 for(const k in SENALES)if(SENALES[k].test(s))r.senales.push(k);for(const k in CONTRAS)if(CONTRAS[k].test(s))r.contras.push(k);
 r.sube=comoSube(s,r.tipo);
 if(r.senales.includes('a refaccionar'))r.estado='completa';else if(/reciclad[ao]|a estrenar|refaccionad[ao]|impecable/i.test(s))r.estado='lista';else if(/a pintar|detalles|buen estado/i.test(s))r.estado='detalles';else if(/(cocina|baño)\s+(a\s+)?(original|renovar|actualizar|modernizar)|a modernizar/i.test(s))r.estado='media';
 return r}
/* La cuenta de antes de comprar */
function cuenta(p,c){const pr=num(p.precio),m2=num(p.m2);if(!(pr>0)||!(m2>0))return null;
 const venta=num(p.ventaEst)??m2*(c.m2v[p.zona]??c.m2v.Otra),obra=num(p.obraEst)??(p.estado==='nose'?c.obraMax:m2*(c.obra[p.estado]??0));
 const gc=pr*c.gc/100,gv=venta*c.gv/100,pongo=pr+gc+obra,gana=venta-gv-pongo;
 const tope=(venta-gv-obra-c.ganMin)/(1+c.gc/100);
 return{venta,obra,gc,gv,pongo,gana,pct:gana/pongo*100,ofrecer:Math.max(0,Math.floor(tope/500)*500)}}
function puntaje(p,c){const k=cuenta(p,c),pro=[],con=[];if(!k)return{n:null,pro,con:['Falta el precio o los metros']};
 const g=k.gana,us=v=>'USD '+Math.abs(Math.round(v)).toLocaleString('es-AR');
 let n=g<=0?0:g<c.ganMin?30*g/c.ganMin:30+20*Math.min(1,(g-c.ganMin)/Math.max(1,c.ganIdeal-c.ganMin));
 if(g>=c.ganMin)pro.push('Llega a la ganancia que busca');else con.push(g<0?'Perdería plata a este precio':'Deja menos de lo que busca');
 if(p.estado==='nose'&&num(p.obraEst)==null){n-=10;con.push('Falta saber cómo está')}else if(k.obra>c.obraMax){n-=25;con.push('Arreglarla costaría '+us(k.obra)+', más de lo que quiere poner')}
 if(c.zonas.includes(p.zona)){n+=15;pro.push(p.zona)}else con.push('Fuera de sus zonas');
 if(p.precio<=c.tope)n+=10;else{n-=15;con.push('Se pasa del tope')}
 if(c.tipos.includes(p.tipo))n+=5;else{n-=15;con.push('No es lo que compra')}
 if(p.m2>=c.m2min)n+=5;else{n-=10;con.push('Muy chica')}
 if(p.sube==='nose')con.push('Falta saber si tiene ascensor');
 const b=(p.senales||[]).filter(s=>c.buenas.includes(s));n+=Math.min(15,b.length*7.5);b.forEach(s=>pro.push(s[0].toUpperCase()+s.slice(1)));
 const m=(p.contras||[]).filter(s=>c.malas.includes(s));n-=m.length*20;m.forEach(s=>con.push(s[0].toUpperCase()+s.slice(1)));
 return{n:Math.max(0,Math.min(100,Math.round(n))),pro,con,k}}
/* La cuenta real */
const sumG=p=>(p.gastos||[]).reduce((a,g)=>a+(num(g.usd)||0),0);
function real(p,c){const compra=num(p.compra),venta=num(p.venta),obra=sumG(p);if(!(compra>0))return{obra,puesto:obra,falta:'el precio de compra'};
 const gc=num(p.gCompra)??compra*c.gc/100,puesto=compra+gc+obra;if(!(venta>0))return{compra,gc,obra,puesto,falta:'el precio de venta'};
 const gv=num(p.gVenta)??venta*c.gv/100,gana=venta-gv-puesto;let dias=null;
 if(p.fCompra&&p.fVenta){dias=Math.round((new Date(p.fVenta)-new Date(p.fCompra))/864e5);if(!(dias>=0))dias=null}
 return{compra,gc,obra,puesto,venta,gv,gana,pct:gana/puesto*100,dias}}
g.Ojo={ZONAS,ESTADOS,SENALES,CONTRAS,CRIT0,num,zonaDe,migrar,lugar,vetada,fuera,SUBE,direccion,leer,cuenta,puntaje,sumG,real};
if(typeof module!=='undefined')module.exports=g.Ojo;
})(typeof window!=='undefined'?window:globalThis);
