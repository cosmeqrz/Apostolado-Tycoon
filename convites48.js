// Convites para a mesa, direção espiritual na varanda da chácara e vídeos gravados no celular, na capela ou diante dela.

/* ---------- A varanda da chácara ---------- */
const cerca48=(a,b,c,d)=>{const n=Math.max(1,Math.round(Math.hypot(c-a,d-b)/1.9));for(let i=0;i<=n;i++)B(a+(c-a)*i/n,.42,b+(d-b)*i/n,.13,.85,.13,0x8a5a35);for(const y of [.38,.7])beam(a,y,b,c,y,d,.055,0xa57748)}
function varanda48(){
 gl.setClearColor(0xa9bb72);B(0,-.09,0,46,.1,46,0xa9bb72);for(let i=0;i<16;i++)B(-2.62+i*.35,.0,0,.33,.06,4.5,[0xb07a4a,0xa87243,0xb8834f][i%3]);B(0,-.03,0,5.7,.08,4.7,0x8a7a62,true)
 B(0,1.4,-2.24,5.7,2.8,.14,0xf6efdf,true);B(0,.36,-2.16,5.7,.7,.03,0x5d8296);B(1.95,1.05,-2.14,.98,2.06,.05,0xfbf5e8,true);B(1.95,1.02,-2.11,.8,1.94,.05,0x5d8296,true);O(1.66,1,-2.07,.07,.07,.05,0xe0b04a)
 for(const [x,z] of [[2.72,-.6],[2.72,2.1]])B(x,1.4,z,.14,2.8,.14,0xfbf5e8,true);for(const y of [.32,.86])B(2.72,y,.75,.07,.08,2.7,0xfbf5e8,true);for(let i=0;i<9;i++)B(2.72,.58,-.35+i*.28,.05,.5,.05,0xfbf5e8)
 B(2.72,2.84,0,.16,.14,4.6,0xe9dcc2,true);B(0,2.86,-2.1,5.8,.12,.5,0xb5603f,true)
 for(const [x,z,k] of [[5.6,-3.6,1],[7.4,.4,1.15],[5,3.8,.8],[9.6,-4.6,1.25],[3.4,-5.4,1.1],[-1.4,-6.2,1.2],[-4.6,-4.6,1]])tree(x,z,k);for(let i=0;i<7;i++)hedge(3.6,-1.6+i*.62,.5)
 for(const [x,z,c] of [[-2.3,-1.9,0xd9574a],[2.3,1.9,0xf0c95a]]){C(x,.16,z,.34,.3,.34,0xb5603f,true);for(let i=0;i<6;i++)O(x+Math.cos(i)*.13,.42+.05*(i%2),z+Math.sin(i)*.13,.17,.2,.17,i%2?0x6f9a4a:c)}
}
/* ---------- À mesa com a família ---------- */
const MESA48={cafe:['Café da manhã','o café'],almoco:['Almoço','o almoço'],lanche:['Lanche da tarde','o lanche'],jantar:['Jantar','o jantar']}
const refeicao48=h=>h<10?'cafe':h<15?'almoco':h<17?'lanche':'jantar'
// Quem fala: c criança, a avó ou avô, m mãe, p pai. A primeira resposta é a melhor, a segunda serve, a terceira pesa.
const PAPO48=[
 ['c','Padre, o senhor também tinha medo do escuro?',['Tinha! Até aprender a oração do Santo Anjo. Vamos rezar juntos hoje?','Um pouquinho, como todo mundo.','Padre não tem medo de nada.']],
 ['c','Por que o senhor usa essa roupa preta comprida?',['Para que todos lembrem que pertenço a Deus. São trinta e três botões, um para cada ano de Jesus.','Porque é a roupa do padre.','Coma antes que esfrie.']],
 ['c','Eu quero ser padre! Mas a minha irmã disse que padre não pode jogar bola.',['Pode, sim! São João Bosco jogava com os meninos. Depois do café, dois contra dois?','Pode, de vez em quando.','Primeiro aprenda o catecismo.']],
 ['c','Jesus gostava de bolo?',['Ele gostava de estar à mesa com os amigos, como nós agora. Foi numa ceia que Ele nos deu a Eucaristia.','Acho que gostava, sim.','Que pergunta!']],
 ['a','No meu tempo a família rezava o terço de joelhos, depois do jantar. Hoje cada um olha para o seu telefone.',['Comecemos hoje, com uma dezena. A senhora puxa, que tem mais prática do que eu!','É uma pena. Reze a senhora por eles.','Os tempos mudaram.']],
 ['a','Guardei o véu do meu casamento. A menina quer usar na Primeira Comunhão. Pode?',['Pode e deve! Um véu que já rezou tanto vai ajudar a menina a rezar.','Pode, claro.','Um novo ficaria melhor.']],
 ['m','Tenho cinco filhos e nenhum minuto de silêncio. Quando é que eu rezo?',['Entre uma panela e outra: “Jesus, eu confio em Vós.” E dez minutos quando os pequenos dormem.','Reze quando der.','Falta organização.']],
 ['m','O meu mais velho parou de vir à Missa. Eu insisto, e ele se fecha.',['Santa Mônica chorou e rezou anos por Agostinho. Convide-o com carinho, e deixe a porta aberta. Eu rezo com a senhora.','Tenha paciência com ele.','Obrigue o rapaz a ir.']],
 ['m','Ele trabalha tanto que só vê os filhos dormindo.',['Escolham uma refeição que ninguém perde, nem por serviço. Que seja a do domingo, depois da Missa.','Converse com ele com calma.','É preciso pagar as contas.']],
 ['p','No serviço, todos falam mal da Igreja. Eu fico calado e saio com vergonha.',['Trabalhe melhor do que todos e responda uma vez só, com bondade. A sua vida fala o resto.','Peça coragem ao Espírito Santo.','Melhor ficar calado mesmo.']],
 ['p','Me ofereceram um cargo bom, mas é para trabalhar aos domingos.',['O domingo é de Deus e dos seus filhos. Peça a folga antes de aceitar. Se negarem, já sabe o que o cargo custa.','Pense bem antes de decidir.','Aceite, depois se vê.']],
 ['p','Padre, como se ensina um menino a ser homem?',['Reze de joelhos na frente dele, peça perdão quando errar e cumpra o que promete. Ele vai copiar tudo.','Com o bom exemplo.','A escola cuida disso.']]]
