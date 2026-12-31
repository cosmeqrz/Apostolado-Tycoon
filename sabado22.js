// Limpeza de sábado: o padre guarda as hóstias na sacristia e as pessoas limpam a capela. Quem joga pode ajudar, olhar ou sair.
const sabado22=()=>s.own&&ready()&&s.day%7===6
const semana22=(d=s.day)=>d%7===0?d-1:d-d%7+6
const desde22=()=>s.ch.limpezaDesde??=s.day
const limpa22=()=>s.ch.limpa!=null&&s.ch.limpa>=semana22()
// No domingo, a capela que ninguém limpou rende bem menos.
const suja22=()=>s.own&&ready()&&s.day>0&&s.day%7===0&&!limpa22()&&semana22()>=desde22()
const podeLimpar22=()=>(sabado22()||suja22()&&!today('missa'))&&!limpa22()&&!s.ch.faxina
function ajudantes22(){const f=fase20(),r=daily7(41);return f===0?(r<.35?0:r<.75?1:2):f===1?2+Math.round(r):3+Math.round(r*2)}
const nAjuda22=n=>n?n+(n===1?' pessoa ajuda':' pessoas ajudam'):'Ninguém pôde vir'

function manchas22(){
 const era=room,out=[];room=true;let g0=crowd16.grid,f0=crowd16.fields;crowd16.grid=null;crowd16.fields=new Map()
 try{
 const [X,Z]=spawn12(),far=field16to(X,Z),g=crowd16.grid,v=[];let sd=semana22()*97+13;const r=()=>{sd=(sd*16807)%2147483647;return sd/2147483647}
 for(let c=0;c<far.length;c++)if(far[c]<1e8&&far[c]>1.5)v.push([g.X+(c%g.W)*g.step,g.Z+Math.floor(c/g.W)*g.step])
 const quer=clamp(Math.round(v.length/42),9,16);for(let k=0;k<900&&out.length<quer&&v.length;k++){const [x,z]=v[Math.floor(r()*v.length)],d=out.length&&k<600?1.7:1.1;if(out.every(q=>Math.hypot(q[0]-x,q[1]-z)>d))out.push([x,z,Math.floor(r()*3)])}
 }finally{room=era;crowd16.grid=g0;crowd16.fields=f0}
 return out
}
let texSujo22=null
function sujos22(){
 return texSujo22??=[0,1,2].map(k=>{const c=document.createElement('canvas');c.width=c.height=160;const g=c.getContext('2d'),r=Math.random;g.translate(80,80)
 const p=(x,y,w,h,a,cor)=>{g.fillStyle=cor;g.beginPath();g.ellipse(x,y,w,h,a,0,7);g.fill()}
 for(let i=0;i<34;i++){const a=r()*6.3,d=r()*r()*52;p(Math.cos(a)*d,Math.sin(a)*d,8+r()*16,6+r()*11,r()*3,k===2?'#5b3f2520':'#6b5a4322')}
 if(k===0)for(let i=0;i<70;i++){const a=r()*6.3,d=r()*62;p(Math.cos(a)*d,Math.sin(a)*d,1+r()*2.4,1+r()*1.6,r()*3,['#4b3a28bb','#8a7656bb','#38302799'][i%3])}
 if(k===1)for(let i=0;i<13;i++){const a=r()*6.3,d=12+r()*48;g.save();g.translate(Math.cos(a)*d,Math.sin(a)*d);g.rotate(r()*6);p(0,0,10,4.6,0,['#a8692c','#8c7a34','#b9853b','#7a4f28'][i%4]);g.strokeStyle='#4c341b99';g.lineWidth=1;g.beginPath();g.moveTo(-10,0);g.lineTo(13,0);g.stroke();g.restore()}
 if(k===2)for(let i=0;i<4;i++){const y=-48+i*30,x=i%2?14:-14;p(x,y,8,13,.1,'#5f4022cc');p(x,y+17,6,6,0,'#5f4022cc')}
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return new T.MeshLambertMaterial({map:t,transparent:true,depthWrite:false})})
}
const planoSujo22=new T.PlaneGeometry(1.5,1.5)
let cena22={sujos:[],gente:[],fila:[],padre:null}
const vassoura22=(()=>{let r;return ()=>{r??=new T.MeshLambertMaterial({color:0xb98b52});const g=new T.Group(),a=(w,h,d,c,y)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshLambertMaterial({color:c}));m.position.y=y;m.castShadow=true;g.add(m)};a(.03,1.2,.03,0x9b6b3a,.82);a(.3,.06,.07,0x7a4e2e,.2);a(.33,.18,.085,0xd8b560,.09);return g}})()
const pano22=()=>{const m=new T.Mesh(new T.BoxGeometry(.25,.018,.19),new T.MeshLambertMaterial({color:0xf2ead8}));return m}

