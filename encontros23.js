// Festas, retiros, palestras e gravações encenadas pelos personagens. Cenas curtas, que podem ser puladas.
const cores23=[0xc9574a,0xe0a63a,0x5a8fa8,0x6f9a5c,0xf3ead6,0xb4709a]
const bandeira23=new T.BufferGeometry();bandeira23.setAttribute('position',new T.Float32BufferAttribute([-.5,.5,0,.5,.5,0,-.5,-.5,0,-.5,-.5,0,.5,.5,0,0,-.12,0,0,-.12,0,.5,.5,0,.5,-.5,0],3));bandeira23.computeVertexNormals()
const nevoa23=(()=>{let m;return ()=>{if(!m){const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),f=g.createRadialGradient(32,32,2,32,32,31);f.addColorStop(0,'rgba(240,238,232,.7)');f.addColorStop(1,'rgba(240,238,232,0)');g.fillStyle=f;g.fillRect(0,0,64,64);m=new T.CanvasTexture(c)}return m}})()
let chaoFesta23=null
function gramado23(){
 if(!chaoFesta23){const L=44,cv=document.createElement('canvas');cv.width=cv.height=1536;const g=cv.getContext('2d'),r=Math.random;g.fillStyle='#a3b365';g.fillRect(0,0,1536,1536);g.scale(1536/L,1536/L);g.translate(L/2,L/2)
 const p=(x,z,w,h,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,z,w,h,r()*3,0,7);g.fill()}
 for(let i=0;i<700;i++)p((r()-.5)*L,(r()-.5)*L,.6+r()*2.2,.5+r()*1.4,['#ddd27818','#57824c16','#ffda7014','#707a4314'][i%4])
 for(let i=0;i<14000;i++)p((r()-.5)*L,(r()-.5)*L,.04+r()*.08,.025,['#5e773755','#f7ec9555','#5d863940'][i%3])
 for(let i=0;i<500;i++){const a=r()*7,d=r()*5;p(Math.cos(a)*d*1.3,Math.sin(a)*d,.4+r()*.6,.3+r()*.4,'#d9bd8220')}
 chaoFesta23=new T.CanvasTexture(cv);chaoFesta23.colorSpace=T.SRGBColorSpace;chaoFesta23.anisotropy=4}
 const m=new T.Mesh(new T.PlaneGeometry(44,44),new T.MeshLambertMaterial({map:chaoFesta23}));m.rotation.x=-Math.PI/2;m.receiveShadow=true;m.userData.custom=m.userData.shared=true;root.add(m)
 start();for(const [x,z,k] of [[-7,-8,1.15],[-2.5,-9.6,1.3],[3.5,-9.2,1.1],[8.4,-7.4,1.25],[11,-2.6,1.1],[-11,-4,1.2],[13,3,1.2]])tree(x,z,k);for(const [x,z] of [[-4.8,-7.6],[1,-8.2],[6.2,-7],[9.7,-4.8]])hedge(x,z,.9);bake()
}
function sala23(W=9,Q=7,cor=0xf0e2c4,barra=0x7d9a92){
 start();for(let i=0;i<Math.round(W/.5);i++)B(-W/2+.25+i*.5,-.06,0,.49,.12,Q,[0xb07a4a,0xa87243,0xb8834f][i%3]);B(0,-.2,0,W+.3,.2,Q+.3,0x6e4a30)
 B(0,1.6,-Q/2-.09,W+.36,3.2,.18,cor,true);B(W/2+.09,1.6,0,.18,3.2,Q,cor,true);B(0,.5,-Q/2+.01,W,1,.04,barra);B(W/2-.01,.5,0,.04,1,Q,barra);B(0,1.03,-Q/2+.03,W,.07,.07,0x7a4e2e);B(W/2-.03,1.03,0,.07,.07,Q,0x7a4e2e)
 B(0,3.24,-Q/2-.09,W+.4,.1,.26,0x7a4e2e);B(W/2+.09,3.24,0,.26,.1,Q+.2,0x7a4e2e);bake()
}
function janela23(z,x){B(x-.02,1.95,z,.06,1.35,1.15,0x7a4e2e,true);B(x-.05,1.95,z,.03,1.2,1,0xcfe3e2);B(x-.07,1.95,z,.03,1.2,.05,0x7a4e2e);B(x-.07,1.95,z,.03,.05,1,0x7a4e2e)}
function mesa23(x,z,L,comida='almoco',toalha=0xfaf3e2){
 for(const i of [-1,1])for(const j of [-1,1])B(x+i*(L/2-.14),.36,z+j*.3,.08,.72,.08,0x7a4e2e)
 B(x,.74,z,L,.05,.86,toalha,true);for(const j of [-1,1]){B(x,.64,z+j*.435,L,.2,.012,toalha);for(let i=0;i<L/.3;i++)B(x-L/2+.15+i*.3,.6,z+j*.443,.14,.12,.01,0xc9574a)}
 const n=Math.round(L/.72);for(let i=0;i<n;i++)for(const j of [-1,1]){const X=x-L/2+(i+.5)*L/n;C(X,.775,z+j*.27,.25,.02,.25,0xfffdf6,true);if(comida!=='cafe'){O(X-.03,.79,z+j*.27,.13,.05,.12,0xf6efdc);O(X+.05,.79,z+j*.25,.09,.05,.08,[0x8a4a2a,0x7a9a4c][i%2])}C(X+.19,.82,z+j*.18,.07,.11,.07,comida==='cafe'?0xfaf3e2:[0xc9574a,0xe0a63a][i%2])}
 for(let i=0;i<Math.floor((L-.3)/1.1);i++){const X=x-(Math.floor((L-.3)/1.1)-1)*.55+i*1.1,k=i%3;if(comida==='cafe'){k===0?(C(X,.81,z,.3,.09,.3,0xb97a3e),C(X,.86,z,.3,.02,.3,0xf4e3bd)):(C(X,.88,z,.13,.22,.13,0x7f97a0,true),beam(X+.06,.9,z,X+.15,.97,z,.03,0x7f97a0))}
 else k===0?(C(X,.83,z,.34,.12,.34,0x8d8f90,true),O(X,.89,z,.3,.06,.3,0xf7f1dd)):k===1?(C(X,.82,z,.32,.09,.32,0xf4ecd8,true),G(X,.87,z,.24,.1,.22,0x86a552),O(X+.05,.9,z,.08,.07,.08,0xc9574a)):(C(X,.9,z,.14,.27,.14,0xe0a63a,true),O(X+.22,.81,z,.24,.11,.13,0xc99150))}
}
function varal23(a,b,h=3.1,n=11){for(let i=0;i<n;i++){const f=t=>[a[0]+(b[0]-a[0])*t,h-1.7*t*(1-t),a[1]+(b[1]-a[1])*t],p=f(i/n),q=f((i+1)/n),g=Math.atan2(b[0]-a[0],b[1]-a[1])-Math.PI/2;beam(...p,...q,.018,0xf6ecd2);put(bandeira23,(p[0]+q[0])/2,(p[1]+q[1])/2-.14,(p[2]+q[2])/2,.25,.29,1,cores23[i%6],false,0,g)}}
function poste23(x,z,h=3.1){C(x,h/2,z,.11,h,.11,0x7a4e2e);O(x,h+.05,z,.17,.17,.17,0xe0a63a)}
function cruzeiro23(x,z,k=1){B(x,.12*k,z,1.1*k,.24*k,1.1*k,0xb9ab92,true);B(x,.34*k,z,.75*k,.2*k,.75*k,0xc8bca4,true);B(x,1.75*k,z,.16*k,2.7*k,.16*k,0x6b4329,true);B(x,2.35*k,z,1.25*k,.16*k,.16*k,0x6b4329,true)}

