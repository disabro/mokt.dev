# Mokt 1.0.3: faster page copies, and getting ready for what's next

2026-12-13 · https://mokt.dev/blog/mokt-1-0-3/

Mokt 1.0.3 is out. Copying a page is faster, and your agent gets a clearer picture of the page it is working on. It's a free update for everyone on 1.0.x, and the version the upcoming Mokt Chrome extension is built to work with, so now is a good time to update.

## What's new

- **Faster copies.** Copying a page by its address no longer waits several minutes after the copy is ready.
- **See what's in the way.** Your agent now knows what is open on top of the page and which buttons are covered or cut off, so it scrolls or closes the right thing first instead of guessing.
- **Find more menus.** Mokt picks up more menus that open on hover, so your agent can show you what's inside them.
- **Match the motion.** When a panel slides into view, your agent can reuse the original timing and easing instead of inventing its own.
- **Review the copy.** Comparing a copy with the original gives a similarity score and lists the biggest differences first: a missing section comes before a slightly different color. Ask for a screenshot with the differing pixels marked in red.
- **More room for your task.** Mokt takes up less of your agent's context on every request.

## How much faster

With Sonnet 5.5 across 11 sites, the median page copy with Mokt was 4.2× faster and used 76% fewer tokens than without it (runs without Mokt are from December 10). All 33 copies were complete.

## How to update

**Claude Code** — two commands, then restart Claude Code:

```bash
claude plugin marketplace update mokt
claude plugin update mokt@mokt
```

**Any other MCP client with `npx -y mokt-mcp`** — restart the client. npx can keep an older copy around; to always get the newest version, use `mokt-mcp@latest` in the config.

**Codex and setups from the repository** — pull [github.com/disabro/mokt](https://github.com/disabro/mokt) again or download the 1.0.3 archive from [Releases](https://github.com/disabro/mokt/releases/latest), copy the skill again and restart.

## What's next

Two more ways to use Mokt are on the way:

- **The Mokt Chrome extension** — work with your agent in the Chrome you already use, signed in, with your tabs.
- **The Mokt Figma plugin** — hand your agent a Figma layout as text it can build from.

Both are coming soon. Update to 1.0.3 now and you'll be ready when they arrive. To hear first, follow [the blog feed](https://mokt.dev/blog/rss.xml) or watch [the repository](https://github.com/disabro/mokt).
