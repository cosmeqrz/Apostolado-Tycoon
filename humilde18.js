// O começo pobre: quintal e casa de Helena, com cadeiras de plástico e o altar portátil do padre.
// Medidas em metros. O tampo da mesa fica na mesma altura dos outros altares, para a Missa servir nos dois.
const pobre18=()=>yard()||!!story14().house&&!obraNova38()
const altarSimples18=()=>pobre18()&&!(taste().mensa??s.altar)&&!taste().screen
const cal18=0xf0e8d6,panoBranco18=0xfffcf2,palha18=0xb98d55,zinco18=0xa9aca6

// Cadeira de plástico de braços. O encosto fica em +Z e quem senta olha para o altar.
function cadeira18(x,z,c,giro=0){
 local12(x,0,z,giro,()=>{
 for(let i of [-1,1]){
 beam(i*.215,0,-.235,i*.185,.5,-.18,.052,c);beam(i*.215,0,.25,i*.185,.52,.18,.052,c)
 beam(i*.205,.5,-.18,i*.225,.74,-.17,.045,c);B(i*.225,.75,.03,.06,.032,.44,c,true)
 beam(i*.2,.5,.2,i*.205,1.06,.285,.05,c)
 }
 B(0,.5,-.01,.43,.04,.42,c,true);B(0,.468,-.215,.43,.075,.028,c)
 for(let i of [-2,-1,0,1,2])beam(i*.07,.55,.215,i*.07,1.04,.283,.04,c)
 B(0,1.075,.29,.43,.085,.036,c,true)
 })
}
function cadeiras18(w=2.6){
 for(let x of w>2.7?[-1.16,-.58,0,.58,1.16]:[-.92,-.31,.31,.92]){
 const k=random();cadeira18(x,(random()-.5)*.05,k<.82?0xf6f4ee:k<.92?0x7fa3b8:0x8fae8d,(random()-.5)*.09)
 }
}

// Objetos de prata simples, vidro e madeira comum.
const vidro18=[[0,0],[.42,0],[.5,.12],[.46,.45],[.2,.68],[.2,.86],[.3,1],[0,1]],sino18=[[0,1],[.12,.98],[.2,.86],[.26,.4],[.5,.06],[.5,0],[0,0]]
function galheta18(x,y,z,c){turn11(x,y,z,.1,.2,c,vidro18);O(x,y+.225,z,.045,.05,.045,0xdfe9ea);C(x+.055,y+.12,z,.016,.1,.016,0xdfe9ea)}
// Mesa de casa forrada até perto do chão, com a maleta do altar aberta em cima.
function altarPobre18(){
 Oratorio21.mesa()
 // Credência: um caixote com toalha, as galhetas, a bacia do lavabo e o manustérgio.
 local12(2.02,0,.02,0,()=>{
 for(let v of [.12,.36,.6])for(let j of [-1,1]){B(0,v,j*.25,.68,.17,.025,palha18,true);B(j*.33,v,0,.025,.17,.5,0xa67c48,true)}
 B(0,.72,0,.72,.03,.56,0xa67c48,true);B(0,.742,0,.6,.014,.6,panoBranco18,true);B(0,.62,.302,.6,.24,.012,panoBranco18)
 C(-.12,.757,0,.36,.015,.24,0xc4c6c0,true);galheta18(-.2,.763,0,0x8c3540);galheta18(-.04,.763,0,0xcfe0e2)
 turn11(.18,.75,-.05,.24,.08,0xe6e4dc,[[0,0],[.3,0],[.5,1],[.44,1],[.26,.15],[0,.15]]);B(.18,.755,.18,.2,.02,.14,panoBranco18,true)
 })
 // Sineta no degrau, junto do acólito.
 turn11(1.4,0,.74,.15,.13,0xc79b47,sino18);C(1.4,.18,.74,.035,.12,.035,0x7a4a29)
}

