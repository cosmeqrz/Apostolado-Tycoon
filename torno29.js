// Peças de mobília da Beta 29: torno com molduras vivas, rosas de pétalas, almofadas e pássaros. Uma geometria por desenho.
const Torno29=(()=>{
 const feitos=new Map(),leve=()=>matchMedia('(pointer:coarse)').matches&&(navigator.deviceMemory||4)<4
 const guarda=(k,f)=>{let g=feitos.get(k);if(!g){g=f();g.computeBoundingSphere();feitos.set(k,g)}return g}
 const vira=(P,N,I,C)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));if(N)g.setAttribute('normal',new T.Float32BufferAttribute(N,3));if(C)g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setIndex(I);if(!N)g.computeVertexNormals();return g}
 // Torno: a normal só é suavizada entre trechos quase alinhados, para cada filete continuar vivo.
 function torno(pf,n=matchMedia('(pointer:coarse)').matches?14:32){
 return guarda('t'+n+pf,()=>{
 const q=[];for(const p of pf)if(!q.length||Math.hypot(p[0]-q.at(-1)[0],p[1]-q.at(-1)[1])>1e-5)q.push(p)
 const nm=[];for(let i=0;i<q.length-1;i++){const dx=q[i+1][0]-q[i][0],dy=q[i+1][1]-q[i][1],l=Math.hypot(dx,dy);nm.push([dy/l,-dx/l])}
 const P=[],N=[],I=[],mist=(a,b)=>{if(!b||a[0]*b[0]+a[1]*b[1]<.8)return a;const x=a[0]+b[0],y=a[1]+b[1],l=Math.hypot(x,y);return [x/l,y/l]}
 for(let i=0;i<nm.length;i++){const ini=mist(nm[i],nm[i-1]),fim=mist(nm[i],nm[i+1]),o=P.length/3
 for(let j=0;j<=n;j++){const a=j/n*Math.PI*2,s=Math.sin(a),c=Math.cos(a);P.push(q[i][0]*s,q[i][1],q[i][0]*c,q[i+1][0]*s,q[i+1][1],q[i+1][0]*c);N.push(ini[0]*s,ini[1],ini[0]*c,fim[0]*s,fim[1],fim[0]*c)
 if(j<n){const k=o+j*2;I.push(k,k+2,k+1,k+1,k+2,k+3)}}}
 return vira(P,N,I)})
 }
 // Perfis finos. m() faz uma moldura redonda, c() uma curva entre dois raios.
 const m=(r,y,h,s=.03,n=6)=>Array.from({length:n+1},(_,i)=>{const t=i/n*Math.PI;return [r+s*Math.sin(t),y+h*(1-Math.cos(t))/2]})
 const c=(r0,y0,r1,y1,k=0,n=8)=>Array.from({length:n+1},(_,i)=>{const t=i/n,e=(1-Math.cos(t*Math.PI))/2;return [r0+(r1-r0)*(k?Math.pow(t,k):e),y0+(y1-y0)*t]})
 const PE=[[0,0],[.47,0],...m(.47,0,.05,.03),[.44,.05],[.44,.062],...c(.44,.062,.25,.13,.45),...m(.23,.13,.03,.045),[.17,.16],[.17,.172],...c(.17,.172,.285,.27,0),...c(.285,.27,.12,.52,0,12).slice(1),[.12,.535],...m(.13,.535,.035,.06),[.12,.57],...c(.12,.58,.205,.65,0),...c(.205,.65,.105,.76,0).slice(1),...m(.11,.76,.03,.055),[.13,.79],...c(.13,.8,.4,.9,2.2),...m(.42,.9,.03,.03),[.46,.93],[.46,.945],...m(.46,.945,.055,.04),[0,1]]
 const VASO=[[0,0],[.4,0],...m(.4,0,.045,.035),[.38,.045],...c(.38,.055,.12,.15,.5),...m(.12,.15,.035,.05),[.13,.19],...Array.from({length:22},(_,k)=>{const t=k/21;return [.13+.33*Math.pow(Math.sin(Math.PI*Math.pow(t,1.25)*.86+.0),.8)+.02*t,.19+.59*t]}),...m(.27,.78,.03,.035),[.27,.81],...c(.27,.81,.43,.95,2),...m(.43,.95,.05,.03),[.38,1],[.25,.86],[0,.84]]
 const CUPULA=[[0,0],[.47,0],...m(.47,0,.09,.035),[.45,.1],...c(.45,.1,.5,.2,0,4),...Array.from({length:12},(_,i)=>{const t=i/11*Math.PI/2;return [.5*Math.cos(t)*.86+.07*(1-i/11),.2+.6*Math.sin(t)]}),[.075,.81],...m(.05,.81,.05,.05),[.04,.87],...c(.04,.87,.0,1,0)]
 // Pétalas: lâmina curva enrolada em volta do miolo. Cor mais escura na base.
 function flor(tipo){
 return guarda('f'+tipo,()=>{
 const P=[],C=[],I=[],pt=(a,r0,alt,ab,larg,ondas,luz)=>{const o=P.length/3,U=6,W=5
 for(let i=0;i<=W;i++)for(let j=0;j<=U;j++){const v=i/W,u=j/U*2-1,w=larg*Math.pow(Math.sin(Math.min(1,v*.82+.16)*Math.PI*.62),.8),ang=a+u*w,rr=r0+(ab)*Math.pow(v,1.5)+.03*u*u*v,y=alt*(v-.17*u*u*v*v)-.13*ab*Math.max(0,v-.65)*3+ondas*Math.sin(u*5+a)*v*v
 P.push(Math.sin(ang)*rr,y,Math.cos(ang)*rr);const l=(luz*(.5+.5*v)+.1*u*u*v);C.push(l,l*(.93+.07*v),l*(.93+.07*v))
 if(i<W&&j<U){const k=o+i*(U+1)+j;I.push(k,k+1,k+U+1,k+1,k+U+2,k+U+1)}}}
 if(tipo==='rosa'){for(const [n,r,h,ab,l,z,g] of [[3,.035,.52,.02,1.25,.0,.84],[4,.07,.54,.075,.95,.012,.92],[5,.1,.5,.18,.8,.015,1],[6,.11,.42,.32,.7,.02,1.06]])for(let i=0;i<n;i++)pt(i/n*6.283+n*.7,r,h,ab,l,z,g)}
 else for(const [n,r,h,ab,l,z,g] of [[6,.03,.62,.4,.36,.02,.98],[6,.03,.55,.5,.34,.02,1.05]])for(let i=0;i<n;i++)pt(i/n*6.283+(ab>.45?.52:0),r,h,ab,l,z,g)
 const g=vira(P,null,I,C);g.userData.finish=petala;return g})
 }
 const petala=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 const folha=()=>guarda('folha',()=>{const P=[],C=[],I=[],n=7;for(let i=0;i<=n;i++){const t=i/n,w=.3*Math.pow(Math.sin(Math.PI*Math.pow(t,.75)),.9),y=.55*Math.sin(t*1.9)*.5,z=t;for(const u of [-1,-.5,0,.5,1]){P.push(u*w,y+Math.abs(u)*w*.35+(i%2?.012:-.01)*Math.abs(u),z);const l=u===0?1.12:.86+.12*t;C.push(l,l,l)}if(i<n)for(let j=0;j<4;j++){const k=i*5+j;I.push(k,k+5,k+1,k+1,k+5,k+6)}}const g=vira(P,null,I,C);g.userData.finish=petala;return g})
 // Almofada de borda arredondada (superelipse).
 const almofada=()=>guarda('almofada',()=>{const g=new T.SphereGeometry(1,leve()?18:32,leve()?10:18),p=g.attributes.position,s=(v,e)=>Math.sign(v)*Math.pow(Math.abs(v),e);for(let i=0;i<p.count;i++){const y=p.getY(i),r=Math.hypot(p.getX(i),p.getZ(i))||1e-6,a=p.getX(i)/r,b=p.getZ(i)/r,R=Math.pow(r,.38);p.setXYZ(i,.5*s(a,.2)*R*1,.5*s(y,.62),.5*s(b,.2)*R)}g.computeVertexNormals();return g})
 // Pássaro: corpo inteiro numa superfície só, da cauda ao bico.
 const passaro=()=>guarda('passaro',()=>{const S=[[-.62,.1,.012,.012],[-.5,.1,.075,.02],[-.36,.09,.085,.045],[-.22,.07,.14,.125],[-.05,.06,.185,.18],[.1,.09,.175,.185],[.2,.16,.125,.13],[.27,.22,.1,.105],[.34,.26,.105,.108],[.41,.27,.085,.088],[.455,.265,.045,.045],[.47,.26,.028,.026],[.56,.245,.004,.004]],P=[],C=[],I=[],n=18
 S.forEach(([z,y,w,h],i)=>{for(let j=0;j<n;j++){const a=j/n*6.2832,s=Math.sin(a),c=Math.cos(a);P.push(w*s,y+h*c,z);let k=c<-.15&&z>-.3?[.86,.5,.3]:[.46,.37,.3];if(z>.24)k=c<-.5?[.86,.5,.3]:[.36,.27,.22];if(z>.46)k=[.75,.55,.2];if(Math.abs(s)>.6&&c>-.4&&z<.08&&z>-.45)k=[.3,.25,.22];C.push(...k)}
 if(i)for(let j=0;j<n;j++){const a=(i-1)*n+j,b=(i-1)*n+(j+1)%n;I.push(a,b,a+n,b,b+n,a+n)}});const g=vira(P,null,I,C);g.userData.finish=petala;return g})
 const cilindro=()=>guarda('cil',()=>new T.CylinderGeometry(.5,.5,1,leve()?24:44))
 const esfera=()=>guarda('orb',()=>new T.IcosahedronGeometry(.5,leve()?1:3))
 return {esfera,torno,flor,folha,almofada,passaro,cilindro,PE,VASO,CUPULA}
})()
