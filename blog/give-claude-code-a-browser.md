# How to give Claude Code a browser (and Codex, Gemini CLI, Antigravity)

2026-12-11 · https://mokt.dev/blog/give-claude-code-a-browser/

There are two ways, and they do different jobs. Claude Code can connect to your Chrome through Anthropic's own Claude in Chrome extension: good for testing a web app, filling in forms and reading the console. For design work, such as copying a page with its real CSS, taking a block out as a file or checking a build against the original, add Mokt. Mokt also works in Codex, Gemini CLI and Antigravity, and runs on your computer: no account, no cloud service.

## Which one do you need

| You want to | Use |
|---|---|
| Click through your app, fill in forms, read console errors | Claude in Chrome: start with `claude --chrome` ([docs](https://code.claude.com/docs/en/chrome)) |
| Save a page or one block with its real CSS, fonts and images | Mokt |
| See what still differs between your build and the design | Mokt |
| Find the component you already have in your code | Mokt |
| Use the same browser tool in Codex, Gemini CLI or Antigravity | Mokt |

You can have both. The rest of this page is about Mokt.

## Install it in one prompt

Paste this into Claude Code:

```
Install the Mokt plugin from its GitHub repository disabro/mokt: run `claude plugin marketplace add disabro/mokt` and `claude plugin install mokt@mokt`. Then tell me in one sentence what Mokt lets me do, and to restart Claude Code and say “Set up Mokt”: it checks everything and shows me a first result.
```

Restart Claude Code and say "Set up Mokt". It checks that Node.js 22+ and Google Chrome are installed and takes a first screenshot. The same plugin works in Codex, Gemini CLI and Antigravity: the install prompts for each are on [mokt.dev](https://mokt.dev/#install).

## What Claude Code can do with Mokt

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

By default Mokt works in a separate Chrome window with its own profile, so your own tabs and sign-ins are not touched. If you want the agent to work where you are already signed in, add the [Mokt extension](https://mokt.dev/extension/) and connect it with a key; until you do, your own Chrome stays out of reach. Mokt has no server and sends nothing anywhere; results are saved to `~/Downloads/mokt`. It does not ask for passwords and does not get past paywalls or bot protection.

## FAQ

### Can Claude Code browse the web?

Yes. It can fetch a page as text, and with the Claude in Chrome extension it can click and type in your Chrome. Mokt adds the design side: page copies with real CSS, blocks as files and a comparison with the original.

### Can Claude Code work on a site where I am signed in?

Yes, two ways: Claude in Chrome shares your browser's sign-ins, and so does Mokt once you connect the Mokt extension. Without the extension Mokt uses its own signed-out Chrome.

### How do I let Claude Code take a screenshot of a website?

Install the Mokt plugin and ask "take a screenshot of <URL> at 1440 px". Mokt opens the page in its own Chrome window and returns a PNG of the page, a block or the window.

### Does Mokt need Chrome?

Yes. Mokt uses Google Chrome on your computer and needs Node.js 22 or newer. It works on macOS, Windows and Linux.

### Does it work in Codex and Gemini CLI too?

Yes. The same plugin installs in Claude Code, Codex, Gemini CLI and Antigravity; each has a one-line install on mokt.dev.

## Source

Tool names and behaviour are from the Mokt documentation ([mokt.dev/docs](https://mokt.dev/docs/)), Mokt 1.1.2. Claude in Chrome is described from the [Claude Code documentation](https://code.claude.com/docs/en/chrome), read on 21 December 2026.
