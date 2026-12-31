// Exame da Primeira Comunhão, na capela: o padre pergunta, as crianças correm até a resposta, e todos aprendem juntos.
const OBJ48={
 sacrario:{n:'Sacrário',x:0,z:-2.35,y:1.75,perto:[0,-.75]},
 cruz:{n:'Crucifixo',x:0,z:-2.75,y:2.85,perto:[.95,-.8]},
 maria:{n:'Nossa Senhora',x:-2.45,z:-2.2,y:1.75,perto:[-2.2,-1.1]},
 confes:{n:'Confessionário',x:2.85,z:-.7,y:1.5,perto:[1.95,-.55]},
 pia:{n:'Pia batismal',x:-2.55,z:.55,y:1.05,perto:[-1.8,.75]},
 mesa:{n:'Mesa da Comunhão',x:1.25,z:-.05,y:.75,perto:[1.0,.5]},
 agua:{n:'Água benta',x:2.75,z:2.15,y:1.2,perto:[2.05,2.0]}}
const PERG48=[
 ['Onde Jesus está vivo, em Corpo, Sangue, Alma e Divindade?','sacrario','No sacrário, padre! A luzinha vermelha avisa.','Por isso dobramos o joelho direito até o chão ao passar por aqui.',['cruz','maria']],
 ['Diante de quem a gente faz genuflexão?','sacrario','De Jesus, no sacrário!','A genuflexão é para Deus. Às imagens fazemos uma inclinação.',['maria','cruz']],
 ['O que nos mostra quanto Jesus nos amou?','cruz','A cruz! Ele morreu por nós.','E em cada Missa o mesmo Sacrifício se torna presente no altar.',['confes','pia']],
 ['Em que dia especial lembramos o que está aqui?','cruz','Na Sexta-feira Santa!','Toda sexta-feira oferecemos uma penitência por amor a Ele.',['agua','pia']],
 ['Quem é a Mãe de Deus e nossa Mãe?','maria','Nossa Senhora!','Ela é Mãe de Deus porque Jesus é Deus. Três Ave-Marias antes de dormir.',['sacrario','cruz']],
 ['A quem pedimos com o terço na mão?','maria','A Nossa Senhora, que leva tudo a Jesus.','Ela pediu o terço todos os dias em Fátima, a três crianças como vocês.',['agua','mesa']],
 ['Fiz um pecado grave. Aonde vou antes de comungar?','confes','No confessionário, padre!','Contamos tudo ao padre, com arrependimento, e Deus perdoa.',['agua','mesa']],
 ['Onde o padre diz: “Eu te absolvo”?','confes','Aqui, bem baixinho!','E o padre nunca conta a ninguém. É o segredo da Confissão.',['pia','maria']],
 ['Onde nos tornamos filhos de Deus?','pia','Na pia do batismo!','A água lavou o pecado original e entramos na Igreja.',['agua','sacrario']],
 ['O que só se recebe uma vez na vida e abre os outros sacramentos?','pia','O Batismo!','Quem guarda a data do batismo pode festejar todo ano.',['mesa','confes']],
 ['Onde a gente se ajoelha para receber a Hóstia Santa?','mesa','Aqui, de joelhos e com a boca aberta!','De joelhos e na língua, porque é Nosso Senhor quem vem.',['pia','agua']],
 ['Aonde vamos em fila, de mãos postas e em jejum?','mesa','À mesa da Comunhão!','O jejum deixa o primeiro lugar do dia para Jesus.',['confes','agua']],
 ['O que fazemos logo que entramos na capela?','agua','O sinal da cruz com água benta!','Ela lembra o nosso batismo e afasta o demônio.',['pia','mesa']],
 ['Com a ponta dos dedos, o que a gente toca na porta?','agua','A água benta, padre!','Na testa, no peito, no ombro esquerdo e no direito. Sem pressa.',['maria','sacrario']]]
