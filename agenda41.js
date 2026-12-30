// Agenda viva: os pedidos chegam pelo celular, o padre propõe dia e hora na própria conversa, e a agenda guarda
// também os compromissos dele: aulas, palestras, ensaios, festas e retiros. O dia marcado trava os horários.
const niveis28=[3,6,10],ajuda28=()=>livre13()?2:niveis28.filter(n=>level()>=n).length
const proxima28=l=>{const n=ajuda28();return n<3&&!livre13()?'<p class=ajuda28>'+icon('lock')+'<span>No nível '+niveis28[n]+' do padre: '+l[n]+'</span></p>':''}
const horas41=[8,9.5,11,14,16,17.5,19]
const ag41=()=>{const a=s.ch.ag41??={};a.c??=[];a.ped??=[];a.rep??=[];a.n??=1;a.dia??=-1;return a}
const cont41=()=>{const c=s.ch.cont41??={};c.tipo??={};c.as??={};c.ev??={};return c},soma41=(k,n=1)=>{const c=cont41();c[k]=(c[k]||0)+n}
const dia41=(d,longo)=>d===s.day?'hoje':d===s.day+1?'amanhã':date(d).toLocaleDateString('pt-BR',longo?{weekday:'long',day:'numeric',month:'long'}:{weekday:'short',day:'numeric',month:'short'}).replace(/\./g,'')
const cap41=t=>t[0].toUpperCase()+t.slice(1)
const assuntos41=['Os sacramentos','A Santa Missa','Os mandamentos','A vida dos santos','O santo terço']
const tipos41={visita:['Visita','house'],aula:['Gravar uma aula','video'],palestra:['Palestra de doutrina','presentation'],coro:['Ensaio do coro','music'],festa:['Festa com os fiéis','party-popper'],retiro:['Retiro','mountain']}
const missaEm41=d=>{const e=d>=s.day&&eventAt(d);return e?clock15[massAt15(d).h]:null}
const doDia41=d=>ag41().c.filter(c=>c.d===d).sort((a,b)=>a.hs[0]-b.hs[0])
// O que ocupa um horário: a Missa, um compromisso, ou nada.
function ocupa41(d,h){const m=missaEm41(d);if(m!=null&&Math.abs(h-m)<1)return {missa:1};return ag41().c.find(c=>c.d===d&&c.hs.includes(h))||null}
const passou41=(d,h)=>d<s.day||d===s.day&&h<(s.ch.clock||0)-.05&&!livre13()
const livre41=(d,h)=>!passou41(d,h)&&!ocupa41(d,h)
// Um compromisso comprido precisa de horários seguidos. O retiro toma o dia todo, fora a Missa.
function blocos41(d,h,n=1){if(n>=7)return horas41.filter(q=>!(ocupa41(d,q)?.missa));const i=horas41.indexOf(h);return horas41.slice(i,i+n)}
const cabe41=(d,h,n=1)=>{const l=blocos41(d,h,n);return l.length>=Math.min(n,4)&&l.every(q=>livre41(d,q))}
const nomeC41=c=>c.k==='visita'?CENAS39[c.q.tipo].nome:c.titulo||(c.k==='aula'?'Aula: '+assuntos41[c.as||0]:c.ev||tipos41[c.k][0])
const iconeC41=c=>c.k==='visita'?c.q.ic:tipos41[c.k][1]
const quem41=c=>c.k==='visita'?s.ch.people[c.q.id].name:''

/* ---------- Pedidos que chegam pelo celular ---------- */
const manha41=[8,9.5,11],tarde41=[14,16,17.5]
const falas41={
 0:[['Padre, minha mãe não consegue mais sair de casa e pediu a Comunhão. De manhã ela está mais disposta.',manha41,'À tarde ela costuma dormir, padre. Dá para ser de manhã?'],
 ['Salve Maria, padre! Meu avô está de cama e quer se confessar e comungar. Eu chego do serviço depois do almoço para abrir a porta.',tarde41,'De manhã não tem ninguém para abrir a porta. Pode ser depois do almoço?']],
 1:[['Padre, vários doentes do hospital pediram a Comunhão. As visitas são só das 14h às 16h.',[14,16],'O hospital só deixa entrar das 14h às 16h.'],
 ['Estou internada e gostaria muito de comungar, padre. Aqui recebem visita das 9h às 11h.',[9.5,11],'Nesse horário a enfermaria está fechada. Só das 9h às 11h.']],
 2:[['Padre, mudamos para a casa nova! O senhor vem dar a bênção? As crianças chegam da escola às 15h.',[16,17.5],'Antes das 15h as crianças estão na escola. Queremos todos juntos.'],
 ['Queremos a bênção da nossa casa, padre. A família toda só se reúne no sábado.',[8,9.5,11,14,16,17.5],'Nesse dia falta gente em casa. Só no sábado, padre.',[6]]],
 3:[['Padre, minha vida de oração está uma bagunça. Posso conversar com o senhor? Saio do serviço às 17h.',[17.5,19],'Nessa hora ainda estou no serviço, padre.'],
 ['Faz tempo que me afastei. Queria um conselho para recomeçar. Entro no trabalho às 9h.',[8],'Depois das 9h já estou trabalhando. Só bem cedo.']],
 4:[['Padre, as crianças da Primeira Comunhão trocam as orações todas! O senhor vem ajudar? A turma se reúne à tarde.',[14,16],'A turma só se reúne à tarde, padre.'],
 ['O senhor pode dar uma aula para as crianças do catecismo? É sempre no sábado de manhã.',manha41,'O catecismo é no sábado de manhã, padre.',[6]]],
 5:[['Queremos levar Nossa Senhora em procissão pela nossa rua! No fim da tarde o sol já está fraco.',[16,17.5],'Nessa hora o sol está muito forte para os mais velhos.'],
 ['Padre, a rua inteira quer uma procissão de Nossa Senhora. No domingo todo mundo pode.',[14,16,17.5],'Só no domingo à tarde, padre. Nos outros dias o povo trabalha.',[0]]]}
