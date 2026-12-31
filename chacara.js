
Object.assign(defs,{
 retiro:['Casa de retiros',9,7,2650,'bed-double',0,1],
 via:['Estrada de cascalho',2,4,28,'route'],
 arbusto:['Cerca viva',2,.81,43,'shrub'],
 parque:['Jardim do lago',6,5,330,'flower-2'],
 pergola:['Pergolado',4,3,330,'columns-3'],
 quadro:['Quadro devocional',1,.14,95,'frame',1],
 banco2:['Banco com encosto',2.6,.86,145,'armchair',1],
 banco3:['Banco entalhado',2.6,.86,205,'armchair',1,1],
 santo:['Maria Imaculada',1,1,230,'church',1],
 velario:['Candelabro de pé',.85,.68,165,'flame',1],
 rosas:['Vaso de rosas',.75,.76,100,'flower-2',1],
 passadeira:['Passadeira azul',1.45,4,95,'scroll',1],
 luminaria:['Luz de jardim',.7,.7,85,'lamp',0]
})
const categories11={
 in:[['Bancos','armchair','banco banco2 banco3 genuflexorio'],['Devoção','cross','santo quadro imagem vela velario flor rosas'],['Nave','church','pulpito confessor armario ar tapete passadeira']],
 out:[['Edifícios','house','sala retiro casa estacionamento oficina lojinha'],['Jardins','trees','parque jardim horta pomar arbusto fonte poco'],['Caminhos','route','via pedras pergola assento poste luminaria cruz']]}
