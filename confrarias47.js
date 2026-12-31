// Confrarias: quatro associações, cada uma com o seu povo, a sua fita e a missão que o padre define.
const CONF47={
 mariana:{n:'Congregação Mariana',quem:'Homens e rapazes',ic:'crown',fita:'#2f5f9e',lema:'Ad Jesum per Maríam',tr:'A Jesus por Maria',se:()=>'',
 d:'Homens de fita azul, consagrados a Nossa Senhora. São os braços e a voz firme da capela.',
 ms:{zelo:['Zelar pela capela','hammer','Obras 8% mais baratas e conserto da capela pela metade.',{p:1,d:4}],terco:['Terço dos homens','circle-dot','Homens que não rezavam voltam para a Missa.',{p:1.6,f:.12}],fe:['Defender a fé','shield','Estudam a doutrina e respondem com caridade.',{x:3.2,p:.6}]}},
 apostolado:{n:'Apostolado da Oração',quem:'Casais, viúvas, homens e mulheres',ic:'heart',fita:'#b0303c',lema:'Advéniat regnum tuum',tr:'Venha a nós o vosso reino',se:()=>'',
 d:'Fita vermelha e o Coração de Jesus no peito. Oferecem o dia inteiro a Deus, com tudo o que ele traz.',
 ms:{sextas:['Primeiras sextas-feiras','calendar-heart','Esmolas 10% maiores, e 25% às sextas.',{p:1.4}],doentes:['Rezar com os enfermos','bed','Comunhão aos doentes rende 30% mais pontos.',{p:2}],lares:['O Sagrado Coração nos lares','house','Visitam famílias e trazem gente de volta.',{p:1,f:.12}]}},
 filhas:{n:'Pia União das Filhas de Maria',quem:'Moças solteiras',ic:'flower-2',fita:'#79a9d8',lema:'Ecce ancílla Dómini',tr:'Eis aqui a serva do Senhor',se:()=>s.ch.volta26.ativos.length>=25||livre13()?'':'Reúna 25 famílias',
 d:'Vestido branco e fita azul-clara. Imitam a pureza e a alegria de Nossa Senhora.',
 ms:{altar:['Flores e toalhas do altar','flower','Flores e limpeza pela metade, e +10% de XP nas Missas.',{p:1}],maes:['Ajudar as mães com o catecismo','book-open','As crianças chegam mais preparadas.',{p:1.6,x:1.4}],novena:['Novenas de casa em casa','music','Cada novena traz alguém novo.',{p:1,f:.12}]}},
 cruzada:{n:'Cruzada Eucarística',quem:'Crianças',ic:'sun',fita:'#d9a02f',lema:'Reza, comunga, sacrifica-te, sê apóstolo',tr:'As quatro regras do cruzado',se:()=>(cont41().tipo[4]||0)>=2||livre13()?'':'Avalie 2 crianças para a Primeira Comunhão',
 d:'Pequenos soldados de Nosso Senhor, com a cruz no peito. Anotam cada oração e cada sacrifício.',
 ms:{tesouro:['Tesouro espiritual','sparkles','Orações e sacrifícios anotados no caderno.',{x:4}],amigos:['Convidar os amigos','users','Cada criança traz outra, e a outra traz os pais.',{p:.8,f:.14}],padres:['Rezar pelos sacerdotes','church','O padre ganha 10 de energia toda semana.',{x:1.6,p:1.2}]}}}
const conf47=()=>s.ch.conf47??={g:{},fila:[],dia:-1,ult:-1}
const ativa47=(k,m)=>s.ch?.conf47?.g[k]?.m===m
const obra47=()=>ativa47('mariana','zelo')?.08:0
const aberta47=()=>feito43('confraria')||livre13()||Object.keys(conf47().g).length>0
const fita47=(k,cls='')=>'<i class="fita47 '+cls+'" style="--f:'+CONF47[k].fita+'">'+icon(CONF47[k].ic)+'</i>'

