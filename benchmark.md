# Mokt benchmark

> Same agent, same prompt, with and without Mokt. On copying a page Mokt was 3.6× faster and used 57% fewer tokens (median of 11 sites). On a single menu screenshot it gave no gain, and on simple documentation pages it was slower. All of it is below.

## What we measured

- **Agent:** Claude Code with Claude Sonnet 5.5, run headless (`claude -p`), December 2026.
- **Baseline:** the same agent with only its built-in tools (Bash, Read, Write, Edit, WebFetch). It can still write its own headless Chrome scripts, and it often did.
- **With Mokt:** the same tools plus the Mokt MCP server. Skills were off for both.
- **Sites:** 11 public sites of different kinds: landing pages, SPAs with menus, a site built on web components, online shops, documentation, a heavy page with its own fonts and an app with its own scroll container.
- **Runs:** 3 per site, task and variant, 132 runs in all. Variants alternated from run to run.
- **Numbers:** time is wall-clock time of the run. Tokens are input, cache writes, cache reads and output together. Cost is what Claude Code reported. Ratios are the median of the per-site medians.

## Task 1. Copy a page into a local file

Prompt: copy the page into a local HTML file at 1440 px, so it looks like the original.

| | Without Mokt | With Mokt | Difference |
|---|---|---|---|
| Time, median of 33 runs | 183 s | 63 s | 3.6× faster (median across sites) |
| Tokens, median of 33 runs | 641k | 275k | 57% fewer |
| Cost with Sonnet 5.5, median of 33 runs | $0.29 | $0.13 | 60% cheaper (median across sites) |
| Complete copy | 16 of 33 | 30 of 33 | |

A copy counts as complete when the file opens, its height is within 15% of the original, no more than 10% of images are broken and no text the site shows stays hidden. Without Mokt the agent most often lost lazy-loaded images and text that fades in on scroll.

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
| Cost | baseline | 40% more |
| Menu visible in the screenshot | 30 of 30 | 28 of 30 |

No gain here. For one known state the agent writes a short headless Chrome script and is done in about 30 seconds. With Mokt it looks at screenshots, and images stay in the context for the rest of the session. In 2 runs on one site Mokt took the screenshot while the menu was still fading in. Use Mokt when you need many states or a copy, not one picture.

## Against Playwright MCP

Task: find every control of a web video player and capture each state. Claude Sonnet 5.5, 3 runs per variant, two series on different days. Medians shown.

| Series | Playwright MCP | Mokt |
|---|---|---|
| December 5 | $0.32 · 115 s · 100% of criteria | $0.31 · 181 s · 100% of criteria |
| December 6 | $0.26 · 99 s · 100% of criteria | $0.34 · 110 s · 92% of criteria |

On this task Playwright MCP was as cheap or cheaper and a little faster. It is a good tool for actions you can name in advance. Mokt's advantage is in copying sections and pages with their styles, finding states nobody listed and checking a rebuild against the original. We have not yet measured those against Playwright MCP and Chrome DevTools MCP.

## What comes next

- the same tasks on Claude Haiku and Opus;
- Playwright MCP and Chrome DevTools MCP on section copy and rebuild checks, scored by an external script;
- carrying shadow DOM into page copies, and waiting for animations to finish before a screenshot.

Questions or a different result on your sites: [GitHub issues](https://github.com/disabro/mokt/issues). Install and tool reference: [mokt.dev/docs](https://mokt.dev/docs/).
