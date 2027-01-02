# Como mostrar ao agente de IA o elemento exato da página em vez de descrevê-lo

2027-01-02 · https://mokt.dev/pt/blog/mostrar-o-elemento-certo-ao-agente-de-ia/

Clique no elemento no navegador e cole no chat uma referência a ele. O agente recebe o endereço da página e o lugar exato do elemento, e você só escreve o que quer mudar. Na extensão Mokt para Chrome, isso é o botão **Enviar à IA** (Share with AI).

## Por que é difícil descrever um elemento

Veja a seção de instalação do [nosso próprio site](https://mokt.dev/#start). Ela tem dois comandos, e cada um tem um botão "Copy". No código da página há seis botões assim, porque cada agente tem sua própria aba com comandos.

Agora tente pedir uma mudança em um deles: "o botão Copy, o segundo, não, na aba do Claude, embaixo do texto". Você sabe exatamente qual é. O agente precisa adivinhar.

Uma captura de tela ajuda só em parte. Ela mostra a aparência do botão, mas não onde ele está na página.

## Como fica na prática

Aqui o segundo botão está selecionado no navegador:

![O segundo botão Copy selecionado na página](/img/share-with-ai-pick.webp)

E isto é o que vai para a área de transferência:

```
Mokt pointer · https://mokt.dev/ · "Mokt — See it. Mokt it." · tab 1161392449
1. button "Copy" · 67×36 · div.end-pane:nth-of-type(2) > details.end-more > div.cmd:nth-of-type(2) > button.btn.cp
```

A primeira linha é a página. A segunda é o elemento: o que é, o que está escrito nele, o tamanho e o lugar exato. Nada mais é copiado, nem o código da página, nem uma captura de tela.

Depois disso, você escreve o pedido com suas palavras:

> Faça este botão mostrar um sinal de confirmação por dois segundos depois do clique.

## Como fazer

1. **Instale a [extensão Mokt para Chrome](https://mokt.dev/extension/)** e conecte ao seu agente. A própria extensão mostra os passos.
2. **Abra a página**, do seu site ou de um endereço local.
3. **Clique em "Enviar à IA" e depois no elemento.** Se a moldura parar na camada errada, use as setas para subir ou descer um nível.
4. **Precisa de vários elementos?** Segure Shift e clique em cada um. Eles recebem números, e você pode escrever "deixe o 1 como o 2".
5. **Cole no chat e acrescente o que você quer.**

Se o projeto roda em modo de desenvolvimento, a referência também pode trazer o nome do componente e o arquivo dele. Aí o agente vai direto ao lugar certo no código.

## Quando palavras bastam

Se a página tem um título grande e você quer que ele fique menor, é só dizer. Apontar ajuda quando há vários elementos parecidos, quando a coisa não tem nome ou quando você precisaria de uma frase inteira para explicar onde ela está.

Em páginas com muitas fileiras de cards iguais, como uma grade de vídeos, a referência pode servir para vários cards ao mesmo tempo. Nesse caso, acrescente o título do card com palavras.

## FAQ

### Como digo ao Claude Code de qual elemento estou falando?

Selecione o elemento no navegador com uma ferramenta que copia uma referência, como o "Enviar à IA" da extensão Mokt, e cole no chat. Ela traz o endereço da página e o lugar exato do elemento.

### Uma captura de tela não basta?

A captura mostra a aparência do elemento. Ela não diz onde ele está na página nem no código. A referência diz, e são só algumas linhas de texto.

### A extensão envia minha página para algum lugar?

Não. A referência vai para a sua área de transferência, e você decide onde colar.

### Funciona com o Codex e outros agentes?

Sim. A referência é texto simples, então dá para colar em qualquer chat. Para abrir a página e olhar o elemento, o agente precisa do Mokt conectado.

## Fonte

O exemplo foi feito em mokt.dev em 2 de janeiro de 2027, com a extensão Mokt para Chrome. O Mokt é uma ferramenta nossa.
