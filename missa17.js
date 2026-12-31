// A Missa tradicional em três formas: preparação, ministros e cerimônias da Rezada, da Cantada e da Solene.
let vestments,missa17=null,prep17=0
const oficios17=[['Acólito da sineta','Acólito do missal'],['Turiferário','Ceroferário','Ceroferário','Cerimoniário'],['Turiferário','Ceroferário','Ceroferário','Cerimoniário','Tocheiro','Tocheiro']]
const feitio17=['Em voz baixa. Dois acólitos respondem ao padre.','O padre canta, com schola, incenso e velas.','A forma mais completa, com diácono e subdiácono.']
// A Solene pede dois padres convidados e muitos acólitos: fica para as festas e o primeiro domingo do mês.
const solene17=(d=s.day)=>!!feast(d)||isSunday15(d)&&date(d).getDate()<8
function proxima17(){for(let d=s.day;d<s.day+60;d++)if(solene17(d))return date(d).toLocaleDateString('pt-BR',{day:'numeric',month:'long'});return ''}

// Preparação do altar: cada forma da Missa pede os seus objetos.
const pecas17={
 velas2:['Duas velas','Na Missa rezada acendem-se duas velas.'],
 velas6:['Seis velas','São da Missa cantada e da solene.'],
 missal:['Missal','Fica pronto na estante, do lado da Epístola, antes de a Missa começar.'],
 sacras:['Sacras','Três quadros com orações que o padre lê no altar.'],
 velado:['Cálice velado','O padre traz o cálice com o véu da cor do dia.'],
 galheta:['Galhetas','Jarrinhas com o vinho e a água.'],
 sineta:['Sineta','Avisa os fiéis no Sanctus e na elevação.'],
 turibulo:['Turíbulo','Queima o incenso na Missa cantada e na solene.'],
 naveta:['Naveta','Guarda os grãos de incenso.'],
 tocha:['Tochas','Velas altas levadas pelos ceroferários.'],
 evangeliario:['Evangeliário','Livro de onde o diácono canta o Evangelho.'],
 dalmatica:['Dalmática e tunicela','Vestes do diácono e do subdiácono, só na Missa solene.'],
 umeral:['Véu umeral','Com ele o subdiácono segura a patena na Missa solene.'],
 ostensorio:['Ostensório','É da Bênção do Santíssimo, não da Missa.'],
 umbela:['Umbela','Cobre o Santíssimo nas procissões.'],
 mitra:['Mitra','Só o bispo usa.']}
const pede17=[
 ['velas2','missal','sacras','velado','galheta','sineta'],
 ['velas6','missal','sacras','velado','galheta','sineta','turibulo','naveta','tocha'],
 ['velas6','missal','sacras','velado','galheta','sineta','turibulo','naveta','tocha','evangeliario','dalmatica','umeral']]
const engana17=[['velas6','turibulo','dalmatica'],['velas2','umeral','ostensorio'],['velas2','ostensorio','umbela','mitra']]
function altar17(){
 let f=s.form||0
 if(s.ch.crew.length!==rite().servers)return crew15()
 let need=pede17[f],all=[...need,...engana17[f]].map((k,i)=>[k,daily7(1700+i*7+f*41+s.masses*3)]).sort((a,b)=>a[1]-b[1]).map(a=>a[0]),got=new Set(),bad=new Set(),cor=Elenco.roupa().cor
 prep17=0
 sheet15('v15-prep','Preparar a sacristia e o altar','<p class=lead15>Missa '+rite().title.toLowerCase()+'. Separe o material da celebração. O padre leva o cálice velado e o ajudante leva o missal na entrada.</p><div class=prep17>'+all.map(k=>'<button data-k="'+k+'"><canvas width=150 height=132></canvas><span>'+pecas17[k][0]+'</span></button>').join('')+'</div><p class=say17>'+icon('info')+'<span>'+feitio17[f]+'</span></p><div class=foot17><b></b><div></div></div>')
 let say=D.querySelector('.say17 span'),count=D.querySelector('.foot17 b'),foot=D.querySelector('.foot17 div')
 const end=(skip)=>{prep17=skip?0:clamp(1-bad.size/need.length,0,1);if(skip)return vestments();count.textContent=bad.size?'Altar pronto':'Altar pronto, sem erros';foot.innerHTML=btn(icon('shirt')+'Paramentar o padre',vestments,'gold');icons();sound15('good')}
 const show=()=>count.textContent=got.size+' de '+need.length
 for(let el of D.querySelectorAll('.prep17 button')){
 let k=el.dataset.k;Elenco.miniatura(el.firstChild,k,{cor,modelo:0})
 el.onclick=()=>{
 if(got.has(k)||got.size===need.length)return void(say.textContent=pecas17[k][1])
 say.textContent=pecas17[k][1]
 if(need.includes(k)){got.add(k);el.classList.add('ok');organ15(mode15[(got.size-1)%9],.35,.12);show();if(got.size===need.length)end()}
 else{bad.add(k);el.classList.remove('no');void el.offsetWidth;el.classList.add('no');sound15('bad')}
 }}
 show();foot.innerHTML=btn('Preparar sem jogar',()=>end(true),'ghost15')
}

// Partes da Missa, na ordem do Missal. Cada uma traz o que cada coluna representa e o que acontece no altar.
const colunas17=[['Sacerdote','Acólitos','Altar'],['Sacerdote','Acólitos','Schola'],['Sacerdote','Acólitos','Ministros']]
const falhas17=[['O padre hesitou','O acólito se atrasou','O padre errou o gesto'],['O padre desafinou','O acólito se atrasou','A schola desafinou'],['O padre hesitou','O acólito se atrasou','O diácono se perdeu']]
const partes17={
 pe:['Orações ao pé do altar','Introíbo ad altáre Dei'],kyrie:['Introito e Kyrie','Kýrie, eléison'],gloria:['Glória','Glória in excélsis Deo'],
 epistola:['Epístola e Gradual','Léctio Epístolæ'],evangelho:['Evangelho','Glória tibi, Dómine'],credo:['Credo','Credo in unum Deum'],
 ofertorio:['Ofertório','Súscipe, sancte Pater'],sanctus:['Prefácio e Sanctus','Sanctus, Sanctus, Sanctus'],
 pater:['Pater Noster','Pater noster, qui es in cælis'],agnus:['Agnus Dei','Agnus Dei, qui tollis peccáta mundi']}

