// O ano litúrgico tradicional, como se celebrava antes de 1955: tempos, cores, festas mais comuns e o padroeiro escolhido.
// Cores: 0 branco, 1 verde, 2 vermelho, 3 roxo, 4 rosa, 5 preto.
const nomeCor45=['Branco','Verde','Vermelho','Roxo','Rosa','Preto'],tinta45=['#f6efdd','#2c7a62','#b2343c','#6a4583','#d18a96','#2b2c36']
// g: 4 as maiores solenidades, 3 primeira classe, 2 festas conhecidas, 1 comemorações.
const fixas45=[
 [1,1,'Circuncisão do Senhor',0,3],[1,6,'Epifania do Senhor',0,3],[1,20,'São Sebastião',2,2],[2,2,'Purificação de Nossa Senhora',0,2,'Bênção das velas'],[2,3,'São Brás',2,1,'Bênção das gargantas'],[2,11,'Nossa Senhora de Lourdes',0,2],
 [3,19,'São José',0,3],[3,25,'Anunciação de Nossa Senhora',0,3],[5,3,'Invenção da Santa Cruz',2,2],[5,13,'Nossa Senhora de Fátima',0,1],[6,13,'Santo Antônio de Pádua',0,2],[6,24,'Natividade de São João Batista',0,3],[6,29,'São Pedro e São Paulo',2,3],
 [7,1,'Preciosíssimo Sangue',2,2],[7,2,'Visitação de Nossa Senhora',0,2],[7,16,'Nossa Senhora do Carmo',0,2],[7,26,'Sant’Ana',0,2],[8,6,'Transfiguração do Senhor',0,2],[8,10,'São Lourenço',2,1],[8,15,'Assunção de Nossa Senhora',0,3],[8,22,'Imaculado Coração de Maria',0,2],
 [9,3,'São Pio X',0,2],[9,8,'Natividade de Nossa Senhora',0,2],[9,14,'Exaltação da Santa Cruz',2,2],[9,15,'Sete Dores de Nossa Senhora',0,2],[9,29,'São Miguel Arcanjo',0,3],[10,3,'Santa Teresinha',0,2],[10,4,'São Francisco de Assis',0,2],[10,7,'Nossa Senhora do Rosário',0,2],[10,12,'Nossa Senhora Aparecida',0,3],
 [11,1,'Todos os Santos',0,3],[11,21,'Apresentação de Nossa Senhora',0,1],[11,22,'Santa Cecília',2,1],[12,8,'Imaculada Conceição',0,3],[12,13,'Santa Luzia',2,2],[12,24,'Vigília do Natal',3,2],[12,25,'Natal do Senhor',0,4],[12,26,'Santo Estêvão',2,2],[12,27,'São João Evangelista',0,2],[12,28,'Santos Inocentes',3,2],[12,29,'Quinto dia da oitava do Natal',0,1],[12,30,'Sexto dia da oitava do Natal',0,1],[12,31,'São Silvestre',0,1]]
// Festas contadas a partir da Páscoa.
const moveis45=[
 [-63,'Domingo da Septuagésima',3,2],[-56,'Domingo da Sexagésima',3,2],[-49,'Domingo da Quinquagésima',3,2],[-46,'Quarta-feira de Cinzas',3,3,'Imposição das cinzas'],[-42,'1º Domingo da Quaresma',3,3],[-35,'2º Domingo da Quaresma',3,3],[-28,'3º Domingo da Quaresma',3,3],[-21,'4º Domingo da Quaresma, Laetare',4,3],[-14,'Domingo da Paixão',3,3,'As imagens são cobertas de roxo'],[-9,'Sete Dores de Nossa Senhora',0,2],
 [-7,'Domingo de Ramos',3,4,'Bênção dos ramos e procissão'],[-6,'Segunda-feira Santa',3,3],[-5,'Terça-feira Santa',3,3],[-4,'Quarta-feira Santa',3,3],[-3,'Quinta-feira Santa',0,4,'Procissão ao altar do Santíssimo e desnudação dos altares'],[-2,'Sexta-feira Santa',5,4,'Missa dos Pré-santificados e adoração da Cruz'],[-1,'Sábado de Aleluia',3,4,'Fogo novo, doze profecias e Missa da Ressurreição'],
 [0,'Páscoa da Ressurreição',0,4,'A festa dura oito dias'],[1,'Segunda-feira da oitava da Páscoa',0,3],[2,'Terça-feira da oitava da Páscoa',0,3],[3,'Quarta-feira da oitava da Páscoa',0,3],[4,'Quinta-feira da oitava da Páscoa',0,3],[5,'Sexta-feira da oitava da Páscoa',0,3],[6,'Sábado in Albis, oitava da Páscoa',0,3],[7,'Domingo in Albis, oitavo dia da Páscoa',0,3],[14,'2º Domingo depois da Páscoa, Bom Pastor',0,2],[39,'Ascensão do Senhor',0,4,'Apaga-se o círio pascal'],[48,'Vigília de Pentecostes',2,2],[49,'Pentecostes',2,4],[50,'Segunda-feira da oitava de Pentecostes',2,3],[51,'Terça-feira da oitava de Pentecostes',2,3],[52,'Quarta-feira das Têmporas, oitava de Pentecostes',2,3],[53,'Quinta-feira da oitava de Pentecostes',2,3],[54,'Sexta-feira das Têmporas, oitava de Pentecostes',2,3],[55,'Sábado das Têmporas, oitava de Pentecostes',2,3],[56,'Santíssima Trindade',0,3],[60,'Corpus Christi',0,4,'Procissão com o Santíssimo'],[68,'Sagrado Coração de Jesus',0,3]]
