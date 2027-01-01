(()=>{
const $=(s,e=document)=>[...e.querySelectorAll(s)],id=x=>document.getElementById(x),mov=document.documentElement.classList.contains('mov');
const D=[['Automaquillaje','Para potenciar tu imagen con sus tips. No hace falta saber nada.','el curso de automaquillaje'],['Curso intensivo','Para dar tus primeros pasos, con base profesional o sin ella.','el curso intensivo'],['Carrera de maquillaje','El más completo, desde cero hasta nivel profesional. En modalidad intensiva, regular o Plus+.','la carrera de maquillaje'],['Perfeccionamiento','Técnicas avanzadas para quienes ya maquillan.','el perfeccionamiento para maquilladores']];
const B=$('.panes button'),cu=id('cur'),cv=id('c'),x=cv.getContext('2d'),m=id('msj'),ir=id('ir');let k=2,raf=0,W,H;
const azar=s=>()=>(s=(s*16807)%2147483647)/2147483647;
// pincelada: muchas cerdas que recorren la misma curva, secas en las puntas
function pinta(p){const r=azar(91+k*17),col=getComputedStyle(B[k]).getPropertyValue('--k').trim(),h=Math.min(H*.92,W<600?H*.96:330),N=Math.round(h/1.05),y0=(H-h)/2;x.clearRect(0,0,W,H);x.lineCap='round';x.strokeStyle=col;
  for(let i=0;i<N;i++){const t=i/N,b=Math.abs(t-.5)*2,ini=W*(-.02+.05*r()*b+.012*r()),fin=W*(.985-(W<600?.07:.13)*r()*(.35+b)-.05*b*b),a=.72+.28*r(),g=1.9+2.6*r(),f1=r()*6,corte=r()>.78?.84+.1*r():2;const hasta=ini+(fin-ini)*p;if(hasta<=ini)continue;
    x.globalAlpha=a;x.lineWidth=g;x.beginPath();let lev=false;for(let X=ini;X<=hasta;X+=14){const u=(X-ini)/(fin-ini),Y=y0+t*h*(1-.06*u)+Math.sin(u*2.6+.3)*h*.05+Math.sin(u*9+f1)*1.3;if(u>corte&&Math.sin(X*.05+f1)>.1){lev=false;continue}lev?x.lineTo(X,Y):x.moveTo(X,Y);lev=true}x.stroke()}
  x.globalAlpha=1}
const mide=()=>{const d=Math.min(devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*d;cv.height=H*d;x.setTransform(d,0,0,d,0,0);if(!raf)pinta(1)};
function elige(i){k=i;B.forEach((b,j)=>b.setAttribute('aria-pressed',j===i));cu.querySelector('h2').textContent=D[i][0];cu.querySelector('p').textContent=D[i][1];cu.classList.remove('e');void cu.offsetWidth;cu.classList.add('e');
  m.textContent=`Hola Irene! Vi tus cursos y me interesa ${D[i][2]}. Me pasás fechas, horarios y precio?`;ir.href='https://wa.me/5491166478731?text='+encodeURIComponent(m.textContent);
  cancelAnimationFrame(raf);if(!mov)return pinta(1);const t0=performance.now(),f=t=>{const p=Math.min(1,(t-t0)/760);pinta(1-Math.pow(1-p,2.4));raf=p<1?requestAnimationFrame(f):0};raf=requestAnimationFrame(f)}
B.forEach((b,i)=>b.onclick=()=>elige(i));mide();elige(2);addEventListener('resize',mide);
const ba=document.querySelector('.barra');new IntersectionObserver(([e])=>ba.classList.toggle('on',!e.isIntersecting&&e.boundingClientRect.top<0)).observe(id('inicio'));
})();
