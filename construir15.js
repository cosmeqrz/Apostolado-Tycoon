// Modo construir: vista externa ou interna, peças em cartões e uma barra só para a peça escolhida.
Object.assign(categories11,{
 out:[['Casas','house','casa sala retiro estacionamento pergola oficina lojinha'],['Jardim','trees','jardim parque horta pomar arbusto fonte poco'],['Caminhos','route','trilha'],['Enfeites','lamp','poste luminaria assento cruz'],['Terrenos','map','']],
 in:[['Bancos','armchair','banco banco2 banco3'],['Imagens','image','santo imagem quadro'],['Velas e flores','flame','vela velario flor rosas'],['Móveis','archive','pulpito confessor genuflexorio armario ar'],['Tapetes','scroll','tapete passadeira']]})
const isBench15=a=>a.type.startsWith('banco')
function error11(){
 let t=studio
 // Trocando só o altar, a igreja já está no lugar: não há planta para conferir.
 if(t.soAltar)return ''
 if(t.mode==='structure')return measured11(()=>(s.blocks?bad12():conflict11())||(t.place?issue11(church()):''))
 let w=wrong15();return w?defs[w.a.type][0]+': '+w.e:''
}
// Confere as duas vistas. A peça encontrada pode ser mostrada ao jogador.
function wrong15(){
 // O que já estava assim na partida salva não impede o jogador de concluir.
 let now=room,was=new Map(studio.base.items.map(a=>[a.id,a])),same=a=>{let b=was.get(a.id);return b&&b.x===a.x&&b.z===a.z&&b.r===a.r}
 try{
 for(let view of [now,!now]){
 room=view
 let found=measured11(()=>{for(let a of s.items)if(inside(a)===view&&!same(a)){let e=issue11(a);if(e)return {a,e,view:view?'in':'out'}}})
 if(found)return found
 }
 }finally{room=now}
}
function limits15(){
 let t=studio,[w,d]=half()
 if(t.view==='out'&&(t.place||t.mode==='objects')){
 let list=[0,...s.land].map(i=>lots[i]);return [Math.min(...list.map(l=>l[0]))-2,Math.max(...list.map(l=>l[1]))+2,Math.min(...list.map(l=>l[2]))-2,Math.max(...list.map(l=>l[3]))+4,130]
 }
 if(t.view==='altar')return [-2,2,-2,2,28]
 let ext=wing11()?.D||0;return [-w-1,w+1,-d-ext-1,d+1,Math.max(w,d)*9+ext]
}
function zoom11(n){studio.span*=n;render11()}
function render11(){
 let t=studio;if(!t)return;folk16.visible=false;if(t.plan&&s.blocks){paint12();return}
 let r=$('#look11')?.getBoundingClientRect()
 if(!r||!r.width)return
 let [x,X,z,Z,far]=limits15()
 t.target.x=clamp(t.target.x,x,X);t.target.z=clamp(t.target.z,z,Z);t.span=clamp(t.span,3.1,far)
 // A área livre desconta a barra de cima e as peças embaixo.
 let [top,low]=livre38()||[t.mode==='objects'?64:0,t.mode==='objects'?($('#dock15m')?.offsetHeight||170):0],H=Math.max(140,r.height-top-low)
 let factor=Math.min(r.width,H*1.16)/t.span,ww=innerWidth/factor,hh=innerHeight/factor
 let L=-r.left/factor-r.width/(2*factor),U=(r.top+top+H/2)/factor
 Object.assign(cam,{left:L,right:L+ww,top:U,bottom:U-hh,near:.1})
 cam.position.setFromSphericalCoords(114,Math.PI/2-t.pitch,t.yaw).add(t.target)
 cam.lookAt(t.target);cam.updateProjectionMatrix();cam.updateMatrixWorld()
 gl.render(scene,cam)
}
function point11(e){
 let t=studio,a=selected11()
 if(!a)return
 let p=groundAt(e.x,e.y),snap=v=>Math.round(v/t.snap)*t.snap,[x,X,z,Z]=limits15()
 a.x=a.type==='quadro'?hanging12(p.x,p.z):clamp(snap(p.x+(t.drag?.offsetX||0)),x,X);a.z=clamp(snap(p.z+(t.drag?.offsetZ||0)),z,Z)
 if(parede31[a.type]&&room)encaixa31(a,p.x+(t.drag?.offsetX||0),p.z+(t.drag?.offsetZ||0))
 move11(a)
}
// Peça em lugar proibido volta para o ponto livre mais próximo ou para onde estava.
function settle15(a,old){
 let e=issue11(a)
 if(!e)return true
 let {x,z}=a
 if(a.type!=='capela'&&search11(a,x,z,.25,2.5)){sound15('place');return true}
 Object.assign(a,old);note(e);sound15('bad');return false
}
function pinch15(t){let [a,b]=t.fingers.values();return {d:Math.hypot(a.x-b.x,a.y-b.y),x:(a.x+b.x)/2,y:(a.y+b.y)/2}}
function grab11(e){
 let t=studio;if(!t||D.open)return
 let el=$('#look11');el.setPointerCapture(e.pointerId)
 t.fingers??=new Map();t.fingers.set(e.pointerId,{x:e.clientX,y:e.clientY})
 if(t.fingers.size===2){
 if(t.drag?.moved&&t.drag.mode==='move'){let a=selected11();settle15(a,t.drag.old);move11(a)}
 if(t.stroke){if(t.line&&t.stroke.n)lineEnd16();if(t.via)t.via.ativo=null;t.stroke=null;if(t.via)desenhaVia22()}
 t.drag=null;t.pinch=pinch15(t);return
 }
 if(t.fingers.size>2)return
 // Tocar em uma peça continua movendo a peça, mesmo com o pincel de caminhos na mão.
 // No toque, os dedos só movem e aproximam a vista; a posição muda pelos controles de baixo.
 const dedo=dedo38(e)
 if(!dedo&&e.button===0&&!e.shiftKey&&t.pincel){
 const on=hit(e.x,e.y);if(on?.id&&inside(on)===room&&!(e.pointerType==='mouse'&&!issue11(t.pincel.a))){larga20();ui11()}
 else{aponta20(e);t.drag={mode:'pincel',id:e.pointerId,x:e.x,y:e.y,moved:false};return}
 }
 if(e.button===0&&!e.shiftKey){
 if(t.line)return lineStart16(e)
 if(t.road)return roadStart12(e)
 }
 let objects=t.mode==='objects',free=!t.isolate&&(t.place||objects),a=objects&&!t.isolate?hit(e.x,e.y):t.place?church():null,church15=a&&!a.id&&objects
 if(church15)a=null
 let anchor=groundAt(e.x,e.y),mode=t.ver38||e.button===2||!free?'orbit':dedo?'pan':a&&!e.shiftKey&&e.button===0?'move':'pan'
 t.drag={mode,a,church:church15,x:e.x,y:e.y,id:e.pointerId,moved:false,offsetX:a?a.x-anchor.x:0,offsetZ:a?a.z-anchor.z:0,old:a&&{x:a.x,z:a.z,r:a.r}}
}
function drag11(e){
 let t=studio;if(!t)return
 if(t.fingers?.has(e.pointerId))t.fingers.set(e.pointerId,{x:e.clientX,y:e.clientY})
 if(t.pinch&&t.fingers.size>=2){
 let p=pinch15(t),q=t.pinch;if(p.d>8&&q.d>8)t.span*=q.d/p.d
 t.target.add(groundAt(q.x,q.y).sub(groundAt(p.x,p.y)));t.pinch=p;render11();return
 }
 if(t.stroke)return t.line?lineMove16(e):roadMove12(e)
 let d=t.drag
 if(!d&&t.pincel&&e.pointerType==='mouse')return aponta20(e)
 if(!d||e.pointerId!==d.id)return
 if(d.mode==='pincel')return aponta20(e)
 let dx=e.x-d.x,dy=e.y-d.y
 if(!d.moved&&Math.hypot(dx,dy)<6)return
 if(!d.moved){d.moved=true;if(d.mode==='move'){mark11();if(t.sel!==d.a.id){t.sel=d.a.id;ui11()}}}
 if(d.mode==='move')point11(e)
 else if(d.mode==='pan')t.target.add(groundAt(d.x,d.y).sub(groundAt(e.x,e.y)))
 else{t.yaw-=dx*.009;t.pitch=clamp(t.pitch+dy*.006,.075,1.569)}
 d.x=e.x;d.y=e.y;render11()
}
function release11(e){
 let t=studio;if(!t)return
 t.fingers?.delete(e.pointerId)
 if(t.pinch){if(!t.fingers.size)t.pinch=null;return}
 if(t.stroke)return t.line?lineEnd16():roadEnd12(e)
 let d=t.drag;t.drag=null
 if(!d)return
 if(d.mode==='pincel')return t.pincel&&finca20()
 if(d.moved){if(d.mode==='move'){if(t.mode==='objects'){if(settle15(d.a,d.old))sound15('place')}move11(d.a)}return}
 if(t.ver38||poe38())return
 if(t.mode==='structure'){
 if(t.place&&e.button===0){mark11();let old={x:church().x,z:church().z,r:church().r};t.drag={offsetX:0,offsetZ:0};point11(e);t.drag=null;if(issue11(church()))note(issue11(church()))}
 else if(t.tab==='passa'&&t.view==='in')toca28(e)
 else if(!t.place&&t.view==='in'&&hit(e.x,e.y)?.type==='altar')action11('tab','altar')
 return
 }
 if(t.isolate)return
 if(d.church)return note('Para mudar a igreja, abra a aba Igreja.')
 let next=d.a?d.a.id:null
 if(next===t.sel)return
 t.sel=next;if(next!=null)sound15('tick');highlight11();ui11();render11()
}

