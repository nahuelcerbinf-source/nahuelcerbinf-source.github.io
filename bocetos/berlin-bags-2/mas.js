/* PRUEBA "sin stock, pero con salida" (29/12). Todo está acá y al final de tema.css.
   Cuando el color elegido no tiene stock: sello en la foto y, en lugar del botón apagado, hasta tres opciones que sí hay. Sale solo de los datos de la tienda. */
{const raiz=s=>(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').split(/[ ,]/)[0].replace(/[ao]s?$/,'');
const hay=x=>x.v.map((v,k)=>({x,v,k})).filter(o=>!o.v.no&&o.v.p);
const cerca=(a,b)=>Math.abs(a-b);
const salidas=(p,v)=>{const r=[],c=raiz(v.n),usa=(o,t)=>o&&r.push({...o,t});
 usa(hay(p)[0],'El mismo modelo');
 const otros=P.filter(x=>x!=p&&!x.arma&&x.cat!='accesorios').map(hay).flat(),orden=(a,b)=>(b.x.cat==p.cat)-(a.x.cat==p.cat)||cerca(a.v.p,v.p)-cerca(b.v.p,v.p);
 const mc=otros.filter(o=>raiz(o.v.n)==c).sort(orden)[0];usa(mc,mc&&/ /.test(v.n+mc.v.n)?'Un color parecido':'El mismo color');
 const mt=otros.filter(o=>o.x.cat==p.cat&&o.x!=mc?.x).sort(orden)[0];usa(mt,'Otro modelo parecido');return r};
const dif=(a,b)=>a==b?'Sale lo mismo':a<b?`${plata(b-a)} menos`:`${plata(a-b)} más`;
const fila=(p,v)=>o=>{const mio=o.x==p,q=`${im(o.v.i,'')}<span><small>${o.t}</small><b>${o.x.n}</b><i>${o.v.n}</i></span><span class="pq"><b>${plata(o.v.p)}</b><small>${dif(o.v.p,v.p)}</small></span>`;return mio?`<button data-op="${o.k}">${q}</button>`:`<a href="#/p/${o.x.id}" data-pre="${o.x.id},${o.k}">${q}</a>`};
const f0=ficha;ficha=p=>{const v=p.v[ki(p)],h=f0(p);if(!v.no)return h;const S=salidas(p,v);if(!S.length)return h;
 return h.replace('<div class="fi ','<div class="fi agot ').replace('<div class="fija"','<div class="fija nada"').replace(/(<div class="gr" id="gr">)(<img[^>]*>)/,`$1$2<span class="sello">Sin stock</span>`)
 .replace('<div class="add">',`<div class="hay"><p class="et">${v.n} está sin stock. Hoy sí hay:</p>${S.map(fila(p,v)).join('')}</div><div class="add">`)};
/* si se toca otra foto de la galería, el sello se va: esa puede ser de un color que sí hay */
document.addEventListener('click',e=>{const b=e.target.closest('.agot [data-f]');if(b){const p=actual();document.querySelector('.agot').classList.toggle('otra',b.dataset.f!=p.v[ki(p)].i)}});
/* ?ver=cruz,1 abre un producto con esa opción ya elegida */
const q=new URLSearchParams(location.search).get('ver');if(q){const [i,k]=q.split(',');if(prod(i)?.v[+k])sel[i]=+k;if(actual()?.id==i)redibujar()}}
