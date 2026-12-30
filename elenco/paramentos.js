;(function(E){
const {db,shade}=E,ink='#29232b',linen='#fffbee'
function cruz(K,x,y,r,gold){
 K.at(x,y,()=>K.path('M-2 -7 L2 -7 L1 -2 L6 -3 L6 1 L1 0 L2 8 L-2 8 L-1 0 L-6 1 L-6 -3 L-1 -2Z',gold,null),0,r)
}
function borda(K,x0,y0,x1,y1,w,color,trim,n){
 const {line:L,path:P,oval:O,at:A,star}=K,len=Math.hypot(x1-x0,y1-y0)
 A(x0,y0,()=>{
 let d='M0 0 V'+len
 L(d,shade(trim,-66),w+2);L(d,trim,w);L(d,n?color:shade(trim,-16),w-4)
 if(!n)return
 for(let y=6;y<len-2;y+=13){
 if(n<2)P('M0 '+(y-4)+'l3 4 -3 4 -3 -4Z',trim,null)
 else A(0,y,()=>{
 L('M0 -7 Q-4 -2 0 0 T0 7',trim,1.25)
 P('M0 0 Q-7 0 -5 -5 Q0 -5 0 0 M0 2 Q6 2 5 6 Q0 6 0 2',trim,null)
 if(n>2)O(0,0,1.6,1.6,'#fff6c7',null)
 })
 }
 if(n>=3)for(let j of [-1,1])for(let y=2;y<len;y+=4)O(j*(w/2-1),y,.65,.84,'#fff9d4',null)
 },Math.atan2(x0-x1,y1-y0))
}
function casula(K,o){
 const {c,path:P,line:L,oval:O,at:A,clip,star}=K
 const model=db.casula[o.modelo||0],cor=db.cor[o.cor||0],col=cor.tecido,n=model.grau,gold=n===3?'#e4ebed':n>=4?'#f6cd69':cor.galão,deep=shade(col,-41),panel=col==='#f4ecda'?'#905923':shade(col,-28),roman=model.corte==='romana'
 let d=roman?'M-14 -2 Q-37 1 -45 15 C-35 44 -34 68 -35 106 L-37 156 Q0 183 37 156 L35 106 Q32 48 45 15 Q33 0 14 -2 Q0 16 -14 -2Z':'M-14 -2 Q-51 1 -70 76 Q-61 79 -49 82 L-50 142 Q-29 172 0 187 Q33 165 49 142 L48 85 L70 76 Q54 6 14 -2 Q0 15 -14 -2Z'
 // Na versão com volume, a gótica é fechada dos ombros até o cotovelo.
 if(o.tela&&!roman)d='M-72 -14 H72 V77 L50 84 V142 Q33 167 0 187 Q-29 172 -50 142 V84 L-72 77Z'
 P(d,col,o.tela?null:ink)
 clip(d,()=>{
 for(let j of [-1,1])A(0,0,()=>{
 P('M-32 12 Q-15 75 -31 180 L-52 168 L-46 74 L-65 80Z',deep+'79',null)
 P('M-18 23 Q-14 76 -21 180 L-10 177Z',shade(col,28)+'80',null)
 L('M-38 8 Q-27 18 -24 46 M-28 104 L-34 154',deep,1.05)
 },0,j,1)
 if(n>=2)for(let y=11;y<182;y+=16)for(let x=-56+((y-11)%32?0:8);x<56;x+=16)A(x,y,()=>{
 if(n===3)star(0,0,4,'#e1eaeea0',8)
 else{
 let f=n>=4?gold+'a0':(o.cor===0?'#aa854781':'#ffe9b34d')
 P('M0 6 Q-1 0 -5 0 Q-3 -5 0 1 Q-3 -4 0 -6 Q3 -4 0 1 Q3 -5 5 0 Q1 0 0 6Z',f,null)
 L('M-2 2 L2 2',f,1)
 }
 })
 for(let w of [n>=3?14:9,n>=3?11:6,3])L(d,w===3?deep:w===14||w===9?panel:gold,w)
 if(n>2)L(d,'#fff4bd',5)
 const strip=(...xy)=>borda(K,...xy,n>=4?18:13,panel,gold,n)
 if(!roman){strip(-48,12,0,58);strip(48,12,0,58);strip(0,56,0,191)}
 else{if(o.back||n===5)strip(-41,46,41,46);strip(0,2,0,175)}
 if(n>=3){
 let y=roman?48:60
 for(let k=0;k<24;k++)A(0,y,()=>P('M-1 -13 L0 -'+(k%2?22:26)+' L1 -13Z',gold,null),k*Math.PI/12)
 O(0,y,17,17,gold,shade(gold,-81),1);O(0,y,14.7,14.7,panel,'#fff3c8',1)
 if(n===3)star(0,y,12,gold,8)
 else {c.fillStyle=gold;c.font='bold 13px Georgia';c.textAlign='center';c.save();if(!o.tela&&Math.sin(o.angle)<0)c.scale(-1,1);c.fillText(n===5&&roman?'PAX':'IHS',0,y+4);c.restore();cruz(K,0,y-7,.4,gold)}
 if(n===5)for(let i=0;i<8;i++)O(Math.sin(i*.785)*16,y+Math.cos(i*.785)*16,1.8,1.8,i%2?'#fff2d6':'#af3835',ink,.5)
 }
 })
 if(model.id===4)for(let x=-34;x<=34;x+=3)L('M'+x+' '+(169-x*x*.01)+'v6',gold,1.6)
 if(!o.tela)L(d,ink,2.1)
 P('M-15 -3 Q0 11 15 -3 L18 4 Q0 21 -18 4Z',gold,ink,1.3)
 L('M-13 -3 Q0 7 13 -3',linen,3.6)
}
function alva(K,h=262,trans=0){
 const {path:P,line:L,at:A,oval:O}=K
 A(0,0,()=>{
 P('M-14 -3 Q-32 1 -41 13 Q-33 55 -31 89 L-48 254 Q-20 268 0 261 Q31 267 49 253 L32 87 L41 13 Q30 0 14 -3 Q0 14 -14 -3Z',linen)
 for(let j of [-1,1])A(0,0,()=>{
 P('M-32 38 L-24 83 L-38 251 L-46 252 L-29 86Z','#d5d0c4',null)
 P('M-14 92 L-17 256 L-24 258Z','#e0dacb',null)
 L('M-24 16 Q-29 37 -18 51 M-36 52 Q-32 70 -18 76 M-4 98 L-9 230','#b8b2a5',1.5)
 },0,j,1)
 L('M-46 232 Q0 244 46 232 M-46 236 Q0 248 46 236 M-47 251 Q0 264 47 251','#aa9672',1.45)
 for(let x=-42;x<46;x+=7)O(x,251-.0028*x*x,2.5,4.3,null,'#c4b79e',1.2)
 },0,1,h/262)
}
function peca(K,i,o){
 const {path:P,line:L,at:A,oval:O}=K,col=db.cor[o.cor||0],gold=col.galão
 if(i===0){
 P('M-13 -8 L-35 1 L-23 19 Q1 9 23 19 L35 1 L13 -8 Q1 0 -13 -8Z',linen)
 L('M-25 11 Q-8 20 24 73 M22 12 Q7 19 -23 75','#dfdac9',2.5)
 L('M-23 3 Q0 13 22 3','#a69f8e')
 }
 if(i===1)alva(K)
 if(i===2){
 let d='M-32 79 Q-7 88 32 79 M-31 84 Q1 94 31 84 M17 84 Q32 104 19 162 M16 84 Q20 111 10 152'
 L(d,'#776545',5.4);L(d,'#f6e4b7',3.3)
 O(16,85,6,6,'#eed299','#8e7249',1)
 for(let [x,y] of [[19,162],[10,152]])A(x,y,()=>{P('M-2 0 L-5 13 L6 13 L2 0Z','#c29a54','#75552e',1);O(0,0,3,4,'#e8c683','#866937',1);L('M0 4 V12',linen)})
 }
 if(i===3){
 P('M-8 -3 L8 -3 L9 32 L13 53 Q0 58 -13 53 L-8 32Z',col.tecido)
 L('M-11 48 Q0 52 11 48 M-8 4 L8 4',gold,2.7);cruz(K,0,33,1,gold)
 for(let j=-9;j<=9;j+=3)L('M'+j+' 55v5',gold,1.5)
 }
 if(i===4)for(let j of [-1,1])A(0,0,()=>{
 let d='M-15 -3 Q-23 37 18 79 L28 143 L3 146 L4 87 Q-32 41 -25 0Z'
 P(d,col.tecido);L('M-22 1 Q-25 36 8 85 L7 143 M-17 3 Q-16 37 16 83 L24 142 M6 138 L24 136',gold,1.9);cruz(K,15,122,.95,gold)
 for(let x=5;x<28;x+=3)L('M'+x+' 145v6',gold,1.4)
 },0,j,1)
 if(i===5)casula(K,o)
}
function amostra(canvas,i,o){
 const c=canvas.getContext('2d'),K=E.kit(c),w=canvas.width,h=canvas.height
 c.clearRect(0,0,w,h)
 const [width,y,height]=[[83,-11,91],[101,-8,277],[75,72,108],[32,-8,73],[65,-9,166],[148,-10,204]][i]
 let s=Math.min(w/width,h/height)*.93
 K.at(w/2,h/2,()=>K.at(0,-height/2-y,()=>peca(K,i,o)),0,s)
}
Object.assign(E,{peca,casula,alva,amostra,cruz})
})(Elenco)

