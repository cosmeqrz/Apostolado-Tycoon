// Enfeites das festas: o padre paga um valor, os fiéis chegam e deixam tudo pronto. Também os véus roxos da Paixão e a manhã do Sábado Santo.
const ENF45={
 natal:{n:'Natal',ic:'star',p:180,d:'Presépio, pinheiros, guirlandas e velas.',cor:[0x3f7d5a,0xb2343c,0xe2b654]},
 pascoa:{n:'Páscoa',ic:'sun',p:200,d:'Lírios brancos, panos dourados e bandeirinhas.',cor:[0xfaf6ea,0xe2b654,0xf3e7c6]},
 corpus:{n:'Corpus Christi',ic:'wheat',p:170,d:'Flores brancas, trigo e panos de ouro.',cor:[0xfaf6ea,0xb2343c,0xe2b654]},
 padroeiro:{get n(){return 'Festa do padroeiro'},ic:'flower-2',p:220,d:'Flores, panos, mastro com a bandeira e bandeirinhas.',cor:[0x4f7fa8,0xfaf6ea,0xe2b654]}}
const quando45e=(k,y)=>{const a=ano45(y);return k==='natal'?[indice41(y,11,21),indice41(y+1,0,13)]:k==='pascoa'?[a.p-1,a.p+14]:k==='corpus'?[a.p+57,a.p+61]:[a.pd-9,a.pd+1]}
// A festa que pode ser enfeitada hoje.
function vezEnf45(d=s.day){const y=date(d).getFullYear();for(const k of ['natal','pascoa','corpus','padroeiro'])for(const q of [y-1,y]){const [a,b]=quando45e(k,q);if(d>=a&&d<=b&&!(k==='padroeiro'&&lit45(d).t==='Paixão'))return {k,a,b}}return null}
const enf45=()=>{const e=s.ch?.enf45;return e&&s.day>=e.a&&s.day<=e.b?e:null}
const precoEnf45=k=>Math.round(ENF45[k].p*(1+.12*Math.min(8,level()-1))/10)*10
let grupos45=[],ensaio45=null
const paixao45=(d=s.day)=>{const r=lit45(d).rel;return r>=-14&&r<0}

