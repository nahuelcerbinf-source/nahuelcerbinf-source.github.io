// pórtico de un edificio: columnas que se sacan, peso que se reparte y gente adentro
window.Marco=(cv,o={})=>{
const x=cv.getContext('2d'),N=o.n||5,C=o.c||5,I='#16150f',mov=document.documentElement.classList.contains('mov');
let W,H,bw,fh,x0,y0,dpr,hov=null,paso=0,t0=0,vivo=true;
const cel=()=>W<520,mk=v=>Array.from({length:N+1},()=>Array(C).fill(v)),d=mk(0),v=mk(0),hay=mk(true),st=mk(1),caidas=[];
const G=[];const ps=[[1,0,.3],[1,1,.55],[1,3,.6],[2,1,.35],[2,2,.7],[2,3,.3],[3,0,.6],[3,2,.3],[3,2,.62],[3,3,.7],[4,1,.5],[4,3,.35],[5,0,.5],[5,2,.4]];
ps.forEach(([f,b,t],i)=>G.push({f:f-1,b,t,y:0,v:0,p:i%4===3,c:i%3}));
function tam(){const r=cv.getBoundingClientRect();dpr=Math.min(2,devicePixelRatio||1);W=r.width;H=r.height;cv.width=W*dpr;cv.height=H*dpr;const mx=cel()?20:44;y0=H-(cel()?46:64);x0=mx;bw=(W-mx*2)/(C-1);fh=Math.min((y0-(cel()?14:40))/N,bw*.92);if(fh*1.5<bw&&!cel()){bw=fh*1.5;x0=W-mx-bw*(C-1)}}
const nx=c=>x0+c*bw,ny=(f,c)=>y0-f*fh+d[f][c];
function metas(){const T=mk(0);
 for(let f=1;f<=N;f++){const ex=[];for(let c=0;c<C;c++)if(hay[f][c])ex.push(c);
  if(!ex.length){const m=Math.max(...T[f-1]);for(let c=0;c<C;c++)T[f][c]=m+fh*.84;continue}
  for(let c=0;c<C;c++){if(hay[f][c]){T[f][c]=T[f-1][c];continue}
   const l=ex.filter(e=>e<c).pop(),r=ex.find(e=>e>c),b=T[f-1];
   if(l!=null&&r!=null){const u=(c-l)/(r-l);T[f][c]=b[l]*(1-u)+b[r]*u+fh*.17*(r-l-1)*Math.sin(Math.PI*u)}
   else{const e=l??r,k=Math.abs(c-e);T[f][c]=b[e]+fh*.27*k*Math.min(k,2)*.8}
   T[f][c]=Math.min(T[f][c],Math.max(...b)+fh*.8)}}
 // reparto del peso
 const P=Array(C).fill(0),Q=Array(C).fill(0);
 for(let f=N;f>=1;f--){for(let c=0;c<C;c++){const a=c&&c<C-1?1:.5;P[c]+=a;Q[c]+=a}
  for(let c=0;c<C;c++)if(!hay[f][c]&&P[c]){let l=c-1,r=c+1;while(l>=0&&!hay[f][l])l--;while(r<C&&!hay[f][r])r++;const L=l>=0,R=r<C;if(L)P[l]+=P[c]/(R?2:1);if(R)P[r]+=P[c]/(L?2:1);P[c]=0}
  for(let c=0;c<C;c++)st[f][c]=P[c]/Q[c]}
 return T}
let T=mk(0);
const mez=k=>{k=Math.max(0,Math.min(1,k));return`rgb(${22+k*200|0},${21+k*20|0},${15+k*12|0})`};
const yb=(f,b,t)=>{const a=ny(f,b),z=ny(f,b+1),s=t*t*(3-2*t);return a+(z-a)*s};
const al=q=>paso===0||paso===q?1:.17;
function dib(ms){const s=ms/1000;x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,W,H);const ew=Math.max(7,bw*.085),vh=Math.max(8,fh*.13),pi=.9;
 // suelo
 x.fillStyle=I;x.globalAlpha=1;x.fillRect(0,y0,W,2);x.lineWidth=1.2;x.strokeStyle=I;x.globalAlpha=.35;x.beginPath();for(let i=-20;i<W;i+=13){x.moveTo(i+12,y0+3);x.lineTo(i,y0+15)}x.stroke();
 // bases
 x.globalAlpha=al(4);for(let c=0;c<C;c++){const w=ew*(c&&c<C-1?3.2:2.5),h=cel()?11:15;x.fillRect(nx(c)-ew*.5,y0,ew,h);x.fillRect(nx(c)-w/2,y0+h,w,h);
  if(paso===4){x.strokeStyle=I;x.lineWidth=2;for(let k=0;k<3;k++){const u=((s*.5+k/3)%1);x.globalAlpha=1-u;x.beginPath();x.arc(nx(c),y0+h*2-4,w*.5+u*26,.5,2.64);x.stroke()}x.globalAlpha=1}}
 // columnas
 for(let f=1;f<=N;f++)for(let c=0;c<C;c++){if(!hay[f][c])continue;const a=ny(f,c),b=ny(f-1,c),w=ew*(.7+.14*(N-f)),k=(st[f][c]-1)/1.3;x.globalAlpha=al(3);x.fillStyle=mez(k);const bo=Math.max(0,k)*w*.45;x.beginPath();x.moveTo(nx(c)-w/2,a);x.quadraticCurveTo(nx(c)-w/2-bo,(a+b)/2,nx(c)-w/2,b);x.lineTo(nx(c)+w/2,b);x.quadraticCurveTo(nx(c)+w/2+bo,(a+b)/2,nx(c)+w/2,a);x.fill();
  if(hov&&hov[0]===f&&hov[1]===c&&paso===0){x.globalAlpha=1;x.strokeStyle='#fff';x.lineWidth=3;x.stroke()}
  if(paso===3){x.fillStyle='#fff';for(let j=0;j<2;j++){const u=(s*.7+j/2+f*.1)%1;x.globalAlpha=Math.sin(u*Math.PI);x.beginPath();x.arc(nx(c),a+(b-a)*u,w*.27,0,7);x.fill()}}}
 // losas y vigas
 for(let f=1;f<=N;f++)for(let b=0;b<C-1;b++){const A=nx(b),B=nx(b+1),a=ny(f,b),z=ny(f,b+1),m=(A+B)/2,c=(e,g,l)=>{x.beginPath();x.moveTo(A-l,a+e);x.bezierCurveTo(m,a+e,m,z+e,B+l,z+e);x.lineTo(B+l,z+g);x.bezierCurveTo(m,z+g,m,a+g,A-l,a+g);x.closePath();x.fill()};
  x.fillStyle=I;x.globalAlpha=al(2);c(3,vh,ew*.4);x.globalAlpha=al(1);if(paso===1){x.fillStyle=I;c(-7,3,ew*.75)}else c(-3,3,ew*.75);
  if(paso===1||paso===2){x.fillStyle='#fff';for(let j=0;j<4;j++){const q=paso===2,u0=((s*.35+j/4)%1),u=q?(j%2?.5+u0*.5:.5-u0*.5):(j+.5)/4,yy=yb(f,b,u)+(q?vh*.55:-16+((s*1.1+j*.3)%1)*10);x.globalAlpha=q?Math.sin(u0*Math.PI):Math.sin(((s*1.1+j*.3)%1)*Math.PI);if(q){x.beginPath();x.arc(A+(B-A)*u,yy,vh*.25,0,7);x.fill()}else{const X=A+(B-A)*u;x.beginPath();x.moveTo(X-4,yy);x.lineTo(X+4,yy);x.lineTo(X,yy+6);x.fill()}}}}
 // gente y plantas
 const g=fh*.5;G.forEach(p=>{const X=nx(p.b)+bw*p.t,Y=(p.f?yb(p.f,p.b,p.t):y0)-3-p.y,an=p.f?Math.atan2(ny(p.f,p.b+1)-ny(p.f,p.b),bw)*.8:0;x.save();x.translate(X,Y);x.rotate(an);x.globalAlpha=paso===0||paso===1?1:.17;
  if(p.p){x.fillStyle=I;x.fillRect(-g*.13,-g*.22,g*.26,g*.22);x.strokeStyle=I;x.lineWidth=2;x.beginPath();for(const q of[-.5,-.2,.15,.45]){x.moveTo(0,-g*.2);x.quadraticCurveTo(q*g*.3,-g*.6,q*g*.75,-g*.62)}x.stroke()}
  else{x.fillStyle=p.c?'#fff':I;x.strokeStyle=I;x.lineWidth=1.8;const q=g*.15;x.beginPath();x.moveTo(-q,0);x.lineTo(-q,-g*.5);x.arc(0,-g*.5,q,Math.PI,0);x.lineTo(q,0);x.closePath();x.fill();x.stroke();x.beginPath();x.arc(0,-g*.82,g*.13,0,7);x.fill();x.stroke()}x.restore()});
 // columnas que se van
 x.fillStyle=I;for(let i=caidas.length-1;i>=0;i--){const q=caidas[i];q.t+=.022;if(q.t>1){caidas.splice(i,1);continue}x.save();x.globalAlpha=1-q.t*q.t;x.translate(q.x+q.s*q.t*bw*.55,q.y+q.t*q.t*fh*.6);x.rotate(q.s*q.t*1.5);x.fillRect(-q.w/2,-q.h/2,q.w,q.h);x.restore()}
}
function paso1(){let q=false;for(let f=1;f<=N;f++)for(let c=0;c<C;c++){const k=.05-.003*f;v[f][c]+=(T[f][c]-d[f][c])*k;v[f][c]*=.86;d[f][c]+=v[f][c]}G.forEach(p=>{p.v-=.32;p.y+=p.v;if(p.y<0){p.y=0;p.v=0}});return q}
function gira(ms){if(!cv.isConnected)return;requestAnimationFrame(gira);if(!vivo)return;if(mov)paso1();else for(let f=1;f<=N;f++)for(let c=0;c<C;c++)d[f][c]=T[f][c];dib(mov?ms:0)}
function saca(f,c){if(!hay[f][c])return;hay[f][c]=false;if(mov){caidas.push({x:nx(c),y:(ny(f,c)+ny(f-1,c))/2,w:Math.max(7,bw*.085),h:fh*.8,t:0,s:c<C/2?-1:1});G.forEach(p=>{if(p.f>=f-1&&!p.p)p.v=2+Math.random()*2.4})}T=metas();av()}
function av(){const q=[];let piso=false;for(let f=1;f<=N;f++){let k=0;for(let c=0;c<C;c++)if(!hay[f][c])k++;if(k===C)piso=true;q.push(k)}o.cambia&&o.cambia(q.reduce((a,b)=>a+b,0),piso)}
function busca(e){const r=cv.getBoundingClientRect(),X=e.clientX-r.left,Y=e.clientY-r.top;let m=null,mi=Math.max(20,bw*.3);for(let f=1;f<=N;f++)for(let c=0;c<C;c++)if(hay[f][c]&&Y>ny(f,c)&&Y<ny(f-1,c)){const k=Math.abs(X-nx(c));if(k<mi){mi=k;m=[f,c]}}return m}
cv.addEventListener('pointermove',e=>{hov=e.pointerType==='mouse'?busca(e):null;cv.style.cursor=hov&&paso===0?'pointer':''});cv.addEventListener('pointerleave',()=>hov=null);
cv.addEventListener('click',e=>{if(paso)return;const m=busca(e);hov=null;if(m)saca(...m)});
addEventListener('resize',()=>{tam();T=metas()});new IntersectionObserver(([e])=>vivo=e.isIntersecting).observe(cv);tam();T=metas();requestAnimationFrame(gira);
const L=[[1,2],[2,1],[1,3],[3,3],[1,1],[2,2],[4,0],[1,4],[1,0]];
return{otra(){const q=L.find(([f,c])=>hay[f][c]);if(q)saca(...q)},arma(){for(const f of hay)f.fill(true);T=metas();av()},paso(p){if(p!==paso){if(p)this.arma();paso=p}}}};