const sim41=['Combinado, padre! Deus lhe pague.','Perfeito. Vamos esperar o senhor.','Que alegria! Já vou avisar a família.','Está ótimo, padre. Até lá!']
function falaPed41(q,r){const l=falas41[q.tipo],f=l[Math.floor(r*l.length)];return {t:f[0],hs:f[1],nao:f[2],dias:f[3]||null}}
function novoPed41(q,r,d=s.day){const f=falaPed41(q,r),a=ag41(),p={id:a.n++,q:{id:q.id,tipo:q.tipo,kind:q.kind,reason:q.reason,amounts:q.amounts,ic:q.ic},d,ate:d+(f.dias?7:4),hs:f.hs,dias:f.dias,nao:f.nao,neg:0,log:[[0,f.t]],c:null};a.ped.push(p);return p}
const abertos41=()=>ag41().ped.filter(p=>p.c==null)
function renova41(){
 const a=ag41();if(a.dia===s.day||!s.ch.intro)return
 a.dia=s.day;s.ch.plan=null;const m=[]
 for(const c of a.c)if(c.d<s.day&&!c.feito&&!c.falta){
 c.falta=1
 if(c.k==='visita'){gainSpirit(s.ch.people[c.q.id],-4);const p=a.ped.find(p=>p.id===c.p);if(p){p.c=null;p.ate=s.day+4+(p.dias?3:0);p.neg=0;p.log.push([0,'Padre, esperei pelo senhor. Podemos marcar outro dia?'])}m.push(quem41(c).split(' ')[0]+' esperou pelo padre e pediu outro dia.')}
 else m.push(nomeC41(c)+' não aconteceu.')
 }
 for(const p of a.ped)if(p.c==null&&p.ate<s.day)gainSpirit(s.ch.people[p.q.id],-2)
 a.c=a.c.filter(c=>c.d>=s.day-10);a.ped=a.ped.filter(p=>p.c==null?p.ate>=s.day:a.c.some(c=>c.id===p.c&&!c.feito&&!c.falta))
 repete41()
 if(s.day>0&&(s.own||s.masses)){
 const usados=new Set([...a.ped.map(p=>p.q.id)]),tipos=new Set(a.ped.map(p=>p.q.tipo)),l=makePlan7().requests,n=Math.min(6-abertos41().length,nivel21()?3:2);let k=0
 for(const q of [...l].sort((x,y)=>tipos.has(x.tipo)-tipos.has(y.tipo))){if(k>=n)break;let id=q.id;while(usados.has(id)||id%9===4||q.tipo===0&&false)id=(id+1)%100;usados.add(id);novoPed41({...q,id,amounts:q.amounts.map(v=>Math.round(v*1.35))},daily7(410+q.tipo));k++}
 }
 if(m.length)a.recado=m;save()
}
// Compromissos de toda semana entram sozinhos nas duas semanas seguintes, onde houver espaço.
function repete41(){const a=ag41();for(const r of a.rep)for(let d=s.day;d<s.day+15;d++)if(d>(r.de??-1)&&d%7===r.w&&!a.c.some(c=>c.r===r.id&&c.d===d)&&cabe41(d,r.h))a.c.push({id:a.n++,d,hs:[r.h],k:r.k,as:r.as,r:r.id,ev:r.ev})}
function marca41(k,d,h,o={}){const a=ag41(),c={id:a.n++,d,hs:blocos41(d,h,o.n||1),k,...o};delete c.n;a.c.push(c);soma41('marcados');save();return c}
function desmarca41(c){const a=ag41();a.c=a.c.filter(q=>q!==c);const p=a.ped.find(p=>p.id===c.p);if(p)p.c=null;if(c.pago&&!c.feito)s.funds+=c.pago;if(c.r){const r=a.rep.find(r=>r.id===c.r);if(r)r.de=Math.max(r.de??-1,c.d)}save()}
// O fiel responde à proposta: aceita, ou explica por que não dá.
function propoe41(p,d,h){
 p.log.push([1,cap41(dia41(d,true))+', às '+hora21(h)+'?'])
 const tarde=d>p.ate,dia=p.dias&&!p.dias.includes(d%7),hora=!p.hs.includes(h)
 if((tarde||dia||hora)&&p.neg<3){p.neg++;p.log.push([0,tarde&&!dia?'Padre, até lá é muito tempo. Não tem um dia antes?':p.nao]);sound15('bad');save();return false}
 p.log.push([0,p.neg>2?'Vou dar um jeito, padre. Combinado!':sim41[(p.id+d)%4]]);const c=marca41('visita',d,h,{q:p.q,p:p.id});p.c=c.id;soma41('visitasMarcadas');gainSpirit(s.ch.people[p.q.id],2);sound15('good');save();return true
}

/* ---------- Escolha de dia e hora, usada na conversa e na agenda ---------- */
let pick41=null
function escolhe41(o){
 const a=pick41={dia:pick41?.dia??s.day,...o},n=o.n||1,dias=[...Array(o.dias||7)].map((_,i)=>s.day+(o.de||0)+i);if(!dias.includes(a.dia))a.dia=dias[0]
 const vagas=d=>horas41.filter(h=>cabe41(d,h,n)).length
 let h='<div class=dias41 data-keep=dias>'+dias.map(d=>{const v=vagas(d),f=feast(d)&&ready();return btn('<small>'+weekNames15[d%7]+'</small><b>'+date(d).getDate()+'</b><i>'+(v?f?icon('star'):'':'cheio')+'</i>',()=>{a.dia=d;sound15('tick');o.muda()},(d===a.dia?'on':'')+(v?'':' cheio'))}).join('')+'</div>'
 if(n>=7){const ok=cabe41(a.dia,8,7);return h+'<p class=lead41>'+cap41(dia41(a.dia,true))+'</p>'+(ok?btn(icon('calendar-check')+'Reservar o dia inteiro',()=>o.pega(a.dia,8),'gold'):'<p class=cheio41>'+icon('lock')+'Este dia já tem compromisso. Escolha outro dia.</p>')}
 const bons=o.bons&&ajuda28()>0?o.bons(a.dia):null
 h+='<p class=lead41>'+cap41(dia41(a.dia,true))+'</p><div class=horas41>'+horas41.map(t=>{const q=ocupa41(a.dia,t),p=passou41(a.dia,t),ok=cabe41(a.dia,t,n);return ok?btn('<time>'+hora21(t)+'</time><span>Livre</span>',()=>o.pega(a.dia,t),bons?.includes(t)?'bom':''):'<div class="'+(q?'tem':'')+'"><time>'+hora21(t)+'</time><span>'+(q?.missa?icon('church')+'Santa Missa':q?icon(iconeC41(q))+(q.k==='visita'?quem41(q).split(' ')[0]:nomeC41(q)):p?'Já passou':'Sem tempo seguido')+'</span></div>'}).join('')+'</div>'
 return h+(vagas(a.dia)?'':'<p class=cheio41>'+icon('calendar-x')+'Dia cheio. Tente outro dia.</p>')
}

