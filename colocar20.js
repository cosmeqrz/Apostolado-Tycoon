// Colocar peças em sequência e aplicar a obra sem sair do menu.
const lugares20=()=>studio.pincel.vagas??=(benchSlots15().filter(([x,z])=>!issue11({x,z,r:0,id:-1,type:studio.pincel.a.type})))
function pincel20(k){
 const t=studio,lock=bloqueado13(defs[k][6]),de=selected11()
 if(lock)return note('Libera no nível '+(defs[k][6]+1)+' da igreja. Amplie a construção.')
 if(k==='estacionamento'&&!unlocked(3))return note('Libera no nível 3 do padre.')
 if(trava25(k)||segundo25(k))return note(trava25(k)?'Libera com: '+trava25(k)+'.':segundo25(k))
 if(!canPay(total11()+price15(k)))return note('Faltam '+cash(total11()+price15(k)-s.funds)+' para esta peça.')
 if(t.pincel?.a.type===k&&!de){larga20();ui11();return render11()}
 larga20()
 const igual=de?.type===k?de:null,guardada=s.stock[k]>0&&s.inventory?.[k]?.at(-1)
 t.sel=null;t.line=null;t.road=false;t.isolate=false
 t.pincel={a:{id:-20,type:k,x:igual?igual.x:t.target.x,z:igual?igual.z:t.target.z,r:igual?igual.r:k==='quadro'?3:0,lv:guardada?.lv||0,style:igual?.style||guardada?.style||0,picture:igual?.picture||guardada?.picture},g:null}
 perto20();draw11();sound15('tick')
}
// O desenho da próxima peça já aparece num ponto livre.
function perto20(){
 const p=studio.pincel,a=p.a;p.vagas=null
 if(isBench15(a)){const v=lugares20().sort((m,n)=>Math.hypot(m[0]-a.x,m[1]-a.z)-Math.hypot(n[0]-a.x,n[1]-a.z))[0];if(v){[a.x,a.z]=v;a.r=0;return}}
 search11(a,a.x,a.z,.5,room?12:18)
}
function larga20(){const t=studio;if(!t?.pincel)return;if(t.pincel.g)discard(t.pincel.g);t.pincel=null;highlight11()}
function fantasma20(){
 const p=studio.pincel;if(!p)return
 if(p.g)discard(p.g);start();furniture(p.a.type,p.a);p.g=bake(p.a.x,p.a.z,p.a.r);segue20()
}
function segue20(){
 const {a,g}=studio.pincel;if(g){g.position.set(a.x,lift11(a)+.04,a.z);g.rotation.y=a.r*Math.PI/2}
 gl.shadowMap.needsUpdate=true;highlight11()
}
function aponta20(e){
 const t=studio,a=t.pincel.a,p=groundAt(e.x,e.y),snap=v=>Math.round(v/t.snap)*t.snap,[x,X,z,Z]=limits15()
 a.x=a.type==='quadro'?hanging12(p.x,p.z):clamp(snap(p.x),x,X);a.z=clamp(snap(p.z),z,Z)
 if(parede31[a.type]&&room)encaixa31(a,p.x,p.z)
 if(isBench15(a)){let m=.95;for(const [u,v] of lugares20()){const d=Math.hypot(u-p.x,v-p.z);if(d<m){m=d;a.x=u;a.z=v}}}
 segue20();render11()
}
function finca20(){
 const t=studio,p=t.pincel,a=p.a,k=a.type,onde={x:a.x,z:a.z}
 let erro=issue11(a);if(erro&&search11(a,a.x,a.z,.25,1.2))erro=''
 if(erro){Object.assign(a,onde);segue20();render11();sound15('bad');return note(erro)}
 if(!canPay(total11()+price15(k))){larga20();ui11();render11();return note('O dinheiro acabou.')}
 mark11();const guardada=s.stock[k]>0,b=add11(k,a.x,a.z);b.r=a.r
 if(!guardada){if(a.style){b.style=a.style;if(evolution11[k]?.[2]?.[a.style])t.cart.push([evolution11[k][2][a.style],55,b.id,'cor'+b.id])}if(a.picture)b.picture=a.picture}
 start();furniture(b.type,b);bake(b.x,b.z,b.r,b).position.y=lift11(b);sound15('place')
 if(!canPay(total11()+price15(k))){larga20();note('Sem dinheiro para outra peça igual.')}
 else{
 // A seguinte fica ao lado, no mesmo sentido da última.
 if(p.antes){a.x+=clamp(a.x-p.antes[0],-6,6);a.z+=clamp(a.z-p.antes[1],-6,6);const [x,X,z,Z]=limits15();a.x=clamp(a.x,x,X);a.z=clamp(a.z,z,Z)}
 p.antes=[b.x,b.z];const {x,z}=a;perto20();if(issue11(a)){larga20();note('Não cabe outra peça igual aqui.')}else fantasma20()
 }
 ui11();render11()
}
function pincelDock20(){
 const a=studio.pincel.a,k=a.type,g=s.stock[k]>0
 return '<div class=pincel20><div><b>'+defs[k][0].split(' • ')[0]+'</b><small>Toque onde quer colocar. Outra igual já fica pronta.</small></div><em>'+(g?s.stock[k]+' guardado':cash(price15(k)))+'</em>'+(fixo31(k)?'':b11(icon('rotate-cw')+'<span>Girar</span>','rot'))+b11(icon('x')+'<span>Parar</span>','parar20')+'</div>'
}
// Paga e guarda a obra; o jogador continua na mesma vista e no mesmo menu.
function aplica20(c){
 const t=studio
 spend(c);t.cart=[];t.hist=[];t.future=[];t.base=clone11(s)
 t.original=base11();if(t.original12)t.original12=clone11(s.blocks)
 const casa=s;s=t.base;studio=null;save();studio=t;s=casa
 sound15('level');note(c?'Obra aplicada • '+(livre13()?'sem débito':'−'+cash(c)):'Mudanças salvas.')
}
