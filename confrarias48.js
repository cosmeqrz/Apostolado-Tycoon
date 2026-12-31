// Confrarias com base na tradição: primeiros inscritos, reuniões de preparação, bandeira, cargos, e fundação e admissão só nas festas de cada uma.
CONF47.mariana.ms.terco=['Ofício da Imaculada','book-heart','Aos sábados os congregados rezam juntos o Ofício. Quem não rezava volta para a Missa.',{p:1.6,f:.12}]
const MARIA48=[[2,2,'Purificação de Nossa Senhora'],[3,25,'Anunciação'],[5,13,'Nossa Senhora de Fátima'],[5,31,'Nossa Senhora Rainha'],[7,2,'Visitação de Nossa Senhora'],[7,16,'Nossa Senhora do Carmo'],[8,15,'Assunção de Nossa Senhora'],[8,22,'Imaculado Coração de Maria'],[9,8,'Natividade de Nossa Senhora'],[9,15,'Sete Dores de Nossa Senhora'],[10,7,'Nossa Senhora do Rosário'],[10,12,'Nossa Senhora Aparecida'],[11,21,'Apresentação de Nossa Senhora'],[12,8,'Imaculada Conceição']]
const conta48=()=>({missas:s.masses||0,visitas:cont41().visitas||0,coro:s.ch.coro?.ensaios||0,exame:cont41().tipo[4]||0})
const REG48={
 mariana:{min:10,quando:'nas festas de Nossa Senhora',festas:MARIA48,pessoa:i=>i%9!==4&&!woman15(i),ban:'Azul, com o monograma de Maria',prova:['missas',3,'Celebre 3 Missas com os homens servindo'],asp:'aspirantes',tempo:12,
 cargos:[['presidente','Presidente','Conduz a congregação e responde ao padre diretor.','firme'],['assistente','Primeiro assistente','Ajuda o presidente e o substitui.','prudente'],['instrutor','Instrutor dos aspirantes','Prepara quem vai receber a fita.','paciente'],['secretario','Secretário','Guarda o livro de atas e as presenças.','caprichoso'],['tesoureiro','Tesoureiro','Cuida das ofertas da congregação.','honesto']]},
 apostolado:{min:10,quando:'na festa do Sagrado Coração de Jesus ou do Imaculado Coração de Maria',festas:[[8,22,'Imaculado Coração de Maria']],pessoa:i=>i%9!==4,ban:'Vermelha, com o Sagrado Coração',prova:['visitas',3,'Visite 3 famílias ou doentes'],asp:'inscritos',tempo:9,
 cargos:[['presidente','Presidente','Reúne os zeladores e cuida das primeiras sextas-feiras.','firme'],['zelador1','Zelador das famílias','Leva as intenções do mês de casa em casa.','paciente'],['zelador2','Zelador dos enfermos','Avisa o padre quando alguém adoece.','prudente'],['secretario','Secretário','Escreve os nomes no livro do Apostolado.','caprichoso'],['tesoureiro','Tesoureiro','Guarda as ofertas para as velas e as flores.','honesto']]},
 filhas:{min:8,quando:'nas festas de Nossa Senhora',festas:MARIA48,pessoa:i=>i%9!==4&&woman15(i),ban:'Azul-celeste, com Nossa Senhora das Graças',prova:['coro',2,'Faça 2 ensaios do coro com as moças'],asp:'aspirantes',tempo:12,
 cargos:[['presidente','Presidente','Conduz a Pia União com doçura e firmeza.','firme'],['vice','Vice-presidente','Ajuda a presidente e a substitui.','prudente'],['mestra','Mestra das aspirantes','Forma as moças da fita verde.','paciente'],['secretaria','Secretária','Guarda o livro de atas.','caprichoso'],['tesoureira','Tesoureira','Cuida da caixa das flores.','honesto']]},
 cruzada:{min:8,quando:'na festa de um santo padroeiro das crianças',festas:[[1,21,'Santa Inês'],[3,9,'São Domingos Sávio'],[5,17,'São Pascoal Bailão'],[6,21,'São Luís Gonzaga'],[8,15,'São Tarcísio'],[9,3,'São Pio X'],[10,3,'Santa Teresinha'],[11,13,'Santo Estanislau Kostka']],pessoa:i=>i%9===4,ban:'Dourada, com a cruz azul e a Hóstia',prova:['exame',2,'Prepare 2 crianças para a Primeira Comunhão'],asp:'pajens',tempo:7,cargos:[]}}
