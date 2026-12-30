defs.trilha=['Caminho',1,1,4,'route']
// O número do revestimento fica gravado nas partidas. A ordem na tela vem de laneOrder16.
const lanes12=['Cascalho','Pedra','Tijolo','Terra','Asfalto'],lanePrice16=[4,6,8,2,10],laneOrder16=[3,1,4,0,2],laneColor16=['#cdba99','#c9bca6','#b97551','#b58c5f','#4d5053']
const pathKey12=(x,z)=>Math.floor(x)+','+Math.floor(z)
const routeMap12=()=>new Map([...s.items.filter(a=>a.type==='trilha').map(a=>[pathKey12(a.x,a.z),a]),...celasVia22()])
function roadIssue12(a){
 let x=a.x,z=a.z
 if(!owned(x,z))return 'Adquira o terreno antes de pavimentar.'
 if(z>13&&Math.abs(x)>1.96)return 'A cerca bloqueia esta faixa.'
 for(let b of s.items){
 if(inside(b)||['trilha','pedras','pergola','poste','via','luminaria'].includes(b.type))continue
 if(rectangles11(b).some(([X,Z,w,d],i)=>!(i===1&&!b.id)&&Math.abs(X-x)<w/2+.32&&Math.abs(Z-z)<d/2+.32))return 'No caminho: '+defs[b.type][0]+'.'
 }
 return ''
}
// Trecho contínuo do mesmo piso, para achar a largura e o sentido da pista.
function laneRun16(cells,x,z,u,v,style){let n=0;while(n<9&&cells.get(pathKey12(x+u*(n+1),z+v*(n+1)))?.style===style)n++;return n}
function paving12(){
 let cells=antigas22()
 if(!cells.size)return
 start()
 for(let a of cells.values()){
 let {x,z}=a,i=a.style||0
 if(i===3){
 // Terra batida: manchas que se misturam na grama, sem meio-fio.
 B(x,.018,z,1.04,.03,1.04,pick([0xb78f62,0xb38a5c,0xbc9467]))
 for(let k=0;k<3;k++)O(x+1.1*(random()-.5),.026,z+1.1*(random()-.5),.55+random()*.45,.03,.42+random()*.4,pick([0xc29c6e,0xae8557,0xb99164,0xa87e52]))
 if(random()<.4)G(x+.8*(random()-.5),.05,z+.8*(random()-.5),.09,.05,.08,0x8f7a60)
 continue
 }
 B(x,.028,z,1,.062,1,[0xbca27d,0x968570,0x92614c,0,0x4b4e51][i])
 if(!i)for(let j=0;j<8;j++)O(x+.78*(random()-.5),.061,z+.78*(random()-.5),.132,.031,.076,j%2?0xcdba99:0x967853)
 else if(i===4){
 for(let j=0;j<3;j++)B(x+.8*(random()-.5),.0605,z+.8*(random()-.5),.12+.2*random(),.002,.1+.15*random(),pick([0x54575a,0x45484b]))
 let l=laneRun16(cells,x,z,-1,0,4),r=laneRun16(cells,x,z,1,0,4),u=laneRun16(cells,x,z,0,-1,4),d=laneRun16(cells,x,z,0,1,4),W=l+r+1,D=u+d+1
 if(W>1&&W<5&&D>W&&!l&&Math.floor(z)%2===0)B(x+(W-1)/2,.063,z,.1,.004,.95,0xe9e2cf)
 else if(D>1&&D<5&&W>D&&!u&&Math.floor(x)%2===0)B(x,.063,z+(D-1)/2,.95,.004,.1,0xe9e2cf)
 }
 else if(i===1)for(let v=0;v<3;v++)for(let u=0;u<2;u++){let w=.36+.22*((v+u+Math.floor(x)+Math.floor(z))&1);B(x+(u?.5-w/2:-.5+(1-w)/2)-(u&&w>.5?.03:0),.066,z+v/3-.333,(u?w:1-w)-.03,.022,.3,pick([0xc9bca6,0xdac8b0,0xbba990,0xb3a794]))}
 else for(let v=0;v<4;v++)for(let u=0;u<2;u++)B(x+u*.5-.25,.065,z+v*.25-.375,.481,.016,.232,pick([0xaa6448,0xb97551,0xcd895d]))
 for(let k of [-1,1])for(let u of [0,1])if(!cells.has(pathKey12(x+k*u,z+k*(1-u))))B(x+.456*k*u,.079,z+.456*k*(1-u),u?.083:1,.079,u?1:.083,i===4?0xb9b6ac:0xe1d1ad)
 }
 bake()
}
// Preferir o percurso pavimentado quando as duas pontas têm acesso direto.
function preferRoad12(X,Z,after){
 let map=routeMap12()
 if(!map.size)return false
 function access(x,z){
 let near=[...map.values()].filter(a=>Math.hypot(x-a.x,z-a.z)<=2.45).sort((a,b)=>Math.hypot(a.x-x,a.z-z)-Math.hypot(b.x-x,b.z-z))
 return near.find(a=>{for(let i=1;i<=9;i++)if(blocked(x+(a.x-x)*i/9,z+(a.z-z)*i/9))return false;return true})
 }
 let from=access(ac,az),end=access(X,Z)
 if(!from||!end||blocked(X,Z))return false
 let q=[from],prev=new Map([[from,null]])
 for(let a of q){
 if(a===end){
 dest=[[X,Z]]
 for(let n=end;n;n=prev.get(n))dest.push([n.x,n.z])
 // Nas diagonais, corta os degraus enquanto a linha reta continuar no caminho.
 for(let i=0;i<dest.length-2;){let [a,b]=dest[i],[c,d]=dest[i+2],n=Math.ceil(Math.hypot(c-a,d-b)*4),livre=true;for(let k=1;k<n&&livre;k++){let x=a+(c-a)*k/n,z=b+(d-b)*k/n;livre=map.has(pathKey12(x,z))&&!blocked(x,z)}if(livre&&i)dest.splice(i+1,1);else i++}
 goal=after;dirty=true;return true
 }
 for(let [u,v] of [[1,0],[-1,0],[0,1],[0,-1]]){
 let n=map.get(pathKey12(a.x+u,a.z+v))
 if(n&&!prev.has(n)&&!blocked(n.x,n.z)){prev.set(n,a);q.push(n)}
 }
 }
 return false
}
function showcase12(){
 if(test10!=='vilarejo'&&!livreTeste31)return
 delete s.blocks
 s.design={};s.land=[1,2,3];s.stage=0;s.altar=0;s.serial=100;s.stock={};s.inventory={}
 s.items=[{type:'capela',x:0,z:-4.5,id:0,r:0},{type:'altar',x:0,z:-4.8,id:1,r:0}]
 let add=(type,x,z,lv=0,style=0,r=0)=>s.items.push({type,x,z,lv,style,r,id:s.serial++})
 for(let x of [-2,2])for(let z of [-1,1,3])add('banco',x,z)
 add('sala',-14,-5,2);add('casa',12,-6,1,0)
 add('retiro',22,-5,2,1);add('oficina',-24,-4,2)
 add('estacionamento',-15,10,2,1);add('parque',14,10,2)
 add('pergola',-7,5,2);add('pergola',7,5,1,1)
 for(let x=-24;x<24;x++)for(let z=-3;z<14;z++){
 if(z===4||z===5||Math.abs(x+.5)<1||(z<8&&Math.abs(x+.5+14)<1)||z<5&&[-24,-14,12,22].some(i=>Math.abs(x+.5-i)<1)){
 let a={type:'trilha',x:x+.5,z:z+.5,r:0,style:1}
 if(!roadIssue12(a)&&!blocked11(church(),a.x,a.z))add('trilha',a.x,a.z,0,1)
 }}
 stagePlace(false);open11('out','objects');studio.cat=2;studio.target.set(0,0,1);studio.span=62;draw11()
}
function compact12(){
 let out=[],sums=new Map()
 for(let a of bills11()){
 if(a[3]!=='road'){out.push(a);continue}
 let total=sums.get(a[0])||[0,0];total[0]++;total[1]+=a[1];sums.set(a[0],total)
 }
 for(let [k,[n,c]] of sums)out.push([k+' · '+n+' m²',c])
 return out
}
