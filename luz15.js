// Luz do dia e da noite. A hora vem do que o padre está fazendo.
let massHour15=null,fervor15=0
const hourNow15=()=>studio?.sky??massHour15??s.ch?.clock??11
const night15=()=>{let h=hourNow15();return h>=18||h<6}
// hora, sol, intensidade, céu, chão, intensidade ambiente, fundo externo, fundo interno
const sky15=[
 [0,0x7f95d8,.42,0x5a6fae,0x2c3350,.62,0x1a2440,0x141826],
 [5.4,0x8f9cd0,.5,0x6a78ae,0x3c3a52,.72,0x2c3654,0x1a1d2c],
 [6.8,0xffc98f,1.8,0xffeadb,0xf0c6a0,1.5,0xb0a87a,0x94866a],
 [8.5,0xfff1d3,2.08,0xfff6e9,0xffe1bb,1.64,0xa4ac74,0x7d705c],
 [15.5,0xfff1d3,2.08,0xfff6e9,0xffe1bb,1.64,0xa4ac74,0x7d705c],
 [17,0xffb066,1.95,0xffdcb8,0xeab186,1.28,0xb59a68,0x8a6f55],
 [18.2,0xe0866b,1,0xa88cb4,0x6a5468,.92,0x5b4f66,0x2f2836],
 [19.2,0x7f95d8,.46,0x5f73b2,0x333a58,.66,0x1d2745,0x161a29],
 [24,0x7f95d8,.42,0x5a6fae,0x2c3350,.62,0x1a2440,0x141826]]
