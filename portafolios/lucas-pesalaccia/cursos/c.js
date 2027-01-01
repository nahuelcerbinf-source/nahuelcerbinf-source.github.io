(()=>{
const $=(s,e=document)=>[...e.querySelectorAll(s)],id=x=>document.getElementById(x),mov=document.documentElement.classList.contains('mov'),on=b=>b.getAttribute('aria-pressed')==='true';
const cv=id('pieza'),x=cv.getContext('2d'),car=id('car'),gru=id('gru'),T=$('.tabs button');let W,H,el=0,q=0,vq=0,g=0,vivo=true,toco=false,t0=performance.now();
const tam=()=>{const r=cv.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;x.setTransform(d,0,0,d,0,0)};
const A='#f5e400',R='#ff4a38';
const col=k=>{k=Math.max(0,Math.min(1,k));return`rgb(${236+k*19|0},${235-k*160|0},${232-k*175|0})`};
function pesas(cx,y,c){const n=Math.round(c*(H<330?4:6));x.fillStyle=A;for(let i=0;i<n;i++)x.fillRect(cx-56+i*3,y-(i+1)*13,112-i*6,11)}
function dib(){x.clearRect(0,0,W,H);const c=+car.value/100,gg=g;
 if(!el){ // columna
  const h=Math.min(H-120,420),yb=H-26,w=(W<520?24:30)+gg*44,cx=W/2,a=q*W*.2,hh=h-Math.abs(q)*h*.09,P=[];for(let i=0;i<=40;i++){const u=i/40;P.push([cx+a*Math.sin(Math.PI*u),yb-hh*u,Math.cos(Math.PI*u)*a*Math.PI/hh])}
  x.fillStyle=col(Math.abs(q)*1.3);x.beginPath();P.forEach(([X,Y])=>x.lineTo(X-w/2,Y));[...P].reverse().forEach(([X,Y])=>x.lineTo(X+w/2,Y));x.fill();
  x.strokeStyle='#16150f';x.lineWidth=2;for(const s of[-.32,.32]){x.beginPath();P.forEach(([X,Y])=>x.lineTo(X+w*s,Y));x.stroke()}x.lineWidth=1.3;for(let i=2;i<40;i+=2){x.beginPath();x.moveTo(P[i][0]-w*.34,P[i][1]);x.lineTo(P[i][0]+w*.34,P[i][1]);x.stroke()}
  const f=Math.max(0,Math.abs(q)-.45);if(f>0){x.strokeStyle='#16150f';x.lineWidth=2;for(let i=15;i<=25;i+=2){x.beginPath();x.moveTo(P[i][0]+w/2*Math.sign(q),P[i][1]);x.lineTo(P[i][0]+w/2*Math.sign(q)-Math.sign(q)*w*f*1.1,P[i][1]+3);x.stroke()}}
  x.fillStyle='#fff';x.fillRect(cx-90,yb,180,10);x.fillRect(cx-66,yb-hh-12,132,12);pesas(cx,yb-hh-12,c)}
 else if(el===1){ // losa en perspectiva
  const n=12,s=Math.min(W*.44,H*.62,360),e=8+gg*26,cx=W/2,cy=H*.5+18,pr=(i,j,z)=>[cx+(i-j)/n*s*.95,cy+((i+j)/n-1)*s*.5+z],zz=(i,j)=>q*s*.42*Math.sin(Math.PI*i/n)*Math.sin(Math.PI*j/n);
  const pil=(i,j)=>{const[a,b]=pr(i,j,0);x.fillStyle='#8f8e88';x.fillRect(a-7,b+e*.6,14,H-b)};pil(0,0);pil(n,0);pil(0,n);
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){const k=zz(i+.5,j+.5)/(s*.42);x.fillStyle=col(k*1.35);x.beginPath();x.lineTo(...pr(i,j,zz(i,j)));x.lineTo(...pr(i+1,j,zz(i+1,j)));x.lineTo(...pr(i+1,j+1,zz(i+1,j+1)));x.lineTo(...pr(i,j+1,zz(i,j+1)));x.closePath();x.fill();x.strokeStyle='#16150f99';x.lineWidth=1;x.stroke()}
  for(const d of[0,1]){x.fillStyle=d?'#b9b7b0':'#d1cfc8';x.beginPath();for(let i=0;i<=n;i++)x.lineTo(...(d?pr(n,i,0):pr(i,n,0)));for(let i=n;i>=0;i--)x.lineTo(...(d?pr(n,i,e):pr(i,n,e)));x.fill()}
  pil(n,n);const m=pr(n/2,n/2,zz(n/2,n/2));pesas(m[0],m[1]+12,c)}
 else{ // viga
  const L=Math.min(W*.84,660),x0=(W-L)/2,y=H*.46,hh=32+gg*48,Q=u=>y+q*H*.2*Math.sin(Math.PI*u);
  x.fillStyle='#8f8e88';x.fillRect(x0-4,y+hh,26,H);x.fillRect(x0+L-22,y+hh,26,H);
  x.fillStyle=col(q*1.25);x.beginPath();for(let i=0;i<=40;i++)x.lineTo(x0+L*i/40,Q(i/40));for(let i=40;i>=0;i--)x.lineTo(x0+L*i/40,Q(i/40)+hh);x.fill();
  x.strokeStyle='#16150f';x.lineWidth=1.3;for(let i=1;i<28;i++){const u=i/28;x.beginPath();x.moveTo(x0+L*u,Q(u)+6);x.lineTo(x0+L*u,Q(u)+hh-6);x.stroke()}for(const[s,l]of[[7,1.6],[hh-8,4]]){x.lineWidth=l;x.beginPath();for(let i=1;i<40;i++)x.lineTo(x0+L*i/40,Q(i/40)+s);x.stroke()}
  const f=Math.max(0,q-.3);if(f>0){x.strokeStyle='#16150f';x.lineWidth=2.4;for(let i=-3;i<=3;i++){const u=.5+i*.07,l=hh*Math.min(.85,f*1.5)*(1-Math.abs(i)*.16);x.beginPath();x.moveTo(x0+L*u,Q(u)+hh);x.lineTo(x0+L*u+i*1.5+3,Q(u)+hh-l*.5);x.lineTo(x0+L*u+i*2.5-2,Q(u)+hh-l);x.stroke()}}
  pesas(W/2,Q(.5),c)}
}
const meta=()=>{const c=+car.value/100,G=on(gru);if(!el)return G?0:c<.42?0:Math.min(1,Math.sqrt((c-.42)/.58));return c*(G?.16:1)};
function gira(t){requestAnimationFrame(gira);if(!vivo)return;if(mov&&!toco&&t-t0>900&&t-t0<3600){const u=(t-t0-900)/2700;car.value=78*(1-Math.cos(Math.PI*Math.min(1,u)))/2;txt()}const m=meta(),z=on(gru)?1:0;if(mov){vq+=(m-q)*.07;vq*=.87;q+=vq;g+=(z-g)*.12}else{q=m;g=z}dib()}
const X=[[['Con poca carga, baja derecho al suelo y no pasa nada.','Fina y alta, se dobla mucho antes de aplastarse. Eso es pandeo, y está en el tomo 1.'],'Con la misma carga y más sección, no se entera. Cuánto más es lo que se calcula.'],[['Apoyada en los bordes, la losa aguanta derecha.','Se hunde en el medio, donde más lejos está de un apoyo. Es el tomo 2.'],'Más espesor y casi no baja, pero ahora pesa más. Encontrar el punto es el cálculo.'],[['Arriba se aprieta, abajo se estira.','Las fisuras salen abajo y en el medio. Por eso ahí va el hierro más grueso. Es el tomo 3.'],'Más alta, se dobla mucho menos con la misma carga.']];
const txt=()=>{const s=on(gru)&&+car.value>25?X[el][1]:X[el][0][+car.value>(el?35:45)?1:0];if(id('exp').textContent!==s)id('exp').textContent=s};
car.oninput=()=>{toco=true;txt()};car.onpointerdown=()=>toco=true;
gru.onclick=()=>{toco=true;const v=!on(gru);gru.setAttribute('aria-pressed',v);gru.textContent=v?'Más fina':'Más gruesa';txt()};
T.forEach((b,i)=>b.onclick=()=>{toco=true;el=i;q=vq=0;if(+car.value<30)car.value=75;T.forEach(z=>z.setAttribute('aria-pressed',z===b));gru.setAttribute('aria-pressed',false);gru.textContent='Más gruesa';txt()});
addEventListener('resize',tam);tam();txt();requestAnimationFrame(gira);
const L=$('#lt button'),N=['columnas','losas','vigas'],P=[0,22500,40500,54000],f=n=>'$'+n.toLocaleString('es-AR'),ir=id('ir'),m=id('msj');
function tot(){const s=N.filter((_,i)=>on(L[i])),n=s.length;id('pre').textContent=n?f(P[n]):'Elegí uno';id('ant').textContent=n>1?f(22500*n):'';id('aho').textContent=['','','Dos tomos, 10% menos','Los tres, 20% menos'][n];m.textContent=n?`Hola Lucas! Quiero ${n===3?'los tres tomos del curso':'el tomo de '+s.join(' y el de ')}. Cómo hago para pagarlo?`:'Hola Lucas! Por cuál tomo me conviene empezar?';ir.href='https://wa.me/5491124039793?text='+encodeURIComponent(m.textContent)}
L.forEach(b=>b.onclick=()=>{b.setAttribute('aria-pressed',!on(b));tot()});tot();
const ba=document.querySelector('.barra');new IntersectionObserver(([e])=>{vivo=e.isIntersecting;ba.classList.toggle('on',!vivo&&e.boundingClientRect.top<0)}).observe(id('inicio'));
})();
