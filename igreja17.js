// Igreja: porta aberta, arcadas das naves laterais, torres desde o chão e elevação com escada e rampa.
// Altura do embasamento. Cada degrau tem 15 cm de altura e 34 cm de fundo, como os da porta.
const alto17=()=>story14().house?0:[0,1.2,2.4][taste().elev||0],lance17=()=>alto17()/.15*.34,rampa17=()=>alto17()&&taste().rampa?alto17()*4.5:0
// Altura do chão perto da entrada. u é a distância ao eixo da porta e v a distância à fachada.
function subida17(u,v){
 const H=alto17(),R=rampa17()
 if(story14().house)return Math.abs(u)<1.2&&v<.42&&v>-4?v>-.1?.156:.21:0
 if(Math.abs(u)<2&&v<=.1&&v>-5)return H+.63
 if(v<0)return 0
 for(let i=3;i>=0;i--)if(Math.abs(u)<2.05-.11*i&&v<=1.44-.34*i)return H+.15*(i+1)
 if(Math.abs(u)<2.3&&v<=1.44)return H
 if(Math.abs(u)<2.15&&v<1.44+lance17())return Math.max(0,H-.15*Math.floor((v-1.44)/.34))
 if(R&&u>=2.15&&u<2.2+R&&v>.9&&v<2.1)return H*(1-Math.max(0,u-2.2)/R)
 return 0
}
// Leva um ponto do mapa às medidas da fachada.
function fachada17(x,z){
 const a=church(),[u,v]=coords(x-a.x,z-a.z,4-a.r%4),[x0,z0]=s.blocks?entry12():[0,half()[1]]
 return [u-x0,v-z0]
}
function mapa17(u,v){const a=church(),[x0,z0]=s.blocks?entry12():[0,half()[1]],[x,z]=coords(u+x0,v+z0,a.r);return [a.x+x,a.z+z]}
const naRampa17=(x,z)=>{const R=rampa17();if(!R)return false;const [u,v]=fachada17(x,z);return u>2.1&&u<2.3+R&&v>.6&&v<2.4}
// Só se passa pela rampa de uma ponta à outra: os lados têm guarda-corpo.
function grade17(x,z){
 const R=rampa17(),n=lance17();if(!alto17())return false
 const [u,v]=fachada17(x,z)
 if(n&&Math.abs(Math.abs(u)-2.28)<.26&&v>(u>0&&R?2.1:0)&&v<1.2+n)return true
 return !!R&&u>2.4&&u<1.6+R&&(Math.abs(v-.9)<.26||Math.abs(v-2.1)<.26)
}
function embasamento17(){
 const H=alto17(),pedra=0xb9a283,claro=0xd8c6a4;if(!H)return
 const [ex,ez]=s.blocks?entry12():[0,half()[1]],R=rampa17(),n=Math.round(H/.15)
 const lista=s.blocks?low12().map(rect12):[[0,0,2*half()[0],2*half()[1]],...(wing11()?[[wing11().x,wing11().z,wing11().W,wing11().D]]:[])]
 for(let [x,z,w,d] of lista){
 B(x,H/2,z,w+.36,H,d+.36,pedra,true);B(x,H-.07,z,w+.56,.16,d+.56,claro,true);B(x,.1,z,w+.6,.2,d+.6,0xa08a6c,true)
 // Nichos cegos: o lugar das futuras salas de baixo.
 if(H>1)for(let r=0;r<4;r++){
 const L=r%2?d:w,D=r%2?w:d,k=Math.floor(L/2.6);if(L<2.4)continue
 for(let i=0;i<k;i++){
 const [dx,dz]=coords(L*((i+.5)/k-.5),D/2+.2,r),X=x+dx,Z=z+dz
 if(s.blocks&&at12(X+coords(0,.3,r)[0],Z+coords(0,.3,r)[1]))continue
 if(r===0&&Math.abs(X-ex)<2.9)continue
 local12(X,0,Z,r,()=>{const h=H*.42;B(0,.26+h/2,0,1.05,h,.05,0x6d5a49);C(0,.26+h,0,1.05,.05,H>2?1.05:.7,0x6d5a49,false,Math.PI/2);for(let j of [-1,1])B(j*.6,.26+h/2,.02,.15,h,.12,claro,true)})
 }}
 }
 local12(ex,0,ez,0,()=>{
 B(0,H/2,.72,4.6,H,1.46,pedra,true);B(0,H-.05,.72,4.7,.12,1.5,claro,true)
 for(let k=0;k<n;k++){const y=H-.15*k,z=1.44+.34*k+.17;B(0,y/2,z,4.3,y,.345,k%2?0xc9b592:0xc2ad89,true)
 for(let j of [-1,1]){if(j>0&&R&&z<2.3)continue;B(j*2.28,(y+.5)/2,z,.24,y+.5,.35,claro)}}
 const fim=1.44+.34*n
 for(let j of [-1,1]){B(j*2.28,.55,fim+.12,.44,1.1,.44,claro,true);B(j*2.28,1.14,fim+.12,.56,.1,.56,ivory11,true);O(j*2.28,1.38,fim+.12,.38,.38,.38,claro)}
 for(let j of R?[-1]:[-1,1]){B(j*2.28,H+.42,.95,.16,.1,1.3,claro,true);for(let z of [.4,.95,1.5])B(j*2.28,H+.2,z,.13,.4,.13,claro)}
 if(R){
 for(let u=0;u<R;u+=.15){const y=H*(1-u/R);if(y>.03)B(2.2+u+.075,y/2,1.5,.155,y,1.2,Math.round(u/.15)%8?0xc7b28e:0xb39d7a)}
 for(let v of [.9,2.1]){
 beam(2.2,H+.8,v,2.2+R,.8,v,.09,0x3f4640);beam(2.2,H+.4,v,2.2+R,.4,v,.055,0x3f4640)
 for(let u=.08;u<=R+.01;u+=1.2){const y=H*(1-Math.min(1,u/R));B(2.2+u,y+.4,v,.08,.82,.08,0x3f4640)}
 }}
 })
}
// Naves laterais: as colunas das arcadas ocupam lugar no chão. O desenho fica em passagens28.js.
let memoria17={}
function pilares17(){
 const l=passa28();if(memoria17.l===l)return memoria17.p
 const p=l.filter(p=>p.form==='arcada').flatMap(({x,z,len,side,n})=>Array.from({length:n+1},(_,i)=>{const t=(i/n-.5)*len;return side?[x,z+t]:[x+t,z]}))
 memoria17={l,p};return p
}
function pilar17(x,z,w=.44,d=.44){return pilares17().some(([X,Z])=>Math.abs(x-X)<(w+.46)/2-.02&&Math.abs(z-Z)<(d+.46)/2-.02)}
// Torre encostada na fachada: nasce no chão, à frente do telhado.
function frente17(p){return p.k==='torre'&&!at12(p.x+p.w/2,p.z+p.d+.2)&&!!at12(p.x+p.w/2,p.z+p.d-.2)}
function avanco17(){const [ex,ez]=entry12();return s.blocks.some(p=>frente17(p)&&p.z+p.d===ez&&p.x<ex+1&&p.x+p.w>ex-1)?.62:0}
