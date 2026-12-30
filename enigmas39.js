// As regras dos quebra-cabeças das visitas, sem desenho. Todo desafio sorteado aqui tem solução conferida.
const Enigmas39=(()=>{
 const baralha=(l,r)=>{l=[...l];for(let i=l.length-1;i>0;i--){const k=Math.floor(r()*(i+1));[l[i],l[k]]=[l[k],l[i]]}return l}
 const um=(l,r)=>l[Math.floor(r()*l.length)]

 /* Hospital: descobrir o leito pelas pistas. Leitos 0 a 3 no fundo e 4 a 6 na frente. */
 const VIZ=[[1],[0,2],[1,3],[2],[5],[4,6],[5]],JANELA=[0,2],MANTA=['azul','verde','vermelha'],MESA=['flores','livro','jarra']
 function hospital(nv,r){
 for(let t=0;t<900;t++){
 const L=VIZ.map((_,i)=>({i,manta:Math.floor(r()*3),mesa:Math.floor(r()*3),fundo:i<4,janela:JANELA.includes(i)})),alvo=Math.floor(r()*7),a=L[alvo],P=[]
 const pista=(tipo,txt,ok)=>{const s=L.filter(ok).map(l=>l.i);if(s.includes(alvo)&&s.length<6)P.push({tipo,txt,s})}
 pista('manta','A manta é '+MANTA[a.manta]+'.',l=>l.manta===a.manta)
 const outra=[0,1,2].filter(k=>k!==a.manta);const nm=um(outra,r);pista('manta','A manta não é '+MANTA[nm]+'.',l=>l.manta!==nm)
 pista('mesa',['Tem flores na mesinha.','Tem um livro na mesinha.','Tem uma jarra na mesinha.'][a.mesa],l=>l.mesa===a.mesa)
 const nk=um([0,1,2].filter(k=>k!==a.mesa),r);pista('mesa',['Na mesinha não há flores.','Na mesinha não há livro.','Na mesinha não há jarra.'][nk],l=>l.mesa!==nk)
 pista('janela',a.janela?'O leito fica debaixo de uma janela.':'O leito não fica debaixo de janela.',l=>l.janela===a.janela)
 pista('ponta',VIZ[alvo].length===1?'É o último leito da fileira, numa das pontas.':'Há um leito de cada lado.',l=>VIZ[l.i].length===VIZ[alvo].length)
 for(const v of VIZ[alvo]){pista('viz','O vizinho de leito usa manta '+MANTA[L[v].manta]+'.',l=>VIZ[l.i].some(k=>L[k].manta===L[v].manta));pista('viz','O vizinho de leito tem '+['flores','um livro','uma jarra'][L[v].mesa]+' na mesinha.',l=>VIZ[l.i].some(k=>L[k].mesa===L[v].mesa))}
 const junta=q=>q.reduce((m,p)=>m.filter(i=>p.s.includes(i)),[0,1,2,3,4,5,6])
 const q=baralha(P,r).slice(0,3);if(q.length<3||new Set(q.map(p=>p.tipo)).size<3||junta(q).length!==1)continue
 // Todas as pistas são necessárias: nenhuma dupla resolve sozinha.
 if(q.some((_,k)=>junta(q.filter((_,i)=>i!==k)).length<2))continue
 if(nv<2&&q.some(p=>p.tipo==='viz'))continue
 return {leitos:L,alvo,pistas:q}
 }
 }

 /* Bênção da casa: passar uma vez só por cada cômodo. */
 function casa(nv,r){
 const [W,H]=nv<2?[3,3]:nv<5?[4,3]:[4,4],N=W*H,viz=i=>{const x=i%W,y=Math.floor(i/W),o=[];if(x)o.push(i-1);if(x<W-1)o.push(i+1);if(y)o.push(i-W);if(y<H-1)o.push(i+W);return o}
 const extra=Math.min(N-2,2+Math.ceil(nv*.7))
 let melhor=null
 for(let t=0;t<80;t++){
 const ini=W*(H-1)+Math.floor(r()*W);let cam=[ini],vis=new Set(cam),passos=0
 const anda=()=>{if(cam.length===N)return true;if(++passos>4000)return false;for(const v of baralha(viz(cam.at(-1)),r))if(!vis.has(v)){vis.add(v);cam.push(v);if(anda())return true;cam.pop();vis.delete(v)}return false}
 if(!anda())continue
 const k=(a,b)=>Math.min(a,b)+'-'+Math.max(a,b),portas=new Set();for(let i=1;i<N;i++)portas.add(k(cam[i-1],cam[i]))
 const resto=[];for(let i=0;i<N;i++)for(const v of viz(i))if(v>i&&!portas.has(k(i,v)))resto.push(k(i,v))
 for(const p of baralha(resto,r).slice(0,extra))portas.add(p)
 const j={W,H,N,ini,portas:[...portas]},n=caminhos(j,[ini],30);if(!melhor||n<melhor.n)melhor={...j,n};if(n<=2)break
 }
 return melhor
 }
 const liga=(j,a,b)=>j.portas.includes(Math.min(a,b)+'-'+Math.max(a,b)),saidas=(j,i)=>{const o=[];for(const d of [-1,1,-j.W,j.W])if(i+d>=0&&i+d<j.N&&liga(j,i,i+d))o.push(i+d);return o}
 function caminhos(j,feito,max=1){const vis=new Set(feito);let n=0;const v=i=>{if(vis.size===j.N){n++;return}for(const q of saidas(j,i))if(!vis.has(q)&&n<max){vis.add(q);v(q);vis.delete(q)}};v(feito.at(-1));return n}
 const proximo=(j,feito)=>saidas(j,feito.at(-1)).find(q=>!feito.includes(q)&&caminhos(j,[...feito,q])>0)??null

 /* Vila: esquinas em grade e ruas entre elas. */
 const chv=(a,b)=>Math.min(a,b)+'-'+Math.max(a,b)
 function vila(W,H,fora,r){
 const N=W*H,todas=[];for(let i=0;i<N;i++){if(i%W<W-1)todas.push([i,i+1]);if(i<N-W)todas.push([i,i+W])}
 let ruas=[...todas];for(const e of baralha(todas,r)){if(!fora)break;const q=ruas.filter(x=>x!==e);if(ligada(N,q)){ruas=q;fora--}}return {W,H,N,ruas}
 }
 function viz(j){const o=[...Array(j.N)].map(()=>[]);for(const [a,b] of j.ruas){o[a].push(b);o[b].push(a)}return o}
 function ligada(N,ruas,so){const v=viz({N,ruas}),ini=so?so[0]:0,vis=new Set([ini]),f=[ini];while(f.length)for(const b of v[f.pop()])if(!vis.has(b)){vis.add(b);f.push(b)}return so?so.every(i=>vis.has(i)):vis.size===N}
 function dist(j,de){const v=viz(j),d=Array(j.N).fill(99),pai=Array(j.N).fill(-1),f=[de];d[de]=0;while(f.length){const a=f.shift();for(const b of v[a])if(d[b]>90){d[b]=d[a]+1;pai[b]=a;f.push(b)}}return {d,pai}}
 const rota=(j,de,ate)=>{const {pai}=dist(j,de),o=[];for(let a=ate;a!==de&&a>=0;a=pai[a])o.unshift(a);return o}
 // Comunhão dos doentes: visitar todos antes de a vela acabar. Devolve o menor número de passos e a ordem.
 function volta(j,de,falta){if(!falta.length)return {n:0,o:[]};let m={n:1e9,o:[]};const D={};for(const a of [de,...falta])D[a]=dist(j,a).d;const p=(a,resto,n,o)=>{if(n>=m.n)return;if(!resto.length){m={n,o};return}for(const b of resto)p(b,resto.filter(x=>x!==b),n+D[a][b],[...o,b])};p(de,falta,0,[]);return m}
 function comunhao(nv,r){
 const [W,H,k,fora]=nv<1?[4,3,3,4]:nv<3?[4,4,4,7]:nv<6?[4,4,5,7]:[5,4,6,9]
 let ult;for(let t=0;t<400;t++){
 const j=vila(W,H,fora,r),ini=W*(H-1)+Math.floor(r()*W),l=baralha([...Array(j.N).keys()].filter(i=>i!==ini&&dist(j,ini).d[i]>1),r),doentes=[];for(const i of l)if(doentes.length<k&&doentes.every(q=>dist(j,q).d[i]>1))doentes.push(i);if(doentes.length<k)continue
 const v=volta(j,ini,doentes);let a=ini,falta=[...doentes],g=0;while(falta.length){const D=dist(j,a).d;falta.sort((x,y)=>D[x]-D[y]);a=falta.shift();g+=D[a]}
 ult={...j,ini,doentes,passos:v.n,ordem:v.o};if(g-v.n>=(nv<1?1:2))return ult}
 return ult
 }
 // Procissão: passar uma vez por cada rua.
 function terminaRuas(j,em,feitas,cap=6000){const v=viz(j),F=new Set(feitas),n=j.ruas.length;let c=0;const p=a=>{if(F.size===n)return [];if(++c>cap)return null;for(const b of v[a]){const k=chv(a,b);if(F.has(k))continue;F.add(k);const q=p(b);if(q)return [b,...q];F.delete(k)}return null};return p(em)}
 function procissao(nv,r){
 const [W,H,min]=nv<2?[3,3,8]:nv<5?[4,3,12]:[4,4,16];let melhor=null
 for(let t=0;t<600;t++){
 const j=vila(W,H,Math.floor(r()*4),r);j.ruas=[...j.ruas];if(nv>0)for(let k=0;k<1+(nv>3);k++){const i=Math.floor(r()*(W-1))+W*Math.floor(r()*(H-1)),e=r()<.5?[i,i+W+1]:[i+1,i+W];if(!j.ruas.some(q=>(q[0]===i&&q[1]===i+W+1)||(q[0]===i+1&&q[1]===i+W)))j.ruas.push(e)}
 for(let k=0;k<6;k++){const v=viz(j),imp=[...Array(j.N).keys()].filter(i=>v[i].length%2);if(imp.length<=2)break;const e=j.ruas.find(([a,b])=>imp.includes(a)&&imp.includes(b));if(!e)break;const q=j.ruas.filter(x=>x!==e);if(!ligada(j.N,q,[...new Set(q.flat())]))break;j.ruas=q}
 const v=viz(j),imp=[...Array(j.N).keys()].filter(i=>v[i].length%2);if(imp.length!==2||j.ruas.length<min)continue
 const usados=[...new Set(j.ruas.flat())];if(!ligada(j.N,j.ruas,usados))continue;const ini=imp.sort((a,b)=>b-a)[0]
 let ok=0;for(let q=0;q<60;q++){let a=ini;const F=new Set();for(;;){const o=v[a].filter(b=>!F.has(chv(a,b)));if(!o.length)break;const b=o[Math.floor(r()*o.length)];F.add(chv(a,b));a=b}if(F.size===j.ruas.length)ok++}
 const c={...j,ini,fim:imp.find(i=>i!==ini),facil:ok/60};if(!melhor||c.facil<melhor.facil)melhor=c;if(ok/60<(nv<2?.5:.25)&&ok)return c}
 return melhor
 }

 /* Via-Sacra: passar por todas as pedras do jardim, com as estações na ordem. */
 function via(nv,r){
 const [W,H,k]=nv<1?[4,4,5]:nv<4?[5,4,6]:nv<7?[5,5,7]:[6,5,8],N=W*H,viz=i=>{const x=i%W,o=[];if(x)o.push(i-1);if(x<W-1)o.push(i+1);if(i>=W)o.push(i-W);if(i<N-W)o.push(i+W);return o}
 let melhor=null
 for(let t=0;t<60;t++){
 const cam=[Math.floor(r()*N)],vis=new Set(cam);let c=0;const p=()=>{if(cam.length===N)return true;if(++c>3000)return false;const l=baralha(viz(cam.at(-1)).filter(q=>!vis.has(q)),r).sort((a,b)=>viz(a).filter(q=>!vis.has(q)).length-viz(b).filter(q=>!vis.has(q)).length);for(const q of l){vis.add(q);cam.push(q);if(p())return true;cam.pop();vis.delete(q)}return false};if(!p())continue
 const est=[0];for(let i=1;i<k-1;i++)est.push(Math.round(i*(N-1)/(k-1)+(r()-.5)*1.6));est.push(N-1);if(new Set(est).size<k)continue
 const J={W,H,N,ini:cam[0],est:est.sort((a,b)=>a-b).map(i=>cam[i]),sol:cam,muros:[]},usa=new Set(cam.slice(1).map((q,i)=>chv(q,cam[i]))),livres=[];for(let i=0;i<N;i++)for(const q of viz(i))if(q>i&&!usa.has(chv(i,q)))livres.push(chv(i,q))
 // Cercas vivas entram só para deixar poucas soluções.
 let n=viaConta(J,[J.ini],6);for(const m of baralha(livres,r)){if(n<=1||J.muros.length>=4+nv)break;J.muros.push(m);const q=viaConta(J,[J.ini],6);if(q<n||q===6)n=q;else J.muros.pop()}
 if(!melhor||n<melhor.n)melhor={...J,n};if(n===1)break
 }
 return melhor
 }
 const viaViz=(j,i)=>{const x=i%j.W,o=[];if(x)o.push(i-1);if(x<j.W-1)o.push(i+1);if(i>=j.W)o.push(i-j.W);if(i<j.N-j.W)o.push(i+j.W);return o.filter(q=>!j.muros.includes(chv(i,q)))}
 const viaProx=(j,cam)=>j.est.findIndex(e=>!cam.includes(e)),viaPode=(j,cam,q)=>{if(cam.includes(q)||!viaViz(j,cam.at(-1)).includes(q))return false;const e=j.est.indexOf(q);return e<0||e===viaProx(j,cam)&&(e<j.est.length-1||cam.length===j.N-1)}
 function viaConta(j,feito,max,guarda){const cam=[...feito];let n=0,c=0;const p=()=>{if(cam.length===j.N){n++;if(guarda&&!guarda.length)guarda.push(...cam);return}if(++c>5000)return
 const vis=new Set(cam),livre=[];for(let i=0;i<j.N;i++)if(!vis.has(i))livre.push(i);const a=cam.at(-1),f=[livre[0]],v2=new Set(f);while(f.length)for(const q of viaViz(j,f.pop()))if(!vis.has(q)&&!v2.has(q)){v2.add(q);f.push(q)}if(v2.size<livre.length)return
 for(const q of viaViz(j,a))if(n<max&&viaPode(j,cam,q)){cam.push(q);p();cam.pop()}};p();return n}

 /* Bênção das plantações: cada bênção alcança o canteiro e os quatro vizinhos. */
 function campo(nv,r){
 const [W,H,fora]=nv<1?[3,3,0]:nv<3?[4,3,1]:nv<5?[4,4,1]:nv<7?[5,4,1]:[5,5,2],N=W*H
 let melhor=null;for(let t=0;t<40;t++){
 const vazio=nv<1?[baralha([0,1,2,3,5,6,7,8],r)[0]]:baralha([...Array(N).keys()],r).slice(0,fora+(r()<.5?1:0)),cel=[...Array(N).keys()].filter(i=>!vazio.includes(i)),bit={};cel.forEach((c,i)=>bit[c]=1<<i)
 const alc={};for(const c of cel){const x=c%W;alc[c]=[c,x?c-1:-1,x<W-1?c+1:-1,c-W,c+W].filter(q=>q in bit)}
 if(cel.some(c=>alc[c].length<2))continue;const j={W,H,N,cel,alc},s=cobre(j,[]);if(!melhor||s.length>melhor.k)melhor={...j,k:s.length,sol:s};if(t>5&&melhor.k>=(nv<1?3:nv<3?4:nv<5?4:5))break}
 return melhor
 }
 function cobre(j,ja){const m={},todo=(1<<j.cel.length)-1;j.cel.forEach(c=>m[c]=j.alc[c].reduce((a,q)=>a|1<<j.cel.indexOf(q),0));const ini=ja.reduce((a,c)=>a|m[c],0);for(let k=0;k<10;k++){const p=(v,k)=>{if(v===todo)return [];if(!k)return null;let i=0;while(v>>i&1)i++;for(const c of j.alc[j.cel[i]]){const q=p(v|m[c],k-1);if(q)return [c,...q]}return null},o=p(ini,k);if(o)return o}return null}
 return {baralha,um,chv,hospital,casa,liga,saidas,caminhos,proximo,viz,dist,rota,volta,comunhao,terminaRuas,procissao,via,viaViz,viaProx,viaPode,viaConta,campo,cobre}
})()
if(typeof module!=='undefined')module.exports=Enigmas39
