// As grandes obras: o colégio e o pré-seminário. Ficam longe da chácara, no mapa da cidade.
// Cada obra tem 3 níveis com 4 etapas. O desenho já vem pronto; o padre escolhe a pintura, o telhado e o que põe em volta.
const g46=()=>{const g=s.ch.g46??={};for(const k of ['colegio','seminario']){const o=g[k]??={};o.n??=0;o.fundo??=0;o.ex??={};o.cor??={p:k==='colegio'?0:1,t:k==='colegio'?0:2}}g.rap??=[];g.aulas??=0;g.padres??={};g.camp??={};return g}
const ob46=k=>g46()[k]
const PAR46=[['Creme',0xf4e6c8,0xb98d55],['Branco',0xf6f3ea,0x7d8a94],['Amarelo colonial',0xf0cd84,0x8a5a2a],['Rosa antigo',0xecc6b2,0x7a3b32],['Azul claro',0xc7d8e2,0x3f6b7a],['Verde claro',0xd3dfc2,0x4a7a4a],['Pedra',0xd9d0bd,0x7b7466],['Tijolo',0xc98d6b,0x6e3a2b]]
const TEL46=[['Barro',0xb5603f],['Barro escuro',0x8a4a3a],['Ardósia',0x566473],['Terracota clara',0xc97d55],['Verde cobre',0x5f8a7b],['Marrom',0x6f4a36]]
// [nome, o que passa a existir ali, custo, dias, pessoas que cabem]
const ETA46={
 colegio:{n:'Colégio São João Bosco',curto:'Colégio',ic:'school',gente:'alunos',nivel:['Escolinha','Colégio','Grande colégio'],e:[
 ['Sala de aula','Uma sala ampla, quadro-negro, carteiras de madeira e o crucifixo na parede.',900,3,12],
 ['Pátio do recreio','Pátio calçado, bancos e o mastro, onde o dia começa com a oração da manhã.',500,2,12],
 ['Cozinha e refeitório','Fogão a lenha, mesas compridas e um almoço quente para quem vem de longe.',900,3,20],
 ['Gruta de Nossa Senhora','Uma gruta de pedra com flores, onde as crianças rezam a Ave-Maria.',450,2,20],
 ['Ala das meninas','Mais três salas, com ateliê de costura e bordado.',2000,4,36],
 ['Segundo andar','Salas de latim, história e música no alto, com boa luz.',2400,5,52],
 ['Biblioteca','Vidas dos santos, clássicos e o Catecismo de São Pio X em cada estante.',1700,4,56],
 ['Campo de jogos','Gramado, traves e sombra. Dom Bosco dizia: corram, pulem, mas não pequem.',900,3,64],
 ['Capela do colégio','Uma capela própria, com sino, para a Missa dos alunos.',3800,6,72],
 ['Galeria de arcos','Um corredor coberto liga todas as salas, faça chuva ou faça sol.',2300,4,80],
 ['Segundo andar das alas','Internato para quem mora longe e sala de ciências.',3200,5,110],
 ['Portal, fonte e jardim','A entrada solene do colégio, com fonte de pedra e jardim florido.',1500,3,120]]},
 seminario:{n:'Pré-seminário São João Maria Vianney',curto:'Pré-seminário',ic:'graduation-cap',gente:'rapazes',nivel:['Casa de formação','Pré-seminário','Seminário'],e:[
 ['Casa de formação','Dormitório simples, sala de estudo e um crucifixo em cada quarto.',700,3,5],
 ['Horta e poço','Canteiros, galinheiro e água boa. Os rapazes trabalham com as mãos.',350,2,6],
 ['Refeitório','Mesa comprida, silêncio e leitura espiritual durante a refeição.',700,3,8],
 ['Oratório','Um pequeno oratório para a meditação da manhã e o terço da noite.',600,2,8],
 ['Ala de estudos','Salas de latim, gramática e canto gregoriano.',1500,4,14],
 ['Dormitório de cima','Um segundo andar com celas para cada seminarista.',1900,5,20],
 ['Claustro','Arcos em volta do pátio, para rezar o breviário caminhando.',1500,4,22],
 ['Oficina','Marcenaria e consertos. O trabalho também é oração.',700,3,24],
 ['Capela maior','Uma capela com torre, para as ordenações e a Missa conventual.',4200,6,30],
 ['Biblioteca dos Padres','Dois andares de livros: Escritura, Santo Tomás e os Padres da Igreja.',2300,4,34],
 ['Relógio e sino','O sino marca as horas da oração. Dizem que é a voz de Deus na casa.',1700,4,36],
 ['Portal, cruzeiro e ciprestes','A alameda de ciprestes leva até o cruzeiro de pedra.',1000,3,40]]}}
