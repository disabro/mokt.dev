# Mokt — See it. Mokt it.

> Like a card, a menu or a button on some site? Point at it. Your AI agent takes just that piece, with its styles, fonts, hovers and open states, and brings it into your project.

Mokt is a design tool for people who build interfaces with AI agents. Agents can already click and take screenshots; Mokt adds what a designer checks. It is a local plugin for Claude Code, Codex, Gemini CLI and Antigravity: an MCP server and a skill. It runs on your computer in its own Chrome window with a separate profile, away from your logins, cookies and tabs (sign in there once if a site needs it; to let the agent work in your own signed-in Chrome, add the [Chrome extension](https://chromewebstore.google.com/detail/gdhdbaakknflhmckgbmiibojmapndmgh)). No server, no account, no telemetry. Free for you and your team. Needs Node.js 22 or newer and Google Chrome (macOS, Windows, Linux).

With Mokt, an agent copies a page 3.6× faster with 57% fewer tokens than without it (median of 11 sites, see the [benchmark](https://mokt.dev/benchmark/)).

How it works:

1. Pick the element with Share with AI in the Chrome extension.
2. Paste it into your agent and say what you want.
3. It takes the piece with its states and uses your own components where you have them.

## What your agent can do

- **Take just the piece you like.** Page savers keep the whole page in one file: great for an archive, too much when you need one card. The agent takes the element you point at with its styles, fonts, images and open states, and brings it into your project. Example ask: "Copy the pricing card from our old site into the new landing page."
- **See what is still wrong.** Your agent says the page is done. Mokt compares the build with your design or the original and names what still differs, numbered on a screenshot: a missing button, the wrong font, a block out of order. Moved a block from a stand into your code? Mokt shows what shifted, stand and component side by side. Mark a difference as intended and the agent leaves it alone next time. No selectors to write. Example ask: "Compare my build with the design and show me what is still wrong."
- **Find it in your own code.** Point at an element on a page and Mokt finds the closest component in your project: the file, what matches and what differs, its colour tokens and variants, so the agent reuses it instead of writing a near-copy. In our test on three open-source design systems, the right component was in the top three for 26 of 26 elements. Example ask: "Find this component in my project and reuse it instead of writing a new one."
- **Polish without rebuilds.** Take a block out as one HTML file, polish spacing, colours and states with your agent, then your agent brings every change back into the project in one go. Example ask: "Take the pricing block out as a snippet so I can tweak it without rebuilding."
- **See the page as code, not screenshots.** Headings, buttons, fields and links, each with a number the agent can click, and the real CSS behind them. Example ask: "How is the checkout page on our site built?"
- **Go beyond the screenshot.** Buttons, menus, pop-ups, hovers and tooltips: the agent works through each one, so the copy behaves like the original. Example ask: "Copy the signup form with all its states."

## Numbers

Claude Code copied 11 different sites with and without Mokt, three runs each (Sonnet 5.5, December 2026):

| | Without Mokt | With Mokt |
| --- | --- | --- |
| Time to copy the whole page | 183 s | 63 s (3.6× faster) |
| Tokens used | 641k | 275k (57% fewer) |
| Cost in Claude Code | $0.29 | $0.13 (60% cheaper) |
| Complete copies | 16 / 33 | 30 / 33 |

Biggest gains on landing pages and shops, none on simple documentation pages. Full results, including where Mokt does not help: https://mokt.dev/benchmark.md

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

Available now: the [Chrome extension](https://chromewebstore.google.com/detail/gdhdbaakknflhmckgbmiibojmapndmgh) (save any block as PNG or HTML, or let the agent work in your own signed-in Chrome). Coming soon: a Figma plugin (frames to text and assets an agent can build from, without Dev Mode or Figma MCP).

## Licence

Mokt is source-available, not open source: the code is public on GitHub, and it is free for you and your team, including client work. Building Mokt into a product or service for others needs a commercial licence: https://mokt.dev/terms/

## More for agents

- [Mokt for AI agents](https://mokt.dev/ai.md): which tool to use for which request
- [Docs](https://mokt.dev/docs.md)
- [Benchmark](https://mokt.dev/benchmark.md)
- [llms.txt](https://mokt.dev/llms.txt) · [llms-full.txt](https://mokt.dev/llms-full.txt)
- [Blog](https://mokt.dev/blog/index.md)
- [Support](https://mokt.dev/support/)
