const id=i=>document.getElementById(i),$$=s=>[...document.querySelectorAll(s)],mov=document.documentElement.classList.contains('mov');
new IntersectionObserver(e=>document.querySelector('.barra').classList.toggle('si',!e[0].isIntersecting),{rootMargin:'-80px'}).observe(document.querySelector('.hero'));
const P=[['pulpo','50% 60%','Principal','Paella de pulpo',1],['vieyra','50% 50%','Entrada','Vieyra gratinada',0],['flan','30% 80%','Postre','Flan de dulce de leche',2],['salmon','50% 30%','Entrada','Salmón sobre crema verde',0],['peceto','50% 88%','Principal','Carne a punto con vegetales',1],['sushi','50% 50%','Entrada','Sushi de salmón y langostinos',0],['padthai','50% 60%','Principal','Pad thai',1]];
const cam=Campana(id('cam'),mov),esc=id('esc'),sel=[null,null,null],di=new Set;let k=0,n=8,toc=0;
const foto=()=>{const[f,p]=P[k];id('fo').style.cssText=`background-image:url(img/${f}.webp);background-position:${p}`;new Image().src=`img/${P[(k+1)%P.length][0]}.webp`};
const abre=()=>{const p=P[k];cam.abrir();esc.classList.add('ab');id('tp').textContent=p[2];id('np').textContent=p[3];id('pla').hidden=false;id('sum').textContent=sel[p[4]]===p[3]?'Ya está en tu cena':'Lo quiero'};
id('tapa').onclick=()=>{toc=1;abre()};
id('otro').onclick=()=>{id('pla').hidden=true;esc.classList.remove('ab');cam.cerrar();setTimeout(()=>{k=(k+1)%P.length;foto();setTimeout(abre,mov?420:0)},mov?620:0)};
id('sum').onclick=()=>{const p=P[k];sel[p[4]]=p[3];id('sum').textContent='Ya está en tu cena';pinta()};
foto();
// mesa desde arriba
const NS='http://www.w3.org/2000/svg',sv=id('mesa');
sv.innerHTML='<defs><filter id="so" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="8" stdDeviation="7" flood-color="#5b4200" flood-opacity=".38"/></filter><filter id="sp" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="3" stdDeviation="2.5" flood-color="#24180a" flood-opacity=".35"/></filter></defs><g id="si"></g><rect class="tab" y="118" height="194" rx="14" fill="#fdfcf8" filter="url(#so)"/><rect class="tab cam" y="199" height="32" fill="#0f2a18"/><g id="ve"></g><g id="pl"></g>';
const ele=(p,c,h)=>{const g=document.createElementNS(NS,'g');g.setAttribute('class','s');g.innerHTML=h;p.append(g);return g};
const SI=[],PL=[],VE=[];for(let i=0;i<20;i++){SI.push(ele(id('si'),0,'<rect x="-27" y="-30" width="54" height="52" rx="12" fill="#c8371b"/><rect x="-27" y="-34" width="54" height="13" rx="6.5" fill="#9c2510"/>'));PL.push(ele(id('pl'),0,'<g filter="url(#sp)"><circle r="27" fill="#fff"/></g><circle r="19" fill="none" stroke="#d8d4c8" stroke-width="1.5"/><path d="M-36-17v34M-33-17v9M-39-17v9" stroke="#8d9094" stroke-width="2.4" stroke-linecap="round"/><path d="M36-17v34" stroke="#8d9094" stroke-width="3.2" stroke-linecap="round"/><g class="co"></g>'))}
for(let i=0;i<5;i++)VE.push(ele(id('ve'),0,'<circle r="26" fill="#ffd75e" opacity=".28"/><circle r="9" fill="#fff3c4"/><circle r="3.5" fill="#f08a1d"/>'));
const COL=['<path d="M-13 6Q0-20 13 6Q0 13-13 6Z" fill="#e9a04d"/><path d="M0 8V-7M-5 7l-3-10M5 7l3-10" stroke="#a9601c" stroke-width="1.6"/>','<path d="M-11 4Q-10-10 2-10T11 2Q8 11-2 11T-11 4Z" fill="#c8481b"/><circle cx="-3" cy="-2" r="3" fill="#ffd75e"/><circle cx="5" cy="3" r="2.6" fill="#3f7d3b"/>','<circle r="11" fill="#9a4d14"/><circle r="7.5" fill="#6d300a"/><circle cx="9" cy="-7" r="5" fill="#fff6e0"/>'];
const mesa=()=>{const fi=Math.ceil(n/2),pu=n>4&&n%2===0?1:0,lado=n>4?(n-pu*2):n,a=Math.ceil(lado/2),b=lado-a,an=Math.max(200,Math.max(a,b)*88+40),x0=500-an/2,u=[];
 for(let i=0;i<a;i++)u.push([500+(i-(a-1)/2)*88,118,0]);for(let i=0;i<b;i++)u.push([500+(i-(b-1)/2)*88,312,180]);if(pu)u.push([x0,215,-90],[x0+an,215,90]);
 const ult=sel[2]?2:sel[1]?1:sel[0]?0:-1;sv.querySelectorAll('.tab').forEach(r=>{const m=r.classList.contains('cam')?(pu?88:0):0;r.setAttribute('x',x0+m-(pu&&!m?26:0));r.setAttribute('width',an-2*m+(pu&&!m?52:0))});
 SI.forEach((s,i)=>{const q=u[i],p=PL[i];if(!q){s.style.opacity=p.style.opacity=0;s.style.transform='translate(500px,-80px)';p.style.transform='translate(500px,215px) scale(0)';return}const[x,y,r]=q,t=r*Math.PI/180,ext=r===90?26:r===-90?-26:0;s.style.opacity=p.style.opacity=1;
  s.style.transform=`translate(${x+ext+Math.sin(t)*22}px,${y-Math.cos(t)*22}px) rotate(${r}deg)`;p.style.transform=`translate(${x+ext-Math.sin(t)*40}px,${y+Math.cos(t)*40}px) rotate(${r}deg)`;p.querySelector('.co').innerHTML=ult<0?'':COL[ult]});
 const c=Math.max(1,Math.min(5,Math.round(an/190)));VE.forEach((v,i)=>{v.style.opacity=i<c?1:0;v.style.transform=`translate(${500+(Math.min(i,c-1)-(c-1)/2)*Math.min(176,(an-150)/c)}px,215px)`});
 const W=Math.max(640,an+190);sv.setAttribute('viewBox',innerWidth<761?`${500-W/2} 40 ${W} 350`:'0 40 1000 350')};