const dons48=['firme','prudente','paciente','caprichoso','honesto'],donsTx48={firme:['Voz firme, e todos escutam','Decide sem gritar'],prudente:['Pensa antes de falar','Nunca repete uma fofoca'],paciente:['Explica quantas vezes for preciso','Tem paciência com os novos'],caprichoso:['Letra bonita e caderno em dia','Não esquece nem um nome'],honesto:['Presta conta de cada moeda','Devolveu o troco que veio a mais']}
// O dia da festa, se hoje for uma das datas da confraria.
function festa48(k,d=s.day){const q=date(d),f=REG48[k].festas.find(([m,n])=>q.getMonth()===m-1&&q.getDate()===n);return f?f[2]:k==='apostolado'&&lit45(d).rel===68?'Sagrado Coração de Jesus':''}
function prox48(k){for(let d=s.day;d<s.day+400;d++){const n=festa48(k,d);if(n)return {d,n}}return {d:s.day,n:''}}
const hoje48=k=>livre13()||!!festa48(k)
const nomeP48=i=>s.ch.people[i]?.name||'Fiel'
const rosto48=(i,c='')=>Elenco.retrato(Elenco.fiel(i),c)
// Cada pessoa só pode estar em uma confraria.
const presos48=()=>{const c=conf47(),l=new Set(acolytes15);for(const o of [...Object.values(c.g),...Object.values(c.f||{})])for(const i of o.ids||[])l.add(i);return l}
function acha48(k,n){const p=presos48(),R=REG48[k];return s.ch.people.map((q,i)=>[i,q.spirit||0]).filter(([i])=>R.pessoa(i)&&!p.has(i)).sort((a,b)=>b[1]-a[1]).slice(0,n).map(q=>q[0])}
// Partidas antigas: quem já fundou ganha nomes, e a bandeira e os cargos viram as próximas tarefas.
function arruma48(){const c=conf47();c.f??={};for(const [k,g] of Object.entries(c.g)){g.ids??=acha48(k,Math.min(g.n,14));g.cargo??={};g.asp??=[];g.sai??=null}return c}

/* ---------- A bandeira ---------- */
const estand48=(k,e)=>{const m=Insignias48.estandarte(k);m.scale.setScalar(e);return m}
// Na capela, as bandeiras ficam de pé junto às paredes, perto do presbitério.
const rebuild48b=rebuild;rebuild=function(){rebuild48b();if(!room||studio||!root||!ready()&&!livre13())return
 try{const g=Object.entries(s.ch?.conf47?.g||{}).filter(([,q])=>q.ban&&s.day>=q.ban);if(!g.length||paixao45())return;root.updateMatrixWorld(true)
 g.forEach(([k],i)=>{const l=i%2?1:-1,z=line11()+.75+Math.floor(i/2)*.8,x=parede45(z,l,1.5,1.2);if(x==null)return;const m=objeto45(()=>C(0,.05,0,.34,.1,.34,0x5d3a22,true));m.add(estand48(k,.8));m.position.set(x-l*.2,floor9(x-l*.2,z),z);m.rotation.y=-l*Math.PI/2;root.add(m)})}catch(e){console.error(e)}dirty=true}

