// As cerimônias especiais do ano, feitas dentro da mesma igreja e com as mesmas pessoas da Missa.
// Semana Santa segundo o missal anterior a 1955. O jogador comanda tudo com um botão só, no tempo certo.
const desvia45=(a,rota,m)=>{
 const out=[];let p=[a.x,a.z]
 for(const q of rota){
 const x0=m.x0||0,cruza=(p[1]-m.z0)*(q[1]-m.z0)<0||(p[1]-m.z1)*(q[1]-m.z1)<0||p[1]>m.z0&&p[1]<m.z1||q[1]>m.z0&&q[1]<m.z1
 if(cruza&&Math.min(Math.abs(p[0]-x0),Math.abs(q[0]-x0))<m.x-.02||cruza&&(p[0]-x0)*(q[0]-x0)<0){const l=Math.sign((q[0]-x0)||(p[0]-x0)||a.lado45||1)*m.x+x0,desce=q[1]>p[1];out.push([l,desce?Math.max(p[1],m.z0-.25):Math.min(p[1],m.z1+.25)],[l,desce?Math.min(q[1],m.z1+.25):Math.max(q[1],m.z0-.25)])}
 out.push(q);p=q
 }
 return out
}
/* ---------- Comandos do padre ---------- */
// O anel fecha em volta do botão. Tocar quando ele chega vale mais; quem não toca só perde pontos.
function ordem45(texto,{ic='hand',seg=2.6,cb,lat=''}={}){
 const R=rito45,b=document.createElement('button');b.type='button';b.className='ordem45';b.innerHTML='<i></i><span>'+icon(ic)+'</span><em><b>'+texto+'</b>'+(lat?'<small>'+lat+'</small>':'')+'</em>';document.body.append(b);icons()
 let vivo=true,t0=performance.now(),pausa=0;const anel=b.querySelector('i'),ve=assiste43.on,quer=Math.random()<assiste43.media()
 if(ve)b.classList.add('ve')
 function fim(n){if(!vivo)return;vivo=false;R.pts+=n;R.max+=2;R.vez45=(R.vez45||0)+1;fervor15=Math.min(1,fervor15+.07*n);if(n){tone15(mode15[(R.vez45*2)%9],.5,'sine',.13);sound15(n===2?'good':'tick')}b.classList.add(n===2?'top':n?'ok':'foi');window.removeEventListener('keydown',tecla);setTimeout(()=>b.remove(),380);cb?.(n)}
 const toca=e=>{e?.preventDefault?.();if(ve)return;const f=seg-(performance.now()-t0)/1000;fim(Math.abs(f)<.42?2:1)},tecla=e=>{if(['Space','Enter','KeyS'].includes(e.code)&&!e.repeat)toca(e)}
 b.onpointerdown=toca;window.addEventListener('keydown',tecla)
 ;(function anda(){if(!vivo)return;if(rito45!==R||!cinema){vivo=false;b.remove();window.removeEventListener('keydown',tecla);return}if(document.hidden){pausa||=performance.now()}else if(pausa){t0+=performance.now()-pausa;pausa=0}
 const f=seg-((pausa||performance.now())-t0)/1000;anel.style.transform='scale('+(1+Math.max(0,f)*.62)+')';b.classList.toggle('ja',Math.abs(f)<.42)
 if(ve&&f<=0)return fim(quer?2:1);if(f<-1.6)return fim(0);requestAnimationFrame(anda)})()
 return b
}
// Pontos no próprio cenário: os cravos do círio, as estações, as velas.
function pontos45(c,lista,cada,fim){
 const R=rito45,ui=document.createElement('div');ui.className='pontos45';document.body.append(ui);let n=0,errou=0;const v=new V(),bs=lista.map((p,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',p.n||'Tocar aqui');b.innerHTML=p.t||'';b.onpointerdown=e=>{e.preventDefault();if(assiste43.on)return;pega(i)};ui.append(b);return b})
 function pega(i){const b=bs[i];if(!b||b.feito)return;b.feito=true;b.classList.add('ok');tone15(mode15[n%9],.4,'sine',.13);cada(i,n++);if(n===lista.length){R.pts+=errou?1:2;R.max+=2;setTimeout(()=>{ui.remove();fim()},500)}}
 const t0=performance.now();let auto=0
 ;(function anda(){if(!ui.isConnected)return;if(rito45!==R||!cinema)return ui.remove()
 // Pontos muito juntos se afastam em volta do centro, para caber o dedo.
 const q=lista.map(p=>{v.set(...p.p).project(cam);return [(v.x+1)*innerWidth/2,(1-v.y)*innerHeight/2]}),mx=q.reduce((a,b)=>a+b[0],0)/q.length,my=q.reduce((a,b)=>a+b[1],0)/q.length;let md=1e9;q.forEach((a,i)=>q.forEach((b,j)=>{if(j>i)md=Math.min(md,Math.hypot(a[0]-b[0],a[1]-b[1]))}));const e=Math.max(1,Math.min(9,62/md));q.forEach(([x,y],i)=>{bs[i].style.transform='translate('+(mx+(x-mx)*e)+'px,'+(my+(y-my)*e)+'px)'})
 const s=(performance.now()-t0)/1000;if((assiste43.on?s>1+auto*.8:s>14+auto)&&auto<lista.length){if(!assiste43.on)errou=1;pega(bs.findIndex(b=>!b.feito));auto++}requestAnimationFrame(anda)})()
}
// Uma cena depois da outra.
const fila45=(l,fim)=>{let i=fila45.de||0;fila45.de=0;const passa=()=>{const f=l[i++];f?f(passa):fim?.()};passa()}

/* ---------- Objetos ---------- */
const objeto45=fn=>{start();fn();const g=bake();return g}
function chama45(x,y,z,k=.55){const m=new T.Sprite(glowMat15);m.position.set(x,y,z);m.scale.setScalar(.95*k);m.userData.glow=true;return m}
function chamaViva45(k=1){const m=new T.Mesh(chamaViva45.g??=new T.ConeGeometry(.018,.075,7),chamaViva45.m??=new T.MeshBasicMaterial({color:0xffc45a}));m.scale.setScalar(k);m.userData.custom=m.userData.shared=true;return m}
const caixaoCor45=0x24232b
function catafalco45(){
 B(0,.09,0,1.02,.18,2.2,0x3a2a22,true);B(0,.5,0,.72,.66,1.86,caixaoCor45,true);B(0,.86,0,.62,.12,1.76,caixaoCor45,true);B(0,.93,0,.5,.06,1.66,caixaoCor45)
 for(const j of [-1,1]){B(j*.365,.27,0,.012,.05,1.84,0xc8a251);B(j*.366,.78,0,.012,.035,1.84,0xc8a251)}for(const j of [-1,1]){B(0,.27,j*.935,.7,.05,.012,0xc8a251);B(0,.78,j*.936,.7,.035,.012,0xc8a251)}
 B(0,.965,0,.075,.02,1.5,0xe9e0c8);B(0,.966,.3,.42,.02,.075,0xe9e0c8);for(const [x,z] of [[.37,.55],[.37,0],[.37,-.55],[-.37,.55],[-.37,0],[-.37,-.55]]){B(x,.5,z,.012,.24,.045,0xd8c48f);B(x,.54,z,.013,.04,.15,0xd8c48f)}
}
function castical45(x,z,h=1.05,cera=0xf0c878){C(x,.03,z,.3,.06,.3,0xb58a3c,true);C(x,h*.5,z,.05,h,.05,0xc99a48,true);O(x,h*.35,z,.12,.1,.12,0xc99a48);O(x,h*.75,z,.1,.08,.1,0xc99a48);C(x,h,z,.18,.04,.18,0xc99a48,true);C(x,h+.24,z,.065,.46,.065,cera,true)}
function almofada45(cor=0xa53239){O(0,.07,0,.78,.17,.56,cor,true);for(const i of [-1,1])for(const j of [-1,1])O(i*.35,.06,j*.24,.08,.08,.08,0xe2b654);B(0,.15,0,.5,.012,.34,0xfaf6ea)}
function menino45(){O(0,.225,.1,.13,.09,.23,0xfaf6ea,true);O(0,.235,-.065,.1,.1,.1,0xf0bd96,true);O(0,.26,-.085,.1,.07,.09,0xc58a4a);for(const j of [-1,1]){beam(j*.05,.25,0,j*.13,.28,-.05,.032,0xf0bd96);O(j*.14,.285,-.06,.035,.035,.035,0xf0bd96)}for(const j of [-1,1])beam(j*.03,.23,.2,j*.045,.235,.29,.03,0xf0bd96);for(let i=0;i<14;i++){const a=i*.449;B(Math.cos(a)*.24,.17,Math.sin(a)*.2+.02,.14,.012,.014,0xe0b04a,false,a*1.7)}for(let i=0;i<9;i++){const a=Math.PI+i*.39;beam(Math.cos(a)*.07,.255,-.08+Math.sin(a)*.05,Math.cos(a)*.13,.265,-.09+Math.sin(a)*.09,.012,0xe2b654)}}
function cruzAdora45(){B(0,.03,0,.085,.05,1.25,0x5b3521,true);B(0,.035,-.3,.68,.05,.085,0x5b3521,true);const p=0xeacaa4;beam(0,.09,-.22,0,.09,.16,.085,p);for(const j of [-1,1]){beam(j*.04,.095,-.25,j*.27,.1,-.33,.036,p);beam(j*.025,.085,.12,0,.085,.47,.045,p)}O(0,.11,-.36,.085,.09,.1,p);O(0,.115,-.375,.1,.07,.09,0x5b3d2a);O(0,.1,.13,.13,.075,.12,0xf3ead2);B(0,.09,-.55,.15,.012,.07,0xf3ead2)}
function pano45(w,h,cor=0x6a4583){const n=Math.max(3,Math.round(w/.09));for(let i=0;i<n;i++)O(-w/2+(i+.5)*w/n,h/2,0,w/n*1.35,h,.075,i%2?cor:shade18(cor));B(0,h-.02,0,w+.04,.06,.08,shade18(cor));B(0,h*.55,.045,.03,h*.4,.01,0xc9a24e);B(0,h*.63,.045,.16,.03,.01,0xc9a24e)}
function cirio45(){C(0,.05,0,.52,.1,.52,0x8b6a43,true);C(0,.14,0,.38,.09,.38,0xc99a48,true);C(0,.6,0,.14,.86,.14,0xefe6d2,true);O(0,.6,0,.2,.12,.2,0xc99a48);C(0,1.06,0,.32,.07,.32,0xc99a48,true);C(0,1.66,0,.15,1.16,.15,0xfbf3dc,true);B(0,1.72,.077,.016,.36,.004,0x9b2f36);B(0,1.78,.077,.2,.016,.004,0x9b2f36)}
const cravos45=[[0,1.9],[0,1.78],[0,1.6],[-.085,1.78],[.085,1.78]]
function arundo45(){C(0,.95,0,.035,1.9,.035,0xc9a45c,true);for(const a of [0,2.094,4.189]){const x=Math.sin(a)*.11,z=Math.cos(a)*.11;beam(0,1.84,0,x,1.95,z,.022,0xc99a48);C(x,2.07,z,.036,.24,.036,0xfbf3dc,true)}O(0,1.86,0,.07,.07,.07,0xc99a48);for(let i=0;i<5;i++)G(Math.cos(i*1.26)*.05,1.72,Math.sin(i*1.26)*.05,.09,.08,.09,i%2?0xf7f0e2:0x7f9a55)}
function pia45(){C(0,.05,0,.7,.1,.7,0xb9ab92,true);C(0,.45,0,.26,.75,.26,0xc8bca4,true);C(0,.86,0,.95,.2,.95,0xd3c8b1,true);C(0,.95,0,.78,.03,.78,0x7fb3c4)}
function brasa45(){C(0,.06,0,.5,.12,.5,0x5b534c,true);for(let i=0;i<3;i++)C(Math.cos(i*2.1)*.22,.28,Math.sin(i*2.1)*.22,.05,.5,.05,0x5b534c);C(0,.55,0,.72,.16,.72,0x4a433e,true);for(let i=0;i<9;i++)G(Math.cos(i*1.9)*.2,.66,Math.sin(i*1.9)*.2,.17,.12,.15,i%3?0x3a2d28:0xd9642c)}
function vaso45(cor=0xfbf6ea){C(0,.14,0,.17,.28,.17,0xd2a548,true);C(0,.3,0,.22,.05,.22,0xd2a548,true);for(let i=0;i<16;i++){const a=i*2.4,r=.07+.15*(i%4)/3,y=.44+.3*((i*7%16)/16);beam(0,.3,0,Math.cos(a)*r,y,Math.sin(a)*r,.012,0x5d8348);O(Math.cos(a)*r,y+.03,Math.sin(a)*r,.13,.11,.13,i%5===4?0xe2b654:cor,i%4===0)}}
function estante45(){beam(0,0,0,0,1.02,0,.07,0x7a4e2e);B(0,.03,0,.5,.06,.4,0x6a3d24,true);put(new T.BoxGeometry(.52,.05,.4),0,1.1,0,1,1,1,0x8a5a35,true,.5);put(new T.BoxGeometry(.42,.035,.3),0,1.14,.01,1,1,1,0xfaf3e2,false,.5)}
function facho45(k=1){const g=new T.Group(),m=[];for(let i=0;i<6;i++){const q=new T.Mesh(facho45.g??=new T.ConeGeometry(.11,.6,7),new T.MeshBasicMaterial({color:[0xffb13b,0xff7a2a,0xffe08a][i%3],transparent:true,opacity:.9}));q.position.set(Math.cos(i*2.2)*.13*(i>0),.28,Math.sin(i*2.2)*.13*(i>0));g.add(q);m.push(q)}g.scale.setScalar(k);g.anda=t=>m.forEach((q,i)=>{const e=1+.3*Math.sin(t*9+i*2)+.16*Math.sin(t*17+i);q.scale.y=e;q.position.y=.3*e;q.rotation.z=.1*Math.sin(t*6+i)});return g}

/* ---------- Ferramentas da cerimônia ---------- */
const caiPano48=c=>(t,dt)=>{for(const p of c.panos)if(p.cai!=null&&t>p.cai&&p.u<1){p.u=Math.min(1,p.u+dt*.8);const e=p.u*p.u;p.g.position.y=p.y-1.1*e;p.g.scale.y=1-.85*e;p.g.visible=p.u<1}}
function ferramentas45(c,R){
 const {padre,povo,film}=c,ligada=new Map()
 c.poeCena=(fn,x=0,y=0,z=0)=>{const g=objeto45(fn);g.position.set(x,y,z);c.peças.push(g);return g}
 // Nos momentos próprios da cerimônia a câmera pode chegar mais perto que na Missa comum.
 const longe=c.olha;c.olha=(w,...o)=>{longe(w,...o);if(w<7)c.foco.w=Math.max(4.6,w*1.5)}
 c.soma=m=>{root.add(m);c.peças.push(m);return m}
 c.hora=h=>{massHour15=h;light15()}
 // A hora do dia passa devagar durante a cerimônia.
 let alvo=null,ult=0;c.anoitece=(h,seg)=>{alvo={de:massHour15??16,h,t0:c.tempo,seg}}
 c.depois.push(t=>{if(alvo&&t-ult>.3){ult=t;const u=clamp((t-alvo.t0)/alvo.seg,0,1);massHour15=alvo.de+(alvo.h-alvo.de)*u;light15();if(u>=1)alvo=null}})
 // Velas do altar e da igreja.
 const pavio=[],cor=new T.Color(),mt=new T.Matrix4(),chamasC=[0xffb32e,0xffb93f].map(x=>new T.Color(x))
 c.velas=v=>{root.traverse(m=>{if(m.userData.glow&&!m.userData.nova45)m.visible=v})
 // A chama desenhada na ponta de cada vela também some.
 if(v)for(const [m,i,q] of pavio.splice(0)){m.setMatrixAt(i,q);m.instanceMatrix.needsUpdate=true}
 else root.traverse(m=>{if(!m.isInstancedMesh||!m.instanceColor)return;for(let i=0;i<m.count;i++){m.getColorAt(i,cor);if(!chamasC.some(q=>Math.abs(q.r-cor.r)+Math.abs(q.g-cor.g)+Math.abs(q.b-cor.b)<.1))continue;m.getMatrixAt(i,mt);const e=mt.elements,h=Math.hypot(e[4],e[5],e[6]);if(h>.3||h<.01)continue;pavio.push([m,i,mt.clone()]);mt.elements[0]=mt.elements[1]=mt.elements[2]=mt.elements[4]=mt.elements[5]=mt.elements[6]=mt.elements[8]=mt.elements[9]=mt.elements[10]=0;m.setMatrixAt(i,mt);m.instanceMatrix.needsUpdate=true}})
 c.acesas=v}
 // Uma vela na mão de cada fiel, com a chama acesa ou não.
 const maos=[];c.velasPovo=acesa=>{
 if(!maos.length)for(const p of povo){const g=objeto45(()=>{C(0,.06,0,.03,.3,.03,0xfbf3dc,true);C(0,.0,0,.09,.02,.09,0xfaf6ea)});g.removeFromParent();const f=chamaViva45(1);f.position.y=.25;const h=chama45(0,.26,0,.42);h.userData.nova45=true;g.add(f,h);p.f.g.children[0].add(g);maos.push({p,g,f,h});c.peças.push(g)}
 for(const q of maos)q.f.visible=q.h.visible=acesa}
 c.apagaPovo=()=>{for(const q of maos.splice(0)){discard(q.g);const i=c.peças.indexOf(q.g);if(i>=0)c.peças.splice(i,1)}}
 c.depois.push(()=>{for(const {p,g} of maos){const J=p.f.alma?.J?.braco?.[1]?.pulso;p.f.reach(1,.1,1.1-.42*p.k-.3*p.s,.32);g.visible=!!J&&p.f.g.visible;if(J)g.position.set(J[0],J[1]+.05,J[2]+.03)}})
 // Objeto comprido levado ao lado do corpo.
 c.carrega=(a,g,dx=.24,dz=.3,y=0)=>{a.reach=()=>{a.f.reach(0,-dx,1.28,dz-.02);a.f.reach(1,-dx+.02,1.02,dz-.02)};const f=()=>{const s=Math.sin(a.a),k=Math.cos(a.a),lx=-dx;g.position.set(a.x+lx*k+dz*s,c.chao(a.x,a.z)+y,a.z-lx*s+dz*k);g.rotation.y=a.a};c.depois.push(f);return ()=>{a.reach=null;const i=c.depois.indexOf(f);if(i>=0)c.depois.splice(i,1)}}
 // Cada fiel vem pelo meio, ajoelha, beija e volta pelo lado para o seu lugar.
 c.beija=(z0,o={},fim)=>{
 const n=Math.min(o.n||9,povo.length),mulher=p=>o.homens&&woman15(c.leigos[povo.indexOf(p)])?1:0,l=[...povo].sort((a,b)=>mulher(a)-mulher(b)||a.z-b.z||Math.abs(a.bx)-Math.abs(b.bx)).slice(0,n);let quem=l.map(p=>{let a=p.volta;if(!a){a=c.ator(4,c.leigos[povo.indexOf(p)]);a.x=p.f.g.position.x;a.z=p.f.g.position.z;a.k=p.k;p.f.g.userData.naFila26=true;p.volta=a}a.p45=p;return a})
 if(o.primeiro)quem=[...o.primeiro,...quem]
 const passo=.78,lug=j=>z0+.62+j*passo,meio=.0;let vez=0,t0=null
 quem.forEach((a,i)=>{const q=a.p45;if(!q)return;const x=q.f.g.position.x,s=Math.sign(x||1);c.vai(a,meio,lug(Math.min(i,8)+.6),{k:0,a:Math.PI,v:1.8,espera:.25*i,por:[[s*.55,q.z],[s*.55,lug(Math.min(i,8)+.6)+.1]]})})
 const chama=()=>{
 if(vez>=quem.length){o.durante?.(-1);return c.toca(3.2,[],fim)}
 const a=quem[vez];quem.slice(vez).forEach((b,j)=>c.vai(b,meio,lug(j),{k:j<3?1:0,b:j?0:.1,a:Math.PI,v:1.5}))
 const espera=vez?1.7:Math.max(3.2,Math.hypot(a.x-meio,a.z-lug(0))/1.4+1.2)
 c.toca(espera,[],()=>{o.durante?.(vez,a);const beija=()=>{a.K=1;a.B=o.baixo??1.05;c.toca(1.5,[[1.05,()=>{a.B=.1}],[1.1,()=>c.incenso&&0]],()=>{const q=a.p45;vez++;if(q){const x=q.f.g.position.x,s=Math.sign(x||1);a.K=0;c.vai(a,x,q.z-(q.cad?0:.3),{k:1,b:.14,a:Math.PI,v:1.7,por:[[s*.62,z0+.8],[s*.62,q.z]]})}else o.volta?.(a);chama()})};beija()})
 }
 c.toca(1.4,[],chama)
 }
 // Panos roxos sobre o crucifixo e as imagens: ficam diante do retábulo e de cada imagem da igreja.
 c.cobre=(cor=0x6a4583)=>{
 for(const g of [...root.children])if(g.userData.veu45)discard(g)
 if(casa20()&&!c.quintal){c.panos=veusCasa48().map(g=>{c.peças.push(g);return {g,y:g.position.y,u:0,cai:null}});c.depois.push(caiPano48(c));return}
 const l=[],raio=new T.Raycaster(),q=new T.Vector3(),d=new T.Vector3(0,0,-1);root.updateMatrixWorld(true);const alvos=[];root.traverse(m=>{if(m.isMesh&&!m.userData.elencoPeca)alvos.push(m)})
 let zt=-1e9;for(const y of [.75,1,1.25])for(const x of [-.2,0,.2]){raio.set(q.set(x,c.mesa+y,c.z+.6),d);const h=raio.intersectObjects(alvos,false).find(h=>h.object.visible);if(h&&h.point.z<c.z)zt=Math.max(zt,h.point.z)}
 if(zt<-1e8)zt=c.altarZ+.1;l.push(c.poeCena(()=>pano45(.95,1.35,cor),0,c.mesa+.5,zt+.09))
 for(const g of objs){const a=g.userData.item;if(!['santo','imagem','quadro'].includes(a?.type)||!g.visible)continue;const b=new T.Box3().setFromObject(g),w=clamp(b.max.x-b.min.x,.4,1.1),h=clamp((b.max.y-b.min.y)*(a.type==='santo'?.62:.9),.4,1.5),lat=a.r%2;const p=c.poeCena(()=>pano45(lat?clamp(b.max.z-b.min.z,.4,1.1):w,h,cor),(b.min.x+b.max.x)/2+(lat?(a.r===1?1:-1)*(b.max.x-b.min.x)/2:0),b.max.y-h+.02,lat?(b.min.z+b.max.z)/2:b.max.z+.05);if(lat)p.rotation.y=a.r===1?Math.PI/2:-Math.PI/2;l.push(p)}
 c.panos=l.map(g=>({g,y:g.position.y,u:0,cai:null}));c.depois.push(caiPano48(c))
 }
 c.descobre=()=>{(c.panos||[]).forEach((p,i)=>p.cai=c.tempo+.25*i)}
 c.flores=()=>{const l=[];const y=c.quintal?.2:c.piso;for(const j of [-1,1]){l.push(c.poeCena(()=>vaso45(),j*1.75,y,c.altarZ+.35),c.poeCena(()=>vaso45(0xf6e7b8),j*2.15,y,c.altarZ+.75))}for(const g of l)g.visible=false;return l}
 // Uma leitura com a página de palavras embaixo.
 c.diz=(t,sub='')=>{c.titulo(t,sub)}
 c.legenda=t=>{let e=film.querySelector('.leg45t');if(!t)return e?.remove();if(!e){e=document.createElement('p');e.className='leg45t';film.append(e)}e.textContent=t;e.style.animation='none';void e.offsetWidth;e.style.animation=''}
}
// Sinos que repicam no Glória, e a matraca de madeira quando eles se calam.
let matraca45=false
const ring45=ring15;ring15=function(f,v,w){if(!matraca45)return ring45(f,v,w);for(let i=0;i<5;i++){tone15(170+30*(i%2),.05,'square',.09,(w||0)+i*.07);tone15(420,.03,'triangle',.08,(w||0)+i*.07)}}
function repica45(n=14){const m=matraca45;matraca45=false;for(let i=0;i<n;i++)ring45([784,988,660,880][i%4],.11,i*.24);for(let i=0;i<n*2;i++)ring45(1760+(i%3)*220,.045,i*.12);matraca45=m}

/* ---------- Novas partes cantadas ---------- */
Object.assign(partes17,{exsultet:['Exsultet','Exsúltet iam angélica turba cælórum'],ladainha:['Ladainha de Todos os Santos','Sancta María, ora pro nobis'],paixao:['Paixão segundo São João','Pássio Dómini nostri Iesu Christi'],pange:['Hino ao Santíssimo','Pange, lingua, gloriósi'],libera:['Absolvição','Líbera me, Dómine'],adeste:['Canto de Natal','Adéste, fidéles'],laudate:['Vésperas','Laudáte Dóminum, omnes gentes'],antifona:['Ladainha de Nossa Senhora','Sancta Dei Génetrix, ora pro nobis']})
Object.assign(silabas26,{exsultet:'Ex súl tet iam an gé li ca tur ba cæ ló rum',ladainha:'San cta Ma rí a o ra pro no bis',paixao:'Pás si o Dó mi ni no stri Ie su Chri sti',pange:'Pan ge lin gua glo ri ó si',libera:'Lí be ra me Dó mi ne',adeste:'Ad é ste fi dé les',laudate:'Lau dá te Dó mi num om nes gen tes',antifona:'San cta De i Gé ne trix o ra pro no bis'})
const doze45=[['A criação do mundo','No princípio, Deus fez o céu, a terra e o homem à sua imagem.'],['Noé e o dilúvio','A arca salva a família de Noé sobre as águas.'],['O sacrifício de Abraão','Abraão obedece, e Deus poupa o seu filho Isaac.'],['A passagem do Mar Vermelho','O povo atravessa a pé enxuto, livre do faraó.'],['A herança dos servos do Senhor','Quem tem sede venha às águas, diz o Senhor.'],['A fonte da sabedoria','Israel aprende de novo o caminho dos mandamentos.'],['Os ossos ressequidos','O espírito sopra, e os mortos ficam de pé.'],['A vinha do Senhor','O Senhor lava e protege a sua casa.'],['O cordeiro da Páscoa','O sangue do cordeiro marca as portas dos hebreus.'],['Jonas em Nínive','A cidade faz penitência e Deus a perdoa.'],['O cântico de Moisés','Moisés entrega a lei e pede fidelidade.'],['Os três jovens na fornalha','No meio do fogo, eles louvam a Deus sem se queimar.']]
const orações45=[['Pela Santa Igreja',''],['Pelo Papa',''],['Pelo clero e pelos fiéis',''],['Pelos catecúmenos',''],['Pelos que sofrem',''],['Pela volta dos que se separaram','']]

/* ---------- As cerimônias ---------- */
const RITOS45={
 /* Sábado Santo: fogo novo, tríplice vela, Exsultet, doze profecias, água batismal, ladainha e a Missa que ilumina a noite. */
 vigilia:{n:'Vigília Pascal',ic:'flame',cor:3,xp:320,pts:60,introito:'Termina a ladainha e o coro entoa o Kyrie',sem:new Set(['pe','credo','agnus']),vao:3.6,ite:['Ite, missa est, allelúia, allelúia','Aleluia volta a ser cantado depois de sete semanas'],
 monta(c){for(const g of grupos45)g.visible=false;if(s.ch.prep45?.d===s.day){this.pts+=Math.round(8*s.ch.prep45.q);this.max+=8}c.hora(15.7);c.velas(false);c.cobre();c.vasos=c.flores();c.cirio=c.poeCena(cirio45,c.quintal?-2.6:-1.95,c.piso,c.borda-.42);c.est=c.poeCena(estante45,1.7,c.chao(1.7,c.borda+.35),c.borda+.35);c.est.rotation.y=Math.PI},
 abre(c,_){
 const {padre,diac,sub,acol,povo,vai,toca,olha,titulo,posicao,gesto,poe,fica}=c,canta=diac||padre,ZF=Math.max(c.base+2.6,c.fundo-.5),R=this,todos=[padre,diac,sub,...acol].filter(Boolean)
 const fogo=c.poeCena(brasa45,0,0,ZF+.55),chamas=c.soma(facho45(1));chamas.position.set(0,.62,ZF+.55);chamas.visible=false;const luzF=c.soma(chama45(0,1.05,ZF+.55,2.6));luzF.userData.nova45=true;luzF.visible=false;c.depois.push(t=>{chamas.anda(t);luzF.scale.setScalar(2.2+.25*Math.sin(t*8))})
 const vara=c.poeCena(arundo45);vara.visible=false;const pontas=[0,2.094,4.189].map(a=>{const f=chamaViva45(1.25);f.position.set(Math.sin(a)*.11,2.23,Math.cos(a)*.11);const h=chama45(Math.sin(a)*.11,2.24,Math.cos(a)*.11,.6);h.userData.nova45=true;f.visible=h.visible=false;vara.add(f,h);return [f,h]})
 const cx=c.cirio.position.x,cz=c.cirio.position.z,cy=c.piso,fc=chamaViva45(1.8),hc=chama45(0,2.36,0,1);hc.userData.nova45=true;fc.position.set(0,2.32,0);c.cirio.add(fc,hc);fc.visible=hc.visible=false
 const graos=cravos45.map(([x,y])=>{const m=new T.Mesh(new T.SphereGeometry(.024,8,6),new T.MeshLambertMaterial({color:0x8c5a24}));m.position.set(x,y,.082);m.visible=false;c.cirio.add(m);return m})
 // Em volta do braseiro, na entrada da igreja.
 poe(padre,{objeto:null,barrete:false});for(const a of acol)poe(a,{objeto:null});if(c.turif)poe(c.turif,{objeto:'turibulo'})
 padre.x=0;padre.z=ZF-.55;padre.a=padre.A=0;[[diac,.95],[sub,-.95]].forEach(([a,x])=>{if(a){a.x=x;a.z=ZF-.3;a.a=a.A=-x*.7}});acol.forEach((a,i)=>{const l=i%2?-1:1;a.x=l*(1.25+.55*(i>>1)*(c.quintal?1:.5));a.z=ZF+.25-(i>>1)*.62;a.a=a.A=-l*1.3})
 posicao('pe');Object.assign(c.vista,{w:15,x:0,y:1,z:ZF-1.5,s:-.71,u:.53});olha(7,0,.7,ZF,-.75,.5)
 fila45([
 n=>{titulo('Sábado Santo','A tarde cai. A igreja está às escuras e em silêncio.');toca(4.2,[],n)},
 n=>{titulo('O fogo novo','Da pedra sai a faísca que acende as brasas');olha(5.4,0,.7,ZF+.2,-.8,.5);ordem45('Acender o fogo novo',{ic:'flame',seg:2.4,cb(){chamas.visible=luzF.visible=true;sound15('place');toca(2.2,[],n)}})},
 n=>{titulo('Bênção do fogo','Três orações, água benta e incenso');gesto(padre,'abre',1.6);toca(2.4,[],()=>ordem45('Aspergir com água benta',{ic:'droplets',seg:2.2,lat:'Aspérges me, Dómine',cb(){gesto(padre,'abencoa',1.5);toca(2,[],()=>ordem45('Incensar o fogo',{ic:'cloud',seg:2.2,cb(){gesto(padre,'incensa',2);for(let i=0;i<7;i++)c.incenso(-.2+i*.07,1.2+.05*i,ZF+.3);toca(2.2,[],n)}}))}}))},
 // A vara com três velas: três paradas, cada vez num tom mais alto.
 n=>{titulo('A tríplice vela','Uma só vara e três velas: a Santíssima Trindade');vara.visible=true;c.solta=c.carrega(canta,vara,.26,.34);poe(canta,{canta:false});vai(canta,0,ZF-1,{a:Math.PI,v:1.2});vai(padre===canta?null:padre,0,ZF+.1,{a:Math.PI,por:[[.9,ZF-.3]]});acol.forEach((a,i)=>{const l=i%2?-1:1;vai(a,l*.42,ZF+.4+(i>>1)*.62,{a:Math.PI,v:1.2})});if(sub)vai(sub,0,ZF-1.9,{a:Math.PI,v:1.3});olha(7.4,0,.9,ZF-.8,-.72,.5);toca(3.4,[],n)},
 ...[0,1,2].map(i=>n=>{const z=[ZF-1,(ZF+c.base)/2-.3,c.base+.75][i];if(i)vai(canta,0,z,{a:Math.PI,v:1.05});if(i){if(sub)vai(sub,0,Math.max(c.base+.1,z-.9),{a:Math.PI,v:1.05});if(padre!==canta)vai(padre,0,z+.95,{a:Math.PI,v:1.05});acol.forEach((a,k)=>vai(a,(k%2?-1:1)*.42,z+1.4+(k>>1)*.55,{a:Math.PI,v:1.05}))}
 olha(7.2,0,.95,z,-.74,.48);toca(i?Math.max(2.6,Math.abs(z-canta.z)/.75+.8):1.2,[],()=>{titulo(['Primeira','Segunda','Terceira'][i]+' estação','Acende-se a '+['primeira','segunda','terceira'][i]+' vela, e a voz sobe um tom');pontas[i].forEach(q=>q.visible=true);ordem45('Lumen Christi',{ic:'flame',seg:2.5,lat:'Deo grátias',cb(){poe(canta,{canta:true});organ15([261.6,293.7,329.6][i],1.8,.13);organ15([392,440,493.9][i],1.6,.09,.3);for(const a of todos)if(a!==canta)c.genuflete(a);posicao('joelhos');toca(3.4,[[1.9,()=>{poe(canta,{canta:false});posicao('pe')}]],n)}})})}),
 // Exsultet, cravos de incenso e o círio.
 n=>{titulo('O círio pascal','O diácono canta o louvor da noite santa');vai(canta,cx+.72,cz+.55,{a:-Math.PI/2-.4,v:1.4});if(sub)vai(sub,cx+1.45,cz+.5,{a:-1.9});if(padre!==canta)vai(padre,c.X,c.z,{a:Math.PI+.5});acol.forEach((a,i)=>vai(a,(i%2?-1:1)*(1.25+(i>>1)*.6)+(i%2?0:.2),c.lado+(i%2?.5:0),{a:Math.PI}));olha(7.2,cx*.6,1.1,cz+.2,-.7,.44);toca(4.2,[],n)},
 n=>{c.anoitece(17.3,60);c.bloco(['exsultet'],true,n)},
 n=>{titulo('Os cinco grãos de incenso','Põem-se em cruz no círio, lembrando as cinco chagas');olha(2.6,cx,cy+1.72,cz,-.42,.24);if(c.solta){c.solta();c.solta=null;vara.position.set(cx-.5,cy,cz-.1);vara.rotation.z=0}toca(1.6,[],()=>pontos45(c,cravos45.map(([x,y],i)=>({p:[cx+x,cy+y,cz+.1],t:String(i+1)})),i=>{graos[i].visible=true},()=>toca(1.2,[],n)))},
 n=>{olha(6.6,cx*.6,1.2,cz,-.7,.44);ordem45('Acender o círio pascal',{ic:'flame',seg:2.4,lat:'O vere beáta nox',cb(){fc.visible=hc.visible=true;organ15(523,1.8,.12);titulo('Lumen Christi','A chama passa do círio para as velas dos fiéis');c.velasPovo(false);let k=0;toca(4.6,[[.9,()=>{c.velasPovo(true);olha(9.6,0,.8,c.borda+1.6,-.7,.5)}],[2,()=>organ15(659,1.6,.1)]],n)}})},
 // As doze profecias.
 ...doze45.map(([t,x],i)=>n=>{
 if(!i){c.anoitece(18.85,150);c.apagaPovo();for(const a of todos)poe(a,{canta:false})}
 const le=[sub||acol[0],...acol.slice(0,3)][i%4],de=le.lug45||(le.lug45=[le.x,le.z,le.A]);posicao('sentados');vai(le,1.7,c.borda+.85,{a:Math.PI,v:2.2});vai(padre,c.X,c.z,{a:Math.PI,p:.12})
 const v=i%3;olha(v===0?6.6:v===1?8.8:7.4,v===1?0:1,.95,v===1?c.borda+1.7:c.borda+.3,v===2?-.95:-.7,.46);titulo((i+1)+'ª profecia',t);poe(le,{canta:false})
 toca(5.6,[[1.3,()=>{c.legenda(x);poe(le,{canta:true});organ15(mode15[i%7],1,.05)}],[5,()=>poe(le,{canta:false})]],()=>{c.legenda('');vai(le,de[0],de[1],{a:de[2],v:2.2})
 if(i===11)return toca(1.4,[],n)
 ordem45('Flectámus génua',{ic:'chevrons-down',seg:1.7,lat:'Ajoelhemo-nos',cb(){posicao('joelhos');for(const a of todos)if(a!==padre&&!a.rota.length)fica(a,{k:1});fica(padre,{b:.4});toca(1.7,[],()=>ordem45('Leváte',{ic:'chevrons-up',seg:1.3,lat:'Levantai-vos',cb(){posicao('pe');for(const a of todos)if(a!==padre)fica(a,{k:0});fica(padre,{b:.05});gesto(padre,'abre',1.2);toca(1.7,[],n)}}))}})})
 }),
 // Bênção da água.
 n=>{const x=-1.25,z=c.borda+1.15;const pia=c.poeCena(pia45,x,0,z);c.pia=pia;for(const a of todos)poe(a,{canta:false});vai(padre,x+.05,z-.78,{a:0,por:[[0,c.borda+.3]]});if(diac)vai(diac,x+.95,z-.35,{a:-1.3,por:[[.2,c.borda+.5]]});posicao('pe');olha(5.6,x+.3,.8,z-.1,-.8,.52);titulo('Bênção da água','A água do batismo é dividida em cruz e lançada aos quatro cantos do mundo');toca(4,[],()=>ordem45('Dividir a água em cruz',{ic:'cross',seg:2.2,cb(){gesto(padre,'abencoa',1.6);tone15(700,.3,'sine',.08);toca(2,[],()=>ordem45('Lançar aos quatro cantos',{ic:'droplets',seg:2.2,cb(){gesto(padre,'abre',1.4);[0,.3,.6,.9].forEach(t=>tone15(900+t*400,.16,'sine',.07,t));toca(1.9,[],n)}}))}}))},
 n=>{titulo('O círio desce às águas','Três vezes, cada vez mais fundo');const g=c.cirio,p0=g.position.clone(),alt=[1.02,.94,.84];const x=-1.25,z=c.borda+1.15;c.cirio.children.forEach(m=>0);const vela=c.poeCena(()=>{C(0,.58,0,.13,1.16,.13,0xfbf3dc,true)}),f=chamaViva45(1.6);f.position.y=1.24;const h=chama45(0,1.26,0,.9);h.userData.nova45=true;vela.add(f,h);let y=1.35,Y=1.35;vela.position.set(x,y,z);c.depois.push((t,dt)=>{y+=(Y-y)*Math.min(1,dt*3);vela.position.y=y});padre.reach=()=>{padre.f.reach(0,-.06,Math.min(1.6,y+.42),.62);padre.f.reach(1,.06,Math.min(1.45,y+.2),.62)}
 const faz=i=>{if(i===3){Y=1.5;return toca(1.6,[],()=>{padre.reach=null;vela.visible=false;n()})}ordem45('Mergulhar o círio',{ic:'chevrons-down',seg:1.8,lat:(i+1)+'ª vez, Descéndat in hanc plenitúdinem',cb(){Y=[.88,.8,.7][i];organ15([330,370,415][i],1.4,.1);toca(1.7,[[1,()=>{Y=1.35}]],()=>faz(i+1))}})};faz(0)},
 n=>{ordem45('Aspergir os fiéis',{ic:'droplets',seg:2,cb(){olha(9,0,.7,c.borda+2.2,-.7,.5);gesto(padre,'abencoa',1.4);[0,.12,.24,.36].forEach(t=>tone15(1100-t*600,.12,'sine',.06,t));toca(2.4,[],n)}})},
 // Prostração e ladainha.
 n=>{if(c.pia)c.pia.visible=false;titulo('Ladainha de Todos os Santos','Os ministros se prostram diante do altar');posicao('joelhos');const z=c.borda+2.35;[[padre,0],[diac,.74],[sub,-.74]].forEach(([a,x])=>vai(a,x,z,{a:Math.PI,por:[[x||.05,c.borda+.6]],chega:()=>{a.D=1}}));for(const a of acol)fica(a,{k:1});olha(7.6,0,.35,c.borda+1.2,-.85,.62);toca(6.4,[],n)},
 n=>c.bloco(['ladainha'],false,n),
 // A noite chegou: a igreja se ilumina.
 n=>{for(const a of [padre,diac,sub])if(a)a.D=0;titulo('Peccatóres, te rogámus, audi nos','Os ministros vão à sacristia vestir o branco');toca(3.6,[],n)},
 n=>{const sai=c.sedX>1.5?c.sedX:2.6;[padre,diac,sub].forEach((a,i)=>vai(a,sai+.4,c.borda-.5-i*.35,{a:0,v:1.7,por:[[.2,c.borda+.7]]}));c.anoitece(19.4,9);const vs=c.vasos;acol.slice(0,4).forEach((a,i)=>{const g=vs[i];vai(a,(g.position.x>0?1:-1)*(1.45),g.position.z+.55,{a:Math.PI,v:2,espera:i*.5,chega:()=>{g.visible=true;if(i===3)for(const q of grupos45)q.visible=true;gesto(a,'oferta',1);tone15(mode15[i*2],.5,'sine',.1);c.postos(0)}})});olha(9.4,0,1.3,c.z-.1,-.62,.4);titulo('Depois das sete da noite','Os acólitos põem as flores e acendem o altar');toca(6.8,[],()=>ordem45('Acender as velas do altar',{ic:'flame',seg:2.6,cb(){c.velas(true);rito45.cor=0;for(const a of [padre,diac,sub,...acol])if(a)poe(a,{cor:0});c.refazAltar();organ15(392,2,.12);organ15(523,2,.1,.2);toca(3.6,[],n)}}))}
 ],()=>{c.vigilia=true;posicao('pe');c.missa()})
 },
 parte(k,c){if(k==='gloria'){repica45(20);c.descobre()}},
 antesSaida(c,n){posicaoFim45(c);c.titulo('Vésperas breves','No lugar da antífona da Comunhão, a igreja canta o Aleluia');c.bloco(['laudate'],false,()=>{c.titulo('Regina cæli, lætáre, allelúia','A noite santa termina em festa');repica45(12);c.toca(4,[],n)})}},

 /* Sexta-feira Santa: Missa dos Pré-santificados. */
 sexta:{n:'Sexta-feira Santa',ic:'cross',cor:5,xp:220,pts:45,sem:new Set(),vao:3.2,preso:true,
 monta(c){c.hora(15);c.velas(false);matraca45=true},
 abre(c){
 const {padre,diac,sub,acol,vai,toca,olha,titulo,posicao,gesto,poe,fica}=c,todos=[padre,diac,sub,...acol].filter(Boolean),mudo=acol.filter(a=>a!==c.turif)
 for(const a of todos)poe(a,{objeto:null,barrete:false})
 // O altar fica nu.
 const pano=c.poeCena(()=>pano45(.75,1.05,0x2b2c36),0,c.mesa+.62,c.altarZ+.3);pano.visible=false
 const cruz=c.poeCena(cruzAdora45),panos=[[0,.62,0,.2],[-.26,.3,-.3,.5],[.26,.3,-.3,.5]].map(([x,h,z,w],i)=>{const g=c.poeCena(()=>{i?O(x*.75,.05,-.3,.36,.13,.17,0x6a4583,true):(O(0,.06,.15,.2,.14,.85,0x6a4583,true));if(!i)O(0,.06,-.45,.17,.14,.26,0x6a4583,true)});return g});const grupo=new T.Group();root.add(grupo);c.peças.push(grupo);grupo.add(cruz,...panos);grupo.visible=false
 fila45([
 n=>{titulo('Sexta-feira Santa','Sem sinos, sem velas e sem flores. O altar está nu.');toca(5.6,[[.1,()=>{todos.forEach((a,i)=>{a.x=a===diac?.6:a===sub?-.6:a===padre?0:(i%2?-.34:.34);a.z=a===padre?c.base+2.2:a===diac||a===sub?c.base+2.2:c.base+1.2-((i>>1)*.1)});posicao('pe');vai(padre,0,c.borda+2.3,{a:Math.PI,v:1});if(diac){vai(diac,.74,c.borda+2.3,{a:Math.PI,v:1});vai(sub,-.74,c.borda+2.3,{a:Math.PI,v:1})}c.postos(0);Object.assign(c.vista,{w:15,x:0,y:1,z:c.base+3});olha(8.4,0,.7,c.borda+1.2,-.75,.5)}]],n)},
 n=>ordem45('Prostrar-se em silêncio',{ic:'chevrons-down',seg:2.4,cb(){posicao('joelhos');for(const a of [padre,diac,sub])if(a)a.D=1;for(const a of acol)fica(a,{k:1});olha(6.6,0,.3,c.borda+1.3,-.95,.62);toca(7,[[5.4,()=>{for(const a of [padre,diac,sub])if(a)a.D=0}]],n)}}),
 n=>{posicao('sentados');for(const a of acol)fica(a,{k:0});c.poePadre(c.X,{p:.1});if(diac)c.fila();const le=sub||acol[0];titulo('Leitura do profeta Oseias','Ele nos feriu e há de nos curar');vai(le,1.6,c.borda+.4,{a:Math.PI});poe(le,{objeto:'aberto'});olha(7.4,.6,.9,c.borda+.2,-.72,.46);toca(6,[[2.4,()=>poe(le,{canta:true})]],()=>{titulo('Leitura do Êxodo','O cordeiro sem mancha, imolado ao entardecer');toca(5,[[4.8,()=>{poe(le,{canta:false,objeto:null});c.postos(0);if(sub)vai(sub,-.72,c.z+.5,{a:Math.PI})}]],n)})},
 n=>{posicao('pe');if(diac)poe(diac,{objeto:'aberto'});c.bloco(['paixao'],true,n)},
 n=>{if(diac)poe(diac,{objeto:null});titulo('Et inclináto cápite, trádidit spíritum','Todos se ajoelham diante da morte do Senhor');ordem45('Ajoelhar em silêncio',{ic:'chevrons-down',seg:2.4,cb(){posicao('joelhos');for(const a of todos)fica(a,{k:1,b:.35});tone15(98,3,'sine',.13);toca(5.4,[[4.6,()=>{posicao('pe');for(const a of todos)fica(a,{k:0,b:0})}]],n)}})},
 ...orações45.map(([t],i)=>n=>{if(!i)olha(8.6,.2,.8,c.borda+.7,-.7,.5);c.poePadre(c.X,{p:.2});titulo('Orações solenes',t);toca(1.9,[],()=>ordem45('Flectámus génua',{ic:'chevrons-down',seg:1.5,lat:'Ajoelhemo-nos',cb(){posicao('joelhos');for(const a of todos)if(a!==padre)fica(a,{k:1});fica(padre,{b:.4});toca(1.5,[],()=>ordem45('Leváte',{ic:'chevrons-up',seg:1.3,lat:'Levantai-vos',cb(){posicao('pe');for(const a of todos)fica(a,{k:0,b:0});toca(1.2,[],n)}}))}}))}),
 // O descobrimento da Cruz, em três passos e três tons.
 ...[0,1,2].map(i=>n=>{const x=[c.X,c.X*.55,0][i],Z=[c.z,c.z+.1,c.z][i];if(!i){grupo.visible=true;c.leva45=c.depois.push(()=>{if(c.cruzNoChao)return;const a=padre,s=Math.sin(a.a),k=Math.cos(a.a),u=c.erg||0;grupo.position.set(a.x+.42*s,c.chao(a.x,a.z)+1.12+.32*u,a.z+.42*k);grupo.rotation.set(Math.PI/2,0,0);grupo.rotation.order='YXZ';grupo.rotation.y=a.a});padre.reach=()=>{padre.f.reach(0,-.1,1.02+.3*(c.erg||0),.38);padre.f.reach(1,.1,1.16+.3*(c.erg||0),.38)}}
 c.titulo('A santa Cruz, '+['primeiro','segundo','terceiro'][i]+' canto',['Descobre-se o alto da Cruz','Descobre-se o braço direito','A Cruz aparece inteira'][i]);vai(padre,x,Z,{a:0,v:1.2});if(diac){vai(diac,x+.62,Z+.12,{a:0,v:1.2});vai(sub,x-.62,Z+.12,{a:0,v:1.2})}olha(6.4-i*.4,x*.7,1.15,Z+.3,-.55,.36)
 toca(3,[],()=>ordem45('Ecce lignum Crucis',{ic:'cross',seg:2.5,lat:'Veníte, adorémus',cb(){panos[[0,2,1][i]].visible=false;if(i===2)panos[0].visible=false;let u=0;c.extras.push((t,dt)=>{if(c.cruzNoChao)return;c.erg=Math.min(1,(c.erg||0)+dt*.6)});organ15([261.6,293.7,329.6][i],2.4,.11);organ15([392,440,493.9][i],2.2,.08,.4);poe(padre,{canta:true});toca(5,[[1.8,()=>{poe(padre,{canta:false});posicao('joelhos');for(const a of todos)if(a!==padre)fica(a,{k:1})}],[4.3,()=>{posicao('pe');for(const a of todos)fica(a,{k:0})}]],n)}}))}),
 n=>{titulo('Adoração da Cruz','O padre tira os sapatos e faz três genuflexões');const z0=c.borda+.75;c.z45=z0;const alm=c.poeCena(()=>almofada45(0x6a4583),0,0,z0);vai(padre,0,z0-.6,{a:0,v:1.1,por:[[0,c.borda-.1]],chega:()=>{fica(padre,{k:1,b:.5})}});if(diac){vai(diac,.8,z0-.55,{a:-.6});vai(sub,-.8,z0-.55,{a:.6})}toca(4.4,[[3.4,()=>{c.cruzNoChao=true;padre.reach=null;grupo.rotation.set(.12,0,0);grupo.position.set(0,.13,z0+.02)}]],()=>{vai(padre,.0,z0+2.7,{a:Math.PI,v:1.3,k:1,por:[[-.7,z0-.3],[-.7,z0+2.4]]});olha(6.6,0,.45,z0+1,-.85,.58);toca(4.8,[],n)})},
 ...[1,2,3].map(i=>n=>ordem45(['','Primeira','Segunda','Terceira'][i]+' genuflexão',{ic:'chevrons-down',seg:1.7,lat:'Adorámus te, Christe',cb(){fica(padre,{k:1,b:.5});toca(1.8,[[1.2,()=>{fica(padre,{k:0,b:0});vai(padre,0,c.z45+[0,1.95,1.25,.62][i],{a:Math.PI,k:i===3?1:0,v:1.2})}]],n)}})),
 n=>{fica(padre,{k:1,b:1.05});toca(2.2,[[1.5,()=>{fica(padre,{k:0,b:0});vai(padre,-1.15,c.z45-.1,{a:.9,v:1.3,por:[[-.7,c.z45+.4]]})}]],()=>{titulo('Adoração da Cruz','Primeiro os homens, depois as mulheres. O coro canta os Impropérios.');c.beija(c.z45,{n:10,homens:1},n)})},
 // Procissão com a hóstia guardada desde a Quinta-feira.
 n=>{c.cruzNoChao=true;titulo('Vexílla Regis pródeunt','A hóstia consagrada ontem volta do altar do repouso');c.velas(true);posicao('joelhos');vai(padre,c.sedX>1.6?c.sedX-.3:2.1,c.borda+.7,{a:Math.PI,v:1.6,por:[[1.3,c.borda+.8]]});toca(4.6,[[3.6,()=>poe(padre,{objeto:'velado',veu:true})]],()=>{vai(padre,0,c.pe,{a:Math.PI,v:1.1,por:[[.2,c.borda+.75]]});olha(8.4,0,.7,c.borda+.2,-.72,.5);if(c.turif)vai(c.turif,.9,c.pe+.1,{a:Math.PI});toca(5,[],()=>{poe(padre,{objeto:null,veu:false});c.chegaAltar();c.veu.visible=false;c.naMesa();c.poePadre(0,{b:.2});toca(2.4,[],n)})})},
 n=>{titulo('Elevação da hóstia','Com uma só mão, sem sinos. Só o padre comunga hoje.');olha(6.2,.05,1.2,c.z-.2,-1.7,.62);let t0=null;padre.reach=()=>{t0??=c.tempo;const u=c.suave((c.tempo-t0-1)/1.2)-c.suave((c.tempo-t0-4)/1);const y=1.15+.75*u;poe(padre,{segura:{hostia:[.02,y,.36],vira:1}})};toca(6.4,[[1.4,()=>ring15(300,.2)]],()=>{padre.reach=null;poe(padre,{segura:null});c.calice.visible=false;fica(padre,{b:.45});toca(3,[],n)})},
 n=>{titulo('Em silêncio','Os ministros saem sem canto e sem bênção. Amanhã, a tarde trará o fogo novo.');c.velas(false);olha(9,0,.6,c.borda+1,-.7,.5);todos.forEach((a,i)=>vai(a,(a===padre?0:i%2?-.34:.34),c.fundo+1.2-(todos.length-i)*.2,{a:0,v:1.4,espera:i*.35,por:[[.6,c.borda+.8],[.62,c.z45+1.4]]}));toca(7.5,[],n)}
 ],()=>c.acaba())
 }},

 /* Quinta-feira Santa: a Missa da Ceia, o altar do repouso e a desnudação dos altares. */
 quinta:{n:'Quinta-feira Santa',ic:'grape',cor:0,xp:160,pts:35,introito:'O coro canta o Introito da Cruz',
 monta(c){c.hora(18);matraca45=false},
 parte(k){if(k==='gloria'){repica45(18);note('Os sinos tocam no Glória e se calam até a Vigília Pascal.')}else if(k==='epistola')matraca45=true},
 antesSaida(c,n){
 const {padre,diac,sub,acol,vai,toca,olha,titulo,posicao,poe,fica}=c;matraca45=true
 const x=c.sedX>1.6&&!c.quintal?-Math.min(3.1,c.sedX+.2):-2.5,z=c.borda+.55,rep=c.poeCena(()=>{B(0,.5,0,1.25,1,.6,0xf6efdd,true);B(0,1.02,0,1.35,.06,.68,0xfaf6ea,true);B(0,1.35,-.06,.5,.6,.4,0xd2a548,true);B(0,1.35,.15,.36,.46,.02,0xfaf6ea);B(0,1.4,.165,.03,.22,.01,0x9b2f36);B(0,1.44,.165,.14,.03,.01,0x9b2f36);for(const j of [-1,1])for(const k of [.42,.6]){C(j*k,1.25,.1,.045,.36,.045,0xfbf3dc,true)}for(const j of [-1,1]){local12(j*.95,0,.12,0,()=>vaso45())}B(0,2,-.28,1.5,.1,.1,0xd2a548);for(let i=0;i<9;i++)O(-.7+i*.175,1.3,-.3,.2,1.45,.06,i%2?0xf3e7c6:0xfaf6ea)},x,c.chao(x,z),z);for(const j of [-.6,-.42,.42,.6]){const h=chama45(j,1.5,.1,.5);h.userData.nova45=true;rep.add(h)}
 fila45([
 q=>{titulo('Procissão ao altar do repouso','O Santíssimo ficará guardado até amanhã');posicao('joelhos');c.poePadre(0,{b:.2});toca(2.4,[],()=>ordem45('Tomar o Santíssimo nas mãos',{ic:'sun',seg:2.4,cb(){poe(padre,{objeto:'velado',veu:true});c.calice.visible=false;q()}}))},
 q=>{for(const a of [c.cero1,c.cero2,...c.tochas])poe(a,{objeto:'tocha'});vai(padre,0,c.base+1.6,{a:0,v:.95,por:[[0,c.borda-.1]]});acol.forEach((a,i)=>vai(a,(i%2?-1:1)*.5,c.base+2.6+(i>>1)*.6,{a:0,v:1.05}));if(diac){vai(diac,.6,c.base+1.5,{a:0,v:.95});vai(sub,-.6,c.base+1.5,{a:0,v:.95})}olha(8.6,-.3,.8,c.base+1,-.7,.5);toca(2.4,[],()=>c.bloco(['pange'],true,q))},
 q=>{titulo('Tantum ergo Sacraméntum','O altar do repouso, com flores e velas');vai(padre,x,z+.82,{a:Math.PI,v:1.1});acol.forEach((a,i)=>vai(a,x+(i%2?-1:1)*(.85+.3*(i>>1)),z+1.5+(i>>1)*.5,{a:Math.PI,k:1,v:1.4}));if(diac){vai(diac,x+.7,z+1.1,{a:Math.PI,k:1});vai(sub,x-.7,z+1.1,{a:Math.PI,k:1})}olha(6,x+.4,.95,z+.6,-.75,.46);toca(4.6,[],()=>ordem45('Guardar o Santíssimo',{ic:'lock',seg:2.2,cb(){poe(padre,{objeto:null,veu:false});fica(padre,{k:1,b:.4});for(let i=0;i<6;i++)c.incenso(x-.3+i*.1,1.1+i*.05,z+.7);toca(4.2,[],q)}}))},
 q=>{titulo('Desnudação dos altares','Divisérunt sibi vestiménta mea');rito45.cor=3;for(const a of [padre,diac,sub])poe(a,{cor:3});c.velas(false);const h=c.poeCena(()=>0);vai(padre,-.7,c.z+.1,{a:Math.PI,v:1.7,por:[[0,c.borda+.6]]});vai(acol[0],.8,c.z+.1,{a:Math.PI,v:1.9,por:[[.2,c.borda+.6]]});olha(7.2,0,1,c.z,-.7,.44);toca(4.4,[],()=>{let k=0;const tira=()=>{if(k===3){c.missal.visible=false;return toca(1.8,[],q)}ordem45(['Tirar o missal e as sacras','Dobrar as toalhas','Deixar o altar nu'][k],{ic:'layers',seg:1.8,cb(){k++;gestoTira45(c,k);toca(1.5,[],tira)}})};tira()})}
 ],()=>{matraca45=false;c.anoitece(20,3);c.titulo('A igreja fica em vigília','Os fiéis se revezam em adoração até a meia-noite');c.toca(3.4,[],n)})}},

 /* Domingo de Ramos. */
 ramos:{n:'Domingo de Ramos',ic:'palmtree',cor:3,xp:150,pts:35,introito:'Glória, laus et honor',
 monta(c){c.cobre()},
 abre(c){
 const {padre,diac,sub,acol,vai,toca,olha,titulo,posicao,gesto,poe}=c,mesaR=c.poeCena(()=>{B(0,.4,0,1.1,.8,.6,0xf6efdd,true);for(let i=0;i<14;i++)palma45(-.42+i*.065,.84+.01*(i%3),-.05+(i%4)*.05,1.3+.2*(i%3))},1.55,c.chao(1.55,c.borda+.2),c.borda+.2)
 poe(padre,{objeto:null,barrete:false});for(const a of acol)poe(a,{objeto:null});padre.x=.55;padre.z=c.borda+.15;padre.a=padre.A=1.3;acol.forEach((a,i)=>{a.x=(i%2?-1:1)*(1+.5*(i>>1))-.2;a.z=c.lado;a.a=a.A=Math.PI});if(diac){diac.x=.2;diac.z=c.borda-.4;sub.x=-.4;sub.z=c.borda-.4}
 posicao('pe');Object.assign(c.vista,{w:14,x:0,y:1,z:c.base+2});olha(6.6,1,.8,c.borda+.2,-.8,.5)
 fila45([
 n=>{titulo('Bênção dos ramos','Hosánna fílio David');toca(3.6,[],()=>ordem45('Abençoar os ramos',{ic:'hand',seg:2.4,cb(){gesto(padre,'abencoa',1.6);toca(2,[],()=>ordem45('Aspergir e incensar',{ic:'droplets',seg:2.1,cb(){gesto(padre,'incensa',1.8);for(let i=0;i<6;i++)c.incenso(1.2+i*.12,1.1,c.borda+.3);toca(2.2,[],n)}}))}}))},
 n=>{titulo('Distribuição dos ramos','Cada fiel ajoelha, beija o ramo e a mão do padre');vai(padre,0,c.borda+.05,{a:0,v:1.4});mesaR.position.x=1.9;olha(6.8,0,.7,c.borda+1,-.85,.52);c.beija(c.borda+.1,{n:7,baixo:.35,durante(i,a){if(a)palmaMao45(c,a)}},n)},
 n=>{for(const p of c.povo)if(!p.volta)palmaMao45(c,p);titulo('A procissão dos ramos','Todos saem cantando e voltam à porta fechada');mesaR.visible=false;toca(3,[],()=>{fora45('ramos',()=>n())})}
 ],()=>{posicao('pe');c.missa()})
 }},

 /* Natal: depois da Missa, todos beijam o pé do Menino Jesus. */
 natal:{n:'Missa do Galo',ic:'star',cor:0,xp:180,pts:45,introito:'Dóminus dixit ad me',vao:2.4,
 monta(c){c.hora(23.6);c.flores().forEach(g=>g.visible=true)},
 antesSaida(c,n){
 const {padre,diac,sub,vai,toca,olha,titulo,posicao,poe,fica}=c,z0=c.borda+.62
 fila45([
 q=>{titulo('Adéste, fidéles','O padre traz a imagem do Menino Jesus');vai(padre,0,z0-.62,{a:0,v:1.1,por:[[0,c.borda-.1]]});const a=c.poeCena(almofada45,0,0,z0),m=c.poeCena(menino45);let posta=false;m.scale.setScalar(1.5);a.scale.setScalar(1.3);const luzM=chama45(0,.42,0,1.5);luzM.userData.nova45=true;a.add(luzM);c.depois.push(()=>{if(!posta){m.position.set(padre.x+.36*Math.sin(padre.a),c.chao(padre.x,padre.z)+.98,padre.z+.36*Math.cos(padre.a));m.rotation.y=padre.a+Math.PI}});padre.reach=()=>{padre.f.reach(0,-.13,1.12,.34);padre.f.reach(1,.13,1.12,.34)};olha(6.2,0,.7,z0-.2,-.72,.5);toca(3.8,[],()=>ordem45('Pousar o Menino na almofada',{ic:'heart',seg:2.4,cb(){fica(padre,{k:1,b:.5});toca(1.6,[[1.2,()=>{posta=true;padre.reach=null;m.position.set(0,-.03,z0);m.rotation.y=0;[784,988,1175].forEach((f,i)=>ring15(f,.09,i*.2))}]],q)}}))},
 q=>{fica(padre,{k:1,b:1.05});toca(2.6,[[1.8,()=>{fica(padre,{k:0,b:0});vai(padre,-1.1,z0-.15,{a:1,v:1.2})}]],()=>{titulo('Adoração do Menino Jesus','Cada um ajoelha na fila, beija o pé da imagem e volta ao lugar');olha(6,0,.45,z0+.9,-.85,.58);c.beija(z0,{n:10,durante(i){if(i>=0&&i%3===0)[523,659,784,1047].forEach((f,k)=>tone15(f,.6,'sine',.05,k*.16))}},q)})},
 q=>{c.bloco(['adeste'],false,q)}
 ],n)}},

 /* Fiéis defuntos: o catafalque no centro da igreja. */
 finados:{n:'Missa dos Fiéis Defuntos',ic:'cross',cor:5,xp:130,pts:30,requiem:true,introito:'Réquiem ætérnam dona eis, Dómine',vao:4.2,ite:['Requiéscant in pace','O coro responde: Amen'],
 monta(c){const z=Math.min(c.borda+2.9,Math.max(c.borda+1.95,c.fundo-1.6)),k=c.fundo-c.borda<4.4?.8:1,g=c.poeCena(()=>{catafalco45();for(const j of [-1,1])for(const q of [-.95,0,.95])castical45(j*.72,q)},0,0,z);g.scale.setScalar(k);for(const j of [-1,1])for(const q of [-.95,0,.95]){const h=chama45(j*.72,1.58,q,.6);h.userData.nova45=true;g.add(h);const f=chamaViva45();f.position.set(j*.72,1.56,q);g.add(f)}c.cat=z;c.k45=k;this.meio={x:1.02*k,z0:z-1.25*k,z1:z+1.25*k}},
 antesSaida(c,n){
 const {padre,diac,sub,acol,vai,toca,olha,titulo,posicao,poe,fica,gesto}=c,z=c.cat,k=c.k45,w=1.12*k,volta=(faz,fim)=>{const l=[[w,z-.95*k],[w,z],[w,z+.95*k],[-w,z+.95*k],[-w,z],[-w,z-.95*k]];let i=0;const vaiP=()=>{if(i===6)return fim();const [x,Z]=l[i];vai(padre,x,Z,{a:x>0?-Math.PI/2:Math.PI/2,v:1.5,por:i===3?[[w,z+1.4*k],[-w,z+1.4*k]]:[]});toca(i===3?2.6:1.3,[],()=>{faz(i);i++;toca(.75,[],vaiP)})};vaiP()}
 rito45.meio=null
 fila45([
 q=>{titulo('Absolvição','O padre deixa a casula e vem ao catafalque');posicao('pe');vai(padre,0,z-1.62*k,{a:0,v:1.2,por:[[0,c.borda-.1]]});if(diac)vai(diac,.7,z-1.7*k,{a:0,por:[[.3,c.borda+.2]]});const cr=sub||acol[0];vai(cr,0,z+1.75*k,{a:Math.PI,por:[[-1.15,c.borda+.5],[-1.15,z+1.4*k]]});olha(8.2,0,.7,z,-.72,.52);toca(5,[],()=>c.bloco(['libera'],false,q))},
 q=>{titulo('Pater noster','O padre dá a volta aspergindo com água benta');olha(6.6,0,.7,z,-.72,.52);ordem45('Aspergir o catafalque',{ic:'droplets',seg:2.3,cb(){volta(i=>{gesto(padre,'abencoa',.7);tone15(1000-i*60,.14,'sine',.07)},q)}})},
 q=>{titulo('Et ne nos indúcas in tentatiónem','E de novo em volta, com o incenso');vai(padre,0,z-1.62*k,{a:0,v:1.6});ordem45('Incensar o catafalque',{ic:'cloud',seg:2.6,cb(){poe(padre,{objeto:'turibulo'});if(c.turif)poe(c.turif,{objeto:'naveta'});volta(i=>{gesto(padre,'incensa',.8);for(let j=0;j<4;j++)c.incenso(padre.x*.55,1+j*.1,padre.z)},()=>{poe(padre,{objeto:null});if(c.turif)poe(c.turif,{objeto:'turibulo'});q()})}})},
 q=>{vai(padre,0,z-1.62*k,{a:0,v:1.6});posicao('joelhos');titulo('Réquiem ætérnam dona eis, Dómine','Et lux perpétua lúceat eis');toca(5.2,[[1.5,()=>gesto(padre,'abencoa',1.6)]],()=>{this.meio=rito45.meio={x:1.02*k,z0:z-1.25*k,z1:z+1.25*k};vai(padre,0,c.pe,{a:Math.PI,v:1.5});if(diac){vai(diac,.72,c.pe,{a:Math.PI});vai(sub,-.72,c.pe,{a:Math.PI,por:[[-1.15,z],[-.5,c.borda+.5]]})}toca(3,[],q)})}
 ],n)}},

 /* Quarta-feira de Cinzas. */
 cinzas:{n:'Quarta-feira de Cinzas',ic:'cloud',cor:3,xp:90,pts:22,introito:'Miseréris ómnium, Dómine',
 abre(c){
 const {padre,diac,sub,acol,vai,toca,olha,titulo,posicao,gesto,poe}=c;for(const a of [padre,...acol])poe(a,{objeto:null,barrete:false});padre.x=0;padre.z=c.z;padre.a=padre.A=0;acol.forEach((a,i)=>{a.x=(i%2?-1:1)*(1.2+.6*(i>>1));a.z=c.lado;a.a=a.A=Math.PI});if(diac){diac.x=.7;diac.z=c.z+.1;sub.x=-.7;sub.z=c.z+.1}posicao('pe');Object.assign(c.vista,{w:13,x:0,y:1,z:c.base+1});olha(7,0,.8,c.borda,-.75,.48)
 fila45([n=>{titulo('Bênção das cinzas','São feitas com os ramos do ano passado');toca(3,[],()=>ordem45('Abençoar as cinzas',{ic:'hand',seg:2.3,cb(){gesto(padre,'abencoa',1.6);toca(2,[],n)}}))},
 n=>{titulo('Meménto, homo, quia pulvis es','Lembra-te, homem, que és pó e ao pó voltarás');vai(padre,0,c.borda+.05,{a:0,v:1.3,p:0});const mao=()=>{if(mao.on)padre.f.reach(1,.02,1.12,.58)};padre.reach=mao;olha(6,0,.75,c.borda+.7,-.9,.48);c.beija(c.borda+.05,{n:9,baixo:.02,durante(i,a){mao.on=i>=0;if(i>=0)tone15(196,.5,'sine',.06);setTimeout(()=>{mao.on=false},900)}},()=>{padre.reach=null;n()})}],()=>{posicao('pe');c.missa()})
 }},

 /* Festa do padroeiro e Corpus Christi: Missa e, depois, a procissão em volta da chácara. */
 corpus:{n:'Corpus Christi',ic:'sun',cor:0,xp:170,pts:40,introito:'Cibávit eos',monta(c){c.flores().forEach(g=>g.visible=true)},antesSaida(c,n){c.titulo('O Santíssimo sai às ruas','Todos se preparam para a procissão');c.posicao('pe');c.toca(3,[],()=>fora45('corpus',n))}},
 padroeiro:{n:'Festa do padroeiro',ic:'flower-2',cor:null,xp:170,pts:45,get introito(){return 'Festa de '+padroeiro45().n},monta(c){c.flores().forEach(g=>g.visible=true)},antesSaida(c,n){c.titulo('O andor de '+padroeiro45().n,'Os homens erguem o andor coberto de flores');c.posicao('pe');c.toca(3,[],()=>fora45('padroeiro',n))}},
 pascoa:{n:'Páscoa da Ressurreição',ic:'sun',cor:0,xp:180,pts:45,introito:'Resurréxi, et adhuc tecum sum, allelúia',monta(c){c.flores().forEach(g=>g.visible=true);const g=c.poeCena(cirio45,c.quintal?-2.6:-1.95,c.piso,c.borda-.42),f=chamaViva45(1.8),h=chama45(0,2.36,0,1);h.userData.nova45=true;f.position.y=2.32;g.add(f,h)},antesSaida(c,n){c.titulo('Procissão da Ressurreição','Os sinos repicam e o Santíssimo dá a volta na chácara');c.posicao('pe');repica45(10);c.toca(3,[],()=>fora45('pascoa',n))}},

 /* Novena: oração, ladainha e sermão, uma noite de cada vez. */
 novena:{n:'Novena',ic:'flower-2',cor:null,livre:true,xp:26,pts:8,
 monta(c){c.hora(19.3);const p=padroeiro45(),g=c.poeCena(()=>{B(0,.45,0,.8,.9,.6,0xf6efdd,true);B(0,.92,0,.9,.06,.68,0xfaf6ea,true);if(p.img)imagem19(p.img,0,.95,0,.62);else quadro45(0,.95,0);for(const j of [-1,1]){local12(j*.62,0,.2,0,()=>vaso45(j>0?0xe9909a:0xfbf6ea));C(j*.32,1.1,.2,.045,.3,.045,0xfbf3dc,true)}},-1.75,c.chao(-1.75,c.borda+.25),c.borda+.25);for(const j of [-1,1]){const h=chama45(j*.32,1.3,.2,.55);h.userData.nova45=true;g.add(h)}},
 abre(c){
 const {padre,acol,vai,toca,olha,titulo,posicao,gesto,poe,fica}=c,N=s.ch.novena||{n:0},d=(N.n||0)+1,p=padroeiro45()
 for(const a of [padre,...acol])poe(a,{objeto:null,barrete:false});padre.x=0;padre.z=c.borda+.35;padre.a=padre.A=Math.PI;padre.k=padre.K=1;acol.forEach((a,i)=>{a.x=(i%2?-1:1)*(.9+.55*(i>>1));a.z=c.borda+.5;a.a=a.A=Math.PI;a.k=a.K=1});for(const a of [c.diac,c.sub])if(a){a.f.g.visible=false;a.x=0;a.z=-50}
 posicao('joelhos');Object.assign(c.vista,{w:14,x:0,y:1,z:c.base+2});olha(7.6,-.5,.8,c.borda+.4,-.72,.5)
 fila45([n=>{titulo('Novena de '+p.n,d+'º dia');toca(3.6,[],n)},n=>ordem45('Começar a oração',{ic:'hand',seg:2.4,lat:'Deus, in adiutórium meum inténde',cb(){gesto(padre,'cruz',1.4);toca(1.8,[],n)}}),n=>c.bloco(['antifona'],true,n),
 n=>{titulo('Sermão da novena',temaNovena45(d)[0]);posicao('sentados');fica(padre,{k:0});vai(padre,0,c.borda+.1,{a:0,v:1.3});for(const a of acol)fica(a,{k:0});olha(7,0,.9,c.borda+.6,-.6,.42);toca(2.6,[],()=>sermaoNovena45(c,d,n))},
 n=>{titulo('Bênção com a relíquia',p.n+(p.ela?', rogai por nós':', rogai por nós'));posicao('joelhos');ordem45('Abençoar os fiéis',{ic:'hand',seg:2.3,cb(){gesto(padre,'abencoa',1.6);ring15(1180,.1);toca(2.8,[],n)}})}
 ],()=>c.acaba())}}
}
function posicaoFim45(c){c.posicao('pe');c.poePadre(0);c.lados()}
function gestoTira45(c,k){c.gesto(c.padre,'oferta',1);tone15(220-k*20,.3,'triangle',.08)
 if(k===1)c.livro(0);if(k===2)c.veu.visible=c.calice.visible=false
 if(k===3){const g=c.poeCena(()=>{B(0,.05,0,.7,.1,.4,0xfaf6ea,true);B(0,.12,0,.62,.05,.36,0xf0e8d6)},1.7,c.chao(1.7,c.borda-.3),c.borda-.3)}}
function palma45(x,y,z,L=1.1,vira=0){beam(x,y,z-L/2,x,y+.02,z+L/2,.014,0x8c9a4c);for(let i=0;i<7;i++)for(const j of [-1,1])beam(x,y+.01,z-L*.35+i*L*.1,x+j*.1,y+.02,z-L*.24+i*L*.1,.016,0x7f9a55)}
function palmaMao45(c,p){if(p.palma45)return;const f=p.f,g=objeto45(()=>{C(0,.28,0,.016,.7,.016,0x8c9a4c);for(let i=0;i<8;i++)for(const j of [-1,1])beam(0,.18+i*.06,0,j*(.13-.008*i),.27+i*.062,.02,.02,i%2?0x7f9a55:0x92a95c)});g.removeFromParent();f.g.children[0].add(g);c.peças.push(g);p.palma45=g;c.depois.push(()=>{const J=f.alma?.J?.braco?.[-1]?.pulso;if(J)g.position.set(J[0],J[1]+.02,J[2]+.03)})}
function quadro45(x,y,z){B(x,y+.42,z,.52,.84,.05,0xd2a548,true);B(x,y+.42,z+.03,.4,.7,.01,0x7a2f38);B(x,y+.42,z+.04,.03,.4,.01,0xf3e2b0);B(x,y+.5,z+.04,.2,.03,.01,0xf3e2b0)}

/* ---------- Novena ---------- */
const temasN45=[['A fé que recebemos',['cross','Guardar a fé dos nossos avós'],['clock','Falar da pressa do mundo'],['smile','Contar uma piada']],['A oração em família',['house','O terço rezado em casa'],['smartphone','As novidades do celular'],['coins','O preço das coisas']],['A confissão bem-feita',['hand-heart','Exame, contrição e propósito'],['circle-alert','Os defeitos dos vizinhos'],['clock','Deixar para depois']],['A Santa Missa',['church','O Sacrifício do Calvário no altar'],['users','Um encontro de amigos'],['music','Só a beleza do canto']],['A pureza do coração',['heart','Vigiar os olhos e o coração'],['shirt','A moda do ano'],['circle-alert','Assustar as crianças']],['O trabalho oferecido a Deus',['hammer','O trabalho feito por amor a Deus'],['coins','Trabalhar para ficar rico'],['clock','Descansar a semana toda']],['A caridade com os pobres',['soup','Dar sem humilhar'],['eye','Dar para ser visto'],['lock','Guardar para nós']],['A boa morte',['sunrise','Viver hoje na graça de Deus'],['circle-alert','Só ter medo'],['clock','Pensar nisso mais tarde']],['A confiança no Céu',['star','Imitar as virtudes do padroeiro'],['party-popper','A festa e a barraca de doces'],['coins','Pedir sorte no jogo']]]
const temaNovena45=d=>temasN45[(d-1)%9]
function sermaoNovena45(c,d,n){
 const [t,...ops]=temaNovena45(d),ui=document.createElement('div'),R=rito45;ui.className='sermao45';const l=ops.map((o,i)=>[...o,i===0]).sort((a,b)=>daily7(900+d*3+a[1].length)-daily7(900+d*3+b[1].length))
 ui.innerHTML='<b>O que o padre vai pregar?</b>'+l.map((o,i)=>'<button type=button data-i='+i+'>'+icon(o[0])+'<span>'+o[1]+'</span></button>').join('');document.body.append(ui);icons();c.padre.f.opts.canta=true
 let foi=false;const vai=i=>{if(foi)return;foi=true;const ok=l[i][2];R.pts+=ok?2:0;R.max+=2;ui.querySelectorAll('button').forEach((b,j)=>b.classList.add(l[j][2]?'certo':j===i?'errado':'some'));sound15(ok?'good':'bad');c.titulo(t,ok?'Os fiéis escutam em silêncio':'Alguns fiéis se olham, sem entender');c.padre.reach=()=>{const T=c.tempo;c.padre.f.reach(1,.33+.12*Math.sin(T*1.7),1.36+.16*Math.sin(T*2.3),.38)};setTimeout(()=>ui.remove(),900);c.toca(4.6,[],()=>{c.padre.reach=null;c.poe(c.padre,{canta:false});n()})}
 ui.onclick=e=>{const b=e.target.closest('button');if(b&&!assiste43.on)vai(+b.dataset.i)};if(assiste43.on)setTimeout(()=>vai(l.findIndex(o=>o[2])),1800)
}

/* ---------- Escolher, começar e terminar ---------- */
const esp45k={'-46':'cinzas','-7':'ramos','-3':'quinta','-2':'sexta','-1':'vigilia',0:'pascoa',60:'corpus'}
function esp45(d=s.day){
 const l=lit45(d);let k=esp45k[l.rel];if(l.rel>-8&&l.rel<1&&k)return {k,...ficha45(k)}
 if(l.f?.pad)k='padroeiro';else if(l.f?.k==='finados')k='finados';else if(l.f?.n==='Natal do Senhor')k='natal'
 return k?{k,...ficha45(k)}:null
}
const ficha45=k=>({n:k==='padroeiro'?'Festa de '+padroeiro45().n:RITOS45[k].n,ic:RITOS45[k].ic})
const longo45={vigilia:'Começa à tarde e termina com a igreja iluminada. É três vezes maior que uma Missa comum.',sexta:'Sem consagração: Paixão, orações solenes e adoração da Cruz.',quinta:'Missa da Ceia, altar do repouso e desnudação dos altares.',ramos:'Bênção dos ramos, procissão e Missa.',natal:'Missa do Galo. No fim, os fiéis beijam o pé do Menino Jesus.',finados:'Missa de réquiem com o catafalque no centro da igreja e a absolvição.',cinzas:'As cinzas são postas na cabeça de cada fiel antes da Missa.',corpus:'Missa e procissão com o Santíssimo sob o pálio.',pascoa:'Missa festiva e procissão da Ressurreição.',padroeiro:'Missa e procissão com o andor em volta da chácara.'}
function celebra45(k,ve=false){
 if(cinema)return
 const base=RITOS45[k],nov=!!base.livre,en=livre13()?0:nov?10:Math.min(36,rite().energy+6);if(!livre13()&&s.ch.energy<en)return note('Falta energia para esta cerimônia.')
 if(!nov){const alta=['vigilia','sexta','quinta','ramos','pascoa','corpus','natal'].includes(k);s.form=alta&&(livre13()||level()>=3&&coroPronto20())?2:livre13()||coroPronto20()&&level()>=2?1:0;if(k==='finados'&&s.form===2)s.form=1}else s.form=0
 // Nas cerimônias grandes, rapazes de outras capelas completam os acólitos.
 s.ch.crew=[...new Set([...s.ch.crew,...acolytes15])].slice(0,rite().servers)
 const R=rito45=Object.create(base,Object.getOwnPropertyDescriptors({k,pts:0,max:0,meio:null,...(k==='padroeiro'||nov?{cor:nov?null:padroeiro45().cor}:{})}));rito45.cor??=base.cor
 R.sem=base.sem||new Set({ramos:['gloria'],cinzas:['gloria','credo'],finados:['gloria','credo'],quinta:['credo']}[k]||[])
 R.introito=base.introito
 R.fim=f=>{const st=R;matraca45=false;assiste45fim();setTimeout(()=>{rito45=null},0);const q=st.max?st.pts/st.max:.7;if(nov){rito45=null;return (k==='manha'?fimManha45:fimNovena45)(q)}prayer=prayer?Math.round(prayer*.5+q*50):Math.round(q*100);if(k==='sexta'){bells15=3;prep17=Math.max(prep17,.7)}rito45=null;s.done.push('r_'+k);const xp=Math.round((base.xp||60)*(.55+.45*q)),pt=Math.round((base.pts||10)*(.55+.45*q));f();award(xp,pt,0);save();const tt=D.querySelector('h2');if(tt&&tt.textContent==='Depois da Missa')tt.textContent=ficha45(k).n;const e=D.querySelector('.facts15');if(e)e.insertAdjacentHTML('afterend','<p class=extra45>'+icon(base.ic)+'<span><b>'+ficha45(k).n+'</b> +'+xp27(Math.round(xp*.6))+' de zelo • +'+xp27(pt)+' de estima dos fiéis</span></p>');icons();const ev=(s.ch.ritos45??={});ev[k]=(ev[k]||0)+1;hud()}
 s.done.push('conf');massHour15=clock15[massAt15().h];D.close();if(ready()||s.own&&livre13())stagePlace(false,true);else stagePlace(true)
 vestScore=ve?Math.round(24*media43()):18;prep17=ve?media43():.8;if(nov)s.ch.energy=Math.max(0,s.ch.energy-en);assiste43.on=ve;startMass()
 if(ve){const b=document.createElement('p');b.className='assiste43';b.innerHTML=icon('eye')+'<span>Só assistindo</span>';document.body.append(b);icons();assiste43.selo=b}
}
function assiste45fim(){if(assiste43.on&&(rito45?.livre||rito45?.k==='sexta'))assiste43.fim()}
const massa45=massChoice;massChoice=function(){
 const e=required()&&ready()&&esp45();if(!e||!s.ch.intro)return massa45()
 setup8();sheet15('v15-mass v45',e.n,'<div class=capa45><i class="c'+(RITOS45[e.k].cor??padroeiro45().cor)+'">'+icon(e.ic)+'</i><p>'+longo45[e.k]+'</p></div><div class=facts15><span>'+icon('users')+'<b>'+turnout()+'</b>fiéis</span><span>'+icon('sparkles')+'<b>+'+xp27(Math.round((RITOS45[e.k].xp||60)*.6))+'</b>de zelo</span><span>'+icon('shirt')+'<b>'+nomeCor45[RITOS45[e.k].cor??padroeiro45().cor]+'</b>cor</span></div>'+btn(icon(e.ic)+'Celebrar',()=>celebra45(e.k),'gold big15')+btn(icon('eye')+'Apenas assistir',()=>celebra45(e.k,true),'')+btn(icon('fast-forward')+'Resumir',()=>results(0,!ready(),turnout(),true),''))
}

/* ---------- A novena do padroeiro ---------- */
// Nove noites antes da festa. Faltar uma noite não perde tudo, mas a festa rende menos.
const diaNovena45=(d=s.day)=>{if(!ready())return 0;const y=date(d).getFullYear();for(const a of [ano45(y),ano45(y+1)]){const n=9-(a.pd-d)+1;if(n>=1&&n<=9&&!(d>=a.p-7&&d<a.p+1))return n}return 0}
function novena45(){
 const n=diaNovena45();if(!n)return note('A novena começa nove dias antes da festa.');const N=s.ch.novena??={n:0,ano:date().getFullYear(),noites:[]};if(today('novena'))return note('A novena de hoje já foi rezada.')
 const p=padroeiro45();sheet15('v15-small v41','Novena de '+p.n,'<div class=noites45>'+[...Array(9)].map((_,i)=>'<i class="'+(N.noites[i]?'ok':i===n-1?'vez':i<n-1?'foi':'')+'">'+(N.noites[i]?icon('check'):i+1)+'</i>').join('')+'</div><p class=lead41>'+n+'ª noite: '+temaNovena45(n)[0]+'. Rezada na igreja, com ladainha, sermão e bênção.</p>'+btn(icon('flower-2')+'Rezar a novena',()=>{N.n=n-1;celebra45('novena')},'gold')+btn(icon('eye')+'Apenas assistir',()=>{N.n=n-1;celebra45('novena',true)},'')+btn('Mais tarde',()=>D.close(),''))
}
function fimNovena45(q){
 const n=(s.ch.novena?.n||0)+1,N=s.ch.novena??={n:0,noites:[]};N.noites[n-1]=1;N.n=n;s.done.push('novena');rito45=null;prayer=0;massHour15=null;fervor15=0;s.ch.clock=Math.max(s.ch.clock||0,20);stagePlace(!s.own);const xp=Math.round(26*(.6+.4*q)),pt=Math.round(8*(.6+.4*q)),d=Math.round(turnout()*1.6);award(xp,pt,0,d);const k=N.noites.filter(Boolean).length;if(typeof soma41==='function')soma41('novena');save();hud()
 sheet15('v15-small v41',n===9?'A novena terminou':'Noite '+n+' da novena','<div class=noites45>'+[...Array(9)].map((_,i)=>'<i class="'+(N.noites[i]?'ok':'')+'">'+(N.noites[i]?icon('check'):i+1)+'</i>').join('')+'</div><p class=lead41>'+(n===9?k+' de 9 noites rezadas. Amanhã é a festa!':'Os fiéis voltam para casa rezando.')+'</p><p class=ganho41>'+icon('gift')+showPay([d,xp,pt])+'</p>'+btn('Continuar',()=>D.close(),'gold'))
}
