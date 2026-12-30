// The save references a local image by ID. Test games keep files only in memory.
const names14=['Nogueira','Ouro barroco','Marfim e pérolas','Ébano e bronze'],photos14=new Map()
let db14
async function photo14(id,blob){
 if(dev13&&(blob||photos14.has(id))){if(blob)photos14.set(id,blob);return photos14.get(id)}
 db14??=new Promise((ok,no)=>{
 let req=indexedDB.open('terra-de-fe-galeria',1)
 req.onupgradeneeded=()=>req.result.createObjectStore('quadros')
 req.onsuccess=()=>ok(req.result);req.onerror=()=>no(req.error)
 }).catch(e=>{db14=null;throw e})
 const db=await db14
 return new Promise((ok,no)=>{
 let tx=db.transaction('quadros',blob?'readwrite':'readonly'),store=tx.objectStore('quadros')
 let req=blob?store.put(blob,id):store.get(id)
 tx.oncomplete=()=>ok(req.result);tx.onabort=()=>no(tx.error)
 })
}
function frameControls14(a){
 return b11(icon('image')+' Pinturas sacras','galeria26','','','full11')+'<div class=opt11><strong>Moldura</strong><div>'+names14.map((name,i)=>b11(name,'moldura',i,'',(a.style||0)===i?'sel11':'')).join('')+'</div><label class=photo14>'+(a.picture?'Trocar por imagem do dispositivo':'Enviar imagem do dispositivo')+'<input type=file accept="image/*" onchange="upload14(this)"></label><small>Somente neste navegador. Confirme a decoração para guardar.</small>'+(a.picture?b11('Remover imagem','apagarFoto','','','full11'):'')+'</div>'
}
function editFrame14(a,cmd,k){
 if(a?.type!=='quadro')return
 mark11()
 if(cmd==='moldura')a.style=+k
 else delete a.picture
 draw11()
}
async function upload14(input){
 const f=input.files[0],t=studio,a=selected11()
 if(!f||a?.type!=='quadro')return
 try{
 let bitmap=await createImageBitmap(f),c=document.createElement('canvas'),scale=Math.min(1,1200/Math.max(bitmap.width,bitmap.height))
 c.width=Math.max(1,Math.round(bitmap.width*scale));c.height=Math.max(1,Math.round(bitmap.height*scale))
 c.getContext('2d').drawImage(bitmap,0,0,c.width,c.height);bitmap.close()
 const id=crypto.randomUUID(),blob=await new Promise(ok=>c.toBlob(ok,'image/webp',.93))
 if(!blob)throw Error('image')
 await photo14(id,blob)
 if(t!==studio||!s.items.includes(a))return
 mark11();a.picture=id;draw11()
 }catch(e){input.value='';modal('Imagem indisponível',card('Não foi possível abrir ou guardar a imagem.','Tente um arquivo JPEG, PNG ou WebP e confira o armazenamento do navegador.'))}
}
async function attach14(target,id){
 if(Galeria26.indice(id)>=0)return
 try{
 let blob=await photo14(id)
 if(!blob||!target.parent)return
 let pic=await createImageBitmap(blob,{imageOrientation:'flipY'})
 if(!target.parent||target.parent!==root){pic.close();return}
 const map=new T.Texture(pic);map.colorSpace=T.SRGBColorSpace;map.needsUpdate=true;map.addEventListener('dispose',()=>pic.close())
 let scale=Math.min(.785/pic.width,1.303/pic.height)
 let mesh=new T.Mesh(new T.PlaneGeometry(scale*pic.width,scale*pic.height),new T.MeshBasicMaterial({map,transparent:true}))
 mesh.position.set(0,2.237,.077);mesh.userData.custom=true;mesh.userData.picture=id;target.add(mesh)
 dirty=true;if(studio)render11()
 }catch(e){console.warn('Quadro indisponível',e)}
}
function frame14(a){
 const i=a.style||0,body=[walnut,0xad712e,0xeadebc,0x312729][i],accent=[0xd3a671,leaf11,0xfff8e8,0xc78145][i],y=2.237
 const pintura=a.picture?Galeria26.indice(a.picture):Math.abs(a.id||0)%13 // sem escolha, uma pintura do catálogo
 if(pintura>=0)put(Galeria26.tela(pintura),0,y,.078,.794,1.323,1,0xffffff)
 B(0,y,0,.994,1.53,.088,body,true)
 B(0,y,.053,.836,1.354,.031,0xf6eddb)
 for(let side of [-1,1]){
 for(let [offset,z,r,c] of [[.472,.065,.049,body],[.488,.086,.013,accent],[.434,.077,.033,i===1?leaf11:body],[.405,.093,.019,accent]]){
 B(side*offset,y,z,r,2*offset+.529,r,c)
 B(0,y+side*(offset+.264),z,2*offset,r,r,c)
 }
 if(i===2||i===1){
 for(let j=-13;j<=13;j++)O(side*.451,y+j*.049,.106,.027,.032,.025,accent)
 for(let j=-8;j<=8;j++)O(j*.048,y+side*.715,.106,.031,.027,.025,accent)
 }
 for(let d of [-1,1]){
 let x=.448*side,v=y+.709*d
 if(i===1){
 for(let k=0;k<8;k++)O(x+.048*Math.cos(k*.785),v+.048*Math.sin(k*.785),.118,.097,.035,.044,leaf11,false,0,0,k*.785)
 O(x,v,.14,.062,.062,.036,bronze11)
 }else if(i===3){
 B(x,v,.106,.083,.083,.025,accent,false,0,0,.785)
 B(x,v,.124,.048,.048,.019,body,false,0,0,.785)
 }else O(x,v,.108,.052,.052,.027,accent)
 }
 if(i===1)for(let k=-3;k<=3;k++)O(.043*k,y+side*.761,.115,.048,.177-.033*Math.abs(k),.05,leaf11,false,0,0,-side*k*.34)
 }
}