const BEN48=['Bénedic, Dómine, nos et hæc tua dona…','Abençoai, Senhor, a nós e a estes dons.'],GRA48=['Ágimus tibi grátias, omnípotens Deus…','Nós Vos damos graças, Deus onipotente.']
function comida48(x,z,r,q){C(x,.79,z,.3,.02,.3,0xfdfaf2,true);if(q==='almoco'||q==='jantar'){O(x-.05,.81,z,.13,.06,.12,0xf6f0dc);O(x+.06,.81,z-.03,.1,.06,.1,0x6b3f2a);O(x+.03,.81,z+.07,.09,.05,.08,0x7f9a45)}else{B(x-.02,.82,z,.15,.06,.1,0xd9a45c,true,0,.4)}C(x+.2,.84,z-.1,.075,.12,.075,q==='cafe'?0xf6f1e4:0xe7a33c,true)}
CENAS39[6]={nome:'À mesa com a família',feito:'Que mesa alegre!',dentro:true,preso:true,bot:'pe',lado:380,tam:()=>innerHeight>innerWidth?[5.9,4.6]:[7.4,4.7],centro:()=>[0,.95,-.1],
 monta(J,A){
 const c=doDia41(s.day).find(c=>c.k==='visita'&&c.q.id===J.v.id&&c.q.tipo===6),h=c?.hs[0]??11,q=J.q=refeicao48(h),L=J.lugar=(J.v.id+s.day)%3,mad=0x9b6b3a
 J.ui.querySelector('.meta39 b').textContent=MESA48[q][0]+' com a família'
 // Três lugares: a sala de jantar, a cozinha de roça e o quintal.
 if(L===2){gl.setClearColor(q==='jantar'?0x4f5f4c:0xa9bb72);start();B(0,-.06,0,40,.1,40,q==='jantar'?0x71854f:0xa9bb72);B(0,0,.1,6.6,.03,4.4,0xc9b183);tree(-2.4,-3.2,1.5);for(const [x,z,k] of [[4.4,-3.6,1.1],[6.4,-.4,1.2],[1.4,-4.6,1.2],[7.4,-4.4,1.3],[-5.4,-4.4,1.2]])tree(x,z,k);for(let i=0;i<9;i++){const x=-3+i*.75;beam(x,2.55-.28*Math.sin((i%5)/4*Math.PI),-1.75,x+.75,2.55-.28*Math.sin(((i+1)%5)/4*Math.PI),-1.75,.015,0x3a3a3a);O(x,2.46-.28*Math.sin((i%5)/4*Math.PI),-1.75,.1,.14,.1,0xffe9a8)}for(const j of [-1,1])B(j*3.05,1.3,-1.75,.1,2.6,.1,0x7a4e2e,true);cerca48(-6,-2.5,6,-2.5);B(3.1,.45,1,.7,.9,.7,0xa8623f,true);B(3.1,.95,1,.8,.08,.8,0x6a6660,true);C(3.1,1.1,1,.4,.24,.4,0x3a3a3f,true)}
 else{sala39(6.6,5,L?0xf0d9a8:0xe4e3cf,L?0x5d8296:0x9a7a55,L?[0xb5603f,0xa9583a,0xbd6c48]:undefined);start();janelaF39(-1.9,-2.5,q==='jantar');if(L){B(1.5,.5,-2.15,2.2,1,.65,0xc7684a,true);B(1.5,1.03,-2.15,2.3,.07,.72,0x4a4640,true);for(const j of [-.55,.5]){C(1.5+j,1.18,-2.15,.44,.24,.44,j<0?0x3a3a3f:0xb0533f,true);C(1.5+j,1.32,-2.15,.46,.03,.46,0x8a8a88)}B(1.5,.42,-1.81,.6,.4,.03,0x2f1d16);O(1.5,.38,-1.79,.4,.22,.05,0xf08a3a);for(let i=0;i<5;i++)C(.8+i*.33,2.05,-2.42,.2,.05,.2,[0xc98a4a,0x8a8a88][i%2],true,Math.PI/2)}else{B(1.6,.95,-2.25,1.7,1.9,.42,0x7d5636,true);for(const y of [.95,1.45])for(let i=0;i<5;i++)C(1+i*.3,y+.12,-2.05,.2,.22,.04,[0xfdfaf2,0x7fa3b8][i%2],true)}B(0,2.15,-2.46,.07,.7,.05,0x4a2f20,true);B(0,2.27,-2.46,.36,.07,.05,0x4a2f20,true);tapete39(0,.15,4.6,2.8,L?0x7a9a6a:0x8a3a40,0xd9c08a)}
 // A mesa comprida.
 B(0,.72,0,3.3,.07,1.15,mad,true);B(0,.762,0,3.34,.015,1.19,[0xfdfaf2,0xdfe9ec,0xf6e2b8][L]);for(const j of [-1,1]){B(0,.66,j*.6,3.34,.2,.01,[0xfdfaf2,0xdfe9ec,0xf6e2b8][L]);for(const k of [-1,1])B(k*1.45,.35,j*.42,.09,.7,.09,mad,true)}
 const lug=[[-1.05,-.86,0],[0,-.86,0],[1.05,-.86,0],[-1.05,.86,Math.PI],[1.05,.86,Math.PI]];for(const [x,z] of lug)comida48(x,z>0?.36:-.36,0,q);comida48(1.38,0,0,q)
 if(q==='almoco'||q==='jantar'){C(-.35,.86,0,.46,.17,.46,0x3a3a3f,true);C(-.35,.95,0,.4,.02,.4,0xf6f0dc);B(.35,.81,.02,.52,.05,.32,0xfdfaf2,true);O(.35,.9,.02,.38,.17,.22,0xb5703a,true)}else{C(-.35,.8,0,.46,.05,.46,0xfdfaf2,true);C(-.35,.88,0,.38,.13,.38,0xe0a45a,true);C(.35,.92,0,.16,.28,.16,0x5d8296,true);cone(.35,1.1,0,.15,.1,.15,0x5d8296)}O(.78,.84,.05,.2,.14,.14,0xd9a45c,true);O(.7,.84,-.12,.2,.14,.14,0xc98f48,true)
 for(const [x,z,a] of lug)local12(x,0,z,a?0:2,()=>cadeira18(0,0,0xb98a52));local12(1.98,0,0,1,()=>cadeira18(0,0,0x8a5a35));bake()
 const F=[['a',J.quem(i=>i%9!==4)],['m',J.quem(A.mulher)],['c',J.quem(A.crianca)],['p',J.quem(A.homem)],['c',J.quem(A.crianca)]];const dono=woman15(J.v.id)?1:3;if(J.v.id%9!==4)F[dono][1]=J.v.id
 J.fam=lug.map(([x,z,a],i)=>{const p=A.pessoa(F[i][1],x,z,a,'',{senta:true,mesa:true});p.papel=F[i][0];return p});J.padreEm(1.96,0,-Math.PI/2);J.padre.senta=true;J.padre.mesa=true;J.padre.f.opts.conf=false
 // Quatro conversas, e uma delas pode ser um pedido de confissão ou de direção.
 const ord=PAPO48.map((_,i)=>i).sort((a,b)=>((a*37+J.v.id*13+s.day*7)%101)-((b*37+J.v.id*13+s.day*7)%101)),tem=new Set,l=[];for(const i of ord){const k=PAPO48[i][0];if(l.length<3&&(!tem.has(k)||l.length>2)){tem.add(k);l.push({t:PAPO48[i]})}}
 const r=(J.v.id*7+s.day*3)%4;if(r<2)l.splice(2,0,{conf:1});else if(r===2)l.splice(2,0,{dir:1});J.l=l;J.k=0;J.fase='bencao';J.nota=0;J.meta('A mesa está posta. Todos esperam a bênção.');J.pinta()
 J.abencoa=()=>{J.fase='';J.pinta();for(const p of J.fam)p.faz='graca';J.padre.senta=false;J.padre.faz='benze';J.padre.k=0;J.meta(BEN48.join(' '));for(const [f,d] of [[392,0],[440,.4],[392,.8]])organ15(f,1.2,.07,d);J.gesto(2.6,()=>{J.padre.senta=true;for(const p of J.fam)p.faz='come';J.prox()},'benze')}
 J.prox=()=>{if(J.k>=J.l.length)return J.fimMesa();const o=J.l[J.k];let p,t,rs
 if(o.conf){p=J.fam[(J.v.id+s.day)%2?3:1];t='Padre, já que o senhor está aqui… eu queria me confessar. Faz tempo.';rs=['Vamos agora mesmo, ali no canto. A comida espera.','Depois da sobremesa eu atendo.','Procure-me no sábado.']}
 else if(o.dir){p=J.fam[(J.v.id+s.day)%2?1:3];t='Eu precisava de um conselho longo, padre. Aqui, com todos ouvindo, não dá.';rs=[temVaranda48()?'Venha à chácara nesta semana. Sentamos na varanda, com calma.':'Venha à capela nesta semana, com hora marcada. Sentamos lá, com calma.','Mande uma mensagem e marcamos.','Resuma, que eu respondo já.']}
 else{const cand=J.fam.filter(p=>p.papel===o.t[0]);p=cand[J.k%cand.length]||J.fam[0];t=o.t[1];rs=o.t[2]}
 if(o.t?.[0]==='a'&&!woman15(p.id))rs=rs.map(x=>x.replace('A senhora puxa','O senhor puxa').replace('Reze a senhora','Reze o senhor'));if(o.t?.[1].startsWith('Guardei o véu')&&!woman15(p.id))t='Guardei o véu do casamento da minha mulher. A menina quer usar na Primeira Comunhão. Pode?'
 J.p=p;p.faz='conversa';J.o=o;J.rs=rs.map((x,i)=>[x,i]).sort((a,b)=>((a[1]*5+J.k*3+J.v.id)%7)-((b[1]*5+J.k*3+J.v.id)%7));J.padre.olha=p;J.fala(p,t,60);J.fase='fala';J.meta(s.ch.people[p.id].name.split(' ')[0]+' quer falar com o senhor.');J.pinta()}
 J.responde=i=>{if(J.fase!=='fala'||J.ocupado)return;const x=J.rs.find(r=>r[1]===i)[0],o=J.o,p=J.p;J.fase='';J.pinta();J.cala();J.fala(J.padre,x,3);sound15(i===0?'good':i===1?'tick':'bad');if(i===2)J.erros+=1.2;else if(!i)J.nota++
 J.gesto(2.6,()=>{p.faz='come';J.k++;if(o.conf&&i<2)return J.confessa(p);if(o.dir&&i<2){const g={id:p.id,tipo:3,kind:'Direção espiritual',reason:'Quer um conselho com calma.',amounts:[45,10,5],ic:'message-circle'};if(!ag41().ped.some(q=>q.q.id===p.id)){novoPed41(g,daily7(4840));J.marcou=1}}if(!i&&p.papel==='c')p.alegre=1;J.prox()},'conversa')}
 // A confissão é num canto, longe da conversa. O que se diz ali, ninguém escuta.
 J.confessa=p=>{J.meta('Num canto, em voz baixa. Ninguém mais escuta.');const X=L===2?-2.7:-2.45,Z=1.5,volta=[p.x,p.z,p.a],pv=[J.padre.x,J.padre.z,J.padre.a];J.padre.senta=p.senta=false;J.padre.mesa=p.mesa=false;J.padre.f.opts.estola=3;J.padre.f.opts.conf=true;J.ocupado++
 J.padre.rota=[[1.98,1.5],[X+.75,Z]];p.rota=[[p.x,p.z>0?1.5:-1.3],...(p.z>0?[]:[[-1.95,-1.3],[-1.95,Z]]),[X,Z]];J.anima(3.6,()=>{},()=>{p.x=X;p.z=Z;p.rota=[];p.a=Math.PI/2;p.faz='reza';p.joelho=true;J.padre.x=X+.75;J.padre.z=Z;J.padre.rota=[];J.padre.mira=[X,Z];J.fala(J.padre,'Ego te absólvo a peccátis tuis…',2.6);J.anima(1.2,()=>{},()=>{J.padre.k=0;J.padre.faz='benze'});for(const [f,d] of [[329.63,.2],[392,.6],[523.25,1]])organ15(f,1.5,.06,d);J.anima(3.4,()=>{},()=>{Object.assign(p,{x:volta[0],z:volta[1],a:volta[2],senta:true,mesa:true,joelho:false,faz:'come'});Object.assign(J.padre,{x:pv[0],z:pv[1],a:pv[2],senta:true,mesa:true,faz:'',mira:null});J.padre.f.opts.conf=false;J.conf=1;J.brilha(p.x,p.z);J.ocupado--;J.prox()})})}
 J.fimMesa=()=>{J.fase='gracas';J.meta('Todos terminaram. Falta agradecer a Deus.');J.pinta()}
 J.agradece=()=>{J.fase='';J.pinta();for(const p of J.fam)p.faz='graca';J.meta(GRA48.join(' '));J.gesto(2.2,()=>{for(const p of J.fam)p.faz='';J.fala(J.fam[3],['Leve isto para a capela, padre. É de coração.','A casa é sua, padre. Volte sempre!'][J.nota>1?0:1],2.6);soma41('mesas');if(J.conf){soma41('conf48');award(6,10)}J.gesto(1.8,()=>J.vence((J.conf?'Uma alma fez as pazes com Deus. ':'')+(J.marcou?'Um pedido de direção chegou ao celular. ':'')+(J.nota>2?'A família inteira virá no domingo.':'A família gostou da visita.'),.3))},'benze')}
 },
 pe(J){J.pe.innerHTML=J.fase==='bencao'||J.fase==='gracas'?'<button type=button class=gold41 data-c="'+J.fase+'">'+icon('hand')+(J.fase==='bencao'?'Abençoar a mesa':'Rezar a ação de graças')+'</button>':J.fase==='fala'?'<div class="opc47 mesa48">'+J.rs.map(([t,i])=>'<button type=button data-r='+i+'><b>'+t+'</b></button>').join('')+'</div>':'';icons()},
 clicaPe(J,e){const c=e.target.closest('[data-c]')?.dataset.c,r=e.target.closest('[data-r]')?.dataset.r;if(c==='bencao')J.abencoa();else if(c==='gracas')J.agradece();else if(r!=null)J.responde(+r)},
 dica:()=>['Escute primeiro. A melhor resposta aproxima a pessoa de Deus e da família.',null]}
