(()=>{
const $=(s,e=document)=>[...e.querySelectorAll(s)],id=x=>document.getElementById(x),mov=document.documentElement.classList.contains('mov'),on=b=>b.getAttribute('aria-pressed')==='true';
// la pared: un boceto cuadriculado que se pinta cuadro por cuadro
const cv=id('muro'),x=cv.getContext('2d'),A=new Image,B=new Image;let W,H,mw,mh,mx,my,t,cols,rows,K=[],cel,C1,C2,listo=0,vivo=true,toco=0;
const hs=(i,j)=>{const s=Math.sin(i*127.1+j*311.7)*43758.5;return s-Math.floor(s)};
function capas(){const d=Math.min(2,devicePixelRatio||1);W=cv.clientWidth;H=cv.clientHeight;cel=W<760;cv.width=W*d;cv.height=H*d;
 mw=cel?W*1.06:Math.min(W*.5,H*1.02);mh=mw*1560/1069;mx=cel?-W*.03:W-mw;my=cel?Math.max(196,H-mh*.86):H*.03;t=mw/(cel?6:8);const o=mx%t;K=[];cols=Math.ceil(W/t)+1;rows=Math.ceil(H/t)+1;
 const hace=f=>{const c=document.createElement('canvas');c.width=cv.width;c.height=cv.height;const g=c.getContext('2d');g.scale(d,d);f(g);return c};
 C1=hace(g=>{g.fillStyle='#f3f0e9';g.fillRect(0,0,W,H);g.globalCompositeOperation='multiply';g.drawImage(B,70,0,1069,1560,mx,my,mw,mh);g.globalCompositeOperation='source-over';const q=g.createLinearGradient(mx,0,mx+mw*.1,0);q.addColorStop(0,'#f3f0e9');q.addColorStop(1,'#f3f0e900');g.fillStyle=q;if(!cel)g.fillRect(mx-1,0,mw*.1,H);g.strokeStyle='#f0337f66';g.lineWidth=1;g.beginPath();for(let i=0;i<=cols;i++){const X=o+(i-1)*t+t;g.moveTo(X,0);g.lineTo(X,H)}for(let j=0;j<=rows;j++){g.moveTo(0,my%t+(j-1)*t+t);g.lineTo(W,my%t+(j-1)*t+t)}g.stroke()});
 C2=hace(g=>{g.fillStyle='#3f9cc6';g.fillRect(0,0,W,H);for(let i=0;i<260;i++){g.fillStyle=i%2?'#ffffff0b':'#0a2f4510';const a=hs(i,1)*W,b=hs(i,2)*H;g.save();g.translate(a,b);g.rotate(hs(i,3)*.5-.25);g.fillRect(-90,-8,120+hs(i,4)*190,9+hs(i,5)*22);g.restore()}
  const m=document.createElement('canvas');m.width=1069;m.height=1560;const n=m.getContext('2d');n.drawImage(A,70,0,1069,1560,0,0,1069,1560);n.globalCompositeOperation='destination-in';let q=n.createLinearGradient(0,0,cel?1:230,0);q.addColorStop(0,'#0000');q.addColorStop(1,'#000');n.fillStyle=q;n.fillRect(0,0,1069,1560);q=n.createLinearGradient(0,0,0,150);q.addColorStop(0,'#0000');q.addColorStop(1,'#000');n.fillStyle=q;n.fillRect(0,0,1069,1560);g.drawImage(m,mx,my,mw,mh)});
 const ox=o-(o>0?t:0),oy=my%t-(my%t>0?t:0);for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++)K.push({i,j,x:ox+i*t,y:oy+j*t,a:0,v:0})}
function dib(){x.setTransform(1,0,0,1,0,0);x.drawImage(C1,0,0);const d=cv.width/W;x.save();x.beginPath();for(const k of K){if(!k.a)continue;const e=1-(1-k.a)**3,h=hs(k.i,k.j),q=t*1.06,m=7;if(k.a>=1){x.rect(k.x*d-1,k.y*d-1,t*d+2,t*d+2);continue}
  // pincelada en zigzag que entra de costado
  const s=h>.5?1:-1,x0=(s>0?k.x-3:k.x+t+3)*d;x.moveTo(x0,k.y*d-2);for(let r=0;r<=m;r++){const l=Math.max(0,Math.min(1,e*1.5-hs(k.i*9+r,k.j)*.5))*q*d;x.lineTo(x0+s*l,(k.y+t*r/m)*d+(r===m?2:0))}x.lineTo(x0,(k.y+t)*d+2);x.closePath()}x.clip();x.drawImage(C2,0,0);x.restore()}
const pinta=(k,v=.045)=>{if(!k.v)k.v=v};let ult=null;
function en(e){const r=cv.getBoundingClientRect(),X=e.clientX-r.left,Y=e.clientY-r.top;toco=performance.now();const a=ult&&performance.now()-ult.t<140?ult:{X,Y},n=Math.ceil(Math.hypot(X-a.X,Y-a.Y)/20)+1;for(let q=0;q<=n;q++){const U=a.X+(X-a.X)*q/n,V=a.Y+(Y-a.Y)*q/n;for(const k of K)if(Math.hypot(k.x+t/2-U,k.y+t/2-V)<t*.82)pinta(k,.07)}ult={X,Y,t:performance.now()}}
cv.addEventListener('pointermove',en);cv.addEventListener('pointerdown',en);
let n=0,ini=0;function gira(z){requestAnimationFrame(gira);if(!vivo||listo<2)return;ini=ini||z;let mue=false;
 const p=Math.max(0,Math.min(1,scrollY/(H*.55)));if(p>0)for(const k of K)if((k.j+hs(k.i,k.j)*1.4)/(rows+1)<p*1.15)pinta(k);
 // si nadie toca, se pinta sola desde la cara hacia afuera
 if(z-ini>1500&&performance.now()-toco>1600&&++n%3===0){const cx=mx+mw*.42,cy=my+mh*.24;let m=null,b=1e9;for(const k of K)if(!k.v){const q=Math.hypot(k.x+t/2-cx,k.y+t/2-cy)+hs(k.i,k.j)*t*1.6;if(q<b){b=q;m=k}}if(m)pinta(m)}
 for(const k of K)if(k.v&&k.a<1){k.a=Math.min(1,k.a+k.v);mue=true}
 if(mue||!dib.ya){dib();dib.ya=1}if(K.every(k=>k.v)&&!gira.f){gira.f=1;id('av').textContent='Así queda.'}}
const arr=()=>{if(++listo<2)return;capas();if(!mov){K.forEach(k=>k.v=k.a=1);dib();id('av').textContent='';listo=0;return}requestAnimationFrame(gira)};
A.onload=B.onload=arr;A.src='img/messi.webp';B.src='img/boceto.webp';
let lw=innerWidth;addEventListener('resize',()=>{if(innerWidth===lw)return;lw=innerWidth;if(!C1)return;capas();K.forEach(k=>k.v=k.a=1);dib()});
const ba=document.querySelector('.barra');new IntersectionObserver(([e])=>{vivo=e.isIntersecting;ba.classList.toggle('on',!vivo&&e.boundingClientRect.top<0)}).observe(id('inicio'));
// murales de la calle
const M=$('.m');M.forEach(m=>m.querySelector('button').onclick=()=>{const y=m.getBoundingClientRect().top;M.forEach(z=>{z.classList.toggle('on',z===m);z.querySelector('button').setAttribute('aria-expanded',z===m)});if(innerWidth<760)setTimeout(()=>scrollTo({top:m.getBoundingClientRect().top+scrollY-62,behavior:mov?'smooth':'auto'}),mov?720:0)});
// medir la pared
const an=id('an'),al=id('al'),w=id('w'),per=id('per'),cie=document.querySelector('.cie'),G=$('.ops'),m=id('msj'),ir=id('ir'),F=[['messi','50% 12%'],['dulce-m','70% 50%'],['cinerario','60% 60%']],f=n=>String(n).replace('.',',');
function mide(){const a=+an.value,h=+al.value,s=getComputedStyle(cie),aw=cie.clientWidth-parseFloat(s.paddingLeft)*2-20,ah=cie.clientHeight-18,u=Math.min(aw/(a+.7),ah/Math.max(h,2)),g=G.map(x=>$('button',x).findIndex(on));
 w.style.width=a*u+'px';w.style.height=h*u+'px';w.style.setProperty('--u',u+'px');per.style.height=1.7*u+'px';per.style.width=.68*u+'px';id('ta').textContent=f(a)+' metros';id('tb').textContent=f(h)+' metros';id('m2').textContent=f(Math.round(a*h*10)/10)+' m²';
 const i=w.querySelector('i');i.style.backgroundImage=`url(img/${F[g[0]][0]}.webp)`;i.style.backgroundPosition=F[g[0]][1];i.style.backgroundColor=['#3f9cc6','#e9e9ea','#d8d3bd'][g[0]];
 m.textContent=`Hola Muro Sur! Quiero un mural ${['con un retrato','para mi negocio','con una escena'][g[0]]}. ${g[1]===2?'Es una persiana':g[1]?'La pared está adentro':'La pared da a la calle'} y mide ${f(a)} por ${f(h)} metros. Me pasás presupuesto?`;ir.href='https://wa.me/5491169305600?text='+encodeURIComponent(m.textContent)}
an.oninput=al.oninput=mide;G.forEach(x=>$('button',x).forEach(b=>b.onclick=()=>{$('button',x).forEach(z=>z.setAttribute('aria-pressed',z===b));mide()}));addEventListener('resize',mide);mide();
})();