const NOSSA45=[['aparecida','Nossa Senhora Aparecida',10,12,'maria'],['conceicao','Nossa Senhora da Conceição',12,8,'maria'],['rosario','Nossa Senhora do Rosário',10,7,'maria'],['carmo','Nossa Senhora do Carmo',7,16,'maria'],['dores','Nossa Senhora das Dores',9,15,'maria'],['gloria','Nossa Senhora da Glória',8,15,'maria'],['fatima','Nossa Senhora de Fátima',5,13,'fatima'],['lourdes','Nossa Senhora de Lourdes',2,11,'maria'],['socorro','Nossa Senhora do Perpétuo Socorro',6,27,'maria'],['auxiliadora','Nossa Senhora Auxiliadora',5,24,'maria'],['guadalupe','Nossa Senhora de Guadalupe',12,12,'maria'],['candeias','Nossa Senhora das Candeias',2,2,'maria']]
const SANTOS45=[['luzia','Santa Luzia',12,13,'',2],['jose','São José',3,19,'jose'],['antonio','Santo Antônio',6,13,'antonio'],['miguel','São Miguel Arcanjo',9,29,'miguel'],['teresinha','Santa Teresinha',10,3,'teresinha'],['coracao','Sagrado Coração de Jesus',0,68,'coracao'],['sebastiao','São Sebastião',1,20,'',2],['joao','São João Batista',6,24,''],['pedro','São Pedro',6,29,'',2],['ana','Sant’Ana',7,26,''],['rita','Santa Rita de Cássia',5,22,''],['francisco','São Francisco de Assis',10,4,''],['benedito','São Benedito',10,5,''],['piox','São Pio X',9,3,''],['barbara','Santa Bárbara',12,4,'',2]]
const todos45=[...NOSSA45,...SANTOS45],padroeiro45=()=>{const q=todos45.find(q=>q[0]===(s.ch?.padroeiro||'luzia'))||SANTOS45[0];return {k:q[0],n:q[1],m:q[2],d:q[3],img:q[4],cor:q[5]||0,ela:/^(Nossa|Santa|Sant’Ana)/.test(q[1])}}
const quando45=q=>q[2]?new Date(2026,q[2]-1,q[3],12).toLocaleDateString('pt-BR',{day:'numeric',month:'long'}):'Sexta-feira depois da oitava de Corpus Christi'

