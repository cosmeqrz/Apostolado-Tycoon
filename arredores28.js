// Casas de fundo e pequenos elementos de cantaria e marcenaria exteriores.
const Arredores28=(()=>{
 function postigo(x,y,z,t,cor){
 local12(x,y,z,t,()=>{
 B(0,0,0,1.2,1.56,.107,0xf6ebce,true)
 B(0,0,.064,1.02,1.362,.065,0x597575)
 for(let j of [-1,1]){
 B(j*.26,.32,.112,.444,.561,.018,0x849b98)
 B(j*.746,0,.02,.303,1.427,.097,cor,true)
 for(let k=-3;k<=3;k++)B(j*.746,k*.173,.081,.266,.102,.031,shade18(cor),false,.2)
 }
 B(0,0,.112,.052,1.348,.041,0xe4d8b8)
 B(0,0,.119,1.028,.063,.041,0xeee4c9)
 B(0,-.802,.06,1.36,.114,.28,0xc3aa88,true)
 })
 }
 function vizinha(i){
 const tinta=[0x58746c,0x775442,0x66778a,0x839469][i],parede=[0xefd9b5,0xe7cca6,0xe5d5bd,0xe6c8ae][i]
 B(0,1.65,0,7,3.3,6,parede,true)
 B(0,.234,0,7.12,.465,6.13,0xb29e82,true)
 B(0,3.23,0,7.194,.189,6.21,0xe9d9bb,true)
 roof(7,6,3.3,2,[0xab624a,0x94513a,0xa45942,0x915744][i])
 for(const j of [-1,1]){
 for(const k of [-1,1]){B(3.446*j,1.81,k*2.955,.217,2.776,.186,0xeadaba,true);postigo(3.524*j,1.845,1.52*k,j,tinta)}
 postigo(j*2.127,1.845,3.014,0,tinta)
 postigo(j*1.74,1.845,-3.014,2,tinta)
 }
 B(0,1.335,3.038,1.437,2.38,.149,0xefddbc,true);B(0,1.255,3.138,1.189,2.254,.115,tinta,true)
 for(let j of [-1,1])for(let y of [.854,1.823])B(.271*j,y,3.205,.432,.766,.04,shade18(tinta),true)
 O(.46,1.29,3.268,.1,.116,.108,0xe4c177)
 for(let j=0;j<2;j++)B(0,.067+j*.128,3.393-j*.096,1.7-j*.17,.141,.87-j*.2,0xc0a685,true)
 B(0,2.79,3.305,1.99,.13,.82,0x944e34,true,.22)
 for(let j of [-1,1])beam(.68*j,2.26,3.116,.68*j,2.688,3.59,.087,timber)
 B(1.72,4.324,-1.57,.688,1.768,.719,0xb77b57,true);B(1.72,5.161,-1.57,.859,.157,.894,0x735449,true)
 }
 function portao(j){
 const x=j*2,z=14
 B(x,.963,z,.576,1.91,.576,0xe2cdae,true)
 for(const [y,w,h] of [[.13,.79,.26],[.315,.69,.11],[1.76,.651,.099],[1.9,.761,.158],[2.013,.647,.083]])B(x,y,z,w,h,w,0xc0a785,true)
 for(let s of [-1,1]){
 B(x+s*.293,1.051,z,.021,1.197,.364,0xc4ad90)
 B(x,1.051,z+.293*s,.364,1.197,.021,0xc4ad90)
 }
 C(x,2.107,z,.369,.154,.369,0x66513b)
 C(x,2.207,z,.227,.127,.227,0x806447)
 B(x,2.441,z,.282,.416,.282,0xffe8b0,true)
 for(let a of [-1,1])for(let b of [-1,1])B(x+a*.142,2.441,z+b*.142,.032,.45,.032,0x534533)
 B(x,2.663,z,.442,.067,.442,0x524839,true)
 cone(x,2.782,z,.463,.206,.463,0x5b5243,false,0,Math.PI/8)
 O(x,2.917,z,.079,.109,.079,0xa48146)
 }
 function casaVisita(w,d,h,cor,telha,porta,k){
 const y=h+.1
 B(0,.174,0,w+.045,.124,d+.058,0xbcac91)
 B(0,y-.042,0,w+.055,.063,d+.055,0xe6cead)
 C(0,y+.55+d*.16,0,.105,w+.344,.105,shade18(telha),false,0,0,Math.PI/2)
 for(const j of [-1,1]){
 for(const face of [-1,1]){
 let x=w*.31*j,z=(d/2+.057)*face
 if(face===-1){
 B(x,.72,z,.342,.414,.06,0xf4dfbf)
 B(x,.72,z-.035,.265,.348,.041,0x708f96)
 }
 B(x,.72,z+.023*face,.026,.36,.06,0xf9ecd5)
 B(x,.513,z,.398,.057,.121,0xcdbb9a)
 }
 let X=(w/2+.041)*j
 B(X,.72,0,.065,.402,.411,0xf0e6d2)
 B(X+.04*j,.72,0,.045,.324,.297,0x7c979a)
 B(X+.07*j,.72,0,.022,.337,.032,0xf5e2ca)
 B(j*.198,.481,d/2+.039,.05,.799,.058,0xf0dec7)
 }
 B(0,.878,d/2+.076,.531,.048,.191,shade18(telha),true,.197)
 if(k%3===0)B(w*.28,.1+h+(.5+d*.16)*.75+.303,-.2,.273,.07,.276,0x765448)
 }
 return {vizinha,portao,casaVisita}
})()
