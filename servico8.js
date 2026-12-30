const forms=[
 {title:'Rezada',servers:2,crew:'Dois acólitos',energy:15,cost:[5,0,0,0],extra:0},
 {title:'Cantada',servers:4,crew:'Quatro acólitos e schola',energy:24,cost:[9,6,4,3],extra:9},
 {title:'Solene',servers:6,crew:'Seis acólitos, schola, diácono e subdiácono',energy:36,cost:[14,10,16,12],extra:17}]
const level=()=>1+Math.floor(s.ch.xp/180),unlocked=l=>livre13()||level()>=l
const rite=()=>forms[s.form||0],sum8=a=>a.reduce((n,v)=>n+v,0),electric=['Eletricidade','Velas','Flores e adornos','Desgaste'],litcost=()=>sum8(rite().cost)
let practice=0,prayer=0,combo8=0,quality=0
function permitted(i){return i===0||unlocked(i+1)&&coroPronto20()&&(i===1||livre13()||ready()&&solene17())}
function invoices(){
 let water=ready()?36:0,maintenance=ready()?18+8*s.stage:0
 return [...s.bill,water,maintenance]
}
function closeMonth(){
 let items=invoices(),cost=sum8(items)
 spend(cost);s.months.unshift({month:date().toLocaleDateString('pt-BR',{month:'long',year:'numeric'}),cost,items});s.bill=[0,0,0,0]
}