/* ---------- A festa: fundação ou recepção na capela ---------- */
function cerimonia48(k,ids,titulo,fim){
 const C7=CONF47[k],nov=ids.slice(0,k==='cruzada'?6:5),fita=new T.Color(C7.fita).getHex(),N=nov.length;let r=[],padre,ban,dado=0
 const falas={mariana:'Recebei esta fita azul e a medalha: sinal de que pertenceis a Nossa Senhora.',apostolado:'Recebei esta fita vermelha. Que o Coração de Jesus reine em vossa casa.',filhas:'Recebei esta fita azul-clara. Sede puras, humildes e alegres como Maria.',cruzada:'Reza, comunga, sacrifica-te, sê apóstolo!'}[k]
 const cena=encena23({mudo:true,dentro:true,firme:true,dir:[-.55,.62,.95],fundo:0x9c8c74,semente:11,monta(A){
 sala39(7,6.4,0xf3e8cf,0xa98a5c);start();movel48();bake()
 const alta=innerHeight>innerWidth;Object.assign(A.foco,{w:alta?10.6:10.4,x:.1,z:.1,y:alta?4.1:.9})
 padre=A.pessoa('padre',0,.42,0,'',{estola:true})
 const leva=A.pessoa(A.quem(REG48[k].pessoa),-1.55,1.05,.5,'',{descoberto:true,veu:true});ban=estand48(k,.94);ban.position.set(-1.35,0,1.3);ban.rotation.y=.25;root.add(ban);leva.x=-1.62;leva.extra=()=>{leva.f.reach(1,.24,1.18,.3);leva.f.reach(0,.12,1.34,.34)}
 r=nov.map((id,i)=>{const p=A.pessoa(id,(i-(N-1)/2)*.78,3.6+i*.2,Math.PI,'',{veu:true,descoberto:true,rota:[[(i-(N-1)/2)*.78,1.55]]});p.i=i;return p})
 const kk=k==='cruzada'?.72:1;r.forEach(p=>{p.fita=A.objeto(()=>{for(const j of [-1,1])beam(j*.13*kk,1.42*kk,.13*kk,0,1.08*kk,.21*kk,.045,fita);O(0,1.05*kk,.215*kk,.085,.095,.03,0xd9a441,true)});p.fita.visible=false;p.f.g.add(p.fita);p.extra=()=>p.fita.position.set(0,p.joelho&&!p.rota.length?-.44*kk:0,p.joelho&&!p.rota.length?.03:0)})
 },quadro(t,dt){
 for(const p of r){if(!p.rota.length&&t>3){p.a=Math.PI;p.faz='reza';p.joelho=true}}
 // O padre passa de um em um e põe a fita no pescoço.
 const T0=4.4,P=1.35,i=Math.floor((t-T0)/P);if(t>T0-.6&&t<T0+N*P){const q=r[clamp(i,0,N-1)];padre.rota=Math.abs(padre.x-q.x)>.06?[[q.x,.72]]:[];if(!padre.rota.length){padre.mira=[q.x,q.z];const u=((t-T0)%P)/P;padre.faz=u>.25&&u<.85?'vira':'';if(i>=0&&i<N&&u>.6&&!q.fita.visible){q.fita.visible=true;dado++;tone15(mode15[Math.min(8,dado+1)],.5,'triangle',.13)}}}
 if(t>T0+N*P&&!r.pe){r.pe=1;r.forEach(p=>p.fita.visible=true);padre.rota=[[0,.42]];padre.k=0;padre.faz='';setTimeout(()=>{padre.mira=[0,3];padre.faz='benze';ui.querySelector('small').textContent=C7.tr;ui.querySelector('span').textContent=C7.lema;for(const [f,d] of [[261.63,0],[329.63,.12],[392,.24],[523.25,.4]])organ15(f,2.4,.1,d)},700)}
 if(t>T0+N*P+3.6)cena.acaba()
 }},()=>{ui.remove();fim?.()})
 const ui=document.createElement('section');ui.className='coro48 cer48';ui.innerHTML='<div class="navy ribbon"><span></span><small></small></div><button type=button class=pula48>'+icon('fast-forward')+'Avançar</button>'
 if(!cena){fim?.();return}ui.querySelector('span').textContent=titulo;ui.querySelector('small').textContent='“'+falas+'”';ui.querySelector('button').onclick=()=>cena.acaba();document.body.append(ui);icons()
}

