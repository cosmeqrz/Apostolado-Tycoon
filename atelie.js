// Editor isolado. O estado persistido permanece intacto até a segunda confirmação.
function open11(tab='nave',mode='structure'){
 if(studio||cinema)return
 if(!s.own||!ready())return repair()
 // Na casinha, só a reforma escolhida pela pessoa troca a construção.
 if(mode==='structure'&&story14().house&&!reformaOk27)return tab==='altar'?altarBloqueado27():reforma27(tab)
 reformaOk27=false
 D.close();panel.hidden=true;keys.clear();dest=[];goal=null;edit=null;tool=false
 const doc=document.createElement('section')
 doc.id='atelier';document.body.append(doc);document.body.classList.add('building11')
 let base=s;s=clone11(base)
 studio={base,oldRoom:room,oldYard:showYard,oldPos:[ac,az],doc,mode,tab,soAltar:mode==='structure'&&tab==='altar',view:mode==='structure'?panels11[tab][2]:tab==='in'?'in':'out',hist:[],future:[],original:base11(),cart:[],sel:null,cat:0,snap:.25,measure:true,grid:false,drag:null}
 showYard=false;arruma20()
 if(mode==='structure'){
 s.design=base11()
 if(tab==='nave'||s.blocks){init12();if(tab!=='nave'){studio.tab=tab;studio.plan=false;studio.view=panels11[tab][2]}}
 boardInput12()
 }
 doc.addEventListener('click',e=>{let b=e.target.closest('[data-do]');if(!b||b.disabled)return;action11(b.dataset.do,b.dataset.key,b.dataset.val)})
 draw11(true)
}
function snapshot11(){let {cart,sel}=studio;return clone11({s,cart,sel})}
function mark11(){
 studio.hist.push(snapshot11());if(studio.hist.length>45)studio.hist.shift();studio.future=[]
}
function undo11(redo){
 let t=studio,src=redo?t.future:t.hist,dst=redo?t.hist:t.future
 if(!src.length)return
 dst.push(snapshot11());let next=src.pop();s=next.s;t.cart=next.cart;t.sel=t.place?0:t.mode==='structure'?null:next.sel;t.isolate=false
 if(t.mode==='structure'&&s.blocks&&bad12()){t.place=false;t.plan=true}
 if(t.plan&&s.blocks){t.pending=null;t.piece=null}if(t.mode==='structure'&&s.blocks&&!t.plan)finish12()
 draw11(true)
}
function leave11(commit=false){
 let t=studio
 if(!commit)s=t.base
 t.doc.remove();document.body.classList.remove('building11')
 studio=null;tool=false;room=commit?(t.mode==='objects'&&t.view==='in'):t.oldRoom
 showYard=commit?false:t.oldYard
 ;[ac,az]=commit?(room?spawn12():door()):t.oldPos
 if(commit){s.view={room,feet:[ac,az]};save()}
 cam.zoom=1;home();rebuild();hud();dirty=true
}
const selected11=()=>s.items.find(a=>a.id===studio.sel)
const bills11=()=>studio.mode==='objects'&&!studio.obra38?studio.cart:invoice11(studio.original,s.design).concat(studio.cart,bill12(),contaPassa28())
const total11=()=>discount14(bills11().reduce((s,v)=>s+v[1],0))
function buy11(ok=false){
 if(studio.plan&&s.blocks){action11('view','out');if(studio.plan||story14().house)return}
 let t=studio,c=total11(),e=error11()
 if(e)return note(e)
 if(!canPay(c))return note('Faltam '+cash(c-s.funds)+' para a obra.')
 // Depois da primeira obra, aplicar mantém a igreja no lugar e o menu aberto.
 const nova=story14().house,cabe=t.mode==='structure'&&!nova&&(t.soAltar||!measured11(()=>issue11(church())))
 if(t.mode==='structure'&&!t.place&&!cabe){
 t.place=true;t.view='out';t.sel=0;t.plan=false;t.grid=true;draw11(true);return
 }
 let building=t.mode==='structure'
 if(building&&s.blocks&&!t.soAltar){
 let count=displaced12().length
 if(count&&!ok)return modal('Guardar objetos?',card(count+' peça(s) fora da nova planta','Essas peças irão para Guardados sem custo.')+btn('Guardar e construir',()=>{D.close();buy11(true)},'gold')+btn('Voltar',()=>D.close(),''))
 store12()
 }
 if(building&&!nova){if(!t.hist.length&&!c)return note('Nada para aplicar ainda.');const volta=t.place;t.place=false;t.grid=false;if(volta)t.view=panels11[t.tab][2];t.sel=null;aplica20(c);return draw11(volta)}
 if(building)story14().house=false;spend(c);leave11(true)
 if(building)modal('Capela implantada',card(levels[s.stage],livre13()?'Teste sem débito • orçamento de '+cash(c):'Pagamento de '+cash(c)+' • saldo '+cash(s.funds))+btn('Mobiliar a capela',()=>open11('in','objects'),'gold')+btn('Organizar a chácara',()=>open11('out','objects'))+btn('Voltar ao mapa',()=>D.close(),''))
 else note('Decoração salva • '+(livre13()?'teste sem débito':cash(c)))
}
function choose11(k,v){
 let a=base11()
 if(s.blocks&&['tower','loft','dome'].includes(k))return peca30(k,v)
 if((a[k]||0)===v||dependency11(k,a)||bloqueado13(fields11.find(f=>f[0]===k)?.[4]?.[v]))return
 mark11()
 a[k]=v
 if(!livre13()&&!s.blocks&&rank11(a)<studio.base.stage){
 studio.hist.pop();return note('A redução removeria um nível já construído. Use Desfazer para rever o rascunho.')
 }
 if(['width','lengthN','bay'].includes(k))for(let [f,,,,g] of fields11)if(g&&bloqueado13(g[a[f]],s.blocks?s.stage:rank11(a)))a[f]=0
 if(livre13()){
 if(k==='saints'&&v&&a.screen<2)a.screen=2
 if(k==='gild'&&v&&!a.screen)a.screen=1
 if(!s.blocks&&['clock','height','bell','spire'].includes(k)&&v&&!a.tower)a.tower=1
 if(!s.blocks&&['cabinet','sacwall','flank'].includes(k)&&v&&!a.wing)a.wing=1
 }
 // A cor escolhida vale para a igreja inteira, inclusive blocos pintados à parte.
 if(k==='stucco'&&s.blocks)for(const b of s.blocks)delete b.finish
 if(k==='tower'&&!v)for(let i of ['spire','height','bell','clock'])a[i]=0
 if(k==='elev'&&!v)a.rampa=0
 if(k==='rampa'&&v&&!a.elev)a.elev=1
 if(k==='wing'&&!v)for(let i of ['cabinet','flank','sacwall'])a[i]=0
 if(k==='screen'&&v<2)a.saints=0
 if(k==='screen'&&!v)a.gild=0
 structure11(a)
 if(['rear','dome'].includes(k)){studio.view='out';aim11();studio.yaw=k==='rear'?2.59:-.65;studio.pitch=.525}
 if(['flank','loft'].includes(k))aim11()
 if(k==='loft'){studio.view='in';aim11();if(v){studio.target.set(0,3.99,half()[1]-1.55);studio.span=half()[0]*2+3;studio.yaw=2.92;studio.pitch=.365}}
 if(['width','lengthN','bay','height','tower','spire','wing'].includes(k))aim11()
 draw11()
}
function action11(cmd,k,v){
 let t=studio,a=selected11()
 if(t.mode==='objects'&&act15(cmd,k,v))return
 if(cmd==='galeria26')return Galeria26.abre(a)
 if(cmd==='sacras26')return Galeria26.abre()
 if(cmd==='moldura'||cmd==='apagarFoto')return editFrame14(a,cmd,k)
 if(t.road&&roadAction12(cmd,k,v))return
 if(acao28(cmd,k))return
 if(cmd==='roads')return roads12()
 if(t.plan&&s.blocks&&boardAction12(cmd,k,v)!==false)return
 if(t.plan&&s.blocks&&['view','tab'].includes(cmd)&&k!=='plan'){
 let msg=bad12();if(msg)return note(msg)
 finish12();t.plan=false;t.pending=null
 }
 switch(cmd){
 case 'land':expand11(+k);break
 case 'tab':if(k==='nave'&&!s.blocks){init12();draw11(true);return}t.tab=k;t.view=panels11[k][2];t.histScroll=0;draw11(true);break
 case 'view':if(k==='plan'){init12();draw11(true);return}t.plan=k==='plan';if(!t.plan)t.view=k;draw11(true);break
 case 'choose':choose11(k,+v);break
 case 'preset':preset11(+k);break
 case 'undo':undo11(false);break
 case 'redo':undo11(true);break
 case 'return':t.place=false;t.sel=null;t.view=panels11[t.tab][2];t.grid=false;draw11(true);break
 case 'exit':if(!t.hist.length&&!t.place)return leave11()
 modal('Sair do ateliê?',card('Projeto em rascunho','Se sair agora, as alterações não serão compradas.')+btn('Continuar editando',()=>D.close(),'green')+btn('Descartar alterações',()=>{D.close();leave11()},''));break
 case 'buy':buy11();break
 case 'invoice':modal('Orçamento',compact12().map(([l,c])=>'<div class=row><span>'+l+'</span><b>'+cash(c)+'</b></div>').join('')+(discount14(100)<100?card('Mutirão','Desconto de '+(100-discount14(100))+'% incluído no total.'):'')+card('Total • '+cash(total11()),livre13()?'Recursos ilimitados • sem débito':'Saldo após a obra • '+cash(s.funds-total11()))+btn('Voltar ao projeto',()=>D.close(),'gold'));break
 case 'turn':t.yaw+=+k*.524;render11();break
 case 'home':t.isolate=false;draw11(true);break
 case 'top':t.yaw=0;t.pitch=1.569;render11();break
 case 'zoom':zoom11(+k);break
 case 'grid':t.grid=!t.grid;draw11();break
 case 'snap':t.snap=t.snap===.25?.5:t.snap===.5?.1:.25;ui11();break
 case 'rot':if(!a||fixo31(a.type))break;mark11();a.r=(a.r+1)%4;move11(a);break
 case 'shift':if(a){mark11();a.x+=+k*t.snap;a.z+=+v*t.snap;move11(a)}break
 default:objectAction11(cmd,k,v)
 }
}
function aim11(){
 let t=studio,[w,d]=half(),ext=wing11(),out=t.view==='out',altar=t.view==='altar',area=t.place||t.mode==='objects',part=t.tab
 t.yaw=out?-.68:-.49;t.pitch=out?.511:.751;t.target=new V(0,out?3.7:.85,0)
 t.span=Math.max(d*2.6,w*3.1)+(out?3:0)+(ext?ext.D*.7:0)
 if(ext)t.target.z-=ext.D*.4
 if(out&&(s.blocks?get12('torre'):taste().tower)){t.target.y+=2.35;t.span+=4.2+(taste().height||0)*1.5}
 if(out&&alto17()){t.target.y+=alto17()*.5;t.target.z+=lance17()*.4;t.span+=lance17()+alto17()}
 if(!out&&!area&&part==='pres'){t.target.set(0,1.342,line11()-1.81);t.pitch=.48;t.span=2*w+3.56}
 if(!out&&!area&&part==='sac'&&ext){t.target.set(ext.x,.78,ext.z);t.pitch=1.13;t.yaw=-.2;t.span=Math.max(10,ext.W+3)}
 if(altar){t.pitch=.214;t.yaw=-.248;t.span=(taste().screen||0)>1?7.66:5.94;t.target.set(0,(taste().screen||0)>1?2.55:1.582,0)}
 if(area&&out){t.target.set(church().x,0,church().z);t.pitch=.963;t.yaw=-.39;t.span=Math.max(42,d*3.6)}
 if(!area&&t.view==='in'&&part!=='sac'&&part!=='pres')t.span*=1.24
 if(area&&!out){t.pitch=.95;t.span+=2}
 if(s.blocks&&!t.place&&!altar&&(!out||!area)){let [x,z,X,Z]=bounds12(),[u,v]=center12();t.target.set(u,out?4:1,v);t.span=Math.max(X-x,Z-z)*1.55+8}
}
function draw11(reset=false){
 let t=studio;if(t.plan&&s.blocks){ui11();return}if(reset)aim11()
 room=t.view!=='out'
 discard(root);root=new T.Group();scene.add(root);objs=[];seed=562019
 let range=t.place||(!room&&t.mode==='objects')?49:t.view==='altar'?5:24
 Object.assign(sun.shadow.camera,{left:-range,right:range,top:range,bottom:-range,near:.1,far:155})
 sun.shadow.camera.updateProjectionMatrix()
 sun.position.set(-27,52,room?31:24);gl.shadowMap.needsUpdate=true
 if(t.isolate&&selected11()){isolated11()}else if(t.view==='altar'){
 start();altarModel11();bake()
 start();B(0,-.081,0,4.695,.161,2.497,0x766554,true);B(0,-.237,0,4.936,.152,2.756,0x4b473d,true);bake()
 }else{
 if(room)interior()
 else if(t.place||t.mode==='objects')scenery()
 else{
 let [w,d]=half(),ext=wing11(),l=ext?ext.D:0
 start();B(0,-.31,-l/2,2*w+5.42,.445,2*d+l+6,0x91765b,true)
 B(0,-.051,-l/2,2*w+5.42,.109,2*d+l+6,0x9ca573,true)
 for(let i=0;i<13;i++)for(let j of [-1,1])O((w+1.18)*j,.31,-d-l+i*(d*2+l)/12,1.07,.787,1.654,i%2?0x657743:0x768048)
 bake()
 }
 if(!room&&(t.place||t.mode==='objects'))paving12()
 for(let a of s.items)if(a.type!=='trilha'&&!(room&&s.blocks&&t.mode==="structure")&&inside(a)===room&&(t.place||room||t.mode==='objects'||!a.id)){
 start();furniture(a.type,a);let m=bake(a.x,a.z,a.r,a)
 if(!room&&t.mode==='structure'&&!t.place)m.position.set(0,0,0),m.rotation.y=0
 else m.position.y=lift11(a)
 }
 if(t.grid){
 let grid=new T.GridHelper(room?32:88,room?64:88,0xfef3cf,0xfff5df)
 grid.position.y=.038;grid.material.transparent=true;grid.material.opacity=.285;grid.material.depthWrite=false;grid.userData.custom=true;root.add(grid)
 }
 }
 if(room&&t.tab==='passa'&&t.mode==='structure')marca28()
 beams15();placeLamps15();light15()
 t.overlay=null;highlight11();if(t.pincel){t.pincel.g=null;t.pincel.vagas=null;fantasma20()}ui11();render11()
}
function lift11(a){if(s.blocks&&inside(a))return surfaces12(a.x,a.z);return inside(a)&&a.z<=line11()&&a.z>=back11()? .12:0}
function highlight11(){
 let t=studio,a=selected11()||t.pincel?.a
 if(t.overlay)discard(t.overlay)
 if(t.isolate)return
 if(!a)return
 let col=issue11(a)?0xb63728:0x206949
 start()
 for(let [x,z,w,d] of rectangles11(a)){
 let y=lift11(a)+.076
 for(let i of [-1,1]){B(x+i*(w/2+.082),y,z,.109,.077,d+.27,col);B(x,y,z+i*(d/2+.082),w+.27,.077,.109,col)}
 }
 if(!a.id){
 let [u,v]=door(),[X,Z]=coords(0,1.44,a.r)
 for(let j of [-1,1]){let [P,Q]=coords(j*.81,.55,a.r);if(!alto17())beam(u+P,.145,v+Q,u+X,.145,v+Z,.207,0xffdf8d)}
 }
 t.overlay=bake()
}
function move11(a){
 if(studio.isolate){studio.isolate=false;draw11(true);return}
 let mesh=objs.find(g=>g.userData.item.id===a.id)
 if(mesh){mesh.position.set(a.x,lift11(a),a.z);mesh.rotation.y=a.r*Math.PI/2}
 gl.shadowMap.needsUpdate=true;highlight11();ui11();render11()
}
window.addEventListener('resize',()=>{if(studio)requestAnimationFrame(render11)})
window.addEventListener('keydown',e=>{
 if(!studio||D.open||$('#lab10')?.open)return
 let key=e.key.toLowerCase()
 if(key==='f2')return
 e.stopImmediatePropagation()
 if(key==='escape')action11('exit')
 if(key==='enter'&&studio.road){e.preventDefault();confirma22()}
 if(key==='r')action11(studio.plan?'rotate12':'rot')
 if(key==='delete'&&studio.plan)action11('remove12')
 if(e.ctrlKey&&key==='z'){e.preventDefault();undo11(e.shiftKey)}
 if(e.ctrlKey&&key==='y'){e.preventDefault();undo11(true)}
 let a={arrowleft:[-1,0],arrowright:[1,0],arrowup:[0,-1],arrowdown:[0,1]}[key]
 if(a){e.preventDefault();action11('shift',...a)}
},true)
function b11(label,cmd,k='',v='',cls='',lock=false,title=''){
 return '<button type="button" data-do="'+cmd+'" data-key="'+k+'" data-val="'+v+'" class="'+cls+'" '+(lock?'disabled':'')+(title?' title="'+title+'" aria-label="'+title+'"':'')+'>'+label+'</button>'
}
const ib11=(i,c,k='',tip='')=>b11(icon(i),c,k,'','ib',false,tip)
function choices11(){
 if(studio.tab==='passa')return painel28()
 let t=studio,d=s.design,[name,ic,,hint,fields]=panels11[t.tab]
 let html='<small>Estrutura e acabamento</small><h2>'+name+'</h2><p>'+hint+'</p>'
 if(s.blocks)html=(t.soAltar?'':b11(icon('blocks')+'Montar blocos','view','plan','','full11'))+'<h2>'+name+'</h2><p>Acabamentos da estrutura. A mobília é colocada depois da implantação.</p>'
 if(!s.blocks&&t.tab==='nave'){
 let n=d.width+d.lengthN+d.bay
 html+='<div class=level11><b>Nível '+(s.stage+1)+' · '+levels[s.stage]+'</b><div class=progress11>'+[0,1,2,3].map(i=>'<i class="'+(s.stage>=i?'on':'')+'"></i>').join('')+'</div>'+(!bloqueado13(3)?'Todos os blocos liberados.':'Amplie mais '+([1,3,5][s.stage]-n)+' bloco(s) para liberar '+['a sacristia e a torre.','o coro e a cúpula.','o tríptico e as torres gêmeas.'][s.stage])+'</div>'
 }
 if(!s.blocks&&t.tab==='nave')html+='<div class="prs11">'+b11('Capela rural','preset',0)+b11('Igreja clássica','preset',1)+'</div>'
 if(t.soAltar)html+='<p class=aviso27>'+icon('info')+'Aqui muda só o altar. As peças com cadeado pedem uma igreja maior: use Construir e depois Reformar a igreja.</p>'
 if(t.tab==='altar')html+='<div class="prs11">'+b11('Madeira simples','preset',2)+b11('Altar-mor','preset',3,'','',bloqueado13(3),livre13()?'Altar-mor':'Requer nível 4')+'</div>'
 for(let [key,title,opts,prices,req] of fields){
 if(s.blocks&&['width','lengthN','bay','wing','flank','rear'].includes(key))continue
 let why=dependency11(key,d)
 html+='<div class=opt11><strong>'+title+'</strong><p class=info16>'+info16(field16[key]?.[0])+'</p>'+(why?'<p>'+why+'</p>':'')+'<div>'+opts.map((n,i)=>{
 const bl=s.blocks&&pecas30[key]
 let selected=i===(bl?conta30(key):d[key]||0),reqs=req?.[i]||0,disabled=bloqueado13(reqs),original=bl?conta30(key,t.original12||s.blocks,t.original):t.original[key]||0
 let cost=bl?custo30(key,i):invoice11(t.original,{...d,[key]:i}).find(([line])=>line===title+' · '+n)?.[1]||0
 let swatches={wall:walls,glass:glass11.map(v=>v[0]),tile:tiles11,wood:woods,stucco:colors11,floor:[0xdac298,0xdcdace,0xb97752],mensa:[timber,ivory11,0xa67836,0x425f59],cloth:[0xfdf9ee,0x812c41,0xd7ad60],deck:[0xcfba98,0xe5dfd4,0x778780]}
 let swatch=swatches[key]?.[i]
 return b11((swatch?'<i class=sw11 style="background:#'+swatch.toString(16).padStart(6,'0')+'"></i>':'')+n+'<em>'+(disabled?icon('lock')+' Nível '+(reqs+1):why?'—':i===original?'Atual':cost?cash(cost):'Sem custo')+'</em>','choose',key,i,selected?'sel11':'',!!why||disabled,field16[key]?.[i+1]?n+': '+field16[key][i+1]:'')
 }).join('')+'</div>'+(n30=>field16[key]?.[n30+1]?'<p class=pick16><b>'+opts[n30]+'.</b> '+field16[key][n30+1]+'</p>':'')(s.blocks&&pecas30[key]?conta30(key):d[key]||0)+'</div>'
 }
 return html
}
function preset11(i){
 let d=base11()
 mark11()
 if(i===0)Object.assign(d,{pitch:0,tile:0,stucco:1,tower:0,portal:0,rear:0,clock:0,height:0,spire:0,bell:0,glass:0,pattern:0,wall:0,dome:0,columns:0,loft:0})
 if(i===1)Object.assign(d,{width:3,lengthN:3,bay:1,rail:2,pitch:1,tile:1,stucco:0,tower:2,portal:2,rear:1,height:1,spire:1,clock:1,bell:1,glass:3,pattern:2,window:2,pane:2,deck:1,apse:2,dome:2,wood:2,wall:1})
 if(i===2)Object.assign(d,{mensa:0,screen:0,cloth:0,saints:0,stands:0,lights:0,flowers:0})
 if(i===3&&!bloqueado13(3))Object.assign(d,{mensa:3,screen:3,cloth:1,saints:2,stands:2,lights:2,flowers:1,sacras:2})
 structure11(d);studio.plan=false;studio.view=i<2?'out':'altar';draw11(true)
}
function shifts11(){
 return '<div class=shift11>'+b11(icon('arrow-left'),'shift',-1,0,'ib')+b11(icon('arrow-up'),'shift',0,-1,'ib')+b11(icon('arrow-down'),'shift',0,1,'ib')+b11(icon('arrow-right'),'shift',1,0,'ib')+b11(icon('rotate-cw')+'90°','rot')+'</div>'+b11('Passo de '+studio.snap.toLocaleString('pt-BR')+' m','snap','','','full11')
}
function location11(){
 let a=church(),[x,z]=half()
 return '<small>Etapa 2 de 2</small><h2>Implantação</h2><p>Toque no terreno para levar a igreja até lá. Arraste para ajustar e use R para girar. A seta marca a entrada.</p>'+stat11(a)+shifts11()+b11('Encontrar posição livre','find','','','full11')+lots11()+'<div class=opt11><strong>Pedido da obra</strong>'+compact12().map(([l,c])=>'<div class=ln11><span>'+l+'</span><b>'+cash(c)+'</b></div>').join('')+'</div>'
}
function stat11(a){
 return '<div class="stat11"><span>'+['Sul','Leste','Norte','Oeste'][a.r]+' · '+a.r*90+'°</span><span>X '+ +a.x.toFixed(2)+'　Z '+ +a.z.toFixed(2)+'</span></div>'
}
function ui11(){
 if(studio.mode==='objects')return dockUi15()
 const t=studio,objects=t.mode==='objects',area=objects||t.place,price=total11(),error=error11(),a=selected11()
 if(!$('#look11')){
 t.doc.innerHTML='<div id=look11></div><div id=plan11 hidden></div><div id=bar11></div><div id=rail11></div><div id=side11></div><div id=control11></div><div id=bottom11></div>'
 let el=$('#look11')
 el.oncontextmenu=e=>e.preventDefault()
 el.onpointerdown=grab11;el.onpointermove=drag11;el.onpointerup=release11;el.onpointercancel=()=>{t.drag=null;if(t.stroke){t.stroke=null;draw11()}}
 el.onwheel=e=>{e.preventDefault();zoom11(Math.exp(e.deltaY*.001))}
 }
 let plan=$('#plan11');plan.hidden=!t.plan;if(t.plan&&!s.blocks)plan.innerHTML=plan11()
 let prev=$('#side11'),scroll=t.histScroll??prev.scrollTop;t.histScroll=null
 let [w,d]=half()
 $('#bar11').innerHTML='<div class=brand11>'+icon(objects?'armchair':'church')+'<div><small>Santa Luzia</small><b>'+(objects?'Decoração':'Ateliê de arquitetura')+'</b></div></div><div class=meta11>Nível '+(s.stage+1)+' / 4　·　'+w*2+' × '+d*2+' m　·　'+capacity()+' lugares</div><div class=barActions11>'+b11(icon('undo-2'),'undo','','','ib',!t.hist.length,'Desfazer')+b11(icon('redo-2'),'redo','','','ib',!t.future.length,'Refazer')+ib11('x','exit','','Sair')+'</div>'
 $('#rail11').innerHTML=t.place?b11(icon('arrow-left')+'Projeto','return'):objects?cat11():Object.entries(panels11).filter(([k])=>!t.soAltar||k==='altar').map(([k,[label,i]])=>b11(icon(i)+label,'tab',k,'',t.tab===k?'sel11':'')).join('')
 prev.innerHTML=t.place?location11():objects?items11():choices11()
 prev.scrollTop=scroll
 $('#control11').innerHTML='<div class=toggle11>'+(!area?[...(t.soAltar?[['in','Interior']]:[['plan','Montar blocos'],['in','Interior'],['out','Exterior']]),...(t.tab==='altar'?[['altar','Altar']]:[])].map(([v,l])=>b11(l,'view',v,'',(t.plan?'plan':t.view)===v?'sel11':'')).join(''):b11(icon('grid-3x3')+'Grade','grid','','',t.grid?'sel11':''))+'</div><div class=cam11>'+ib11('rotate-ccw','turn',-1,'Girar câmera')+ib11('rotate-cw','turn',1,'Girar câmera')+ib11('minus','zoom',1.2,'Afastar')+ib11('plus','zoom',.83,'Aproximar')+ib11('scan','top','','Ver de cima')+ib11('focus','home','','Centralizar')+(t.view!=='out'&&!t.plan&&!area&&temParedes34()?botao34():'')+'</div>'
 let action=objects?'Confirmar objetos':t.place?'Confirmar e construir':story14().house?'Escolher o lugar':'Aplicar'
 $('#bottom11').innerHTML='<div class="hint11 '+(error?'bad11':'')+'">'+(error||(!canPay(price)?'Saldo insuficiente':t.place?'Posição livre. Confira a entrada.':t.isolate?'Vista da peça · arraste para girar.':objects?a?'Arraste a peça ou toque no piso.':'Selecione uma peça ou escolha no catálogo.':t.plan?'Selecione os blocos ou use + para ampliar a planta.':dica36('Um dedo gira · dois dedos aproximam e movem','Arraste para girar · roda para zoom · Shift para deslocar')))+'</div>'+b11('<small>Orçamento · '+(livre13()?'∞':cash(s.funds))+'</small>'+cash(price)+icon('chevron-up'),'invoice','','','bill11')+b11(action+icon('arrow-right'),'buy','','','go11',!!error||!canPay(price))
 icons();if(t.plan&&s.blocks){boardUI12();prev.scrollTop=scroll}
 if(t.mode==='structure'&&s.blocks&&!t.place&&!t.plan){
 $('#bar11 .meta11').textContent='Estrutura · '+area12()+' m² · nível '+(s.stage+1)
 if(t.tab==='sac'&&!get12('sac'))prev.innerHTML=b11('Encaixar sacristia','view','plan','','full11')+'<p>Arraste uma sacristia até a lateral ou os fundos.</p>'
 }
 if(livre13()){
 $('#bar11 .meta11').textContent='∞ Tudo liberado · '+(s.blocks?area12()+' m²':w*2+' × '+d*2+' m')
 $('#bottom11 .bill11 small').textContent='Sem débito · estimativa'
 }
 if(t.road)$('#bottom11 .hint11').textContent='Arraste para traçar. Os obstáculos ficam livres.'
}