/* ---------- Quem pede para entrar ---------- */
// [quem, 'm' ou 'h' ou 'c', nome, o que diz, onde pode entrar, por que]
const CAND47=[
 ['Solteiro, 23 anos','h','Paulo Teixeira','Quero uma vida de oração séria, padre. E quero ajudar com os braços também.',['mariana'],'Rapaz solteiro: a Congregação Mariana é a casa dele.'],
 ['Casados há 14 anos','h','Rogério e Inês Prado','Queríamos entrar juntos, como família. Já fazemos o oferecimento do dia no café da manhã.',['apostolado'],'O casal pode entrar junto no Apostolado da Oração.'],
 ['Solteira, 19 anos','m','Cecília Moura','Quero servir a Nossa Senhora enquanto espero o que Deus quer de mim.',['filhas'],'Moça solteira: Filhas de Maria.'],
 ['8 anos','c','Joãozinho','Fiz a Primeira Comunhão! Já guardei três sacrifícios: não reclamei do chuchu três vezes.',['cruzada'],'Criança que já comunga: Cruzada Eucarística.'],
 ['Viúva, 67 anos','m','Dona Amélia Siqueira','Minha casa ficou quieta. Quero encher as horas com oração pelos outros.',['apostolado'],'As viúvas são acolhidas no Apostolado da Oração.'],
 ['Casado, 41 anos','h','Durval Pimenta','Minha mulher já está no Apostolado. Os meus irmãos são todos marianos. Eu? Quero estar com os meus irmãos.',['mariana'],'O homem casado pode escolher. Ele quer estar com os congregados marianos.'],
 ['Casado, 38 anos','h','Ernesto Vilela','Sou devoto do Sagrado Coração, e a minha esposa já usa a fita vermelha. Quero rezar com ela.',['apostolado'],'O homem casado pode escolher. Ele quer rezar com a esposa, no Apostolado.'],
 ['Congregado mariano, 50 anos','h','Seu Clemente Barros','Já uso a fita azul há vinte anos. Posso usar a vermelha também? Fica bonito com as duas!',['fica'],'Cada um fica em uma confraria só, e a serve bem. Ele já é congregado mariano.'],
 ['Noiva, casa em um mês','m','Regina Fontes','Sempre quis ser Filha de Maria, padre. Mas o casamento é no mês que vem!',['apostolado'],'As Filhas de Maria são solteiras. Depois do casamento, ela e o marido cabem no Apostolado.'],
 ['16 anos','h','Tadeu Lacerda','Meu avô era mariano. Guardei a fita dele. Ainda serve em mim?',['mariana'],'Rapaz que quer seguir o avô: Congregação Mariana.'],
 ['10 anos','c','Terezinha','O meu irmão entrou e agora ele divide o doce. Eu quero ver se consigo também.',['cruzada'],'Criança: Cruzada Eucarística.'],
 ['Casada, mãe de seis','m','Odete Carvalhal','Tempo eu não tenho nenhum. Mas posso oferecer a louça, a roupa e as noites sem dormir?',['apostolado'],'Oferecer as obras do dia é o coração do Apostolado da Oração.'],
 ['Solteira, 24 anos','m','Lídia Sampaio','Costuro bem e sei cuidar de linho. As moças da minha rua precisam de boa companhia.',['filhas'],'Moça solteira: Filhas de Maria.'],
 ['Filha de Maria, 21 anos','m','Judite Neves','Estou nas Filhas de Maria e sou feliz lá. Mas a minha tia insiste que eu mude para o Apostolado.',['fica'],'Ela já tem o seu lugar. Uma confraria só, bem servida.'],
 ['7 anos','c','Benedito','Eu ainda não fiz a Primeira Comunhão. Mas posso rezar pelos soldados pequenos até lá?',['cruzada'],'Na Cruzada, os menores entram e se preparam para comungar.'],
 ['Viúvo, 58 anos','h','Moacir Dantas','Desde que a Neusa morreu, faço a Comunhão reparadora por ela na primeira sexta-feira.',['apostolado'],'A primeira sexta-feira e a reparação são do Apostolado da Oração.']]
