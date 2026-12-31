// As procissões saem da igreja e dão a volta na chácara de verdade, desviando do que o jogador construiu.
let pausa45=false,portas48=null
// Uma folha de porta. Na procissão dos Ramos ela fica solta, para começar fechada e abrir de verdade.
function folha48(aberta,fechada,fn){if(portas48)portas48.push({m:transform12.clone(),aberta,fechada,fn});else{const v=transform12;transform12=v.clone().multiply(new T.Matrix4().makeRotationY(aberta));try{fn()}finally{transform12=v}}}
/* ---------- O caminho ---------- */
function trilho45(){
 const g=crowd16.grid??=grid16(),W=g.W,H=g.H,livre=new Uint8Array(W*H),cel=(i,j)=>i<0||j<0||i>=W||j>=H?0:g.cost[j*W+i]>0
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){let n=0;for(let v=-1;v<=1;v++)for(let u=-1;u<=1;u++)n+=cel(i+u,j+v)?1:0;livre[j*W+i]=n===9?2:cel(i,j)&&n>=6?1:0}
 const ch=church(),[dx,dz]=door(),R=ch.r||0,[w,l]=s.blocks?[Math.max(...bounds12().map((v,i)=>i%2?0:Math.abs(v))),Math.max(...bounds12().map((v,i)=>i%2?Math.abs(v):0))]:half(),m=3.6
 const mundo=(x,z)=>{const [a,b]=coords(x,z,R);return [ch.x+a,ch.z+b]},alvo=[mundo(0,l+3.4),mundo(w+m,l+3),mundo(w+m,-l-m),mundo(-w-m,-l-m),mundo(-w-m,l+3),mundo(0,l+3.4)]
 const perto=(x,z,r=7)=>{const I=Math.round((x-g.X)/g.step),J=Math.round((z-g.Z)/g.step);let b=-1,q=1e9;for(let v=-r;v<=r;v++)for(let u=-r;u<=r;u++){const i=I+u,j=J+v;if(i<1||j<1||i>=W-1||j>=H-1)continue;const k=livre[j*W+i];if(!k)continue;const d=u*u+v*v+(k===1?9:0);if(d<q){q=d;b=j*W+i}}return b}
 function rota(a,b){
 const d=new Float32Array(W*H).fill(1e9),de=new Int32Array(W*H).fill(-1),fila=[[0,a]];d[a]=0;let voltas=0
 while(fila.length&&voltas++<40000){let m=0;for(let k=1;k<fila.length;k++)if(fila[k][0]<fila[m][0])m=k;const [c,n]=fila.splice(m,1)[0];if(n===b)break;if(c>d[n]+1e-3)continue;const i=n%W,j=(n-i)/W
 for(const [u,v] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const k=(j+v)*W+i+u;if(i+u<0||j+v<0||i+u>=W||j+v>=H||!livre[k]||u&&v&&(!livre[j*W+i+u]||!livre[(j+v)*W+i]))continue;const e=d[n]+(u&&v?1.414:1)*(livre[k]===2?1:3);if(e<d[k]-1e-3){d[k]=e;de[k]=n;fila.push([e,k])}}}
 if(d[b]>1e8)return null;const l=[];for(let n=b;n>=0;n=de[n])l.push(n);return l.reverse()
 }
 const cels=[];let at=perto(...alvo[0]);if(at<0)return null;cels.push(at)
 for(const q of alvo.slice(1)){const b=perto(...q);if(b<0||b===at)continue;const r=rota(at,b);if(!r)continue;cels.push(...r.slice(1));at=b}
 let P=cels.map(n=>[g.X+(n%W)*g.step,g.Z+Math.floor(n/W)*g.step]);if(P.length<14){P=[];for(let i=0;i<=40;i++)P.push([dx+Math.sin(i/40*6.283)*5,dz+3.5+(1-Math.cos(i/40*6.283))*2.4])}
 // Cantos arredondados e passo uniforme.
 P=P.filter((_,i)=>i%3===0||i===P.length-1);for(let k=0;k<3;k++){const q=[P[0]];for(let i=0;i<P.length-1;i++){const [a,b]=[P[i],P[i+1]];q.push([a[0]*.75+b[0]*.25,a[1]*.75+b[1]*.25],[a[0]*.25+b[0]*.75,a[1]*.25+b[1]*.75])}q.push(P.at(-1));P=q}
 const saida=[dx,dz-1.2];P.unshift(saida);P.push(saida)
 const S=[0];for(let i=1;i<P.length;i++)S.push(S[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]))
 return {L:S.at(-1),em(d){d=clamp(d,0,S.at(-1)-.001);let a=0,b=S.length-1;while(b-a>1){const m=(a+b)>>1;S[m]<=d?a=m:b=m}const u=(d-S[a])/(S[b]-S[a]||1),[p,q]=[P[a],P[b]];return [p[0]+(q[0]-p[0])*u,p[1]+(q[1]-p[1])*u]},rumo(d){const [a,b]=[this.em(d-.5),this.em(d+.5)];return Math.atan2(b[0]-a[0],b[1]-a[1])}}
}
/* ---------- Objetos da procissão ---------- */
function palio45(){
 const a=.92,b=.98,h=2.92;for(const i of [-1,1])for(const j of [-1,1]){C(i*a,h/2+.1,j*b,.045,h-.2,.045,0xd2a548,true);O(i*a,h+.17,j*b,.11,.15,.11,0xe2b654)}
 for(let i=0;i<9;i++)B(-a+.02+i*(2*a-.04)/8,h+.03+.12*Math.sin(i/8*Math.PI),0,.27,.03,2*b+.06,i%2?0xfaf6ea:0xf3e7c6)
 for(const j of [-1,1]){B(0,h-.1,j*(b+.03),2*a+.1,.3,.03,0xfaf6ea,true);B(0,h+.03,j*(b+.05),2*a+.1,.035,.02,0xd2a548);for(let i=0;i<14;i++)B(-a+.07+i*(2*a-.14)/13,h-.28,j*(b+.035),.09,.07,.02,0xd2a548);O(0,h-.1,j*(b+.05),.2,.2,.02,0xd2a548);B(0,h-.1,j*(b+.062),.03,.12,.01,0xfaf6ea);B(0,h-.08,j*(b+.062),.09,.03,.01,0xfaf6ea)}
 for(const i of [-1,1]){B(i*(a+.03),h-.1,0,.03,.3,2*b+.1,0xfaf6ea,true);B(i*(a+.05),h+.03,0,.02,.035,2*b+.1,0xd2a548);for(let k=0;k<18;k++)B(i*(a+.035),h-.28,-b+.07+k*(2*b-.14)/17,.02,.07,.09,0xd2a548)}
}
function andor45(p){Acervo48.andor(p)}
function cruzProc45(velada){C(0,1.05,0,.045,2.1,.045,0x9b6b3a,true);O(0,2.1,0,.12,.14,.12,0xd2a548);if(velada){O(0,2.45,0,.42,.66,.1,0x6a4583,true);B(0,2.5,.052,.03,.36,.01,0xc9a24e)}else{B(0,2.45,0,.06,.66,.05,0xd2a548,true);B(0,2.53,0,.42,.06,.05,0xd2a548,true);beam(0,2.56,.035,0,2.3,.035,.045,0xeacaa4);for(const j of [-1,1])beam(0,2.53,.035,j*.17,2.56,.035,.025,0xeacaa4)}}
function estandarte45(){return Insignias48.estandarte(null)}
const PROC45={
 corpus:{h:10,t:['Procissão de Corpus Christi','Pange, lingua, gloriósi Córporis mystérium'],santissimo:true,tapete:true,ordens:[['Entoar o Pange lingua','music','Todos cantam'],['Incensar o Santíssimo','cloud','O turiferário segue na frente'],['Dar a bênção na estação','sun','Todos se ajoelham',1],['Entoar o Lauda Sion','music',''],['Dar a bênção final','sun','Todos se ajoelham',1]]},
 pascoa:{h:6.6,t:['Procissão da Ressurreição','Surréxit Dóminus vere, allelúia'],santissimo:true,ordens:[['Repicar os sinos','bell','',2],['Entoar o Regina cæli','music','Allelúia'],['Dar a bênção','sun','Todos se ajoelham',1],['Entoar o Aleluia','music','Allelúia']]},
 padroeiro:{h:17.7,get t(){const p=padroeiro45();return ['Procissão de '+p.n,'Os homens levam o andor e as mulheres respondem à ladainha']},andor:true,velas:true,ordens:[['Entoar o hino','music','Todos cantam'],['Puxar a ladainha','book-open','Ora pro nobis'],['Parar na estação','hand','Todos se ajoelham',1],['Rezar o terço','cross','Ave María, grátia plena'],['Dar a bênção final','hand','',1]]},
 ramos:{h:9,t:['Procissão dos Ramos','Púeri Hebræórum, portántes ramos olivárum'],ramos:true,ordens:[['Entoar o Glória, laus','music','Glória, laus et honor'],['Erguer os ramos','palmtree','Hosánna in excélsis',3],['Entoar o Hosana','music','']]}}

