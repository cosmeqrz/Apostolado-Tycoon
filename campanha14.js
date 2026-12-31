// As condições da compra são combinadas na conversa com Helena (historia43.js).
const contrato14=()=>s.ch.life?.contrato||{ent:1500,parc:330,n:10,tol:1},entrada14=()=>contrato14().ent,semanal14=()=>contrato14().parc,total14=()=>contrato14().parc*contrato14().n
const story14=()=>s.ch.life
function init14(){
 let c=s.ch
 // Existing deeds were bought outright. Never attach a new debt to an old save.
 c.life??={offer:s.masses>0,house:!s.own,debt:0,due:null,arrears:0,paidAt:s.own?s.masses:null,invited:false,skills:{},spent:[0,0],vocations:[],visited:0}
 c.media??={active:false,rounds:0,followers:0,views:0,gear:{},team:{},history:[],desk:0,palette:0,draft:null}
}
const rank14=k=>story14().skills[k]||0,energy14=()=>100+15*rank14('vigor')+completas27(0),workers14=()=>rank14('hands')*3+rank14('team')*2
const discount14=c=>Math.round(c*(1-.04*rank14('care')-.02*rank14('hands')-obra47()))
function mortgage14(){
 let a=story14()
 if(!a.debt)return
 while(a.due!==null&&s.day>=a.due){
 a.arrears=Math.min(a.debt,a.arrears+semanal14());a.due=a.arrears>=a.debt?null:a.due+7
 }
 if(a.arrears){let n=pay14(Math.min(a.arrears,livre13()?a.arrears:Math.max(0,s.funds)));return livre13()?0:n}
}
function pay14(n){
 let a=story14();n=Math.min(n,a.debt)
 if(n<=0||!canPay(n))return
 spend(n);a.debt-=n;a.arrears=Math.max(0,a.arrears-n)
 if(!a.debt){a.paidAt=s.masses;a.due=null;a.arrears=0}
 else if(a.debt===a.arrears)a.due=null
 return n
}
function debtText14(){
 let a=story14()
 return a.debt?'Restam '+cash(a.debt)+(a.arrears?' • em atraso '+cash(a.arrears):'')+(a.due!=null?'<br>Próximo débito em '+fmt(a.due)+' • '+cash(Math.min(semanal14(),a.debt-a.arrears)):''):'Escritura quitada'
}
function property14(){
 if(!s.own)return proposal()
 let a=story14()
 function settle(n){if(!pay14(n))return note('Saldo insuficiente.');done();property14()}
 let partial=Math.min(livre13()?semanal14():s.funds,a.debt,semanal14())
 modal('Chácara Santa Luzia',card(debtText14(),a.debt?'As parcelas vencem a cada sete dias, mesmo se você avançar pelo calendário. Helena combinou tolerar '+tolerancia43(contrato14().tol)+' de atraso. Depois disso a chácara volta para ela.':'Helena entregou a escritura.'+(a.invited?'':' Celebre a próxima Missa para continuar a história.'))+
 '<progress max="'+total14()+'" value="'+(total14()-a.debt)+'"></progress><b>Caixa • '+cash(s.funds)+'</b>'+
 (partial>0?btn('Pagar agora • '+cash(partial),()=>settle(partial),'gold'):'')+(a.debt>partial&&canPay(a.debt)?btn('Quitar • '+cash(a.debt),()=>settle(a.debt)):'')+
 (!ready()?btn('Reformar a casinha',repair):'')+btn('Visitar famílias',raiseMenu,'')+btn('Calendário',planner,''))
}
function proposal(){
 if(!s.masses)return services()
 if(s.own)return property14()
 const a=story14();if(!a.contrato&&!livre13())return conversa43('helena')
 modal('A proposta de Helena','<div class=story>“Salve Maria, padre! A chácara está à sua espera. Quando a entrada estiver pronta, eu trago a chave.”</div>'+
 card('Uma casa para as famílias','Entrada de '+cash(entrada14())+' e '+contrato14().n+' parcelas semanais de '+cash(semanal14())+', sem banco. Helena tolera '+tolerancia43(contrato14().tol)+' de atraso. A chave fica com vocês desde a entrada.')+
 '<progress max="'+entrada14()+'" value="'+s.funds+'"></progress><b>'+cash(s.funds)+' em caixa</b>'+
 (canPay(entrada14())?btn('Dar a entrada • '+cash(entrada14()),()=>{
 if(s.own||!canPay(entrada14()))return
 spend(entrada14());s.own=s.seen=true;s.story=1
 Object.assign(a,{offer:true,house:true,debt:total14(),due:s.day+7,arrears:0,paidAt:null,invited:!!a.invited});delete a.aviso;h43().devolvida=0
 stagePlace(false);if(ready())property14();else conversa43('chave')
 },'gold'):card('Faltam '+cash(entrada14()-s.funds),'Visite famílias e aceite convites. Os pedidos com uma moeda ajudam a juntar a entrada.'))+
 btn('Ver a casinha',()=>{s.seen=true;s.story=1;stagePlace(false)})+
 btn('Organizar visitas',raiseMenu,'')+btn('Dormir e avançar',nextDay,''))
}
function afterMass14(){
 let a=story14()
 if(s.masses===1&&!s.own){a.offer=true;return 'offer'}
 if(s.own&&ready()&&!a.invited){a.invited=true;h43().prontaEm=s.masses;return 'network'}
 return ''
}
function continue14(k){if(k==='offer')proposal();else if(k==='network')conversa43('miguel');else D.close()}
const trees14=[
 [['voice','Boa imprensa','+12% de alcance por nível e acesso a novos formatos.'],['charm','Zelo das almas','+10% em esmolas nas visitas e mais seguidores.','voice'],['study','Doutrina','+10% de zelo nas visitas e +2 de zelo por Missa.'],['vigor','Fortaleza','+15 de energia máxima e imediata por nível.'],['honra','Boa honra','As críticas afastam menos gente e −6% de fiéis perdidos por nível. +4% nas esmolas.'],['mentor','Pregação','+5% de presença e mais precisão na gravação.','study','voice']],
 [['bond','Caridade','Mais fiéis após visitas e +10% de estima das famílias.'],['hands','Confraria','Três auxiliares por nível. −2% nos mutirões e obras.','bond'],['care','Cuidado da casa','−4% em obras e +8% de produção por nível.','hands'],['calling','Vocações','Uma família visitada por nível pode apresentar um candidato.','bond'],['team','Bons auxiliares','Mais dois auxiliares por nível, +2 apoios nos vídeos e −10% nas contratações.','hands']]]
