// Fiéis do apostolado andando pela chácara e rezando na igreja.
// Cada parte do corpo é uma malha instanciada: a multidão inteira custa poucos desenhos.
const crowdMax16=44,crowd16={list:[],scene:'',fields:new Map(),grid:null,last:0,wait:0,target:0},folk16=new T.Group()
folk16.visible=false;scene.add(folk16)
const skins16=[0xf1bd94,0xd49a72,0xb97d57,0xe6ad83],hairs16=[0x382723,0x52382d,0x6b4a33,0x2b2422,0x8d8178]
const suits16=[0x46526b,0x5a4a42,0x55614e,0x3c4046,0x6d5a49],dresses16=[0x6e4f6b,0x4f6684,0x8a5a4a,0x5b6f56,0x7a4452,0x8b7650],veils16=[0xf7f0df,0x2f2b33,0xf2e6d2,0xe9e3da]
const parts16=(()=>{
 let mat=new T.MeshLambertMaterial(),cylinder=(a,b)=>new T.CylinderGeometry(a,b,1,14),ball=new T.SphereGeometry(1,14,10),out={}
 // Véu aberto na frente, que desce até os ombros.
 let veil=new T.LatheGeometry([[.02,1],[.5,.88],[.86,.52],[1,.05],[1.03,-.5],[1.12,-1.02]].map(([x,y])=>new T.Vector2(x,y)),18,.8,Math.PI*2-1.6)
 let make=(k,g,m=mat)=>{let o=new T.InstancedMesh(g,m,crowdMax16);o.frustumCulled=false;o.count=0;for(let i=0;i<crowdMax16;i++)o.setColorAt(i,shade.set(0xffffff));folk16.add(o);out[k]=o}
 make('torso',cylinder(.2,.25));make('skirt',cylinder(.215,.36));make('head',ball);make('hair',ball);make('veil',veil,new T.MeshLambertMaterial({side:T.DoubleSide}))
 for(let j of 'LR'){make('leg'+j,cylinder(.095,.08));make('shoe'+j,ball);make('arm'+j,cylinder(.085,.07));make('hand'+j,ball);make('eye'+j,ball)}
 make('shadow',new T.CircleGeometry(1,18),new T.MeshBasicMaterial({color:0x251c15,transparent:true,opacity:.25,depthWrite:false}))
 return out
})()
const at16=new T.Object3D(),hip16=new T.Object3D(),chest16=new T.Object3D(),bit16=new T.Object3D(),zero16=new T.Matrix4().makeScale(0,0,0)
at16.add(hip16);hip16.add(chest16)
const up16=new V(0,1,0),va16=new V(),vb16=new V()

// Só há gente na igreja quando existe motivo: Missa perto da hora, Santíssimo exposto ou alguém que veio rezar de dia.
const missaPerto27=()=>{if(!required())return false;const falta=clock15[massAt15().h]-hourNow15();return falta<=2&&falta>-1.5}
function dentro16(n){
 const h=hourNow15()
 if(missaPerto27())return Math.min(8,Math.round(n*.5))
 if(exposto27()&&h<22)return Math.max(0,Math.min(5,n-1))
 return h>=8&&h<17.5&&!vazio27()&&daily7(2700+Math.floor(h/3))<.5?Math.min(1,n):0
}
function present16(){
 if(yard())return required()?Math.min(14,turnout()):0
 const h=hourNow15(),familias=s.ch.volta26.ativos.length
 if(missaPerto27())return Math.min(16,familias,turnout())
 if(exposto27()&&h<22)return Math.min(7,familias)
 // De noite todos estão em casa.
 return h<7||h>=18.5?0:Math.min(familias,1+s.ch.rep+Math.floor(melhorias26()/5))
}
function person16(i){
 let ids=s.ch.volta26.ativos,id=ids[(i*101+s.day*11)%ids.length],w=woman15(id),kid=id%9===4
 return {id,origem:i,w,k:kid?.7:w?.94:1,skin:skins16[id%4],hair:hairs16[(id*3)%5],top:w?dresses16[id%6]:suits16[id%5],low:w?dresses16[id%6]:0x34343c,veil:w&&id%5?veils16[id%4]:null,
 pace:.95+((id*17)%10)*.045,side:((id*7)%9-4)*.09,phase:id*1.7,x:0,z:0,a:0,kneel:0,bow:0,walk:0,moving:0,state:'',t:0}
}