/* ---------- As peças ---------- */
const parede45=(z,l,y=2,min=1.5)=>{const q=parede45.r??=new T.Raycaster();q.set(new T.Vector3(0,y,z),new T.Vector3(l,0,0));q.far=14;const l1=[];root.traverse(m=>{if(m.isMesh&&m.visible&&!m.userData.transition)l1.push(m)});const h=q.intersectObjects(l1,false).find(h=>h.face&&Math.abs(h.point.x)>min);return h?h.point.x-l*.06:null}
function guirlanda45(z0,z1,x,l,cores,y=2.35){const n=Math.max(5,Math.round(Math.abs(z1-z0)/.16));for(let i=0;i<=n;i++){const u=i/n,q=y-.34*Math.sin(u*Math.PI);O(x,q,z0+(z1-z0)*u,.15,.17,.2,i%2?0x3f6b45:0x527f50,i%2===0);if(i%4===2)O(x-l*.07,q-.02,z0+(z1-z0)*u,.09,.09,.09,cores[(i>>2)%cores.length])}for(const z of [z0,z1]){O(x-l*.05,y+.02,z,.1,.17,.2,cores[1]);for(const j of [-1,1])beam(x-l*.05,y,z,x-l*.05,y-.32,z+j*.1,.045,cores[1])}}
function panoFesta45(z,x,l,cor,ouro,y=2.9,h=1.5){const n=5;for(let i=0;i<n;i++)O(x,y-h/2,z+(i-(n-1)/2)*.12,.06,h,.15,i%2?cor:shade18(cor));B(x-l*.02,y,z,.1,.06,.72,0xc99a48,true);B(x-l*.03,y-h+.03,z,.05,.07,.6,ouro);B(x-l*.045,y-h*.45,z,.02,.42,.05,ouro);B(x-l*.045,y-h*.36,z,.02,.05,.24,ouro)}
function pinheiro45(h=1.7){C(0,.14,0,.34,.28,.34,0x8b5a35,true);for(let i=0;i<4;i++)cone(0,h*(.36+.2*i),0,h*(.62-.13*i),h*.34,h*(.62-.13*i),i%2?0x3f6b45:0x37613f,true);for(let i=0;i<16;i++){const a=i*2.4,u=i/16,r=h*.29*(1-u*.8);O(Math.cos(a)*r,h*(.3+.62*u),Math.sin(a)*r,.07,.07,.07,[0xe2b654,0xb2343c,0xfaf6ea][i%3])}O(0,h*1.1,0,.14,.14,.05,0xf3c65a)}
function presepio45(){
 B(0,.03,0,1.9,.06,1.15,0xcdb27a,true);for(let i=0;i<26;i++)B(-.85+(i*.37%1.7),.075,-.45+(i*.23%.95),.22,.018,.02,i%2?0xe2c987:0xd6b86f,false,i*1.3)
 for(const j of [-1,1]){C(j*.78,.62,-.42,.09,1.2,.09,0x7a4e2e,true);C(j*.78,.55,.3,.08,1.08,.08,0x7a4e2e,true)}B(0,.6,-.5,1.6,1.1,.05,0x8b5f3c,true);for(let i=0;i<7;i++)B(-.72+i*.24,.6,-.465,.02,1.08,.02,0x6a4128)
 for(const j of [-1,1])beam(j*.95,1.12,-.08,0,1.6,-.08,.1,0x7a4e2e);for(let i=0;i<9;i++)for(const j of [-1,1]){const u=(i+.5)/9;G(j*.96*(1-u),1.17+.5*u,-.08,.3,.12,1.05,i%2?0xc9a862:0xb89550)}
 B(0,.2,.08,.42,.1,.26,0x8b5f3c,true);for(const j of [-1,1])beam(j*.15,.05,.08,j*-.12,.2,.08,.05,0x6a4128);for(let i=0;i<10;i++)B(-.17+i*.038,.27,.08+(i%3-1)*.05,.12,.02,.02,0xe2c987,false,i);O(0,.32,.1,.2,.09,.11,0xfaf6ea,true);O(-.11,.35,.1,.09,.09,.09,0xf0bd96,true)
 for(const [x,c] of [[-.62,0x9b7a58],[.64,0xb7b0a4]]){O(x,.27,-.2,.46,.27,.26,c,true);O(x*.62,.37,-.05,.17,.17,.2,c,true);for(const j of [-1,1])C(x+j*.13,.09,-.2,.06,.17,.06,c)}
 imagem19('maria',-.34,.06,.16,.3);imagem19('jose',.36,.06,.14,.32)
 O(0,1.78,.2,.17,.17,.05,0xf3c65a);for(let i=0;i<5;i++){const a=i*1.257+1.57;beam(0,1.78,.2,Math.cos(a)*.17,1.78+Math.sin(a)*.17,.2,.04,0xf3c65a)}
}
function trigo45(x,y,z){for(let i=0;i<9;i++){const a=i*.7,r=.05+.03*(i%3);beam(x,y,z,x+Math.cos(a)*r*2,y+.5,z+Math.sin(a)*r*2,.016,0xd9b45a);O(x+Math.cos(a)*r*2,y+.54,z+Math.sin(a)*r*2,.045,.13,.045,0xe2bd62)}B(x,y+.2,z,.13,.05,.13,0xb2343c)}

