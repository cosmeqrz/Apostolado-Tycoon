function cross(x,y,z,k,c=walnut){B(x,y,z,.105*k,1.3*k,.11*k,c,true);B(x,y+.22*k,z,.85*k,.106*k,.116*k,c,true)}

const gable=new T.BufferGeometry()

gable.setAttribute('position',new T.Float32BufferAttribute([-.5,0,-.5,.5,0,-.5,0,1,-.5,-.5,0,.5,.5,0,.5,0,1,.5],3))

gable.setIndex([0,2,1,3,4,5,0,3,5,0,5,2,1,2,5,1,5,4,0,1,4,0,4,3]);gable.computeVertexNormals()

// A empena acompanha a cor das paredes.
let empena30=null
function empena(c,fn){empena30=c;fn();empena30=null}
function roof(w,d,y,h,c,worn=false){

 let a=Math.atan2(h,w/2),l=Math.hypot(h,w/2),colors=[0xae5335,0xbe603b,0xc96d42,0xa94f32,0xd18152,0x9b4d34]

 put(gable,0,y,0,w,h,d,empena30??plaster,true)

 for(let j of [-1,1]){

 B(j*(w/4+.1),y+h/2-.05,0,l+.66,.22,d+.92,c,true,0,0,-a*j)

 for(let u=-d/2-.4;u<d/2+.44;u+=.23){

 let v=w/2+.37,b=y-.13

 beam(j*v,b,u,0,y+h+.19,u,.123,worn?pick(colors):c)

 }

 for(let i=1;i<l/.46;i++){

 let x=i*.46*Math.cos(a),Y=y+h+.14-i*.46*Math.sin(a)

 B(x*j,Y,0,.033,.04,d+.88,0x813f2b)

 if(worn)for(let k=0;k<7;k++)B(j*x,Y+.02,random()*d-d/2,.46,.07,.24,pick(colors),false,0,0,-a*j)

 }

 B(j*(w/2+.35),y-.22,0,.19,.25,d+.98,walnut,true)

 for(let i of [-1,1])beam(0,y+h+.07,i*(d/2+.48),j*(w/2+.4),y-.25,i*(d/2+.48),.18,0x85452c,true)

 }

 B(0,y+h+.17,0,.28,.23,d+1.06,0xca7651,true)

}

function arch(x,y,z,w,h,color,turn=0){

 let angle=turn*Math.PI/2;color=pane15(color)

 function piece(u,v,d,a,b,l,c,o=false,r=0){let [U,W]=coords(u,d,turn);B(x+U,y+v,z+W,a,b,l,c,o,0,angle,r)}

 piece(0,h/2,0,w,h,.16,color,true)

 for(let i=0;i<17;i++){let u=(i-8)*w/17;let v=Math.sqrt(w*w*.25-u*u);piece(u,h+v/2,0,w/17+.004,v,.16,color)}

 for(let j of [-1,1])piece(j*(w/2+.08),h/2,.06,.18,h,.24,trim,true)

 for(let i=0;i<=14;i++){let a=Math.PI*i/14;piece(Math.cos(a)*(w/2+.08),h+Math.sin(a)*(w/2+.08),.06,.18,.16*w,.23,trim,true,a)}

 if(w<2){

 for(let j of [-1,0,1])piece(j*w*.25,h*.54,.1,.048,h*1.08,.056,walnut)

 for(let j of [.33,.66,1])piece(0,h*j,.1,w,.048,.056,walnut)

 piece(0,-.07,0,w+.54,.17,.4,plaster,true)

 }}