const EXT46={flores:['Canteiros floridos','flower-2',120,1],bancos:['Bancos de jardim','armchair',90,1],postes:['Postes de luz','lamp',160,1],arvores:['Alameda de árvores','trees',220,2],cerca:['Cerca branca','fence',180,2],imagem:['Imagem do padroeiro','church',420,2]}
const nv46=n=>n<1?0:Math.min(3,Math.floor((n-1)/4)+1),sub46=n=>(n-1)%4+1
const cabe46=k=>{const n=ob46(k).n;return n?ETA46[k].e[n-1][4]:0}
const pessoas46=k=>k==='seminario'?g46().rap.length:Math.round(cabe46(k)*clamp(.45+(s.day-(ob46(k).abriu??s.day))*.012,.45,1))
// O dinheiro doado para uma obra só paga aquela obra. O que faltar sai do caixa.
const tem46=(k,c)=>livre13()||ob46(k).fundo+s.funds>=c
function paga46(k,c){if(!tem46(k,c))return false;if(livre13())return true;const o=ob46(k),f=Math.min(o.fundo,c);o.fundo-=f;if(c>f)spend(c-f);return true}
const falta46=(k,c)=>Math.max(0,c-ob46(k).fundo-s.funds)
const preco46=(k,i=ob46(k).n)=>discount14(ETA46[k].e[i][2])
// O que ainda falta para começar a próxima etapa.
function tranca46(k){
 const o=ob46(k),i=o.n;if(i>11)return 'fim';if(o.obra)return 'obra';if(livre13())return ''
 if(k==='colegio'){if(!o.lib)return 'Só com a ajuda de um benfeitor.';if(!terra46('c1')||!terra46('c2'))return 'Faltam os terrenos: compre e quite os dois lotes do colégio.'}
 else if(!terra46('s1'))return 'Falta o terreno: compre e quite o Sítio da Nascente.'
 const nv=[1,12,16][Math.floor(i/4)];if(i%4===0&&i&&level()<nv)return 'O nível '+(i/4+1)+' pede o padre no nível '+nv+'.'
 if(k==='seminario'&&i===4&&g46().aulas<10)return 'Dê 10 aulas aos rapazes para abrir o nível 2 ('+g46().aulas+' até agora).'
 if(k==='seminario'&&i===8&&g46().aulas<25)return 'Dê 25 aulas aos rapazes para abrir o nível 3 ('+g46().aulas+' até agora).'
 return ''
}
const terra46=i=>!!h43().lotes[i]?.meu
function comeca46(k){
 const o=ob46(k),t=tranca46(k);if(t){note(t==='obra'?'Uma etapa já está em obras.':t);return false}const c=preco46(k);if(!paga46(k,c)){note('Faltam '+cash(falta46(k,c))+'.');return false}
 o.obra={i:o.n,de:s.day,ate:s.day+ETA46[k].e[o.n][3]};if(livre13())conclui46(k);sound15('level');save();return true
}
function conclui46(k){const o=ob46(k),i=o.obra.i;delete o.obra;o.n=i+1;if(!i)o.abriu=s.day;soma41('obra46');missao43xp=true;try{award(20+i*6,8+i*3,0)}finally{missao43xp=false}return ETA46[k].e[i][0]}

