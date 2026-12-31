const forms=[
 {title:'Rezada',servers:2,crew:'Dois acólitos',energy:15,cost:[5,0,0,0],extra:0},
 {title:'Cantada',servers:4,crew:'Quatro acólitos e schola',energy:24,cost:[9,6,4,3],extra:9},
 {title:'Solene',servers:6,crew:'Seis acólitos, schola, diácono e subdiácono',energy:36,cost:[14,10,16,12],extra:17}]
// O começo é ligeiro, e cada nível pede um pouco mais que o anterior. Quem já tinha nível não perde.
const sobe47=(()=>{const l=[0];let p=90;for(let k=1;k<80;k++){l.push(l[k-1]+p);p=k<9?p+45:Math.round(p*1.18/10)*10}return l})()
const level=()=>{const x=s.ch.xp;let k=1;while(x>=sobe47[k])k++;if(!s.ch.nv48){s.ch.nv48=1;let v=1,t=0,p=90;while(x>=(t+=p)&&v<79){p=v<9?p+30:Math.round(p*1.16/10)*10;v++}
 s.ch.nv47=Math.max(s.ch.nv47||1,x?v:1)}
 return Math.max(k,s.ch.nv47)}
const passo47=()=>{const n=level(),de=sobe47[n-1],max=sobe47[n]-de;return {max,tem:Math.max(0,Math.min(max,s.ch.xp-de)),falta:sobe47[n]-s.ch.xp}}
const unlocked=l=>livre13()||level()>=l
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