/* ---------- Conversa do pedido ---------- */
let marca41aberta=false
function conversa41(id){
 const p=ag41().ped.find(p=>p.id===id);if(!p)return messages15()
 app15='msg';thread15='p'+id;const g=s.ch.people[p.q.id],c=p.c!=null&&ag41().c.find(c=>c.id===p.c),outros=abertos41().filter(q=>q!==p)
 let h='<div class=thread15><time>'+(p.d===s.day?'Hoje':cap41(dia41(p.d)))+' • '+CENAS39[p.q.tipo].nome+'</time>'+p.log.map(([eu,t])=>'<p class="'+(eu?'me':'')+'">'+t+(eu?icon('check-check'):'')+'</p>').join('')+(c?'<time class=ok41>'+icon('calendar-check')+'Na agenda: '+dia41(c.d)+' às '+hora21(c.hs[0])+'</time>':'')+'</div>'
 if(c)h+='<div class="reply15 fim41">'+(outros.length?btn(icon('message-circle')+'Próximo pedido ('+outros.length+')',()=>{marca41aberta=false;conversa41(outros[0].id)},'gold'):c.d===s.day?btn(icon('route')+'Ir às visitas de hoje',raiseMenu,'gold'):'')+btn(icon('calendar-days')+'Ver a agenda',()=>{planner();pickDay15(c.d)},'')+'</div>'
 else if(marca41aberta)h+='<div class=marca41><div class=row><b>Escolha o dia e a hora</b>'+btn(icon('x'),()=>{marca41aberta=false;conversa41(id)},'x')+'</div>'+escolhe41({muda:()=>conversa41(id),bons:d=>d<=p.ate&&(!p.dias||p.dias.includes(d%7))?p.hs:[],pega(d,t){if(propoe41(p,d,t))marca41aberta=false;hud();conversa41(id);fim41()}})+'</div>'
 else h+='<div class="reply15 fim41">'+btn(icon('calendar-plus')+'Agendar',()=>{marca41aberta=true;pick41=null;conversa41(id);fim41()},'gold agendar41')+btn('Não vou conseguir ir',()=>{gainSpirit(g,-3);ag41().ped=ag41().ped.filter(q=>q!==p);save();note(g.name.split(' ')[0]+' entendeu, mas ficou triste.');hud();messages15()},'')+'</div>'
 frame15(back15(g.name,()=>{marca41aberta=false;phone15('msg')},avatar15(g.name,'mini')),h,'chat')
}
const fim41=()=>requestAnimationFrame(()=>{const e=D.querySelector('.body15');if(e)e.scrollTop=e.scrollHeight})
const unread41=unread;unread=function(){if(!s.ch.intro)return 0;renova41();return unread41()+abertos41().length}
const chat41=chat15;chat15=function(){const m=/^p(\d+)$/.exec(thread15);return m?conversa41(+m[1]):chat41()}
// As linhas dos pedidos entram no alto da lista de mensagens.
const frame41=frame15;let lista41=false
const mens41=messages15;messages15=function(){renova41();lista41=true;try{mens41()}finally{lista41=false}}
frame15=function(bar,body,cls){
 if(lista41&&body.startsWith('<div class=clist15>')){lista41=false
 const a=ag41(),l=[...abertos41(),...a.ped.filter(p=>p.c!=null)].map(p=>{const g=s.ch.people[p.q.id],c=a.c.find(c=>c.id===p.c);return btn(avatar15(g.name)+'<span><b>'+g.name+'</b><small>'+p.log.at(-1)[1]+'</small></span><em>'+(c?icon('calendar-check')+dia41(c.d).split(',')[0]:'<i class=pede41>'+icon('calendar-plus')+'Agendar</i>')+'</em>',()=>{marca41aberta=false;conversa41(p.id)},c?'':'new')}).join('')
 body=body.replace('<div class=clist15>','<div class=clist15>'+l)}
 return frame41(bar,body,cls)
}

