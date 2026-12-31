// Celular do padre: mensagens, rede social, câmera, contatos, agenda e banco.
let app15='home',thread15=null,net15='posts',post15=null
const hourText15=()=>{let h=hourNow15();return String(Math.floor(h)).padStart(2,'0')+':'+String(Math.floor(h%1*60)).padStart(2,'0')}
// Conversas do dia. Cada resposta tem um efeito: a primeira é a mais atenciosa, mas a ordem na tela varia.
const talks15=[
 ['Padre, hoje acordei desanimado. Vale a pena rezar mesmo sem vontade?',['Vale muito. Comece com um minuto, eu rezo com você.','Vale sim. Tente de novo amanhã.','Agora estou ocupado.'],'Um minuto eu consigo. Obrigado, padre!'],
 ['Minha avó perguntou se o senhor pode dar uma bênção por mensagem.',['Diga a ela que levo a Comunhão nesta semana.','Mande um abraço para ela.','Só na igreja.'],'Ela sorriu de orelha a orelha quando contei.'],
 ['O coro pode ensaiar hoje depois do trabalho?',['Pode, deixo a porta aberta e as luzes acesas.','Pode, mas sem demorar.','Melhor outro dia.'],'Combinado! Vou avisar o pessoal.'],
 ['Briguei com meu irmão. Não sei como pedir desculpas.',['Vá até ele e comece ouvindo. Vou rezar por vocês.','Mande uma mensagem.','Isso passa.'],'Vou lá agora, antes do jantar.'],
 ['Sobrou bolo da festa. Levo para quem?',['Para a família nova da rua de cima. Vai alegrar a casa.','Pode trazer aqui.','Guarde para você.'],'Boa ideia! Já estou a caminho.'],
 ['Meu filho quer saber por que tocam o sino.',['Para lembrar que Deus nos chama. Traga-o para tocar um dia!','É para avisar a hora da Missa.','É costume.'],'Ele está pulando de alegria aqui!'],
 ['Consegui o emprego, padre!',['Que alegria! Vamos agradecer juntos na próxima Missa.','Parabéns!','Que bom.'],'Vou levar a família toda.'],
 ['Tenho medo da cirurgia de amanhã.',['Vou rezar por você e passo no hospital depois.','Tenha confiança em Deus.','Confie nos médicos.'],'Já me sinto mais calmo. Obrigado.'],
 ['Posso ajudar na limpeza da igreja no sábado?',['Claro! Chame um amigo e façam em dupla.','Pode sim.','Já temos gente.'],'Já chamei dois amigos.'],
 ['Faz meses que não vou à Missa. Tenho vergonha de voltar.',['A casa é sua. Espero você na porta.','Volte quando quiser.','Já era hora.'],'Então guarda um lugar para mim.'],
 ['As crianças querem fazer um presépio. O senhor deixa?',['Deixo e ajudo a montar!','Deixo, com cuidado.','Só em dezembro.'],'Elas já estão recortando papel!'],
 ['Pode me indicar uma oração para antes de dormir?',['Faça o exame de consciência e reze três Ave-Marias.','Um Pai-Nosso está bom.','Qualquer uma.'],'Vou começar hoje com meus filhos.']]
