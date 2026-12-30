;(function(E){
const {db,shade}=E,ink='#29252d',linen='#fffbee'
function item(K,i){
 let {path:P,line:L,oval:O,at:A}=K
 if(i===1||i===8||i===10){
 P('M-13 -5 H13 V31 H-13Z',i===1?'#74383a':i===10?'#283443':linen)
 if(i===1){L('M-8 -4 V30 M-4 27 H12','#c4ab76');E.cruz(K,2,10,.95,'#ecc674')}
 if(i===8)L('M-13 -5 L1 15 L13 -5','#b3a78b')
 if(i===10){P('M-10 0 H10 V25 H-10Z','#9cc2c3',null);O(0,28,1,1,linen,null)}
 }else if(i===2){
 L('M0 1 Q-17 47 1 52 Q15 43 0 2 M1 52 V63')
 for(let j of [-1,1])for(let a=1;a<11;a++)O(j*Math.sin(a*.29)*7,a*4.8,2,2,'#93603b',ink,1)
 E.cruz(K,1,67,1,'#8f6933')
 }else if(i===4){L('M-10 2 Q4 -8 6 5 L6 105',ink,6);L('M-9 2 Q4 -8 6 5 L6 101','#895437',3)}
 else if(i===6){
 for(let j=-2;j<=2;j++){L('M0 17 L'+j*8+' -32','#305e44',2.4);for(let a=0;a<6;a++)O(j*8+4*Math.sin(a*1.05),-32+j*j*3+4*Math.cos(a*1.05),4,4,j%2?'#ce7978':linen,ink,.9)}
 P('M-17 -20 L0 18 L18 -20Z','#deb884')
 }else if(i===7){L('M-9 -10 Q-4 -19 0 -10 L1 95',ink,4);P('M0 87 L-12 8 L1 2 L13 8Z','#466178');L('M-5 12 L0 69 M6 10 L2 50')}
 else if(i){let c=i===9?'#d09e59':i===3?'#934940':'#664737'
 L('M-12 19 Q-11 -13 1 -7 Q13 -11 13 19',ink,4)
 P(i===5?'M-29 14 H29 V51 H-29Z':'M-21 13 H21 L26 46 Q3 53 -26 46Z',c)
 if(i===9)for(let y=16;y<44;y+=6)L('M-21 '+y+'q21 4 42 0','#926239',1.75)
 else {L('M-21 17 L-12 29 H12 L20 18');P('M-3 26 H3 V33 H-3Z','#dbb76b',ink,1)}
 }
}
// Todas as juntas usam a mesma referência. O eixo horizontal local aponta
// na direção da marcha. Só a projeção lateral muda ao virar o personagem.
const mix=(a,b,u)=>a+(b-a)*u
const unit=v=>Math.min(1,Math.max(0,v))
function render(canvas,p,options={}){
 const o={role:'fiel',fase:6,cor:1,modelo:0,kn:0,walk:0,phase:0,angle:0,time:0,bow:0,spread:0,...options}
 const c=canvas.getContext('2d'),K=E.kit(c),R=E.roupas,{path:P,line:L,oval:O,at:A}=K
 const w=canvas.width,h=canvas.height,skin=db.pele[p.pele],sacro=o.role==='diacono'||o.role==='subdiacono',priest=o.role==='padre'||sacro,server=o.role==='acolito',civil=!priest&&!server
 const stage=priest?o.fase:0,black='#30303b',white=server||stage>=2,vest=stage===6
 const angle=Math.atan2(Math.sin(o.angle),Math.cos(o.angle)),sign=angle<0?-1:1
 const front=Math.cos(angle),side=Math.abs(Math.sin(angle)),back=front<-.32
 o.back=back;o.side=side>.64;o.sub=o.role==='subdiacono'
 const seat=o.conf?1:unit(+o.sit||0),k=unit(o.kn)*(1-seat),t=o.time,phase=o.phase
 const motion=unit(o.walk)*(1-k)*(1-seat),swing=Math.sin(phase)*motion
 const pray=unit(o.prayer??(+!!(o.pray||server||vest&&!o.display)))
 const breath=Math.sin(2.2*t)*1.6*(1-.65*motion)
 const lean=unit(o.bow)+.045*motion
 const body=[.91,1,1.115,1.175][p.porte]
 const sleeves=civil?(p.traje===4?linen:db.tecido[p.tecido]):white?linen:black
 const manga=sacro&&vest?db.cor[o.cor].tecido:sleeves
 const short=civil&&[1,6,7,10,11].includes(p.traje)
 const rise=132+(o.comungante?45:84)*k+65*seat+5*Math.abs(swing)+breath+lean*10
 const length=410-rise,headY=-44+lean*21,fold=side*(4+lean*26)
 const rest=(o.rest||0)*(1-k)*(1-seat)
 const sway=4.2*swing*sign*front+rest*Math.sin(t*1.35)*1.7
 const scale=o.portrait?Math.min(w,h)/125:Math.min(w/268,h/450)
 K.px=scale
 c.clearRect(0,0,w,h);c.save()
 c.translate(w/2,o.portrait?h*.48:h-scale*418);c.scale(scale*sign,scale)
 if(o.tomba){c.translate(0,410);c.rotate(o.tomba);c.translate(0,-410)}
 if(o.portrait)c.translate(-fold,44-rise)
 // A sola se desloca para trás durante o apoio. A perna no ar flexiona o joelho.
 function leg(j){
 const stride=j*sign*swing,step=Math.max(0,j*sign*Math.cos(phase))*motion
 const width=front*j*16,drop=front*stride*8-j*side*3
 const footX=width+side*(stride*(civil?37:30)-(civil?46:25)*k+(civil?40:19)*seat)-sway
 const footY=length-2-(civil?22:12)*step+Math.min(0,drop)*(1-k)-3*k
 const kneeX=j*front*15+side*(stride*17+20*step+19*k+41*seat)-sway
 const kneeY=mix(length-88-12*step+drop*.48,length-15,k)
 const color=p.mulher?skin:db.base[p.base]
 const r=p.mulher?8.8:12.7
 if(civil){
 const thighX=front*j*16,hip=87
 const joint='M'+thighX+' '+hip+' Q'+thighX+' '+(hip+22)+' '+kneeX+' '+kneeY+' L'+footX+' '+(footY-13)
 L(joint,ink,2*r+3.2);L(joint,color,2*r)
 if(!p.mulher){
 L('M'+(kneeX-r*.52)+' '+(kneeY-6)+'l12 5 -9 2',shade(color,-25),1.4)
 L('M'+(footX-9)+' '+(footY-19)+'l17 1',shade(color,-28),1.35)
 }
 }
 // De joelhos, os sapatos recuam por baixo da roupa.
 if(k>.6&&civil&&!p.mulher){
 const d=unit((k-.6)/.4)
 A(kneeX,kneeY,()=>{
 P('M-12 -10 Q-10 -16 3 -15 Q15 -14 13 -2 Q13 11 5 12 Q-14 16 -12 -10Z',color,ink,1.65)
 L('M-9 -8 L-3 -6 L-7 -3 M-8 6 Q0 9 7 5',shade(color,-24),1.45)
 },0,d,d)
 }
 if(k>.82&&front>.82&&civil)return
 if(!civil){
 // A bota fica ligada à barra mesmo com a perna levantada.
 const ankle='M'+(footX*.76)+' '+(footY-28)+' L'+footX+' '+(footY-10)
 L(ankle,ink,17)
 }
 let flip=k>.55?-1:j===-1&&side<.45?-1:1
 A(footX,footY,()=>{
 P('M-11 -16 Q-2 -13 9 -16 L13 -10 Q24 -9 22 -1 Q6 3 -12 0Z',civil?db.sapato[p.sapato]:'#28262c')
 L('M-11 -3 Q6 -1 21 -4','#110f13',1.65)
 L('M2 -11 L8 -12','#918477',1)
 },step*.23-k*.16,.92*flip,1)
 }
 // Sentado, o pano cobre as coxas até os joelhos.
 function colo(cor){A(0,0,()=>{P('M-19 88 Q26 84 50 97 Q58 101 57 112 L55 174 Q18 181 -17 176Z',cor,null);L('M-19 88 Q26 84 50 97 Q58 101 57 112 L55 174 Q18 181 -17 176',ink,2);L('M-6 112 Q24 108 44 114 M30 128 L31 170 M6 130 L6 172',shade(cor,-22),1.5)},0,Math.min(1,side*1.18)*seat,1)}
 function lower(){
 const first=front*2*swing*sign-side>0?-1:1
 leg(first);leg(-first)
 if(civil&&p.mulher&&![7,11].includes(p.traje)){
 // A cintura fica no lugar; a barra acompanha a passada, o assento e os joelhos.
 const alto=(136-29*k-37*seat)/138,puxa=side*(7*k+6*seat+9*motion)/138
 c.save();c.translate(0,79);c.transform(body*(1+Math.abs(swing)*.07),0,puxa,alto,0,0);c.translate(0,-79);R.saia(K,p,o);c.restore()
 if(seat>.2&&side>.3)colo(db.base[p.base])
 }
 }
 function torso(){
 if(civil){
 let dress=p.traje===7||p.traje===11
 c.save()
 if(dress){
 c.transform(1,0,side*(.03*k+.03*seat+.033*motion),1-.16*k-.21*seat,0,0)
 }
 R.blusa(K,p,o);c.restore();if(dress&&seat>.2&&side>.3)colo(db.tecido[p.tecido]);return
 }
 const drape=(side*(k*2+seat*12)+Math.sin(phase-.55)*motion*5*front*sign)/250
 c.save()
 c.transform(1,0,drape,1,0,0)
 if(!white||server){
 A(0,0,()=>{
 R.batina(K,o)
 },0,1+.08*Math.abs(swing)+.08*k+.14*seat, (length-12+10*k)/262)
 }else A(0,0,()=>R.alva(K,o),0,1+.09*k+.12*seat,(length-12+10*k)/262)
 c.restore()
 if(server)A(0,0,()=>R.sobrepeliz(K,o),0,1,1-.1*k)
 if(!server){
 P('M-15 -9 L15 -9 L15 3 Q0 8 -15 3Z',black)
 if(!back)A(side*10,0,()=>P('M-6 -8 H6 V1 H-6Z',linen,ink,1),0,1-side*.45,1)
 }
 if(stage===1)R.amito(K,o)
 if(stage>=2){P('M-15 -9 Q0 1 15 -9 L21 4 Q0 14 -21 4Z',linen);L('M-17 -3 Q0 6 17 -3','#b1aa95')}
 if(stage>=3&&stage<6)R.cordao(K,o)
 if(stage===5)R.estola(K,o)
 if(o.conf&&!civil)R.roxa(K,o)
 }
 // Ombro, cotovelo e pulso independentes. Os alvos da Missa já estão
 // projetados pela câmera. Cada mão mantém seu lado anatômico ao virar.
 const gesto=civil&&p.mulher&&o.veiling!=null?E.gesto(o.veiling):null
 function joints(j){
 let idx=j*sign>0?1:0,target=o.hands?.[idx],left=idx===1
 const shift=-swing*j*sign,lat=front*j,ax=lat*32*body,ay=15-j*side*2
 const forward=shift*30,display=o.display?1:0
 let x=lat*(46*body+6+display*5)+side*(forward+4)
 let y=129-12*Math.abs(shift)-display*10-j*side*4+breath+front*shift*9
 let ex=lat*(43*body+3)+side*(forward*.39-7),ey=78-5*Math.abs(shift)
 const folded=o.conf?pray:mix(pray,1,seat)
 if(folded){
 x=mix(x,mix(lat*(5.5+o.spread*116)+side*54,lat*20+side*44,seat),folded)
 y=mix(y,mix(58-o.spread*25,89,seat)-j*side*2,folded)
 ex=mix(ex,lat*(vest?55:43)*body+side*11,folded)
 ey=mix(ey,mix(86,78,seat),folded)
 }
 if(rest){
 x=mix(x,lat*12+side*40,rest);y=mix(y,94+breath-3*j,rest)
 ex=mix(ex,lat*43*body+side*2,rest);ey=mix(ey,74,rest)
 }
 if(o.conf&&!target){x=lat*23+side*30;y=86}
 if(target){
 const tx=target[0]*sign-sway,ty=target[1]-rise
 const dx=tx-ax,dy=ty-ay,dist=Math.max(1,Math.hypot(dx,dy))
 const arc=Math.sqrt(Math.max(16,75**2-dist*dist*.25)),e=lat>=0?1:-1
 ex=(ax+tx)*.5+e*Math.min(48,arc)*Math.abs(dy)/dist
 ey=(ay+ty)*.5+Math.min(54,arc)*Math.abs(dx)/dist
 if(ty<ay){ex=(ax+tx)*.5+e*28;ey=(ay+ty)*.5+10}
 if(vest&&ty>15&&front>.15){
 // Levar o cotovelo até a lateral da casula, sem esticar o antebraço.
 const border=e*(db.casula[o.modelo].corte==='gotica'?52:38)*body
 const outside=mix(ex,border,unit((ty-15)/25))
 ex=tx+Math.max(-77,Math.min(77,outside-tx))
 ey=Math.max(ey,72)
 }
 const d=Math.max(1,Math.hypot(tx-ex,ty-ey))
 x=tx-12*(tx-ex)/d;y=ty-12*(ty-ey)/d
 }
 if(gesto){
 const {x:u,y:v,forca:q}=gesto
 x=mix(x,fold+j*(u+6),q);y=mix(y,headY+v+9,q)
 ex=mix(ex,j*(55+29*Math.min(1,Math.max(0,(60-y)/103))),q)
 ey=mix(ey,Math.min(76,y*.65+49),q)
 }
 // Mãos em lugar marcado: objeto que o ministro segura, gesto da rubrica ou susto de quem errou.
 const pega=o.objeto&&E.pegas[o.objeto],lado=lat>=0?1:0
 const marca=!target&&!gesto&&(o.erro&&lado?[20,-34,8]:o.maos?.[lado]||pega&&pega.maos[lado])||null
 if(marca){
 const e=lado?1:-1
 x=marca[0]+side*(marca[2]??pega?.em[2]??20);y=marca[1]
 ex=(ax+x)*.5+e*(y<6?27:18)*(1-side*.6);ey=y<6?(ay+y)*.5+17:Math.min(83,(ay+y)*.5+18)
 }
 const prop=civil&&!gesto&&!o.covered&&!o.pray&&seat<.1&&k<.05&&left?p.acessorio:0
 const near=j===-1&&side>.5
 const frontArm=!!gesto&&!back||(!back&&(side<.48||near||folded>.2||target||marca||rest>.2||shift>.1))||back&&near&&side>.74&&!folded
 const outside=vest&&frontArm&&target&&j<0&&side>.45&&y>0&&db.casula[o.modelo].corte==='romana'
 return {j,idx,ax,ay,ex,ey,x,y,prop,frontArm,near,folded:marca?0:folded,target,outside,marca}
 }
 // O contorno acompanha a rotação e a largura de cada segmento.
 function segment(x,y,X,Y,r,R,col){
 let d=Math.hypot(X-x,Y-y)
 A(x,y,()=>{
 P('M'+(-r)+' 0 Q'+(-r)+' '+(-r)+' 0 '+(-r)+' Q'+r+' '+(-r)+' '+r+' 0 L'+R+' '+d+' Q0 '+(d+1.7*R)+' '+(-R)+' '+d+'Z',col,ink,1.95)
 P('M'+(-r+1)+' 2 Q'+(-r*.37)+' '+(d*.64)+' '+(-R*.54)+' '+d+' L'+(-R+1)+' '+d+'Z','#18162520',null)
 },Math.atan2(y-Y,x-X)+Math.PI/2)
 }
 function upper(a){
 const {ax,ay,ex,ey}=a
 let radius=sacro&&vest?17:white?13.3:civil?10:11
 if(short){
 segment(ax,ay,ex,ey,8.5,7.6,skin)
 segment(ax,ay,mix(ax,ex,.56),mix(ay,ey,.56),radius,radius+1.4,sleeves)
 }else segment(ax,ay,ex,ey,radius,radius*.91,manga)
 }
 function fore(a){
 const {j,idx,ex,ey,x,y,prop,folded,target}=a
 const rot=gesto&&gesto.forca>.8?j*2.61:Math.atan2(y-ey,x-ex)-Math.PI/2
 const radius=sacro&&vest?14.5:white?12.5:civil?9:10
 const col=short?skin:manga
 segment(ex,ey,x,y,short?7.6:radius*.92,short?6.3:radius,col)
 if(prop)A(x,y+7,()=>item(K,prop),motion*.09*Math.sin(phase),0.94,prop===4?(length-y-9)/104:.94)
 // Continuidade no cotovelo e costura do punho.
 O(ex,ey,radius*(short?.74:.87),radius*(short?.74:.87),col,null)
 if(!short&&Math.hypot(x-ex,y-ey)>32)A(ex,ey,()=>{
 L('M-7 1 Q-3 5 3 4 M-7 5 L-3 8',shade(col,-24),1.35)
 },Math.atan2(y-ey,x-ex)-Math.PI/2)
 const jointPrayer=folded>.82&&!seat&&o.spread<.08&&!target
 if(jointPrayer){
 A(x,y,()=>{
 P('M-7 3 Q-9 -5 -5 -15 L-2 -24 Q0 -28 3 -24 L6 -8 Q10 -5 6 3Z',skin,ink,1.8)
 L('M1 -22 L2 -10 M-4 -15 L-4 -7',shade(skin,-36),1)
 },-.17*j*Math.abs(front),j,1)
 }else A(x,y,()=>{
 P('M-7 -3 L-8 7 Q-9 11 -5 12 Q-4 16 2 16 Q7 16 7 10 L8 3 L6 -3Z',skin,ink,1.55)
 L('M-7 4 Q-4 6 -4 9 L-6 12',shade(skin,-53),1.3)
 L('M-2 14 V10 M2 15 V10',shade(skin,-45),1.15)
 },rot)
 if(!short)A(x,y,()=>{
 P('M-10 -14 L10 -14 L12 1 Q0 4 -12 1Z',col,ink,1.5)
 L('M-10 -4 Q0 -2 10 -4',white?'#b4a27a':shade(col,-29),1.35)
 },Math.atan2(y-ey,x-ex)-Math.PI/2,radius/11,1)
 if(stage>=4&&idx===1)A(ex*.4+x*.6,ey*.4+y*.6,()=>E.peca(K,3,o),-.05+swing*.06,.7)
 }
 function head(){
 const sc=[.91,.92,.94,.91][p.porte]*(server?1.03:1)
 const tilt=rest*Math.sin(t*.88)*.029+lean*.55*side-(o.comungante ? .13*k : 0)+(o.cabeca||0)+Math.sin(t*1.45)*.014
 const dir=angle+(o.look||0),f=Math.cos(dir),mirror=Math.sin(dir)*sign<0?-1:1
 A(fold+rest*Math.sin(t*.92)*2,headY,()=>E.face(K,p,{...o,angle:dir,side:Math.abs(Math.sin(dir))>.64,back:f<-.32,talk:o.talk||o.erro,blink:!o.erro&&(o.blink??((t+E.hash(p.seed)%83*.1)%4.3<.12&&t>0))}),tilt,sc*mirror,sc)
 if(o.erro&&!back)for(let i of [0,1])A(fold+36+i*11,headY-26+i*13,()=>P('M0 -9 Q-7 2 0 6 Q7 2 0 -9Z','#9fd6ef',ink,1.4),.5)
 }
 A(sway,rise,()=>{
 lower()
 const porta=()=>{const q=o.objeto&&E.pegas[o.objeto];if(q)A(q.em[0]+side*q.em[2],q.em[1],()=>E.objetos[o.objeto](K,o),-(o.tomba||0)*2)}
 if(back)porta()
 const arms=[joints(1),joints(-1)]
 for(let a of arms)if(!a.frontArm){upper(a);fore(a)}
 A(0,0,()=>{
 P('M-12 -27 V0 Q0 11 13 0 L12 -27Z',skin)
 torso()
 },0,body,1)
 for(let a of arms)if(a.frontArm&&!a.outside)upper(a)
 if(vest&&o.display)for(let a of arms)if(a.frontArm)fore(a)
 if(vest)A(0,0,()=>{sacro?R.dalmatica(K,o):R.casula(K,o);if(o.veu&&back)R.umeral(K,o)},swing*.024,body,1-k*.13)
 for(let a of arms)if(a.frontArm&&(!gesto||back)&&!(vest&&o.display)){
 if(a.outside)upper(a)
 if(!a.marca)fore(a)
 }
 head()
 if(!back){
 if(o.veu)A(0,0,()=>R.umeral(K,o),0,body,1)
 porta()
 for(let a of arms)if(a.marca&&a.frontArm)fore(a)
 }
 if(gesto&&!back){
 A(fold,headY,()=>E.pano(K,p,o.veiling))
 for(let a of arms)fore(a)
 }
 })
 c.restore()
}
E.render=render
})(Elenco)
