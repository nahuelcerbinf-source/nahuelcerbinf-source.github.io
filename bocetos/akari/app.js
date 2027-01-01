const CA='<svg class="carri" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 4h3l2.6 11h10.6l2.3-8H6.2"/><circle cx="9" cy="19.5" r="1.4"/><circle cx="17" cy="19.5" r="1.4"/></svg>';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],plata=n=>'$'+Math.round(n).toLocaleString('es-AR');
const QUIETO=matchMedia('(prefers-reduced-motion:reduce)').matches&&!/animada/.test(location.search);document.documentElement.classList.toggle('quieto',QUIETO);
const IT={};CARTA.forEach(c=>c[3].forEach(x=>IT[x[0]]={id:x[0],n:x[1],d:x[2],im:x[3],pr:x[4],f:x[5],solo:x[6],cat:c[0]}));
let carro=[],como='envio',no=new Set(),talla={};
const marca=f=>f.includes('c')?['cr','Lleva pescado crudo']:f.includes('?')?['in2','Ingredientes, a consultar']:!/[pmk]/.test(f)?['','Vegetariano']:['','Nada crudo'];
const tag=x=>{const [c,t]=marca(x.f);return `<p class="tg ${c}">${t=='Lleva pescado crudo'&&/ahumado/.test(x.d)&&x.id=='tahumado'?'Lleva pescado ahumado':t}</p>`};

/* portada: el roll se arma al bajar */
const F=$('.fijo'),A=$('#abre');let act=-1,luz=null,pv=0,abre=QUIETO?.82:0,t0=0;
$('#rl').innerHTML=ABRE.map((r,i)=>`<div class="ro" data-i="${i}"><img class="aro" src="img/${r.n}-aro.webp" alt="" width="${Math.round(r.r*560)}" height="560">${r.p.map(p=>`<div class="pz" style="left:${p[2]}%;top:${p[3]}%;width:${p[4]}%"><img src="img/${r.n}-${p[0]}.webp" alt=""><span class="lb${p[6]<0?' ar':''}">${p[1]}</span></div>`).join('')}</div>`).join('');
$('#ps').innerHTML=ABRE.map((r,i)=>`<button type="button" data-i="${i}">${IT[r.id].n}</button>`).join('');
const ROS=$$('.ro').map(e=>({e,p:[...e.querySelectorAll('.pz')].map(z=>({z,i:z.firstChild,l:z.lastChild}))}));
const ent=(a,b,v)=>Math.min(1,Math.max(0,(v-a)/(b-a))),su=x=>x*x*(3-2*x);
function ficha(i){act=i;const x=IT[ABRE[i].id],[l,p]=x.pr[1];$('.st .b').innerHTML=`<h2>${x.n}</h2><p class="d">${x.d}</p>${tag(x)}<div class="cmp"><span class="p">${plata(p)}<small>${l}</small></span><button type="button" class="btn" data-ab="${x.id}">${CA}Sumar al pedido</button></div>`;$$('#ps button').forEach((b,j)=>b.setAttribute('aria-pressed',j==i))}
function dibuja(v,ms){const n=ABRE.length,f=Math.min(n-1e-4,v*n),i=Math.floor(f),t=f-i,R=ROS[0].e.offsetWidth;if(i!=act)ficha(i);
 const ex=QUIETO?abre:Math.min(1-su(i?ent(.16,.6,t):ent(.04,.55,t)),i?1:abre),en=QUIETO||!i?1:su(ent(0,.16,t)),sa=QUIETO||i==n-1?0:su(ent(.93,1,t)),lz=QUIETO||ex<.03&&(i||v>.1);
 ROS.forEach((o,j)=>{const s=o.e.style;if(j!=i){s.visibility='hidden';return}s.visibility='visible';s.opacity=en*(1-sa);s.transform=`translateY(-50%) scale(${.8+.2*en-.1*sa+(lz&&!QUIETO?.03:0)})`;
  o.p.forEach((q,k)=>{const d=ABRE[j].p[k],fl=QUIETO?0:Math.sin(ms/900+k*2.1)*ex*R*.012;q.z.style.transform=`translate3d(${d[5]/100*R*ex}px,${d[6]/100*R*ex+fl}px,0)`;q.i.style.transform=`rotate(${d[7]*ex}deg) scale(${1+.22*ex})`;q.l.style.opacity=ent(.45,.85,ex)})});
 F.style.setProperty('--l',QUIETO?1:lz?1-sa:su(1-ex)*.3);if(lz!=luz){luz=lz;F.classList.toggle('luz',lz)}}