/* ---------- Montagem dentro e fora ---------- */
// Cada item da lista é uma peça que aparece inteira. Assim os fiéis podem colocar uma de cada vez.
function monta45(k){
 const l=[],E=ENF45[k],[c0,c1,c2]=E.cor,poe=(fn,x=0,y=0,z=0,ry=0)=>{const g=objeto45(fn);g.position.set(x,y,z);g.rotation.y=ry;l.push(g);return g}
 if(room){
 const borda=line11(),az=altar11().z,fundo=s.blocks?procession12():half()[1]-.6,chao=z=>floor9(0,z),y0=floor9(0,az+.9),flor={natal:0xc7414a,pascoa:0xfbf6ea,corpus:0xfbf6ea,padroeiro:0xe9909a}[k]
 const lim=l=>Math.abs(parede45(az+.75,l,1.4,2.1)??l*3)-.45,xa=Math.min(1.95,lim(-1),lim(1)),grande=lim(1)>2.5&&lim(-1)>2.5
 for(const j of [-1,1]){poe(()=>k==='natal'?pinheiro45(1.6):vaso45(flor),j*(grande?2.45:xa+.1),y0,az+.45);poe(()=>vaso45(k==='corpus'?0xf6e7b8:flor),j*(grande?2.05:xa),y0,az+1)}
 // Guirlanda na frente do altar e laços na ponta dos bancos.
 const mesa=objs.find(g=>g.userData.item?.type==='altar');if(mesa){const b=new T.Box3().setFromObject(mesa),zf=az+.78;poe(()=>{const n=34;for(let i=0;i<=n;i++){const u=i/n,x=-1.62+3.24*u,y=.98-.2*Math.abs(Math.sin(u*Math.PI*3));O(x,y,0,.13,.13,.11,i%2?(k==='natal'?0x3f6b45:0x6f9150):(k==='natal'?0x527f50:0x86a35c));if(i%4===1)O(x,y-.02,.06,.09,.09,.07,i%8===1?flor:c2)}},0,y0,zf)}
 for(const g of objs){const a=g.userData.item;if(!a?.type?.startsWith?.('banco')||Math.abs(a.x)<.6)continue;const b=new T.Box3().setFromObject(g),j=Math.sign(a.x),x=j>0?b.min.x:b.max.x;if(b.max.x-b.min.x<b.max.z-b.min.z)continue;poe(()=>{for(const q of [-1,1]){O(-j*.05,.02,q*.09,.05,.12,.16,c1,true);beam(-j*.05,0,0,-j*.05,-.3,q*.09,.05,c1)}O(-j*.07,.03,0,.07,.08,.08,c2);for(const [q,h] of [[-.07,.12],[.08,.13],[0,.17]])O(-j*.05,h,q,.09,.09,.09,q?flor:0x7f9a55)},x,b.max.y-.24,(b.min.z+b.max.z)/2)}
 for(const j of [-1,1])poe(()=>{for(let i=0;i<5;i++){O((i-2)*.17,.14,0,.2,.17,.2,i%2?0x5d8348:0x7f9a55,true);O((i-2)*.17,.25,.03,.12,.11,.12,i%3===1?c2:flor)}if(k==='corpus')trigo45(0,.2,0)},j*Math.min(1.35,xa),chao(borda+.12),borda-.1)
 if(k==='natal'){const x=Math.min(2.5,lim(-1)-.35);if(x>1.3)poe(presepio45,-x,chao(borda+.7),borda+.35,.5)}
 if(k==='pascoa')poe(()=>{cirio45();for(let i=0;i<10;i++){const a=i*.63;O(Math.cos(a)*.3,.12,Math.sin(a)*.3,.16,.14,.16,i%2?0x7f9a55:0xfbf6ea)}},-Math.min(1.95,lim(-1)),chao(borda-.4),borda-.42)
 root.updateMatrixWorld(true);const z0=az+1.2,vao=fundo-z0,livreP=(z,j,h)=>{const q=[z-h,z,z+h].map(v=>parede45(v,j,2.45));return q.every(v=>v!=null&&Math.abs(v-q[1])<.14)?q[1]:null}
 for(const j of [-1,1])for(let z=z0+.35,i=0;z<fundo;){const g=k==='natal'||k==='padroeiro'&&i%2,h=g?.62:.36,x=livreP(z,j,h);if(x==null){z+=.22;continue}
 if(g)poe(()=>guirlanda45(z-h,z+h,x,j,k==='natal'?[c2,c1]:[c1,c0]));else poe(()=>panoFesta45(z,x,j,k==='padroeiro'&&!padroeiro45().ela?0xb2343c:c0,c2));i++;z+=1.75}
 }else{
 // Do lado de fora: postes com bandeirinhas no caminho e o mastro da festa.
 const [dx,dz]=door(),livre=(x,z)=>!blocked(x,z)&&!blocked(x+.4,z)&&!blocked(x-.4,z),fila=[];for(let i=0;i<4;i++){const z=dz+1.3+i*2.1;const ok=[-1,1].every(j=>livre(dx+j*1.75,z));if(ok)fila.push(z)}
 if(k==='padroeiro'||k==='pascoa'||k==='natal')for(let i=0;i<fila.length;i++){const z=fila[i];poe(()=>{for(const j of [-1,1]){C(dx+j*1.75,1.35,z,.07,2.7,.07,0xf1e7d1,true);O(dx+j*1.75,2.74,z,.13,.13,.13,c2)}const n=12;for(let q=0;q<n;q++){const u=(q+.5)/n,x=dx-1.75+3.5*u,y=2.6-.42*Math.sin(u*Math.PI);if(k==='natal'){O(x,y,z,.24,.13,.13,q%2?0x3f6b45:0x527f50);if(q%3===1)O(x,y-.07,z+.05,.1,.1,.1,q%2?c1:c2)}else{B(x,y+.02,z,.3,.015,.015,0xe9e0c8);cone(x,y-.13,z,.2,-.25,.03,[c0,c1,c2][q%3])}}})}
 for(const j of [-1,1])if(livre(dx+j*1.1,dz+.75))poe(()=>k==='natal'?pinheiro45(1.4):vaso45(k==='padroeiro'?0xe9909a:0xfbf6ea),dx+j*1.1,floor9(dx+j*1.1,dz+.75),dz+.75)
 if(k==='padroeiro'){const p=[[3.1,2.4],[-3.1,2.4],[3.4,4],[-3.4,4]].map(([a,b])=>[dx+a,dz+b]).find(p=>livre(...p));if(p){const g=objeto45(()=>{C(0,.1,0,.6,.2,.6,0xb9ab92,true);C(0,2.6,0,.1,5.1,.1,0xb9824e,true);for(let i=0;i<7;i++)C(0,.6+i*.62,0,.108,.09,.108,i%2?c0:c1);O(0,5.2,0,.17,.17,.17,c2)}),e=estandarte45(padroeiro45().n),m=e.children.find(m=>m.material?.map);if(m){m.removeFromParent();m.position.set(.42,4.45,0);g.add(m)}discard(e);g.position.set(p[0],floor9(...p),p[1]);root.add(g);l.push(g)}}
 }
 for(const g of l){g.userData.enf45=true;if(g.parent!==root)root.add(g)}
 return l
}
// No tempo da Paixão as imagens ficam cobertas de roxo até a Vigília.
// Na casinha, o pano cobre as três estampas do altar, a cruz do alto e o quadro do Sagrado Coração na parede.
function veusCasa48(){
 const [w,d]=half(),l=[],poe=(L,A,x,y,z,r=0)=>{const p=objeto45(()=>pano45(L,A));p.position.set(x,y,z);p.rotation.y=r;p.userData.veu45=true;if(p.parent!==root)root.add(p);l.push(p)}
 poe(1.22,.98,0,1.68,-d+.46);for(const j of [-1,1])poe(.52,.82,j*.93,1.66,-d+.5);poe(.6,.62,0,2.32,-d+.78);poe(.7,.92,w-.17,1.45,line11()+.02,-Math.PI/2);return l
}
function veus45(){
 root.updateMatrixWorld(true)
 for(const g of objs){const a=g.userData.item;if(!['santo','imagem','quadro'].includes(a?.type))continue;const b=new T.Box3().setFromObject(g),lat=a.r%2,w=clamp(lat?b.max.z-b.min.z:b.max.x-b.min.x,.4,1.1),h=clamp((b.max.y-b.min.y)*(a.type==='santo'?.62:.9),.4,1.5),p=objeto45(()=>pano45(w,h)),l=a.r===1?1:-1
 p.position.set((b.min.x+b.max.x)/2+(lat?l*(b.max.x-b.min.x)/2:0),b.max.y-h+.02,lat?(b.min.z+b.max.z)/2:b.max.z+.05);if(lat)p.rotation.y=l*Math.PI/2;p.userData.veu45=true;root.add(p)}
}
const rebuild45=rebuild;rebuild=function(){rebuild45();grupos45=[];if(yard()||studio||!root||pausa45&&!room&&rito45?.k==='ramos')return
 try{const k=ensaio45||enf45()?.k;if(k&&(ready()||livre13())&&!pobre18())grupos45=monta45(k);if(room&&paixao45())casa20()?veusCasa48():pobre18()||veus45()}catch(e){console.error(e)}dirty=true}
