# Which AI model copies a web page best in December 2026: Claude and GPT measured

2026-12-11 · https://mokt.dev/blog/copy-a-web-page-best-model/

With Mokt, every model we tested copied the page in 33 to 74 seconds; without it, 74 to 294 seconds. The fastest complete copy came from Claude Sonnet 5.5 with Mokt (33 s), then GPT-6.1 Terra (37 s); the cheapest from GPT-6 Luna and Claude Haiku 5.5, about one cent per page at API prices. Measured on 11 December 2026.

We asked each model to copy one live page, the Claude Fable 5.2 launch page, into a local `index.html` that looks the same at 1440 px, including everything below the fold. Each model ran the task twice with Mokt and twice without it, in a clean folder, with the same prompt: Claude models in Claude Code, GPT models in Codex. Copies were checked automatically: page height, visible text, every image saved next to the copy. Full method: [benchmark](https://mokt.dev/benchmark/).

## Results

| Model | Without Mokt | With Mokt | Cost without → with | Complete copies, without / with |
|---|---|---|---|---|
| Claude Haiku 5.5 | 151 s | 39 s | $0.02 → $0.01 | 2/2 · 2/2 |
| Claude Sonnet 5.5 | 294 s | 33 s | $0.31 → $0.21 | 2/2 · 2/2 |
| Claude Opus 5.5 | 114 s | 39 s | $0.31 → $0.33 | 2/2 · 2/2 |
| Claude Fable 5.2 | 160 s | 64 s | $1.17 → $1.00 | 1/2 · 2/2 |
| GPT-6.2 Astra | 92 s | 43 s | $0.32 → $0.17 | 2/2 · 2/2 |
| GPT-6.2 Sol | 241 s | 73 s | $0.28 → $0.14 | 2/2 · 2/2 |
| GPT-6 Luna | 75 s | 74 s | $0.007 → $0.009 | 2/2 · 2/2 |
| GPT-6.1 Terra | 74 s | 37 s | $0.05–0.09 → $0.04 | 1/2 · 2/2 |

Medians of two runs. Terra's cost without Mokt is a range: its price goes up for requests over 272k input tokens, and the run log does not show request sizes. Cost is computed at each vendor's API prices from the tokens the run used, not what a subscription charged; Claude Code and Codex count cached tokens differently, so compare costs across vendors as a rough guide.

## Which model is fastest

Claude Sonnet 5.5 with Mokt: 33 seconds for the whole 7,894 px page. GPT-6.1 Terra with Mokt was next at 37 seconds, then Claude Haiku 5.5 and Opus 5.5 at 39 and GPT-6.2 Astra at 43. With Mokt seven of the eight models were 2 to 9 times faster than without it.

## Which model is cheapest per page

GPT-6 Luna and Claude Haiku 5.5: about one cent per complete copy, then GPT-6.1 Terra with Mokt at about four cents. Among the flagships, GPT-6.2 Astra with Mokt cost $0.17 per page and Claude Fable 5.2 with Mokt $1.00.

## When a smaller model is enough

On a mostly-text page like this one, every model made a complete copy with Mokt, so the small models are enough: Luna and Haiku did it for a cent. Luna was the one model Mokt did not speed up; it was already quick on its own. On harder pages (menus, modals, web components, documentation) the gap between small and large models grows: across 11 sites Claude Haiku 5.5 with Mokt made a complete copy in 16 of 30 runs, Claude Sonnet 5.5 with Mokt in 30 of 33 (see [how to make Haiku copy pages as well as Sonnet](https://mokt.dev/blog/make-claude-haiku-better-at-web-pages/)).

## How to repeat it

Install Mokt (one prompt on [mokt.dev](https://mokt.dev/#install)), then give your agent the same task:

```
Copy the page <URL> into a local page: save it as ./out/index.html (put any images, fonts and styles it needs in ./out) so that opening ./out/index.html locally at 1440 px wide looks like the original, including all sections further down the page, not just the top.
```

## FAQ

### Which AI model is best for copying a web page?

In December 2026 the fastest complete copy came from Claude Sonnet 5.5 with Mokt (33 seconds). For the lowest cost, GPT-6 Luna and Claude Haiku 5.5 made complete copies of a simple page for about one cent.

### Do I need the most expensive model to copy a page?

Not for a simple page. With Mokt, every model from Luna and Haiku to Fable 5.2 made a complete copy of a mostly-text landing page. Bigger models pay off on pages with menus, modals and web components.

### How long does it take an AI agent to copy a web page?

With Mokt, 33 to 74 seconds for a 7,894 px landing page, depending on the model. Without it, 74 to 294 seconds.

### How much does it cost to copy a page with an AI agent?

At API prices, from about one cent (GPT-6 Luna, Claude Haiku 5.5) to about one dollar (Claude Fable 5.2) per page.

## Source

Measured by Mokt on 11 December 2026 on the Claude Fable 5.2 launch page: Claude Code (`claude -p`) with Claude Haiku 5.5, Sonnet 5.5, Opus 5.5 and Fable 5.2; Codex CLI (`codex exec`) with GPT-6.2 Astra, GPT-6.2 Sol, GPT-6.1 Terra and GPT-6 Luna at their default reasoning effort. 2 runs per model and variant, 32 runs in all, Mokt 1.0.0. A copy counts as complete when its height is within 15% of the original, at most 5 text blocks are missing and every image has its file saved next to the copy. The 11-site numbers are from the [Mokt benchmark](https://mokt.dev/benchmark/).
