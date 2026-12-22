# Mokt benchmark

> Same model, same prompt, with and without Mokt. In the newest test five of six Claude models copied a pricing card 3 to 9 times faster with Mokt, and exactly every time. Mokt did not always help: Sonnet 5.5 was slower with it and exact in 1 of 3 runs, and GPT-6 Luna in 0 of 3. An older test on 11 whole pages is below.

## One card from GitHub Pricing

One card, one prompt, one file. Ten models with and without Mokt, three runs each. The page is public, so you can run the same prompt yourself.

Prompt: From https://github.com/pricing, save the 'Team' plan card as a standalone HTML file with its CSS to ./out/card.html, so that opening the file shows the card looking like on the site.

| Model | Time without Mokt | Time with Mokt | Cost without → with | Tokens without → with | Exact copies without → with |
|---|---|---|---|---|---|
| Haiku 5.5 | 6 min 02 s (3 min 03 s to 7 min 43 s) | 38 s (35 s to 47 s) | $0.10 → $0.011 | 3.5M → 423k | 0/3 → 3/3 |
| Sonnet 5.5 | 1 min 14 s (59 s to 2 min 22 s) | 2 min 19 s (45 s to 2 min 28 s) | $0.14 → $0.21 | 264k → 562k | 0/3 → 1/3 |
| Sonnet 5.6 | 3 min 44 s (3 min 06 s to 6 min 23 s) | 54 s (29 s to 1 min 02 s) | $0.46 → $0.20 | 619k → 394k | 2/3 → 3/3 |
| Opus 5.5 | 3 min 02 s (2 min 42 s to 5 min 56 s) | 36 s (31 s to 37 s) | $0.55 → $0.22 | 522k → 262k | 0/3 → 3/3 |
| Opus 5.6 | 3 min 40 s (3 min 34 s to 4 min 03 s) | 1 min 01 s (52 s to 1 min 03 s) | $0.89 → $0.52 | 674k → 500k | 3/3 → 3/3 |
| Fable 5.2 | 5 min 25 s (3 min 50 s to 7 min 50 s) | 33 s (30 s to 37 s) | $2.06 → $0.42 | 1.0M → 246k | 3/3 → 3/3 |
| GPT-6 Luna | 29 s (29 s to 31 s) | 28 s (28 s to 35 s) | $0.002 → $0.004 | 55k → 191k | 0/3 → 0/3 |
| GPT-6.1 Terra | 43 s (21 s to 1 min 03 s) | 28 s (21 s to 32 s) | $0.025 → $0.026 | 150k → 165k | 0/3 → 3/3 |
| GPT-6.2 Sol | 37 s (5 s to 39 s) | 2 min 02 s (40 s to 2 min 26 s) | $0.034 → $0.11 | 70k → 470k | 0/3 → 3/3 |
| GPT-6.3 Astra | 1 min 54 s (1 min 31 s to 2 min 00 s) | 1 min 26 s (54 s to 2 min 12 s) | $0.24 → $0.19 | 211k → 161k | 0/3 → 1/3 |

Time and cost are medians, the range is in brackets. Cost is the model's tokens at API prices; the runs themselves went through subscriptions. A copy is exact when a script finds no difference from the live page in 10 checks:

1. All the text is there
2. Same font
3. Same font sizes and weights
4. Same text colors
5. Everything in the same place, within 2 px
6. Button: same size
7. Button: same color and corners
8. Looks the same in a screenshot
9. Button changes color on hover
10. The list folds and unfolds

Not checked: the thin side lines. On the site they belong to the grid around the card.

**Where Mokt did not help.** Mokt did not always help: Sonnet 5.5 was slower with it and exact in 1 of 3 runs, and GPT-6 Luna in 0 of 3. In both inexact Sonnet 5.5 runs the agent lost the tab it had opened because of a bug in Mokt 1.1.3 and built the card by hand. Luna lost the tab the same way in two runs, and in two runs it looked for the card by its text, which Mokt could not do yet. Both are next to fix, and then we will run the test again. GPT-6.2 Sol declined to make an exact copy in two runs without Mokt. With Mokt connected, Sol and Astra did not call it in two of their three runs each. Those runs are counted too.

Claude Code and Codex, Mokt 1.1.3 from npm, December 22, 2026. Without Mokt the agent had its usual tools and could write its own browser scripts, and often did.

# Older test: 11 whole pages

## What we measured

