(()=>{
const mov=document.documentElement.classList.contains('mov'),$=(s,e=document)=>[...e.querySelectorAll(s)],id=x=>document.getElementById(x);
const cv=id('tierra'),fo=id('fondo'),cf=cv.getContext('2d'),cb=fo.getContext('2d'),ini=id('inicio'),TAU=Math.PI*2;
let c=cf,W=0,H=0,S=0,dpr=1,T=[],sel='graminea',vis=true;const puestas=new Set();
const rnd=s=>()=>((s=Math.imul(s^s>>>15,2246822519)+1831565813|0)>>>0)/4294967296;
const lim=x=>Math.max(0,Math.min(1,x)),sale=x=>1-(1-lim(x))**3;
// cada planta se dibuja en unidades de su alto h, desde el pie (0,0) hacia arriba
const hoja=(x,y,a,l,w,col)=>{c.save();c.translate(x,y);c.rotate(a);c.fillStyle=col;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(l*.5,-w,l,0);c.quadraticCurveTo(l*.5,w,0,0);c.fill();c.restore()};
const cinta=(x0,y0,a,l,w,caida,col,v)=>{const cx=x0+Math.cos(a)*l*.6,cy=y0+Math.sin(a)*l*.72,x=x0+Math.cos(a)*l*(1+caida)+v*l*.12,y=y0+Math.sin(a)*l*(1-caida*.55);c.fillStyle=col;c.beginPath();c.moveTo(x0-w/2,y0);c.quadraticCurveTo(cx-w/2,cy,x,y);c.quadraticCurveTo(cx+w/2,cy+w*.3,x0+w/2,y0);c.fill();return[x,y]};
const P={
graminea(h,g,r,v){const P=[];for(let i=0;i<64;i++){const a=-TAU/4+(r()-.5)*1.9,l=h*(.45+r()*.42)*sale(g*1.5-r()*.3);cinta((r()-.5)*h*.12,0,a,l,h*.014,.12+r()*.2,['#5d7a3c','#7f9650','#476430','#a4ae66'][i%4],v)}
  for(let i=0;i<30;i++){const a=-TAU/4+(r()-.5)*1.25,k=sale(g*1.6-.5-r()*.2),l=h*(.72+r()*.3)*k,x=Math.cos(a)*l+v*l*.16,y=Math.sin(a)*l;if(k<=0){for(let j=0;j<34;j++){r();r();r()}continue}c.strokeStyle='#b06a7a';c.lineWidth=Math.max(.8,h*.004);c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(Math.cos(a)*l*.4,y*.6,x,y);c.stroke();
    for(let j=0;j<34;j++){const q=r(),s=(r()-.5),e=r();c.fillStyle=['#d9799bcc','#e9a3b8b0','#c45a86b8'][j%3];c.beginPath();c.arc(x-Math.cos(a)*q*l*.36+s*h*.13*(1-q*.4),y-Math.sin(a)*q*l*.36+(e-.5)*h*.06,h*.0065*k,0,TAU);c.fill()}}},
agapanto(h,g,r,v){for(let i=0;i<22;i++){const a=-TAU/4+(i/21-.5)*2.5+(r()-.5)*.2;cinta((r()-.5)*h*.1,0,a,h*(.38+r()*.2)*sale(g*1.7-r()*.2),h*.042,.3,['#2f5a33','#3f7040','#24492b'][i%3],v*.5)}
  for(let i=0;i<4;i++){const a=-TAU/4+(i-1.5)*.17+(r()-.5)*.08,k=sale(g*1.6-.35-i*.06),l=h*(.78+r()*.2)*k,f=sale(g*2.2-1.15-i*.05),x=Math.cos(a)*l+v*l*.1,y=Math.sin(a)*l;c.strokeStyle='#4c7c42';c.lineWidth=h*.014;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(Math.cos(a)*l*.5,y*.5,x,y);c.stroke();
    for(let j=0;j<26;j++){const b=j/26*TAU+r()*.2,q=h*(.07+r()*.055)*f;c.strokeStyle='#7a6fc0';c.lineWidth=h*.004;c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(b)*q,y+Math.sin(b)*q);c.stroke();hoja(x+Math.cos(b)*q*.7,y+Math.sin(b)*q*.7,b,h*.062*f,h*.016*f,['#6a5fc4','#8c82dd','#4f46a3'][j%3])}}},
hoja(h,g,r,v){const N=7;for(let i=0;i<N;i++){const o=(i*3%N),a=-TAU/4+(o/(N-1)-.5)*2.1,k=sale(g*1.7-i*.09),l=h*(.42+r()*.34)*k,x=Math.cos(a)*l+v*l*.1,y=Math.sin(a)*l;c.strokeStyle='#5f8f3d';c.lineWidth=h*.022;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(Math.cos(a)*l*.3,y*.7,x,y);c.stroke();
    const s=h*(.24+r()*.1)*k,b=a*.45+TAU/4*.45+(Math.cos(a)>0?.5:Math.PI-.5)*.9+v*.12;c.save();c.translate(x,y);c.rotate(Math.cos(a)>0?.55+v*.15+(a+TAU/4)*.45:Math.PI-.55+v*.15+(a+TAU/4)*.45);c.fillStyle=['#2f6b35','#3f8440','#25572c'][i%3];c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-s*.5,-s*.34,-s*.1,-s*.78,s*.45,-s*.5);c.bezierCurveTo(s*.85,-s*.3,s*1.1,-s*.06,s*1.35,0);c.bezierCurveTo(s*1.1,s*.06,s*.85,s*.3,s*.45,s*.5);c.bezierCurveTo(-s*.1,s*.78,-s*.5,s*.34,0,0);c.fill();
    c.strokeStyle='#a9cf78';c.lineWidth=Math.max(.8,h*.007);c.beginPath();c.moveTo(0,0);c.lineTo(s*1.2,0);c.stroke();c.lineWidth=Math.max(.6,h*.0035);for(const q of[.08,.3,.52,.74])for(const z of[-1,1]){c.beginPath();c.moveTo(s*q,0);c.quadraticCurveTo(s*(q+.12),z*s*.22,s*(q+.2),z*s*(.5-q*.42));c.stroke()}c.restore()}},
romero(h,g,r,v){for(let i=0;i<17;i++){const a=-TAU/4+(r()-.5)*1.15,l=h*(.4+r()*.36)*sale(g*1.5-r()*.25),n=17;c.strokeStyle='#6b5a45';c.lineWidth=h*.009;c.beginPath();c.moveTo((r()-.5)*h*.1,0);const x=Math.cos(a)*l+v*l*.1,y=Math.sin(a)*l;c.quadraticCurveTo(Math.cos(a)*l*.3,y*.6,x,y);c.stroke();
    for(let j=3;j<n;j++){const q=j/n,u=1-q,px=2*u*q*Math.cos(a)*l*.3+q*q*x,py=2*u*q*y*.6+q*q*y,s=h*.055*(1.1-q*.5)*lim(l/h*3);hoja(px,py,a-.75,s,s*.13,'#5f7f63');hoja(px,py,a+.75,s,s*.13,'#47694f');if(r()>.72&&g>.8){c.fillStyle='#8fa0e0';c.beginPath();c.arc(px,py,h*.011*lim(g*5-4),0,TAU);c.fill()}}}},
olivo(h,g,r,v){h*=1.55;const R=(x,y,a,l,w,n)=>{const k=lim(g*6.5-(5-n)*1.05);const aa=(r()-.5)*.3;if(k<=0)return;const e=sale(k),x2=x+Math.cos(a)*l*e+v*(5-n)*h*.003,y2=y+Math.sin(a)*l*e;c.strokeStyle=n>3?'#6d5a48':'#7c6a55';c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+Math.cos(a+aa)*l*e*.5,y+Math.sin(a+aa)*l*e*.5,x2,y2);c.stroke();
    if(n<3){for(let j=0;j<9;j++){const q=r(),b=a+(r()>.5?1:-1)*(.5+r()*.5),s=h*(.05+r()*.022)*e;hoja(x+(x2-x)*q,y+(y2-y)*q,b+v*.1,s,s*.17,['#8fa384','#6f8a68','#b4c2a2','#56724f'][j%4])}}
    if(n>0){const m=n>3?2:3;for(let i=0;i<m;i++)R(x2,y2,a+(i-(m-1)/2)*(.62+r()*.25)+(r()-.5)*.25,l*(.66+r()*.14),w*.62,n-1)}};R(0,0,-TAU/4+.06,h*.3,h*.034,5)}
};
const cubre=()=>{dpr=Math.min(devicePixelRatio||1,2);const b=ini.getBoundingClientRect();W=b.width;H=b.height;S=W<800?112:84;for(const[x,k]of[[cv,cf],[fo,cb]]){x.width=W*dpr;x.height=H*dpr;k.setTransform(dpr,0,0,dpr,0,0)}};
const pinta=t=>{cf.clearRect(0,0,W,H);cb.clearRect(0,0,W,H);const b=H-S,base=Math.min(H*.33,W<800?160:280);
  const tie=y=>{c.fillStyle='#3b2318';c.beginPath();c.moveTo(0,H);c.lineTo(0,b+y);for(let i=0;i<=12;i++)c.lineTo(W*i/12,b+y+Math.sin(i*2.1)*5);c.lineTo(W,H);c.fill()};
  T.sort((m,n)=>m.z-n.z);
  for(const q of T){const g=mov?lim((t-q.t)/1900):1,v=mov?Math.sin(t/1300+q.x*7)*.5+Math.sin(t/470+q.x*13)*.12:0;c=q.p==='olivo'?cb:cf;c.save();c.translate(q.x*W,b+8+q.z*6);P[q.p](base*q.s,g,rnd(q.r),v);c.restore()}
  c=cf;tie(3)};