/* ---------- Fundação: os passos ---------- */
const passos48=(k,f)=>{const R=REG48[k],[c,n,t]=R.prova,v=Math.max(0,conta48()[c]-(f.m0?.[c]||0));return [['users',f.ids.length+' de '+R.min+' inscritos',f.ids.length/R.min],['message-circle',Math.min(3,f.reu)+' de 3 reuniões de preparação',f.reu/3],[{missas:'church',visitas:'house',coro:'music',exame:'book-open'}[c],t+' ('+Math.min(n,v)+' de '+n+')',v/n],['flag',f.ban?s.day>=f.ban?'Bandeira pronta':'A bandeira fica pronta '+dia41(f.ban):'Mande bordar a bandeira',f.ban?s.day>=f.ban?1:.5:0]]}
funda47=function(k){
 const c=arruma48(),R=REG48[k],C7=CONF47[k]
 if(!c.f[k]){
 return sheet15('v15-small v47c',C7.n,'<div class=entra47>'+fita47(k,'grande')+'<b>“'+C7.lema+'”</b><small>'+C7.tr+'</small></div><p class=lead43>'+C7.d+'</p>'+card('Como se funda','Junte '+R.min+' pessoas, prepare-as em 3 reuniões e mande bordar a bandeira. A fundação acontece '+R.quando+'.')+btn(icon('users')+'Chamar os primeiros',()=>{c.f[k]={ids:acha48(k,3),reu:0,ult:-9,conv:-9,m0:conta48(),d:s.day};sound15('good');save();funda47(k);note('Três pessoas já deram o nome.')},'gold')+btn('Voltar',()=>confrarias47(null),''))}
 const f=c.f[k];if(livre13()){f.ids=[...new Set([...f.ids,...acha48(k,R.min)])].slice(0,R.min);f.reu=3;f.ban||=s.day;f.m0={missas:-99,visitas:-99,coro:-99,exame:-99}}
 const P=passos48(k,f),pronta=P.every(p=>p[2]>=1),px=prox48(k),faltaG=f.ids.length<R.min
 sheet15('v15-small v47c',C7.n,'<div class=entra47>'+fita47(k,'grande')+'</div><div class=rostos48>'+f.ids.map(i=>rosto48(i)).join('')+Array(Math.max(0,R.min-f.ids.length)).fill('<i></i>').join('')+'</div><ul class=passos48>'+P.map(([ic,t,v])=>'<li class="'+(v>=1?'ok':'')+'">'+icon(v>=1?'check':ic)+'<span>'+t+'</span></li>').join('')+'</ul>'
 +(faltaG?btn(icon('user-plus')+(f.conv===s.day?'Convide de novo amanhã':'Convidar à porta da capela • 4 de energia'),()=>{if(f.conv===s.day)return note('Hoje o convite já foi feito.');if(!livre13()&&s.ch.energy<4)return note('Falta energia.');f.conv=s.day;const n=1+(daily7(4811+k.length)>.45?1:0),l=acha48(k,n);f.ids.push(...l);award(3,2,4);sound15('good');save();hud();funda47(k);note(l.map(i=>nomeP48(i).split(' ')[0]).join(' e ')+(l.length>1?' deram o nome.':' deu o nome.'))},f.conv===s.day?'off15':'gold'):'')
 +(f.reu<3?btn(icon('message-circle')+(s.day-f.ult<3?'Próxima reunião '+dia41(f.ult+3):'Fazer uma reunião de preparação'),()=>s.day-f.ult<3?note('Dê alguns dias para eles rezarem sobre o que ouviram.'):reuniao47(k,f),s.day-f.ult<3?'off15':faltaG?'':'gold'):'')
 +(f.ban?'':btn(icon('flag')+'Mandar bordar a bandeira • '+cash(90),()=>borda48(k,f),''))
 +(pronta?hoje48(k)?btn(icon(C7.ic)+'Fundar hoje'+(festa48(k)?', festa de '+festa48(k):''),()=>missaoFunda48(k),'gold'):card('Tudo pronto!','A fundação será '+dia41(px.d,true)+', '+px.n+'.'):card('Data da fundação','A próxima é '+dia41(px.d,true)+', '+px.n+'.'))
 +btn('Voltar',()=>confrarias47(null),''))
}
function borda48(k,o,volta=()=>funda47(k)){if(!canPay(90))return note('Faltam '+cash(90-s.funds)+' para o tecido e a linha dourada.');spend(90);o.ban=s.day+3;sound15('good');save();hud();volta();note('Bandeira '+REG48[k].ban.toLowerCase()+'. As bordadeiras entregam '+dia41(o.ban)+'.')}
function missaoFunda48(k){
 const C7=CONF47[k];sheet15('v15-small v47c',C7.n,'<div class=entra47>'+fita47(k,'grande')+'<b>“'+C7.lema+'”</b><small>'+C7.tr+'</small></div><h3>Qual será a missão dela?</h3>'+missoes47(k,m=>{
 const c=arruma48(),f=c.f[k];D.close();cerimonia48(k,f.ids,'Fundação: '+C7.n,()=>{c.g[k]={n:f.ids.length,z:80,m,d:s.day,mud:s.day,reu:s.day,ids:f.ids,cargo:{},asp:[],ban:Math.min(f.ban,s.day),festa:festa48(k)};delete c.f[k];award(30,30);voltar26(2,[],true);sound15('win');save();rebuild();hud()
 sheet15('v15-small v47c',C7.n+' fundada!','<div class=entra47>'+fita47(k,'grande')+'<b>'+f.ids.length+' membros</b><small>'+(c.g[k].festa||'Hoje')+'</small></div>'+(REG48[k].cargos.length?card('Agora, os cargos','Uma confraria anda bem quando cada um sabe o que lhe cabe.')+btn('Escolher os cargos',()=>cargos48(k),'gold'):card('É das crianças','Sem cargos: uma catequista acompanha. Elas crescem de pajem a cruzado, e de cruzado a cavaleiro.')+btn('Deo grátias!',()=>confrarias47(null),'gold')))})})+btn('Voltar',()=>funda47(k),''))
}
// A mesma conversa serve para a preparação e para a reunião de quem já foi fundada.
reuniao47=function(k,f){
 const g=f||conf47().g[k],l=REUN47[k],q=l[((f?f.reu:g.r)||0)%l.length],o=[0,1,2].sort((a,b)=>daily7(4760+a*5+k.length)-daily7(4760+b*5+k.length))
 sheet15('v15-small v47c',f?'Reunião de preparação':'Reunião da confraria','<div class=entra47>'+fita47(k,'grande')+'<b>'+CONF47[k].n+'</b></div><p class=fala47>'+q[0]+'</p><div class=resp47>'+o.map(j=>btn(q[1][j],()=>{
 sound15(j?'tick':'level');award([12,7,3][j],[10,6,2][j],livre13()?0:6)
 if(f){f.reu++;f.ult=s.day;save();hud();funda47(k);return note(['Saíram decididos a servir.','A conversa ajudou.','Eles ouviram em silêncio.'][j])}
 g.r=(g.r||0)+1;g.reu=s.day;const v=[28,14,4][j];g.z=Math.min(100,g.z+v);soma41('reunioes47');save();hud();confrarias47(k);note(['A confraria saiu cheia de ânimo.','A conversa ajudou.','Eles ouviram em silêncio.'][j]+' Fervor +'+v+'%.')},'')).join('')+'</div>')
}