/* ---------- Sair para as visitas do dia ---------- */
const visitas41=()=>doDia41(s.day).filter(c=>c.k==='visita'&&!c.feito)
const energia41=8
function designPlan(){renova41();return {requests:doDia41(s.day).filter(c=>c.k==='visita').map(c=>({...c.q,pos:1,hora:c.hs[0]}))}}
raiseMenu=function(){
 renova41();if(visitas41().length)return passeio28()
 if(abertos41().length){note('Marque primeiro um pedido na agenda.');return phone15('msg')}
 note(s.day===0?'Domingo é dia de descanso das famílias. Os pedidos chegam amanhã.':'Nenhuma visita para hoje. Amanhã chegam novos pedidos.');planner()
}
route=function(){raiseMenu()}
const nivel39=()=>Math.min(8,Math.floor((s.ch.rotas||0)/2))
function passeio28(){
 const l=visitas41();if(cinema||!l.length)return
 const N=l.length,faces=l.map(c=>Elenco.retrato(Elenco.fiel(c.q.id))),ids=l.map(c=>c.q.id),feitas=[];let k=0
 const vai=()=>{
 if(k>=N)return volta41(feitas);if(!livre13()&&s.ch.energy<energia41){note('Falta energia para a próxima visita. Remarque ou descanse.');return feitas.length?volta41(feitas):hud()}
 const c=l[k];cena39({k,N,faces,ids,id:c.q.id,tipo:c.q.tipo,nv:nivel39()},r=>{if(!r){if(feitas.length)volta41(feitas);else hud();return}paga41(c,r);feitas.push(c);k++;vai()})}
 D.close();vai()
}
function paga41(c,r){
 const p=s.ch.people[c.q.id],got=c.q.amounts.map((v,i)=>visitValue14(v,i,1));got[1]+=[0,0,2,4][r.est];c.feito=1;c.est=r.est;c.got=got
 award(got[1],got[2],energia41,got[0]);gainSpirit(p,6+r.est);p.visits++;s.ch.returning=Math.min(25,s.ch.returning+(c.q.tipo===3?5:1)+(r.pulou?0:1));c.gente=visit14(1,[c.q.id]);s.ch.clock=Math.max(s.ch.clock||0,c.hs[0]+1)
 soma41('visitas');const t=cont41().tipo;t[c.q.tipo]=(t[c.q.tipo]||0)+1;const a=ag41();a.ped=a.ped.filter(q=>q.id!==c.p);if(!visitas41().length&&!today('rota')){s.done.push('rota');s.ch.rotas=(s.ch.rotas||0)+1}save()
}
function volta41(l){
 const got=[0,1,2].map(i=>l.reduce((n,c)=>n+c.got[i],0)),g=l.reduce((n,c)=>n+c.gente,0),est=Math.max(1,Math.round(l.reduce((n,c)=>n+c.est,0)/l.length-.17)),estr=n=>[1,2,3].map(i=>'<i class="'+(i<=n?'on':'')+'">'+icon('star')+'</i>').join('');sound15('win');done();light15()
 sheet15('v15-small','De volta das visitas','<div class=estrelas20>'+estr(est)+'</div><ul class=notas39>'+l.map(c=>'<li>'+Elenco.retrato(Elenco.fiel(c.q.id))+'<span><b>'+quem41(c).split(' ')[0]+'</b>'+nomeC41(c)+'</span><em>'+estr(c.est)+'</em></li>').join('')+'</ul>'+card(showPay(got),meta26()+'.')+card('+'+g+(g===1?' fiel':' fiéis')+' no apostolado','As famílias visitadas ganharam fervor.')+btn('Continuar',()=>D.close(),'gold'))
}

/* ---------- Festas, palestras e retiros com data marcada ---------- */
const extra41={'Palestra de doutrina':['palestra',1],'Almoço das famílias':['festa',2],Churrasco:['festa',2],'Festa junina':['festa',2],'Festa da padroeira':['festa',2],'Retiro de silêncio':['retiro',7],'Exercícios espirituais':['retiro',7],'Café com as famílias':['festa',1],'Jantar na casa do padre':['festa',1]}
const compras41={'Palestra de doutrina':'Imprimir as folhas','Almoço das famílias':'Comprar arroz, feijão e frango',Churrasco:'Comprar a carne e o carvão','Festa junina':'Comprar milho, canjica e lenha','Festa da padroeira':'Encomendar as flores do andor','Retiro de silêncio':'Preparar os quartos e a comida','Exercícios espirituais':'Preparar os quartos e a comida','Café com as famílias':'Comprar café e fazer o bolo','Jantar na casa do padre':'Comprar os legumes da sopa'}
const maior41=t=>Math.max(-1,...s.items.filter(a=>a.type===t).map(nivel22))
function trancaEv41(nome){const p=program11.find(p=>p[2]===nome);if(p[0]==='capela')return fase20()?'':'Precisa da capela pronta';return livre13()||maior41(p[0])>=p[1]?'':'Precisa de: '+defs[p[0]][0]+(p[1]?' no nível '+(p[1]+1)+' ('+evolution11[p[0]][0][p[1]]+')':'')}
const dataDe41=(d,ev)=>datas41(date(d).getFullYear()).find(q=>q.d===d&&q.ev===ev)
function conta41(c){
 const [t,,nome,cost,pay,en]=program11.find(p=>p[2]===c.ev),l=t==='capela'?2:livre13()?2:maior41(t),esp=!!dataDe41(c.d,nome),dias=c.div==null?0:Math.max(0,c.d-c.div)
 const base=Math.min(s.flock,t==='casa'?Math.max(1,l)*5:t==='retiro'?Math.max(1,l)*14:t==='capela'?40:[30,65,115][Math.max(0,l)],Math.round(18+mean()*.29+l*11+(maior41('parque')+maior41('estacionamento')+2)*3))
 const f=.55+(c.arr?.12:0)+(c.div==null?0:.13+Math.min(.3,dias*.05))+(esp?.25:0),n=Math.max(3,Math.min(s.flock,Math.round(base*f)));return {n,cost,en,pay,esp,t,entra:Math.round(n*pay),pts:Math.ceil(n/(t==='retiro'?1.5:3)),novos:Math.ceil(n/22)}
}
const passosEv41=c=>{const k=conta41(c),a=Math.round(k.cost*.75),b=k.cost-a;return [
 ['com','shopping-basket',compras41[c.ev],cash(a),c.com,()=>{if(!canPay(a))return note('Faltam '+cash(a-s.funds)+'.');spend(a);c.com=1;c.pago=(c.pago||0)+(livre13()?0:a);sound15('place')}],
 ['div','megaphone','Divulgar aos fiéis','Quanto antes, mais gente vem',c.div!=null,()=>{c.div=s.day;soma41('divulgados');sound15('good');note('Aviso enviado no grupo dos fiéis.')}],
 ['arr','armchair','Arrumar o lugar',cash(b)+' • +12% de gente',c.arr,()=>{if(!canPay(b))return note('Faltam '+cash(b-s.funds)+'.');spend(b);c.arr=1;c.pago=(c.pago||0)+(livre13()?0:b);sound15('place')}]]}