- **Agent:** Claude Code with Claude Sonnet 5.5 and, in a second round, Claude Haiku 5.5, run headless (`claude -p`), December 2026.
- **Baseline:** the same agent with only its built-in tools (Bash, Read, Write, Edit, WebFetch). It can still write its own headless Chrome scripts, and it often did.
- **With Mokt:** the same tools plus the Mokt MCP server. Skills were off for both.
- **Sites:** 11 public sites of different kinds: landing pages, SPAs with menus, a site built on web components, online shops, documentation, a heavy page with its own fonts and an app with its own scroll container.
- **Runs:** 3 per site, task and variant: 132 runs with Sonnet; with Haiku, 30 page copies per variant so far. Variants alternated from run to run.
- **Numbers:** time is wall-clock time of the run. Tokens are input, cache writes, cache reads and output together. Cost is what Claude Code reported. Ratios are the median of the per-site medians.

## Task 1. Copy a page into a local file

Prompt: copy the page into a local HTML file at 1440 px, so it looks like the original.

| | Without Mokt | With Mokt | Difference |
|---|---|---|---|
| Time, median of 33 runs | 183 s | 63 s | 3.6× faster (median across sites) |
| Tokens, median of 33 runs | 641k | 275k | 57% fewer |
| Model cost at API prices, Sonnet 5.5, median of 33 runs | $0.29 | $0.13 | 60% cheaper (median across sites) |
| Complete copy | 16 of 33 | 30 of 33 | |

A copy counts as complete when the file opens, its height is within 15% of the original, no more than 10% of images are broken (3 on pages with few images) and at most 5 texts the site shows stay hidden. Without Mokt the agent most often lost lazy-loaded images and text that fades in on scroll.

### By kind of page

| Kind of page | Faster with Mokt | Tokens | Complete copy, without / with |
|---|---|---|---|
| Landing pages (2 sites) | 6.3× | −62% | 2/6 · 6/6 |
| App with its own scroll container | 10.3× | −82% | 0/3 · 3/3 |
| Web components, about 140 shadow roots | 5.9× | −69% | 2/3 · 3/3 |
| Online shops (2 sites) | 4.9× | −64% | 3/6 · 6/6 |
| SPAs with menus (2 sites) | 2.5× | −62% | 3/6 · 6/6 |
| Heavy page with its own fonts | 1.7× | −29% | 3/3 · 3/3 |
| Documentation (2 sites) | 0.7×, no gain | from 0% to 3× more | 3/6 · 3/6 |

**Where Mokt did not help.** On one documentation page the agent did not call Mokt at all: the page is simple enough for `curl`. On the other, Mokt's copy left about 30 shadow roots out, the agent kept fixing it by hand, and the run cost three times more. On the web-components site Mokt was much faster, but the copy looked less like the original (70% against 90%). Carrying shadow DOM into the copy is the next fix.

## Task 2. Open a menu and take a screenshot

Prompt: open the main menu and save a screenshot with it open. 10 sites, 30 runs per variant.

| | Without Mokt | With Mokt |
|---|---|---|
| Time, median across sites | baseline | the same (1.0×) |
| Tokens | baseline | 63% more |
| Model cost at API prices | baseline | 40% more |
| Menu visible in the screenshot | 30 of 30 | 28 of 30 |

No gain here. For one known state the agent writes a short headless Chrome script and is done in about 30 seconds. With Mokt it looks at screenshots, and images stay in the context for the rest of the session. In 2 runs on one site Mokt took the screenshot while the menu was still fading in. Use Mokt when you need many states or a copy, not one picture.

## The smallest model: Claude Haiku 5.5

The same page copy task, run again with Haiku.

| | Haiku without Mokt | Haiku with Mokt | Difference |
|---|---|---|---|
| Time, median of runs | 356 s | 149 s | 2.2× faster (median across sites) |
| Tokens, median of runs | 2.0M | 830k | 64% fewer |
| Model cost at API prices, median of runs | $0.048 | $0.018 | 63% cheaper (median across sites) |
| Complete copy | 13 of 30 | 16 of 30 | |

**Haiku with Mokt made a complete copy as often as Sonnet without Mokt** (16 of 30 against 16 of 33), at about 1/16 of the cost ($0.018 against $0.29) and a little faster (149 s against 183 s).

It does not reach Sonnet with Mokt (30 of 33), for two reasons:

- **Haiku sometimes declined.** In 7 runs with Mokt and 2 without, it declined to make a copy of a third-party page and offered to design its own page instead. Sonnet never did. We count these runs as incomplete copies and leave them out of time and cost.
- **Haiku sometimes skipped Mokt.** In 7 runs it did not call the page tool and wrote its own Chrome scripts, and images broke.

The weak spots are the same as with Sonnet: web components (shadow DOM) and documentation pages.

## What comes next

- the same tasks on Claude Opus;
- copying one section and checking a rebuild against the original, scored by an external script;
- carrying shadow DOM into page copies, and waiting for animations to finish before a screenshot.

Questions or a different result on your sites: [GitHub issues](https://github.com/disabro/mokt/issues). Install and tool reference: [mokt.dev/docs](https://mokt.dev/docs/).