const turno45=turnout;turnout=function(...a){const n=turno45(...a);return enf45()&&!yard()?Math.min(s.flock,Math.round(n*1.12)):n}

/* ---------- Os fiéis vêm enfeitar ---------- */
function enfeitar45(){
 const v=vezEnf45();if(!v)return note('Os enfeites são postos nas grandes festas.');if(enf45())return note('A igreja já está enfeitada.')
 const E=ENF45[v.k],p=precoEnf45(v.k);sheet15('v15-small v41','Enfeitar a igreja','<div class=premio41>'+icon(E.ic)+'<h3>'+(v.k==='padroeiro'?padroeiro45().n:E.n)+'</h3><p>'+E.d+'</p></div><p class=lead41>As famílias vêm hoje mesmo e deixam tudo pronto. Fica até '+fmt(v.b)+' e atrai mais fiéis.</p>'+btn(icon('hand-coins')+'Pagar '+cash(p),()=>{if(!canPay(p))return note('Faltam '+cash(p-s.funds)+'.');spend(p);s.ch.enf45=v;const c=cont41();c.enfeites=(c.enfeites||0)+1;award(14,6,0);save();arruma45(v.k)},'gold')+btn('Agora não',()=>D.close(),''))
}
function arruma45(k){
 if(cinema)return;ensaio45=k;D.close();stagePlace(false,true);ensaio45=null
 const l=grupos45;if(!l.length)return note('A igreja está enfeitada.')
 cinema=true;char.visible=false;folk16.visible=false;document.body.classList.add('hudless');massHour15=16.4;light15();for(const g of l)g.visible=false
 const E=ENF45[k],borda=line11(),fundo=(s.blocks?procession12():half()[1]-.6)-.2,ids=[...s.ch.people.keys()].filter(i=>i%9!==4).slice(3,9),gente=ids.map((id,i)=>{const f=figure(4,id,root,i>2);Object.assign(f.opts,{covered:woman15(id),descoberto:!woman15(id)});return {f,x:(i%2?-1:1)*.22,z:fundo-i*.55,a:Math.PI,p:i,alvo:null,t:0}})
 const ui=document.createElement('section');ui.className='proc45';ui.innerHTML='<div class="navy ribbon">Enfeites: '+E.n+'<small>As famílias preparam a igreja</small></div><i class=tira45><u></u></i><button type=button class=skip15>Avançar '+icon('fast-forward')+'</button>';document.body.append(ui);icons()
 let n=0,t=0,vivo=true,ant=performance.now(),prox=1.6;const cresce=[],centro=g=>{const b=new T.Box3().setFromObject(g);return b.getCenter(new T.Vector3())};for(const g of l){g.visible=true;g.userData.c45=centro(g);g.visible=false}
 const olho={x:0,z:borda+1.2,w:11},vista={...olho,w:14},dir=new T.Vector3(-.62,.5,1).normalize()
 const fim=()=>{if(!vivo)return;vivo=false;ui.remove();for(const p of gente)discard(p.f.g);for(const g of l){g.visible=true;g.scale.setScalar(1)}cinema=false;massHour15=null;document.body.classList.remove('hudless');ensaio45=enf45()?null:k;stagePlace(false,true);sound15('good');note('A igreja está pronta para a festa.');if(typeof fimT41==='function'&&agora41)fimT41()}
 ui.querySelector('.skip15').onclick=fim
 function quadro(a){
 if(!vivo)return;const dt=Math.min(.05,(a-ant)/1000)*(document.hidden?0:1);ant=a;t+=dt
 // Quem está livre vai buscar a próxima peça; ela aparece quando a pessoa chega perto.
 for(const p of gente){if(!p.alvo&&n<l.length&&t>prox){const g=l[n++],c=g.userData.c45;prox=t+.42;p.alvo={g,x:clamp(c.x,-1.5,1.5)*.62,z:clamp(c.z+.75,borda+.55,fundo)};p.t=0}
 let tx=p.alvo?p.alvo.x:(p.p%2?-1:1)*.24,tz=p.alvo?p.alvo.z:Math.min(fundo,borda+1.6+p.p*.5);if(Math.abs(p.z-tz)>.5)tx=clamp(tx,-.3,.3);const X=tx-p.x,Z=tz-p.z,D2=Math.hypot(X,Z),v=Math.min(D2,1.9*dt);if(D2>.03){p.x+=X/D2*v;p.z+=Z/D2*v;p.a=Math.atan2(X,Z);p.passo=(p.passo||0)+v*5.6}
 else if(p.alvo){const c=p.alvo.g.userData.c45;p.a=Math.atan2(c.x-p.x,c.z-p.z);p.t+=dt;p.f.reach(0,-.14,1.15+.2*Math.sin(p.t*4),.36);p.f.reach(1,.14,1.2+.2*Math.sin(p.t*4+1),.36);if(p.t>.35&&!p.alvo.feito){p.alvo.feito=true;p.alvo.g.visible=true;p.alvo.g.scale.setScalar(.01);cresce.push({g:p.alvo.g,t:0});tone15(mode15[(n*2)%9],.4,'sine',.1);sound15('place')}if(p.t>1)p.alvo=null}
 p.f.g.position.set(p.x,floor9(p.x,p.z),p.z);p.f.g.rotation.y=p.a;p.f.pose(0,.55,.04,p.passo||0,D2>.03?1:0)}
 for(const q of cresce){if(q.t>=1)continue;q.t=Math.min(1,q.t+dt*2.6);const e=1+.16*Math.sin(q.t*Math.PI)*(1-q.t);q.g.scale.setScalar(Math.max(.01,q.t*e))}
 ui.querySelector('u').style.width=cresce.length/l.length*100+'%';if(cresce.length===l.length&&cresce.at(-1).t>=1&&!quadro.f){quadro.f=t}
 if(quadro.f&&t>quadro.f+2.2)return fim();const u=clamp(t/9,0,1);olho.z=borda+.7+u*1.4;olho.w=9.4+u*3.2
 for(const i in olho)vista[i]+=(olho[i]-vista[i])*(1-Math.exp(-dt*1.6));const r=innerWidth/innerHeight,w=vista.w*(r<1?.66:1),h=w/r,c=new T.Vector3(vista.x,1.1,vista.z);Object.assign(cam,{left:-w/2,right:w/2,top:h/2,bottom:-h/2,near:.1});cam.position.copy(c).addScaledVector(dir,60);cam.lookAt(c);cam.updateProjectionMatrix();cam.updateMatrixWorld();gl.shadowMap.needsUpdate=true;gl.render(scene,cam);requestAnimationFrame(quadro)
 }
 requestAnimationFrame(quadro)
}