// Três situações para cada confraria. A primeira resposta é a melhor; a ordem na tela muda.
const REUN47={
 mariana:[['Dois congregados discutiram feio por causa do andor. Um deles não quer mais vir.',['Chamo os dois, rezam juntos uma Ave-Maria e carregam o andor lado a lado.','Marco uma conversa com cada um.','Quem não quiser vir, não venha.']],['Os rapazes chegam atrasados à reunião e saem antes do fim.',['Dou a eles uma tarefa de confiança: preparar e abrir a reunião.','Peço mais pontualidade.','Fecho a porta no horário.']],['Um colega de trabalho zombou da fita azul de um congregado.',['Responda com um sorriso e um serviço bem-feito. A fita se defende com a vida.','Explique a ele o que significa.','Tire a fita no trabalho.']]],
 apostolado:[['Muitos rezam o oferecimento de manhã e esquecem de Deus até a noite.',['Ofereçam cada tarefa: um “por Vós, Jesus” antes de começar.','Rezem também ao meio-dia.','Rezem mais orações de manhã.']],['Na primeira sexta-feira choveu e só vieram seis pessoas.',['Rezamos pelos que faltaram, um por um, pelo nome. Depois os visitamos.','No mês que vem será melhor.','Mudamos o dia.']],['Uma zeladora está cansada e pensa em desistir.',['Ofereça o cansaço, e divida as casas com outra zeladora.','Descanse um mês.','Procure alguém no seu lugar.']]],
 filhas:[['Uma das moças ficou de fora das conversas e anda triste.',['Peço à mais alegre que a convide para arrumar o altar com ela.','Falo da caridade na reunião.','Digo que logo passa.']],['As moças querem flores caras para a festa, e a caixa está vazia.',['Flores do quintal, colhidas de manhã e arrumadas com amor.','Fazemos uma coleta.','Sem flores neste ano.']],['Uma delas acha que está sendo chamada para a vida religiosa.',['Reze, continue fiel aos deveres de casa e venha falar comigo com calma.','Leia a vida de uma santa.','Decida logo.']]],
 cruzada:[['Um menino anotou quarenta sacrifícios em um dia só. O caderno está cheio de borracha.',['Um sacrifício de verdade vale mais que quarenta no papel. Qual foi o mais difícil?','Conte de novo, com calma.','Parabéns, é o campeão!']],['As crianças ficaram inquietas durante a adoração.',['Cinco minutos com uma intenção para cada um, e aos poucos aumentamos.','Conto uma história de santo.','Peço silêncio de novo.']],['Uma menina perguntou se brincar também pode ser oração.',['Pode! Brinque sem brigar, e ofereça a alegria a Jesus.','Depois da oração, pode brincar.','Oração é uma coisa, brincadeira é outra.']]]}
