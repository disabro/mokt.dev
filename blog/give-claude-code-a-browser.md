# How to give Claude Code a browser (and Codex, Gemini CLI, Antigravity)

2026-12-11 · https://mokt.dev/blog/give-claude-code-a-browser/

Install a browser MCP server as a plugin. With Mokt, one prompt installs it, and Claude Code can then open any page in its own Chrome window, take screenshots at any width, click and hover, and save a page with its real CSS, fonts and images. It runs on your computer: no account, no cloud service.

Out of the box Claude Code reads the web only as text: it can fetch a URL, but it does not see the layout, the styles, what happens on hover or what a menu looks like when it opens. For anything visual, it needs a real browser it can drive.

## Install it in one prompt

Paste this into Claude Code:

```
Install the Mokt plugin from its GitHub repository disabro/mokt: run `claude plugin marketplace add disabro/mokt` and `claude plugin install mokt@mokt`. Then tell me in one sentence what Mokt lets me do, and to restart Claude Code and say “Set up Mokt”: it checks everything and shows me a first result.
```

Restart Claude Code and say "Set up Mokt". It checks that Node.js 22+ and Google Chrome are installed and takes a first screenshot. The same plugin works in Codex, Gemini CLI and Antigravity: the install prompts for each are on [mokt.dev](https://mokt.dev/#install).

## What Claude Code can do with a browser

- **See a page.** `shot` takes a PNG of the whole page, one block or the window, at any width: 375 px for mobile, 1440 px for desktop.
- **Understand a page cheaply.** `outline` returns a map of the page in 1–3k tokens: structure, repeated items, what opens what. The agent reads that instead of megabytes of HTML.
- **Click, hover and type.** `act` performs steps and returns what changed: a menu that opened, a label that switched, a new URL.
- **Find hidden states.** `probe` hovers everything that reacts to the mouse and reports tooltips, popups and hidden buttons.
- **Copy a page or a block.** `page` saves the whole page as one HTML file; `extract` returns one block with only the CSS it uses.
- **Check its own work.** `compare` measures the live page and your local build and lists the differences.

## Things to ask it

- "Take screenshots of my site at 375 and 1440 px."
- "Open the menu on this page and show me what is inside."
- "What changes on hover on this card?"
- "Copy this pricing section into my project."
- "Does my local build match the live page?"

## Is it safe

The browser runs on your computer, in a separate Chrome window with its own profile, so your own tabs and sign-ins are not touched. Mokt has no server and sends nothing anywhere; results are saved to `~/Downloads/mokt`. If a page needs a sign-in, you sign in yourself in that window. Mokt does not ask for passwords and does not get past paywalls or bot protection.

## FAQ

### Can Claude Code browse the web?

On its own Claude Code can fetch a page as text. To see the layout, take screenshots, click and hover, it needs a browser tool such as the Mokt plugin, which drives a real Chrome on your computer.

### How do I let Claude Code take a screenshot of a website?

Install the Mokt plugin and ask "take a screenshot of <URL> at 1440 px". Mokt opens the page in its own Chrome window and returns a PNG of the page, a block or the window.

### Does Claude Code need Chrome?

For visual work, yes. Mokt uses Google Chrome on your computer and needs Node.js 22 or newer. It works on macOS, Windows and Linux.

### Does it work in Codex and Gemini CLI too?

Yes. The same plugin installs in Claude Code, Codex, Gemini CLI and Antigravity; each has a one-line install on mokt.dev.

## Source

Tool names and behaviour are from the Mokt documentation ([mokt.dev/docs](https://mokt.dev/docs/)), Mokt 1.0.0, December 2026.