function candidates14(){
 let a=story14()
 for(let [id,p] of s.ch.people.entries())if((p.visits>0||livre13())&&!a.helpers?.some(h=>h.id===id)&&a.vocations.length<rank14('calling')&&!a.vocations.includes(id))a.vocations.push(id)
}
function visit14(count,ids=[]){
 let a=story14();a.visited+=count;candidates14()
 let n=count+Math.floor(count*rank14('bond')/2)
 return voltar26(n,ids,true)
}
function house14(){
 B(0,1.73,0,9.97,3.46,12.97,s.ch.rep>=3?ivory11:0xddbd91,true)
 B(0,.195,0,10,.39,13,trim,true)
 tiles12(0,3.46,0,10.43,13.35,2.1,0xa35236,true)
 porta12(0,6.49,0x496655)
 for(let j of [-1,1]){
 sash12(j*3.08,1.65,6.5,0x496655,0,true)
 for(let z of [-4,0,4])sash12(j*5,1.62,z,0x496655,j>0?1:3)
 }
 B(0,.078,6.93,2.4,.156,.84,trim,true)
 B(3,4.51,-3,.74,2.87,.77,0x814638,true)
}
function due14(d){let a=story14();return a.due!=null&&d>=a.due&&(d-a.due)%7===0&&((d-a.due)/7)*semanal14()<a.debt-a.arrears}
// Volunteers are drawn from the same 100 families the player visits.
const crewJobs14=['Visitas','Manutenção','Imprensa']
function volunteers14(){
 let a=story14()
 a.helpers??=[]
 if(a.helpers.length<workers14()){
 let list=s.ch.people.map((p,id)=>({id,weight:p.visits*100+p.spirit})).sort((p,q)=>q.weight-p.weight)
 for(let {id} of list){
 if(a.helpers.length>=workers14())break
 if(!a.helpers.some(h=>h.id===id)&&!a.vocations.includes(id))a.helpers.push({id,job:a.helpers.length%3})
 }
 }
 return a.helpers
}
function staff14(k){return (story14().helpers||[]).filter(p=>p.job===k).length}
function visitValue14(v,i,f=1){
 return Math.floor(v*f*(i?1:1.4)*(1+.1*rank14(['charm','study','bond'][i])+(i?0:.02*staff14(0))))
}
