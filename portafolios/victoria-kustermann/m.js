(()=>{
const mov=document.documentElement.classList.contains('mov'),$=(s,e=document)=>[...e.querySelectorAll(s)];
if(/animada/.test(location.search))$('[data-q]').forEach(a=>a.href=a.getAttribute('href')+'?animada');
const visor=document.getElementById('visor');
if(visor){
  const img=visor.querySelector('img'),tono=visor.querySelector('.tono'),rs=$('.panel input'),V={luz:0,con:0,tem:0,sat:0};
  // histograma de verdad: se calcula con los pixeles de la foto
  const cv=document.getElementById('histo'),cx=cv.getContext('2d');let px=null,cola=0;
  const lee=()=>{const c=document.createElement('canvas');c.width=90;c.height=95;const x=c.getContext('2d');x.drawImage(img,0,0,90,95);try{px=x.getImageData(0,0,90,95).data}catch(e){}dib()};
  const dib=()=>{cola=0;if(!px)return;const B=64,h=[new Float32Array(B),new Float32Array(B),new Float32Array(B)];
    const b=1+V.luz*.0065,k=1+V.con*.0065,s=1+V.sat*.01,t=V.tem*.0016;
    for(let i=0;i<px.length;i+=4){let c=[px[i],px[i+1],px[i+2]].map(v=>(v/255*b-.5)*k+.5);const l=c[0]*.21+c[1]*.72+c[2]*.07;c=c.map(v=>l+(v-l)*s);c[0]*=1+t;c[2]*=1-t;
      for(let j=0;j<3;j++)h[j][Math.max(0,Math.min(B-1,c[j]*B|0))]++}
    const W=cv.width,H=cv.height,m=Math.max(...h.map(a=>a.slice(2,-2).reduce((x,y)=>Math.max(x,y),1)))*1.08;cx.clearRect(0,0,W,H);cx.globalCompositeOperation='lighter';
    ['#b5382c','#4b9a3c','#3a6fc4'].forEach((f,j)=>{cx.fillStyle=f;cx.beginPath();cx.moveTo(0,H);for(let i=0;i<B;i++)cx.lineTo(i/(B-1)*W,H-Math.min(1,h[j][i]/m)*H);cx.lineTo(W,H);cx.fill()})};
  const pinta=()=>{img.style.filter=`brightness(${1+V.luz*.0065}) contrast(${1+V.con*.0065}) saturate(${1+V.sat*.01})`;
    tono.style.background=V.tem<0?'#1f6fe0':'#ff9a1f';tono.style.opacity=Math.abs(V.tem)*.0068;
    rs.forEach(r=>{const v=Math.round(V[r.dataset.c]);r.value=v;r.parentNode.querySelector('output').textContent=(v>0?'+':'')+v});if(!cola)cola=requestAnimationFrame(dib)};
  let an=0;const lleva=(f,ms)=>{cancelAnimationFrame(an);const d={...V},t0=performance.now();if(!mov){Object.assign(V,f);return pinta()}
    const ks=Object.keys(f);const p=t=>{let fin=true;ks.forEach((k,i)=>{const q=Math.max(0,Math.min(1,(t-t0-i*ms*.22)/(ms*.6)));if(q<1)fin=false;const e=q<.5?4*q*q*q:1-4*(1-q)**3;V[k]=d[k]+(f[k]-d[k])*e});pinta();if(!fin)an=requestAnimationFrame(p)};an=requestAnimationFrame(p)};
  rs.forEach(r=>r.addEventListener('input',()=>{cancelAnimationFrame(an);V[r.dataset.c]=+r.value;pinta()}));
  const cero={luz:0,con:0,tem:0,sat:0};
  document.getElementById('cero').onclick=()=>lleva(cero,900);
  if(mov){Object.assign(V,{luz:-42,con:-40,tem:-55,sat:-85});pinta();setTimeout(()=>{if(V.luz===-42&&V.sat===-85)lleva(cero,2200)},900)}else pinta();
  img.complete?lee():img.onload=lee;
  new IntersectionObserver(([e])=>document.querySelector('.barra').classList.toggle('on',!e.isIntersecting&&e.boundingClientRect.top<0)).observe(document.querySelector('.inicio'));
  const o=$('.ops button'),m=document.getElementById('msj'),ir=document.getElementById('ir');
  const arma=()=>{const l=o.filter(y=>y.getAttribute('aria-pressed')==='true').map(y=>y.textContent);
    m.textContent='Hola Victoria! Vi tu portafolio y quiero consultarte por '+(l.length?l.length>1?l.slice(0,-1).join(', ')+' y '+l.at(-1):l[0]:'unas fotos')+'. Cómo trabajan?';ir.href='https://wa.me/5491131407303?text='+encodeURIComponent(m.textContent)};
  arma();o.forEach(x=>x.onclick=()=>{x.setAttribute('aria-pressed',x.getAttribute('aria-pressed')!=='true');arma()});
}
const cf=document.getElementById('cf');
if(cf){
  const im=cf.querySelector('img'),tn=cf.querySelector('.tono'),gr=cf.querySelector('.grano'),es=cf.querySelector('.est'),a=document.querySelector('.arreglo'),bs=$('.casos button');
  $('.lote img').forEach((x,i)=>x.style.setProperty('--i',i));
  const C={naranja:['Mezclador de color, 21:43','Bajás solo el naranja de la piel, sin tocar el resto de la foto.','saturate(1.55)',1,0],
    oscura:['Ajustes básicos, 25:00','Levantás la luz con el histograma a la vista, sin quemar la foto.','brightness(.38) contrast(1.1)',0,0],
    ruido:['Detalle y quitar ruido, 23:56','Sacás el grano de las fotos con poca luz y conservás el detalle.','brightness(.8)',0,.5],
    lote:['Ediciones en lote, 15:29','Revelás una y le pasás los ajustes a todas al mismo tiempo.','none',0,0]};
  let n=0;const va=b=>{const k=b.dataset.k,[t,d,f,o,g]=C[k],yo=++n;bs.forEach(x=>x.setAttribute('aria-pressed',x===b));a.children[0].textContent=t;a.children[1].textContent=d;
    cf.classList.remove('sale');cf.classList.toggle('va-lote',k==='lote');im.style.filter=f;tn.style.background='#ff7a00';tn.style.opacity=o*.75;gr.style.opacity=g;es.textContent='Antes';void cf.offsetWidth;
    const fin=()=>{if(yo!==n)return;cf.classList.add('sale');im.style.filter='none';tn.style.opacity=0;gr.style.opacity=0;setTimeout(()=>{if(yo===n)es.textContent='Después'},mov?1300:0)};
    setTimeout(fin,mov?700:1200)};
  bs.forEach(b=>b.onclick=()=>va(b));va(bs[0]);
  if(matchMedia('(min-width:801px)').matches)$('details').forEach(d=>d.open=true);
}
})();
