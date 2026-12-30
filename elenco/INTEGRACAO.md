# Terra de Fé • Elenco

O módulo fica em `paroquia/elenco/`. A página `mostruario.html` funciona sozinha e permite baixar cada desenho em PNG transparente. No jogo, use Padre → Guarda-roupa ou F2 → Personalizar padre, Casulas, Gerar personagens ou Paramentação.

## Arquivos

- `catalogo.js` contém os dados, os identificadores estáveis, o gerador e a sugestão de cor litúrgica. `catalogo.json` é uma cópia para ferramentas externas. Para exportar após edições, abra o mostruário e use Baixar catálogo JSON.
- `desenho.js`, `paramentos.js` e `corpo.js` desenham por camadas no Canvas 2D. São independentes do jogo e do Three.js.
- `jogo.js` integra os sprites à cena, aos fiéis e à campanha. O posicionamento, a câmera, as rotas e a agenda continuam com o jogo.
- `atelier.js` e `elenco.css` controlam guarda-roupa, sacristia e o gerador do F2.

## Integração aplicada à Beta 16

O pacote não inclui nem substitui os módulos de campanha. Em uma cópia sem o elenco, confira as mudanças indicadas abaixo. O arquivo `integrar.py` contém as substituições pontuais da versão usada para os testes. Execute-o somente a partir da pasta que contém index.html e após conferir se o jogo ainda usa as mesmas funções.

1. Em `index.html`, antes de celebrar.js e depois de fieis16.js, carregar elenco/elenco.css e, na ordem, catalogo.js, desenho.js, paramentos.js, corpo.js, jogo.js e atelier.js da pasta elenco.
2. Em `celebrar.js`, chamar `Elenco.instalar()` uma única vez, imediatamente antes de initChapter(). Isso troca os pontos de entrada figure e vestments e conecta o desenho da multidão ao crowdTick16. Manter floor9, walkTime e privateArea. Os materiais antigos de pessoas8.js ainda são referenciados pela iluminação da Beta 16.
3. Em `menu15.js`, usar `Elenco.avatar(nome, classe)` nos contatos e `Elenco.retrato(Elenco.fiel(id))` nos acólitos. Abrir `Elenco.armario()` no menu Padre.
4. Em `dev10.js`, manter os atalhos padre, casulas, elenco e roupa. O modo de teste usa a política de save do jogo e livre13() para liberar os requisitos.

## Desenhos reutilizáveis

```js
const p = Elenco.gerar('familia-38', {mulher: true, traje: 11, acessorio: 6})
const canvas = document.createElement('canvas')
canvas.width = 536
canvas.height = 900
Elenco.render(canvas, p, {angle: 0, time: 1.2})
document.body.append(canvas)
Elenco.render(canvas, Elenco.padre(), {
  role: 'padre', fase: 6, modelo: 8, cor: 2, display: true
})
```

Use o mesmo seed para repetir a aparência. No jogo, prefira `Elenco.fiel(id)` e `Elenco.estado().padre`. Os papéis são fiel, padre e acolito. O ângulo está em radianos. Para caminhar, avance phase em radianos e use walk entre zero e um. Outros parâmetros são kn (ajoelhar), bow (inclinação), sit, pray, spread, talk, blink, portrait e display (braços soltos). O tempo é em segundos. Para obter a peça isolada use `Elenco.amostra(canvas, indice, {modelo: 8, cor: 0})`.

## Progresso

O estado é salvo em `s.ch.elenco` e é criado sob demanda. Guarda a ficha do padre, compras, modelos por Missa (rezada, cantada, solene), cor e variações dos fiéis. Adicione novas opções no fim das listas. Uma aquisição libera as seis cores. O custo é debitado ao confirmar. A troca é cosmética. Os preços e níveis ficam em Elenco.db.casula. A cor −1 acompanha a data e as demais são escolhas manuais persistentes.