// Fileiras: só reorganiza os bancos que já existem.
function benchSlots15(){
 let keep=s.items,cx=s.blocks?axis12():0,[w,d]=half(),out=[]
 s.items=keep.filter(a=>!isBench15(a))
 try{measured11(()=>{
 if(casa20()){for(const [x,z] of fileiras20())if(!issue11({x,z,r:0,id:-1,type:'banco'}))out.push([x,z])}
 else for(let z=line11()+1.6;z<=d-1.2;z+=1.5)for(let x=2.13;x<=w*2;x+=2.8)for(let j of [-1,1])if(!issue11({x:cx+j*x,z,r:0,id:-1,type:'banco'}))out.push([cx+j*x,z])
 })}finally{s.items=keep}
 return out
}
function rows15(){
 let list=s.items.filter(isBench15),slots=benchSlots15()
 if(!slots.length)return note('Não há espaço livre na capela. Mova as outras peças primeiro.')
 mark11()
 list.forEach((a,i)=>{if(slots[i])Object.assign(a,{x:slots[i][0],z:slots[i][1],r:0})})
 let extra=list.slice(slots.length)
 for(let a of extra)unplace15(a)
 studio.sel=null;sound15('good');note(extra.length?'Cabem '+slots.length+' bancos. O restante foi para Guardados.':list.length+' bancos em fileiras.');draw11()
}
function addBench15(k){
 let slots=benchSlots15(),taken=s.items.filter(isBench15),free=slots.find(([x,z])=>!issue11({x,z,r:0,id:-1,type:k}))
 if(!free){
 if(taken.length>=slots.length)return note('A capela está cheia. Amplie a igreja para ter mais bancos.')
 return note('Toque em Organizar para abrir espaço para mais um banco.')
 }
 let from=selected11(),kept=s.stock[k]>0
 mark11();let b=add11(k,...free)
 if(!kept&&from?.type===k&&from.style){b.style=from.style;studio.cart.push([evolution11[k][2][b.style],55,b.id,'cor'+b.id])}
 sound15('place');studio.sel=b.id;draw11();return b
}
function unplace15(a){
 let t=studio
 s.items=s.items.filter(b=>a.id!==b.id)
 if(t.base.items.some(b=>b.id===a.id)||!t.cart.some(b=>b[2]===a.id&&b[0]===defs[a.type][0])){
 s.inventory??={};(s.inventory[a.type]??=[]).push({lv:a.lv||0,style:a.style||0,picture:a.picture});s.stock[a.type]=(s.stock[a.type]||0)+1
 t.cart=t.cart.filter(b=>b[2]!==a.id||b[0]!==defs[a.type][0])
 }else t.cart=t.cart.filter(b=>b[2]!==a.id)
}
const price15=k=>s.stock[k]>0?0:discount14(defs[k][3])
function add15(k){
 let t=studio,lock=bloqueado13(defs[k][6])
 if(lock)return note('Libera no nível '+(defs[k][6]+1)+' da igreja. Amplie a construção.')
 if(k==='estacionamento'&&!unlocked(3))return note('Libera no nível 3 do padre.')
 if(trava25(k)||segundo25(k))return note(trava25(k)?'Libera com: '+trava25(k)+'.':segundo25(k))
 if(!canPay(total11()+price15(k)))return note('Faltam '+cash(total11()+price15(k)-s.funds)+' para esta peça.')
 if(isBench15({type:k}))return addBench15(k)
 let from=selected11(),dup=from&&from.type===k,kept=s.stock[k]>0,X=Math.round(t.target.x),Z=Math.round(t.target.z)
 if(dup){let [dx,dz]=coords(k==='quadro'||room?0:defs[k][1]+.5,k==='quadro'||room?defs[k][2]+.6:0,from.r);X=from.x+dx;Z=from.z+dz}
 mark11();let b=add11(k,X,Z)
 if(dup){b.r=from.r;if(!kept&&arte18.acabamentos[k]&&from.style&&!b.style){b.style=from.style;t.cart.push([evolution11[k][2][b.style],55,b.id,'cor'+b.id])}if(k==='quadro'&&!b.picture){b.picture=from.picture;b.style=from.style||0}}
 let found=search11(b,X,Z,.5,room?12:18)
 if(!found&&!room)for(let i of [0,...s.land]){let [l,r,u,v]=lots[i];if(search11(b,(l+r)/2,(u+v)/2,.5,18)){found=true;break}}
 if(!found){undo11(false);t.future=[];sound15('bad');return note(room?'Não há espaço livre aqui dentro.':'Não há espaço livre. Compre um terreno vizinho.')}
 t.sel=b.id;sound15('place')
 draw11()
 // A câmera só se move quando a peça nova ficaria fora da vista.
 let p=new V(b.x,.5,b.z).project(cam);if(Math.abs(p.x)>.8||p.y>.7||p.y<-.35){t.target.set(b.x,t.target.y,b.z);render11()}
 note(defs[k][0]+' no lugar. Arraste para mover.')
}
function back15m(){
 let t=studio
 if(t.isolate){t.isolate=false;t.sel=null;return draw11(true)}
 if(t.pincel){larga20();ui11();return render11()}
 if(t.sel!=null){t.sel=null;t.line=null;highlight11();ui11();return render11()}
 if(t.line){t.line=null;return ui11()}
 if(t.road)return roadAction12('exit')
 if(!t.cart.length&&!t.hist.length)return leave11()
 sheet15('v15-small','Sair da construção?',btn(icon('check')+'Salvar e sair'+(total11()?' • '+cash(total11()):''),()=>{D.close();finish15(()=>{})},'gold')+btn(icon('trash-2')+'Descartar mudanças',()=>{D.close();leave11()},'')+btn('Continuar construindo',()=>D.close(),''))
}
function finish15(then){
 let t=studio,w=wrong15()
 if(w){t.view=w.view;t.sel=w.a.id;draw11(true);t.target.set(w.a.x,t.target.y,w.a.z);render11();return note(defs[w.a.type][0]+': '+w.e)}
 let c=total11()
 if(!canPay(c))return note('Faltam '+cash(c-s.funds)+' para aplicar.')
 let changed=t.hist.length||t.cart.length
 if(!then){if(!changed)return note('Nada para aplicar ainda.');larga20();aplica20(c);ui11();return render11()}
 if(!changed)leave11()
 else{spend(c);leave11(true);sound15('level');note(c?'Obra pronta • '+(livre13()?'sem débito':'−'+cash(c)):'Mudanças salvas.')}
 then?.()
}
function act15(cmd,k,v){
 let t=studio,a=selected11()
 if(t.pincel){
 if(cmd==='rot'){const p=t.pincel.a;if(!fixo31(p.type)){p.r=(p.r+1)%4;segue20();render11();sound15('tick')}return true}
 if(cmd==='parar20'){larga20();ui11();render11();return true}
 if(!['exit','add','zoom','turn','home','sky','undo','redo'].includes(cmd)){larga20();render11()}
 }
 switch(cmd){
 case 'exit':back15m();return true
 case 'view':if(t.view===k&&!t.isolate)return true;Object.assign(t,{view:k,cat:0,sel:null,line:null,isolate:false,road:false,grid:false});draw11(true);return true
 case 'add':if(['via','trilha'].includes(k)){roads12();return true}pincel20(k);return true
 case 'cat':if(t.view==='out'&&+k===2){roads12();return true}t.line=null;return false
 case 'line16':if(!a)return true;t.line={type:a.type,lv:a.lv||0,style:a.style||0,r:a.r};t.sel=null;highlight11();ui11();render11();return true
 case 'endline':t.line=null;ui11();return true
 case 'rows':rows15();return true
 case 'bench':{
 let list=s.items.filter(isBench15)
 if(+k>0){let last=list.at(-1)?.type||'banco';if(add15(last)){t.sel=null;highlight11();ui11();render11()}}
 else if(list.length<2)note('Mantenha ao menos um banco.')
 else{mark11();unplace15(list.sort((p,q)=>p.z-q.z||Math.abs(p.x)-Math.abs(q.x)).at(-1));t.sel=null;sound15('tick');draw11()}
 return true}
 case 'none':t.sel=null;t.line=null;t.isolate=false;draw11();return true
 case 'store':if(!a||a.type==='altar')return true
 if(isBench15(a)&&s.items.filter(isBench15).length<2){note('Mantenha ao menos um banco.');return true}
 mark11();unplace15(a);t.sel=null;if(t.isolate){t.isolate=false;aim11()}sound15('tick');note(defs[a.type][0]+(s.stock[a.type]?' foi para Guardados.':' retirado.'));draw11();return true
 case 'rot':{
 if(!a||fixo31(a.type))return true
 let old={x:a.x,z:a.z,r:a.r};mark11();a.r=(a.r+1)%4;if(!settle15(a,old)){t.hist.pop()}else sound15('tick');move11(a);return true}
 case 'shift':{
 if(!a)return true
 let old={x:a.x,z:a.z,r:a.r};mark11();a.x+=+k*t.snap;a.z+=+v*t.snap;if(parede31[a.type]&&room)encaixa31(a,a.x,a.z);if(issue11(a)){Object.assign(a,old);t.hist.pop();note('Não há espaço nessa direção.')}move11(a);return true}
 case 'sky':t.sky=hourNow15()>=18||hourNow15()<6?11:20;draw11();return true
 case 'church':{
 let go=()=>k==='altar'?altarMenu():open11(k)
 if(!t.cart.length&&!t.hist.length){leave11();go();return true}
 sheet15('v15-small','Salvar antes de mudar a igreja?',btn(icon('check')+'Salvar e continuar'+(total11()?' • '+cash(total11()):''),()=>{D.close();finish15(go)},'gold')+btn('Descartar e continuar',()=>{D.close();leave11();go()},'')+btn('Voltar',()=>D.close(),''));return true}
 case 'buy':finish15();return true
 }
 return false
}

