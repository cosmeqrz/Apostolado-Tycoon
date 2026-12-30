// Texturas de verdade para a igreja: reboco, pedra, telha, lambri, papel de parede e piso.
// O desenho segue os metros do mundo, então não estica em parede comprida nem repete.
const Texturas30=(()=>{
 const estampa=n=>{
 const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');g.clearRect(0,0,512,512);g.lineCap='round'
 const nove=f=>{for(const x of [-512,0,512])for(const y of [-512,0,512]){g.save();g.translate(x,y);f();g.restore()}}
 if(n==='ramos'){
 const ramo=(x,y,a,k)=>{g.save();g.translate(x,y);g.rotate(a);g.scale(k,k);g.strokeStyle='rgba(0,0,0,.75)';g.lineWidth=5;g.beginPath();g.moveTo(0,110);g.bezierCurveTo(-26,60,26,-20,0,-104);g.stroke();g.fillStyle='rgba(0,0,0,.7)'
 for(let i=0;i<7;i++){const y=88-i*30,x=9*Math.sin(i*.9);for(const s of [-1,1]){g.save();g.translate(x,y);g.rotate(s*(.95-.05*i));g.beginPath();g.moveTo(0,0);g.bezierCurveTo(-15,-16,-13,-40,0,-56+i*3);g.bezierCurveTo(13,-40,15,-16,0,0);g.fill();g.restore()}}
 g.restore()}
 nove(()=>{ramo(128,150,.12,1);ramo(384,406,-.12,1)})
 }else{
 g.strokeStyle='rgba(0,0,0,.75)';g.fillStyle='rgba(0,0,0,.62)'
 const flor=(x,y)=>{g.save();g.translate(x,y);g.lineWidth=7;for(const s of [-1,1]){g.beginPath();g.moveTo(0,-176);g.bezierCurveTo(s*18,-128,s*122,-92,s*112,-6);g.bezierCurveTo(s*104,66,s*30,96,0,150);g.stroke()}
 for(let i=-3;i<=3;i++){g.save();g.rotate(i*.42);g.beginPath();g.moveTo(0,16);g.bezierCurveTo(-21,-26,-17,-70,0,-(104-Math.abs(i)*12));g.bezierCurveTo(17,-70,21,-26,0,16);g.fill();g.restore()}
 for(const s of [-1,1]){g.beginPath();g.moveTo(0,24);g.bezierCurveTo(s*30,24,s*66,48,s*54,20);g.bezierCurveTo(s*82,62,s*30,84,0,58);g.fill()}
 g.beginPath();g.arc(0,98,11,0,7);g.fill();g.restore()}
 nove(()=>{flor(128,180);flor(384,436)})
 }
 const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;return t
 }
 const base=`
varying vec3 vMundo30;
float h30(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n30(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h30(i),h30(i+vec2(1,0)),f.x),mix(h30(i+vec2(0,1)),h30(i+vec2(1,1)),f.x),f.y);}
float f30(vec2 p){return .53*n30(p)+.27*n30(p*2.07+7.1)+.2*n30(p*4.3+3.7);}
`
 // Cada receita devolve o multiplicador da cor e a altura do relevo, em metros.
 const receitas={
 reboco:`float a=f30(q*.55),b=f30(q*2.6+11.),e=n30(vec2(q.x*7.,q.y*13.)+b*4.),g=n30(q*46.);
 cor*=.9+.16*a+.1*(b-.5)+longe*(.07*(e-.5)+.09*(g-.5));
 cor=mix(cor,cor*vec3(.93,.88,.8),smoothstep(.55,.8,a)*.55);
 float pe30=1.-smoothstep(.15,1.35,p.y+.6*(b-.5));cor=mix(cor,cor*vec3(.83,.77,.69),pe30*.55*fora);
 float esc=smoothstep(.62,.9,n30(vec2(q.x*2.2,q.y*.22)))*fora;cor*=1.-.09*esc;
 alt=longe*(.012*e+.004*g)+.012*b;`,
 pedra:`float a=f30(q*1.6),b=n30(q*30.),v=abs(n30(q*vec2(2.2,3.4)+a*2.)-.5);
 cor*=.9+.17*a+longe*.12*(b-.5);cor*=1.-.13*(1.-smoothstep(.0,.05,v));
 alt=longe*(.004*b)+.008*a;
 if(abs(n.y)<.5){float fi=floor(p.y/.42),r=abs(fract(p.y/.42)-.5),jh=smoothstep(.478,.494,r);cor*=.94+.12*h30(vec2(fi,floor(p.x*.7)+floor(p.z*.7)));cor*=1.-.3*jh*longe;alt-=.02*jh*longe;}`,
 telha:`float zz=abs(n.x)>abs(n.z)?p.z:p.x,ds=p.y*1.9;vec2 k=vec2(floor(zz/.23),floor(ds/.4));float r=h30(k),a=f30(p.xz*.6);
 cor*=.78+.36*r;cor=mix(cor,cor*vec3(1.14,.98,.86),h30(k+9.)*.5);cor*=.86+.24*a;
 cor=mix(cor,vec3(.33,.35,.22),smoothstep(.62,.86,f30(p.xz*1.1+31.))*.13);
 cor*=1.+longe*.12*(n30(p.xz*38.+p.y*21.)-.5);alt=longe*.008*n30(p.xz*30.);`,
 lambri:`float t=q.x/.24,k=floor(t),r=abs(fract(t)-.5),v=n30(vec2(q.x*52.,q.y*2.2+k*7.)),w=f30(vec2(q.x*9.+k*3.1,q.y*.8));
 cor*=.86+.2*h30(vec2(k,3.))*.8+.14*(w-.5)+longe*.2*(v-.5);
 float j=smoothstep(.46,.495,r);cor*=1.-.42*j*longe;alt=-.012*j*longe+.002*v*longe;`,
 piso:`vec2 k=floor(p.xz/.5);float a=f30(p.xz*1.9+h30(k)*40.),v=abs(n30(p.xz*vec2(3.1,2.3)+h30(k)*30.+a*2.2)-.5);
 cor*=.92+.16*h30(k)+.12*(a-.5);cor*=1.-.12*(1.-smoothstep(.0,.045,v))*longe;cor*=1.+longe*.07*(n30(p.xz*44.)-.5);`}
 receitas.papel=receitas.reboco.replace('alt=longe',`if(abs(n.y)<.5&&p.y>1.3){float m=texture2D(estampa30,q/1.15).a;cor*=1.-.2*m;cor=mix(cor,cor*vec3(1.05,1.,.9),m*.4);}
 alt=longe`)
 const mats={},geos=new Map(),tex={}
 function material(classe){
 if(mats[classe])return mats[classe]
 const [tipo,des]=classe.split(':'),m=mats[classe]=new T.MeshLambertMaterial({side:T.DoubleSide}),fora=classe.endsWith('+fora')?1:0,nome=tipo.replace('+fora','')
 m.onBeforeCompile=function(sh){
 T.MeshLambertMaterial.prototype.onBeforeCompile.call(this,sh)
 if(des)sh.uniforms.estampa30={value:tex[des]??=estampa(des)}
 sh.vertexShader='varying vec3 vMundo30;\n'+sh.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n{vec4 w30=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nw30=instanceMatrix*w30;\n#endif\nvMundo30=(modelMatrix*w30).xyz;}')
 sh.fragmentShader=(des?'uniform sampler2D estampa30;\n':'')+base+sh.fragmentShader.replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 {
 vec3 p=vMundo30,n=normalize(cross(dFdx(p),dFdy(p))+1e-9),cor=diffuseColor.rgb;float alt=0.,fora=${fora}.;
 vec2 q=abs(n.y)>.72?p.xz:abs(n.x)>abs(n.z)?p.zy:p.xy;
 // De longe, o grão fino some para não cintilar.
 float px=max(length(dFdx(p)),length(dFdy(p))),longe=1.-smoothstep(.012,.05,px);
 ${receitas[nome]}
 diffuseColor.rgb=cor;
 vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),R1=cross(sy,normal),R2=cross(normal,sx);float de=dot(sx,R1);
 vec3 gr=sign(de)*(dFdx(alt)*R1+dFdy(alt)*R2);normal=normalize(abs(de)*normal-gr*longe);
 }`)
 }
 m.customProgramCacheKey=()=>'tex30'+classe
 return m
 }
 function veste(g,classe){
 const k=g.uuid+classe;let v=geos.get(k)
 if(!v){v=new T.BufferGeometry();for(const a in g.attributes)v.setAttribute(a,g.attributes[a]);if(g.index)v.setIndex(g.index);v.userData={...g.userData,finish:material(classe)};geos.set(k,v)}
 return v
 }
 return {material,veste}
})()
// Quem está sendo desenhado agora: a igreja por fora, por dentro, ou outra coisa.
let obra30=null
const lisos30=new Set([0xa5b295,0xd69474,0xe1d3b8,0xb6c0a4,0xc8a384,0xead6ad])
function classe30(c,w,h,d){
 if(!obra30||typeof c!=='number')return null
 const fora=obra30==='fora',grande=Math.max(w,h,d)>.5
 if(tiles11.includes(c))return fora?'telha':null
 if(colors11.includes(c)||lisos30.has(c)||c===plaster)return grande?(fora?'reboco+fora':'reboco'):null
 if(walls.includes(c)&&!fora&&grande){const i=walls.indexOf(c);return i===1?'papel:ramos':i===2?'papel:damasco':'reboco'}
 if(c===0x946547&&grande)return 'lambri'
 if(!fora&&h<.03&&pisos30.has(c))return 'piso'
 if([trim,0xa89373,0xb9a283,0xc4ae8f].includes(c)&&grande||c===ivory11&&Math.max(w,h,d)>.8)return 'pedra'
 return null
}
const pisos30=new Set([0xd0b99c,0xe3dbcb,0x79968b,0xd2b793,0xe2ddce,0xb97c60].flatMap(c=>[c,new T.Color(c).multiplyScalar(.86).getHex()]))
const put30=put
put=function(g,x,y,z,w,h,d,c,...r){
 const k=classe30(c,w,h,d);if(!k)return put30(g,x,y,z,w,h,d,c,...r)
 const b=g;return put30(Texturas30.veste(b,k),x,y,z,w,h,d,c,...r)
}
{const f=exterior,i=interior
exterior=function(){obra30=pobre18()?null:'fora';try{return f.apply(this,arguments)}finally{obra30=null}}
interior=function(){obra30=pobre18()?null:'dentro';try{return i.apply(this,arguments)}finally{obra30=null}}}