/* ---------- Cargos ---------- */
const don48=(i,k)=>dons48[(i*7+k.length*3)%5]
const vale48=(k,q)=>{const i=conf47().g[k]?.cargo?.[q[0]];return i==null?0:don48(i,k)===q[3]?2:1}
function cargos48(k){
 const g=arruma48().g[k],R=REG48[k]
 sheet15('v15-small v47c','Cargos','<div class=lista47>'+R.cargos.map((q,j)=>{const i=g.cargo[q[0]];return btn((i==null?'<i class=vago48>'+icon('user-plus')+'</i>':rosto48(i))+'<span><b>'+q[1]+'</b><small>'+(i==null?q[2]:nomeP48(i)+(vale48(k,q)>1?' • no lugar certo':''))+'</small></span>'+(i==null?'<em>Escolher</em>':icon('chevron-right')),()=>escolheCargo48(k,j))}).join('')+'</div><p class=lead43>Com os cargos bem entregues, o fervor cai mais devagar.</p>'+btn('Voltar',()=>confrarias47(k),''))
}
function escolheCargo48(k,j){
 const g=conf47().g[k],q=REG48[k].cargos[j],usados=new Set(Object.values(g.cargo)),livres=g.ids.filter(i=>!usados.has(i)),bom=livres.filter(i=>don48(i,k)===q[3]),l=[...new Set([...bom.slice(0,1),...livres.filter(i=>!bom.includes(i))])].slice(0,3).sort((a,b)=>(a*13%17)-(b*13%17))
 sheet15('v15-small v47c',q[1],'<p class=lead43>'+q[2]+' Quem serve melhor para isso?</p><div class=lista47>'+l.map(i=>btn(rosto48(i)+'<span><b>'+nomeP48(i)+'</b><small>'+donsTx48[don48(i,k)][i%2]+'</small></span>',()=>{g.cargo[q[0]]=i;const b=don48(i,k)===q[3];award(b?8:4,b?8:4);soma41('cargos48');sound15(b?'level':'good');save();hud();cargos48(k);note(b?nomeP48(i).split(' ')[0]+' é a pessoa certa para isso.':nomeP48(i).split(' ')[0]+' aceitou e vai se esforçar.')})).join('')+'</div>'+btn('Voltar',()=>cargos48(k),''))
}