const planta=(p,x,d=0,s)=>{if(p!=='olivo'&&W>=800&&x<.47)s=Math.min(s||.68+Math.random()*.22,.95);if(p==='olivo'){if(W<800)x=x<.5?.03+x*.18:.97-(1-x)*.18;else if(x<.47)s=.56;else if(x>.64&&x<.97)x=x<.8?.62:.985}T.push({p,x,t:performance.now()+d,s:s||.8+Math.random()*.4,r:Math.random()*1e9|0,z:Math.random()});if(T.length>46)T.shift()};
cubre();
const m0=W<800?[['hoja',.06,.8],['graminea',.93,.9],['agapanto',.8,.6],['romero',.22,.6]]:[['graminea',.045,.95],['romero',.13,.8],['graminea',.2,1.05],['agapanto',.3,1],['graminea',.4,.8],['hoja',.5,.95],['romero',.585,.8],['agapanto',.955,.9]];
m0.forEach(([p,x,s],i)=>{planta(p,x,250+i*190,s);T.at(-1).r=i*7919+31});
let raf=0,ul=0;const ciclo=t=>{raf=0;if(!vis)return;if(t-ul>30){ul=t;pinta(t)}if(mov)raf=requestAnimationFrame(ciclo)};const va=()=>{if(!raf)raf=requestAnimationFrame(ciclo)};va();
addEventListener('resize',()=>{cubre();pinta(performance.now())});
ini.addEventListener('click',e=>{if(e.target.closest('button,a'))return;const b=ini.getBoundingClientRect();planta(sel,(e.clientX-b.left)/b.width);puestas.add(sel);arma();va()});
const es=$('.especies button');es.forEach(b=>b.onclick=()=>{const ya=sel===b.dataset.p;sel=b.dataset.p;es.forEach(x=>x.setAttribute('aria-pressed',x===b));planta(sel,.08+Math.random()*.84);puestas.add(sel);arma();va()});
const ba=document.querySelector('.barra');new IntersectionObserver(([e])=>{vis=e.isIntersecting;if(vis)va();ba.classList.toggle('on',!vis&&e.boundingClientRect.top<0)}).observe(ini);
// mensaje
const N={graminea:'gramíneas',olivo:'un olivo',agapanto:'agapantos',hoja:'plantas de hoja grande',romero:'romero'};
const o=$('.ops button'),m=id('msj'),av=id('aviso'),une=l=>l.length>1?l.slice(0,-1).join(', ')+' y '+l.at(-1):l[0];
function arma(){const l=o.filter(y=>y.getAttribute('aria-pressed')==='true').map(y=>y.textContent),q=[...puestas].map(k=>N[k]);
  m.textContent='Hola Silvina y Clarisa! Vi sus jardines y me interesa '+(l.length?une(l):'hacer algo en mi casa')+'.'+(q.length?' Me gustaría que tenga '+une(q)+'.':'')+' Podemos hablar?'}
arma();o.forEach(x=>x.onclick=()=>{x.setAttribute('aria-pressed',x.getAttribute('aria-pressed')!=='true');arma()});
id('ir').addEventListener('click',()=>{navigator.clipboard?.writeText(m.textContent).then(()=>av.textContent='Mensaje copiado. Pegalo en el chat.',()=>av.textContent='Copiá el mensaje de arriba y pegalo en el chat.')});
})();