/* ---------- Manhã do Sábado Santo ---------- */
RITOS45.manha={n:'Manhã do Sábado Santo',ic:'sunrise',cor:3,livre:true,xp:60,pts:14,
 monta(c){c.hora(8.4);c.velas(false)},
 abre(c){
 const {padre,acol,vai,toca,olha,titulo,posicao,gesto,poe,fica}=c;for(const a of [padre,...acol])poe(a,{objeto:null,barrete:false});for(const a of [c.diac,c.sub])if(a){a.f.g.visible=false;a.z=-50}
 const zm=c.borda+1.1,mesa=c.poeCena(()=>{B(0,.72,0,2.2,.08,.8,0x8b5a35,true);B(0,.77,0,2.3,.03,.88,0xfaf6ea,true);for(const i of [-1,1])for(const j of [-1,1])C(i*.98,.36,j*.32,.08,.72,.08,0x7a4e2e,true)
 for(const [x,c1] of [[-.75,0],[0,1],[.75,2]]){C(x,.86,0,.52,.16,.42,0xb98a4e,true);C(x,.95,0,.56,.04,.46,0xcfa365,true);if(c1===0)for(let i=0;i<5;i++)O(x-.16+(i%3)*.16,1,-.08+(i>>1)*.1,.21,.13,.15,i%2?0xd49a55:0xc4823f,true);if(c1===1)for(let i=0;i<9;i++)O(x-.14+(i%4)*.095,1,-.1+(i>>2)*.1,.085,.115,.085,[0xf7efe0,0xc7414a,0xe2b654][i%3],true);if(c1===2){O(x-.08,1.02,0,.3,.17,.22,0xb5533f,true);O(x+.14,1,.05,.18,.12,.16,0xe6c37a,true);C(x+.1,1.08,-.1,.07,.22,.07,0x5a7a3f)}}},0,0,zm)
 padre.x=0;padre.z=zm-.95;padre.a=padre.A=0;acol.forEach((a,i)=>{a.x=(i%2?-1:1)*(1.35+.4*(i>>1));a.z=zm-.7;a.a=a.A=(i%2?1:-1)*.6});posicao('pe');Object.assign(c.vista,{w:13,x:0,y:1,z:zm+1});olha(7,0,.85,zm,-.72,.5)
 const x=c.quintal?-2.6:-1.95,z=c.borda-.42,pr=[['Círio pascal',()=>cirio45(),x,c.piso,z],['Vara das três velas',()=>arundo45(),x+.62,c.piso,z+.1],['Cinco grãos de incenso',()=>{C(0,.45,0,.4,.9,.4,0x7a4e2e,true);C(0,.93,0,.3,.04,.3,0xd2a548,true);for(let i=0;i<5;i++)O(Math.cos(i*1.26)*.08,.98,Math.sin(i*1.26)*.08,.06,.08,.06,0x8c5a24)},1.35,c.piso,c.borda-.35],['Pia da água batismal',()=>pia45(),-1.35,0,c.borda+.95],['Braseiro na porta',()=>brasa45(),.9,0,c.fundo-.1]]
 fila45([
 n=>{titulo('Sábado Santo, de manhã','As famílias trazem pão, ovos e carne para a mesa da Páscoa');toca(4,[],n)},
 ...[['Abençoar os pães','wheat','Bénedic, Dómine, hunc panem'],['Abençoar os ovos','egg','Súbveniat, Dómine'],['Abençoar as carnes','beef','Para depois do jejum']].map(([t,i,l],k)=>n=>{olha(4.8,(k-1)*.6,.95,zm,-.6,.5);vai(padre,(k-1)*.7,zm-.95,{a:0,v:1.2});toca(1.4,[],()=>ordem45(t,{ic:i,seg:2.2,lat:l,cb(){gesto(padre,'abencoa',1.3);tone15(700+k*90,.4,'sine',.08);toca(1.7,[],n)}}))}),
 n=>ordem45('Aspergir com água benta',{ic:'droplets',seg:2.2,cb(){gesto(padre,'abencoa',1.4);[0,.12,.24].forEach(t=>tone15(1100-t*600,.12,'sine',.06,t));toca(2,[],n)}}),
 n=>{mesa.visible=false;titulo('Preparar a Vigília','Toque em cada lugar para pôr o que a noite vai pedir');vai(padre,0,c.borda+.5,{a:Math.PI,v:1.6});olha(10.2,-.2,.7,(c.borda+c.fundo)/2-.6,-.7,.56);toca(3.2,[],()=>pontos45(c,pr.map(([q,,x,y,z])=>({n:q,p:[x,y+.7,z],t:icon('plus')})),(i)=>{const [q,fn,x,y,z]=pr[i];c.poeCena(fn,x,y,z);titulo(q,['Traz a cruz, o ano e as cinco chagas','Uma só vara: a Santíssima Trindade','Serão postos em cruz no círio','A água será abençoada nesta tarde','O fogo novo se acende fora da igreja'][i]);sound15('place')},()=>toca(2.4,[],n)))},
 n=>{titulo('Tudo pronto','A Vigília começa hoje à tarde e termina com a igreja iluminada');toca(3,[],n)}
 ],()=>c.acaba())}}
