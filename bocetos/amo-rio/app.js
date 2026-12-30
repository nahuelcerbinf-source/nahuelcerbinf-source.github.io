// Reales: nombres de cabañas, Penélope y Chingolo para 2, Colibrí hasta 3, almacenera lunes y viernes, panadero el fin de semana.
// DE EJEMPLO: capacidad de Biguá y Chiricote (e:1), precio por noche (p) y noches ocupadas (o).
const HORAS=[
['8 h','manana','Mate en el deck','El único apuro es que no se lave.','50% 45%'],
['11 h','almacenera','Llega el almacén','La lancha almacenera para en nuestro muelle los lunes y los viernes.','40% 58%'],
['15 h','pileta','Pileta y hamaca','El deck da al sol y las hamacas cuelgan a la sombra.','50% 62%'],
['20 h','atardecer','El cielo se prende','El banco frente al río es el mejor lugar de la isla a esta hora.','60% 70%'],
['23 h','fogon','Queda el fuego','Fogón, luces de colores y nada de ruido de autos.','50% 60%']];
const CAB=[
{n:'Chingolo',c:2,p:140000,o:[1,2,3,12,13,20,21],f:['chingolo','ventana'],t:'Chiquita, en el medio del bosque, con una ventana redonda enorme.'},
{n:'Penélope',c:2,p:150000,o:[5,6,7,8,18,19],f:['penelope'],t:'En alto, con deck propio y un sauce que hace de cortina.'},
{n:'Colibrí',c:3,p:175000,o:[3,4,12,13,14,26,27],f:['colibri'],t:'De dos niveles, con galería.'},
{n:'Biguá',c:4,e:1,p:220000,o:[1,2,9,10,11,19,20],f:['bigua'],t:'Galería techada y luz cálida para quedarse afuera de noche.'},
{n:'Chiricote',c:5,e:1,p:240000,o:[5,6,7,8,22,23],f:['chiricote'],t:'El living está recién renovado, con cocina integrada.'}];
const DIA=['lunes','martes','miércoles','jueves','viernes','sábado','domingo'];
const $=q=>document.querySelector(q),plata=n=>'$'+Math.round(n).toLocaleString('es-AR');
const dia=d=>DIA[(d-1)%7]+' '+d,lista=l=>l.length<2?l.join(''):l.slice(0,-1).join(', ')+' y '+l.at(-1);

/* un día en la isla */
$('#fotos').innerHTML=HORAS.map((h,i)=>`<img src="img/${h[1]}.webp" alt="" style="object-position:${h[4]}"${i==2?' fetchpriority="high"':''}>`).join('');
$('#horas').innerHTML=HORAS.map((h,i)=>`<button data-h="${i}">${h[0]}</button>`).join('');
function hora(i){$('#tapa').dataset.h=i;$('.lancha').style.setProperty('--x',i);$('#dicho').textContent=HORAS[i][2];$('#baj').textContent=HORAS[i][3];
  document.querySelectorAll('#fotos img').forEach((m,k)=>m.classList.toggle('on',k==i));document.querySelectorAll('#horas button').forEach((b,k)=>b.setAttribute('aria-pressed',k==i))}
$('#horas').onclick=e=>{const h=e.target.dataset.h;if(h)hora(+h)};hora(2);

/* cabañas */
$('#cs').innerHTML=CAB.map((c,k)=>`<article><div class="fo${c.f[1]?' par':''}">${c.f.map((f,j)=>`<img src="img/${f}.webp" alt="Cabaña ${c.n}${j?', por dentro':''}" loading="lazy">`).join('')}</div><h3>${c.n}</h3><p class="q">${c.c==2?'Para dos':'Hasta '+c.c}${c.e?' (a confirmar)':''}, desde ${plata(c.p)} la noche</p><p>${c.t}</p><button data-k="${k}">Ver sus fechas</button></article>`).join('');
$('#cs').onclick=e=>{const k=e.target.dataset.k;if(k===undefined)return;elige(+k);$('#boleto').scrollIntoView()};

