// As visitas do padre: cenas isométricas de apontar e clicar, um quebra-cabeça para cada tipo de pedido.
const madeira39=0x8a5a35,escura39=0x5e3d26
/* ---------- Cenários ---------- */
function sala39(W,Q,cor,barra,piso=[0xb07a4a,0xa87243,0xb8834f]){
 start();for(let i=0;i<Math.round(W/.5);i++)B(-W/2+.25+i*.5,-.06,0,.49,.12,Q,piso[i%piso.length]);B(0,-.22,0,W+.36,.22,Q+.36,0x6e4a30)
 B(.09,1.45,-Q/2-.09,W+.18,2.9,.18,cor,true);B(W/2+.09,1.45,0,.18,2.9,Q,cor,true);B(0,.45,-Q/2+.01,W,.9,.04,barra);B(W/2-.01,.45,0,.04,.9,Q,barra);B(0,.93,-Q/2+.03,W,.07,.07,0x7a4e2e);B(W/2-.03,.93,0,.07,.07,Q,0x7a4e2e)
 B(.09,2.94,-Q/2-.09,W+.24,.1,.28,0x7a4e2e);B(W/2+.09,2.94,0,.28,.1,Q+.1,0x7a4e2e);bake()
}
function tapete39(x,z,w,d,c,c2){B(x,.012,z,w,.02,d,c,true);B(x,.02,z,w-.22,.016,d-.22,c2);B(x,.028,z,w-.36,.012,d-.36,c)}
function janelaF39(x,z,noite){B(x,1.85,z,1.2,1.15,.06,0x7a4e2e,true);B(x,1.85,z+.03,1.06,1.01,.03,noite?0x5c6f9c:0xcfe6ea);B(x,1.85,z+.05,.05,1.01,.03,0x7a4e2e);B(x,1.85,z+.05,1.06,.05,.03,0x7a4e2e);B(x,1.25,z+.09,1.3,.06,.2,0x8f5f39,true);for(const j of [-1,1])B(x+j*.5,1.86,z+.09,.2,1.12,.04,0xf6ead2,true)}
function janelaL39(x,z){B(x,1.85,z,.06,1.15,1.2,0x7a4e2e,true);B(x-.03,1.85,z,.03,1.01,1.06,0xcfe6ea);B(x-.05,1.85,z,.03,1.01,.05,0x7a4e2e);B(x-.05,1.85,z,.03,.05,1.06,0x7a4e2e);B(x-.09,1.25,z,.2,.06,1.3,0x8f5f39,true)}
function cama39(x,z,manta,{ferro=false,w=1.1}={}){
 local12(x,0,z,0,()=>{const L=2.1,c=ferro?0xe7ebe8:madeira39;for(const i of [-1,1]){for(const j of [-1,1])C(i*(w/2-.03),ferro?.5:.45,j*(L/2-.03),.07,j<0?1.05:.8,.07,c,true);B(i*(w/2-.03),.32,0,.06,.14,L,c)}
 if(ferro){for(const [z,h] of [[-L/2+.03,.98],[L/2-.03,.76]]){B(0,h,z,w,.05,.05,c,true);for(let i=0;i<4;i++)C(-w/2+.2+i*(w-.4)/3,h-.22,z,.03,.42,.03,c)}}else{B(0,.72,-L/2+.03,w,.55,.07,c,true);B(0,.5,L/2-.03,w,.34,.07,c,true)}
 B(0,.46,0,w-.08,.22,L-.1,0xfaf6ea,true);O(0,.62,-L/2+.36,w*.68,.18,.42,0xffffff,true);B(0,.6,.36,w+.02,.12,L*.62,manta,true);for(const [z,h] of [[.02,.62],[.4,.6],[.78,.66]])O(0,.7,z,w*.8,h,.86,manta,true);B(0,.672,-.24,w+.03,.03,.16,shade18(manta))})
}
/* ---------- O jogo comum a todas as visitas ---------- */
let visita39=null
function cena39(v,fim){
 const def=CENAS39[v.tipo],J={v,fila:[],alvos:[],gente:{},dicas:0,erros:0,ocupado:0,fim:false,zoom:lente43(def.lente||'visita').k,px:0,pz:0},ui=document.createElement('section');ui.className='vis39'+(def.cls?' '+def.cls:'')
 const r=Math.random,limpa=t=>t.replace(/</g,'&lt;')
 ui.innerHTML='<div class=topo39><button type=button data-a=sai aria-label="Voltar para a agenda">'+icon('arrow-left')+'</button><div class=fam39>'+v.faces.map((f,i)=>'<div class="'+(i<v.k?'ok':i===v.k?'vez':'')+'">'+f+'<i>'+icon('check')+'</i></div>').join('')+'</div><button type=button data-a=dica aria-label="Dica">'+icon('lightbulb')+'</button><button type=button data-a=pula aria-label="Pular esta visita">'+icon('fast-forward')+'</button></div><div class=meta39><b>'+def.nome+'</b><span></span></div><div class=pontos39></div><div class=falas39></div><div class=pe39></div>'
 document.body.append(ui);icons();const $u=q=>ui.querySelector(q),pontos=$u('.pontos39'),pe=$u('.pe39'),v3=new V()
 let A,padre,chegou=null,falas=[],anims=[],vivo=true
 const P=(x,y,z)=>{v3.set(x,y,z).project(cam);return [(v3.x+1)*innerWidth/2,(1-v3.y)*innerHeight/2]}
 Object.assign(J,{ui,pe,P,r,anima:(d,fn,f)=>{anims.push({d,fn,f,t:0})},
 solto(fn,x=0,z=0,y=0,ry=0){const g=new T.Group();g.add(A.objeto(fn));g.position.set(x,y,z);g.rotation.y=ry;root.add(g);return g},
 meta(t){const e=$u('.meta39 span');if(e.textContent!==t){e.textContent=t;e.style.animation='none';void e.offsetWidth;e.style.animation=''}},
 fala(p,t,d=0){for(const f of falas)if(f.p===p)f.e.remove();falas=falas.filter(f=>f.p!==p);while(falas.length>1)falas.shift().e.remove();const e=document.createElement('div');e.className='fala39';e.innerHTML='<span>'+limpa(t)+'</span>';$u('.falas39').append(e);falas.push({p,e,t:d||1.8+t.length*.055});tone15(p===padre?330:440,.07,'triangle',.05)},
 cala(){for(const f of falas)f.e.remove();falas=[]},
 alvo(o){const e=document.createElement('i');e.className='pt39 '+(o.cls||'');pontos.append(e);o.e=e;o.r??=.55;J.alvos.push(o);return o},
 tira(o){o.e.remove();J.alvos=J.alvos.filter(q=>q!==o)},
 vai(x,z,fn,mira){const c=def.anda?.(J,x,z)??rota39(J.blocos||[],J.limites,padre.x,padre.z,x,z);padre.rota=c;padre.mira=null;chegou=()=>{padre.mira=mira||null;fn?.()}},
 gesto(d,fn,faz='serve'){J.ocupado++;padre.faz=faz;padre.k=0;J.anima(d,()=>{},()=>{padre.faz='';J.ocupado--;fn?.()})},
 erra(){J.erros++;sound15('bad')},pinta,
 // Caminhos: a escolha vale na hora e o padre vai seguindo atrás, sem fazer ninguém esperar.
 segue(x,z,f){J.fila.push({x,z,f})},
 pula(x,z,tudo){J.fila=[];J.indo=false;padre.mira=null;padre.rota=[];if(tudo){padre.x=x;padre.z=z;J.rastroNovo?.()}else J.segue(x,z)},
 riscos(cam,y=.045){for(const m of J.risco39||[])discard(m);J.risco39=[];const X=J.X,Z=J.Z;for(let k=1;k<cam.length;k++){const a=cam[k-1],b=cam[k],dx=X(b)-X(a),dz=Z(b)-Z(a),m=new T.Mesh(new T.BoxGeometry(.13,.02,Math.hypot(dx,dz)+.13),new T.MeshBasicMaterial({color:0xe0a02c}));m.position.set((X(a)+X(b))/2,y+k*.0002,(Z(a)+Z(b))/2);m.rotation.y=Math.atan2(dx,dz);m.userData.custom=true;root.add(m);J.risco39.push(m)}},
 pontinhos(n,cor,fn){for(let k=0;k<n;k++){const m=new T.Mesh(orb,new T.MeshBasicMaterial({color:cor})),a=Math.random()*6.3,d=.3+Math.random()*.7;m.scale.setScalar(.07);root.add(m);J.anima(.65,u=>fn(m,a,d,u),()=>{m.removeFromParent();m.material.dispose()})}},
 brilha(x,z){J.pontinhos(10,0xffd35a,(m,a,d,u)=>m.position.set(x+Math.cos(a)*d*u,.3+u*1.5,z+Math.sin(a)*d*u))},
 gotas39(x,z,K){J.pontinhos(16,0x9fd4ea,(m,a,d,u)=>m.position.set(x+Math.cos(a)*d*K*1.3*u,1.1+u*1.2-u*u*2.2,z+Math.sin(a)*d*K*1.3*u))},
 // Quem acompanha pisa onde o padre pisou.
 rastro39(p,ini){J.rastroNovo=()=>{J.rastro=[];for(let i=0;i<30;i++)J.rastro.push([p.x,p.z+i*.1]);for(const q of J.seguem||[])if(q.p){q.p.x=p.x+q.l;q.p.z=p.z+q.d;q.p.rota=[]}};J.rastroNovo()},
 festa(){for(const p of A.gente)if(p!==padre&&typeof p.tipo==='number'&&!p.deitado)p.alegre=1;sound15('win')},
 vence(t,espera=1.4){if(J.fim)return;J.fim=true;pontos.hidden=true;J.ocupado++;J.festa();J.anima(espera,()=>{},()=>{J.cala();const est=Math.max(1,3-J.dicas-Math.floor(J.erros/2+.5));const c=document.createElement('div');c.className='fim39';c.innerHTML='<b>'+(def.feito||'Visita feita')+'</b><div class=est39>'+[1,2,3].map(i=>'<i class="'+(i<=est?'on':'')+'">'+icon('star')+'</i>').join('')+'</div><p>'+t+'</p><button type=button>'+(def.botao||(v.k+1<v.N?'Próxima visita':v.cidade?'Voltar para a rua':'Voltar para casa'))+'</button>';ui.append(c);icons();c.querySelector('button').onclick=()=>sai({est})})}
 })
 function pinta(){def.pe?.(J);J.bq=pe.offsetHeight+30}
 function sai(res){if(!vivo)return;vivo=false;removeEventListener('keydown',tecla);ui.classList.add('some');visita39=null;setTimeout(()=>{ui.remove()},260);cena.acaba();fim(res)}
 function usa(o){
 if(J.ocupado||J.fim)return
 J.cala();const faz=()=>o.faz()
 if(o.perto)J.vai(o.perto[0],o.perto[1],faz,o.mira||[o.x,o.z]);else faz()
 }
 function acha(x,y,m=1){if(def.pan)for(let i=J.alvos.length;i--;){const o=J.alvos[i],c=o.e?.firstElementChild;if(c?.tagName!=='B'||o.some?.())continue;const r=c.getBoundingClientRect();if(x>=r.left-3&&x<=r.right+3&&y>=r.top-3&&y<=r.bottom+6)return o};let b=null,q=1;const u=innerWidth/((cam.right-cam.left)/cam.zoom);for(const o of J.alvos){if(o.some?.())continue;const [X,Y]=P(o.x,o.y,o.z),R=Math.max(26,o.r*u)*m,d=Math.hypot(X-x,Y-y)/R;if(d<q){q=d;b=o}}return b}
 const raio=new T.Raycaster(),chaoP=new T.Plane(new V(0,1,0),0);J.chao=(x,y)=>{raio.setFromCamera({x:x/innerWidth*2-1,y:1-y/innerHeight*2},cam);return raio.ray.intersectPlane(chaoP,new V())}
 function toca(x,y){
 if(J.fim)return;const o=acha(x,y);if(o){tone15(620,.05,'sine',.05);return usa(o)}
 if(J.ocupado||def.preso)return;const p=J.chao(x,y);if(p&&J.limites){const [a,b,c,d]=J.limites;J.vai(clamp(p.x,a,c),clamp(p.z,b,d));const e=document.createElement('i');e.className='pisa39';const q=P(clamp(p.x,a,c),0,clamp(p.z,b,d));e.style.left=q[0]+'px';e.style.top=q[1]+'px';ui.append(e);setTimeout(()=>e.remove(),420)}
 }
 // Um toque escolhe, arrastar move a vista quando está de perto, dois dedos ou a roda aproximam.
 const dedos=new Map();let ini=null,mexeu=false,pin=0
 const zoom=(k,x,y)=>{const a=J.chao(x,y),z0=J.zoom;J.zoom=clamp(J.zoom*k,.5,2.8);lente43(def.lente||'visita').k=clamp(J.zoom,.5,def.lente?2.8:1.5);camera();if(z0!==J.zoom&&a){const b=J.chao(x,y);J.px+=a.x-b.x;J.pz+=a.z-b.z}limita()}
 const limita=()=>{if(def.mundo){const [a,b,c,d]=def.mundo,[x,,z]=def.centro(J);J.px=clamp(J.px,a-x,c-x);J.pz=clamp(J.pz,b-z,d-z);return}if(def.pan){J.px=clamp(J.px,-def.pan[0]-Math.abs(def.centro(J)[0]),def.pan[0]+Math.abs(def.centro(J)[0]));J.pz=clamp(J.pz,-def.pan[1]-Math.abs(def.centro(J)[2]),def.pan[1]+Math.abs(def.centro(J)[2]));return}const m=Math.max(0,J.zoom-1)*2.6;J.px=clamp(J.px,-m,m);J.pz=clamp(J.pz,-m,m)}
 ui.onpointerdown=e=>{if(e.target.closest('button,.fim39,.pe39 *'))return;dedos.set(e.pointerId,[e.clientX,e.clientY]);ui.setPointerCapture(e.pointerId);if(dedos.size===1){ini=[e.clientX,e.clientY];mexeu=false}else{mexeu=true;const [a,b]=[...dedos.values()];pin=Math.hypot(a[0]-b[0],a[1]-b[1])}}
 ui.onpointermove=e=>{const d=dedos.get(e.pointerId);if(!d){if(e.pointerType==='mouse')ui.style.cursor=acha(e.clientX,e.clientY)?'pointer':'';return}const x=e.clientX,y=e.clientY
 if(dedos.size===2){d[0]=x;d[1]=y;const [a,b]=[...dedos.values()],n=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pin>8&&n>8)zoom(n/pin,(a[0]+b[0])/2,(a[1]+b[1])/2);pin=n;return}
 if(!mexeu&&Math.hypot(x-ini[0],y-ini[1])<9)return;mexeu=true;if(def.arrasta&&J.zoom<=1.01){J.arrastando=true;const o=acha(x,y,.72);if(o?.passo&&!J.ocupado&&!J.fim){J.cala();o.faz()}J.arrastando=false;return}if(J.zoom>1.01||def.pan){J.solta=true;const a=J.chao(d[0],d[1]),b=J.chao(x,y);if(a&&b){J.px+=a.x-b.x;J.pz+=a.z-b.z;limita();camera()}}d[0]=x;d[1]=y}
 ui.onpointerup=e=>{if(!dedos.delete(e.pointerId))return;if(!mexeu&&!dedos.size)toca(e.clientX,e.clientY)};ui.onpointercancel=e=>dedos.delete(e.pointerId)
 ui.onwheel=e=>{e.preventDefault();zoom(e.deltaY<0?1.12:.89,e.clientX,e.clientY)}
 pe.onclick=e=>{def.clicaPe?.(J,e)}
 $u('[data-a=sai]').onclick=()=>sai(null);$u('[data-a=pula]').onclick=()=>sai({est:1,pulou:true})
 $u('[data-a=dica]').onclick=()=>{if(J.ocupado||J.fim)return;const d=def.dica(J);if(!d)return;J.dicas++;sound15('tick');J.cala();J.fala(padre,d[0],4.5);for(const o of J.alvos)o.e.classList.toggle('dica',o===d[1]);clearTimeout(J.td);J.td=setTimeout(()=>{for(const o of J.alvos)o.e.classList.remove('dica')},5000)}
 const tecla=e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.preventDefault();def.volta?.(J)}};addEventListener('keydown',tecla)
 // Enquadra a cena entre a barra de cima e os botões.
 function mede(){const W=innerWidth,H=innerHeight,baixo=W>H&&(H<620||W>=1000&&!!def.direita),top=baixo?H<620?12:100:126,bot=baixo?12:def.bot==='pe'?J.bv??200:def.bot??104,lado=baixo?def.lado||0:0,[L,Al]=def.tam(J),w=1.1*Math.max(L*W/(W-Math.abs(lado)-14),Al*W/(H-top-bot))/J.zoom;return {w,cy:(bot-top)/2*w/W,cx:lado/2*w/W}}
 function camera(){const {w,cy,cx}=mede(),h=w/(innerWidth/innerHeight),[fx,fy,fz]=def.centro(J),c=new V(fx+J.px,fy,fz+J.pz);Object.assign(cam,{left:-w/2-cx,right:w/2-cx,top:h/2-cy,bottom:-h/2-cy,near:.1,zoom:1});cam.position.copy(c).addScaledVector(new V(-1,.8165,1).normalize(),60);cam.lookAt(c);cam.updateProjectionMatrix();cam.updateMatrixWorld()}
 const cena=encena23({mudo:true,firme:true,dentro:def.dentro,fundo:def.fundo??0xd3c7ae,dir:[-1,.8165,1],mede,semente:v.k*5+1,
 monta(a){A=J.A=a;v.usados=v.usados||[];J.quem=f=>{for(let i=0;i<60;i++){const id=A.quem(f);if(!v.ids.includes(id))return id}return 0};J.padreEm=(x,z,ang)=>{padre=J.padre=A.pessoa('padre',x,z,ang,'',{v:2.7});return padre};def.monta(J,A);const [x,y,z]=def.centro(J);Object.assign(a.foco,{x,y,z})},
 quadro(t,dt){
 if(!vivo)return;if(J.bq)J.bv=J.bv==null?J.bq:J.bv+(J.bq-J.bv)*Math.min(1,dt*7);const [fx,,fz]=def.centro(J);A.foco.x=fx+J.px;A.foco.z=fz+J.pz
 for(const a of [...anims]){a.t+=dt;a.fn(Math.min(1,a.t/a.d));if(a.t>=a.d){anims=anims.filter(q=>q!==a);a.f?.()}}
 for(const p of A.gente){if(p.deitado)p.f.g.rotation.x=-Math.PI/2;if(p.alegre&&!p.senta)p.y=Math.max(0,Math.sin(t*7+p.ph))*.13}
 if(chegou&&!padre.rota.length){const f=chegou;chegou=null;f()}
 if(J.fila.length&&!padre.rota.length){if(J.indo){J.indo=false;J.fila.shift().f?.()}if(J.fila.length&&!padre.rota.length){padre.rota=[[J.fila[0].x,J.fila[0].z]];padre.v=2.7+J.fila.length*1.3;J.indo=true}}
 if(J.rastro){const R=J.rastro;if(Math.hypot(R[0][0]-padre.x,R[0][1]-padre.z)>.06){R.unshift([padre.x,padre.z]);if(R.length>90)R.pop()}
 for(const q of J.seguem||[]){let n=q.d,k=0;while(k<R.length-2){const l=Math.hypot(R[k][0]-R[k+1][0],R[k][1]-R[k+1][1]);if(l>=n)break;n-=l;k++}const [x,z]=R[k],a=Math.atan2(x-R[k+1][0],z-R[k+1][1]),X=x+Math.cos(a)*q.l,Z=z-Math.sin(a)*q.l;if(q.g){q.g.position.x+=(x-q.g.position.x)*.4;q.g.position.z+=(z-q.g.position.z)*.4;q.g.rotation.y+=Math.atan2(Math.sin(a-q.g.rotation.y),Math.cos(a-q.g.rotation.y))*.2}else{const d=Math.hypot(X-q.p.x,Z-q.p.z);if(d>.12){q.p.rota=[[X,Z]];q.p.v=Math.max(1.4,d*7)}}}}
 def.quadro?.(J,t,dt)
 },
 // As placas e as falas são postas depois da câmera: assim ficam presas ao lugar enquanto a vista anda.
 depois(t,dt){
 if(!vivo||!A)return
 for(const o of J.alvos){const s=o.some?.()||J.ocupado>0||J.fim;o.e.hidden=!!s;if(s)continue;const [x,y]=P(o.x,o.y,o.z);o.e.style.transform='translate('+x.toFixed(1)+'px,'+y.toFixed(1)+'px)'}
 for(const f of [...falas]){f.t-=dt;if(f.t<0){f.e.remove();falas=falas.filter(q=>q!==f);continue}const p=f.p,[x,y]=P(p.x,(p.y||0)+(p.deitado?.75:p.senta?1.55:1.95),p.deitado?p.z-1.5:p.z),m=f.e.offsetWidth/2+8,X=clamp(x,m,innerWidth-m),Y=Math.max(y,f.e.offsetHeight+(innerHeight<480?60:124));f.e.style.transform='translate('+X+'px,'+Y+'px)';f.e.style.setProperty('--x',clamp(x-X,-m+30,m-30)+'px')}
 }},()=>{})
 if(!cena){ui.remove();return}
 J.camera=camera;J.pinta=pinta;pinta();visita39={J,cena,toca,sai,P,def,usa,acha};requestAnimationFrame(()=>ui.classList.add('vem'));return visita39
}
// Caminho simples em volta dos móveis.
function rota39(blocos,lim,x0,z0,x1,z1){
 if(!lim)return [[x1,z1]]
 const K=.25,[a,b,c,d]=lim,W=Math.round((c-a)/K)+1,H=Math.round((d-b)/K)+1,ruim=(i,k)=>{const x=a+i*K,z=b+k*K;return blocos.some(q=>x>q[0]-.22&&x<q[2]+.22&&z>q[1]-.22&&z<q[3]+.22)},cel=(x,z)=>{let m=null,n=1e9;for(let k=0;k<H;k++)for(let i=0;i<W;i++){if(ruim(i,k))continue;const e=Math.hypot(a+i*K-x,b+k*K-z);if(e<n){n=e;m=k*W+i}}return m}
 const de=cel(x0,z0),ate=cel(x1,z1);if(de==null||ate==null)return [[x1,z1]];const D=new Float32Array(W*H).fill(1e9),pai=new Int32Array(W*H).fill(-1);D[ate]=0;let f=[ate]
 while(f.length){const g=[];for(const n of f){const i=n%W,k=(n-i)/W;for(let u=-1;u<2;u++)for(let w=-1;w<2;w++){const X=i+u,Z=k+w;if(!u&&!w||X<0||Z<0||X>=W||Z>=H||ruim(X,Z)||u&&w&&(ruim(i+u,k)||ruim(i,k+w)))continue;const m=Z*W+X,e=D[n]+(u&&w?1.414:1);if(e<D[m]-1e-4){D[m]=e;pai[m]=n;g.push(m)}}}f=g}
 if(D[de]>1e8)return [[a+ate%W*K,b+Math.floor(ate/W)*K]];const o=[];for(let n=de;n!==-1;n=pai[n])o.push([a+n%W*K,b+Math.floor(n/W)*K])
 const reto=(p,q)=>{const n=Math.ceil(Math.hypot(q[0]-p[0],q[1]-p[1])/.12);for(let i=1;i<n;i++){const x=p[0]+(q[0]-p[0])*i/n,z=p[1]+(q[1]-p[1])*i/n;if(blocos.some(b=>x>b[0]-.2&&x<b[2]+.2&&z>b[1]-.2&&z<b[3]+.2))return false}return true}
 const s=[];let p=[x0,z0],i=0;while(i<o.length){let m=i;for(let k=o.length-1;k>i;k--)if(reto(p,o[k])){m=k;break}s.push(p=o[m]);i=m+1}return s
}
