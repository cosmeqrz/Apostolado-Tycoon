// O carro do padre e os animais que atravessam a rua.
function kombi26(){
 const g=new T.Group(),corpo=new T.Group();g.add(corpo);const poe=o=>{o.position.set(0,0,0);corpo.add(o);return o}
 start();Carro29.lataria()
 poe(bake())
 const rodas=[-1,1].flatMap(j=>[-.42,.42].map(z=>{start();Carro29.roda(j);const r=bake(),e=new T.Group();e.add(r);r.position.set(0,0,0);e.position.set(j*.262,.138,z);g.add(e);return {r,e,frente:z>0}}))
 return Object.assign(g,{corpo26:corpo,rodas26:rodas})
}
function vaca26(){start();O(0,.42,0,.34,.36,.68,0xf3ead9,true);O(.12,.47,.1,.14,.2,.24,0x6b4329);O(-.13,.44,-.16,.12,.22,.22,0x6b4329);O(0,.56,.42,.2,.22,.3,0x6b4329,true);O(0,.5,.56,.14,.13,.12,0xe5b9a4);for(const j of [-1,1]){B(j*.13,.62,.38,.12,.05,.07,0x6b4329,false,0,0,j*.4);C(j*.08,.68,.42,.03,.09,.03,0xeee2c4);for(const z of [-.22,.24])C(j*.11,.14,z,.075,.3,.075,0xefe4d0)}C(0,.4,-.35,.03,.3,.03,0x6b4329,false,.25);O(0,.46,.33,.07,.08,.07,0xd9a441);return bake()}
function cao26(){start();const c=[0xb07a45,0x4a3a30,0xe6d8bd][Math.floor(Math.random()*3)];O(0,.17,0,.13,.14,.32,c,true);O(0,.26,.17,.13,.13,.16,c);O(0,.24,.25,.07,.06,.08,0x2b211c);for(const j of [-1,1]){O(j*.05,.32,.15,.04,.07,.03,c);for(const z of [-.1,.1])C(j*.045,.06,z,.03,.13,.03,c)}C(0,.25,-.18,.025,.14,.025,c,false,-.7);return bake()}

const s26=()=>s.day*7
