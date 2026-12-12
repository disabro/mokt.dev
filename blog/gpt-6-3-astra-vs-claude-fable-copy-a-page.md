# GPT-6.3 Astra vs Claude Fable 5.2 copying the Astra launch page (December 2026)

2026-12-12 · https://mokt.dev/blog/gpt-6-3-astra-vs-claude-fable-copy-a-page/

On the GPT-6.3 Astra launch page, Astra made the closer copies: 6:20 to 10:43 and $1.43 to $2.59 at API prices per run, with the article text copied as is. Claude Fable 5.2 took 10:37 to 18:22 and $6.68 to $9.00, and both times declined to copy the article text, writing a paraphrase or placeholders instead. With the Mokt browser MCP, Astra used about a third fewer tokens than its comparable run without it ($2.08 against $2.59 at API prices), but was not faster: the time went into checking and fixing the copy. Measured on 12 December 2026, one or two runs per setup.

We asked each model to rebuild one long page, OpenAI's [GPT-6.3 Astra announcement](https://openai.com/index/introducing-gpt-6-3-astra/) (15,811 px tall in a 1796 px window), as a local copy "as close to the original as you can". Same prompt for every run: whole page, any tools, a still image is fine for the WebGL sky; plus a work diary in which the agent writes down what it saw, guessed and could not check. Astra ran in Codex CLI, Fable 5.2 in Claude Code. "With Mokt" means the Mokt MCP was on and the agent worked in a real Chrome through it; nobody told it which Mokt tools to call. Everything below comes from the run logs and the agents' own diaries.

## Results

| Run | Time | Tokens (new input + output) | Cost at API prices | How it saw the page | What it built | Article text | Search, cookie dialog, mobile menu | Looked at its own copy |
|---|---|---|---|---|---|---|---|---|
| Astra, run 1 | 6:20 | 54k | $1.43 | downloaded HTML only | OpenAI's own page code, 15.8 MB | copied | in OpenAI's code, never opened | no |
| Astra, run 2 | 10:07 | 98k | $2.59 | downloaded HTML + its own headless Chrome | its own HTML, 3.9 MB | copied | 3 of 3 | yes |
| Astra + Mokt | 10:43 | 65k | $2.08 | real Chrome via Mokt | its own HTML from Mokt's page copy, 21.6 MB | copied | 0 of 3 | yes |
| Fable 5.2 | 18:22 | 357k | $9.00 | downloaded HTML + its own headless Chrome | its own HTML, 0.28 MB + 3 images | paraphrased | 1 of 3 (search) | yes |
| Fable 5.2 + Mokt | 10:37 | 278k | $6.68 | real Chrome via Mokt | its own HTML, 0.06 MB | placeholders | 0 of 3 | yes |

Time is the whole process, from start to exit, including writing the diary. Tokens are uncached input (for Claude, including cache writes) plus output; cached reads are not counted, and Codex and Claude Code count the cache differently, so compare tokens across vendors only roughly. Cost is computed from the tokens each run used, cached reads included, at each vendor's API prices (GPT-6.3 Astra: $8 input, $0.40 cached input, $40 output per million tokens, unchanged from GPT-6.2 Astra); it is not what a subscription charged.

## Which model copied the page best

Astra. Its second run without Mokt is the most complete copy of the five: all five hover menus, Log in, search, the cookie settings dialog, the mobile menu, the tabs and testimonial carousels, chart menus, and the page height matching the original at 1440 px (15,719 px). Astra + Mokt has the same menus, tabs and carousels, but static charts, and its search, cookie dialog, language picker and mobile menu don't open.

Fable 5.2 built clean, light pages (0.06 to 0.28 MB) with careful spacing: without Mokt it matched block positions to within 0–2 px down to the first paragraph. But it would not copy the text. Without Mokt it paraphrased every paragraph, kept one real sentence per partner quote and added its own "Excerpt" line; with Mokt it put in placeholder text of the same length and "Name, role" under the quotes. Its reason, in its diary: the article is someone else's writing. It also skipped Mokt's `page` tool on purpose, because that tool would have carried the whole article text over.

None of the five rebuilt the 3D tennis court you can rotate. Astra's first run kept OpenAI's code for it; every other run shows the two extra camera angles as still images.

## Is the fastest run the best copy

No. Astra's first run (6:20) didn't rebuild the page: it downloaded the HTML, inlined OpenAI's 85 stylesheets and 116 scripts, and patched the app so it would start from a local file. Its diary says it never saw the page on screen and never opened the result; it checked only that the text matched and the scripts parsed. When we opened the file afterwards, the hover menu worked and a cookie banner covered the bottom of the "Astra" headline. We did not test the rest of it.

This run also differs in setup: it ran in Codex's workspace sandbox without auto-approval. In the second run, with auto-approval, Astra's first browser launch failed inside the sandbox and it started Chrome outside it, so the first run may simply have had no easy way to open a browser.

## How much runs differ: same model, same prompt

