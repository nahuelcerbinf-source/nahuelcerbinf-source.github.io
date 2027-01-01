(()=>{
const $=s=>document.querySelector(s),D=document,H=D.documentElement;
const anim=/[?&]animada/.test(location.search);const quieto=!anim&&matchMedia('(prefers-reduced-motion: reduce)').matches;if(quieto)H.classList.add('q');
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),tr=(p,a,b)=>cl((p-a)/(b-a)),su=t=>t*t*(3-2*t);
// ---- llegada
const sec=$('#llegada'),esc=$('#esc'),tit=$('#tit'),ciu=$('#ciu'),fac=$('#fac'),fic=$('#fic'),baja=$('#baja'),cab=$('#cab');
let W,A,ch,fw,fh;
function mide(){W=esc.clientWidth;A=esc.clientHeight;ch=ciu.offsetHeight;const ang=W/A<1.05;fw=ang?A*1.5:Math.max(W,A*1.5);fh=fw/1.5;fac.style.width=fw+'px';fac.style.height=fh+'px';pinta()}
function pinta(){
  const r=sec.getBoundingClientRect(),p=cl(-r.top/(r.height-A)),ang=W/A<1.05;
  cab.classList.toggle('f',p>.5||r.bottom<72);
  if(r.bottom<0)return;
  // la ciudad sube y tapa el pie de las letras; después baja y deja pasar al hotel
  const a=su(tr(p,0,.34)),b=su(tr(p,.42,.74)),c=su(tr(p,.74,.97));
  const pico=ang?.60:.70;// cuánto del alto de la ciudad queda escondido al empezar
  ciu.style.transform=`translate3d(-50%,${(pico*(1-a)*ch+b*ch*.55).toFixed(1)}px,0)`;
  tit.style.transform=`translate3d(${(-b*W*.45).toFixed(1)}px,${(-a*A*(ang?.03:.045)-b*A*.1).toFixed(1)}px,0)`;tit.style.opacity=1-tr(p,.55,.68);
  // el hotel entra por la derecha, como al doblar la esquina, y después se mira de arriba a abajo
  const xf=ang?-(fw*.17):0,xf2=ang?-(fw*.52-W*.5):0,x=W*1.02+(xf-W*1.02)*b+(xf2-xf)*c,y=-(fh-A)*c*(ang?1:1);
  const e=1.12-.12*b;fac.style.transform=`translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) scale(${e.toFixed(4)})`;fac.style.transformOrigin='0 0';
  const f=tr(p,.80,.90);fic.style.opacity=f;fic.style.visibility=f>.02?'visible':'hidden';fic.style.transform=`translateY(${((1-su(f))*26).toFixed(1)}px)`;
  baja.style.opacity=1-tr(p,.03,.1);
}
let pd=0;addEventListener('scroll',()=>{if(!pd){pd=1;requestAnimationFrame(()=>{pd=0;pinta()})}},{passive:true});addEventListener('resize',mide);
if(ciu.complete)mide();else ciu.onload=mide;mide();
// ---- habitaciones (datos de la web del hotel, 1/1/2027)
const k2='<rect x="26" y="14" width="68" height="74" rx="4"/><rect x="31" y="19" width="26" height="15" rx="4"/><rect x="63" y="19" width="26" height="15" rx="4"/><path d="M26 44h68"/>',
 dos='<rect x="8" y="14" width="46" height="74" rx="4"/><rect x="66" y="14" width="46" height="74" rx="4"/><rect x="17" y="19" width="28" height="15" rx="4"/><rect x="75" y="19" width="28" height="15" rx="4"/><path d="M8 44h46M66 44h46"/>';
const HAB=[
 {n:'Confort',m:30,p:2,d:100,f:'confort',c:k2,cam:'King de 2 × 2 m, o dos de 0,95 × 2 m',t:'Con vista al exterior. Hay una versión adaptada para silla de ruedas.',alt:'Cama king con almohadones mostaza y un cuadro abstracto'},
 {n:'Superior',m:34,p:2,d:109,f:'superior',c:dos,cam:'King de 2 × 2 m, o dos de 0,95 × 2 m',t:'Cuatro metros más que la Confort. Se nota al pie de la cama.',alt:'Dos camas con respaldo de cuero, banquetas y escritorio'},
 {n:'Superior Doble Doble',m:34,p:4,d:134,f:'doble',c:dos,cam:'Dos Queen de 1,4 × 2 m',t:'Para ir en familia o de a cuatro sin pedir dos habitaciones.',alt:'Dos camas grandes, escritorio y cortinas junto a la ventana',pos:'50% 72%'},
 {n:'Junior Suite',m:36,p:2,d:134,f:'king',c:k2,cam:'King de 2 × 2 m, o dos de 0,95 × 2 m',t:'La más amplia antes de la suite.',alt:'Cama king junto al ventanal con cortinas y dos banquetas'},
 {n:'Suite Grand Brizo',m:67,p:2,d:168,f:'suite',c:k2,cam:'King de 2 × 2 m',t:'Más del doble que una Confort. Está en la esquina, con ventanales a dos lados.',alt:'Suite en esquina con ventanales, dos sillones y la ciudad de fondo'}];
const tabs=$('#tabs'),hp=$('#hp'),qu=$('#qu'),pe=$('#pe');let act=0;
HAB.forEach((h,i)=>{const b=D.createElement('button');b.type='button';b.role='tab';b.id='t'+i;b.setAttribute('aria-controls','hp');b.innerHTML=`${h.n}<small>${h.m} m², ${h.p} personas</small>`;b.onclick=()=>ver(i);tabs.append(b);qu.add(new Option(h.n,i));new Image().src='img/'+h.f+'.webp'});
tabs.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();ver((act+d+HAB.length)%HAB.length);tabs.children[act].focus()}});
function ver(i,mudo){act=i;const h=HAB[i];[...tabs.children].forEach((b,j)=>{b.setAttribute('aria-selected',j===i);b.tabIndex=j===i?0:-1});
 const b=tabs.children[i];if(!mudo)tabs.scrollTo({left:b.offsetLeft-tabs.offsetLeft-20,behavior:quieto?'auto':'smooth'});hp.setAttribute('aria-labelledby','t'+i);
 hp.innerHTML=`<div class="hf"><img class="${mudo?'':'en'}" src="img/${h.f}.webp" alt="${h.alt}" ${h.pos?`style="object-position:${h.pos}"`:''}></div><div class="hd"><h3>${h.n}</h3><p>${h.t}</p><div class="hm"><svg viewBox="0 0 120 100" fill="none" stroke="#d79a70" stroke-width="2.4" aria-hidden="true">${h.c}</svg><ul><li>${h.m} m²</li><li>Hasta ${h.p} personas</li><li>${h.cam}</li></ul></div><p>Con Nespresso, pava eléctrica, bañera con ducha, caja fuerte, minibar y wifi.</p><div class="hpz"><p><span>desde</span><b>USD ${h.d}</b><span>por noche</span></p><a class="bt" href="#reservar" data-q="${i}">Reservar esta</a></div></div>`;
}
hp.addEventListener('click',e=>{const a=e.target.closest('[data-q]');if(a){qu.value=a.dataset.q;if(+pe.value>HAB[a.dataset.q].p)pe.value=HAB[a.dataset.q].p;cuenta()}});
ver(0,1);
// ---- reserva
const de=$('#de'),ha=$('#ha'),cta=$('#cta'),iso=d=>new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10),mas=(s,n)=>{const d=new Date(s+'T12:00');d.setDate(d.getDate()+n);return iso(d)};
const hoy=iso(new Date());de.min=hoy;let v=new Date();v.setDate(v.getDate()+((5-v.getDay()+7)%7||7));de.value=iso(v);ha.value=mas(de.value,2);ha.min=mas(de.value,1);
const fe=s=>new Date(s+'T12:00').toLocaleDateString('es-AR',{weekday:'long',day:'numeric',month:'long'});
function cuenta(){if(!de.value||!ha.value){cta.textContent='Elegí las dos fechas para ver la cuenta.';return}
 if(de.value<hoy){de.value=hoy}ha.min=mas(de.value,1);if(ha.value<=de.value)ha.value=mas(de.value,1);
 const n=Math.round((new Date(ha.value+'T12:00')-new Date(de.value+'T12:00'))/864e5);let h=HAB[qu.value],av='';if(+pe.value>h.p){qu.value=2;h=HAB[2];av=' Para '+pe.value+' personas va la Superior Doble Doble.'}
 cta.innerHTML=`<b>Desde USD ${(n*h.d).toLocaleString('es-AR')}</b>${n} ${n===1?'noche':'noches'} en ${h.n}, del ${fe(de.value)} al ${fe(ha.value)}.${av} El precio final depende de la fecha.`}
