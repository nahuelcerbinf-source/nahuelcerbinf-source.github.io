/* Portada: la botella gira y con ella cambia el gin. Un solo número, `pos` (0 a 4, en ronda), mueve todo:
   etiqueta, líquido, color de fondo, nombre, botánicos y precio. Medio giro de botella es un gin. */
(()=>{
const G=TIENDA.gines,N=G.length,mod=(a,n)=>((a%n)+n)%n;
/* fondo: arriba y abajo, tomados de los colores de cada gin que ya usa la demo */
const F={pea:['#b9a9f7','#8f7bec'],clasico:['#e6edf1','#b9c8d1'],rubi:['#f9b3a0','#e87f6c'],givre:['#ffadd0','#ec7dab'],peagivre:['#dfa3ee','#b06fd2']};
const PARTE={pea:['Pea','Flower'],clasico:['Clá','sico'],rubi:['Ru','bí'],givre:['Gi','vré'],peagivre:['Pea Flower','Givré']};
const DICE={pea:'Azul en la botella, violeta con tónica.',clasico:'Seco, herbal y cítrico.',rubi:'Frutal, especiado y sin azúcar agregada.',givre:'Con brillo comestible y nueve colores para elegir.',peagivre:'Pea Flower con brillo plateado.'};
/* bordes de cada etiqueta en la foto: centro y costado, arriba y abajo (lienzo de 480 x 1240) */
const B={pea:[646,618,1043,992],clasico:[647.6,618,1039,980],rubi:[584,584,1092,1092],givre:[642.6,614,1026.6,980],peagivre:[620,620,1031,1016]};
const W=480,H=1240,LW=480,LH=440,quieto=matchMedia('(prefers-reduced-motion:reduce)').matches&&!/animada/.test(location.search);
const foto={},pide=(k,g)=>foto[k+g]||=Object.assign(new Image,{src:`img/${k}-${g}.webp`,onload:()=>pinta()});
let pos=0,meta=0,puesto=0,raf=0,toque=null,visto=0;
const bot=id=>TIENDA.bot[id].replace(/ y (?=[^,]*$)/,', ').split(', ').map(x=>`<li>${x[0].toUpperCase()+x.slice(1)}</li>`).join('');
const nombre=id=>PARTE[id].map((t,i)=>`<span class="m${i}${t.length>6?' lar':''}">${t.replace(' ','<br>')}</span>`).join('');
const izq=id=>`<p class="ti">${TIENDA.titulo[id]}</p><p class="di">${DICE[id]}</p><ul class="bo" aria-label="Botánicos">${bot(id)}</ul>`;
const der=(p,k)=>{const v=p.v[k];return `${ops(p,k)}<p class="precio">${plata(v.p)}<small>10% menos llevando 6 o más</small></p><button class="btn" data-hadd>Agregar al carrito</button><p class="may"><b>+18</b> <span>Venta solo a mayores de 18 años. <a href="#/p/${p.id}">Ver la ficha</a></span></p>`};
const flecha=d=>`<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d<0?'M15 5l-7 7 7 7':'M9 5l7 7-7 7'}"/></svg>`;
TIENDA.portadaHtml=(p,k,v)=>{const i=G.indexOf(p.id);if(i>=0&&mod(puesto,N)!=i){puesto=i;pos=meta=i}
requestAnimationFrame(()=>{for(const g of G){pide('g',g);pide('e',g)}pinta()});
return `<div class="aros" aria-hidden="true"></div>
<h1 class="nom3 ${/^pea/.test(p.id)?"dos":""}" aria-label="Séquito ${TIENDA.corto[p.id]}">${nombre(p.id)}</h1>
<div class="lado iz">${izq(p.id)}</div>
<div class="giro ${v.t=='100 ml'?'chica':''}" id="giro"><canvas width="${W}" height="${H}" role="img" aria-label="Botella de ${p.n}"></canvas><img class="b100" src="img/b-${p.v[p.v.length-1].i}.webp" alt="" draggable="false"><p class="pista" ${visto?'hidden':''} aria-hidden="true">Arrastrá la botella</p></div>
<button class="fl a" data-gira="-1" aria-label="Gin anterior">${flecha(-1)}</button><button class="fl s" data-gira="1" aria-label="Gin siguiente">${flecha(1)}</button>
<div class="lado de compra">${der(p,k)}</div>
<div class="gines" data-corte="libre" role="group" aria-label="Elegí el gin">${G.map(id=>`<button data-gira-a="${id}" aria-pressed="${id==p.id}"><i class="d-${id}"></i>${TIENDA.corto[id]}</button>`).join('')}</div>`};
/* pone los datos del gin sin rehacer la portada, así el arrastre no se corta */
function poner(n){puesto=n;const id=G[mod(n,N)],i=P.findIndex(p=>p.id==id),[p]=P.splice(i,1);P.unshift(p);const h=$('#hero'),k=ki(p);if(!h)return;
 $('.nom3',h).setAttribute('aria-label','Séquito '+TIENDA.corto[id]);$('.nom3',h).classList.toggle('dos',/^pea/.test(id));$('.nom3',h).innerHTML=nombre(id);$('.iz',h).innerHTML=izq(id);$('.de',h).innerHTML=der(p,k);
 $('canvas',h).setAttribute('aria-label','Botella de '+p.n);$('.b100',h).src=`img/b-${p.v[p.v.length-1].i}.webp`;$('.giro',h).classList.toggle('chica',p.v[k].t=='100 ml');
 for(const b of $$('[data-gira-a]',h))b.setAttribute('aria-pressed',b.dataset.giraA==id);
 const c=$('.gines',h),b=$(`[data-gira-a="${id}"]`,c);c.scrollLeft=b.offsetLeft-(c.clientWidth-b.offsetWidth)/2}
const mez=(a,b,t)=>'rgb('+[1,3,5].map(i=>Math.round(parseInt(a.substr(i,2),16)*(1-t)+parseInt(b.substr(i,2),16)*t))+')',suave=t=>t*t*(3-2*t);
function pinta(){const h=$('#hero'),c=h&&$('#giro canvas');if(!c)return;
 const n=Math.floor(pos),f=pos-n,a=G[mod(n,N)],b=G[mod(n+1,N)],t=suave(f),x=c.getContext('2d'),ga=pide('g',a),gb=pide('g',b),ea=pide('e',a),eb=pide('e',b);
 const cerca=Math.abs(pos-Math.round(pos))*2,o=Math.max(0,1-cerca*1.25);
 h.style.setProperty('--f1',mez(F[a][0],F[b][0],t));h.style.setProperty('--f2',mez(F[a][1],F[b][1],t));h.style.setProperty('--nc',G[mod(Math.round(pos),N)]=='clasico'?'#19142e':'#fff');h.style.setProperty('--o',o.toFixed(3));h.style.setProperty('--dx',((Math.round(pos)-pos)*70).toFixed(1)+'px');h.style.setProperty('--vu',(pos*72).toFixed(2)+'deg');
 if(!ga.naturalWidth||(f&&!gb.naturalWidth))return;
 x.clearRect(0,0,W,H);x.globalAlpha=1;x.drawImage(ga,0,0);if(f>.001){x.globalAlpha=t;x.drawImage(gb,0,0);x.globalAlpha=1}
 if(!ea.naturalWidth||(f&&!eb.naturalWidth))return;
 /* cada columna del vidrio busca qué parte de la etiqueta tiene enfrente: medio giro trae la del gin que sigue */
 const A=B[a],Z=B[b],q=A.map((v,i)=>v+(Z[i]-v)*t),R=W/2-3,giro=f*Math.PI;
 for(let px=3;px<W-3;px+=2){const u=(px+1-W/2)/R,an=Math.asin(Math.max(-1,Math.min(1,u)))+giro,sig=an>Math.PI/2,s=Math.sin(sig?an-Math.PI:an)*.985,ss=Math.max(-.95,Math.min(.95,s)),cu=1-Math.sqrt(Math.max(0,1-u*u*.985)),y0=q[0]-(q[0]-q[1])*cu,y1=q[2]-(q[2]-q[3])*cu;
  x.drawImage(sig?eb:ea,Math.max(0,Math.min(LW-2,(ss+1)/2*LW-1)),0,2,LH,px,y0,2,y1-y0)}
 /* luz fija del vidrio mientras gira: solo aparece en movimiento, quieta queda la foto */
 if(cerca>.01){x.globalCompositeOperation='source-atop';const g=x.createLinearGradient(0,0,W,0),k=Math.min(1,cerca*2);g.addColorStop(0,`rgba(0,0,0,${.5*k})`);g.addColorStop(.2,'rgba(0,0,0,0)');g.addColorStop(.27,`rgba(255,255,255,${.1*k})`);g.addColorStop(.34,'rgba(255,255,255,0)');g.addColorStop(.8,'rgba(0,0,0,0)');g.addColorStop(1,`rgba(0,0,0,${.55*k})`);x.fillStyle=g;x.fillRect(0,400,W,H-430);x.globalCompositeOperation='source-over'}}
function mueve(p){pos=p;const n=Math.round(pos);if(n!=puesto)poner(n);$('#giro')?.classList.toggle('va',Math.abs(pos-n)>.02);pinta()}
function ir(n){meta=n;cancelAnimationFrame(raf);if(quieto){mueve(n);return}
 const de=pos,d=n-de,ms=Math.min(1500,520+Math.abs(d)*430);let t0=0;if(!d){mueve(n);return}
 const paso=ya=>{t0||=ya;const t=Math.min(1,(ya-t0)/ms);mueve(t<1?de+d*(1-Math.pow(1-t,3)):n);if(t<1)raf=requestAnimationFrame(paso)};raf=requestAnimationFrame(paso)}
const visita=()=>{visto=1;const p=$('.pista');if(p)p.hidden=true};
document.addEventListener('click',e=>{const b=e.target.closest('[data-gira],#hero [data-gira-a]');if(!b)return;visita();
 if(b.dataset.gira)return ir(Math.round(meta)+ +b.dataset.gira);
 /* por el lado más corto */
 let d=mod(G.indexOf(b.dataset.giraA)-Math.round(meta),N);if(d>N/2)d-=N;ir(Math.round(meta)+d)});
document.addEventListener('pointerdown',e=>{const g=e.target.closest?.('#giro');if(!g||e.button)return;cancelAnimationFrame(raf);toque={x:e.clientX,de:pos,u:e.clientX,t:e.timeStamp,v:0,an:$('canvas',g).getBoundingClientRect().width*1.25,g};try{g.setPointerCapture(e.pointerId)}catch{}g.classList.add('mano')});
document.addEventListener('pointermove',e=>{if(!toque)return;const dt=e.timeStamp-toque.t;if(dt>0){toque.v=.6*toque.v+.4*(e.clientX-toque.u)/dt;toque.u=e.clientX;toque.t=e.timeStamp}
 if(Math.abs(e.clientX-toque.x)>4){visita();mueve(toque.de-(e.clientX-toque.x)/toque.an)}});
const suelta=e=>{if(!toque)return;const q=toque;toque=null;q.g.classList.remove('mano');if(e.type=='pointercancel'||e.timeStamp-q.t>90)q.v=0;ir(Math.round(pos-q.v*170/q.an))};
document.addEventListener('pointerup',suelta);document.addEventListener('pointercancel',suelta);
document.addEventListener('keydown',e=>{if(!/^Arrow(Left|Right)$/.test(e.key)||!e.target.closest?.('#hero .gines,#hero .fl'))return;e.preventDefault();visita();ir(Math.round(meta)+(e.key=='ArrowRight'?1:-1))});
/* al entrar, un cuarto de vuelta de presentación, solo con animaciones */
if(!quieto)addEventListener('load',()=>setTimeout(()=>{if(visto||toque||pos||!$('#giro')||scrollY>200)return;let t0=0;const p=ya=>{if(visto||toque)return;t0||=ya;const t=(ya-t0)/1500;if(t>=1){mueve(0);return}mueve(Math.sin(t*Math.PI*2)*.16*(1-t));raf=requestAnimationFrame(p)};raf=requestAnimationFrame(p)},900));
})();
