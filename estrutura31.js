// Melhorias da igreja: mesa da Comunhão com toalha, ar-condicionado discreto, Via Sacra, bancos com genuflexório. E o editor separado em Estrutura e Móveis.
{
 const pres=panels11.pres[4],rail=pres.find(f=>f[0]==='rail')
 rail[2]=['Sem mesa','Balaústres de madeira','Mármore','Ferro dourado'];rail[3]=[0,220,520,690];rail[4]=[0,0,1,1]
 const toalha=['toalha','Toalha da mesa da Comunhão',['Sem toalha','Alva lisa','Alva com renda','Alva com barra dourada','Alva com cruzes bordadas'],[0,45,90,130,170]]
 pres.splice(pres.indexOf(rail)+1,0,toalha)
 {const al=panels11.altar[4];al.splice(al.findIndex(f=>f[0]==='cloth')+1,0,['sacras','Sacras',['Sem sacras','Moldura de madeira','Moldura dourada','Moldura prateada'],[0,90,180,240]])}
 const novo={},paredes=['Paredes e conforto','frame','in','Melhorias que se compram uma vez. A obra coloca tudo no lugar certo.',[
 ['viasacra','Via Sacra',['Sem quadros','Moldura de madeira','Moldura dourada','Moldura de pedra clara'],[0,420,680,560]],
 ['clima','Ar-condicionado',['Sem ar','Grades discretas'],[0,650]]]]
 for(const [k,v] of Object.entries(panels11)){novo[k]=v;if(k==='altar')novo.paredes=paredes;delete panels11[k]}
 Object.assign(panels11,novo);fields11.splice(0,fields11.length,...Object.values(panels11).flatMap(p=>p[4]))
 Object.assign(field16,{rail:['Mesa baixa onde os fiéis se ajoelham para comungar.','Presbitério aberto.','Grade de coluninhas de madeira.','Grade de mármore.','Grade de ferro com folhas douradas.'],
 sacras:['Os três quadros com as orações da Missa, apoiados no fundo do altar.','Altar sem as sacras.','Madeira escura com filete.','Talha dourada com a cruz no alto.','Metal claro com a cruz no alto.'],
 toalha:['Pano branco de linho estendido sobre a mesa da Comunhão.','Sem pano.','Linho branco e liso.','Linho com renda na beira.','Linho com um galão dourado.','Linho com cruzes bordadas em vermelho.'],
 viasacra:['As catorze estações do caminho da Cruz. Os quadros entram sozinhos nas paredes; o que não couber fica guardado até a igreja crescer.','Paredes sem quadros.','Madeira escura e simples.','Madeira talhada e dourada.','Pedra clara polida.'],
 clima:['Deixa a igreja fresca nos dias de calor. Os aparelhos ficam escondidos.','Só as janelas.','Só se veem pequenas grades no alto das paredes.']})
 part16.paredes='Via Sacra e ar-condicionado.';part16.pres??='Mesa da Comunhão, toalha e piso do altar.'
}
const antesDep31=dependency11
dependency11=function(k,d){
 if(k==='toalha'&&!d.rail)return 'Escolha primeiro a mesa da Comunhão'
 return antesDep31(k,d)
}
const antesEscolhe31=choose11
choose11=function(k,v){
 if(k==='rail'&&!v){const a=base11();a.toalha=0;s.design=a}
 antesEscolhe31(k,v)
}

