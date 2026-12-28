# Mokt — See it. Mokt it.

> Like a card, a menu or a button on some site? Point at it. Your AI agent takes just that piece, with its styles, fonts, hovers and open states, and brings it into your project.

Mokt is a design tool for people who build interfaces with AI agents. Agents can already click and take screenshots; Mokt adds what a designer checks. It is a local plugin for Claude Code, Codex, Gemini CLI and Antigravity: an MCP server and a skill. It runs on your computer in its own Chrome window with a separate profile, away from your logins, cookies and tabs (sign in there once if a site needs it; to let the agent work in your own signed-in Chrome, add the [Chrome extension](https://chromewebstore.google.com/detail/gdhdbaakknflhmckgbmiibojmapndmgh)). No server, no account, no telemetry. Free for you and your team. Needs Node.js 22 or newer and Google Chrome (macOS, Windows, Linux).

In our test five of six Claude models copied a pricing card 3 to 9 times faster with Mokt, and exactly every time (see the [benchmark](https://mokt.dev/benchmark/)).

How it works:

1. Pick the element with Share with AI in the Chrome extension.
2. Paste it into your agent and say what you want.
3. It takes the piece with its states and uses your own components where you have them.

## What your agent can do

- **Take just the piece you like.** Click Share with AI in the Chrome extension, pick the element and paste it into your agent. It goes straight to that element, takes it with its styles, fonts, images and open states, and brings it into your project. Example ask: "Copy the pricing card from our old site into the new landing page."
- **See what is still wrong.** Your agent says the page is done. Mokt compares the build with your design or the original and names what still differs, numbered on a screenshot: a missing button, the wrong font, a block out of order. Moved a block from a stand into your code? Mokt shows what shifted, stand and component side by side. Mark a difference as intended and the agent leaves it alone next time. No selectors to write. Example ask: "Compare my build with the design and show me what is still wrong."
- **Find it in your own code.** Point at an element on a page and Mokt finds the closest component in your project: the file, what matches and what differs, its colour tokens and variants, so the agent reuses it instead of writing a near-copy. In our test on three open-source design systems, the right component was in the top three for 26 of 26 elements. Example ask: "Find this component in my project and reuse it instead of writing a new one."
- **Polish without rebuilds.** Take a block out as one HTML file, polish spacing, colours and states with your agent, then your agent brings every change back into the project in one go. Example ask: "Take the pricing block out as a snippet so I can tweak it without rebuilding."
- **See the page as code, not screenshots.** Headings, buttons, fields and links, each with a number the agent can click, and the real CSS behind them. Example ask: "How is the checkout page on our site built?"
- **Go beyond the screenshot.** Buttons, menus, pop-ups, hovers and tooltips: the agent works through each one, so the copy behaves like the original. Example ask: "Copy the signup form with all its states."

## Numbers

Ten models saved one pricing card from GitHub as an HTML file, with and without Mokt, three runs each (Mokt 1.1.3, December 2026). Exact means all 10 checks against the live page passed:

| Model | Time without Mokt | Time with Mokt | Exact copies without | Exact copies with |
|---|---|---|---|---|
| Haiku 5.5 | 6 min 02 s | 38 s | 0 of 3 | 3 of 3 |
| Sonnet 5.5 | 1 min 14 s | 2 min 19 s | 0 of 3 | 1 of 3 |
| Sonnet 5.6 | 3 min 44 s | 54 s | 2 of 3 | 3 of 3 |
| Opus 5.5 | 3 min 02 s | 36 s | 0 of 3 | 3 of 3 |
| Opus 5.6 | 3 min 40 s | 1 min 01 s | 3 of 3 | 3 of 3 |
| Fable 5.2 | 5 min 25 s | 33 s | 3 of 3 | 3 of 3 |
| GPT-6 Luna | 29 s | 28 s | 0 of 3 | 0 of 3 |
| GPT-6.1 Terra | 43 s | 28 s | 0 of 3 | 3 of 3 |
| GPT-6.2 Sol | 37 s | 2 min 02 s | 0 of 3 | 3 of 3 |
| GPT-6.3 Astra | 1 min 54 s | 1 min 26 s | 0 of 3 | 1 of 3 |

Mokt did not always help: Sonnet 5.5 was slower with it and exact in 1 of 3 runs, and GPT-6 Luna in 0 of 3. GPT-6.2 Sol declined to make an exact copy in two runs without Mokt. With Mokt connected, Sol and Astra did not call it in two of their three runs each. Those runs are counted too. Full results, including where Mokt does not help: https://mokt.dev/benchmark.md

## Why I made Mokt

If you're designing for a website, why go through another app first?

The website is already there, in the browser, with real fonts, real states and real content. So I work on it right there. I take the component I want to change, improve it with my agent, compare it with the original, and put it back on the same site.

No separate editor, no redrawing what already exists. That's what Mokt is for.

## Install

Claude Code:

```
claude plugin marketplace add disabro/mokt
claude plugin install mokt@mokt
```

Codex:

```
codex plugin marketplace add disabro/mokt
codex plugin add mokt@mokt
```

Antigravity: `agy plugin install https://github.com/disabro/mokt`. Gemini CLI: `gemini extensions install https://github.com/disabro/mokt --consent`.

Any MCP client: `npx -y mokt-mcp` (stdio).

Then start a new session and say "Set up Mokt": the skill checks Node and Chrome and shows a first result. Step-by-step guide: https://github.com/disabro/mokt#readme

Available now: the [Chrome extension](https://chromewebstore.google.com/detail/gdhdbaakknflhmckgbmiibojmapndmgh) (save any block as PNG or HTML, or let the agent work in your own signed-in Chrome). [Figma to HTML](https://mokt.dev/figma-to-html/) (frames to text and assets an agent can build from, without Dev Mode or Figma MCP), inside the free Figma plugin Recolor Anything.

## Licence

Mokt is source-available, not open source: the code is public on GitHub, and it is free for you and your team, including client work. Building Mokt into a product or service for others needs a commercial licence: https://mokt.dev/terms/

## More for agents

- [Mokt for AI agents](https://mokt.dev/ai.md): which tool to use for which request
- [Docs](https://mokt.dev/docs.md)
- [Benchmark](https://mokt.dev/benchmark.md)
- [llms.txt](https://mokt.dev/llms.txt) · [llms-full.txt](https://mokt.dev/llms-full.txt)
- [Blog](https://mokt.dev/blog/index.md)
- [Support](https://mokt.dev/support/)