function chega47(){
 const c=conf47();if(!aberta47()||c.dia===s.day)return;c.dia=s.day
 const g=Object.keys(c.g);if(!g.length||c.fila.length>=3||s.day<(c.prox??0))return
 const us=c.us??=[],serve=i=>{const q=CAND47[i];return q[4][0]==='fica'?g.includes(i===7?'mariana':'filhas'):g.includes(q[4][0])}
 let l=CAND47.map((_,i)=>i).filter(i=>!us.includes(i)&&serve(i));if(!l.length){c.us=us.slice(-3);l=CAND47.map((_,i)=>i).filter(i=>!c.us.includes(i)&&serve(i))}
 if(!l.length)return;const i=l[Math.floor(daily7(4751)*l.length)];c.us.push(i);c.fila.push(i);c.prox=s.day+1+Math.floor(daily7(4752)*3)
}
function decide47(k){
 const c=conf47(),q=CAND47[c.fila[0]],ok=q[4].includes(k),nome=q[2];c.fila.shift()
 if(ok&&k!=='fica'){const g=c.g[k];g.n=Math.min(60,g.n+(/ e /.test(nome)?2:1));g.z=Math.min(100,g.z+4);award(5,6)}else if(ok)award(8,4);else if(k!=='fica'&&k!=='espera')award(2,0)
 soma41('irmaos47');sound15(ok?'good':'tick');save();hud()
 sheet15('v15-small v47c',ok?'Bem escolhido':'Ainda não',(ok?'':'<p class=lead43>'+nome.split(' ')[0]+' agradeceu, mas ficou em dúvida.</p>')+card(nome,q[5])+(ok&&k!=='fica'?'<div class=entra47>'+fita47(k,'grande')+'<b>'+CONF47[k].n+'</b><small>'+conf47().g[k].n+' membros</small></div>':'')+btn('Continuar',()=>confrarias47(),'gold'))
 if(!ok&&k!=='espera'){c.fila.push(CAND47.indexOf(q));save()}
}
function funda47(k){
 const C=CONF47[k];if(!canPay(40))return note('Faltam '+cash(40-s.funds)+' para as fitas.')
 sheet15('v15-small v47c',C.n,'<div class=entra47>'+fita47(k,'grande')+'<b>“'+C.lema+'”</b><small>'+C.tr+'</small></div><p class=lead43>'+C.d+'</p><h3>Qual será a missão dela?</h3>'+missoes47(k,m=>{if(!canPay(40))return;spend(40);conf47().g[k]={n:k==='cruzada'?6:4,z:70,m,d:s.day,mud:s.day,reu:s.day};award(20,18);voltar26(2,[],true);sound15('level');save();hud();confrarias47(k);note(C.n+' fundada. As fitas foram bentas!')})+btn('Voltar',()=>confrarias47(),''))
}
const missoes47=(k,fn,at)=>'<div class=miss47>'+Object.entries(CONF47[k].ms).map(([m,[n,ic,d]])=>btn(icon(ic)+'<span><b>'+n+'</b><small>'+d+'</small></span>'+(at===m?icon('check'):''),()=>fn(m),at===m?'on':'')).join('')+'</div>'
const premio47=(k,g)=>{const e=CONF47[k].ms[g.m][3],q=.4+g.z/125;return {x:Math.round((e.x||0)*g.n*q),p:Math.round((e.p||0)*g.n*q),d:Math.round((e.d||0)*g.n*q),f:Math.floor((e.f||0)*g.n*q)}}
const texto47=p=>[p.x&&'+'+xp27(Math.round(p.x*.6))+' XP',p.p&&'+'+xp27(p.p)+' pontos',p.d&&'+'+cash(p.d),p.f&&'+'+p.f+(p.f===1?' família':' famílias')].filter(Boolean).join(' • ')
let sel47=null
function confrarias47(k){
 if(k!==undefined)sel47=k;const c=conf47();chega47();let b=''
 if(c.fila.length&&!sel47){const q=CAND47[c.fila[0]];b+='<div class=cand47><div>'+(q[1]==='c'?'<span class="ava15 crianca47">'+icon('smile')+'</span>':avatar15(q[2].replace(/^(Dona|Seu) /,''),'big'))+'<span><b>'+q[2]+'</b><small>'+q[0]+'</small></span></div><p>“'+q[3]+'”</p><small>Onde é o lugar dessa pessoa?</small><div class=onde47>'+Object.keys(c.g).map(i=>btn(fita47(i)+'<span>'+CONF47[i].n+'</span>',()=>decide47(i))).join('')+btn(icon('check')+'<span>Fica onde já está</span>',()=>decide47('fica'))+'</div></div>'}
 if(sel47&&c.g[sel47]){
 const i=sel47,g=c.g[i],C=CONF47[i],reu=s.day-g.reu>=10,muda=s.day-g.mud>=7||g.mud===g.d
 b+='<div class=entra47>'+fita47(i,'grande')+'<b>“'+C.lema+'”</b><small>'+C.tr+'</small></div><div class=facts15><span>'+icon('users')+'<b>'+g.n+'</b>membros</span><span>'+icon('flame')+'<b>'+g.z+'%</b>fervor</span></div><p class=lead43>Todo domingo: '+(texto47(premio47(i,g))||'bons frutos')+'.</p>'
 +(reu?btn(icon('message-circle')+'Reunir a confraria',()=>reuniao47(i),'gold'):'<p class=lead43>A próxima reunião com o padre é em '+(10-s.day+g.reu)+((10-s.day+g.reu)===1?' dia':' dias')+'.</p>')
 +'<h3>Missão</h3>'+missoes47(i,m=>{if(m===g.m)return;if(!muda)return note('Dê uma semana à missão atual antes de mudar.');g.m=m;g.mud=s.day;soma41('missoes47');sound15('good');save();confrarias47()},g.m)+btn('Voltar',()=>confrarias47(null),'')
 return sheet15('v15-small v47c',C.n,b)
 }
 sel47=null
 b+='<div class=lista47>'+Object.entries(CONF47).map(([i,C])=>{const g=c.g[i],t=C.se();return g?btn(fita47(i)+'<span><b>'+C.n+'</b><small>'+C.ms[g.m][0]+' • '+g.n+' membros</small><u><i style="width:'+g.z+'%"></i></u></span>'+(s.day-g.reu>=10?'<em>Reunir</em>':icon('chevron-right')),()=>confrarias47(i)):btn(fita47(i,'falta')+'<span><b>'+C.n+'</b><small>'+(t?'Libera com: '+t:C.quem)+'</small></span>'+(t?icon('lock'):'<em>Fundar</em>'),()=>t?note('Libera com: '+t+'.'):funda47(i),t?'off15':'')}).join('')+'</div><p class=lead43>Cada fiel entra em uma confraria só. Fundar custa '+cash(40)+', para as fitas e as medalhas.</p>'
 sheet15('v15-small v47c','Confrarias',b+btn('Fechar',()=>D.close(),''))
}
function reuniao47(k){
 const g=conf47().g[k],l=REUN47[k],q=l[(g.r||0)%l.length],o=[0,1,2].sort((a,b)=>daily7(4760+a*5+k.length)-daily7(4760+b*5+k.length))
 sheet15('v15-small v47c','Reunião da confraria','<div class=entra47>'+fita47(k,'grande')+'<b>'+CONF47[k].n+'</b></div><p class=fala47>'+q[0]+'</p><div class=resp47>'+o.map(j=>btn(q[1][j],()=>{
 g.r=(g.r||0)+1;g.reu=s.day;const v=[28,14,4][j];g.z=Math.min(100,g.z+v);award([12,7,3][j],[10,6,2][j],livre13()?0:6);soma41('reunioes47');sound15(j?'tick':'level');save();hud();confrarias47(k);note(['A confraria saiu cheia de ânimo.','A conversa ajudou.','Eles ouviram em silêncio.'][j]+' Fervor +'+v+'%.')},'')).join('')+'</div>')
}
/* ---------- O que as confrarias fazem ---------- */
const roll47=roll;roll=function(n){
 roll47(n);const c=conf47(),w=Math.floor(s.day/7);chega47()
 if(!Object.keys(c.g).length||s.day%7||c.sem===w){return}
 c.sem=w;const r=[]
 for(const [k,g] of Object.entries(c.g)){const p=premio47(k,g);award(p.x,p.p,0,p.d);if(p.f)voltar26(p.f,[],true);if(ativa47('cruzada','padres')&&k==='cruzada')s.ch.energy=Math.min(energy14(),s.ch.energy+10);r.push([k,texto47(p)]);g.z=Math.max(20,g.z-7)}
 c.novas=r;save();if(!D.open&&!cinema)semana47()
}
function semana47(){
 const c=conf47(),l=c.novas;if(!l?.length)return;delete c.novas;save()
 sheet15('v15-small v47c','A semana das confrarias','<div class=lista47>'+l.map(([k,t])=>'<div class=sem47>'+fita47(k)+'<span><b>'+CONF47[k].n+'</b><small>'+CONF47[k].ms[c.g[k].m][0]+'</small></span><em>'+t+'</em></div>').join('')+'</div>'+btn('Deo grátias!',()=>D.close(),'gold'))
}
const linhas47a=linhas45;linhas45=function(row){
 let h=linhas47a(row);if(!aberta47()||!(ready()||livre13()))return h;chega47();const c=conf47(),g=Object.entries(c.g),f=c.fila.length,re=g.filter(([,q])=>s.day-q.reu>=10).length
 return h+row('medal','Confrarias',!g.length?'Funde a primeira':f?f===1?'1 pessoa quer entrar':f+' pessoas querem entrar':re?re===1?'1 reunião para fazer':re+' reuniões para fazer':g.length+' de 4 fundadas',()=>c.novas?semana47():confrarias47(null),!g.length||f||re?'hot':'')
}
const contas47=invoices;invoices=function(){
 const b=contas47();if(ativa47('mariana','zelo')){b[3]=Math.round(b[3]/2);b[5]=Math.round((b[5]||0)/2)}if(ativa47('filhas','altar')){b[2]=Math.round(b[2]/2);b[8]=Math.round((b[8]||0)/2)}return b
}
const paga47=paga41;paga41=function(c,r){const a=s.ch.points,v=paga47(c,r);if([0,1].includes(c.q?.tipo)&&ativa47('apostolado','doentes'))s.ch.points+=Math.round(Math.max(0,s.ch.points-a)*.3);return v}