function exterior(){if(story14().house&&!obraNova38())return casa18()
 const H=alto17()
 if(!H)return fachadas17()
 embasamento17();local12(0,H,0,0,fachadas17)
}
function fachadas17(){if(s.blocks)return build12(false)

 let [w,d]=half(),l=s.stage,h=4.5+l*.97,r=[2.17,3.12,4.69,3.39][taste().pitch||0]+l*.47,washed=!l&&s.ch.rep<3

 const V19=vaoIgreja19(0,d,w*2,d*2)
 oco19([-w,w,0,h,-d,d],l||s.ch.rep>=3?colors11[taste().stucco||0]:0xead6ad,V19);nave19(V19)

 B(0,.29,0,2*w+.16,.58,d*2+.17,0xa89373,true);rodape19(w,d,.58,.13,.26,trim,V19)

 for(let j of [-1,1]){

 for(let k of [-1,1])B(j*w,h*.5,k*d,.39,h,.38,trim,true)

 }
 if(washed){

 for(let [x,y,q] of [[-2.34,2.66,.65],[4.5,3.9,.52],[1.68,1.57,.48]]){

 let a=x,b=y

 for(let j=0;j<6;j++){let X=a+(random()-.5)*q,Y=b-random()*.42;beam(a,b,d+.035,X,Y,d+.035,.036,0x835f45);a=X;b=Y}}

 for(let i=0;i<9;i++){let z=-d+.9+random()*(d*2-1.8);G(-w-.09,.64,z,.17,.34+random()*.56,.9,0xb19977)}

 }

 if(washed)for(let i=0;i<170;i++){let x=random()*w*2-w,y=random()*1.65+.46,z=random()*d*2-d

 let c=pick([0xc5a783,0xcfb697,0xdbc49f,0xe5c7a7])

 if(i%2)B(x,y,d+.012,.15+random()*.5,.1+random()*.18,.014,c)

 else B(-w-.012,y,z,.014,.08+random()*.14,.12+random()*.47,c)}

 if(taste().pitch===3)hipped11(w,d,h,r,tiles11[taste().tile||0]);else empena(colors11[taste().stucco||0],()=>roof(2*w,2*d,h,r,tiles11[taste().tile||0],washed))

 if(taste().tower!==2)for(let j of [-1,1])local12(j*(w*.67),1.25,d,0,()=>janela19(1,h-2.95,j+1))

 for(let i=0;i<4;i++)B(0,.075*(i+1),d+(.72-.17*i),4.1-.22*i,.15*(i+1),1.44-.34*i,0xc4ae8f,true)

 portal19(d)

 shell11(w,d,h,r)
}
function interior(){if(pobre18())return sala18();if(s.blocks)return build12(true)

 floorTexture(true);start();let [w,d]=half(),h=5+s.stage*.55;ornamentInterior(w,d,h);let wallcolor=walls[taste().wall||0]

 B(0,-.26,0,2*w+.36,.48,d*2+.36,0x967453,true)

 const p19=panes11();for(let i=1;i<p19.length;i++)arandela19(w-.2,3.05,(p19[i]+p19[i-1])/2,3)
 if(altar11())santissimo19(-2.45,2.7,-d+.2)
 let ext=wing11();if(ext)wingRoom11(ext,h,wallcolor);else B(0,h/2,-d,2*w+.22,h,.33,wallcolor,true);B(w,h/2,0,.33,h,2*d,wallcolor,true)

 B(-w,.27,0,.24,.54,d*2,trim,true)

 for(let j of [-1,1])B(j*(w+1.15)/2,.27,d,w-1.15,.54,.24,trim,true)

 for(let y of [.24,1.1,h-.23,h]){

 if(!ext||y>3)B(0,y,-d+.2,2*w,.18,.22,timber,true);B(w-.2,y,0,.22,.18,2*d,timber,true)}

 for(let z of panes11())window11(w-.213,1.18,z,h,3)
 if(!taste().apse){B(0,2.53,-d+.2,3.66,4.56,.23,s.stage?0x82352b:0xb49064,true)
 if(!taste().screen)cross(0,3.1,-d+.41,2.28,0xe8c17c)
 for(let i of [-1,1])B(i*1.8,2.6,-d+.37,.095,4.48,.08,gold)}
 roomOrnament11(w,d,h)
 if(!s.stage&&s.ch.rep<2)for(let i=0;i<55;i++){let x=random()*w*2-w,z=random()*d*2-d;B(x,.011,z,.12+random()*.3,.012,.07,0xb89a75,false,0,random()*3)}

 

 bake()

}