/* ---------- Desenho ---------- */
// Bloco com telhado de duas águas; alto=1 tem dois andares.
function bloco46(x,z,w,d,alto,c,{r=0,porta=true,jan,ch=0}={}){
 const h=alto?5.1:2.9,m=Math.max(1,Math.floor((w-1.9)/3.1)),js=jan??[-1,1].flatMap(j=>[...Array(m)].map((_,i)=>j*(1.75+i*1.55)));predio44(x,z,r,{w,d,h,alto,cor:c.p,barra:c.b,telha:c.t,porta:c.b,jan:js.filter(u=>Math.abs(u)<w/2-.6),sobe:1.5})
 if(!porta)local12(x,0,z,r,()=>B(0,1.2,d/2+.12,1.7,2.5,.24,c.p));if(ch)local12(x,0,z,r,()=>{B(w*.3,h+1.4,-d*.12,.55,1.7,.55,0xb1836a,true);B(w*.3,h+2.3,-d*.12,.7,.14,.7,0x7a5a48,true)})
}
function arcos46(x0,x1,z,c,fundo=1.9){
 const n=Math.max(2,Math.round((x1-x0)/2.05)),p=(x1-x0)/n;B((x0+x1)/2,.09,z-fundo/2+.2,x1-x0+.5,.18,fundo+.5,0xcabfa6,true)
 for(let i=0;i<=n;i++){const x=x0+i*p;B(x,1.12,z,.34,2.1,.34,0xf6efdd,true);B(x,2.2,z,.46,.14,.46,c.b,true);B(x,.26,z,.46,.2,.46,c.b)}
 for(let i=0;i<n;i++){const x=x0+(i+.5)*p,r=p/2-.17;for(let k=0;k<7;k++){const a=(k+.5)/7*Math.PI;B(x+Math.cos(a)*(r+.11),2.27+Math.sin(a)*.62,z,.36,.22,.3,0xf6efdd,false,0,0,a+Math.PI/2)}}
 B((x0+x1)/2,3.02,z,x1-x0+.34,.3,.34,c.p,true);const L=Math.hypot(fundo+.5,.5);B((x0+x1)/2,3.36,z-fundo/2+.1,x1-x0+.7,.13,L,c.t,true,.24);for(let i=x0-.3;i<x1+.3;i+=.24)beam(i,3.18,z+.36,i,3.66,z-fundo+.02,.07,c.t)
}
function poco46(x,z){C(x,.42,z,1.3,.84,1.3,0xb9ab92,true);C(x,.85,z,1.45,.12,1.45,0xcfc6b2,true);C(x,.9,z,1.02,.05,1.02,0x5f8ca0);for(const j of [-1,1])B(x+j*.6,1.55,z,.13,1.5,.13,0x7a4e2e,true);beam(x-.7,2.02,z,x+.7,2.02,z,.09,0x7a4e2e);tiles12(x,2.25,z,1.8,1.3,.55,0x9c5238);C(x,1.5,z,.26,.28,.26,0x8a6a42,true);beam(x,1.62,z,x,2,z,.025,0xd9c9a2)}
function banco46(x,z,r=0){local12(x,0,z,r,()=>{B(0,.45,0,1.5,.08,.44,0x8a5a35,true);B(0,.76,-.21,1.5,.36,.07,0x8a5a35,true);for(const j of [-1,1])B(j*.58,.22,0,.08,.44,.38,0x3a3a3a)})}
function fonte46(x,z){C(x,.26,z,3.2,.5,3.2,0xcfc6b2,true);C(x,.49,z,2.75,.08,2.75,0x7fb4c4);C(x,.95,z,.4,1,.4,0xcfc6b2,true);C(x,1.46,z,1.5,.17,1.5,0xcfc6b2,true);C(x,1.56,z,1.26,.05,1.26,0x9fd0dc);C(x,1.9,z,.24,.6,.24,0xcfc6b2);C(x,2.22,z,.75,.12,.75,0xcfc6b2,true);O(x,2.42,z,.3,.34,.3,0xcfc6b2,true)}
function cipreste46(x,z,k=1){C(x,.25*k,z,.18*k,.5*k,.18*k,0x6b4a30);for(const [y,w,h,c] of [[1.35,.95,2.1,0x4c6e45],[2.35,.74,1.9,0x587b4c],[3.2,.44,1.3,0x648859]])O(x,y*k,z,w*k,h*k,w*k,c,true)}
function flores46(x,z,w,i=0){B(x,.1,z,w,.2,.62,0xa9805a,true);for(let q=0;q<w/.2;q++){const u=x-w/2+.14+q*.2,v=z+(q%3-1)*.15;O(u,.27,v,.22,.24,.22,q%2?0x6f9150:0x82a45c);if(q%2)O(u,.42,v,.14,.13,.14,[0xe9909a,0xfbf6ea,0xe9b84a,0xb74455][(q+i)%4])}}
function portal46(z,c,l=3.2){for(const j of [-1,1]){B(j*l/2,1.5,z,.8,3,.8,c.p,true);B(j*l/2,.3,z,.95,.6,.95,c.b,true);B(j*l/2,3.08,z,1,.18,1,0xf6efdd,true);B(j*(l/2+1.9),.75,z,3,1.5,.36,c.p,true);B(j*(l/2+1.9),1.56,z,3.1,.14,.5,c.t,true)}for(let k=0;k<9;k++){const a=(k+.5)/9*Math.PI;B(Math.cos(a)*(l/2),3.1+Math.sin(a)*1.05,z,.62,.4,.6,c.p,true,0,0,a+Math.PI/2)}cross(0,4.95,z,.9,0x5b3d29);B(0,4.3,z,.5,.4,.5,0xf6efdd,true)}
function gruta46(x,z){for(let i=0;i<22;i++){const a=i/21*Math.PI,r=1.25+(i%3)*.12;G(x+Math.cos(a)*r,.35+Math.sin(a)*1.9,z-.2+(i%2)*.24,.85,.75,.9,[0x9a9384,0xaaa393,0x8b8577][i%3],true)}for(let i=0;i<9;i++)G(x-1.1+i*.28,.9+(i%3)*.4,z-.72,.7,.9,.5,[0x7d776a,0x8b8577][i%2]);B(x,.3,z,1.6,.6,1,0xaaa393,true);imagem19('fatima',x,.6,z,.62);for(const j of [-1,1])for(let i=0;i<4;i++){O(x+j*(.55+i*.26),.3,z+.72+i%2*.2,.3,.3,.3,0x6f9150);O(x+j*(.55+i*.26),.5,z+.76+i%2*.2,.15,.14,.15,[0xe9909a,0xfbf6ea][i%2])}}
function torreSino46(x,y,z,c){B(x,y+1.4,z,2.1,2.8,2.1,c.p,true);B(x,y+2.86,z,2.4,.16,2.4,c.b,true);C(x,y+1.75,z+1.07,1.15,.08,1.15,0xfaf6ea,true,Math.PI/2);C(x,y+1.75,z+1.1,1.32,.04,1.32,c.b,false,Math.PI/2);B(x,y+1.93,z+1.15,.07,.42,.04,0x2f2d2b);B(x+.14,y+1.75,z+1.15,.3,.07,.04,0x2f2d2b);C(x-1.07,y+1.75,z,1.15,.08,1.15,0xfaf6ea,true,0,0,Math.PI/2)
 for(const j of [-1,1])for(const q of [-1,1])B(x+j*.8,y+3.6,z+q*.8,.32,1.4,.32,c.p,true);B(x,y+4.36,z,2.2,.18,2.2,c.b,true);O(x,y+3.75,z,.62,.7,.62,0xc79a3f,true);cone(x,y+5.2,z,2.5,1.6,2.5,c.t,true);cross(x,y+6.4,z,.8,0x5b3d29)}