const ERRA48=['É aqui, padre?','Acho que é este!','Eu vim aqui!','Não é este?']
const PASSOS48=[['Guardar o jejum','clock','Nada de comer antes. Jesus vem primeiro.'],['Confessar os pecados','heart-handshake','A alma fica limpa, como uma casa arrumada.'],['Ajoelhar na mesa da Comunhão','hand','De mãos postas e em silêncio.'],['Abrir a boca e receber a Hóstia','sun','A Hóstia nunca se toca com as mãos.'],['Fazer a ação de graças','heart','Quinze minutos conversando com Jesus.']]
// O interior da capela, usado no exame e nas festas das confrarias.
function movel48(){
 const ouro=0xd9a441,pedra=0xcfc5b0
 // Presbitério, altar, sacrário e crucifixo.
 B(0,.07,-2.2,4.2,.14,1.9,0x9b6b3a,true);B(0,.18,-2.45,2.6,.12,1.2,0x8a5a30,true);B(0,.72,-2.6,2.1,.96,.7,0xf1e9d6,true);B(0,1.22,-2.6,2.25,.07,.8,0xfaf6ea,true);B(0,.72,-2.24,.03,.5,.02,ouro);B(0,.8,-2.24,.28,.03,.02,ouro)
 B(0,1.5,-2.75,.56,.52,.42,ouro,true);B(0,1.5,-2.53,.42,.38,.02,0xf4d684);B(0,1.53,-2.515,.03,.22,.01,0x9c6a1c);B(0,1.57,-2.515,.13,.03,.01,0x9c6a1c);cone(0,1.86,-2.75,.62,.2,.5,ouro)
 for(const j of [-1,1])for(const k of [0,1]){const x=j*(.55+k*.32);C(x,1.33,-2.7,.12,.12,.12,ouro,true);C(x,1.55,-2.7,.05,.34,.05,0xfff8e2);flame15(x,1.77,-2.7,.5)}
 for(const j of [-1,1]){C(j*.98,1.34,-2.55,.13,.16,.13,ouro);G(j*.98,1.52,-2.55,.3,.28,.24,j<0?0xe7a1a4:0xf4ead0)}
 B(0,2.75,-3.1,.09,1.25,.06,0x4a2f20,true);B(0,3.0,-3.1,.78,.09,.06,0x4a2f20,true);beam(0,3.02,-3.05,0,2.5,-3.05,.07,0xeacaa4);for(const j of [-1,1])beam(0,2.94,-3.05,j*.32,3.03,-3.05,.04,0xeacaa4);O(0,3.08,-3.04,.09,.11,.09,0x8a5a3c)
 // Lâmpada do Santíssimo.
 beam(-.62,3.1,-2.5,-.62,2.45,-2.5,.012,ouro);C(-.62,2.38,-2.5,.13,.16,.13,0xc23a32,true);flame15(-.62,2.42,-2.4,.7)
 // Nossa Senhora no seu altarzinho.
 B(-2.45,.55,-2.6,.95,1.1,.6,0xf1e9d6,true);B(-2.45,1.12,-2.6,1.05,.06,.7,0xfaf6ea,true);imagem19('fatima',-2.45,1.15,-2.62,.85);for(const j of [-1,1]){C(-2.45+j*.38,1.22,-2.45,.1,.14,.1,0x7aa0b8);G(-2.45+j*.38,1.38,-2.45,.24,.22,.2,0xf6ecd2)}
 // Confessionário de madeira, com a grade.
 B(2.95,1.2,-.75,.8,2.4,1.9,0x6b4329,true);B(2.95,2.46,-.75,.95,.12,2.05,0x8a5a30,true);B(2.54,1.25,-.75,.03,1.9,.62,0x5d2a36);for(const j of [-1,1]){B(2.54,1.2,-.75+j*.62,.03,1.9,.5,0x3f2818);B(2.51,1.42,-.75+j*.62,.03,.42,.32,0xb98a52);for(let i=0;i<4;i++)B(2.49,1.42,-.86+j*.62+i*.075,.02,.4,.015,0x3f2818)}B(2.5,2.2,-.75,.03,.3,.06,ouro);B(2.5,2.24,-.75,.03,.05,.2,ouro)
 // Pia batismal.
 C(-2.55,.05,.55,.8,.1,.8,pedra,true);C(-2.55,.42,.55,.3,.66,.3,pedra,true);C(-2.55,.84,.55,.78,.26,.78,0xddd4c2,true);C(-2.55,.975,.55,.62,.02,.62,0x9cc3cf);B(-2.55,1.05,.3,.22,.03,.12,ouro)
 // Mesa da Comunhão, com a toalha.
 for(const j of [-1,1]){B(j*1.25,.72,-.12,1.5,.07,.22,0x9b6b3a,true);B(j*1.25,.77,-.12,1.4,.02,.3,0xfdfaf0);B(j*1.25,.62,.04,1.4,.22,.01,0xfdfaf0);for(let i=0;i<6;i++)C(j*1.25-.62+i*.25,.36,-.12,.07,.66,.07,0x8a5a30,true);B(j*1.25,.08,.2,1.45,.14,.3,0x7a2f38,true)}
 // Água benta na parede e um banco.
 B(3.3,1.15,2.15,.28,.7,.42,pedra,true);C(3.1,1.05,2.15,.42,.14,.42,0xddd4c2,true);C(3.1,1.125,2.15,.32,.02,.32,0x9cc3cf);B(3.33,1.68,2.15,.05,.3,.05,ouro);B(3.33,1.74,2.15,.05,.05,.2,ouro)
 for(const z of [2.55]){B(-1.1,.46,z,3.3,.07,.4,0x8a5a30,true);B(-1.1,.82,z+.22,3.3,.5,.06,0x8a5a30,true);for(const j of [-1,1])B(-1.1+j*1.6,.42,z+.05,.08,.84,.5,0x6b4329,true)}
}
CENAS39[4]={nome:'Exame da Primeira Comunhão',feito:'As crianças aprenderam',botao:'Voltar para casa',cls:'exame48',dentro:true,preso:true,bot:'pe',lado:360,tam:()=>innerHeight>innerWidth?[8.3,6.4]:[9.6,6.6],centro:()=>[0,1.05,-.2],
 monta(J,A){
 sala39(7,6.4,0xf3e8cf,0xa98a5c);start();movel48()
 tapete39(0,1.2,2.2,2.1,0x8a3a40,0xd9b878);bake()
 J.padreEm(.0,.62,0);J.padre.f.opts.conf=false
 const nk=3,ini=[[-1.05,1.75],[0,2.0],[1.05,1.75]],cor=['#c9574a','#4f7f9c','#6f9a5c']
 J.cri=ini.map(([x,z],i)=>{const p=A.pessoa(!i&&A.crianca(J.v.id)?J.v.id:J.quem(A.crianca),x,z,Math.PI,'',{v:2.6,veu:true});p.casa=[x,z];return p})
 J.mae=A.pessoa(A.crianca(J.v.id)?J.quem(A.mulher):J.v.id,-1.9,2.5,Math.PI,'',{senta:true,veu:true});J.pai=A.pessoa(J.quem(A.homem),-.4,2.5,Math.PI,'',{senta:true,veu:true})
 const n=J.v.nv<2?4:5,fila=Enigmas41.baralha(PERG48,J.r),usa=[],tipos=new Set();for(const q of fila)if(!tipos.has(q[1])&&usa.length<n){tipos.add(q[1]);usa.push(q)}
 J.lista=usa;J.k=0;J.fase='olha'
 J.al={};for(const [k,o] of Object.entries(OBJ48))J.al[k]=J.alvo({x:o.x,y:o.y,z:o.z,r:.62,cls:'obj48',k,some:()=>J.fase!=='julga'&&!(J.licao&&J.lista[J.k][1]===k),faz(){J.responde(k)}});for(const k in J.al)J.al[k].e.innerHTML='<b>'+OBJ48[k].n+'</b>'
 J.manda=(p,k,i=0,m=1)=>{const o=OBJ48[k],[x,z]=o.perto;p.mira=null;p.rota=rota39([[-2,-.3,-.5,.3],[.5,-.3,2,.3],[-3,.1,-2.1,1],[-3.1,-3,-1.8,-2.1],[-1.3,-3,1.3,-2]],[-2.8,-1.9,2.5,2.3],p.x,p.z,x+(i-(m-1)/2)*.62,z+(i%2)*.24);p.quer=[o.x,o.z]}
 J.pergunta=()=>{
 const q=J.lista[J.k];J.fase='corre';J.pinta();J.meta('Pergunta '+(J.k+1)+' de '+J.lista.length);J.padre.mira=[J.cri[1].x,3];J.fala(J.padre,q[0],3.4)
 // Uma criança acerta quase sempre. Às vezes ninguém acerta, e o padre mostra.
 const certos=J.r()<(J.v.nv<3?.85:.6)?1:0,quem=Math.floor(J.r()*3);J.certo=certos?quem:-1;let e=0
 J.gesto(1.5,()=>{J.cri.forEach((p,i)=>{const k=i===J.certo?q[1]:q[4][e++%q[4].length];p.foi=k;J.manda(p,k,i===J.certo?0:e-1,1)});J.padre.faz='';sound15('tick')
 J.gesto(1.9,()=>{J.fase='julga';J.pinta();J.cri.forEach((p,i)=>{p.mira=p.quer;setTimeout(()=>visita39?.J===J&&J.fase==='julga'&&i<2&&J.fala(p,ERRA48[(J.k+i)%4],2),250+i*750)})},'')},'')}
 J.responde=k=>{
 if(J.fase!=='julga')return;const q=J.lista[J.k],p=J.cri[J.certo]
 if(k!==q[1]){J.erra();const m=J.cri.find(c=>c.foi===k);J.al[k].e.classList.remove('nao');void J.al[k].e.offsetWidth;J.al[k].e.classList.add('nao');return J.fala(m||J.padre,m?'Ih, padre… acho que não é aqui.':'Aqui não. Vou pensar melhor na pergunta.',2.2)}
 J.fase='ensina';J.cala();sound15('good');J.brilha(OBJ48[k].x*.8,OBJ48[k].z*.8);const [px,pz]=OBJ48[k].perto
 J.cri.forEach((c,i)=>{if(i===J.certo)c.alegre=1;else J.manda(c,k,i,3)});if(p)J.fala(p,q[2],2.8);else J.fala(J.padre,'Venham ver, crianças. É aqui!',2.2)
 J.padre.mira=[OBJ48[k].x,OBJ48[k].z];J.al[k].e.classList.add('ok');J.licao=q[3];J.pinta()
 J.gesto(1.5,()=>{for(const c of J.cri){c.mira=[OBJ48[k].x,OBJ48[k].z];if(k==='sacrario'||k==='mesa'){c.faz='reza';c.joelho=true}}},'aponta47')}
 J.segueP=()=>{J.al[J.lista[J.k][1]].e.classList.remove('ok');J.licao=null;J.k++;for(const c of J.cri){c.faz='';c.joelho=false;c.alegre=0;c.mira=null;c.rota=[c.casa]}J.cala()
 if(J.k<J.lista.length){J.fase='volta';J.pinta();return J.gesto(1.2,()=>{for(const c of J.cri)c.mira=[0,-2];J.pergunta()},'')}
 J.fase='passos';J.feito=0;J.ordem=Enigmas41.baralha([0,1,2,3,4],J.r);J.meta('Agora, o ensaio do grande dia');J.fala(J.mae,'E no dia, padre, o que elas fazem primeiro?',2.8);J.pinta()}
 // O ensaio: cada passo na ordem certa, e as crianças fazem na hora.
 J.passo48=i=>{if(J.ocupado||J.fim||J.fase!=='passos')return
 if(i!==J.feito){J.erra();const b=J.pe.querySelector('[data-s="'+i+'"]');b?.classList.remove('nao');void b?.offsetWidth;b?.classList.add('nao');return J.fala(J.cri[i%3],i<J.feito?'Isso nós já fizemos!':'Antes disso não falta outra coisa?',2)}
 J.feito++;tone15(mode15[J.feito*2%9],.4,'triangle',.13);J.fala(J.padre,PASSOS48[i][2],2.4);const C=J.cri
 if(i===0)for(const c of C)c.faz='graca';if(i===1)C.forEach((c,q)=>{c.faz='';J.manda(c,'confes',q,3);c.joelho=false})
 if(i===2)C.forEach((c,q)=>{c.mira=null;c.rota=rota39([[-2,-.3,-.5,.3],[.5,-.3,2,.3]],[-2.8,-1.9,2.5,2.3],c.x,c.z,.72+q*.52,.62)})
 J.pinta();J.gesto([1.2,2.1,1.9,1.8,2][i],()=>{if(i===1)for(const c of C)c.faz='reza',c.joelho=true
 if(i===2)for(const c of C){c.mira=[c.x,-3];c.faz='reza';c.joelho=true}
 if(i===4){J.fala(J.pai,'Deus lhe pague, padre. Vamos rezar em casa até o dia.',2.4);J.meta('As crianças estão prontas para o grande dia.');J.vence('Elas aprenderam na capela o que cada coisa quer dizer. Falta só a confissão, na véspera.',.6)}},i===3?'benze':'')
 if(i===1)for(const c of C)c.faz=''}
 J.meta('Um passeio pela capela');J.pinta();setTimeout(()=>{if(visita39?.J!==J)return;J.fala(J.padre,'Salve Maria, crianças! Quem sabe responder corre até lá.',2.6);J.gesto(2.4,()=>J.pergunta(),'')},500)
 },
 pe(J){const q=J.lista?.[J.k];if(J.fim)return void(J.pe.innerHTML='')
 if(J.fase==='passos')J.pe.innerHTML='<div class=passos48x><p>Toque na ordem certa</p>'+J.ordem.map(i=>'<button type=button data-s='+i+' class="'+(i<J.feito?'ok':'')+'">'+icon(i<J.feito?'check':PASSOS48[i][1])+PASSOS48[i][0]+'</button>').join('')+'</div>'
 else if(J.licao)J.pe.innerHTML='<div class=licao48><b>'+OBJ48[q[1]].n+'</b><p>'+J.licao+'</p><button type=button class=gold41 data-c=mais>'+icon('arrow-right')+(J.k<J.lista.length-1?'Próxima pergunta':'Ensaiar o grande dia')+'</button></div>'
 else J.pe.innerHTML=q&&(J.fase==='corre'||J.fase==='julga')?'<div class=licao48><b>'+q[0]+'</b><p>'+(J.fase==='julga'?'Toque no lugar certo da capela. Alguma criança acertou?':'As crianças estão correndo…')+'</p></div>':'<div class=licao48><b>'+(J.k?'Todos de volta':'Um passeio pela capela')+'</b><p>'+(J.k?'Lá vem outra pergunta.':'Cada canto da capela ensina alguma coisa.')+'</p></div>';icons()},
 clicaPe(J,e){const c=e.target.closest('[data-c]'),p=e.target.closest('[data-s]');if(c)J.segueP();else if(p)J.passo48(+p.dataset.s)},
 dica(J){if(J.fase==='passos')return ['Agora vem “'+PASSOS48[J.feito][0]+'”.',null];if(J.fase!=='julga')return null;const k=J.lista[J.k][1];return ['Olhem ali, crianças…',J.al[k]]}
}