// Miniaturas reais das peças, desenhadas uma vez cada.
const minis15=new Map()
let mini15=null
function thumb11(k){
 let id=k+(room?taste().wood||0:'')
 if(minis15.has(id))return minis15.get(id)
 let keep={root,seed,objs,need:gl.shadowMap.needsUpdate,clear:gl.getClearColor(new T.Color()).getHex()},url=''
 if(!mini15){mini15=new T.Scene();let l=new T.DirectionalLight(0xfff1d3,2.3);l.position.set(-3,6,5);mini15.add(l,new T.HemisphereLight(0xffffff,0xffe1bb,1.7))}
 root=new T.Group();mini15.add(root);objs=[]
 try{
 start();furniture(k,{type:k,x:0,z:0,r:0,lv:0,style:0});bake()
 let box=new T.Box3(),m=new T.Matrix4(),b=new T.Box3()
 root.updateMatrixWorld(true)
 root.traverse(o=>{if(!o.isInstancedMesh)return;o.geometry.computeBoundingBox();for(let i=0;i<o.count;i++){o.getMatrixAt(i,m);box.union(b.copy(o.geometry.boundingBox).applyMatrix4(m))}})
 let mid=box.getCenter(new V()),size=box.getSize(new V()),r=Math.max(size.y*1.05,Math.hypot(size.x,size.z)*.92)*.56,low=Math.min(innerWidth,innerHeight),vw=r*innerWidth/low,vh=r*innerHeight/low,view=new T.OrthographicCamera(-vw,vw,vh,-vh,.1,200)
 view.position.copy(mid).add(new V(-22,19,34));view.lookAt(mid);view.updateMatrixWorld()
 gl.setClearColor(0xf3ead6);gl.render(mini15,view)
 let c=document.createElement('canvas');c.width=c.height=132;let W=gl.domElement.width,H=gl.domElement.height,side=Math.min(W,H)
 c.getContext('2d').drawImage(gl.domElement,(W-side)/2,(H-side)/2,side,side,0,0,132,132);url=c.toDataURL('image/jpeg',.82)
 }catch(e){console.warn('Miniatura',k,e)}
 discard(root);root=keep.root;seed=keep.seed;objs=keep.objs;gl.setClearColor(keep.clear);gl.shadowMap.needsUpdate=keep.need
 minis15.set(id,url);return url
}
function dockUi15(){
 let t=studio,a=selected11(),price=total11(),night=hourNow15()>=18||hourNow15()<6
 if(!$('#look11')){
 t.doc.className='build15'
 t.doc.innerHTML='<div id=look11></div><div id=top15m></div><div id=side15m></div><div id=dock15m></div>'
 let el=$('#look11');el.oncontextmenu=e=>e.preventDefault();el.onpointerdown=grab11;el.onpointermove=drag11;el.onpointerup=release11
 el.onpointercancel=e=>{t.fingers?.delete(e.pointerId);t.pinch=null;let d=t.drag;t.drag=null;if(d?.moved&&d.mode==='move'){Object.assign(d.a,d.old);move11(d.a)}if(t.stroke){t.stroke=null;if(t.via)t.via.ativo=null;draw11()}}
 el.onwheel=e=>{e.preventDefault();zoom11(Math.exp(e.deltaY*.001))}
 }
 $('#top15m').innerHTML=b11(icon(t.sel!=null||t.pincel||t.line||t.road?'chevron-left':'x')+'<span>'+(t.sel!=null||t.pincel||t.line||t.road?'Voltar':'Sair')+'</span>','exit','','','pill15')+'<div class=seg15>'+[['out','trees','Fora'],['in','church','Dentro']].map(([k,ic,n])=>b11(icon(ic)+n,'view',k,'',t.view===k?'on':'')).join('')+'</div><div class=grp15>'+b11(icon('undo-2'),'undo','','','',!t.hist.length&&!temRasc22(),'Desfazer')+b11(icon('redo-2'),'redo','','','',!t.future.length,'Refazer')+b11(icon('eye'),'ver38','','','',false,'Ver tudo sem os menus')+'</div><button type=button data-do=buy class="done15m">'+icon('check')+'<span>Aplicar</span>'+(price?'<b>'+cash(price)+'</b>':'')+'</button>'
 $('#side15m').innerHTML=b11(icon('plus'),'zoom',.8,'','',false,'Aproximar')+b11(icon('minus'),'zoom',1.25,'','',false,'Afastar')+b11(icon('rotate-cw'),'turn',1,'','',false,'Girar a vista')+b11(icon('focus'),'home','','','',false,'Centralizar')
 let dock=$('#dock15m'),old=dock.querySelector('.cards15'),scroll=old&&dock.dataset.view===t.view+t.cat?old.scrollLeft:0,html=''
 if(t.line)html=lineDock16()
 else if(a)html=pieceDock15(a)
 else if(t.road)html=catTabs16()+roadDock15()
 else html=(t.pincel?pincelDock20():'')+catalogDock15()
 dock.innerHTML=html;dock.dataset.view=t.view+t.cat;let cards=dock.querySelector('.cards15');if(cards){
 cards.scrollLeft=scroll
 if(cards.scrollWidth>cards.clientWidth+2){
 const tray=document.createElement('div')
 tray.className='galeria18';cards.replaceWith(tray)
 function seta(j){
 let b=document.createElement('button')
 b.type='button';b.className='seta18';b.textContent=j<0?'‹':'›'
 b.setAttribute('aria-label',j<0?'Peças anteriores':'Mais peças')
 b.onclick=e=>{e.stopPropagation();cards.scrollBy({left:j*cards.clientWidth*.86,behavior:'smooth'})}
 return b
 }
 const prev=seta(-1),next=seta(1)
 tray.append(prev,cards,next)
 cards.onscroll=()=>{prev.disabled=cards.scrollLeft<=1;next.disabled=cards.scrollLeft+cards.clientWidth>=cards.scrollWidth-2}
 cards.onwheel=e=>{if(!e.ctrlKey&&Math.abs(e.deltaY)>Math.abs(e.deltaX)){e.preventDefault();cards.scrollLeft+=e.deltaY*(e.deltaMode?24:1)}}
 cards.scrollLeft=scroll;cards.onscroll()
 }
 }
 icons()
}
const stored16=()=>Object.keys(s.stock).filter(k=>defs[k]&&s.stock[k]>0&&!!defs[k][5]===(studio.view==='in'))
function catalogDock15(){
 let t=studio,cats=categories11[t.view],store=stored16()
 if(t.cat===9&&!store.length)t.cat=0
 let html=catTabs16()+'<div class=cards15>'
 let item=k=>{
 let [name,,,,,,l]=defs[k],lock=bloqueado13(l)||k==='estacionamento'&&!unlocked(3)||!!trava25(k),own=s.stock[k]>0,p=price15(k),src=k==='via'?'':thumb11(k)
 return b11((src?'<img alt="" src="'+src+'">':'<i>'+icon('route')+'</i>')+'<b>'+(k==='via'?'Desenhar caminho':name.split(' • ')[0])+'</b><small>'+info16(desc16[k])+'</small><em>'+(lock?icon('lock')+(trava25(k)||'Nível '+((l||2)+1)):own?icon('package')+s.stock[k]+' guardado':k==='via'?'desde 4 D':cash(p))+'</em>','add',k,'','card15'+(lock?' locked':own?' own':!canPay(total11()+p)?' poor':'')+(t.pincel?.a.type===k?' ativo20':''))
 }
 if(t.cat===9)html+=store.map(item).join('')
 else if(t.cat===8)html+=cartas31()
 else if(!cats[t.cat][2])html+=lots.slice(1).map(([l,r,u,v,n,c],i)=>{let own=s.land.includes(i+1);return b11('<i>'+icon(own?'check':'map')+'</i><b>'+n+'</b><small>'+(own?'Você já pode construir aqui.':'Compre para ter mais espaço.')+'</small><em>'+(own?'Seu terreno':(r-l)*(v-u)+' m² • '+cash(discount14(c)))+'</em>',own?'seen':'land',i+1,'','card15'+(own?' own':!canPay(total11()+c)?' poor':''))}).join('')
 else{
 if(t.view==='in'&&t.cat===0){let n=s.items.filter(isBench15).length;html+='<div class=bench15><div>'+b11(icon('minus'),'bench',-1,'','',false,'Tirar um banco')+'<b>'+n+'<small>bancos</small></b>'+b11(icon('plus'),'bench',1,'','',false,'Pôr um banco')+'</div>'+b11(icon('grid-3x3')+'Organizar fileiras','rows','','','')+'</div>'}
 html+=cats[t.cat][2].split(' ').filter(k=>defs[k]).map(item).join('')
 }
 return html+'</div>'
}
function pieceDock15(a){
 let e=evolution11[a.type],l=a.lv||0,t=studio,fixed=a.type==='altar',bad=issue11(a),act=(ic,n,cmd,k='',cls='')=>b11(icon(ic)+'<span>'+n+'</span>',cmd,k,'',cls)
 return '<div class=piece15><div class=ttl15><div><b>'+(e?e[0][l]:defs[a.type][0].split(' • ')[0])+'</b><small class="'+(bad?'bad':'')+'">'+(bad||info16(e?.[0]&&level16[a.type]?.[l]||desc16[a.type]))+'</small>'+(!bad&&use11(a)?'<small class=use16>'+use11(a)+'</small>':'')+'</div>'+b11(icon('check')+'Pronto','none','','','ok15')+'</div><div class=ops15>'+
 (fixed?(altarSimples18()?act('image','Pinturas das sacras','sacras26'):'')+act('cross','Mudar o altar','church','altar'):(toque31?act('move','Mover','mover38','','up'):'')+(fixo31(a.type)?'':act('rotate-cw','Girar','rot'))+(a.type==='quadro'?'':act('pen-line','Pôr em fila','line16'))+act('copy','Repetir','add',a.type)+(e&&l+1<e[0].length?act(duracao22[a.type]&&trava22(a)?'lock':'sparkles',e[0][l+1]+' • '+(duracao22[a.type]&&trava22(a)||cash(discount14(e[1][l+1]))),'level','','up'):'')+act('scan',t.isolate?'Ver tudo':'De perto','focus')+act('package','Retirar','store','','del'))+
 '</div>'+(e?'<div class=tones15>'+e[2].map((n,i)=>b11(n+(i===(a.style||0)?'':'<em>55 D</em>'),'style',i,'',i===(a.style||0)?'on':'')).join('')+'</div>':'')+(a.type==='quadro'?'<div class=frame15m>'+frameControls14(a)+'</div>':'')+'</div>'
}
function roadDock15(){
 let t=studio,m=t.material12
 return '<div class="piece15 road16"><div class=ttl15><div><b>Desenhar caminho</b><small class=hint11>'+(t.erase?'Passe sobre o caminho para apagar.':info16(laneInfo16[m]))+'</small></div></div><div class="tones15 lanes16">'+laneOrder16.map(i=>b11('<i style="background:'+laneColor16[i]+'"></i>'+lanes12[i]+'<em>'+cash(lanePrice16[i])+'</em>','pave',i,'',!t.erase&&i===m?'on':'')).join('')+b11(icon('eraser')+'Apagar','erase','','',t.erase?'on':'')+'</div><div class=tones15>'+[1,2,3,4].map(w=>b11(w+' m','width12',w,'',t.width12===w?'on':'')).join('')+'</div></div>'
}

