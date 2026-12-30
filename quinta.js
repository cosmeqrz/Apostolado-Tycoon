const $=q=>document.querySelector(q),D=$('dialog'),panel=$('#panel'),livreTeste31=new URLSearchParams(location.search).get('teste')==='tudo',key=livreTeste31?'terra_de_fe_teste':'terra_de_fe_6',icon=n=>'<i data-lucide="'+n+'"></i>',icons=()=>lucide.createIcons(),cash=n=>n.toLocaleString('pt-BR')+' D'
// Uma partida ilegível não impede o jogo de abrir. O texto original fica guardado à parte.
function stored(){
 let raw=null
 try{
 raw=localStorage.getItem(key)
 let game=JSON.parse(raw)
 if(!game||['items','land','done'].every(k=>Array.isArray(game[k])))return game
 }catch(e){console.warn('Partida ilegível',e)}
 try{if(raw)localStorage.setItem(key+'_defeito',raw)}catch(e){}
 return null
}
let s=(new URLSearchParams(location.search).get("teste")!=="inicio"&&stored())||{day:0,funds:1200,flock:8,own:false,story:0,free:false,land:[],done:[],masses:0,stage:0,altar:0,serial:10,stock:{},items:[['capela',0,-2],['altar',0,-4.8],['banco',-1.75,0],['banco',1.75,0],['banco',-1.75,2],['banco',1.75,2]].map(([type,x,z],id)=>({type,x,z,id,r:0}))}
// A autorização de teste não depende da cópia da partida ou de seu nível.
const dev13=!!new URLSearchParams(location.search).get('teste')
const livre13=()=>dev13||!!s.free
const bloqueado13=(minimo,nivel=s.stage)=>!livre13()&&minimo>nivel
const testing=new URLSearchParams(location.search).has('teste')&&!livreTeste31
function save(){
 if(studio||testing)return
 try{localStorage.setItem(key,JSON.stringify(s))}catch(e){console.warn('Partida não salva',e);note('Não foi possível salvar. Confira o espaço do navegador.')}
}
const church=()=>s.items.find(a=>a.id===0),inside=a=>!!defs[a.type][5],canPay=n=>livre13()||s.funds>=n,spend=n=>{if(!livre13())s.funds-=n},today=k=>s.done.includes(k),half=()=>dim11(),capacity=()=>s.items.filter(a=>a.type.startsWith('banco')).length*5,levels=['Capela rural','Capela restaurada','Capela ampliada','Igreja da chácara']
const defs={
 capela:['Capela',10,13,0,'church'],pomar:['Laranjeira',2.6,2.6,70,'trees'],jardim:['Canteiro de flores',3,1.3,85,'flower-2'],pedras:['Caminho de pedra',2,2,15,'footprints'],assento:['Banco de jardim',2.4,.85,65,'armchair'],poste:['Lampião',.65,.65,120,'lamp'],cruz:['Cruzeiro',1.6,1.6,180,'cross'],poco:['Poço',2.6,2.6,360,'droplets'],horta:['Horta',4,3,200,'sprout'],casa:['Casa do padre',7,6,1500,'house'],sala:['Salão de festas',10,7,2400,'school'],oficina:['Ateliê de imagens',6,5,900,'palette'],lojinha:['Lojinha',4.6,3.6,650,'shopping-bag'],
 altar:['Altar',3.5,1.5,0,'cross',1],banco:['Banco • 5 lugares',2.6,.86,95,'armchair',1],vela:['Candelabro',.55,.55,50,'flame',1],tapete:['Tapete',1.6,4,110,'scroll',1],flor:['Vaso de lírios',.7,.7,60,'flower-2',1],genuflexorio:['Genuflexório',1.2,.85,120,'armchair',1],confessor:['Confessionário',2.2,1.4,480,'door-open',1],armario:['Armário de paramentos',2.2,.94,200,'archive',1],sacristia:['Sacristia',4,3.4,780,'key',1,1],ar:['Ar-condicionado',1.15,.72,650,'wind',1,2],imagem:['Oratório',1.55,.85,340,'landmark',1,1],coro:['Coro alto',7,2.4,1600,'music',1,3]}
const lots=[[-19,19,-14,14,'Santa Luzia',4800],[-40,-19,-14,14,'Pomar dos Ipês',1800],[19,40,-14,14,'Pastagem do Cedro',2400],[-19,19,-34,-14,'Sítio da Colina',3600]]
let room=false,tool=false,edit=null,focus=null,panX=0,panZ=0,span=61,ac=0,az=0,dest=[],touched=false,hover=null,toastId,callbacks=[]
const btn=(t,f,cl='primary')=>'<button class="'+cl+'" onclick="callbacks['+(callbacks.push(f)-1)+']()">'+t+'</button>',card=(t,p)=>'<div class=card><b>'+textoXP27(t)+'</b><p>'+textoXP27(p)+'</p></div>',xbtn=f=>btn(icon('x'),f,'x')
function dropSheets15(){for(let k of [...D.classList])if(k.startsWith('v15'))D.classList.remove(k);delete D.dataset.sheet}
function modal(t,h){
 dropSheets15()
 for(let k of ['month','phone','board','puzzle'])if(!({'month':['Calendário litúrgico'],'board':['Visitas'],'puzzle':['Caminhos do bairro'],'phone':['Recados']}[k].includes(t)||false))D.classList.remove(k)
D.innerHTML='<div class=row><h2>'+t+'</h2>'+xbtn(()=>D.close())+'</div><div class=stack>'+h+'</div>';if(!D.open)D.showModal();D.scrollTop=0;icons()}
// O aviso fica acima das janelas abertas.
function note(t){
 let el=$('#msg');clearTimeout(toastId);el.textContent=t=textoXP27(t)
 try{el.popover='manual';if(el.matches(':popover-open'))el.hidePopover();if(t)el.showPopover()}catch(e){}
 toastId=setTimeout(()=>{el.textContent='';try{el.hidePopover()}catch(e){}},3200)
}
function done(t,redraw=false){save();D.close();panel.hidden=true;if(redraw)rebuild();hud();if(t)note(t)}
function size(a){let d=a.type==='capela'?half().map(n=>n*2):defs[a.type].slice(1,3);return a.r%2?d.reverse():d}
function coords(x,z,r){return [[x,z],[z,-x],[-x,-z],[-z,x]][r%4]}
function door(){let a=church(),[x,z]=coords(...(s.blocks?[entry12()[0],entry12()[1]+1.2+lance17()]:[0,half()[1]+1.2+lance17()]),a.r);return [a.x+x,a.z+z]}
function lotAt(x,z){return lots.findIndex(([l,r,t,b])=>x>=l&&x<=r&&z>=t&&z<=b)}
function owned(x,z){let i=lotAt(x,z);return i===0||s.land.includes(i)}
function valid(a){return !issue11(a)}