function montaSabado22(){
 for(const w of cena22.gente)discard(w.f.g);for(const q of cena22.sujos)q.m.removeFromParent();soltaPadre22();cena22={sujos:[],gente:[],fila:[],padre:null}
 if(!room||yard()||bagunca20()||studio)return
 const F=s.ch.faxina;if(!F&&!(sabado22()||suja22())||!F&&limpa22())return
 const lista=F?F.p:manchas22()
 for(const q of lista){const m=new T.Mesh(planoSujo22,sujos22()[q[2]]);m.rotation.set(-Math.PI/2,0,q[0]*7+q[1]);m.position.set(q[0],floor9(q[0],q[1])+.05,q[1]);m.receiveShadow=true;root.add(m);cena22.sujos.push({m,q,x:q[0],z:q[1],dono:null})}
 if(!F||!F.n||F.guardando)return
 crowd16.grid=null;crowd16.fields.clear()
 const [X,Z]=spawn12(),ids=s.ch.people.map((_,k)=>k).filter(k=>k%9!==4&&!acolytes15.includes(k))
 for(let i=0;i<F.n;i++){
 const id=ids[(s.day*5+i*13)%ids.length],f=figure(4,id,root,true),papel=i%3===1?'pano':'varre',ferr=papel==='pano'?pano22():vassoura22();f.opts.covered=woman15(id);f.opts.semChapeu=true;f.opts.descoberto=false;f.g.children[0].add(ferr)
 cena22.gente.push({f,ferr,papel,id,x:X+(i%2?.5:-.5)*(1+(i>>1)*.6),z:Z-.3-i*.35,a:Math.PI,passo:0,mov:0,t:0,rota:[],alvo:null,fase:i*1.3})
 }
}
function tiraSujo22(q,quem){
 const F=s.ch.faxina;if(!F)return
 F.p=F.p.filter(p=>p!==q.q&&!(p[0]===q.x&&p[1]===q.z));q.m.removeFromParent();cena22.sujos=cena22.sujos.filter(p=>p!==q);if(quem)F.ajuda=(F.ajuda||0)+1
 tone15(quem?740:520,.08,'triangle',quem?.08:.03);save();placaSabado22();hud();if(!F.p.length)fim22()
}
function fim22(como=''){
 const F=s.ch.faxina;if(!F)return
 s.ch.faxina=null;s.ch.limpa=s.day%7===0?s.day-1:semana22();s.ch.limpezaDia=s.day;const xp=8+(F.ajuda||0)*2,pts=4+F.n*2;award(xp,pts,0,0);sound15('win')
 for(const w of cena22.gente)gainSpirit(s.ch.people[w.id],4)
 save();placaSabado22();if(room&&!studio&&!cinema&&!workshopActive){montaSabado22();crowdReset16()}hud()
 // Com o jogador na capela, o pedido para trazer as hóstias aparece logo; de longe, fica no próximo passo.
 if(!reserva27())return note('Capela limpa'+como+'! +'+xp+' de zelo • +'+pts+' pontos.')
 if(como||!room||studio||cinema||workshopActive||D.open)note('Capela limpa'+como+'! +'+xp+' de zelo • +'+pts+' de estima. Falta levar as hóstias de volta ao sacrário.')
 else pedeVolta27(xp,pts)
}

