// Água de jardim. Coordenadas no mundo para que a ondulação continue ao girar a câmera.
// O mesmo material serve ao lago, à fonte e ao fundo do poço.
function agua28(tempo){
 const m=new T.MeshLambertMaterial({color:0xffffff})
 const sombras=Array.from({length:4},()=>new T.Vector2(999,999))
 m.userData.patos=sombras
 m.onBeforeCompile=sh=>{
 sh.uniforms.hora28=tempo
 sh.uniforms.patos28={value:sombras}
 const entrada='varying vec2 margem28; varying vec2 ponto28;'
 sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\n'+entrada)
 .replace('#include <project_vertex>','#include <project_vertex>\nmargem28=position.xz;ponto28=(modelMatrix*vec4(transformed,1.)).xz;')
 sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\n'+entrada+`
 uniform float hora28;
 uniform vec2 patos28[4];
 float vinco28(vec2 p,float t){
  return sin(p.y*17.5+p.x*4.1+t+1.2*sin(p.x*4.+t*.27))
   +.38*sin(27.*p.y-8.*p.x-t*.83)+.28*sin(p.y*31.+p.x*11.+t*.54);
 }
 `).replace('#include <color_fragment>',`#include <color_fragment>
 float t28=hora28*.81;
 vec2 p28=vec2(ponto28.x*.84+.54*ponto28.y,ponto28.y*.84-.54*ponto28.x);
 float r28=length(margem28);
 float onda28=vinco28(p28,t28);
 float esp28=sin(3.2*p28.x+1.7*p28.y+.45*onda28+t28*.23)*.5+.5;
 vec3 fundo28=mix(vec3(.105,.266,.275),vec3(.220,.423,.415),.5-.44*margem28.y);
 fundo28=mix(fundo28,vec3(.27,.424,.332),smoothstep(.67,.98,r28+.021*onda28)*.76);
 fundo28*=1.-.29*smoothstep(.88,1.,r28);
 fundo28+=vec3(.043,.058,.064)*esp28+.011*onda28;
 float ceu28=smoothstep(.51,.97,esp28)*smoothstep(-.25,.92,onda28);
 fundo28+=vec3(.043,.055,.065)*ceu28;
 float brilho28=smoothstep(1.26,1.50,onda28)*(.18+.82*esp28);
 fundo28+=vec3(.32,.34,.29)*brilho28;
 for(int i=0;i<4;i++){
   vec2 desloc28=ponto28-patos28[i];
   fundo28*=1.-.34*(1.-smoothstep(.11,.41,length(desloc28)));
 }
 diffuseColor.rgb=fundo28;
 `)
 }
 m.customProgramCacheKey=()=>'lago28'
 return m
}
function reflexos28(){
 let i=0
 const pontos=matAgua24.userData.patos
 for(const b of vida24.bichos)if(i<pontos.length&&b.tipo==='pato'&&b.y<.43)pontos[i++].set(b.x,b.z)
 for(;i<pontos.length;i++)pontos[i].set(999,999)
}
