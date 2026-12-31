// Vida no adro: quem chega ajoelha na soleira e entra, quem fica conversa, e alguém procura o padre que está parado.
const rodas17=[],passo17={x:0,z:0,desde:0,quem:null,livre:0}
// Um fiel por vez em cada lado da soleira.
function soleiraLivre17(p){
 const ocupa=j=>crowd16.list.some(q=>q!==p&&q.faixa===j&&(q.state==='limiar'||['limiar','porta'].includes(q.next)))
 const lados=p.side<0?[-1,1]:[1,-1];return lados.find(j=>!ocupa(j))
}
function sobe17(p){
 const j=soleiraLivre17(p)
 if(!j){p.state='espera';p.t=.6;return}
 p.faixa=j;const n=lance17(),pts=[];if(n)pts.push(mapa17(j*.55,1.3+n*.5));pts.push(mapa17(j*.5,1.3),mapa17(j*.42,.52))
 p.path=pts;p.next='limiar';p.state='anda'
}
function entra17(p){p.path=[mapa17(p.faixa*.34,-.5),mapa17(p.faixa*.3,-3.4)];p.next='porta';p.state='anda'}
// Quem sai da igreja aparece na porta, desce os degraus e só então segue caminho.
function sai17(p){
 const j=p.id%2?-1:1,[x,z]=mapa17(j*.3,-3.2);p.x=x;p.z=z;p.a=church().r*Math.PI/2;p.saiu=true;p.veiled=p.w
 const fim=door();p.path=[mapa17(j*.34,-.4),mapa17(j*.42,.5),mapa17(j*.6,1.3),[fim[0]+(mapa17(j*.6,0)[0]-mapa17(0,0)[0]),fim[1]+(mapa17(j*.6,0)[1]-mapa17(0,0)[1])]];p.next='adro';p.state='anda'
}

// Rodas de conversa.
function lugarRoda17(){
 const n=lance17();let g=crowd16.grid??=grid16()
 for(let k=0;k<12;k++){
 const j=k%2?-1:1,[x,z]=mapa17(j*(3.4+Math.random()*4.6),1.6+Math.random()*(3.4+n))
 if(rodas17.some(r=>Math.hypot(r.x-x,r.z-z)<3.2)||Math.hypot(ac-x,az-z)<1.6||z>15.6)continue
 if([[0,0],[1,0],[-1,0],[0,1],[0,-1]].some(([u,v])=>{let c=cell16(g,x+u,z+v);return c<0||!g.cost[c]}))continue
 return [x,z]
 }
}
function conversa17(p){
 let r=rodas17.find(r=>r.gente.length<r.max&&!r.fim&&r.gente.length)
 if(!r){
 if(rodas17.length>=3)return false
 const l=lugarRoda17();if(!l)return false
 rodas17.push(r={x:l[0],z:l[1],gente:[],max:2+Math.floor(Math.random()*3),giro:Math.random()*6,t:0,dura:22+Math.random()*24,vez:null,troca:0})
 }
 r.gente.push(p);const i=[0,1,2,3].find(i=>!r.gente.some(q=>q!==p&&q.canto===i)),a=r.giro+i*Math.PI*2/r.max,raio=r.max===2?.52:.68
 p.canto=i;p.roda=r;const X=r.x+Math.sin(a)*raio,Z=r.z+Math.cos(a)*raio
 if(!go16(p,X,Z,'conversa')){larga17(p);return false}
 p.path.push([X,Z]);return true
}
function larga17(p){
 const r=p.roda;if(!r)return
 r.gente=r.gente.filter(q=>q!==p);p.roda=null;p.fala=p.gesto17=null;if(r.vez===p)r.vez=null
 if(!r.gente.length)rodas17.splice(rodas17.indexOf(r),1)
}
const gestos17=['explica','peito','aponta','abre','nega']
function rodasTick17(dt){
 for(const r of [...rodas17]){
 const aqui=r.gente.filter(p=>p.state==='conversa');r.t+=dt
 if(aqui.length>1){
 r.dura-=dt;r.troca-=dt
 if(r.troca<=0){
 const outros=aqui.filter(p=>p!==r.vez);r.vez=outros[Math.floor(Math.random()*outros.length)];r.troca=2.2+Math.random()*3.4
 for(const p of aqui){p.fala=p===r.vez;p.gesto17=p.fala?gestos17[Math.floor(Math.random()*5)]:null;p.g0=0;if(!p.fala&&Math.random()<.5)p.aceno=1}
 }
 }else for(const p of aqui)p.fala=p.gesto17=null
 // A roda se desfaz aos poucos: cada um se despede e segue a sua rotina.
 if(r.dura<0||aqui.length===1&&r.t>16&&r.gente.length===1){
 r.fim=true;r.solta=(r.solta??0)-dt
 if(r.solta<=0&&r.gente.length){const p=r.gente[0];r.solta=1.2+Math.random()*1.6;larga17(p);p.conversou=true;p.saiu?leave16(p):chegada18(p)||leave16(p)}
 }}
}
// As mãos acompanham a fala.
const maosFala17={
 explica:t=>[null,[24+5*Math.sin(t*3.1),66+9*Math.sin(t*4.3),26]],
 peito:t=>[null,[7,46+3*Math.sin(t*4),14]],
 aponta:t=>[null,[40+3*Math.sin(t*2),40+4*Math.sin(t*3),24]],
 abre:t=>{const v=6*Math.sin(t*2.6);return [[-34-v,74-v,20],[34+v,74-v,20]]},
 nega:t=>{const v=9*Math.sin(t*6);return [null,[20+v,58,28]]},
 foto:t=>[[-9,9,33],[9,9,33]],
 selfie:t=>[null,[26,-6,46]],
 aperto:t=>[null,[8,78+3*Math.sin(t*9),40]],
 bencao:t=>{const u=t%2.4/2.4;return [[-6,66,16],u<.5?[10,-6+u*80,30]:[-14+(u-.5)*70,14,30]]}
}
function falante17(o,p,dt){
 o.canta=!!p.fala;if(p.gesto17)p.g0=(p.g0||0)+dt
 o.maos=p.gesto17?maosFala17[p.gesto17](p.g0):null
 if(p.aceno>0){p.aceno-=dt*1.3;o.cabeca=.11*Math.sin(p.aceno*13)}else o.cabeca=p.fala?.035*Math.sin((p.g0||0)*5):0
}

