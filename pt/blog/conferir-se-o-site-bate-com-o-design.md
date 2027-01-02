# Como conferir se o site bate com o design quando o agente de IA diz que terminou

2027-01-02 · https://mokt.dev/pt/blog/conferir-se-o-site-bate-com-o-design/

Não pergunte ao agente se a página bate com o design. Dê a ele o design como imagem, dê a página e peça uma lista de diferenças com números. Depois você decide o que corrigir e o que manter.

## Por que "está pronto" não basta

Um agente que escreveu a página se convence fácil de que ela está certa. Ele olha uma captura de tela, vê os mesmos blocos na mesma ordem e diz que terminou. Uma fonte 2 px diferente, um cinza quase igual ou um cabeçalho que desceu são difíceis de notar assim. Você encontra depois, no olho, um por um.

Uma comparação funciona de outro jeito. Ela coloca as duas imagens lado a lado, percorre a página inteira e aponta cada lugar que difere.

## Uma conferência real da nossa página

Nós [mudamos uma tabela na página de benchmark](https://mokt.dev/pt/blog/mudar-o-design-de-um-site-sem-figma/) depois de testar a mudança no navegador. Então tínhamos uma imagem da página com a mudança de que gostamos e a página que foi para o ar. Pedimos ao agente que comparasse as duas:

> Compare esta imagem com mokt.dev/benchmark na largura de 390 px. Liste o que difere, do maior para o menor.

No celular, essa página tem 8586 px de altura. O Mokt percorreu tudo e achou três diferenças reais:

- **O cabeçalho da tabela desceu 24 px.** No código, ele foi alinhado embaixo; na imagem, estava em cima.
- **O texto cinza pequeno ficou mais escuro:** era `#646462` e virou `#5e5d59`. Usamos o cinza do próprio site em vez de um preto transparente.
- **A nota abaixo da tabela tinha outras palavras.** Antes ela dizia que o intervalo estava entre parênteses, e os parênteses não existem mais.

Ele também marcou alguns marcadores de lista com a borda desenhada de forma um pouco diferente. Isso não é uma diferença de design.

![O cabeçalho da tabela na imagem aprovada, à esquerda, e no site, à direita](/img/design-check-header.webp)

Desta vez, nenhuma das três era um erro, e mantivemos todas. Mas ninguém tinha avisado sobre as duas primeiras. Soubemos pela lista, e não por um visitante.

## Como fazer com a sua página

1. **Exporte o design em PNG.** Do Figma ou de outra ferramenta, a página inteira, na largura que você quer conferir, por exemplo 390 ou 1440.
2. **Dê ao agente a imagem e o endereço da página.** Um endereço local como `http://localhost:3000` também serve.
3. **Peça diferenças, não opinião.** Há um pedido pronto logo abaixo.
4. **Passe pela lista você mesmo.** Algumas diferenças são erros, outras são decisões. Diga ao agente qual é qual.
5. **Peça para corrigir os erros e comparar de novo.** Comece pelo topo: um bloco que falta desloca tudo o que vem depois.

O pedido para o passo 3:

> Compare design.png com http://localhost:3000 na largura de 1440 px. Liste o que difere, com valores. Não corrija nada ainda.

## O que uma imagem não mostra

Uma imagem mostra uma largura e um estado. Ela não diz nada sobre hover, menus abertos, mensagens de erro ou outros tamanhos de tela. Confira isso à parte: peça ao agente para abrir cada estado e tirar uma imagem.

Tamanhos e cores também são medidos pelos pixels da imagem. Se o original é uma página no ar, compare as duas páginas diretamente. Aí o agente lê a fonte, o tamanho e a cor exatos das duas.

## FAQ

### Um agente de IA consegue comparar um site com um design do Figma?

Sim. Exporte o design do Figma em PNG e dê a um agente com uma ferramenta que compara imagens com páginas, como o Mokt. O agente devolve uma lista dos lugares que diferem, com tamanhos, posições e cores.

### A página precisa ser idêntica ao design?

Não. A lista de diferenças serve para tomar decisões. O texto real é mais longo do que no design, e algumas mudanças são de propósito. O importante é saber que elas existem.

### Dá para conferir uma página que ainda não foi publicada?

Sim. O Mokt roda no seu computador, então abre endereços locais como localhost.

### Por que não olhar só duas capturas de tela?

Para um bloco pequeno, muitas vezes basta. Em uma página longa, pequenos deslocamentos e cores parecidas passam despercebidos, para pessoas e para modelos de IA.

## Fonte

A conferência foi feita em mokt.dev/benchmark em 2 de janeiro de 2027, com o Mokt MCP 1.1.5, na largura de 390 px. O Mokt é uma ferramenta nossa.
