(()=>{
const mov=document.documentElement.classList.contains('mov'),$=(s,e=document)=>[...e.querySelectorAll(s)];
const pl=document.getElementById('plano'),cu=$('.cu'),ad=document.getElementById('adentro'),ver=document.getElementById('ver'),fi=$('template'),sig=document.getElementById('sig'),vol=document.getElementById('vol');
cu.forEach((c,i)=>c.style.setProperty('--i',i));
// arranca como plano y se vuelve casa
const linea=s=>{pl.classList.toggle('linea',s);ver.setAttribute('aria-pressed',s)};
let toco=false;ver.onclick=()=>{toco=true;linea(!pl.classList.contains('linea'))};
if(mov){pl.classList.add('linea');setTimeout(()=>{if(!toco)linea(false)},1300)}
let a=-1;
const caja=i=>{const p=ad.parentNode.getBoundingClientRect(),c=cu[i].getBoundingClientRect(),b=parseFloat(getComputedStyle(pl).paddingLeft);
  return `inset(${c.top-p.top-b}px ${p.right-c.right-b}px ${p.bottom-c.bottom-b}px ${c.left-p.left-b}px)`};
const pone=i=>{a=i;const f=fi[i],g=ad.querySelector('img');g.src=f.dataset.f;g.alt=f.dataset.a;g.style.objectPosition=getComputedStyle(cu[i].querySelector('img')).objectPosition;
  ad.querySelector('h2').textContent=f.dataset.n;ad.querySelector('p').textContent=f.innerHTML;sig.textContent='Pasar a: '+fi[(i+1)%fi.length].dataset.n.toLowerCase()};
const abre=i=>{toco=true;pone(i);ad.hidden=false;if(innerWidth<801)scrollTo({top:pl.getBoundingClientRect().top+scrollY-8,behavior:mov?'smooth':'auto'});if(mov)ad.animate([{clipPath:caja(i)},{clipPath:'inset(0px)'}],{duration:650,easing:'cubic-bezier(.6,0,.2,1)'});ad.querySelector('h2').focus({preventScroll:true})};
const cierra=()=>{if(a<0)return;const i=a;a=-1;const fin=()=>{ad.hidden=true;cu[i].focus({preventScroll:true})};
  if(!mov)return fin();ad.animate([{clipPath:'inset(0px)'},{clipPath:caja(i)}],{duration:480,easing:'cubic-bezier(.6,0,.2,1)'}).onfinish=fin};
cu.forEach((c,i)=>c.onclick=()=>abre(i));
sig.onclick=()=>abre((a+1)%fi.length);vol.onclick=cierra;
addEventListener('keydown',e=>{if(a<0)return;if(e.key==='Escape')cierra();if(e.key==='ArrowRight')sig.click()});
new IntersectionObserver(([e])=>document.querySelector('.barra').classList.toggle('on',!e.isIntersecting&&e.boundingClientRect.top<0)).observe(document.querySelector('.inicio'));
const o=$('.ops button'),m=document.getElementById('msj'),av=document.getElementById('aviso');
const arma=b=>{o.forEach(x=>x.setAttribute('aria-pressed',x===b));m.textContent='Hola Roxana! Vi tus proyectos. '+b.dataset.m+' Podemos hablar?'};
o.forEach(b=>b.onclick=()=>arma(b));arma(o[0]);
document.getElementById('ir').addEventListener('click',()=>{navigator.clipboard?.writeText(m.textContent).then(()=>av.textContent='Mensaje copiado. Pegalo en el chat.',()=>av.textContent='Copiá el mensaje de arriba y pegalo en el chat.')});
})();
