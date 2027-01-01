const id=i=>document.getElementById(i),$$=s=>[...document.querySelectorAll(s)],mov=document.documentElement.classList.contains('mov');
new IntersectionObserver(e=>document.querySelector('.barra').classList.toggle('si',!e[0].isIntersecting),{rootMargin:'-80px'}).observe(document.querySelector('.hero'));
const E=Escalas(id('oc'),mov,'',null),zo=id('zo'),NO=['de planeta','de seres vivos','de cuerpo','de células','de ADN y evolución'],TB=$$('#tb button'),NI=$$('.ni'),TI=$$('.ti span');let n=2,q=0;
const pon=i=>{n=i;TB.forEach((b,k)=>b.setAttribute('aria-pressed',k===i));NI.forEach((b,k)=>b.hidden=k!==i);TI.forEach((b,k)=>b.classList.toggle('on',k===i));id('vc').textContent=`Ver ${NI[i].querySelectorAll('li').length} clases ${NO[i]}`;zo.setAttribute('aria-valuetext',TB[i].textContent);escribir()};
zo.oninput=()=>{const v=+zo.value;E.ir(v);const i=Math.round(v);if(i!==n)pon(i)};
const fin=()=>{const i=Math.round(zo.value);zo.value=i;E.ir(i)};zo.onchange=fin;
zo.onkeydown=e=>{const d={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key];if(d){e.preventDefault();const i=Math.max(0,Math.min(4,n+d));zo.value=i;E.ir(i);pon(i)}};
TB.forEach((b,i)=>b.onclick=()=>{zo.value=i;E.ir(i);pon(i)});
const O=$$('.ops button');O.forEach((b,i)=>b.onclick=()=>{q=i;O.forEach(x=>x.setAttribute('aria-pressed',x===b));escribir()});
function escribir(){const t=['el planeta y el clima','ecosistemas','el cuerpo humano','la célula','ADN y evolución'][n],m=[`Hola Flor! Soy profe y tengo que dar ${t}. Qué Valijita me recomendás para arrancar?`,'Hola Flor! Te escribo de una escuela. Nos gustaría que vengas a dar una charla para docentes. Qué fechas tenés?','Hola Flor! Te escribo de un medio o una editorial. Queremos hablar de Biología con vos. Cuándo te queda bien charlar?'][q];id('msj').textContent=m;id('ir').href='https://wa.me/5492915744928?text='+encodeURIComponent(m)}
pon(2);