/* ---------- Padre de visita que ajuda na Missa ---------- */
VIS46.forEach((q,i)=>{
 const d=DIAL43['pv'+i],marca=(t,no)=>[t==='conf'?'Atenda as confissões na próxima Missa.':'Pregue no meu lugar na próxima Missa.',no,()=>{g46().ajuda47={i,t}},()=>!esp45()]
 for(const k of [0,1])if(d.nos['d'+k])d.nos['d'+k]=()=>({f:[q.r[k][1],'Fico até a próxima Missa. Em que posso ajudar?'],r:[marca('conf','conf'),marca('preg','preg'),['Descanse e reze conosco.','nada']]})
 d.nos.conf={f:'Com gosto. Enquanto o senhor celebra, eu fico no confessionário. Muita gente só cria coragem quando a Missa já começou!',r:[['Deus lhe pague. A espórtula sai da coleta da Missa.']]}
 d.nos.preg={f:'Prometo ser breve. Sermão comprido só converte o relógio.',r:[['A espórtula sai da coleta da Missa. Salve Maria!']]}
 d.nos.nada={f:'Então faço a minha ação de graças no último banco. Faz bem ser só um fiel, de vez em quando.',r:[['Fique à vontade, padre.']]}
 delete d.nos.ok;delete d.nos.bom
})
const record47=recordMass;recordMass=function(h,out,n,sim){
 const ja=today('missa'),xp0=s.ch.xp,r=record47(h,out,n,sim);if(ja)return r
 if(ativa47('apostolado','sextas')){const m=Math.round(r.donation*(s.day%7===5?.25:.1));s.funds+=m;r.donation+=m}
 if(ativa47('filhas','altar'))award(Math.round(r.xp*.1),0)
 const g=g46(),a=g.ajuda47;if(a){
 delete g.ajuda47;const mais=Math.round(r.donation*(a.t==='conf'?.35:.25)),esp=Math.min(Math.round((r.donation+mais)*.3),160);r.donation+=mais;s.funds+=mais-esp;r.ajuda47={n:VIS46[a.i].n,t:a.t,v:esp}
 if(a.t==='conf'){award(6,24);r.conf47=Math.max(3,Math.round(n*.3))}else award(10,14);s.ch.returning=Math.min(25,s.ch.returning+4);g.reza=s.day+3;s.ch.esp46=(s.ch.esp46||0)+esp;save()}
 return r
}
const results47=results;results=function(h,o,n,sim){
 results47(h,o,n,sim);const r=s.ch.receipt,a=r?.ajuda47,f=D.querySelector('.facts15');if(!a||!f||r.day!==s.day)return
 const e=document.createElement('p');e.className='ajuda47';e.innerHTML=icon(a.t==='conf'?'door-open':'book-open')+'<span><b>'+a.n+'</b> '+(a.t==='conf'?'atendeu '+r.conf47+' confissões durante a Missa.':'pregou, e ninguém tossiu.')+' Espórtula de '+cash(a.v)+', tirada da coleta.</span>';f.after(e);icons()
}
// Durante a Missa, o padre de visita atende num canto do fundo, com a estola roxa e um fiel de joelhos.
function confessa47(povo,leigos){
 const a=g46().ajuda47;if(a?.t!=='conf'||yard())return
 const X=half()[0]-.55,z=Math.min(half()[1]-.75,s.blocks?procession12()-.4:99),p=figure(4,VIS46[a.i].n,root,true);p.g.position.set(-X,floor9(-X,z),z);p.g.rotation.y=1.25;Object.assign(p.opts||(p.opts={}),{conf:true,estola:3});p.pose(0,1,.12,0,0);p.opts.sit=1
 start();B(-X-.05,.22,z,.5,.44,.5,0x6b4426,true);B(-X-.3,.62,z,.06,.9,.5,0x6b4426,true);B(-X+.42,.62,z,.05,1.24,.62,0x7a4e2e,true);B(-X+.42,.98,z,.06,.34,.4,0xd9c08a);for(const j of [-1,0,1])B(-X+.42,.98,z+j*.11,.07,.34,.03,0x6b4426);B(-X+.86,.09,z,.36,.18,.5,0x7d2f3d,true);bake()
 const id=leigos[povo.length]??leigos[0];if(id==null)return;const f=figure(0,id);f.g.position.set(-X+.86,.16,z);f.g.rotation.y=-Math.PI/2;f.pose(1,.55,.2,0,0)
}