/* Mesa da Comunhão */
function grade31(len,lado,d){
 const t=d.rail,topo=t===2?ivory11:t===3?walnut:timber,corpo=t===2?trim:walnut
 // Degrau acolchoado do lado da nave, onde o fiel se ajoelha.
 B(0,.06,.27,len,.12,.26,t===2?trim:timber,true);B(0,.135,.27,len-.06,.04,.22,0x7d2f33,true)
 B(0,.1,0,len,.2,.3,corpo,true);B(0,.965,0,len,.075,.34,topo,true);B(0,.905,0,len-.06,.05,.26,corpo,true)
 const n=Math.max(2,Math.round(len/.29))
 if(t===3)for(let i=0;i<n;i++){const x=-len/2+(i+.5)*len/n;B(x,.55,0,.026,.7,.026,0x2f2b2a);for(const j of [-1,1]){beam(x,.36,0,x+j*.09,.5,0,.018,0x2f2b2a);beam(x+j*.09,.5,0,x,.66,0,.018,0x2f2b2a)}O(x,.5,.01,.07,.1,.045,leaf11);O(x,.76,.01,.05,.05,.04,leaf11)}
 else for(let i=0;i<n;i++)turn11(-len/2+(i+.5)*len/n,.2,0,.17,.7,i%4===0&&t===2?ivory11:corpo,foot11)
 for(const j of [-1,1]){B(j*(len/2-.06),.55,0,.14,.86,.24,topo,true);cruz31(j*(len/2-.06),.56,.13,.24,leaf11)}
 // Portinhola de latão, aberta para dentro do presbitério.
 if(len>1.2)local12(-lado*(len/2+.02),0,-.02,0,()=>{for(const y of [.26,.86])B(0,y,-.24,.035,.035,.44,leaf11);for(let k=0;k<5;k++)B(0,.56,-.06-k*.09,.02,.6,.02,leaf11);B(0,.58,-.24,.028,.2,.035,leaf11);B(0,.6,-.24,.028,.035,.14,leaf11)})
 const p=d.toalha||0;if(!p)return
 const br=0xfffdf6,l=len-.2
 B(0,1.01,.01,l,.018,.4,br);B(0,.865,.215,l,.3,.014,br);B(0,.93,-.195,l,.17,.014,br)
 for(let i=0,k=Math.floor(l/.34);i<k;i++)B(-l/2+(i+.5)*l/k,.865,.225,.018,.29,.012,0xece6d8) // pregas do linho
 if(p===2)for(let i=0,k=Math.floor(l/.075);i<k;i++){const x=-l/2+(i+.5)*l/k;O(x,.71,.217,.074,.07,.012,br);O(x,.7,.225,.026,.026,.008,0xd9d0bd)}
 if(p===3){B(0,.735,.225,l,.035,.012,gold);B(0,.775,.225,l,.012,.012,gold);for(let i=0,k=Math.floor(l/.05);i<k;i++)B(-l/2+(i+.5)*l/k,.695,.222,.012,.05,.008,gold)}
 if(p===4)for(let i=0,k=Math.max(1,Math.floor(l/.55));i<k;i++){const x=-l/2+(i+.5)*l/k;B(x,.845,.226,.026,.15,.01,0x9d2f36);B(x,.86,.226,.1,.026,.01,0x9d2f36);for(const [a,b] of [[-.04,.9],[.04,.9],[-.04,.82],[.04,.82]])O(x+a,b,.226,.018,.018,.008,0x9d2f36)}
}
/* Ar-condicionado: só grades da cor da parede, no alto */
function climatiza31(h){
 if(!taste().clima)return
 const cor=new T.Color(walls[taste().wall||0]),quadro=cor.clone().multiplyScalar(.9).getHex(),fenda=cor.clone().multiplyScalar(.55).getHex()
 for(const m of muros31()){
 const alto=s.blocks?({sac:3.45,cap:4.4,ala:4.22,entrada:4.36,braco:5.29}[m.k]||5.12)+s.stage*.34:h,us=[]
 if(m.L<2.4)continue
 const jan=m.jan.map(j=>j[0]).sort((a,b)=>a-b);if(jan.length>1)for(let i=1;i<jan.length;i+=2)us.push((jan[i-1]+jan[i])/2);else us.push(m.L>5?-m.L/2+1.3:0)
 for(const u of us){const q=ponto31(m,u,m.off-.02);local12(q.x,alto-.56,q.z,q.r,()=>{B(0,0,.01,.94,.2,.03,quadro,true);B(0,0,.022,.86,.13,.016,fenda);for(let k=-2;k<=2;k++)B(0,k*.027,.034,.86,.012,.02,quadro,false,-.4)})}
 }
}
/* Bancos com genuflexório */
const objetoBanco31=arte18.objeto
arte18.objeto=function(t,a){
 const r=objetoBanco31(t,a);if(!r||!t.startsWith('banco')||pobre18())return r
 const w=defs[t][1],m=made31[a.style||0],pano=t==='banco4'?[0x893f44,0x354c69,0x386154][a.style||0]:0x7d2f33
 // Preso atrás do encosto, serve a quem está no banco seguinte.
 Oficio41.joelheira(w,m,pano)
 if(a.id==null||a.id<0||a.r||!inside({...a,type:t}))return r
 // O primeiro banco da fila ganha um genuflexório próprio, com apoio para as mãos.
 const frente=s.items.some(b=>b.id!==a.id&&isBench15(b)&&!b.r&&Math.abs(b.x-a.x)<1.5&&a.z-b.z>.4&&a.z-b.z<2.15)
 if(!frente&&(!taste().rail||a.z-1.16>line11()+.72)){
 for(const j of [-1,1]){B(j*(w/2-.12),.42,-1.06,.09,.84,.2,m,true);B(j*(w/2-.12),.05,-.92,.1,.1,.52,m,true)}
 B(0,.86,-1.05,w-.1,.055,.27,m,true);almofada31(0,.5,-1.08,w-.3,.6,m,walnut);cruz31(0,.52,-1.045,.26,leaf11)
 Oficio41.joelheira(w,m,pano,true)
 }
 return r
}

