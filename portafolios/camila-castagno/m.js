(()=>{
const $=(s,e=document)=>[...e.querySelectorAll(s)],id=x=>document.getElementById(x);
const P=[
 {h:'<div class="cara port"><span class="n"></span><small class="f"></small><small>Foto, video y drone de Camila Castagno</small></div>'},
 {i:'vestido',a:'Vestido de encaje en una percha de madera sobre la cama',m:1},
 {i:'ramo',a:'Ramo de rosas, orquídeas y flores bordó con una tarjeta escrita a mano',m:1},
 {i:'novia',a:'Novia con vestido de satén y un ramo de calas blancas'},
 {i:'auto',a:'Pareja dentro de un auto antiguo, de noche'},
 {i:'jeep',a:'Jeep blanco que cruza un campo de polo'},
 {i:'campo',a:'Pareja chiquita en medio de una cancha enorme, en blanco y negro'},
 {i:'deespaldas',a:'Novios de espaldas, caminando de la mano entre los árboles'},
 {i:'festejo',a:'Novia que levanta el ramo junto al novio, al atardecer'},
 {i:'vuelo',a:'El novio en el aire, levantado por los amigos de noche'},
 {h:'<div class="cara port fin"><span>Falta la historia de ustedes</span><a href="#contacto">Contársela a Cami</a></div>'}];
const T=['','Todo empieza acá.','La previa. Los detalles que ese día nadie alcanza a mirar.','El vestido, el ramo y el viaje hasta el lugar.','La llegada, y el campo entero para los dos.','Un rato a solas, y después el festejo.','Hasta que alguien termina por el aire.'];
const TM=['','Todo empieza acá.','La previa. El vestido, antes de que alguien se lo ponga.','El ramo, con una carta adentro.','Los detalles que ese día nadie alcanza a mirar.','El viaje hasta el lugar.','La llegada.','El campo entero para los dos.','Un rato a solas.','Y que empiece el festejo.','Hasta que alguien termina por el aire.','Fotos de distintas bodas registradas por Cami.'];
const lib=id('lib'),sig=id('sig'),at=id('atras'),pie=id('pie'),ca=id('campos'),nom=id('nom'),fec=id('fec'),mq=matchMedia('(max-width:820px)');
let k=0,H=[];
const cara=(p,d)=>{const t=document.createElement('div');t.innerHTML=!p?'<div class="cara"></div>':p.h||`<div class="cara${p.m?' marco':''}"><img src="img/${p.i}.webp" alt="${p.a}"></div>`;const c=t.firstChild;if(d)c.classList.add('d');return c};
const hoja=(a,b)=>{const h=document.createElement('div');h.className='hoja';h.append(cara(a),cara(b,1));return h};
const arma=()=>{lib.innerHTML='<div class="contra"></div>';const t=document.createElement('div');t.className='hoja tapa';t.innerHTML='<div class="cara cuero"><div class="grab"><span class="n"></span><small class="f"></small></div></div><div class="cara d"></div>';H=[t];
  if(mq.matches)P.forEach((p,i)=>H.push(hoja(p,null)));else for(let i=0;i<P.length;i+=2)H.push(hoja(P[i],P[i+1]));
  H.forEach(h=>lib.append(h));k=0;nombres();pinta()};
const max=()=>H.length-1;
const pinta=(q)=>{H.forEach((h,i)=>{h.classList.toggle('v',i<k);const z=i<k?i+1:H.length-i+1;
    if(i===q){h.style.zIndex=40;clearTimeout(h.t);h.t=setTimeout(()=>h.style.zIndex=z,950)}else{clearTimeout(h.t);h.style.zIndex=z}
    h.style.visibility='visible';h.inert=i!==k});
  lib.classList.toggle('cerr',!k);const x=(mq.matches?TM:T)[k]||'';pie.textContent=x+(k===max()&&!mq.matches?' Son fotos de distintas bodas registradas por Cami.':'');
  ca.hidden=!!k;at.hidden=!k;sig.textContent=!k?'Abrir el libro':k===max()?'Cerrar el libro':'Pasar la página'};
const ve=d=>{const a=k;k=k===max()&&d>0?0:Math.max(0,Math.min(max(),k+d));if(a===k)return;pinta(d>0?(k?a:-1):k);if(!k)pie.textContent='';const c=lib.getBoundingClientRect().top;if(c<64)document.querySelector('.mesa').scrollIntoView()};
sig.onclick=()=>ve(1);at.onclick=()=>ve(-1);
let x0=null,mv=0;
lib.addEventListener('pointerdown',e=>{x0=e.clientX;mv=0});
lib.addEventListener('pointerup',e=>{if(x0===null)return;const d=e.clientX-x0;x0=null;if(Math.abs(d)>35){mv=1;ve(d<0?1:-1)}});
lib.addEventListener('click',e=>{if(mv||e.target.closest('a'))return;const r=lib.getBoundingClientRect();const iz=e.clientX<r.left+r.width*(mq.matches?.25:.5);if(k===max()&&!iz)return;ve(k&&iz?-1:1)});
lib.addEventListener('dragstart',e=>e.preventDefault());
// nombres grabados
function nombres(){const n=nom.value.trim(),f=fec.value.trim();$('.n',lib).forEach(e=>e.textContent=n||'Sus nombres acá');$('.f',lib).forEach(e=>{e.textContent=f;e.hidden=!f});msj()}
// mensaje
const o=$('.ops button'),li=$('#est button'),m=id('msj');
const une=l=>l.length>1?l.slice(0,-1).join(', ')+' y '+l.at(-1):l[0];
function msj(){const n=nom.value.trim(),f=fec.value.trim(),q=o.filter(b=>b.getAttribute('aria-pressed')==='true').map(b=>b.textContent),L=li.find(b=>b.getAttribute('aria-pressed')==='true');
  m.textContent='Hola Cami! '+(n?'Somos '+n+(f?' y nos casamos el '+f:'')+'. ':f?'Nos casamos el '+f+'. ':'')+'Vimos tus fotos y nos gustaría que nos acompañes'+(q.length?' con '+une(q):'')+'.'+(L?' Nos gustó '+L.dataset.n+'.':'')+' Tenés lugar?';
  id('ir').href='https://wa.me/5491140850838?text='+encodeURIComponent(m.textContent)}
nom.oninput=fec.oninput=nombres;
[nom,fec].forEach(i=>i.addEventListener('keydown',e=>{if(e.key==='Enter'){i.blur();if(!k)ve(1)}}));
o.forEach(b=>b.onclick=()=>{b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');msj()});
li.forEach(b=>b.onclick=()=>{const v=b.getAttribute('aria-pressed')!=='true';li.forEach(x=>x.setAttribute('aria-pressed',false));b.setAttribute('aria-pressed',v);msj()});
mq.addEventListener('change',arma);arma();
const ba=document.querySelector('.barra');new IntersectionObserver(([e])=>ba.classList.toggle('on',!e.isIntersecting&&e.boundingClientRect.top<0)).observe(document.querySelector('.inicio'));
})();