/* boleto */
let cab=0,ini=5,fin=7,per=2;
const libre=(a,b)=>{for(let d=a;d<b;d++)if(CAB[cab].o.includes(d))return false;return true};
function elige(k){cab=k;per=Math.min(per,CAB[k].c);if(ini&&!libre(ini,fin||ini+1))ini=fin=null;pinta()}
$('#cal thead').innerHTML='<tr>'+['Lun','Mar','Mié','Jue','Vie','Sáb','Dom'].map((d,i)=>`<th scope="col">${i==0||i==4?'<small>almacén</small>':i>4?'<small>pan</small>':''}${d}</th>`).join('')+'</tr>';
function pinta(){
  $('#el').innerHTML=CAB.map((c,k)=>`<button data-k="${k}" aria-pressed="${k==cab}">${c.n}</button>`).join('');
  let h='';for(let s=0;s<4;s++){h+='<tr>';for(let j=1;j<8;j++){const d=s*7+j,sal=ini&&!fin&&d>ini&&libre(ini,d),to=CAB[cab].o.includes(d),oc=to||d==28,pu=d==ini||d==fin,en=ini&&fin&&d>ini&&d<fin,ca=d>5&&d<10,ti=pu?(d==ini?'llegada':'salida'):sal&&oc?'salida':to?'ocupado':'';
    h+=`<td><button data-d="${d}" ${(oc&&!sal&&!pu)?'disabled':''} class="${pu?'pu':en?'en':to&&!sal?'oc':''}" aria-label="${dia(d)} de febrero${ca?', Carnaval':''}${ti?', '+ti:''}">${d}${ti?`<small>${ti}</small>`:''}</button></td>`}h+='</tr>'}
  $('#cal tbody').innerHTML=h;
  $('#ley').textContent=!ini?'Tocá el día que llegás. Los que dicen ocupado ya los reservó otra persona.':!fin?`Llegás el ${dia(ini)}. Ahora tocá el día que te vas.${CAB[cab].o.some(x=>x>ini)?` Podés quedarte hasta el ${CAB[cab].o.find(x=>x>ini)}, porque ahí entra otra reserva.`:''}`:'Para cambiar las fechas, tocá otro día de llegada. Los que dicen ocupado ya los reservó otra persona.';
  const c=CAB[cab],b=$('#bol');
  if(!fin){b.innerHTML=`<div class="ar"><h3>Tigre a Amo Río</h3><div class="iv"><p>Ida<b>${ini?dia(ini):'Elegí el día'}</b></p><p>Vuelta<b>${ini?'Elegí el día':'Después'}</b></p></div></div><div class="ab"><p>Cabaña ${c.n}, ${plata(c.p)} la noche. Cuando elijas las fechas te aparece el total.</p></div>`;return}
  const no=fin-ini,t=no*c.p,al=[],pa=[];for(let d=ini;d<=fin;d++){const j=(d-1)%7;if(j==0||j==4)al.push(DIA[j]);if(j>4)pa.push(DIA[j])}
  const u=l=>[...new Set(l)].join(' y el '),v=[al.length?`la almacenera el ${u(al)}`:'',pa.length?`Hernán con el pan el ${u(pa)}`:''].filter(Boolean);
  const fr=v.length?`Mientras estés pasa ${v.join(', y ')}.`:'Para las compras, la proveeduría abre todos los días.';
  b.innerHTML=`<div class="ar"><h3>Tigre a Amo Río</h3><div class="iv"><p>Ida<b>${dia(ini)}</b></p><p>Vuelta<b>${dia(fin)}</b></p></div><div class="gente"><button data-g="-1" aria-label="Uno menos" ${per<2?'disabled':''}>−</button><b>${per} ${per>1?'pasajeros':'pasajero'}</b><button data-g="1" aria-label="Uno más" ${per>=c.c?'disabled':''}>+</button></div></div>
  <div class="ab"><p><b>Cabaña ${c.n}</b>, ${no} ${no>1?'noches':'noche'}</p><p class="tot">${plata(t)}</p><p class="s">Precio de ejemplo. Señás ${plata(t*.3)} y el resto al llegar. La lancha va aparte.</p><p class="pasa">${fr}</p><button class="btn" id="pedir" style="margin-top:16px">Pedir por WhatsApp</button></div>`;
  $('#pedir').onclick=()=>{$('#chat').textContent=`Hola! Quiero reservar la cabaña ${c.n} para ${per} ${per>1?'personas':'persona'}.\nLlegamos el ${dia(ini)} de febrero y nos vamos el ${dia(fin)}, ${no} ${no>1?'noches':'noche'}.\nTotal ${plata(t)}, seña ${plata(t*.3)}.\nSigue libre?`;$('#wa').showModal()}}
$('#el').onclick=e=>{const k=e.target.dataset.k;if(k!==undefined){elige(+k);$(`#el [data-k="${k}"]`).focus({preventScroll:true})}};
$('#bol').onclick=e=>{const g=e.target.dataset.g;if(g){per+=+g;pinta();const x=$(`[data-g="${g}"]`);x.disabled||x.focus({preventScroll:true})}};
$('#cal').onclick=e=>{const x=e.target.closest('button');if(!x||x.disabled)return;const d=+x.dataset.d;
  if(ini&&!fin&&d>ini&&libre(ini,d))fin=d;else if(CAB[cab].o.includes(d)||d==28)return;else{ini=d;fin=null}
  pinta();$(`[data-d="${d}"]`).focus({preventScroll:true})};
pinta();
