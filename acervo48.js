// Ilustrações dos padroeiros e dos andores. Cada peça usa a chave da devoção da partida.
const Acervo48=(()=>{
 const folhas=new Map(),telas=new Map()
 function indice(k){return Math.max(0,todos45.findIndex(q=>q[0]===k))}
 function retrato(k,grande=false){
 const i=indice(k),p=Math.floor(i/9)+2,a=i%9
 return '<i role="img" aria-label="'+todos45[i][1]+'" class="pad48'+(grande?' destaque48':'')+'" style="background-image:url(arte48-'+p+'.webp);background-position:'+(a%3*50)+'% '+(Math.floor(a/3)*50)+'%"></i>'
 }
 function estampa(k,g,x,y,w,h,feito){
 const i=indice(k),n=Math.floor(i/9)+2,j=i%9
 let ima=folhas.get(n)
 if(!ima){ima=new Image();folhas.set(n,ima);ima.src='arte48-'+n+'.webp'}
 const pinta=()=>{
 const X=ima.width/3,Y=ima.height/3
 g.drawImage(ima,X*(j%3)+5,Y*Math.floor(j/3)+5,X-10,Y-10,x,y,w,h)
 feito();dirty=true
 }
 if(ima.naturalWidth)pinta();else ima.addEventListener('load',pinta,{once:true})
 }
 function painel(k){
 if(telas.has(k))return telas.get(k)
 const c=document.createElement('canvas');c.width=384;c.height=480
 const g=c.getContext('2d'),t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8
 const m=new T.PlaneGeometry()
 m.userData.finish=new T.MeshBasicMaterial({map:t,side:T.DoubleSide})
 estampa(k,g,0,0,c.width,c.height,()=>t.needsUpdate=true)
 telas.set(k,m);return m
 }
 function andor(pd,dy=0){
 const dourado=0xc79645,escuro=0x623621,fundo=0x591d29,iv=0xf5e6c7
 for(let j of [-1,1])B(j*.42,1.26+dy,0,.067,.079,3,escuro,true)
 for(const [w,d,y,h,c] of [[1.1,1.4,1.306,.09,escuro],[1.07,1.37,1.37,.038,dourado],[1,1.3,1.431,.09,fundo],[1.04,1.34,1.498,.046,dourado],[.85,1.14,1.533,.033,iv]])B(0,y+dy,0,w,h,d,c)
 const y=2.115+dy
 B(0,y,0,.775,1.04,.112,escuro,true)
 for(let j of [-1,1]){
 put(painel(pd.k),0,y,j*.061,.702,.871,1,0xffffff,false,0,j<0?Math.PI:0)
 for(let l of [-1,1]){
 B(.363*l,y,j*.07,.035,.956,.033,dourado)
 B(0,y+.455*l,j*.07,.744,.039,.033,dourado)
 for(let n=0;n<15;n++)O(l*.364,y-.415+n*.059,j*.09,.026,.026,.022,iv)
 }
 beam(-.418,y+.489,j*.044,0,y+.648,j*.044,.037,dourado)
 beam(.418,y+.489,j*.044,0,y+.648,j*.044,.037,dourado)
 }
 B(0,y+.69,0,.025,.18,.03,dourado);B(0,y+.72,0,.123,.025,.03,dourado)
 for(let i=0;i<30;i++){
 const a=i*Math.PI/15,x=.462*Math.cos(a),z=.591*Math.sin(a),h=1.568+dy+.024*Math.sin(7*a)
 O(x,h-.044,z,.165,.132,.172,0x53683b)
 for(let j=0;j<6;j++)O(x+.043*Math.sin(j*1.047),h,z+.042*Math.cos(j*1.047),.062,.087,.068,[iv,0xd58175,iv,0x963446][i%4])
 O(x,h+.036,z,.04,.042,.04,dourado)
 }
 for(const x of [-.349,.349])for(const z of [-.42,.42]){
 C(x,1.646+dy,z,.059,.177,.059,dourado);C(x,1.733+dy,z,.135,.028,.135,dourado)
 C(x,1.862+dy,z,.046,.257,.046,iv);flame15(x,2.02+dy,z,.54)
 }}
 return {andor,painel,retrato,estampa}
})()

