// Interior da igreja: escada e espaço do coro alto, e as paredes que ficam entre a câmera e a sala.

/* ---------- Coro alto ---------- */
// Fundura da galeria: cresce com a nave, para sobrar chão entre o órgão e o parapeito.
const fundo34=nave=>nave.d>=14?4.5:nave.d>=10?4:3.5
let escadaMemo34={}
const pecaCoro34=()=>{const a=s.blocks?get12('coro'):null;return a?{x:a.x+a.w/2,z:a.z+a.d/2,w:a.w,d:a.d}:!s.blocks&&taste().loft&&!pobre18()?{x:0,z:half()[1]-1.5,w:2*half()[0],d:3}:null}
// Caracol no canto do fundo. Em igrejas já prontas, vai para o lado que estiver livre.
function escada34(){
 const a=pecaCoro34();if(!a||a.w<6)return null
 const chave=[a.x,a.z,a.w,a.d].join(),em=q=>({q,x:a.x+q*(a.w/2-1.02),z:a.z+a.d/2-1.02})
 if(escadaMemo34.chave!==chave){
 const bate=e=>s.items.some(b=>inside(b)&&!['altar','tapete','passadeira','medalhao18','coro'].includes(b.type)&&(([w,d])=>Math.abs(b.x-e.x)<w/2+.75&&Math.abs(b.z-e.z)<d/2+.75)(size(b)))
 escadaMemo34={chave,q:bate(em(-1))&&!bate(em(1))?1:-1}
 }
 return em(escadaMemo34.q)
}
const bateEscada34=(x,z,w,d)=>{const e=escada34();return !!e&&Math.abs(x-e.x)<w/2+.78&&Math.abs(z-e.z)<d/2+.78}
function caracol34(q,topo){
 const n=18,passo=Math.PI*2.05/n,R=.7,ponto=(i,r)=>{const a=Math.PI+q*(n-1-i)*passo;return [Math.sin(a)*r,Math.cos(a)*r,a]}
 C(0,.04,0,1.5,.08,1.5,walnut,true);C(0,(topo+1)/2,0,.13,topo+1,.13,walnut,true);O(0,topo+1.05,0,.2,.2,.2,leaf11)
 for(let i=0;i<n;i++){
 const y=(i+1)*topo/n,[x,z,a]=ponto(i,.38)
 B(x,y-.03,z,.34,.06,.68,timber,true,a);B(x,y-.1,z,.05,.1,.62,walnut,false,a)
 const [u,v]=ponto(i,R);C(u,y+.42,v,.032,.84,.032,walnut)
 if(i){const [U,V]=ponto(i-1,R);beam(U,y-topo/n+.86,V,u,y+.86,v,.055,walnut)}
 }
}
function parapeito34(x1,z1,x2,z2){
 const L=Math.hypot(x2-x1,z2-z1),n=Math.max(1,Math.round(L/.3)),eixo=Math.abs(x2-x1)>Math.abs(z2-z1)
 for(let i=0;i<=n;i++)turn11(x1+(x2-x1)*i/n,3.49,z1+(z2-z1)*i/n,.15,.78,trim,foot11)
 B((x1+x2)/2,4.3,(z1+z2)/2,eixo?L+.12:.14,.11,eixo?.14:L+.12,timber,true)
}
// Galeria inteira. w: meia largura; prof: fundura. A parede do fundo fica em z=1.5.
function galeria34(w,prof,orgao,q){
 const d=1.5,F=d-prof+.295,T=d-.075,cor=walnut,H=1.83,laje=(x1,x2,z1,z2)=>B((x1+x2)/2,3.351,(z1+z2)/2,x2-x1,.296,z2-z1,cor,true),W=w-.205
 if(q){laje(-W,W,F,d-H);q>0?laje(-W,w-H,d-H,T):laje(H-w,W,d-H,T)}else laje(-W,W,F,T)
 for(let i=-w+.35;i<w-.3;i+=.294)turn11(i,3.49,F+.099,.169,.779,trim,foot11)
 B(0,4.305,F+.099,2*w-.46,.119,.157,timber,true)
 for(const j of [-1,1]){
 const x=(w-.431)*j,escada=j===q
 col11(x,0,F+.235,3.236,.427,ivory11,trim)
 col11(escada?j*(w-H-.2):x,0,d-.431,3.236,.427,ivory11,trim)
 if(prof>3.4)col11(escada?j*(w-H-.2):x,0,(F+d)/2-.1,3.236,.36,ivory11,trim)
 beam(x,2.11,F+.245,x-1.14*j,3.231,F+.245,.186,timber,true)
 if(escada){B(x,3.243,(F+d-H)/2,.344,.243,d-H-F,timber,true);B(j*(w-H-.12),3.243,d-H/2,.24,.243,H-.1,timber,true);parapeito34(j*(w-H-.06),d-H+.1,j*(w-H-.06),d-.22)}
 else B(x,3.243,(F+T)/2,.344,.243,T-F,timber,true)
 }
 for(const v of [F+.017,d-.14]){B(0,3.194,v,2*w-.285,.14,.129,trim,true);B(0,3.47,v,2*w-.285,.073,.11,leaf11)}
 for(let x=-w+.38;x<w-.29;x+=.64)B(x,3.127,F+.201,.117,.138,.577,timber)
 if(q)local12(q*(w-1.02),0,d-1.02,0,()=>caracol34(q,3.5))
 // Estantes de partitura para os cantores.
 if(prof>=3.9)for(const x of w>4.4?[-2.1,-.7,.7,2.1]:[-.75,.75]){C(x,3.98,F+.52,.04,.96,.04,walnut);C(x,3.52,F+.52,.34,.04,.34,walnut);put(cube,x,4.5,F+.5,.46,.03,.32,timber,true,-.55);put(cube,x,4.525,F+.505,.36,.012,.25,0xfaf3e2,false,-.55)}
 // Parapeito do fundo, quando atrás da galeria há vestíbulo aberto.
 const a=pecaCoro34();if(s.blocks&&a&&[-1,0,1].some(k=>at12(a.x+k*w*.6,a.z+a.d/2+.4)))parapeito34(-W+.1,T-.06,W-.1,T-.06)
 // Lados abertos: a nave passa além da galeria.
 if(s.blocks&&a){const n=low12().find(b=>b.k==='nave');for(const j of [-1,1])if(n&&(j<0?a.x-w-n.x:n.x+n.w-a.x-w)>.3)parapeito34(j*(W-.06),F+.3,j*(W-.06),T-.2)}
 if(orgao)orgao34(q?Math.min(w,w-H+.35):w,d)
}

