const $=i=>document.getElementById(i),mov=document.documentElement.classList.contains('mov');
// c: centro del mural; p: por dónde se entra al siguiente; todo en anchos de foto
const M=[{c:[.5,.66],p:[.625,.5,.045]},{c:[.52,.6],p:[.54,.595,.05],t:'Plaza Buján, Moreno',x:'El ramo que pintó por la Fiesta del Plantín Floral.'},{c:[.55,.62],p:[.76,.54,.06],t:'Una selva en Ciudadela',x:'Fue un regalo sorpresa y estuvo listo en dos jornadas.'},{c:[.5,.6],p:[.47,.48,.018],t:'Alguien te mira',x:'Hojas enormes y un chimpancé en el medio.'},{c:[.5,.72],p:[.482,.59,.016],t:'El traslado, Tandil',x:'Una obra suya, sin encargo, para un festival de muralismo.'},{c:[.5,.58],p:[.78,.25,.045],t:'Peces koi, Palermo',x:'En un local de sushi que tenía fecha para abrir.'},{c:[.47,.38],p:[.508,.264,.02],t:'Geisha, Palermo',x:'En el mismo local que los peces.'},{c:[.5,.52],p:[.12,.556,.055],t:'Cabecita negra, Cuartel V',x:'Los vecinos pidieron naturaleza y eligió un pájaro de acá.'},{c:[.5,.62],t:'Una casa en Devoto',x:'El jardín sigue en la pared. La próxima puede ser la tuya.'}];
const cv=$('c'),g=cv.getContext('2d'),sec=$('inicio'),N=M.length-1;let W,H,D,dp,pend=0,Zs=0,act=-1;
const cl=(v,a,b)=>Math.max(a,Math.min(b,v)),sm=(a,b,v)=>{v=cl((v-a)/(b-a),0,1);return v*v*(3-2*v)};
const carga=i=>{const m=M[i];if(!m||m.im)return;m.im=new Image();m.im.onload=()=>{m.a=m.im.naturalHeight/m.im.naturalWidth;const q=Math.min(1,m.a),h=q/2;m.c=[cl(m.c[0],h,1-h),cl(m.c[1],h,m.a-h)];m.q=q;const k=document.createElement('canvas'),n=k.width=k.height=Math.min(1300,Math.round(m.im.naturalWidth*q)),x=k.getContext('2d'),w=m.im.naturalWidth;x.drawImage(m.im,(m.c[0]-h)*w,(m.c[1]-h)*w,q*w,q*w,0,0,n,n);const r=x.createRadialGradient(n/2,n/2,n*.455,n/2,n/2,n*.5);r.addColorStop(0,'#000');r.addColorStop(1,'#0000');x.globalCompositeOperation='destination-in';x.fillStyle=r;x.fillRect(0,0,n,n);m.k=k;m.ok=1;med();pi();carga(i+1)};m.im.src='img/m'+i+'.webp'};
const med=()=>{const b=cv.parentNode.getBoundingClientRect();W=b.width;H=b.height;dp=Math.min(devicePixelRatio,W>900?1.5:2);const a=Math.round(W*dp),e=Math.round(H*dp);if(cv.width!=a||cv.height!=e){cv.width=a;cv.height=e}D=Math.hypot(W,H)*1.1;
 M.forEach((m,i)=>{if(!m.ok)return;m.S=D/m.q;if(m.p)m.R=D/2/(m.p[2]*m.S)});M.forEach((m,i)=>{const b=M[i-1];m.st=i&&b.R?Math.log(D/(Math.min(W,H)*(W>H?1.3:1.22)))/Math.log(b.R):0})};
