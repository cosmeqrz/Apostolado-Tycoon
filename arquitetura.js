const glass11=[[0x6f929f,0xb8c7bc,0x849eaa],[0x784352,0xd9a564,0x92463e],[0x337263,0xd6b272,0x548a75],[0x355584,0xecbe6e,0x658caa],[0xd9932f,0xf6dc8a,0xc26a2c],[0x7d4a96,0xe9b445,0xc23a40]]
const tiles11=[0xae5638,0x495465,0x4b7972],colors11=[0xffedc9,0xdcbb91,0x97afba,0xddae9b]
const paneW11=()=>[.92,1.21,1.48][taste().pane||0]
function panes11(){if(casa20())return [.55,2.55];let n=3+(taste().window||0),d=half()[1];return Array.from({length:n},(_,i)=>(i/(n-1)-.5)*(2*d-3.7))}
function columns11(){return panes11().slice(1).map((v,i)=>(v+panes11()[i])/2).filter(v=>v>line11()+.7)}
function window11(x,y,z,h,turn){
 let d=taste(),w=paneW11(),c=glass11[d.glass||0].map(v=>!room&&night15()?new T.Color(v).lerp(new T.Color(0xffd27a),.35).multiplyScalar(3):room&&night15()?new T.Color(v).multiplyScalar(.45).getHex():v),H=h-2.69+.22*(d.pane||0),j=turn===1?1:-1
 arch(x,y,z,w,H,c[0],turn)
 for(let i=-1;i<=1;i++)for(let k=0;k<5;k++){
 let u=z+i*w*.287,v=y+H*(k+.51)/5
 B(x+j*.095,v,u,.026,H*.183,w*.267,c[(k+Math.abs(i))%3])
 if(d.pattern===1&&(!i||k===3))B(x+j*.119,v,u,.037,H*.21,w*.218,leaf11)
 else if(d.pattern===2){
 for(let q=0;q<4;q++)O(x+j*.119,v+.091*Math.sin(q*1.571),u+.078*Math.cos(q*1.571),.043,.111,.105,c[(k+2)%3])
 }else B(x+j*.116,v,u,.027,.164,.164,c[(k+1)%3],false,.785)
 }
 for(let i of [-1,1])B(x+j*.121,y+H/2,z+i*w*.146,.044,H,.034,ebony11)
 O(x+j*.112,y+H+.158,z,.054,.248,.248,leaf11)
}
function rose11(x,y,z,k=1){
 for(let [r,v,c] of [[1.55,0,trim],[1.33,.08,ivory11],[1.16,.138,ebony11]])C(x,y,z+v*k,r*k,.124*k,r*k,c,true,Math.PI/2)
 for(let j=0;j<12;j++){
 let a=j*Math.PI/6
 O(x+.347*k*Math.sin(a),y+.347*k*Math.cos(a),z+.217*k,.147*k,.327*k,.057*k,glass11[taste().glass||0][j%3],false,0,0,-a)
 }
 O(x,y,z+.245*k,.231*k,.231*k,.085*k,leaf11)
}
function camp11(w,d,h,r){
 const a=taste(),n=a.tower
 if(n!==1)cross(0,h+r+.98,a.pitch===3?d*.45:d-.22,1.14,ebony11)
 if(!n)return
 for(let i of n===2?[-1,1]:[0]){
 let x=i*(w-1.38),z=d-(i?1.26:1.72),Y=h+r+(a.height||0)*1.56+(n===1&&a.clock?2.36:.88),k=a.spire||0,b=i?0:a.pitch===3?h-.22:h+r*(1-1.6/w)-.15
 B(x,(Y+b)/2,z,2.65,Y-b,2.64,colors11[a.stucco||0],true)
 for(let j of [-1,1])for(let t of [-1,1]){
 B(x+j*1.18,(Y+b)/2,z+t*1.19,.32,Y-b,.33,trim,true)
 col11(x+j*1.098,Y+.2,z+t*1.098,2.26,.36,ivory11)
 }
 if(i)for(let y of [1.1,4.72])if(y+2.3<h){local12(x,y,z+1.36,0,()=>janela19(.8,1.72,i+1));local12(x+1.36*i,y,z,i===1?1:3,()=>janela19(.8,1.7,i+2))}
 for(let y of i?[b+.23,Y-.148,Y+2.404]:[Y-.148,Y+2.404]){
 B(x,y,z,2.95,.235,2.95,trim,true);B(x,y+.154,z,3.087,.105,3.087,plaster,true)
 }
 if(a.clock){
 C(x,Y-1.27,z+1.376,1.694,.15,1.694,walnut,true,Math.PI/2)
 C(x,Y-1.27,z+1.471,1.494,.09,1.494,ivory11,true,Math.PI/2)
 for(let k=0;k<12;k++)B(x+.633*Math.cos(k*.524),Y-1.27+.633*Math.sin(k*.524),z+1.525,.134,.047,.041,ebony11,false,0,0,k*.524)
 beam(x,Y-1.27,z+1.558,x-.31,Y-1.01,z+1.558,.063,ebony11);beam(x,Y-1.27,z+1.558,x+.39,Y-.9,z+1.558,.053,ebony11)
 }
 if(a.bell){
 B(x,Y+2.03,z,2.33,.22,.289,walnut)
 C(x,Y+1.78,z,.19,.5,.19,bronze11)
 turn11(x,Y+.622,z,1.29,1.11,0xb58341,bell11)
 C(x,Y+.752,z,1.31,.066,1.31,gold)
 O(x,Y+.525,z,.262,.37,.262,ebony11)
 }
 let top=Y+2.645,m=[1.96,4.76,2.12][k],c=tiles11[a.tile||0]
 if(k===2)turn11(x,top,z,2.92,m,c,dome11)
 else{
 put(k===1?spire:pyramid11,x,top+m/2,z,k===1?3.19:4.22,m,k===1?3.19:4.22,c,true,0,k===1?Math.PI/8:Math.PI/4)
 }
 O(x,top+m,z,.355,.365,.355,leaf11);cross(x,top+m+.88,z,1.19,ebony11)
 }
}
const pyramid11=new T.CylinderGeometry(.001,.5,1,4)
function shell11(w,d,h,r){
 let a=taste(),col=colors11[a.stucco||0],tile=tiles11[a.tile||0]
 for(let j of [-1,1])for(let z of panes11())if(a.tower!==2||z<d-3.2)window11(j*(w+.003),1.04,z,h,j>0?1:3)
 if(a.portal)for(let j of [-1,1]){
 col11(j*1.886,.18,d+.354,3.845,.435,ivory11,trim)
 if(a.portal===2)col11(j*2.521,.18,d+.354,3.845,.435,ivory11,trim)
 }
 if(a.portal){
 let width=a.portal===2?5.94:4.46
 B(0,4.108,d+.317,width,.221,.751,ivory11,true)
 if(a.portal===2){
 frontao28(4.22,d,width,1.15)
 }
 }
 if(a.pitch!==3){const q=rosacea19(w,h,r);if(q)rose11(0,q.y,d+.06,q.k)}
 if(a.rear===1){const y=a.pitch===3?h/2+.5:h-.4,k=Math.min(1.25,(a.pitch===3?h/2-.9:Math.min(y-1.2,(h+r-y)*Math.cos(Math.atan2(r,w))-.45))/1.8);local12(0,0,-d-.06,2,()=>rose11(0,y,0,k))}
 if(a.rear===2)for(let i of [-1,0,1])if(!wing11()||Math.abs(i*w*.57-wing11().x)>wing11().W/2+.9)local12(i*w*.57,1.6,-d-.05,2,()=>janela19(1.1,h-2.9,i+3))
 camp11(w,d,h,r);relief11(w,d,h,r)
 if(a.dome){
 let z=-d+3.387,y=h+r-1.074-(a.pitch===3?1.19:0)
 C(0,y+.11,z,5.05,3.846,5.05,col,true)
 for(let j=0;j<16;j++){let t=j*Math.PI/8; B(2.47*Math.sin(t),y+1.427,z+2.47*Math.cos(t),.463,.85,.105,slate,true,0,t)}
 C(0,y+2,z,5.269,.249,5.269,trim,true)
 turn11(0,y+2.09,z,5.27,2.86,0x47756d,dome11)
 if(a.dome===2){C(0,y+5.38,z,1.046,1.21,1.046,ivory11,true);turn11(0,y+5.94,z,1.273,.891,tile,dome11)}
 cross(0,y+(a.dome===2?7.56:5.703),z,.989,gold)
 }
 let ext=wing11()
 if(ext){
 let {x,z,W,D}=ext
 B(x,1.64,z,W,3.28,D,col,true)
 B(x,.24,z,W+.13,.48,D+.11,trim,true)
 for(let i of [-1,1]){local12(x+i*W*.27,1.05,z-D/2-.02,2,()=>janela19(.7,1.3,i+1));local12(x+i*(W/2+.01),1.05,z,i===1?1:3,()=>janela19(.7,1.3,i+2))}
 B(x,3.296,z,W+.349,.194,D+.294,walnut,true)
 for(let j of [-1,1])B(x,3.734,z+j*D*.25,W+.356,.178,Math.hypot(D*.5,.85)+.28,tile,true,j*Math.atan2(.85,D*.5))
 B(x,4.18,z,W+.387,.19,.224,tile,true)
 }
}
function wingRoom11(ext,h,c){
 const {x,z,W,D,door:u}=ext,[w,d]=half(),a=taste()
 let col=[ivory11,0xaab699,0xddbc8a][a.sacwall||0],wood=[timber,ebony11,0x456560][a.cabinet||0]
 B(x,-.14,z,W,.27,D,trim,true)
 for(let i=0;i<W;i++)for(let j=0;j<5;j++)B(x-W/2+i+.5,.006,z-D/2+D*(j+.5)/5,.988,.019,D/5-.017,(i+j)%2?0xcdb28a:0xeddbb9)
 anexo28(w,d,u,c,wood)
 B(0,(h+2.77)/2,-d,2*w,h-2.77,.306,c)
 B(x,1.661,z-D/2,W,3.32,.18,col,true)
 for(let j of [-1,1]){
 B(x+j*W/2,j>0?1.539:.233,z,.171,j>0?3.076:.466,D,col,true)
 }
 B(x,.593,z-D/2+.51,W-.4,1.186,.94,wood,true)
 B(x,1.192,z-D/2+.51,W-.31,.088,1,ivory11,true)
 for(let i=0;i<Math.floor(W-1);i++){
 let X=x+(i-(Math.floor(W-1)-1)/2)*.99
 for(let j=0;j<3;j++){frame11(X,.26+.339*j,z-D/2+1,.842,.265,wood,trim);O(X,.26+.339*j,z-D/2+1.04,.084,.091,.068,leaf11)}
 }
 cross(x,2.272,z-D/2+.103,.959,wood)
 bouquet11(x+W*.312,1.246,z-D/2+.536,.901,ivory11)
}
function roomOrnament11(w,d,h){
 let a=taste(),m=line11(),c=[0xcfba98,0xf3ece0,0x778780][a.deck||0]
 B(0,.06,(m-d+.19)/2,2*w-.4,.12,deck11()-.19,c,true)
 for(let j of [-1,1]){
 B(0,.122,m-.18,.01+2*w-.44,.015,.07,bronze11)
 B(j*(w-.47),.124,(m-d)/2,.067,.012,deck11()-.12,bronze11)
 }
 if(a.apse){
 const r=Math.min(2.6,h-3.5),y=h-.55-r;local12(0,0,-d+.26,0,()=>{faixa28({form:'arco',w:2*r,nasce:y,sobe:r},.3,.22,ivory11);fecho28(0,y+r-.03,0,.42,.3,ivory11,1.1)})
 for(let j of [-1,1])col11(j*(r+.15),.121,-d+.325,y-.121,.33,ivory11)
 if(a.apse===2)resplendor19(0,h-1.55,-d+.4,1.35)
 }
 if(a.columns)for(let j of [-1,1])for(let Z of columns11())col11(j*(w-1.32),0,Z,h-.115,.47,ivory11,a.columns===1?trim:gold)

}
function relief11(w,d,h,r){
 let a=taste(),v=a.portal||0,z=d+.172,u=w-(a.tower===2?2.7:.23)
 if(s.stage||v){
 for(let j of [-1,1]){
 for(let k=0;k<2;k++){
 let y=h-.13*k
 B(0,y-.07,z+(.19-k*.065),2*u,.115,.347,k?trim:ivory11,true)
 if(a.pitch!==3)beam(0,y+r-.254,z+.171,j*(u-.04),y-.061+(w-u)*r/w-.21,z+.171,.137,k?trim:ivory11)
 }
 let panes=panes11()
 for(let n=0;n<panes.length-1;n++){
 let Z=(panes[n]+panes[n+1])/2
 B(j*(w+.14),h*.445,Z,.32,h*.89,.44,ivory11,true)
 for(let Y of [.49,1.147,h*.87])B(j*(w+.143),Y,Z,.425,.23,.621,trim,true)
 for(let Y of [h*.71,h*.759])B(j*(w+.143),Y,Z,.366,.081,.504,trim,true)
 }
 B(j*(w+.105),h-.46,0,.25,.21,2*d,trim,true)
 }
 if(a.tower===2){
 for(let j of [-1,1]){
 let x=j*(w-1.38)
 for(let y of [.745,4.27,h-.19,h+1.17]){
 B(x,y,z-.039,2.834,.161,.343,trim,true)
 B(x,y+.106,z,2.94,.085,.398,ivory11,true)
 }
 for(let k of [-1,1])B(x+k*1.132,h/2,z+.038,.204,h,.26,ivory11,true)
 }
 }
 }
 if(!v)return
 let edge=v===2?0xc59e60:trim
 if(u>5.13&&a.tower===2)for(let j of [-1,1]){
 let x=j*(u+2.87)*.5,y=Math.min(2.371,h*.4)
 arch(x,.973,z+.047,1.407,y+.212,0x695041)
 B(x,1.02,z+.262,1.896,.221,.675,ivory11,true)
 B(x,.836,z+.259,1.462,.147,.574,edge,true)
 statue11(x,1.136,z+.268,1.754,v===2?0:j<0?1:2)
 for(let k of [-1,1])col11(x+k*.855,1.13,z+.23,y+.04,.157,ivory11,edge)
 const vao=h-.45-(y+2.05);if(vao>1.3)rose11(x,y+2.05+vao/2,z+.05,Math.min(.62,vao/3.7))
 }
 if(h>5.9){
 let y=(h+4.888)/2
 for(let j of [-1,1]){
 for(let x=1.12;x<2.85;x+=.4)O(x*j,y-.04,z+.102,.178,.382,.143,edge,false,0,0,j*.792)
 B(j*1.825,y-.317,z+.121,2.046,.08,.211,ivory11)
 }
 halo11(0,y,z+.094,.452,edge)
 cross(0,y,z+.192,.627,ebony11)
 }
 for(let j of [-1,1])for(let i=0;i<4;i++)B(j*(1.31+.089*i),1.211+i*.379,z+.109,.207,.219,.151,edge,false,0,0,.785)
 if(a.tower!==1&&a.pitch!==3){const q=rosacea19(w,h,r);if(q)for(let j of [-1,1])for(let i=0;i<6;i++){const x=q.k*1.8+.35+.343*i;if(x<(h+r-q.y)*w/r-.9)B(j*x,q.y,z-.06,.187,.196,.142,ivory11,false,0,0,.785)}}
}

