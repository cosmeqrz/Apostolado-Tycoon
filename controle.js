// Um toque dado enquanto o jogo ainda está abrindo não faz nada.
const cenaP48=()=>{try{return cena36()}catch(e){return true}}
const game=$('#view'),ray=new T.Raycaster(),keys=new Set(),fingers=new Map()

let entered=false,drag=false,down,lastDist,moved=false,goal=null,prev=0,frame=0,walkTime=0,marker

function clamp(n,l,r){return Math.max(l,Math.min(r,n))}

function position(x,z){let [w,h]=half();panX=clamp(x,room?-w:-38,room?w:38);panZ=clamp(z,room?-h:-33,room?h:19);dirty=true}

function home(){if(yard()){panX=0;panZ=-.5;span=base43z()*lente43('quintal').k;dirty=true;return}let a=church();panX=room?0:a.x;panZ=room?-1:a.z+2;span=base43z()*lente43(lugar43()).k;dirty=true}

function lens(f){const [a,b]=limite43();span=clamp(span*f,a,b);if(!conv43)lente43(lugar43()).k=span/base43z();dirty=true}

function camera(){if(cinema||studio)return;if(cam.zoom!==1&&!cenaP48())solta36();cam.near=.1;

 let ratio=innerWidth/innerHeight,w=span*Math.min(1,ratio*1.32),h=w/ratio

 Object.assign(cam,{left:-w/2,right:w/2,top:h/2,bottom:-h/2})

 cam.position.set(panX-(room?54:79),room?112:86,panZ+105);cam.lookAt(panX,0,panZ);cam.updateProjectionMatrix();cam.updateMatrixWorld()

 for(let el of document.querySelectorAll('.tag')){

 let p=new V(...el.dataset.p.split(',').map(Number)).project(cam);let x=(p.x+1)*innerWidth/2,y=(1-p.y)*innerHeight/2

 el.style.left=x+'px';el.style.top=y+'px';el.hidden=y<123||y>innerHeight-100||x<38||x>innerWidth-38||!panel.hidden&&x>innerWidth-420

 }

}

function groundAt(x,y){let p=new V(2*x/innerWidth-1,1-2*y/innerHeight,0).unproject(cam),d=cam.getWorldDirection(new V());return p.addScaledVector(d,-p.y/d.y)}

function hit(x,y){

 ray.setFromCamera({x:2*x/innerWidth-1,y:1-2*y/innerHeight},cam)

 let o=ray.intersectObjects(objs,true).find(a=>a.object.isInstancedMesh);return o?.object.parent.userData.item

}