[de,ha,pe,qu].forEach(e=>e.addEventListener('change',cuenta));$('#rf').addEventListener('submit',e=>e.preventDefault());cuenta();
// ---- recorrido
const visor=$('#visor'),carga=$('#carga'),pl=$('#plano');let api=null,pedido=0,entro=0,visto=0;
pl.innerHTML=`<g transform="matrix(1 0 0 -1 0 4.3)"><rect x="0" y="0" width="7.2" height="4.3" fill="#fff"/><rect width="2.5" height="2.25" fill="#e4e8e6"/>
<g fill="#ded5c7" stroke="#8d8276" stroke-width=".03"><rect x="3.9" y=".1" width="2" height="2.05" rx=".08"/><rect x="3.27" y=".03" width=".5" height=".42"/><rect x="6.03" y=".03" width=".5" height=".42"/><rect x="3.93" y="2.28" width=".84" height=".44" rx=".05"/><rect x="5.03" y="2.28" width=".84" height=".44" rx=".05"/><rect x="2.85" y="3.74" width="1.3" height=".54"/><rect x=".75" y="3.7" width="1.74" height=".58"/><rect x=".03" y=".03" width="1.7" height=".77" rx=".12"/><rect x=".02" y=".95" width=".48" height="1.2"/><circle cx="2.1" cy=".38" r=".21"/><circle cx="5.72" cy="3.72" r=".24"/><rect x="-.38" y="-.38" width=".76" height=".76" rx=".08" transform="translate(6.3 3.25) rotate(32)"/></g>
<path d="M4 .2h.85v.45h-.85zM4.95 .2h.85v.45h-.85z" fill="#fff"/>
<g stroke="#242120" stroke-width=".13" fill="none"><path d="M0 2.4V0H7.2M7.2 4.3H0V3.45M0 2.3H1.5M2.3 2.3H2.55V0"/></g><path d="M7.2 .05V4.25" stroke="#7fa0bd" stroke-width=".12"/>
<g id="yo"><path d="M0 0L1.15 .72A1.36 1.36 0 0 0 1.15 -.72Z" fill="#a3623a" opacity=".35"/><circle r=".15" fill="#a3623a" stroke="#fff" stroke-width=".05"/></g></g>`;
const yo=$('#yo');
function cambio(e){yo.setAttribute('transform',`translate(${e.x.toFixed(2)} ${e.y.toFixed(2)}) rotate(${(e.ya*180/Math.PI).toFixed(1)})`)}
function carga3d(){if(pedido)return;pedido=1;const s=D.createElement('script');s.src='cuarto.js?2';s.onload=async()=>{try{api=await CUARTO.montar(visor,{quieto,cambio,chico:Math.min(innerWidth,innerHeight)<700});window.__api=api;carga.classList.add('ya');setTimeout(()=>carga.hidden=true,900);entra()}catch(x){falla()}};s.onerror=falla;D.body.append(s)}
function falla(){carga.querySelector('p').textContent='Este teléfono no puede abrir el recorrido en 3D. Así se ve la habitación.';pedido=2}
function entra(){if(api&&visto&&!entro){entro=1;api.entrar()}}
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){carga3d();o.disconnect()}},{rootMargin:'1200px 0px'}).observe(visor);
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){visto=1;entra();if(entro)o.disconnect()}},{threshold:.55}).observe(visor);
function marca(m){D.querySelectorAll('[data-modo]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.modo===m))}
visor.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!api)return;entro=1;if(b.dataset.modo){api.modo(b.dataset.modo);marca(b.dataset.modo)}else if(b.dataset.ir){marca('recorrer');api.ir(b.dataset.ir)}});
pl.addEventListener('click',e=>{if(!api)return;const r=pl.getBoundingClientRect();entro=1;marca('recorrer');api.a((e.clientX-r.left)/r.width*7.7-.25,4.3-((e.clientY-r.top)/r.height*4.8-.25))});
// ---- mapa: calles con su numeración real
const CA=[47,48,49,50,51,53,54,55,56,57],mp=$('#mapa'),px=c=>860-(c-.4)*52,py=c=>{const a=CA;let i=a.indexOf(c);if(i<0){i=a.findIndex(x=>x>c);i=i-1+(c-a[i-1])/(a[i]-a[i-1])}return 44+i*61};
const LU=[['Teatro Argentino','20 m',9.5,52],['Municipalidad','300 m',11.5,52],['Casa de Gobierno','300 m',5.5,52],['Plaza Moreno','400 m',13,52],['Pasaje Rodrigo','450 m',4.5,50],['Catedral','600 m',14.5,52],['Casa Curutchet','1,2 km',1.5,53],['Museo de Ciencias Naturales','2 km',.25,56.6]];
let s='<rect width="900" height="640" fill="#f4f1eb"/>';const av=[1,7,13,51,53];
const zona=(a,b,c,d,f)=>`<rect x="${px(b)}" y="${py(c)}" width="${px(a)-px(b)}" height="${py(d)-py(c)}" fill="${f}"/>`;
s+=`<rect x="${px(1)}" y="0" width="60" height="640" fill="#cdd6b8"/>`+zona(12,14,50,54,'#cdd6b8')+zona(6,7,50,54,'#cdd6b8');
for(let c=1;c<=16;c++)s+=`<path d="M${px(c)} 0V640" stroke="#d3cbbe" stroke-width="${av.includes(c)?11:4}"/>`;
for(const c of CA)s+=`<path d="M0 ${py(c)}H${px(1)}" stroke="#d3cbbe" stroke-width="${av.includes(c)?11:4}"/>`;
s+=zona(12,14,50,54,'#cdd6b8')+zona(6,7,50,54,'#cdd6b8')+zona(9,10,51,53,'#e3c6ae')+zona(11,12,51,53,'#e3c6ae')+zona(14,15,51,53,'#e3c6ae')+zona(5,6,51,53,'#e3c6ae');
for(const c of[1,7,13])s+=`<text x="${px(c)+9}" y="630" class="n">${c}</text>`;for(const c of[51,53,57])s+=`<text x="6" y="${py(c)-9}" class="n">${c}</text>`;
const hx=px(9.45),hy=py(51)-14;s+='<path id="lin" fill="none" stroke="#a3623a" stroke-width="5" stroke-linejoin="round"/>';
LU.forEach((l,i)=>s+=`<circle class="pt" data-i="${i}" cx="${px(l[2])}" cy="${py(l[3])}" r="9" fill="#242120"/>`);
s+=`<g transform="translate(${hx} ${hy})"><path d="M0 0L-15 -22A19 19 0 1 1 15 -22Z" fill="#a3623a"/><circle cy="-33" r="7" fill="#fff"/></g><g id="rot"><rect rx="3" height="38" y="-19" fill="#242120"/><text y="7" fill="#fff" text-anchor="middle"></text></g>`;
mp.innerHTML='<style>text{font:500 20px Jost,sans-serif;fill:#242120}.n{font-size:17px;fill:#5f5751}.pt{cursor:pointer}#rot text{fill:#fff}</style>'+s;
const ul=$('#lug');function sen(i){const l=LU[i],x=px(l[2]),y=py(l[3]),ye=py(51);[...ul.children].forEach((e,j)=>e.classList.toggle('si',j===i));mp.querySelectorAll('.pt').forEach((c,j)=>{c.setAttribute('fill',j===i?'#a3623a':'#242120');c.setAttribute('r',j===i?12:9)});
 mp.querySelector('#lin').setAttribute('d',`M${hx} ${ye}H${x}V${y}`);const t=mp.querySelector('#rot text'),r=mp.querySelector('#rot rect');t.textContent=l[0];const w=t.getComputedTextLength()+28;r.setAttribute('width',w);r.setAttribute('x',-w/2);mp.querySelector('#rot').setAttribute('transform',`translate(${cl(x,w/2+8,892-w/2)} ${y+(y>ye?40:-38)})`)}
LU.forEach((l,i)=>{const e=D.createElement('li');e.innerHTML=`<button type="button">${l[0]}<span>${l[1]}</span></button>`;e.firstChild.onclick=()=>sen(i);ul.append(e)});
mp.addEventListener('click',e=>{const c=e.target.closest('.pt');if(c)sen(+c.dataset.i)});sen(5);D.fonts&&D.fonts.ready.then(()=>sen(5));
})();
