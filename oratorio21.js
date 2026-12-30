// Altar portátil. O mesmo conjunto acompanha a família no quintal e na casa de Helena.
const Oratorio21=(()=>{
const nogueira=0x58301e,cedro=0x80462b,filete=0xbd8740,ouro=0xe3ba6c,brilho=0xffdf99,bronze=0x895626,linho=0xfaf6eb
const padroes=new Map()
function arte(nome,w,h,desenhar,forma=null,unlit=false){
 if(padroes.has(nome))return padroes.get(nome)
 const cv=document.createElement('canvas');cv.width=w;cv.height=h
 const c=cv.getContext('2d');c.save();desenhar(c,Elenco.kit(c));c.restore()
 const tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
 const mat=unlit?T.MeshBasicMaterial:T.MeshLambertMaterial
 const g=forma?forma():new T.PlaneGeometry()
 g.userData.finish=new mat({map:tex,side:T.DoubleSide,alphaTest:.38,toneMapped:false})
 padroes.set(nome,g);return g
}
function tinta(c,...cores){
 let g=c.createLinearGradient(0,0,c.canvas.width,c.canvas.height)
 cores.forEach((k,i)=>g.addColorStop(i/(cores.length-1),k));return g
}
function fio(c,w,h){
 let r=873,rand=()=>((r=Math.imul(r,1664525)+1013904223>>>0)/4294967296)
 for(let i=0;i<w*h*.048;i++){c.fillStyle=i%2?'#fff5d724':'#3517091a';c.fillRect(rand()*w,rand()*h,rand()*3,1.5)}
}
function flor(K,x,y,r,tom,n=6){
 K.at(x,y,()=>{for(let i=0;i<n;i++)K.at(0,0,()=>K.oval(0,-.61*r,r*.21,r*.4,tom,null),i*Math.PI*2/n);K.oval(0,0,r*.18,r*.18,tom,null)})
}
function pagina(id){
 const larga=id===0
 return arte('latim'+id,larga?768:448,560,(c,K)=>{
 const w=c.canvas.width,rubi='#9d3023',cor='#412a1f'
 c.fillStyle=tinta(c,'#fff5d7','#f6e4bb','#e7ce9e');c.fillRect(0,0,w,560)
 for(let d of [10,16]){c.strokeStyle=rubi;c.lineWidth=d===10?3:1;c.strokeRect(d,d,w-d*2,560-d*2)}
 for(let x of [28,w-28])for(let y of [28,532])flor(K,x,y,16,rubi,4)
 c.textAlign='center';c.fillStyle=rubi;c.font='bold 27px Georgia'
 c.fillText(['ORDINARIUM MISSÆ','IN PRINCIPIO','LAVABO','TE IGITUR','CANON MISSÆ'][id],w/2,53)
 const textos=[
 'Dómine Iesu Christe, Fili Dei vivi, qui ex voluntáte Patris, cooperánte Spíritu Sancto, per mortem tuam mundum vivificásti, líbera me per hoc sacrosánctum Corpus et Sánguinem tuum ab ómnibus iniquitátibus meis et univérsis malis.',
 'In princípio erat Verbum, et Verbum erat apud Deum, et Deus erat Verbum. Hoc erat in princípio apud Deum. Omnia per ipsum facta sunt, et sine ipso factum est nihil, quod factum est. In ipso vita erat, et vita erat lux hóminum. Et lux in ténebris lucet, et ténebræ eam non comprehendérunt.',
 'Lavábo inter innocéntes manus meas, et circúmdabo altáre tuum, Dómine. Ut áudiam vocem laudis, et enárrem univérsa mirabília tua. Dómine, diléxi decórem domus tuæ, et locum habitatiónis glóriæ tuæ. Ne perdas cum ímpiis, Deus, ánimam meam.',
 'Te ígitur, clementíssime Pater, per Iesum Christum, Fílium tuum, Dóminum nostrum, súpplices rogámus ac pétimus, uti accépta hábeas et benedícas hæc dona, hæc múnera, hæc sancta sacrifícia illibáta.',
 'Meménto, Dómine, famulórum famularúmque tuárum, et ómnium circumstántium, quorum tibi fides cógnita est et nota devótio, pro quibus tibi offérimus vel qui tibi ófferunt hoc sacrifícium laudis.']
 const col=larga?2:1,cw=(w-60)/col
 if(larga)K.line('M384 80V488','#b98455',2)
 for(let i=0;i<col;i++){
 let str=textos[i?3:id],x=36+i*cw,line='',row=0
 c.textAlign='left';c.font='bold 63px Georgia';c.fillStyle=rubi;c.fillText(str[0],x,128)
 c.font='25px Georgia';c.fillStyle=cor
 function imprime(){c.fillText(line,x+(row<2?54:0),98+row*31);row++;line=''}
 for(let s of str.slice(1).split(' ')){
 if(c.measureText(line+s).width>cw-15-(row<2?54:0))imprime()
 if(row>=13)break
 line+=s+' '
 }
 if(line)imprime()
 }
 K.line('M'+(w/2-82)+' 505h164',rubi,3);flor(K,w/2,505,18,rubi,6)
 fio(c,w,560)
 },null,true)
}
function tecido(lateral){
 return arte(lateral?'lado':'linho',lateral?768:1792,768,(c,K)=>{
 const w=c.canvas.width
 c.fillStyle='#f9f7f2';c.fillRect(0,0,w,664)
 for(let i=0;i<w;i+=5){c.fillStyle='#998c7610';c.fillRect(i,0,1,664)}
 // Renda de bilros com vazados na bainha.
 for(let y of [30,40,58,579,593,651,659]){c.fillStyle=y===40||y===593?'#aa7738':'#d0b787';c.fillRect(0,y,w,4)}
 for(let x=0;x<w;x+=64){
 K.at(x,625,()=>{K.line('M-32 0Q0 -29 32 0Q0 29 -32 0','#a97c3e',3);flor(K,0,0,15,'#c28e45',6)})
 K.at(x,662,()=>{
 K.path('M-42 0Q-30 67 0 83Q30 67 42 0Z','#dfd6bc',null)
 for(let i=-3;i<=3;i++)K.oval(i*8,26-i*i*1.7,4,12,'#fffdf7',null,0,i*.19)
 flor(K,0,53,19,'#fffdf8')
 K.line('M-42 0 Q-30 67 0 83 Q30 67 42 0','#fffef9',8)
 })
 }
 for(let x=24;x<w;x+=48)K.star(x,49,8,'#ac7941',4)
 fio(c,w,664)
 },()=>{
 const g=new T.PlaneGeometry(1,1,lateral?66:144,14),a=g.attributes.position
 for(let i=0;i<a.count;i++){
 const x=a.getX(i),u=.5-a.getY(i),ph=x*2*Math.PI*(lateral?6:13)
 a.setZ(i,(.006+.014*u)*(Math.cos(ph)+.24*Math.cos(ph*2))-.008*u)
 a.setY(i,a.getY(i)-.009*u*u*Math.cos(ph))
 }
 g.computeVertexNormals();return g
 })
}
// Véu de cálice com pregas, galão e bolsa.
function velo(){
 const cor=new T.Color(Elenco.db.cor[Elenco.roupa().cor].tecido).getHex()
 turn11(0,.005,0,.159,.243,ouro,foot11)
 const g=arte('veludo',512,512,(c,K)=>{
 c.fillStyle='#fff';c.fillRect(0,0,512,512)
 for(let i=0;i<530;i+=47)for(let j=0;j<535;j+=51)flor(K,i,j,16,'#dfd9d1',4)
 },()=>{
 const g=new T.PlaneGeometry(1,1,48,12),v=g.attributes.position
 for(let i=0;i<v.count;i++){
 let x=v.getX(i),k=.5-v.getY(i),z=.092+k*.105+k*.016*Math.cos(x*23)
 v.setXYZ(i,x*(.188+.213*k),.304-.298*k,z)
 }
 g.computeVertexNormals();return g
 })
 for(let j=0;j<4;j++)local12(0,0,0,j,()=>{
 put(g,0,0,0,1,1,1,cor)
 for(let n=-10;n<10;n++){
 let z=x=>.198+.014*Math.cos(x*23)
 beam(n*.019,.022,z(n/20),(n+1)*.019,.022,z((n+1)/20),.008,ouro)
 }
 })
 B(0,.314,0,.228,.025,.228,cor,true)
 for(let j of [-1,1]){B(j*.103,.328,0,.006,.004,.214,ouro);B(0,.328,j*.103,.214,.004,.006,ouro)}
 B(0,.33,0,.018,.004,.127,brilho);B(0,.33,-.018,.093,.004,.017,brilho)
 B(0,.168,.145,.015,.006,.112,ouro,false,1.235);B(0,.19,.143,.078,.014,.009,ouro,false,.34)
}


function livro(){
 const capa=0x702124
 for(let j of [-1,1]){
 B(.139*j,.016,-.009,.052,.032,.277,nogueira)
 beam(.139*j,.033,.104,.139*j,.171,-.124,.03,cedro)
 }
 B(0,.15,-.123,.365,.044,.04,nogueira)
 local12(0,.115,0,0,()=>{
 transform12.multiply(new T.Matrix4().makeRotationX(.492))
 B(0,-.013,0,.48,.034,.315,nogueira,true)
 B(0,.011,0,.483,.017,.318,capa,true)
 for(let j of [-1,1]){
 local12(.114*j,.033,0,0,()=>{
 transform12.multiply(new T.Matrix4().makeRotationZ(j*.099))
 B(0,0,0,.222,.029,.29,0xe9c782)
 for(let y of [-.006,.002,.009])B(0,y,0,.223,.003,.291,0xffeed3)
 put(pagina(j<0?3:4),0,.015,0,.22,.287,1,0xffffff,false,-Math.PI/2)
 })
 for(let k of [-1,1])B(j*.223,.023,k*.143,.038,.006,.032,ouro)
 for(let n=0;n<5;n++)B(j*.231,.039,-.099+.037*n,.021,.007,.019,n%2?ouro:capa)
 }
 B(0,.04,0,.011,.006,.31,0xb62c24)
 })
 B(0,.019,.146,.401,.038,.024,nogueira,true)
 for(let j of [-1,1])B(j*.02,.025,.167,.012,.044,.004,j>0?ouro:capa)
}
function vela(x,y,z,k=1){
 scale14(x,y,z,k,()=>{
 turn11(0,0,0,.207,.289,filete,[[0,0],[.48,0],[.48,.09],[.39,.14],[.24,.19],[.13,.28],[.13,.36],[.23,.43],[.16,.51],[.11,.56],[.09,.77],[.25,.87],[.43,.91],[.45,.96],[.44,1],[0,1]])
 for(let [h,r] of [[.027,.192],[.065,.087],[.103,.066],[.133,.092],[.224,.056],[.279,.189]])C(0,h,0,r,.011,r,brilho)
 C(0,.309,0,.086,.056,.086,bronze);C(0,.444,0,.062,.238,.062,0xffebbf)
 for(let j of [-1,1])pearl(.018*j,.535,.024,.013,j<0?.094:.049,.012,0xfff5d6)
 C(0,.565,0,.006,.032,.006,nogueira)
 turn11(0,.577,0,.041,.102,0xffa025,[[0,0],[.4,.1],[.5,.37],[.31,.68],[0,1]])
 O(0,.604,.009,.025,.057,.026,0xfff7b9);flame15(0,.621,.009,.28)
 })
}
// Folhas impressas, três colunas ao centro e duas sacras independentes.
function folha(id){
 const lista=Galeria26.opcoes(),larga=id===0,W=larga?1536:608,H=1040,nome='sacra'+id
 const conf=(id?[lista[id===1?0:4]]:lista.slice(1,4)).join()
 const velha=padroes.get(nome)
 if(velha&&velha.userData.conf!==conf){
 velha.userData.finish.map.dispose();velha.userData.finish.dispose();velha.dispose();padroes.delete(nome)
 }
 const atual=arte(nome,W,H,(c,K)=>{
 const estampa=(i,x,y,w,h)=>Galeria26.pinta(c,lista[i],x,y,w,h,()=>{const g=padroes.get(nome);if(g?.userData.finish.map.image===c.canvas)g.userData.finish.map.needsUpdate=true})
 c.fillStyle='#532a2b';c.fillRect(0,0,W,H)
 for(let i=0;i<5;i++){
 c.strokeStyle=['#c8a668','#221d23','#af884e','#865f43','#cab381'][i];c.lineWidth=i===2?6:3
 c.strokeRect(6+i*10,6+i*10,W-12-i*20,H-12-i*20)
 }
 for(let x=26;x<W-12;x+=29)for(let y of [25,H-25])flor(K,x,y,12,'#cfad77',5)
 for(let y=53;y<H-29;y+=29)for(let x of [26,W-26])flor(K,x,y,12,'#cfad77',5)
 const caja=(x,y,w,h)=>{
 c.fillStyle='#392128';c.fillRect(x-5,y-5,w+10,h+10)
 c.strokeStyle='#d2b37b';c.lineWidth=4;c.strokeRect(x-3,y-3,w+6,h+6)
 c.fillStyle='#f3e7cb';c.fillRect(x,y,w,h)
 }
 const vineta=(i,x,y,w,h)=>{caja(x,y,w,h);estampa(i,x,y,w,h)}
 const oracion=(x,y,w,h,t,titulo)=>{
 caja(x,y,w,h)
 c.fillStyle='#8a2926';c.textAlign='center';c.font='bold 19px Georgia'
 c.fillText(titulo,x+w/2,y+34)
 const n=Math.floor((h-65)/18),palabras=t.split(' ')
 c.textAlign='left';c.font='bold 54px Georgia';c.fillText(t[0],x+19,y+94)
 c.font='20px Georgia';c.fillStyle='#32231d';palabras[0]=palabras[0].slice(1)
 const paso=Math.min(30,(h-76)/Math.ceil(c.measureText(t).width/(w-54)))
 let pos=0
 for(let i=0;i<n&&pos<palabras.length&&62+paso*i<h-8;i++){
 let dx=i<3?44:0,lim=w-38-dx,l=''
 while(pos<palabras.length&&c.measureText(l+palabras[pos]).width<=lim)l+=palabras[pos++]+' '
 if(!l)break
 const ww=c.measureText(l.trim()).width
 c.save();c.translate(x+19+dx,y+62+paso*i);c.scale(Math.min(lim/ww,1.14),1);c.fillText(l.trim(),0,0);c.restore()
 }
 }
 const a='In princípio erat Verbum, et Verbum erat apud Deum, et Deus erat Verbum. Hoc erat in princípio apud Deum. Omnia per ipsum facta sunt, et sine ipso factum est nihil, quod factum est. In ipso vita erat, et vita erat lux hóminum. Et lux in ténebris lucet, et ténebræ eam non comprehendérunt. Fuit homo missus a Deo, cui nomen erat Ioánnes. Hic venit in testimónium, ut testimónium perhibéret de lúmine, ut omnes créderent per illum. Non erat ille lux, sed ut testimónium perhibéret de lúmine. Erat lux vera, quæ illúminat omnem hóminem veniéntem in hunc mundum. In mundo erat, et mundus per ipsum factus est, et mundus eum non cognóvit. In própria venit, et sui eum non recepérunt. Quotquot autem recepérunt eum, dedit eis potestátem fílios Dei fíeri, his qui credunt in nómine eius.'
 const b='Deus, qui humánæ substántiæ dignitátem mirabíliter condidísti, et mirabílius reformásti, da nobis per huius aquæ et vini mystérium eius divinitátis esse consórtes, qui humanitátis nostræ fíeri dignátus est párticeps, Iesus Christus, Fílius tuus, Dóminus noster. Qui tecum vivit et regnat in unitáte Spíritus Sancti Deus, per ómnia sæcula sæculórum. Amen. Lavábo inter innocéntes manus meas, et circúmdabo altáre tuum, Dómine. Ut áudiam vocem laudis, et enárrem univérsa mirabília tua. Dómine, diléxi decórem domus tuæ, et locum habitatiónis glóriæ tuæ. Ne perdas cum ímpiis, Deus, ánimam meam, et cum viris sánguinum vitam meam. In quorum mánibus iniquitátes sunt, déxtera eórum repléta est munéribus. Ego autem in innocéntia mea ingréssus sum: rédime me et miserére mei.'
 const d='Te ígitur, clementíssime Pater, per Iesum Christum, Fílium tuum, Dóminum nostrum, súpplices rogámus ac pétimus, uti accépta hábeas et benedícas hæc dona, hæc múnera, hæc sancta sacrifícia illibáta, in primis quæ tibi offérimus pro Ecclésia tua sancta cathólica: quam pacificáre, custodíre, adunáre et régere dignéris toto orbe terrárum. Meménto, Dómine, famulórum famularúmque tuárum, et ómnium circumstántium, quorum tibi fides cógnita est et nota devótio, pro quibus tibi offérimus vel qui tibi ófferunt hoc sacrifícium laudis.'
 const e='Súscipe, sancte Pater, omnípotens ætérne Deus, hanc immaculátam hóstiam, quam ego indígnus fámulus tuus óffero tibi Deo meo vivo et vero, pro innumerabílibus peccátis et offensiónibus et neglegéntiis meis, et pro ómnibus circumstántibus, sed et pro ómnibus fidélibus christiánis vivis atque defúnctis, ut mihi et illis profíciat ad salútem in vitam ætérnam. Amen. Offérimus tibi, Dómine, cálicem salutáris, tuam deprecántes cleméntiam: ut in conspéctu divínæ maiestátis tuæ, pro nostra et totíus mundi salúte, cum odóre suavitátis ascéndat. Amen. In spíritu humilitátis et in ánimo contríto suscipiámur a te, Dómine, et sic fiat sacrifícium nostrum in conspéctu tuo hódie, ut pláceat tibi, Dómine Deus. Veni, sanctificátor omnípotens ætérne Deus: et bénedic hoc sacrifícium, tuo sancto nómini præparátum.'
 const f='Dómine Iesu Christe, qui dixísti Apóstolis tuis: Pacem relínquo vobis, pacem meam do vobis: ne respícias peccáta mea, sed fidem Ecclésiæ tuæ, eámque secúndum voluntátem tuam pacificáre et coadunáre dignéris. Qui vivis et regnas Deus per ómnia sæcula sæculórum. Amen. Dómine Iesu Christe, Fili Dei vivi, qui ex voluntáte Patris, cooperánte Spíritu Sancto, per mortem tuam mundum vivificásti, líbera me per hoc sacrosánctum Corpus et Sánguinem tuum ab ómnibus iniquitátibus meis et univérsis malis; et fac me tuis semper inhærére mandátis, et a te numquam separári permíttas. Qui cum eódem Deo Patre et Spíritu Sancto vivis et regnas Deus in sæcula sæculórum. Amen. Percéptio Córporis tui, Dómine Iesu Christe, quod ego indígnus súmere præsúmo, non mihi provéniat in iudícium et condemnatiónem.'
 if(larga){
 for(let j of [0,1]){
 const x=j?1014:62
 vineta(j?3:1,x+63,57,334,218)
 for(let k of [x+22,x+438])for(let y=96;y<273;y+=63)flor(K,k,y,19,'#d8b368')
 oracion(x,293,460,687,j?f:e,j?'ANTE COMMUNIONEM':'AD OFFERTORIUM')
 }
 vineta(2,543,57,450,432);oracion(543,508,450,472,d,'CANON MISSÆ')
 }else{
 vineta(id===1?0:4,59,58,490,395)
 oracion(59,473,490,504,id===1?a:b,id===1?'INITIUM SANCTI EVANGELII':'AD MIXTIONEM AQUÆ ET VINI')
 }
 fio(c,W,H)
 },null,true)
 atual.userData.conf=conf;return atual
}
function madeira(x,y,z,w,h,d,vert=false){
 const m=arte('nogueira'+vert,512,512,(c,K)=>{
 let seed=235,r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 c.fillStyle=tinta(c,'#835137','#a26c43','#835135','#935f3c');c.fillRect(0,0,512,512)
 if(vert){c.translate(512,0);c.rotate(Math.PI/2)}
 for(let i=0;i<250;i++){
 const y=r()*512,f=r()*7
 c.strokeStyle=i%3?'#361c1027':'#e9bf8a32';c.lineWidth=.53+r()*2;c.beginPath()
 for(let x=0;x<=514;x+=3)c.lineTo(x,y+4*Math.sin(.029*x+f)+9*Math.sin(x*.011+y*.05)+r()*1.7)
 c.stroke()
 }
 fio(c,512,512)
 },()=>new T.BoxGeometry())
 put(m,x,y,z,w,h,d,0xffffff)
}
function remate(){
 const forma=new T.Shape()
 forma.moveTo(-.336,0);forma.bezierCurveTo(-.236,.012,-.27,.086,-.207,.094)
 forma.bezierCurveTo(-.111,.104,-.135,.2,-.071,.182);forma.lineTo(0,.267)
 forma.lineTo(.071,.182);forma.bezierCurveTo(.135,.2,.111,.104,.207,.094)
 forma.bezierCurveTo(.27,.086,.236,.012,.336,0);forma.closePath()
 return new T.ExtrudeGeometry(forma,{depth:.024,bevelSize:.008,bevelThickness:.006,bevelSegments:3})
}
const talha=remate()
function triptico(){
 // Caixa e folhas apoiadas, com pés recuados e inclinação para leitura.
 for(let j of [-1,0,1]){
 const w=j?.471:1.247,h=j?.771:.939
 local12(j*.922,.014,j?-.359:-.47,-j*.062,()=>{
 madeira(0,.018,0,w+.025,.036,.115)
 for(let v of [-1,1])beam(v*w*.32,.024,-.056,v*w*.32,.363,0,.015,nogueira)
 local12(0,.025,.025,0,()=>{
 transform12.multiply(new T.Matrix4().makeRotationX(j?-.116:-.047))
 madeira(0,h/2,0,w,h,.04)
 const bx=j?.018:.054,by=j?.016:.068
 put(folha(j<0?1:j?2:0),0,h/2,.021,w-2*bx,h-2*by,1,0xffffff)
 for(let k of [-1,1]){
 B(k*(w/2-bx),h/2,.024,.007,h-2*by,.006,nogueira)
 B(0,h/2+k*(h/2-by),.024,w-2*bx,.008,.006,nogueira)
 }
 if(!j){
 madeira(0,.035,.048,w+.036,.066,.07)
 madeira(0,h-.009,0,w+.024,.033,.063)
 put(arte('inscricao',1024,64,c=>{
 c.fillStyle='#83502e';c.fillRect(0,0,1024,64);c.font='bold 52px Georgia';c.fillStyle='#f3d087';c.textAlign='center'
 c.fillText('SANCTUS  ✠  SANCTUS  ✠  SANCTUS',512,51)
 }),0,.038,.084,1.005,.055,1,0xffffff)
 put(talha,0,h,-.016,1,1,1,cedro)
 for(let k of [-1,1])for(let v=0;v<4;v++)pearl(k*(.108+v*.032),h+.119-v*.022,.018,.041,.041,.015,bronze)
 cross14(0,h+.083,.036,.398,0xd3ad69)
 }
 })
 })
 }
}
function caixa(){
 const emblema=arte('monograma',512,384,(c,K)=>{
 c.textAlign='center';c.fillStyle='#efc77a';c.font='bold 210px Georgia';c.fillText('IHS',256,265)
 K.line('M256 28V124 M213 71H299','#efc77a',18)
 for(let j of [-1,1])K.at(256,195,()=>{
 K.line('M16 -83C120 -162 246 -82 211 26 Q196 66 165 51 M16 90 Q92 131 193 75','#deb362',10)
 flor(K,168,52,23,'#efc77a');flor(K,186,-76,21,'#efc77a')
 },0,j,1)
 for(let i=-1;i<=1;i++)K.at(256+i*30,307,()=>K.path('M-8 -20H8L0 45Z','#efc77a',null),i*.24)
 })
 madeira(0,-.174,0,2.209,.264,.951)
 madeira(0,-.285,0,2.262,.044,.995)
 madeira(0,-.063,0,2.395,.04,1.025)
 for(let j of [-1,0,1]){
 madeira(j*.808,-.022,0,.805,.044,1.089)
 }
 for(let j of [-1,1]){
 for(let k of [-1,1]){
 madeira(j*(.856+k*.036),-.17,.481,.025,.18,.032,true)
 B(j*.405,.001,k*.325,.053,.002,.089,0x855932)
 for(let t of [-1,1])C(j*.405+t*.015,.002,k*.325,.008,.003,.008,ouro)
 }
 }
 put(emblema,0,-.17,.487,.315,.203,1,0xffffff)
}


// Etapas de 1 a 7: mesa, toalhas, altar portátil, crucifixo e sacras, velas, relicário e flores.
// Relicário de mesa. A pequena teca oval fica abaixo da cruz.
function reliquias(){
 local12(0,0,-.165,0,()=>{
 turn11(0,0,0,.198,.167,filete,foot11)
 for(let [y,w] of [[.021,.17],[.073,.068],[.146,.089]])C(0,y,0,w,.014,w,ouro)
 const h=.262
 pearl(0,h,0,.195,.235,.051,bronze)
 pearl(0,h,.019,.165,.206,.045,brilho)
 pearl(0,h,.034,.139,.174,.04,0x702232)
 put(ring14,0,h,.059,.118,.151,.122,ouro)
 for(let i=0;i<24;i++){
 const a=i*Math.PI/12
 pearl(.086*Math.sin(a),h+.105*Math.cos(a),.019,.016,i%2?.032:.058,.018,i%2?ouro:filete,0,0,-a)
 }
 B(0,h,.056,.045,.036,.01,0xfff1d8,false,0,0,.785)
 B(0,h,.064,.01,.051,.006,ouro);B(0,h+.006,.064,.033,.009,.006,ouro)
 B(0,.423,0,.013,.083,.016,ouro);B(0,.437,0,.055,.013,.016,ouro)
 })
}
function flores(j){
 local12(j*1.02,0,-.092,0,()=>{
 turn11(0,0,0,.153,.181,0xf2e5cd,urn11)
 for(let y of [.013,.177])C(0,y,0,.131,.01,.131,filete)
 for(let i=0;i<9;i++){
 let a=i*2.4,r=i===0?0:.072+.044*(i%2),x=Math.sin(a)*r,z=Math.cos(a)*r,h=i===0?.374:.251+.084*Math.sin(i*4)**2
 beam(0,.154,0,x,h,z,.006,0x4c6735)
 pearl(.83*x,h-.043,z,.047,.114,.026,i%2?0x375830:0x728349,.58*Math.cos(a),0,-.76*Math.sin(a))
 for(let k=0;k<6;k++){
 let t=k*1.047
 pearl(x+.023*Math.sin(t),h,z+.022*Math.cos(t),.039,.033,.063,i%3?0xfff8e5:0x983644,-.59,t,0)
 }
 pearl(x,h+.016,z,.026,.026,.026,ouro)
 }
 })
}
function mesa(ate=7){
 const y=1.44
 group.userData.portatil21=true
 for(let i of [-1,1])for(let j of [-1,1]){
 let x=i*1.157,z=j*.423
 B(x,.537,z,.088,1.074,.088,cedro,true)
 B(x,.078,z,.103,.156,.103,nogueira,true)
 }
 B(0,1.05,0,2.514,.095,1.045,cedro,true)
 if(ate<2)return
 B(0,1.111,0,2.582,.047,1.111,linho)
 put(tecido(false),0,.797,.566,2.577,.673,1,0xffffff)
 for(let j of [-1,1])put(tecido(true),j*1.293,.625,0,1.106,1.016,1,0xffffff,false,0,j*Math.PI/2)
 if(ate<3)return
 local12(0,y,0,0,()=>{
 caixa();if(ate>3)triptico()
 B(0,.005,.105,.465,.01,.476,0xe4e2d8)
 // Na casinha o Santíssimo fica guardado: um pequeno sacrário de madeira no centro. No quintal, só a teca.
 if(ate>5){if(sacrarioCasa27())local12(.37,0,.02,0,reliquias);else reliquias()}
 if(ate>5&&sacrarioCasa27())local12(0,-y,0,0,()=>{const q=medida27('casa');sacrario27(q,nogueira,cedro,filete,ouro);madeira(0,q.y+q.h/2+.02,q.z,q.w+.08,.04,q.d+.06);put(talha,0,q.y+q.h/2+.03,q.z+.06,.5,.5,1,cedro)})
 if(ate>4)for(let j of [-1,1]){
 if(s.form&&cinema){
 for(let i=0;i<3;i++)vela(j*(.49+i*.139),0,-.134-.02*i,.75-.065*i)
 }else vela(j*.584,0,-.139,.797)
 }
 if(ate>6)for(const j of [-1,1])flores(j)
 })
}
return {mesa,livro,velo,folha}
})()
