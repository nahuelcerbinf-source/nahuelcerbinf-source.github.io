(()=>{
const mov=document.documentElement.classList.contains('mov'),$=(s,e=document)=>[...e.querySelectorAll(s)];
// corte a 60 grados, como el lado de un triangulo equilatero
$('.corte').forEach(c=>{
  const r=c.querySelector('input');let v=+c.dataset.i,tocado=false,anim=0;
  const pinta=()=>{
    const w=c.clientWidth,h=c.clientHeight,d=h*.2887;
    c.style.setProperty('--d',d+'px');
    c.style.setProperty('--c',w*v/100+'px');
    c.dataset.l=w*v/100-d<w*.16?'a':w*v/100+d*.0>w*.74?'d':'';
    r.value=v;
  };
  const pon=x=>{v=Math.max(-2,Math.min(102,x));pinta()};
  const de=e=>{const b=c.getBoundingClientRect();pon((e.clientX-b.left)/b.width*100)};
  let baja=false;
  c.addEventListener('pointerdown',e=>{baja=true;tocado=true;cancelAnimationFrame(anim);c.setPointerCapture(e.pointerId);if(e.pointerType==='mouse')de(e)});
  c.addEventListener('pointermove',e=>{if(baja)de(e)});
  ['pointerup','pointercancel'].forEach(t=>c.addEventListener(t,()=>baja=false));
  c.addEventListener('click',de);
  r.addEventListener('input',()=>{tocado=true;cancelAnimationFrame(anim);pon(+r.value)});
  new ResizeObserver(pinta).observe(c);pinta();
  if(mov){
    const fin=v;v=102;pinta();
    new IntersectionObserver((es,o)=>es.forEach(x=>{if(!x.isIntersecting)return;o.disconnect();
      const t0=performance.now(),k=[102,18,fin];
      const paso=t=>{if(tocado)return;const p=Math.min(1,(t-t0)/2400),i=p<.6?0:1,q=i?(p-.6)/.4:p/.6,s=q<.5?2*q*q:1-2*(1-q)*(1-q);
        pon(k[i]+(k[i+1]-k[i])*s);if(p<1)anim=requestAnimationFrame(paso)};
      anim=requestAnimationFrame(paso)}),{threshold:.45}).observe(c);
  }
});
// cocina: los tres momentos en los tres vertices
const f=$('.c-foto img'),b=$('.tri button'),p=document.querySelector('.tri circle'),dice=document.querySelector('.c-dice'),
T=['El problema no era el tamaño. Era la distribución.','Se replanteó la circulación, se optimizó el guardado y se sumaron sectores de apoyo.','Tiene los mismos metros cuadrados, pero hoy se siente completamente diferente.'],
P=[[10,246],[150,14],[290,246]];let e=-1;
const va=n=>{if(n===e)return;f.forEach((i,k)=>{i.classList.toggle('ant',k===e);i.classList.toggle('act',k===n)});e=n;
  b.forEach((x,k)=>x.setAttribute('aria-pressed',k===n));p.style.transform=`translate(${P[n][0]}px,${P[n][1]}px)`;dice.textContent=T[n]};
va(0);b.forEach((x,k)=>x.onclick=()=>va(k));
document.querySelector('.c-foto').onclick=()=>va((e+1)%3);
// mensaje
const o=$('.ops button'),m=document.getElementById('msj'),av=document.getElementById('aviso');
o.forEach(x=>x.onclick=()=>{x.setAttribute('aria-pressed',x.getAttribute('aria-pressed')!=='true');
  const l=o.filter(y=>y.getAttribute('aria-pressed')==='true').map(y=>y.textContent);
  m.textContent='Hola Equilatero! Quiero pensar de nuevo '+(l.length?l.length>1?l.slice(0,-1).join(', ')+' y '+l.at(-1):l[0]:'mi casa')+'. Podemos hablar?'});
document.getElementById('ir').addEventListener('click',()=>{navigator.clipboard?.writeText(m.textContent).then(()=>av.textContent='Mensaje copiado. Pegalo en el chat.',()=>av.textContent='Copiá el mensaje de arriba y pegalo en el chat.')});
})();
