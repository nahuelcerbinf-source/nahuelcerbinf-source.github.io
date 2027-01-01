(()=>{
const $=(s,e=document)=>[...e.querySelectorAll(s)],id=x=>document.getElementById(x),mov=document.documentElement.classList.contains('mov'),on=b=>b.getAttribute('aria-pressed')==='true';
// espejo: diez focos que se prenden de a uno
const C=id('inicio'),F=[];$('.foco').forEach(f=>{for(let k=0;k<5;k++){const i=document.createElement('i');f.append(i);F.push(i)}});
const ord=[0,5,1,6,2,7,3,8,4,9],bt=id('luz');let n=0,t=0;const pon=v=>{n=v;ord.forEach((o,k)=>F[o].classList.toggle('p',k<n));C.style.setProperty('--n',n)};
const ve=(m)=>{clearInterval(t);bt.setAttribute('aria-pressed',m>0);bt.textContent=m?'Apagar la luz':'Prender la luz';if(!mov)return pon(m);t=setInterval(()=>{if(n===m)return clearInterval(t);pon(n+Math.sign(m-n))},105)};
bt.onclick=()=>ve(on(bt)?0:10);pon(0);setTimeout(()=>ve(10),mov?900:0);
// la misma cara con cuatro luces
const P=document.querySelector('.foto'),L=$('.luces button');
L.forEach(b=>b.onclick=()=>{L.forEach(z=>z.setAttribute('aria-pressed',z===b));P.dataset.l=b.dataset.l;P.classList.remove('dis');if(b.dataset.l==='flash'){void P.offsetWidth;P.classList.add('dis')}msj()});
// tiras de ojos
const T=$('.tiras button');T.forEach(b=>b.onclick=()=>{const a=b.getAttribute('aria-expanded')!=='true',y0=b.getBoundingClientRect().top;T.forEach(z=>z.setAttribute('aria-expanded',z===b&&a));if(a)setTimeout(()=>{const r=b.getBoundingClientRect();if(r.top<56||r.bottom>innerHeight)scrollBy({top:r.top-Math.max(56,(innerHeight-r.height)/2),behavior:mov?'smooth':'auto'})},mov?820:0)});
// mensaje
const G=$('.ops'),m=id('msj'),ir=id('ir');
function msj(){const g=G.map(x=>$('button',x).findIndex(on)),l=L.find(on).dataset.t;
  m.textContent=`Hola Irene! ${['Tengo un casamiento','Me caso','Tengo una fiesta'][g[0]]} ${l}. Me gustaría maquillarme ${g[1]?'en mi casa':'en tu estudio'}. ${g[0]===1?'Cuándo podemos hacer la entrevista?':'Tenés turno?'}`;ir.href='https://wa.me/5491166478731?text='+encodeURIComponent(m.textContent)}
G.forEach(x=>$('button',x).forEach(b=>b.onclick=()=>{$('button',x).forEach(z=>z.setAttribute('aria-pressed',z===b));msj()}));msj();
const ba=document.querySelector('.barra');new IntersectionObserver(([e])=>ba.classList.toggle('on',!e.isIntersecting&&e.boundingClientRect.top<0)).observe(C);
})();