/* ---------- Missões das confrarias ---------- */
trilhas41.confrarias=['Confrarias','medal']
const irConf47=()=>confrarias47(null)
MIS41.push(
 {id:'k1',t:'confrarias',n:'A primeira fita',d:'Os homens que ajudaram na reforma querem rezar e servir juntos, de verdade.',se:()=>aberta47(),pa:[['Funde a primeira confraria e escolha a missão dela',()=>Object.keys(conf47().g).length>0,irConf47,['Fundar','Confrarias','Padre']]],pr:[80,40,6]},
 {id:'k2',t:'confrarias',n:'Cada um no seu lugar',d:'Homens, casais, moças e crianças: escute quem é a pessoa antes de escolher.',pa:[meta41('Receba 3 pessoas',()=>cont41().irmaos47||0,3,irConf47)],pr:[100,40,8]},
 {id:'k3',t:'confrarias',n:'O padre à frente',d:'Sem reunião, o fervor esfria. Uma boa palavra acende de novo.',pa:[meta41('Reúna uma confraria 2 vezes',()=>cont41().reunioes47||0,2,irConf47)],pr:[140,60,10]},
 {id:'k4',t:'confrarias',n:'As quatro confrarias',d:'Congregados marianos, Apostolado da Oração, Filhas de Maria e a Cruzada Eucarística.',pa:[['Funde as quatro',()=>Object.keys(conf47().g).length>=4,irConf47]],pr:[260,120,20]},
 {id:'k5',t:'confrarias',n:'Um exército em oração',d:'Uma capela viva reza todos os dias, com ou sem o padre por perto.',rep:1,pa:[meta41('Receba 8 pessoas',()=>cont41().irmaos47||0,8,irConf47)],pr:[240,90,14]})