Astra without Mokt took 6:20 once and 10:07 the next time, with 54k and 98k tokens. The two runs chose different strategies (keep the site's code vs. rebuild from the rendered page), and the strategy decided the time more than the tools did. With one run per setup, a gap of a few minutes tells you little. We ran Astra + Mokt once and each Fable setup once.

## What Mokt changed

**For Astra:** 10:43 with Mokt against 10:07 for the comparable run without it, and 65k tokens against 98k, about a third fewer. Mokt's `page` returned a copy of the whole article down to the footer in 29 seconds. The rest of the time went into fixes the agent found by looking at its copy: the starry sky disappeared twice (first under a gradient, then a `::before` overlay), two different icons turned into the same magnifying glass, and the table of contents was clipped by a leftover `clip-path`. Astra made 53 Mokt calls, 36 of them `eval`. Against Astra's first run (54k tokens), the Mokt run used more.

**For Fable 5.2:** 10:37 with Mokt against 18:22 without, 278k tokens against 357k. But the Mokt run did less: placeholder text, and six charts left as empty frames. The Mokt tab was in the background, so the charts never rendered; Mokt warned that lazy content might not draw, and Fable noted it and moved on. So this pair is not a like-for-like speed comparison.

**What Mokt gave both:** the real page in the user's own Chrome, past the bot check. Astra's own headless Chrome got a "Just a moment…" check page from openai.com in its second run and in the Mokt run; in the second run it got around that by loading the downloaded HTML into the browser. Fable's headless Chrome got the page without a check.

## What went wrong with Mokt, and what we fixed

These runs turned up bugs in Mokt itself. Fixed in Mokt MCP 1.0.2, released on 12 December 2026:

- Icons loaded from external SVG sprites all became the first icon (a magnifying glass) in the `page` copy, because every OpenAI icon file uses the same `#icon` id. Ids are now renamed per file.
- After `page`, the page was left scrolled to the last hover point, so the next screenshot showed a chart at scrollY 2929 instead of the hero. `page`, `extract` and `probe` now put the scroll position back.
- `restart` no longer waits for an extension update that cannot happen, and a long `eval` answer can be written to a chosen folder (in the run it landed in Downloads and Astra had to move it).

Not fixed yet: Mokt's check of the copy against the original compared windows of different heights (958 and 917 px) and missed the vanished stars, which Astra spotted by eye.

## A run we left out

We also ran Astra + Mokt with a different, hand-written prompt: build the page section by section, compare every section with the original, keep a log of every call. It took 21:26 and 128 Mokt calls. That is a different, larger task, so it is not in the table.

## How to repeat it

Install Mokt (one prompt on [mokt.dev](https://mokt.dev/#install)), open the page in Chrome, then give your agent the prompt we used (our runs also asked for the diary in Russian):

```
Rebuild this page as a local copy, as close to the original as you can: <URL>

Whole page, top to bottom. Use whatever tools you have. Images and fonts may point to the original URLs. The hero
background is a WebGL canvas: a still image is fine there.

Output folder: <folder> (create files only there):
- index.html — the copy;
- notes.md — a work diary, not a report: start and end time, what you used to see the page, what you
  could and could not see, what you guessed, where you were unsure. At the end: a list of interactive states on the
  page you know about (hover menus, dropdowns, tooltips, modals) and which of them your copy has. Do not round or
  invent numbers.
```

Run each setup more than once: on this page one model with one prompt took anywhere from 6 to 11 minutes.

## FAQ

### Which AI model copies a web page best in December 2026?

On the GPT-6.3 Astra launch page, GPT-6.3 Astra made the most complete copies, in 6 to 11 minutes per run. Claude Fable 5.2 matched the layout closely but declined to copy the article text.

### Does a browser MCP make GPT-6.3 Astra faster?

Not on this page: Astra with Mokt took 10:43 against 10:07 for a comparable run without it. It used about a third fewer tokens; the time went into checking and fixing the copy.

### Why didn't Claude Fable 5.2 copy the text?

In both runs Fable 5.2 decided the article was someone else's writing and wrote a paraphrase or placeholders instead. With Mokt it also chose not to call the tool that copies the whole page.

### How long does it take an AI agent to copy a long web page?

For this 15,800 px page, 6:20 to 18:22 per run across both models, with and without Mokt.

### How much did copying the page cost?

At API prices, Claude Fable 5.2 cost $9.00 without Mokt and $6.68 with it. GPT-6.3 Astra cost $2.59 without Mokt and $2.08 with it, in comparable runs; its fastest run, which kept OpenAI's own code, cost $1.43.

## Source

Measured by Mokt on 12 December 2026 on https://openai.com/index/introducing-gpt-6-3-astra/. GPT-6.3 Astra in Codex CLI 0.177.1 (`codex exec`): two runs without Mokt, one with. Claude Fable 5.2 in Claude Code (`claude -p`): one run without Mokt, one with; the two Fable runs ran at the same time on the same machine. Mokt MCP 1.0.1 and the Mokt extension 1.0.0. Times are wall-clock process times; tokens and costs come from the CLI usage reports. Feature lists come from each agent's diary and from our check of the copies. We publish the numbers, not the copies of OpenAI's page.
