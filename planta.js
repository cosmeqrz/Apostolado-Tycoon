// Terra de Fé — planta, encaixes, orçamento e regras comuns de ocupação
let studio=null
const clone11=o=>structuredClone(o)
const dim11=()=>casa20()?[3.25,3.9]:s.blocks?(()=>{let [x,z,X,Z]=bounds12();return [Math.max(-x,X),Math.max(-z,Z)]})():[5+1.5*(taste().width??s.stage),6.5+2*(taste().lengthN??s.stage)+.5*(taste().bay||0)]
const deck11=()=>casa20()?2.9:3.45+(taste().bay||0)
const back11=()=>-half()[1],line11=()=>s.blocks?edge12():back11()+deck11()
const altar11=()=>s.items.find(a=>a.type==='altar')
const rank11=d=>Math.min(3,Math.floor(((d.width||0)+(d.lengthN||0)+(d.bay||0)+1)/2))
function base11(){
 return {width:s.stage,lengthN:s.stage,bay:0,wall:0,floor:0,wood:0,rail:0,window:0,glass:0,cloth:0,flowers:0,...taste(),
 tower:Number(taste().tower===true?(s.stage===3?2:1):taste().tower||0),bell:+!!taste().bell,
 mensa:taste().mensa??s.altar,screen:taste().screen??(s.altar===2?2:0),lights:taste().lights??s.altar}
}
function wing11(){if(s.blocks)return null
 let d=taste(),[w,h]=half(),i=d.wing||0
 if(!i)return null
 let W=[0,4,6,2*w][i],D=[0,3.6,4.4,5][i],j=d.flank?-1:1
 return {W,D,x:j*(w-W/2),z:-h-D/2,door:j*(w-1.82)}
}
// Medidas reaproveitadas dentro de uma mesma verificação. Só a peça em movimento é medida de novo.
let sizes11=null
function measured11(fn,moving=null){
 if(sizes11)return fn()
 sizes11={map:new Map(),moving}
 try{return fn()}finally{sizes11=null}
}
function rectangles11(a){
 if(!sizes11||a===sizes11.moving)return outline11(a)
 let r=sizes11.map.get(a)
 if(!r)sizes11.map.set(a,r=outline11(a))
 return r
}
function outline11(a){
 if(a.type!=='capela'){let [w,d]=size(a);return [[a.x,a.z,w,d]]}
 if(s.blocks)return foot12(a);let [w,d]=half(),ext=wing11(),arr=[[0,0,2*w+.66,2*d+.74],[0,d+.83+lance17()/2,4.4,1.68+lance17()]]
 if(rampa17())arr.push([2.2+rampa17()/2,d+1.5,rampa17(),1.3,1])
 if(ext)arr.push([ext.x,ext.z,ext.W+.44,ext.D+.45])
 if(casa20())arr.push([-4.62,-2.45,2.8,3.1])
 return arr.map(([x,z,W,D,k])=>{let [u,v]=coords(x,z,a.r);return [a.x+u,a.z+v,...(a.r%2?[D,W]:[W,D]),k]})
}
const crossRect11=([x,z,w,d],[X,Z,W,H],gap=0)=>Math.abs(x-X)<(w+W)/2+gap-.001&&Math.abs(z-Z)<(d+H)/2+gap-.001
function inside11(x,z,r=.28){if(s.blocks)return [-r,r].every(i=>[-r,r].every(j=>at12(x+i,z+j)))
 let [w,h]=half(),ext=wing11()
 if(Math.abs(x)<=w-r&&Math.abs(z)<=h-r)return true
 if(casa20()&&naSacristia20(x,z,r))return true
 if(!ext)return false
 return Math.abs(x-ext.door)<.83-r&&Math.abs(z+h)<.54||
 Math.abs(x-ext.x)<=ext.W/2-r&&z<=-h-r&&z>=-h-ext.D+r
}
const passable11=['trilha','coro','tapete','passadeira','medalhao18','pedras','via','quadro','pergola']
function blocked11(a,x,z){
 if(passable11.includes(a.type))return false
 if(a.type==='capela')return rectangles11(a).some(([X,Z,w,d,k],i)=>i!==1&&!k&&Math.abs(x-X)<w/2-.12&&Math.abs(z-Z)<d/2-.14)
 let [u,v]=size(a);return Math.abs(a.x-x)<u/2+(a.type==='altar'?.39:.17)&&Math.abs(a.z-z)<v/2+(a.type==='altar'?.55:.17)
}
function issue11(a){
 if(a.type==='trilha')return roadIssue12(a)
 let t=a.type,[w,d]=size(a),[W,H]=half(),x=a.x,z=a.z,ext=wing11(),rect=rectangles11(a),flat=['pedras','via','tapete','passadeira','medalhao18'].includes(t)
 if(inside(a)){
 if(s.blocks){let e=item12(a);if(e)return e}else if(t==='quadro'){
 if(x<W-.55||Math.abs(z)+d/2>H-.45)return 'Fixe o quadro na parede lateral.'
 if(panes11().some(z0=>Math.abs(z0-z)<paneW11()/2+.69))return 'Escolha o espaço entre dois vitrais.'
 }else{
 let na=Math.abs(x)+w/2<W-.19&&Math.abs(z)+d/2<H-.19
 let an=casa20()?naSacristia20(x-w/2,z-d/2,.1)&&naSacristia20(x+w/2,z+d/2,.1):ext&&Math.abs(x-ext.x)+w/2<ext.W/2-.2&&Math.abs(z-ext.z)+d/2<ext.D/2-.2
 if(casa20()&&Math.abs(z+2)<d/2+.5&&Math.abs(x+3.3)<w/2+.45)return 'Deixe livre a porta da sacristia.'
 if(!na&&!an)return 'Fora da planta ou sobre uma parede.'
 if(ext&&Math.abs(x-ext.door)<w/2+.7&&Math.abs(z+H)<d/2+.86)return 'Deixe a porta da sacristia livre.'
 if(an&&ext&&z-d/2<-H-ext.D+1.1)return 'Há um armário na parede do fundo.'
 if(t==='altar'&&(an||a.r||z>line11()-1.75+.0001||Math.abs(x)>W-2.1))return 'O altar precisa ficar no presbitério, de frente para os bancos.'
 if(t==='coro'&&(a.r||z<H-2||taste().loft))return 'O coro precisa da entrada livre.'
 if(t==='pulpito'&&Math.abs(x)<1.9)return 'O púlpito fica na lateral.'
 if(!flat&&t!=='coro'&&t!=='altar'&&Math.abs(x)<w/2+.44&&z+d/2>line11()-.55)return 'Mantenha o corredor central livre.'
 if(taste().rail&&!flat&&Math.abs(z-line11()-.28)<d/2+.2)return 'Faixa da mesa da Comunhão.'
 if(taste().columns&&Math.abs(Math.abs(x)-(W-1.32))<w/2+.26&&columns11().some(v=>Math.abs(z-v)<d/2+.26))return 'Há uma coluna nesse ponto.'
 }
 }else{
 for(let [X,Z,u,v] of rect){
 // Check both sides of each lot boundary, including the notches at the rear.
 let xs=[X-u/2-.11,X+u/2+.11],zs=[Z-v/2-.11,Z+v/2+.11]
 for(let q of [-19.01,-18.99,18.99,19.01])if(q>xs[0]&&q<xs[1])xs.push(q)
 for(let q of [-14.01,-13.99])if(q>zs[0]&&q<zs[1])zs.push(q)
 if(xs.some(X=>zs.some(Z=>!owned(X,Z))))return 'Fora da divisa. Mova a peça ou adquira outro lote.'
 if(!flat&&Math.abs(X)<u/2+1.8&&Z+v/2>12.4)return 'Mantenha o portão de entrada livre.'
 }
 if(!flat&&t!=='capela'){let [X,Z]=door();if(Math.abs(x-X)<w/2+.85&&Math.abs(z-Z)<d/2+.85)return 'Deixe a escadaria desimpedida.'}
 }
 if(!inside(a)&&!flat&&!['pergola','poste','luminaria'].includes(t)&&bateVia22(t==='capela'?rect.filter((r,i)=>i!==1):rect))return 'Há um caminho aqui.'
 for(let b of s.items){
 if(a.id===b.id||inside(b)!==inside(a))continue
 if(b.type==='trilha'&&['pergola','poste','luminaria','via','pedras'].includes(t))continue
 if(b.type==='trilha'&&t==='capela'){if(rect.some(([X,Z,w,d],i)=>i!==1&&Math.abs(X-b.x)<w/2+.32&&Math.abs(Z-b.z)<d/2+.32))return 'Há uma estrada nesta área.';continue}
 if(t!==b.type&&[t,b.type].some(j=>['tapete','passadeira','medalhao18','coro','quadro'].includes(j)||rente31(j))&&![t,b.type].every(j=>['tapete','passadeira','medalhao18'].includes(j)))continue
 if([t,b.type].some(j=>['via','pedras'].includes(j))&&![t,b.type].every(j=>['via','pedras'].includes(j))&&[t,b.type].some(j=>['poste','pergola'].includes(j)))continue
 if(rect.some(r=>rectangles11(b).some(R=>crossRect11(r,R))))return 'Espaço ocupado por '+defs[b.type][0]+'.'
 }
 return ''
}
const panels11={
 nave:['Tamanho','church','in','As medidas da capela definem os encaixes dos outros blocos.',[
 ['width','Largura',['10 m','13 m','16 m','19 m'],[0,600,1580,3300]],
 ['lengthN','Comprimento',['13 m','17 m','21 m','25 m'],[0,560,1510,3100]],
 ['columns','Arcadas',['Livre','Toscana','Dourada'],[0,400,820],[0,1,2]],
 ['wood','Bancos padrão',['Cedro','Jacarandá','Entalhados'],[0,115,265],[0,0,1]]]],
 pres:['Presbitério','landmark','in','A plataforma cresce para os fundos e preserva o corredor central.',[
 ['bay','Profundidade',['3,45 m','4,45 m','5,45 m'],[0,370,850]],
 ['deck','Revestimento',['Arenito','Carrara','Granito verde'],[0,140,300]],
 ['rail','Mesa da Comunhão',['Aberto','Balaústres','Mármore'],[0,220,520],[0,0,1]],
 ['apse','Parede do altar',['Cruz','Arco real','Resplendor'],[0,290,640],[0,1,2]]]],
 altar:['Altar','cross','altar','Aproxime para examinar a talha, as imagens e os castiçais.',[
 ['mensa','Mesa e colunas',['Madeira','Pedra','Talha dourada','Mármore real'],[0,380,990,1650],[0,0,1,3]],
 ['screen','Retábulo',['Simples','Sacrário','Pórtico','Tríptico'],[0,290,860,1850],[0,0,1,3]],
 ['gild','Acabamento do sacrário',['Ouro','Marfim','Bronze'],[0,95,170]],
 ['saints','Nichos laterais',['Livres','Marfim','Policromia'],[0,250,440],[0,2,2]],
 ['lights','Castiçais',['2 velas','4 velas','6 velas'],[0,85,175]],
 ['stands','Pedestais',['Baixos','Degraus','Torneados'],[0,105,210],[0,0,1]],
 ['cloth','Frontal',['Linho','Vinho','Brocado'],[0,68,145]],
 ['flowers','Arranjos',['Sem flores','Lírios','Rosas'],[0,40,65]]]],
 sac:['Sacristia','key-round','in','Anexo atrás do altar com acesso lateral, armário e bancada.',[
 ['wing','Anexo',['Sem anexo','Compacta','Ampla','Ala inteira'],[0,620,1040,2100],[0,1,2,3]],
 ['flank','Acesso',['Direita','Esquerda'],[0,35]],
 ['cabinet','Marcenaria',['Cedro','Nogueira','Pátina verde'],[0,140,250]],
 ['sacwall','Paredes',['Cal','Sálvia','Ocre'],[0,85,110]]]],
 passa:['Passagens','columns-3','in','',[]],
 upper:['Coro e cúpula','layers','in','O coro encaixa sobre a entrada. A cúpula cobre o presbitério.',[
 ['loft','Coro alto',['Sem coro','Galeria','Órgão de tubos'],[0,970,1900],[0,2,3]],
 ['dome','Cúpula',['Sem cúpula','Cobre','Lanternim'],[0,900,1750],[0,2,3]]]],
 roof:['Telhado e fachada','house','out','Escolha o perfil da cobertura e os materiais externos.',[
 ['pitch','Formato do telhado',['Baixo','Duas águas','Alpino','Quatro águas'],[0,120,355,420]],
 ['tile','Telhas',['Terracota','Ardósia','Cobre'],[0,160,350]],
 ['elev','Elevação da igreja',['No chão','Meio lance','Um lance'],[0,420,980]],
 ['rampa','Acesso',['Escada','Escada e rampa'],[0,180]],
 ['stucco','Fachada',['Marfim','Areia','Azul colonial','Rosa antigo'],[0,130,175,175]],
 ['portal','Portal',['Madeira','Colunata','Frontão'],[0,275,480],[0,1,2]],
 ['rear','Fundos',['Liso','Rosácea','Três arcos'],[0,190,390]]]],
 porta:['Porta','door-open','out','A porta principal fica aberta durante o dia. Escolha a madeira, o desenho e o vitral que fica em cima dela.',[
 ['porta','Folhas da porta',['Almofadas','Tábuas e ferragens','Cruz talhada','Com vitrais'],[0,70,210,390],[0,0,0,1]],
 ['portacor','Madeira',['Nogueira','Cedro','Verde-musgo','Vermelho antigo','Azul colonial'],[0,45,60,60,60]],
 ['bandeira','Vitral sobre a porta',['Raios','Cruz','Espírito Santo','Sem vitral','Anunciação','Sua imagem'],[0,90,160,0,340,260]]]],
 tower:['Torres','bell','out','Campanários encaixados no corpo da fachada.',[
 ['tower','Composição',['Sem torre','Central','Gêmeas'],[0,1120,2340],[0,1,3]],
 ['spire','Remate',['Piramidal','Agulha','Cúpula'],[0,290,480]],
 ['height','Altura',['Baixa','Média','Alta'],[0,240,530],[0,1,2]],
 ['bell','Sino de bronze',['Sem sino','Com sino'],[0,280]],
 ['clock','Relógio',['Sem mostrador','Com mostrador'],[0,320],[0,2]]]],
 finish:['Cores e vitrais','palette','in','A luz dos vitrais e as cores da capela podem ser vistas dos dois lados.',[
 ['window','Vãos por lado',['3 vãos','4 vãos','5 vãos'],[0,150,300],[0,1,2]],
 ['pane','Dimensão',['Estreito','Médio','Alto'],[0,125,225]],
 ['glass','Vitral',['Cristal','Rubi','Esmeralda','Safira','Âmbar','Cores vivas'],[0,165,165,220,220,320]],
 ['pattern','Desenho',['Losangos','Cruz','Florão','Santos','Símbolos da fé','Cenas sagradas','Suas imagens'],[0,95,185,520,390,640,300],[0,0,0,1,1,1,0]],
 ['wall','Paredes',['Cal','Ramos','Damasco'],[0,95,125]],
 ['floor','Piso',['Ladrilho','Mármore','Terracota'],[0,140,120]]]]
}
const fields11=Object.values(panels11).flatMap(p=>p[4])
function dependency11(k,d){
 if(livre13())return ''
 if(['clock','bell','height','spire'].includes(k)&&!(s.blocks?get12('torre'):d.tower))return 'Escolha uma torre primeiro'
 if(['cabinet','flank','sacwall'].includes(k)&&!d.wing&&!get12('sac'))return 'Encaixe a sacristia'
 if(s.blocks&&get12('torre')&&['clock','bell','height','spire'].includes(k))return ''
 if(k==='rampa'&&!d.elev)return 'Eleve a igreja primeiro'
 if(k==='gild'&&!d.screen)return 'Escolha um retábulo com sacrário'
 if(k==='saints'&&d.screen<2)return 'Escolha Pórtico ou Tríptico'
 return ''
}
function invoice11(old,d){
 let lines=[]
 for(let [k,title,labels,prices] of fields11){
 let i=old[k]||0,j=d[k]||0
 if(i===j||dependency11(k,d))continue
 if(s.blocks&&k==='tower')continue
 if(s.blocks&&pecas30[k]){if(j===2&&i!==2)lines.push([title+' · '+labels[j],extra30[k]]);continue}
 let cost=Math.max(0,prices[j]-prices[i])
 if(!cost&&j&& !['width','lengthN','bay'].includes(k))cost=Math.round(prices[j]*.35)
 lines.push([title+' · '+labels[j],cost])
 }
 return lines
}
function structure11(d){
 if(s.blocks){s.design=d;s.altar=Math.min(2,d.mensa||0);sync12();return}
 let old=half(),a=altar11()
 s.design=d;s.stage=rank11(d);s.altar=Math.min(2,d.mensa||0)
 let [w,z]=half()
 a.z+=old[1]-z
 for(let o of s.items){
 if(o.type==='coro')o.z+=z-old[1]
 if(o.type==='quadro')o.x=w-.31
 }
}
function conflict11(){
 for(let a of s.items.filter(inside)){
 let why=issue11(a)
 if(why)return defs[a.type][0]+' • '+why
 }
 return ''
}