// O padre parado recebe a visita de um fiel. É só para ver: ao andar, cada um segue o seu caminho.
function visita17(now,dt){
 zoom26(dt)
 const v=passo17,o=char?.userData.elenco?.opts;if(!o)return
 // Quando o padre já conversa com alguém, ninguém mais chega para falar com ele.
 if(conv43){v.desde=now;if(v.quem){const p=v.quem;v.quem=null;v.livre=now+25000;v.padre=null;larga26(v,o);Object.assign(o,{canta:false,maos:null,cabeca:0});solta17(p)}return}
 if(ac!==v.x||az!==v.z||dest.length||keys.size){
 v.x=ac;v.z=az;v.desde=now
 larga26(v,o)
 if(v.quem){const p=v.quem;v.quem=null;v.livre=now+25000;solta17(p)}
 if(o.canta||o.maos||o.cabeca)Object.assign(o,{canta:false,maos:null,cabeca:0});v.padre=null
 return
 }
 if(!v.quem){
 if(now-v.desde<11000||now<v.livre)return
 const p=crowd16.list.filter(p=>!p.kid&&(p.state==='olha'||p.state==='anda'&&['olha','cruzeiro','some','preparar','subir'].includes(p.next))&&!p.roda&&Math.hypot(p.x-ac,p.z-az)<26).sort((a,b)=>Math.hypot(a.x-ac,a.z-az)-Math.hypot(b.x-ac,b.z-az))[0]
 v.livre=now+4000;if(!p)return
 // Prefere um lugar à frente do padre e voltado para a câmera.
 for(const [u,w] of [[.95,.5],[-.95,.5],[1.05,0],[-1.05,0],[.6,-.95],[-.6,-.95]]){
 if(blocked16(ac+u,az+w)||Math.abs(floor9(ac+u,az+w)-floor9(ac,az))>.4||!go16(p,ac+u,az+w,'visita'))continue
 p.path.push([ac+u,az+w]);p.atrio=null;v.quem=p;v.dura=24+Math.random()*16;v.troca=0;v.fase='aperto';v.tipo=tipos26[(foto26.vez=(foto26.vez??-1)+1)%4];v.pedido=0;return
 }
 return
 }
 const p=v.quem;if(!crowd16.list.includes(p)){larga26(v,o);v.quem=null;return}
 if(v.sessao){if(sessao26(v,p,o,dt,now))return}
 if(p.state!=='visita')return
 const alvo=Math.atan2(p.x-ac,p.z-az);char.rotation.y+=Math.atan2(Math.sin(alvo-char.rotation.y),Math.cos(alvo-char.rotation.y))*Math.min(1,dt*6)
 if(v.tipo!=='conversa'&&v.fase==='fala'&&(v.pedido+=dt)>2.6){Object.assign(o,{canta:false,maos:null,cabeca:0});p.gesto17=null;sessao26(v,p,o,dt,now);return}
 v.dura-=dt;v.troca-=dt;const f=v.padre??={}
 if(v.troca<=0){
 if(v.fase==='aperto'){v.fase='fala';v.troca=1.9;p.gesto17=f.gesto17='aperto';p.g0=f.g0=0;p.fala=true;f.fala=false}
 else if(v.dura<2.4&&v.fase!=='bencao'){v.fase='bencao';v.troca=2.4;f.gesto17='bencao';f.g0=0;f.fala=true;p.fala=false;p.gesto17=null;p.aceno=1}
 else if(v.fase==='bencao'){v.quem=null;v.livre=now+40000;v.padre=null;Object.assign(o,{canta:false,maos:null,cabeca:0});solta17(p);return}
 else{v.troca=2.4+Math.random()*3;const padre=!f.fala;f.fala=padre;p.fala=!padre;const g=gestos17[Math.floor(Math.random()*4)];f.gesto17=padre?g:null;p.gesto17=padre?null:g;f.g0=p.g0=0;(padre?p:f).aceno=1}
 }
 falante17(o,f,dt)
}
function solta17(p){p.fala=p.gesto17=null;if(!crowd16.list.includes(p))return;p.saiu?leave16(p):outing16(p)}
