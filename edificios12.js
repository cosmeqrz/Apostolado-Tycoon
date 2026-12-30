// Modelos da chácara. Medidas em metros, com o eixo local +Z voltado para a entrada.
const facade12=[0xe8d8b4,0xd6ae81,0x97aeb2],paint12house=[0x4e7066,0x763b32,0x43596d]
function tiles12(x,y,z,w,d,h,c,hip=false){
 local12(x,y,z,0,()=>{
 if(hip){hipped11(w/2-.25,d/2-.25,0,h,c);return}
 for(let j of [-1,1]){
 let a=Math.atan2(h,d/2)
 B(0,h/2,j*d/4,w,.132,Math.hypot(d/2,h),c,true,j*a)
 B(0,-.084,j*(d/2-.055),w,.163,.133,walnut,true)
 for(let i=-w/2+.065;i<w/2;i+=.172)beam(i,.074,j*d/2,i,h+.072,0,.062,c)
 for(let i=1;i<d/.68;i++){let k=i*.68/d;B(0,h*k+.075,j*d/2*(1-k),w,.018,.025,0x774131)}
 for(let i of [-1,1])beam(i*w*.486,-.028,j*d*.5,i*w*.486,h-.065,0,.102,walnut)
 }
 B(0,h+.105,0,w+.04,.141,.195,c,true)
 })
}
function planter12(x,y,z,w){
 B(x,y,z,w,.212,.259,0x99573e,true)
 for(let i=0;i<7;i++){
 let u=x+w*(i-3)/7
 Paisagem28.ramo(u,y+.17,z,.26,.24,.28,i%2?0x7b9a58:0x688a50,i,true)
 put(Torno29.flor('rosa'),u,y+.2,z+.051,.17,.14,.17,[0xf3dfb6,0xb74430,0xe09189][i%3])
 }
}
function sash12(x,y,z,col,r=0,plants=false){
 local12(x,y,z,r,()=>{
 B(0,0,0,1.011,1.389,.131,ivory11,true)
 B(0,0,.076,.871,1.242,.047,pane15(0x4c6671))
 for(let u of [-.429,0,.429])B(u,0,.112,.048,1.274,.052,ivory11)
 for(let v of [-.207,.207])B(0,v,.115,.86,.042,.048,ivory11)
 for(let j of [-1,1]){
 B(j*.667,0,.05,.325,1.318,.079,col,true)
 for(let i=-5;i<=5;i++)B(j*.668,i*.101,.095,.282,.043,.048,col,false,.38)
 }
 B(0,.742,.046,1.19,.11,.233,trim,true)
 B(0,-.732,.047,1.188,.121,.311,ivory11,true)
 if(plants)planter12(0,-.698,.247,1.04)
 })
}
function porta12(x,z,c){
 local12(x,0,z,0,()=>{
 B(0,1.16,0,1.386,2.273,.136,ivory11,true)
 for(let j of [-1,1]){
 B(j*.293,1.122,.094,.568,2.116,.107,c,true)
 for(let y of [.657,1.602])frame11(j*.292,y,.168,.383,.714,c,trim)
 C(j*.106,1.135,.188,.054,.092,.054,bronze11,false,Math.PI/2)
 O(j*.106,1.135,.243,.094,.096,.083,leaf11)
 }
 B(0,2.343,0,1.541,.132,.324,trim,true)
 })
}
function pergola12(l,c){
 let post=woods[c],dark=0x53372a
 for(let i of [-1,1]){
 for(let j of [-1,1]){
 let x=1.656*i,z=1.187*j
 B(x,.168,z,.39,.336,.386,0xb29474,true)
 B(x,1.528,z,.189,2.496,.188,post,true)
 for(let y of [.376,2.477,2.603])B(x,y,z,.241,.08,.241,dark,true)
 beam(x,1.963,z,x-i*.711,2.633,z,.117,post,true)
 beam(x,1.96,z,x,2.635,z-j*.576,.114,post,true)
 if(l)for(let k=0;k<31;k++){
 let t=k*.479,X=x+.127*Math.cos(t),Z=z+.129*Math.sin(t),y=.376+k*.084
 put(Torno29.folha(),X,y,Z,.24,.2,.24,k%2?0x5a7a4a:0x82a05e,false,.5,1.57-t)
 if(l===2&&k%5===0)put(Torno29.flor('rosa'),X+.059,y,Z+.065,.17,.15,.17,0xc98aa2)
 }
 }
 for(let k of [-1,1])B(0,2.664,1.187*i+.131*k,3.97,.203,.094,post,true)
 }
 for(let j=-5;j<=5;j++){
 let x=j*.357
 B(x,2.837,0,.121,.169,2.978,post,true)
 for(let i of [-1,1]){
 B(x,2.786,i*1.337,.121,.181,.241,post,false,-i*.47)
 if(l)for(let q=0;q<6;q++){
 let z=i*(1.313-.121*q)
 if(q%2===0)Paisagem28.ramo(x+.05*Math.sin(q*3.9),2.99,z-i*.06,.5,.3,.46,q%4?0x6f8f52:0x82a05e,q+j)
 if(l===2&&q%3===0)for(let k=0;k<5;k++)O(x+.128,2.877-k*.084,z,.131-.013*k,.15,.129-.015*k,0xa381ae)
 }
 }
 }
}
function rectory12(l,i){
 let c=facade12[i],p=paint12house[i],h=l===2?5.74:3.256
 B(0,h/2,-.65,6.18,h,4.103,c,true)
 B(0,.236,-.65,6.334,.463,4.203,trim,true)
 for(let j of [-1,1]){
 for(let k of [-1,1])B(j*3.011,h/2,-.65+k*2.008,.228,h,.196,ivory11,true)
 for(let y of l===2?[1.469,4.29]:[1.469]){
 sash12(1.91*j,y,1.411,p,0,y<2)
 sash12(3.11*j,y,-.65,p,j>0?1:3,true)
 sash12(1.83*j,y,-2.71,p,2)
 }
 }
 porta12(0,1.423,p)
 if(l===2){sash12(0,4.29,1.42,p);B(0,2.96,-.65,6.298,.157,4.217,ivory11,true)}
 tiles12(0,h,-.65,6.865,4.634,1.563,0xa94f35,true)
 B(1.931,h+1.07,-1.396,.698,1.957,.742,0x944632,true)
 for(let k of [1.652,2.04])B(1.931,h+k,-1.396,.833,.119,.846,trim,true)
 B(0,.118,2,l?6.365:2.445,.23,1.22,0xba8c67,true)
 B(0,.063,2.71,2.035,.123,.478,trim,true)
 if(!l)return
 for(let j of [-1,1])for(let n of [1.12,3.014]){
 let x=j*n
 B(x,1.393,2.51,.156,2.346,.153,p,true)
 for(let y of [.433,2.398])B(x,y,2.51,.23,.263,.234,ivory11,true)
 beam(x,1.923,2.51,x-j*.512,2.46,2.51,.092,p)
 }
 for(let j of [-1,1]){
 B(j*2.07,1.069,2.51,1.824,.091,.094,p)
 for(let q=0;q<10;q++)turn11(j*(1.26+q*.179),.24,2.51,.091,.796,ivory11,foot11)
 }
 B(0,2.669,2.104,6.65,.131,1.535,0xa55134,true,.19)
 for(let u=-3.21;u<3.28;u+=.19)beam(u,2.902,1.36,u,2.587,2.847,.062,0xb45a35)
}
function retreat12(l,i){
 let c=facade12[i],h=l===2?5.976:3.372,p=paint12house[i]
 B(0,h/2,-1.859,8.361,h,2.664,c,true)
 tiles12(0,h,-1.859,8.897,3.146,1.09,0x9d5039,true)
 for(let j of [-1,1]){
 for(let y of l===2?[1.482,4.5]:[1.482]){
 sash12(j*1.48,y,-.508,p)
 for(let x of [1.348,3.398])sash12(j*x,y,-3.194,p,2)
 }
 let X=3.098*j
 B(X,1.514,1.137,2.16,3.023,3.875,c,true)
 tiles12(X,3.019,1.107,2.606,4.284,1,0xac5739,true)
 sash12(X,1.447,3.09,p,0,true)
 for(let z of [.105,2.006])sash12(4.196*j,1.524,z,p,j>0?1:3)
 B(X,.208,1.12,2.231,.41,3.918,trim,true)
 }
 porta12(0,-.501,walnut)
 if(l===2){rose11(0,4.557,-.48,1.11);cross(0,7.445,-1.459,.87,walnut)}
 B(0,.049,1.159,4.11,.097,3.197,0xc3aa85)
 if(l){
 for(let i=-1;i<=1;i++){
 let x=i*1.373
 for(let q=0;q<16;q++){let a=q*Math.PI/15
 B(x+.666*Math.cos(a),1.992+.656*Math.sin(a),.482,.175,.149,.248,ivory11,false,0,0,a)}
 }
 for(let j of [-1,1])for(let x of [.682,2.027])col11(j*x,.087,.491,1.961,.159,ivory11,trim)
 B(0,2.732,.017,4.204,.151,1.336,0xad5133,true,.22)
 for(let j of [-1,1]){C(1.512*j,.401,2.44,.42,.644,.42,timber);O(1.512*j,1.376,2.44,.604,2.186,.611,0x516839)}
 }
 if(l===2){C(0,.31,1.83,1.346,.423,1.346,trim,true);C(0,.535,1.83,1.147,.047,1.147,0x6c9697);turn11(0,.526,1.83,.454,.755,ivory11,foot11)}
}
function hall12(l,i){
 let c=tiles11[i]
 B(0,.125,0,9.892,.249,6.804,trim,true)
 for(let k=0;k<17;k++)B(0,.249,-3.19+.399*k,9.663,.037,.385,k%2?0xad7756:0xbc885e)
 for(let j of [-1,1]){
 for(let x of [-4.526,-1.536,1.536,4.526]){
 B(x,1.783,j*2.917,.202,3.03,.203,walnut,true)
 B(x,.632,j*2.917,.361,.746,.369,ivory11,true)
 beam(x,2.58,j*2.917,x,3.309,j*2.136,.143,timber)
 beam(x,3.184,j*2.917,x,Math.abs(x)>3?3.32:4.24,0,.11,walnut)
 }
 B(0,3.222,j*2.917,9.723,.208,.21,walnut,true)
 if(l)for(let k=-19;k<=19;k++){
 let y=3.027-.223*Math.cos(k*.523)
 if(l===2)put(gable,k*.239,y,j*2.942,.218,.276,.037,[0xbe583d,0xdfb861,0x5e8985,0xf6dbb7][(k+20)%4],false,Math.PI)
 else O(k*.239,y,j*2.942,.101,.135,.101,0xffda78)
 }
 }
 tiles12(0,3.293,0,9.99,6.919,1.634,c,true)
 for(let x of [-3,0,3])for(let z of [-1.386,1.386]){
 turn11(x,.27,z,.611,.732,walnut,foot11)
 C(x,1.06,z,1.709,.151,1.709,l?ivory11:timber,true)
 for(let j=0;j<4;j++){
 let r=j*Math.PI/2,U=Math.cos(r),V=Math.sin(r)
 C(x+1.054*U,.725,z+1.054*V,.526,.138,.526,walnut,true)
 C(x+1.054*U,.462,z+1.054*V,.128,.458,.128,timber)
 if(l)C(x+.55*U,1.157,z+.55*V,.283,.037,.283,0xb5cdd2)
 }
 if(l===2)bouquet11(x,1.158,z,.703,0xb15442)
 }
 if(l===2)for(let j of [-1,1]){
 B(j*4.827,1.391,0,.15,2.26,1.816,walnut,true)
 for(let y of [.948,1.61,2.132])B(j*4.547,y,0,.537,.106,1.846,timber,true)
 }
}
function shop12(l,i){
 B(0,1.52,-.344,5.446,3.038,3.577,0xc69563,true)
 for(let j=-12;j<=12;j++)B(j*.213,1.58,1.462,.037,2.861,.066,walnut)
 B(0,1.271,1.481,2.841,2.531,.133,0x392f28)
 for(let j of [-1,1]){
 let u=j*1.41
 B(u,1.303,1.603,1.292,2.511,.146,paint12house[i],true)
 for(let k of [-1,1])beam(u-.606,1.317+k*1.114,1.692,u+.606,1.317-k*1.114,1.692,.092,ivory11)
 sash12(2.747*j,1.526,-.477,walnut,j>0?1:3)
 }
 tiles12(0,3.02,-.327,5.887,4.064,1.58,slate,true)
 for(let k=0;k<5;k++)B(-1.781,.08+.141*k,2.092,1.887,.127,.536,woods[k%3],true)
 B(.0,2.796,1.934,5.08,.116,1.065,timber,true,.189)
 if(l)for(let k=0;k<l*2;k++)C(1.728+.236*(k%2),.176+.248*(k>>1),2.021,.287,.897,.287,timber,true,Math.PI/2)
}
function parking12(l,i){
 ornamental('estacionamento')
 for(let x of [-3.711,-1.227,1.245,3.697])B(x,.149,-1.973,1.571,.198,.255,ivory11,true)
 if(!l)return
 for(let x of [-4.858,0,4.858]){
 B(x,1.723,-1.48,.183,3.346,.184,slate,true)
 beam(x,2.264,-1.48,x,3.119,.39,.151,slate)
 B(x,3.116,0,.158,.16,4.439,slate,true,.089)
 B(x,2.99,2.003,.491,.101,.231,0xffe3af,true)
 }
 if(l===2)for(let k=-6;k<=6;k++){
 B(k*.762,3.273,0,.741,.081,4.684,tiles11[i],true,.089)
 for(let j of [-1,1])B(k*.762+j*.202,3.331,0,.029,.044,4.639,trim,false,.089)
 }
}
