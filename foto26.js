// O padre parado também recebe pedidos de foto: de uma pessoa ou de um grupo. Ele põe o barrete só para a foto.
const tipos26=['conversa','foto','conversa','grupo'],foto26={n:0}
function perto26(raio,fora=[]){
 return crowd16.list.filter(p=>!fora.includes(p)&&p.state!=='some'&&(p.roda&&(p.state==='conversa'||p.state==='anda'&&p.next==='conversa')||p.state==='olha'||p.state==='anda'&&['olha','cruzeiro','some','preparar','subir'].includes(p.next))&&Math.hypot(p.x-ac,p.z-az)<raio).sort((a,b)=>Math.hypot(a.x-ac,a.z-az)-Math.hypot(b.x-ac,b.z-az))
}
// Lado de onde a foto é tirada: de preferência, de frente para quem joga.
function lado26(){
 const d=cam.getWorldDirection(new V()),a0=Math.atan2(-d.x,-d.z)
 for(const k of [.35,-.35,.9,-.9,1.5,-1.5,2.4,3.1]){const a=a0+k,x=ac+Math.sin(a)*2.5,z=az+Math.cos(a)*2.5;if(!blocked16(x,z)&&Math.abs(floor9(x,z)-floor9(ac,az))<.35)return a}
 return a0
}
function vai26(p,x,z,a){
 if(Math.abs(floor9(x,z)-floor9(ac,az))>.5||blocked16(x,z)||!go16(p,x,z,'foto'))return false
 if(p.roda)larga17(p)
 p.path.push([x,z]);p.fotoA=a;p.atrio=null;p.fala=p.gesto17=null;return true
}
function balao26(p,txt,sim,nao){
 fala26();const e=document.createElement('section');e.className='pede26';e.innerHTML='<p>'+txt+'</p>'+(sim?'<div><button type=button class=gold>'+icon('camera')+'Claro!</button><button type=button>Agora não</button></div>':'');document.body.append(e);icons()
 if(sim){const [a,b]=e.querySelectorAll('button');a.onclick=sim;b.onclick=nao}
 foto26.ui={e,p};segue26()
}
function fala26(){foto26.ui?.e.remove();foto26.ui=null}
function segue26(){
 const u=foto26.ui;if(!u)return;const some=!!D.open||cinema||workshopActive||room;u.e.style.visibility=some?'hidden':'';if(some)return
 const v=new V(u.p.x,floor9(u.p.x,u.p.z)+2.15*(u.p.k<.8?.75:1),u.p.z).project(cam),w=u.e.offsetWidth/2+8;u.e.style.left=clamp((v.x+1)*innerWidth/2,w,innerWidth-w)+'px';u.e.style.top=clamp((1-v.y)*innerHeight/2-8,u.e.offsetHeight+70,innerHeight-90)+'px'
}
// A foto de verdade: a cena vista por quem está com o celular.
function revela26(f,A,gente){
 // Enquadra todo mundo, mesmo que o grupo tenha ficado só de um lado do padre.
 const lados=[0,...gente.map(p=>(p.x-ac)*Math.cos(A)-(p.z-az)*Math.sin(A))],meio=(Math.min(...lados)+Math.max(...lados))/2,meia=(Math.max(...lados)-Math.min(...lados))/2+.38
 const n=300,alvo=new T.WebGLRenderTarget(n,n,{samples:4}),c=new T.PerspectiveCamera(clamp(2*Math.atan(meia/2.5)*57.3,33,72),1,.2,60),y=floor9(ac,az),mx=ac+Math.cos(A)*meio,mz=az-Math.sin(A)*meio
 c.position.set(mx+Math.sin(A)*2.5,y+1.7,mz+Math.cos(A)*2.5);c.lookAt(mx,y+(meia>1.2?1.15:1.32),mz);c.updateMatrixWorld()
 const some=[];if(f)for(const g of folk16.children)if(g.visible&&g.userData.elenco?.id===f.id&&Math.hypot(g.position.x-f.x,g.position.z-f.z)<.2){g.visible=false;some.push(g)}
 const px=new Uint8Array(n*n*4);gl.setRenderTarget(alvo);gl.render(scene,c);gl.readRenderTargetPixels(alvo,0,0,n,n,px);gl.setRenderTarget(null);alvo.dispose();for(const g of some)g.visible=true
 const cv=document.createElement('canvas');cv.width=cv.height=n;const x=cv.getContext('2d'),im=x.createImageData(n,n),t=foto26.tab??=Uint8Array.from({length:256},(_,i)=>{const v=i/255;return Math.min(255,255*(v<.0031308?12.92*v:1.055*v**(1/2.4)-.055)*1.03)})
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){const a=(j*n+i)*4,b=((n-1-j)*n+i)*4;for(let k=0;k<3;k++)im.data[a+k]=t[px[b+k]];im.data[a+3]=255}
 x.putImageData(im,0,0);return cv.toDataURL('image/jpeg',.86)
}
function polaroid26(src,txt,ganho){
 document.querySelectorAll('.polaroid26').forEach(e=>e.remove());const e=document.createElement('figure');e.className='polaroid26';e.style.margin=0;e.innerHTML='<img alt="" src="'+src+'">'+txt+(ganho?'<b>'+ganho+'</b>':'');document.body.append(e);setTimeout(()=>e.remove(),6500)
}
// A câmera chega perto durante a foto e volta para onde estava. Se a pessoa mexer na câmera, ela manda.
function zoom26(dt){
 const z=foto26.zoom;if(!z)return
 if(room||cinema||workshopActive||studio||z.u&&(Math.abs(span-z.u[0])+Math.abs(panX-z.u[1])+Math.abs(panZ-z.u[2])>.01)){foto26.zoom=null;return}
 const alvo=z.volta?z.antes:[Math.min(z.antes[0],innerWidth<innerHeight?13:15),ac,az],k=1-Math.exp(-dt*2.6)
 span+=(alvo[0]-span)*k;panX+=(alvo[1]-panX)*k;panZ+=(alvo[2]-panZ)*k;z.u=[span,panX,panZ];dirty=true
 if(z.volta&&Math.abs(alvo[0]-span)<.05){[span,panX,panZ]=alvo;foto26.zoom=null}
}
function larga26(v,o){
 if(foto26.zoom)foto26.zoom.volta=true
 fala26();const q=v.sessao;v.sessao=null;v.tipo='conversa';if(o){o.tira=null;o.barrete=false}
 if(q)for(const p of new Set([...q.gente,q.foto].filter(Boolean))){p.celular=false;p.fotoA=null;if(p!==v.quem&&['foto','anda'].includes(p.state)&&(p.state==='foto'||p.next==='foto'))solta17(p)}
}
// Comandada pela visita: devolve verdadeiro enquanto a foto acontece.
function sessao26(v,p,o,dt,now){
 const q=v.sessao??={fase:'pede',t:0,gente:[p],foto:null},nome=s.ch.people[p.id].name.split(' ')[0],muda=f=>{q.fase=f;q.t=0}
 q.t+=dt;segue26()
 const vira=a=>{char.rotation.y+=Math.atan2(Math.sin(a-char.rotation.y),Math.cos(a-char.rotation.y))*Math.min(1,dt*6)}
 if(q.fase==='pede'){
 vira(Math.atan2(p.x-ac,p.z-az));p.fala=true
 if(!q.pediu){q.pediu=true;if(v.tipo==='grupo'&&perto26(24,[p]).length<2)v.tipo='foto';const sim=()=>{q.ok=true},nao=()=>{q.nao=true};balao26(p,v.tipo==='grupo'?'Padre, o senhor tira uma foto com o nosso grupo?':'Padre, posso tirar uma foto com o senhor?',sim,nao)}
 if(q.nao){p.fala=false;larga26(v,o);v.fase='fala';v.troca=0;v.dura=2.3;return false}
 // Se ninguém responde, o padre aceita com gosto.
 if(q.ok||q.t>9){
 p.fala=false;p.aceno=1;fala26();const A=q.A=lado26(),lx=Math.cos(A),lz=-Math.sin(A),extra=perto26(24,[p]),adulto=extra.filter(e=>!e.kid&&e.k>.8)
 q.foto=adulto.shift()||null;const quem=v.tipo==='grupo'?extra.filter(e=>e!==q.foto).slice(0,4):[]
 q.gente=[p];const vagas=[-.74,1.42,-1.42,2.05,-2.05],s0=((p.x-ac)*lx+(p.z-az)*lz)<0?-1:1
 if(!vai26(p,ac+lx*.74*s0,az+lz*.74*s0,A)){p.state='foto';p.fotoA=A}
 for(const g of quem){while(vagas.length){const k=vagas.shift()*s0,recuo=Math.abs(k)>1?.18:0;if(vai26(g,ac+lx*k+Math.sin(A)*recuo,az+lz*k+Math.cos(A)*recuo,A)){q.gente.push(g);break}}}
 if(q.foto&&!vai26(q.foto,ac+Math.sin(A)*2.5,az+Math.cos(A)*2.5,A+Math.PI))q.foto=null
 foto26.zoom={antes:foto26.zoom?.antes||[span,panX,panZ]};muda('chama')
 }
 return true
 }
 vira(q.A)
 const todos=[...q.gente,q.foto].filter(Boolean);for(const g of todos)if(!crowd16.list.includes(g)){q.gente=q.gente.filter(e=>e!==g);if(q.foto===g)q.foto=null}
 if(q.fase==='chama'){
 if(todos.every(g=>g.state==='foto')||q.t>13){for(const g of todos)if(g.state!=='foto'&&g!==p){if(q.foto===g)q.foto=null;q.gente=q.gente.filter(e=>e!==g);solta17(g)}
 if(q.foto){q.foto.celular=true;q.foto.gesto17='foto';q.foto.g0=0}else{p.celular=true;p.gesto17='selfie';p.g0=0}
 o.tira=1;muda('poe')}
 }else if(q.fase==='poe'){
 // Barrete na mão direita, sobe e cobre a cabeça.
 if(q.t>.5)o.tira=Math.max(0,1-(q.t-.5)/1.15);if(q.t>1.7){o.tira=null;o.barrete=true;balao26(q.foto||p,q.gente.length>1?'Todo mundo junto... olha a foto!':'Olha a foto!');muda('pose')}
 }else if(q.fase==='pose'){
 if(q.t>1.9){
 fala26();const n=q.gente.length;let img='';try{img=revela26(q.foto,q.A,q.gente)}catch(e){console.warn(e)}
 const f=document.createElement('i');f.className='flash26';document.body.append(f);setTimeout(()=>f.remove(),700);tone15(2100,.04,'square',.05);tone15(1300,.06,'square',.05,.07)
 foto26.dia===s.day||Object.assign(foto26,{dia:s.day,n:0});const vale=foto26.n++<3;if(vale){award(3,1,0);for(const g of q.gente)gainSpirit(s.ch.people[g.id],1);save()}
 if(img)polaroid26(img,n>1?'O grupo com o padre':nome+' e o padre',vale?textoXP27('+3 de zelo • +1 ponto'):'');q.brilho=1;muda('depois')
 }
 }else if(q.fase==='depois'){
 if(q.t>1.2&&!q.solto){q.solto=true;if(q.foto){q.foto.gesto17=null;q.foto.celular=false}p.celular=false;p.gesto17=null;for(const g of q.gente)g.aceno=1}
 if(q.t>1.3){o.barrete=false;o.tira=Math.min(1,(q.t-1.3)/1.15)}
 if(q.t>3){const resto=[...q.gente,q.foto].filter(g=>g&&g!==p);larga26(v,o);p.state='visita';v.fase='bencao';v.troca=2.4;v.padre={gesto17:'bencao',g0:0,fala:true};p.aceno=1;for(const g of resto)if(crowd16.list.includes(g)&&g.state==='foto')solta17(g);return false}
 }
 return true
}