function pinta(){id('nu').textContent=n;id('me').disabled=n<=2;id('ma').disabled=n>=20;mesa();
 $$('.gr [data-t]').forEach(b=>b.setAttribute('aria-pressed',sel[b.dataset.t]===b.textContent));const m=sel.filter(Boolean),d=[...di].join(' y ');
 id('lin').textContent=`${n} personas${d?', con '+d:''}`;const u=id('men'),t=m.length?m:['Elegí tus platos'];if([...u.children].map(l=>l.textContent).join()!==t.join())u.innerHTML=t.map(x=>`<li>${x}</li>`).join('');
 const mi=x=>x[0].toLowerCase()+x.slice(1);id('msj').textContent=`Hola Cami! Quiero una cena en casa para ${n} personas${d?', hay '+d:''}. ${m.length?'Me gustaría '+m.map(mi).join(', ').replace(/, ([^,]*)$/,' y $1')+'.':'Me ayudás a elegir el menú?'} Qué fechas tenés libres?`}
id('me').onclick=()=>{n--;pinta()};id('ma').onclick=()=>{n++;pinta()};
$$('.gr [data-t]').forEach(b=>b.onclick=()=>{const t=b.dataset.t;sel[t]=sel[t]===b.textContent?null:b.textContent;pinta()});
$$('.gr [data-d]').forEach(b=>b.onclick=()=>{const d=b.dataset.d;di.has(d)?di.delete(d):di.add(d);b.setAttribute('aria-pressed',di.has(d));pinta()});
id('ir').onclick=()=>{const a=id('aviso');(navigator.clipboard?navigator.clipboard.writeText(id('msj').textContent):Promise.reject()).then(()=>a.textContent='Mensaje copiado. Pegalo en el chat.',()=>a.textContent='Mantené apretado el mensaje para copiarlo.')};
addEventListener('resize',mesa);pinta();
