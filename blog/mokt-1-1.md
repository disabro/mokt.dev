# "Mokt 1.1: find the same component in your code"

2026-12-14 · https://mokt.dev/blog/mokt-1-1/

Mokt 1.1 is out. Your agent can now take an element on a page and find the same component in your own project, so it reuses what you have instead of writing a near-copy from a screenshot. It's a free update for everyone on 1.0.x.

## What's new

- **Find it in your code.** Ask "find the same component in my project" or "do we already have something like this?". Mokt searches your project and returns a short list of files with what matches and what differs. When nothing is close, it says so, and writing a new component is the right call.
- **Smaller improvements** to reliability, setup and speed across the tools.

## How well it works

We picked 26 components on the live documentation sites of three open-source design systems and searched their source code. The right file was in the top three for 26 of 26 and first for 18 of 26, in about half a second per search. The full write-up: [How to make an AI agent reuse your existing component](https://mokt.dev/blog/find-the-same-component-in-your-code/).

## How to update

**Claude Code** — two commands, then restart Claude Code:

```bash
claude plugin marketplace update mokt
claude plugin update mokt@mokt
```

**Any other MCP client with `npx -y mokt-mcp`** — restart the client. npx can keep an older copy around; to always get the newest version, use `mokt-mcp@latest` in the config.

**Codex and setups from the repository** — pull [github.com/disabro/mokt](https://github.com/disabro/mokt) again or download the 1.1 archive from [Releases](https://github.com/disabro/mokt/releases/latest), copy the skill again and restart.
