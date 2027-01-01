(()=>{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],R=document.documentElement;
if(!matchMedia('(prefers-reduced-motion:reduce)').matches||/animada/.test(location.search))R.classList.add('mov');
const l=$('[data-luz]');l.innerHTML=l.textContent.split(' ').map(w=>`<span>${w}</span>`).join(' ');const W=[...l.children];
const d=$('.dia'),fe=$('.e'),fg=$(innerWidth>760?'.g':'.h'),b=$('.barra');let q=0;
const sc=()=>{q=0;const h=innerHeight;b.classList.toggle('s',$('.tapa-t').getBoundingClientRect().top<b.offsetHeight+60);
 const r=l.getBoundingClientRect(),k=(h*.82-r.top)/(r.height+h*.25);W.forEach((w,i)=>w.classList.toggle('on',i/W.length<k));
 const n=fg.getBoundingClientRect().top<h*.7;d.classList.toggle('n',n);d.classList.toggle('t',!n&&fe.getBoundingClientRect().top<h*.6)};
addEventListener('scroll',()=>q||(q=requestAnimationFrame(sc)),{passive:true});addEventListener('resize',sc);sc();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('v');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
const F=$$('figure').filter(f=>f.offsetParent);F.forEach(f=>{io.observe(f);f.tabIndex=0;f.setAttribute('role','button')});
const v=$('#vi'),vi=v.querySelector('img');let c=0,ant;
const ve=i=>{c=(i+F.length)%F.length;const m=F[c].querySelector('img');vi.src=m.src;vi.alt=m.alt},ab=i=>{ant=F[i];ve(i);v.hidden=false;document.body.style.overflow='hidden';$('.x').focus()},ce=()=>{v.hidden=true;document.body.style.overflow='';ant&&ant.focus({preventScroll:true})};
F.forEach((f,i)=>{f.onclick=()=>ab(i);f.onkeydown=e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();ab(i)}}});
$('.x').onclick=ce;$('.p').onclick=()=>ve(c-1);$('.n').onclick=()=>ve(c+1);v.onclick=e=>e.target==v&&ce();
addEventListener('keydown',e=>{if(v.hidden)return;if(e.key=='Escape')ce();if(e.key=='ArrowLeft')ve(c-1);if(e.key=='ArrowRight')ve(c+1)});
let x0;v.addEventListener('touchstart',e=>x0=e.touches[0].clientX,{passive:true});v.addEventListener('touchend',e=>{const k=e.changedTouches[0].clientX-x0;if(Math.abs(k)>45)ve(c+(k<0?1:-1))});
const f=$('#fe'),no=$('#no'),lg=$('#lg'),hoy=new Date();hoy.setHours(0,0,0,0);
const iso=t=>t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')+'-'+String(t.getDate()).padStart(2,'0');f.min=iso(hoy);
const fecha=()=>{const t=f.value&&new Date(f.value+'T00:00');return t&&t>=hoy?t:null};
const tx=()=>{const t=fecha(),N=no.value.trim(),L=lg.value.trim();return'Hola Lu! '+(N?'Somos '+N+'. ':'')+(t?'Nos casamos el '+t.toLocaleDateString('es-AR',{weekday:'long',day:'numeric',month:'long',year:'numeric'}).replace(',',''):'Nos vamos a casar')+(L?', en '+L:'')+'. Tenés la fecha libre? Nos gustaría conocer tus propuestas.'};
const up=()=>{const t=fecha();$('#msg').textContent=tx();if(t){const n=Math.round((t-hoy)/864e5);$('#dia').textContent=n==0?'¡Es hoy!':n==1?'¡Falta un día!':'Faltan '+n.toLocaleString('es-AR')+' días'}else $('#dia').textContent=f.value?'Esa fecha ya pasó':'Elegí la fecha'};
[f,no,lg].forEach(e=>e.addEventListener('input',up));$('#fo').onsubmit=e=>e.preventDefault();up();
$('#env').onclick=async()=>{if(!fecha()){$('#av').textContent='Primero elegí la fecha.';f.focus();return}
 let ok=true;try{await navigator.clipboard.writeText(tx())}catch{ok=false}
 $('#av').textContent=ok?'Mensaje copiado. Pegalo en el chat de Lu.':'Copiá el mensaje y mandáselo a Lu por Instagram.';open('https://ig.me/m/lumarchettifotografa','_blank','noopener')};
})();
