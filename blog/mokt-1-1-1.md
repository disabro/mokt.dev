# "Mokt 1.1.1: see what's still wrong"

2026-12-17 · https://mokt.dev/blog/mokt-1-1-1/

Mokt 1.1.1 is out. Your agent says the page is done; Mokt now shows what is still wrong. It's a free update for everyone on 1.1.

## What's new

- **See what is still wrong.** Ask "compare my build with the design and show me what is still wrong". Mokt names the worst places first, up to five, in plain words: the Buy button is missing, the title font is 22 px and should be 28 px, two cards are swapped. They are numbered on a screenshot of your build, so you and the agent talk about "#2", not about selectors. You don't have to list elements: Mokt works out which one is which, and tells you what it could not compare instead of calling the page done.
- **Check a move from stand to code.** You built a block on a stand and moved it into your project, and something shifted. Ask "check the move": Mokt lists the places to look, each with a measurement — the block is 90 px past the screen edge, the text wraps into five lines instead of four, the prize picture is a different one, the side ornament is gone — and, where both sides are on screen, saves the stand and your component side by side. It points; your agent decides what to fix.
- **Keep what you meant.** Say "#3 is on purpose" and the agent leaves it alone for that page and screen width, in this session and the next ones, until the value itself changes. Fixed places disappear from the list; new ones get the next number.
- **Your own components, in more detail.** When Mokt finds the component you already have, it now also names the colour tokens and the variants it supports, so the agent writes `--brand-blue` and `variant="ghost"`, not a hex code and a new variant.
- **Polish without rebuilds, when it matters.** When small design edits keep needing a rebuild, Mokt suggests taking the block out as one HTML file, polishing it, and bringing every change back in one go.
- **Lighter blocks for your agent.** Ask for a lighter view of a block on a heavy marketing page and your agent reads far fewer tokens, up to two-thirds fewer on the heaviest pages we tried: icons, embedded images and long links come as short references, while the saved files stay complete.
- **Smaller improvements** to reliability and setup, and the Chrome extension speaks 15 languages.

## How to update

**Claude Code** — two commands, then restart Claude Code:

```bash
claude plugin marketplace update mokt
claude plugin update mokt@mokt
```

**Any other MCP client with `npx -y mokt-mcp`** — restart the client. npx can keep an older copy around; to always get the newest version, use `mokt-mcp@latest` in the config.

**Codex, Gemini CLI, Antigravity and setups from the repository** — update the plugin from [github.com/disabro/mokt](https://github.com/disabro/mokt) or download the 1.1.1 archive from [Releases](https://github.com/disabro/mokt/releases/latest), then restart.

**Chrome extension** — updates on its own from the [Chrome Web Store](https://chromewebstore.google.com/detail/gdhdbaakknflhmckgbmiibojmapndmgh).
