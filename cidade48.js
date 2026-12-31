// Vale do Cedro. As rotas e portões da campanha ficam no centro das mesmas vias.
const Vale48=(()=>{
 const H=[[-6,-5,23.4],[7,-26,44],[24.5,-26,60],[-25,-5,44],[41,-5,60]]
 const V=[[-5,-25,41],[9,-25,41],[23.4,-25,41],[-26,7,24.5],[44,-25,41],[60,24.5,41]]
 const rural=[-100,-100,-6.89,-3.75]
 const corta=([x,z,X,Z],[a,b,c,d])=>x<c&&X>a&&z<d&&Z>b
 function plano(){
 let q=3621
 const rnd=()=>((q=q*16807%2147483647)/2147483647)
 const cx=[...donos47,rural,[-24,-7.9,-5,-4.2],[22,-9.4,42,-4.7],[23.7,8,42.2,23],[9.8,-22,21.7,-7.5],[-4.6,8,8.2,18.3]]
 const vias=[...H.map(([z,a,b])=>[a-2.3,z-2.3,b+2.3,z+2.3]),...V.map(([x,a,b])=>[x-2.3,a-2.3,x+2.3,b+2.3])]
 const livre=box=>!vias.some(r=>corta(box,r))&&!cx.some(r=>corta(box,r))
 const casas=[],arv=[]
 // Quadras centrais com lotes menores junto ao mercado e à praça.
 for(const [x,z,r,pisos,i] of [[-.6,-10.76,0,3,0],[4.23,-10.76,0,4,4],[-.6,-16.28,2,2,3],[4.23,-16.28,2,3,1],[-14.4,11.65,2,2,10],[-9.83,11.65,2,3,9],[-9.83,17.41,0,2,2]]){
 const box=[x-2.02,z-2.05,x+2.02,z+2.05]
 if(!livre(box))continue
 cx.push(box);casas.push([x,z,r,{w:3.6,d:3.45,pisos,cor:cor47[i],porta:PORTA44[i%5],loja:[0x814337,0x546952,0x445567,0xa16c3a][i%4]}])
 }
 const fila=(v,f,a,b,s)=>{
 for(let u=a+2.45;u<b-3;){
 const central=Math.hypot((v?f:u)-6,(v?u:f)-1)<24
 const w=central?3.61+.96*rnd():3.05+1.2*rnd(),d=central?3.8:3.22
 const m=u+w/2,p=f+s*(d/2+2.77+rnd()*(central?.28:1.7)),x=v?p:m,z=v?m:p,X=(v?d:w)/2+.34,Z=(v?w:d)/2+.34
 const box=[x-X,z-Z,x+X,z+Z],dist=Math.hypot((x-6)*.95,z-1)
 if(!livre(box)){u+=.61;continue}
 if(dist>24&&rnd()<Math.min(.84,(dist-19)*.024)){u+=w+1.4;continue}
 const i=Math.floor(rnd()*555),andar=central||rnd()<.22,loja=central&&rnd()<.66?[0x95443a,0x426953,0x406079,0xbb843e][i%4]:0
 const pisos=central?(z<0?3+i%2:2):(dist<27&&x>-6&&z<8&&i%3?3:0)
 cx.push(box)
 casas.push([x,z,v?(s<0?1:3):(s<0?0:2),{w,d,h:andar?3.88:2.2,cor:cor47[i%12],telha:TELHA44[i%4],porta:PORTA44[i%5],barra:[0x947354,0x61837a,0x865449][i%3],andar,loja,cham:i%4===0,pisos}])
 u+=w+(central?.88:1.76)+rnd()*(central?.62:2)
 }}
 for(const s of [1,-1])for(const [f,a,b] of H)fila(false,f,a,b,s)
 for(const s of [-1,1])for(const [f,a,b] of V)fila(true,f,a,b,s)
 for(let i=0;i<1400&&arv.length<242;i++){
 const x=-43+rnd()*102,z=-36+rnd()*78,k=.64+rnd()*.83
 const r=k*1.04,b=[x-r,z-r,x+r,z+r]
 if((livre(b)||((x<-24||z<-24)&&x<-8&&!vias.some(l=>corta(b,l))))&&!arv.some(t=>Math.hypot(t[0]-x,t[1]-z)<r+1.1))arv.push([x,z,k,i])
 }
 return {casas,arv}
 }
 function predio(x,z,r,o){
 const {w,d,pisos,cor,porta}=o,h=pisos*1.91+.39,f=d/2,br=0xf4e6c9,m=0x433731,vid=0x5d7a80
 local12(x,0,z,r,()=>{
 B(0,h/2,0,w,h,d,cor,true)
 for(const [Y,l,b,c] of [[.16,.32,.08,porta],[2.11,.14,.15,br],[h-.12,.16,.19,br],[h+.04,.16,.29,porta],[h+.16,.09,.36,br]])B(0,Y,0,w+b,l,d+b,c)
 const telha=pisos===2||z<-13||x<-9&&pisos===3
 if(telha)tiles12(0,h+.21,0,w+.47,d+.47,pisos===2?.85:.65,x<0&&pisos>2?0x535a60:0x9a533e,true)
 else{
 B(0,h+.25,0,w-.1,.15,d-.15,0xa07b61)
 for(let j of [-1,1]){
 B(j*(w/2-.1),h+.37,0,.16,.34,d,br);B(0,h+.37,j*(d/2-.08),w,.34,.16,br)
 for(let l of [-1,1]){B(j*w*.49,h+.43,l*d*.49,.26,.46,.26,br);O(j*w*.49,h+.72,l*d*.49,.22,.23,.22,0xe8c994)}
 }
 }
 for(let j=0;j<4;j++)local12(0,0,0,j,()=>{
 const W=j%2?d:w,P=(j%2?w:d)/2
 for(let t=0;t<3;t++){
 const u=(t-1)*W*.306
 for(let i=0;i<pisos;i++){
 const y=1.19+i*1.91,portaBaixa=t===1&&!i
 B(u,portaBaixa?1:y,P+.018,.91,portaBaixa?1.93:1.34,.082,br)
 B(u,portaBaixa?1:y,P+.073,.722,portaBaixa?1.79:1.125,.061,portaBaixa?m:vid)
 B(u,y+.21,P+.108,.738,.05,.045,porta)
 B(u,y,P+.11,.042,1.119,.045,porta)
 B(u,y+.68,P+.061,1.01,.09,.169,br)
 if(!portaBaixa)B(u,y-.66,P+.068,1,.086,.18,br)
 }}
 if(!(j%2)&&pisos>2){
 B(0,2.26,P+.33,W-.4,.1,.7,br)
 B(0,2.83,P+.638,W-.48,.06,.045,m)
 for(let i=0;i<=16;i++)B((i/16-.5)*(W-.48),2.55,P+.635,.026,.55,.026,m)
 }})
 for(let i=0;i<14;i++)B((i/14-.4643)*(w-.34),1.97,f+.336,(w-.34)/14,.086,.727,i%2?br:o.loja||porta,false,.294)
 B(.91,h+.58,-.66,.45,.82,.41,cor);B(.91,h+1,-.66,.57,.12,.51,br)
 })
 }
 function ruas(){
 start();B(7,-.332,0,300,.61,260,0xa9b576)
 const via=(v,f,a,b)=>{
 const partes=(u,l,y,w,h,c,d=0)=>B(v?f+d:u,y,v?u:f+d,v?w:l,h,v?l:w,c)
 const meio=(a+b)/2
 partes(meio,b-a+4.58,.02,4.56,.056,0xcdbfa6)
 partes(meio,b-a+3.25,v?.057:.059,3.27,.029,0x938d83)
 const cruz=(v?H:V).filter(([u,l,r])=>u>=a&&u<=b&&l<=f&&r>=f).map(t=>t[0])
 if(v&&f===23.4)cruz.push(-7.2)
 for(let t=a+.60;t<b;t+=1.33){
 if(cruz.some(u=>Math.abs(t-u)<2.35))continue
 for(const j of [-1,1])partes(t,1.3,.079,.132,.086,0xdaceb3,j*1.71)
 partes(t,.59,.076,.04,.006,0xdecda2)
 }
 if(!v&&f===7||v&&(f===-5||f===9)){
 for(const c of cruz)for(let j of [-1,1]){
 if(c+j*3.3<a||c+j*3.3>b||Math.abs(c)>14)continue
 for(let i=-3;i<=3;i++)partes(c+j*2.36,.63,.078,.21,.009,0xe3dcc4,i*.395)
 }}
 }
 for(const r of H)via(false,...r);for(const r of V)via(true,...r)
 B(-13.05,.024,-6.18,13.25,.068,2.89,0xc5a573);B(-17,.026,-8.12,2.83,.068,4.76,0xc5a573)
 for(const j of [-1,1])for(let i=0;i<11;i++)B(-17+i,.06,-6.18+j*.61,1,.009,.18,0xd8b987)
 B(-17,.034,-11.61,1.98,.048,4.35,0xd1b888)
 bake()
 }
 function monta(){
 ruas()
 const {casas,arv}=planeja47()
 start()
 for(const c of casas)c[3].pisos?predio(...c):casa47(...c)
 bake()
 start()
 for(const [x,z,k,i] of arv){
 if(Math.abs(x)+Math.abs(z)<48)tree(x,z,k*.74)
 else{
 C(x,.8*k,z,.15*k,1.6*k,.15*k,0x695036)
 const col=[0x758c4e,0x5b794c,0x708451,0x889852][i%4]
 for(let m=0;m<5;m++){const a=m*2.4;G(x+.45*k*Math.cos(a),k*(1.46+m*.185),z+.48*k*Math.sin(a),1.43*k,1.6*k,1.45*k,m%2?col:shade18(col))}
 }}
 for(const [x,z] of [[-7.24,9.33],[6.84,20.6],[11.13,-4.17],[-2.89,-8.47],[6.91,-8.52],[-3,-3.95],[6.94,4.84],[11.18,9.39],[21.33,4.94]]){
 C(x,1.27,z,.076,2.54,.076,0x403934);C(x,.25,z,.17,.5,.17,0x393936);C(x,2.46,z,.35,.08,.35,0x433c31)
 O(x,2.69,z,.292,.415,.292,0xf7deb0);cone(x,2.98,z,.49,.26,.49,0x393936)
 }
 bake()
 }
 function fonte(){
 const pedra=0xd7c6a4,sombra=0xa59579,agua=0x71adaa
 const torno=(perfil,c)=>put(Torno29.torno(perfil),2,0,.5,1,1,1,c)
 torno([[0,.08],[1.64,.08],[1.64,.16],[1.52,.21],[1.49,.32],[1.52,.43],[1.57,.46],[1.57,.53],[1.49,.57],[1.37,.57],[1.34,.44],[0,.42]],pedra)
 torno([[1.5,.28],[1.52,.28],[1.52,.34],[1.5,.34]],sombra)
 C(2,.47,.5,2.71,.04,2.71,agua)
 torno([[0,.42],[.43,.42],[.43,.55],[.33,.61],[.25,.62],[.26,.68],[.19,.8],[.15,1.06],[.25,1.16],[.26,1.24],[.51,1.32],[.72,1.51],[.74,1.58],[.62,1.6],[.55,1.5],[0,1.5]],pedra)
 C(2,1.54,.5,1.28,.04,1.28,0x9acecd)
 torno([[0,1.48],[.21,1.53],[.21,1.66],[.14,1.69],[.09,1.82],[.13,1.98],[.18,2],[.18,2.07],[.08,2.09],[0,2.22]],sombra)
 O(2,2.22,.5,.28,.33,.28,0xb08a50)
 for(let j=0;j<8;j++){
 const a=j*Math.PI/4,pt=(r,y)=>[2+r*Math.cos(a),y,.5+r*Math.sin(a)]
 O(...pt(.713,1.525),.142,.139,.14,0xac8141)
 for(let n=1;n<=9;n++){
 const f=t=>pt(.72+t*.416,1.539+.48*t-1.52*t*t)
 beam(...f((n-1)/9),...f(n/9),.024,0xc4e8df)
 }
 O(...pt(1.135,.499),.193,.033,.193,0xacd6ce)
 }
 }
 function banco(x,z){
 local12(x,0,z,z>0?2:0,()=>{
 for(let i=0;i<4;i++)B(0,.515,-.181+i*.121,1.455,.061,.104,i%2?0x855535:0x976141,true)
 for(let i=0;i<3;i++)B(0,.657+i*.12,-.237-i*.023,1.455,.094,.049,i%2?0x875033:0xa66942,true,-.17)
 for(const j of [-.54,.54]){
 for(const l of [-.16,.16]){beam(j,.09,l*1.24,j,.48,l,.056,0x354039);B(j,.106,l*1.24,.102,.039,.11,0x354039)}
 beam(j,.42,-.185,j,.94,-.262,.051,0x354039);B(j,.467,0,.073,.053,.514,0x354039)
 B(j,.684,.02,.064,.046,.44,0x354039);beam(j,.65,.214,j,.49,.14,.039,0x354039)
 }
 })
 }
 return {plano,monta,fonte,banco}
})()
planeja47=()=>plano47??=Vale48.plano()
bairros47=Vale48.monta