const evolution11={
 oficina:[['Telheiro','Casa de ofício','Ateliê completo'],[0,620,1350],['Verde','Vinho','Azul']],
 lojinha:[['Barraca','Quiosque','Loja'],[0,480,980],['Vermelho','Azul','Verde']],
 sala:[['Pavilhão aberto','Varanda com mesas','Salão de festas'],[0,750,1450],['Terracota','Ardósia','Cobre']],
 retiro:[['Hospedaria','Ala de quartos','Casa de exercícios espirituais'],[0,950,1900],['Marfim','Areia','Azul']],
 casa:[['Moradia','Varanda','Sala de visitas'],[0,550,1150],['Marfim','Areia','Azul']],
 horta:[['Canteiros','Plantação','Estufa'],[0,170,310],['Hortaliças','Tomates','Abóboras']],
 parque:[['Roseiral','Espelho d’água','Lago com patos'],[0,285,530],['Rosas','Lírios','Flores do campo']],
 estacionamento:[['Aberto','Iluminado','Coberto'],[0,330,770],['Terracota','Ardósia','Cobre']],
 pergola:[['Madeira','Trepadeiras','Florido'],[0,105,190],['Cedro','Jacarandá','Mel']],
}
function revenue11(a){return ({horta:45,pomar:12,sala:50,retiro:65}[a.type]||0)*(1+nivel22(a))}
function items11(){
 let t=studio,a=selected11(),cat=categories11[t.view][t.cat]
 if(a){
 let e=evolution11[a.type],l=a.lv||0,L=defs[a.type][0]
 return '<small>'+ (e?'Grau '+(l+1)+' de 3':'Objeto')+'</small><h2>'+L+'</h2>'+stat11(a)+shifts11()+b11(icon('scan')+(t.isolate?'Voltar à planta':'Ver de perto'),'focus','','','full11')+(a.type==='quadro'?frameControls14(a):'')+
 (e?'<div class=opt11><strong>'+e[0][l]+'</strong><p>'+use11(a)+'</p>'+(l+1<e[0].length?b11('Evoluir · '+e[0][l+1]+' · '+cash(e[1][l+1]),'level','','','full11'):'')+'<div>'+e[2].map((n,i)=>b11(n+'<em>'+((a.style||0)===i?'Atual':'55 D')+'</em>','style',i,'',i===(a.style||0)?'sel11':'')).join('')+'</div></div>':'')+
 (a.type==='altar'?'<p>Para modificar o retábulo e os acabamentos, use o Ateliê do altar.</p>':b11(icon('copy')+'Duplicar','add',a.type,'','full11')+b11(icon('package')+'Guardar','store','','','full11'))+
 b11('Voltar ao catálogo','cat',t.cat,'','full11')+(!room&&issue11(a)?lots11():'')
 }
 let list=cat?cat[2].split(' ').filter(k=>defs[k]):Object.keys(s.stock).filter(k=>defs[k]&&s.stock[k]>0&&inside({type:k})===room)
 return (room?'':b11(icon('route')+'Traçar estradas','roads','','','full11'))+'<small>'+(room?'Interior':'Área externa')+'</small><h2>'+(cat?cat[0]:'Guardados')+'</h2><p>Escolha uma peça para posicionar ou toque em uma existente para ajustar.</p><div class=list11>'+list.map(k=>{
 if(k==='via')return b11(icon('route')+'Desenhar estrada<em>1 a 4 m de largura</em><em>A partir de 4 D / m²</em>','roads');let [name,w,d,c,i,,l]=defs[k],lock=bloqueado13(l)
 return b11(icon(lock?'lock':i)+name+'<em>'+w+' × '+d+' m</em><em>'+(lock?'Nível '+(l+1):s.stock[k]?s.stock[k]+' guardado(s)':cash(c))+'</em>','add',k,'','',lock)
 }).join('')+'</div>'+(!list.length?'<p>Nenhuma peça guardada.</p>':'')+
 (room?b11('Organizar fileiras de bancos','rows','','','full11'):'')+'<p>Arraste o piso para deslocar a câmera. Use R para girar a peça.</p>'+lots11()
}
function search11(a,x,z,step=.5,max=20){return measured11(()=>findSpot11(a,x,z,step,max),a)}
function findSpot11(a,x,z,step,max){
 let best=Infinity,pos=null
 for(let r=0;r<=max/step;r++){
 for(let i=-r;i<=r;i++)for(let j=-r;j<=r;j++){
 if(Math.abs(i)!==r&&Math.abs(j)!==r)continue
 if(i*i+j*j>=best)continue
 a.x=a.type==='quadro'?hanging12(x+i*step,z+j*step):x+i*step;a.z=z+j*step
 if(!issue11(a)){best=i*i+j*j;pos=[a.x,a.z]}
 }
 if(best<=(r+1)**2)break
 }
 ;[a.x,a.z]=pos||[x,z]
 return !!pos
}
function auto11(){
 let t=studio,a=church(),{x,z,r}=a;mark11()
 for(let j=0;j<4;j++){
 a.r=(r+j)%4
 for(let i of [0,...s.land]){
 let [l,R,T,b]=lots[i]
 if(search11(a,(l+R)/2,(T+b)/2,1,13)){t.target.set(a.x,0,a.z);move11(a);return}
 }
 }
 Object.assign(a,{x,z,r});note('Sem espaço livre. Reduza o projeto ou compre mais terra.');move11(a)
}
function add11(k,x,z){
 s.inventory??={}
 let a={id:s.serial++,type:k,x,z,r:k==='quadro'?3:0}
 if(s.stock[k]){
 s.stock[k]--
 Object.assign(a,s.inventory[k]?.pop()||{})
 }else studio.cart.push([defs[k][0],defs[k][3],a.id])
 s.items.push(a);return a
}
function objectAction11(cmd,k,v){if(cmd==='add'&&k==='via')return roads12()
 let t=studio,a=selected11(),e=a&&evolution11[a.type]
 switch(cmd){
 case 'find':return auto11()
 case 'focus':
 if(t.isolate){t.isolate=false;draw11(true);return}
 t.isolate=true
 t.target.set(a.x,['cipreste18','trelica18','cruz','lampiao18','poco','armario','confessor','imagem','poste'].includes(a.type)?1.58:a.type==='quadro'?2.2:['sala','retiro','casa'].includes(a.type)?2.276:a.type==='parque'?.6:1.056,a.z);t.span=a.type==='quadro'?3.18:Math.max(['cruz','cipreste18'].includes(a.type)?6.45:5,Math.max(...size(a))*1.78)
 t.yaw=a.type==='quadro'?-1.4:a.r*Math.PI/2-.46;t.pitch=a.type==='quadro'?.095:.353
 draw11();return
 case 'cat':t.cat=+k;t.sel=null;t.histScroll=0;t.isolate=false;draw11(true);return
 case 'add':{
 if(t.isolate){t.isolate=false;aim11()}
 mark11()
 let X=Math.round(t.target.x),Z=Math.round(t.target.z)
 if(a&&a.type===k){let [dx,dz]=coords(0,k.startsWith('banco')?1.5:defs[k][2],a.r);X=a.x+dx;Z=a.z+dz}
 let b=add11(k,X,Z)
 if(a&&a.type===k){b.r=a.r;if(k==='quadro'&&!b.picture){b.picture=a.picture;b.style=a.style||0}}
 if(!search11(b,X,Z,.5,room?11:18)&&!room){
 let found=false
 for(let i of [0,...s.land]){
 let [l,r,u,v]=lots[i]
 if(search11(b,(l+r)/2,(u+v)/2,.5,16)){found=true;break}
 }
 if(!found){b.x=church().x;b.z=church().z+half()[1]+4;note('Sem posição livre. Gire a peça ou inclua outro terreno.')}
 }
 t.sel=b.id;t.histScroll=0
 if(Math.hypot(b.x-t.target.x,b.z-t.target.z)>t.span*.38)t.target.set(b.x,.3,b.z)
 break}
 case 'rows':{
 mark11()
 let [w,d]=half(),n=0
 for(let z=line11()+1.57;z<=d-1.53;z+=1.48)for(let x=2.13;x<=w-1.51;x+=2.99)for(let j of [-1,1]){
 if(!issue11({x:j*x,z,r:0,id:-1,type:'banco'})){add11('banco',j*x,z);n++}
 }
 if(!n)note('Não há faixas livres para outros bancos.')
 break}
 case 'store':{
 if(a.type==='altar'||a.type==='capela')return
 if(a.type.startsWith('banco')&&capacity()<=5)return note('Mantenha ao menos um banco.')
 mark11()
 s.items=s.items.filter(b=>a.id!==b.id)
 if(t.base.items.some(b=>b.id===a.id)||!t.cart.some(b=>b[2]===a.id&&b[0]===defs[a.type][0])){
 s.inventory??={};(s.inventory[a.type]??=[]).push({lv:a.lv||0,style:a.style||0,picture:a.picture});s.stock[a.type]=(s.stock[a.type]||0)+1
 }else t.cart=t.cart.filter(b=>b[2]!==a.id)
 t.sel=null;t.isolate=false;aim11();break}
 case 'level':if(!e||(a.lv||0)+1>=e[0].length)return
 if(duracao22[a.type]&&trava22(a))return note(trava22(a))
 mark11();a.lv=(a.lv||0)+1;t.cart.push([e[0][a.lv],e[1][a.lv],a.id]);break
 case 'style':if((a.style||0)===+k)return
 mark11();a.style=+k
 t.cart=t.cart.filter(v=>v[3]!=='cor'+a.id)
 if((t.base.items.find(b=>b.id===a.id)?.style||0)!==a.style)t.cart.push([e[2][a.style],55,a.id,'cor'+a.id])
 break
 default:return
 }
 draw11()
}
function use11(a){
 let l=a.lv||0,r=revenue11(a)
 return (r?'Produção de '+cash(r)+' por dia. ':'')+({casa:l?'Receba famílias em casa.':'A varanda libera as visitas.',sala:'Até '+[30,65,115][l]+' convidados. Mais espaço libera novas festas.',retiro:l?'Retiros disponíveis.':'Construa a ala de quartos para abrir os retiros.',parque:'A área verde atrai mais gente para as festas.',estacionamento:'Ajuda a trazer mais gente às festas.'}[a.type]||'')
}
function inspect11(a){
 let e=evolution11[a.type],l=a.lv||0
 modal(defs[a.type][0],card(e?e[0][l]:'Peça da chácara',use11(a)||'Ajuste a posição e a direção no editor.')+
 (a.type==='retiro'?btn('Escritório e estúdio',()=>channel14('studio')):'')+(['sala','casa','retiro'].includes(a.type)?btn('Organizar festa ou retiro',events11,'gold'):'')+
 '')
}
const program11=[
 ['capela',0,'Palestra de doutrina',20,1,10],
 ['sala',0,'Almoço das famílias',60,6,12],['sala',0,'Churrasco',90,8,16],['sala',1,'Festa junina',180,10,23],['sala',2,'Festa da padroeira',230,12,28],
 ['retiro',1,'Retiro de silêncio',80,6,18],['retiro',2,'Exercícios espirituais',120,8,24],['casa',1,'Café com as famílias',15,0,6],['casa',2,'Jantar na casa do padre',32,3,9]]