A cor automática cobre tempos e festas principais. É uma sugestão simplificada, sem um ordo completo de precedências, próprios locais e transferências de festas. A referência consultada foi [The Traditional Liturgical Calendar](https://unavocelacrosse.org/calendar/).


## Revisão de movimento e visibilidade

Em `elenco/mostruario.html#andar`, alterne a pose e o ângulo para conferir cada conjunto. Ao clicar em um desenho o PNG contém a última pose apresentada.

O personagem ocupa um plano vertical compartilhado com a base na sola dos pés. Mantenha o teste de profundidade ativo e a rotação apenas em torno do eixo Y. As malhas usam uma textura por ator. No descarte, libere o material e a textura individuais, preservando a geometria compartilhada. O código não exige mudanças na planta da capela nem migração das partidas.

O movimento usa `phase` em radianos, `walk` para a amplitude da passada e `prayer` para interpolar entre a postura de repouso e a oração. Os parâmetros `rest`, `look`, `sit` e `kn` ajustam a postura do padre, o olhar, o assento e os joelhos. A mão do manípulo acompanha o braço esquerdo nas mudanças de direção. Ao atualizar a arte, copie juntos corpo.js, desenho.js, paramentos.js, jogo.js e mostruario.html da pasta elenco.


## Véus e entrada da capela

Abra `elenco/mostruario.html#veus` para visualizar as oito combinações ou use `?teste=veus` no jogo para repetir a chegada. Em F2 → Gerar personagens, abra uma mulher e use os dois botões de cor e tipo de renda. O terceiro botão demonstra o gesto. A alteração de teste só vale na sessão de desenvolvimento.

- `Elenco.veu(perfil)` retorna `{preto, tipo}`. O visual é estável para a mesma semente. `cabeca` 1 ou 2 escolhe branco ou preto e `renda` de 0 a 3 escolhe o desenho.
- Em `Elenco.render`, use `covered: false` para a chegada, `veiling` de 0 até 1 durante o gesto e `covered: true` na igreja. Ao finalizar, remova `veiling` ou atribua `null`. A animação usa os cotovelos e as mãos do mesmo personagem.
- A reserva de posições, a aproximação, os estados de movimento e a memória dos últimos visitantes estão em `fieis16.js`. O renderizador fica em `elenco/jogo.js`. A configuração por pessoa fica em `s.ch.elenco.veus`. O pacote de PNGs inclui a pasta `veus/` com os oito conjuntos de frente e de costas.
- Para integrar a caminhada e a decoração em outra cópia, use o projeto completo como referência. `integrar.py` instala os vínculos iniciais do elenco. O roteiro de chegada, o modo de teste e a marcenaria pertencem ao jogo.

## Objetos e texturas

`oficios18.js` é carregado antes de `celebrar.js` e após as definições do catálogo, dos editores e das funções de modelagem. Os objetos de `arte18.acabamentos` usam o campo `style` da peça. Os nomes dos acabamentos ficam em `evolution11`. Peças com só um grau aceitam acabamentos sem exibir um botão de expansão.

`arte.js` associa os materiais compartilhados às geometrias e finaliza o piso. `terreno.js` consulta `arte18.objeto` antes dos modelos anteriores. `planta.js`, `obra12.js` e `celebrar.js` tratam o tapete de rosetas como superfície transitável. O catálogo fica disponível em `?teste=mobilia` e `?teste=paisagem`.

## Beta 17

- `povo.js` sorteia os fiéis com regras de combinação. Carregue depois de `catalogo.js`.
- `volume.js` envolve cada roupa em volta do corpo, para servir em qualquer ângulo. Carregue antes de `corpo.js`. Roupa nova entra em `Elenco.roupas`, com frente e costas planas.
- `ministros.js` desenha dalmática, véu umeral e objetos dos acólitos.
- `igreja17.js` (porta, arcadas, torres e elevação) e `convivio17.js` (conversas e visita ao padre) ficam na raiz e entram antes de `missa17.js`.