const dib=()=>{pend=0;const Zt=destino();Zs=mov?Zs+(Zt-Zs)*.2:Zt;if(Math.abs(Zt-Zs)<.0008)Zs=Zt;
 let k=Math.min(N,Math.floor(Zs+1e-6)),t=Zs-k,m=M[k];if(!m.ok){return}
 g.setTransform(dp,0,0,dp,0,0);g.imageSmoothingQuality='high';
 const s=m.S*(m.R?m.R**t:1),u=m.R?(1/m.R**t-1/m.R)/(1-1/m.R)*(1-sm(.1,.72,t)):1,hw=W/2/s,hh=H/2/s;
 const cx=cl(m.p?m.p[0]+(m.c[0]-m.p[0])*u:m.c[0],hw,1-hw),cy=cl(m.p?m.p[1]+(m.c[1]-m.p[1])*u:m.c[1],hh,m.a-hh),w=m.im.naturalWidth;
 g.drawImage(m.im,(cx-hw)*w,(cy-hh)*w,2*hw*w,2*hh*w,0,0,W,H);
 const n=M[k+1];if(n&&n.ok&&t>.02){g.fillStyle=`rgba(6,28,20,${.45*sm(.45,.85,t)})`;g.fillRect(0,0,W,H);const r=m.p[2]*s,x=W/2+(m.p[0]-cx)*s,y=H/2+(m.p[1]-cy)*s;g.globalAlpha=sm(.06,.4,t);g.drawImage(n.k,x-r,y-r,2*r,2*r);g.globalAlpha=1}
 const f=pos(),i=Math.round(f),q=Math.abs(f-i)<.34;$('tapa').parentNode.classList.toggle('fuera',f>.12);const pm=$('pm');if(i>0&&q){if(act!=i){act=i;$('pt').textContent=M[i].t;$('px').textContent=M[i].x}pm.classList.add('on')}else pm.classList.remove('on');
 if(Zs!=Zt)pi()};
const pos=()=>cl(scrollY/(sec.offsetHeight-innerHeight),0,1)*N;
const destino=()=>{const f=pos(),i=Math.min(N-1,Math.floor(f)),e=mov?sm(.2,.84,f-i):(f-i>.5?1:0),a=i-M[i].st,b=i+1-(M[i+1].st||0);return a+(b-a)*e};
const pi=()=>{if(!pend)pend=requestAnimationFrame(dib)};
addEventListener('scroll',()=>{if(scrollY<sec.offsetHeight)pi();$('b').classList.toggle('on',scrollY>sec.offsetHeight-80)},{passive:true});new ResizeObserver(()=>{med();pi()}).observe(cv.parentNode);
document.querySelector('.barra').id='b';carga(0);
// pared a escala: 150 unidades son 1,10 m
const E=1/1.75*210,pone=m=>{const l=m*E;$('mu').style.transform=`translate(${140-l/2}px,${128-l/2}px) scale(${l})`};pone(1);
document.querySelectorAll('.ops button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.ops button').forEach(y=>y.setAttribute('aria-pressed',y==b));$('pr').textContent=b.dataset.p;pone(+b.dataset.m);tam=b.dataset.t;msj()});
let tam='1 m x 1 m';const val=['en el patio','una selva'],msj=()=>$('msj').textContent=/diseños listos/.test(val[1])?`Hola Pablo! Tengo una pared ${val[0]} y quiero uno de tus diseños listos, de ${tam}. Me los pasás?`:`Hola Pablo! Tengo una pared ${val[0]} y me imagino ${val[1]}. Te paso una foto y las medidas?`;
const eli=b=>{const q=b.parentNode;[...q.children].forEach(y=>y.setAttribute('aria-pressed',y==b));val[q.dataset.g]=b.dataset.v;msj()};document.querySelectorAll('.bs button').forEach(b=>b.onclick=()=>eli(b));msj();
$('pedir').onclick=()=>eli(document.querySelector('[data-v="uno de tus diseños listos"]'));
$('ir').onclick=()=>{const a=$('aviso');(navigator.clipboard?navigator.clipboard.writeText($('msj').textContent):Promise.reject()).then(()=>a.textContent='Mensaje copiado, pegalo en el chat.',()=>a.textContent='Copiá el mensaje de arriba y pegalo en el chat.')};