/* ---------- A cena ---------- */
function fora45(tipo,fim){
 const cfg=PROC45[tipo],velho=root,g0={objs,char,room,showYard,ac,az,seed,h:massHour15,grid:crowd16.grid,fields:crowd16.fields,folk:folk16.visible,zoom:cam.zoom},R=rito45,cor=R?.cor??0
 pausa45=true;const film=document.querySelector('.film');if(film)film.style.display='none'
 velho.visible=false;root=new T.Group();scene.add(root);room=false;showYard=false;massHour15=cfg.h;crowd16.grid=null;crowd16.fields=new Map();
 const tr=trilho45(),alto45=Paisagem28.arvore
 // As árvores rente ao caminho ficam baixas durante a procissão, para não esconder ninguém.
 if(tr)Paisagem28.arvore=(x,z,k,...o)=>{let m=99;if(Math.abs(x)+Math.abs(z)>.1)for(let d=0;d<tr.L;d+=1.5){const [a,b]=tr.em(d);m=Math.min(m,Math.hypot(a-x,b-z))}return alto45(x,z,m<8.5?k*(.26+.05*Math.max(0,m-3)):k,...o)}
 portas48=cfg.ramos?[]:null;let portoes=[];try{rebuild()}finally{Paisagem28.arvore=alto45;portoes=portas48||[];portas48=null}
 for(const p of portoes){const m=objeto45(p.fn),g=new T.Group(),ch=church();g.matrixAutoUpdate=false;g.matrix.makeRotationY((ch.r||0)*Math.PI/2).setPosition(ch.x,0,ch.z).multiply(p.m);g.add(m);root.add(g);p.g=m;m.position.set(0,0,0);m.rotation.y=p.aberta}
 let porta=0,portaV=0,golpe=0,paraP=1e9;;char.visible=false;folk16.visible=false;for(const m of root.children)if(m.userData.waiting)m.visible=false
 const gente=[],grupos=[],soltos=[],ui=document.createElement('section');ui.className='proc45';ui.innerHTML='<div class="navy ribbon">'+cfg.t[0]+'<small>'+cfg.t[1]+'</small></div><i class=tira45><u></u></i><button type=button class=skip15>Avançar '+icon('fast-forward')+'</button>';document.body.append(ui);icons()
 const luz=(x,y,z,k=.5)=>{const h=chama45(x,y,z,k);return h}
 // Quem vai na procissão, de frente para trás: [distância, lado].
 const poe=(kind,id,s,l,o={})=>{const f=figure(kind,id,root,!!o.extra);f.g.userData.proc=1;Object.assign(f.opts,{covered:kind===4&&woman15(id),descoberto:true,semChapeu:true,cor,...o.opts});const p={f,s,l,k:0,K:0,passo:Math.random()*4,...o};gente.push(p);return p}
 const grupo=(fn,s,luzes=[])=>{const g=typeof fn==='function'?objeto45(fn):fn;for(const q of luzes)g.add(luz(...q));if(g.parent!==root)root.add(g);grupos.push({g,s});return g}
 const ac8=[...s.ch.crew,...acolytes15],livres=s.ch.people.map((_,i)=>i).filter(i=>!acolytes15.includes(i)),ativos=[...new Set([...(s.ch.volta26?.ativos||[]),...livres])].filter(i=>livres.includes(i)),vozes=cantores30().slice(0,6),sobra=ativos.filter(i=>!vozes.includes(i)),homens=sobra.filter(i=>!woman15(i)&&i%9!==4),mulheres=sobra.filter(i=>woman15(i)&&i%9!==4),max=Math.round(clamp(turnout()/3,5,9))
 let S0=0;const cr=poe(2,ac8[0],S0,0);cr.leva=grupo(()=>cruzProc45(cfg.ramos),S0);cr.dz=.3;for(const j of [-1,1])poe(2,ac8[j>0?1:2],S0+.25,j*.72,{opts:{objeto:'tocha'}})
 S0+=1.25;const est=tipo==='padroeiro'?poe(4,homens[max+4],S0,0,{extra:true}):null;if(est){est.leva=grupo(estandarte45(padroeiro45().n),S0);est.dz=.3;S0+=1.3}
 const tur=poe(2,ac8[3],S0,cfg.santissimo?0:.0,{opts:{objeto:'turibulo'}});S0+=1.9
 const padre=poe(1,0,S0,0,{opts:cfg.santissimo?{veu:true,segura:{ostensorio:[0,1.36,.36]}}:{}})
 if(cfg.santissimo){grupo(palio45,S0);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([l,d],i)=>poe(4,homens[i],S0+d*.98,l*1.22,{extra:true,vara:l}));S0+=2.3}
 else if(cfg.andor){S0+=2;const pd=padroeiro45();grupo(()=>andor45(pd),S0);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([l,d],i)=>poe(4,homens[i],S0+d*1.2,l*.42,{extra:true,ombro:l}));S0+=2.5}
 else S0+=1.4
 vozes.forEach((id,i)=>poe(4,id,S0+Math.floor(i/2)*.95,(i%2?-1:1)*.5,{extra:true,canto:true}));S0+=Math.ceil(vozes.length/2)*.95+.5
 homens.slice(4,4+max).forEach((id,i)=>poe(4,id,S0+Math.floor(i/2)*1.02+(i%2)*.12,(i%2?-1:1)*.56,{extra:true,povo:true}));S0+=Math.ceil(max/2)*1.02+.4
 mulheres.slice(0,max).forEach((id,i)=>poe(4,id,S0+Math.floor(i/2)*1.02+(i%2)*.12,(i%2?-1:1)*.56,{extra:true,povo:true}));S0+=Math.ceil(max/2)*1.02
 // Ramos ou velas nas mãos.
 for(const p of gente){if(cfg.ramos&&(p.povo||p.canto||p===padre)){const g=objeto45(()=>{C(0,.28,0,.016,.7,.016,0x8c9a4c);for(let i=0;i<8;i++)for(const j of [-1,1])beam(0,.18+i*.06,0,j*(.13-.008*i),.27+i*.062,.02,.02,i%2?0x7f9a55:0x92a95c)});p.f.g.children[0].add(g);p.mao=g}
 if(cfg.velas&&p.povo){const g=objeto45(()=>C(0,.06,0,.03,.3,.03,0xfbf3dc,true)),f=chamaViva45();f.position.y=.25;g.add(f,luz(0,.26,0,.42));p.f.g.children[0].add(g);p.mao=g}}
 // Tapete de pétalas e serragem no caminho.
 if(cfg.tapete||tipo==='padroeiro'||tipo==='pascoa'){const n=Math.floor(tr.L/(cfg.tapete?.42:.9)),geo=new T.CircleGeometry(.09,6);geo.rotateX(-Math.PI/2);const m=new T.InstancedMesh(geo,new T.MeshLambertMaterial(),n*(cfg.tapete?9:3)),o=new T.Object3D(),c=new T.Color();let k=0;for(let i=0;i<n;i++){const d=2.4+i*(tr.L-4.8)/n,[x,z]=tr.em(d),a=tr.rumo(d),q=cfg.tapete?9:3;for(let j=0;j<q;j++){const l=cfg.tapete?(j-4)*.17:(Math.random()-.5)*1.6,e=(Math.random()-.5)*.3;o.position.set(x+Math.cos(a)*l+Math.sin(a)*e,.135+Math.random()*.004,z-Math.sin(a)*l+Math.cos(a)*e);o.rotation.y=Math.random()*3;o.scale.setScalar(cfg.tapete?1.05:.55+Math.random()*.5);o.updateMatrix();m.setMatrixAt(k,o.matrix);const f=Math.abs(j-4),cc=cfg.tapete?f===4?0xf6ecd2:f===3?0x7a2f38:Math.floor(i/3)%3===0&&f<2?0xe2b654:Math.floor(i/3)%3===1&&f<1?0xfaf6ea:f===2?0xe2b654:[0x3f7d5a,0x4f6f9c][Math.floor(i/9)%2]:[0xf6ecd2,0xd86b6b,0xe9b7c0][j%3];m.setColorAt(k++,c.set(cc))}}m.receiveShadow=true;m.userData.custom=true;root.add(m);soltos.push(m)}
 const fumo=[],nev=nevoa23();function incenso(x,y,z){let p=fumo.find(p=>p.t>=p.d);if(!p){if(fumo.length>=20)return;p={m:new T.Sprite(new T.SpriteMaterial({map:nev,transparent:true,depthWrite:false,opacity:0}))};root.add(p.m);fumo.push(p)}Object.assign(p,{x,y,z,t:0,d:2+Math.random(),u:Math.random()*6})}
 // A fila começa dentro da igreja e só a parte de fora aparece.
 const vel=clamp((tr.L+S0)/46,.78,1.15);let d=fora45.em??-.6,v=0,V=0,vivo=true,ant=performance.now(),t=0,at=-1,parada=0,ergue=0,falta=[],bate=null
 const total=tr.L,N=cfg.ordens.length,marcos=cfg.ordens.map((_,i)=>total*(.14+.74*i/Math.max(1,N-1))),fita=(a,b='')=>{ui.querySelector('.ribbon').innerHTML=a+(b?'<small>'+b+'</small>':'')}
 const giro={A:null,a:null},foco={x:0,z:0,w:12},vista={x:0,z:0,w:17};{const [x,z]=tr.em(1);vista.x=foco.x=x;vista.z=foco.z=z}
 ordem45('Começar a procissão',{ic:'footprints',seg:2.4,lat:'Procedámus in pace',cb(){V=vel;ring15(880,.12);ring15(660,.1,.3)}})
 function manda(i){const [tx,ic,lat,ef]=cfg.ordens[i];ordem45(tx,{ic,lat,seg:2.6,cb(n){fita(tx,lat||cfg.t[1]);if(ic==='music')[0,2,4,2].forEach((k,j)=>organ15(mode15[k],.8,.07,j*.42));if(ef===1){V=0;parada=6.2;for(const p of gente)if(p!==padre&&!p.vara&&!p.ombro&&!p.leva)p.K=1}if(ef===2)repica45(12);if(ef===3){ergue=4;organ15(523,1.2,.1)}if(ic==='cloud')for(let k=0;k<6;k++)falta.push(t+k*.3)}})}
 function acaba(){
 if(!vivo)return;vivo=false;ui.remove();for(const p of gente)discard(p.f.g);for(const p of fumo)p.m.material.dispose();for(const m of soltos){m.geometry.dispose();m.material.dispose()}discard(root)
 root=velho;velho.visible=true;({objs,char,room,showYard,ac,az,seed}=g0);massHour15=g0.h;crowd16.grid=g0.grid;crowd16.fields=g0.fields;folk16.visible=g0.folk;char.visible=false;placeLamps15();light15();const lv=20;Object.assign(sun.shadow.camera,{left:-lv,right:lv,bottom:-lv,top:lv});sun.shadow.camera.updateProjectionMatrix();sun.position.set(-32,53,24);gl.shadowMap.needsUpdate=true
 if(film)film.style.display='';pausa45=false;fim?.()
 }
 ui.querySelector('.skip15').onclick=acaba
 function passo(dt){
 t+=dt;if(parada>0){parada-=dt;if(parada<=0){V=vel;for(const p of gente)p.K=0}}ergue=Math.max(0,ergue-dt)
 v+=(V-v)*Math.min(1,dt*1.6);d+=v*dt;if(cfg.ramos&&bate&&!portaV)d=Math.min(d,paraP)
 porta+=((portaV?1:0)-porta)*Math.min(1,dt*2.2);for(const p of portoes)p.g.rotation.y=p.fechada+(p.aberta-p.fechada)*(bate?porta:1-clamp((d-Math.min(S0,total-7))/2.5,0,1));golpe=Math.max(0,golpe-dt*2.4)
 while(at+1<N&&d>marcos[at+1]){at++;manda(at)}
 for(const p of gente){
 const q=d-p.s,anda=q>0&&q<total?clamp(v/.9,0,1):0,[x,z]=tr.em(q),a=tr.rumo(clamp(q,.6,total-.6));p.l0=(p.l0??p.l*.3)+((q<1.6||q>total-1.8?p.l*.35:p.l)-(p.l0??p.l*.3))*Math.min(1,dt*2)
 p.passo+=v*dt*5.4;p.k+=clamp(p.K-p.k,-dt*1.3,dt*1.3);const X=x+Math.cos(a)*p.l0,Z=z-Math.sin(a)*p.l0,Y=.12,f=p.f;f.g.visible=q>.35&&q<total-.35;p.a=p.a==null?a:p.a+Math.atan2(Math.sin(a-p.a),Math.cos(a-p.a))*Math.min(1,dt*6)
 const ben=p===padre&&parada>0?Math.sin(clamp((6.2-parada-1)/4,0,1)*Math.PI):0;f.g.position.set(X,Y,Z);f.g.rotation.y=p.a+(ben?.0:0);f.pose(p.k,.55,p.povo?.1:.04,p.passo,p.k>.1?0:anda)
 f.opts.canta=!!p.canto&&V>0||p===padre&&!cfg.santissimo&&V>0&&t%7<3
 if(p===padre&&cfg.santissimo){const u=clamp((6.2-parada-1)/4,0,1),cz=parada>0?u<.5?[0,.2*Math.sin(u*2*Math.PI)]:[.24*Math.sin((u-.5)*4*Math.PI),.1]:[0,0];f.opts.segura={ostensorio:[cz[0],1.36+cz[1],.36]}}
 else if(p===padre&&ben)f.reach(0,-.1+.2*Math.sin(t*2),1.4+.2*ben,.38)
 if(p.vara){f.reach(p.vara>0?0:1,-.27*p.vara,1.42,.1);f.reach(p.vara>0?1:0,-.2*p.vara,1.12,.2)}
 if(p.ombro)f.reach(p.ombro>0?1:0,p.ombro*.04,1.34,.1)
 const gol=p===cr&&golpe>0?Math.sin(Math.min(1,golpe)*Math.PI):0;if(p.leva){const e=f.alma&&f.opts?p.esc??=f.g.children[0].scale.y:1,a=.42*gol,z0=(p.dz+.1*gol)/e;f.opts.cabo={de:[0,.22*gol/e,z0],ate:[0,(.22*gol+Math.cos(a))/e,z0-Math.sin(a)/e],maos:[1.28/e,1/e]}}
 if(p.mao){
 // A mão fecha em volta do cabo, e o ramo (ou a vela) fica exatamente entre os dedos.
 const up=ergue>0&&cfg.ramos?.42*Math.sin(Math.min(1,ergue)*Math.PI/2):0,q=cfg.ramos?.06*Math.sin(p.passo*.5+p.s):0,j=cfg.ramos?1:0,sg=j?1:-1,y=1.0+up-.34*p.k,z=.3-up*.2,x=sg*.13
 f.opts.cabo={de:[x,y-.2,z-.03],ate:[x+sg*(.04+q),y+.8,z+.08],maos:j?[null,.2]:[.2,null]};p.mao.position.set(x+sg*.008,y,z-.01);p.mao.rotation.set(.1,0,-sg*(.04+q))}
 if(p.leva){const s1=Math.sin(p.a),c1=Math.cos(p.a);p.leva.rotation.set(-.42*gol,p.a,0,'YXZ');p.leva.position.set(X+s1*(p.dz+.1*gol),Y+.12+.22*gol,Z+c1*(p.dz+.1*gol));p.leva.visible=f.g.visible}
 if(p===tur&&f.g.visible&&Math.random()<dt*3)incenso(X+Math.sin(p.a)*.3,Y+.6,Z+Math.cos(p.a)*.3)
 }
 while(falta.length&&falta[0]<t){falta.shift();const g=padre.f.g.position;incenso(g.x+(Math.random()-.5),1.2,g.z+(Math.random()-.5))}
 for(const q of grupos){if(gente.some(p=>p.leva===q.g))continue;const e=d-q.s,[x,z]=tr.em(e),a=tr.rumo(clamp(e,.6,total-.6));q.a=q.a==null?a:q.a+Math.atan2(Math.sin(a-q.a),Math.cos(a-q.a))*Math.min(1,dt*6);q.g.position.set(x,.12+(cfg.andor?.012*Math.sin(d*5.4):0),z);q.g.rotation.y=q.a;q.g.visible=e>1.4&&e<total-1.4}
 for(const p of fumo){if(p.t>=p.d){p.m.visible=false;continue}p.t+=dt;const u=p.t/p.d;p.m.visible=true;p.m.position.set(p.x+Math.sin(p.u+u*4)*.14*u,p.y+u*1.4,p.z);p.m.scale.setScalar(.2+u*.6);p.m.material.opacity=.3*Math.sin(Math.min(1,u*1.15)*Math.PI)}
 const meio=clamp(d-padre.s-(V&&d<total*.9?1.2:0),.8,total-.8),[x,z]=tr.em(meio);foco.x=x;foco.z=z;{const c=church(),a=Math.atan2(x-c.x,z-c.z)+(bate&&cfg.ramos?1.02:t<3?-.6:.55);giro.A=giro.A==null?a:giro.A+Math.atan2(Math.sin(a-giro.A),Math.cos(a-giro.A))}if(bate&&cfg.ramos){const [a,b]=tr.em(total-1.6);foco.x=a;foco.z=b}foco.w=bate&&cfg.ramos?6.6:parada>0?8.4:t<4?11:t%22<12?12.5:16.5
 ui.querySelector('.tira45 u').style.width=clamp(d/(total+padre.s)*100,0,100)+'%'
 if((cfg.ramos?d>total-3.4:d>total+padre.s+(cfg.andor?3.4:cfg.santissimo?2:1))&&!bate){bate=true
 if(cfg.ramos){paraP=total-1.1;V=.55;let k=0;const toc=()=>{if(!vivo)return;if(k===3){fita('A porta se abre','Et introíbit Rex glóriæ');ring15(880,.14);portaV=1;setTimeout(()=>{V=vel*1.1},900);return setTimeout(acaba,5200)}k++;ordem45('Bater à porta com a cruz',{ic:'door-closed',seg:1.9,lat:k+'ª vez, Attóllite portas',cb(){golpe=1;setTimeout(()=>{tone15(110,.3,'triangle',.28);tone15(70,.35,'sine',.3)},260);setTimeout(toc,1100)}})};fita('A porta fechada','O subdiácono bate com o pé da cruz');setTimeout(toc,2600)}
 else{fita('De volta à igreja',cfg.t[1]);setTimeout(acaba,1500)}}
 }
 function camera(dt){const k=1-Math.exp(-dt*1.7);giro.a=giro.a==null?giro.A:giro.a+(giro.A-giro.a)*(1-Math.exp(-dt*.75));dir.set(Math.sin(giro.a)*.95,.56,Math.cos(giro.a)*.95).normalize();for(const i in foco)vista[i]+=(foco[i]-vista[i])*k;const r=innerWidth/innerHeight,w=Math.max(vista.w*(r<1?.62:1),vista.w*.5*r),h=w/r,dy=h*(r<1?.08:.09);Object.assign(cam,{left:-w/2,right:w/2,top:h/2-dy,bottom:-h/2-dy,near:.1});const c=new V3(vista.x,.9,vista.z);cam.position.copy(c).addScaledVector(dir,70);cam.lookAt(c);cam.updateProjectionMatrix();cam.updateMatrixWorld()}
 const V3=T.Vector3,dir=new V3(-.62,.62,.72).normalize();passo(.016);camera(9)
 function quadro(a){
 if(!vivo)return;if(rito45!==R){return acaba()}let dt=Math.min(.35,(a-ant)/1000);ant=a;if(document.hidden)dt=0;for(let l=dt;l>0;l-=.05)passo(Math.min(.05,l));camera(dt);if(cfg.h>17)flicker15(a*.001);gl.shadowMap.needsUpdate=true;gl.render(scene,cam);requestAnimationFrame(quadro)
 }
 requestAnimationFrame(quadro)
}
