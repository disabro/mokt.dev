# "Mokt 1.1.2: faster pages, clearer answers"

2026-12-20 · https://mokt.dev/blog/mokt-1-1-2/

Mokt 1.1.2 is out. It is faster, and its answers are clearer. It's a free update for everyone on 1.1.

## What's new

- **Faster.** Saving a whole page takes about half the time: on ten popular sites, a median of 6.4 seconds instead of 11.2.
- **Clearer answers.** Mokt reports exactly what it measured and saw, and your agent makes the call.
- **Comparisons you can read at a glance.** A comparison shows what was checked and where your build differs. If your scripts read the 100-point score, switch them to the list of differences: `compare` no longer returns `score` and `level`.
- **Smaller improvements** to reliability.

## How to update

**Claude Code** — two commands, then restart Claude Code:

```bash
claude plugin marketplace update mokt
claude plugin update mokt@mokt
```

**Any other MCP client with `npx -y mokt-mcp`** — restart the client. npx can keep an older copy around; to always get the newest version, use `mokt-mcp@latest` in the config.

**Codex, Gemini CLI, Antigravity and setups from the repository** — update the plugin from [github.com/disabro/mokt](https://github.com/disabro/mokt) or download the 1.1.2 archive from [Releases](https://github.com/disabro/mokt/releases/latest), then restart.

**Chrome extension** — updates on its own from the [Chrome Web Store](https://chromewebstore.google.com/detail/gdhdbaakknflhmckgbmiibojmapndmgh).
