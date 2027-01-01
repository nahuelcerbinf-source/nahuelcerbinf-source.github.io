(()=>{const $=s=>document.querySelector(s),RM=matchMedia('(prefers-reduced-motion:reduce)').matches&&!/animada/.test(location.search),H=document.documentElement;H.classList.add(RM?'rm':'an');
/* ---------- recorrido ---------- */
// Las tres primeras fotos viven en un mismo plano: el hotel de lejos, el de cerca y el mirador de hoy caen uno sobre otro.
const K1=1/3.01,K2=K1/4.88,X1=547-230*K1,Y1=365-150*K1,X2=X1+(628-597/4.88)*K1,Y2=Y1+(152-464/4.88)*K1;
const M=[{i:'lejos',x:0,y:0,k:1,w:1200,h:688,c:[690,430]},{i:'cerca',x:X1,y:Y1,k:K1,w:1200,h:688,c:[660,350]},{i:'mirador',x:X2,y:Y2,k:K2,w:1200,h:800,c:[597,470]}];
const ST=PARADAS.slice(3).map(p=>({...p,w:1200,h:688})),T0=3.3,FIN=T0+ST.length+.65,caja=$('#capas'),esc=$('#esc'),via=$('#viaje');
via.style.setProperty('--u',FIN+.95);
[...ST].reverse().forEach(o=>o.e=nueva(o));M.forEach(o=>o.e=nueva(o));caja.append(...[...ST].reverse().map(o=>o.e),...M.map(o=>o.e));M[1].e.classList.add('fe');M[2].e.classList.add('fe');
function nueva(o){const e=new Image(o.w,o.h);e.alt='';e.decoding='async';if(o.i=='lejos')e.src='img/lejos.webp';return e}
const cargar=()=>[...M,...ST].reduce((p,o)=>p.then(()=>{if(!o.e.src)o.e.src='img/'+o.i+'.webp';return o.e.decode().catch(()=>0)}),Promise.resolve());if(document.readyState=='complete')cargar();else addEventListener('load',cargar);
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),sua=t=>t*t*(3-2*t),tr=(t,a,b)=>cl((t-a)/(b-a));let W,A;
const medir=()=>{W=esc.clientWidth;A=esc.clientHeight};
function cubre(o){const s=Math.max(W/o.w,A/o.h),mx=W/2/s,my=A/2/s;const cx=cl(o.c[0],mx,o.w-mx),cy=cl(o.c[1],my,o.h-my);return{s:s/o.k,x:o.x+cx*o.k,y:o.y+cy*o.k}}
function entre(a,b,t){if(t<=0)return a;if(t>=1)return b;const s=a.s*Math.pow(b.s/a.s,t),q=(1/a.s-1/s)/(1/a.s-1/b.s);return{s,x:a.x+(b.x-a.x)*q,y:a.y+(b.y-a.y)*q}}
const ver=(e,op)=>{e.style.visibility=op>.003?'visible':'hidden';e.style.opacity=op};
let CP=[],act=-1,pend;
function pinta(){pend=0;const r=via.getBoundingClientRect(),top=esc.offsetTop?65:0,u=cl(-(r.top-H.querySelector('header').offsetHeight)/(r.height-A),0,1)*FIN;let t=u;
if(RM)t=u<.45?0:u<1.15?.8:u<2.4?1.6:u<T0?3.1:Math.min(T0+Math.floor(u-T0)+.3,FIN);
const c0=cubre(M[0]),c1=cubre(M[1]),c2=cubre(M[2]),a=sua(tr(t,.2,1.45)),b=sua(tr(t,1.85,3));const c=b>0?entre(c1,c2,b):entre(c0,c1,a);const k=t-T0;
// entrar al mirador
const en=tr(t,T0-.3,T0);const s=c.s*(1+en*en*1.1);
M.forEach((o,j)=>{const z=s*o.k;o.e.style.transform=`translate(${W/2-(c.x-o.x)*s}px,${A/2-(c.y-o.y)*s}px) scale(${z})`});
ver(M[0].e,t<1.5?1:0);ver(M[1].e,t<3.05?sua(tr(a,.5,.88)):0);ver(M[2].e,t<T0?sua(tr(b,.3,.72))*(1-sua(tr(t,T0-.16,T0))):0);
const fe=(e,q)=>{e.style.setProperty('--a',55+q*95+'%');e.style.setProperty('--b',100+q*70+'%')};fe(M[1].e,tr(a,.8,1));fe(M[2].e,tr(b,.92,1));
ST.forEach((o,j)=>{const l=k-j,ult=j==ST.length-1,L=ult?1.75:1;if(l<-.2||l>=L&&!ult){ver(o.e,0);return}
const sal=ult?sua(tr(l,.62,1.5)):Math.pow(tr(l,.68,1),2),z=Math.max(W/o.w,A/o.h)*(RM&&!ult?1:(1+.1*cl(l+.2,0,.9))*Math.pow(o.z,sal)),ir=sua(tr(l,.5,ult?1.15:.95)),mx=W/2/z,my=A/2/z;
const x=cl(o.m+(o.f[0]-o.m)*ir,mx,o.w-mx),y=cl(344+(o.f[1]-344)*ir,my,o.h-my);o.e.style.transform=`translate(${W/2-x*z}px,${A/2-y*z}px) scale(${z})`;
ver(o.e,ult?1:1-sua(tr(l,.84,1)))});
const fin=tr(k-(ST.length-1),1.25,1.6);$('#blanco').style.opacity=RM?0:fin;$('#hilo').style.opacity=RM?1:1-fin;
const ti=1-tr(t,.12,.42);$('#tit').style.opacity=ti;$('#tit').style.visibility=ti>0?'visible':'hidden';
const n=t<.45?-1:t<1.05?0:t<2.3?1:t<T0-.06?2:k>ST.length-.3&&!RM?-1:Math.min(3+Math.floor(k+.06),PARADAS.length-1);
if(n!=act){CP.forEach((e,i)=>e.classList.toggle('si',i==n));act=n}
const pos=u<T0?tr(u,0,T0-.4)*2:2+tr(u,T0-.4,FIN-1.1)*(PARADAS.length-3),f=pos/(PARADAS.length-1);$('#paj').style.left=f*100+'%';$('#paj').style.bottom=11+(RM?0:Math.abs(Math.sin(u*9))*4)+'px';[...$('#par').children].forEach((e,i)=>e.classList.toggle('ya',i<=pos+.05))}
$('#car').innerHTML=PARADAS.map(p=>`<div class="tk"><b>${p.n}</b><p>${p.t}</p></div>`).join('');CP=[...$('#car').children];
$('#par').innerHTML=PARADAS.map((p,i)=>`<button data-i="${i}" aria-label="Ir a: ${p.n}"></button>`).join('');
$('#par').onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.i,u=[.75,1.65,3.05][i]??T0+i-3+.3,r=via.getBoundingClientRect();scrollTo({top:scrollY+r.top-$('header').offsetHeight+u/FIN*(r.height-A)+1,behavior:RM?'auto':'smooth'})};
$('#tit a').onclick=e=>{e.preventDefault();scrollTo({top:$('#habitaciones').getBoundingClientRect().top+scrollY-60,behavior:'auto'});$('#t0').focus({preventScroll:true})};
const pide=()=>{if(!pend)pend=requestAnimationFrame(pinta)};addEventListener('scroll',pide,{passive:true});addEventListener('resize',()=>{medir();pide()});medir();pinta();
/* ---------- habitaciones ---------- */
let h=0,ft=0;const IMG=(n,a,l)=>`<img src="img/${n}.webp" width="952" height="545" alt="${a}"${l?' loading="lazy"':''}>`;
function habs(){const o=HAB[h];$('#tabs').innerHTML=HAB.map((o,i)=>`<button role="tab" id="t${i}" aria-controls="hab" aria-selected="${i==h}" tabindex="${i==h?0:-1}" data-h="${i}">${o.n}</button>`).join('');
$('#hab').innerHTML=`<div class="hb" role="tabpanel" aria-labelledby="t${h}"><div class="g">${IMG(o.f[ft],'Habitación '+o.n+', foto '+(ft+1),1)}<div class="mi">${o.f.map((f,i)=>`<button data-f="${i}" aria-pressed="${i==ft}" aria-label="Ver foto ${i+1}">${IMG(f,'',1)}</button>`).join('')}</div></div><div><p class="d">${o.b}</p><dl>${o.q.map(q=>`<div><dt>${q[0]}</dt><dd>${q[1]}</dd></div>`).join('')}</dl><a class="btn" href="#fechas">Ver fechas para esta</a></div></div>`}
const ponH=i=>{h=i;ft=0;per=Math.min(per,HAB[h].max);habs();pedido()};
$('#tabs').onclick=e=>{const b=e.target.closest('[data-h]');if(b){ponH(+b.dataset.h);$('#t'+h).focus({preventScroll:true})}};$('#tabs').onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){ponH((h+d+3)%3);$('#t'+h).focus()}};
$('#hab').onclick=e=>{const b=e.target.closest('[data-f]');if(b){ft=+b.dataset.f;habs();$(`[data-f="${ft}"]`).focus({preventScroll:true})}};
/* ---------- fechas y agenda ---------- */
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`,de=s=>new Date(s+'T12:00'),MES='enero febrero marzo'.split(' '),DS='domingo lunes martes miércoles jueves viernes sábado'.split(' '),lin=s=>{const d=de(s);return`${DS[d.getDay()]} ${d.getDate()} de ${MES[d.getMonth()]}`},noc=()=>Math.round((de(ha)-de(dd))/864e5);
const hoyR=iso(new Date()),HOY=hoyR>'2027-03-20'||hoyR<'2027-01-01'?'2027-01-01':hoyR;let mes=de(HOY).getMonth(),dd='',ha='',per=2;
function cal(){const n=new Date(2027,mes+1,0).getDate(),p=(new Date(2027,mes,1).getDay()+6)%7;let s='';for(let d=1;d<=n;d++){const k=`2027-0${mes+1}-${String(d).padStart(2,'0')}`,ev=AG.some(a=>a.d==k),c=[k==dd||k==ha?'pu':'',dd&&ha&&k>dd&&k<ha?'en':'',ev?'ev':''].join(' ').trim();s+=`<button data-d="${k}" class="${c}" ${k<HOY?'disabled':''} aria-label="${lin(k)}${ev?', hay actividad':''}"${k==dd||k==ha?' aria-pressed="true"':''} ${d==1?`style="grid-column:${p+1}"`:''}>${d}</button>`}
$('#cal').innerHTML=`<div class="ms"><button data-m="-1" aria-label="Mes anterior" ${mes<=de(HOY).getMonth()?'disabled':''}>‹</button><span>${MES[mes][0].toUpperCase()+MES[mes].slice(1)} 2027</span><button data-m="1" aria-label="Mes siguiente" ${mes==2?'disabled':''}>›</button></div><div class="gr">${[...'LMMJVSD'].map(x=>`<i aria-hidden="true">${x}</i>`).join('')}${s}</div><p class="ley">Ese día hay una charla o cine</p>`;
$('#ay').textContent=!dd?'Tocá el día que llegás.':!ha?`Llegás el ${lin(dd)}. Ahora tocá el día que te vas.`:`Del ${lin(dd)} al ${lin(ha)}, ${noc()} ${noc()==1?'noche':'noches'}.`}
function agenda(){let L,T;if(dd&&ha){L=AG.filter(a=>a.d>=dd&&a.d<=ha).map(a=>({...a}));const x=de(dd);let g=[];for(;iso(x)<=ha;x.setDate(x.getDate()+1))if([2,4].includes(x.getDay()))g.push(iso(x));if(g.length)L.push({d:g[0],h:'17',n:'Visita guiada por el hotel',l:'Martes y jueves, con reserva previa. Se paga aparte'});if(dd<='2027-03-06')L.push({d:'',n:'Dos flores gemelas, pinturas de María Luque',l:'En el hotel, hasta el 6 de marzo'});L.sort((a,b)=>(a.d||'9')<(b.d||'9')?-1:1);T=L.length?'Esto pasa mientras estás':'Esos días no hay actividades cargadas'}
else{L=AG.filter(a=>a.d>=HOY);T=L.length?'Lo que viene este verano':'La agenda de enero ya terminó'}
$('#agt').textContent=T;$('#agl').innerHTML=L.map(a=>{const d=a.d&&de(a.d);return`<li><time${a.d?` datetime="${a.d}"`:''}>${d?DS[d.getDay()].slice(0,3)+' '+d.getDate()+'/'+(d.getMonth()+1):'Todos los días'}</time><div><b>${a.n}</b><span>${a.h?a.h+' h. ':''}${a.l}</span></div></li>`}).join('')}
const msj=()=>`Hola, quiero consultar por una habitación ${HAB[h].n.toLowerCase()} para ${per} ${per==1?'persona':'personas'}.\nLlegada: ${lin(dd)}\nSalida: ${lin(ha)} (${noc()} ${noc()==1?'noche':'noches'})\n¿Tienen lugar y cuánto sale?`;
function pedido(){if(!dd||!ha){$('#ped').innerHTML='';return}$('#ped').innerHTML=`<div class="pd"><div><h3>Tu estadía</h3><div class="l"><label for="sh">Habitación</label><select id="sh">${HAB.map((o,i)=>`<option value="${i}" ${i==h?'selected':''}>${o.n}</option>`).join('')}</select></div><div class="l"><span>Personas</span><div class="ct"><button data-p="-1" aria-label="Una persona menos" ${per<2?'disabled':''}>−</button><b>${per}</b><button data-p="1" aria-label="Una persona más" ${per>=HAB[h].max?'disabled':''}>+</button></div></div><div class="l"><span>Incluye</span><b>${h==2?'Desayuno y carpa':'Desayuno, cena y carpa'}</b></div><div class="l"><span>${noc()} ${noc()==1?'noche':'noches'}</span><b>$ ______</b></div><small>El precio lo carga el hotel y aparece acá.</small></div><div><h3>Así le llega al hotel</h3><div class="msj">${msj()}</div><button class="btn" id="cop">Copiar el mensaje</button><small>Es una muestra: no se envía nada.</small></div></div>`}
$('#cal').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.m){mes+=+b.dataset.m;cal();(document.querySelector(`[data-m="${b.dataset.m}"]:not(:disabled)`)||$('#cal button:not(:disabled)')).focus({preventScroll:true});return}const d=b.dataset.d;if(!dd||ha||d<=dd){dd=d;ha=''}else ha=d;cal();agenda();pedido();$(`[data-d="${d}"]`).focus({preventScroll:true})};
$('#ped').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.p){per+=+b.dataset.p;pedido();$(`[data-p="${b.dataset.p}"]`).focus({preventScroll:true})}else if(b.id=='cop'){const ok=()=>b.textContent='Copiado',no=()=>{const r=document.createRange();r.selectNodeContents($('.msj'));getSelection().removeAllRanges();getSelection().addRange(r);b.textContent='Quedó marcado, copialo'};navigator.clipboard?navigator.clipboard.writeText(msj()).then(ok,no):no()}};
$('#ped').onchange=e=>{if(e.target.id=='sh'){ponH(+e.target.value);$('#sh').focus({preventScroll:true})}};
/* ---------- opiniones y álbum ---------- */
const op=(o,x)=>`<div class="op"${x?' aria-hidden="true"':''}><p>${o[1]}</p><span><b>${o[0]}</b>, ${o[2]} de 5 en Google</span></div>`;$('#ops').innerHTML=OPS.map(o=>op(o)).join('')+(RM?'':OPS.map(o=>op(o,1)).join(''));
$('#tira').innerHTML=ALB.map(a=>`<figure>${IMG(a[0],a[2],1)}<figcaption><b>${a[1]}</b>${a[2]}<small>${a[3]}</small></figcaption></figure>`).join('');
habs();cal();agenda();pedido()})();
