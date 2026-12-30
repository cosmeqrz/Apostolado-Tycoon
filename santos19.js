// Imagens sacras esculpidas (Beta 29): malhas de esculturas/*.js. A versão leve já vem carregada; a detalhada entra assim que chega.
const santos19=(()=>{
 const pronto=new Map(),pedido=new Set(),mat=new T.MeshPhongMaterial({vertexColors:true,side:T.DoubleSide,specular:0x3a342a,shininess:26})
 const abre=b=>{const s=atob(b),a=new Uint8Array(s.length);for(let i=0;i<a.length;i++)a[i]=s.charCodeAt(i);return a.buffer}
 const linear=new Float32Array(256);for(let i=0;i<256;i++){const c=i/255;linear[i]=c<=.04045?c/12.92:((c+.055)/1.055)**2.4}
 // tinta: 0 policromia, 1 marfim com douração leve.
 function veste(g,d,tinta){
 const b=abre(d.b),n=d.v,P=new Uint16Array(b,0,n*3),F=new Uint16Array(b,n*6,d.t*3);let o=n*6+d.t*6
 const N=new Int8Array(b,o,n*3);o+=n*3;const C=new Uint8Array(b,o,n*3);o+=n*3;const A=new Uint8Array(b,o,n)
 const p=new Float32Array(n*3),c=new Float32Array(n*3)
 for(let i=0;i<n;i++){
 const a=A[i]/255,s=.34+.66*Math.pow(a,.85),r=C[i*3],v=C[i*3+1],z=C[i*3+2]
 for(let j=0;j<3;j++)p[i*3+j]=d.lo[j]+P[i*3+j]/65535*(d.hi[j]-d.lo[j])
 let R=linear[r],V=linear[v],Z=linear[z]
 if(tinta){const ouro=Math.abs(r-212)+Math.abs(v-158)+Math.abs(z-56)<26;if(ouro){R=.6;V=.36;Z=.11}else{const l=.8+.2*Math.sqrt(.3*R+.5*V+.2*Z);R=.84*l;V=.755*l;Z=.6*l}}
 // sombra das dobras mais quente que a luz
 c[i*3]=R*(s*.9+.1);c[i*3+1]=V*s;c[i*3+2]=Z*(s*1.04-.04)
 }
 g.setIndex(new T.BufferAttribute(F,1));g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('normal',new T.BufferAttribute(N,3,true));g.setAttribute('color',new T.BufferAttribute(c,3));if(n===50840&&d.t===81045)talhe31(g,tinta)
 g.computeBoundingSphere();g.computeBoundingBox()
 }
 function geo(nome,tinta=0){
 tinta=tinta?1:0;const k=nome+tinta;let g=pronto.get(k)
 if(!g){g=new T.BufferGeometry();veste(g,alta[nome]||ESC29[nome],tinta);g.userData.finish=mat;pronto.set(k,g);detalha(nome)}
 return g
 }
 const alta={},leve=()=>matchMedia('(pointer:coarse)').matches&&(navigator.deviceMemory||4)<4
 function detalha(nome){
 if(pedido.has(nome)||leve())return
 pedido.add(nome);const e=document.createElement('script');e.src='esculturas/'+nome+'.js';e.async=true;e.onerror=()=>pedido.delete(nome);document.head.append(e)
 }
 window.escultura29=(nome,d)=>{
 alta[nome]=d;for(const t of [0,1]){const g=pronto.get(nome+t);if(!g)continue;g.dispose();veste(g,d,t)}
 gl.shadowMap.needsUpdate=true;dirty=true
 }
 return {geo,nomes:Object.keys(ESC29)}
})()
// Coloca a imagem com os pés em y. k = altura do corpo em relação a uma pessoa.
function imagem19(nome,x,y,z,k=.9,tinta=0,vira=0){put(santos19.geo(nome,tinta),x,y,z,k,k,k,0xffffff,false,0,vira)}
// Pedestal entalhado: corpo moldurado de cantos chanfrados, almofadas e cruz em douração.
const pedestal29=(()=>{
 const feitos=new Map(),mate=new T.MeshPhongMaterial({vertexColors:true,side:T.DoubleSide,specular:0x2c2820,shininess:18})
 const monta=(P,I,C)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setIndex(I);const n=g.toNonIndexed();n.computeVertexNormals();g.computeVertexNormals();g.userData.finish=mate;return g}
 // perfil: [y, folga em relação ao corpo, claridade, dourado]
 function corpo(h,w){
 const e=w/.64,pr=[];const curva=(y0,y1,a,b,f,n=6,c=1)=>{for(let i=0;i<=n;i++){const t=i/n;pr.push([y0+(y1-y0)*t,a+(b-a)*f(t),c])}}
 const conv=t=>Math.sin(t*Math.PI/2),conc=t=>1-Math.cos(t*Math.PI/2),onda=t=>(1-Math.cos(t*Math.PI))/2
 curva(0,.085,.075,.075,onda,1,.86);curva(.085,.1,.075,.062,conv,3,.95);curva(.1,.125,.062,.046,conc,5,.8);curva(.125,.15,.046,.03,onda,5,1);curva(.15,.175,.03,.0,conc,6,.78)
 pr.push([.185,0,.86],[h*.5,0,1],[h-.17,0,.9]);curva(h-.165,h-.14,.004,.014,conv,4,.8);curva(h-.14,h-.095,.014,.05,onda,8,.84);curva(h-.095,h-.075,.056,.07,conv,4,1);curva(h-.07,h-.022,.078,.082,onda,2,1.03);curva(h-.022,h,.082,.066,conv,4,1.06)
 const base=[],m=w*.46,n=w*.42,ch=.055*e,lado=(ax,az,bx,bz)=>{for(let i=0;i<6;i++){const t=i/6;base.push([ax+(bx-ax)*t,az+(bz-az)*t])}},canto=(cx,cz,a)=>{for(let i=0;i<7;i++){const t=a-i/7*Math.PI/2;base.push([cx-ch*Math.sin(t)*1,cz-ch*Math.cos(t)*1])}}
 // cantos côncavos, como nos altares entalhados
 const S=[[1,1],[1,-1],[-1,-1],[-1,1]];for(let q=0;q<4;q++){const [sx,sz]=S[q],[tx,tz]=S[(q+1)%4],par=q%2===0
 const ini=par?[sx*m,sz*(n-ch)]:[sx*(m-ch),sz*n],fim=par?[tx*m,tz*(n-ch)]:[tx*(m-ch),tz*n];lado(...ini,...fim)
 const c=[tx*m,tz*n];for(let i=0;i<7;i++){const t=i/7*Math.PI/2,a=par?t:Math.PI/2-t;base.push([c[0]-tx*ch*Math.sin(a),c[1]-tz*ch*Math.cos(a)])}}
 const P=[],C=[],I=[],M=base.length
 for(const [y,f,l] of pr)for(const [x,z] of base){const kx=1+f*2/(2*m)*e*.9,kz=1+f*2/(2*n)*e*.9,q=Math.abs(Math.abs(x)-m)<ch*.98&&Math.abs(Math.abs(z)-n)<ch*.98?.86:1;P.push(x*kx,y,z*kz);const v=l*q*(.82+.18*Math.min(1,y/.25));C.push(v,v*.985,v*.96)}
 for(let j=0;j<pr.length-1;j++)for(let i=0;i<M;i++){const a=j*M+i,b=j*M+(i+1)%M;I.push(a,b,a+M,b,b+M,a+M)}
 const t=P.length/3,L=(pr.length-1)*M;for(let i=0;i<M;i++){P.push(P[(L+i)*3],h,P[(L+i)*3+2]);C.push(1.04,1.03,1)}P.push(0,h,0);C.push(.9,.89,.87);for(let i=0;i<M;i++)I.push(t+i,t+(i+1)%M,t+M)
 return monta(P,I,C)
 }
 function ouro(h,w){
 const P=[],C=[],I=[],tubo=(pts,r,fecha)=>{const cv=new T.CatmullRomCurve3(pts.map(p=>new V(...p)),fecha,'catmullrom',.02),g=new T.TubeGeometry(cv,pts.length*4,r,8,fecha),o=P.length/3,a=g.attributes.position,q=g.attributes.normal;for(let i=0;i<a.count;i++){P.push(a.getX(i),a.getY(i),a.getZ(i));const l=.72+.28*(q.getY(i)*.5+.5);C.push(l,l,l)}for(const i of g.index.array)I.push(o+i)}
 const faces=[[0,w*.42,w*.92],[1,w*.46,w*.84],[2,w*.42,w*.92],[3,w*.46,w*.84]],y0=.225,y1=h-.2,cy=(y0+y1)/2
 for(const [k,d,L] of faces){const a=k*Math.PI/2,R=(x,y,z)=>[x*Math.cos(a)+z*Math.sin(a),y,-x*Math.sin(a)+z*Math.cos(a)],m=L/2-.1*w/.64,c=.035
 for(const [f,r] of [[0,.0085],[.022,.0045]]){const X=m-f,A=y0+f,B=y1-f,p=[];for(const [sx,sy] of [[1,1],[-1,1],[-1,-1],[1,-1]]){const yy=sy>0?B:A,ordem=[[X,yy-sy*c],[X-c*.45,yy-sy*c*.45],[X-c,yy]];if(sx*sy<0)ordem.reverse();for(const [x,y] of ordem)p.push(R(sx*x,y,d+.002))}tubo(p,r,true)}
 // cruz trevada
 const H=Math.min((y1-y0)*.36,m*.95),b=H*.62,up=cy+H*.28;tubo([R(0,cy-H,d+.004),R(0,cy,d+.006),R(0,cy+H,d+.004)],.011,false);tubo([R(-b,up,d+.004),R(0,up,d+.006),R(b,up,d+.004)],.011,false)
 for(const [x,y,ux,uy] of [[0,cy+H,0,1],[0,cy-H,0,-1],[b,up,1,0],[-b,up,-1,0]])for(const [i,j] of [[ux*.014,uy*.014],[uy*.013,ux*.013],[-uy*.013,-ux*.013]]){const g=new T.SphereGeometry(.0115,10,8),o=P.length/3,q=g.attributes.position;for(let z=0;z<q.count;z++){P.push(...R(x+i+q.getX(z),y+j+q.getY(z),d+.004+q.getZ(z)*.8));const l=.75+.25*(q.getY(z)/.0115*.5+.5);C.push(l,l,l)}for(const z of g.index.array)I.push(o+z)}
 // folhas de acanto nos ângulos da almofada
 for(const sx of [-1,1])for(const sy of [-1,1])for(let f=0;f<3;f++){const x=sx*(m-.045),y=(sy>0?y1:y0)-sy*.045,an=[-.55,0,.55][f],dx=-sx*Math.cos(Math.PI/4+an),dy=-sy*Math.sin(Math.PI/4+an),l=f===1?.055:.04;tubo([R(x,y,d+.001),R(x+dx*l*.5-dy*.004,y+dy*l*.5+dx*.004,d+.008),R(x+dx*l,y+dy*l,d+.001)],.006,false)}
 }
 const aro=(y,f,r)=>{const m=w*.46+f*w/.64*.9,n=w*.42+f*w/.64*.9;tubo([[m,y,n],[m,y,0],[m,y,-n],[0,y,-n],[-m,y,-n],[-m,y,0],[-m,y,n],[0,y,n]],r,true)}
 return monta(P,I,C)
 }
 return (h,w,c)=>{const k=h+'_'+w;let g=feitos.get(k);if(!g){g=[corpo(h,w),ouro(h,w)];feitos.set(k,g)}put(g[0],0,0,0,1,1,1,c);put(g[1],0,0,0,1,1,1,0xc9983c)}
})()
function pedestal19(h,w,c){pedestal29(h,w,c)}
saint14=function(x,y,z,j,color){imagem19(j<0?'maria':'jose',x,y,z+.1,.62,color?0:1)}
statue11=function(x,y,z,k,paint=0){imagem19(paint===2?'coracao':'maria',x,y,z,.66*k,paint?0:1)}