function preparo41(c){return '<ol class=prep41>'+passosEv41(c).map(([k,ic,n,d,ok,f])=>'<li class="'+(ok?'ok':'')+'">'+icon(ok?'check':ic)+'<span><b>'+n+'</b><small>'+(ok?'Feito':d)+'</small></span>'+(ok||c.feito?'':btn('Fazer',()=>{f();save();hud();detalhe41(c)},k==='arr'?'':'gold'))+'</li>').join('')+'</ol>'}
function realiza41(c){
 const k=conta41(c);if(!c.com)return detalhe41(c)
 if(!livre13()&&s.ch.energy<k.en)return note('Falta energia. São precisos '+k.en+'.')
 c.feito=1;award(k.en,k.pts,k.en,k.entra);voltar26(k.novos,[],true);s.done.push('encontro');for(const p of s.ch.people.slice(0,k.n))gainSpirit(p,2);s.ch.lastEvent={day:s.day,name:c.ev,n:k.n,proceeds:k.entra};s.ch.clock=Math.max(s.ch.clock||0,c.hs.at(-1)+1);soma41('eventos');const e=cont41().ev;e[c.ev]=(e[c.ev]||0)+1;if(k.esp)soma41('datas');if(c.div!=null&&c.d-c.div>=3)soma41('divulgadosCedo')
 const nome=nomeC41(c);done();encena23({...CENAS23[c.ev],titulo:nome},papos=>{if(papos){award(0,papos*2);done()}sound15('win');modal(nome,card(k.n+' participantes',(k.entra?'Entraram '+cash(k.entra)+' e ':'')+k.novos+(k.novos===1?' novo fiel chegou':' novos fiéis chegaram')+' ao apostolado.'+(papos?'<br>'+papos+(papos===1?' conversa':' conversas')+' durante o encontro: +'+papos*2+' pontos.':''))+(c.div==null?card('Da próxima vez, divulgue antes','Com o aviso uns dias antes, vem bem mais gente.'):'')+btn('Concluir',()=>D.close(),'gold'))})
}
const conclui41=k=>{const c=doDia41(s.day).find(c=>c.k===k&&!c.feito);if(c){c.feito=1;s.ch.clock=Math.max(s.ch.clock||0,c.hs[0]+1);soma41('marcadosFeitos')}save()}
function faz41(c){
 if(c.d!==s.day)return detalhe41(c)
 if(c.k==='visita')return passeio28()
 if(c.k==='aula'){const m=media14();if(m.draft){note('Publique primeiro o vídeo pronto.');return phone15('rede')}m.as=c.as||0;net15='novo';return phone15('rede')}
 if(c.k==='coro')return ensaio20()
 return realiza41(c)
}
function detalhe41(c){
 const hoje=c.d===s.day,ev=!!c.ev,k=ev&&conta41(c),dias=c.d-s.day
 sheet15('v15-small v41',nomeC41(c),'<div class=quando41>'+icon(iconeC41(c))+'<span><b>'+cap41(dia41(c.d,true))+'</b><small>'+(c.hs.length>3?'O dia inteiro fica reservado':'Às '+hora21(c.hs[0])+(c.hs.length>1?', por '+c.hs.length+' horários':''))+(c.r?' • toda semana':'')+'</small></span></div>'+
 (c.k==='visita'?'<div class=who15>'+Elenco.retrato(Elenco.fiel(c.q.id),'big')+'<div><b>'+quem41(c)+'</b><small>'+c.q.reason+'</small></div></div>':'')+
 (ev?preparo41(c)+'<div class=facts15><span><b>'+k.n+'</b>pessoas</span><span><b>'+(k.entra?cash(k.entra):'grátis')+'</b>entrada</span><span><b>+'+xp27(k.pts)+'</b>pontos</span></div>'+(k.esp?card('Data especial','Neste dia vem muito mais gente.'):''):'')+
 (c.feito?card('Já aconteceu','Este compromisso foi cumprido.'):hoje?btn(icon('play')+(ev&&!c.com?'Falta: '+compras41[c.ev].toLowerCase():'Começar agora'),()=>ev&&!c.com?note('Faça primeiro o passo 1.'):faz41(c),ev&&!c.com?'off15':'gold'):'<p class=lead41>'+icon('lock')+(dias===1?'Amanhã':'Daqui a '+dias+' dias')+' estes horários ficam travados para este compromisso.</p>')+
 (c.feito?'':btn(icon('calendar-x')+'Desmarcar',()=>{desmarca41(c);note('Compromisso desmarcado.');hud();calSelected=c.d;calendarPage()},''))+btn('Voltar à agenda',()=>{calSelected=c.d;weekStart15=c.d-c.d%7;calendarPage()},''))
}