/* O diretor de cena. cfg: monta(api), quadro(t,dt,api), falas [[início, texto]], dura, fundo, noite, camera. */
function encena23(cfg,fim){
 if(cinema)return
 const old=root,char0=char.visible,folk0=folk16.visible,room0=room,luz0=sun.position.clone(),cor0=gl.getClearColor(new T.Color()),span0=span
 cinema=true;room=false;D.close();closePop15?.();keys.clear();dest=[];document.body.classList.add('hudless');old.visible=false;char.visible=false;folk16.visible=false;root=new T.Group();scene.add(root)
 light15();sun.position.set(-14,24,9);sun.intensity=cfg.noite?.5:cfg.dentro?1.5:2;sun.color.set(cfg.noite?0x9fb4e6:0xfff1d3);ambient.intensity=cfg.noite?.85:1.6;ambient.color.set(cfg.noite?0x8d9cd0:0xfff6e9);ambient.groundColor.set(cfg.noite?0x5a4a4a:0xffe1bb);glowMat15.opacity=cfg.noite?.95:.5
 for(const l of lamps15)l.intensity=0
 Object.assign(sun.shadow.camera,{left:-13,right:13,top:13,bottom:-13});sun.shadow.camera.updateProjectionMatrix();gl.setClearColor(cfg.fundo??(cfg.dentro?0x8a7d68:0xa3b365))
 const gente=[],baloes=[],fumo=[],anim=[],vista={w:9,x:0,y:.9,z:0},foco={...vista};let vivo=true,t0=null,antes=0,falou=-1,papos=0
 const ids=s.ch.people.map((_,k)=>k).filter(k=>!acolytes15.includes(k)),usados=new Set(),semente=s.day*7+(cfg.semente||0)
 const api={gente,foco,anim,
 quem(filtro=()=>true){for(let i=0;i<ids.length;i++){const id=ids[(semente+i*31)%ids.length];if(!usados.has(id)&&filtro(id)){usados.add(id);return id}}for(const id of ids)if(!usados.has(id)){usados.add(id);return id}return ids[0]},
 adulto:id=>id%9!==4,crianca:id=>id%9===4,homem:id=>id%9!==4&&!woman15(id),mulher:id=>id%9!==4&&woman15(id),
 pessoa(tipo,x,z,a,faz='conversa',o={}){const id=o.nome?o.nome:typeof tipo==='number'||tipo===mestra20?tipo:0,f=tipo==='padre'?figure(3,0,root,true):tipo==='celebrante'?figure(1,0,root,true):tipo==='coroinha'?figure(2,acolytes15[o.i||0],root,true):figure(4,id,root,true);if(typeof tipo==='number')f.opts.covered=!!o.veu&&woman15(id),f.opts.descoberto=!!(o.veu||o.descoberto);else if(tipo==='padre')f.opts.conf=!!o.estola
 if(cfg.dentro&&typeof tipo==='number'&&!woman15(id))f.opts.semChapeu=true
 const p={f,id,tipo,x,z,y:0,a,faz,rota:[],passo:0,mov:0,ph:gente.length*1.7,v:1.15,...o};f.g.position.set(x,p.y,z);f.g.rotation.y=a;gente.push(p);return p},
 pega(p,m,lado=1,off=[0,0,0]){m.visible=false;p.f.g.children[0].add(m);p.mao={m,lado,off};return m},
 objeto(fn){start();fn();const g=bake();g.removeFromParent();return g},
 fumaca(x,y,z,k=1){let p=fumo.find(p=>p.t>=p.d);if(!p){if(fumo.length>=26)return;p={m:new T.Sprite(new T.SpriteMaterial({map:nevoa23(),transparent:true,depthWrite:false,opacity:0}))};root.add(p.m);fumo.push(p)}Object.assign(p,{x,y,z,k,t:0,d:1.8+Math.random()*1.3,u:Math.random()*6})}}
 cfg.monta(api);Object.assign(vista,foco)
 const ui=document.createElement('section');ui.className='cena23'+(cfg.mudo?' mudo':'');ui.innerHTML=cfg.mudo?'':'<div class=baloes23></div><div class=pe23><div><b>'+cfg.titulo+'</b><p></p></div><button type=button>'+icon('fast-forward')+'<span>Pular</span></button></div><i class=tira23><u></u></i>';document.body.append(ui);icons()
 const $u=q=>ui.querySelector(q);if(!cfg.mudo)$u('.pe23 button').onclick=()=>{sound15('tick');acaba()}
 function balao(p){
 const b=document.createElement('button');b.type='button';b.className='balao23';b.innerHTML=icon(['message-circle','heart','smile'][baloes.length%3]);b.setAttribute('aria-label','Conversar com '+s.ch.people[p.id].name)
 const q={b,p,fim:0};b.onclick=()=>{if(q.fim)return;q.fim=performance.now()+1500;papos++;gainSpirit(s.ch.people[p.id],4);b.className='balao23 foi';b.innerHTML=icon('heart')+'<span>'+s.ch.people[p.id].name.split(' ')[0]+'</span>';icons();tone15(mode15[Math.min(8,papos+2)],.3,'triangle',.14);p.olha=1};baloes.push(q);$u('.baloes23').append(b);icons()
 }
 const conv=cfg.mudo?[]:gente.filter(p=>typeof p.tipo==='number').sort((a,b)=>((a.id*37)%11)-((b.id*37)%11)),quantos=cfg.mudo?0:cfg.papos??4
 const lugar=p=>{const v=new V(p.x,p.y+(p.senta?1.62:2.05),p.z).project(cam);return [(v.x+1)*innerWidth/2,(1-v.y)*innerHeight/2]}
 function anda(p,dt){p.mov=0;while(p.rota.length&&Math.hypot(p.rota[0][0]-p.x,p.rota[0][1]-p.z)<.08){const q=p.rota.shift();if(p.ciclo)p.rota.push(q);if(!p.ciclo)break}if(!p.rota.length)return;const [X,Z]=p.rota[0],dx=X-p.x,dz=Z-p.z,n=Math.hypot(dx,dz)||1,q=Math.min(n,p.v*dt),al=Math.atan2(dx,dz);p.x+=dx/n*q;p.z+=dz/n*q;p.a+=Math.atan2(Math.sin(al-p.a),Math.cos(al-p.a))*Math.min(1,dt*8);p.passo+=q*5.2;p.mov=1}
 function atua(p,t,dt){
 const f=p.f,o=f.opts,u=t+p.ph,b=Math.sin(u*5),faz=p.faz;let kn=0,bow=0,sit=false;anda(p,dt);const R=[];o.talk=false;o.look=0
 if(p.senta){sit=true;const h=p.mesa?.895:.82;R[0]=[-.16,h,.4];R[1]=[.16,h,.4];if(faz==='come'){const w=Math.max(0,Math.sin(u*1.3));R[0]=[-.12+.1*w,h+.32*w,.45-.24*w];bow=.08+.08*(1-w)}else if(faz==='anota'){R[0]=[-.08+.03*Math.sin(u*7),.78,.36];R[1]=[.1,.77,.36];bow=.2+.1*Math.sin(u*.5)}else if(faz==='bebe'){const w=Math.max(0,Math.sin(u*.9));R[0]=[-.12+.1*w,h+.29*w,.42-.21*w]}}
 if(faz==='conversa'){o.talk=Math.sin(u*.8)>.2;o.look=.3*Math.sin(u*.6);if(!p.mov&&o.talk)R[0]=[-.24,(p.senta?.95:1.12)+.08*b,.34]}
 else if(faz==='prega'){o.talk=true;const w=Math.sin(u*1.1);R[0]=[-.27-.05*w,1.2+.12*Math.sin(u*2.2),.36];if(w>.1)R[1]=[.27,1.16+.1*Math.sin(u*2.2+1),.36];o.look=.28*Math.sin(u*.45)}
 else if(faz==='palmas'){const k=.035+.09*Math.abs(Math.sin(u*7)),h=p.senta?1:1.22;R[0]=[-k,h,.33];R[1]=[k,h,.33]}
 else if(faz==='serve'){R[0]=[-.2,1.04,.36];R[1]=[.2,1.04,.36]}
 else if(faz==='vira'){R[0]=[-.18+.06*b,1.02+.03*b,.46];bow=.16}
 else if(faz==='danca'){R[0]=[-.33,1.14+.09*b,.22];R[1]=[.33,1.14-.09*b,.22];p.y=.05*Math.abs(Math.sin(u*5))}
 else if(faz==='reza'){kn=p.joelho?1:0;bow=.12}
 else if(faz==='graca'){R.length=0;bow=.235+.025*Math.sin(t*2)}
 else if(faz==='martela47'){R[0]=[-.15,1.02+.34*Math.max(0,Math.sin(u*9)),.46];R[1]=[.13,.92,.4];bow=.36}
 else if(faz==='leva47'){R[0]=[-.17,1.08,.38];R[1]=[.17,1.08,.38]}
 else if(faz==='aponta47'){R[0]=[-.27,1.28+.03*b,.42];o.talk=Math.sin(u*.9)>0}
 else if(faz==='comunga47'){R[0]=[-.06,1.2,.58];R[1]=[.1,1.05,.34];bow=.32}
 else if(faz==='mostra47'){R[0]=[-.05,1.3,.42];R[1]=[.09,1.12,.32]}
 else if(faz==='vela'){R[0]=[-.05,1.16,.32]}
 else if(faz==='terco'){R[0]=[-.07,1.02,.27];R[1]=[.09,.98,.26];bow=.14}
 else if(faz==='le'){R[0]=[-.12,p.senta?.95:1.12,.34];R[1]=[.12,p.senta?.95:1.12,.34];bow=.22}
 else if(faz==='carrega'){const j=p.ombro||1;R[j>0?1:0]=[j*.2,1.52,.14]}
 else if(faz==='rege'){R[0]=[-.26-.1*Math.sin(u*3),1.3+.16*Math.sin(u*6),.38];R[1]=[.24,1.15+.08*Math.sin(u*3),.34]}
 else if(faz==='canta'){o.canta=true;R[0]=[-.12,1.12,.34];R[1]=[.12,1.12,.34];o.look=.05*Math.sin(u)}
 else if(faz==='benze'){const k=Math.min(1,p.k=(p.k||0)+dt*.5),A=[[0,1.75],[0,1.25],[-.2,1.5],[.2,1.5]][Math.min(3,Math.floor(k*4))];R[0]=[A[0]-.1,A[1],.4];R[1]=[.08,1.15,.24]}
 else if(faz==='ergue'){R[0]=[-.2,(p.senta?1.62:1.95)+.03*b,.12]}
 else if(faz==='filma'){R[0]=[-.12,1.32,.4];R[1]=[.12,1.24,.4];bow=.1}
 if(p.mira){const al=Math.atan2(p.mira[0]-p.x,p.mira[1]-p.z);if(!p.mov)p.a+=Math.atan2(Math.sin(al-p.a),Math.cos(al-p.a))*Math.min(1,dt*4)}
 f.g.position.set(p.x,p.y,p.z);f.g.rotation.y=p.a;f.pose(kn,1,bow,sit?true:p.passo,p.mov);o.pray=faz==='reza'||faz==='graca';if(sit)o.bow=bow
 for(const i of [0,1])if(R[i])f.reach(i,...R[i])
 if(p.mao){const J=f.alma?.J,q=J?.braco[p.mao.lado]?.pulso;p.mao.m.visible=!!q&&faz!=='reza';if(q)p.mao.m.position.set(q[0]+p.mao.off[0],q[1]+p.mao.off[1],q[2]+p.mao.off[2])}
 p.extra?.(t,dt)
 }
 function camera23(dt){const k=cfg.firme?1:1-Math.exp(-dt*1.6);for(const i in foco)vista[i]+=(foco[i]-vista[i])*k;const pe=innerWidth/innerHeight,sob=cfg.mede?.(),w=sob?sob.w:Math.max(vista.w*(pe<1?.64:1),vista.w*.5*pe),h=w/pe,d=(cfg.dir?new V(...cfg.dir):new V(-.48,cfg.alto??.6,.86)).normalize(),cy=sob?sob.cy:cfg.mudo?h*(pe<1?.2:.1):h*(pe<1?.05:.07);const cx23=sob?.cx||0;Object.assign(cam,{left:-w/2-cx23,right:w/2-cx23,top:h/2-cy,bottom:-h/2-cy,near:.1});const c=new V(vista.x,vista.y,vista.z);cam.position.copy(c).addScaledVector(d,60);cam.lookAt(c);cam.updateProjectionMatrix();cam.updateMatrixWorld()}
 function passo(t,dt){
 api.t=t;cfg.quadro?.(t,dt,api);for(const p of gente)atua(p,t,dt);for(const a of anim)a(t,dt)
 for(const p of fumo){if(p.t>=p.d){p.m.visible=false;continue}p.t+=dt;const u=p.t/p.d;p.m.visible=true;p.m.position.set(p.x+Math.sin(p.u+u*4)*.16*u+u*.3,p.y+u*1.6,p.z);p.m.scale.setScalar((.25+u*.8)*p.k);p.m.material.opacity=.3*Math.sin(Math.min(1,u*1.15)*Math.PI)}
 camera23(dt);cfg.depois?.(t,dt)
 }
 function quadro(agora){
 if(!vivo)return;if(t0==null){t0=agora;antes=agora}if(document.hidden){t0+=agora-antes;antes=agora}const dt=Math.min(.1,(agora-antes)/1000);if(agora-antes>100)t0+=agora-antes-100;antes=agora;const t=(agora-t0)/1000
 passo(t,dt);gl.shadowMap.needsUpdate=true;gl.render(scene,cam)
 if(!cfg.mudo){
 const n=cfg.falas.findLastIndex(f=>t>=f[0]);if(n!==falou){falou=n;const e=$u('.pe23 p');e.style.animation='none';void e.offsetWidth;e.style.animation='';e.textContent=cfg.falas[n]?.[1]||''}
 $u('.tira23 u').style.width=Math.min(100,t/cfg.dura*100)+'%'
 if(baloes.length<quantos&&t>1.6+baloes.length*2.1){const p=conv.find(p=>{if(baloes.some(q=>q.p===p))return false;const [x,y]=lugar(p);return x>44&&x<innerWidth-44&&y>90&&y<innerHeight-170&&baloes.every(q=>q.b.hidden||Math.hypot(q.x-x,q.y-y)>54)});if(p)balao(p)}
 for(const q of baloes){if(q.fim&&agora>q.fim){q.b.hidden=true;continue}const [x,y]=lugar(q.p);q.x=x;q.y=y;q.b.style.left=x+'px';q.b.style.top=y+'px'}
 if(t>=cfg.dura)return acaba()
 }
 requestAnimationFrame(quadro)
 }
 function acaba(){
 if(!vivo)return;vivo=false;ui.remove();window.removeEventListener('keydown',tecla);for(const p of gente){if(p.mao)discard(p.mao.m);discard(p.f.g)}for(const p of fumo)p.m.material.dispose()
 discard(root);root=old;old.visible=true;char.visible=char0;folk16.visible=folk0;room=room0;cinema=false;document.body.classList.remove('hudless');sun.position.copy(luz0);gl.setClearColor(cor0);light15();span=span0;home();rebuild();hud();fim?.(papos)
 }
 const tecla=e=>{if(e.code==='Escape'){e.preventDefault();acaba()}};if(!cfg.mudo)window.addEventListener('keydown',tecla)
 passo(0,.016);requestAnimationFrame(quadro);return {acaba,api,passo}
}

