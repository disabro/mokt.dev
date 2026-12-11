# We asked four Claude models to copy the Claude Fable 5.2 launch page

2026-12-11 · https://mokt.dev/blog/claude-fable-5-2-landing-copy/

With Mokt, all four current Claude models copied the Claude Fable 5.2 launch page in 33 to 64 seconds; without it they took 114 to 294 seconds. 15 of 16 runs made a complete copy: the page is mostly text, so the difference here is mostly time, not quality. Measured on 11 December 2026.

Claude Fable 5.2 came out on 9 November 2026 with its own launch page. We gave each Claude model the same task: copy that page into a local `index.html` that looks the same at 1440 px, including everything below the fold. Two runs per model with Mokt and two without, Claude Code run headless in a clean folder. The live page is 7,894 px tall with 293 text blocks and 16 images. Method: [benchmark](https://mokt.dev/benchmark/).

## Which model copied it fastest

| Model | Without Mokt | With Mokt | Faster | Complete copies, without / with |
|---|---|---|---|---|
| Claude Haiku 5.5 | 151 s | 39 s | 3.9× | 2/2 · 2/2 |
| Claude Sonnet 5.5 | 294 s | 33 s | 9.0× | 2/2 · 2/2 |
| Claude Opus 5.5 | 114 s | 39 s | 2.9× | 2/2 · 2/2 |
| Claude Fable 5.2 | 160 s | 64 s | 2.5× | 1/2 · 2/2 |

Medians of two runs. Sonnet with Mokt was the fastest overall, 33 seconds for the whole page. The one incomplete copy: Fable 5.2 without Mokt saved the page with no images at all in one of its two runs.

## What it cost

| Model | Without Mokt | With Mokt |
|---|---|---|
| Claude Haiku 5.5 | $0.02 | $0.01 |
| Claude Sonnet 5.5 | $0.31 | $0.21 |
| Claude Opus 5.5 | $0.31 | $0.33 |
| Claude Fable 5.2 | $1.17 | $1.00 |

Cost at API prices. On this page Mokt made Haiku, Sonnet and Fable cheaper and Opus about the same. With two runs per model the spread is wide (Opus with Mokt cost $0.46 once and $0.21 the other time), so read these as a range, not a price list.

## Do you need the new flagship for this

Not for a page like this one. Haiku with Mokt made a complete copy in 39 seconds for about one cent. Fable 5.2 with Mokt took 64 seconds and $1.00. A mostly-text launch page does not need the strongest model; pages with menus, modals and web components are where the bigger models earn their price (see [Haiku vs Sonnet on 11 sites](https://mokt.dev/blog/make-claude-haiku-better-at-web-pages/)).

## FAQ

### Which Claude model copies a web page fastest?

On the Claude Fable 5.2 launch page, Claude Sonnet 5.5 with Mokt was the fastest: 33 seconds for a complete copy.

### Is Claude Fable 5.2 better at copying web pages than Opus?

Not on this page. With Mokt both made complete copies; Opus with Mokt was faster (39 s against 64 s) and cheaper ($0.33 against $1.00 at API prices).

### How long does it take an AI agent to copy a landing page?

With Mokt, 33 to 64 seconds for this 7,894 px page, depending on the model. Without it, 114 to 294 seconds.

## Source

Measured by Mokt on 11 December 2026: Claude Code run headless (`claude -p`) with Claude Haiku 5.5, Sonnet 5.5, Opus 5.5 and Fable 5.2, 2 runs per model and variant, 16 runs in all. A copy counts as complete when its height is within 15% of the original, at most 5 text blocks are missing and every image has its file saved next to the copy. Cost is what Claude Code reported at API prices. The copies themselves are not published.