const manha45=(ve=false)=>celebra45('manha',ve)
function fimManha45(q){
 s.done.push('manha45');s.ch.prep45={d:s.day,q};prayer=0;massHour15=null;fervor15=0;stagePlace(false);const xp=Math.round(60*(.6+.4*q)),pt=Math.round(14*(.6+.4*q));award(xp,pt,0);save();hud()
 sheet15('v15-small v41','Tudo pronto para a Vigília','<div class=premio41>'+icon('flame')+'<p>As famílias levaram o alimento abençoado e só vão comer depois da Vigília.</p><p class=ganho41>'+icon('gift')+showPay([0,xp,pt])+'</p></div>'+btn('Continuar',()=>D.close(),'gold'))
}

/* ---------- Avisos do ano na tela e missões ---------- */
// O que o ano pede hoje, para o menu do padre.
function linhas45(row){
 let h='';if(!(ready()||livre13()))return h;const l=lit45(),n=diaNovena45(),v=vezEnf45()
 if(l.rel===-1&&!today('manha45')&&!today('missa'))h+=row('sunrise','Preparar o Sábado Santo','Bênção dos alimentos e da Vigília',manha45,'hot')
 if(n)h+=today('novena')?row('flower-2','Novena','A noite de hoje foi rezada',()=>note('Amanhã tem mais uma noite.'),'ok'):row('flower-2','Novena de '+padroeiro45().n,n+'ª noite de 9',novena45,'hot')
 if(v)h+=enf45()?row(ENF45[v.k].ic,'Igreja enfeitada','Até '+fmt(enf45().b),()=>note('A igreja já está enfeitada.'),'ok'):row(ENF45[v.k].ic,'Enfeitar a igreja',ENF45[v.k].n+' • '+cash(precoEnf45(v.k)),enfeitar45,'hot')
 return h
}
trilhas41.ano=['O ano da Igreja','church']
const fez45=k=>(s.ch.ritos45?.[k]||0)>0
MIS41.push(
 {id:'y1',t:'ano',n:'A quem dedicar a capela?',d:'Toda igreja tem um padroeiro, que intercede pelos fiéis e recebe uma festa por ano.',se:()=>s.own&&ready(),pa:[['Escolha o padroeiro da capela',()=>!!s.ch.padroeiro,()=>escolhePadroeiro45()]],pr:[0,30,10]},
 {id:'y2',t:'ano',n:'O calendário da Igreja',d:'Advento, Natal, Quaresma, Páscoa: cada tempo tem a sua cor e a sua festa.',pa:[['Abra o Calendário da Igreja, na agenda',()=>!!s.ch.viu45,()=>calendario45()]],pr:[0,20,5]},
 {id:'y3',t:'ano',n:'Uma festa bonita',d:'As famílias enfeitam a igreja nas grandes festas. O padre só paga o material.',se:()=>!!vezEnf45()||(cont41().enfeites||0)>0,pa:[['Mande enfeitar a igreja para uma festa',()=>(cont41().enfeites||0)>0,()=>enfeitar45()]],pr:[120,50,12]},
 {id:'y4',t:'ano',n:'A Semana Santa',d:'Missa todos os dias, da Paixão do Senhor à noite em que a igreja se ilumina.',se:()=>{const r=lit45().rel;return r>=-14&&r<=0||fez45('vigilia')},pa:[['Celebre o Domingo de Ramos',()=>fez45('ramos')||fez45('quinta'),()=>massChoice()],['Celebre a Sexta-feira Santa',()=>fez45('sexta')||fez45('vigilia'),()=>massChoice()],['Celebre a Vigília Pascal',()=>fez45('vigilia'),()=>massChoice()]],pr:[400,150,30]},
 {id:'y5',t:'ano',n:'A novena do padroeiro',d:'Nove noites de oração, ladainha e sermão preparam a festa.',se:()=>diaNovena45()>0||(cont41().novena||0)>0,pa:[meta41('Reze 5 noites da novena',()=>cont41().novena||0,5,()=>novena45())],pr:[250,90,20]},
 {id:'y6',t:'ano',n:'Uma procissão na chácara',d:'O padre conduz, o coro canta, e os homens e as mulheres seguem em ordem.',se:()=>['corpus','padroeiro','pascoa','ramos'].some(fez45)||!!esp45()&&['corpus','padroeiro','pascoa','ramos'].includes(esp45().k),pa:[['Faça a procissão de uma grande festa',()=>['corpus','padroeiro','pascoa','ramos'].some(fez45),()=>massChoice()]],pr:[200,80,15]},
 {id:'y7',t:'ano',n:'O Menino Jesus e os defuntos',d:'Em novembro a igreja reza pelos mortos; em dezembro adora o Menino no presépio.',se:()=>[9,10,11].includes(date().getMonth())||fez45('finados')||fez45('natal'),pa:[['Celebre a Missa dos Fiéis Defuntos',()=>fez45('finados')||fez45('natal'),()=>massChoice()],['Celebre a Missa do Galo',()=>fez45('natal'),()=>massChoice()]],pr:[300,120,25]})
