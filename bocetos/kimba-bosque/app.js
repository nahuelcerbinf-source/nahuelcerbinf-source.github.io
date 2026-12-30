// Reales: cabañas, capacidad y ambientes. DE EJEMPLO: precio por noche (p) y semanas ocupadas (o).
const CAB=[
{n:'Fungi',i:'fungi',c:6,q:['baja'],p:160000,o:[0,1],r:'2 dormitorios, planta baja',d:'El baño tiene techo transparente y se ven las copas de los árboles. Mesa larga hecha a mano.'},
{n:'Bosque',i:'bosque',c:5,q:['baja'],p:150000,o:[1],r:'2 dormitorios, planta baja',d:'Living con hogar, llena de plantas y con ventanas al bosque.'},
{n:'Marea',i:'marea',c:6,q:['tres','banos'],p:195000,o:[0,2],r:'3 dormitorios, 2 baños, dos plantas',d:'La única con tres dormitorios. El matrimonial mira al bosque.'},
{n:'Calma',i:'calma',c:6,q:['terraza'],p:170000,o:[1,3],r:'2 dormitorios arriba, dos plantas',d:'Living y cocina abajo. Los dormitorios, arriba, salen a la terraza.'}];
const SEM=[['30 de enero','6 de febrero','30 al 6'],['6','13 de febrero','6 al 13'],['13','20 de febrero','13 al 20'],['20','27 de febrero','20 al 27']];
const $=q=>document.querySelector(q),$$=q=>[...document.querySelectorAll(q)],plata=n=>'$'+Math.round(n).toLocaleString('es-AR');
let per=5,quiero=new Set,cab=null,a=0,b=0;
const va=c=>c.c>=per&&[...quiero].every(x=>c.q.includes(x)),lista=l=>l.length<2?l.join(''):l.slice(0,-1).join(', ')+' y '+l.at(-1);
function pinta(){
  $$('[data-p]').forEach(x=>x.setAttribute('aria-pressed',+x.dataset.p==per));$$('[data-q]').forEach(x=>x.setAttribute('aria-pressed',quiero.has(x.dataset.q)));
  const si=CAB.filter(va);$('#sirve').textContent=!si.length?'Ninguna junta todo eso. Sacá una opción y mirá de nuevo.':si.length==4?'Les sirven las cuatro.':si.length==1?`La de ustedes es ${si[0].n}.`:`Les sirven ${lista(si.map(c=>c.n))}.`;
  $('#tabla').innerHTML='<thead><tr><td></td>'+SEM.map((s,i)=>`<th scope="col">${s[2]}${i==1?'<small>Carnaval</small>':''}</th>`).join('')+'</tr></thead><tbody>'+CAB.map((c,k)=>`<tr class="${va(c)?'':'fuera'}"><th scope="row">${c.n}<small>hasta ${c.c}</small></th>`+SEM.map((s,i)=>c.o.includes(i)?'<td><span class="oc">Ocupada</span></td>':`<td><button data-k="${k}" data-i="${i}" aria-pressed="${cab==k&&i>=a&&i<=b}" aria-label="${c.n}, del ${s[0]} al ${s[1]}, ${plata(c.p*7)}">Libre<small>${plata(c.p*7)}</small></button></td>`).join('')+'</tr>').join('')+'</tbody>';
  const e=$('#cuenta');if(cab===null){e.innerHTML='<div class="in"><h3>Elegí una semana</h3><p>Acá te aparece la cabaña, el total y el mensaje listo para mandar.</p></div>';return}
  const c=CAB[cab],no=(b-a+1)*7,t=no*c.p,f=`Del ${SEM[a][0]} al ${SEM[b][1]}`;
  e.innerHTML=`<img src="img/${c.i}2.jpg" alt="Interior de ${c.n}"><div class="in"><h3>${c.n}</h3><p>${f}, ${no} noches</p>${va(c)?'':'<p class="ojo">Ojo, esta no cumple con lo que marcaste.</p>'}<p class="tot">${plata(t)}</p><p class="s">Precio de ejemplo. Se seña ${plata(t*.3)} y el resto al llegar.</p><button class="btn" id="pedir">Consultar por WhatsApp</button></div>`;
  $('#pedir').onclick=()=>{$('#chat').textContent=`Hola! Quiero reservar ${c.n} para ${per==5?'hasta 5':6} personas.\n${f}, ${no} noches.\nTotal ${plata(t)}, seña ${plata(t*.3)}.\nSigue libre?`;wa.showModal()}}
$('#tabla').onclick=e=>{const t=e.target.closest('button');if(!t)return;const k=+t.dataset.k,i=+t.dataset.i;
  if(cab==k&&a==b&&i==a)cab=null;else if(cab==k&&a==b&&Math.abs(i-a)==1){a=Math.min(a,i);b=Math.max(b,i)}else{cab=k;a=b=i}
  pinta();$(`[data-k="${k}"][data-i="${i}"]`).focus({preventScroll:true});if(cab!==null&&innerWidth<861)$('#cuenta').scrollIntoView({block:'nearest'})};
$('.filtros').onclick=e=>{const d=e.target.dataset;if(d.p)per=+d.p;else if(d.q)quiero.has(d.q)?quiero.delete(d.q):quiero.add(d.q);else return;pinta()};
$('#cs').innerHTML=CAB.map((c,k)=>`<article><img src="img/${c.i}.jpg" alt="Cabaña ${c.n}" loading="lazy"><div><h3>${c.n}</h3><p class="r">Hasta ${c.c} personas. ${c.r}</p><p>${c.d}</p><button data-k="${k}">Ver sus semanas</button></div></article>`).join('');
$('#cs').onclick=e=>{const k=e.target.dataset.k;if(k===undefined)return;cab=+k;a=b=[0,1,2,3].find(i=>!CAB[k].o.includes(i));per=5;quiero.clear();pinta();$('#semanas').scrollIntoView()};
pinta();
