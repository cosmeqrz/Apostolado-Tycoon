// A pintura mora no catálogo. O save guarda só o número da estampa ou o ID da foto local.
const Galeria26=(()=>{
 const nomes=['Nossa Senhora com o Menino','Sagrado Coração de Jesus','São José','São Miguel Arcanjo','Nossa Senhora das Dores','São Pedro','São Francisco de Assis','Santa Teresinha','São João Evangelista','Natividade','Calvário','Anunciação','Última Ceia']
 const partes=['Sacra esquerda','Centro · esquerda','Centro · alto','Centro · direita','Sacra direita']
 const original=[9,11,10,12,0],cache=new Map(),atlas=[new Image(),new Image()]
 const opcoes=()=>s.ch.sacras26||original
 const codigo=id=>'sacra26-'+id
 const indice=p=>typeof p==='string'&&p.startsWith('sacra26-')&&nomes[+p.slice(8)]?+p.slice(8):-1
 function atualiza(){dirty=true;if(typeof studio!=='undefined'&&studio)render11()}
 for(let j=0;j<2;j++){
 const img=atlas[j];img.onload=atualiza;img.src=j?'miniaturas21.png':'miniaturas26.png'
 }
 function pinta(c,id,x,y,w,h,ok){
 const antigo=id>=9,n=antigo?2:3,i=antigo?id-9:id,img=atlas[+antigo]
 function executa(){
 const a=img.naturalWidth/n,b=img.naturalHeight/n
 const r=Math.min(1.12,Math.max(.86,w/h)),sw=(a-10)*Math.min(1,r),sh=(b-10)*Math.min(1,1/r)
 c.drawImage(img,(i%n)*a+(a-sw)/2,Math.floor(i/n)*b+(b-sh)/2,sw,sh,x,y,w,h)
 ok?.()
 }
 if(img.naturalWidth)executa()
 else img.addEventListener('load',()=>{executa();atualiza()},{once:true})
 }
 function tela(id){
 if(cache.has(id))return cache.get(id)
 const cv=document.createElement('canvas');cv.width=512;cv.height=800
 const c=cv.getContext('2d'),g=new T.PlaneGeometry(),m=new T.CanvasTexture(cv)
 m.colorSpace=T.SRGBColorSpace;m.anisotropy=4
 g.userData.finish=new T.MeshBasicMaterial({map:m,side:T.DoubleSide,toneMapped:false})
 cache.set(id,g)
 const dourado='#deba75',tinta='#38221c'
 c.fillStyle='#302028';c.fillRect(0,0,512,800)
 for(let d of [6,13,26,36]){
 c.strokeStyle=d===13?'#a2723f':dourado;c.lineWidth=d===26?6:2;c.strokeRect(d,d,512-2*d,800-2*d)
 }
 for(let y of [55,748])for(let x=50;x<492;x+=34){
 c.fillStyle=dourado;c.save();c.translate(x,y);c.rotate(Math.PI/4);c.fillRect(-5,-5,10,10);c.restore()
 }
 c.strokeStyle=dourado;c.lineWidth=5;c.strokeRect(41,86,430,541)
 c.fillStyle='#e6cb96';c.fillRect(43,639,426,79)
 c.fillStyle=tinta;c.textAlign='center';c.font='bold 34px Georgia';c.fillText(nomes[id],256,691,399)
 pinta(c,id,43,88,426,537,()=>{m.needsUpdate=true})
 return g
 }
 function pequeno(id,w,h){
 B(0,0,0,w,h,.044,0x67391e,true)
 put(tela(id),0,0,.024,w-.077,h-.079,1,0xffffff)
 for(let j of [-1,1]){
 B(j*(w/2-.026),0,.028,.021,h-.03,.023,0xc3964c)
 B(0,j*(h/2-.026),.028,w-.032,.021,.023,0xc3964c)
 for(let k of [-1,1])O(j*(w/2-.026),k*(h/2-.026),.042,.031,.031,.015,0xe2b965)
 }
 }
 function mini(i){
 let n=i<9?3:2,k=i<9?i:i-9
 return '<i style="background-image:url(miniaturas'+(n===3?26:21)+'.png);background-size:'+n*100+'%;background-position:'+(k%n*100/(n-1))+'% '+Math.floor(k/n)*100/(n-1)+'%"></i>'
 }
 function abre(a=null){
 const altar=!a,lista=altar?[...opcoes()]:[indice(a.picture)]
 let foco=0
 const dlg=document.createElement('dialog');dlg.className='gal26';document.body.append(dlg)
 dlg.onclose=()=>dlg.remove()
 dlg.setAttribute('aria-label',altar?'Ilustrações das sacras':'Pinturas sacras')
 dlg.onkeydown=e=>{if(e.key!=='F2')e.stopPropagation()}
 function mostra(){
 dlg.innerHTML='<header><div><small>'+(altar?'ALTAR PORTÁTIL':'QUADRO DEVOCIONAL')+'</small><h2>'+(altar?'Ilustrações das sacras':'Pinturas sacras')+'</h2></div><button type=button aria-label="Fechar" data-sair>×</button></header>'+
 (altar?'<p>Escolha a posição e depois a pintura. O crucifixo permanece no centro.</p><div class=lugares26>'+partes.map((p,i)=>'<button data-lugar="'+i+'" aria-pressed="'+(i===foco)+'">'+mini(lista[i])+p+'</button>').join('')+'</div>':'')+
 '<section>'+nomes.map((n,i)=>'<button data-arte="'+i+'" aria-pressed="'+(i===lista[foco])+'">'+mini(i)+'<span>'+n+'</span></button>').join('')+'</section>'+
 '<footer><button data-sair>Cancelar</button><button data-usar '+(lista[0]<0?'disabled':'')+'>'+(altar?'Aplicar às sacras':'Usar no quadro')+'</button></footer>'
 }
 dlg.onclick=e=>{
 const b=e.target.closest('button');if(!b)return
 const d=b.dataset
 if('sair' in d)return dlg.close()
 if('lugar' in d){foco=+d.lugar;mostra();return}
 if('arte' in d){
 lista[foco]=+d.arte
 for(const q of dlg.querySelectorAll('[data-arte]'))q.setAttribute('aria-pressed',q===b)
 if(altar)dlg.querySelector('[data-lugar="'+foco+'"] i').outerHTML=mini(lista[foco])
 dlg.querySelector('[data-usar]').disabled=false
 return
 }
 if(!('usar' in d))return
 if(studio)mark11()
 if(altar)s.ch.sacras26=lista;else a.picture=codigo(lista[0])
 dlg.close()
 if(studio)draw11()
 else{save();rebuild();hud();note('Pinturas das sacras atualizadas.')}
 }
 mostra();dlg.showModal()
 }
 return {tela,indice,pequeno,pinta,abre,opcoes,codigo}
})()

