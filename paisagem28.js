// Vegetação em volumes 3D. Os modelos e as texturas são compartilhados entre instâncias.
const Paisagem28=(()=>{
 const tau=Math.PI*2,{cos,sin}=Math
 function sorte(seed){let n=seed|0;return ()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296)}
 function textura(n,pintar){
 const c=document.createElement('canvas');c.width=c.height=n;pintar(c.getContext('2d'),n)
 const m=new T.CanvasTexture(c);m.colorSpace=T.SRGBColorSpace;m.wrapS=m.wrapT=T.RepeatWrapping;m.anisotropy=4;return m
 }
 const folhagem=textura(256,(c,n)=>{
 const r=sorte(137);c.fillStyle='#dddcd9';c.fillRect(0,0,n,n)
 for(let i=0;i<370;i++){
 let x=r()*n,y=r()*n,t=r()*tau,b=3+r()*5
 for(let j=-1;j<=1;j++)for(let k=-1;k<=1;k++){
 const X=x+j*n,Y=y+k*n;if(X<-26||X>n+26||Y<-26||Y>n+26)continue
 for(let l=0;l<5;l++){
 let a=t+l*1.35,u=X+cos(a)*b,v=Y+sin(a)*b
 c.fillStyle=l<2?'#6e76754a':l===2?'#ffffff85':'#ffffeb42'
 c.beginPath();c.ellipse(u,v,b*1.09,b*.54,a,0,tau);c.fill()
 }
 }
 }
 })
 const copaMat=new T.MeshLambertMaterial({map:folhagem,vertexColors:true,side:T.DoubleSide})
 const folhaMat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 function malha(p,n,uv,col,idx,mat){
 let g=new T.BufferGeometry()
 for(const [k,v,d] of [['position',p,3],['normal',n,3],['uv',uv,2],['color',col,3]])if(v.length)g.setAttribute(k,new T.Float32BufferAttribute(v,d))
 if(idx.length)g.setIndex(idx);g.userData.finish=mat;return g
 }
 // Um tufo irregular com reentrâncias, sombra interna e folhas salientes no contorno.
 function tufo(id,leve=false){
 let r=sorte(938*id+729),p=[],n=[],uv=[],col=[],idx=[],fase=r()*tau
 // A copa é uma nuvem de bolas: cada direção vai até a bola mais saliente, e a sombra fica nas dobras entre elas.
 const bolas=[[0,.03,0,.4]];for(let i=0;i<7;i++){const a=i*2.4+fase,y=.27-.075*i+.05*r(),q=Math.sqrt(Math.max(.02,.085-y*y*.55));bolas.push([cos(a)*q*1.02,y,sin(a)*q*1.02,.19+.055*r()])}
 let dona=bolas[0],dobra=0
 const ponto=(a,t)=>{
 const d=[cos(a)*cos(t),sin(t),sin(a)*cos(t)];let f=0,g=0
 for(const q of bolas){const k=d[0]*q[0]+d[1]*q[1]+d[2]*q[2],e=k*k-(q[0]*q[0]+q[1]*q[1]+q[2]*q[2])+q[3]*q[3];if(e<0)continue;const v=k+Math.sqrt(e);if(v>f){g=f;f=v;dona=q}else if(v>g)g=v}
 dobra=clamp((f-g)*14,0,1);return d.map(v=>v*f)
 }
 const L=leve?14:20,H=leve?8:12
 for(let j=0;j<=H;j++)for(let k=0;k<=L;k++){
 let t=(j/H-.5)*Math.PI,a=tau*k/L
 const [x,y,z]=ponto(a,t),v=new V(x-dona[0]*.8,y-dona[1]*.8+.05,z-dona[2]*.8).normalize(),l=(.5+.68*(y+.5)+.1*v.y)*(.8+.2*dobra)
 p.push(x,y,z);n.push(v.x,v.y,v.z);uv.push(k/L*1.65,j/H*.97);col.push(l,l,l*.93+.08)
 let m=j*(L+1)+k;if(j<H&&k<L)idx.push(m,m+L+1,m+1,m+1,m+L+1,m+L+2)
 }
 const corpo=malha(p,n,uv,col,idx,copaMat)
 p=[];n=[];uv=[];col=[];idx=[]
 for(let j=0;j<(leve?10:32);j++){
 const a=j*2.4,t=Math.asin(r()*1.83-.84),v=new V(...ponto(a,t)),u=v.clone().normalize(),lateral=new V(-sin(a),0,cos(a)),cima=new V().crossVectors(lateral,u)
 for(let q=0;q<4;q++){
 let ang=q*1.68+fase,dir=lateral.clone().multiplyScalar(cos(ang)).addScaledVector(cima,sin(ang)),larg=new V().crossVectors(u,dir)
 const o=v.clone().addScaledVector(u,-.052),l=.09+r()*.064,meio=o.clone().addScaledVector(dir,l*.5).addScaledVector(u,.051)
 const ponta=o.clone().addScaledVector(dir,l).addScaledVector(u,.037+r()*.045);ponta.y-=.027
 const f=.78+r()*.5+u.y*.34,normal=u.clone().addScaledVector(dir,.26).addScaledVector(new V(0,1,0),.48).normalize()
 let m=p.length/3
 for(const pt of [o,meio.clone().addScaledVector(larg,.038),ponta,meio.clone().addScaledVector(larg,-.039)]){
 p.push(...pt.toArray());n.push(...normal.toArray());col.push(f*1.08,f,f*.92)
 }
 idx.push(m,m+2,m+1,m,m+3,m+2)
 }
 }
 return [corpo,malha(p,n,uv,col,idx,folhaMat)]
 }
 const tufos=[0,1,2].map(i=>tufo(i)),leve28=tufo(7,true)
 function ramo(x,y,z,w,h,d,c,v=0,miudo=false){
 const [a,b]=miudo?leve28:tufos[Math.floor(Math.abs(x*29+z*11+y*9))%3]
 put(a,x,y,z,w,h,d,c,false,0,v)
 if(!miudo)put(b,x,y,z,w,h,d,c,false,0,v)
 }
 const tronco=new T.CylinderGeometry(.29,.5,1,8)
 tronco.userData.finish=new T.MeshLambertMaterial({map:textura(128,(c,n)=>{
 let r=sorte(19);c.fillStyle='#efe5d8';c.fillRect(0,0,n,n)
 for(let i=0;i<130;i++){const x=r()*n,y=r()*n;c.fillStyle=i%3?'#5948424c':'#fffbce55';c.fillRect(x,y,1+r()*3,r()*42)}
 })})
 function galho(x,y,z,u,v,w,grossura,cor){
 const d=new V(u-x,v-y,w-z),h=d.length(),e=new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(new V(0,1,0),d.normalize()),'YXZ')
 put(tronco,(x+u)/2,(y+v)/2,(z+w)/2,grossura,h,grossura,cor,false,e.x,e.y,e.z)
 }
 const verdes=[
 [0x4e725d,0x719569,0x98b980],[0x587963,0x759579,0x9fba89],
 [0x63784d,0x8d9f5e,0xb4c57c],[0x527267,0x759782,0x93b59b],
 [0x745f5e,0xc88883,0xe9b0a0],[0x4b7052,0x628c57,0x87ae68]]
 function arvore(x,z,k=1,fruta=false,bairro=false){
 const r=sorte(Math.round(x*1731+z*32717+k*713)),a=r()*tau,tipo=fruta?5:r()<.058?4:Math.floor(r()*4)
 const longe=bairro||Math.abs(z)>16||Math.abs(x)>20||(yard()&&Math.max(Math.abs(x),Math.abs(z))>9),cor=verdes[tipo],alto=k*(tipo===3?1.16:tipo===2?.88:1),largo=k*(tipo===3?.71:tipo===2?1.07:.96)
 if(tipo===3&&r()<.61){
 galho(x,0,z,x,2*k,z,k*.34,0x796149)
 for(let j=0;j<8;j++){
 const a=j*2.4,b=k*(1.83-.176*j)
 ramo(x+.16*cos(a)*b,(1.72+j*.592)*k,z+.15*sin(a)*b,b,1.91*k,b,cor[j<3?0:j<7?1:2],a,longe)
 }return
 }
 const casca=tipo===3?0x85705a:0x70503a,dx=.2*k*cos(a),dz=.2*k*sin(a)
 galho(x,0,z,x+dx,1.56*alto,z+dz,k*.44,casca)
 galho(x+dx,1.46*alto,z+dz,x-dx,3.55*alto,z-dz,.29*k,casca)
 for(let j=0;j<5;j++){
 const ang=a+j*2.4,X=cos(ang),Z=sin(ang),b=1.21+r()*.32
 if(!bairro){
 const ax=x+X*.245*k,az=z+Z*.245*k
 galho(x+dx*.16,.34*alto,z+dz*.16,ax,.073*k,az,.208*k,casca)
 galho(ax,.073*k,az,x+X*.63*k,-.038*k,z+Z*.63*k,.112*k,casca)
 }
 const u=x+X*b*largo,v=z+Z*b*largo,Y=alto*(2.43+r()*.72)
 const mx=x+X*.76*largo,mz=z+Z*.76*largo
 galho(x+dx,1.39*alto,z+dz,mx,Y*.72,mz,.203*k,casca)
 galho(mx,Y*.72,mz,u,Y,v,.121*k,casca)
 if(!bairro)galho(mx,Y*.72,mz,u-Z*.51*k,Y+.08,v+X*.51*k,.084*k,casca)
 ramo(u,Y,v,1.58*largo,(1.24+r()*.64)*alto,1.64*largo,cor[j%2],ang,longe)
 if(!longe)ramo(u-Z*.42*k,Y+.34*alto,v+X*.42*k,largo,alto,largo,cor[1],ang,true)
 if(fruta)for(let f=0;f<4;f++){
 const q=ang+(r()-.5)*2.9
 O(u+.792*largo*cos(q),Y+(.22-r()*.55)*alto,v+.792*largo*sin(q),.239*k,.239*k,.237*k,f%2?0xe3a146:0xd88139)
 }
 }
 for(let j=0;j<4;j++){
 const ang=a+j*1.57
 ramo(x+cos(ang)*.72*largo,(3.45+r()*.54)*alto,z+sin(ang)*.72*largo,1.98*largo,1.85*alto,1.94*largo,cor[1+(j%3===0?1:0)],ang,longe)
 }
 ramo(x-dx,4.26*alto,z-dz,1.78*largo,1.53*alto,1.85*largo,cor[2],a,longe)
 }
 function arbusto(x,z,k,i=0){
 for(let j=0;j<3;j++)ramo(x+(j-1)*k*.36,(j===1?.52:.37)*k,z+sin(j*4)*.16*k,.95*k,(j===1?1:.72)*k,.94*k,verdes[i][j===1?1:0],j)
 }

 // Folhas dobradas e pétalas com nervura central.
 const lamina=(()=>{
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute([0,0,0,-.5,.46,.16,0,.5,.32,.5,.46,.16,0,1,.17],3))
 g.setIndex([0,2,1,0,3,2,1,2,4,2,3,4]);g.computeVertexNormals()
 g.userData.finish=new T.MeshLambertMaterial({side:T.DoubleSide});return g
 })()
 function roseta(x,y,z,t,cor,n=8,abertura=1.28){
 for(let i=0;i<n;i++){
 const a=i*tau/n,h=t*(1+.17*sin(i*4))
 put(lamina,x,y,z,h*.63,h,h,i%3?cor:shade18(cor),false,abertura+.16*sin(i*9),a)
 }
 }
 function flor(x,y,z,k,cor){
 roseta(x,y,z,k,cor,7,1.08)
 roseta(x,y+.018,z,k*.7,0xffedca,5,.81)
 O(x,y+.057*k/.12,z,k*.68,k*.58,k*.68,0xd1a355)
 }
 const botao=[0xe6a29b,0xfff3d7,0xe9b579]
 function jardim(i,w,d,h){
 B(0,h*.5,0,w-.06,h,d-.06,0xc4ab8b,true)
 B(0,h,0,w,.071,d,0xe0cbaa,true)
 B(0,h+.039,0,w-.16,.03,d-.16,0x75533e)
 const r=sorte(47)
 for(let j=0;j<Math.ceil(w*5);j++){
 let x=(r()-.5)*(w-.43),z=(r()-.5)*(d-.38),y=h+.05,t=.22+r()*.15
 roseta(x,y,z,.25,j%2?0x678155:0x6c956a,8,.99)
 galho(x,y,z,x,y+t,z,.029,0x506f4c);flor(x,y+t,z,.08+r()*.038,botao[i])
 }
 }
 function horta(l,i){
 for(let j=-1;j<=1;j++){
 const cx=j*1.27
 B(cx,.127,0,1.07,.23,2.77,0x70513e)
 for(const a of [-1,1]){
 B(cx+.54*a,.135,0,.067,.27,2.79,0x996c4b,true)
 B(cx,.135,a*1.405,1.14,.27,.069,0xa57957,true)
 for(const b of [-1,1])B(cx+.51*a,.16,b*1.33,.113,.32,.114,0x815a40)
 }
 for(let b=0;b<6;b++)for(let a of [-1,1]){
 let x=cx+.24*a,z=(b-2.5)*.447
 roseta(x,.235,z,.242,b%2?0x658955:0x8caa69,8,1.02)
 roseta(x,.255,z,.17,0x91b06c,6,.5)
 if(i)for(let p=0;p<2;p++)O(x+.079*(p?1:-1),.382,z+p*.04,.154,.154,.151,i===1?0xc16a4a:0xda9543)
 }
 }
 if(l){
 for(const a of [-1,1])for(const b of [-1,1]){
 B(a*1.84,.85,b*1.34,.099,1.7,.099,0x936c4c,true)
 beam(a*1.84,1.23,b*1.34,a*1.38,1.7,b*1.34,.076,0x936c4c)
 }
 for(let a of [-1,1]){B(0,1.7,a*1.34,3.82,.11,.114,0x926747,true);B(1.84*a,1.7,0,.112,.11,2.7,0x926747,true)}
 for(let j=-5;j<=5;j++)B(j*.35,1.69,0,.028,.028,2.65,0x705e42)
 }
 if(l===2){
 for(let a of [-1,1]){
 for(let b=-2;b<=2;b++)beam(a*1.84,1.735,b*.68,0,2.49,b*.68,.082,0x785a40)
 for(let j=0;j<9;j++)B(a*(.13+j*.215),2.47-(.13+j*.215)*.409,0,.142,.045,2.95,0xba956c,false,0,0,-a*.39)
 }
 B(0,2.5,0,.12,.13,3,0x78614e)
 }
 }
 const pad=new T.CylinderGeometry(.5,.48,1,22,1,false,.22,5.86)
 function lago(l,i){
 const r=sorte(348),base=[0xb6a28b,0xba9d80,0xb5a693],topo=[0xd6c5a6,0xc7b698,0xc5b497,0xdeceaf]
 // Alvenaria baixa em pedra clara, juntas desencontradas e capeamento.
 for(let j=0;j<2;j++){
 const N=j?44:37
 for(let f=0;f<N;f++){
 let a=(f+j*.5)*tau/N,c=cos(a),s=sin(a),u=2.806*c,v=2.302*s
 let len=tau/N*Math.hypot(2.806*s,2.302*c),ang=Math.atan2(2.302*c,2.806*s)
 B(u,j?.264:.096,v,len*1.017,j?.154:.194,j?.267:.223,j?topo[f%4]:base[f%3],false,0,ang)
 }
 }
 C(0,.134,0,5.56,.248,4.55,l?0x567d79:0x637049)
 if(l){
 // Prévia independente do terreno e da animação dos patos.
 if(root?.parent!==scene||studio)put(disco24,0,.294,0,2.746,1,2.252,0x75a4a1)
 for(const j of [-1,1]){
 for(let n=0;n<8;n++){
 let a=n*2.4,x=j*1.41+cos(a)*(.14+n*.06),z=-j*1.09+sin(a)*(.15+n*.036),h=.26+r()*.19
 put(pad,x,.309+n*.001,z,h,.019,h,n%2?0x82a375:0x648c65,false,0,a)
 if(n===2||n===5)flor(x,.33,z,.122,n===5?0xfff2da:0xf1b3bd)
 }
 }
 }else{
 for(let j=0;j<19;j++){
 let a=j*2.4,x=cos(a)*Math.sqrt(j)*.45,z=sin(a)*Math.sqrt(j)*.33
 ramo(x,.55,z,1,.9,1,0x628059,a)
 for(let k=0;k<4;k++)flor(x+.28*sin(a+k*1.57),.86+r()*.15,z+.28*cos(a+k*1.57),.136,botao[i])
 }
 }
 for(let m=0;m<5;m++){
 let fase=[.06,1.96,3.1,4.1,5.36][m]
 for(let q=-4;q<=4;q++){
 const a=fase+.061*q,x=2.55*cos(a),z=2.02*sin(a),k=.22+r()*.24
 if(m>=3)junco(x,z,k*1.26,q)
 else roseta(x,.311,z,k*.93,q%2?0x647d54:0x7e975e,8,1.02)
 if(m===3||m===4){
 const y=.83+r()*.31
 galho(x,.31,z,x,y,z,.024,0x637350)
 if(q%2)O(x,y,z,.058,.199,.058,0x87644b)
 }else if(q%2)flor(x,.33+k*.61,z,.115,botao[i])
 }
 }
 }
 function mato(x,z,h,cor,temFlor){
 roseta(x,.006,z,h*.66,cor,5,.75)
 if(temFlor){galho(x,0,z,x,h*.72,z,.019,0x647952);flor(x,h*.72,z,.075,temFlor)}
 }
 // Banco de ripas sobre dois pés de ferro com braços curvos.
 function banco(i){
 const madeira=[0x965831,0x603929,0xc49156][i],ferro=[0x44554d,0x404344,0x536056][i]
 for(let j=0;j<5;j++){
 B(0,.475+.011*Math.abs(j-2),.302-j*.127,2.29,.067,.115,madeira,true)
 if(j<4)B(0,.614+.138*j,-.247-.025*j,2.29,.125,.067,madeira,true,-.174)
 }
 for(const j of [-1,1]){
 const x=j*.938
 for(const k of [-1,1]){
 galho(x,.42,k*.186,x,.04,k*.31,.098,ferro)
 B(x,.032,.31*k,.146,.063,.15,ferro)
 }
 B(x,.411,.019,.094,.066,.681,ferro)
 beam(x,.425,-.248,x,1.106,-.373,.074,ferro)
 for(let n=0;n<4;n++)O(x,.615+n*.138,-.21-.025*n,.039,.039,.024,0xcaa269)
 const anel=argola28
 put(anel,j*1.087,.62,.017,.465,.252,.292,ferro,false,0,Math.PI/2)
 B(j*1.087,.764,.015,.127,.052,.565,madeira,true)
 for(let k of [-1,1])beam(x,.411,k*.18,1.087*j,.515,k*.14,.046,ferro)
 }
 B(0,.32,-.17,1.86,.061,.061,ferro)
 }
 const argola28=new T.TorusGeometry(.5,.06,6,24)
 function junco(x,z,k,q){
 for(let j=0;j<8;j++){
 const a=tau*j/8+q*.28,h=k*(.64+.44*cos(j*7.1)+.36),c=cos(a),s=sin(a)
 let l=.107+.043*sin(q+j)
 const cor=[0x607e56,0x819658,0x769462][j%3]
 galho(x,.314,z,x+c*l,.31+.57*h,z+s*l,.042,cor)
 galho(x+c*l,.31+.57*h,z+s*l,x+c*l*2.28,.31+h*.81,z+s*l*2.28,.024,cor)
 }
 }


 function modelo(t,a={}){
 const i=a.style||0
 switch(t){
 case 'assento':banco(i);break
 case 'parque':lago(a.lv||0,i);break
 case 'horta':horta(a.lv||0,i);break
 case 'jardim':case 'urna18':jardim(i,defs[t][1],defs[t][2],t==='jardim'?.193:.509);break
 case 'arbusto':
 for(let k=-2;k<=2;k++)ramo(k*.366,.52,0,.61,1.07,.74,[0x809859,0x50785c,0x90a383][i],k)
 break
 case 'cipreste18':
 C(0,.061,0,1.314,.116,1.314,trim,true);C(0,.126,0,1.19,.035,1.19,walnut)
 C(0,.58,0,.17,.99,.17,timber)
 for(let j=0;j<11;j++){
 let t=j/11,b=.81*(1-t)+.22
 ramo(.114*cos(j*2.4)*b,.886+j*.279,.12*sin(j*2.4)*b,b,1.15,b,[0x668254,0x45675a,0x849d77][i],j)
 }break
 default:return false
 }
 return true
 }
 return {arvore,arbusto,modelo,ramo,flor,mato,galho,roseta,sorte}
})()
