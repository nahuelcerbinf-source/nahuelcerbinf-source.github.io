/* Segunda versión: ideas tomadas de la investigación de tiendas. Solo cambia esta demo. */
(()=>{const g={on:false,para:'',txt:''},esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const U={bombones:[2,4,9,16]},CERCA={bombones:0,degustacion:3,flores:3,dubai:1,lata:4};
const tarjeta=()=>`<div class="carta" ${g.on?'':'hidden'}><small>Para ${esc(g.para)||'...'}</small><p>${esc(g.txt)||'Tu mensaje va acá'}</p></div>`;
const regalo=()=>`<div class="tj reg"><button class="sw" data-reg aria-pressed="${g.on}"><i></i><span><b>Es para regalo</b><small>Escribí la tarjeta y mirá cómo queda</small></span></button><div class="rc" ${g.on?'':'hidden'}><label>Para<input id="r-para" maxlength="24" value="${esc(g.para)}" autocomplete="off"></label><label>Mensaje<textarea id="r-txt" maxlength="110" rows="2">${esc(g.txt)}</textarea></label></div></div>`;
const base=ficha;
ficha=p=>{const d=document.createElement('div');d.innerHTML=base(p);const q=s=>d.querySelector(s),k=ki(p),v=p.v[k],u=U[p.id];
 q('.gr').insertAdjacentHTML('afterend',tarjeta());
 if(u){q('.co .precio').insertAdjacentHTML('beforeend',`<small>${plata(v.p/u[k])} cada bombón</small>`);d.querySelectorAll('.co .ops button').forEach((b,i)=>{b.innerHTML=`<b>${p.v[i].t}</b><span>${plata(p.v[i].p)}</span><small>${plata(p.v[i].p/u[i])} c/u</small>`});q('.co .ops').classList.add('comp4')}
 q('.co .add').insertAdjacentHTML('beforebegin',regalo());
 const r=T.resenas.lista[CERCA[p.id]??0];
 q('.co .add').insertAdjacentHTML('afterend',`<div class="junto"><p><span class="est" aria-hidden="true">★★★★★</span> <b>${r[0]}</b> ${r[1]}</p><small>Contado con nuestras palabras, de su reseña en Google</small></div><ol class="luego"><li><b>Hoy</b>Hacés el pedido y elegís el día</li><li><b>Después</b>Te confirmamos la entrega</li><li><b>Ese día</b>Llega en La Plata, City Bell o alrededores</li></ol>`);
 return d.innerHTML};
/* tarjetas: agregar sin entrar a la ficha */
const rapido=()=>document.querySelectorAll('.p').forEach(c=>{if(c.querySelector('.rap'))return;const id=c.querySelector('h3 a')?.getAttribute('href').slice(4),p=prod(id);if(!p||agotado(p))return;const b=document.createElement(p.v.length>1?'a':'button');b.className='rap';if(p.v.length>1){b.href='#/p/'+id;b.textContent=p.id=='rustico'?'Elegir cantidad':p.id=='tableta'?'Elegir cuál':'Elegir tamaño'}else{b.dataset.rap=id;b.textContent='Agregar'}c.querySelector('.tx').append(b)});
const linea=()=>g.on&&(g.para||g.txt)?`<div class="lreg"><b>Tarjeta de regalo${g.para?' para '+esc(g.para):''}</b>${g.txt?`<p>${esc(g.txt)}</p>`:''}</div>`:'';
const pc0=pc;pc=()=>{pc0();if(carro.length&&!$('#li .lreg'))$('#li').insertAdjacentHTML('afterbegin',linea())};
const pin=pintar;pintar=a=>{pin(a);rapido();const t=$('.comp .tj');if(t&&carro.length)t.insertAdjacentHTML('beforeend',linea())};
document.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;if('reg' in t.dataset){g.on=!g.on;t.setAttribute('aria-pressed',g.on);$('.rc').hidden=$('.carta').hidden=!g.on;if(g.on)$('#r-para').focus({preventScroll:true})}else if(t.dataset.rap)sumar(prod(t.dataset.rap),0,1)});
document.addEventListener('input',e=>{const i=e.target;if(i.id=='r-para'||i.id=='r-txt'){g[i.id=='r-para'?'para':'txt']=i.value;$('.carta').outerHTML=tarjeta()}
 if(i.id=='gente'){gente=+i.value;sel.bombones=CAJA(gente);const antes=$('#hero .f img').getAttribute('src');const n=document.createElement('div');n.innerHTML=hero();i.style.setProperty('--v',(gente-1)/7);i.setAttribute('aria-valuetext',n.querySelector('input').getAttribute('aria-valuetext'));$('.gen span').innerHTML=n.querySelector('.gen span').innerHTML;for(const s of ['.cual','.precio'])$('#hero '+s).innerHTML=n.querySelector(s).innerHTML;const f=n.querySelector('.f img');if(f.getAttribute('src')!=antes)$('#hero .f').innerHTML=f.outerHTML}});
sel.bombones=CAJA(gente);pintar()})();