// Peças em fila: a mesma peça é repetida ao longo do traço.
const lineGap16={poste:5,luminaria:4,pomar:3.6,cruz:4}
function lineDock16(){
 let l=studio.line
 return '<div class=piece15><div class=ttl15><div><b>'+defs[l.type][0].split(' • ')[0]+' em fila</b><small class=hint11>Arraste pelo chão para repetir a peça.</small></div>'+b11(icon('check')+'Pronto','endline','','','ok15')+'</div></div>'
}
function lineStart16(e){
 $('#look11').setPointerCapture(e.pointerId)
 let p=groundAt(e.x,e.y);studio.stroke={last:null,x:p.x,z:p.z,n:0,full:false};lineMove16(e)
}
function lineMove16(e){
 let t=studio,h=t.stroke,l=t.line,p=groundAt(e.x,e.y),snap=v=>Math.round(v*4)/4
 for(let guard=0;guard<60;guard++){
 let from=h.last||[h.x,h.z],dx=p.x-from[0],dz=p.z-from[1],far=Math.hypot(dx,dz),r=l.r
 // Cercas e canteiros acompanham o sentido do traço.
 if(['arbusto','jardim'].includes(l.type)&&far>.3)r=Math.abs(dx)>=Math.abs(dz)?0:1
 let [w,d]=size({type:l.type,r}),ux=far?dx/far:1,uz=far?dz/far:0
 let gap=lineGap16[l.type]||(l.type==='arbusto'?0:room?.12:.4)+Math.min(ux?w/Math.abs(ux):99,uz?d/Math.abs(uz):99)
 if(h.last&&far<gap)return
 if(!h.last&&h.tried&&far<.5)return
 let x=h.last?from[0]+ux*gap:p.x,z=h.last?from[1]+uz*gap:p.z
 if(['arbusto','jardim'].includes(l.type)&&h.last)r?x=from[0]:z=from[1]
 h.tried=true
 let a={type:l.type,x:snap(x),z:snap(z),r,id:-1},e11=issue11(a)
 if(e11){h.why=e11;if(!h.last){h.x=p.x;h.z=p.z;return}h.last=[x,z];continue}
 if(!canPay(total11()+price15(l.type))){if(!h.full)note('O dinheiro acabou.');h.full=true;return}
 if(!h.n)mark11()
 let kept=s.stock[l.type]>0,b=add11(l.type,a.x,a.z);b.r=r;h.n++;h.last=[x,z]
 if(l.style&&!kept){b.style=l.style;t.cart.push([evolution11[l.type][2][l.style],55,b.id,'cor'+b.id])}
 start();furniture(b.type,b);bake(b.x,b.z,b.r,b).position.y=lift11(b);gl.shadowMap.needsUpdate=true;render11()
 let hint=$('#atelier .hint11');if(hint)hint.textContent=h.n+(h.n===1?' peça':' peças')+' • '+cash(total11())
 if(h.n>80)return
 }
}
function lineEnd16(){
 let t=studio,h=t.stroke;t.stroke=null
 if(!h.n)note(h.why||'Arraste pelo chão para repetir a peça.');else sound15('place')
 draw11()
}