function capela46(x,z,k,c){local12(x,0,z,0,()=>{const w=4.6*k,d=6.8*k,h=3.7*k;B(0,.1,0,w+.8,.2,d+.8,0xc8bca4,true);B(0,h/2+.2,0,w,h,d,c.p,true);B(0,.55,0,w+.06,.7,d+.06,c.b);empena44(0,h+.2,d/2-.13,w,1.8*k,.26,c.p);tiles12(0,h+.2,0,w+.7,d+.3,.01,c.t);local12(0,h+.2,0,1,()=>tiles12(0,0,0,d+.3,w+.7,1.8*k,c.t))
 B(0,1.35*k,d/2+.03,1.5*k,2.4*k,.1,0xf6efdd,true);B(0,1.25*k,d/2+.09,1.2*k,2.1*k,.08,c.b,true);C(0,h*.86,d/2+.04,1.05*k,.14,1.05*k,0xf6efdd,true,Math.PI/2);C(0,h*.86,d/2+.1,.82*k,.1,.82*k,0x5f86a8,false,Math.PI/2);for(let i=0;i<3;i++){const z=-d/2+1.3*k+i*2*k;B(-w/2-.03,2.1*k,z,.08,1.7*k,.75*k,0xf6efdd,true);B(-w/2-.08,2.1*k,z,.06,1.4*k,.5*k,0x5f7f9a)}cross(0,h+2.6*k,d/2-.1,.8*k,0x5b3d29)})}
