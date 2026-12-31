// Agenda da capela: horários das Missas, visitas e passagem dos dias.
const acolytes15=[5,16,23,40,8,34],nivelAcolito17=k=>1+(k>>1)
const hours15=['07h','09h30','11h','16h','19h'],clock15=[7,9.5,11,16,19],slotOf15=[-1,0,1,3,4],visitClock15=[9.5,11,14,16,19,20.5]
// À noite, com as tarefas do dia feitas, vem mais gente. Ao meio-dia, quase ninguém consegue sair.
const crowd15={wd:[.85,.7,.38,.65,1.3],sun:[.86,1,.5,.72,1.18]}
let bells15=0
const women15=new Set([1,3,6,7,10,12,14,17,19,20,22]),woman15=i=>women15.has(i%25)
const isSunday15=d=>d%7===0
function init15(){
 let c=s.ch
 c.routine??={wd:{h:0,m:'play'},sun:{h:1,m:'play'}}
 c.sched??={};c.clock??=7.6;c.inbox??={}
 setup8()
}
function setup8(){
 s.form??=0;s.bill??=[0,0,0,0];s.months??=[];s.design??={};s.extras??={}
 // Só homens servem ao altar. A regra também corrige partidas antigas.
 s.ch.people.forEach((p,i)=>{let k=acolytes15.indexOf(i);p.server=k>=0&&unlocked(nivelAcolito17(k))})
 // Quem já tinha a capela de pé continua com o coro que tinha.
 if(s.v20==null){s.v20=1;if(ready()&&!story14().house)s.ch.coro??={ensaios:3,dia:-1}}
 s.ch.crew=(s.ch.crew||[]).filter(i=>s.ch.people[i]?.server)
 if(!permitted(s.form))s.form=0
}
function massAt15(d=s.day){
 let c=s.ch,base=c.routine?.[isSunday15(d)||feast(d)?'sun':'wd']||{h:isSunday15(d)?1:0,m:'play'}
 return {...base,...(c.sched?.[d]||{})}
}
function setMass15(d,change){
 let c=s.ch,old=massAt15(d),next={...old,...change}
 if(d<s.day||d===s.day&&today('missa'))return note('Esta Missa já foi celebrada.')
 if(d===s.day&&next.h!==old.h){
 if(today('rota')){if(c.plan?.requests.some(r=>r.pos&&Math.abs(r.hora-clock15[next.h])<1))return note('Você já fez uma visita nesse horário.')}
 else if(c.plan?.requests.some(r=>r.pos))note('O horário da Missa mudou. Combine de novo as visitas de hoje.')
 }
 c.sched[d]=next;save()
}
// Horário de visitas ocupado pela Missa do dia.
const massSlot15=(d=s.day)=>eventAt15(d)?slotOf15[massAt15(d).h]:-1
const eventAt15=d=>d<s.day?s.ch.journal[d]&&'x':eventAt(d)
function repeatMass15(d){
 let c=s.ch,sun=isSunday15(d)||!!feast(d),{h,m}=massAt15(d)
 c.routine[sun?'sun':'wd']={h,m}
 for(let k of Object.keys(c.sched))if(+k>s.day&&(isSunday15(+k)||!!feast(+k))===sun)delete c.sched[k]
 save();note(sun?'Horário repetido em todos os domingos e festas.':'Horário repetido em todos os dias de semana.')
}
function turnout(d=s.day){
 if(d===0&&!s.masses)return Math.min(8,s.flock)
 let sun=isSunday15(d),fest=ready()&&!!feast(d),p=mean(),r=d===s.day?s.ch.returning||0:0
 let percent=fest?Math.min(100,62+p*.34+r):sun?Math.min(92,(ready()?28:26)+p*.2+r):Math.min(30,4+p*.1+r*.5)
 percent=(percent+melhorias26()*(sun||fest?2:1))*crowd15[sun||fest?'sun':'wd'][massAt15(d).h]
 const estimativa=Math.round(s.flock*(percent+rank14('mentor')*5)/100)+rite().extra
 // As primeiras famílias formam o núcleo que acompanha o padre aos domingos.
 return Math.min(s.flock,Math.max(rite().servers+1,sun||fest?Math.round((8+s.ch.rep)*crowd15.sun[massAt15(d).h]):0,estimativa))
}

