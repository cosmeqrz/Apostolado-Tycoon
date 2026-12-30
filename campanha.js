const costs=[200,400,600]
function award(xp,points,energy=0,amount=0){s.ch.xp+=xp27(xp);s.ch.points+=xp27(points);if(!livre13())s.ch.energy=Math.max(0,s.ch.energy-energy);s.funds+=amount}
function workOK(energy){
 if(s.ch.energy<energy&&!livre13()){modal('Hora de descansar',card('Energia insuficiente','O trabalho exige '+energy+' de energia. Amanhã você terá '+energy14()+' novamente.')+btn('Encerrar o dia',nextDay));return false}
 return true}
function repair(){
 if(!s.own)return proposal()
 if(ready())return planner()
 let i=s.ch.rep,names=['Arrumar a casa','Pintar as paredes','Consertar o telhado']
 modal('A casinha de Helena',card('Etapa '+(i+1)+' de 3 • '+cash(s.funds)+' em caixa','A casa ficou fechada por anos. Você compra o material e arruma tudo com as próprias mãos.')+names.map((n,k)=>card((k<i?'✓ ':k===i?'→ ':'')+n,['Sacos de lixo, vassoura, cadeiras e panos','Tinta, massa e rolos','Telhas de fibrocimento e parafusos'][k]+' • '+cash(discount14(costs[k])))).join('')+(canPay(discount14(costs[i]))?btn(names[i]+' • '+cash(discount14(costs[i])),()=>{if(workOK(20))i<2?mutirao20(i):workshop(i)},'gold'):btn('Arrecadar mais '+cash(discount14(costs[i])-s.funds),raiseMenu))+btn('Voltar ao mapa',()=>D.close(),''))
}
