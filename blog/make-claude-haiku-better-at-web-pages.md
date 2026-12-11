# How to make Claude Haiku copy web pages as well as Sonnet, at 1/16 of the cost

2026-12-11 · https://mokt.dev/blog/make-claude-haiku-better-at-web-pages/

Give Claude Haiku a tool that captures the whole page in one call instead of letting it write browser scripts. In our measurement on 11 sites, Claude Haiku 5.5 with Mokt made a complete copy of a live page as often as Claude Sonnet 5.5 without it (16 of 30 runs against 16 of 33) for $0.018 a page instead of $0.29 at API prices. December 2026.

Haiku is the cheapest Claude model, and for most web work it is good enough at reasoning. Where it loses is the browser: the work around the task, not the task itself. Below is what goes wrong, what we measured, and four things that help. Full method and every site: [benchmark](https://mokt.dev/benchmark/).

## What goes wrong when Haiku copies a page on its own

The task: copy a live page into a local `index.html` that looks the same at 1440 px, including everything below the fold. With only its built-in tools, Haiku does what a junior developer would: writes a headless Chrome script, sees that images did not load, rewrites the script, saves the HTML, finds that the bottom of the page is missing, tries again.

That loop is where the time and the tokens go. A median run took 356 seconds and 2.0 million tokens, and 17 of 30 copies were still incomplete: images missing, or sections below the fold lost.

## 1. Give it a tool that returns the whole page

This is the change that matters. With the Mokt MCP server the agent asks for the page once and gets back a copy with its styles, images and the sections that load on scroll. Haiku only has to check it and save it.

| | Haiku alone | Haiku with Mokt | Sonnet alone |
|---|---|---|---|
| Complete copy | 13 of 30 | 16 of 30 | 16 of 33 |
| Time, median | 356 s | 149 s | 183 s |
| Tokens, median | 2.0M | 830k | 641k |
| Cost at API prices, median | $0.048 | $0.018 | $0.29 |

Haiku with Mokt was 2.2 times faster than Haiku alone and used 64% fewer tokens. Against Sonnet alone it made complete copies just as often, a little faster, at about 1/16 of the cost.

## 2. Say what the copy is for

In 7 runs with Mokt and 2 without, Haiku declined to copy a third-party page and offered to design an original one instead. Sonnet never did. These runs count as failures in the table above, so they are the biggest gap between Haiku and Sonnet.

The task gave no reason for the copy. Telling the model what it is for, such as a local mock-up for a design review or a test page for your own project, makes the intent clear. We have not re-measured this yet; it is the next run.

## 3. Name the tool in the prompt

In 7 runs Haiku had Mokt connected but did not call it, wrote its own Chrome scripts instead, and the images broke. Smaller models pick tools less reliably. One line in the prompt removes the guesswork:

```
Use Mokt to capture the page, then save the result as ./out/index.html.
```

## 4. Know when to switch to Sonnet

Some pages are hard for both models: sites built on web components (shadow DOM) and documentation sites. On those, Sonnet with Mokt is the safer choice; it made 30 complete copies of 33 across all 11 sites. Haiku with Mokt did best on landing pages, online shops and app pages.

## How to repeat it

Install Mokt with one prompt on [mokt.dev](https://mokt.dev/#install), switch your agent to Haiku and give it the task:

```
Copy the page <URL> into a local page: save it as ./out/index.html (put any images, fonts and styles it needs in ./out) so that opening ./out/index.html locally at 1440 px wide looks like the original, including all sections further down the page, not just the top.
```

## FAQ

### How do I make Claude Haiku better at copying web pages?

Give it a tool that captures the whole page in one call, such as the Mokt MCP server, so it does not spend the run writing browser scripts. With Mokt, Haiku 5.5 made complete copies as often as Sonnet 5.5 without it.

### Can Claude Haiku copy a website?

Yes. With Mokt, Claude Haiku 5.5 made complete copies of live pages in 16 of 30 runs, at a median of $0.018 a page at API prices.

### Is Claude Haiku cheaper than Sonnet for web pages?

Yes. A page copy cost $0.018 with Haiku and Mokt against $0.29 with Sonnet alone at API prices, about 16 times less, with the same share of complete copies.

### Why does Claude Haiku refuse to copy a page?

In some runs Haiku treated a copy of a third-party page as a copyright problem and offered an original design instead. Saying what the copy is for, such as a local mock-up, makes the intent clear.

### When should I use Sonnet instead of Haiku?

For sites built on web components and for documentation sites, and when a complete copy matters more than cost: Sonnet with Mokt made 30 complete copies of 33.

## Source

Measured by Mokt in December 2026: Claude Code with Claude Haiku 5.5 and Claude Sonnet 5.5, run headless (`claude -p`), 11 public sites of different kinds, 3 runs per site and variant. Without Mokt the agent had Bash, Read, Write, Edit and WebFetch; with Mokt, the same plus the Mokt MCP server. Cost is what Claude Code reported at API prices, not a subscription bill. Full tables: [mokt.dev/benchmark](https://mokt.dev/benchmark/).
