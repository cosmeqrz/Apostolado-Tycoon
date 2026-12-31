const slots7=['09h30','11h','14h','16h','19h'],locations7=[0,3,9,15,17,19],types7=[
 ['Idoso em casa','Pediu confissão e Comunhão.',[24,15,6],'heart-handshake'],
 ['Hospital','Um doente pediu a Comunhão.',[18,24,2],'hospital'],
 ['Bênção da casa','A família quer ajudar na reforma.',[58,0,2],'utensils'],
 ['Família afastada','Pediu direção espiritual para voltar à Missa.',[42,8,10],'house'],
 ['Primeira Comunhão','Os pais ensinaram em casa e pedem que o padre avalie as crianças.',[34,14,5],'book-open'],
 ['Sagrado Coração','A família quer entronizar o Sagrado Coração de Jesus na sala.',[48,10,5],'heart']]
// No começo os pedidos são os de uma capela pequena.
const cedo20=[
 ['Doente em casa','Pediu confissão e Comunhão.',[24,15,6],'heart-handshake'],
 ['Hospital','Um doente pediu a Comunhão.',[18,24,2],'hospital'],
 ['Bênção da casa','A família quer ajudar na reforma.',[58,0,2],'house-plus'],
 ['Família afastada','Pediu direção espiritual para voltar à Missa.',[42,8,10],'house'],
 ['Primeira Comunhão','Os pais ensinaram em casa e pedem que o padre avalie as crianças.',[34,14,5],'book-open'],
 ['Sagrado Coração','A família quer entronizar o Sagrado Coração de Jesus na sala.',[48,10,5],'heart']]
function daily7(n){let x=Math.sin((s.day+7)*127.1+n*311.7)*43758.5453;return x-Math.floor(x)}
function makePlan7(){
 let early=daily7(1)<.5?0:2,late=daily7(2)<.5?3:4
 let prefs=[early,early,1,late,early===0?1:late,4],fixed=[false,true,true,false,daily7(7)<.45,daily7(4)<.55]
 let requests=(fase20()?types7:cedo20).map(([kind,reason,values,ic],i)=>{
 let id=(s.day*7+i*17+6)%100,amounts=values.map((v,j)=>Math.round(v*(.82+daily7(i*9+j+25)*.52)*(nivel21()?1.4:1.35)))
 return {id,tipo:i,kind,reason,amounts,ic,h:prefs[i],fixed:fixed[i],slot:-1,place:locations7[(i+s.day)%6]}
 })
 const nivel=nivel21(),ordem=nivel?[0,2,3,1,4,5]:[0,3,2,4],de=nivel?4:3
 return {requests:ordem.map((_,k)=>ordem[(k+s.day)%ordem.length]).slice(0,de).sort((a,b)=>a-b).map(i=>requests[i]),nivel}
}
const showPay=([d,x,h])=>[d?cash(d):'',x?'+'+x+' de zelo':'',h?'+'+h+' pts':''].filter(Boolean).map(textoXP27).join('　')||'Sem recompensa'
