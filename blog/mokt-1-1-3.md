# Mokt 1.1.3: ready for Opus 5.6 and Sonnet 5.6

2026-12-22 · https://mokt.dev/blog/mokt-1-1-3/

Opus 5.6 and Sonnet 5.6 check their own work much more than earlier models. We watched how they do it and moved the slow parts into Mokt.

## Added

- A page can be saved with working menus and tabs. Search, forms and chart tooltips don't work in the copy.
- A page can be compared with a picture of the design. Mokt lists differences in size, position, color, font size and letter spacing.
- A whole page can be compared with the original in one request.

## Changed

- A single element is saved with the same width, grid and background as on the site.
- The connection to your Chrome stays on when you close a session.

## Fixed

- A frozen page no longer blocks the other requests.
- Screenshots of very tall pages are no longer cut off.
- Elements from dark sites no longer turn light.

## How to update

**Claude Code** — two commands, then restart Claude Code:

```bash
claude plugin marketplace update mokt
claude plugin update mokt@mokt
```

**Any other MCP client with `npx -y mokt-mcp`** — restart the client. npx can keep an older copy around; to always get the newest version, use `mokt-mcp@latest` in the config.

**Codex, Gemini CLI, Antigravity and setups from the repository** — update the plugin from [github.com/disabro/mokt](https://github.com/disabro/mokt) or download the 1.1.3 archive from [Releases](https://github.com/disabro/mokt/releases/latest), then restart.