// Tudo o que já existe na obra, até a etapa n. x e z ficam em volta do centro do terreno; a frente é +z.
function desenha46(k,n,o){
 const [,p,b]=PAR46[o.cor.p],c={p,b,t:TEL46[o.cor.t][1]},f=i=>n>=i
 if(k==='colegio'){
 if(f(1))bloco46(0,-3,6.8,4.8,f(6)?1:0,c)
 if(f(2)){B(0,.05,3,11,.1,6.4,0xd9c9a4,true);for(let i=0;i<5;i++)B(-4.4+i*2.2,.11,3,.05,.02,6.2,0xc2b08a);for(let i=0;i<3;i++)B(0,.112,1+i*2,10.8,.02,.05,0xc2b08a);banco46(-4.4,4.8,1);banco46(4.4,4.8,3);C(3.4,.2,1.2,.5,.4,.5,0xb9ab92,true);beam(3.4,.2,1.2,3.4,5.6,1.2,.08,0xd8d2c4);B(3.95,5.1,1.2,1.05,.7,.04,0x4a7a4a);O(3.95,5.1,1.23,.36,.32,.02,0xe9c84a);if(!f(12))poco46(-3.2,1.6)}
 if(f(3))bloco46(-6.7,-3.3,5.6,4.4,f(11)?1:0,c,{ch:1})
 if(f(4))gruta46(-10.6,2.6)
 if(f(5))bloco46(6.7,-3.3,5.6,4.4,f(11)?1:0,c)
 if(f(7)){bloco46(-8,-9,6.4,4.4,1,c)}
 if(f(8)){B(9.4,.04,4.2,6.4,.08,7.6,0x86aa58,true);for(const [x,z,w,d] of [[9.4,.55,6,.08],[9.4,7.85,6,.08],[6.4,4.2,.08,7.3],[12.4,4.2,.08,7.3],[9.4,4.2,6,.08]])B(x,.09,z,w,.02,d,0xfaf6ea);C(9.4,.085,4.2,1.7,.02,1.7,0xfaf6ea);C(9.4,.09,4.2,1.55,.02,1.55,0x86aa58);for(const z of [.6,7.8]){for(const j of [-1,1])B(9.4+j*.95,.65,z,.09,1.3,.09,0xfaf6ea,true);B(9.4,1.3,z,2,.09,.09,0xfaf6ea,true)}O(8.6,.22,5.2,.26,.26,.26,0xfaf6ea,true)}
 if(f(9)){capela46(12.4,-9.6,1.12,c);B(8.9,3.9,-7.4,1.9,7.8,1.9,c.p,true);B(8.9,6.1,-6.42,.8,1.2,.1,0x4b3a30);B(7.92,6.1,-7.4,.1,1.2,.8,0x4b3a30);O(8.9,6.05,-6.38,.45,.45,.16,0xc79a3f);B(8.9,7.86,-7.4,2.15,.16,2.15,c.b,true);cone(8.9,8.7,-7.4,2.6,1.6,2.6,c.t,true);cross(8.9,9.9,-7.4,.8,0x5b3d29)}
 if(f(10))arcos46(-9.6,9.6,.35,c)
 if(f(12)){fonte46(0,3.9);portal46(8.4,c);for(const j of [-1,1]){flores46(j*3.4,6.4,2.6,j+1);hedge(j*1.9,7.4,.6)}}
 }else{
 if(f(1))bloco46(0,-3,7.2,4.8,f(6)?1:0,c,{ch:f(6)?0:1})
 if(f(2)){for(let j=0;j<3;j++)for(let i=0;i<8;i++){if(!i)B(-9,.09,2.4+j*1.25,5.2,.18,.75,0x8f6642,true);O(-11.2+i*.63,.34,2.4+j*1.25,.36,.4+.12*(i%2),.36,[0x7f9a45,0x5d8348,0x9ab25a][(i+j)%3],i%2===0);if(j===1&&i%2)O(-11.2+i*.63,.5,2.45+j*1.25,.13,.13,.13,0xd9574a)}poco46(-4.7,3.6);if(!f(8))for(const [x,z] of [[-7,6.6],[-8.2,7],[-6.2,7.4]]){O(x,.28,z,.36,.34,.46,0xfaf0dc,true);O(x,.52,z+.18,.2,.24,.2,0xfaf0dc,true);O(x,.66,z+.2,.06,.1,.14,0xb2343c)}}
 if(f(3))bloco46(6.6,-3.3,5,4.4,f(10)?1:0,c,{ch:1})
 if(f(9)){capela46(-8.4,-5,1.18,c)}else if(f(4))capela46(-7,-3.6,.72,c)
 if(f(5)){bloco46(3.6,-9,8.4,4.2,f(10)?1:0,c)}
 if(f(7)){arcos46(-4.2,9.2,.35,c);for(const x of [-2.4,6.6]){for(const [u,w] of [[1.9,2.4],[4.6,2.4]])B(x+(x>0?1.6:-1),.15,u+1,1.2,.3,w,0x7f9a55,true)}C(2.1,.06,3.7,3.4,.06,3.4,0xdac9a2,true)}
 if(f(8)){local12(11.4,0,3.6,3,()=>{B(0,1.25,0,5,2.5,3.4,0xa87b4c,true);for(let i=0;i<10;i++)B(-2.3+i*.5,1.25,1.72,.04,2.4,.03,0x7a5230);B(0,1.05,1.75,1.7,2.1,.08,0x5e3d26,true);tiles12(0,2.5,0,5.7,4.2,1.1,c.t,false)});for(let i=0;i<9;i++)C(10.4+(i%3)*.36,.2+Math.floor(i/3)*.3,7,.3,1.1,.3,0x9c6b3f,true,Math.PI/2)}
 if(f(11))torreSino46(0,6.05,-3.2,c)
 if(f(12)){portal46(8.6,c);cruzeiro46(2.1,3.7);for(const j of [-1,1])for(let i=0;i<4;i++)cipreste46(j*2.6+(j>0?1.4:0),6.9-i*.02-(i?i*0:0),.95);for(const x of [-5.2,-7.4,7,9.2])cipreste46(x,8.6,.9)}
 }
 // O que o padre escolheu pôr em volta.
 const e=o.ex
 if(e.flores)for(const [x,w] of [[-2.7,2.2],[2.7,2.2],[-7,3.4],[7,3.4]])if(!(k==='seminario'&&x===-7))flores46(x,k==='colegio'&&f(10)||k==='seminario'&&f(7)&&x>-5?1.05:-.35,w,Math.round(x))
 if(e.bancos)for(const [x,z,r] of k==='colegio'?[[-6.6,5.6,1],[5.4,6.6,3],[-6.6,3.4,1]]:[[-1.6,5.4,1],[5.8,5.4,3],[-2.6,2.2,1]])banco46(x,z,r)
 if(e.postes)for(const [x,z] of [[-3.1,7.2],[3.1,7.2],[-12.2,6],[12.8,-.6]]){C(x,.12,z,.36,.24,.36,0x3a3a3a,true);C(x,1.4,z,.1,2.6,.1,0x3a3a3a,true);O(x,2.9,z,.36,.44,.36,0xffe9b0,true);cone(x,3.2,z,.42,.2,.42,0x3a3a3a)}
 if(e.arvores)for(const [x,z,q] of [[-12.6,-1.4,.95],[-13,-6.4,1.1],[13.2,-4,.95],[-13,8.2,.85],[13.4,9,.85],[-2.4,-10.6,1.05]])tree(x,z,q)
 if(e.cerca)for(const j of [-1,1])for(let i=0;i<13;i++){const x=j*(f(12)?5.4:1.9)+j*i*.72;if(Math.abs(x)>13.6)continue;B(x,.5,9.2,.1,1,.1,0xfaf6ea,true);cone(x,1.06,9.2,.14,.14,.14,0xfaf6ea);if(Math.abs(x)<13)for(const y of [.4,.78])B(x+j*.36,y,9.2,.72,.09,.05,0xfaf6ea)}
 if(e.imagem){const x=k==='colegio'?-6.2:-2,z=k==='colegio'?7.4:7;C(x,.2,z,1.5,.4,1.5,0xb9ab92,true);C(x,.85,z,.95,.95,.95,0xcfc6b2,true);C(x,1.36,z,1.15,.12,1.15,0xb9ab92,true);imagem19(k==='colegio'?'jose':'coracao',x,1.42,z,.86)}
}
function cruzeiro46(x,z){for(const [y,w] of [[.15,2.2],[.42,1.6],[.68,1.05]])B(x,y,z,w,.28,w,0xc8bca4,true);B(x,2.3,z,.32,3.1,.32,0xd8ccb4,true);B(x,2.95,z,1.6,.32,.32,0xd8ccb4,true)}
const lugar46={colegio:[[0,-3],[0,3],[-6.7,-3.3],[-10.6,2.6],[6.7,-3.3],[0,-3],[-8,-9],[9.4,4.2],[12,-9.4],[0,.4],[6.7,-3.3],[0,7]],seminario:[[0,-3],[-8.6,3.6],[6.6,-3.3],[-7,-3.6],[3.6,-9],[0,-3],[2.4,2],[11.4,3.6],[-8.4,-5],[6.6,-3.3],[0,-3],[2.1,7]]}
function andaime46(x,z){for(const [a,b] of [[-1.7,0],[1.7,0],[-1.7,1.1],[1.7,1.1]])B(x+a,1.7,z+b,.11,3.4,.11,0xb98b52,true);for(const y of [1.3,2.7]){B(x,y,z+.55,3.7,.09,1.2,0xc9a46a,true);beam(x-1.7,y+.55,z+1.1,x+1.7,y+.55,z+1.1,.06,0xb98b52)}beam(x-1.7,.1,z+1.1,x+1.7,1.3,z+1.1,.06,0xb98b52);for(let i=0;i<10;i++)B(x+2.6+(i%3)*.42,.13+Math.floor(i/3)*.24,z+1.3+(i%2)*.06,.38,.2,.24,0xb5603f,true);O(x-2.8,.25,z+1.5,1.5,.6,1.2,0xd8c290,true)}
// Um objeto só, para pôr na cena ou, bem pequeno, no mapa.
const modelo46=(k,n,o)=>objeto45(()=>desenha46(k,n,o))