/* ---------- Novo compromisso ---------- */
function trancaK41(k){
 if(k==='aula')return livre13()||media14().active&&!falta43('aula')?'':media14().active?falta43('aula'):story14().invited?'Aceite a ajuda de Miguel no perfil do celular':'Celebre a primeira Missa na casinha reformada. Miguel vai oferecer ajuda'
 if(k==='palestra')return trancaEv41('Palestra de doutrina')
 if(k==='coro')return coro20()?'':mestraVem20()?'Contrate a professora Cecília, no celular':'Chega com a capela pronta e mais fiéis'
 const l=program11.filter(p=>extra41[p[2]][0]===k);return l.some(p=>!trancaEv41(p[2]))?'':trancaEv41(l[0][2])
}
let novoC41=null
function compromisso41(o={}){
 const n=novoC41={...(o.k||o.d!=null?{}:novoC41||{}),...o},volta=btn('Voltar à agenda',()=>{novoC41=null;calendarPage()},''),titulo=t=>sheet15('v15-small v41','Marcar compromisso',t)
 const linha=(ic,nome,desc,lock,f)=>btn(icon(lock?'lock':ic)+'<span><b>'+nome+'</b><small>'+(lock||desc)+'</small></span>'+icon('chevron-right'),()=>lock?note(lock+'.'):f(),'linha41'+(lock?' lock':''))
 if(!n.k)return titulo('<p class=lead41>O que o padre vai fazer?</p>'+[['aula','Escolha o assunto e publique depois'],['palestra','Uma hora com os fiéis na capela'],['coro','A professora ensina o canto'],['festa','Almoço, churrasco, festa junina…'],['retiro','Reserva o dia inteiro']].map(([k,d])=>linha(tipos41[k][1],tipos41[k][0],d,trancaK41(k),()=>compromisso41({...n,k,ev:k==='palestra'?'Palestra de doutrina':undefined}))).join('')+volta)
 if(n.k==='aula'&&n.as==null)return titulo('<p class=lead41>Sobre qual assunto?</p>'+assuntos41.map((a,i)=>linha('book-open',a,(cont41().as[i]||0)+' '+((cont41().as[i]||0)===1?'aula publicada':'aulas publicadas'),'',()=>compromisso41({...n,as:i}))).join('')+volta)
 if(['festa','retiro'].includes(n.k)&&!n.ev)return titulo('<p class=lead41>Qual '+(n.k==='festa'?'festa':'retiro')+'?</p>'+program11.filter(p=>extra41[p[2]][0]===n.k).map(p=>linha(tipos41[n.k][1],p[2],'Custo '+cash(p[3])+(p[4]?' • cada pessoa ajuda com '+cash(p[4]):''),trancaEv41(p[2]),()=>compromisso41({...n,ev:p[2]}))).join('')+volta)
 const N=n.ev?extra41[n.ev][1]:1,rep=['aula','palestra','coro'].includes(n.k)
 if(n.d!=null&&pick41?.novo!==n.k+n.ev){pick41={dia:n.d,novo:n.k+n.ev}}
 titulo('<div class=quando41>'+icon(tipos41[n.k][1])+'<span><b>'+(n.titulo||n.ev||(n.k==='aula'?'Aula: '+assuntos41[n.as]:tipos41[n.k][0]))+'</b><small>'+(N>=7?'Reserva o dia inteiro':N>1?'Ocupa '+N+' horários seguidos':'Ocupa um horário')+'</small></span></div>'+
 (rep?'<label class=rep41><input type=checkbox '+(n.rep?'checked':'')+' onchange="novoC41.rep=this.checked">Repetir toda semana neste dia</label>':'')+
 escolhe41({n:N,dias:n.data!=null?1:21,de:n.data!=null?n.data-s.day:0,novo:n.k+n.ev,muda:()=>compromisso41(n),pega(d,h){
 let r;const a=ag41();if(n.rep){r={id:a.n++,k:n.k,as:n.as,ev:n.ev,w:d%7,h,de:d};a.rep.push(r);soma41('semanais')}
 const c=marca41(n.k,d,h,{n:N,...(n.as!=null?{as:n.as}:{}),...(n.ev?{ev:n.ev}:{}),...(n.titulo?{titulo:n.titulo}:{}),...(r?{r:r.id}:{})});if(r)repete41();const k=cont41();k['m_'+n.k]=(k['m_'+n.k]||0)+1;novoC41=null;pick41=null;save();hud();sound15('good');note('Marcado para '+dia41(d)+'.');if(c.ev)detalhe41(c);else{calSelected=d;weekStart15=d-d%7;agendaTab15='semana';calendarPage()}}})+volta)
}
events11=function(){compromisso41({k:'festa'})}

