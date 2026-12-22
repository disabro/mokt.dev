# Mokt benchmark

> Same agent, same prompt, with and without Mokt. On copying a page Mokt was 3.6× faster and used 57% fewer tokens (Sonnet, median of 11 sites). With Mokt even Haiku made complete copies as often as Sonnet without it, at about 1/16 of the cost. On a single menu screenshot it gave no gain, and on simple documentation pages it was slower. All of it is below.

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
