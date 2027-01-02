# Como mudar o design de um site pronto sem redesenhar tudo no Figma

2027-01-02 · https://mokt.dev/pt/blog/mudar-o-design-de-um-site-sem-figma/

Se a página já existe, você não precisa redesenhá-la para mudar alguma coisa. Abra a página no navegador, mostre o elemento ao seu agente de IA e peça a mudança. O agente testa na própria página e mostra uma imagem. Quando você gostar, ele mesmo leva a mudança para o código.

## Por que redesenhar uma página que já existe

O caminho comum para mudar um card em um site no ar é longo. Você recria o card em uma ferramenta de design ou procura um arquivo antigo que já não bate com o site. Faz a mudança ali. Depois alguém passa tudo de volta para o código à mão e confere se nada se perdeu.

O navegador já tem tudo de que o card é feito: a fonte real, o texto real, a largura real no celular. Para uma mudança pequena, é mais fácil partir da própria página do que de uma cópia dela.

## Um exemplo real deste site

Nossa [página de benchmark](https://mokt.dev/benchmark/) tem uma tabela com tempos. No celular, era difícil de ler: "4 min 38 s (2 min 45 s to 8 min 14 s)" quebrava em até seis linhas, uma fileira após a outra.

Em um layout desenhado, isso passa despercebido, porque a gente desenha uma linha só, bem arrumada. Na página real, com números reais e largura de celular, dá para ver na hora.

O pedido ao agente pode ser curto assim:

> Abra mokt.dev/benchmark na largura de celular. Os tempos da tabela quebram em muitas linhas. Coloque o intervalo em uma linha própria, abaixo do tempo, menor e mais claro. Me mostre antes e depois.

O agente abriu a página com o Mokt, testou a mudança e tirou as duas imagens:

![A mesma tabela no celular antes e depois da mudança](/img/table-before-after.webp)

A tabela ficou 2,5 vezes mais curta: 683 px em vez de 1675 px. Até aqui, nada tinha mudado no site: era só um teste no navegador do agente. Depois a mesma mudança foi para o código, e hoje a tabela no site é como a da imagem da direita.

## Como fazer no seu site

1. **Conecte o Mokt ao seu agente.** Funciona com Claude Code, Codex, Cursor e outros. A instalação está na [página principal](https://mokt.dev/).
2. **Mostre o elemento.** Na [extensão para Chrome](https://mokt.dev/extension/), clique em **Enviar à IA** (Share with AI), escolha o elemento e cole o resultado no chat do agente. Ou diga com palavras qual é a página e o elemento.
3. **Peça a mudança.** Fale do que incomoda, como falaria com um colega: "está difícil de ler no celular", "faça uma versão escura", "o botão some".
4. **Olhe e ajuste.** Peça antes e depois, e também na largura de celular. Mudar de ideia aqui não custa nada.
5. **Leve para o código.** Peça ao agente a mesma mudança no seu projeto e uma comparação com a versão de que você gostou.

## O que é preciso para o último passo

Uma mudança no navegador dura até a página recarregar. Para ela ficar, o agente precisa do código-fonte do site. Se o projeto está no seu computador, o agente faz isso na hora. Se não está, entregue as imagens de antes e depois e os novos estilos a quem tem acesso.

## Como um product designer pode ir direto ao código em equipe

Muitos designers perguntam como organizar isso em equipe: fazer design com IA direto no código, sem o Figma ou junto com ele. Escrever o código costuma ser a parte fácil. Difícil é não pegar os desenvolvedores de surpresa. Uma ordem que funciona para todos:

1. **Comece por mudanças em páginas que já existem.** Espaçamentos, estados, um card que quebra no celular. São pequenas e fáceis de conferir.
2. **Combine o visual na página real.** O designer testa a mudança ali e mostra antes e depois.
3. **Entregue algo que um desenvolvedor possa revisar.** Imagens com os estilos exatos ou um pull request como qualquer outro.
4. **Use os componentes que a equipe já tem.** Peça ao agente para [encontrar o mesmo componente no seu código](https://mokt.dev/blog/find-the-same-component-in-your-code/) (artigo em inglês) antes de escrever um novo.
5. **Deixe a decisão com os desenvolvedores.** O que entra no produto é decisão deles.

O Figma continua para aquilo que ele faz bem. Uma coisa não exclui a outra.

## Quando a ferramenta de design ainda é melhor

- Você está começando algo novo e a página ainda não existe.
- Você quer colocar dez direções diferentes lado a lado.
- Sua equipe discute e aprova o design ali.

Se a página já funciona, comece por ela.

## FAQ

### Dá para mudar o design de um site sem o Figma?

Sim, se a página já existe. Um agente de IA com uma ferramenta de navegador, como o Mokt, testa a mudança na página real e mostra antes e depois. Para a mudança ficar, o agente precisa de acesso ao código do site.

### Um product designer pode pular o Figma e fazer design no código com IA?

Para mudanças em páginas que já existem, sim. O designer testa na página real com o agente e entrega aos desenvolvedores um pull request ou as imagens com os estilos exatos. Para telas novas e para comparar muitas direções, uma ferramenta de design ainda ajuda.

### Preciso saber CSS?

Não. Você diz o que incomoda e olha o resultado. Os estilos são escritos pelo agente.

### Os visitantes veem as mudanças enquanto eu testo?

Não. O teste acontece só no navegador do seu computador. Os visitantes veem a mudança depois que ela entra no código e o site é publicado.

### Posso testar uma mudança em um site que não é meu?

No seu navegador, sim, por exemplo para estudar como uma página é feita. Nada muda naquele site. Não publique o design de outra pessoa como se fosse seu.

## Fonte

O exemplo foi feito em mokt.dev/benchmark em 2 de janeiro de 2027, com o Mokt MCP 1.1.5, na largura de 390 px. O Mokt é uma ferramenta nossa.