/* ---------- Agenda: semana, mês e ano ---------- */
const linhas41=()=>[7,...horas41]
calendarPage=function(){
 renova41();const tabs='<div class=seg15>'+[['semana','Semana'],['mes','Mês'],['ano','Ano']].map(([k,n])=>btn(n,()=>{agendaTab15=k;calDate=calSelected;weekStart15=calSelected-calSelected%7;calendarPage()},agendaTab15===k?'on':'')).join('')+'</div>',r=ag41().recado
 sheet15('v15-agenda v41','Agenda do padre',tabs+(r?'<div class=recado41>'+r.map(t=>'<p>'+icon('circle-alert')+t+'</p>').join('')+btn('Entendi',()=>{delete ag41().recado;save();calendarPage()},'')+'</div>':'')+(agendaTab15==='ano'?ano41():(agendaTab15==='semana'?weekGrid15():monthGrid15())+dayPanel15(calSelected)))
}
weekGrid15=function(){
 const a=date(weekStart15),b=date(weekStart15+6),mon=v=>v.toLocaleDateString('pt-BR',{month:'long'}),label=a.getDate()+(mon(a)===mon(b)?'':' de '+mon(a))+' a '+b.getDate()+' de '+mon(b),dias=[...Array(7)].map((_,i)=>weekStart15+i)
 let h='<div class=nav15>'+(weekStart15>0?btn(icon('chevron-left'),()=>{calSelected=Math.max(0,weekStart15-7);weekStart15-=7;calendarPage()},'ghost15'):'<span></span>')+'<b>'+label+'</b>'+btn(icon('chevron-right'),()=>{weekStart15+=7;calSelected=weekStart15;calendarPage()},'ghost15')+'</div><div class=week15><i></i>'
 for(const d of dias)h+=btn('<small>'+weekNames15[d%7]+'</small><b>'+date(d).getDate()+'</b>',()=>pickDay15(d),'head15'+(d===s.day?' now':'')+(d===calSelected?' sel':'')+(d<s.day?' past':'')+(isSunday15(d)||feast(d)?' fest':''))
 for(const t of linhas41()){
 h+='<em>'+hora21(t)+'</em>'
 for(const d of dias){
 const rec=s.ch.journal[d],m=rec&&rec.hour!=null?clock15[rec.hour]:eventAt15(d)?clock15[massAt15(d).h]:null,aqui=m===t,c=ag41().c.find(c=>c.d===d&&c.hs.includes(t))
 h+=btn(aqui?'<span class="chip15 mass '+(rec?'done':massAt15(d).m)+'">'+icon(rec?'check':massAt15(d).m==='sim'?'fast-forward':'church')+'</span>':c?'<span class="chip15 c41 '+c.k+(c.feito?' feito':c.falta?' falta':'')+'">'+icon(c.feito?'check':iconeC41(c))+'</span>':'',()=>{calSelected=d;if(c)return detalhe41(c);calendarPage()},'cell15'+(d===calSelected?' sel':'')+(d<s.day?' past':''))
 }}
 return h+'</div>'
}
const mes41=monthGrid15;monthGrid15=function(){const h=mes41();return h.replace(/<\/div><div class=legend15>/,'</div><div class=legend15><span><u class=pt41></u>Compromisso</span>')}
const tem41=d=>ag41().c.some(c=>c.d===d&&!c.falta)
dayPanel15=function(d){
 const rec=s.ch.journal[d],mass=eventAt(d),now=d===s.day,{h,m}=massAt15(d),mh=rec&&rec.hour!=null?clock15[rec.hour]:mass?clock15[h]:null
 let x='<section class="panel15 dia41"><div class=row><div><small>'+(now?'Hoje':d<s.day?'Dia encerrado':'Em '+(d-s.day)+(d-s.day===1?' dia':' dias'))+'</small><h3>'+cap41(date(d).toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long'}))+'</h3></div>'+(feast(d)&&ready()?'<span class=badge15>'+icon('star')+feast(d)+'</span>':'')+'</div>'
 const esp=datas41(date(d).getFullYear()).find(q=>q.d===d);if(esp&&d>=s.day&&ready()&&!tem41Ev(esp))x+='<p class=warn15>'+icon('calendar-heart')+esp.nome+' • '+btn('Preparar',()=>marcaData41(esp),'')+'</p>'
 x+='<div class=linha41s>'+[...new Set([...(mh!=null?[mh]:[]),...horas41])].sort((a,b)=>a-b).map(t=>{
 if(t===mh)return '<div class="bl41 missa"><time>'+hora21(t)+'</time><span>'+icon(rec?'check':'church')+'<b>'+(rec?rec.title.split(' • ')[0]:mass==='Missa do dia'?'Santa Missa':mass)+'</b>'+(rec?'<small>'+rec.n+' presentes • '+cash(rec.donation)+'</small>':'<small>Cerca de '+turnout(d)+' fiéis</small>')+'</span></div>'
 const c=ag41().c.find(c=>c.d===d&&c.hs.includes(t));if(c)return c.hs[0]!==t?'':btn('<time>'+hora21(t)+'</time><span>'+icon(c.feito?'check':iconeC41(c))+'<b>'+nomeC41(c)+'</b><small>'+(c.feito?'Cumprido':c.falta?'Não aconteceu':c.k==='visita'?quem41(c):c.hs.length>3?'O dia inteiro':c.ev&&!c.com?'Falta preparar':'Tudo certo')+'</small></span>'+(now&&!c.feito?icon('play'):icon('chevron-right')),()=>detalhe41(c),'bl41 tem '+c.k+(c.feito?' feito':''))
 if(!livre41(d,t))return d<s.day||passou41(d,t)?'':'';return btn('<time>'+hora21(t)+'</time><span>Livre</span>'+icon('plus'),()=>{novoC41=null;pick41=null;compromisso41({d,h:t})},'bl41 livre')}).join('')+'</div>'
 if(!rec&&mass&&d>=s.day)x+='<details class=missa41><summary>'+icon('church')+'Horário e forma da Missa</summary><div class=pick15><span>Horário</span><div>'+hours15.map((t,i)=>btn(t,()=>{setMass15(d,{h:i});calendarPage()},i===h?'on':'')).join('')+'</div></div><div class=pick15><span>Como</span><div>'+[['play','Celebrar'],['sim','Resumir']].map(([k,n])=>btn(icon(k==='sim'?'fast-forward':'church')+n,()=>{setMass15(d,{m:k});calendarPage()},m===k?'on':'')).join('')+'</div></div>'+btn(icon('refresh-cw')+(isSunday15(d)||feast(d)?'Usar em todos os domingos':'Usar em todos os dias de semana'),()=>{repeatMass15(d);calendarPage()},'ghost15 wide15')+'</details>'
 if(due14(d))x+='<p class=warn15>'+icon('coins')+'Parcela da chácara • '+cash(semanal14())+'</p>'
 x+='<div class=acts15>'
 if(d>=s.day)x+=btn(icon('calendar-plus')+'Marcar compromisso',()=>{novoC41=null;pick41=null;compromisso41({d})},now&&required()?'':'gold')
 if(now){if(required())x+=btn(icon('church')+'Celebrar agora',services,'gold');if(abertos41().length)x+=btn(icon('message-circle')+'Responder pedidos ('+abertos41().length+')',()=>phone15('msg'),'');x+=btn(icon('sunset')+'Avançar o dia',nextDay,'')}
 else if(d>s.day)x+=btn(icon('fast-forward')+'Avançar até este dia',()=>skipTo(d),'')
 if(!now)x+=btn('Voltar para hoje',planner,'')
 return x+'</div></section>'
}
const muda41=setMass15;setMass15=function(d,ch){
 if(ch.h!=null&&ch.h!==massAt15(d).h){const t=clock15[ch.h],c=ag41().c.find(c=>c.d===d&&!c.falta&&c.hs.some(h=>Math.abs(h-t)<1));if(c&&c.hs.length<4)return note('Às '+hora21(t)+' o padre já tem: '+nomeC41(c)+'.')}
 return muda41(d,ch)
}

/* Datas especiais do ano */
function pascoa41(y){const a=y%19,b=Math.floor(y/100),c=y%100,d=b>>2,e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=c>>2,k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),n=h+l-7*m+114;return [Math.floor(n/31)-1,n%31+1]}
const indice41=(y,m,d)=>Math.round((new Date(y,m,d,12)-date(0))/86400000)
const datasCache41={}
function datas41(y){
 if(datasCache41[y])return datasCache41[y]
 const dom=(m,n)=>{const d=new Date(y,m,1,12).getDay();return 1+(7-d)%7+(n-1)*7},p=indice41(y,...pascoa41(y))
 return datasCache41[y]=[['quaresma','Retiro da Quaresma','Retiro de silêncio',p-8],['pascoa','Almoço de Páscoa','Almoço das famílias',p],['maes','Almoço do Dia das Mães','Almoço das famílias',indice41(y,4,dom(4,2))],['joao','Festa junina de São João','Festa junina',indice41(y,5,24)],['pais','Churrasco do Dia dos Pais','Churrasco',indice41(y,7,dom(7,2))],['aparecida','Almoço de Nossa Senhora Aparecida','Almoço das famílias',indice41(y,9,12)],['advento','Exercícios do Advento','Exercícios espirituais',indice41(y,11,dom(11,1)-1||5)],['luzia','Festa de Santa Luzia','Festa da padroeira',indice41(y,11,13)],['natal','Ceia de Natal','Jantar na casa do padre',indice41(y,11,24)]].map(([k,nome,ev,d])=>({k:k+y,nome,ev,d}))
}
const proximas41=(n=400)=>[...datas41(date().getFullYear()),...datas41(date().getFullYear()+1)].filter(q=>q.d>=s.day&&q.d<=s.day+n)
const tem41Ev=q=>ag41().c.find(c=>c.d===q.d&&c.ev===q.ev&&!c.falta)
function marcaData41(q){const t=trancaEv41(q.ev);if(t)return note(t+'.');const c=tem41Ev(q);if(c)return detalhe41(c);novoC41=null;pick41={dia:q.d};compromisso41({k:extra41[q.ev][0],ev:q.ev,titulo:q.nome,data:q.d})}
function ano41(){
 const y=date(calSelected).getFullYear(),hoje=date(),meses=[...Array(12)].map((_,m)=>{const a=Math.max(0,indice41(y,m,1)),b=indice41(y,m+1,0);if(b<0)return '';const l=[...datas41(y).filter(q=>q.d>=a&&q.d<=b&&q.d>=0).map(q=>({d:q.d,n:q.nome,q,c:tem41Ev(q)})),...ag41().c.filter(c=>c.d>=a&&c.d<=b&&c.ev&&!c.falta&&!datas41(y).some(q=>q.d===c.d&&q.ev===c.ev)).map(c=>({d:c.d,n:nomeC41(c),c}))].sort((u,v)=>u.d-v.d)
 return '<section class="mes41'+(y===hoje.getFullYear()&&m===hoje.getMonth()?' on':'')+'"><h3>'+cap41(new Date(y,m,1).toLocaleDateString('pt-BR',{month:'long'}))+'</h3>'+(l.map(o=>btn('<b>'+date(o.d).getDate()+'</b><span>'+o.n+'</span>'+icon(o.c?o.c.feito?'check':'calendar-check':o.d<s.day?'minus':'plus'),()=>{if(o.c)return detalhe41(o.c);if(o.d<s.day)return note('Esta data já passou.');marcaData41(o.q)},(o.c?'tem':'')+(o.d<s.day?' foi':''))).join('')||'<small>Sem festa marcada</small>')+'</section>'}).join('')
 return '<div class=nav15>'+(y>date(0).getFullYear()?btn(icon('chevron-left'),()=>{calSelected=indice41(y-1,11,31);calendarPage()},'ghost15'):'<span></span>')+'<b>'+y+'</b>'+btn(icon('chevron-right'),()=>{calSelected=indice41(y+1,0,1);calendarPage()},'ghost15')+'</div><p class=lead41>Toque numa data para marcar a festa ou o retiro. No dia, os horários ficam reservados.</p><div class=ano41>'+meses+'</div>'+btn(icon('calendar-plus')+'Marcar retiro ou festa em outro dia',()=>{novoC41=null;pick41=null;compromisso41({})},'gold')
}

