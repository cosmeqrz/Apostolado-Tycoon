// Mostruário exclusivo do modo de teste. Usa as mesmas texturas das cenas.
function galeria48(tipo){
 const abas={via:'Via-Sacra',vidro:'Vitrais',santos:'Padroeiros',trajes:'Confrarias',fotos:'Retratos'}
 if(!abas[tipo])return
 const nav=Object.entries(abas).map(([k,n])=>btn(n,()=>galeria48(k),tipo===k?'on':'')).join('')
 sheet15('v15-teste v41','Acervo da capela','<div class="abas41 menu48">'+nav+'</div><div class="acervo48 '+tipo+'" id=obras48></div>')
 const area=D.querySelector('#obras48')
 function item(nome){
 const b=document.createElement('button'),t=document.createElement('span')
 t.textContent=nome;b.append(t);b.type='button'
 b.onclick=()=>{const abre=!b.classList.contains('amp48');area.querySelector('.amp48')?.classList.remove('amp48');if(abre)b.classList.add('amp48');b.scrollIntoView({block:'nearest'})}
 area.append(b);return b
 }
 if(tipo==='santos')for(const [k,n] of todos45)item(n).insertAdjacentHTML('afterbegin',Acervo48.retrato(k,true))
 if(tipo==='via')for(let i=1;i<=14;i++){
 const a=item(passos31[i-1]);telaEstacao31(i)
 const b=telas31.get(i).cv,c=document.createElement('canvas');c.width=b.width;c.height=b.height;a.prepend(c)
 const pinta=()=>c.getContext('2d').drawImage(b,0,0)
 pinta();atlasVia31[(i-1)>>3].addEventListener('load',pinta,{once:true})
 }
 if(tipo==='vidro')for(let i=0;i<16;i++){
 const c=document.createElement('canvas');c.width=384;c.height=744
 item([...letreiro30,'SPIRITVS SANCTVS','O SALVTARIS','AGNVS DEI'][i]).prepend(c)
 const pinta=()=>pintaVitral19(c.getContext('2d'),384,744,i<9?3:5,paleta19[1],i<9?i:i-9)
 if(atlas30.naturalWidth)pinta();else atlas30.addEventListener('load',pinta,{once:true})
 }
 if(tipo==='trajes')for(const k in CONF47){
 const b=item(CONF47[k].n),c=document.createElement('canvas');b.prepend(c);c.width=266;c.height=468
 const e=document.createElement('div');const tx=Insignias48.pano(k);e.append(tx.image);tx.dispose();b.prepend(e)
 Vestes48.mostra(k,c)
 }
 if(tipo==='fotos')for(let i=0;i<fichas30.length;i++){
 const b=item(i<3?['Pe. Antônio','Pe. Anselmo','Pe. Bento'][i]:String(fichas30[i][0]).split('|')[1]||fichas30[i][0])
 const f=document.createElement('i');f.style.cssText='background-image:url(elenco/perfil48-'+Math.floor(i/5)+'.webp);background-size:'+(i===105?100:500)+'% 100%;background-position:'+(i%5)*25+'% 50%';b.prepend(f)
 }
}
if(livreTeste31){
 function missaConfraria48(k){
 const g=conf47().g
 g[k]??={n:6,z:70,m:Object.keys(CONF47[k].ms)[0],d:s.day,mud:s.day,reu:s.day}
 Object.assign(s.design,{pattern:k==="cruzada"||k==="apostolado"?5:3,glass:2,viasacra:2})
 s.ch.proxima48=k
 missa31(0)
 }
 itens41.acervo=['gallery-vertical-end','Acervo',()=>[['via','Estações da Via-Sacra'],['vidro','Vitrais'],['santos','Padroeiros'],['trajes','Trajes e insígnias'],['fotos','Retratos']].map(([k,n])=>['acervo_'+k,n,()=>galeria48(k)]).concat(Object.keys(CONF47).map(k=>['traje_'+k,'Missa • '+CONF47[k].n,base41(()=>missaConfraria48(k))]))]
 const iniciarAcervo48=comecaTeste31
 comecaTeste31=function(){iniciarAcervo48();const k=new URLSearchParams(location.search).get('acervo');if(k)setTimeout(()=>k==='cidade'?roda41(k):galeria48(k),330)}
}