/* ---------- Visita à obra ---------- */
let aba46='obra'
CENAS39.obra={nome:'',cls:'obra46',lente:'obra',pan:[15,13],fundo:0x9dae62,bot:250,lado:-400,direita:true,
 tam:()=>innerWidth<innerHeight?[23,27]:[31,24],centro:()=>[0,1.4,-1],
 monta(J,A){
 const k=J.k=J.v.obra,o=ob46(k),E=ETA46[k],R=J.r;Object.assign(sun.shadow.camera,{left:-24,right:24,top:24,bottom:-24});sun.shadow.camera.updateProjectionMatrix();J.ui.querySelector('.meta39 b').textContent=E.n
 start();B(0,-.3,0,120,.6,120,0x9dae62);B(0,.012,11.6,120,.05,2.6,k==='colegio'?0xa29a8c:0xc9a673,true);B(0,.02,8.6,2.4,.05,4.4,0xdac9a2);for(let i=0;i<70;i++){const x=(i*7.31)%33-16.5,z=(i*4.7)%25-12.5;if(Math.abs(x)<13.4&&z<9.6&&z>-11&&o.n)continue;if(z>10)continue;B(x,.05,z,.05,.16,.05,0x7f9a45);B(x+.09,.04,z+.05,.05,.12,.05,0x8daa50)}
 for(const [x,z,q] of [[-15.4,-11,1.2],[-15.6,3,1],[15.6,-10.8,1.25],[15.4,-1.4,1],[4.6,-12.6,1.1],[-6,-12.8,1.2],[-11.6,-12.6,1],[16.4,-13.6,1.05]])tree(x,z,q)
 if(!o.n&&!o.obra){for(const [x,z] of [[-8,-7],[8,-7],[-8,4],[8,4]]){B(x,.4,z,.12,.8,.12,0xb98b52,true);O(x,.86,z,.18,.18,.18,0xb2343c)}for(const [a,b,c,d] of [[-8,-7,8,-7],[-8,4,8,4],[-8,-7,-8,4],[8,-7,8,4]])beam(a,.6,b,c,.6,d,.035,0xf0e6cc);B(0,1.15,4.9,2.6,1.2,.09,0xfaf3e2,true);for(const j of [-1,1])B(j*1.05,.6,4.85,.12,1.2,.12,0x7a4e2e,true)}
 bake()
 J.refaz=()=>{J.pred&&discard(J.pred);J.pred=objeto45(()=>{desenha46(k,o.n,o);if(o.obra){const [x,z]=lugar46[k][o.obra.i];andaime46(x,z+3)}});root.add(J.pred);dirty=true};J.refaz()
 J.padreEm(0,10.6,Math.PI);J.limites=[-14,.9,14,11.8];J.blocos=[];gente46(J,A)
 J.meta(o.obra?'Em obras: '+E.e[o.obra.i][0]+'. Fica pronto '+dia41(o.obra.ate)+'.':o.n?E.nivel[nv46(o.n)-1]+' • '+pessoas46(k)+' '+E.gente:'O terreno está pronto para a primeira etapa.')
 },
 pe(J){painel46(J)},
 clicaPe(){},dica:()=>null}