// Folha com classe própria. Mantém a rolagem quando a mesma tela é redesenhada.
function sheet15(cls,title,html){
 let same=D.open&&D.dataset.sheet===cls+title,top=same?D.scrollTop:0,inner=same?[...D.querySelectorAll('[data-keep]')].map(e=>[e.dataset.keep,e.scrollTop,e.scrollLeft]):[]
 modal(title,html);D.classList.add('v15',...cls.split(' '),...(same?[]:['v15fresh']));D.dataset.sheet=cls+title;D.scrollTop=top
 for(let [k,a,b] of inner){let el=D.querySelector('[data-keep="'+k+'"]');if(el){el.scrollTop=a;el.scrollLeft=b}}
}
const weekNames15=['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'],hourRows15=['07h','09h30','11h','14h','16h','19h']
let agendaTab15='semana',weekStart15=0,placing15=false
function planner(){let d=s.day;calDate=calSelected=d;weekStart15=d-d%7;placing15=false;agendaTab15='semana';calendarPage()}
function calendarPage(){
 let tabs='<div class=seg15>'+[['semana','Semana'],['mes','Mês']].map(([k,n])=>btn(n,()=>{agendaTab15=k;calDate=calSelected;weekStart15=calSelected-calSelected%7;calendarPage()},agendaTab15===k?'on':'')).join('')+'</div>'
 sheet15('v15-agenda','Agenda',tabs+(agendaTab15==='semana'?weekGrid15():monthGrid15())+dayPanel15(calSelected))
}
const pickDay15=d=>{calSelected=d;weekStart15=d-d%7;calendarPage()}
function weekGrid15(){
 let a=date(weekStart15),b=date(weekStart15+6),mon=v=>v.toLocaleDateString('pt-BR',{month:'long'})
 let label=a.getDate()+(mon(a)===mon(b)?'':' de '+mon(a))+' a '+b.getDate()+' de '+mon(b)
 let html='<div class=nav15>'+(weekStart15>0?btn(icon('chevron-left'),()=>{calSelected=Math.max(0,weekStart15-7);weekStart15-=7;calendarPage()},'ghost15'):'<span></span>')+'<b>'+label+'</b>'+btn(icon('chevron-right'),()=>{weekStart15+=7;calSelected=weekStart15;calendarPage()},'ghost15')+'</div><div class=week15><i></i>'
 let days=Array.from({length:7},(_,i)=>weekStart15+i)
 for(let d of days)html+=btn('<small>'+weekNames15[d%7]+'</small><b>'+date(d).getDate()+'</b>',()=>pickDay15(d),'head15'+(d===s.day?' now':'')+(d===calSelected?' sel':'')+(d<s.day?' past':'')+(isSunday15(d)||feast(d)?' fest':''))
 hourRows15.forEach((hour,row)=>{
 html+='<em>'+hour+'</em>'
 for(let d of days){
 let k=hours15.indexOf(hour),slot=slots7.indexOf(hour),mass=eventAt15(d),rec=s.ch.journal[d],at=rec&&rec.hour!=null?rec.hour:massAt15(d).h
 let here=!!mass&&k>=0&&at===k,visit=null,future=d>s.day,cls='cell15'+(d===calSelected?' sel':'')+(d<s.day?' past':'')
 if(d>0&&slot>=0&&d===s.day)visit=designPlan().requests.find(r=>r.slot===slot&&pay7(r)>0)
 let open=mass&&!rec&&d>=s.day&&k>=0&&!here
 let inner=here?'<span class="chip15 mass '+(rec?'done':massAt15(d).m)+'">'+icon(rec?'check':massAt15(d).m==='sim'?'fast-forward':'church')+'</span>':''
 if(visit)inner+='<span class="chip15 visit'+(here?' clash':'')+'">'+icon(visit.ic)+'</span>'
 if(!inner&&placing15&&d===calSelected&&open)inner='<span class="chip15 free">+</span>'
 html+=btn(inner,()=>{calSelected=d;if(placing15&&open){setMass15(d,{h:k});placing15=false}calendarPage()},cls)
 }
 })
 return html+'</div><div class=legend15><span>'+icon('church')+'Missa</span><span>'+icon('fast-forward')+'Resumida</span><span class=v>'+icon('house')+'Visita com hora marcada</span></div>'
}
function monthGrid15(){
 let dt=date(calDate),year=dt.getFullYear(),month=dt.getMonth(),first=new Date(year,month,1,12),base=Math.round((first-date(0))/86400000),len=new Date(year,month+1,0).getDate()
 let move=x=>{let to=new Date(year,month+x,1,12);calDate=calSelected=Math.max(0,Math.round((to-date(0))/86400000));calendarPage()}
 let html='<div class=nav15>'+btn(icon('chevron-left'),()=>move(-1),'ghost15')+'<b>'+dt.toLocaleDateString('pt-BR',{month:'long',year:'numeric'})+'</b>'+btn(icon('chevron-right'),()=>move(1),'ghost15')+'</div><div class=month15>'+weekNames15.map(n=>'<small>'+n[0]+'</small>').join('')+'<i></i>'.repeat(first.getDay())
 for(let i=0;i<len;i++){
 let d=base+i
 if(d<0){html+='<i>'+(i+1)+'</i>';continue}
 let rec=s.ch.journal[d],ev=eventAt(d),f=ready()&&feast(d)
 html+=btn('<b>'+(i+1)+'</b><span>'+(rec?icon('check'):f?icon('star'):ev==='Domingo'?icon('church'):ev?'<u></u>':'')+(due14(d)?icon('coins'):'')+(tem41(d)?'<u class=pt41></u>':'')+'</span>',()=>{calSelected=d;calendarPage()},'day15'+(d===s.day?' now':'')+(d===calSelected?' sel':'')+(d<s.day?' past':'')+(rec?' done':'')+(f?' feast':ev==='Domingo'?' sun':''))
 }
 return html+'</div><div class=legend15><span>'+icon('church')+'Domingo</span><span>'+icon('star')+'Festa</span><span>'+icon('coins')+'Parcela</span></div>'
}
function dayPanel15(d){
 let rec=s.ch.journal[d],mass=eventAt(d),now=d===s.day,{h,m}=massAt15(d),title=date(d).toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long'}),html='<section class=panel15><div class=row><div><small>'+(now?'Hoje':d<s.day?'Dia encerrado':'Em '+(d-s.day)+(d-s.day===1?' dia':' dias'))+'</small><h3>'+title+'</h3></div>'+(feast(d)&&ready()?'<span class=badge15>'+icon('star')+feast(d)+'</span>':'')+'</div>'
 if(rec)html+='<p>'+icon('church')+rec.title+'</p><div class=facts15><span><b>'+rec.n+'</b>presentes</span><span><b>'+cash(rec.donation)+'</b>esmolas</span><span><b>+'+xp27(rec.xp)+'</b>de zelo</span></div>'
 else if(d<s.day)html+='<p>Sem Missa neste dia.</p>'
 else if(mass){
 html+='<div class=pick15><span>Horário</span><div>'+hours15.map((t,i)=>btn(t,()=>{setMass15(d,{h:i});calendarPage()},i===h?'on':'')).join('')+'</div></div><div class=pick15><span>Como</span><div>'+[['play','Celebrar'],['sim','Resumir']].map(([k,n])=>btn(icon(k==='sim'?'fast-forward':'church')+n,()=>{setMass15(d,{m:k});calendarPage()},m===k?'on':'')).join('')+'</div></div>'
 html+='<p>'+icon('users')+'Cerca de '+turnout(d)+' fiéis neste horário.</p>'
 html+=btn(icon('refresh-cw')+(isSunday15(d)||feast(d)?'Usar em todos os domingos':'Usar em todos os dias de semana'),()=>{repeatMass15(d);calendarPage()},'ghost15 wide15')
 }else html+='<p>'+(ready()?'Dia livre.':'Até a restauração, só há Missa aos domingos.')+'</p>'
 if(due14(d))html+='<p class=warn15>'+icon('coins')+'Parcela da chácara • '+cash(semanal14())+'</p>'
 html+='<div class=acts15>'
 if(now){
 if(required())html+=btn(icon('church')+'Celebrar agora',services,'gold')
 if(d>0&&!today('rota'))html+=btn(icon('route')+'Visitar famílias',raiseMenu,required()?'':'gold')
 html+=btn(icon('sunset')+'Avançar o dia',nextDay,'')
 }else if(d>s.day)html+=btn(icon('fast-forward')+'Avançar até este dia',()=>skipTo(d),'gold')
 if(!now)html+=btn('Voltar para hoje',planner,'')
 return html+'</div></section>'
}
function nextDay(){skipTo(s.day+1)}
function skipTo(d){
 let count=0,n=d-s.day
 for(let i=s.day;i<d;i++)if(eventAt(i)&&!s.ch.journal[i])count++
 let left=[]
 if(count)left.push(['church',count===1?'1 Missa será resumida':count+' Missas serão resumidas'])
 for(const c of doDia41(s.day))if(!c.feito&&!c.falta)left.push([iconeC41(c),hora21(c.hs[0])+': '+nomeC41(c)+(c.k==='visita'?', '+quem41(c).split(' ')[0]:'')])
 if(unread())left.push(['message-circle',unread()===1?'1 conversa sem resposta':unread()+' conversas sem resposta'])
 if(!left.length&&n===1)return roll(1)
 sheet15('v15-small',n===1?'Encerrar o dia?':'Avançar '+n+' dias?','<div class=list15>'+left.map(([i,t])=>'<span>'+icon(i)+t+'</span>').join('')+'</div>'+btn(icon('sunset')+(n===1?'Avançar para amanhã':'Avançar até '+fmt(d)),()=>roll(n),'gold')+(required()?btn(icon('church')+'Celebrar a Missa antes',services,''):'')+btn('Continuar o dia',()=>D.close(),''))
}
// Celebrações marcadas como resumidas acontecem sozinhas ao chegar o dia.
function arrive15(){
 s.ch.clock=7.6
 if(!required()||!s.ch.finished||massAt15().m!=='sim')return ''
 let r=recordMass(0,!ready(),turnout(),true);s.ch.clock=8.5;save();hud()
 note('Missa das '+hours15[massAt15().h]+' resumida • '+r.n+' presentes • +'+cash(r.donation))
 return r.next
}
function dawn15(){
 document.querySelector('.dawn15')?.remove()
 let el=document.createElement('div');el.className='dawn15'
 el.innerHTML='<div>'+icon(special()?'church':'sunrise')+'<small>'+(s.ch.finished?'Santa Luzia':s.own?'Chácara Santa Luzia':'Vale do Cedro')+'</small><h2>'+date().toLocaleDateString('pt-BR',{weekday:'long'})+'</h2><p>'+date().toLocaleDateString('pt-BR',{day:'numeric',month:'long'})+(special()&&special()!=='Domingo'&&special()!=='Missa do dia'?' • '+special():'')+'</p></div>'
 document.body.append(el);icons();sound15('dawn');setTimeout(()=>el.remove(),1900)
}