// Cobertura de quatro águas com espigões, fiadas e cumeeira recuada.
const hip11=new T.BufferGeometry()
hip11.setAttribute('position',new T.Float32BufferAttribute([
 -1,0,1,1,0,1,0,1,.48, 1,0,-1,-1,0,-1,0,1,-.48,
 -1,0,1,0,1,.48,0,1,-.48, -1,0,1,0,1,-.48,-1,0,-1,
 1,0,-1,0,1,-.48,0,1,.48, 1,0,-1,0,1,.48,1,0,1
],3));hip11.computeVertexNormals()
function hipped11(w,d,h,r,col){
 let W=w+.275,D=d+.263
 put(hip11,0,h,0,W,r,D,col,true)
 B(0,h-.04,0,2*W,.195,2*D,walnut,true)
 for(let i of [-1,1])for(let j of [-1,1])beam(i*W,h,j*D,0,h+r,j*D*.48,.128,trim)
 for(let j of [-1,1]){
 for(let x=0;x<2*W;x+=.245)beam(x-W,h+.05,D*j,0,h+r+.04,D*j*.48,.059,col)
 for(let z=-D;z<D;z+=.245)beam(W*j,h+.034,z,0,h+r+.04,z*.48,.058,col)
 for(let i=1;i<17;i++){
 let k=i/17
 B(0,h+r*k+.046,D*j*(1-.52*k),2*W*(1-k),.028,.032,walnut)
 B(W*j*(1-k),h+r*k+.046,0,.032,.028,2*D*(1-.52*k),walnut)
 }
 }
 B(0,h+r+.055,0,.214,.156,.968*D,trim,true)
}
// Varanda do coro, com balaústres e, na versão completa, o órgão de tubos.
function varandaCoro30(w,prof,orgao,q){galeria34(w,prof,orgao,q)}
function orgao34(w,d){
 {
 B(0,4.04,d-.738,Math.min(4.944,2*w-.4),1.14,.884,walnut,true)
 for(let m of [-2,-1,0,1,2].filter(m=>Math.abs(m)*.967+.5<w)){
 let x=m*.967,z=d-1.119,h=m===0?2.083:Math.abs(m)===2?1.639:1.188
 B(x,4.62+h*.5,z+.551,.924,h,.256,ebony11,true)
 B(x,4.621,z+.176,.96,.105,.535,leaf11,true)
 B(x,4.67+h,z+.235,1.018,.13,.633,timber,true)
 B(x,4.773+h,z+.235,1.098,.081,.692,leaf11,true)
 for(let b of [-1,1]){
 col11(x+b*.421,4.673,z+.036,h,.093,0x965931,gold)
 beam(x,4.997+h,z-.026,x+b*.53,4.774+h,z-.026,.074,leaf11)
 }
 for(let i=-2;i<=2;i++){
 let len=h-.143-Math.abs(i)*.123
 C(x+i*.149,4.668+len/2,z+.19,.128,len,.128,0xcac8b8)
 C(x+i*.149,4.812,z+.19,.146,.047,.146,gold)
 B(x+i*.149,4.939,z+.121,.084,.043,.019,slate)
 }
 B(x,4.062,z-.062,.841,.733,.084,trim,true)
 B(x,4.062,z-.123,.774,.675,.047,timber)
 if(m)cross(x,4.044,z-.168,.312,leaf11)
 }
 B(0,4.062,d-1.429,1.318,.093,.456,timber,true)
 for(let j=-13;j<=13;j++)B(j*.043,4.139,d-1.48,.039,.052,.254,ivory11)
 for(let j=-11;j<=11;j++)if(j%3)B(j*.043,4.175,d-1.402,.026,.046,.129,ebony11)
 B(0,3.839,d-1.932,1.01,.101,.315,timber,true)
 for(let j of [-1,1])B(j*.391,3.657,d-1.932,.096,.342,.28,walnut)

 }
 }
