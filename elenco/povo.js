// Gerador dos fiéis: combina os elementos do catálogo para que as 100 pessoas sejam diferentes e façam sentido.
// 1. Cada sobrenome tem traços de família. 2. Idade e ofício escolhem cabelo, roupa e objeto.
// 3. As cores da roupa combinam. 4. Quem ficar parecido demais com outro é sorteado de novo.
;(function(E){
const {db,hash}=E
function dado(semente){let v=hash(semente)||71;const n=k=>{v^=v<<13;v^=v>>>17;v^=v<<5;return (v>>>0)%k};return {n,um:a=>a[n(a.length)],chance:p=>n(1000)<p*1000}}
const luz=h=>[1,3,5].reduce((t,i,k)=>t+parseInt(h.slice(i,i+2),16)*[.3,.59,.11][k],0)
const longe=(a,b)=>Math.hypot(...[1,3,5].map(i=>parseInt(a.slice(i,i+2),16)-parseInt(b.slice(i,i+2),16)))
// Ofícios do vale. Os números são os índices do catálogo; repetir um índice aumenta a chance dele.
const homens={
 lavrador:{traje:[5,5,0,8],gola:[0,0,3],fora:[3,3,3,0],leva:[9,0,0,2],barba:[0,1,2,3],porte:[1,2,3]},
 comerciante:{traje:[4,2,0,3],gola:[1,1,0],fora:[4,0,0],leva:[5,8,0],barba:[0,1,5,0],porte:[1,2]},
 professor:{traje:[3,2,4],gola:[1,0],fora:[0,4],leva:[1,5,1],barba:[0,2,4],porte:[0,1]},
 rapaz:{traje:[1,10,8,0],gola:[0,3],fora:[0,0,0,4],leva:[0,10,2,0],barba:[0,0,2],porte:[0,1,3]},
 pai:{traje:[0,1,5,3],gola:[0,0,1],fora:[0,0,4],leva:[1,2,0,7],barba:[0,0,2,3],porte:[1,2,3]}}
const mulheres={
 costureira:{traje:[6,3,11],gola:[2,4,0],fora:[0,0],leva:[3,9,2],porte:[1,0]},
 professora:{traje:[9,6,3],gola:[2,3],fora:[0,0],leva:[1,5,3],porte:[0,1]},
 quitandeira:{traje:[11,7,6],gola:[0,3],fora:[3,0],leva:[9,6,3],porte:[2,1]},
 moca:{traje:[7,11,6,3],gola:[4,3,0],fora:[0,0,0],leva:[3,6,10,1],porte:[0,1]},
 mae:{traje:[7,3,6,11],gola:[3,4,0],fora:[0,0],leva:[3,2,1,0],porte:[1,2]}}
function familia(sobrenome){
 let r=dado('familia '+sobrenome)
 return {pele:r.n(8),fios:r.um([0,0,1,1,2,3,4,7]),rosto:r.n(6),olhos:r.n(5)}
}
function sorteia(id,nome,op,volta){
 let r=dado(id+'|'+nome+'|'+volta),f=familia(nome.split(' ').slice(1).join(' ')||nome),mulher=op.mulher??r.chance(.5),crianca=!!op.crianca
 let idade=op.idade??(crianca?8+r.n(6):r.um([19,24,29,33,38,42,47,52,58,64,70,77])+r.n(5)),idoso=idade>=62
 let jeito=(mulher?mulheres:homens)[mulher?idade<28?'moca':r.um(['costureira','professora','quitandeira','mae','mae']):idade<28?'rapaz':r.um(['lavrador','lavrador','comerciante','professor','pai'])]
 let p={seed:id+'|'+nome+'|'+volta,mulher,idade}
 // Traços herdados, com pequenas diferenças entre irmãos.
 p.pele=Math.max(0,Math.min(7,f.pele+r.um([0,0,0,1,-1])));p.rosto=r.chance(.4)?f.rosto:r.n(6);p.olhos=r.chance(.6)?f.olhos:r.n(5)
 p.fios=idoso?r.um([5,6,5]):idade>50&&r.chance(.45)?5:r.chance(.7)?(p.pele>5&&f.fios>2&&f.fios<5?0:f.fios):r.um(p.pele>4?[0,1,7]:[0,1,2,3,4])
 p.cabelo=mulher?crianca?r.um([11,13,13,10]):idoso?r.um([8,8,9]):r.um([8,9,10,11,12,13]):crianca?r.um([0,1,2,5]):idoso?r.um([3,4,0,7,3]):idade>42?r.um([0,3,6,7,2]):r.um([0,1,2,5,6])
 p.barba=mulher||crianca||idade<21?0:r.um(jeito.barba);p.oculos=r.chance(crianca?.08:idoso?.6:.2)?1+r.n(3):0;p.porte=crianca?0:r.um(jeito.porte)
 p.traje=mulher&&crianca?r.um([7,11,6]):!mulher&&crianca?r.um([1,10,0,5]):r.um(jeito.traje);p.gola=p.traje===7||p.traje===11?r.um([0,3,4]):r.um(jeito.gola)
 p.tecido=r.n(16)
 // A saia ou a calça precisa se distinguir da blusa sem brigar com ela.
 let par=db.base.map((c,i)=>[i,longe(c,db.tecido[p.tecido]),luz(c)]).filter(([i,d])=>d>46&&d<230);p.base=(par.length?r.um(par):[r.n(8)])[0]
 p.sapato=r.n(5);p.acessorio=crianca?r.um([0,0,6,1]):idoso?r.um([4,4,2,1,0]):r.um(jeito.leva);p.cabeca=r.um(jeito.fora)
 p.veu=mulher?r.um(idade<30?[1,1,2]:[1,2,2]):0;p.altura=crianca?.66+(idade-8)*.022:(mulher?.93:.99)+r.n(9)*.01-(idoso?.03:0)
 return Object.assign(p,op,{mulher,idade,crianca})
}
// O que se vê de longe pesa mais na comparação entre duas pessoas.
const peso={traje:2,tecido:3,cabelo:2,fios:2,cabeca:1,barba:1,oculos:1,pele:1,base:1,mulher:4}
const diferenca=(a,b)=>Object.entries(peso).reduce((n,[k,v])=>n+(a[k]===b[k]?0:v),0)
function povo(lista){
 let prontos=[]
 for(let {id,nome,...op} of lista){
 let melhor=null,nota=-1
 for(let v=0;v<14&&nota<8;v++){
 let p=sorteia(id,nome,op,v),perto=99;for(let q of prontos)perto=Math.min(perto,diferenca(p,q))
 if(perto>nota){nota=perto;melhor=p}
 }
 prontos.push(melhor)
 }
 return prontos
}
Object.assign(E,{povo,sorteia,diferenca})
})(Elenco)