Object.assign(quando47,{
 mesaCafe:{hs:[8,9.5],diz:['Venha tomar o café da manhã conosco. O pão sai cedo.'],depois:['depois das 10h a mesa do café já está vazia'],ate:'até as 9h30'},
 mesaAlmoco:{hs:[11],diz:['O almoço sai às 11h30. Vem?'],antes:['antes das 11h a panela ainda está no fogo'],depois:['depois disso já almoçamos'],ate:'às 11h, para almoçar com calma'},
 mesaLanche:{hs:[16],diz:['Tem bolo à tarde, às 16h!'],antes:['o bolo só sai do forno à tarde'],depois:['às 17h as crianças têm dever de casa'],ate:'às 16h'},
 mesaJantar:{hs:[17.5,19],diz:['Venha jantar. Às 17h30 ou às 19h, o senhor escolhe.'],antes:['durante o dia cada um come num lugar'],ate:'depois das 17h, para o jantar'}})
pede47[6]=[['mesaAlmoco','mesaJantar','mesaLanche','mesaAlmoco','mesaCafe','mesaJantar'],['As crianças perguntam todo dia quando o padre vem comer aqui em casa.','Hoje vamos fazer a receita da minha avó. Só falta o senhor à mesa.','Queremos agradecer a última visita com uma boa refeição.','A nossa mesa tem um lugar vazio, e ele é do senhor.','Meu pai diz que casa que recebe padre à mesa recebe bênção.','Os meninos querem mostrar ao senhor que já sabem rezar antes de comer.','Matamos um frango gordo, e a horta está bonita. Venha sem cerimônia!','A família vai se reunir, e há gente que precisa ouvir o senhor.']]
// De vez em quando, uma família convida o padre para a mesa.
{const a=renova41;renova41=function(){const g=ag41(),novo=g.dia!==s.day;a();if(!novo||!s.ch.intro||s.day<2||!(s.masses||livre13()))return
 if(g.ped.some(p=>p.q.tipo===6)||g.c.some(c=>c.q?.tipo===6&&!c.feito&&c.d>=s.day)||s.day<(g.mesa??=2)||abertos41().length>4)return
 const us=new Set(g.ped.map(p=>p.q.id));let id=Math.floor(daily7(4841)*100);while(us.has(id)||id%9===4)id=(id+1)%100
 novoPed41({id,tipo:6,kind:'Convite',reason:'Um lugar à mesa espera pelo padre.',amounts:[32,9,8],ic:'utensils'},daily7(4842));g.mesa=s.day+4+Math.floor(daily7(4843)*4);save()}}

