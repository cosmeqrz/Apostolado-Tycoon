// Peças de talha torneadas, ornamentos e imagens em escala local
const ivory11=0xf7eace,bronze11=0xa06a34,ebony11=0x42281f,leaf11=0xe9c473
function turn11(x,y,z,w,h,c,profile){
 put(Torno29.torno(profile),x,y,z,w,h,w,c)
}
const urn11=Torno29.VASO
const foot11=Torno29.PE
const bell11=[[.01,1],[.23,.94],[.31,.81],[.34,.45],[.41,.21],[.5,.1],[.51,0],[.45,0],[.36,.14],[.29,.45],[.19,.9],[0,.91]]
const dome11=Torno29.CUPULA
function col11(x,y,z,h,w,stone,edge=gold){
 C(x,y+h*.5,z,w*.82,h*.88,w*.82,stone)
 for(let j=0;j<12;j++){
 let a=j*Math.PI/6
 C(x+w*.39*Math.cos(a),y+h*.49,z+w*.39*Math.sin(a),w*.11,h*.74,w*.11,stone)
 }
 for(let [v,f,r,c] of [[.035,.07,1.37,stone],[.09,.04,1.26,edge],[.125,.032,1,stone],[.86,.027,1.04,edge],[.9,.062,1.19,stone],[.945,.037,1.46,edge]]){
 C(x,y+v*h,z,r*w,f*h,r*w,c)
 }
 B(x,y+.982*h,z,1.57*w,.046*h,1.5*w,stone,true)
}
function frame11(x,y,z,w,h,c,edge){
 B(x,y,z,w,h,.042,c)
 for(let j of [-1,1]){
 B(x+j*w/2,y,z+.026,.034,h+.03,.032,edge)
 B(x,y+j*h/2,z+.026,w,.034,.032,edge)
 }
}
function halo11(x,y,z,r,c,n=18){
 for(let i=0;i<n;i++){
 let a=i*2*Math.PI/n
 O(x+Math.cos(a)*r,y+Math.sin(a)*r,z,r*.17,r*.67,.04,c,false,0,0,a+Math.PI/2)
 }
}
function statue11(x,y,z,k,paint=0){
 let robe=[0xefe0bd,0x406379,0x904437,0x647455][paint],c=paint?0xf4c395:ivory11
 C(x,y+.049*k,z,.55*k,.098*k,.45*k,bronze11,true)
 C(x,y+.118*k,z,.47*k,.06*k,.38*k,leaf11)
 turn11(x,y+.15*k,z,.48*k,.7*k,robe,[[0,0],[.51,0],[.37,.52],[.41,.79],[.29,.96],[0,1]])
 for(let i=-2;i<=2;i++)beam(x+i*.094*k,y+.18*k,z+.13*k,x+i*.055*k,y+.67*k,z+.115*k,.036*k,i%2?robe:ivory11)
 O(x,y+.89*k,z+.027*k,.26*k,.32*k,.23*k,c)
 O(x,y+.93*k,z-.03*k,.309*k,.33*k,.24*k,paint?0x815236:trim)
 C(x,y+.97*k,z-.14*k,.46*k,.035*k,.46*k,leaf11,false,Math.PI/2)
 for(let j of [-1,1]){
 O(x+j*.047*k,y+.897*k,z+.133*k,.021*k,.023*k,.019*k,walnut)
 beam(x+j*.149*k,y+.72*k,z+.029*k,x+j*.193*k,y+.53*k,z+.172*k,.107*k,robe)
 beam(x+j*.193*k,y+.53*k,z+.172*k,x+j*.034*k,y+.655*k,z+.198*k,.077*k,c)
 O(x+j*.034*k,y+.667*k,z+.198*k,.075*k,.1*k,.071*k,c)
 }
}
function bouquet11(x,y,z,k,col){
 turn11(x,y,z,.31*k,.44*k,ivory11,urn11)
 for(let i=0;i<8;i++){
 let u=x+.182*k*Math.cos(2.4*i),v=y+(.49+.041*i)*k,t=z+.13*k*Math.sin(2.4*i)
 beam(x,y+.36*k,z,u,v,t,.02*k,0x526232)
 put(Torno29.folha(),x+(u-x)*.6,v-.12*k,z+(t-z)*.6,.2*k,.15*k,.2*k,0x677745,false,0,2.4*i+.6)
 put(Torno29.flor('rosa'),u,v-.05*k,t,.21*k,.2*k,.21*k,col,false,.35*Math.cos(2.4*i+i),2.4*i)
 }
}
function wax11(x,y,z,k=1,high=0){
 turn11(x,y,z,.207*k,.32*k+high,0xc39144,foot11)
 let t=y+.32*k+high
 for(let i of [0,-.09,-.207])C(x,t+i*k,z,(i?.106:.232)*k,.027*k,(i?.106:.232)*k,leaf11)
 C(x,t+.205*k,z,.083*k,.41*k,.083*k,0xfff4cf)
 O(x,t+.488*k,z,.068*k,.156*k,.068*k,0xeb9235);flame15(x,t+.5*k,z+.02,.62)
 O(x,t+.47*k,z+.017,.047*k,.093*k,.047*k,0xffed9b)
}
function altarModel11(){
 let a=taste(),v=a.mensa??s.altar,r=a.screen??(s.altar===2?2:0),n=(a.lights??s.altar)+1
 let stone=[0x865031,0xead6b7,0x734025,0xf4ead4][v],dark=[0x532e21,0x96795c,0x42231a,0x355355][v],edge=v?leaf11:trim
 // Plinth, recessed panels, mensa and scalloped linen
 for(let [y,w,h,d,c] of [[.053,3.48,.106,1.44,dark],[.141,3.39,.072,1.37,stone],[.186,3.34,.035,1.34,edge],[.696,3.15,1,1.05,stone],[1.161,3.37,.073,1.36,dark],[1.226,3.42,.06,1.4,edge],[1.329,3.5,.15,1.48,stone],[1.418,3.55,.042,1.52,0xfffcf2]])B(0,y,0,w,h,d,c,true)
 for(let i=-1;i<=1;i++){
 frame11(i*1.041,.665,.537,.855,.795,dark,edge)
 frame11(i*1.041,.665,.577,.727,.678,a.cloth===1?0x842d39:a.cloth===2?0xe5c984:stone,edge)
 if(!i){if(v>1)halo11(0,.658,.616,.229,edge,24);cross(0,.66,.616,.373,v===1||v===3?bronze11:leaf11)}
 else if(v){
 for(let j=0;j<8;j++)O(i*1.041+.125*Math.sin(j*.7854),.67+.125*Math.cos(j*.7854),.63,.076,.224,.04,edge,false,0,0,-j*.7854)
 O(i*1.041,.67,.657,.132,.132,.049,bronze11)
 }
 }
 for(let i of [-1.528,-.512,.512,1.528])if(v)col11(i,.205,.585,.94,.162,v===2?0xb28140:stone,edge);else B(i,.681,.562,.11,.94,.18,timber,true)
 B(0,1.31,.75,3.53,.207,.032,0xfffaeb)
 for(let i=-19;i<=19;i++)O(i*.09,1.205,.753,.093,.067,.023,ivory11)
 B(0,1.245,.775,3.53,.023,.015,leaf11)
 if(r){
 let finish=[0xb07c3c,0xe7d4b9,0x865134][a.gild||0]
 B(0,1.56,-.45,3.33,.236,.49,stone,true)
 B(0,1.689,-.45,3.39,.048,.53,edge)
 sacrario27(medida27(r),dark,finish,edge,a.gild===1?bronze11:ivory11)
 for(let j of [-1,1])col11(j*.35,1.65,-.1,.72,.092,stone)
 B(0,2.42,-.33,.899,.089,.6,edge,true)
 turn11(0,2.465,-.34,.697,.314,finish,dome11)
 }
 if(!r){const q=medida27(0);sacrario27(q,dark,0xb07c3c,edge,ivory11);B(0,1.985,q.z,.56,.05,.44,edge,true);turn11(0,2.01,q.z,.42,.17,0xb07c3c,dome11)}
 if(r<2)cross14(0,r?3.14:2.62,-.34,r?.56:.78,bronze11)
 else{
 const high=r===3?4.62:4.07
 B(0,(high+1.6)*.5,-.662,3.4,high-1.6,.137,dark,true)
 frame11(0,(high+2.39)*.5,-.559,1.375,high-2.53,r===3?0x653336:0x49322a,edge)
 let mid=(high+2.67)*.5
 halo11(0,mid,-.494,r===3?.456:.359,0xbe8d42,32)
 cross14(0,mid,-.396,r===3?1.13:.87,leaf11)
 for(let j of [-1,1]){
 for(let v of [.732,1.566])col11(j*v,1.701,-.489,high-1.71,.16,stone,edge)
 frame11(j*1.153,high-1.02,-.559,.59,1.57,r===3?0x39575b:0x57392a,edge)
 for(let i=0;i<14;i++){let a=i*Math.PI/13;O(j*1.153+.277*Math.cos(a),high-.678+.315*Math.sin(a),-.49,.075,.078,.071,edge)}
 B(j*1.153,high-1.78,-.44,.597,.1,.42,edge,true)
 if(a.saints)saint14(j*1.153,high-1.73,-.415,j,a.saints===2)
 else cross(j*1.153,high-1.07,-.492,.423,edge)
 for(let x of [.73,1.57])for(let y of [high-.285,2.05])C(j*x,y,-.489,.2,.063,.2,edge)
 beam(0,high+.64,-.49,j*1.68,high+.084,-.49,.109,edge,true)
 if(r===3){turn11(j*1.57,high+.18,-.48,.29,.49,edge,urn11);O(j*1.57,high+.74,-.48,.138,.265,.138,leaf11)}
 }
 put(gable,0,high,-.546,3.47,.613,.209,dark,true)
 for(let i of [0,.13])B(0,high+i,-.487,3.47,.071,.43,edge,true)
 for(let i=-14;i<=14;i++)O(i*.114,high+.07,-.273,.067,.076,.067,leaf11)
 halo11(0,high+.346,-.372,.138,edge,16)
 }
 if(a.sacras)sacras31(a.sacras)
 for(let j of [-1,1]){
 for(let i=0;i<n;i++){
 let x=j*(1.51-i*.395),k=a.stands||0,h=(k===1?.132*(n-i):k===2?.16:0)
 if(h)B(x,1.44+h/2,.008,.302,h,.31,stone,true)
 wax11(x,1.443+h,.008,1.02,k===2?.21*(n-i):.065*(n-i))
 }
 if(a.flowers)bouquet11(j*1.25,1.441,.483,.855,a.flowers===1?0xfff6e1:0xa33344)
 }
}
