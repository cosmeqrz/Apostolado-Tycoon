// Fotos dos próprios personagens. O jogo carrega em tiras para evitar 100 renderizações ao abrir Famílias.
const Retratos30=(()=>{
 const prontos=new Map(),chacara=new Image()
 chacara.onload=()=>{prontos.clear();for(const e of document.querySelectorAll('.padre30'))e.style.cssText=estiloFoto(Elenco.estado().padre)}
 chacara.src='elenco/chacara32.webp'
 const por=new Map(fichas30.map((f,i)=>[f[0],i]).reverse())
 const indice=p=>por.get(p.seed)
 function quadro(i){
 const faixa=Math.floor(i/5),n=faixa===21?1:5
 return 'background-image:url(elenco/perfil32-'+faixa+'.webp);background-size:'+100*n+'% 100%;background-position:'+(i%5)*25+'% 50%'
 }
 function monta(p){
 const c=document.createElement('canvas')
 c.width=c.height=256
 Foto32.desenha(c.getContext('2d'),p,chacara.naturalWidth?chacara:null)
 return c.toDataURL('image/webp',.93)
 }
 function estiloFoto(p){
 const i=indice(p)
 if(i!==undefined&&i!==0)return quadro(i)
 const k=JSON.stringify(p)
 if(i===0&&[p.rosto,p.pele,p.cabelo,p.fios,p.barba,p.oculos,p.olhos].join()==='1,2,0,1,0,0,0')return quadro(0)
 if(!prontos.has(k)){
 if(prontos.size>=15)prontos.delete(prontos.keys().next().value)
 prontos.set(k,monta(p))
 }
 return 'background-image:url('+prontos.get(k)+');background-size:100% 100%'
 }
 const retrato=(p,cls='')=>{const eu=p.seed==='antonio';return '<span class="ava15 retrato-el '+cls+'"><x-foto class="foto30'+(eu?' padre30':'')+'" style="'+(estiloFoto(p))+'"></x-foto></span>'}
 Elenco.retrato=retrato
 Elenco.avatar=(n,cls='')=>{const id=s.ch.people.findIndex(p=>p.name===n);return retrato(/^(Padre|Pe\.) Antônio/.test(n)?Elenco.estado().padre:Elenco.fiel(id<0?n:id),cls)}
 function ampliar(el){
 const d=document.createElement('dialog'),foto=el.querySelector('.foto30').cloneNode()
 d.className='amplia32';d.setAttribute('aria-label','Foto de perfil')
 d.innerHTML='<button type="button" aria-label="Fechar foto">×</button>'
 d.prepend(foto)
 d.onclick=()=>d.close()
 d.onclose=()=>d.remove()
 document.body.appendChild(d)
 d.showModal()
 }
 document.addEventListener('click',e=>{
 const foto=e.target.closest('.prof15 .retrato-el,.ficha31 .retrato-el')
 if(foto)ampliar(foto)
 })
 return {retrato,indice,monta}
})()