// ---------- Começo: as hóstias vão para a sacristia ----------
function sacristia22(){
 if(casa20())return {porta:[-2.55,-2],dentro:[-4.6,-2.1],a:Math.PI}
 const e=wing11();if(e&&!s.blocks)return {porta:[e.door,-half()[1]+.9],dentro:[e.x,e.z],a:Math.PI}
 if(s.blocks){const p=sacDoors12().find(p=>p.gap),b=p&&low12().filter(q=>q.k==='sac').sort((m,n)=>Math.hypot(m.x+m.w/2-p.x,m.z+m.d/2-p.z)-Math.hypot(n.x+n.w/2-p.x,n.z+n.d/2-p.z))[0];if(b)return {porta:p.side?[p.x,p.z-p.offset]:[p.x+p.offset,p.z],dentro:[b.x+b.w/2,b.z+b.d/2],a:Math.PI}}
 const a=altar11();return {porta:null,dentro:[a.x+size(a)[0]/2+1.2,a.z+.9],a:Math.PI}
}
function comeca22(){
 if(!podeLimpar22())return
 D.close();const n=ajudantes22();if(!room){room=true;[ac,az]=spawn12()}
 s.ch.faxina={dia:s.day,n,p:manchas22(),total:0,guardando:true,rota:today('rota')};s.ch.faxina.total=s.ch.faxina.p.length;save()
 dest=[];goal=null;home();rebuild();hud();guarda22cena(()=>{const F=s.ch.faxina;if(F)delete F.guardando;save();montaSabado22();placaSabado22();hud()
 note(n?nAjuda22(n)+'. Toque na sujeira para ajudar, ou vá fazer outra coisa.':'Hoje ninguém pôde vir. Toque na sujeira para limpar.')})
}
// Com o sacrário vazio não há o que guardar: a limpeza começa logo.
function guarda22cena(fim){if(vazio27()){workshopActive=false;return fim()}cena27('guarda',fim)}