const cache45=new Map()
// Festas menores que cedem o lugar ao domingo e ficam só como comemoração.
const duplex45=['Nossa Senhora de Lourdes','Santo Antônio de Pádua','Nossa Senhora do Carmo','Santa Teresinha','São Francisco de Assis','São Pio X','Santa Luzia','São Sebastião']
function ano45(y){
 const pk=padroeiro45().k,ck=y+pk;if(cache45.has(ck))return cache45.get(ck)
 const p=indice41(y,...pascoa41(y)),N=indice41(y,11,25),sem=d=>((d%7)+7)%7,adv=N-(sem(N)||7)-21,I=(m,d)=>indice41(y,m-1,d),M=new Map(),com=new Map(),reza=d=>d>=p-7&&d<=p+7
 const poe=(d,f)=>{const v=M.get(d);if(!v||f.g>v.g)M.set(d,v?{...f,c2:v.n}:f);else v.c2=v.c2?v.c2+' e '+f.n:f.n}
 for(const [k,n,c,g,o] of moveis45)poe(p+k,{n,c,g,o,k})
 for(let i=0;i<4;i++)poe(adv+i*7,{n:(i+1)+'º Domingo do Advento'+(i===2?', Gaudete':''),c:i===2?4:3,g:3})
 {const e=I(1,6),sf=e+(7-sem(e)||7);poe(sf,{n:'Sagrada Família',c:0,g:2})}
 {const f=I(10,31);poe(f-sem(f),{n:'Cristo Rei',c:0,g:4})}
 // As festas de primeira classe que caem num dia impedido passam para o próximo dia livre.
 const muda=(d,f)=>{let e=d;if(reza(d)&&f.g>1)e=p+8;for(let q=0;q<9;q++){const v=M.get(e);if(!v||v.g<f.g)break;if(v.g>=3)e++;else break}poe(e,e===d?f:{...f,mudou:d})}
 const pad=padroeiro45(),pd=pad.m?I(pad.m,pad.d):p+68
 for(const [m,d,n,c,g,o] of fixas45){const i=I(m,d),f={n,c,g,o};if(i===pd)continue;if(reza(i)&&g<3)continue;if(sem(i)===0&&!M.has(i)&&(g===1||duplex45.includes(n))){com.set(i,n);continue};g>=3?muda(i,f):M.get(i)?.g>=3?poe(i,f):poe(i,f)}
 {let f=I(11,2);if(sem(f)===0)f++;poe(f,{n:'Fiéis Defuntos',c:5,g:3,o:'Missa de réquiem com o catafalque',k:'finados'})}
 {const v=M.get(pd);if(pad.m&&reza(pd)||v&&v.g===4&&pad.m)muda(pd,{n:pad.n,c:pad.cor,g:3,pad:1});else M.set(pd,{n:pad.n,c:pad.cor,g:4,pad:1,...(v&&v.n!==pad.n&&pad.k!=='coracao'?{c2:v.n}:{})})}
 let festa=null;for(const [d,f] of M)if(f.pad)festa=d
 const tempo=d=>{
 if(d<I(1,14))return ['Natal',0];if(d<p-63)return ['Depois da Epifania',1];if(d<p-46)return ['Septuagésima',3];if(d<p-14)return ['Quaresma',3];if(d<p-7)return ['Paixão',3];if(d<p)return ['Semana Santa',3]
 if(d<p+49)return ['Páscoa',0];if(d<p+56)return ['Oitava de Pentecostes',2];if(d<adv)return ['Depois de Pentecostes',1];if(d<N)return ['Advento',3];return ['Natal',0]}
 const r={y,p,adv,N,pd:festa,M,com,tempo};cache45.set(ck,r);return r
}
const lit45=(d=s.day)=>{const a=ano45(date(d).getFullYear()),f=a.M.get(d),[t,c]=a.tempo(d);return {t,com:a.com.get(d),c:f?f.c:c,f,rel:d-a.p,a,n:f?f.n:d%7===0?domingo45(d,a,t):''}}
function domingo45(d,a,t){
 if(t==='Depois da Epifania'||t==='Natal'&&d<a.p){const e=indice41(a.y,0,6),n=Math.ceil((d-e)/7);return n>0?n+'º Domingo depois da Epifania':'Domingo do Natal'}
 if(t==='Páscoa'){const n=(d-a.p)/7-1;return d-a.p===42?'Domingo depois da Ascensão':n+'º Domingo depois da Páscoa'}
 if(t==='Depois de Pentecostes'){const n=(d-a.p-49)/7,u=a.adv-7;return d===u?'Último Domingo depois de Pentecostes':n+'º Domingo depois de Pentecostes'}
 return t==='Natal'?'Domingo na oitava do Natal':'Domingo'
}
feast=d=>{const f=lit45(d).f;return f&&f.g>=2?f.n:''}
Elenco.corDoDia=dt=>lit45(Math.round((dt-date(0))/864e5)).c
// Rito em curso: troca a cor dos paramentos sem mexer na escolha do jogador.
let rito45=null
{const r=Elenco.roupa;Elenco.roupa=function(...a){const o=r(...a);return rito45?.cor!=null?{...o,cor:rito45.cor}:o}}
// Partes que a Missa do dia não tem: sem Glória nos tempos de penitência, sem Credo nos dias comuns.
function semPartes45(d=s.day){
 const l=lit45(d),x=new Set(),dom=d%7===0
 if(l.rel===-1||l.rel===-3)return new Set(['credo'])
 if(l.c===3||l.c===4||l.c===5)x.add('gloria')
 if(l.c===5||!(dom||l.f&&l.f.g>=3))x.add('credo')
 return x
}
const dataLit45=()=>{const l=lit45(),dom=l.n;return (dom?dom+' • ':'')+(l.t==='Páscoa'||l.t==='Natal'?'Tempo da ':'')+l.t}