/* ---------- Quem entra e quem pede para sair ---------- */
decide47=function(k){
 const c=arruma48(),q=CAND47[c.fila[0]],ok=q[4].includes(k),nome=q[2];c.fila.shift()
 if(ok&&k!=='fica'){c.g[k].asp.push({n:nome,q:/ e /.test(nome)?2:1,d:s.day});award(5,6)}else if(ok)award(8,4);else if(k!=='fica')award(2,0)
 soma41('irmaos47');sound15(ok?'good':'tick');if(!ok)c.fila.push(CAND47.indexOf(q));save();hud();const px=ok&&k!=='fica'&&prox48(k)
 sheet15('v15-small v47c',ok?'Bem escolhido':'Ainda não',(ok?'':'<p class=lead43>'+nome.split(' ')[0]+' agradeceu, mas ficou em dúvida.</p>')+card(nome,q[5])+(px?'<div class=entra47>'+fita47(k,'grande')+'<b>Entre os '+REG48[k].asp+'</b><small>Recebe a fita '+dia41(px.d,true)+', '+px.n+'</small></div>':'')+btn('Continuar',()=>confrarias47(null),'gold'))
}
const prontos48=(k,g)=>{const R=REG48[k],t=R.cargos.some(q=>['instrutor','mestra'].includes(q[0])&&vale48(k,q))?Math.ceil(R.tempo/2):R.tempo;return (g.asp||[]).filter(a=>livre13()||s.day-a.d>=t)}
function recebeAsp48(k){
 const g=conf47().g[k],l=prontos48(k,g),n=l.reduce((v,a)=>v+a.q,0);if(!l.length)return;D.close();const ids=acha48(k,n)
 cerimonia48(k,ids,'Recepção na '+CONF47[k].n.replace(/^Apostolado/,'casa do Apostolado'),()=>{g.asp=g.asp.filter(a=>!l.includes(a));g.ids=[...g.ids,...ids].slice(0,40);g.n=Math.min(60,g.n+n);g.z=Math.min(100,g.z+15);g.rec=s.day;soma41('recebidos48',n);award(16+4*n,16+4*n);voltar26(1,[],true);sound15('win');save();hud()
 sheet15('v15-small v47c',n===1?'Uma fita nova':n+' fitas novas','<div class=entra47>'+fita47(k,'grande')+'<b>'+g.n+' membros</b><small>'+festa48(k)+'</small></div>'+card(l.map(a=>a.n).join(', '),'Receberam a fita e a medalha diante do altar.')+btn('Deo grátias!',()=>confrarias47(k),'gold'))})
}
// [quem pode dizer, o que diz, melhor resposta: 0 dispensar, 1 conversar, 2 licença; o que acontece]
const SAI48=[
 ['mariana','Arrumei serviço em outra cidade, padre. Saio no fim do mês, com a mulher e as crianças.',0,'Levou uma carta de recomendação para a congregação de lá.'],
 ['mariana','Discuti com o secretário por causa da lista de presença. Prefiro sair.',1,'Os dois fizeram as pazes antes da Missa.'],
 ['mariana','Passei para o turno da noite. Não consigo mais chegar às reuniões.',2,'Quando o turno mudar, a fita estará esperando por ele.'],
 ['mariana','Tenho caído nos mesmos pecados. Acho que não sou digno desta fita.',1,'Ninguém é digno. Ele se confessou e ficou, mais humilde.'],
 ['mariana','Fui aceito no seminário! Preciso entregar a fita?',0,'Partiu com a fita no peito e a bênção de todos.'],
 ['apostolado','A minha mãe adoeceu, e eu fico com ela dia e noite.',2,'O padre levou a Comunhão às duas.'],
 ['apostolado','Rezo o oferecimento e nada muda em casa. Cansei, padre.',1,'Às vezes a graça chega devagar. Ficou mais um mês, e o marido veio à Missa.'],
 ['apostolado','Vamos morar perto dos netos, em outra cidade. Vim entregar a fita.',0,'O Coração de Jesus também mora lá. Foram com a sua bênção.'],
 ['apostolado','Quebrei a perna e não posso visitar as casas.',2,'Enquanto sara, oferece as dores pelos outros zeladores.'],
 ['filhas','Vou me casar no sábado, padre! Vim entregar a fita azul.',0,'As companheiras deixaram o buquê aos pés de Nossa Senhora.'],
 ['filhas','As outras cochicham quando eu chego. Não quero mais vir.',1,'Falavam da festa surpresa do aniversário dela.'],
 ['filhas','Entrei na faculdade em outra cidade e só volto nas férias.',2,'Nas férias ela volta a arrumar o altar.'],
 ['filhas','As irmãs carmelitas me aceitaram. Entro no mês que vem.',0,'A Pia União inteira foi até a porta do Carmelo.'],
 ['cruzada','Fiz quinze anos. Já não caibo na fila dos pequenos, padre.',0,'Passou para os grandes, e já ensina os menores.'],
 ['cruzada','Riram do meu distintivo na escola.',1,'Voltou com o distintivo, e com dois amigos curiosos.'],
 ['cruzada','A minha avó está doente e só a mamãe pode me trazer.',2,'Reza de casa, e guarda os sacrifícios no caderno.']]
