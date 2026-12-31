let feast=d=>{let dt=date(d);return ({'3-19':'São José','3-25':'Anunciação','6-24':'São João Batista','8-15':'Assunção','10-12':'Nossa Senhora Aparecida','11-1':'Todos os Santos','12-13':'Santa Luzia • Padroeira','12-25':'Natal','1-1':'Santa Maria'})[(dt.getMonth()+1)+'-'+dt.getDate()]||''}
function eventAt(d){
 if(d<s.day)return s.ch?.journal?.[d]?.title||''
 if(ready()&&d>=(s.ch?.from??0))return feast(d)||(d%7===0?'Domingo':'Missa do dia')
 return d%7===0?'Domingo':''
}
const festival=()=>ready()&&!!feast(s.day),solemn=()=>festival()||s.day%7===0
function prepare7(){
 s.ch.journal??={};s.ch.returning??=0;s.ch.contacts??=[];s.ch.inbox??={};s.ch.plan??=null;s.ch.sundayCount??=0
 if(ready())s.ch.from??=s.day
}
let calDate=0,calSelected=0
// O dia avança mesmo com atividades por fazer. As Missas pendentes são resumidas.
function roll(n){
 let milestone='',total=[0,0,0],count=0,end=s.day+n,first=!s.ch.finished
 while(s.day<end){
 if(required()){
 let r=recordMass(0,!ready(),turnout(),true);milestone=r.next;total[0]+=r.donation;total[1]+=r.xp;total[2]+=r.points;count++
 }
 let rev=income();s.funds+=rev;rev+=dia25();total[0]+=rev
 if(date(s.day+1).getMonth()!==date().getMonth()){total[0]-=livre13()?0:sum8(invoices());closeMonth()};s.day++;s.done=[];s.form=0;Object.assign(s.ch,{crew:[],energy:energy14(),inbox:{},plan:null});total[0]-=mortgage14()||0;if(milestone)break
 }
 let auto=arrive15();milestone||=auto
 stagePlace(!s.own||required()&&!ready(),false);dawn15()
 if(milestone)return continue14(milestone)
 if(n>1)return modal(first&&s.ch.finished?'Santa Luzia reabriu':'Resumo do período',card(count+' Missas resumidas • '+n+' dias',(total[0]>=0?'+':'')+cash(total[0])+' • +'+total[1]+' de zelo • +'+total[2]+' de estima dos fiéis')+card(fmt(),special()||'Dia de visitas')+btn('Continuar',()=>D.close(),'gold'))

}
let vestScore=0
function recordMass(hits,out,n,sim=false){
 if(!dev13&&today('missa'))return s.ch.receipt
 enche27()
 let c=s.ch,big=solemn(),bonus=sim?0:vestScore+Math.round(prayer*.4)+Math.min(combo8,30)+bells15*2,title=special(),points=sim?1:3+hits*2+Math.floor(bonus/6),xp=(sim?8:(big?36:19)+hits*5+bonus+(s.form||0)*12)+2*rank14('study'),up=sim?0:1+Math.floor(hits/2),rel=lit45().rel,oitava=rel>0&&rel<7||rel>49&&rel<56,povo=n<=150?n:150+(n-150)*.35,donation=Math.round(povo*(oitava?5:festival()?9:big?8:4)),energy=livre13()?0:sim?Math.ceil(rite().energy*.6):rite().energy+(big?6:0)
 const suja=suja22();if(suja){donation=Math.round(donation*.35);xp=Math.round(xp*.35);points=Math.round(points*.35)}
 rite().cost.forEach((v,i)=>s.bill[i]+=v);if(massAt15().h===4)s.bill[0]+=2;award(xp,points,energy,donation)
 c.people.forEach(p=>gainSpirit(p,up+(p.server&&!sim?1:0)))
 const retornos=voltar26(suja?0:sim?Number(big):1+Number(big)+Number(hits>=3)+Number(ready()&&big))
 c.returning=Math.floor(c.returning*.55)
 c.receipt=c.journal[s.day]={retornos,title:title+" • "+rite().title,n,sim,donation,xp,points,energy,hits,bonus,day:s.day,expense:litcost(),rhythm:sim?0:prayer,combo:sim?0:combo8,bells:sim?0:bells15,hour:massAt15().h,...(suja?{suja}:{})}
 if(s.day%7===0)c.sundayCount++
 s.done.push('missa');s.masses++;if(!out)c.finished=true
 c.receipt.next=afterMass14();return c.receipt
}
function stats7(){modal('O apostolado',card('Padre Antônio',s.ch.xp+' de zelo • '+s.ch.energy+' de energia • '+s.masses+' Missas')+card('Disposição • '+mean()+'%',s.ch.points+' de estima dos fiéis • '+s.ch.returning+' pontos de retorno. As visitas aumentam a próxima presença, e o efeito perde força com o tempo.')+card(cash(s.funds),'Esmolas, donativos e produção da chácara.')+btn('Ver as famílias',()=>families(false))+btn('Opções de teste',settings,''))}
D.addEventListener('close',()=>{if(!D.open){D.classList.remove('month','puzzle','phone','board','v15');dropSheets15()}})

