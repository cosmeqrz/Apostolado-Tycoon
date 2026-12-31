// A reforma da casinha: primeiro a ajuda dos fiéis, depois o telhado e os vidros, a limpeza e a pintura.
const etapas43=[['Telhado e janelas','Telhas novas, ripas e vidros','house'],['Limpeza e arrumação','Tirar o entulho, varrer e montar o altar','sparkles'],['Pintura','Cal nas paredes e barra azul','paint-roller']]
const base43=[600,200,400],turma43=[['telhadista','Telhado'],['ajudante','Mão de obra'],['lojista','Material'],['cozinheira','Almoço'],['viuva','Costura']]
const maos43=()=>Object.values(h43().ajuda).filter(v=>v==='mao').length
function desconto43(i){const a=h43().ajuda;let d=0;if(i===0){if(a.telhadista==='din')d+=80;if(a.lojista==='sobra')d+=220}if(a.lojista==='custo'&&i!==1)d+=Math.round(base43[i]*.3);if(i===1&&a.viuva==='panos')d+=70;if(i===2&&a.viuva==='din')d+=100;return d}
function custo43(i=s.ch.rep){return Math.max(40,discount14(base43[Math.min(2,i)])-desconto43(Math.min(2,i)))}
const esforco43=()=>h43().ajuda.cozinheira==='almoco'?12:20
const textoAjuda43={mao:'Vem trabalhar',din:'Deu dinheiro',custo:'Vende a preço de custo',sobra:'Deu telhas que sobraram',almoco:'Faz o almoço da turma',reza:'Reza pela obra',panos:'Costura os panos do altar'}
function ajuda43(){
 if(!s.own)return proposal();const a=h43().ajuda
 sheet15('v15-small v43','Pedir ajuda aos fiéis','<p class=lead43>Cada um ajuda do jeito que pode. Converse com calma: a resposta depende de como o padre pede.</p><div class=turma43>'+turma43.map(([k,of])=>{const n=nome43(k),ok=a[k];return btn(Elenco.retrato(Elenco.fiel(n))+'<span><b>'+n+'</b><small>'+(ok?textoAjuda43[ok]:DIAL43[k].papel)+'</small></span>'+(ok?icon('check'):'<em>'+of+'</em>'),()=>{if(ok)return note(n.split(' ')[0]+' já está ajudando.');D.close();conversa43(k,ajuda43)},ok?'ok':'')}).join('')+'</div>'+
 btn(icon('hammer')+(maos43()?'Ver a obra':'Falta alguém para trabalhar'),()=>maos43()?repair():note('Fale com Joaquim ou com Tomás.'),maos43()?'gold':'off15')+btn('Voltar',()=>D.close(),''))
}
repair=function(){
 if(!s.own)return proposal();if(ready())return planner()
 if(!maos43()&&!livre13()&&s.ch.rep===0)return ajuda43()
 const i=s.ch.rep,c=custo43(i),en=esforco43()
 sheet15('v15-small v43','A reforma da casinha','<ol class=obra43>'+etapas43.map(([n,d,ic],k)=>'<li class="'+(k<i?'ok':k===i?'vez':'')+'">'+icon(k<i?'check':ic)+'<span><b>'+n+'</b><small>'+d+'</small></span><em>'+(k<i?'Pronto':cash(custo43(k)))+'</em></li>').join('')+'</ol>'+(desconto43(i)?'<p class=lead43>'+icon('hand-heart')+'Os fiéis já economizaram '+cash(desconto43(i))+' nesta etapa.</p>':'')+
 (canPay(c)?btn(icon(etapas43[i][2])+'Começar • '+cash(c),()=>{if(workOK(en)){D.close();i?mutirao20(i-1):telhado43()}},'gold'):btn('Faltam '+cash(c-s.funds)+'. Fazer visitas',raiseMenu,'gold'))+btn(icon('users')+'Quem está ajudando',ajuda43,'')+btn('Voltar',()=>D.close(),''))
}
function telhado43(){
 const a=h43().ajuda,gente=['telhadista','ajudante'].filter(k=>a[k]==='mao');if(!gente.length)gente.push('telhadista');const nomes=gente.map(k=>nome43(k))
 D.close();room=false
 cena39({k:0,N:1,faces:[...nomes,...['cozinheira'].filter(k=>a[k]==='almoco').map(nome43)].map(n=>Elenco.retrato(Elenco.fiel(n))),ids:[],id:0,tipo:'telhado',nv:0,nomes,almoco:a.cozinheira==='almoco'},r=>{
 if(!r){stagePlace(false,false);return hud()}
 const c=custo43(0);spend(c);award(20+r.est*5,2+r.est,esforco43());s.ch.rep=Math.max(1,s.ch.rep);const retorno=reforma26();stagePlace(false,false);save();sound15('level')
 sheet15('v15-small v43','Telhado novo','<div class=estrelas20>'+[1,2,3].map(i=>'<i class="'+(i<=r.est?'on':'')+'">'+icon('star')+'</i>').join('')+'</div>'+card('Não chove mais dentro','As telhas estão firmes e as janelas têm vidro. Agora falta limpar e montar o altar.')+retorno+card(cash(c)+' em material','Os fiéis ajudaram com '+cash(desconto43(0))+' nesta etapa.')+btn('Próxima etapa',repair,'gold')+btn('Ver a casinha',()=>D.close(),''))
 })
}
const TELHA43={L:5,C:8,x0:-2.75,y0:2.12,y1:3.55,z0:-2.7}
const vidros43=[['Pequeno',.6,.62],['Médio',.86,.86],['Grande',1.24,.96]]
CENAS39.telhado={nome:'Consertar o telhado',feito:'Etapa pronta',botao:'Guardar as ferramentas',bot:120,lado:190,tam:()=>innerHeight>innerWidth?[7.4,7.2]:[8.6,6.6],centro:()=>[-.75,1.55,.75],
 monta(J,A){
 const {L,C:N,x0,y0,y1,z0}=TELHA43,X=l=>x0+(l+.5)*(-x0)/L,Y=x=>y0+(x-x0)/-x0*(y1-y0),Z=c=>z0+(c+.5)*(-2*z0)/N,inc=Math.atan2(y1-y0,-x0),r=J.r
 J.X43=X;J.Y43=Y;J.Z43=Z
 start();B(0,-.06,0,13,.1,11,0x9dad62);for(let i=0;i<26;i++){const x=-6+r()*12,z=-5+r()*10;if(Math.abs(x)<2.9&&Math.abs(z)<3)continue;for(let k=0;k<3;k++)beam(x,0,z,x+(r()-.5)*.25,.16+r()*.14,z+(r()-.5)*.25,.03,[0x7c8d43,0x8b9b50,0x6d8038][k])}
 B(-.8,.005,4.2,1.8,.03,2.8,0xcdb68a,true)
 // Paredes, empena, porta e o outro lado do telhado.
 B(0,1.05,0,4.7,2.1,4.7,0xe4cf9f,true);B(0,.35,0,4.78,.7,4.78,0x5f8496,true);B(0,.72,0,4.82,.05,4.82,0xf2e6cb)
 for(const k of [-1,1])put(empena20(),0,2.08,k*2.24,4.7,1.32,.2,0xe4cf9f);for(let i=0;i<9;i++)O(-2+i*.5,.9+r()*.9,2.36,.3,.18,.02,0xc9b184)
 for(const j of [-1,1])B(.95+j*.5,1,2.4,.12,2,.12,0xf6efdd,true);B(.95,2.03,2.4,1.12,.12,.12,0xf6efdd,true);B(.95,1,2.37,.9,1.94,.08,0x3f6b7a,true);for(const j of [-1,1])B(.95+j*.22,1,2.42,.03,1.7,.02,0x2f5360);O(1.22,1,2.45,.07,.07,.07,0xc7a558)
 B(.95,.06,2.75,1.3,.12,.6,0xb9ae99,true)
 // Caibros e ripas aparecem quando as telhas saem.
 for(let c=0;c<=N;c+=2)beam(x0,y0-.02,z0+c*(-2*z0)/N,0,y1-.02,z0+c*(-2*z0)/N,.08,0x7a5230)
 for(let l=0;l<=L;l++){const x=x0+l*-x0/L;B(x,Y(x)+.035,0,.07,.05,-2*z0+.1,0x9a6d40)}
 beam(0,y1-.02,0,-x0,y0-.02,0,.05,0x7a5230);local12(1.4,(y0+y1)/2,0,0,()=>{transform12.multiply(new T.Matrix4().makeRotationZ(-inc));for(let i=0;i<9;i++)B(0,.03,z0+.34+i*.6,3.1,.07,.56,[0xa9583a,0xb5623f,0x9c5136][i%3],true)})
 bake();start();cross(0,y1+.05,2.55,.55,0x5b3d29)
 // Escada, carrinho, pilha de telhas e cavaletes com os vidros.
 for(const j of [-1,1])beam(-3.65,0,-1.55+j*.22,-2.62,2.6,-1.55+j*.22,.05,0xb98a52);for(let i=1;i<9;i++)beam(-3.65+i*.115,i*.29,-1.77,-3.65+i*.115,i*.29,-1.33,.035,0xc99a60)
 local12(-4.3,0,1.9,0,()=>{B(0,.42,0,.95,.36,.62,0x5b7f8c,true);C(0,.16,.42,.32,.09,.32,0x34322f,true,Math.PI/2);for(const j of [-1,1]){beam(j*.3,.5,-.3,j*.32,.62,-1.05,.04,0x8d6240);beam(j*.3,.35,-.3,j*.3,0,-.42,.04,0x8d6240)}})
 for(let i=0;i<12;i++)B(-4.6+(i%2)*.36,.06+Math.floor(i/2)*.075,-.1,.34,.06,.6,[0xc56b43,0xb9603a,0xcf774c][i%3],true)
 bake()
 const telha=(l,c,nova)=>{const g=J.solto(()=>{const cor=nova?[0xcf774c,0xc56b43,0xd98458][(l+c)%3]:[0xa9583a,0xb5623f,0x9c5136,0xad6545][(l*3+c)%4];B(0,0,0,.62,.045,.66,cor,true);for(const j of [-.22,0,.22])beam(-.31,.035,j,.31,.035,j,.1,cor)},X(l),Z(c),Y(X(l))+.085+l*.004);g.rotation.z=inc;return g}
 // Oito telhas quebradas, em grupos, com pelo menos uma pilha de duas.
 const base=[[0,1],[1,1],[2,2],[0,5],[1,5],[1,6],[3,4],[2,6]];const desl=Math.floor(r()*2);J.quebra=base.map(([l,c])=>[l,Math.min(N-1,c+desl)]);const eh=(l,c)=>J.quebra.some(q=>q[0]===l&&q[1]===c)
 for(let l=0;l<L;l++)for(let c=0;c<N;c++){if(!eh(l,c)){telha(l,c);continue}
 const g=J.solto(()=>{const cor=0x7d6f52;for(const j of [-1,1]){local12(j*.02,.02,j*.17,0,()=>{transform12.multiply(new T.Matrix4().makeRotationX(j*.14));B(0,0,0,.56,.045,.27,cor,true);beam(-.28,.035,0,.28,.035,0,.1,cor)})}O(.1,.06,.05,.2,.05,.24,0x77883f);O(-.16,.06,-.16,.16,.04,.18,0x8a9a48)},X(l),Z(c),Y(X(l))+.09);g.rotation.z=inc;(J.velhas??=[]).push({l,c,g})}
 // Janelas sem vidro.
 J.jan=[[-2.4,1.22,-1.05,3,2],[-2.4,1.22,1.25,3,1],[-1.3,1.25,2.4,0,0]].map(([x,y,z,lado,t])=>{const [,w,h]=vidros43[t];J.solto(()=>local12(0,0,0,lado,()=>{B(0,0,-.01,w+.22,h+.22,.06,0xf6efdd,true);B(0,0,.02,w,h,.05,0x3b342b);for(let i=0;i<4;i++){const q=(i+.5)/4-.5;beam(q*w,-h/2,.06,q*w+(r()-.5)*.12,-h/2+.1+r()*.16,.06,.045,0xb9d5d8)}B(0,-h/2-.13,.07,w+.3,.06,.2,0xcfc6b2,true)}),x,z,y);return {x,y,z,lado,t}})
 J.padreEm(-3.9,3.3,2.4);J.blocos=[[-2.6,-2.5,2.6,2.7],[-4.95,-.5,-4,.4]];J.limites=[-5.2,-2.4,3.4,4.4]
 J.turma=J.v.nomes.map((n,i)=>{const p=A.pessoa('gente',i?-3.2:X(1),i?.2:Z(3),Math.PI/2,'conversa',{v:1.2,nome:n});return p})
 J.telhador=J.turma[0];J.padre.faz='aponta47'
 // Cada um com a sua ferramenta: um martela em cima, o outro leva o material.
 A.pega(J.telhador,J.solto(()=>{beam(0,-.12,0,0,.2,0,.035,0xb98a52);B(0,.22,.03,.07,.07,.2,0x5a5d60,true)}),1,[0,.02,.05])
 J.leva=k=>{const p=J.turma[1];if(!p)return;if(p.mao)discard(p.mao.m);p.faz='leva47';A.pega(p,J.solto(k==='vidro'?()=>{B(0,.2,0,.7,.55,.03,0xbfe0ea);for(const j of [-1,1]){B(j*.35,.2,0,.05,.6,.05,0x3f6b7a);B(0,.2+j*.28,0,.75,.05,.05,0x3f6b7a)}}:k==='ripa'?()=>{for(let i=0;i<3;i++)B(0,i*.06,0,1.5,.05,.09,0xe0b277,true)}:()=>{for(let i=0;i<3;i++)B(0,i*.07,0,.6,.05,.42,[0xcf774c,0xc56b43,0xd98458][i],true)}),1,[.2,.02,.12])}
 J.sobe=(l,c,f)=>{const p=J.telhador,z=Z(c)+(c>N-2?-.7:.7);p.rota=[[X(l),z]];p.faz='';J.anima(.28+Math.min(.9,Math.hypot(X(l)-p.x,z-p.z)/2.2),()=>{},()=>{p.mira=[X(l),Z(c)];p.faz='martela47';f()})}
 J.fase=0;J.comeca=()=>{J.fase=1;J.marcas=J.velhas.map(o=>{const a=J.alvo({x:X(o.l),y:Y(X(o.l))+.15,z:Z(o.c),r:.36,faz(){J.tira(a);sound15('place');J.sobe(o.l,o.c,()=>{const g=o.g,x=g.position.x,y=g.position.y,z=g.position.z;J.anima(.7,u=>{g.position.set(x+(-4.3-x)*u,y+(.7-y)*u+Math.sin(u*3.1)*1.1,z+(1.9-z)*u);g.rotation.x=u*2},()=>{J.velhas=J.velhas.filter(q=>q!==o);J.conta();if(!J.velhas.length)J.ripas()})})}});return a});J.conta()}
 J.ripas=()=>{J.fase=2;const pos=[[1,1+desl],[1,5+desl],[3,Math.min(N-1,4+desl)]];J.falta=pos.length;for(const [l,c] of pos){const x=x0+l*-x0/L,cc=Math.min(N-1,c),podre=J.solto(()=>{B(0,.02,0,.09,.07,1,0x4a3b28,true);O(0,.05,.2,.14,.06,.2,0x5f5a3a)},x,Z(cc),Y(x)+.05);let n=0;const a=J.alvo({x,y:Y(x)+.2,z:Z(cc),r:.42,faz(){n++;if(n===1){J.sobe(l,cc,()=>{});discard(podre);J.solto(()=>B(0,.02,0,.085,.07,1.02,0xe0b277,true),x,Z(cc),Y(x)+.05);sound15('place');J.fala(J.telhador,'Agora três batidas no prego.',1.6)}else{tone15(180+n*40,.07,'square',.09);tone15(1400,.04,'triangle',.05);J.brilha(x,Z(cc));if(n>3){J.tira(a);J.falta--;J.conta();if(!J.falta)J.telhas()}}}})}J.conta();J.fala(J.telhador,'Olhe a ripa podre aqui embaixo. Tem que trocar antes das telhas.',3.2)}
 J.telhas=()=>{J.fase=3;J.buracos=J.quebra.map(([l,c])=>{const o={l,c};o.a=J.alvo({x:X(l),y:Y(X(l))+.12,z:Z(c),r:.36,cls:'vaga41',faz(){if(J.buracos.some(q=>q!==o&&q.c===c&&q.l<l)){J.erra();return J.fala(J.telhador,'Comece por baixo! A telha de cima cobre a de baixo, senão a água entra.',3)}
 J.tira(o.a);J.buracos=J.buracos.filter(q=>q!==o);const n=J.quebra.length-J.buracos.length;tone15(mode15[Math.min(8,n)],.2,'triangle',.09);J.sobe(l,c,()=>{});const g=telha(l,c,true),[x,y,z]=[g.position.x,g.position.y,g.position.z];J.anima(.55,u=>{g.position.set(-4.4+(x+4.4)*u,.5+(y-.5)*u+Math.sin(u*3.1)*1.2,-.1+(z+.1)*u)},()=>{sound15('place');if(!J.buracos.length)J.vidro()});J.conta()}});return o});J.conta();J.fala(J.telhador,'Agora as telhas novas. Sempre de baixo para cima!',2.8)}
 J.vidro=()=>{J.fase=4;J.mao=null;J.telhador.mira=null;J.telhador.faz='conversa';const w=J.turma[1]||J.telhador;if(w===J.telhador){J.desceu=1;w.x=-3.4;w.z=-2;w.y=0;w.rota=[]}w.v=2.4;J.janelas=J.jan.map(o=>{const q=o.lado?[o.x-.75,o.z]:[o.x,o.z+.8];o.a=J.alvo({x:o.x,y:o.y,z:o.z,r:.5,cls:'vaga41',faz(){if(J.mao==null)return J.fala(J.padre,'Primeiro escolha o vidro.',2);if(J.mao!==o.t){J.erra();const t=J.mao;return J.fala(J.padre,t>o.t?'Este vidro é grande demais. Não entra.':'Sobrou um vão. É preciso um vidro maior.',2.6)}
 J.tira(o.a);J.usados.push(o.t);J.mao=null;J.ocupado++;w.mira=null;w.rota=rota39(J.blocos,J.limites,w.x,w.z,...q);const chega=()=>{if(w.rota.length)return J.anima(.1,()=>{},chega);w.mira=[o.x,o.z];w.faz='martela47';J.anima(.9,()=>{},()=>{J.ocupado--;w.faz=w===J.telhador?'conversa':'leva47';const [,W,h]=vidros43[o.t];J.solto(()=>local12(0,0,0,o.lado,()=>{B(0,0,.05,W,h,.03,0xbfe0ea);for(const j of [-1,0,1])B(j*(W/2-.03),0,.08,.06,h,.04,0x3f6b7a,true);for(const j of [-1,0,1])B(0,j*(h/2-.03),.08,W,.06,.04,0x3f6b7a,true);beam(-W*.3,h*.05,.075,-W*.08,h*.32,.075,.03,0xeefbff)}),o.x,o.z,o.y);sound15('good');J.brilha(o.x,o.z);J.janelas=J.janelas.filter(q=>q!==o);J.conta();if(!J.janelas.length){J.fala(J.telhador,'Agora pode chover à vontade!',2);J.vence('Casa coberta e janelas fechadas. O telhado aguenta muitos anos.',1.6)}})};chega()}});return o});J.usados=[];J.conta();J.fala(J.padre,'Faltam os vidros. Escolha a medida de cada janela.',2.6)}
 J.conta=()=>{J.meta(['','Toque nas telhas quebradas para tirar. Falta'+(J.velhas.length===1?' ':'m ')+J.velhas.length+'.','Troque as ripas podres e pregue bem. Falta'+(J.falta===1?' ':'m ')+J.falta+'.','Ponha as telhas novas, de baixo para cima. Falta'+(J.buracos?.length===1?' ':'m ')+(J.buracos?.length||0)+'.','Escolha o vidro do tamanho certo e toque na janela.'][J.fase]);J.pinta()}
 J.comeca();setTimeout(()=>visita39?.J===J&&J.fala(J.telhador,'Salve Maria, padre! O senhor aponta as quebradas e nós trocamos.',2.8),700)
 },
 quadro(J){const p=J.telhador;if(J.turma&&J.fase!==J.l47){J.l47=J.fase;J.leva(J.fase===4?'vidro':J.fase===2?'ripa':'telha')}J.padre.mira=J.padre.rota.length||!p?null:[p.x,p.z];if(p&&!J.desceu)p.y=J.Y43(clamp(p.x,TELHA43.x0,0))+.1;if(J.turma[1]&&J.fase<4&&!J.turma[1].rota.length&&J.fase!==J.t43){J.t43=J.fase;J.turma[1].rota=[[[-3.4,1.6],[-3.5,.3],[-3.9,.9],[-3.2,2.9]][J.fase-1]||[-3.4,1.6]].map(q=>[...q])}},
 pe(J){J.pe.innerHTML=J.fase===4&&!J.fim?'<em>Vidros</em><div class="band41 vidro43">'+[0,1,2].map(t=>'<button type=button data-t='+t+' class="'+(J.mao===t?'on':'')+'" '+(J.usados.includes(t)?'disabled':'')+'><i style="width:'+Math.round(vidros43[t][1]*40)+'px;height:'+Math.round(vidros43[t][2]*40)+'px"></i>'+vidros43[t][0]+'</button>').join('')+'</div>':'';icons()},
 clicaPe(J,e){const b=e.target.closest('[data-t]');if(!b||b.disabled||J.ocupado)return;J.mao=+b.dataset.t;sound15('tick');J.pinta()},
 dica(J){if(J.fase===1){const o=J.velhas[0];return o&&['A telha quebrada tem limo verde.',J.alvos[0]]}if(J.fase===2)return ['A primeira batida troca a ripa. As outras três pregam.',J.alvos[0]];if(J.fase===3){const o=[...J.buracos].sort((a,b)=>a.l-b.l)[0];return o&&['Comece pela fileira de baixo.',o.a]}const o=J.janelas?.[0];return o&&['Esta janela pede o vidro '+vidros43[o.t][0].toLowerCase()+'.',o.a]}
}
