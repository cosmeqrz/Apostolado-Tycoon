let transform12=null
function local12(x,y,z,r,fn){
 const old=transform12
 let mat=new T.Matrix4().makeRotationY(r*Math.PI/2).setPosition(x,y,z)
 transform12=old?old.clone().multiply(mat):mat
 try{fn()}finally{transform12=old}
}
function surfaces12(x,z){return ['pres','altar'].includes(at12(x,z)?.k)?.12:0}
function foot12(a){
 let [x,z]=entry12(),arr=low12().map(rect12),l=lance17(),R=rampa17()
 arr.splice(1,0,[x,z+.85+l/2,4.26,1.69+l])
 if(R)arr.push([x+2.2+R/2,z+1.5,R,1.1,1])
 return arr.map(([u,v,w,d,k])=>{let [X,Z]=coords(u,v,a.r);return [a.x+X,a.z+Z,...(a.r%2?[d+.3,w+.3]:[w+.3,d+.3]),k]})
}
function item12(a){
 let [w,d]=size(a),{x,z,type}=a
 if(type==='altar')return contains12(get12('altar'),x,z)?'':'Mantenha o altar no bloco próprio.'
 if(type==='quadro'){
 if(!at12(x,z)||at12(x+.55,z))return 'Escolha uma parede lateral direita.'
 }else{
 let area=0
 for(let b of low12())area+=Math.max(0,Math.min(b.x+b.w,x+w/2)-Math.max(b.x,x-w/2))*Math.max(0,Math.min(b.z+b.d,z+d/2)-Math.max(b.z,z-d/2))
 if(type!=='coro'&&bateEscada34(x,z,w,d))return 'Aqui fica a escada do coro.'
 if(!['passadeira','medalhao18','tapete','coro'].includes(type)&&pilar17(x,z,w,d))return 'Há uma coluna da arcada nesse ponto.'
 if(blockedWall12(x,z,w,d))return 'Passagem da sacristia.'
 if(area<w*d-.0001)return 'Fora dos blocos construídos.'
 let [X,Z]=entry12()
 if(!['passadeira','medalhao18','tapete','coro'].includes(type)){
 if(Math.abs(x-X)<w/2+1&&z+d/2>Z-1.3&&z-d/2<Z)return 'Deixe a porta livre.'
 if(Math.abs(x-axis12())<w/2+.41&&z+d/2>edge12()-1.2&&z-d/2<edge12()+6)return 'Preserve a passagem da celebração.'
 if(taste().rail&&Math.abs(z-edge12()-.28)<d/2+.19&&Math.abs(x-axis12())<get12('pres').w/2+w/2)return 'Balaústra ocupada.'
 }
 }
 return ''
}
function displaced12(){return s.items.filter(a=>inside(a)&&a.type!=='altar'&&(parede31[a.type]?issue11(a):item12(a)))}
function finish12(){
 let dx=axis12()
 if(dx){for(let p of s.blocks)p.x-=dx;for(let a of s.items)if(inside(a))a.x-=dx}
 sync12()
}
function store12(){
 for(let a of displaced12()){
 s.inventory??={};(s.inventory[a.type]??=[]).push({lv:a.lv||0,style:a.style||0,picture:a.picture})
 s.stock[a.type]=(s.stock[a.type]||0)+1
 s.items=s.items.filter(b=>b!==a)
 }
}
function edges12(a,fn){
 let [x,z,w,d]=rect12(a)
 for(let r=0;r<4;r++){
 let L=(r%2?d:w),[dx,dz]=coords(0,(r%2?w:d)/2,r),start=null
 for(let n=0;n<=L;n+=.5){
 let [u,v]=coords(n-L/2+.25,.09,r)
 if(n<L&&!at12(x+dx+u,z+dz+v)){if(start===null)start=n}
 else if(start!==null){
 let [U,V]=coords((n+start-L)/2,0,r)
 fn(x+dx+U,z+dz+V,n-start,r);start=null
 }
 }
 }
}
function build12(insideView){
 let d=taste(),[ex,ez]=entry12(),level=s.stage
 if(insideView){comeca34();start()}
 const f19=avanco17(),bloco19=low12().map(rect12).find(([x,z,w,D])=>z+D/2===ez&&Math.abs(x-ex)<w/2)||[ex,ez-2,4,4],torre19=s.blocks.filter(upper12).map(rect12).find(([x,z,w,D])=>f19&&z+D/2===ez&&Math.abs(x-ex)<1+w/2)
 const V19=vaoIgreja19(ex,ez+f19,torre19?Math.min(torre19[2]+1,bloco19[2]):bloco19[2],bloco19[3])
 let tall=a=>({sac:3.45,cap:4.4,ala:4.22,entrada:4.36,braco:5.29}[a.k]||5.12)+level*.34
 for(let a of low12()){
 let [x,z,w,D]=rect12(a),h=tall(a),c=[colors11[d.stucco||0],ivory11,0xa5b295,0xd69474][a.finish||0],y=surfaces12(x,z)
 if(insideView){
 B(x,y-.14,z,w,.268,D,0x927654)
 let floor=y?[0xd0b99c,0xe3dbcb,0x79968b][d.deck||0]:[0xd2b793,0xe2ddce,0xb97c60][d.floor||0]
 if(a.finish)floor=c
 for(let i=0;i<w;i+=.5)for(let j=0;j<D;j+=.5)B(a.x+i+.25,y-.012,a.z+j+.25,.49,.024,.49,(i+j)%1?floor:new T.Color(floor).multiplyScalar(.86).getHex())
 }else{
 oco19([x-w/2,x+w/2,0,h,z-D/2,z+D/2],c,V19)
 B(x,.29,z,w+.12,.58,D+.12,trim,true)
 }
 edges12(a,(X,Z,L,r)=>{const parede=()=>local12(X,0,Z,r,()=>{
 let front=r===0&&Z===ez&&Math.abs(X-ex)<L/2
 if(insideView&&front)entrada34(L,h,ex-X,a.finish?c:walls[d.wall||0])
 else if(insideView){
 B(0,h/2,0,L,h,.188,a.finish?c:walls[d.wall||0],true)
 B(0,.64,-.097,L,1.28,.062,0x946547)
 }
 for(let v of insideView&&front?[h-.19]:[.3,1.18,h-.19]){if(!(front&&v===1.18)){B(0,v,0,L,.152,.261,trim,true);continue}for(let j of [-1,1]){const m=ex-X+j*1.42,q=j*L/2;if((q-m)*j>0)B((m+q)/2,v,0,Math.abs(q-m),.152,.261,trim,true)}}
 // Pilar só nas quinas: onde a parede continua reta não há emenda.
 for(let j of [-1,1]){const [ix,iz]=coords(j*(L/2+.2),.09,r),[fx,fz]=coords(j*(L/2+.2),-.2,r);if(at12(X+fx,Z+fz)&&!at12(X+ix,Z+iz)&&a.k!=='altar')continue;B(j*(L/2-.087),h*.48,0,.199,h*.96,.336,ivory11,true)}
 let n=Math.max(1,Math.floor(L/(3.95-.61*(d.window||0))))
 // Na fachada, as janelas ficam no meio do espaço entre o portal e a quina.
 const lugares=[],meia=paneW11()/2+.32
 if(front)for(let j of [-1,1]){const de=j*(ex-X)+2.5,ate=L/2-.24,vao=ate-de,k=Math.floor(vao/(2*meia+.5))||+(vao>=2*meia);for(let i=0;i<k;i++)lugares.push(j*(de+vao*(i+.5)/k))}
 else if(L>2)for(let i=0;i<n;i++)lugares.push(L*((i+.5)/n-.5))
 for(let [i,u] of lugares.entries()){
 if(a.k==='altar'&&Math.abs(u)<2.06)continue
 if(i&&insideView&&!front)arandela19(L*(i/n-.5),3.05,-.1,2)
 local12(u,0,insideView?-.113:.113,insideView?3:1,()=>window11(0,1.18,0,h-.31,3))
 }
 })
 if(insideView)lados34[r===2&&X<nave34()?4:r].push(alta=>alta?parede():local12(X,0,Z,r,()=>baixa34(L,r===0&&Z===ez&&Math.abs(X-ex)<L/2?ex-X:null,a.finish?c:walls[d.wall||0],0x946547)));else parede()
 })
 }
 if(!insideView){
 // Unir vãos alinhados para não criar telhados transversais no meio da nave.
 let spans=clone11(low12()).sort((a,b)=>a.z-b.z),roofs=[]
 for(let a of spans){
 let match=roofs.find(q=>q.x===a.x&&q.w===a.w&&q.z+q.d===a.z&&tall(a)===tall(q)&&a.finish===q.finish)
 if(match)match.d+=a.d;else roofs.push(a)
 }
 for(let a of roofs){
 let [x,z,w,D]=rect12(a),h=tall(a),r=Math.min(4,w*[.215,.322,.464,.303][d.pitch||0]),c=tiles11[d.tile||0]
 local12(x,h,z,0,()=>{if(d.pitch===3)hipped11(w/2,D/2,0,r,c);else empena([colors11[d.stucco||0],ivory11,0xa5b295,0xd69474][a.finish||0],()=>roof(w,D,0,r,c))})
 }
 local12(ex,0,ez,0,()=>{
 const f=avanco17()
 for(let i=0;i<4;i++)B(0,.075*(i+1),.72-.17*i,4.1-.22*i,.15*(i+1),1.44-.34*i,0xb9a283,true)
 portal19(f)
 for(let j of [-1,1]){if(d.portal)col11(j*1.8,.48,.32+f,3.5,.3,ivory11)}
 if(d.portal===2)frontao28(4.32,f,4.5,1)
 cornija28(f,d.portal)
 cross(0,d.portal===2?5.62:4.6,.24+f,.6,gold)
 for(let j of [-1,1])if(at12(ex+j*3.227,ez-.18)&&!at12(ex+j*3.227,ez+.21)){const H=tall(at12(ex,ez-.5))-.32;B(j*2.26,H/2,.1,.24,H,.2,trim,true);B(j*2.26,.3,.13,.34,.6,.28,trim,true);B(j*2.26,H-.05,.12,.34,.13,.28,ivory11,true)}
 
 })
 }else{
 let a=get12('pres'),A=get12('altar')
 if(d.rail)for(let j of [-1,1]){
 let len=(j<0?axis12()-a.x:a.x+a.w-axis12())-1
 if(len<=0)continue
 local12(axis12()+j*(1+len/2),0,edge12()+.28,0,()=>{
 grade31(len,j,d)
 })
 }
 if(!d.screen&&at12(axis12(),A.z-.2)==null)cross(axis12(),3.42,A.z+.182,1.49,gold)
 if(d.apse&&at12(axis12(),A.z-.2))fundoAltar28(A.z+.02)
 if(d.apse===2)resplendor19(axis12(),4.2,A.z+.12,1.15);else if(d.apse)halo11(axis12(),4.268,A.z+.143,.5,gold,29)
 if(d.columns)for(const a of low12().filter(p=>p.k==='nave'))colunata28(a,d.columns===2)
 }
 for(let p of s.blocks.filter(upper12)){
 let [x,z,w,D]=rect12(p),pe=!insideView&&frente17(p),h=Math.max(...low12().filter(b=>crossRect11(rect12(b),rect12(p))).map(tall))
 if(!Number.isFinite(h))continue
 if(pe){D+=.62;z+=.31;w+=.12}
 local12(x,0,z,0,()=>{
 if(p.k==='coro'){
 return
 }
 if(insideView)return
 let dia=Math.min(w,D),c=[colors11[d.stucco||0],ivory11,0xa5b295,0xd69474][p.finish||0]
 if(p.k==='cupula'){
 // O tambor sobe o bastante para a cúpula aparecer acima da cumeeira.
 const larg=Math.max(...low12().filter(b=>crossRect11(rect12(b),rect12(p))).map(b=>b.w)),alto33=Math.max(0,Math.min(4,larg*[.215,.322,.464,.303][d.pitch||0])-1.7),h0=h
 C(0,h0+1+alto33/2,0,dia,3.1+alto33,dia,c,true);h+=alto33;C(0,h+2.56,0,dia+.237,.217,dia+.237,trim,true)
 turn11(0,h+2.669,0,dia,dia*.69,0x467369,dome11)
 if(d.dome===2){const y=h+2.6+dia*.69;C(0,y+.55,0,dia*.3,1.2,dia*.3,ivory11,true);for(let i=0;i<8;i++){const a=i*Math.PI/4;B(Math.sin(a)*dia*.153,y+.55,Math.cos(a)*dia*.153,.2,.8,.03,0x5f86a0,false,a)}C(0,y+1.2,0,dia*.36,.12,dia*.36,trim,true);turn11(0,y+1.25,0,dia*.3,dia*.24,0x467369,dome11);cross(0,y+1.7+dia*.24,0,.8,bronze11)}else cross(0,h+3.38+dia*.69,0,1,bronze11)
 }else{
 let y=h+3.13+(d.height||0)*1.32
 const y0=pe?0:h,porta=Math.abs(x-ex)<w/2+1&&Math.abs(z+D/2-ez)<.8
 local12(-x,0,-z,0,()=>oco19([x-w/2,x+w/2,y0,y,z-D/2,z+D/2],c,pe?V19:null))
 for(let j of [-1,1])for(let q of [-1,1]){
 B(j*(w/2-.076),(y0+y)/2,q*(D/2-.076),.232,y-y0,.233,trim,true)
 }
 if(pe){
 B(0,.29,0,w+.14,.58,D+.14,trim,true);B(0,h-.12,0,w+.14,.17,D+.14,trim,true)
 if(!porta)local12(0,1.35,D/2,0,()=>janela19(Math.min(1.1,w*.36),h-3.2,Math.round(x)+2))
 }
 for(let v of [y-.218,y+2.319])B(0,v,0,w+.136,.107,D+.136,ivory11,true)
 if(!d.clock&&w>2.45&&y-h>2.4)local12(0,y-1.9,D/2+.02,0,()=>janela19(.75,1,1))
 
 for(let i of [-1,1])for(let j of [-1,1])col11(i*(w/2-.244),y,j*(D/2-.244),2.47,.344,ivory11,trim)
 for(let v of [y,y+2.46])B(0,v,0,w+.24,.19,D+.24,trim,true)
 if(d.clock)relogio19(0,y-1.132,D/2)
 if(d.bell){B(0,y+2,0,w,.162,.23,walnut);turn11(0,y+.556,0,1.268,1.433,bronze11,bell11)}
 let top=dia*(d.spire===1?1.43:.855)
 if(d.spire===2)turn11(0,y+2.5,0,dia,top,slate,dome11)
 else put(pyramid11,0,y+2.51+top/2,0,1.52*w,top,1.52*D,slate,true,0,Math.PI/4)
 cross(0,y+3.13+top,0,1,gold)
 }
 })
 }
 if(insideView)santissimo19(axis12()-2.6,2.7,get12('altar').z+.1);else nave19(V19)
 if(insideView){climatiza31(level*.34+5.12);passagens28(4.5+level*.34);bake();monta34()}
}


// Portas e divisórias entre as salas ficam em passagens28.js.
const sacDoors12=()=>passa28().filter(p=>p.sac&&parede28(p))
const blockedWall12=(x,z,w=.44,d=.44)=>bateEscada34(x,z,w,d)||pilar17(x,z,w,d)||parou28(x,z,w,d)
function hanging12(x,z){
 if(!s.blocks)return half()[0]-.31
 let candidates=low12().filter(a=>z>=a.z+.55&&z<=a.z+a.d-.55&&!at12(a.x+a.w+.14,z)).map(a=>a.x+a.w-.31)
 return candidates.sort((a,b)=>Math.abs(a-x)-Math.abs(b-x))[0]??x
}
function procession12(){
 let end=edge12()+.36
 while(end<edge12()+15&&at12(-.57,end+.51)&&at12(.57,end+.51))end+=.25
 return end
}