if(QUIETO){dibuja(.1,0);addEventListener('resize',()=>dibuja((act+.1)/ABRE.length,0))}
else{let vis=true;new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis)requestAnimationFrame(cuadro)}).observe(A);let ult=0;
 function cuadro(ms){if(!vis||ult==ms)return;ult=ms;if(!t0)t0=ms;abre=su(ent(700,1700,ms-t0));const r=A.getBoundingClientRect(),m=Math.max(0,Math.min(1,(60-r.top)/(r.height-F.offsetHeight)));pv+=(m-pv)*.16;if(Math.abs(m-pv)<.0004)pv=m;dibuja(pv,ms);requestAnimationFrame(cuadro)}}
$('#ps').onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.i;if(QUIETO)return dibuja((i+.1)/ABRE.length,0);const r=A.getBoundingClientRect();scrollTo({top:scrollY+r.top-60+(r.height-F.offsetHeight)*(i+.78)/ABRE.length,behavior:'smooth'})};

/* carta */
const cant=(id,t)=>(carro.find(c=>c.k==id+'|'+t)||{q:0}).q;
const pie=x=>{const t=talla[x.id]||0,[l,p]=x.pr[t],q=cant(x.id,t);return (x.pr.length>1?`<div class="sg" role="group" aria-label="Cantidad de ${x.n}">${x.pr.map((a,i)=>`<button type="button" data-t="${i}" aria-pressed="${i==t}">${a[0]}</button>`).join('')}</div>`:'')+`<div class="fn"><span class="p">${plata(p)}${x.pr.length<2&&l?`<small>${l}</small>`:''}</span>${x.solo?'<small>Solo en el salón</small>':q?`<div class="pq"><button type="button" data-m="-1" aria-label="Sacar ${x.n}">−</button><b>${q}</b><button type="button" data-m="1" aria-label="Sumar ${x.n}">+</button></div>`:`<button type="button" class="su" data-m="1" aria-label="Sumar ${x.n}">${CA}Sumar</button>`}</div>`};
$('#ls').innerHTML=CARTA.map(([id,t,s,l])=>{const f=l[0][3];return `<div class="ca" id="c-${id}"><h3 style="font-size:clamp(26px,3vw,36px)">${t}</h3>${s?`<p>${s}</p>`:''}<ul class="${f?'gr':'li2'}">${l.map(r=>{const x=IT[r[0]];return `<li class="it" data-id="${x.id}">${x.im?`<img src="img/${x.im}.webp" alt="${x.n}: ${x.d.toLowerCase()}" loading="lazy" width="560" height="448">`:''}<div><h4>${x.n}</h4>${x.d?`<p class="d">${x.d}</p>`:''}${id=='bebidas'?'':`<div class="tt">${tag(x)}</div>`}</div><div class="pi" style="${f?'margin-top:auto':''}">${pie(x)}</div></li>`}).join('')}</ul></div>`}).join('');
$('#cats').innerHTML=CARTA.map(c=>`<a href="#c-${c[0]}">${c[1]}</a>`).join('');
const pies=()=>{$$('#ls .it').forEach(e=>{const n=pie(IT[e.dataset.id]),o=e.querySelector('.pi');if(o._h!=n){o.innerHTML=n;o._h=n}});$$('[data-sumar]').forEach(e=>{const x=IT[e.dataset.sumar];e.innerHTML=`<div class="cmp"><span class="p">${plata(x.pr[0][1])}</span><button type="button" class="btn" data-ab="${x.id}">${CA}Sumar al pedido</button></div>`})};
$('#ls').onclick=e=>{const b=e.target.closest('button');if(!b)return;const li=b.closest('.it'),id=li.dataset.id;if(b.dataset.t){talla[id]=+b.dataset.t;pies();li.querySelector(`[data-t="${b.dataset.t}"]`).focus({preventScroll:true})}else{const t=talla[id]||0;if(+b.dataset.m>0){pon(id,t,li.querySelector('img'))}else mueve(id+'|'+t,-1);(li.querySelector(`[data-m="${b.dataset.m}"]`)||li.querySelector('[data-m]')).focus({preventScroll:true})}};
if(!QUIETO){const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){setTimeout(()=>e.target.classList.remove('esp'),(e.target._n%4)*90);o.unobserve(e.target)}}),{rootMargin:'0px 0px -12% 0px'});$$('.gr .it').forEach((e,i)=>{e._n=i;e.classList.add('esp');o.observe(e)})}
/* lo que no comés se apaga */
const NO=[['c','Pescado crudo'],['p','Todo el pescado'],['m','Mariscos'],['k','Carne'],['q','Queso crema']],POR={c:'pescado crudo',p:'pescado',m:'mariscos',k:'carne',q:'queso crema'};let soloSi=false;
$('#ch').innerHTML=NO.map(([k,t])=>`<button type="button" data-k="${k}" aria-pressed="false">${t}</button>`).join('')+'<button type="button" class="ve" data-k="v" aria-pressed="false">Soy vegetariano</button>';
$('#ch').onclick=e=>{const k=e.target.closest('button')?.dataset.k;if(!k)return;const v='pmk';if(k=='v'){const t=[...v].every(z=>no.has(z));[...v].forEach(z=>t?no.delete(z):no.add(z))}else no.has(k)?no.delete(k):no.add(k);filtra()};
function filtra(){const ve=[...'pmk'].every(z=>no.has(z));$$('#ch button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k=='v'?ve:no.has(b.dataset.k)));let si=0,tot=0;
 $$('#ls .it').forEach(e=>{const x=IT[e.dataset.id];if(x.cat=='bebidas')return;tot++;const m=[...no].filter(k=>x.f.includes(k)),of=m.length>0;if(!of)si++;e.classList.toggle('of',of);const t=e.querySelector('.tt');t.innerHTML=of?`<p class="tg cr">Lleva ${m.includes('c')?POR.c:m.filter(k=>k!='c').map(k=>POR[k]).join(' y ')}</p>`:x.f.includes('?')&&no.size?'<p class="tg in2">Preguntá antes de pedir</p>':tag(x)});
 if(!no.size)soloSi=false;$('#ls').classList.toggle('solo',soloSi);$$('.ca').forEach(c=>c.hidden=soloSi&&![...c.querySelectorAll('.it')].some(i=>!i.classList.contains('of')));
 $('#cu').innerHTML=no.size?`Quedan encendidos ${si} de ${tot}. <button type="button">${soloSi?'Mostrar todos':'Ver solo esos'}</button>`:`${tot} platos y piezas encendidos.`}
$('#cu').onclick=e=>{if(e.target.closest('button')){soloSi=!soloSi;filtra();$('#cu button')?.focus({preventScroll:true});const c=$('#cats');if(c.getBoundingClientRect().top<0)c.scrollIntoView({block:'center',behavior:'instant'})}};

/* combinados */
let cb=1,sal=0;const MX=['m441','m443','m485','m445','m439','m442'],MS=['m441','m485'];
$('#cn').innerHTML=COMBOS.map((c,i)=>`<button type="button" data-i="${i}" aria-label="${c[0]} piezas">${c[0]}</button>`).join('');$('#ct').innerHTML='<button type="button" data-s="0">Mixto</button><button type="button" data-s="1">Solo salmón</button>';
function combo(){const [n,m,r,g,a,b]=COMBOS[cb],p=sal?b:a,M=sal?MS:MX,l=[...Array(m).fill('mmaki'),...Array.from({length:r},(_,i)=>M[i%M.length]),...Array(g).fill('mnigiri')];
 $$('#cn button').forEach((x,i)=>x.setAttribute('aria-pressed',i==cb));$$('#ct button').forEach((x,i)=>x.setAttribute('aria-pressed',i==sal));
 $('#cd').textContent=(m?m+' makis, ':'')+r+' rolls y '+g+' nigiris.';$('#cp').textContent=plata(p);$('#cx').textContent=plata(p/n)+' por pieza';
 const B=$('#bd'),W=B.clientWidth-(innerWidth>700?60:44),H=B.clientHeight-(innerWidth>700?60:44),g0=innerWidth>700?10:7;let w=120;while(w>24&&Math.floor((W+g0)/(w+g0))*Math.floor((H+g0)/(w+g0))<n)w--;B.style.setProperty('--w',w+'px');B.innerHTML=l.map((x,i)=>`<span style="--i:${i}"><img src="img/${x}.webp" alt=""></span>`).join('')}
$('#cn').onclick=e=>{const b=e.target.closest('button');if(b){cb=+b.dataset.i;combo()}};$('#ct').onclick=e=>{const b=e.target.closest('button');if(b){sal=+b.dataset.s;combo()}};
$('#ca').onclick=()=>{const c=COMBOS[cb];suma({k:'combo'+c[0]+sal,n:`Combinado ${c[0]} piezas`,l:sal?'Solo salmón':'Mixto',p:sal?c[5]:c[4],im:sal?'s485':'s441'});aviso('Combinado sumado')};
let an=innerWidth;addEventListener('resize',()=>{if(innerWidth!=an){an=innerWidth;combo()}});

/* pedido */
function suma(l){const o=carro.find(c=>c.k==l.k);o?o.q++:carro.push({...l,q:1});cuenta()}
function pon(id,t,img){const x=IT[id];suma({k:id+'|'+t,n:x.n,l:x.pr[t][0],p:x.pr[t][1],im:x.im});aviso(x.n+', sumado');if(img&&!QUIETO&&x.im){const a=img.getBoundingClientRect(),b=$('#ab').getBoundingClientRect(),v=new Image();v.src=img.src;v.className='vu';v.style.cssText=`left:${a.left+a.width/2-42}px;top:${a.top+a.height/2-34}px;border-radius:12px`;document.body.append(v);v.animate([{transform:'none',opacity:1},{transform:`translate(${b.left+b.width/2-a.left-a.width/2}px,${b.top-a.top-a.height/2+14}px) scale(.25)`,opacity:.5}],{duration:520,easing:'cubic-bezier(.4,0,.5,1)'}).onfinish=()=>v.remove()}}
function mueve(k,d){const c=carro.find(o=>o.k==k);if(c){c.q+=d;if(c.q<1)carro=carro.filter(o=>o!=c)}cuenta()}
function cuenta(){const n=carro.reduce((a,c)=>a+c.q,0);$('#n').textContent=n;$('#ab').classList.remove('late');void $('#ab').offsetWidth;$('#ab').classList.add('late');pies();if($('#car').open)verCarro()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-ab]');if(b){const x=IT[b.dataset.ab];pon(x.id,x.pr.length-1&&1)}});
let ta;function aviso(t){$('#av').textContent=t;$('#av').classList.add('v');clearTimeout(ta);ta=setTimeout(()=>$('#av').classList.remove('v'),1900)}
const MODO={envio:['Me lo traen','Sale del local del centro. El costo y la demora te los confirman'],centro:['Lo paso a buscar por el centro','Diagonal 74 N° 1531, entre 10 y 48'],retiro:['Lo paso a buscar por El Retiro','Calle 44 entre 157 y 158']};
const cab=t=>`<div class="ch"><h2>${t}</h2><button type="button" data-x aria-label="Cerrar">×</button></div>`,tot=()=>carro.reduce((a,c)=>a+c.p*c.q,0);
function verCarro(){const c=$('#car .cl'),y=c?c.scrollTop:0;$('#car').innerHTML=cab('Mi pedido')+(carro.length?`<div class="cl">${carro.map(c=>`<div class="li">${c.im?`<img src="img/${c.im}.webp" alt="">`:'<i></i>'}<div><b>${c.n}</b>${c.l?`<small>${c.l}</small>`:''}<em>${plata(c.p*c.q)}</em></div><div class="pq"><button type="button" data-k="${c.k}" data-d="-1" aria-label="Sacar uno">−</button><b>${c.q}</b><button type="button" data-k="${c.k}" data-d="1" aria-label="Sumar uno">+</button></div></div>`).join('')}<div class="md" role="group" aria-label="Cómo lo recibís">${Object.entries(MODO).map(([k,[a,b]])=>`<button type="button" data-md="${k}" aria-pressed="${k==como}">${a}<small>${b}</small></button>`).join('')}</div></div><div class="cf"><p class="to"><span>Total${como=='envio'?' sin envío':''}</span><span>${plata(tot())}</span></p><button type="button" class="btn" data-fin>Pedir por WhatsApp</button></div>`:'<div class="cl"><div class="va"><p>Todavía no elegiste nada.</p><button type="button" class="btn" data-x>Ver la carta</button></div></div>');if(y)$('#car .cl').scrollTop=y}
function mensaje(t,m,q){$('#car').innerHTML=cab(t)+`<div class="cl"><div class="wa"><p>${m}</p></div><p class="nt">En la página real este mensaje se abre en tu WhatsApp, listo para mandarle a ${q}. Esto es una muestra: no se envió nada.</p></div><div class="cf"><button type="button" class="btn" data-x>Volver</button></div>`;if(!$('#car').open)$('#car').showModal()}
$('#ab').onclick=()=>{verCarro();$('#car').showModal()};
$('#car').onclick=e=>{if(e.target==$('#car')||e.target.closest('[data-x]'))return $('#car').close();const D=e.target.closest('button')?.dataset;if(!D)return;if(D.k)mueve(D.k,+D.d);else if(D.md){como=D.md;verCarro()}else if('fin' in D)mensaje('Así llega tu pedido','Hola! Quiero pedir:\n'+carro.map(c=>`${c.q} x ${c.n}${c.l?' ('+c.l.toLowerCase()+')':''} ${plata(c.p*c.q)}`).join('\n')+`\nTotal ${plata(tot())}\n${como=='envio'?'Me lo traen a: (tu dirección)':MODO[como][0]}`,como=='retiro'?'Akari El Retiro':'Akari Centro')};

/* reserva */
const H={local:0,dia:0,hora:'21:00',per:2},hoy=new Date(new Date().toLocaleString('en-US',{timeZone:'America/Argentina/Buenos_Aires'})),DIAS=Array.from({length:10},(_,i)=>{const d=new Date(hoy);d.setDate(d.getDate()+i+1);return d}),nd=d=>d.toLocaleDateString('es-AR',{weekday:'long',day:'numeric',month:'numeric'}).replace('-','/');
const bt=(g,v,t,on)=>`<button type="button" class="o" data-g="${g}" data-v="${v}" aria-pressed="${on}">${t}</button>`;
function reserva(){const d=DIAS[H.dia].getDay(),hs=H.local?['Mediodía','Noche']:[...(d>0&&d<6?['12:00','13:00']:[]),'19:00','20:00','21:00','22:00'];if(!hs.includes(H.hora))H.hora=H.local?'Noche':'21:00';
 $('#rl1').innerHTML=['Centro, Diagonal 74','El Retiro, calle 44'].map((t,i)=>bt('local',i,t,H.local==i)).join('');const y=$('#rd').scrollLeft;$('#rd').innerHTML=DIAS.map((x,i)=>bt('dia',i,i?nd(x):'Mañana',H.dia==i)).join('');$('#rd').scrollLeft=y;$('#rh').innerHTML=hs.map(h=>bt('hora',h,h,H.hora==h)).join('')+(H.local?'<p class="no">La hora exacta te la confirman ellos.</p>':'');$('#rp').textContent=H.per}
$('#fr').onclick=e=>{const b=e.target.closest('button');if(!b)return;const D=b.dataset;if(D.g){H[D.g]=D.g=='hora'?D.v:+D.v;reserva();$(`#fr [data-g="${D.g}"][data-v="${D.v}"]`)?.focus({preventScroll:true})}else if(D.p){H.per=Math.max(1,Math.min(20,H.per+ +D.p));reserva()}};
$('#fr').onsubmit=e=>{e.preventDefault();const h=H.hora;mensaje('Así llega tu reserva',`Hola! Quiero reservar una mesa para ${H.per} ${H.per>1?'personas':'persona'}, el ${nd(DIAS[H.dia])}, ${H.local?(h=='Noche'?'a la noche':'al mediodía'):'a las '+h}. ¿Tienen lugar?`,H.local?'Akari El Retiro':'Akari Centro')};

$('#rs').innerHTML=[0,1].map(v=>RESENAS.map(([n,s,t])=>`<figure${v?' aria-hidden="true"':''}><p aria-label="${s} de 5 estrellas">${'★'.repeat(s)}</p><blockquote>${t}</blockquote><figcaption>${n}</figcaption></figure>`).join('')).join('');
$$('[data-modo]').forEach(b=>b.onclick=()=>{const o=b.dataset.modo=='original';$('#orig').hidden=!o;$('#nueva').hidden=o;$$('[data-modo]').forEach(q=>q.setAttribute('aria-pressed',q==b));scrollTo(0,0);if(!o)combo()});
pies();filtra();combo();reserva();
