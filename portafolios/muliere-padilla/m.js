(()=>{
const mov=document.documentElement.classList.contains('mov'),$=(s,e=document)=>[...e.querySelectorAll(s)],id=x=>document.getElementById(x);
// el domingo: p va de 0 (8:00) a 6 (23:00)
const D=[[8,'La cocina todavía está en silencio. Alcanza con un café y un rincón de la isla.','#eef1ef'],[10,'Se corren las cortinas y el jardín entra al living.','#f5f2e6'],[13,'Llegan todos. La mesa es así de larga a propósito.','#e4ecd6'],[16,'La sobremesa se muda a la galería y nadie mira la hora.','#f3ddb4'],[19,'Baja el sol y vuelve la calma al living.','#dca468'],[21,'Queda una copa antes de cerrar el día.','#4b2a17'],[23,'Apagás la luz. El lunes puede esperar.','#181a24']];
const sec=document.querySelector('.dia'),im=$('#fotos img'),hora=id('hora'),fr=id('frase'),sol=id('sol'),r=id('reloj'),ci=id('cielo');
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));let p=0,ult=-1;
const pon=x=>{p=Math.max(0,Math.min(6,x));const i=Math.min(5,Math.floor(p)),f=p-i,a=rgb(D[i][2]),b=rgb(D[i+1][2]),c=a.map((v,k)=>Math.round(v+(b[k]-v)*f)),n=Math.round(p);
  const q=Math.round((D[i][0]+(D[i+1][0]-D[i][0])*f)*6)/6;hora.textContent=Math.floor(q+.001)+':'+String(Math.round((q-Math.floor(q+.001))*60)).padStart(2,'0');
  sec.style.setProperty('--c',`rgb(${c})`);sec.style.setProperty('--t',c[0]*.3+c[1]*.59+c[2]*.11<118?'#fff7ea':'#1d1b19');
  im.forEach((e,k)=>e.style.opacity=Math.max(0,Math.min(1,(.62-Math.abs(p-k))/.24)));
  const t=p/6,u=1-t;sol.style.left=(u*u*3+2*u*t*50+t*t*97)+'%';sol.style.top=(u*u*82-24*u*t+t*t*82)/1.2+'%';
  sol.style.setProperty('--n',Math.max(0,Math.min(1,p-5)));sec.style.setProperty('--s',p>5.4?'#f1e7cf':p>3.5?'#f2b04c':'#e39a2f');
  if(n!==ult){ult=n;fr.textContent=D[n][1];r.setAttribute('aria-valuetext',D[n][0]+' horas')}r.value=p};
let an=0,toc=false;
const ir=(z,ms)=>{cancelAnimationFrame(an);if(!mov){pon(z);return}const a=p,t0=performance.now();const q=t=>{const k=Math.min(1,(t-t0)/ms),e=k<.5?2*k*k:1-(2-2*k)**2/2;pon(a+(z-a)*e);if(k<1)an=requestAnimationFrame(q)};an=requestAnimationFrame(q)};
r.addEventListener('input',()=>{toc=true;ci.classList.add('tocado');cancelAnimationFrame(an);pon(+r.value)});
r.addEventListener('change',()=>{const z=Math.round(p);r.blur&&0;ir(z,350)});
r.addEventListener('keydown',e=>{const s={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key];if(s){e.preventDefault();toc=true;ci.classList.add('tocado');ir(Math.max(0,Math.min(6,Math.round(p)+s)),500)}});
pon(0);
let ve=false;new IntersectionObserver(([e])=>{ve=e.isIntersecting;if(ve)im.forEach(x=>x.loading='eager')},{threshold:.55}).observe(document.querySelector('.escena'));
if(mov)setInterval(()=>{if(ve&&!toc&&!document.hidden&&p<6)ir(Math.round(p)+1,1300)},3600);
// barra
const ba=document.querySelector('.barra');new IntersectionObserver(([e])=>ba.classList.toggle('on',!e.isIntersecting&&e.boundingClientRect.top<0)).observe(document.querySelector('.inicio'));
// mensaje
const o=$('.ops button'),m=id('msj'),av=id('aviso'),ma=id('mail');
const arma=()=>{const l=o.filter(y=>y.getAttribute('aria-pressed')==='true').map(y=>y.textContent);
  m.textContent='Hola Vale y Delfi! Vi sus proyectos y quiero que me ayuden con '+(l.length?l.length>1?l.slice(0,-1).join(', ')+' y '+l.at(-1):l[0]:'mi casa')+'. Podemos hablar?';
  ma.href='mailto:infomulierepadilla@gmail.com?subject='+encodeURIComponent('Consulta por mi casa')+'&body='+encodeURIComponent(m.textContent)};
arma();o.forEach(x=>x.onclick=()=>{x.setAttribute('aria-pressed',x.getAttribute('aria-pressed')!=='true');arma()});
id('ir').addEventListener('click',()=>{navigator.clipboard?.writeText(m.textContent).then(()=>av.textContent='Mensaje copiado. Pegalo en el chat.',()=>av.textContent='Copiá el mensaje de arriba y pegalo en el chat.')});
})();