const pearl14=new T.SphereGeometry(.5,28,20),ring14=new T.TorusGeometry(.5,.017,8,56)
function pearl(x,y,z,w,h,d,c,rx=0,ry=0,rz=0){put(pearl14,x,y,z,w,h,d,c,false,rx,ry,rz)}
function limb14(x,y,z,a,b,c,r,color){
 let v=new V(a-x,b-y,c-z),h=v.length(),rot=new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(new V(0,1,0),v.normalize()),'YXZ')
 pearl((x+a)*.5,(y+b)*.5,(z+c)*.5,r,h+r*.5,r,color,rot.x,rot.y,rot.z)
}
function scale14(x,y,z,k,fn){
 local12(x,y,z,0,()=>{transform12.scale(new V(k,k,k));fn()})
}
function cross14(x,y,z,k,gilt){
 scale14(x,y,z,k,()=>{
 const wood=0x482519,m=0xeed49c
 for(let [d,w,h,c] of [[0,.107,1.15,wood],[.031,.089,1.133,gilt],[.037,.068,1.11,wood]]){
 B(0,0,d,w,h,.058,c);B(0,.192,d,.789,w,.062,c)
 }
 for(let [u,v,ang] of [[0,.558,0],[0,-.558,Math.PI],[.38,.192,-1.571],[-.38,.192,1.571]]){
 for(let j of [-1,0,1]){
 let a=ang+j*1.571
 pearl(u-.046*Math.sin(a),v+.046*Math.cos(a),.051,.071,.071,.041,gilt)
 }
 B(u,v,.071,.078,.078,.018,gilt,false,0,0,.785)
 pearl(u,v,.084,.045,.045,.021,0x8b3221)
 }
 put(ring14,0,.213,.079,.162,.162,.162,leaf11)
 B(0,.396,.076,.178,.065,.014,m)
 for(let [a,b,u,v] of [[-6,-2,-6,2],[-4,-2,-4,2],[-4,2,-1,-2],[-1,-2,-1,2],[1,-2,1,2],[1,2,3,2],[3,2,3,0],[1,0,3,0],[1,0,3,-2],[6,-2,6,2]])beam(a*.011,.396+b*.01,.088,u*.011,.396+v*.01,.088,.007,wood)
 // Corpo esculpido (esculturas/corpus.js): braços na altura da travessa, pés acima da base.
 const ESC=.4;put(santos19.geo('corpus',0),0,.2-1.6*ESC,.118,ESC,ESC,ESC,0xffffff)
 })
}
// Flowing garments, with a separate open surface for the outer mantle.
const cloth14=new Map()
function drape14(kind,tint){
 if(!cloth14.has(kind)){
 let pts=[],tri=[],wide=64,rows=36
 const shape=[
 [[0,.191,.112],[.24,.146,.093],[.56,.097,.08],[.76,.132,.087],[.88,.16,.079],[1,.055,.047]],
 [[0,.236,.142],[.19,.205,.129],[.51,.145,.121],[.71,.192,.11],[.87,.189,.098],[1,.07,.07]],
 [[0,.164,.121],[.42,.121,.094],[.78,.113,.11],[.91,.089,.091],[.98,.059,.061],[1,.009,.019]]][kind]
 for(let j=0;j<=rows;j++){
 let u=j/rows,i=Math.max(1,shape.findIndex(([t])=>t>=u)),[lo,x0,z0]=shape[i-1],[hi,x1,z1]=shape[i],v=(u-lo)/(hi-lo)
 for(let l=0;l<=wide;l++){
 let f=l/wide,t=f*Math.PI*2
 if(kind===1)t=.76+.25*Math.cos(8*u)+f*(Math.PI*2-1.59-.32*Math.cos(8*u))
 if(kind===2)t=1.06*(1-u**12)+f*(Math.PI*2-2.12*(1-u**12))
 let wave=1+(.12-.07*u)*Math.sin(12*t+u*3)+.04*Math.cos(21*t-u*5)
 let x=Math.sin(t)*(x0+v*(x1-x0))*wave+.022*Math.sin(u*5)
 let z=Math.cos(t)*(z0+v*(z1-z0))*wave+.023*Math.sin(u*4)
 let y=u*(kind===2?.435:.88)+.013*Math.cos(t*5)*(1-u)+(kind===1?.041*Math.sin(2*t)*(1-u):0)
 pts.push(x,y,z)
 if(l&&j){let n=j*(wide+1)+l;tri.push(n-wide-2,n-wide-1,n,n-wide-2,n,n-1)}
 }
 }
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pts,3));g.setIndex(tri);g.computeVertexNormals();cloth14.set(kind,g)
 }
 let g=cloth14.get(kind)
 put(g,0,kind===2?.723:.127,0,1,1,1,tint)
 if(kind){
 let p=g.attributes.position
 for(let a of [0,64])for(let i=a;i<36*65;i+=65)beam(p.getX(i),p.getY(i)+(kind===2?.723:.127),p.getZ(i),p.getX(i+65),p.getY(i+65)+(kind===2?.723:.127),p.getZ(i+65),.009,leaf11)
 }
}
function saint14(x,y,z,j,color){
 let mary=j<0,skin=color?0xe2ab82:0xeed9b6,hair=color?0x492b20:0xb39468,robe=!color?ivory11:mary?0xf8edcc:0x55674e,mantle=!color?0xdec799:mary?0x335c89:0x915031
 local12(x,y,z+.083,0,()=>{
 turn11(0,0,0,.435,.099,bronze11,foot11)
 C(0,.092,0,.456,.024,.385,leaf11)
 for(let k=-2;k<=2;k++)pearl(k*.068,.123,.042,.137,.083,.148,ivory11)
 if(mary)for(let k=-9;k<=9;k++)pearl(k*.02,.136+.0014*k*k,.151,.042,.044-.003*Math.abs(k),.033,leaf11)
 drape14(0,robe);drape14(1,mantle)
 let hx=-.022,hy=1.052
 put(ring14,hx,hy+.021,-.053,.336,.336,.336,leaf11)
 if(mary)for(let k=0;k<12;k++)B(hx+.165*Math.cos(k*.524),hy+.021+.165*Math.sin(k*.524),-.05,.025,.025,.009,leaf11,false,0,0,.785)
 pearl(hx,.958,.015,.088,.143,.087,skin)
 pearl(hx,hy,.021,.158,.196,.153,hair)
 pearl(hx,hy-.022,.05,.131,.188,.139,skin,.18,0,j*.09)
 for(let q of [-1,1]){
 for(let k=0;k<4;k++)pearl(hx+q*(.069-.002*k),hy+.041-.038*k,.037,.037,.084,.068,hair,0,0,q*(.26-.16*k))
 pearl(hx+q*.03,hy-.024,.115,.033,.005,.007,hair,0,0,.12*q)
 pearl(hx+q*.029,hy-.011,.113,.039,.005,.008,hair,0,0,-.15*q)
 }
 pearl(hx,hy-.042,.118,.017,.039,.023,skin,-.3)
 pearl(hx,hy-.069,.111,.032,.007,.01,color?0x9f5740:bronze11)
 if(mary){
 drape14(2,robe)
 pearl(hx,1.129,.038,.18,.078,.167,robe)
 for(let q of [-1,1]){limb14(hx+.073*q,1.126,.049,hx+.112*q,.964,.036,.046,robe)
 limb14(hx+.106*q,.992,.045,hx+.133*q,.9,.074,.037,robe)}
 for(let q of [-1,1]){
 limb14(q*.121,.894,0,q*.158,.658,.104,.098,mantle)
 limb14(q*.16,.65,.105,q*.045,.776,.165,.087,robe)
 limb14(q*.047,.772,.168,q*.011,.854,.174,.035,skin)
 for(let f=0;f<4;f++)limb14(q*.014,.837,.155+f*.009,q*.009,.881-f*.005,.156+f*.009,.009,skin)
 }
 pearl(0,.915,.095,.044,.047,.022,leaf11)
 }else{
 pearl(hx,.962,.075,.116,.108,.086,hair,.21)
 for(let u=-3;u<=3;u++)pearl(hx+u*.015,.946+.003*u*u,.101,.024,.081,.033,hair,.25,0,-u*.09)
 for(let q of [-1,1])pearl(hx+q*.021,.975,.116,.054,.017,.018,hair,0,0,-q*.35)
 limb14(.12,.891,.01,.193,.659,.075,.109,mantle)
 limb14(.188,.649,.073,.009,.755,.181,.101,robe)
 pearl(.012,.747,.198,.095,.052,.045,skin,0,0,.25)
 limb14(-.135,.887,.01,-.17,.644,.086,.114,mantle)
 limb14(-.169,.649,.082,-.19,.763,.153,.076,robe)
 pearl(-.19,.777,.161,.05,.071,.042,skin)
 beam(-.168,.481,.171,-.217,1.007,.159,.011,0x51643e)
 for(let q of [-1,1]){pearl(-.206+q*.026,.903,.167,.019,.12,.024,0x78905b,0,0,-q*.44)
 for(let k=-1;k<=1;k++)pearl(-.214+q*.024+k*.017,1+q*.033,.156,.027,.076,.032,ivory11,0,0,-k*.55)}
 put(ring14,.132,.938,.092,.171,.171,.171,leaf11)
 pearl(.113,.813,.157,.139,.191,.11,ivory11,0,0,-.25)
 for(let q of [-1,1]){
 limb14(.102,.756,.171,.055+q*.031,.721,.189,.048,skin)
 limb14(.055+q*.031,.721,.189,.072+q*.032,.674,.194,.031,skin)
 pearl(.065+q*.032,.668,.2,.039,.022,.043,skin)
 }
 pearl(.136,.936,.155,.131,.14,.125,color?0xaa7040:bronze11)
 pearl(.128,.918,.179,.112,.127,.11,skin)
 for(let q of [-1,1])pearl(.128+q*.021,.915,.229,.017,.005,.005,hair)
 limb14(.063,.858,.17,.008,.898,.158,.032,skin)
 limb14(.166,.857,.162,.209,.899,.174,.034,skin)
 }
 })
}
const carvedShapes14=new Map()
function carved14(name,rings,color){
 if(!carvedShapes14.has(name)){
 let p=[],idx=[]
 rings.forEach(([y,w,d,x,z],i)=>{
 for(let j=0;j<=36;j++){
 let a=Math.PI*j/18,k=name==='linen'?1+.08*Math.sin(9*a+i*.7):1
 p.push(x+w*Math.sin(a)*k,y,z+d*Math.cos(a)*k)
 let n=p.length/3-1
 if(i&&j)idx.push(n-38,n-1,n,n-38,n,n-37)
 }
 })
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(idx);g.computeVertexNormals()
 carvedShapes14.set(name,g)
 }
 put(carvedShapes14.get(name),0,0,0,1,1,1,color)
}
