# Does OpenAI Skydive read the DOM? What a live video of your screen can and can't tell an agent

2026-12-15 · https://mokt.dev/blog/does-skydive-read-the-dom/

No, as far as OpenAI documents it. Skydive, launched on 14 December 2026, gets a live video feed of your desktop and acts with the mouse and keyboard; its help page says it sees what is on your screen, and none of OpenAI's Skydive pages mention reading the DOM, HTML, CSS or the accessibility tree. For clicking through apps that is enough, and much faster than before. For design work it leaves one gap: two different CSS rules can produce exactly the same pixels, and no amount of watching tells them apart.

This post is based on OpenAI's Skydive announcement, its help article and the GPT-6.1 Terra system card (all read on 15 December 2026), and on a small test we ran in Chromium the same day. We did not run Skydive itself in the test.

## How does Skydive see the screen?

Earlier computer use worked in turns: take a screenshot, send it, pick an action, take a new screenshot to see what happened. Skydive instead sends a live video feed of the entire desktop, so the model sees the screen continuously, including while its own actions are running. Your voice goes into the model as a stream of audio tokens. OpenAI's system card names GPT-6.1 Terra as the model.

The help page puts the limit plainly: Skydive can only see what you can see on your screen at any given moment. On macOS it asks for two permissions: Screen Recording to see, and a separate one (listed as Accessibility) to click and type.

OpenAI does not publish the frame rate, the resolution or how the video is compressed.

## How much faster is it?

OpenAI measured two things against the same model in ChatGPT's earlier computer use (GPT-6.1 Terra on the Fast tier):

| What was measured | Result |
|---|---|
| Time to see new information on screen and click | 17× faster on Default, 26× faster on Fastest |
| A task in OSWorld 2.1, start to finish | About 2 minutes instead of 11, with similar accuracy |

So most of the gain is in how the model sees and reacts, not in a different model. These are OpenAI's numbers; we have not measured them.

## What can an agent learn from pixels alone?

A lot. From video, a model can read text, find a button, tell which of three gear icons belongs to the second project, and check that a dialog really opened after a click. A stream also catches things screenshots miss: a menu that flashes open and closes while the cursor moves, a spinner that never stops.

What pixels can't carry is how the page was built. The CSS behind a layout is not in the picture, only its result.

## Two CSS rules, one identical screenshot

We made one page with two buttons in a flex row and two ways to space them:

```css
.pair { display: flex }

/* A: the row sets the gap */
.a { gap: 16px }

/* B: the second button pushes itself away */
.b button + button { margin-left: 1rem }
```

At the default root font size of 16 px, both variants put the buttons 16 px apart. We took a 600 × 210 screenshot of each in Chromium 156 at device pixel ratio 1 and compared them.

| | Variant A | Variant B |
|---|---|---|
| Screenshot, root font 16 px | identical | identical |
| SHA-256 of the PNG | `7d12007a…3e5097` | `7d12007a…3e5097` |
| Gap after root font → 20 px | still 16 px | 20 px (1 191 pixels differ) |
| `getComputedStyle`: row `column-gap` | 16px | normal |
| `getComputedStyle`: second button `margin-left` | 0px | 16px |

The two screenshots are the same file, byte for byte. An agent that only sees them has a coin flip, however good its vision is and however many frames it watches. The difference shows only when something changes the conditions, here a bigger root font, or when you read the styles from the browser, where it is visible at once.

For a designer this is the difference between a copy that looks right today and one that still behaves right when the text size, the content or the screen width changes.

## When is watching enough, and when do you need the page itself?

Watching is enough when the job is to use an interface: open a menu, fill a form, check that a dialog appeared, find where a hover menu closes too early.

You need the page itself when the job is to rebuild an interface: exact spacing and sizes, the fonts that are actually loaded, CSS variables, how a block reflows at other widths, hover and open states that are in the CSS but not on screen yet.

That second job is what we build Mokt for. It is a plugin for Claude Code, Codex, Gemini CLI and Antigravity, with a [Chrome extension](https://mokt.dev/extension/). It hands the agent the page instead of a picture of it: a numbered map of headings, buttons and fields, the computed CSS of a block, every state that opens on hover, and a saved copy of the page with its fonts and images. Seeing and reading are different jobs; a design workflow needs both.

## FAQ

### Does OpenAI Skydive read the DOM or HTML of a web page?

OpenAI's Skydive announcement, help page and system card do not mention reading the DOM, HTML, CSS or the accessibility tree. Skydive gets a live video feed of the screen and sees what you can see on it.

### How does Skydive see the screen?

It receives a continuous live video feed of the whole desktop, including while its own actions run, instead of one screenshot per step. Voice is streamed into the model as audio tokens.

### How much faster is Skydive than ChatGPT's earlier computer use?

OpenAI reports 17× faster reaction to new information on screen on the Default tier and 26× on Fastest, and OSWorld 2.1 tasks taking about 2 minutes instead of 11 with similar accuracy.

### Can an AI agent copy exact CSS from a screenshot or a video?

Not reliably. Different CSS rules can render to identical pixels: in our test, `gap: 16px` and `margin-left: 1rem` gave byte-identical screenshots. Exact values come from the browser, for example through `getComputedStyle`.

### Is Skydive available on Windows?

Not yet. At launch on 14 December 2026 it runs in the ChatGPT desktop app for macOS 26 or later, for Pro users outside the EEA, the UK and Switzerland and for Business Premium users; OpenAI says Windows is coming.

## Source

- OpenAI, [Meet Skydive](https://openai.com/index/meet-skydive/), 14 December 2026: the live video feed, audio tokens, the 17× / 26× and 2 vs 11 minute figures, availability.
- OpenAI Help Center, [Using Skydive on your Mac](https://help.openai.com/en/articles/20001745-using-skydive-on-your-mac): what Skydive can see, macOS permissions, requirements.
- OpenAI, [GPT-6.1 Terra system card, Skydive appendix](https://deploymentsafety.openai.com/gpt-6-1-terra/skydive), added 14 December 2026: the model.
- Our test, 15 December 2026: one HTML page with two variants, screenshots at 600 × 210, device pixel ratio 1, Chromium 156.0.8078.100; computed styles read with `getComputedStyle`. One run per variant: the screenshots are deterministic, so repeating it gives the same hashes. Skydive itself was not part of the test.
