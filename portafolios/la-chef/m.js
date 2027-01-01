const $=i=>document.getElementById(i),mov=document.documentElement.classList.contains('mov');
const C=[['#0f3796',0,'azul noche'],['#8c0f20',0,'rojo rubí'],['#e58aa4',0,'rosa'],['#1d6b4f',0,'verde'],['#e0ad4c',1,'dorado'],['#5a2c17',0,'chocolate']];let pisos=3,usados=[0];
const V=$('vo');let K=null;
const I=n=>['','hasta 30','unos 80','más de 100'][n],msj=()=>{const u=[...new Set(usados)].slice(-3).map(i=>C[i][2]),c=u.length>1?u.slice(0,-1).join(', ')+' y '+u.at(-1):u[0],f=$('fe').value;
 $('msj').textContent=`Hola Gih! ${f?'Nos casamos en '+f:'Nos casamos pero todavía no tenemos fecha'} y vamos a ser ${I(pisos)} invitados. Nos gustó la torta con efecto cascada en ${c}. Nos pasás un presupuesto?`};
const D=new Date();let op='<option value="">Todavía no sabemos</option>';for(let i=1;i<16;i++){const d=new Date(D.getFullYear(),D.getMonth()+i,1),t=d.toLocaleDateString('es-AR',{month:'long'})+' de '+d.getFullYear();op+=`<option>${t}</option>`}$('fe').innerHTML=op;$('fe').onchange=msj;
let act=0;const cs=document.querySelector('.cs');C.forEach((c,i)=>{const b=document.createElement('button');b.type='button';b.style.setProperty('--k',c[0]);b.setAttribute('aria-label',c[2]);b.setAttribute('aria-pressed',!i);b.onclick=()=>{act=i;[...cs.children].forEach((x,k)=>x.setAttribute('aria-pressed',k==i));K&&K.color(C[i][0],C[i][1]);if(!mov&&K){usados.push(i);msj();K.volcar()}};cs.append(b)});
document.querySelectorAll('.se button').forEach(b=>b.onclick=()=>{pisos=+b.dataset.p;document.querySelectorAll('.se button').forEach(x=>x.setAttribute('aria-pressed',x==b));K&&K.pisos(pisos);msj()});
try{K=Cascada($('to'),{mov,alTerminar(){}});K.color(C[0][0],C[0][1]);setTimeout(K.inicio,mov?500:0)}catch(e){console.warn(e);$('to').style.background='url(img/cascada.webp) center/contain no-repeat'}
if(!mov)V.textContent='Volcar este color';
const ab=()=>{if(!K)return;usados.push(act);msj();K.volcar()},ce=()=>K&&K.soltar();V.addEventListener('pointerdown',e=>{V.setPointerCapture(e.pointerId);ab()});for(const n of['pointerup','pointercancel','blur'])V.addEventListener(n,ce);V.addEventListener('contextmenu',e=>e.preventDefault());V.addEventListener('keydown',e=>{if((e.key==' '||e.key=='Enter')&&!e.repeat){e.preventDefault();ab()}});V.addEventListener('keyup',ce);
msj();
$('ir').addEventListener('click',()=>{const t=$('msj').textContent;(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>$('aviso').textContent='Mensaje copiado, pegalo en el chat.',()=>$('aviso').textContent='Copiá el mensaje de arriba y pegalo en el chat.')});
const ba=document.querySelector('.barra'),bb=()=>ba.classList.toggle('on',scrollY>innerHeight*.8);addEventListener('scroll',bb,{passive:true});bb();