// ---------- A limpeza acontecendo ----------
let placaS22=null
function placaSabado22(){
 const F=s.ch.faxina,mostra=F&&!F.guardando&&room&&!yard()&&!studio&&!cinema&&!workshopActive&&!D.open
 document.body.classList.toggle('limpando22',!!mostra);if(!mostra){if(placaS22)placaS22.hidden=true;return}
 if(!placaS22){placaS22=document.createElement('div');placaS22.id='faxina22';document.body.append(placaS22)}
 const k=F.p.length+'|'+F.n;placaS22.hidden=false;if(placaS22.dataset.k===k)return;placaS22.dataset.k=k
 placaS22.innerHTML=icon('sparkles')+'<div><b>Limpeza da capela • '+(F.total-F.p.length)+' de '+F.total+'</b><i><u style="width:'+100*(1-F.p.length/F.total)+'%"></u></i><small>'+nAjuda22(F.n)+'. Toque na sujeira para '+(F.n?'ajudar':'limpar')+'.</small></div>';icons()
}
function anda22s(w,dt,v){w.mov=0;while(w.rota.length&&Math.hypot(w.rota[0][0]-w.x,w.rota[0][1]-w.z)<.1)w.rota.shift();if(!w.rota.length)return true;const [X,Z]=w.rota[0],dx=X-w.x,dz=Z-w.z,n=Math.hypot(dx,dz),q=Math.min(n,v*dt),al=Math.atan2(dx,dz);w.x+=dx/n*q;w.z+=dz/n*q;w.a+=Math.atan2(Math.sin(al-w.a),Math.cos(al-w.a))*Math.min(1,dt*9);w.passo+=q*5.2;w.mov=1;return false}
// A vassoura fica presa às duas mãos: elas seguram o cabo, e a ponta varre a sujeira no chão.
const eixo22=new T.Vector3(),cima22=new T.Vector3(0,1,0)
function segura22v(v,alma){
 const c=Elenco.caboNasMaos(alma);v.visible=!!c;if(!c)return
 const [a,b]=c.pontos,q=a&&b;eixo22.set(...(q?a.map((x,i)=>b[i]-x):c.de.map((x,i)=>x-c.ate[i])));if(eixo22.y<0)eixo22.negate();eixo22.normalize()
 const p=q?b:a||b,u=(p[1]-c.ate[1])/eixo22.y;v.quaternion.setFromUnitVectors(cima22,eixo22);v.position.set(p[0]-eixo22.x*u,c.ate[1],p[2]-eixo22.z*u)
}
// Mão esquerda em cima, direita no meio do cabo. b vai de um lado ao outro da sujeira.
const varre22=b=>({de:[.09+.05*b,1.26,.2],ate:[.24*b-.02,.01,.6],maos:[.42,.1]})
const leva22={de:[-.27,1.3,.02],ate:[-.25,.09,.17],maos:[.44,null]}
function limpando22(w,t,dt){
 const S=cena22.sujos;if(w.alvo&&!S.includes(w.alvo))w.alvo=null
 if(!w.alvo){w.t=0;w.alvo=S.filter(q=>!q.dono||!cena22.gente.includes(q.dono)).sort((a,b)=>Math.hypot(a.x-w.x,a.z-w.z)-Math.hypot(b.x-w.x,b.z-w.z))[0]||null;if(w.alvo){w.alvo.dono=w;w.rota=route16({x:w.x,z:w.z},w.alvo.x,w.alvo.z+.64)||[[w.alvo.x,w.alvo.z+.64]]}}
 let kn=0,bow=0,cabo=null,esfrega=null;w.mov=0;const o=w.f.opts,chegou=!w.alvo||anda22s(w,dt,1.35)
 if(chegou&&w.alvo){
 w.t+=dt;const al=Math.atan2(w.alvo.x-w.x,w.alvo.z-w.z);w.a+=Math.atan2(Math.sin(al-w.a),Math.cos(al-w.a))*Math.min(1,dt*7);const b=Math.sin(t*4.4+w.fase)
 if(w.papel==='varre'){cabo=varre22(b);bow=.13}else{const u=clamp(w.t/.8,0,1)*clamp((5.2-w.t)/.5,0,1);kn=u;bow=1.3*u;if(u>.9)esfrega=[.13*b-.04,.55+.07*Math.cos(t*4.4+w.fase)]}
 w.alvo.m.scale.setScalar(Math.max(.05,1-w.t/5.2));if(w.t>5.2)tiraSujo22(w.alvo)
 }else if(w.papel==='varre')cabo=leva22
 o.cabo=cabo;o.agacha=w.papel==='pano'?1:0;o.apoia=!!esfrega;w.f.g.position.set(w.x,floor9(w.x,w.z),w.z);w.f.g.rotation.y=w.a;w.f.pose(kn,1,bow,w.passo,w.mov);o.pray=false
 if(w.papel==='varre')return segura22v(w.ferr,w.f.alma)
 // O pano vai no chão, debaixo da mão direita; a esquerda sustenta o corpo. Andando, ele pende da mão.
 if(esfrega){w.f.reach(1,-esfrega[0]*-1,.045,esfrega[1]-.08);w.f.reach(0,-.2,.045,.42)}
 const J=w.f.alma?.J,p=J?.braco[-1].pulso;if(!p)return
 if(esfrega&&p[1]<.2){w.ferr.rotation.set(0,Math.sin(t*2)*.3,0);w.ferr.position.set(p[0],.014,p[2]+.08)}else{w.ferr.rotation.set(1.5,0,1.45);w.ferr.position.set(p[0],p[1]-.17,p[2]+.02)}
}
// Cada toque na sujeira entra na fila do padre.
function toca22(x,y){
 if(!room||!s.ch.faxina||s.ch.faxina.guardando||!cena22.sujos.length)return false
 const p=groundAt(x,y),q=cena22.sujos.filter(q=>!cena22.fila.includes(q)).sort((a,b)=>Math.hypot(a.x-p.x,a.z-p.z)-Math.hypot(b.x-p.x,b.z-p.z))[0];if(!q||Math.hypot(q.x-p.x,q.z-p.z)>.95)return false
 cena22.fila.push(q);q.m.material=q.m.material.clone();q.m.material.emissive.set(0x6b4a10);sound15('tick');dirty=true;if(cena22.fila.length===1)proxima22();return true
}
function proxima22(){const q=cena22.fila[0];if(!q)return;if(!cena22.sujos.includes(q)){cena22.fila.shift();return proxima22()}walk(q.x,q.z,()=>{if(cena22.fila[0]===q)cena22.padre={q,t:0}})}
const tap22=tap;tap=function(x,y){if(!tool&&!edit&&toca22(x,y))return;if(cena22.fila.length){cena22.fila=[];cena22.padre=null;soltaPadre22()}tap22(x,y)}
function soltaPadre22(){const o=char?.userData.elenco?.opts;if(o)o.cabo=null;if(cena22.vassoura){cena22.vassoura.removeFromParent();cena22.vassoura=null}}
let ult22=0
function lacoS22(t){
 requestAnimationFrame(lacoS22);const F=s.ch?.faxina;if(!F){if(placaS22&&!placaS22.hidden)placaSabado22();return}
 if(document.hidden||t-ult22<30)return;const dt=Math.min(.1,(t-ult22)/1000);ult22=t;placaSabado22()
 if(!room||studio||cinema||workshopActive||F.guardando||yard())return
 if(!D.open){for(const w of [...cena22.gente])if(s.ch.faxina)limpando22(w,t*.001,dt)
 const P=cena22.padre;if(P&&s.ch.faxina){
 const o=char.userData.elenco?.opts,b=Math.sin(t*.011);P.t+=dt;if(o){o.cabo=varre22(b);o.bow=.13}
 if(!cena22.vassoura){cena22.vassoura=vassoura22();char.children[0]?.add(cena22.vassoura)}segura22v(cena22.vassoura,char.userData.elenco?.alma)
 if(cena22.sujos.includes(P.q))P.q.m.scale.setScalar(Math.max(.05,1-P.t/1.1));if(P.t>1.1||!cena22.sujos.includes(P.q)){cena22.padre=null;cena22.fila.shift();if(cena22.sujos.includes(P.q))tiraSujo22(P.q,true);if(!cena22.fila.length||!s.ch.faxina)soltaPadre22();else proxima22()}
 }dirty=true}
}
requestAnimationFrame(lacoS22)
// Longe da capela, quem ficou continua limpando.
let rel22=0
setInterval(()=>{
 if(s.own&&s.ch?.rep===3)desde22();const F=s.ch?.faxina;if(!F||F.guardando&&workshopActive||document.hidden)return;if(F.guardando)delete F.guardando
 if(!F.n)return
 if(today('rota')&&!F.rota&&!cinema)return fim22(' enquanto você fazia as visitas')
 if(room&&!cinema&&!workshopActive&&!studio)return
 rel22+=.5*F.n/8;if(rel22>=1){rel22=0;F.p.pop();if(!F.p.length)fim22();else save()}
},500)
const roll22=roll;roll=function(n){
 const F=s.ch.faxina;if(F){if(F.n)fim22();else{s.ch.faxina=null;note('A limpeza ficou pela metade.')}}
 roll22(n)
}
// Avisos: próximo passo, menu do padre e a Missa de domingo com a capela suja.
const target22=target;target=function(){
 const F=s.ch.faxina;if(F&&!required())return ['Limpeza da capela',(F.total-F.p.length)+' de '+F.total+' lugares limpos',room?()=>note('Toque na sujeira para '+(F.n?'ajudar.':'limpar.')):chapterDoor,1-F.p.length/F.total,room?'Ajudar':'Ver']
 if(reserva27()&&!required())return ['Levar as hóstias de volta','A âmbula está na sacristia',devolve27,null,'Levar']
 if(podeLimpar22()&&!required())return ['Limpar a capela','Amanhã é domingo • '+nAjuda22(ajudantes22()).toLowerCase(),comeca22,null,'Começar']
 return target22()
}
let avisei22=-1
const services22=services;services=function(){
 if(suja22()&&required()&&avisei22!==s.day&&!s.ch.faxina){avisei22=s.day
 return sheet15('v15-small','A capela está suja',card('Ninguém limpou no sábado','Com a capela suja, as esmolas, o zelo e a estima desta Missa caem bastante.')+btn(icon('sparkles')+'Limpar agora',comeca22,'gold')+btn('Celebrar assim mesmo',()=>{D.close();services22()},''))}
 if(s.ch.faxina&&suja22()&&required())return note('Termine a limpeza antes da Missa.')
 return services22()
}
const rebuild22s=rebuild;rebuild=function(){rebuild22s();montaSabado22()}
const present22=present16;present16=function(){return room&&s.ch.faxina?0:present22()}
