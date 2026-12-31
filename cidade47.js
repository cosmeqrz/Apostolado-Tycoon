// Vale do Cedro cheio de casas: quarteirões inteiros em volta dos lugares da história.
const ruasH47=[[-6,-14.8,76],[7,-62,76],[24.5,-62,76],[-25,-24.5,76],[40,-62,76],[-42,-62,76]],ruasV47=[[-5,-54,54],[9,-54,54],[23.4,-54,54],[-25,-3,54],[42.5,-54,54],[-43,-54,54],[59,-54,54]]
// Lugares que já têm dono: nenhuma casa nova entra aqui.
const donos47=[[-24.2,-24,-11.4,-4.4],[-15,-8.2,-6.6,-3.9],[10.3,-16.6,20.6,-7.8],[10.6,-3.7,21.6,5.2],[-3.4,-4.4,7.4,5.3],[-3.4,8.6,5.6,16.6],[-21.6,-.6,-6.1,5.2],[11,9,16.6,20],[24.4,-5.2,40.4,5.4],[24.4,-23,40.4,-7.4]]
const cor47=[0xf3e4c4,0xe9c9a0,0xdfe3d2,0xf0d3c0,0xd9dfe6,0xf2ddb0,0xe7d3b8,0xf6efdf,0xd8c7a6,0xe5b99a,0xc9d6c4,0xf0e0a8]
function casa47(x,z,r,{w,d,h,cor,telha,porta,barra,andar,loja,cham}){
 local12(x,0,z,r,()=>{
 const s=.55+d*.2,a=Math.atan2(s,d/2+.22),l=Math.hypot(s,d/2+.22),vid=0x86a4aa,br=0xf7f0df
 B(0,.06,.12,w+.3,.12,d+.5,0xc4b99f);B(0,.1+h/2,0,w,h,d,cor,true);B(0,.36,0,w+.05,.5,d+.05,barra)
 for(const j of [-1,1]){B(0,.1+h+s/2,j*(d/4+.1),w+.36,.12,l+.06,telha,true,j*a);for(let i=1;i<4;i++)B(0,.1+h+s*(1-i/4)+.075,j*(d/2+.22)*i/4,w+.38,.03,.06,shade18(telha),false,j*a)
 local12(j*(w/2-.07),0,0,1,()=>empena44(0,.1+h,-.05,d,s*.9,.1,cor))}
 B(0,.12+h+s,0,w+.4,.12,.2,shade18(telha))
 const jan=(u,y,k=1)=>{B(u,y,d/2+.03,.62*k,.8*k,.06,br);B(u,y,d/2+.05,.46*k,.64*k,.05,vid);for(const j of [-1,1])B(u+j*.42*k,y,d/2+.05,.2*k,.8*k,.05,porta)}
 const pt=loja?-w*.28:w>2.9?0:-w*.22;B(pt,.98,d/2+.03,.86,1.74,.07,br,true);B(pt,.95,d/2+.05,.68,1.6,.07,porta);B(pt,.12,d/2+.42,1,.12,.5,0xb9ae99)
 if(loja){B(w*.18,1.02,d/2+.04,w*.46,1,.06,br);B(w*.18,1.02,d/2+.06,w*.42,.84,.05,vid);const n=6;for(let i=0;i<n;i++)B(-w/2+(i+.5)*w/n,1.98,d/2+.42,w/n,.05,.9,i%2?0xfaf3e2:loja,false,.38)}
 else for(const u of w>2.9?[-w*.33,w*.33]:[w*.22])jan(u,1.22)
 if(andar){B(0,h*.54+.1,0,w+.08,.09,d+.08,br);for(const u of w>2.9?[-w*.31,0,w*.31]:[-w*.24,w*.24])jan(u,h*.78,.95)}
 for(const j of [-1,1])for(const y of andar?[1.22,h*.78]:[1.22]){B(j*(w/2+.03),y,.1,.06,.72,.62,br);B(j*(w/2+.05),y,.1,.05,.56,.46,vid)}
 if(cham)B(w*.27,.1+h+s*.86,-d*.16,.32,.8,.32,0xa8704f,true)})
}
function arv47(x,z,k,i){C(x,.55*k,z,.16*k,1.1*k,.16*k,0x7a5a3c);const c=[0x6f8f45,0x7f9a4a,0x5f8248,0x86a052][i%4];O(x,1.65*k,z,1.55*k,1.5*k,1.5*k,c,true);O(x+.45*k,1.35*k,z+.3*k,1*k,.95*k,1*k,shade18(c),true);O(x-.4*k,1.95*k,z-.1*k,.95*k,.9*k,.95*k,c)}
let plano47=null
// O plano das casas é sempre o mesmo, para o jogador aprender a cidade.
function planeja47(){
 if(plano47)return plano47;let q=47;const rnd=()=>(q=(q*16807)%2147483647)/2147483647,cx=[...donos47.map(r=>[...r])],L=[],A=[]
 const naRua=(a,b,c,d)=>ruasH47.some(([z,x0,x1])=>d>z-1.95&&b<z+1.95&&c>x0&&a<x1)||ruasV47.some(([x,z0,z1])=>c>x-1.95&&a<x+1.95&&d>z0&&b<z1)
 const livre=(a,b,c,d)=>!naRua(a,b,c,d)&&!cx.some(r=>c>r[0]&&a<r[2]&&d>r[1]&&b<r[3])
 const fila=(eixo,fixo,ini,fim,lado)=>{let u=ini+1.5;while(u<fim-1.5){const w=2.5+rnd()*1.3,d=2.5+rnd()*.7,c=u+w/2,f=fixo+lado*(2.25+d/2+rnd()*.25),[x,z]=eixo?[f,c]:[c,f],[W,Z]=eixo?[d,w]:[w,d],box=[x-W/2-.2,z-Z/2-.2,x+W/2+.2,z+Z/2+.2]
  if(livre(...box)){const andar=rnd()<.26,i=Math.floor(rnd()*997);cx.push(box);L.push([x,z,eixo?(lado<0?1:3):(lado<0?0:2),{w,d,h:andar?3.7+rnd()*.3:1.95+rnd()*.35,cor:cor47[i%12],telha:TELHA44[i%4],porta:PORTA44[(i*3)%5],barra:[0x9c8468,0x7a8f94,0xa86f52,0x8a9468,0xb8a27e][i%5],andar,loja:rnd()<.16?[0xb0533f,0x4a7a4a,0x3f6b7a,0xc79a3f][i%4]:0,cham:rnd()<.3}]);u+=w+.45+rnd()*.35}else u+=.6}}
 // Primeiro as ruas do centro, depois as de fora.
 for(const [z,a,b] of ruasH47)for(const l of [-1,1])fila(0,z,a,b,l)
 for(const [x,a,b] of ruasV47)for(const l of [-1,1])fila(1,x,a,b,l)
 for(let i=0;i<1500&&A.length<210;i++){const x=-60+rnd()*134,z=-52+rnd()*104,k=.75+rnd()*.6,m=.62*k;if(livre(x-m,z-m,x+m,z+m)){cx.push([x-m,z-m,x+m,z+m]);A.push([x,z,k,i])}}
 return plano47={casas:L,arv:A}
}
function bairros47(){
 start();B(7,-.32,0,300,.6,260,0x9dae62)
 const rua=(x,z,w,d)=>{B(x,.008,z,w+(w>d?0:.9),.05,d+(w>d?.9:0),0xcbbfa5);B(x,.026,z,w,.05,d,0xa29a8c)}
 for(const [z,a,b] of ruasH47)rua((a+b)/2,z,b-a,2.8);for(const [x,a,b] of ruasV47)rua(x,(a+b)/2,2.8,b-a);bake()
 const {casas,arv}=planeja47(),perto=c=>Math.abs(c[0]-8)<36&&Math.abs(c[1])<34
 for(const g of [casas.filter(perto),casas.filter(c=>!perto(c))]){start();for(const c of g)casa47(...c);bake()}
 start();for(const a of arv)arv47(...a);for(const [x,z] of [[-7.2,9.3],[7.1,20.6],[11.1,-4.6],[-3.1,-8.6],[7.1,-8.6],[22,4.9]]){C(x,1.35,z,.09,2.7,.09,0x3b3a38);O(x,2.8,z,.34,.4,.34,0xffe6a6)}bake()
}
