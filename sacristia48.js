// Na sacristia, antes da Missa: o acólito e o padre montam o cálice, e o padre se veste peça por peça, com as orações do Missal.
const calice48=[['calice','Cálice','O cálice de ouro vai primeiro.'],['sanguineo','Sanguíneo','O pano de linho dobrado, que enxuga o cálice, vai estendido sobre a copa.'],['patena','Patena','A patena, prato de ouro, descansa sobre o sanguíneo.'],['hostia','Hóstia','A hóstia grande vai no meio da patena.'],['pala','Pala','A pala, quadrado de linho duro, cobre a hóstia.'],['veu','Véu','O véu, da cor do dia, cobre tudo.'],['bolsa','Bolsa','A bolsa, com o corporal dentro, fica por cima do véu.']]
// [peça, oração, o que fazer, caminho do gesto (de -1 a 1 sobre o corpo do padre), altura]
const veste48=[
 ['Lavar as mãos','Da, Dómine, virtútem mánibus meis','Deslize como quem lava as mãos',[[-.28,.12],[.28,.02],[-.28,-.08],[.28,-.18]],1.05],
 ['Amito','Impóne, Dómine, cápiti meo gáleam salútis','Leve o amito à cabeça e depois aos ombros',[[0,-.55],[0,.62],[-.05,.72],[-.3,.35],[0,.2],[.3,.35]],1.2],
 ['Alva','Deálba me, Dómine, et munda cor meum','Desça a alva da cabeça aos pés',[[0,.95],[.04,.4],[-.04,-.2],[0,-.95]],1.1],
 ['Cíngulo','Præcínge me, Dómine, cíngulo puritátis','Passe o cordão em volta da cintura',[[-.42,.1],[0,.2],[.42,.1],[.2,-.08],[-.02,-.1],[-.04,-.5]],1.05],
 ['Manípulo','Mérear, Dómine, portáre manípulum','Prenda o manípulo no braço esquerdo do padre',[[-.55,-.5],[0,-.25],[.42,.05],[.46,-.32]],1.1],
 ['Estola','Redde mihi, Dómine, stolam immortalitátis','Ponha a estola no pescoço e cruze no peito',[[-.3,.5],[0,.66],[.3,.5],[-.16,-.05],[.0,-.18],[.16,-.05]],1.15],
 ['Casula','Dómine, qui dixísti: Jugum meum suáve est','Vista a casula por cima de tudo',[[0,1],[-.1,.55],[.1,.05],[-.03,-.35],[0,-.75]],1.1]]