/* ---------- Gravar com o que se tem ---------- */
function celular48(){B(0,.02,0,.1,.19,.018,0x20262b,true);B(0,.02,.011,.085,.165,.004,0x7fb4c4);C(.03,.09,-.012,.022,.01,.022,0x0f1214,false,Math.PI/2)}
{const antiga=grava23;grava23=function(){
 if(office14())return antiga();const m=media14(),fora=(m.rounds+s.day)%2===1&&!(m.gear.light&&m.gear.mic)
 return encena23({mudo:true,dentro:!fora,alto:.42,semente:3,fundo:fora?0xa9bb72:0x9c8c74,monta(A){
 if(fora){start();B(0,-.08,0,60,.1,60,0xa9bb72);B(0,-.02,1.4,2.2,.05,9,0xd8c08e);igreja44(0,-6.1,0,.82);for(const [x,z,k] of [[-5.6,-5,1.2],[5,-4.6,1.1],[-6.4,-.4,.9],[6.6,-9,1.4],[-7.4,-9.4,1.4],[5.8,.6,.8]])tree(x,z,k);for(const j of [-1,1])for(let i=0;i<4;i++)hedge(j*1.6,-2+i*.8,.42);bake()}
 else{sala39(7,6.4,0xf3e8cf,0xa98a5c);start();movel48();bake()}
 const X=fora?-.9:-.75,Z=fora?1.7:2.05,q=A.pessoa(A.quem(A.homem),X,Z,Math.PI-.3,m.gear.cam?'':'filma',{descoberto:!fora});start()
 // Sem câmera, o celular vai na mão de quem ajuda. Cada compra aparece na cena.
 if(m.gear.cam){for(let i=0;i<3;i++)beam(X+.35,1.2,Z-.55,X+.35+Math.cos(i*2.1)*.42,0,Z-.55+Math.sin(i*2.1)*.42,.04,0x26363a);B(X+.35,1.36,Z-.55,.26,.22,.38,0x26363a,true,0,.3);C(X+.28,1.37,Z-.78,.15,.16,.15,0x14171b,true,Math.PI/2,.3)}
 if(m.gear.light){for(let i=0;i<3;i++)beam(2,.5,.95,2+Math.cos(i*2.1)*.35,0,.95+Math.sin(i*2.1)*.35,.03,0x26363a);C(2,1.2,.95,.04,1.6,.04,0x26363a);B(2,2.15,.9,.7,.7,.12,0x26363a,true,.3,-.7);B(1.95,2.12,.83,.6,.6,.04,0xfff3d0,false,.3,-.7)}
 if(m.gear.mic){C(.55,.55,.35,.03,1.1,.03,0x26363a);C(.55,.03,.35,.3,.05,.3,0x26363a,true);O(.55,1.14,.33,.09,.13,.09,0xe2b654)}bake()
 if(!m.gear.cam)A.pega(q,A.objeto(celular48),1,[-.1,.1,.05])
 A.padre=A.pessoa('padre',0,fora?-1:.62,0,'prega');A.padre.f.opts.barrete=fora;A.padre.f.opts.conf=false;Object.assign(A.foco,fora?{w:innerWidth>innerHeight?13:9,x:0,z:-1.6,y:innerWidth>innerHeight?1.2:1.7}:{w:7.4,x:0,z:-.3,y:1.45})}})
}}
formats14[0][5]='Um minuto de reflexão, gravado no celular, na capela ou diante dela';formats14[1][5]='Respostas curtas a quem escreve, com o celular na mão de quem ajuda'

