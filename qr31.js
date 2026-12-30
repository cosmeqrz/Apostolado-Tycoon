// QR Code pequeno, feito aqui mesmo: versão 3, correção L, até 53 letras. Basta para o endereço do jogo.
function matrizQR31(texto){
 const N=29,dados=55,ec=15,b=[...new TextEncoder().encode(texto)];if(b.length>53)throw Error('endereço longo')
 let bits='0100'+b.length.toString(2).padStart(8,'0')+b.map(v=>v.toString(2).padStart(8,'0')).join('')+'0000';while(bits.length%8)bits+='0'
 const D=[];for(let i=0;i<bits.length&&D.length<dados;i+=8)D.push(parseInt(bits.slice(i,i+8),2));for(let i=0;D.length<dados;i++)D.push(i%2?17:236)
 // Correção de erros de Reed-Solomon.
 const E=[],L=[];for(let i=0,x=1;i<255;i++){E[i]=x;L[x]=i;x=x<<1^(x>127?285:0)}const mul=(a,c)=>a&&c?E[(L[a]+L[c])%255]:0
 let g=[1];for(let i=0;i<ec;i++){const n=[...g,0];for(let j=0;j<g.length;j++)n[j+1]^=mul(g[j],E[i]);g=n}
 const R=[...D,...Array(ec).fill(0)];for(let i=0;i<dados;i++){const f=R[i];if(f)for(let j=0;j<g.length;j++)R[i+j]^=mul(g[j],f)}
 const tudo=[...D,...R.slice(dados)],m=Array.from({length:N},()=>Array(N).fill(null)),poe=(y,x,v)=>{if(y>=0&&x>=0&&y<N&&x<N)m[y][x]=v?1:0}
 for(const [Y,X] of [[0,0],[0,N-7],[N-7,0]])for(let y=-1;y<8;y++)for(let x=-1;x<8;x++)poe(Y+y,X+x,y>=0&&y<7&&x>=0&&x<7&&(y%6===0||x%6===0||y>1&&y<5&&x>1&&x<5))
 for(let y=-2;y<3;y++)for(let x=-2;x<3;x++)poe(22+y,22+x,Math.max(Math.abs(x),Math.abs(y))!==1)
 for(let i=8;i<N-8;i++){poe(6,i,i%2===0);poe(i,6,i%2===0)}
 // Formato: correção L, máscara 0.
 let f=1<<3,r=f<<10;for(let i=14;i>9;i--)if(r>>i&1)r^=1335<<i-10;const F=(f<<10|r)^21522,bit=i=>F>>i&1
 for(let i=0;i<15;i++){if(i<6)poe(i,8,bit(i));else if(i<8)poe(i+1,8,bit(i));else poe(N-15+i,8,bit(i));if(i<8)poe(8,N-1-i,bit(i));else if(i<9)poe(8,7,bit(i));else poe(8,14-i,bit(i))}
 poe(N-8,8,1)
 let k=0;for(let c=N-1,sobe=true;c>0;c-=2,sobe=!sobe){if(c===6)c--;for(let i=0;i<N;i++){const y=sobe?N-1-i:i;for(const x of [c,c-1])if(m[y][x]===null){const v=k<tudo.length*8?tudo[k>>3]>>7-k%8&1:0;k++;m[y][x]=v^((y+x)%2===0?1:0)}}}
 return m
}
function desenhaQR31(tela,texto){const m=matrizQR31(texto),q=8,n=m.length+8;tela.width=tela.height=n*q;const c=tela.getContext('2d');c.fillStyle='#fff';c.fillRect(0,0,n*q,n*q);c.fillStyle='#2b2118';m.forEach((l,y)=>l.forEach((v,x)=>v&&c.fillRect((x+4)*q,(y+4)*q,q,q)))}