/* ---------- Paredes da frente ---------- */
// Cada lado da igreja tem a parede inteira e a baixa. Fica inteira a que está atrás da sala; a que tapa a vista abaixa.
const modos34=[['baixas','Paredes baixas'],['vidro','Paredes transparentes'],['altas','Paredes inteiras']]
let modo34='baixas';try{modo34=localStorage.getItem('terra_paredes')||'baixas'}catch(e){}
let lados34=[]
const comeca34=()=>{lados34=[[],[],[],[],[]]}
// Lado 4: paredes de fundo dos braços e da nave lateral à esquerda. Só abaixam na Missa, quando ficariam na frente do altar.
const nave34=()=>low12().find(a=>a.k==='nave')?.x??-99
function monta34(){
 for(let r=0;r<5;r++)for(const alta of [1,0]){if(!lados34[r]?.length)continue;start();for(const f of lados34[r])f(alta);bake().userData.parede34={r,alta}}
 lados34=[];visto34=''
}
function baixa34(L,porta,cor,mad){
 const h=.82,trecho=(a,b)=>{const l=b-a,x=(a+b)/2;if(l<.05)return;B(x,h/2,0,l,h,.188,cor,true);B(x,.36,-.1,l,.7,.05,mad);B(x,.17,0,l,.342,.26,trim,true);B(x,h+.035,0,l+.02,.08,.29,trim,true)}
 if(porta==null)trecho(-L/2,L/2);else{trecho(-L/2,porta-1.35);trecho(porta+1.35,L/2);for(const j of [-1,1])B(porta+j*1.42,.5,0,.24,1,.34,ivory11,true)}
}
// Parede da entrada vista por dentro, com o vão da porta.
function entrada34(L,h,porta,cor){
 const v={form:'arco',w:2.4,nasce:2.35,sobe:1.2,c:porta};placa28(L,h,.188,cor,[v]);faixa28(v,.16,.34,trim,0,.02);fecho28(porta,3.5,0,.28,.4,ivory11)
 for(const [a,b] of [[-L/2,porta-1.36],[porta+1.36,L/2]])if(b-a>.05){B((a+b)/2,.64,-.097,b-a,1.28,.062,0x946547);for(const y of [.3,1.18])B((a+b)/2,y,0,b-a,.152,.261,trim,true)}
}
const vidros34=new Map()
function vidro34(m){
 let v=vidros34.get(m);if(!v){v=m.clone();v.onBeforeCompile=m.onBeforeCompile;v.customProgramCacheKey=m.customProgramCacheKey;v.transparent=true;v.opacity=(m.opacity??1)*.24;v.depthWrite=false;vidros34.set(m,v)}
 return v
}
let visto34='',dir34=null
function paredes34(camera){
 if(!room)return
 dir34??=new V();dir34.setFromMatrixColumn(camera.matrixWorld,2)
 // Na Missa a vista fica sempre livre.
 const modo=cinema||workshopActive?'baixas':modo34,perto=[0,1,2,3].map(r=>{const [x,z]=coords(0,1,r);return x*dir34.x+z*dir34.z>.1?1:0}).concat(cinema&&dir34.x<-.3&&dir34.z>0?1:0),chave=modo+perto.join('')+root.id
 if(chave===visto34)return
 let tem=false
 for(const g of root.children){
 const p=g.userData.parede34;if(!p)continue;tem=true
 const frente=perto[p.r],inteira=!frente||modo!=='baixas',claro=frente&&modo==='vidro'
 g.visible=!!p.alta===inteira
 if(p.alta)g.traverse(m=>{if(!m.material)return;m.userData.solido34??=m.material;m.userData.sombra34??=m.castShadow;m.material=claro?vidro34(m.userData.solido34):m.userData.solido34;m.castShadow=!frente&&m.userData.sombra34})
 }
 if(tem){visto34=chave;gl.shadowMap.needsUpdate=true}
}
const antesCena34=Elenco.prepara3d;Elenco.prepara3d=function(g,cena,camera,...a){if(cena===scene)paredes34(camera);return antesCena34.call(this,g,cena,camera,...a)}
function trocaParedes34(){
 const i=(modos34.findIndex(m=>m[0]===modo34)+1)%modos34.length;modo34=modos34[i][0];try{localStorage.setItem('terra_paredes',modo34)}catch(e){}
 visto34='';dirty=true;sound15('tick');note(modos34[i][1]+'.');if(studio){ui11();render11()}else hud()
}
const temParedes34=()=>room&&!!s.blocks&&!pobre18()
const botao34=()=>'<button type=button class="ib paredes34 m-'+modo34+'" title="Mudar as paredes da frente" aria-label="Mudar as paredes da frente. Agora: '+modos34.find(m=>m[0]===modo34)[1]+'" onclick="trocaParedes34()">'+icon('brick-wall')+'<span>Paredes</span></button>'
