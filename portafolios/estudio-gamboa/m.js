(()=>{
const mov=document.documentElement.classList.contains('mov'),$=(s,e=document)=>[...e.querySelectorAll(s)],id=i=>document.getElementById(i);
// la calle: se recorre con el dedo, arrastrando o con los botones
const c=id('calle'),f=$('figure',c),atr=id('atr'),ade=id('ade');
const pos=i=>f[i].offsetLeft-f[0].offsetLeft,act=()=>{let k=0;f.forEach((x,i)=>{if(pos(i)<=c.scrollLeft+30)k=i});return k};
const ir=i=>c.scrollTo({left:pos(Math.max(0,Math.min(f.length-1,i))),behavior:mov?'smooth':'auto'});
const bot=()=>{atr.disabled=c.scrollLeft<10;ade.disabled=c.scrollLeft>c.scrollWidth-c.clientWidth-10};
atr.onclick=()=>{fin();ir(act()-(c.scrollLeft-pos(act())>30?0:1))};ade.onclick=()=>{fin();ir(act()+1)};c.addEventListener('scroll',bot,{passive:true});
let d=null;c.addEventListener('pointerdown',e=>{fin();if(e.pointerType!=='mouse')return;d={x:e.clientX,s:c.scrollLeft};c.setPointerCapture(e.pointerId);c.classList.add('ag')});
c.addEventListener('pointermove',e=>{if(d)c.scrollLeft=d.s-(e.clientX-d.x)});
['pointerup','pointercancel'].forEach(t=>c.addEventListener(t,()=>{d=null;c.classList.remove('ag')}));
// avanza sola, despacio, hasta que alguien la toca
let an=0,x=0,ult=0,vis=true;const fin=()=>{cancelAnimationFrame(an);an=-1};
const anda=t=>{if(an<0)return;const dt=Math.min(40,t-(ult||t));ult=t;if(vis){x+=dt*.028;c.scrollLeft=x;if(x>c.scrollWidth-c.clientWidth)return fin()}an=requestAnimationFrame(anda)};
['wheel','keydown'].forEach(t=>c.addEventListener(t,e=>{if(t==='keydown'||Math.abs(e.deltaX)>Math.abs(e.deltaY))fin()},{passive:true}));
new IntersectionObserver(([e])=>vis=e.isIntersecting).observe(c);
if(mov)setTimeout(()=>{if(an===0){x=c.scrollLeft;an=requestAnimationFrame(anda)}},1800);
bot();addEventListener('resize',bot);
// preocupaciones
const t=$('[role=tab]'),r=id('resp'),tp=$('.miedo template');
const elige=(i,a)=>{t.forEach((b,j)=>{b.setAttribute('aria-selected',i===j);b.tabIndex=i===j?0:-1});r.querySelector('h3').textContent=tp[i].dataset.t;r.querySelector('p').textContent=tp[i].innerHTML;
  r.classList.remove('en');void r.offsetWidth;r.classList.add('en');
  if(a&&innerWidth<801)r.scrollIntoView({block:'nearest',behavior:mov?'smooth':'auto'})};
t.forEach((b,i)=>{b.onclick=()=>elige(i,1);b.onkeydown=e=>{const k={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(!k)return;e.preventDefault();const n=(i+k+t.length)%t.length;elige(n);t[n].focus()}});elige(0);
// fases
const fa=id('fases'),pa=$('.paso');const mide=()=>{const l=innerHeight*(innerWidth<801?.86:.62);let n=1;pa.forEach(p=>{if(p.getBoundingClientRect().top+(innerWidth<801?0:p.offsetHeight*.3)<l)n=p.dataset.n});fa.dataset.f=n};
addEventListener('scroll',mide,{passive:true});mide();
new IntersectionObserver(([e])=>document.querySelector('.barra').classList.toggle('on',!e.isIntersecting&&e.boundingClientRect.top<0)).observe(document.querySelector('.inicio'));
const o=$('.ops button'),m=id('msj'),av=id('aviso');
const arma=b=>{o.forEach(x=>x.setAttribute('aria-pressed',x===b));m.textContent='Hola! Vi las casas que hicieron. '+b.dataset.m+' Podemos hablar?'};
o.forEach(b=>b.onclick=()=>arma(b));arma(o[0]);
id('ir').addEventListener('click',()=>{navigator.clipboard?.writeText(m.textContent).then(()=>av.textContent='Mensaje copiado. Pegalo en el chat.',()=>av.textContent='Copiá el mensaje de arriba y pegalo en el chat.')});
})();
