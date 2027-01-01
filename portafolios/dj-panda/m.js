(()=>{
const $=(s,e=document)=>[...e.querySelectorAll(s)],id=x=>document.getElementById(x),mov=document.documentElement.classList.contains('mov'),cl=x=>Math.max(0,Math.min(1,x)),sm=x=>x*x*(3-2*x);
// entrar por el anteojo
const ini=id('inicio'),cara=id('cara'),nom=id('nom'),baj=id('baj'),ad=id('ad'),adI=ad.querySelector('img'),W=$('span',ad);let pe=false;
const pin=()=>{pe=false;const p=cl(-ini.getBoundingClientRect().top/(ini.offsetHeight-innerHeight)),z=cl(p/.58),s=Math.pow(13,z*z),f=sm(cl((p-.44)/.14));
  const r=cara.offsetWidth,cx=cara.offsetLeft+r*.406,cy=cara.offsetTop+cara.offsetHeight*.406,k=sm(cl(z*1.15));
  cara.style.transform=`translate(${(innerWidth/2-cx)*k}px,${(innerHeight*.5-cy)*k}px) scale(${s})`;cara.classList.toggle('sin',z>.68);
  cara.style.visibility=f>=1?'hidden':'';nom.style.transform=`translateY(${z*z*90}vh)`;nom.style.opacity=baj.style.opacity=1-cl(z*2.4);
  ad.style.opacity=f;ad.style.visibility=f?'visible':'hidden';adI.style.transform=`scale(${1.35-.35*sm(cl((p-.44)/.5))})`;
  W.forEach((w,i)=>{const q=sm(cl((p-.62-i*.07)/.09));w.style.opacity=q;w.style.transform=`translateY(${(1-q)*50}px)`})};
if(mov){addEventListener('scroll',()=>{if(!pe){pe=true;requestAnimationFrame(pin)}},{passive:true});addEventListener('resize',pin);pin()}
// ecualizador: 8 horas por 10 niveles
const S='https://open.spotify.com/playlist/',L=[['Velvet Grooves','#c98a5a',S+'2KWdHED0nsFpSLuNNRqxiQ'],['Nu Disco','#c86bff',S+'6J4Qk4JICyu2tHDkqJprgd'],['Afro & Latin House','#ffab2e',S+'7v7LikDTeotcVDIE7qD8yJ'],['Hitazos de Bodas','#ff3f78',S+'6dWOuRr4fqoMM80mYUP9gT'],['Techengue','#39e08a','https://spotify.link/zmys9BHnmDb']];
const H=['21','22','23','00','01','02','03','04'],V=[2,3,8,7,9,6,8,10],ecu=id('ecu'),q=v=>L[Math.ceil(v/2)-1];let sel=3;
const B=H.map((h,i)=>{const b=document.createElement('div');b.className='bar';b.tabIndex=0;b.setAttribute('role','slider');b.setAttribute('aria-label','Energía a las '+h);b.setAttribute('aria-valuemin',1);b.setAttribute('aria-valuemax',10);b.innerHTML='<i></i>'.repeat(10)+`<b>${h}</b>`;ecu.append(b);
  b.onkeydown=e=>{const d={ArrowUp:1,ArrowRight:1,ArrowDown:-1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();pon(i,V[i]+d)}};b.onfocus=()=>{sel=i;pinta()};return b});
const pon=(i,v)=>{V[i]=Math.max(1,Math.min(10,v));sel=i;pinta()};
function pinta(){B.forEach((b,i)=>{const v=V[i],l=q(v);b.style.setProperty('--k',l[1]);b.style.setProperty('--t',(1.25-v*.07).toFixed(2)+'s');b.classList.toggle('s',i===sel);b.setAttribute('aria-valuenow',v);b.setAttribute('aria-valuetext',l[0]);$('i',b).forEach((c,j)=>{const n=10-j;c.className=n<=v?(n>=v&&v>1?'v t':'v'):''})});
  const l=q(V[sel]);id('hora').textContent='A las '+H[sel]+' suena';id('lista').textContent=l[0];id('lista').style.color=l[1];id('oir').href=l[2];msj()}
let ag=null;const mueve=e=>{const r=B[0].getBoundingClientRect(),h=r.height-B[0].querySelector('b').offsetHeight,g=ecu.getBoundingClientRect(),i=Math.max(0,Math.min(7,Math.floor((e.clientX-g.left)/g.width*8)));pon(i,Math.ceil((1-(e.clientY-r.top)/h)*10))};
ecu.addEventListener('pointerdown',e=>{ag=e.pointerId;ecu.setPointerCapture(ag);mueve(e)});ecu.addEventListener('pointermove',e=>{if(ag!==null)mueve(e)});['pointerup','pointercancel'].forEach(n=>ecu.addEventListener(n,()=>ag=null));
// mensaje
const o=$('.ops button'),m=id('msj'),ir=id('ir');
function msj(){const t=o.find(b=>b.getAttribute('aria-pressed')==='true').textContent,top=V.indexOf(Math.max(...V));
  m.textContent=`Hola Panda! Estoy organizando ${t}. Me imagino arrancar con ${q(V[0])[0]}, que explote a las ${H[top]} con ${q(V[top])[0]}${top===7||q(V[top])===q(V[7])?'':' y cerrar con '+q(V[7])[0]}. Tenés fecha?`;ir.href='https://wa.me/5491134613824?text='+encodeURIComponent(m.textContent)}
o.forEach(b=>b.onclick=()=>{o.forEach(z=>z.setAttribute('aria-pressed',z===b));msj()});pinta();
const ba=document.querySelector('.barra');new IntersectionObserver(([e])=>ba.classList.toggle('on',!e.isIntersecting&&e.boundingClientRect.top<0)).observe(ini);
})();