function pedeSair48(){
 const c=arruma48();if(c.sai||s.day<(c.saiD??=s.day+6))return;const l=SAI48.map((q,i)=>i).filter(i=>c.g[SAI48[i][0]]&&c.g[SAI48[i][0]].n>4&&!(c.saiU||[]).includes(i));if(!l.length){c.saiU=[];return}
 const i=l[Math.floor(daily7(4821)*l.length)],g=c.g[SAI48[i][0]],car=new Set(Object.values(g.cargo)),m=g.ids.filter(q=>!car.has(q));if(!m.length)return
 const fem=[8,10,5,6,9,11,12].includes(i),k=SAI48[i][0],p=m.find(q=>k==='mariana'||k==='cruzada'||woman15(q)===(k==='filhas'||fem))??m[0];c.sai={i,p};(c.saiU??=[]).push(i);c.saiD=s.day+8+Math.floor(daily7(4822)*7)
}
function responde48(j){
 const c=conf47(),{i,p}=c.sai,[k,,b,t]=SAI48[i],g=c.g[k],ok=j===b,nome=nomeP48(p).split(' ')[0];c.sai=null
 const vai=ok?j===0:j!==1||daily7(4823)<.5;if(vai&&j!==2||!ok&&vai){g.n=Math.max(1,g.n-1);g.ids=g.ids.filter(q=>q!==p)}
 g.z=clamp(g.z+(ok?6:-8),10,100);award(ok?10:3,ok?10:1);if(ok&&i===14)g.asp.push({n:'Dois amigos da escola',q:2,d:s.day});soma41('pedidos48');sound15(ok?'level':'tick');save();hud()
 sheet15('v15-small v47c',ok?'Boa decisão':'Podia ser melhor','<div class=entra47>'+rosto48(p,'big')+'<b>'+nomeP48(p)+'</b></div><p class=fala47>'+(ok?t:['Foi embora sem precisar ir.','Ouviu com respeito, mas a dificuldade continuou.','A licença não era o que '+nome+' precisava.'][j])+'</p>'+btn('Continuar',()=>confrarias47(null),'gold'))
}
{const a=chega47;chega47=function(){arruma48();a();if(aberta47())pedeSair48()}}