/* ---------- Cenários ---------- */
function cadeiras23(A,z,xs,lado,faz,cor=0xf6f4ee){for(const x of xs){start();local12(x,0,z,lado>0?0:2,()=>cadeira18(0,0,cor));bake();A.pessoa(A.quem(A.adulto),x,z-lado*.02,lado>0?Math.PI:0,faz(x),{senta:true})}}
function refeicao23(A,comida){
 gramado23();start();mesa23(-1.9,.2,3.6,comida);mesa23(2.5,.2,3.6,comida,0xf4ead0);for(const [x,z] of [[-5,-2.6],[0,-3.2],[5.6,-2.6],[-5,3],[5.6,3]])poste23(x,z);varal23([-5,-2.6],[0,-3.2]);varal23([0,-3.2],[5.6,-2.6]);varal23([-5,-2.6],[-5,3]);varal23([5.6,-2.6],[5.6,3]);bake()
}
const CENAS23={
 'Almoço das famílias':{dura:19,falas:[[0,'O padre abençoa a mesa antes de todos se servirem.'],[4.2,'Arroz, feijão, frango assado e conversa boa.'],[11.5,'As crianças brincam enquanto os mais velhos contam histórias.']],
 monta(A){refeicao23(A,'almoco');let i=0;for(const X of [-1.9,2.5])for(const l of [-1,1])cadeiras23(A,.2+l*.82,[X-1.2,X,X+1.2],l,()=>['come','conversa','come','bebe'][i++%4])
 A.padre=A.pessoa('padre',.3,.2,0,'benze',{mira:[.3,4]});A.padre.f.opts.barrete=false
 const m=A.pessoa(A.quem(A.mulher),-4.6,-1.6,0,'serve',{ciclo:true,rota:[[-4.4,1.9],[-.2,1.95],[4.8,1.9],[-.2,1.95]]});A.pega(m,A.objeto(()=>{C(0,.03,0,.42,.03,.42,0x8d8f90);O(0,.09,0,.3,.13,.24,0xb86a35);O(.1,.1,.05,.1,.1,.1,0xe0a63a)}),1,[-.2,.04,.06])
 for(let k=0;k<3;k++)A.pessoa(A.quem(A.crianca),-3+k,3.2,1.6,'corre',{v:2.6,ciclo:true,rota:Array.from({length:12},(_,j)=>{const a=(j-k*1.3)/12*6.283;return [Math.cos(a)*3.6+.3,3.9+Math.sin(a)*.8]})});Object.assign(A.foco,{w:7,x:.3,z:.2,y:.9})},
 quadro(t,dt,A){if(t>4&&A.padre.faz==='benze'){A.padre.faz='conversa';A.padre.mira=null;A.padre.rota=[[.3,2],[2.4,2.1]]}if(t>4)Object.assign(A.foco,{w:10.5,x:.2,z:.4});if(t>11.5)Object.assign(A.foco,{w:8.4,x:.2,z:2.6})}},
 'Churrasco':{dura:18,falas:[[0,'O carvão já está no ponto e o cheiro chama a vizinhança.'],[5,'Cada família trouxe um prato para dividir.'],[11.5,'O padre passa de roda em roda e escuta cada um.']],
 monta(A){refeicao23(A,'churrasco');start();B(-4.4,.45,1.8,1.7,.9,.8,0xa65a3c,true);B(-4.4,.93,1.8,1.5,.06,.62,0x3a3431);for(let i=0;i<7;i++)B(-5+i*.2,.98,1.8,.02,.02,.64,0x8d8f90);for(let i=0;i<5;i++)O(-4.95+i*.27,1.03,1.8+(i%2?.12:-.12),.23,.09,.16,[0x8a4a2a,0x9b5a33][i%2]);for(let i=0;i<4;i++)flame15(-4.9+i*.33,.95,1.8,.55);bake()
 const h=A.pessoa(A.quem(A.homem),-4.4,2.55,Math.PI,'vira');A.pega(h,A.objeto(()=>{beam(0,0,0,0,-.05,.42,.025,0x8d8f90)}),1)
 let i=0;for(const X of [-1.9,2.5])for(const l of [-1,1])cadeiras23(A,.2+l*.82,l>0?[X-.7,X+.8]:[X-1.2,X,X+1.2],l,()=>['come','conversa','bebe'][i++%3])
 for(const [x,z] of [[.2,3.2],[1.5,3.9],[.1,4.3]])A.pessoa(A.quem(A.adulto),x,z,0,'conversa',{mira:[.75,3.8]})
 A.padre=A.pessoa('padre',-3.2,3.2,-2,'conversa',{mira:[-4.4,2.4]});Object.assign(A.foco,{w:6.4,x:-3.4,z:1.6,y:.9})},
 quadro(t,dt,A){if(Math.random()<dt*9)A.fumaca(-4.9+Math.random(),1.05,1.8,.9);if(t>5)Object.assign(A.foco,{w:10.6,x:0,z:.8});if(t>9&&!A.foi){A.foi=1;A.padre.mira=[.7,3.9];A.padre.rota=[[-1,3.6]]}if(t>11.5)Object.assign(A.foco,{w:7.4,x:0,z:3})}},
 'Festa junina':{noite:true,fundo:0x39436a,dura:21,falas:[[0,'Fogueira acesa em honra de São João.'],[5,'Olha a quadrilha! Os pares entram na roda.'],[13,'Tem canjica, milho assado e bolo de fubá na barraca.']],
 monta(A){gramado23();start();const P=[[-6,-3.6],[0,-4.4],[6,-3.6],[-6,4],[6,4]];for(const p of P)poste23(...p,3.5);for(const [a,b] of [[0,1],[1,2],[0,3],[2,4],[0,4],[3,1]])varal23(P[a],P[b],3.5,15)
 for(let i=0;i<6;i++){const a=i*1.047;beam(Math.cos(a)*.75,.05,Math.sin(a)*.75,0,1.25,0,.15,0x6b4329)}for(let i=0;i<14;i++){const a=i*.449;G(Math.cos(a)*1.05,.08,Math.sin(a)*1.05,.3,.2,.26,0x9c9384)}flame15(0,.7,0,2);flame15(0,1.2,0,2);flame15(0,.5,.2,1.6)
 for(const [x,c] of [[-3.9,0xc9574a],[3.9,0x5a8fa8]]){B(x,.5,-3.3,2.3,1,.7,0x9b6b3a,true);for(const j of [-1,1])for(const k of [-1,1])C(x+j*1.1,1.25,-3.3+k*.45,.08,2.5,.08,0x7a4e2e);for(let i=0;i<8;i++)B(x-1.09+i*.312,2.55,-3.2,.312,.05,1.5,i%2?0xf6ecd2:c,false,.24);for(let i=0;i<4;i++)i%2?(C(x-.8+i*.5,1.08,-3.3,.32,.12,.32,0xe6b84e),C(x-.8+i*.5,1.15,-3.3,.3,.03,.3,0xf6ecd2)):[0,1,2].forEach(k=>O(x-.85+i*.5+k*.1,1.06,-3.3,.09,.09,.3,0xe9c54a));flame15(x,2.2,-2.8,.9)}bake()
 const brasa=[];for(let i=0;i<7;i++){const m=new T.Mesh(new T.ConeGeometry(.24,1.5,7),new T.MeshBasicMaterial({color:[0xffb13b,0xff7a2a,0xffe08a][i%3],transparent:true,opacity:.9}));m.userData.custom=true;m.position.set(Math.cos(i*2.2)*.26*(i>0),.65,Math.sin(i*2.2)*.26*(i>0));root.add(m);brasa.push(m)}
 lamps15[0].position.set(0,1.5,0);lamps15[1]?.position.set(-3.9,2.4,-2);lamps15[2]?.position.set(3.9,2.4,-2)
 A.anim.push(t=>{brasa.forEach((m,i)=>{const k=1+.28*Math.sin(t*9+i*2)+.15*Math.sin(t*17+i);m.scale.set(1,k,1);m.position.y=.55+.6*k;m.rotation.z=.1*Math.sin(t*6+i)});lamps15[0].intensity=25*(1+.1*Math.sin(t*11)+.07*Math.sin(t*19));for(const i of [1,2])if(lamps15[i])lamps15[i].intensity=11;for(const l of lamps15)l.distance=15})
 for(let i=0;i<10;i++){const a=Math.floor(i/2)/5*6.283,R=i%2?3.15:2.4;A.pessoa(A.quem(i%2?A.mulher:A.homem),Math.cos(a)*R,Math.sin(a)*R,0,'palmas',{roda:[a,R],mira:[0,0]})}
 A.padre=A.pessoa('padre',-4.6,1.3,1.6,'palmas',{mira:[0,0]});for(const [x,z] of [[-3.9,-4.1],[3.9,-4.1]])A.pessoa(A.quem(A.mulher),x,z,0,'conversa');A.pessoa(A.quem(A.adulto),3.3,-2.1,Math.PI,'conversa');for(let i=0;i<2;i++)A.pessoa(A.quem(A.crianca),4.8,1.4+i*.8,-1.6,'palmas',{mira:[0,0]});Object.assign(A.foco,{w:7,x:0,z:0,y:1})},
 quadro(t,dt,A){if(Math.random()<dt*4)A.fumaca(0,1.7,0,1);const g=Math.max(0,Math.min(1,(t-4.6)/1.4)),sent=Math.sin((t-6)*.38)>=0||t<14?1:-1;A.giro=(A.giro||0)+dt*.42*g*sent
 for(const p of A.gente)if(p.roda){const a=p.roda[0]+A.giro,X=Math.cos(a)*p.roda[1],Z=Math.sin(a)*p.roda[1];if(g>0){p.faz='danca';p.mira=null;p.a=Math.atan2(-Math.sin(a)*sent,Math.cos(a)*sent);p.passo+=dt*6;p.x=X;p.z=Z}}
 if(t>4.6)Object.assign(A.foco,{w:10.4});if(t>13)Object.assign(A.foco,{w:7.6,x:2.6,z:-1.8,y:1.1})}},
 'Festa da padroeira':{dura:21,falas:[[0,'O andor de Santa Luzia sai da capela, coberto de flores.'],[6.5,'Os fiéis seguem com velas e cantam a ladainha.'],[14,'“Santa Luzia, rogai por nós.”']],papos:3,
 monta(A){gramado23();start();for(let i=0;i<46;i++)for(let j=0;j<3;j++)B(-13.5+i*.6+(j%2)*.3,.012,.5+(j-1)*.62,.58,.03,.6,[0xd6c29a,0xcdb68b,0xdcc9a4][(i+j)%3]);for(let i=0;i<8;i++){const x=-10.5+i*3;poste23(x,-1.6,3);poste23(x,2.7,3);varal23([x,-1.6],[x,2.7],3,9)}for(let i=0;i<120;i++){const x=random()*26-13,z=.5+(random()-.5)*1.7;O(x,.04,z,.11,.02,.09,pick([0xf6ecd2,0xd86b6b,0xe9b7c0]))}bake()
 const andor=A.objeto(()=>{B(0,1.42,0,1.05,.09,1.35,0x7a4e2e,true);for(const j of [-1,1])B(j*.42,1.38,0,.07,.07,3,0x9b6b3a,true);B(0,1.54,0,.8,.16,1,0xf6ecd2,true);for(let i=0;i<30;i++){const a=i*.2095;G(Math.cos(a)*.47,1.56+(i%3)*.03,Math.sin(a)*.6,.17,.16,.17,[0xfaf3e6,0xe9909a,0xd4525c,0x7f9a55][i%4])}B(0,1.68,0,.46,.14,.46,0xe0b04a,true);imagem19('maria',0,1.75,0,.62);for(const [x,z] of [[-.36,.46],[.36,.46],[-.36,-.46],[.36,-.46]]){C(x,1.8,z,.05,.34,.05,0xfdf6e0);flame15(x,2.02,z,.6)}});root.add(andor);A.andor=andor
 const X0=-3.5,anda=(p,dx,dz)=>Object.assign(p,{dx,dz,a:Math.PI/2,rota:[[30,dz]],v:.72});A.x=X0
 anda(A.pessoa('coroinha',X0+4.2,-.05,1.57,'',{i:0}),4.2,-.05).f.opts.objeto='tocha';anda(A.pessoa('coroinha',X0+4.2,1.05,1.57,'',{i:1}),4.2,1.05).f.opts.objeto='tocha';anda(A.pessoa('celebrante',X0+2.9,.5,1.57,'reza'),2.9,.5).f.opts.barrete=true
 for(const [x,z] of [[1.25,.08],[1.25,.92],[-1.25,.08],[-1.25,.92]])anda(A.pessoa(A.quem(A.homem),X0+x,z,1.57,'carrega',{ombro:z>.5?1:-1,descoberto:true}),x,z)
 for(let i=0;i<10;i++){const x=-2.7-Math.floor(i/2)*.95,z=.5+(i%2?.55:-.55)+(i%3-1)*.08,p=anda(A.pessoa(A.quem(i%4===3?A.crianca:A.adulto),X0+x,z,1.57,'vela',{veu:true}),x,z),v=A.objeto(()=>{C(0,.1,0,.035,.24,.035,0xfdf6e0);C(0,.02,0,.12,.02,.12,0xf6ecd2);flame15(0,.27,0,.5)});A.pega(p,v)}
 for(const [x,z] of [[-1,3.3],[1.4,3.4],[4.6,3.3],[2.8,-2.3],[6.6,-2.3]])A.pessoa(A.quem(A.adulto),x,z,z>0?Math.PI:0,'palmas',{descoberto:true});Object.assign(A.foco,{w:7.4,x:X0+.6,z:.5,y:1.1})},
 quadro(t,dt,A){A.x+=dt*.72;A.andor.position.set(A.x,.02*Math.sin(t*7),.5);A.andor.rotation.set(0,Math.PI/2,.012*Math.sin(t*3.5));A.foco.x=A.x+(t<6.5?.8:t<14?-1.2:.9);A.foco.w=t<6.5?7.2:t<14?10.4:6.4;A.foco.y=t>14?1.45:1.05}},
 'Retiro de silêncio':{dura:18,papos:3,falas:[[0,'O sino toca e a casa toda se cala.'],[5,'Uns rezam diante da cruz, outros caminham com o terço.'],[12,'No silêncio, cada um fala com Deus.']],
 monta(A){gramado23();start();cruzeiro23(0,-3,1.15);for(let i=0;i<14;i++){const a=i*.449;G(Math.cos(a)*1.25,.16,-3+Math.sin(a)*1.1,.36,.3,.34,[0x7f9a55,0xe9909a,0xfaf3e6][i%3])}for(let i=0;i<26;i++){const a=i/26*6.283;C(Math.cos(a)*5.2,.02,.2+Math.sin(a)*3.6,1.1,.04,.95,0xd9c7a0)}
 for(const x of [-2.9,2.9]){B(x,.46,1,1.5,.08,.44,0x9b6b3a,true);for(const j of [-1,1])B(x+j*.6,.22,1,.09,.44,.4,0x7a4e2e)}bake()
 for(const [x,z] of [[-1.1,-1],[0,-.8],[1.1,-1],[-.55,.2],[.6,.25]])A.pessoa(A.quem(A.adulto),x,z,Math.PI,'reza',{joelho:true,veu:true});A.pessoa(A.quem(A.mulher),-2.9,1,0,'le',{senta:true});A.pessoa(A.quem(A.homem),2.9,1,0,'le',{senta:true})
 for(const p of A.gente.slice(-2))A.pega(p,A.objeto(()=>{B(-.09,0,0,.17,.02,.24,0xfaf3e2,false,.7,0,.12);B(.09,0,0,.17,.02,.24,0xfaf3e2,false,.7,0,-.12)}),1,[.12,.04,.03])
 const volta=k=>Array.from({length:18},(_,j)=>{const a=(j+k)/18*6.283;return [Math.cos(a)*5.2,.2+Math.sin(a)*3.6]});for(let i=0;i<4;i++){const r=volta(i*4.5+1),p=r[17];A.pessoa(i?A.quem(A.adulto):'padre',...p,0,'terco',{v:.62,ciclo:true,rota:r})}Object.assign(A.foco,{w:9.4,x:0,z:-1.8,y:1.5})},
 quadro(t,dt,A){if(!A.sino){A.sino=1;[0,1.5,3].forEach(d=>tone15(523,1.6,'sine',.12,d))}if(t>5)Object.assign(A.foco,{w:12,x:0,z:-.4,y:1.1});if(t>12)Object.assign(A.foco,{w:7,x:1.4,z:.6,y:.9})}},
 'Exercícios espirituais':{dentro:true,dura:18,falas:[[0,'O padre propõe um ponto para a meditação da manhã.'],[6,'Cada um anota o que tocou o coração.'],[12.5,'Depois, silêncio e oração diante do crucifixo.']],
 monta(A){sala23(9.4,7.4,0xeee0c2,0x6d7f94);start();Salas37.retiro();bake()
 A.padre=A.pessoa('padre',-1.6,-2.75,0,'prega',{});A.padre.f.opts.barrete=false;A.padre.f.opts.conf=false;for(let j=0;j<3;j++)cadeiras23(A,-.4+j*1.35,[-3,-1.7,.1,1.4,2.7].slice(j%2,5),1,()=>'anota',0xc99b5e)
 for(const p of A.gente.slice(1))A.pega(p,A.objeto(Salas37.caderno),1,[-.08,-.02,0]);Object.assign(A.foco,{w:7.8,x:-.8,z:-2.13,y:1.99})},
 quadro(t,dt,A){if(t>6)Object.assign(A.foco,{w:9.6,x:.2,z:0,y:.9});if(t>12.5)Object.assign(A.foco,{w:8.4,x:-.2,z:-1.9,y:1.93});if(t>12.5&&!A.fim){A.fim=1;A.padre.faz='reza';A.padre.mira=[-.2,-4];for(const p of A.gente)if(p.senta){p.senta=false;p.faz='reza';p.joelho=false;p.z-=.3}}}},
 'Palestra de doutrina':{dentro:true,dura:19,falas:[[0,'O padre explica a doutrina com exemplos do dia a dia.'],[6.5,'Uma mão se levanta: “Padre, posso perguntar?”'],[13,'Todos saem com uma resposta e muita vontade de voltar.']],
 monta(A){sala23(9.4,7.2,0xefe0c2,0x856045);Salas37.aula37()
 const [titulo,,,pergunta,resposta]=Salas37.tema()
 this.falas=[[0,'Catecismo de São Pio X · '+titulo],[6.5,'“Padre, '+pergunta[0].toLowerCase()+pergunta.slice(1)+'”'],[12,resposta]]
 A.padre=A.pessoa('padre',-1.5,-2.5,.2,'prega');A.padre.f.opts.barrete=false;A.padre.f.opts.conf=false;for(let j=0;j<3;j++)cadeiras23(A,-.3+j*1.35,[-3,-1.7,.1,1.4,2.7].slice(j%2,5),1,()=>['','conversa',''][0]);A.duvida=A.gente[7];Object.assign(A.foco,{w:7.65,x:.2,z:-2.36,y:1.96})},
 quadro(t,dt,A){if(t>6.5){Object.assign(A.foco,{w:8.6,x:0,z:-.4,y:1});if(t<9)A.duvida.faz='ergue';else if(t<13)A.duvida.faz='conversa';A.padre.mira=[A.duvida.x,A.duvida.z];A.padre.faz=t<9?'':'prega'}if(t>13){Object.assign(A.foco,{w:7.65,x:.2,z:-2.36,y:1.96});A.duvida.faz='';A.padre.faz='prega';A.padre.mira=[0,1]}}},
 'Café com as famílias':{dentro:true,dura:16,papos:3,falas:[[0,'Café passado na hora e bolo de fubá ainda quente.'],[5.5,'A família conta as novidades e pede uma bênção para a casa.'],[11,'Uma visita simples, e a amizade cresce.']],
 monta(A){sala23(7.4,6,0xf3e4c4,0xc98f6a);casa23(A,'cafe');Object.assign(A.foco,{w:7.65,x:0,z:-.79,y:1.48})},
 quadro(t,dt,A){if(Math.random()<dt*1.6)A.fumaca(.66,1,0,.3);if(t>5.5)Object.assign(A.foco,{w:6,z:0,y:1});if(t>11)Object.assign(A.foco,{w:5.2,x:-.6})}},
 'Jantar na casa do padre':{dentro:true,noite:true,fundo:0x2b3048,dura:17,papos:3,falas:[[0,'Velas acesas e sopa na mesa do padre.'],[5.5,'Entre uma colherada e outra, surgem boas conversas.'],[11.5,'No fim, todos rezam juntos uma ação de graças.']],
 monta(A){sala23(7.4,6,0xe9d6b2,0x7d5a44);casa23(A,'jantar');lamps15[0].position.set(0,2.1,.3);lamps15[1]?.position.set(2.4,2.2,-1.8);A.anim.push(t=>{lamps15[0].intensity=9.5*(1+.05*Math.sin(t*9));if(lamps15[1])lamps15[1].intensity=6;for(const l of lamps15)l.distance=12});Object.assign(A.foco,{w:7.65,x:0,z:-.79,y:1.48})},
 quadro(t,dt,A){if(Math.random()<dt*2)A.fumaca((Math.random()-.5)*2,.9,0,.3);if(t>5.5)Object.assign(A.foco,{w:6,z:0,y:1});if(t>11.5){Object.assign(A.foco,{w:5.6,x:-.19});for(const p of A.gente)p.faz='graca'}}}
}
function casa23(A,comida){
 Salas37.casa(comida==='cafe')
 for(const [x,l] of [[-1,1],[0,1],[1,1],[-.95,-1],[.95,-1]])cadeiras23(A,l*.82,[x],l,()=>[comida==='cafe'?'bebe':'come','conversa'][Math.abs(Math.round(x*3+l))%2],0xc99b5e)
 start();local12(-1.95,0,0,-1,()=>cadeira18(0,0,0xc99b5e));bake();A.padre=A.pessoa('padre',-1.93,0,Math.PI/2,'conversa',{senta:true});A.padre.f.opts.barrete=false;A.padre.f.opts.conf=false
 for(const p of A.gente){
 p.mesa=true
 if(p.faz==='come'||p.faz==='bebe'){
 const bebe=p.faz==='bebe'
 const obj=A.objeto(()=>Salas37.naMao(bebe))
 A.pega(p,obj,1,[.003,-.019,.053])
 p.extra=t=>{
 const sobe=Math.max(0,Math.sin((t+p.ph)*(bebe?.9:1.3)))
 obj.visible=obj.visible&&p.faz!=='graca'
 obj.rotation.x=bebe?-sobe*.44:.65-sobe*1.15
 }
 }
 }
}
/* Estúdio: fica atrás do jogo de ritmo durante a gravação. */
function grava23(){
 const m=media14(),fora=!office14();return encena23({mudo:true,dentro:true,alto:.42,semente:3,monta(A){
 sala23(7.6,5.6,fora?0xe6d3ae:[0x56685a,0x967157,0x9abbb3][m.palette]||0xe6d3ae,0x7a4e2e);start()
 Salas37.biblioteca()
 Salas37.estudio();B(-.2,.42,-1.1,2.3,.84,.7,[0xac7749,0x634235,0xeadcc3][m.wood||0],true);B(-.2,.87,-1.1,2.45,.06,.82,0x5d3a22,true);C(.25,.95,-.95,.14,.03,.14,0x26363a);beam(.25,.95,-.95,.2,1.2,-.85,.03,0x26363a);O(.2,1.24,-.83,.1,.15,.1,m.gear.mic?0xe2b654:0x26363a)
 const X=-.9,Z=1.35;for(let i=0;i<3;i++)beam(X,1.2,Z,X+Math.cos(i*2.1)*.45,0,Z+Math.sin(i*2.1)*.45,.04,0x26363a);B(X,1.36,Z,m.gear.cam?.3:.2,.24,.42,0x26363a,true,0,.32);C(X-.07,1.37,Z-.26,.17,.2,.17,0x14171b,true,Math.PI/2,.32)
 for(const x of m.gear.light?[-2.7,2.2]:[2.2]){for(let i=0;i<3;i++)beam(x,.5,.6,x+Math.cos(i*2.1)*.35,0,.6+Math.sin(i*2.1)*.35,.03,0x26363a);C(x,1.2,.6,.04,1.6,.04,0x26363a);B(x,2.15,.55,.75,.75,.12,0x26363a,true,.3,x<0?.7:-.7);B(x-(x<0?-.05:.05),2.12,.48,.66,.66,.04,0xfff3d0,false,.3,x<0?.7:-.7)}bake()
 A.padre=A.pessoa('padre',-.2,-1.72,0,'prega');A.padre.f.opts.barrete=true;A.padre.f.opts.conf=false;A.pessoa(A.quem(A.homem),X-.1,Z+.62,Math.PI-.32,'filma');const q=A.pessoa(A.quem(A.mulher),1.7,1.7,Math.PI+.8,'le');A.pega(q,A.objeto(()=>B(0,.05,.03,.24,.32,.03,0xb98a52,false,.6)),1,[.12,0,0]);Object.assign(A.foco,{w:6.9,x:-.2,z:-.68,y:1.49})}})
}
function coro23(fim){
 encena23({titulo:'Ensaio do coro',dentro:true,dura:9,papos:0,falas:[[0,'As vozes já se encontram na mesma melodia.']],monta(A){sala23(7.6,5.8,0xefe2c6,0x8a5a44);start();janela23(-.6,3.8);B(0,.12,-1.9,4.4,.24,1.1,0x9b6b3a,true);B(-.1,2.3,-2.84,.1,1.1,.06,0x5d3a22,true);B(-.1,2.5,-2.84,.65,.1,.06,0x5d3a22,true);bake()
 vozes20().forEach((id,i,a)=>{const p=A.pessoa(id,(i%3-(Math.min(3,a.length-(i>2)*3)-1)/2)*1.15,i>2?-2.05:-.95,0,'canta',{veu:true,y:i>2?.24:0});A.pega(p,A.objeto(()=>{B(0,.05,.02,.32,.02,.24,0xfaf3e2,false,.8)}),1,[.12,.02,.02])});A.pessoa(mestra20,0,1.2,Math.PI,'rege');Object.assign(A.foco,{w:6.4,x:0,z:-.5,y:1.1})},
 quadro(t,dt,A){const n=Math.floor(t/.62);if(n!==A.n&&n<13){A.n=n;const f=altura20[[0,2,3,2,4,3,2,3,2,1,2,1,0][n]];organ15(f,.8,.12);if(n%4===0)organ15(f/2,1.8,.07)}if(t>4)A.foco.w=5.2}},fim)
}
