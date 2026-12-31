// Adaptador para as cenas e para a campanha de Terra de Fé.
;(function(E){
const {db}=E,cache=new Map()
function estado(){
 return s.ch.elenco??={padre:E.padre(),modelos:[0,1,1],compras:[0,1],cor:-1,variacao:{}}
}
// Os 100 fiéis são gerados juntos, para que ninguém saia repetido.
let geral=null
function geracao(){
 let gente=s.ch.people,marca=gente.map(p=>p.name).join()
 if(geral?.marca!==marca)geral={marca,lista:E.povo(gente.map((p,i)=>({id:i,nome:p.name,mulher:woman15(i),...(!acolytes15.includes(i)&&i%9===4?{crianca:true}:{})})))}
 return geral.lista
}
const jovens44={'Osvaldo Teles':54,'Anselmo Prado':49,'Dário Quintela':45,'Tião Moreira':52,'Celeste Ramires':34,'Vera Assunção':28,'Eugênio Falcão':41,'Marlene Sampaio':47,'Paulo Teixeira':23,'Rogério e Inês Prado':38,'Cecília Moura':19,'Durval Pimenta':41,'Ernesto Vilela':38,'Regina Fontes':25,'Tadeu Lacerda':16,'Odete Carvalhal':39,'Lídia Sampaio':24,'Judite Neves':21,'Clara Nunes':34,'Rogério Sales':44,'Marina Duarte':27,'Júlia Campos':19,'Cecília Prado':29,'Lúcia Amaral':33,'Ademar Silva':51,'Tobias Nunes':38,'Teresa Monteiro':36}
const velhos43={'Juvenal Barreto':68,'Iracema Leal':63,'Raimundo Sales':61,'Leonor Braga':90,'Amélia Siqueira':67,'Clemente Barros':62,'Moacir Dantas':64,'Dona Alzira':68,'Vicente Prado':72,'Seu Nicolau':61,'Joaquim Ribeiro':74,'Dona Lourdes':70,'Seu Benedito':76,'Dona Zulmira':71,'Doutor Aurélio':63,'Dona Rosa':72,'Dona Quitéria':66,'Seu Anselmo':64,'Seu Firmino':70,'Comendador Olavo':71,'Padre Inácio':74,'Cônego Eusébio':77}
// Outros padres e os rapazes com vocação.
const clero46={'Padre Estêvão':[41,2],'Padre Rafael':[28,0],'Frei Bernardo':[57,3],'Padre Tomé':[48,1]},rapaz46=n=>typeof RAP46!=='undefined'&&RAP46.includes(n)
function fiel(id){
 let info=s.ch.people[id],nome=info?.name||String(id),v=estado().variacao[id]||0,renda=estado().veus?.[id],k=id+'|'+nome+'|'+v+'|'+JSON.stringify(renda)
 if(cache.has(k))return cache.get(k)
 let mulher=info?woman15(id):/^(Maria|Ana|Helena|Clara|Beatriz|Dona|Rosa|Laura|Lúcia|Cecília|Marina|Teresa|Marlene|Iracema|Celeste|Vera|Leonor|Regina|Odete|Lídia|Judite|Amélia|Júlia)\b/i.test(nome)
 let p=info&&!v?{...geracao()[id]}:E.sorteia(id,nome,{mulher,...(info&&!acolytes15.includes(id)&&id%9===4?{crianca:true}:{})},'v'+v)
 let k9=info?acolytes15.indexOf(id):-1
 if(k9>=0)Object.assign(p,{idade:17+id%8,cabelo:[1,0,5,2,6,1][k9],barba:0,fios:[1,0,1,7,2,3][k9],pele:[1,2,5,6,0,1][k9],oculos:k9===1||k9===4?1:0,cabeca:0,acessorio:1,altura:1,crianca:false})
 if(nome==='Miguel Rocha')Object.assign(p,{idade:22,cabelo:1,fios:1,barba:0,oculos:0,cabeca:0,crianca:false})
 if(jovens44[nome])Object.assign(p,{idade:jovens44[nome],fios:[1,2,0,1][nome.length%4],oculos:nome==='Lúcia Amaral'?1:0,crianca:false});if(nome==='Bento Farias')Object.assign(p,{idade:9,crianca:true,barba:0,fios:1,oculos:0});if(velhos43[nome])Object.assign(p,{idade:velhos43[nome],fios:5,cabeca:0,crianca:false});if(/^(Mateus Figueiredo|Gabriel Martins)$/.test(nome))Object.assign(p,{idade:17,barba:0,fios:1,cabeca:0,crianca:false})
 if(/^(Padre|Frei|Cônego) /.test(nome)){Object.assign(p,{clero:1,crianca:false,cabeca:0,acessorio:0});if(clero46[nome])Object.assign(p,{idade:clero46[nome][0],barba:clero46[nome][1],fios:nome==='Frei Bernardo'?5:1,cabelo:nome==='Padre Rafael'?2:p.cabelo})}else if(!info&&rapaz46(nome))Object.assign(p,{idade:17+E.hash(nome)%5,barba:0,cabeca:0,crianca:false,cabelo:[1,0,5,2,6,1][E.hash(nome)%6],fios:[1,0,1,7,2,3][E.hash(nome+'c')%6],acessorio:0,oculos:E.hash(nome)%5===0?1:0})
 if(nome==='Helena Moreira')Object.assign(p,{idade:68,cabelo:8,fios:5,oculos:1,cabeca:0})
 if(mulher&&renda)Object.assign(p,renda)
 cache.set(k,p);return p
}
function roupa(form=s.form||0,a=estado()){
 return {cor:a.cor<0?E.corDoDia(date()):a.cor,modelo:a.modelos[form]}
}
function retrato(p,cls=''){
 let k='av'+JSON.stringify(p),url=cache.get(k)
 if(!url){
 let c=document.createElement('canvas');c.width=c.height=114
 E.render(c,p,{portrait:true,angle:.13,role:p.seed==='antonio'||p.clero?'padre':'fiel',fase:0})
 url=c.toDataURL('image/png');cache.set(k,url)
 }
 return '<span class="ava15 retrato-el '+cls+'"><img src="'+url+'" alt=""></span>'
}
function avatar(n,cls=''){
 let id=s.ch.people.findIndex(p=>p.name===n)
 return retrato(/^(Padre|Pe\.) Antônio/.test(n)?estado().padre:fiel(id<0?n:id),cls)
}
function instalar(){
 const ator=E.ator3d
 figure=ator;E.render=E.render3d;scene.onBeforeRender=E.prepara3d
 vestments=E.sacristia
 const limpar=discard
 discard=function(g){g?.traverse(m=>{m.userData.elenco?.dispose();if(m.userData.feixe)m.geometry.dispose()});limpar(g)}
 if(typeof crowdTick16==='function'){
 const tick=crowdTick16,pool=[]
 for(let m of Object.values(parts16))m.visible=false
 dress16=function(p,i,time){
 let a=pool[i]
 if(a?.g.userData.elenco.id!==p.id){
 if(a)discard(a.g)
 a=pool[i]=ator(4,p.id,folk16,true)
 }
 a.opts.covered=room||!!p.veiled;a.opts.celular=!!p.celular;a.opts.descoberto=!p.w&&(room||chapeu26(p)>=1);a.opts.chapeu=p.w?null:chapeu26(p,time);a.opts.veiling=p.state==="veu"?p.progress:null
 if(!room){const agora=performance.now()*.001;falante17(a.opts,p,Math.min(.1,agora-(p.ult17||agora)));p.ult17=agora}
 a.g.visible=true;a.g.position.set(p.x,floor9(p.x,p.z),p.z);a.g.rotation.y=p.a
 a.pose(p.kneel,1,p.bow,p.walk,p.moving);if(p.sit>.02&&p.state==='reza'){a.opts.sit=p.sit;a.opts.pray=p.id%3>0}
 if(p.state==='agua')sinalCruz31(a,p.t)
 }
 let idle=0
 crowdTick16=function(t){
 let changed=tick(t)
 if(changed)for(let i=crowd16.list.length;i<pool.length;i++)pool[i].g.visible=false
 // Sem movimento de câmera, finalizar a passada antes de entrar em repouso.
 if(!cinema&&!studio&&!workshopActive&&!D.open&&!document.hidden&&char?.visible){
 if(t-idle>=(char.userData.transition?25:150)){idle=t;return true}
 }
 return changed
 }
 E.recriar=()=>{for(let a of pool)discard(a.g);pool.length=0;crowd16.last=0;dirty=true}
 }
}
Object.assign(E,{estado,fiel,roupa,avatar,retrato,instalar})
})(Elenco)

