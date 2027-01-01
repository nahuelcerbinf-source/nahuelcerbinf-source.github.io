const $=i=>document.getElementById(i),mov=document.documentElement.classList.contains('mov');
const P={a:[['valle','Valle Grande, San Rafael'],['salado','Cañón del río Salado, Malargüe'],['buta','Arroyo Buta Mallín, Malargüe']],v:[['malacara','Volcán Malacara, Malargüe'],['arroyo','Buta Mallín, 60 fotos de 20 segundos'],['piedra','Piedra Naranja, Balcarce'],['ye','Volcán Malacara, 50 tomas sumadas']]};
const cv=$('ci'),gl=cv.getContext('webgl',{antialias:false,alpha:false});let k=0,e=mov?0:1,dur=3.6,ab=mov,t0=0,pend=0,img=null,vis=1,prim=1,lista;
const ori=()=>innerWidth>innerHeight?'a':'v';let modo=ori();
if(gl){const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o},p=gl.createProgram();
gl.attachShader(p,sh(gl.VERTEX_SHADER,'attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}'));
gl.attachShader(p,sh(gl.FRAGMENT_SHADER,`precision highp float;varying vec2 v;uniform sampler2D s;uniform vec2 z,c;uniform float e,t;
float h(vec2 p){p=fract(p*vec2(.1031,.1137));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
void main(){vec2 u=(v-.5)*z+c;vec3 o=texture2D(s,vec2(u.x,1.-u.y)).rgb;float l=max(o.r,max(o.g,o.b));
float q=mix(.8,-.55,pow(e,.75));vec3 x=o*smoothstep(q,q+.5,l)*mix(.75,1.,e);float g=(h(gl_FragCoord.xy+t*61.7)-.5)*(1.-e);
x+=g*mix(.05,.16,smoothstep(0.,.35,e));gl_FragColor=vec4(x,1.);}`));
gl.linkProgram(p);gl.useProgram(p);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(p,0,'a');gl.vertexAttribPointer(gl.getAttribLocation(p,'a'),2,gl.FLOAT,false,0,0);
gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());for(const[a,b]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b);
var U=n=>gl.getUniformLocation(p,n),u={z:U('z'),c:U('c'),e:U('e'),t:U('t')}}
const pinta=t=>{pend=0;const d=Math.min(.05,(t-t0)/1000||0);t0=t;if(ab&&img&&e<1){e=Math.min(1,e+d/dur);if(e==1)lista()}
 $('an').style.strokeDasharray=e*100+' 100';if(gl&&img){const A=cv.width/cv.height,B=img.width/img.height;gl.viewport(0,0,cv.width,cv.height);gl.uniform2f(u.z,A>B?1:A/B,A>B?B/A:1);gl.uniform2f(u.c,.5,.5+(A>B?(1-B/A)*.12:0));gl.uniform1f(u.e,e);gl.uniform1f(u.t,(t/90|0)%97);gl.drawArrays(gl.TRIANGLES,0,3)}
 if(vis&&e<1&&(ab||mov))pi()};
const pi=()=>{if(!pend)pend=requestAnimationFrame(paso)},paso=t=>pinta(t);
const foto=i=>{const L=P[modo];k=(i+L.length)%L.length;img=null;const m=new Image();m.onload=()=>{if(m.src.indexOf(L[k][0])<0)return;if(gl)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,m);img=m;t0=performance.now();pi()};m.src=`img/${L[k][0]}.webp`};
lista=()=>{$('le').textContent=P[modo][k][1];if(prim){prim=0;setTimeout(()=>{if(e==1)$('le').textContent='Mantené apretado y sacá otra'},2600)}};
const med=()=>{const r=Math.min(devicePixelRatio,2);cv.width=cv.clientWidth*r;cv.height=cv.clientHeight*r;if(ori()!=modo){modo=ori();foto(0)}pi()};
if(!gl){cv.style.background='url(img/valle.webp) center/cover'}
new ResizeObserver(med).observe(cv);new IntersectionObserver(x=>{vis=x[0].isIntersecting;t0=performance.now();pi()}).observe(cv);foto(0);if(!mov)lista();
const B=$('ob'),abrir=()=>{if(ab&&!prim&&e<1)return;prim=0;if(e>=1){e=0;foto(k+1)}ab=true;t0=performance.now();B.classList.add('ap');$('le').textContent='Juntando luz';if(!mov){e=.999}pi()},cerrar=()=>{if(!B.classList.contains('ap'))return;B.classList.remove('ap');if(e<1&&mov){ab=false;$('le').textContent='Le faltó luz, seguí apretando'}};
B.addEventListener('pointerdown',x=>{B.setPointerCapture(x.pointerId);abrir()});for(const n of['pointerup','pointercancel'])B.addEventListener(n,cerrar);B.addEventListener('contextmenu',x=>x.preventDefault());
B.addEventListener('keydown',x=>{if((x.key==' '||x.key=='Enter')&&!x.repeat){x.preventDefault();abrir()}});B.addEventListener('keyup',cerrar);B.addEventListener('blur',cerrar);
const tr=$('tr');let ar=null;tr.addEventListener('pointerdown',x=>{if(x.pointerType=='mouse')ar=[x.clientX,tr.scrollLeft]});addEventListener('pointermove',x=>{if(ar)tr.scrollLeft=ar[1]-(x.clientX-ar[0])});addEventListener('pointerup',()=>ar=null);tr.addEventListener('dragstart',x=>x.preventDefault());
const msj=m=>{const t='Hola Lucas! '+m;$('msj').textContent=t;$('ir').href='https://wa.me/5492235600920?text='+encodeURIComponent(t)};
document.querySelectorAll('.bs button').forEach((b,i)=>{if(!i)msj(b.dataset.m);b.onclick=()=>{document.querySelectorAll('.bs button').forEach(y=>y.setAttribute('aria-pressed',y==b));msj(b.dataset.m)}});
if(/animada/.test(location.search))document.querySelectorAll('a[href="talleres/"]').forEach(a=>a.href='talleres/?animada');
const ba=document.querySelector('.barra'),bb=()=>ba.classList.toggle('on',scrollY>innerHeight*.75);addEventListener('scroll',bb,{passive:true});bb();
