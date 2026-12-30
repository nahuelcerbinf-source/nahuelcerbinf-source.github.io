// Muestra: precios y reservas de ejemplo. Febrero de 2027 empieza lunes.
const CAB={2:{n:'Piña',p:95000,d:'Un ambiente con cama grande, hogar a leña y deck.',i:'pina'},4:{n:'Médano',p:140000,d:'Dos dormitorios, parrilla propia y galería.',i:'medano'},6:{n:'Faro',p:185000,d:'Tres dormitorios, dos baños y mesa larga afuera.',i:'faro'}};
// Cada unidad: noches ocupadas [entra, sale)
const UNI=[{t:2,r:[[1,5],[9,12],[14,18]]},{t:2,r:[[3,10],[21,26]]},{t:4,r:[[1,8],[10,15],[22,28]]},{t:4,r:[[1,4],[21,24]]},{t:6,r:[[1,6],[9,14],[17,24]]},{t:6,r:[[6,9],[24,27]]}];
const $=q=>document.querySelector(q),$$=q=>[...document.querySelectorAll(q)],plata=n=>'$'+Math.round(n).toLocaleString('es-AR');
const DIA=['lunes','martes','miércoles','jueves','viernes','sábado','domingo'],dia=n=>n>28?'lunes 1 de marzo':DIA[(n-1)%7]+' '+n;
const ocup=(u,n)=>u.r.some(([a,b])=>n>=a&&n<b),libre=(u,a,b)=>{for(let n=a;n<b;n++)if(ocup(u,n))return false;return true};
const cuantas=(g,a,b)=>UNI.filter(u=>u.t==g&&libre(u,a,b)).length;
let g=4,a=null,b=null,desc=0;
const HUE=[];UNI.forEach(u=>u.r.forEach((x,i)=>{const y=u.r[i+1];if(y&&y[0]-x[1]>0&&y[0]-x[1]<=3)HUE.push({t:u.t,a:x[1],b:y[0]})}));
const esHueco=()=>HUE.some(h=>h.t==g&&h.a==a&&h.b==b);
function mes(){
  $('#mes').innerHTML=Array.from({length:28},(_,i)=>{const n=i+1,q=cuantas(g,n,n+1);let c=q==0?'no':q==1?'una':'';
    if(n==8||n==9)c+=' fer';if(n==a||n==b)c+=' pu';else if(a&&b&&n>a&&n<b)c+=' en';
    return `<button class="${c}" data-n="${n}" aria-label="${dia(n)} de febrero, ${q?q+(q==1?' libre':' libres'):'completo'}${n==8||n==9?', feriado':''}">${n}</button>`}).join('');
  $$('.gente button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.g==g))}
function cuenta(){const e=$('#cuenta'),c=CAB[g];
  if(!a){e.innerHTML='<h3>Tocá el día que llegás</h3><p class="f">Después, el día que te vas. Acá te aparece el total.</p>';return}
  if(!b){e.innerHTML=`<h3>Llegás el ${dia(a)}</h3><p class="f">Ahora tocá el día que te vas.</p>`;return}
  const no=b-a,q=cuantas(g,a,b),f=`Del ${dia(a)} al ${dia(b)}`;
  if(!q){const ot=[4,6].filter(t=>t>g&&cuantas(t,a,b)),mv=[];for(let k=1;k<=12&&mv.length<2;k++)for(const s of [-k,k])if(mv.length<2&&a+s>0&&b+s<=28&&cuantas(g,a+s,b+s))mv.push(a+s);
    e.innerHTML=`<h3>Esos días no hay ${c.n} libre</h3><p class="f">${f}</p>`+(ot.length||mv.length?'<p>Lo más parecido que queda</p>':'<p>Probá con menos noches.</p>')+ot.map(t=>`<button class="otra" data-g="${t}">${CAB[t].n}, mismos días</button>`).join('')+mv.map(m=>`<button class="otra" data-a="${m}" data-b="${m+no}">${m} al ${m+no}</button>`).join('');return}
  desc=esHueco()?.15:0;const sub=no*c.p,t=sub*(1-desc);
  e.innerHTML=`<h3>Cabaña ${c.n}, hasta ${g}</h3><p class="f">${f}</p><dl><dt>${no} ${no==1?'noche':'noches'} a ${plata(c.p)}</dt><dd>${plata(sub)}</dd>${desc?`<dt>Noches sueltas, 15% menos</dt><dd>-${plata(sub*desc)}</dd>`:''}<dt>Sábanas, wifi y limpieza</dt><dd>Incluido</dd></dl><p class="tot"><small>Total</small>${plata(t)}</p><button class="btn" id="pedir">Reservar por WhatsApp</button><p class="s">${q==1?'Queda una sola en esas fechas. ':''}Se señan ${plata(t*.3)} y el resto al llegar.</p>`;
  $('#pedir').onclick=()=>{$('#chat').textContent=`Hola! Quiero reservar la cabaña ${c.n} para ${g==2?2:g==4?'3 o 4':'5 o 6'} personas.\n${f} de febrero, ${no} ${no==1?'noche':'noches'}.\nTotal ${plata(t)}, seña ${plata(t*.3)}.\nSigue libre?`.replace('marzo de febrero','marzo');wa.showModal()}}
const pinta=()=>{mes();cuenta()};
const va=(x,y,z)=>{g=z||g;a=x;b=y;pinta();$('#fechas').scrollIntoView()};
$('#mes').onclick=e=>{const t=e.target.closest('button');if(!t)return;const n=+t.dataset.n;
  if(!a||b||n<=a){if(t.classList.contains('no'))return;a=n;b=null}else b=n;pinta();$(`#mes [data-n="${n}"]`).focus()};
$('.gente').onclick=e=>{const t=e.target.dataset.g;if(t){g=+t;pinta()}};
$('.atajos').onclick=e=>{const t=e.target.closest('button');if(t){a=+t.dataset.d;b=+t.dataset.h;pinta()}};
$('#cuenta').onclick=e=>{const d=e.target.dataset;if(d.g)g=+d.g;else if(d.a){a=+d.a;b=+d.b}else return;pinta()};
$('#hs').innerHTML=HUE.slice(0,3).map((h,i)=>{const s=(h.b-h.a)*CAB[h.t].p;return `<button data-i="${i}"><b>${h.a} al ${h.b} de febrero</b>${CAB[h.t].n}, hasta ${h.t} personas<br><s>${plata(s)}</s> <strong>${plata(s*.85)}</strong></button>`}).join('');
$('#hs').onclick=e=>{const t=e.target.closest('button');if(t){const h=HUE[t.dataset.i];va(h.a,h.b,h.t)}};
$('#cs').innerHTML=Object.entries(CAB).map(([k,c])=>`<article><img src="img/${c.i}.jpg" alt="Cabaña ${c.n}" loading="lazy"><h3>${c.n}</h3><p>Hasta ${k} personas. ${c.d}</p><p class="p"><b>${plata(c.p)}</b> la noche</p><button data-g="${k}">Ver sus fechas</button></article>`).join('');
$('#cs').onclick=e=>{const k=e.target.dataset.g;if(k)va(a,b,+k)};
pinta();