let sac48=null
function sacristia48(so=false){
 if(s.ch.crew.length!==rite().servers)return crew15()
 if(cinema)return
 D.classList.remove('ritual')
 const R=Elenco.roupa(),corT=new T.Color(Elenco.db.cor[R.cor].tecido).getHex(),linho=0xfaf6ea,ouro=0xd9a441,Z0=-1.72,TY=.985
 const {sin,cos,PI,max,min,abs}=Math
 let fase=so?'veste':'calice',feitas=0,erros=0,erro=0,vest=0,certo=0,pro=0,anima=null,pecas=[],fimOk=false,serve=0,troca=false,leva=0
 // As peças, desenhadas em tamanho natural.
 const forma={
 calice(){C(0,.012,0,.15,.024,.15,ouro,true);C(0,.04,0,.09,.04,.09,ouro);C(0,.1,0,.03,.1,.03,ouro);O(0,.115,0,.055,.045,.055,0xf0c869);C(0,.165,0,.055,.04,.055,ouro);C(0,.21,0,.095,.07,.095,0xf0c869,true)},
 sanguineo(){B(0,.004,0,.09,.008,.3,linho,true);B(0,.009,0,.012,.003,.03,0xb23a3a);B(0,.009,0,.03,.003,.01,0xb23a3a)},
 patena(){C(0,.006,0,.17,.012,.17,ouro,true);C(0,.013,0,.13,.003,.13,0xf4d684)},
 hostia(){C(0,.004,0,.085,.006,.085,0xfffaf0,true);B(0,.008,0,.006,.001,.05,0xe4d6b8);B(0,.008,-.006,.036,.001,.006,0xe4d6b8)},
 pala(){B(0,.006,0,.155,.012,.155,linho,true);B(0,.0125,0,.012,.002,.09,0xb23a3a);B(0,.0125,-.012,.06,.002,.012,0xb23a3a)},
 veu(){B(0,.004,0,.3,.008,.3,corT,true);B(0,.009,.06,.016,.002,.11,ouro);B(0,.009,.05,.07,.002,.016,ouro);for(const j of [-1,1]){B(j*.146,.009,0,.008,.002,.3,ouro);B(0,.009,j*.146,.3,.002,.008,ouro)}},
 bolsa(){B(0,.01,0,.2,.02,.2,corT,true);for(const j of [-1,1]){B(j*.095,.021,0,.008,.002,.2,ouro);B(0,.021,j*.095,.2,.002,.008,ouro)}B(0,.021,0,.014,.002,.12,ouro);B(0,.021,-.015,.075,.002,.014,ouro)}}
 // O véu posto sobre o cálice cai dos quatro lados.
 const veuPosto=()=>{B(0,.275,0,.17,.008,.17,corT,true);for(let k=0;k<4;k++)local12(0,0,0,k,()=>{B(0,.15,.1,.2,.26,.012,corT,true,-.2);if(!k){B(0,.16,.112,.016,.12,.004,ouro,false,-.2);B(0,.18,.113,.07,.016,.004,ouro,false,-.2)}B(0,.03,.128,.23,.008,.006,ouro,false,-.2)})}
 const alta=innerWidth<innerHeight,Y=y=>y+(alta?.95:.22),lugares=alta?[[-.36,.2],[-.36,-.2],[.0,-.2],[.0,.2],[.72,.2],[.72,-.2],[.36,-.22]]:[[-.66,.12],[-.36,-.14],[-.3,.18],[-.02,-.18],[.98,.14],[.7,-.14],[1.04,-.18]],ordem=[...calice48.keys()].sort((a,b)=>daily7(4800+a*11+s.masses*7)-daily7(4800+b*11+s.masses*7)),X0=.32,alt=[0,.245,.25,.262,.268,0,.28]
 const ui=document.createElement('section');ui.className="sac48 film48";ui.innerHTML='<div class="navy ribbon"><span></span><small></small></div><div class=pts48></div><svg class=gesto48><path class=fundo48 /><path class=feito48 /><circle r=17 /></svg><div class=pe48><p></p><div></div></div>'
 const $u=q=>ui.querySelector(q),fita=(a,b)=>{$u('.ribbon span').textContent=a;$u('.ribbon small').textContent=b||''},diz=t=>{const e=$u('.pe48 p');e.innerHTML=t;e.classList.remove('novo');void e.offsetWidth;e.classList.add('novo')}
 const cena=encena23({mudo:true,dentro:true,firme:false,dir:[-.3,.52,.95],fundo:0x7d6d59,semente:7,monta(A){
 sala23(5.6,4.4,0xf0e4c8,0x7a4e2e);start()
 // Arcaz comprido, com gavetões, e o crucifixo por cima.
 B(.2,.46,Z0,3.1,.9,.78,0x7a4a2c,true);B(.2,.94,Z0,3.2,.07,.86,0x92603a,true);for(let i=0;i<4;i++)for(let k=0;k<3;k++){const x=-.96+i*.775,y=.2+k*.27;B(x,y,Z0+.4,.7,.23,.03,0x8f5c36,true);for(const j of [-1,1])O(x+j*.16,y,Z0+.43,.045,.045,.04,ouro)}
 B(.3,.982,Z0,1.95,.012,.66,linho,true);B(.3,.9,Z0+.436,1.95,.16,.01,linho);for(let i=0;i<16;i++)B(-.6+i*.12,.835,Z0+.438,.07,.05,.008,linho)
 B(.3,2.05,-2.15,.07,1,.05,0x4a2f20,true);B(.3,2.27,-2.15,.62,.07,.05,0x4a2f20,true);beam(.3,2.3,-2.11,.3,1.9,-2.11,.05,0xeacaa4);for(const j of [-1,1])beam(.3,2.25,-2.11,.3+j*.24,2.3,-2.11,.03,0xeacaa4)
 for(const j of [-1,1]){C(.3+j*1.35,1.02,Z0-.15,.13,.06,.13,ouro,true);C(.3+j*1.35,1.17,Z0-.15,.035,.3,.035,ouro);C(.3+j*1.35,1.42,Z0-.15,.05,.24,.05,0xfdf6e0);flame15(.3+j*1.35,1.6,Z0-.15,.55)}
 // Lavabo de pedra na parede, armário e o quadro das orações.
 B(-2.3,.95,-2.0,.5,.14,.4,0xc9c0ac,true);C(-2.3,.45,-2,.2,.9,.2,0xb9ae99,true);B(-2.3,1.5,-2.16,.34,.5,.08,0xc9c0ac,true);C(-2.3,1.36,-2.08,.03,.03,.12,ouro);B(-2.3,1.02,-1.98,.34,.02,.26,0x9cc3cf)
 B(2.35,1.15,-1.1,.6,2.3,1.5,0x6b4329,true);B(2.04,1.15,-1.1,.03,2.1,.03,0x3d2617);for(const j of [-1,1]){B(2.04,1.15,-1.1+j*.37,.02,1.9,.62,0x82553a,true);O(2.02,1.15,-1.1+j*.08,.05,.05,.05,ouro)}
 B(-1.25,1.75,-2.15,.5,.68,.04,0x7a4e2e,true);B(-1.25,1.75,-2.125,.42,.6,.02,0xf7f0dc);for(let i=0;i<7;i++)B(-1.25,1.95-i*.065,-2.112,.3-(i%3)*.05,.014,.004,0x8a6a55);janela23(.6,2.72);bake()
 A.padre=A.pessoa('celebrante',-1.35,-.72,.5,'',{});A.padre.f.opts.fase=0;A.ac=A.pessoa('coroinha',1.75,-.55,-.7,'',{i:acolytes15.indexOf(s.ch.crew[0])<0?0:acolytes15.indexOf(s.ch.crew[0])})
 for(const [i,k] of ordem.entries()){const g=A.objeto(forma[calice48[k][0]]),[x,z]=lugares[i];g.position.set(X0+x-.18,TY,Z0+z+.06);root.add(g);pecas[k]={g,x:g.position.x,z:g.position.z,k}}
 if(so)for(const p of pecas)p.g.visible=false
 A.posto=A.objeto(veuPosto);A.posto.visible=so;A.posto.position.set(X0,TY,Z0+.04);root.add(A.posto)
 A.pano=new T.Group();root.add(A.pano);A.pano.visible=false
 A.panos=veste48.slice(1).map(([n],i)=>{const g=A.objeto(()=>[
 ()=>{B(0,0,0,.62,.012,.42,linho,true);B(0,.008,0,.012,.002,.08,0xb23a3a);B(0,.008,0,.06,.002,.012,0xb23a3a)},
 ()=>{for(let q=0;q<18;q++){const a=q/18*2*PI;B(sin(a)*.3,-.55,cos(a)*.24,.12,1.1,.012,q%2?linho:0xefe8d6,true,0,a)}for(let q=0;q<18;q++){const a=q/18*2*PI;B(sin(a)*.32,-1.08,cos(a)*.26,.12,.08,.014,0xfffdf6,false,0,a)}},
 ()=>{for(let q=0;q<22;q++){const a=q/22*2*PI,b=(q+1)/22*2*PI;beam(sin(a)*.2,0,cos(a)*.17,sin(b)*.2,0,cos(b)*.17,.02,0xf4ecd0)}for(const j of [-1,1]){beam(j*.03,0,.18,j*.05,-.42,.2,.02,0xf4ecd0);O(j*.05,-.46,.2,.045,.1,.045,0xf4ecd0)}},
 ()=>{for(const j of [-1,1]){B(j*.035,-.17,0,.085,.36,.012,corT,true,0,j*.2);B(j*.035,-.33,.008,.085,.012,.004,ouro,false,0,j*.2)}B(0,-.27,.012,.012,.07,.004,ouro)},
 ()=>{for(const j of [-1,1]){B(j*.1,-.5,.13,.08,1,.012,corT,true);B(j*.1,-.95,.138,.08,.012,.004,ouro);B(j*.1,-.85,.138,.012,.07,.004,ouro);B(j*.1,-.84,.138,.045,.012,.004,ouro)}B(0,0,-.06,.24,.08,.02,corT,true)},
 ()=>{for(const j of [-1,1])B(0,-.5,j*.17,.56,1,.016,corT,true,j*-.05);for(const j of [-1,1])B(j*.23,0,0,.12,.02,.34,corT,true);B(0,-.45,.21,.09,.9,.004,ouro);B(0,-.22,.212,.4,.07,.004,ouro)}][i]());g.visible=false;A.pano.add(g);return g})
 // As vestes esperam dobradas na ponta do arcaz.
 A.dobras=veste48.slice(1).map((_,i)=>{const g=A.objeto(()=>{const c=i===2?0xf4ecd0:i<2?linho:corT;B(0,.02,0,[.3,.36,.16,.1,.14,.42][i],.035,[.22,.3,.16,.26,.3,.32][i],c,true);if(i>2)B(0,.04,0,.02,.004,.12,ouro)});g.position.set(-1.12+.02*i,TY+.0+.036*(5-i),Z0+.05);root.add(g);return g})
 Object.assign(A.foco,so?{w:alta?4.5:5.3,x:-.3,z:-.9,y:Y(1.02)}:{w:alta?2.35:3.2,x:.3,z:Z0,y:TY+(alta?.42:0)})
 // Movimentos do padre em cada peça.
 A.padre.extra=(t,dt)=>{
 const P=A.padre,f=P.f,o=f.opts,k=pro;o.barrete=false;let bow=0
 if(fase==='calice'){f.reach(0,-.09,1.12,.26);f.reach(1,.09,1.12,.26);bow=.12;o.pray=true}
 else if(fase==='veste'&&!fimOk){
 const i=feitas,u=Math.min(1,k),arco=sin(u*PI),beijo=anima?.beijo||0
 if(i===0){const w=.05*sin(t*7)*(anima?.vivo?1:.15);f.reach(0,-.05+w,1.02,.38);f.reach(1,.05-w,1.0,.38);bow=.14}
 else if(i===1){const y=u<.5?1.18+1.0*u:1.68-.42*(u-.5)*2;f.reach(0,-.21,y,.24);f.reach(1,.21,y,.24)}
 else if(i===2){const y=1.95-1.0*u;f.reach(0,-.2-.06*arco,y,.22);f.reach(1,.2+.06*arco,y,.22)}
 else if(i===3){const a=u*2*PI;f.reach(0,-.2+.12*sin(a),1.06,.14+.12*abs(cos(a)));f.reach(1,.2+.12*sin(a),1.06,.14+.12*abs(cos(a)))}
 else if(i===4){f.reach(1,.24,1.1,.32);f.reach(0,-.24+.42*u,1.2-.06*u,.34)}
 else if(i===5){const y=u<.45?1.2+.72*u:1.52-.42*(u-.45);f.reach(0,-.17+.13*max(0,u-.5)*2,y,.24);f.reach(1,.17-.13*max(0,u-.5)*2,y,.24)}
 else if(i===6){const y=1.98-.86*u;f.reach(0,-.3,y,.2);f.reach(1,.3,y,.2)}
 bow+=beijo*.2;o.canta=!!anima?.vivo}
 else if(fimOk){o.pray=true;o.canta=false}
 f.pose&&0;o.bow=bow
 }
 A.ac.extra=(t,dt)=>{const f=A.ac.f;f.opts.pray=fase==='calice'&&!serve;if(serve>0){serve=max(0,serve-dt);const w=sin(min(1,serve)*PI);f.reach(0,-.16,1.02+.12*w,.36);f.reach(1,.16,1.02+.12*w,.36)}else if(fase!=='calice'&&!fimOk){f.reach(0,-.15,1.03,.34);f.reach(1,.15,1.03,.34);f.opts.bow=.06}}
 },quadro(t,dt,A){
 // O cálice sobe peça por peça.
 for(const p of pecas)if(p.vai!=null){p.vai=min(1,p.vai+dt*2.1);const u=p.vai,e=u*u*(3-2*u),k=p.k;p.g.position.set(p.x+(X0-p.x)*e,TY+alt[k]*e+.22*sin(u*PI),p.z+(Z0+.04-p.z)*e);if(u>=1){p.vai=null;if(k===5){p.g.visible=false;A.posto.visible=true;for(const q of pecas)if(q.k<5)q.g.visible=false}if(k===6&&feitas===7)setTimeout(passaVeste,700)}}
 if(anima){
 const i=feitas,g=A.panos[i-1];anima.t+=dt;if(anima.beijo>0)anima.beijo=max(0,anima.beijo-dt*1.6)
 if(anima.fecha){pro=min(1,pro+dt*1.6);if(pro>=1){termina();return}}
 if(g){const P=A.padre,u=pro,y=[0,u<.5?1.3+.95*u:1.78-.36*(u-.5)*2,2.25-.75*u,1.1,1.26-.02*u,u<.5?1.4+.5*u:1.62,2.3-.72*u][i],x=[0,0,0,0,-.24+.5*u,0,0][i],z=[0,.12,0,0,.36,0,0][i],a=P.a;A.pano.position.set(P.x+cos(a)*x+sin(a)*z,y,P.z-sin(a)*x+cos(a)*z);A.pano.rotation.set(i===1?.5*(u<.5?1:-1):0,a,0,'YXZ');A.pano.scale.set(1,i===2?.35+.95*u:i===6?.5+.5*u:1,1);A.pano.visible=u>.02&&u<.97}
 }}},()=>{ui.remove();sac48=null;if(troca)return armario(s.form,()=>sacristia48(true),'casula');if(!leva)return;startMass()})
 if(!cena){return}
 const A=cena.api;ui.dataset.k='1';document.body.append(ui);sac48={ui,acaba:cena.acaba}
 const tela=(x,y,z)=>{const v=new V(x,y,z).project(cam);return [(v.x+1)*innerWidth/2,(1-v.y)*innerHeight/2]}
 // --- O cálice
 function pontos(){
 const c=$u('.pts48');c.innerHTML='';for(const p of pecas){const b=document.createElement('button');b.type='button';b.innerHTML='<span>'+calice48[p.k][1]+'</span>';b.onclick=()=>toca(p,b);c.append(b);p.b=b}
 (function segue(){if(!ui.isConnected||fase!=='calice')return;for(const p of pecas)if(!p.ok){const [x,y]=tela(p.x,TY+.02,p.z);p.b.style.left=x+'px';p.b.style.top=y+'px'}requestAnimationFrame(segue)})()
 }
 function toca(p,b){
 if(p.ok)return
 if(p.k!==feitas){erro++;sound15('bad');b.classList.remove('nao');void b.offsetWidth;b.classList.add('nao');diz(p.k>feitas?'<b>Ainda não.</b> '+['Tudo começa pelo cálice.','O que enxuga o cálice vai logo por cima dele.','Agora, o prato de ouro.','A hóstia vai antes do que a cobre.','Um quadrado de linho protege a hóstia.','Falta cobrir tudo com a cor do dia.','A bolsa é a última.'][feitas]:'Esta já está no lugar.');return}
 p.ok=true;p.vai=0;b.remove();serve=1;feitas++;organ15(mode15[(feitas-1)%9],.45,.13);diz(calice48[p.k][2]);conta()
 }
 const conta=()=>{fita(fase==='calice'?'Preparar o cálice':veste48[Math.min(6,feitas)][0],fase==='calice'?'Monte na ordem certa, '+feitas+' de 7':fimOk?'O padre está pronto':veste48[feitas][1])}
 // --- As vestes
 function passaVeste(){
 if(fase!=='calice'||!ui.isConnected)return;prep17=clamp(1-erro/7,0,1);fase='veste';feitas=0;$u('.pts48').innerHTML='';for(const p of pecas)p.g.visible=false;A.posto.visible=true
 const P=A.padre;P.rota=[[-.55,-.62]];A.ac.rota=[[.55,-.5]];A.ac.mira=[-.6,-.6];Object.assign(A.foco,{w:alta?4.5:5.3,x:-.3,z:-.75,y:Y(1.02)});setTimeout(()=>{P.mira=[-1.4,2.4];escolhe()},900)
 }
 function escolhe(){
 if(!ui.isConnected)return;pro=0;anima=null;conta()
 const pe=$u('.pe48 div');if(feitas===0){diz('O acólito derrama a água.');pe.innerHTML='';return gesto()}
 diz('Qual peça vem agora?');const l=[1,2,3,4,5,6].filter(i=>i>=feitas).sort((a,b)=>daily7(4900+a*5+s.masses*3)-daily7(4900+b*5+s.masses*3))
 pe.innerHTML='';for(const i of l){const b=document.createElement('button');b.type='button';b.className='peca48';b.innerHTML='<canvas width=195 height=212></canvas><span>'+veste48[i][0]+'</span>';Elenco.amostra(b.firstChild,i-1,R);b.onclick=()=>{if(i!==feitas){erros++;sound15('bad');b.classList.remove('nao');void b.offsetWidth;b.classList.add('nao');return diz('<b>Antes vem outra.</b> '+['','O linho que cobre os ombros é o primeiro.','Agora a túnica branca até os pés.','A alva pede um cordão na cintura.','Uma faixa pequena vai no braço esquerdo.','A estola vai por baixo da casula.',''][feitas])}pe.innerHTML='';A.dobras[i-1].visible=false;gesto()};pe.append(b)}
 }
 // O jogador acompanha o caminho com o dedo, e o padre veste a peça no mesmo ritmo.
 function gesto(){
 const q=veste48[feitas],svg=$u('.gesto48'),P=A.padre;anima={t:0,vivo:true,beijo:[1,4,5].includes(feitas)?1:0};pro=0;diz(q[2]);serve=1
 let L=null,comp=0,ponto=0,pega=false,desvio=0,n=0,solta=0,vale=true
 const fundo=svg.querySelector('.fundo48'),feito=svg.querySelector('.feito48'),bola=svg.querySelector('circle')
 function traca(){const [cx,cy]=tela(P.x,q[4],P.z),[,ty]=tela(P.x,q[4]+1,P.z),u=Math.max(70,(cy-ty)*.86),pts=q[3].map(([a,b])=>[cx+a*u*1.25,cy-b*u*.92]);let d='M'+pts[0];for(let i=1;i<pts.length-1;i++){const m=[(pts[i][0]+pts[i+1][0])/2,(pts[i][1]+pts[i+1][1])/2];d+='Q'+pts[i]+' '+(i===pts.length-2?pts[i+1]:m)}if(pts.length===2)d+='L'+pts[1]
 fundo.setAttribute('d',d);feito.setAttribute('d',d);L=fundo;comp=L.getTotalLength();feito.style.strokeDasharray=comp;feito.style.strokeDashoffset=comp-ponto;const p=L.getPointAtLength(ponto);bola.setAttribute('cx',p.x);bola.setAttribute('cy',p.y)}
 svg.classList.add('on')
 ;(function segue(){if(!vale||!ui.isConnected)return;traca();requestAnimationFrame(segue)})()
 const move=e=>{if(!pega||!L)return;const x=e.clientX,y=e.clientY;let m=1e9,at=ponto;for(let d=0;d<=comp*.16;d+=3){const p=L.getPointAtLength(min(comp,ponto+d)),k=Math.hypot(p.x-x,p.y-y);if(k<m){m=k;at=min(comp,ponto+d)}}if(m<64){ponto=at;desvio+=m;n++;pro=ponto/comp*.92;if(navigator.vibrate&&n%14===0)navigator.vibrate(4)}if(ponto>=comp-9)fecha()}
 function fecha(){if(!vale)return;vale=false;pega=false;svg.classList.remove('on');for(const [k,f] of evs)svg.removeEventListener(k,f);const bem=desvio/Math.max(1,n)<17&&solta<2;certo+=bem?1:0;anima.fecha=true;ring15(760+feitas*70,.12);sound15(bem?'good':'tick')}
 const evs=[['pointerdown',e=>{e.preventDefault();const p=L.getPointAtLength(ponto);if(Math.hypot(p.x-e.clientX,p.y-e.clientY)<78){pega=true;try{svg.setPointerCapture(e.pointerId)}catch(x){}move(e)}}],['pointermove',move],['pointerup',()=>{if(pega){pega=false;solta++}}],['pointercancel',()=>{pega=false}]];for(const [k,f] of evs)svg.addEventListener(k,f)
 gesto.auto=()=>{ponto=comp;pro=.6;fecha()}
 }
 function termina(){A.pano.visible=false;for(const g of A.panos)g.visible=false;A.padre.f.opts.fase=min(6,feitas);feitas++;anima=null;pro=0;if(feitas>6)return pronto();for(const [i,g] of A.panos.entries())g.visible=i===feitas-1;escolhe()}
 function pronto(pulou){fimOk=true;feitas=6;A.padre.f.opts.fase=6;for(const g of A.dobras)g.visible=false;vestScore=pulou?0:max(1,6+certo*(s.form===2?3:2)+6-erros*2);fita('O padre está pronto',pulou?'':certo>=6?'Vestido com todo o recolhimento':'Introíbo ad altáre Dei');diz(pulou?'':'Mãos postas e silêncio: a Missa vai começar.');Object.assign(A.foco,{w:3.9,x:-.4,z:-.7,y:Y(1)});organ15(262,1.4,.12);organ15(392,1.4,.1,.1)
 rodape()}
 function rodape(){const pe=$u('.pe48 div');pe.innerHTML='';const b=document.createElement('button');b.type='button';b.className='vai48';b.innerHTML=icon('church')+'Entrar para a Missa';b.onclick=()=>{leva=1;cena.acaba()};pe.append(b);icons()}
 const alto=document.createElement('div');alto.className='alto48';alto.innerHTML='<button type=button class=troca48>'+icon('shirt')+'Trocar a casula</button><button type=button class=pula48>'+icon('fast-forward')+'Avançar</button>';ui.append(alto)
 alto.querySelector('.troca48').onclick=()=>{troca=true;cena.acaba()}
 alto.querySelector('.pula48').onclick=()=>{if(fimOk){leva=1;return cena.acaba()}if(fase==='calice'){prep17=0;erro=7;passaVeste();return}$u('.gesto48').classList.remove('on');anima=null;A.pano.visible=false;pronto(true)}
 icons();conta()
 if(so){A.padre.x=-.55;A.padre.z=-.62;A.ac.x=.55;A.ac.z=-.5;A.ac.mira=[-.6,-.6];A.padre.mira=[-1.4,2.4];for(const [i,g] of A.panos.entries())g.visible=false;setTimeout(escolhe,500)}
 else{prep17=0;diz('Toque nas peças, na ordem em que se monta o cálice.');pontos()}
 sac48.faz=()=>{if(fase==='calice'){const p=pecas.find(p=>p.k===feitas);p&&toca(p,p.b)}else if(anima?.vivo&&!anima.fecha)gesto.auto();else $u('.peca48')&&[...ui.querySelectorAll('.peca48')].find(b=>b.innerText.trim()===veste48[feitas][0])?.click()}
}
altar17=()=>sacristia48()
vestments=()=>sacristia48(true)