/* ---------- O painel ---------- */
{const a=confrarias47;confrarias47=function(k){
 arruma48();const c=conf47();a(k);const b=D.querySelector('.body15,.stack')||D
 if(sel47&&c.g[sel47]){
 const i=sel47,g=c.g[i],R=REG48[i],l=prontos48(i,g),px=prox48(i),n=(g.asp||[]).reduce((v,q)=>v+q.q,0),vag=R.cargos.filter(q=>g.cargo[q[0]]==null).length,f=b.querySelector('.facts15');if(!f)return
 const e=document.createElement('div');e.className='mais48';e.innerHTML=(g.ban?'':'<p class=lead43>Falta a bandeira. '+R.ban+'.</p>')+(n?'<p class=lead43>'+icon('user-plus')+n+' '+(n===1?R.asp.replace(/s$/,''):R.asp)+'. '+(l.length&&hoje48(i)?'Hoje é dia de receber!':'Recepção '+dia41(px.d,true)+', '+px.n+'.')+'</p>':'<p class=lead43>Novos membros recebem a fita '+R.quando+'. A próxima é '+dia41(px.d)+'.</p>')
 f.after(e);const poe=(t,fn,cl)=>{const q=document.createElement('button');q.type='button';q.className=cl;q.innerHTML=t;q.onclick=fn;e.append(q)}
 if(l.length&&hoje48(i))poe(icon(CONF47[i].ic)+'Receber hoje, na capela',()=>recebeAsp48(i),'gold');if(!g.ban)poe(icon('flag')+'Mandar bordar a bandeira • '+cash(90),()=>borda48(i,g,()=>confrarias47(i)),'gold')
 if(R.cargos.length)poe(icon('users')+'Cargos'+(vag?' • '+vag+(vag===1?' vago':' vagos'):''),()=>cargos48(i),vag?'gold':'');icons();return
 }
 const L=b.querySelector('.lista47');if(!L)return
 if(c.sai){const [q,t]=SAI48[c.sai.i],e=document.createElement('div');e.className='cand47 sai48';e.innerHTML='<div>'+rosto48(c.sai.p,'big')+'<span><b>'+nomeP48(c.sai.p)+'</b><small>'+CONF47[q].n+' • pede para sair</small></span></div><p>“'+t+'”</p><div class=onde47></div>';['Dispensar com a bênção','Conversar com calma','Dar uma licença'].forEach((n,j)=>{const x=document.createElement('button');x.type='button';x.innerHTML=icon(['hand-heart','message-circle','calendar-clock'][j])+'<span>'+n+'</span>';x.onclick=()=>responde48(j);e.lastChild.append(x)});L.before(e)}
 // Quem está em preparação mostra o que falta.
 Object.keys(CONF47).forEach((k,i)=>{const f=c.f[k],q=L.children[i];if(!q)return;const sm=q.querySelector('small');if(f){const P=passos48(k,f),n=P.filter(p=>p[2]>=1).length;if(sm)sm.textContent=n<4?'Em preparação: '+n+' de 4 passos':'Pronta. Fundação '+dia41(prox48(k).d);q.querySelector('em')&&(q.querySelector('em').textContent=n<4?'Ver':hoje48(k)?'Fundar':'Ver')}else if(c.g[k]&&hoje48(k)&&prontos48(k,c.g[k]).length&&festa48(k)){const e=q.querySelector('em')||q.appendChild(document.createElement('em'));e.textContent='Receber'}})
 const p=[...b.querySelectorAll('.lead43')].at(-1);if(p&&/Fundar custa/.test(p.textContent))p.textContent='Cada fiel entra em uma confraria só. Cada confraria tem a sua bandeira, os seus cargos e as suas festas.';icons()
}}
{const a=linhas45;linhas45=function(row){const c=s.ch.conf47;let h=a(row);if(!c||!aberta47())return h;const fk=Object.keys(c.f||{}).find(k=>festa48(k)&&passos48(k,c.f[k]).every(p=>p[2]>=1)),rk=Object.keys(c.g).find(k=>festa48(k)&&prontos48(k,c.g[k]).length)
 if(fk||rk)h=row('flag',fk?'Fundar hoje':'Entregar as fitas',CONF47[fk||rk].n+' • '+festa48(fk||rk),()=>fk?funda47(fk):confrarias47(rk),'hot')+h
 else if(c.sai)h=h.replace('fundadas','fundadas • 1 pedido');return h}}
/* ---------- O fervor e a caixa ---------- */
{const a=roll;roll=function(n){const c=s.ch?.conf47,z=c&&Object.fromEntries(Object.entries(c.g).map(([k,g])=>[k,g.z]));a(n);if(!c)return;arruma48()
 for(const [k,g] of Object.entries(c.g)){if(z[k]!=null&&g.z<z[k]){const v=REG48[k].cargos.reduce((t,q)=>t+vale48(k,q),0);g.z=Math.min(z[k],g.z+Math.min(5,Math.round(v*.6)));if(vale48(k,REG48[k].cargos.at(-1)||['x']))s.funds+=4+g.n}}
 // Nas Missas aparecem mais nomes para as que estão se preparando.
 for(const [k,f] of Object.entries(c.f||{}))if(f.ids.length<REG48[k].min&&daily7(4830+k.length)<.35)f.ids.push(...acha48(k,1))}}
{const m=id=>MIS41.find(q=>q.id===id&&q.t==='confrarias'),ir=()=>confrarias47(null)
 Object.assign(m('k1'),{d:'Os homens que ajudaram na reforma querem rezar e servir juntos, de verdade. Tudo começa pelos primeiros nomes.',pa:[['Chame os primeiros membros de uma confraria',()=>Object.keys(conf47().g).length+Object.keys(conf47().f||{}).length>0,ir,['Fundar','Confrarias','Padre']],['Mande bordar a bandeira',()=>[...Object.values(conf47().g),...Object.values(conf47().f||{})].some(g=>g.ban),ir],['Funde a confraria no dia da festa',()=>Object.keys(conf47().g).length>0,ir]]})
 Object.assign(m('k2'),{pa:[['Entregue um cargo a quem serve para ele',()=>(cont41().cargos48||0)>0,ir],meta41('Escute 3 pessoas que querem entrar',()=>cont41().irmaos47||0,3,ir)]})
 Object.assign(m('k5'),{pa:[meta41('Entregue 8 fitas a novos membros',()=>cont41().recebidos48||0,8,ir)]})}