function startMass(){
 if(cinema)return
 const R45=rito45,sem45=R45?.sem||semPartes45()
 D.classList.remove('ritual','wide');D.close();cinema=true;folk16.visible=false;combo8=prayer=bells15=0;fervor15=prep17*.12
 for(let m of root.children)if(m.userData.foliage||m.userData.waiting)m.visible=false
 gl.shadowMap.needsUpdate=true;dest=[];keys.clear();char.visible=false
 const film=document.createElement('section');film.className='film';document.body.append(film);document.body.classList.add('hudless')
 const pregao=yard()?null:lugarAmbao31()
 let altar45=null
 const form=s.form||0,cantada=form>0,solene=form===2,quintal=yard(),breve=R45?false:!solemn(),presentes=turnout()
 const z=quintal?-2.51:Math.min(line11()-.46,altar11().z+1.57),altarZ=z-1.57,piso=quintal?.21:.12,borda=quintal?-1.16:line11(),base=borda+.46
 const fundo=quintal?6:s.blocks?procession12():Math.min(6,half()[1]-.62),cancelo=!quintal&&taste().rail
 // Pé do altar: dentro do presbitério quando há espaço; senão, no primeiro degrau.
 const pe=borda-z>1.35?z+1.02:base,lado=pe===base?base+(cancelo?.56:-.12):pe,X=.98
 // Supedâneo: o estrado diante do altar, onde o padre celebra. Só existe quando sobra lugar no presbitério.
 const apertado=borda-z<.9&&!quintal,estrado=apertado&&cancelo?0:.34,e1=apertado?z+.24:z+.36,e2=apertado?borda-.02:Math.min(z+.68,borda-.05),larguraE=1.32
 const chao=(x,Z)=>{const sobe=alturaAmbao31(pregao,x,Z);let f=floor9(x,Z);if(sobe)return f+sobe;if(!estrado)return f;let k=clamp((larguraE+.08-Math.abs(x))/.16,0,1),a=clamp((e1+.06-Z)/.12,0,1),b=clamp((e2+.06-Z)/.12,0,1);return f+k*estrado*(.5*a+.5*b)}
 const token=++filmToken,suave=a=>{a=clamp(a,0,1);return a*a*(3-2*a)}

 // Povo nos bancos.
 // Quem canta não ocupa banco.
 const vozes=cantores30(),povo=[],leigos=ids26().filter(i=>!vozes.includes(i))
 const associacao=Vestes48.prepara(leigos)
 function fiel(x,Z,bx=x){if(povo.length>=leigos.length)return;let f=figure(0,leigos[povo.length]);f.g.position.set(x,0,Z);f.g.rotation.y=Math.PI;povo.push({f,bx,cad:casa20()&&!quintal,z:Z,s:1,k:0,S:1,K:0,t:0})}
 if(quintal&&altarSimples18()){
 // Retirar a mesa em repouso para não duplicar o livro e o cálice móveis.
 for(const m of root.children)if(m.userData.portatil21)m.visible=false
 start();furniture('altar');bake(0,altarZ).position.y=piso
 }
 if(!quintal){
 // Os bancos ficam; o que atrapalha a procissão e a Comunhão sai de cena.
 for(let g of objs){
 let a=g.userData.item,[w,d]=size(a),aisle=Math.abs(a.x)<w/2+(isBench15(a)?.405:.61),turn=Math.abs(a.x)<w/2+2.54&&Math.abs(a.z-line11()-.85)<(casa20()?1:1.23)+d/2||R45?.vao&&Math.abs(a.x)<w/2+1.3&&a.z>line11()&&a.z-d/2<line11()+R45.vao
 g.visible=a===pregao?.a||(rente31(a.type)&&s.blocks?!(a.r===0&&a.x<nave34()):rente31(a.type)||a.type!=='altar'&&a.type!=='coro'&&(['tapete','passadeira','medalhao18'].includes(a.type)||(!aisle&&!turn)))
 }
 start();furniture('altar');altar45=bake(0,z-1.57);altar45.position.y=piso
 for(let g of objs){
 let a=g.userData.item;if(!g.visible||!a.type.startsWith('banco')||a.r!==0)continue
 for(let dx of [-.89,-.286,.286,.89])if(povo.length<Math.min(12,presentes-s.ch.crew.length))fiel(a.x+dx,a.z-.11,a.x)
 }
 }else for(let row of [1.45,3.35,5.25])for(let j of [-.58,.58])for(let side of [-1,1])if(povo.length<Math.max(1,Math.min(12,presentes-s.ch.crew.length)))fiel(2.18*side+j,row-.11)
 const coro=coroMissa30(form,fundo)
 confessa47(povo,leigos)
 function posicao(como){povo.forEach((p,i)=>{p.t=.1+((i*7)%11)*.12;p.S=como==='sentados'?1:0;p.K=como==='joelhos'?1:0;if(p.volta)Object.assign(p.volta,{S:p.S,K:p.K})})}

 // Atores: cada um recebe um destino e uma postura; andar, virar e ajoelhar seguem sempre o mesmo compasso.
 const atores=[],extras45=[],depois45=[]
 const bandeira48=associacao?Insignias48.estandarte(associacao):null
 if(bandeira48){root.add(bandeira48);bandeira48.position.set(-2.08,0,altarZ+.12);bandeira48.rotation.y=.24}
 function ator(kind,id){
 let f=figure(kind,id),a={f,x:0,z:0,a:Math.PI,A:Math.PI,k:0,K:0,b:0,B:0,p:0,P:0,rota:[],passo:0,v:0,gen:0,erro:0,gesto:null,espera:0}
 atores.push(a);return a
 }
 const padre=ator(1),acol=s.ch.crew.map(i=>ator(2,i)),diac=solene?ator(5):null,sub=solene?ator(6):null
 const [turif,cero1,cero2,mestre]=cantada?acol:[],tochas=solene?acol.slice(4):[cero1,cero2].filter(Boolean),sineiro=cantada?mestre:acol[0],missalista=cantada?mestre:acol[1]
 const poe=(a,o)=>{if(a)Object.assign(a.f.opts,o)}
 const fica=(a,o={})=>{if(!a)return;if(o.a!=null)a.A=o.a;a.K=o.k??a.K;a.B=o.b??a.B;a.P=o.p??a.P}
 // Quem passa pela mesa da Comunhão usa a porta do meio.
 function vai(a,x,Z,o={}){
 if(!a)return
 a.S=0
 let y=a.rota.length?a.rota.at(-1):[a.x,a.z];a.rota=o.junto?a.rota:[];if(!o.junto)y=[a.x,a.z]
 if(cancelo&&(y[1]>borda+.2)!==(Z>borda+.2)&&(Math.abs(x)>.6||Math.abs(y[0])>.6)){let s=Math.sign(x||y[0])*.36,fora=[s,borda+.86],dentro=[s,borda-.22];a.rota.push(...(y[1]>borda+.2?[fora,dentro]:[dentro,fora]))}
 for(let q of o.por||[])a.rota.push(q)
 a.rota.push([x,Z]);if(R45?.meio)a.rota=desvia45(a,a.rota,R45.meio);a.K=o.k??0;a.B=o.b??0;a.P=o.p??0;a.A=o.a??a.A;a.ritmo=o.v||1.45;a.chega=o.chega;a.espera=o.espera||0
 }
 const genuflete=a=>{if(a&&!a.rota.length)a.gen=1.25}
 const gesto=(a,n,d=.8)=>{if(a&&!a.gesto)a.gesto={n,t:0,d}}
 const maos17={
 cruz:u=>u<.25?[[-6,64],[6,-30,20]]:u<.5?[[-6,64],[4,62,16]]:u<.75?[[-6,64],[-24,14,6]]:[[-6,64],[24,14,6]],
 // Abre os braços só até a largura dos ombros, com os cotovelos dobrados, e junta de novo as mãos.
 abre:u=>{let v=Math.sin(u*Math.PI)**1.5*24;return [[-7-v,60-v*.35],[7+v,60-v*.35]]},
 eleva:u=>{let v=Math.sin(u*Math.PI)*22;return [[-9,60-v],[9,60-v]]},
 // O acólito inclina a galheta ou a jarra e volta.
 derrama:u=>{let v=Math.sin(clamp(u*1.15,0,1)*Math.PI);return [[-5+3*v,66-7*v,24+9*v],[14-10*v,64-13*v,24+10*v]]},
 lava:u=>{let c=Math.sin(u*Math.PI*8)*3;return [[-4+c,74,26],[4-c,72,26]]},
 peito:u=>[[-6,66],[6+12*Math.abs(Math.sin(u*Math.PI*3)),44,8]],
 abencoa:u=>{let c=u<.5?[8,-14+u*90,30]:[-18+(u-.5)*84,12,30];return [[-8,66],c]},
 oferta:u=>[[-12,52-10*Math.sin(u*Math.PI)],[12,52-10*Math.sin(u*Math.PI)]],
 vira:u=>[[-7,63],[8+13*Math.sin(u*Math.PI),60-6*Math.sin(u*Math.PI),18]],
 incensa:u=>[[-10,54],[14+10*Math.sin(u*Math.PI*6),46+8*Math.cos(u*Math.PI*6),30]]
 }
 // O barrete sai e volta à cabeça com a mão direita. 0 é na cabeça, 1 diante do peito e 2 nas mãos do acólito.
 const o26=a=>a.f.opts
 function barreteAnda(a,dt){
 const o=o26(a),b=a.bt,q=o.tira??(o.barrete?0:2);o.barrete=false;o.tira=q+clamp(b.fim-q,-dt*1.45,dt*1.45)
 if(Math.abs(o.tira-b.fim)>1e-3)return
 a.bt=null;if(b.fim===0)Object.assign(o,{tira:null,barrete:true});if(b.fim===2){o.tira=null;if(b.com)o26(b.com).guarda=true}
 }
 const barrete=(fim,com)=>{if(fim<2&&o26(padre).tira==null&&!o26(padre).barrete)for(const a of atores)o26(a).guarda=false;padre.bt={fim,com}}
 function move(a,dt){
 let walk=0,o=a.f.opts,genu=0
 if(a.espera>0)a.espera-=dt
 if(a.rota.length&&a.k<.12&&a.gen<=0&&!(a.espera>0)){
 let left=0,q=[a.x,a.z];for(let r of a.rota){left+=Math.hypot(r[0]-q[0],r[1]-q[1]);q=r}
 a.v+=(Math.min(a.ritmo>1.7?1.2+a.ritmo*.3:a.ritmo,.3+left*1.9)-a.v)*Math.min(1,dt*3.6)
 let go=a.v*dt
 while(go>0&&a.rota.length){
 let [x,Z]=a.rota[0],dx=x-a.x,dz=Z-a.z,n=Math.hypot(dx,dz)
 if(n>.02&&left>.34)a.face=Math.atan2(dx,dz)
 if(n<=go){a.x=x;a.z=Z;go-=n;a.rota.shift();a.passo+=n}else{a.x+=dx/n*go;a.z+=dz/n*go;a.passo+=go;go=0}
 }
 walk=clamp(a.v/1.1,0,1)
 if(!a.rota.length){a.face=null;let c=a.chega;a.chega=null;c?.()}
 }else{a.v=0;if(!a.rota.length)a.face=null}
 let alvo=a.face??a.A,d=Math.atan2(Math.sin(alvo-a.a),Math.cos(alvo-a.a));a.a+=clamp(d*Math.min(1,dt*5.5),-dt*3.4,dt*3.4)
 if(a.gen>0){a.gen-=dt;genu=Math.sin(clamp(a.gen/1.25,0,1)*Math.PI)}
 let K=a.rota.length?0:a.K
 a.k+=clamp(K-a.k,-dt*1.35,dt*1.35);a.b+=(a.B-a.b)*Math.min(1,dt*4);a.p+=((a.rota.length?0:a.P)-a.p)*Math.min(1,dt*4);a.w=(a.w||0)+(walk-(a.w||0))*Math.min(1,dt*10)
 if(a.erro>0)a.erro=Math.max(0,a.erro-dt/1.15)
 let tropeco=Math.sin(a.erro*11)*a.erro
 o.tomba=.085*tropeco;o.cabeca=.2*tropeco;o.erro=a.erro>.22
 let mao=null
 if(a.gesto){a.gesto.t+=dt;let u=a.gesto.t/a.gesto.d;if(u>=1)a.gesto=null;else mao=maos17[a.gesto.n](u)}
 o.maos=o.objeto&&!['incensa','eleva','derrama'].includes(a.gesto?.n)?null:mao
 let reach=a.reach
 a.f.g.position.set(a.x,chao(a.x,a.z),a.z);a.f.g.rotation.y=a.a
 a.d=(a.d||0)+clamp((a.D||0)-(a.d||0),-dt*.6,dt*.6)
 if(a.d>0||a.f.g.rotation.x){const u=suave(a.d);a.f.g.rotation.order='YXZ';a.f.g.rotation.x=u*1.5;a.f.g.position.y+=.17*u}
 a.f.pose(suave(Math.max(a.k*(1-(a.d||0)),genu*.62,.75*Math.sin(Math.PI*(a.d||0)))),1,a.b+genu*.1+a.erro*.16+.05*Math.max(0,a.nod||0),a.passo*5.4,a.w,a.p)
 a.s=(a.s||0)+clamp((a.rota.length?0:a.S||0)-(a.s||0),-dt*2.2,dt*2.2);o.sit=suave(a.s);if(a.s>.5)o.pray=false
 if(a.nod>0)a.nod-=dt*2.4
 if(a.bt)barreteAnda(a,dt)
 if(reach)reach()
 }
 function salta(a){if(a.bt){o26(a).tira=a.bt.fim;barreteAnda(a,0)}if(a.rota.length){[a.x,a.z]=a.rota.at(-1);a.rota=[];let c=a.chega;a.chega=null;c?.()}a.face=null;a.a=a.A;a.k=a.K;a.b=a.B;a.p=a.P;a.gen=0;if(a.rota.length&&(a.pulos=(a.pulos||0)+1)<9)salta(a);a.pulos=0}

 // Objetos sobre o altar, hóstia, cálice e fumaça do incenso.
 // A mesa é medida no próprio altar: altura do tampo e lugar da beirada. Assim nada fica solto no ar, em altar nenhum.
 const [mesa,beira]=(()=>{
 const alvos=[],raio=new T.Raycaster(),q=new T.Vector3(),cai=new T.Vector3(0,-1,0);root.updateMatrixWorld(true);root.traverse(m=>{if(m.isMesh&&!m.userData.elencoPeca)alvos.push(m)})
 const topo=(x,Z)=>{raio.set(q.set(x,piso+2.6,Z),cai);const h=raio.intersectObjects(alvos,false).find(h=>h.point.y<piso+1.62);return h?h.point.y:0}
 for(let Z=altarZ+1.35;Z>altarZ-.1;Z-=.02){const y=Math.min(topo(-.05,Z-.06),topo(.05,Z-.06));if(y>piso+1.3)return [Math.min(y,topo(.03,Z-.1)||y)+.002,Z-.02]}
 return [piso+1.44,altarZ+.7]
 })(),peças=[],peças26=[]
 const malha=(geo,cor)=>{let m=new T.Mesh(geo,new T.MeshBasicMaterial({color:cor}));root.add(m);peças.push(m);return m}
 if(estrado){
 let f=floor9(0,z),cor=quintal||s.stage===0?[0x8a5b37,0x7a4e2e]:[0x7b4a2c,0x6a3d24]
 for(let [k,Z,y] of [[0,e1,estrado],[1,e2,estrado/2]]){let d=Z-altarZ,m=new T.Mesh(new T.BoxGeometry(larguraE*2+k*.0,y,d),new T.MeshLambertMaterial({color:cor[k]}));m.position.set(0,f+y/2-.004,altarZ+d/2);m.receiveShadow=true;root.add(m);peças.push(m)
 m=new T.Mesh(new T.BoxGeometry(larguraE*2+.05,.035,.05),new T.MeshLambertMaterial({color:0xb98a4c}));m.position.set(0,f+y-.012,Z);root.add(m);peças.push(m)}
 }
 const prata=pobre18()?'Prata':'',F3=Elenco.F3
 const hostia=new T.Mesh(F3.objeto('hostia',{}),F3.matPele);root.add(hostia);hostia.visible=false
 const calice=new T.Mesh(F3.objeto('calice'+prata,{}),F3.matPele);root.add(calice);calice.visible=false
 // Peças móveis da mesma oficina usada na mesa em repouso.
 start();local12(0,-.135,0,0,Oratorio21.velo)
 const veu=bake();veu.visible=false
 start();Oratorio21.livro()
 const missal=bake()
 const simples=altarSimples18(),mesaZ=altarZ+(simples?.262:.42),corpoZ=beira-.32,zc=Math.min(z-.06,beira+.29);let ladoMissal=1
 // Sedília: o banco dos ministros, do lado da Epístola, quando a igreja tem espaço.
 const largo17=quintal?0:half()[0],sedX=Math.min(largo17-.62,3.35),sedZ=z+(solene?.34:.2),temSedilia=sedX>2.2&&!casa20()
 if(temSedilia){
 const n=solene?3:1,c=n*.66;start()
 local12(sedX,chao(sedX,sedZ),sedZ,3,()=>{B(0,.24,0,c+.12,.48,.5,0x6a3d24,true);B(0,.5,.01,c,.06,.46,0x9c3336);B(0,.86,-.25,c+.12,.62,.07,0x7b4a2c,true);B(0,1.19,-.25,c+.2,.06,.11,0xb98a4c);for(const j of [-1,1])B(j*(c/2+.05),.62,-.02,.08,.3,.48,0x7b4a2c,true)})
 peças26.push(bake())
 }
 const naMesa=()=>{calice.visible=true;calice.position.set(0,mesa+.122,corpoZ+.02)},noCorporal=v=>{hostia.visible=v;hostia.position.set(0,mesa+.006,corpoZ+.15)}
 // Da mesa às mãos: elas chegam ao objeto parado, fecham os dedos e só então o levantam. Na volta, o contrário.
 const noMundo=(a,[x,y,Z])=>{const dx=x-a.x,dz=Z-a.z,c=Math.cos(a.a),n=Math.sin(a.a);return [dx*c-dz*n,y-chao(a.x,a.z),dx*n+dz*c]}
 const CHEGA=.42
 function leva(q,posse,alto,o={}){
 const repouso=noMundo(padre,q==='calice'?[0,mesa+.122,corpoZ+.02]:[0,mesa+.008,corpoZ+.15]),u=suave((posse-CHEGA)/(1-CHEGA)),pos=repouso.map((v,i)=>v+(alto[i]-v)*u),solta=posse<CHEGA
 ;(q==='calice'?calice:hostia).visible=solta;if(solta)q==='calice'?naMesa():noCorporal(true)
 poe(padre,{pobre:!!prata,apoia:false,segura:{[q]:pos,vazio:solta,vira:q==='hostia'?u:0,...(q==='calice'&&u<.55?{so:[-1]}:{}),...o}})
 return u
 }
 function livro(j){ladoMissal=j;missal.visible=!!j;pousaM=j?0:1;if(j)missal.position.set(j*.7,mesa-.02,mesaZ),missal.rotation.y=-j*.182}
 // O livro é pousado e o véu do cálice é erguido, dobrado e deixado ao lado: nada pula de lugar em cima do altar.
 let pousaM=1,dobra=-1
 const tiraVeu=()=>{if(veu.visible&&dobra<0)dobra=0}
 function mesaViva(dt){
 if(pousaM<1){pousaM=Math.min(1,pousaM+dt*1.7);const u=1-suave(pousaM);missal.position.y=mesa-.02+.2*u;missal.position.z=mesaZ+.34*u}
 if(dobra>=0&&dobra<1){dobra=Math.min(1,dobra+dt*.8);const u=suave(dobra),e=suave(clamp((dobra-.35)/.65,0,1)),y=1-.86*e;veu.scale.set(1-.3*e,y,1-.3*e);veu.position.set(.43*e,mesa+.135*y+.3*Math.sin(u*Math.PI),corpoZ+.02+.02*e)}
 }
 livro(0)
 {const pano=new T.Mesh(new T.BoxGeometry(.5,.003,.48),new T.MeshLambertMaterial({color:0xfbf8ef}));pano.position.set(0,mesa,corpoZ+.02);pano.receiveShadow=true;root.add(pano);peças.push(pano)
 for(const [w,d,x,Z] of [[.44,.006,0,.21],[.44,.006,0,-.17],[.006,.38,.22,.02],[.006,.38,-.22,.02]]){const f=new T.Mesh(new T.BoxGeometry(w,.0036,d),new T.MeshLambertMaterial({color:0xb23a35}));f.position.set(x,mesa+.0003,corpoZ+Z);root.add(f);peças.push(f)}}
 const nevoa=(()=>{let c=document.createElement('canvas');c.width=c.height=64;let g=c.getContext('2d'),f=g.createRadialGradient(32,32,2,32,32,31);f.addColorStop(0,'rgba(255,250,238,.75)');f.addColorStop(1,'rgba(255,250,238,0)');g.fillStyle=f;g.fillRect(0,0,64,64);return new T.CanvasTexture(c)})(),fumo=[]
 function incenso(x,y,Z){
 let p=fumo.find(p=>p.t>=p.d);if(!p){if(fumo.length>=34)return;p={m:new T.Sprite(new T.SpriteMaterial({map:nevoa,transparent:true,depthWrite:false,opacity:0}))};root.add(p.m);fumo.push(p)}
 Object.assign(p,{x,y,z:Z,t:0,d:2.2+Math.random()*1.4,u:Math.random()*6});p.m.visible=true
 }
 function fumaca(dt){
 for(let p of fumo){if(p.t>=p.d){p.m.visible=false;continue}p.t+=dt;let u=p.t/p.d;p.m.position.set(p.x+Math.sin(p.u+u*4)*.12*u,p.y+u*1.25,p.z+.05);p.m.scale.setScalar(.12+u*.5);p.m.material.opacity=.3*Math.sin(Math.min(1,u*1.15)*Math.PI)}
 for(let a of atores)if(a.f.opts.objeto==='turibulo'&&Math.random()<dt*(a.gesto?12:2.6)){let y=chao(a.x,a.z);incenso(a.x+Math.sin(a.a)*.24,y+.5*(1-.3*a.k),a.z+Math.cos(a.a)*.24)}
 }

 // Câmera única, que desliza entre os enquadramentos.
 const frente17=[...povo.map(p=>[p.f.g,p.bx]),...(quintal?[]:objs.filter(g=>g.visible&&g.userData.item.type.startsWith('banco')).map(g=>[g])),...(coro&&!coro.alto?coro.gente.map(p=>[p.f.g]):[])]
 const foco={w:10,x:0,y:1,z:z,s:-.71,u:.53,r:1},vista={...foco}
 const olha=(w,x,y,Z,s=-.72,u=.48,r=1)=>{Object.assign(foco,{w:Math.max(w*1.9,innerWidth<innerHeight*.8?11.8:14),x,y,z:Z,s,u,r});if(vista.r!==r){Object.assign(vista,foco);coro?.mostra(r<0)}}
 function camera(dt){
 let k=1-Math.exp(-dt*2.6);for(let i in foco)vista[i]+=(foco[i]-vista[i])*k
 let r=innerWidth/innerHeight,w=vista.w*Math.min(1,r*1.55)*(innerHeight<520?1.34:1),h=w/r,{x,y,z:Z,s:lx,u:ly}=vista
 // Com o missal na parte de baixo, a cena sobe para o altar continuar à vista.
 let mis=document.querySelector('.missal26')?.style,med=n=>parseFloat(mis?.getPropertyValue(n))||0;vista.d=(vista.d||0)+((med('--alto')?.4*med('--alto')/innerHeight:r<.75&&!quintal?-.07:0)-(vista.d||0))*k
 // Com a folha à direita, a cena desliza para a esquerda.
 vista.e=(vista.e||0)+(.5*med('--largo')/innerWidth-(vista.e||0))*k
 Object.assign(cam,{left:-w/2+vista.e*w,right:w/2+vista.e*w,top:h/2-vista.d*h,bottom:-h/2-vista.d*h})
 cam.position.set(x+lx*60,y+ly*60,Z+60*foco.r);vista.r=foco.r;let H=Math.hypot(lx,ly,1),corte=quintal?Math.max(4.6,w*.62,foco.r>0?(h/2/Math.min(1,cam.zoom)+vista.d*h)*H/ly+1.5:0):Math.max(9.5,w*.85,foco.r>0?(h/2/Math.min(1,cam.zoom)+vista.d*h)*H/ly+1.5:0);cam.near=60*H-corte;
 // Quem passaria do corte da câmera sai inteiro de cena, em vez de aparecer pela metade.
 for(let [g,bx] of frente17){let p=g.position,d=(((bx??p.x)-x)*lx+(.9-y)*ly+(p.z-Z)*foco.r)/H;g.visible=!g.userData.naFila26&&d<corte-1.25}
 cam.lookAt(x,y,Z);cam.updateProjectionMatrix();cam.updateMatrixWorld()
 }
 let antes=performance.now(),cena=null,tempo=0,alterna37=false
 function quadro(t){
 if(token!==filmToken)return
 if(pausa45){antes=t;return requestAnimationFrame(quadro)}
 // No celular, durante o missal, a igreja é desenhada um quadro sim e outro não: as notas ficam lisas.
 if(toque31&&(alterna37=!alterna37)&&document.querySelector('.missal26'))return requestAnimationFrame(quadro)
 let passou=Math.min(.6,(t-antes)/1000)*CALMA43;antes=t
 // Computador lento: o tempo é dividido em passos curtos para ninguém pular de lugar.
 for(let left=passou;left>0;left-=.05){
 let dt=Math.min(.05,left);tempo+=dt
 if(cena){cena.t=Math.min(cena.d,cena.t+dt);cues(cena);cena.cada?.(cena.t,dt)}
 for(let a of atores)move(a,dt)
 fumaca(dt);mesaViva(dt)
 for(let p of povo){if(p.t>0){p.t-=dt;continue}p.s+=clamp(p.S-p.s,-dt*1.3,dt*1.3);p.k+=clamp(p.K-p.k,-dt*1.2,dt*1.2)}
 }
 if(R45)for(const f of extras45)f(tempo,passou)
 for(let p of povo){p.f.pose(p.k,.55,.1+p.k*.08,0,0);p.f.opts.sit=suave(p.s);p.f.g.position.z=p.cad?p.z-.5+.56*suave(p.s)-.06*suave(p.k):p.z-.3*suave(p.k)}
 if(R45)for(const f of depois45)f(tempo,passou)
 coro?.quadro(tempo);camera(passou);flicker15(t*.001);gl.render(scene,cam)
 let fim=cena;if(fim&&fim.t>=fim.d&&fim.depois){cena=null;fim.depois()}
 requestAnimationFrame(quadro)
 }
 const cues=c=>{while(c.lista.length&&c.lista[0][0]<=c.t)c.lista.shift()[1]()}
 function toca(d,lista,depois,o={}){
 cena={t:0,d,lista:[...lista],depois,cada:o.cada}
 film.querySelector('.skip15')?.remove()
 if(o.avanca){let b=document.createElement('button');b.className='skip15';b.innerHTML='Avançar '+icon('fast-forward');b.onclick=()=>{let c=cena;b.remove();if(!c)return;for(let q of c.lista.splice(0))q[1]();atores.forEach(salta);c.t=c.d;c.cada?.(c.d,0)};film.append(b);icons()}
 }
 const titulo=(a,b='')=>{coro?.titulo(a);const sino=film.querySelector('.bell15');film.innerHTML='<div class="navy ribbon">'+a+(b?'<small>'+b+'</small>':'')+'</div>';if(sino)film.append(sino)}

 const Xt=solene?2.95:2.12
 // Lugares de cada ministro ao pé do altar.
 function postos(k=1){
 if(!cantada){vai(acol[0],1.22,lado,{k,a:Math.PI});vai(acol[1],-1.22,lado,{k,a:Math.PI});return}
 vai(turif,Xt,lado+.12,{a:Math.PI-.5});vai(cero1,1.3,lado,{k,a:Math.PI});vai(cero2,-1.3,lado,{k,a:Math.PI});vai(mestre,1.92,z+.16,{a:-Math.PI/2-.5})
 tochas.forEach((a,i)=>solene&&vai(a,i?-2.12:2.12,lado,{k,a:Math.PI}))
 }
 // Diácono e subdiácono ficam em fila atrás do celebrante ou aos seus lados.
 function fila(o={}){vai(diac,.16,z+.6,{a:Math.PI,...o});vai(sub,o.umeral?0:-.1,Math.max(pe,z+1.18),{a:Math.PI,...o})}
 function lados(o={}){vai(diac,.72,z+.08,{a:Math.PI,...o});vai(sub,-.72,z+.08,{a:Math.PI,...o})}
 function levaTuribulo(volta){
 // O turiferário entrega o turíbulo ao padre e depois o recebe de volta.
 if(!volta){vai(turif,X+.5,z+.34,{a:-Math.PI/2,chega:()=>{poe(turif,{objeto:'naveta'});poe(padre,{objeto:'turibulo'})}})}
 else{poe(padre,{objeto:null});poe(turif,{objeto:'turibulo'});vai(turif,Xt,lado+.12,{a:Math.PI-.5})}
 }
 // Troca do missal: da Epístola para o Evangelho e de volta, com genuflexão no meio.
 let troca=0
 function fechaTroca(){if(!troca)return;const q=solene?sub:missalista;q.chega=null;poe(q,{objeto:null});livro(troca);troca=0;if(!cantada)vai(q,-1.22,lado,{k:1,a:Math.PI});else if(solene)vai(q,-.72,z+.5,{a:Math.PI});else postos()}
 function trocaMissal(j){
 let quem=solene?sub:missalista;troca=j
 vai(quem,-j*(X+.55),z+.3,{a:Math.PI,v:2.3,chega:()=>{
 livro(0);poe(quem,{objeto:'missal'})
 vai(quem,0,z+.78,{a:Math.PI,v:2.3,chega:()=>{genuflete(quem);vai(quem,j*(X+.55),z+.3,{a:Math.PI,v:2.3,chega:()=>{poe(quem,{objeto:null});livro(j);troca=0;if(!cantada)vai(quem,-1.22,lado,{k:1,a:Math.PI});else if(solene)vai(sub,-.72,z+.5,{a:Math.PI});else vai(mestre,j*(X+.72),z+.24,{a:-j*Math.PI/2-j*.5})}})}})
 }})
 }
 // Oferenda da hóstia e do cálice: com as duas mãos, à altura do peito, e de volta ao corporal.
 function oferece(q,d){
 let t0=null
 const fim=padre.larga=()=>{padre.larga=null;padre.reach=null;poe(padre,{segura:null});if(q==='oblata')noCorporal(true);else naMesa()}
 padre.reach=()=>{
 if(padre.rota.length)return
 t0??=tempo;const u=(tempo-t0)/d;if(u>=1)return fim()
 // Sobe, fica um instante diante do peito e desce.
 const v=suave(u/.42)-suave((u-.6)/.4);leva(q==='oblata'?'hostia':q,v,[0,1.46,.4]);padre.B=.2-.16*v
 }
 }
 const poePadre=(x,o={})=>vai(padre,x,o.a===0?z:zc,{a:Math.PI,...o})
 const atos={
 pe:()=>[[0,()=>{olha(8.8,0,0.72,pe-.1);posicao('joelhos');vai(padre,0,pe,{a:Math.PI,b:.12});vai(diac,.72,pe,{a:Math.PI,b:.1});vai(sub,-.72,pe,{a:Math.PI,b:.1});postos()}],[.18,()=>gesto(padre,'cruz',1.3)],[.42,()=>{fica(padre,{b:.62});gesto(padre,'peito',1.6);fica(diac,{b:.3});fica(sub,{b:.3})}],[.78,()=>{fica(padre,{b:.1});fica(diac,{b:.1});fica(sub,{b:.1})}]],
 kyrie:()=>[[0,()=>{olha(8.6,.1,0.62,z+.2);if(cantada)poePadre(0,{b:.5});fila()}],...(cantada?[[.1,()=>{fica(padre,{b:.1});levaTuribulo(false)}],[.34,()=>poePadre(-X*.9,{v:1.2})],[.38,()=>gesto(padre,'incensa',2.4)],[.62,()=>poePadre(X*.9,{v:1.5})],[.84,()=>levaTuribulo(true)]]:[[.04,()=>gesto(padre,'cruz',1.2)],[.34,()=>poePadre(0,{p:.18})]])],
 gloria:()=>[[0,()=>{olha(8.2,0,0.67,z+.2);posicao('pe');poePadre(0);lados()}],[.2,()=>gesto(padre,'abre',1.3)],[.45,()=>{fica(padre,{p:.12,b:.16})}],[.6,()=>{for(let a of [padre,diac,sub])fica(a,{b:.4})}],[.8,()=>{for(let a of [padre,diac,sub])fica(a,{b:.05});gesto(padre,'cruz',1)}]],
 epistola:()=>[[0,()=>{olha(8.2,.35,0.62,z+.25);posicao('sentados');poePadre(X,{p:.12});if(solene){poe(sub,{objeto:'aberto',canta:true});vai(sub,X+.35,lado,{a:Math.PI});vai(diac,X+.72,z+.42,{a:-Math.PI/2-.6})}}],[.22,()=>fica(padre,{b:.12})],[.36,()=>{if(solene)poe(sub,{objeto:null,canta:false})}]],
 evangelho:()=>[[0,()=>{
 posicao('pe');olha(solene?8.4:8,-.45,0.67,z+.35)
 if(solene){poePadre(X,{a:-Math.PI/2-.35});poe(diac,{objeto:'evangeliario'});vai(diac,-.35,lado,{a:-Math.PI/2,chega:()=>{poe(diac,{objeto:null,canta:true})}});vai(sub,-1.5,lado,{a:Math.PI/2,chega:()=>poe(sub,{objeto:'aberto'})});poe(cero1,{objeto:'tocha'});poe(cero2,{objeto:'tocha'});vai(cero1,-1.75,lado-.55,{a:Math.PI/2});vai(cero2,-1.75,lado+.55,{a:Math.PI/2});vai(turif,.42,lado+.42,{a:-Math.PI/2})}
 else{poePadre(-X,{a:Math.PI+.42});if(cantada){vai(cero1,-.2,z+.62,{a:Math.PI+.4});vai(cero2,-1.95,z+.62,{a:Math.PI-.4});vai(turif,-1.05,z+1.02,{a:Math.PI})}else fica(acol[0],{k:0})}
 }],[.3,()=>gesto(solene?diac:padre,'cruz',1.4)],[.36,()=>{for(let a of acol)if(!a.f.opts.objeto&&!a.rota.length)gesto(a,'cruz',1.4)}],[.55,()=>{if(cantada)gesto(solene?diac:padre,'incensa',1.2);fica(padre,{p:.1})}],[.84,()=>{if(solene){poe(diac,{canta:false});poe(sub,{objeto:null})}else fica(padre,{b:.6})}]],
 credo:()=>[[0,()=>{olha(8.4,0,0.67,z+.2);posicao('pe');for(let a of [cero1,cero2])poe(a,{objeto:null});poePadre(0);lados();postos(0)}],[.16,()=>gesto(padre,'abre',1.2)],[.46,()=>{for(let a of atores)if(a!==turif)genuflete(a);posicao('joelhos')}],[.66,()=>posicao('pe')],[.84,()=>gesto(padre,'cruz',1.1)]],
 ofertorio:()=>[[0,()=>{
 olha(7.8,.35,0.67,z+.2);posicao('sentados');poePadre(0);tiraVeu();naMesa()
 if(solene){vai(diac,.72,z+.08,{a:Math.PI});vai(sub,X+.9,z+.3,{a:Math.PI,chega:()=>{poe(sub,{veu:true,objeto:'velado'})}})}else postos()
 }],[.16,()=>oferece('oblata',2.1)],[.8,()=>{if(solene){poe(sub,{objeto:'patena'});vai(sub,0,Math.max(pe,z+1.18),{a:Math.PI})}}]],
 sanctus:()=>[[0,()=>{olha(8.2,0,0.67,z+.2);posicao('pe');poePadre(0,{p:.2});if(solene){vai(diac,.16,z+.6,{a:Math.PI})}postos(0);tochas.forEach(a=>poe(a,{objeto:'tocha'}))}],[.5,()=>{fica(padre,{p:0,b:.5});for(let a of [diac,...acol])fica(a,{b:.3});for(let i of [0,.22,.44])ring15(1320,.11,i);gesto(sineiro,'oferta',.9)}],[.66,()=>{posicao('joelhos');for(let a of acol)fica(a,{b:.08,k:a===turif?0:1});fica(diac,{b:.1})}],[.84,()=>{fica(padre,{b:.2});gesto(padre,'cruz',1)}]],
 pater:()=>[[0,()=>{olha(8.2,0,0.67,z+.2);posicao(cantada?'pe':'joelhos');poePadre(0,{p:.26});if(solene)fila({umeral:true})}],[.55,()=>{if(solene){poe(sub,{objeto:null,veu:false});vai(sub,.72,z+.08,{a:Math.PI})}}],[.75,()=>{fica(padre,{p:.05});gesto(padre,'cruz',1)}]],
 agnus:()=>[[0,()=>{posicao('joelhos');poePadre(0,{b:.42});gesto(padre,'peito',2.2);if(solene)lados({b:.3})}],...(solene?[[.52,()=>{vai(diac,.62,z+.04,{a:-Math.PI/2});fica(padre,{a:Math.PI/2,b:.12});gesto(padre,'oferta',1.4);gesto(diac,'oferta',1.4)}],[.76,()=>{fica(padre,{a:Math.PI});vai(diac,.72,z+.5,{a:Math.PI+1});vai(sub,-.1,z+.7,{a:Math.PI/2});gesto(diac,'oferta',1.2)}]]:[]),[.88,()=>fica(padre,{b:.34})]]
 }

 // As partes cantadas próprias das cerimônias do ano.
 const atos45=k=>k==='exsultet'?[[0,()=>poe(diac||padre,{canta:true})],[.3,()=>olha(6.2,-.7,1.2,borda-.1,-.6,.4)],[.65,()=>olha(9,0,.9,borda+1.2,-.7,.5)],[.95,()=>poe(diac||padre,{canta:false})]]
 :k==='paixao'?[[0,()=>{olha(8,.6,.85,borda+.2,-.7,.46);if(diac)vai(diac,X,z+.5,{a:-Math.PI/2});poe(diac||padre,{canta:true})}],[.45,()=>olha(9.6,0,.7,borda+1.4,-.75,.5)],[.94,()=>poe(diac||padre,{canta:false})]]
 :k==='ladainha'||k==='antifona'?[[0,()=>olha(9,0,.6,borda+1.4,-.75,.56)],[.5,()=>olha(7,0,.5,borda+.8,-.9,.6)]]
 :k==='pange'?[[0,()=>olha(8.4,-.3,.7,borda+1,-.72,.5)],[.3,()=>{for(let i=0;i<4;i++)incenso(padre.x+.2*i-.3,1.2,padre.z+.9)}],[.7,()=>{for(let i=0;i<4;i++)incenso(padre.x+.2*i-.3,1.2,padre.z+.9)}]]
 :k==='laudate'?[[0,()=>{olha(8.6,0,.8,z+.3);poePadre(0,{p:.2});posicao('pe')}],[.6,()=>{if(cantada)gesto(padre,'incensa',2)}]]
 :[[0,()=>olha(9.4,0,.7,borda+1.4,-.72,.5)],[.5,()=>olha(10.6,0,.9,borda+1.8,-.66,.48)]]

 // O jogo comanda a cena: acerto vira gesto; erro faz o padre se atrapalhar.
 const liturgia={score:0,n:0,form,cols:colunas17[form],falhas:falhas17[form]}
 liturgia.parte=(k,dur)=>{
 R45?.parte?.(k,C45)
 coro?.titulo({epistola:'Epístola',evangelho:'Evangelho',pe:'Ao pé'}[k]||k)
 fechaTroca();padre.larga?.();let lista=(R45?.atos?.[k]?R45.atos[k]():atos[k]?atos[k]():atos45(k)).map(([u,f])=>[u*dur*CALMA43,f]);cena={t:0,d:1e9,lista}
 }
 liturgia.acerta=(l,ouro)=>{
 if(l===0){if(ouro&&!padre.rota.length&&!padre.f.opts.segura)gesto(padre,'abre',1.7);padre.nod=1}
 if(l===1)for(let a of acol)if(!a.rota.length)a.nod=2
 if(l===2){if(!cantada)padre.nod=1;else if(solene)for(let a of [diac,sub]){if(!a.rota.length){a.nod=2;gesto(a,'oferta',.6)}}if(cantada){let y=floor9(turif.x,turif.z);for(let i=0;i<3;i++)incenso(turif.x,y+.7+i*.1,turif.z);turif.nod=1}}
 }
 liturgia.erra=l=>{
 padre.erro=1;padre.gesto=null
 let outros=l===1?[acol[Math.floor(Math.random()*acol.length)]]:l===2&&solene?[diac]:l===2&&cantada?[turif]:[]
 for(let a of outros){a.erro=1;a.gesto=null}
 let [a,b]=[X,.6];missal.rotation.z=.16;setTimeout(()=>missal.rotation.z=0,420)
 }
 missa17={atores,padre,acol,diac,sub,povo,liturgia,erra:liturgia.erra,get cena(){return cena}}
 /* Entre uma frase e outra o missal se recolhe, a fita diz a parte que vem e os acólitos fazem o seu serviço:
 mudam o missal de lado, trazem as galhetas e lavam as mãos do padre. Um toque em Avançar passa adiante. */
 const credX=X+.98,credZ=z+.62,serve=()=>solene?[acol[3]||cero1,cero2]:cantada?[cero1,cero2]:acol
 // Vão à credência, voltam com as galhetas e ficam no canto da Epístola.
 function buscaGalhetas(){
 const [v,a]=serve()
 vai(v,credX,credZ,{a:Math.PI/2,v:2.1,chega:()=>{poe(v,{objeto:'galheta'});vai(v,X+.42,z+.12,{a:-Math.PI/2,v:1.7})}})
 vai(a,credX-.1,credZ+.5,{a:Math.PI/2,v:2.1,chega:()=>{poe(a,{objeto:'galheta'});vai(a,X+.86,z+.5,{a:-Math.PI/2-.35,v:1.7})}})
 }
 function voltaGalhetas(){for(const a of serve())vai(a,credX,credZ+(a===serve()[1]?.5:0),{a:Math.PI/2,v:2.1,chega:()=>{poe(a,{objeto:null});if(!cantada)vai(a,a===acol[0]?1.22:-1.22,lado,{k:1,a:Math.PI,v:2});else postos()}})}
 // O padre leva o cálice até o canto da Epístola e o traz de volta.
 function calicePadre(v){if(v)calice.visible=false;else naMesa();poe(padre,{pobre:!!prata,segura:v?{calice:[0,1.2,.34]}:null})}
 const PASSA={
 kyrie:()=>['Introito','O padre sobe ao altar e lê do lado da Epístola',cantada?1.8:3.2,[[0,()=>{olha(7.4,.2,.75,z+.2);if(!cantada)poePadre(X,{v:1.3})}]]],
 gloria:()=>['Glória','O padre volta ao meio do altar',1.9,[[0,()=>{posicao('pe');poePadre(0)}]]],
 epistola:()=>['Epístola','Os fiéis se sentam para escutar',2.5,[[0,()=>{olha(7.6,.4,.7,z+.3);posicao('sentados');poePadre(X,{p:.1})}]]],
 evangelho:()=>['O missal muda de lado',solene?'O subdiácono leva o livro para o lado do Evangelho':'O acólito leva o livro para o lado do Evangelho',6.4,[[0,()=>{olha(6.1,0,.85,z+.35);fica(padre,{p:0});trocaMissal(-1)}],[.7,()=>poePadre(0,{b:.55,v:1.2})],[4.6,()=>{posicao('pe');poePadre(-X,{a:Math.PI+.42})}]]],
 credo:()=>['Credo','Todos ficam de pé',1.9,[[0,()=>{posicao('pe');poePadre(0)}]]],
 ofertorio:()=>['Ofertório','O padre descobre o cálice',2.8,[[0,()=>{olha(6.4,.1,.95,z+.1);posicao('sentados');poePadre(0)}],[1,()=>{tiraVeu();naMesa();gesto(padre,'oferta',1.2)}]]],
 sanctus:()=>['Vinho e água','Os acólitos trazem as galhetas ao canto da Epístola',cantada?14.4:12.4,[
 [0,()=>{olha(5.9,.75,.9,z+.25);buscaGalhetas()}],[.9,()=>calicePadre(true)],[1.2,()=>poePadre(X*.62,{a:Math.PI/2,v:1.2})],
 [3.7,()=>gesto(serve()[0],'derrama',1.2)],[4.9,()=>gesto(serve()[1],'derrama',1)],[5.7,()=>poePadre(0,{v:1.3})],[5.9,()=>{const [v,a]=serve();vai(v,credX,credZ,{a:Math.PI/2,v:2.1,chega:()=>{poe(v,{objeto:null});vai(v,X+.42,z+.2,{a:-Math.PI/2,v:1.8})}});vai(a,credX-.1,credZ+.5,{a:Math.PI/2,v:2.1,chega:()=>{poe(a,{objeto:'lavabo'});vai(a,X+.72,z+.52,{a:-Math.PI/2-.5,v:1.8})}})}],
 [6.9,()=>{calicePadre(false);oferece('calice',1.7)}],...(cantada?[[8.4,()=>{gesto(padre,'incensa',1.6);for(let i=0;i<5;i++)incenso(-.3+i*.15,1.3,z-.2)}]]:[]),
 [cantada?10.4:8.8,()=>{titulo('Lavabo','Lavábo inter innocéntes manus meas');poePadre(X*.62,{a:Math.PI/2,v:1.5})}],[cantada?11.6:10,()=>{gesto(padre,'lava',1.9);gesto(serve()[1],'derrama',1.8);tone15(900,.5,'sine',.03);tone15(1200,.4,'sine',.02,.3)}],[cantada?13.4:11.6,()=>{voltaGalhetas();poePadre(0,{v:1.5})}]]],
 pater:()=>['Pater Noster','O padre abre as mãos e reza a oração do Senhor',1.9,[[0,()=>poePadre(0,{p:.2})]]],
 agnus:()=>['Agnus Dei','O padre bate três vezes no peito',1.9,[[0,()=>poePadre(0,{b:.3})]]]}
 const entre=(k,fn)=>{
 if(!PASSA[k]||R45?.atos?.[k])return fn()
 fechaTroca();padre.larga?.();const [a,b,d,l]=PASSA[k]();titulo(a,b);const alto=innerWidth<innerHeight*.8;toca(d,l,()=>{fechaTroca();calice.visible||poe(padre,{segura:null});if(k==='sanctus'){naMesa();poe(padre,{segura:null});for(const q of serve())poe(q,{objeto:null})}fn()},{avanca:d>2.2,cada:()=>{foco.w=alto?6.9:9.6}})
 }
 const bloco=(lista,first,next)=>{
 lista=lista.filter(k=>!sem45.has(k))
 const passa=i=>{
 if(i>=lista.length)return next()
 const vai1=()=>{film.innerHTML='';recitation(()=>{cena=null;passa(i+1)},()=>{},null,Object.assign(liturgia,{lista:[lista[i]],first:first&&!i}))}
 if(!i&&first){liturgia.combo=liturgia.fervor=0;return vai1()}entre(lista[i],vai1)
 };passa(0)
 }
 // Abluções: vinho e água nos dedos do padre, e o missal volta para o lado da Epístola.
 function ablucoes(next){
 titulo('Abluções','Os acólitos servem o vinho e a água e devolvem o missal');olha(6,.5,.9,z+.3);posicao('joelhos');naMesa();poePadre(X*.45,{a:Math.PI/2-.35,v:1.4})
 const [v,a]=serve(),leva=solene?sub:missalista
 vai(v,credX,credZ,{a:Math.PI/2,v:2.2,chega:()=>{poe(v,{objeto:'galheta'});vai(v,X+.3,z+.14,{a:-Math.PI/2,v:1.8})}})
 toca(cantada?9:8.6,[[3.1,()=>{gesto(v,'derrama',1.3);gesto(padre,'oferta',1.3)}],[1.2,()=>{if(leva!==v)trocaMissal(1)}],[4.8,()=>{poePadre(0,{b:.2});vai(v,credX,credZ,{a:Math.PI/2,v:2.1,chega:()=>{poe(v,{objeto:null});if(!cantada)vai(v,1.22,lado,{k:1,a:Math.PI,v:2});else postos()}})}],[6.6,()=>{poePadre(X,{p:.16});titulo('Oração final','O padre lê no missal, de novo do lado da Epístola')}]].sort((p,q)=>p[0]-q[0]),()=>{fechaTroca();poe(v,{objeto:null});next()},{avanca:true,cada:()=>{foco.w=innerWidth<innerHeight*.8?6.9:9.6}})
 }

 // Procissão de entrada, na ordem de cada forma.
 const cortejo=!cantada?[[acol[0],-.34],[acol[1],.34],[padre,0]]:solene?[[turif,0],[cero1,-.36],[cero2,.36],[tochas[0],-.36],[tochas[1],.36],[mestre,0],[sub,0],[diac,0],[padre,0]]:[[turif,0],[cero1,-.36],[cero2,.36],[mestre,0],[padre,0]]
 function arruma(ordem,zs,passo){let Z=zs,last=null;return ordem.map(([a,x])=>{if(last!=null&&!(x>0&&last<0))Z+=passo;last=x;return [a,x,Z]})}
 if(cantada){poe(turif,{objeto:'turibulo'});for(let a of [cero1,cero2,...tochas])poe(a,{objeto:'tocha'})}
 poe(padre,{objeto:'velado'})
 // O missal já está aberto na estante, do lado da Epístola: quem ajuda entra de mãos postas, à frente do padre.
 livro(1)
 for(const g of objs)if(g.userData.sacristia26)g.userData.sacristia26.visible=false
 const forma45=()=>{
 let filas=arruma(cortejo,0,.82),fim=filas.at(-1)[2],topo=Math.max(base+1.2,fundo-fim)
 for(let [a,x,Z] of filas){a.x=x;a.z=topo+Z;a.a=a.A=Math.PI;a.rota=[]}
 };forma45()
 posicao('pe');for(let p of povo){p.s=0;p.t=0}
 Object.assign(vista,{w:11.6,x:0,y:1,z:Math.min(fundo-1,base+3.4),s:-.71,u:.53});olha(8.8,0,.9,base+.4,-.71,.53)
 poe(padre,{barrete:true})
 // Enquanto não é usado, o barrete repousa na sedília.
 const solto=temSedilia?new T.Mesh(Elenco.barrete(),F3.matPele):null;if(solto){solto.visible=false;solto.scale.setScalar(1.09);solto.position.set(sedX,chao(sedX,sedZ)+.49,sedZ);root.add(solto);peças26.push(solto)}
 const noBanco=v=>{if(solto)solto.visible=v}
 titulo('Procissão de entrada','Missa '+rite().title.toLowerCase())
 const chega0=solene?7.4:cantada?6.4:4.9,atraso=cantada?.9:0,entrada=chega0+7.4+atraso,guarda=cantada?mestre:acol[0],guardaFim=cantada?cero1:acol[0]
 const recebe=()=>vai(guarda,.74,pe+.02,{a:-Math.PI/2-.25,v:cantada?2.3:1.7})
 const chegaAltar=()=>{
 poe(padre,{objeto:null});poe(missalista,{objeto:null});if(!ladoMissal)livro(1)
 veu.visible=true;veu.scale.set(1,1,1);dobra=-1;veu.position.set(0,mesa+.135,corpoZ+.02)
 if(cantada)for(let a of [cero1,cero2,...tochas])poe(a,{objeto:null})
 }
 const veCoro=w=>coro.alto?olha(w+1,coro.x,coro.y+1.1,coro.z,.5,.3,-1):olha(w,coro.x,1,coro.z,-.62,.42)
 const comeca=()=>{
 if(!breve&&cantada&&temSedilia&&!sem45.has('gloria'))bloco(['pe','kyrie','gloria'],true,()=>assento(()=>bloco(['epistola','evangelho'],false,depoisEvangelho)))
 else bloco(breve?['pe','kyrie','epistola','evangelho']:['pe','kyrie','gloria','epistola','evangelho'],true,depoisEvangelho)
 }
 // Nos dias em que já houve bênção e procissão, ninguém entra de novo: o padre troca a capa pela casula e a Missa começa ao pé do altar.
 const semEntrada=()=>{
 posicao('pe');poe(padre,{objeto:null,barrete:false,tira:null});padre.bt=null
 if(cantada)poe(turif,{objeto:'turibulo'})
 const lug=[[padre,0,pe],[diac,.72,pe],[sub,-.72,pe],[turif,Xt,lado+.12],[mestre,1.92,z+.16],[cantada?cero1:acol[0],1.24,lado],[cantada?cero2:acol[1],-1.24,lado]]
 for(const [a,x,Z] of lug)if(a){a.x=x;a.z=Z;a.rota=[];a.chega=null;a.a=a.A=Math.PI;a.K=a.k=a.B=a.b=0}
 chegaAltar();postos(0);Object.assign(vista,{w:12,x:0,y:1,z:pe+.4,s:-.71,u:.53});titulo('Começa a Santa Missa',R45?.k==='ramos'?'O padre troca a capa pela casula, já dentro da igreja':'O padre já está ao pé do altar');olha(6.8,0,.85,pe-.1,-.8,.45)
 toca(3.2,[[1.3,()=>{for(const a of [padre,diac,sub])genuflete(a)}]],comeca,{avanca:true})
 }
 const entra=()=>toca(entrada,[[.1,()=>{
 for(let [a] of cortejo)a.ritmo=1.2
 postos(0);let e=0;for(let a of [...acol,sub,diac])if(a)a.ritmo=1.35
 vai(sub,-.72,Math.max(pe,z+1),{a:Math.PI,v:1.3});vai(diac,.72,Math.max(pe,z+1),{a:Math.PI,v:1.3});vai(padre,0,pe,{a:Math.PI,v:1.2})
 }],[chega0-.5,()=>{titulo('Ao pé do altar','O padre descobre a cabeça e entrega o barrete');olha(6.4,.1,.85,pe-.1,-.95,.4);barrete(1);if(!cantada)recebe()}],[cantada?chega0-.4:chega0+2.9,()=>cantada?recebe():0],[chega0+.6,()=>{for(let a of atores)if(a!==turif&&a!==guarda&&a!==missalista&&!a.rota.length)genuflete(a)}],[chega0+2+atraso,()=>barrete(2,guarda)],[chega0+3.1+atraso,()=>{olha(8.8,0,.5,pe-.1);vai(guarda,temSedilia?sedX-.62:cantada?1.92:1.6,temSedilia?sedZ:z+.4,{a:Math.PI/2,v:1.8,chega:()=>{poe(guarda,{guarda:false});if(temSedilia)noBanco(true);postos(0)}})}],
 [chega0+3+atraso,()=>poePadre(0,{v:1.3,b:.1})],[chega0+4.7+atraso,()=>{chegaAltar();fica(padre,{b:.4})}],[chega0+5.6+atraso,()=>vai(padre,0,pe,{a:Math.PI,v:1.3})]],comeca,{avanca:true})
 for(const m of root.children)if(m.userData.cena30)m.visible=false
 // Primeiro o coro entoa o Introito; depois entra a procissão.
 const inicia45=()=>{
 if(coro){coro.mostra(false);titulo(R45?.introito||'O coro canta o Introito',coro.alto?'No coro alto':quintal?'Atrás das cadeiras':'No fundo da capela');vista.r=0;veCoro(5.6);toca(3.4,[],()=>{titulo('Procissão de entrada','Missa '+rite().title.toLowerCase());olha(8.8,0,.9,base+.4,-.71,.53);Object.assign(vista,{w:11.6,x:0,y:1,z:Math.min(fundo-1,base+3.4),s:-.71,u:.53});entra()},{avanca:true})}else entra()
 }
 if(!R45?.abre)inicia45()

 function limpa(){padre.larga?.();for(let a of atores)if(a!==turif)poe(a,{objeto:null,canta:false,veu:false})}
 // Enquanto a schola canta, os ministros sentam: o padre se cobre, e descobre a cabeça ao nome de Jesus.
 function assento(next){
 limpa();titulo('A schola canta o Glória','O padre senta e se cobre');posicao('sentados');if(coro)veCoro(5.4);else olha(6.6,sedX-1.1,.8,sedZ+.1,-.95,.42);postos(0)
 if(turif)vai(turif,1.35,lado+.5,{a:Math.PI-.3});vai(mestre,sedX-.95,sedZ-(solene?1.35:.8),{a:.35})
 const X0=sedX-.52,lug=[[padre,0],[diac,-.66],[sub,.66]]
 for(const [a,d] of lug)vai(a,X0,sedZ+d,{a:-Math.PI/2,v:1.6,chega:()=>{if(a)a.senta26=true}})
 const senta=v=>{for(const [a] of lug)if(a){a.S=v;a.A=-Math.PI/2}}
 toca(11.6,[[2.3,()=>{noBanco(false);for(const [a,d] of lug)if(a&&!a.rota.length){a.x=sedX-.06;a.z=sedZ+d}senta(1)}],[2.9,()=>{poe(padre,{tira:1});barrete(0)}],[3.4,()=>olha(6.6,sedX-1.1,.8,sedZ+.1,-.95,.42)],[5.6,()=>{titulo('Iesu Christe','Ao nome de Jesus, o padre descobre a cabeça e se inclina');barrete(1);fica(padre,{b:.2});for(let a of [diac,sub])fica(a,{b:.22})}],[7.7,()=>{barrete(0);for(let a of [padre,diac,sub])fica(a,{b:0})}],[9.3,()=>barrete(1)],[10.2,()=>{poe(padre,{tira:null});padre.bt=null;noBanco(true);for(const [a] of lug)if(a)a.x=X0;senta(0);poePadre(0);lados();posicao('pe')}]],()=>next(),{avanca:true})
 }
 // Com ambão ou púlpito, o padre vai até ele, sobe e prega voltado para os fiéis.
 function pregaNoAmbao(){
 const {x,z:Z,pe,degrau}=pregao,volta=[[0,Math.min(z+.6,borda-.1)]],vira=Math.atan2(-x*.75,(borda+fundo)/2+.4-Z),meio=Z>borda?[[pe[0]*.5,Math.max(borda+.95,Math.min(pe[1],borda+1.2))]]:[]
 const ida=[...volta,...meio,pe,degrau,[x,Z]];let d=0,q=[padre.x,padre.z];for(const p of ida){d+=Math.hypot(p[0]-q[0],p[1]-q[1]);q=p}
 const T=d/1.75+1.6
 lados({a:0});postos(0);padre.P=0;vai(padre,x,Z,{a:vira,v:1.9,p:.1,por:[...meio,pe,degrau]})
 olha(9.4,x*.55,.7,(Z+z)/2+.6,-.52,.38)
 toca(T,[[Math.max(.5,T-2.2),()=>olha(6.6,x*.8,1.15,Z+.75,-.5,.3)]],()=>{
 cena={t:0,d:1e9,lista:[],cada:t=>{padre.A=vira+.3*Math.sin(t*.7)}}
 padre.reach=()=>{if(padre.erro>.22)return;const t=tempo;padre.f.opts.canta=true;padre.f.reach(1,.33+.12*Math.sin(t*1.7),1.36+.16*Math.sin(t*2.3),.38)}
 homily(film,h=>{
 padre.reach=null;poe(padre,{canta:false});cena=null;hits=h;film.innerHTML=''
 vai(padre,0,zc,{a:Math.PI,v:2,por:[degrau,pe,...meio.slice().reverse(),...volta]});olha(9.4,x*.4,.7,(Z+z)/2+.6,-.52,.38)
 toca(T,[],segunda)
 },()=>{})
 })
 }
 function depoisEvangelho(){
 fechaTroca();limpa();if(solene)vai(turif,Xt,lado+.12,{a:Math.PI-.5})
 if(breve)return segunda()
 titulo('Sermão');posicao('sentados')
 if(pregao)return pregaNoAmbao()
 olha(8.2,0,.2,z+.35,-.52,.36)
 poePadre(0,{a:0,p:.1});lados({a:0});postos(0)
 const traz=cantada?mestre:acol[1],perto=()=>vai(traz,-.72,z+.12,{a:Math.PI/2+.1,v:2})
 if(!solene){noBanco(false);poe(traz,{guarda:true});perto()}
 toca(solene?1.7:3.6,solene?[]:[[1.5,()=>barrete(0)],[3,()=>postos(0)]],()=>{
 cena={t:0,d:1e9,lista:[],cada:t=>{padre.A=.36*Math.sin(t*.8)}}
 padre.reach=()=>{if(padre.erro>.22)return;let t=tempo;padre.f.opts.canta=true;padre.f.reach(1,.33+.12*Math.sin(t*1.7),1.36+.16*Math.sin(t*2.3),.38)}
 homily(film,h=>{padre.reach=null;poe(padre,{canta:false});cena=null;hits=h;if(solene)return segunda();film.innerHTML='';perto();toca(2.9,[[.9,()=>barrete(2,traz)],[2.4,()=>{poe(traz,{guarda:false});noBanco(true);postos(0)}]],segunda)},()=>{})
 })
 }
 let hits=0
 const segunda=()=>bloco(breve?['ofertorio','sanctus']:['credo','ofertorio','sanctus'],false,consagra)
 function consagra(){
 titulo('Consagração',solene?'O subdiácono guarda a patena sob o véu':cantada?'O turiferário incensa o Santíssimo':'Os acólitos erguem a casula')
 olha(quintal?6.4:6.1,.05,quintal?1.45:1.2,z-.2,quintal?-.62:-2.1,quintal?.4:.74);posicao('joelhos')
 let [e,d]=cantada?(solene?[sub,diac]:[cero2,cero1]):[acol[1],acol[0]]
 vai(padre,0,zc,{a:Math.PI,b:.34})
 if(solene)vai(diac,.5,zc+.5,{k:1,a:Math.PI});else{vai(e,-.5,zc+.66,{k:1,a:Math.PI,v:2});vai(d,.5,zc+.66,{k:1,a:Math.PI,v:2});for(let a of [e,d])poe(a,{objeto:null})}
 if(turif)vai(turif,Xt,lado+.12,{k:1,a:Math.PI+.35})
 // Quem está de joelhos atrás do padre segura a barra da casula durante a elevação.
 let barra=(a,i)=>{if(a)a.reach=()=>{if(subida>.03&&a.k>.9&&!(a.erro>.2))a.f.reach(i,i?.3:-.3,.62+.2*Math.min(1,subida*1.4),.24)}}
 barra(d,0);if(!solene)barra(e,1)
 // Três toques na hóstia e três no cálice: genuflexão, elevação, genuflexão.
 const passo=[1,.88,.78][form],h0=6.1,h=[0,1.7*passo,3.4*passo].map(t=>t+h0),c0=h[2]+6.7,cc=[0,1.7*passo,3.4*passo].map(t=>t+c0),fim=cc[2]+1.9
 const bell=bells15ring(film,[...h,...cc],[.42,.36,.3][form],ok=>{if(ok){gesto(sineiro,'oferta',.5);sineiro.nod=1}else sineiro.erro=1})
 let subida=0,qual=null,fala=0,benze=0,posse=0,solta=false
 // Baixo, a hóstia fica sobre o corporal; no alto, à vista de todos. Os dedos levam o objeto.
 const alturaMesa=mesa-chao(0,zc)
 padre.reach=()=>{
 const dt=Math.min(.1,Math.max(0,tempo-(padre.t30??tempo)));padre.t30=tempo
 if(qual)posse=clamp(posse+(solta?-1:1)*dt/.8,0,1);if(solta&&posse<=0){if(qual==='c')naMesa();else noCorporal(true);qual=null;solta=false;poe(padre,{segura:null})}
 let ok=!!qual,c=qual==='c',u=subida
 // Nas palavras, inclinado e com os cotovelos junto do altar; na elevação, os braços sobem até todos verem.
 // O corpo se endireita, inclina-se um pouco para trás e os olhos acompanham a hóstia e o cálice.
 padre.f.opts.ergue=ok?.34*suave(u*1.3-.2):0;if(ok&&u>.05)padre.B=padre.b=Math.max(-.07,.18*(1-u*2.2))
 if(ok)leva(c?'calice':'hostia',posse,[0,alturaMesa+(c?.25:.17)*(1-u)+(c?1.8-alturaMesa:1.83-alturaMesa)*u,.4-.02*u+.04*Math.sin(u*Math.PI)],{...(c?{inclina:-.16*fala}:{}),...(benze>0&&posse>=1?{so:[1]}:{})})
 else poe(padre,{segura:null})
 // Uma pequena cruz sobre a oferenda, com a mão direita.
 if(benze>0&&posse>=1){const w=1-benze,v=w<.5?[0,.12-.24*w]:[.09-.18*(w-.5)*2,.05];padre.f.reach(1,.02+v[0],alturaMesa+(c?.5:.36)+(w<.5?v[1]:.02),.36)}
 // Na genuflexão, as mãos ficam apoiadas no altar.
 else if(!ok&&(padre.gen>0||fala<0)){poe(padre,{apoia:true});padre.f.reach(0,-.17,alturaMesa-.0,.3);padre.f.reach(1,.17,alturaMesa-.0,.3)}
 else poe(padre,{apoia:false})
 }
 const pega=(q,b=.16)=>{qual=q;posse=0;solta=false;fica(padre,{b})},pousa=()=>{solta=true;poe(padre,{canonico:true});fica(padre,{b:.18})},palavras=t=>{titulo('Consagração',t);fica(padre,{b:.4})}
 const volta=c=>[c[0]-1.75,()=>pousa()],prende=(c,q)=>[c[0]+.12,()=>pega(q)],desce=c=>[c[2]+.08,()=>pousa()],joelho=c=>[[c[0]-1,()=>genuflete(padre)],[c[2]+.12,()=>genuflete(padre)]]
 toca(fim,[[.4,()=>fica(padre,{b:.2})],[.9,()=>pega('h',.2)],[2.7,()=>palavras('Hoc est enim Corpus meum')],[h0-.9,()=>titulo('Elevação da Hóstia','Os acólitos erguem a barra da casula')],volta(h),...joelho(h),prende(h,'h'),desce(h),
 [h[2]+1.45,()=>pega('c',.2)],[h[2]+3.2,()=>palavras('Hic est enim Calix Sánguinis mei')],[c0-.9,()=>titulo('Elevação do Cálice','A mão direita no nó, a esquerda sob o pé')],volta(cc),...joelho(cc),prende(cc,'c'),desce(cc)].sort((a,b)=>a[0]-b[0]),()=>{
 bell.end();poe(padre,{ergue:0});bells15=Math.round(bell.got()*3/6);padre.reach=null;poe(padre,{barra:0,segura:null,apoia:false});naMesa();noCorporal(true);for(let a of acol.concat(diac||[]))a.reach=null
 if(!solene)postos();else{vai(diac,.16,z+.6,{a:Math.PI});vai(turif,Xt,lado+.12,{a:Math.PI-.5})}
 bloco(breve?['pater']:['pater','agnus'],false,comunga)
 },{cada:t=>{
 bell.at(t)
 const no=(a,b)=>suave((t-a)/.5)-suave((t-b)/.5);const cruz=f=>t>f-1&&t<f?clamp((f-t)/.95,0,1):0;fala=no(2.7,h[0]-1.9)+no(h[2]+3.2,cc[0]-1.9);benze=qual==='h'?cruz(2.7):qual==='c'?cruz(h[2]+3.2):0
 let up=(c)=>suave((t-c[0]-.22)/.75)-suave((t-c[2]+.55)/.6);subida=qual==='c'?up(cc):up(h)
 if(turif&&subida>.4&&!turif.gesto)gesto(turif,'incensa',1.1)
 foco.y=1.2+.35*subida;foco.w=(quintal?7.9:7.6)-.5*subida
 fervor15=Math.max(fervor15,subida*.7);poe(padre,{barra:[d,e].some(a=>a&&a.k>.9&&!(a.erro>.2))?Math.min(1,subida*1.4):0})
 }})
 }
 // Comunhão: os fiéis recebem de joelhos e na boca; o acólito segura a patena debaixo do queixo.
 function comunga(){
 limpa();titulo('Comunhão','Corpus Dómini nostri Iesu Christi');posicao('joelhos')
 // Distância de um braço: o padre fica do lado de dentro da mesa da Comunhão e o fiel ajoelha junto dela.
 const quantidade=Math.min(3,leigos.length,Math.max(1,presentes-acol.length))
 for(const p of povo.slice(0,quantidade))p.f.g.userData.naFila26=true
 let Xc=quintal?2.15:2.35,lugar=quantidade===1?[0]:quantidade===2?[.64,-.64]:[1.2,0,-1.2],quem,ajuda=cantada?mestre:acol[1],zp=apertado&&!cancelo?borda+.62:Math.max(z+.14,borda-(cancelo?.26:.3)),Zf=zp+(cancelo&&!quintal?.84:.72)
 olha(6.9,.1,.55,zp+.2,-1.2,.44);naMesa();noCorporal(false);poe(turif,{objeto:null})
 // Cada um sai do próprio lugar no banco, passa pelo corredor e depois volta para ele. Quem está à direita vai para a direita.
 const banco=povo.slice(0,quantidade).sort((a,b)=>b.f.g.position.x-a.f.g.position.x),corredor=x=>Math.sign(x||1)*.34
 const assento=lugar.map((_,i)=>{const p=banco[i];return p?{x:p.f.g.position.x,z:p.z-(p.cad?0:.3),p}:{x:[1.3,-1.3,1.9][i],z:Zf+1.7+i*.3}})
 quem=lugar.map((x,i)=>ator(4,assento[i].p?leigos[povo.indexOf(assento[i].p)]:leigos[i]))
 quem.forEach((a,i)=>{const q=assento[i],c=corredor(q.x);poe(a,{comungante:true});a.x=q.x;a.z=q.z;a.k=q.p?1:0;vai(a,lugar[i],Zf,{k:1,a:Math.PI,v:2.3,espera:i*.35,por:[[c,q.z],[c,Zf+1+i*.12],[lugar[i],Zf+.62]]})})
 const viagem=quem.map(a=>{let n=0,q=[a.x,a.z];for(const r of a.rota){n+=Math.hypot(r[0]-q[0],r[1]-q[1]);q=r}return n/2.1+a.espera+1.5})
 const volta=i=>{const a=quem[i],q=assento[i],c=corredor(q.x);poe(a,{comungante:false});if(q.p)q.p.volta=a;vai(a,q.x,q.z,{k:1,b:.16,a:Math.PI,v:1.75,por:[[lugar[i],Zf+.62],[c,Zf+1],[c,q.z]]})}
 vai(padre,0,z+.02,{a:0});if(solene){vai(sub,-Xc,z+.02,{a:.3});vai(diac,Xc,z+.02,{a:-.3})}
 // Os outros acólitos ajoelham dos lados do altar, cada um no seu lugar.
 acol.filter(a=>a!==ajuda).forEach((a,i)=>{let l=i%2?1:-1;vai(a,l*(Xc+(i>>1)*(casa20()?.24:.72)),z+.5+(solene?.42:0)+(casa20()?(i>>1)*.55:0),{k:1,a:l<0?.3:-.3})})
 const junto=x=>({x:x+.56,z:zp+.1}),local=(a,[x,y,Z])=>{let dx=x-a.x,dz=Z-a.z,c=Math.cos(a.a),n=Math.sin(a.a);return [dx*c-dz*n,y-chao(a.x,a.z),dx*n+dz*c]},mistura=(a,b,u)=>a.map((v,i)=>v+(b[i]-v)*u)
 poe(ajuda,{objeto:null});vai(ajuda,junto(lugar[0]).x,junto(0).z,{a:-.78})
 const um=lugar.map((_,i)=>2.3*i+Math.max(3,...viagem))
 let dar=0,vez=0,tem=false,serve=false
 padre.reach=()=>{
 if(!serve||padre.erro>.4)return poe(padre,{segura:null})
 let b=quem[vez].f.boca(),alvo=local(padre,[b.x,b.y+.012,b.z-.03]),repouso=[.03,1.33,.36]
 poe(padre,{pobre:!!prata,segura:{ciborio:[.15,1.2,.3],...(tem?{particula:mistura(repouso,alvo,dar)}:{})}})
 if(!tem)padre.f.reach(1,.02,1.24,.26)
 }
 ajuda.reach=()=>{
 let b=quem[vez].f.boca(),perto=clamp(1-Math.hypot(ajuda.x-junto(lugar[vez]).x,ajuda.z-junto(0).z)/.5,0,1)*suave(quem[vez].k*1.6-.6)
 poe(ajuda,{pobre:!!prata,segura:{patena:mistura([-.1,1.02,.34],local(ajuda,[b.x+.03,b.y-.15,b.z-.05]),perto)}})
 }
 toca(um.at(-1)+7.4,[[.35,()=>gesto(padre,'abre',.9)],[1.2,()=>{serve=true}],...lugar.flatMap((x,i)=>[[um[i]-(i?1.55:1.7),()=>{vez=i;tem=false;vai(padre,x,zp,{a:0,b:.1,v:1.5});vai(ajuda,junto(x).x,junto(0).z,{a:-.78,v:1.5})}],[um[i]-.7,()=>{tem=true;fica(padre,{b:cancelo?.36:.24})}],[um[i]+.4,()=>{tem=false;fica(padre,{b:.08})}],[um[i]+.72,()=>{if(i<lugar.length-1)volta(i)}]]),[um.at(-1)+.9,()=>{padre.reach=ajuda.reach=null;poe(padre,{segura:null});poe(ajuda,{segura:null});volta(lugar.length-1);poePadre(0);titulo('Ação de graças','Quem comungou volta ao lugar e reza de joelhos');olha(8.4,.1,.55,zp+1.1,-.9,.5)}]],()=>{
 padre.reach=ajuda.reach=null;poe(padre,{segura:null,canonico:false});poe(ajuda,{segura:null});poe(turif,{objeto:'turibulo'})
 ablucoes(despede)
 },{avanca:true,cada:t=>{dar=0;for(let c of um)dar=Math.max(dar,suave((t-c+.5)/.5)-suave((t-c-.45)/.45))}})
 }
 // Ite missa est, bênção, Último Evangelho e saída.
 function despede(){
 titulo('Ite, missa est',solene?'O diácono despede o povo':'O padre despede o povo');olha(8.6,0,.6,z+.9,-.7,.46);poePadre(0,{a:0});lados({a:0});postos()
 const t9=5.4,saida=(solene?10.4:cantada?9:7.8)+4.9,requiem=!!R45?.requiem
 if(R45?.ite)titulo(...R45.ite)
 toca(t9,[[1.1,()=>{gesto(padre,'abre',1);if(solene)poe(diac,{canta:true})}],[2.1,()=>{poe(diac,{canta:false});if(requiem)return;posicao('joelhos');titulo('Bênção final','Benedícat vos omnípotens Deus');gesto(padre,'abencoa',1.4);for(let a of [diac,sub])fica(a,{k:1,a:Math.PI})}],
 [3.7,()=>{titulo('Último Evangelho','In princípio erat Verbum');posicao('pe');poePadre(-X,{a:Math.PI+.42});gesto(padre,'cruz',1)}],
 ],()=>{if(R45?.antesSaida)R45.antesSaida(C45,()=>sai45(saida));else sai45(saida)},{avanca:true})
 }
 function sai45(saida){
 const t9=0,guarda=cantada?mestre:acol[0]
 toca(saida-5.4,[[t9,()=>{poePadre(0,{v:1.7});vai(guardaFim,temSedilia?sedX-.62:1.6,temSedilia?sedZ:z+.4,{a:Math.PI/2,v:2.2,chega:()=>{noBanco(false);poe(guardaFim,{guarda:true})}})}],
 [t9+.9,()=>{poe(padre,{objeto:'velado'});veu.visible=calice.visible=false;vai(missalista,-1.15,pe+(solene?.5:.1),{a:Math.PI,v:2.2});vai(padre,0,pe,{a:Math.PI,v:1.4});for(let a of [diac,sub])vai(a,a===diac?.8:-.8,pe,{a:Math.PI});poe(guardaFim,{guarda:true});noBanco(false);vai(guardaFim,.74,pe+(solene?.5:.02),{a:-Math.PI/2-.25,v:2.2});olha(6.4,.1,.85,pe-.1,-.95,.4)}],
 [t9+2.3,()=>{for(let a of [padre,diac,sub])genuflete(a)}],[t9+3.5,()=>{titulo('Procissão de saída','O padre recebe o barrete e se cobre');poe(guardaFim,{guarda:false});barrete(0)}],
 [t9+4.9,()=>{olha(8.6,0,.6,z+.9,-.7,.46);let volta=cortejo.map(q=>q[0]);if(cantada)for(let a of [cero1,cero2,...tochas])poe(a,{objeto:'tocha'});poe(padre,{objeto:'velado'});veu.visible=calice.visible=false
 let filas=arruma(cortejo,0,.8),fim=filas.at(-1)[2];for(let [a,x,Z] of filas)vai(a,x,fundo+1.2-Z,{a:0,v:1.6,espera:filas.findIndex(q=>q[0]===a)*.34,por:[[x,base+.5]]})}]],acaba,{avanca:true})
 }
 function acaba(){
 Vestes48.fim(associacao);if(bandeira48)discard(bandeira48)
 filmToken++;missa17=null;cam.near=.1;cinema=false;film.remove();document.body.classList.remove('hudless')
 discard(veu);discard(missal);for(let g of peças26)discard(g)
 for(let m of peças){m.geometry.dispose();m.material.dispose()}for(let p of fumo)p.m.material.dispose();nevoa.dispose()
 if(R45?.fim)return R45.fim(()=>results(R45.pts?Math.round(5*R45.pts/R45.max):hits,quintal,presentes));results(hits,quintal,presentes)
 }
 // Tudo o que as cerimônias especiais usam desta Missa.
 var C45={padre,acol,diac,sub,povo,leigos,atores,coro,extras:extras45,depois:depois45,film,ator,vai,poe,fica,genuflete,gesto,posicao,toca,titulo,olha,postos,lados,fila,poePadre,bloco,noCorporal,naMesa,livro,incenso,acaba:()=>acaba(),missa:()=>semEntrada(),veCoro,
 z,zc,altarZ,borda,base,pe,fundo,mesa,corpoZ,piso,X,sedX,sedZ,beira,lado,cancelo,quintal,cantada,solene,mestre,turif,cero1,cero2,tochas,chao,calice,hostia,veu,missal,peças:peças26,get tempo(){return tempo},foco,vista,liturgia,suave,salta,chegaAltar:()=>chegaAltar(),limpa:()=>limpa(),
 refazAltar(){if(quintal)return;if(altar45)discard(altar45);start();furniture('altar');altar45=bake(0,z-1.57);altar45.position.y=piso;return altar45},get altar(){return altar45}}
 if(R45){R45.c=C45;ferramentas45(C45,R45);R45.monta?.(C45);R45.abre?.(C45)}
 requestAnimationFrame(t=>{antes=t;quadro(t)})
}
