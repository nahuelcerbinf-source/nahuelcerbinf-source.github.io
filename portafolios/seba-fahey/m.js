const $=i=>document.getElementById(i),mov=document.documentElement.classList.contains('mov');
const X=$('x'),cv=$('pi'),g=cv.getContext('2d'),CO=['#ffe8d4','#ffad42','#ff7a2e','#ff3b3f','#e0708c','#f4cf7e','#ffffff'];let x=.74,ctx=null,mo=null,son=false,ini=0,sig=0,pr=0,tm=0,pend=0,vis=true,pos=0;
const TX=[[.16,'Así llega la idea, silbada en el celular.'],[.33,'Primero el piano, para saber qué siente la canción.'],[.55,'Bajo y batería. Ahora camina.'],[.65,'Las cuerdas le hacen lugar a la melodía.'],[.84,'Listo. Tiene todo lo que necesita.'],[2,'Acá sobra. La melodía ya no se escucha.']];
const pon=(v,n)=>{x=v;if(!n)X.value=v*100;const t=TX.find(a=>v<a[0])[1];if($('di').textContent!=t)$('di').textContent=t;X.setAttribute('aria-valuetext',t);mo&&mo.x(x);pi()};
const R=PISTAS.map(([,d])=>{const v=d.map(a=>a[1]).filter(n=>typeof n=='number'),a=Math.min(...v),b=Math.max(...v);return[a,b]});
const dib=()=>{pend=0;const d=Math.min(devicePixelRatio,2),w=cv.clientWidth,h=cv.clientHeight;if(cv.width!=Math.round(w*d)||cv.height!=Math.round(h*d)){cv.width=Math.round(w*d);cv.height=Math.round(h*d)}g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,w,h);
 if(son){const t=ctx.currentTime-ini;pos=((t/PASO)%N+N)%N}
 const iz=w<600?78:112,an=w-iz,al=h/6,ex=nivel(6,x);g.font=`600 ${w<600?13:15}px En`;g.textBaseline='middle';
 for(let i=0;i<6;i++){const y=i*al,n=nivel(i,x);g.fillStyle=i%2?'#1f0a0b':'#260d0e';g.fillRect(0,y,w,al);g.globalAlpha=.4+.6*n;g.fillStyle=n>.05?CO[i]:'#a98373';g.fillText(PISTAS[i][0],8,y+al/2);g.globalAlpha=1;
  const[a,b]=R[i];for(const[s,m,l]of PISTAS[i][1]){const q=iz+s/N*an,lw=Math.max(2,l/N*an-1.5);let yy,hh;if(i==3){hh=al*.22;yy=y+al*{h:.16,c:.42,b:.68}[m]}else{hh=Math.max(3,al*.15);yy=y+al*.12+(1-(m-a)/(b-a||1))*(al*.76-hh)}
   const ac=son&&pos>=s&&pos<s+l;g.globalAlpha=n?(ac?1:.72)*(.15+.85*n):.11;g.fillStyle=n?(ac?'#fff':CO[i]):'#a98373';g.fillRect(q,yy,lw,hh)}g.globalAlpha=1}
 // lo que sobra tapa todo
 if(ex){const[a,b]=R[6];g.fillStyle='#fff';for(const[s,m]of MA){const k=m==90?.5:(1-(m-a)/(b-a));for(let r=0;r<3;r++){const e=ex*(.5+.5*Math.sin(s*12.9+r*7));g.globalAlpha=Math.max(0,e)*.85;g.fillRect(iz+s/N*an-1,((k+r*.33+(s*.13))%1)*(h-12),an/N*(1.4+r),9)}}g.globalAlpha=1}
 if(son){const q=iz+pos/N*an;g.fillStyle='#fff';g.fillRect(q,0,2,h)}
 if(son&&vis)pi()};
const pi=()=>{if(!pend)pend=requestAnimationFrame(dib)};
const prog=()=>{while(sig<ctx.currentTime+.16){mo.paso(pr%N,sig);sig+=PASO;pr++}};
const parar=()=>{son=false;clearInterval(tm);ctx&&ctx.suspend();bo();pi()},bo=()=>{$('pl').setAttribute('aria-pressed',son);$('pl').lastElementChild.textContent=son?'Parar':'Escuchar';$('ic').setAttribute('d',son?'M5 4h5v16H5zM14 4h5v16h-5z':'M6 3l15 9-15 9z')};
$('pl').onclick=async()=>{if(son)return parar();cancelAnimationFrame(de);if(!ctx){ctx=new(window.AudioContext||webkitAudioContext)();mo=motor(ctx,ctx.destination)}await ctx.resume();if(mo)mo.x(x);ini=sig=ctx.currentTime+.06;pr=0;son=true;tm=setInterval(prog,40);prog();bo();pi()};
document.addEventListener('visibilitychange',()=>document.hidden&&son&&parar());
X.addEventListener('input',()=>{cancelAnimationFrame(de);pon(X.value/100,1)});
let de=0;if(mov){const t0=performance.now();pon(0);const p=t=>{const k=Math.min(1,Math.max(0,(t-t0-900)/4200));pon(.74*(k<.5?2*k*k:1-(2-2*k)**2/2));if(k<1)de=requestAnimationFrame(p)};de=requestAnimationFrame(p)}else pon(.74);
new ResizeObserver(pi).observe(cv);new IntersectionObserver(e=>{vis=e[0].isIntersecting;pi()}).observe(cv);document.fonts.ready.then(pi);
const msj=m=>$('msj').textContent='Hola Seba! '+m;document.querySelectorAll('.bs button').forEach((b,i)=>{if(!i)msj(b.dataset.m);b.onclick=()=>{document.querySelectorAll('.bs button').forEach(y=>y.setAttribute('aria-pressed',y==b));msj(b.dataset.m)}});