// Alunos, rapazes, operários e padres que andam por ali.
const falas46={
 colegio:['Salve Maria, padre! Hoje aprendi o ato de contrição inteirinho.','Padre, o senhor joga com a gente no recreio?','A professora contou a história de São Domingos Sávio.','Rosa, rosae, rosam… Já sei a primeira declinação!','A minha mãe disse que aqui eu aprendo a rezar e a contar.'],
 seminario:['Salve Maria, padre. O silêncio desta casa faz bem à alma.','Hoje fiz a meditação sobre a Paixão. Uma hora passou voando.','A horta deu couve para a semana toda, padre!','O latim é difícil, mas o breviário vale cada verbo.','Reze pela minha perseverança, padre.'],
 obra:['Salve Maria, padre! A parede está subindo reta.','São José é o nosso mestre de obras.','Com fé e cimento a gente termina na semana!']}
function gente46(J,A){
 const k=J.k,o=ob46(k),R=[[[-9,8.4],[9,8.4],[9,9.6],[-9,9.6]],[[-3.8,2.6],[3.8,2.6],[3.8,5.9],[-3.8,5.9]],[[4,8],[-6,8],[-6,5.8],[4,5.8]],[[10,9.8],[2,9.8],[2,7.4],[10,7.4]]],diz=(p,l)=>{const a=J.alvo({x:p.x,y:1.5,z:p.z,r:.5,cls:'gente46',faz(){J.fala(p,l[Math.floor(J.r()*l.length)],3.6);if(!today('oi46'+k)){s.done.push('oi46'+k);award(2,2);save()}}});a.p=p;(J.vivos??=[]).push(a)}
 const n=o.n?Math.min(innerWidth<700?6:9,2+Math.ceil(pessoas46(k)/6)):0
 for(let i=0;i<n;i++){const r=R[i%4],t=(i*3+1)%4,q=[...r.slice(t),...r.slice(0,t)].map(([x,z])=>[x+(i%3-1)*.5,z+(i%2)*.4]);const nome=g46().rap[i],p=k==='seminario'?A.pessoa('gente',...q[0],0,'',{nome:nome||'Tiago Lemos'}):A.pessoa(J.quem(A.crianca),...q[0],0,'');Object.assign(p,{ciclo:true,rota:q.map(a=>[...a]),v:.8+.12*(i%4)});diz(p,falas46[k])}
 if(o.obra){const [x,z]=lugar46[k][o.obra.i];for(let i=0;i<3;i++){const p=A.pessoa(J.quem(A.homem),x-2.4+i*2.3,Math.min(8,z+5.2+(i%2)*.7),Math.PI,i===1?'carrega':'serve');diz(p,falas46.obra)}}
 if(k==='seminario'||k==='colegio')for(const [id,g] of Object.entries(g46().padres)){if((g.serv==='aulas')!==(k==='seminario')||g.serv!=='aulas'&&g.serv!=='colegio')continue;const p=A.pessoa('gente',-2.4,7,.6,'conversa',{nome:PADRES46[id].n});diz(p,PADRES46[id].falas)}
}
const qObra46=CENAS39.obra;qObra46.quadro=J=>{for(const a of J.vivos||[]){a.x=a.p.x;a.z=a.p.z;a.perto=null}}
function painel46(J){
 const k=J.k,o=ob46(k),E=ETA46[k],n=o.n,t=tranca46(k);let b=''
 if(aba46==='obra'){
 const i=o.obra?o.obra.i:Math.min(11,n),e=E.e[i],nv=Math.floor(i/4)
 b='<div class=nivel46>'+E.nivel.map((q,j)=>'<span class="'+(j===nv?'on':'')+(n>=j*4+4?' ok':'')+'"><b>'+q+'</b><i>'+[0,1,2,3].map(u=>'<u class="'+(n>j*4+u?'on':o.obra&&o.obra.i===j*4+u?'vez':'')+'"></u>').join('')+'</i></span>').join('')+'</div>'
 b+=n>11?'<div class=eta46><b>Obra completa</b><p>Que Deus conserve esta casa por muitas gerações.</p></div>':'<div class=eta46><small>Nível '+(nv+1)+', etapa '+(i%4+1)+' de 4</small><b>'+e[0]+'</b><p>'+e[1]+'</p></div>'
 b+=n>11?'':o.obra?'<div class=faz46>'+icon('hammer')+'<span>Fica pronto '+dia41(o.obra.ate)+'</span></div>':t?'<div class="faz46 off">'+icon('lock')+'<span>'+t+'</span></div>':'<button type=button data-o=faz class=gold>'+icon('hammer')+'Construir • '+cash(preco46(k))+'</button>'
 b+='<div class=duo46>'+(k==='seminario'&&n||k==='colegio'&&n?'<button type=button data-o=aula>'+icon('book-open')+(k==='seminario'?'Dar aula':'Dar catecismo')+'</button>':'')+'<button type=button data-o=camp>'+icon('megaphone')+'Pedir ajuda</button></div><small class=fundo46>'+icon('piggy-bank')+'Fundo da obra: '+cash(o.fundo)+'</small>'
 }else if(aba46==='tinta')b=n?'<small>Paredes</small><div class=tinta46>'+PAR46.map((c,i)=>'<button type=button data-p='+i+' class="'+(o.cor.p===i?'on':'')+'" style="--c:#'+c[1].toString(16).padStart(6,'0')+'" aria-label="'+c[0]+'"></button>').join('')+'</div><small>Telhado</small><div class=tinta46>'+TEL46.map((c,i)=>'<button type=button data-t='+i+' class="'+(o.cor.t===i?'on':'')+'" style="--c:#'+c[1].toString(16).padStart(6,'0')+'" aria-label="'+c[0]+'"></button>').join('')+'</div>':'<div class=eta46><p>Construa a primeira etapa para escolher as cores.</p></div>'
 else b=n?'<div class=ext46>'+Object.entries(EXT46).map(([q,[nome,ic,c,nv]])=>{const lib=livre13()||nv46(n)>=nv,tem=o.ex[q]!=null;return '<button type=button data-e='+q+' class="'+(o.ex[q]?'on':'')+(lib?'':' off')+'">'+icon(lib?ic:'lock')+'<span>'+nome+'<small>'+(!lib?'Nível '+nv:tem?o.ex[q]?'Colocado':'Guardado':cash(c))+'</small></span></button>'}).join('')+'</div>':'<div class=eta46><p>Construa a primeira etapa para arrumar os arredores.</p></div>'
 J.pe.innerHTML='<div class=painel46><div class=abas46>'+[['obra','hammer','Obra'],['tinta','paintbrush','Pintura'],['volta','trees','Arredores']].map(([q,ic,n])=>'<button type=button data-a46='+q+' class="'+(aba46===q?'on':'')+'">'+icon(ic)+n+'</button>').join('')+'<button type=button data-o=esconde aria-label="Esconder ou mostrar">'+icon('chevron-down')+'</button></div><div class=corpo46>'+b+'</div></div>';icons();J.pe.classList.toggle('curto46',!!J.curto)
 J.pe.onclick=ev=>{const q=ev.target.closest('button');if(!q||J.ocupado&&!q.dataset.a46)return;const d=q.dataset;sound15('tick')
 if(d.a46){aba46=d.a46;J.curto=false}
 else if(d.p!=null){o.cor.p=+d.p;J.refaz();save()}
 else if(d.t!=null){o.cor.t=+d.t;J.refaz();save()}
 else if(d.e){const [nome,,c,nv]=EXT46[d.e];if(!livre13()&&nv46(n)<nv)return note('Libera no nível '+nv+' da obra.');if(o.ex[d.e]==null){if(!paga46(k,c))return note('Faltam '+cash(falta46(k,c))+'.');o.ex[d.e]=1;sound15('place')}else o.ex[d.e]=o.ex[d.e]?0:1;J.refaz();save()}
 else if(d.o==='esconde')J.curto=!J.curto
 else if(d.o==='faz'){if(comeca46(k)){J.refaz();J.meta(o.obra?'As obras começaram! Fica pronto '+dia41(o.obra.ate)+'.':E.e[o.n-1][0]+' está de pé!');for(const [x,z] of [[-2,6],[0,6.6],[2,6]])J.brilha(x,z)}}
 else if(d.o==='camp')return visita39.sai({camp:k})
 else if(d.o==='aula')return visita39.sai({aula:k})
 painel46(J)}
}
function visita46(k,volta){
 if(cinema&&!visita39)return;D.close();closePop15?.()
 const fim=()=>volta?volta():hud(),de=()=>visita46(k,volta)
 cena39({k:0,N:1,faces:[],ids:[],id:0,tipo:'obra',nv:0,obra:k},r=>{if(r?.camp)return campanha46(k,de);if(r?.aula)return aula46(r.aula,de);fim()})
}