function candle(x,y,z){C(x,y+.14,z,.26,.28,.26,gold,true);C(x,y+.5,z,.115,.52,.115,0xfff5ce);O(x,y+.86,z,.11,.21,.11,0xffb32e);flame15(x,y+.88,z+.03,.8)}

function bench(w=2.6){if(pobre18())return cadeiras18(w);arte18.banco('banco',w,taste().wood||0)}

function furniture(t,item={}){
 if(t==='altar'&&altarSimples18())return altarPobre18()
 if(t==='banco'&&pobre18())return cadeiras18()
 if(custom11(t,item))return

 let [n,w,d]=defs[t]

 switch(t){

 case 'capela':exterior();break
 case 'pulpito':case 'estacionamento':case 'fundo':case 'fonte':ornamental(t);break

 case 'banco':case 'assento':bench(w);break

 case 'altar':altarModel11();break
 case 'vela':C(0,.58,0,.15,1.16,.15,gold);C(0,.1,0,.5,.2,.5,walnut);candle(0,1.12,0);break

 case 'tapete':B(0,.087,0,w,.02,d,0x922f2b,true);for(let j of [-1,1])B(j*.71,.1,0,.052,.012,d,gold);break

 case 'genuflexorio':B(0,.16,0,1.2,.24,.72,0x813634,true);B(0,.55,-.31,1.15,.9,.16,timber,true);B(0,1,-.3,1.2,.1,.34,walnut,true);break

 case 'flor':C(0,.37,0,.5,.69,.5,0xe2b779,true);for(let i=0;i<10;i++){let x=random()*.76-.38;beam(0,.53,0,x,1.12+random()*.22,0,.04,0x4a712c);O(x,1.27,random()*.32-.16,.22,.34,.23,0xfffce4)}break

 case 'ar':B(0,.99,0,1.15,1.98,.7,0xf3f1e8,true);for(let i=0;i<7;i++)B(0,1.32+i*.075,.36,.97,.04,.06,slate);break

 case 'coro':
 B(0,3.2,0,7,.24,2.4,timber,true)
 for(const j of [-1,1]){
  const x=j*3.2
  C(x,1.6,0,.3,3,.3,walnut,true)
  for(const k of [-1,1]){
   B(x,k<0?.09:2.99,0,.47,.18,.47,timber,true)
   C(x,k<0?.21:2.87,0,.42,.09,.42,walnut)
   C(x,k<0?.29:2.79,0,.36,.07,.36,timber)
   beam(x,2.44,.08*k,x,3.1,.95*k,.072,walnut)
  }
  B(x,3.02,0,.33,.13,2.32,walnut)
  const m=j*1.68
  B(m,3.69,.25,2.8,.83,.55,walnut,true)
  B(m,4.1,.25,2.93,.12,.72,timber,true)
  for(let k=-1;k<=1;k++)almofada31(m+k*.89,3.7,.54,.83,.57,timber,walnut)
 }
 B(0,3.37,-1.14,6.93,.12,.14,walnut)
 for(let i=-16;i<=16;i++)turn11(i*.2,3.42,-1.14,.12,.81,walnut,foot11)
 B(0,4.25,-1.14,7,.1,.14,walnut)
 put(Oficio41.friso(),0,4.33,-1.14,7.06,.08,.18,timber)
 break

 case 'sacristia':B(0,1.48,-1.58,4,2.94,.19,plaster,true);B(1.9,1.48,0,.18,2.94,3.4,plaster,true);B(-1.9,1.48,0,.18,2.94,3.4,plaster,true);B(0,.55,-.92,3.6,1.1,1,timber,true);cross(0,2.17,-1.447,.86)
 B(0,1.13,-.91,3.66,.086,1.06,walnut,true)
 B(0,.083,-.404,3.59,.157,.082,walnut)
 for(let i=-2;i<=2;i++)for(const j of [-1,1]){
  const x=i*.704,y=.61+j*.219
  almofada31(x,y,-.399,.683,.407,timber,walnut)
  C(x,y,-.328,.05,.057,.05,bronze11,false,Math.PI/2)
 }
 for(const j of [-1,1]){
  B(j*1.90,2.947,0,.22,.155,3.42,trim,true)
  B(j*1.782,1.22,.28,.058,.094,2.55,timber,true)
 }
 break

 case 'armario':case 'confessor':case 'imagem':B(0,1.28,0,w,2.56,d,walnut,true);B(0,2.61,0,w+.2,.2,d+.17,timber,true)

 if(t==='armario')for(let j of [-1,1]){B(j*.53,1.29,d/2,.96,2.26,.12,timber,true);O(j*.18,1.3,d/2+.1,.15,.15,.17,gold)}

 else{arch(0,.22,d/2,1.27,1.48,0x72272b);cross(0,2.98,0,.55,gold);if(t==='imagem'){cone(0,1.03,.61,.77,1.51,.5,0x588398);O(0,1.83,.61,.42,.54,.4,plaster)}}break

 case 'pomar':tree(0,0,.85,true);break

 case 'jardim':case 'horta':B(0,.12,0,w,.24,d,0x805932,true)

 for(let j=0;j<Math.floor(w*4);j++)for(let k=0;k<Math.floor(d*3);k++){let x=.15+j*.25-w/2,z=.17+k*.33-d/2;G(x,.37,z,.37,.42,.34,0x638438);if(t==='jardim')O(x,.59,z,.24,.25,.24,pick([0xd75150,0xffeca7,0xf2b53c]))}break

 case 'poste':C(0,1.53,0,.13,3,.13,0x383e36);C(0,3,0,.47,.68,.47,0xffdf9c,true);flame15(0,3,0,3.4);cone(0,3.54,0,.82,.45,.82,slate,true);break

 case 'cruz':B(0,.52,0,1.5,1,1.5,trim,true);cross(0,2.92,0,3);break

 case 'poco':C(0,.56,0,2.26,1.12,2.26,trim,true);C(0,1.14,0,1.8,.05,1.8,0x344849);for(let i of [-1,1])B(i,1.63,0,.18,2.26,.18,timber);roof(2.2,1.9,2.7,.7,0xb95e38);break

 case 'pedras':{
 B(0,.02,0,1.989,.038,1.99,0x90816a)
 for(const i of [-1,1])for(const j of [-1,1]){
  const cor=i===j?0xc7b598:i<0?0xd6c3a5:0xbfab8e
  B(i*.5,.054,j*.5,.982,.055,.982,cor,true)
  B(i*.5,.084,j*.5,.948,.009,.948,cor)
  for(const k of [-1,1]){
   B(i*.5,.089,j*.5+k*.427,.86,.004,.014,0x998672)
   B(i*.5+k*.427,.089,j*.5,.014,.004,.86,0x998672)
  }
  B(i*.5,.09,j*.5,.164,.006,.164,0xa28e72,false,0,Math.PI/4)
  B(i*.5,.094,j*.5,.105,.004,.105,0xe2ccaa,false,0,Math.PI/4)
 }
 break}

 default:B(0,1.72,0,w,3.44,d,plaster,true);roof(w,d,3.42,1.9,0xad5633);B(0,1.14,d/2,1.38,2.28,.27,timber,true);for(let i of [-1,1])arch(i*w*.31,1.01,d/2,1,1.17,slate)

 }}

function rebuild(){
 arruma20()

 discard(root);root=new T.Group();scene.add(root);objs=[];seed=562019

 let v=room?20:47;Object.assign(sun.shadow.camera,{left:-v,right:v,bottom:-v,top:v,near:.1,far:160});sun.shadow.camera.updateProjectionMatrix()

 sun.position.set(-32,53,room?24:-18)

 if(yard())backyard();else if(room)interior();else scenery()

 if(!room&&!yard())paving12()
 for(let a of s.items)if(a.type!=='trilha'&&!yard()&&inside(a)===room&&!(room&&bagunca20())){start();furniture(a.type,a);let obj9=bake(a.x,a.z,a.r,a);if(room)obj9.position.y=lift11(a)}

 char=figure(3).g;char.position.set(ac,floor9(ac,az),az);char.traverse(m=>m.castShadow=false)
 crowdReset16();beams15();placeLamps15();light15();gl.shadowMap.needsUpdate=true;dirty=true

}