/* ---------- Os fiéis marcam o padre nas fotos ---------- */
const FOTO48=[['Hoje o padre veio almoçar aqui em casa. As crianças não paravam de perguntar!','mesa'],['A minha avó e o padre depois da Missa. Ela pôs o véu novo.','missa'],['Pedi uma foto e ele disse: “Só se for com a capela atrás.”','capela'],['Meu filho disse que quer uma batina igual.','missa'],['Encontrei o padre na praça. Voltei para casa rezando.','rua'],['Casa abençoada! Obrigada, padre @padreantonio','casa']]
const marcas48=()=>{const m=media14();m.marcas??=[];return m.marcas}
{const a=paga41;paga41=function(c,r){const v=a(c,r);if(media14().active&&marcas48().length<6&&daily7(4850+(c.q?.id||0)%7)<.55)marcas48().unshift({id:c.q.id,t:[6].includes(c.q.tipo)?0:c.q.tipo===2?5:[1,3,4][c.q.id%3],d:s.day,b:c.q.tipo});return v}}
{const a=recordMass;recordMass=function(h,out,n,sim){const ja=today('missa'),r=a(h,out,n,sim);if(!ja&&media14().active&&marcas48().length<6&&daily7(4860)<.5){let id=Math.floor(daily7(4861)*100);if(id%9===4)id=(id+1)%100;marcas48().unshift({id,t:[1,2,3][s.day%3],d:s.day})}return r}}
{const a=avisos43;avisos43=function(){const l=marcas48(),q=l[0];let h=a();if(!media14().active||!q)return h
 const nome=s.ch.people[q.id].name,fundo=['linear-gradient(#f0d9a8,#c98a4a)','linear-gradient(#efe2c6,#8a5a35)','linear-gradient(#bcd6dc 55%,#9dae62 55%)','linear-gradient(#bcd6dc 50%,#b7aea0 50%)','linear-gradient(#f4e6c8,#93b3c4)'][q.t===0?0:q.t===5?4:q.t===2?2:q.t===4?3:1],lig=(ic,t,fn,cl)=>btn(icon(ic)+t,fn,cl)
 return h+'<div class=marca48><p><b>'+nome+'</b> marcou você em uma foto'+(l.length>1?' <em>+'+(l.length-1)+'</em>':'')+'</p><div class=selfie48 style="background:'+fundo+'">'+Elenco.retrato(Elenco.fiel(q.id),'huge')+Elenco.retrato(Elenco.estado().padre,'huge')+'</div><p class=leg48>'+FOTO48[q.t][0]+'</p><div class=two15>'+lig('heart','Agradecer',()=>{l.shift();gainSpirit(s.ch.people[q.id],3);award(0,3);media14().followers+=1;sound15('good');save();hud();social15()},'')+lig('repeat-2','Repostar',()=>{l.shift();const n=2+Math.floor(daily7(4870+l.length)*4);media14().followers+=n;media14().views+=n*12;award(0,2);soma41('marcas48');sound15('win');save();hud();social15();note('A foto trouxe '+n+' seguidores novos.')},'blue15')+'</div></div>'}}