// Planta cotada. Os encaixes usam as mesmas medidas do cenário e das colisões.
function plan11(){
 let t=studio,[w,d]=half(),z=line11(),ext=wing11(),k=740/(2*d+10+(ext?.D||0)),top=123+(ext?.D||0)*k
 k=Math.min(k,650/(2*w+4))
 let X=x=>500+x*k,Y=v=>top+(v+d)*k
 function box(x,y,W,H,c,r=0,b='#445954',l=1){
 return '<rect x="'+X(x)+'" y="'+Y(y)+'" width="'+W*k+'" height="'+H*k+'" rx="'+r+'" fill="'+c+'" stroke="'+b+'" stroke-width="'+l+'"/>'
 }
 function textAt(x,y,label,sz=16,c='#29433d'){
 return '<text x="'+X(x)+'" y="'+Y(y)+'" fill="'+c+'" font-size="'+sz+'" text-anchor="middle">'+label+'</text>'
 }
 function link(x,y,label,cmd,key,v='',enabled=true){
 let width=label.length*10+30
 return '<g class="tag11" '+(enabled?'data-do="'+cmd+'" data-key="'+key+'" data-val="'+v+'"':'')+'><rect x="'+(X(x)-width/2)+'" y="'+(Y(y)-17)+'" width="'+width+'" height="34" rx="17" fill="'+(enabled?'#29483f':'#ad9873')+'"/>'+textAt(x,y+6/k,label,17,'#fff8ed')+'</g>'
 }
 let dsg=s.design,S='<svg viewBox="0 0 1000 800" xmlns="http://www.w3.org/2000/svg"><defs><pattern id="quad11" patternUnits="userSpaceOnUse" width="'+k+'" height="'+k+'"><path d="M 0 '+k+' L0 0 '+k+' 0" stroke="#c3c0ad" stroke-width="1.5" fill="none"/></pattern></defs><rect width="1000" height="800" fill="url(#quad11)"/>'
 S+=box(-w,-d,w*2,d*2,'#f4ebd9',3,'#304a42',6)+box(-w,-d,2*w,deck11(),'#ddc598',2)
 if(ext){
 S+=box(ext.x-ext.W/2,-d-ext.D,ext.W,ext.D,'#b7c7b3',2,'#304a42',5)+box(ext.door-.81,-d-.114,1.62,.25,'#b7c7b3',0,'none')
 S+=link(ext.x,ext.z,'Sacristia','tab','sac')
 }
 if(dsg.loft)S+=box(-w,d-2.64,2*w,2.64,'#d4c2ad')
 for(let a of s.items.filter(inside)){
 let [W,H]=size(a)
 S+=box(a.x-W/2,a.z-H/2,W,H,a.type==='altar'?'#774932':'#b89168',2)
 }
 for(let y of panes11())for(let j of [-1,1])S+=box(w*j-.14,y-paneW11()/2,.28,paneW11(),'#7094a8')
 S+=box(-1.236,d-.083,2.472,.278,'#e6d8b6',0,'none')
 S+=textAt(0,d+.996,'Entrada',16)+textAt(0,-d-(ext?.D||0)-.794,2*w+' m',18)
 S+=textAt(-w-1.6,.73,2*d+' m',18)
 S+=link(0,altar11().z,'Altar','tab','altar')+link(-w-1.694,-d+1.86,'Presbitério','tab','pres')
 S+=link(0,(z+d)/2,'Capela','tab','nave')
 if(!ext)S+=link(0,-d-2.26,!bloqueado13(1)?'＋ Sacristia':'Sacristia · N2','choose','wing',1,!bloqueado13(1))
 if(dsg.width<3)S+=link(w+3.11,0,'＋ 3 m','choose','width',dsg.width+1)
 if(dsg.lengthN<3)S+=link(0,d+2.64,'＋ 4 m','choose','lengthN',dsg.lengthN+1)
 if(dsg.bay<2)S+=link(w+2.53,-d+1.86,'＋ 1 m','choose','bay',dsg.bay+1)
 S+=link(-w-1.762,d-1.11,dsg.loft?'Coro alto':!bloqueado13(2)?'＋ Coro':'Coro · N3',dsg.loft?'tab':'choose',dsg.loft?'upper':'loft',1,!bloqueado13(2))
 return S+'</svg>'
}