/* ---------- Passar o dia ---------- */
skipTo=function(d){
 renova41();const prox=ag41().c.filter(c=>c.d>s.day&&c.d<d&&!c.feito).sort((a,b)=>a.d-b.d)[0];if(prox){d=prox.d;note('Parada em '+dia41(d)+': '+nomeC41(prox)+'.')}
 let count=0;const n=d-s.day,left=[],falta=doDia41(s.day).filter(c=>!c.feito);for(let i=s.day;i<d;i++)if(eventAt(i)&&!s.ch.journal[i])count++
 for(const c of falta)left.push([iconeC41(c),nomeC41(c)+(c.k==='visita'?' de '+quem41(c).split(' ')[0]:'')+' ficou por fazer'])
 if(count)left.push(['church',count===1?'1 Missa será resumida':count+' Missas serão resumidas'])
 const a=abertos41().length;if(a)left.push(['calendar-plus',a===1?'1 pedido espera uma data':a+' pedidos esperam uma data'])
 const u=unread()-a;if(u>0)left.push(['message-circle',u===1?'1 conversa sem resposta':u+' conversas sem resposta'])
 if(!left.length&&n===1)return roll(1)
 sheet15('v15-small',n===1?'Encerrar o dia?':'Avançar '+n+' dias?','<div class=list15>'+left.map(([i,t])=>'<span>'+icon(i)+t+'</span>').join('')+'</div>'+btn(icon('sunset')+(n===1?'Avançar para amanhã':'Avançar até '+fmt(d)),()=>roll(n),falta.length?'':'gold')+(falta.length?btn(icon('play')+'Fazer agora: '+nomeC41(falta[0]),()=>faz41(falta[0]),'gold'):'')+(required()?btn(icon('church')+'Celebrar a Missa antes',services,''):'')+btn('Continuar o dia',()=>D.close(),''))
}