/* ---------- O padroeiro ---------- */
function escolhePadroeiro45(volta){
 const at=s.ch.padroeiro||'luzia',grade=l=>'<div class=pad45>'+l.map(q=>btn(Acervo48.retrato(q[0])+'<span><b>'+q[1]+'</b><small>'+quando45(q)+'</small></span>'+(q[0]===at?icon('check'):''),()=>confirma45(q,volta),q[0]===at?'on':'')).join('')+'</div>'
 sheet15('v15-pad v41','O padroeiro da capela','<p class=lead41>Escolha a quem a capela será dedicada. No dia da festa há Missa cantada, procissão e, nove dias antes, começa a novena.</p><h3>Nossa Senhora</h3>'+grade(NOSSA45)+'<h3>Santos</h3>'+grade(SANTOS45)+(volta?btn('Voltar',volta,''):''))
}
function confirma45(q,volta){
 if(s.ch.novena?.n>0)return note('Termine a novena antes de mudar o padroeiro.')
 const ano=s.ch.padroeiro41;if(!livre13()&&ano!=null&&s.day-ano<365&&q[0]!==(s.ch.padroeiro||'luzia'))return note('A capela já foi dedicada este ano. Dá para mudar depois de '+fmt(ano+365)+'.')
 s.ch.padroeiro=q[0];s.ch.padroeiro41=s.day;delete s.ch.novena;cache45.clear();for(const k in datasCache41)delete datasCache41[k];sound15('level');save();hud()
 sheet15('v15-small v41','Capela dedicada','<div class=premio41>'+Acervo48.retrato(q[0],true)+'<h3>'+q[1]+'</h3><p>Festa: '+quando45(q)+'</p></div>'+btn('Continuar',()=>volta?volta():D.close(),'gold'))
}
const fotos45={}
// Retrato da imagem do santo, feito uma vez com a mesma escultura do altar.
function foto45(k){
 if(fotos45[k])return fotos45[k]
 try{const w=150,r=foto45.r??=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});r.setSize(w,w,false);const c=new T.Scene(),l=new T.DirectionalLight(0xfff0d8,2.2);l.position.set(-2,3,4);c.add(l,new T.HemisphereLight(0xffffff,0xd9b48f,1.7))
 const g=santos19.geo(k,0),m=new T.Mesh(g,g.userData.finish),b=g.boundingBox;c.add(m);const h=b.max.y-b.min.y,o=new T.OrthographicCamera(-h*.34,h*.34,h*.34,-h*.34,.1,20);o.position.set(0,b.max.y-h*.27,8);o.lookAt(0,b.max.y-h*.27,0);r.render(c,o);return fotos45[k]=r.domElement.toDataURL('image/png')}catch(e){return ''}
}

/* ---------- Datas do ano na agenda ---------- */
const datas45a=datas41;datas41=function(y){
 const l=datas45a(y);if(l.pronto45)return l;const a=ano45(y),q=l.findIndex(q=>q.k==='luzia'+y),pd=padroeiro45(),fora=k=>{const i=l.findIndex(q=>q.k===k+y);return i>=0?l[i]:null}
 if(q>=0)l[q]={k:'luzia'+y,nome:'Festa de '+pd.n,ev:'Festa da padroeira',d:a.pd}
 const j=fora('aparecida');if(j&&pd.k==='aparecida')l.splice(l.indexOf(j),1)
 l.sort((u,v)=>u.d-v.d);l.pronto45=true;return l
}
const ano45a=ano41;ano41=function(){
 const y=date(calSelected).getFullYear();return '<div class=leg45>'+btn(icon('church')+'<span>Calendário da Igreja</span>',()=>calendario45(y),'gold')+btn(icon('flower-2')+'<span>'+padroeiro45().n+'</span>',()=>escolhePadroeiro45(()=>calendarPage()),'')+'</div>'+ano45a()
}