// Mapa de passos: os fiéis preferem os caminhos e só cruzam a grama quando não há outro jeito.
function grid16(){
 let step=room?.5:1,[X,Z,W,H]=room?[-34,-34,69,69]:[-41,-34,83,56]
 if(room)[X,Z,W,H]=[-30,-30,121,121]
 let cost=new Float32Array(W*H),map=room?null:routeMap12(),keep=solids
 solids=s.items.filter(a=>inside(a)===room&&!passable11.includes(a.type))
 try{measured11(()=>{for(let j=0;j<H;j++)for(let i=0;i<W;i++){
 let x=X+i*step,z=Z+j*step
 cost[j*W+i]=blocked(x,z)||!room&&naRampa17(x,z)?0:room?1:map.has(pathKey12(x-.01,z-.01))||map.has(pathKey12(x+.01,z+.01))||z>16.4&&z<20.6?1:3.4
 }})}finally{solids=keep}
 return {step,X,Z,W,H,cost}
}
const cell16=(g,x,z)=>{let i=Math.round((x-g.X)/g.step),j=Math.round((z-g.Z)/g.step);return i<0||j<0||i>=g.W||j>=g.H?-1:j*g.W+i}
function field16to(x,z){
 let g=crowd16.grid??=grid16(),key=x.toFixed(1)+','+z.toFixed(1),old=crowd16.fields.get(key)
 if(old)return old
 let far=new Float32Array(g.W*g.H).fill(1e9),start=cell16(g,x,z)
 if(start>=0&&!g.cost[start]){let best=9;for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++){let c=cell16(g,x+i*g.step,z+j*g.step);if(c>=0&&g.cost[c]&&i*i+j*j<best){best=i*i+j*j;start=c}}}
 // Filas por distância inteira: rápido e sem ordenar.
 let rows=[[start]];if(start>=0)far[start]=0
 for(let d=0;d<rows.length;d++)for(let c of rows[d]||[]){
 if(Math.floor(far[c]*2)!==d)continue
 let ci=c%g.W,cj=(c-ci)/g.W
 for(let [u,v] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){
 let i=ci+u,j=cj+v;if(i<0||j<0||i>=g.W||j>=g.H)continue
 let n=j*g.W+i;if(!g.cost[n]||u&&v&&(!g.cost[cj*g.W+i]||!g.cost[j*g.W+ci]))continue
 let f=far[c]+g.cost[n]*(u&&v?1.414:1);if(f<far[n]-1e-4){far[n]=f;let k=Math.floor(f*2);(rows[k]??=[]).push(n)}
 }}
 if(crowd16.fields.size>24)crowd16.fields.delete(crowd16.fields.keys().next().value)
 crowd16.fields.set(key,far);return far
}
function route16(p,x,z){
 let g=crowd16.grid??=grid16(),far=field16to(x,z),c=cell16(g,p.x,p.z),out=[]
 if(c<0)return null
 if(far[c]>=1e9){let best=1e9,b=-1;for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++){let n=cell16(g,p.x+i*g.step,p.z+j*g.step);if(n>=0&&far[n]<best){best=far[n];b=n}}if(b<0)return null;c=b}
 for(let guard=0;guard<400&&far[c]>0;guard++){
 let ci=c%g.W,cj=(c-ci)/g.W,best=far[c],next=-1
 for(let [u,v] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){
 let i=ci+u,j=cj+v;if(i<0||j<0||i>=g.W||j>=g.H)continue
 let n=j*g.W+i;if(far[n]>=best||u&&v&&(!g.cost[cj*g.W+i]||!g.cost[j*g.W+ci]))continue
 best=far[n];next=n}
 if(next<0)break
 c=next;out.push([g.X+(c%g.W)*g.step,g.Z+Math.floor(c/g.W)*g.step])
 }
 // Pontos em linha reta viram um só passo longo.
 return out.filter((q,i)=>{let a=out[i-1],b=out[i+1];return !a||!b||(b[0]-q[0])*(q[1]-a[1])!==(b[1]-q[1])*(q[0]-a[0])||i%6===0})
}
// Quem anda na mão direita evita que todos pisem na mesma linha.
function lanes16(path,p){
 return path.map(([x,z],i)=>{let a=path[i-1]||[p.x,p.z],b=path[i+1]||[x,z],dx=b[0]-a[0],dz=b[1]-a[1],n=Math.hypot(dx,dz)||1,o=(.24+p.side*.6)*(room?.35:1),X=x-dz/n*o,Z=z+dx/n*o;return i===path.length-1||blocked16(X,Z)?[x,z]:[X,Z]})
}
const blocked16=(x,z)=>{let g=crowd16.grid,c=cell16(g,x,z);return c<0||!g.cost[c]}
function go16(p,x,z,next){
 let path=route16(p,x,z);if(!path)return false
 p.path=lanes16(path,p);p.next=next;p.state='anda';return true
}