function inbox15(){let b=s.ch.inbox??={};b.talk??={};b.taken??={};return b}
function chats15(){
 // No começo, uma conversa por dia; com a capela pronta, duas.
 let l=lista20(),base=Math.floor(daily7(702)*l.length)
 return (fase20()?[0,1]:[0]).map(k=>{let t=l[(base+k*5)%l.length];return {id:(s.day*23+k*41+9)%100,k,talk:[fala20(t[0]),t[1].map(fala20),t[2]]}})
}
function unread(){
 if(!s.ch.intro)return 0
 let b=inbox15();return (fase20()<2||today('rede')?0:1)+(mestraVem20()&&!coro20()&&!s.ch.viuCoro?1:0)+chats15().filter(c=>b.talk[c.k]==null).length
}
const phoneNews15=()=>(s.ch.media?.draft?1:0)+(story14().invited&&!s.ch.media?.active?1:0)
function messenger(){phone15('msg')}
function channel14(tab){
 if(tab==='studio')net15='studio'
 else if(tab==='team')net15='team'
 phone15('rede')
}
function frame15(bar,body,cls=''){
 sheet15('v15-phone','Celular','<div class="cel15 '+cls+'"><div class=stat15><b>'+hourText15()+'</b><i></i><span>'+icon('signal')+icon('wifi')+icon('battery-full')+'</span></div>'+(bar?'<div class=bar15>'+bar+'</div>':'')+'<div class=body15 data-keep=body>'+body+'</div><div class=home15>'+btn('<i></i>',()=>app15==='home'?D.close():phone15('home'),'')+'</div></div>')
}
const back15=(title,f,extra='')=>btn(icon('chevron-left'),f,'bk15')+'<b>'+title+'</b>'+(extra||'<span></span>')
function phone15(app='home'){
 app15=app
 if(app==='msg'){thread15=null;return messages15()}
 if(app==='rede'){post15=null;return social15()}
 if(app==='fotos')return camera15()
 if(app==='contatos')return frame15(back15('Contatos',()=>phone15()),'<div class=clist15>'+[...s.ch.people.entries()].sort((a,b)=>a[1].name.localeCompare(b[1].name)).map(([i,p])=>btn(avatar15(p.name)+'<span><b>'+p.name+'</b><small>'+p.spirit+'% de fervor</small></span>',()=>choose(i,false),'')).join('')+'</div>','light')
 let apps=[['msg','message-circle','Mensagens','#35b56a',()=>phone15('msg'),unread()],['rede','heart','Boa Nova','linear-gradient(135deg,#f0a13a,#cf3f6d 60%,#7b3fb0)',()=>phone15('rede'),phoneNews15()],['fotos','camera','Câmera','#4a5568',()=>phone15('fotos')],['cont','contact','Contatos','#c98a3b',()=>phone15('contatos')],['ag','calendar-days','Agenda','#d9534a',planner],['bank','landmark','Banco','#2c6e9b',accounts]]
 if(tem25('oficina').length||tem25('lojinha').length)apps.push(['loja','shopping-bag','Lojas','#8a5a9e',()=>abre25('vendas'),trabalha25('envio')?0:at25().ped.length])
 if(!fase20()&&!story14().invited)apps=apps.filter(a=>!['rede','fotos'].includes(a[0]))
 frame15('','<div class=clock15><b>'+hourText15()+'</b><span>'+date().toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long'})+'</span></div><div class=apps15>'+apps.map(([,ic,n,c,f,q])=>btn('<i style="background:'+c+'">'+icon(ic)+(q?'<em>'+q+'</em>':'')+'</i><span>'+n+'</span>',f,'')).join('')+'</div>','wall '+(hourNow15()>=18||hourNow15()<6?'night':''))
}

function messages15(){
 app15='msg'
 let b=inbox15(),open=today('rede')?0:1
 let row=(av,name,text,f,dot,time)=>btn(av+'<span><b>'+name+'</b><small>'+text+'</small></span><em>'+(time||'')+(dot?'<u>'+dot+'</u>':'')+'</em>',f,dot?'new':'')
 let html=fase20()<2?'':row('<span class="ava15 group">'+icon('users')+'</span>','Obras de misericórdia',previa28(),()=>{thread15='rede';chat15()},open,'08:10')
 for(let c of chats15()){let p=s.ch.people[c.id],a=b.talk[c.k];html+=row(avatar15(p.name),p.name,a!=null?a===0?c.talk[2]:'Você: '+c.talk[1][a]:c.talk[0],()=>{thread15=c.k;chat15()},a!=null?0:1,c.k?'07:42':'08:25')}
 if(mestraVem20())html+=row(Elenco.retrato(Elenco.fiel(mestra20)),'Cecília, professora de canto',!coro20()?'Padre, posso ensinar alguns fiéis a cantar?':coro20().dia===s.day?'Até o próximo ensaio!':'O coro espera pelo ensaio.',coroMenu20,coro20()||s.ch.viuCoro?0:1,'08:50')
 if(story14().invited)html+=row(avatar15('Miguel Rocha'),'Miguel',s.ch.media.active?s.ch.media.draft?'O vídeo ficou pronto. Vamos publicar?':'Padre, qual será o próximo vídeo?':'Padre, posso ajudar com os vídeos?',()=>phone15('rede'),phoneNews15(),'09:03')
 if(story14().debt)html+=row(avatar15('Helena Moreira'),'Dona Helena',story14().arrears?'Padre, a parcela atrasou. Quando puder, me avise.':'A próxima parcela é '+fmt(story14().due)+'.',property14,story14().arrears?1:0,'ontem')
 frame15(back15('Mensagens',()=>phone15()),'<div class=clist15>'+html+'</div>','light')
}
function chat15(){
 if(thread15==='rede')return network7b()
 let c=chats15()[thread15],p=s.ch.people[c.id],b=inbox15(),got=b.talk[c.k],order=[0,1,2].sort((x,y)=>daily7(811+x*7+c.k)-daily7(811+y*7+c.k))
 frame15(back15(p.name,()=>phone15('msg'),avatar15(p.name,'mini')),'<div class=thread15><time>Hoje</time><p>'+c.talk[0]+'</p>'+(got!=null?'<p class=me>'+c.talk[1][got]+icon('check-check')+'</p><p class=late>'+(got===0?c.talk[2]:got===1?'Obrigado, padre.':'Tudo bem...')+'</p><time>'+(got===0?'+8 de fervor • +3 pontos':got===1?'+3 de fervor • +1 ponto':'Sem efeito')+'</time>':'')+'</div>'+(got==null?'<div class=reply15><small>Responder</small>'+order.map(k=>btn(c.talk[1][k],()=>{
 if(b.talk[c.k]!=null)return
 b.talk[c.k]=k;gainSpirit(p,[8,3,0][k]);award(k?0:2,[3,1,0][k],0);sound15(k===2?'tick':'good');done();app15='msg';chat15()
 },'')).join('')+'</div>':''),'chat')
}
// Perfil do padre na rede social.
const formatLook15=[['quote','#c8834b','#7b3d53'],['message-circle','#4d8a86','#254b63'],['book-open','#8a6bb0','#3d3472']]
const likes15=r=>Math.round((r.views||0)*.4)+(r.hits||0)
function posts15(){
 let m=media14();m.photos??=[]
 return [...m.photos.map(p=>({...p,photo:1})),...m.history].sort((a,b)=>b.day-a.day)
}
const thumb15=(r,cls='')=>r.photo?'<i class="th15 '+cls+'" style="background-image:url('+r.img+')"></i>':'<i class="th15 '+cls+'" style="background:linear-gradient(150deg,'+formatLook15[r.i][1]+','+formatLook15[r.i][2]+')">'+icon(formatLook15[r.i][0])+'<u>'+icon('play')+'</u></i>'
function social15(){
 app15='rede'
 let m=media14(),a=story14(),list=posts15(),invited=a.invited||livre13()
 if(post15)return showPost15(post15)
 let head='<div class=cover15></div><div class=prof15>'+Elenco.retrato(Elenco.estado().padre,'huge')+'<div class=nums15><span><b>'+(m.rounds+(m.photos?.length||0))+'</b>posts</span><span><b>'+m.followers+'</b>seguidores</span><span><b>'+m.views+'</b>visitas</span></div></div><div class=bio15><b>Padre Antônio</b><small>@padreantonio</small><p>'+(s.own?'Chácara Santa Luzia':'Vale do Cedro')+' • Missa tradicional</p></div>'
 if(invited&&!m.active)head+='<div class=offer15>'+avatar15('Miguel Rocha')+'<div><b>Miguel</b><p>Padre, eu rezo com o senhor desde o começo e quero ajudar o apostolado a crescer. Posso cuidar da página e gravar os sermões? Assim a minha avó, que está acamada, também escuta.</p>'+btn('Conversar com Miguel',()=>{D.close();conversa43('miguel')},'gold')+'</div></div>'
 head+=avisos43()
 let tabs=m.active?[['posts','grid-3x3'],['novo','video'],['team','users'],['studio','lamp']]:[['posts','grid-3x3']]
 if(!tabs.some(t=>t[0]===net15))net15='posts'
 head+=(m.draft?btn(icon('send')+'Publicar o vídeo pronto',promote14,'gold pub15'):'<div class=two15>'+(m.active?btn(icon('video')+'Novo vídeo',()=>{net15='novo';social15()},'blue15'):'')+btn(icon('camera')+'Nova foto',()=>phone15('fotos'),m.active?'':'blue15')+'</div>')
 head+='<div class=tabs15>'+tabs.map(([k,ic])=>btn(icon(ic),()=>{net15=k;social15()},net15===k?'on':'')).join('')+'</div>'
 frame15(back15('padreantonio',()=>phone15()),head+(net15==='posts'?list.length?'<div class=grid15>'+list.map(r=>btn(thumb15(r)+'<span>'+icon('heart')+likes15(r)+'</span>',()=>{post15=r;social15()},'')).join('')+'</div>':'<div class=empty15>'+icon('camera')+'<p>Nenhum post ainda. Tire a primeira foto da chácara.</p></div>':net15==='novo'?video15():net15==='team'?team15():studio15()),'light social')
}
const praise15=['Que sermão bonito!','Assisti com a minha mãe.','Amém, padre!','Precisava ouvir isso hoje.','Compartilhei com a família.','Quando sai o próximo?','Que saudade da chácara!','Vou à Missa no domingo.']
function showPost15(r){
 let i0=r.day*7+(r.i||0)*3,names=[0,1,2].map(k=>s.ch.people[(i0+k*31)%100].name),key='c'+r.day+(r.photo?'f':'v'),m=media14();m.liked??={}
 let mine=m.liked[key]||[]
 frame15(back15(r.photo?'Foto':r.as!=null?assuntos41[r.as]:formats14[r.i][0],()=>{post15=null;social15()}),'<div class=post15>'+thumb15(r,'full')+'<div class=likes15>'+icon('heart')+'<b>'+likes15(r)+'</b>'+icon('eye')+'<b>'+(r.views||0)+'</b><span>+'+r.fans+' seguidores'+(r.net?' • +'+cash(r.net):'')+'</span></div><p class=cap15><b>padreantonio</b> '+(r.photo?r.text:(r.as!=null?assuntos41[r.as]+'. ':'')+formats14[r.i][5]+'. Qualidade '+r.score+' de 100.')+'</p>'+names.map((n,k)=>'<div class=com15>'+avatar15(n,'mini')+'<p><b>'+n+'</b> '+praise15[(i0+k*3)%praise15.length]+(mine.includes(k)?'<small>Você curtiu</small>':'')+'</p>'+btn(icon('heart'),()=>{
 if(mine.includes(k))return
 m.liked[key]=[...mine,k];let keys=Object.keys(m.liked);if(keys.length>20)delete m.liked[keys[0]]
 gainSpirit(s.ch.people[(i0+k*31)%100],2);award(0,1,0);sound15('good');save();hud();post15=r;app15='rede';social15()
 },mine.includes(k)?'on':'')+'</div>').join('')+'</div>','light social')
}
function video15(){
 let m=media14()
 if(m.draft)return '<div class=empty15>'+icon('send')+'<p>Publique o vídeo pronto antes de gravar outro.</p></div>'
 if(!livre13()&&today('video'))return '<div class=empty15>'+icon('check')+'<p>Vídeo de hoje publicado. Amanhã tem mais.</p></div>'
 return '<div class=assunto41><small>Assunto da aula</small>'+assuntos41.map((a,i)=>btn(a,()=>{m.as=i;save();social15()},i===(m.as||0)?'on':'')).join('')+'</div><div class=vids15>'+formats14.map(([name,voice,charm,cost,,desc],i)=>{
 let falta=i===2&&falta43('aula')||i===1&&m.rounds<1&&!livre13()&&'Publique antes um reels',ok=livre13()||!falta&&rank14('voice')>=voice&&rank14('charm')>=charm,hot=i===trend14()
 return btn(thumb15({i})+'<span><b>'+name+'</b><small>'+(ok?desc:falta||'Requer '+[voice&&'Boa imprensa '+voice,charm&&'Zelo das almas '+charm].filter(Boolean).join(', '))+'</small><em>'+(hot?icon('flame')+'Em alta hoje':'')+icon('zap')+cost+'</em></span>'+icon(ok?'chevron-right':'lock'),()=>ok?record14(i):talents14(0),ok?hot?'hot':'':'off')
 }).join('')+'</div>'
}
function shopRow15(ic,name,desc,price,owned,min,buy){
 let m=media14(),open=livre13()||m.followers>=min
 return '<div class="shop15'+(owned?' own':'')+'">'+icon(owned?'check':ic)+'<span><b>'+name+'</b><small>'+(open||owned?desc:'Com '+min+' seguidores')+'</small></span>'+(owned?'':btn(open?cash(price):icon('lock'),()=>{
 if(!open)return note('Faltam '+(min-m.followers)+' seguidores.')
 if(!canPay(price))return note('Faltam '+cash(price-s.funds)+'.')
 spend(price);buy();sound15('level');save();hud();app15='rede';social15()
 },open?'gold':'off15'))+'</div>'
}
function team15(){
 let m=media14(),sup=m.support||0
 return '<div class=vids15><div class="shop15 own">'+avatar15('Miguel Rocha')+'<span><b>Miguel • nível '+(1+Math.floor(sup/25))+'</b><progress max=25 value='+sup%25+'></progress></span></div>'+[['edit','scissors','Clara • edição',150,12,'+10 de qualidade'],['reach','share-2','Tomás • imprensa',260,35,'+8 apoios por vídeo'],['press','megaphone','Laura • redação',450,90,'+25% de alcance']].map(([k,ic,n,c,min,d])=>shopRow15(ic,n,d,Math.round(c*(1-.1*rank14('team'))),m.team[k],min,()=>m.team[k]=1).replace(/<(i|svg) [^>]*data-lucide[^>]*>(<\/(i|svg)>)?/,avatar15({edit:'Clara Ramos',reach:'Tomás Costa',press:'Laura Vieira'}[k]))).join('')+'</div>'
}
function studio15(){
 let m=media14(),html='<div class=vids15>'
 for(let [k,ic,n,c,min,d] of [['mic','mic','Microfone',75,0,'Mais fácil acertar o ritmo'],['light','lamp','Iluminação',130,15,'+8 de qualidade'],['cam','camera','Câmera',310,45,'+20% de alcance']])html+=shopRow15(ic,n,d,c,m.gear[k],min,()=>m.gear[k]=1)
 if(!retreat14())html+='<div class=shop15>'+icon('house')+'<span><b>Estúdio fixo</b><small>Construa a casa de retiros</small></span>'+(s.ch.finished?btn('Construir',()=>open11('out','objects'),''):'')+'</div>'
 else if(!m.desk)html+=shopRow15('lamp','Estúdio na casa de retiros','+20% de alcance',650,0,60,()=>m.desk=1)
 else{
 let pick=(k,names)=>'<div class=seg15>'+names.map((t,i)=>btn(t,()=>{m[k]=i;save();social15()},i===(m[k]||0)?'on':'')).join('')+'</div>'
 html+='<div class=set15>'+officePreview14()+'</div>'+pick('palette',['Biblioteca','Oratório','Jardim'])+pick('wood',['Carvalho','Nogueira','Marfim'])+'<small class=due15>'+['+5 de qualidade','+2 seguidores','+4 apoios'][m.palette||0]+' neste cenário</small>'
 }
 return html+'</div>'
}
// Divulgação: os comentários sobem na tela e pedem uma reação.
function promote14(){
 const m=media14(),draft=m.draft
 if(!draft)return
 const kinds=[['heart','Curtir'],['message-circle','Responder'],['share-2','Enviar']],words=[['Lindo!','Amém!','Que paz!','Adorei!'],['Que horas é a Missa?','Posso participar?','Qual é o endereço?','E as crianças?'],['Minha tia precisa ver!','Manda no grupo?','Quero mostrar em casa!','Passa adiante!']]
 let hits=0,streak=0,start=performance.now(),next=start+500,live=[],n=0
 app15='rede'
 frame15('<b class=live15>AO VIVO</b><b>'+formats14[draft.i][0]+'</b><span id=count15>0</span>','<div class=stream15 id=share14>'+thumb15({i:draft.i},'full')+'<progress max=9000 value=9000></progress><div class=flow15></div><h3></h3></div><div class=react15>'+kinds.map(([ic,l],i)=>'<button data-k='+i+'>'+icon(ic)+'<span>'+l+'</span></button>').join('')+'</div>','dark')
 const wrap=$('#share14'),flow=wrap.querySelector('.flow15')
 function spawn(now){
 let k=Math.floor(Math.random()*3),name=s.ch.people[Math.floor(Math.random()*100)].name.split(' ')[0],el=document.createElement('div')
 el.className='k'+k;el.innerHTML=avatar15(name,'mini')+'<span><b>'+name+'</b>'+words[k][n++%4]+'</span>'+icon(kinds[k][0]);flow.append(el);icons()
 live.push({k,el,at:now});next=now+Math.max(520,1050-hits*22)
 }
 for(let b of D.querySelectorAll('.react15 button'))b.onpointerdown=e=>{
 e.preventDefault();let k=+b.dataset.k,a=live[0];if(!a)return
 if(a.k===k){hits++;if(++streak%3===0)hits++;a.el.classList.add('yes');tone15(mode15[Math.min(8,streak)]*1.5,.25,'triangle',.12)
 for(let i=0;i<4;i++){let h=document.createElement('i');h.className='fly15';h.style.left=70+Math.random()*24+'%';h.style.animationDelay=i*.07+'s';h.innerHTML=icon(kinds[k][0]);wrap.append(h);setTimeout(()=>h.remove(),1300)}icons()}
 else{streak=0;a.el.classList.add('nope');sound15('bad')}
 live.shift();setTimeout(()=>a.el.remove(),260)
 }
 function tick(){
 if(!D.open||!wrap.isConnected||m.draft!==draft)return
 let now=performance.now(),left=9000-now+start
 if(left<=0)return publish14(draft,Math.min(28,hits))
 if(now>=next&&live.length<5)spawn(now)
 if(live[0]&&now-live[0].at>2600){streak=0;live[0].el.classList.add('nope');let a=live.shift();setTimeout(()=>a.el.remove(),260)}
 wrap.querySelector('progress').value=left;$('#count15').textContent=hits+' apoios';wrap.querySelector('h3').textContent=streak>1?streak+' seguidos!':''
 requestAnimationFrame(tick)
 }
 tick()
}
function report14(r){
 return '<div class=post15>'+thumb15(r,'full')+'<div class=facts15><span><b>'+r.views+'</b>visitas</span><span><b>+'+r.fans+'</b>seguidores</span><span><b>+'+xp27(r.xp)+'</b>de zelo</span></div><p class=cap15>'+(r.gross?'Doações de '+cash(r.gross)+(r.fee?', com '+cash(r.fee)+' para Miguel':'')+'. No caixa: <b>+'+cash(r.net)+'</b>':'')+'</p></div>'
}

// Câmera: fotografa a cena atual e guarda uma imagem pequena.
let shot15=null
const captions15=['Salve Maria! Bom dia a todos.','Nossa casa vai tomando forma.','Hoje o céu ajudou.','Obrigado a quem veio.','Cada pedra tem uma história.','Venham rezar conosco!']
function snap15(){
 let old={w:gl.domElement.width,h:gl.domElement.height},c=document.createElement('canvas');c.width=c.height=260
 camera();gl.render(scene,cam)
 let k=Math.min(old.w,old.h),g=c.getContext('2d');g.filter='saturate(1.05) contrast(1.05)';g.drawImage(gl.domElement,(old.w-k)/2,(old.h-k)/2,k,k,0,0,260,260)
 dirty=true;return c.toDataURL('image/jpeg',.62)
}
function camera15(){
 app15='fotos';shot15||=snap15()
 let used=today('foto')&&!livre13()
 frame15(back15('Câmera',()=>{shot15=null;phone15()}),'<div class=view15 style="background-image:url('+shot15+')"><i></i></div><p class=lead15>'+(used?'A foto de hoje já foi publicada.':'A foto mostra o lugar onde você está agora.')+'</p><div class=two15>'+btn(icon('refresh-cw')+'Mudar o lugar',()=>{shot15=null;D.close();note('Arraste o mapa e abra a câmera de novo.')},'')+(used?'':btn(icon('send')+'Publicar',()=>{
 let m=media14(),fans=1+Math.floor(daily7(977)*3)+rank14('charm'),views=8+Math.round(Math.sqrt(m.followers)*3+daily7(978)*12)
 m.photos??=[];m.photos.unshift({day:s.day,img:shot15,text:captions15[s.day%captions15.length],fans,views});m.photos.length=Math.min(6,m.photos.length)
 m.followers+=fans;m.views+=views;s.ch.returning=Math.min(25,s.ch.returning+1);if(!today('foto'))s.done.push('foto')
 award(0,1,0);shot15=null;sound15('shot');done();note('Foto publicada • +'+fans+(fans===1?' seguidor':' seguidores'));net15='posts';phone15('rede')
 },'gold'))+'</div>','dark')
}