/* Editor em duas partes */
const estrutura31={in:[['nave','blocks','Tamanho e planta'],['pres','landmark','Presbitério e mesa da Comunhão'],['altar','cross','Altar'],['paredes','frame','Via Sacra e ar-condicionado'],['finish','palette','Vitrais, paredes e piso'],['passa','columns-3','Passagens internas'],['upper','layers','Coro e cúpula']],
 out:[['nave','blocks','Tamanho e planta'],['roof','house','Telhado e fachada'],['porta','door-open','Porta e vitral da porta'],['tower','bell','Torres'],['upper','layers','Cúpula']]}
function catTabs16(){
 const t=studio,cats=categories11[t.view],store=stored16(),est=t.cat===8
 return '<div class=grupo31><button type=button data-do=cat data-key=8 class="'+(est?'on':'')+'">'+icon('church')+'<span><b>Estrutura</b><small>Melhorias da igreja</small></span></button><button type=button data-do=cat data-key=0 class="'+(est?'':'on')+'">'+icon(t.view==='in'?'armchair':'trees')+'<span><b>'+(t.view==='in'?'Móveis':'Objetos')+'</b><small>Comprar e mudar de lugar</small></span></button></div>'+
 (est?'':'<div class=cats15>'+cats.map(([n,ic],i)=>b11(icon(ic)+n,'cat',i,'',t.cat===i?'on':'')).join('')+(store.length?b11(icon('package')+'Guardados','cat',9,'',t.cat===9?'on':''):'')+'</div>')
}
function cartas31(){
 return estrutura31[studio.view].map(([k,ic,n])=>b11('<i>'+icon(ic)+'</i><b>'+n+'</b><small>'+info16(part16[k])+'</small><em>'+(k==='paredes'&&s.design.viasacra?estacoes31().length+' de 14 quadros':'Abrir')+'</em>','church',k,'','card15')).join('')
}
const antesOpcoes31=choices11
choices11=function(){
 let h=antesOpcoes31.apply(this,arguments)
 if(studio?.tab==='paredes'){const r=resumoVia31();h=h.replace('<div class=opt11><strong>Ar-condicionado',r+(s.ch.via31?.fora.length&&s.design.viasacra?'<button type=button class=full11 onclick="voltaVia31()">Pôr de volta os '+s.ch.via31.fora.length+' que retirei</button>':'')+'<div class=opt11><strong>Ar-condicionado')}
 return h
}

/* Sacras do altar de talha: as mesmas folhas do altar portátil, em moldura própria */
function sacras31(tipo){
 const cor=[0,0x5b3520,0xc99a3e,0xc7ccd0][tipo],fio=[0,0xb98a4c,0xf0d38a,0xf3f5f6][tipo],q=medida27(taste().screen??0),frente=q.z+q.d/2
 for(const j of [-1,0,1]){
 const h=j?.4:.27,w=j?h*608/1040:h*1536/1040
 local12(j*.5,1.442,j?Math.max(.06,frente-.02):frente+.12,-j*.09,()=>{
 for(const v of [-1,1])beam(v*w*.3,.01,-.1,v*w*.3,.3,-.01,.018,cor)
 local12(0,.03,0,0,()=>{
 transform12.multiply(new T.Matrix4().makeRotationX(-.14))
 B(0,h/2,-.012,w+.05,h+.05,.02,cor,true);put(Oratorio21.folha(j<0?1:j?2:0),0,h/2,.002,w,h,1,0xffffff)
 for(const k of [-1,1]){B(k*(w/2+.012),h/2,.006,.034,h+.055,.026,cor);B(0,h/2+k*(h/2+.012),.006,w+.055,.034,.026,cor);B(k*(w/2-.006),h/2,.02,.007,h,.006,fio);B(0,h/2+k*(h/2-.006),.02,w,.007,.006,fio)}
 for(const k of [-1,1])for(const v of [-1,1])O(k*(w/2+.012),h/2+v*(h/2+.012),.018,.05,.05,.035,fio)
 if(tipo>1||!j){cruz31(0,h+.075,.004,j?.09:.13,fio);for(const k of [-1,1]){O(k*.05,h+.035,.006,.08,.045,.03,fio);O(k*.1,h+.028,.006,.05,.032,.025,cor)}}
 })})
 }
}