function blocked(x,z){if(yard())return Math.abs(x)>8.6||Math.abs(z)>8.5||z<-.22&&x>4.65||z< -2.67&&Math.abs(x)<2.86||z< -1.47&&Math.abs(x)>2.25&&Math.abs(x)<3.04||[1.45,3.35,5.25].some(a=>Math.abs(a-z)<.64&&Math.abs(Math.abs(x)-2.18)<1.64);

 let [w,h]=half()

 if(room?!inside11(x,z):(Math.abs(x)>42||z>22||z< -35))return true

 if(room&&(!s.blocks||Math.abs(x-(get12("pres").x+get12("pres").w/2))<=get12("pres").w/2)&&taste().rail&&Math.abs(z-line11()-.28)<.43&&Math.abs(x)>.73)return true
 if(!room){

 for(let [i,edge] of [[1,-19],[2,19]])if(!s.land.includes(i)&&Math.abs(x-edge)<.23&&Math.abs(z)<14)return true

 if(Math.abs(z-14)<.22&&Math.abs(x)>1.76&&Math.abs(x)<40)return true

 if(!s.land.includes(3)&&Math.abs(z+14)<.23&&Math.abs(x)<19)return true

 }

 if(room&&s.blocks&&blockedWall12(x,z))return true
 if(!room&&grade17(x,z))return true
 if(room&&!s.blocks&&taste().columns&&Math.abs(Math.abs(x)-(w-1.32))<.43&&columns11().some(v=>Math.abs(z-v)<.43))return true
 if(room&&wing11()&&z< -h-wing11().D+1.2)return true
 return solids?solids.some(a=>blocked11(a,x,z)):s.items.some(a=>inside(a)===room&&blocked11(a,x,z))
}
// Durante uma busca de caminho os obstáculos não mudam e são medidos uma única vez.
let solids=null
// Se uma obra ou uma peça cobriu o lugar onde o padre estava, ele passa para o ponto livre mais próximo.
function livre48(){
 if(yard()||!blocked(ac,az)||!blocked(Math.round(ac*2)/2,Math.round(az*2)/2))return
 const [px,pz]=room?spawn12():door(),vai=(x,z)=>{if(blocked(x,z))return false;ac=x;az=z;dest=[];return true}
 if(Math.hypot(px-ac,pz-az)<7&&vai(px,pz))return
 for(let r=.5;r<14;r+=.5)for(let k=0;k<16;k++)if(vai(Math.round((ac+Math.cos(k*Math.PI/8)*r)*2)/2,Math.round((az+Math.sin(k*Math.PI/8)*r)*2)/2))return
}
function walk(x,z,after=null){
 livre48()
 solids=s.items.filter(a=>inside(a)===room&&!passable11.includes(a.type))
 try{measured11(()=>findPath(x,z,after))}finally{solids=null}
}
function findPath(x,z,after){

 if(!room&&!yard()&&preferRoad12(x,z,after))return
 let q=[[Math.round(ac*2),Math.round(az*2),null]],seen=new Set(),best=1e6,target

 for(let i=0;i<q.length&&i<28000;i++){

 let n=q[i],[u,v]=n,d=Math.hypot(u/2-x,v/2-z)

 if(d<best){target=n;best=d}if(d<.38)break

 for(let [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){let k=(u+a)*1000+v+b;if(seen.has(k))continue;seen.add(k);if(!blocked((u+a)/2,(v+b)/2))q.push([u+a,v+b,n])}

 }

 dest=[];for(let n=target;n;n=n[2])dest.push([n[0]/2,n[1]/2])

 goal=best<1.1?after:null;if(after&&!goal)note('A passagem está bloqueada. Mova os objetos perto da porta.')

 dirty=true

}

function transition(){

 D.close();panel.hidden=true;room=!room;tool=false;dest=[];goal=null;[ac,az]=room?spawn12():door()

 if(room){s.seen=true;s.story=1;save()}

 home();rebuild();hud()

}

function enter(){if(chapter())return chapterDoor();if(room)return transition();walk(...door(),transition)}

function movePriest(dx,dz){

 if(!blocked(ac+dx,az))ac+=dx;if(!blocked(ac,az+dz))az+=dz

 char.rotation.y=Math.atan2(dx,dz);dirty=true

}

function animate(t){

 requestAnimationFrame(animate);let dt=Math.min(.075,(t-prev)*.001);prev=t

 if(crowdTick16(t))dirty=true;if(studio)return;let walking=false

 if(!workshopActive&&!D.open&&!edit&&!tool&&!document.body.classList.contains('hudless')){

 let k=(a,b)=>+(keys.has(a)||keys.has(b)),u=k('KeyD','ArrowRight')-k('KeyA','ArrowLeft'),v=k('KeyS','ArrowDown')-k('KeyW','ArrowUp'),speed=dt*(room?4:8)

 if(u||v){goal=null;dest=[];let angle=room?.475:.645,dx=u*Math.cos(angle)-v*Math.sin(angle),dz=u*Math.sin(angle)+v*Math.cos(angle),n=Math.hypot(dx,dz);movePriest(dx*speed/n,dz*speed/n);walking=true;if(Math.hypot(ac-panX,az-panZ)>span*.21)position(ac,az)}

 else if(dest.length){

 let [x,z]=dest.at(-1),dx=x-ac,dz=z-az,n=Math.hypot(dx,dz)

 if(n<=speed){ac=x;az=z;dest.pop()}else{ac+=dx*speed/n;az+=dz*speed/n}

 char.rotation.y=Math.atan2(dx,dz);walking=true;dirty=true

 if(!dest.length&&goal){let cb=goal;goal=null;cb()}

 }}

 if(cinema||studio)return
 if(!dirty&&!walking&&!char.userData.wasMoving)return

 walkTime+=Math.hypot(ac-char.position.x,az-char.position.z)*5.1;char.position.set(ac,floor9(ac,az),az);char.userData.walk8(walking);char.userData.wasMoving=walking

 camera();gl.render(scene,cam);dirty=false

}

function resize(){if(resize.w===innerWidth&&resize.h===innerHeight)return;resize.w=innerWidth;resize.h=innerHeight;gl.setSize(innerWidth,innerHeight);dirty=true;if(!cinema&&!studio&&root){camera();gl.render(scene,cam)}}

function manage(){

 if(!s.own)return offer()

 D.close();panel.hidden=true;tool=!tool;dest=[];goal=null;hud();if(tool)catalog()

}

function catalog(){

 if(!s.own)return offer()

 D.close();tool=true;dest=[];goal=null;hud()

 let list=Object.keys(defs).filter(type=>inside({type})===room&&!['altar','capela'].includes(type))

 panel.innerHTML='<div class=row><h3>'+(room?'Mobiliar a capela':'Construir na chácara')+'</h3>'+xbtn(()=>{panel.hidden=true;dirty=true})+'</div><div class=stack><p class=muted>Escolha uma peça ou toque em uma existente para mover. Arraste a peça, gire e confirme.</p>'+btn(room?'Ampliar a capela':'Comprar terrenos vizinhos',room?upgrade:landMenu,'gold')+'<div class=grid>'+list.map(t=>{let [name,w,d,c,i,,l]=defs[t],lock=bloqueado13(l)?l:0

 return btn(icon(lock?'lock':i)+name+'<small>'+(lock?levels[l]:s.stock[t]?'Guardado • '+s.stock[t]:cash(c))+'</small>',()=>lock?upgrade():begin({type:t,x:panX,z:panZ,r:0,id:-1}),'card')}).join('')+'</div></div>'

 panel.hidden=false;icons();dirty=true

}

function begin(a){

 if(!s.own)return offer()

 if(a.type==='estacionamento'&&!unlocked(3))return modal('Estacionamento',card('Nível 3','Atinja 360 de zelo para liberar as quatro vagas.'))
 if(a.id<0&&!s.stock[a.type]&&!canPay(defs[a.type][3]))return modal('Caixa insuficiente',card(defs[a.type][0],cash(defs[a.type][3])+' • saldo '+cash(s.funds))+btn('Arrecadar fundos',funds))

 D.close();panel.hidden=true;tool=true;edit={...a};dest=[];goal=null

 if(edit.type==='coro'){edit.x=0;edit.z=half()[1]-1.6}

 start();furniture(a.type);ghost=bake();ghost.traverse(m=>{m.castShadow=false;if(m.isInstancedMesh)m.material=preview})

 let old=objs.find(g=>g.userData.item.id===a.id);if(old)old.visible=false

 marker=new T.Mesh(new T.BoxGeometry(1,.045,1),new T.MeshBasicMaterial({transparent:true,opacity:.58,depthWrite:false}));root.add(marker);updateEdit();hud()

}

const preview=new T.MeshLambertMaterial({transparent:true,opacity:.85})

function updateEdit(p){

 if(p){edit.x=Math.round(p.x*10)/10;edit.z=Math.round(p.z*10)/10}

 ghost.position.set(edit.x,.12,edit.z);ghost.rotation.y=edit.r*Math.PI/2

 let [w,d]=size(edit);marker.position.set(edit.x,.11,edit.z);marker.scale.set(w,1,d)

 let ok=valid(edit);marker.material.color.set(ok?0x40ca71:0xf22a19);preview.color.set(ok?0xc9ffce:0xff7575)

 let el=$('#valid');if(el)el.textContent=ok?'Posição livre':edit.type==='coro'?'Junto à entrada':'Sem espaço'

 dirty=true

}

function repeatBench(){

 if(!valid(edit))return note('Escolha uma posição livre.')

 let a={...edit};endEdit(1)

 let [x,z]=coords(0,1.5,a.r)

 let next={...a,id:-1,x:a.x+x,z:a.z+z}

 if(!valid(next)){next.x=-a.x;next.z=a.z}

 begin(next)

}

function endEdit(mode){

 if(!edit)return
 if(mode===2&&edit.type==='banco'&&capacity()<=5)return note('Mantenha ao menos um banco.')

 if(mode===1&&!valid(edit))return note('Área ocupada ou fora dos limites. Escolha outra posição.')

 let a=edit,c=defs[a.type][3]

 if(mode===1){

 if(a.id<0){if(s.stock[a.type])s.stock[a.type]--;else spend(c);a.id=s.serial++;s.items.push(a)}

 else Object.assign(s.items.find(b=>b.id===a.id),a)

 }else if(mode===2){s.items=s.items.filter(i=>i.id!==a.id);s.stock[a.type]=(s.stock[a.type]||0)+1}

 edit=null;marker.geometry.dispose();marker.material.dispose();rebuild()

 if(blocked(ac,az))[ac,az]=room?spawn12():door()

 done(mode===1?'Posição salva.':mode===2?'Peça guardada.':'')

}

function tap(x,y){if(chapter()&&yard()){let p=groundAt(x,y);if(p.z< -1.5&&Math.abs(p.x)<3.1)return services();return walk(p.x,p.z)}

 let p=groundAt(x,y)

 if(edit){updateEdit(p);return}

 let who=!tool&&pick16(x,y);if(who)return greet16(who)
 let a=hit(x,y)

 if(a){

 if(tool)return begin(a)

 if(['via','pedras','trilha'].includes(a.type))return walk(a.x,a.z)
 if(a.type==='capela')return enter()

 if(a.type==='altar')return altarMenu()

 if(a.type==='confessor')return services()

 // Mudar de lugar é só em Construir. No mapa, o toque leva o padre até a peça; casa, sala e retiro abrem as atividades.
 return walk(a.x,a.z,['casa','sala','retiro'].includes(a.type)&&!yard()?()=>inspect(a):null)}

 if(!room){let i=lotAt(p.x,p.z);if(i>0&&!s.land.includes(i))return landMenu(i)}

 if(tool)return catalog()

 walk(p.x,p.z)

}

function pinch(){let [a,b]=fingers.values();return Math.hypot(a.x-b.x,a.y-b.y)}

game.onpointerdown=e=>{game.setPointerCapture(e.pointerId);if(e.isPrimary)fingers.clear();fingers.set(e.pointerId,e);if(cenaP48()){drag=true;return}down=e;drag=fingers.size>1;if(drag)lastDist=pinch();moved=edit&&!drag&&Math.hypot(groundAt(e.x,e.y).x-edit.x,groundAt(e.x,e.y).z-edit.z)<Math.max(2,...size(edit))}

game.onpointermove=e=>{

 let old=fingers.get(e.pointerId);if(!old)return

 fingers.set(e.pointerId,e)

 if(cenaP48())return gesto36(e,old)

 if(fingers.size===2)return pinca36(e,old)

 if(Math.hypot(e.x-down.x,e.y-down.y)>4)drag=true

 if(drag){if(edit&&moved)return updateEdit(groundAt(e.x,e.y))

 let delta=groundAt(old.x,old.y).sub(groundAt(e.x,e.y));position(panX+delta.x,panZ+delta.z)}

}

game.onpointerup=e=>{fingers.delete(e.pointerId);if(!drag&&e.button===0)tap(e.x,e.y)}

game.onpointercancel=e=>fingers.delete(e.pointerId)

game.onwheel=e=>{e.preventDefault();if(cenaP48())return lupa36(Math.exp(-e.deltaY*.001),e.x,e.y);let p=groundAt(e.x,e.y);lens(Math.exp(e.deltaY*.001));camera();let d=p.sub(groundAt(e.x,e.y));position(panX+d.x,panZ+d.z)}

window.onkeydown=e=>{if(workshopActive||D.open||$('#lab10')?.open||document.body.classList.contains('hudless'))return;keys.add(e.code);if(e.repeat)return

 if(e.code==='Escape'){if(edit)endEdit(0);else if(tool)manage()}

 if(edit&&e.code==='KeyR'){edit.r=(edit.r+1)%4;updateEdit()}

 if(edit&&e.code==='Enter')endEdit(1)

 if(!edit&&!tool&&e.code==='KeyE')enter()

}

window.onkeyup=e=>keys.delete(e.code);window.onblur=()=>keys.clear();window.onresize=resize

function launch(){

 resize();let resume=s.view

 if(resume){room=resume.room;[ac,az]=resume.feet;if(blocked(ac,az))[ac,az]=room?spawn12():door()}

 else [ac,az]=[0,11.4]

 home();rebuild();hud();requestAnimationFrame(animate)}

window.addEventListener('pagehide',()=>{if(!localStorage.getItem(key))return;s.view={room,feet:[ac,az]};save()})