const mixA15=new T.Color(),mixB15=new T.Color()
function mood15(h){
 let i=sky15.findIndex(r=>r[0]>h);if(i<0)i=sky15.length-1
 let a=sky15[i-1]||sky15[0],b=sky15[i],k=(h-a[0])/(b[0]-a[0]||1),c=j=>mixA15.set(a[j]).lerp(mixB15.set(b[j]),k).getHex(),n=j=>a[j]+(b[j]-a[j])*k
 return {sun:c(1),power:n(2),sky:c(3),soil:c(4),fill:n(5),out:c(6),in:c(7),dark:clamp((1.64-n(5))/1.02,0,1)}
}
// Número fixo de luzes: mudar de hora não recompila os materiais.
const lamps15=Array.from({length:4},()=>{let l=new T.PointLight(0xffc284,0,16,1.5);scene.add(l);return l})
let flames15=[],halos15=[],lampAt15=[]
const glowMap15=(()=>{let c=document.createElement('canvas');c.width=c.height=64;let g=c.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(255,236,190,1)');r.addColorStop(.22,'rgba(255,190,96,.62)');r.addColorStop(1,'rgba(255,140,40,0)');g.fillStyle=r;g.fillRect(0,0,64,64);let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t})()
const glowMat15=new T.SpriteMaterial({map:glowMap15,blending:T.AdditiveBlending,transparent:true,depthWrite:false,opacity:0})
const haloMat15=new T.SpriteMaterial({map:glowMap15,blending:T.AdditiveBlending,transparent:true,depthWrite:false,opacity:0})
// Chamas são anotadas enquanto a peça é desenhada e recebem o brilho ao final.
function flame15(x,y,z,k=1){if(transform12){pt.set(x,y,z).applyMatrix4(transform12);x=pt.x;y=pt.y;z=pt.z}flames15.push([x,y,z,k])}
function sparkle15(group){
 for(let [x,y,z,k] of flames15){let m=new T.Sprite(k>2?haloMat15:glowMat15);m.position.set(x,y,z);m.scale.setScalar(k>2?k:.95*k);m.userData.glow=true;group.add(m)}
 flames15=[]
}
// Vidro aceso visto de fora, à noite.
const litGlass15=new T.Color(0xffc56b).multiplyScalar(3.4)
const glassSet15=new Set([0x536770,0x608298,0x567785,0x526268,0x4c6671])
const pane15=(c,own=false)=>!room&&night15()&&(own||glassSet15.has(c))?litGlass15:c

let beamMap15=null
function beamTexture15(){
 if(beamMap15)return beamMap15
 let c=document.createElement('canvas');c.width=64;c.height=128;let g=c.getContext('2d'),col=['#ffd98a','#ff9d7a','#8fc6ff','#b8f0b0','#ffe9b8','#d9a5ff']
 for(let y=0;y<8;y++)for(let x=0;x<3;x++){g.fillStyle=col[(x*2+y*5)%6];g.globalAlpha=.75;g.fillRect(8+x*16,6+y*15,15,14)}
 g.globalAlpha=1;g.globalCompositeOperation='destination-in';let r=g.createLinearGradient(0,0,0,128);r.addColorStop(0,'rgba(0,0,0,.1)');r.addColorStop(.35,'#000');r.addColorStop(1,'rgba(0,0,0,.05)');g.fillStyle=r;g.fillRect(0,0,64,128)
 beamMap15=new T.CanvasTexture(c);beamMap15.colorSpace=T.SRGBColorSpace;return beamMap15
}
const beamMat15=new T.MeshBasicMaterial({map:beamTexture15(),blending:T.AdditiveBlending,transparent:true,depthWrite:false,opacity:0,side:T.DoubleSide}),beamGeo15=new T.PlaneGeometry(1,1)
// Manchas coloridas que os vitrais projetam no piso durante o dia.
function beams15(){
 if(!room||studio?.view==='altar'||pobre18())return
 let [w,d]=half(),h=hourNow15(),slide=clamp((h-12)*.35,-2,2),spots=s.blocks?[]:panes11().map(z=>[w,z])
 if(s.blocks)for(let a of low12().filter(p=>p.k==='nave'||p.k==='braco')){let n=Math.max(1,Math.floor(a.d/3.4));for(let i=0;i<n;i++)spots.push([a.x+a.w,a.z+a.d*(i+.5)/n])}
 for(let [x,z] of spots.slice(0,12)){
 let m=new T.Mesh(beamGeo15,beamMat15);m.rotation.set(-Math.PI/2,0,-.34-slide*.08);m.scale.set(1.25,3.3,1);m.position.set(x-2.2,.055,z+slide);m.rotation.z+=Math.PI/2
 if(m.position.z>-d+.5&&m.position.z<d-.5)root.add(m)
 }
}
// Escolhe os pontos de luz da cena atual.
let builtNight15=null
function placeLamps15(){
 lampAt15=[];builtNight15=night15()
 if(room){
 let [w,d]=half(),a=altar11(),z=line11()
 lampAt15=[[a?a.x:0,2.7,(a?.z??z-2)+1.1,1.25],[0,4,(z+d)/2-.6,1.05],[-w*.55,3.4,d*.62,.75],[w*.55,3.4,d*.62,.75]]
 }else if(yard())lampAt15=[[0,3.1,-3.1,1.5],[-3.4,2.6,2.6,.9],[3.4,2.6,2.6,.9]]
 else{
 let [x,z]=door();lampAt15=[[x,2.7+alto17(),z+.5-lance17()*.7,1.5]]
 for(let i of s.items.filter(a=>['poste','luminaria','casa','sala','retiro'].includes(a.type)).sort((p,q)=>Math.hypot(p.x-x,p.z-z)-Math.hypot(q.x-x,q.z-z)).slice(0,3)){
 let big=!['poste','luminaria'].includes(i.type),[u,v]=big?coords(0,defs[i.type][2]/2+1.2,i.r):[0,0];lampAt15.push([i.x+u,big?2.5:3.3,i.z+v,1.15])
 }}
}
function light15(){
 // Os vidros acesos fazem parte do cenário, por isso a virada do dia redesenha tudo uma vez.
 if(root&&!studio&&!cinema&&builtNight15!=null&&builtNight15!==night15())return rebuild()
 let m=mood15(hourNow15()),altarView=studio?.view==='altar'
 sun.color.set(m.sun);sun.intensity=m.power*(room?1-.32*m.dark:1);ambient.color.set(m.sky);ambient.groundColor.set(m.soil);ambient.intensity=m.fill*(room&&m.dark?1-.18*m.dark:1)
 if(studio)gl.setClearColor(m.dark>.5?altarView?0x1c2422:0x20263a:altarView?0x374843:room||studio.mode==='structure'&&!studio.place?0xd4cfbc:m.out)
 else gl.setClearColor(room?m.in:m.out)
 lamps15.forEach((l,i)=>{let p=altarView?i?null:[0,2.3,2,1]:lampAt15[i];if(p)l.position.set(p[0],p[1],p[2]);l.userData.base=p?m.dark*p[3]*(room?10.5:17):0;l.intensity=l.userData.base*(1+fervor15*.7);l.distance=room?15:13})
 glowMat15.opacity=.34+.6*m.dark;haloMat15.opacity=.85*m.dark
 beamMat15.opacity=room?.46*(1-m.dark)*(m.power>1.4?1:.5):0
 let g=1-.52*m.dark,warm=room?m.dark*.16:0
 for(let p of portraits)p.color.setRGB(Math.min(1,g+warm*1.5),Math.min(1,g+warm*.7),Math.min(1,g+.06*m.dark))
 dirty=true
}
function flicker15(t){let k=1+fervor15*.7;lamps15.forEach((l,i)=>l.intensity=(l.userData.base||0)*k*(1+.045*Math.sin(t*9+i*2)+.03*Math.sin(t*17+i)));glowMat15.opacity=Math.min(1,.34+.6*clamp((lamps15[0].userData.base||0)/20,0,1)+fervor15*.3)}