// Janela de tábuas, sem vidro, com cortina de pano.
function janela18(x,y,z,r,c,dentro=false){
 local12(x,y,z,r,()=>{
 B(0,0,0,1.12,1.3,.1,0x7b5b40,true);B(0,0,.045,.94,1.12,.03,dentro?pane15(0xcfe3e4):pane15(0x3b3430))
 B(0,0,.07,.05,1.12,.03,0x7b5b40);B(-.27,.12,.066,.36,.84,.012,0xe8dcc0);for(let i of [-1,0,1])B(-.27+i*.1,.12,.075,.02,.82,.008,0xd2c3a0)
 for(let j of [-1,1])local12(j*.55,0,.05,-j*.3,()=>{
 for(let i=0;i<4;i++)B(j*(.07+i*.125),0,0,.12,1.18,.04,i%2?c:shade18(c),true)
 for(let v of [-.4,.4])B(j*.25,v,.03,.46,.07,.02,shade18(c))
 })
 B(0,-.68,.05,1.24,.08,.2,0x8d6b4c,true)
 })
}
const shade18=c=>new T.Color(c).multiplyScalar(.84).getHex()
// Quintal dos pais: lona em quatro paus, estrado de tábuas e um tapete de casa.
function quintal18(){
 B(0,.0525,-1.38,5.7,.105,.44,0x9a744d,true)
 for(let i=0;i<13;i++)B(0,.1,-5.24+i*.293,5.6,.21,.275,i%2?0x9a744d:0xa9825a,true)
 B(0,.216,-2.35,1.9,.014,1.3,0x8d5a4a,true);for(let i=-4;i<=4;i++)B(i*.2,.225,-2.35,.05,.006,1.28,i%2?0xd9bf8d:0x6c7f72)
 const t=[[-2.67,-5.1],[2.67,-5.1],[-2.67,-1.9],[2.67,-1.9]]
 for(let [x,z] of t){beam(x,0,z,x*.985,3.85,z,.11,0x86643f,true);beam(x,3.7,z,x*1.36,0,z*(z<-3?1.13:.72),.022,0xd8cdb2)}
 beam(0,0,-5.12,0,4.33,-5.12,.11,0x86643f,true);beam(-2.63,3.78,-1.9,2.63,3.78,-1.9,.07,0x86643f)
 // Lona azul desbotada, com barriga e ilhoses.
 for(let j of [-1,1])for(let i=0;i<7;i++){const u=(i+.5)/7,x=j*u*2.95,y=4.42-.5*u-.16*Math.sin(u*Math.PI);B(x,y,-3.5,.45,.03,4,i%2?0xd9dccf:0xe4e6da,i===6,0,0,-j*(.17+.17*Math.cos(u*Math.PI)))}
 for(let i=0;i<34;i++)B(-2.56+i*.155,2.25,-5.02+.02*Math.sin(i*1.9),.16,3.3,.03,[0xfdf9ee,0xf0eadb,0xf8f3e6][i%3])
 B(0,3.35,-4.95,.1,.95,.06,0x76553a,true);B(0,3.52,-4.95,.58,.1,.06,0x76553a,true)
}
function lata18(){C(0,.2,0,.34,.4,.34,0xb58a4a,true);C(0,.2,0,.35,.12,.35,0xe5d9b8);for(let i=0;i<9;i++){const x=.24*Math.cos(i*2.4),z=.2*Math.sin(i*2.4),y=.68+.05*(i%4);beam(0,.38,0,x,y,z,.022,0x4a712c);O(x,y+.05,z,.14,.13,.14,[0xfff6e1,0xf0c95a,0xe39a9a][i%3])}}

// Nomes e textos do banco simples enquanto a Missa é na casa.
{const nome=defs.banco[0],texto=desc16.banco
Object.defineProperty(defs.banco,0,{get:()=>pobre18()?'Cadeiras de plástico':nome,enumerable:true})
Object.defineProperty(desc16,'banco',{get:()=>pobre18()?'Fila de cadeiras de plástico, emprestadas pelos fiéis.':texto,enumerable:true})}
