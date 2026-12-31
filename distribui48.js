// Crescer no ofício: cada toque põe um passo numa graça, e nada é gasto antes de confirmar.
let pend48={}
const pega48=id=>pend48[id]??=Array(9).fill(0)
const tudo48=(id,r=ramo27(id))=>r.map((v,k)=>v+(pend48[id]?.[k]||0))
const custoP48=i=>trees14[i].reduce((n,[id])=>n+(pend48[id]||[]).reduce((m,v,k)=>m+v*custo27(i,k),0),0)
const passosP48=i=>trees14[i].reduce((n,[id])=>n+(pend48[id]||[]).reduce((a,b)=>a+b,0),0)
const sobra48=i=>pool15(i)-custoP48(i)
const solto48=(i,id,k)=>aberta27(i,id)&&(k<3||cheia27(tudo48(id),etapa27(k)-1))
const palavra48=i=>i?'de estima':'de zelo'
function poe48(i,id,k){
 const p=pega48(id),t=tudo48(id);graca27[id]=k
 if(!solto48(i,id,k)||ramo27(id)[k]===3)sound15('tick')
 else if(t[k]>=3){p[k]=0;solta48(id);sound15('tick')}
 else if(!livre13()&&sobra48(i)<custo27(i,k)){sound15('bad');note(i?'Falta estima dos fiéis. As visitas trazem mais.':'Falta zelo. A Missa e as visitas trazem mais.')}
 else{p[k]++;sound15('coin')}
 progress15(i,id)
}
// Tirar um passo de uma etapa solta também o que dependia dela.
function solta48(id){const p=pega48(id);for(let e=1;e<3;e++)if(!cheia27(tudo48(id),e-1))for(let k=e*3;k<e*3+3;k++)p[k]=0}
function tira48(i,id,k){const p=pega48(id);if(p[k]){p[k]--;solta48(id);sound15('tick')}progress15(i,id)}
const limpa48=(i,id)=>{for(const [k] of trees14[i])delete pend48[k];sound15('tick');progress15(i,id)}
function confirma48(i,id){
 const a=story14(),sobe=[],c=custoP48(i);if(!livre13()&&c>pool15(i))return limpa48(i,id)
 if(!livre13())a.spent[i]+=c
 for(const [k,nome] of trees14[i]){const p=pend48[k];if(!p)continue
 const r=ramo27(k),antes=rank14(k);p.forEach((v,j)=>{if(v){r[j]=Math.min(3,r[j]+v);if(r[j]===3&&!i)s.ch.energy+=1}})
 let n=0;while(n<3&&cheia27(r,n))n++;a.skills[k]=Math.max(antes,n)
 if(n>antes){sobe.push(nome);if(k==='vigor')s.ch.energy+=15*(n-antes);if(k==='calling')candidates14();volunteers14()}
 delete pend48[k]}
 save();hud();sound15(sobe.length?'level':'good');progress15(i,id);D.querySelector('.node15 .sel')?.classList.add('burst15')
 note(sobe.length?sobe.join(' e ')+(sobe.length>1?' cresceram!':' cresceu!'):'Passos confirmados.')
}
function barra48(i,id){const n=passosP48(i);return '<div class="barra48'+(n?' tem':'')+'"><span>'+(n?'<b>'+n+(n===1?' passo':' passos')+'</b><small>'+custoP48(i)+' '+palavra48(i)+(livre13()?'':', sobram '+sobra48(i))+'</small>':'<small>Toque numa graça para pôr um passo. Você só gasta quando confirmar.</small>')+'</span>'+(n?btn('Desfazer',()=>limpa48(i,id),'')+btn(icon('check')+'Confirmar',()=>confirma48(i,id),'gold'):'')+'</div>'}
function subarvore27(i,id){
 const [,nome,texto,...needs]=trees14[i].find(t=>t[0]===id),r=ramo27(id),t=tudo48(id),nivel=rank14(id),falta=needs.filter(k=>!rank14(k)).map(k=>trees14[i].find(n=>n[0]===k)[1])
 let sel=graca27[id];if(sel==null)sel=graca27[id]=Math.max(0,t.findIndex(v=>v<3))
 let linhas='';for(let k=0;k<6;k++)linhas+='<path class="'+(r[k]===3&&cheia27(r,etapa27(k))?'on':'')+'" d="M'+xy27(k)[0]+' '+xy27(k)[1]+'V'+xy27(k+3)[1]+'"/>'
 for(let e=0;e<3;e++)linhas+='<path class="'+(cheia27(r,e)?'on':'')+'" d="M'+xy27(e*3)[0]+' '+xy27(e*3)[1]+'H'+xy27(e*3+2)[0]+'"/>'
 let h='<div class=topo27>'+btn(icon('arrow-left')+'Voltar',()=>progress15(i),'volta27')+'<div><h3>'+icon(glyph15[id])+nome+'</h3><small>'+['Ainda no começo','Primeira etapa completa','Segunda etapa completa','Completa'][nivel]+' • '+passos27(id)+' de 27 passos</small></div></div>'
 h+='<div class="tree15 sub27 t'+i+'"><svg viewBox="0 0 100 100" preserveAspectRatio="none">'+linhas+'</svg>'+ramos27[id].map(([ic,n],k)=>{
 const [x,y]=xy27(k),ok=solto48(i,id,k),pode=ok&&t[k]<3&&(livre13()||sobra48(i)>=custo27(i,k))
 return '<div class=node15 style="left:'+x+'%;top:'+y+'%">'+btn(icon(ok||r[k]?ic:'lock')+'<i>'+[0,1,2].map(q=>'<u class="'+(q<r[k]?'on':q<t[k]?'novo48':'')+'"></u>').join('')+'</i>',()=>poe48(i,id,k),(sel===k?'sel ':'')+(ok?'':'lock ')+(r[k]===3?'has ':r[k]?'meio27 ':'')+(t[k]>r[k]?'pos48 ':'')+(pode?'can':''))+'<span>'+n+'</span></div>'}).join('')+'</div>'
 h+='<div class="info15 graca48"><div class=row><h3>'+ramos27[id][sel][1]+'</h3><small>'+(r[sel]===3?'Completa':custo27(i,sel)+' '+palavra48(i)+' por passo')+'</small></div><p>'+texto+'</p>'
 if(!solta43k(id)&&!livre13())h+='<p class=warn15>'+icon('lock')+'Abre com a história: '+abre43[id][0].replace(/^./,c=>c.toLowerCase())+'.</p>'
 else if(falta.length&&!livre13())h+='<p class=warn15>'+icon('lock')+'Antes, complete a primeira etapa de '+falta.join(' e ')+'.</p>'
 else if(!solto48(i,id,sel))h+='<p class=warn15>'+icon('lock')+'Antes, complete a '+etapas27[etapa27(sel)-1].toLowerCase()+'.</p>'
 else if(t[sel]>r[sel])h+=btn(icon('minus')+'Tirar um passo',()=>tira48(i,id,sel),'')
 return h+'</div>'+barra48(i,id)
}
