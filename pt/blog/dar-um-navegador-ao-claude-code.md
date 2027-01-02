# Como dar um navegador ao Claude Code (e ao Codex, Gemini CLI e Antigravity)

2027-01-02 · https://mokt.dev/pt/blog/dar-um-navegador-ao-claude-code/

Há dois caminhos, e cada um serve para uma coisa. Com a extensão Claude in Chrome, da Anthropic, o Claude Code se conecta ao seu Chrome: é bom para testar um aplicativo web, preencher formulários e ler o console. Para trabalhar com design, como copiar uma página com o CSS real, tirar um bloco como arquivo ou conferir se o resultado bate com o original, adicione o Mokt. Ele também funciona no Codex, no Gemini CLI e no Antigravity e roda no seu computador, sem conta e sem nuvem.

## Qual deles você precisa

| Você quer | Use |
|---|---|
| Clicar pelo seu aplicativo, preencher formulários, ler erros do console | Claude in Chrome: comece com `claude --chrome` ([documentação](https://code.claude.com/docs/en/chrome), em inglês) |
| Salvar uma página ou um bloco com CSS, fontes e imagens reais | Mokt |
| Ver o que ainda difere entre a sua página e o design | Mokt |
| Achar o componente que já existe no seu código | Mokt |
| Usar a mesma ferramenta no Codex, no Gemini CLI ou no Antigravity | Mokt |

Dá para ter os dois. O resto desta página é sobre o Mokt.

## Instale com um único pedido

Cole isto no Claude Code:

```
Install the Mokt plugin from its GitHub repository disabro/mokt: run `claude plugin marketplace add disabro/mokt` and `claude plugin install mokt@mokt`. Then tell me in one sentence what Mokt lets me do, and to restart Claude Code and say “Set up Mokt”: it checks everything and shows me a first result.
```

Reinicie o Claude Code e escreva "Set up Mokt". Ele confere se o Node.js 22 ou mais novo e o Google Chrome estão instalados e tira a primeira imagem. O mesmo plugin funciona no Codex, no Gemini CLI e no Antigravity; os pedidos de instalação estão em [mokt.dev](https://mokt.dev/#install).

## O que o Claude Code faz com o Mokt

- **Ver uma página.** `shot` tira uma imagem da página inteira, de um bloco ou da janela, em qualquer largura: 375 px para celular, 1440 px para desktop.
- **Entender uma página gastando pouco.** `outline` devolve um mapa da página em 1 a 3 mil tokens: estrutura, itens repetidos, o que abre o quê. O agente lê isso em vez de megabytes de HTML.
- **Clicar, passar o mouse e digitar.** `act` executa os passos e diz o que mudou: um menu que abriu, um texto que trocou, um novo endereço.
- **Achar estados escondidos.** `probe` passa o mouse por tudo que reage e lista dicas, pop-ups e botões escondidos.
- **Copiar uma página ou um bloco.** `page` salva a página inteira em um arquivo HTML; `extract` devolve um bloco só com o CSS que ele usa.
- **Conferir o próprio trabalho.** `compare` mede a página no ar e a sua versão local e lista as diferenças.

## O que pedir

- "Tire imagens do meu site em 375 e 1440 px."
- "Abra o menu desta página e me mostre o que tem dentro."
- "O que muda neste card quando passo o mouse?"
- "Copie esta seção de preços para o meu projeto."
- "Minha versão local bate com a página no ar?"

## É seguro

Por padrão, o Mokt trabalha em uma janela separada do Chrome, com perfil próprio, e não toca nas suas abas nem nas suas contas. Se você quer que o agente trabalhe onde você já entrou, instale a [extensão Mokt](https://mokt.dev/extension/) e conecte com uma chave; até lá, o seu Chrome fica fora do alcance. O Mokt não tem servidor e não envia nada para lugar nenhum; os resultados ficam em `~/Downloads/mokt`. Ele não pede senhas e não passa por conteúdo pago nem por proteção contra robôs.

## FAQ

### O Claude Code consegue navegar na web?

Sim. Ele pode ler uma página como texto e, com a extensão Claude in Chrome, clicar e digitar no seu Chrome. O Mokt acrescenta a parte de design: cópias com o CSS real, blocos como arquivos e comparação com o original.

### O Claude Code pode trabalhar em um site onde eu já entrei?

Sim, de duas formas. O Claude in Chrome usa os logins do seu navegador, e o Mokt também, depois que você conecta a extensão Mokt. Sem a extensão, o Mokt usa um Chrome próprio, sem login.

### Como peço ao Claude Code uma captura de tela de um site?

Instale o plugin Mokt e peça: "tire uma imagem de <endereço> em 1440 px". O Mokt abre a página na própria janela do Chrome e devolve um PNG.

### O Mokt precisa do Chrome?

Sim. Ele usa o Google Chrome do seu computador e precisa do Node.js 22 ou mais novo. Funciona no macOS, no Windows e no Linux.

### Funciona também no Codex e no Gemini CLI?

Sim. O mesmo plugin se instala no Claude Code, no Codex, no Gemini CLI e no Antigravity; cada um tem sua linha de instalação em mokt.dev.

## Fonte

Os nomes e o funcionamento das ferramentas vêm da [documentação do Mokt](https://mokt.dev/docs/) (em inglês). O Claude in Chrome está descrito a partir da [documentação do Claude Code](https://code.claude.com/docs/en/chrome), lida em 21 de dezembro de 2026. O Mokt é uma ferramenta nossa.