function events11(){
 let used=!dev13&&today('encontro'),best=t=>Math.max(-1,...s.items.filter(a=>a.type===t).map(nivel22))
 let h=dev13?card('Festas livres','Repita à vontade, sem gastar dinheiro ou energia.'):card('Uma festa ou retiro por dia',used?'O de hoje já terminou.':fmt()+' • '+cash(s.funds)+' • energia '+s.ch.energy)
 for(let [t,lv,name,cost,pay,en] of program11){
 if(t==='capela'&&!fase20())continue
 let l=livre13()?2:best(t)
 if(l<lv){h+=card(name,defs[t][0]+' • requer '+evolution11[t][0][lv]);continue}
 let bonus=(name==='Festa junina'&&date().getMonth()===5)||(name==='Festa da padroeira'&&date().getMonth()===11&&date().getDate()===13)
 let n=Math.min(s.flock,t==='casa'?l*5:t==='retiro'?l*14:[30,65,115][l],Math.round(18+mean()*.29+l*11+(best('parque')+best('estacionamento')+2)*3+(bonus?22:0)))
 let proceeds=n*pay,points=Math.ceil(n/(t==='retiro'?1.5:3)),people=Math.ceil(n/22)
 h+=card(name+' • '+n+' participantes','Custo '+cash(cost)+' • arrecadação '+cash(proceeds)+' • energia '+en+'<br>+'+points+' de estima dos fiéis • +'+people+' novos fiéis'+(bonus?' • data especial':''))+
 (!used?btn('Realizar '+name,()=>{
 if(!dev13&&today('encontro'))return
 if(!canPay(cost)||!livre13()&&s.ch.energy<en)return note('Saldo ou energia insuficiente.')
 spend(cost);award(en,points,livre13()?0:en,proceeds);voltar26(people,[],true);s.done.push('encontro')
 for(let p of s.ch.people.slice(0,n))gainSpirit(p,2)
 s.ch.lastEvent={day:s.day,name,n,proceeds}
 done();encena23({...CENAS23[name],titulo:name},papos=>{if(papos){award(0,papos*2);done()}sound15('win');modal(name,card(n+' participantes','Entraram '+cash(proceeds)+' e '+people+' novos fiéis chegaram ao apostolado.'+(papos?'<br>'+papos+(papos===1?' conversa':' conversas')+' durante o encontro: +'+xp27(papos*2)+' de estima.':''))+btn('Concluir',()=>D.close(),'gold')+(dev13?btn('Organizar outro',events11):''))})
 },'gold'):'')
 }
 modal('Festas e retiros',h)
}
function lots11(){
 if(room)return ''
 return '<div class=opt11><strong>Terrenos vizinhos</strong><p>'+(livre13()?'Inclua um lote no orçamento para construir além das divisas.':'Cada vizinho vende direto ao padre. Depois de quitado, dá para construir.')+'</p>'+lots.slice(1).map(([x,X,z,Z,name,c],k)=>s.land.includes(k+1)?'':b11('+ '+name+(livre13()?' · '+cash(c):''),'land',k+1,'','full11')).join('')+'</div>'
}
function expand11(i){
 if(s.land.includes(i))return
 if(!livre13())return note('O terreno precisa estar comprado e quitado. Converse com o dono em Finanças ou no mapa.')
 let [x,X,z,Z,name,c]=lots[i],t=studio
 mark11();s.land.push(i);t.cart.push([name,c])
 let a=selected11()
 t.isolate=false;aim11()
 if(a&&issue11(a)){
 let orig={x:a.x,z:a.z}
 if(!search11(a,(x+X)/2,(z+Z)/2,.5,13))Object.assign(a,orig)
 }
 t.target.set((x+X)*.31,0,(z+Z)*.31);t.span=65
 draw11()
}
function isolated11(){
 let a=selected11()
 if(!a)return
 let [w,d]=size(a)
 start()
 B(a.x,-.116,a.z,w+1.44,.214,d+1.44,inside(a)?0xcab99b:0x849666,true)
 B(a.x,-.284,a.z,w+1.29,.14,d+1.29,0x695543,true)
 bake()
 start();furniture(a.type,a);bake(a.x,a.z,a.r,a)
}
// Cenário de demonstração exclusivo do atalho de testes.
function demo11(){
 if(test10!=='vitrine'&&!livreTeste31)return
 delete s.blocks;s.stock={};s.inventory={};s.land=[1,2,3];s.stage=3;s.altar=2;s.serial=10
 s.design={width:3,lengthN:3,bay:1,rail:2,pitch:1,tile:1,stucco:0,tower:2,portal:2,rear:1,height:1,spire:1,clock:1,bell:1,glass:3,pattern:2,window:2,pane:2,deck:1,apse:2,dome:2,wood:2,wall:1,mensa:3,screen:3,cloth:1,saints:2,stands:2,lights:2,flowers:1,wing:2,loft:2}
 s.items=[{id:0,type:'capela',x:0,z:-4,r:0},{id:1,type:'altar',x:0,z:-11.22,r:0}]
 const add=(type,x,z,lv=0,r=0)=>s.items.push({type,x,z,r,id:s.serial++,lv})
 for(let j of [-1,1]){
 for(let i=0;i<9;i++)for(let x of [2.23,5.29])add('banco3',j*x,-5.66+1.55*i)
 add('velario',j*2.44,-10.473);add('santo',j*4.55,-10.75)
 add('rosas',j*3.39,-10.28)
 if(j===1)for(let [i,z] of [-8.37,-2.79,2.79,8.37].entries()){
 add('quadro',9.19,z,0,3)
 Object.assign(s.items.at(-1),{style:i,picture:Galeria26.codigo([2,0,3,7][i])})
 }
 for(let i=0;i<5;i++)add('arbusto',j*5.65+(i-2)*2,11.73)
 add('poste',j*2.745,10.63)
 }
 for(let i=0;i<4;i++)add('passadeira',0,-5.88+i*4)
 add('pulpito',-7.56,-6.323)
 add('sala',-16.725,-4.3,2);add('casa',15.678,9.66,2)
 add('retiro',15.86,-8.822,2);add('estacionamento',-16.75,8.29,2)
 add('parque',15.71,1.38,2);add('horta',-15.28,-10.556,1)
 add('pergola',-14.52,2.038,2)
 stagePlace(false);open11('roof')
}