/* ---------- Calendário da Igreja: consulta do jogador e conferência no modo desenvolvedor ---------- */
let mesCal45=null,diaCal45=null
function calendario45(y=date().getFullYear(),dev=false){
 if(mesCal45==null||mesCal45.y!==y)mesCal45={y,m:y===date().getFullYear()?date().getMonth():0}
 const refaz=Y=>dev?painel31():calendario45(Y);if(!dev)s.ch.viu45=1
 const m=mesCal45.m,a=ano45(y),i0=indice41(y,m,1),n=new Date(y,m+1,0).getDate(),vai=x=>{const t=new Date(y,m+x,1);mesCal45={y:t.getFullYear(),m:t.getMonth()};diaCal45=null;refaz(t.getFullYear())}
 let h='<div class=nav15>'+btn(icon('chevron-left'),()=>vai(-1),'ghost15')+'<b>'+cap41(new Date(y,m,1).toLocaleDateString('pt-BR',{month:'long',year:'numeric'}))+'</b>'+btn(icon('chevron-right'),()=>vai(1),'ghost15')+'</div>'
 h+='<div class=cal45>'+['D','S','T','Q','Q','S','S'].map(t=>'<i>'+t+'</i>').join('')+'<u></u>'.repeat(new Date(y,m,1).getDay())
 for(let k=0;k<n;k++){const d=i0+k,l=lit45(d);h+=btn('<b>'+(k+1)+'</b><small>'+(l.f?l.f.n:'')+'</small>',()=>{diaCal45=d;refaz(y)},'cd45 c'+l.c+(l.f?' g'+l.f.g:'')+(d===diaCal45?' sel':'')+(d===s.day?' hoje':''))}
 h+='</div><div class=cores45>'+nomeCor45.map((t,i)=>'<span><i style="background:'+tinta45[i]+'"></i>'+t+'</span>').join('')+'</div>'
 if(diaCal45!=null){const l=lit45(diaCal45),x=semPartes45(diaCal45),esp=esp45(diaCal45)
 h+='<section class="panel15 ficha45"><small>'+cap41(date(diaCal45).toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long',year:'numeric'}))+'</small><h3>'+(l.n||'Dia comum')+'</h3><p><b>Tempo:</b> '+l.t+'<br><b>Cor:</b> '+nomeCor45[l.c]+(l.f?.c2||l.com?'<br><b>Comemora também:</b> '+(l.f?.c2||l.com):'')+(l.f?.o?'<br><b>Neste dia:</b> '+l.f.o:'')+(l.f?.mudou!=null?'<br><b>Transferida:</b> cairia em '+fmt(l.f.mudou):'')+'<br><b>Missa:</b> '+(l.rel===-2?'não há consagração; Pré-santificados':(x.has('gloria')?'sem':'com')+' Glória, '+(x.has('credo')?'sem':'com')+' Credo')+(esp?'<br><b>Cerimônia no jogo:</b> '+esp.n:'')+'</p>'+(dev?btn(icon('flag')+'Reportar este dia',()=>reportaDia45(diaCal45),'gold')+(esp?btn(icon('play')+'Jogar '+esp.n,()=>roda41('r_'+esp.k),''):''):'')+'</section>'}
 if(dev)h+='<details class=lista45><summary>'+icon('list')+'Lista completa de '+y+'</summary>'+[...a.M].filter(([d])=>date(d).getFullYear()===y).sort((u,v)=>u[0]-v[0]).map(([d,f])=>'<div><i style="background:'+tinta45[f.c]+'"></i><b>'+date(d).toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit',weekday:'short'})+'</b><span>'+f.n+(f.c2?' <em>('+f.c2+')</em>':'')+'</span>'+btn(icon('flag'),()=>reportaDia45(d),'')+'</div>').join('')+'</details>'
 if(dev)return h
 sheet15('v15-agenda v41','Calendário da Igreja','<p class=lead41>'+dataLit45()+' • paramentos: '+nomeCor45[lit45().c].toLowerCase()+'</p>'+h+btn('Voltar para a agenda',()=>calendarPage(),''))
}
function reportaDia45(d){
 const l=lit45(d);reporta41();const e=document.getElementById('rep41');if(!e)return
 e.querySelector('p').textContent='Calendário: '+date(d).toLocaleDateString('pt-BR');e.querySelector('textarea').value='No dia '+date(d).toLocaleDateString('pt-BR')+' o jogo mostra: '+(l.n||'dia comum')+', tempo '+l.t+', cor '+nomeCor45[l.c].toLowerCase()+'.\nO certo seria: '
}