// Lugares nos bancos: a entrada é pela ponta mais perto do corredor.
function seats16(){
 let out=[];if(bagunca20())return out
 for(let a of s.items)if(isBench15(a)&&a.r%2===0&&!a.r)for(let dx of [-.92,-.31,.31,.92])out.push({x:a.x+dx,z:a.z,a,free:true})
 return out
}
function nave16(){let [x]=spawn12();return x}
function sit16(p,seat){
 let end=[-1,1].map(j=>[seat.a.x+j*1.78,seat.z-.74]).map(q=>[q,Math.abs(q[0]-nave16())]).sort((a,b)=>a[1]-b[1])[0][0]
 seat.free=false;p.seat=seat;p.pew=end
 if(aguaBenta31(p,'entrou'))return true
 return go16(p,end[0],end[1],'reverencia')
}
function places16(){
 let out=[]
 for(let a of s.items)if(!inside(a)&&['cruz','assento','parque','fonte','jardim','horta','poco','pergola','casa','sala'].includes(a.type)){
 let [u,v]=size(a),[x,z]=coords(0,(a.r%2?u:v)/2+1.1,a.r);out.push({x:a.x+x,z:a.z+z,k:a.type,a})
 }
 return out
}
function gate16(p,out=false){let side=p.id%2?-1:1;return [side*(out?39:33+p.id%6),18+(p.id%3)*.7]}
function outing16(p){
 if(crowd16.list.length>crowd16.target+1)return leave16(p)
 let list=crowd16.places
 if(!room&&!p.conversou&&Math.random()<.42&&conversa17(p))return
 if(list.length&&Math.random()<.5){let q=list[Math.floor(Math.random()*list.length)];if(go16(p,q.x+p.side,q.z,q.k==='cruz'?'cruzeiro':'olha')){p.look=q.a;return}}
 if(!chegada18(p))leave16(p)
}
// A soleira fica livre. Reserve um lugar no adro antes de iniciar o gesto.
function chegada18(p){
 const [x,z]=door(),r=church().r
 if(!p.w||p.veiled)return soleira18(p)
 const livres=[-1,1,-2,2,-3,3,-4,4].filter(j=>!crowd16.list.some(q=>q!==p&&q.atrio===j))
 for(const j of livres){
 const [u,v]=coords(Math.sign(j)*(1+(Math.abs(j)-1)%2),1.1+Math.floor((Math.abs(j)-1)/2)*1.2,r),X=x+u,Z=z+v
 if(!go16(p,X,Z,'preparar'))continue
 if(blocked16(X,Z))continue
 p.atrio=j;p.path.push([X,Z]);return true
 }
 if(!go16(p,x,z,'preparar'))return false
 // Em acessos apertados, parar no último trecho livre do trajeto.
 while(p.path.length>1&&Math.hypot(p.path.at(-1)[0]-x,p.path.at(-1)[1]-z)<2)p.path.pop()
 return true
}
function soleira18(p){
 const [x,z]=door(),[dx,dz]=coords((p.atrio||p.side)<0?-.68:.68,.35,church().r)
 if(!go16(p,x+dx,z+dz,'subir'))return false
 p.path.push([x+dx,z+dz])
 return true
}
function mostra18(){
 const c=crowd16,[x,z]=door()
 if(!c.preview){c.preview=1;c.list=[];span=7.8;position(x,z+.22)}
 if(c.list.length)return
 let i=c.preview++,p
 do{p=person16(i++)}while(!p.w&&i<500)
 c.preview=i
 let [u,v]=coords(-2.1,2.7,church().r)
 p.x=x+u;p.z=z+v;p.a=Math.atan2(-u,-v)
 c.list.push(p);chegada18(p)
}
function leave16(p){
 if(room){if(aguaBenta31(p,'saiu'))return;let [x,z]=spawn12();if(!go16(p,x,z+.4,'some'))p.state='some';return}
 let [x,z]=gate16(p,true);if(!go16(p,x,z,'some'))p.state='some'
}
function spread16(){
 let c=crowd16;c.list=[];rodas17.length=0;passo17.quem=null;passo17.desde=performance.now();c.fields.clear();c.grid=null;c.scene=(room?'in':'out');c.wait=0
 c.places=room?[]:places16();c.seats=room?seats16():[]
 let n=present16(),inner=Math.min(dentro16(n),seats16().length)
 c.target=room?inner:Math.max(0,n-inner);c.serial=n
 for(let i=0;i<c.target;i++){
 let p=person16(room&&c.dia===s.day&&c.recentes?.[i]!=null?c.recentes[i]:room?i:i+inner)
 while(c.list.some(q=>q.id===p.id))p=person16(++c.serial)
 c.list.push(p)
 if(room){
 let free=c.seats.filter(q=>q.free),seat=free[(i*7)%free.length];if(!seat){p.state='some';continue}
 seat.free=false;p.seat=seat;p.pew=[seat.a.x+(seat.a.x>nave16()?-1:1)*1.78,seat.z-.74];settle16(p,true)
 }else{
 // No começo, cada um já está em algum ponto do trajeto.
 let [x,z]=gate16(p);p.x=x;p.z=z
 if(i<Math.min(5,c.target-1)&&conversa17(p)){[p.x,p.z]=p.path.at(-1);p.path=[];p.state='conversa';p.a=Math.atan2(p.roda.x-p.x,p.roda.z-p.z);continue}
 outing16(p)
 let skip=Math.floor((p.path?.length||0)*((i*.37)%1));for(let k=0;k<skip;k++){let q=p.path.shift();p.x=q[0];p.z=q[1]}
 }}
}
function settle16(p,now=false){
 p.x=p.seat.x;p.z=p.seat.z-(casa20()?now?.04:.6:.72);p.sit=casa20()&&now?1:0;p.a=Math.PI;p.state='reza';p.t=now?8+(p.id*13)%50:24+Math.random()*40;p.path=null;if(now&&!casa20())p.kneel=1
}
function arrive16(p){
 let k=p.next
 if(k==='subir')sobe17(p)
 else if(k==='limiar'){p.state='limiar';p.t=2.6;p.alvo=church().r*Math.PI/2+Math.PI}
 else if(k==='adro'){if(Math.random()<.55&&!conversa17(p)||!p.roda)leave16(p)}
 else if(k==='conversa'){p.state='conversa';if(p.roda)p.aceno=1}
 else if(k==='visita'){p.state='visita';p.t=0}
 else if(k==='foto')p.state='foto'
 else if(k==='preparar'){p.state='veu';p.progress=0;p.t=0}
 else if(k==='porta'){
 p.state='some';p.entered=true
 let c=crowd16
 c.recentes=[p.origem,...(c.dia===s.day?c.recentes:[]).filter(i=>person16(i).id!==p.id)].slice(0,12)
 c.dia=s.day
 }
 else if(k==='some')p.state='some'
 else if(k==='reverencia'){p.state='genuflexao';p.t=1.5;p.a=Math.PI}
 else if(k==='agua'){p.state='agua';p.t=0;const q=p.pia;p.a=Math.atan2(q.x-p.x,q.z-p.z)}
 else if(k==='banco')settle16(p)
 else if(k==='corredor'){p.state='saida';p.t=1.5;p.a=Math.PI}
 else if(k==='cruzeiro'){p.state='oracao';p.t=9+Math.random()*12;p.a=Math.atan2(p.look.x-p.x,p.look.z-p.z)}
 else{p.state='olha';p.t=5+Math.random()*9;if(p.look)p.a=Math.atan2(p.look.x-p.x,p.look.z-p.z)}
}
// O homem tira o chapéu antes de entrar na igreja, para rezar diante da cruz e para falar com o padre. Na saída, volta a colocá-lo.
function chapeu26(p,time){
 if(room)return 1
 const [x,z]=door(),perto=Math.hypot(p.x-x,p.z-z),quer=['limiar','oracao','visita','foto','espera'].includes(p.state)||['subir','limiar','porta','visita','foto','cruzeiro'].includes(p.next)&&p.state==='anda'&&(p.next!=='subir'||perto<4.2)&&(p.next!=='cruzeiro'||p.path?.length<3)||p.saiu&&perto<3
 if(p.chapeu==null)p.chapeu=quer?1:0
 if(time!=null){const dt=Math.min(.3,Math.max(0,time-(p.chapeuT??time)));p.chapeuT=time;p.chapeu=clamp(p.chapeu+(quer?1:-1)*dt/1.5,0,1)}
 return p.chapeu
}
function turn16(p,a,dt){let d=Math.atan2(Math.sin(a-p.a),Math.cos(a-p.a));p.a+=d*Math.min(1,dt*8)}
function step16(p,dt){
 let kneel=0,bow=0,moving=0
 if(p.state==='anda'){
 let left=dt*p.pace*(room?1.25:1.75)*(p.k<.8?1.05:1)
 while(left>0&&p.path?.length){
 let [x,z]=p.path[0],dx=x-p.x,dz=z-p.z,n=Math.hypot(dx,dz)
 if(n>1e-3)turn16(p,Math.atan2(dx,dz),dt)
 if(n<=left){p.x=x;p.z=z;left-=n;p.path.shift()}else{p.x+=dx/n*left;p.z+=dz/n*left;left=0}
 }
 moving=1;p.walk+=dt*p.pace*(room?6.4:8.6);if(!p.path?.length)arrive16(p)
 }else if(p.state==='veu'){
 p.t+=dt
 turn16(p,-.45-(p.atrio||0)*.075,dt)
 p.progress=clamp((p.t-.46)/3.15,0,1)
 bow=.23*Math.sin(Math.PI*p.progress)
 if(p.progress===1){
 p.veiled=true
 if(!soleira18(p))leave16(p)
 p.atrio=null
 }
 }else if(p.state==='limiar'){
 // Genuflexão na soleira, de frente para o altar.
 p.t-=dt;turn16(p,p.alvo,dt);kneel=p.t>.6&&p.t<2.4?joelhos27():0;bow=exposto27()?.42:.14;if(p.t<=0)entra17(p)
 }else if(p.state==='espera'){p.t-=dt;turn16(p,church().r*Math.PI/2+Math.PI,dt);if(p.t<=0)sobe17(p)}
 else if(p.state==='conversa'){if(p.roda)turn16(p,Math.atan2(p.roda.x-p.x,p.roda.z-p.z),dt);else leave16(p)}
 else if(p.state==='visita'){turn16(p,Math.atan2(ac-p.x,az-p.z),dt);if(passo17.quem!==p)solta17(p)}
 else if(p.state==='foto'){if(p.fotoA==null)solta17(p);else turn16(p,p.fotoA,dt)}
 else if(p.state==='genuflexao'||p.state==='saida'){
 // Genuflexão antes de entrar no banco e ao sair dele.
 p.t-=dt;kneel=p.t>.45?joelhos27():0;bow=exposto27()?.42:.12
 if(p.t<=0){if(p.state==='genuflexao'){p.path=[[p.seat.x,p.seat.z-(casa20()?.6:.72)]];p.next='banco';p.state='anda'}else{p.seat.free=true;p.seat=null;leave16(p)}}
 }else if(p.state==='reza'){
 // Nas cadeiras de plástico, os fiéis rezam sentados; nos bancos, de joelhos.
 const cad=casa20()&&!exposto27(),ergue=cad&&p.t<1.1;if(cad){p.sit+=((ergue?0:1)-p.sit)*Math.min(1,dt*4);p.z=p.seat.z-.6+.56*p.sit}
 kneel=cad?0:1;bow=cad?.1:.2+.05*Math.sin(p.phase+performance.now()*.0004);turn16(p,Math.PI,dt);p.t-=dt
 if(!cad)p.sit*=Math.max(0,1-dt*5)
 if(p.t<=0){p.sit=0;p.path=[[...p.pew]];p.next='corredor';p.state='anda'}
 }else if(p.state==='agua'){
 // Molha os dedos e faz o sinal da cruz.
 p.t+=dt;if(p.t<1)turn16(p,Math.atan2(p.pia.x-p.x,p.pia.z-p.z),dt);else turn16(p,Math.PI,dt);bow=p.t<.9?.14:.1*Math.sin(Math.min(1,(p.t-1)/2.6)*Math.PI)
 if(p.t>3.7){const saiu=p.agua==='saiu';if(saiu)leave16(p);else if(!go16(p,p.pew[0],p.pew[1],'reverencia'))settle16(p)}
 }else if(p.state==='oracao'){kneel=1;bow=.16;p.t-=dt;if(p.t<=0)outing16(p)}
 else if(p.state==='olha'){p.t-=dt;if(p.t<=0)outing16(p)}
 p.kneel+=(kneel-p.kneel)*Math.min(1,dt*4.5);p.bow+=(bow-p.bow)*Math.min(1,dt*4);p.moving+=(moving-p.moving)*Math.min(1,dt*7)
}
function limb16(mesh,i,parent,a,b,r=1){
 va16.copy(a);vb16.copy(b);let len=va16.distanceTo(vb16)
 bit16.position.lerpVectors(va16,vb16,.5);bit16.quaternion.setFromUnitVectors(up16,va16.sub(vb16).normalize());bit16.scale.set(r,len,r);bit16.updateMatrix()
 mesh.setMatrixAt(i,bit16.matrix.premultiply(parent.matrixWorld))
}
function part16at(mesh,i,parent,x,y,z,w,h,d){bit16.position.set(x,y,z);bit16.quaternion.identity();bit16.scale.set(w,h,d);bit16.updateMatrix();mesh.setMatrixAt(i,bit16.matrix.premultiply(parent.matrixWorld))}
const la16=new V(),lb16=new V()
function dress16(p,i,time){
 let m=parts16,kn=p.kneel,sw=Math.sin(p.walk)*p.moving,y=floor9(p.x,p.z)
 at16.position.set(p.x,y,p.z);at16.rotation.set(0,p.a,0);at16.scale.setScalar(p.k*.94)
 hip16.position.set(0,.86-.42*kn+.025*Math.abs(sw),-.06*kn);hip16.rotation.set(0,.06*sw,0)
 chest16.rotation.set(p.bow+.012*Math.sin(time*2+p.phase),0,0);at16.updateMatrixWorld(true)
 part16at(m.torso,i,chest16,0,.27,0,1,.66,.74)
 part16at(m.head,i,chest16,0,.83,.03,.225,.255,.215)
 part16at(m.hair,i,chest16,0,.9,-.035,.24,.225,.225)
 if(p.veil!=null)part16at(m.veil,i,chest16,0,.875,-.02,.272,.3,.275);else m.veil.setMatrixAt(i,zero16)
 if(p.w)part16at(m.skirt,i,hip16,0,-.3*(1-.45*kn),-.04*kn,1,.66*(1-.42*kn),.86+.35*kn+.12*Math.abs(sw));else part16at(m.skirt,i,hip16,0,-.02-.17*kn,.03*kn,.9-.22*kn,.12+.3*kn,.72)
 for(let j of [-1,1]){
 let k=j<0?'L':'R',stride=.3*j*sw,lift=.1*Math.max(0,j*Math.cos(p.walk))*p.moving
 // De joelhos, a canela fica para trás no chão.
 la16.set(j*.11,-.02-.31*kn,.09*kn);lb16.set(j*.11,-.78+.41*kn+lift,stride-.4*kn)
 limb16(m['leg'+k],i,hip16,la16,lb16)
 part16at(m['shoe'+k],i,hip16,j*.11,-.81+.43*kn+lift,stride+.05-.5*kn,.085,.06,.14)
 la16.set(j*.235,.5,0)
 // Parado ou de joelhos, as mãos ficam juntas diante do peito.
 let pray=1-p.moving,hx=j*(.27*(1-pray)+.045*pray),hy=.02*(1-pray)+.36*pray,hz=(-.26*j*sw+.04)*(1-pray)+.32*pray
 lb16.set(hx,hy,hz);limb16(m['arm'+k],i,chest16,la16,lb16)
 part16at(m['hand'+k],i,chest16,hx,hy+.02*pray,hz+.02,.05,.075,.05)
 part16at(m['eye'+k],i,chest16,j*.082,.83,.232,.022,.034,.014)
 }
 bit16.position.set(p.x,y+.022,p.z);bit16.rotation.set(-Math.PI/2,0,0);bit16.scale.set(.34*p.k,.27*p.k,1);bit16.updateMatrix();m.shadow.setMatrixAt(i,bit16.matrix)
 if(p.slot===i)return
 p.slot=i
 let set=(k,c)=>{m[k].setColorAt(i,shade.set(c));m[k].instanceColor.needsUpdate=true}
 set('torso',p.top);set('skirt',p.low);set('head',p.skin);set('hair',p.hair);if(p.veil!=null)set('veil',p.veil)
 for(let j of 'LR'){set('leg'+j,p.w?0x4a4048:p.low);set('shoe'+j,0x2a2323);set('arm'+j,p.top);set('hand'+j,p.skin);set('eye'+j,0x2c2220)}
}
// Chamado a cada quadro. Devolve verdadeiro quando a cena precisa ser desenhada de novo.
function crowdTick16(now){
 let c=crowd16,on=!s.still16&&s.own&&!yard()&&!studio&&!cinema&&(!workshopActive||cena27viva)
 if(!on){if(folk16.visible){folk16.visible=false;c.scene='';return true}return false}
 if(!c.scene||c.scene!==(room?'in':'out'))spread16()
 if(document.hidden||D.open||document.querySelector('dialog[open]'))return false
 // Em computador lento, a multidão anda com menos quadros para o jogo não travar.
 let gap=Math.min(400,now-(c.frame||now));c.frame=now;c.lag=(c.lag||16)*.9+gap*.1
 if(now-c.last<(c.lag>45&&!c.list.some(p=>p.state==="veu")?c.lag*3:31))return false
 let dt=Math.min(.3,(now-c.last)*.001);c.last=now;folk16.visible=true
 for(let p of c.list)step16(p,dt)
 if(!room){rodasTick17(dt);visita17(now,dt)}
 let gone=c.list.filter(p=>p.state==='some');if(gone.length){for(let p of gone){if(p.seat)p.seat.free=true;larga17(p)}c.list=c.list.filter(p=>p.state!=='some')}
 c.wait-=dt
 if(now>(c.check||0)){c.check=now+2500;let n=present16(),inner=Math.min(dentro16(n),room?c.seats.length:99);c.target=room?inner:Math.max(0,n-inner)
 // Quando já não há motivo para ficar, vão embora aos poucos.
 if(test10!=='veus'&&c.list.length>c.target){const p=c.list.find(p=>p.state==='reza'&&p.t>1.2||!room&&(p.state==='olha'||p.state==='oracao'||p.state==='anda'&&p.next!=='some'&&['olha','cruzeiro'].includes(p.next)));if(p){if(p.state==='reza')p.t=1;else leave16(p)}}}
 if(test10==='veus'&&!room)mostra18()
 else if(c.list.length<c.target&&c.wait<=0){
 c.wait=1.2+Math.random()*2.6
 let p=person16(++c.serial)
 if(!c.list.some(q=>q.id===p.id)){
 if(room){let free=c.seats.filter(q=>q.free),[x,z]=spawn12();p.x=x;p.z=z+.4;p.a=Math.PI;if(free.length&&sit16(p,free[Math.floor(Math.random()*free.length)]))c.list.push(p)}
 else{
 // Uns chegam pela estrada; outros saem da igreja depois de rezar.
 if(Math.random()<.4){c.list.push(p);sai17(p)}
 else{[p.x,p.z]=gate16(p,true);c.list.push(p);outing16(p)}
 }}}
 c.list.forEach((p,i)=>dress16(p,i,now*.001))
 for(let m of Object.values(parts16)){m.count=c.list.length;m.instanceMatrix.needsUpdate=true}
 return true
}
// O cenário mudou: os caminhos são medidos de novo e cada um recomeça de onde faz sentido.
function crowdReset16(){crowd16.scene='';crowd16.grid=null;crowd16.fields.clear()}
function pick16(x,y){
 if(!folk16.visible)return null
 let best=26,out=null
 for(let p of crowd16.list){let v=va16.set(p.x,1,p.z).project(cam),d=Math.hypot((v.x+1)*innerWidth/2-x,(1-v.y)*innerHeight/2-y);if(d<best){best=d;out=p}}
 return out
}
function greet16(p){
 let q=s.ch.people[p.id],what={limiar:'faz a genuflexão antes de entrar na igreja',espera:'espera a vez de entrar na igreja',conversa:'está conversando no adro',visita:'veio falar com o padre',foto:'vai tirar uma foto com o padre',veu:'está colocando o véu',reza:'está rezando',oracao:'está rezando diante da cruz',genuflexao:'faz a genuflexão',saida:'faz a genuflexão',agua:'faz o sinal da cruz com água benta'}[p.state]||(room?'veio rezar na igreja':['porta','subir','limiar','preparar'].includes(p.next)?'vai rezar na igreja':p.next==='some'?'está voltando para casa':'passeia pela chácara')
 let n=present16();note(q.name+' '+what+'. '+n+' de '+s.flock+' fiéis estão aqui ('+Math.round(100*n/s.flock)+'%).')
}
