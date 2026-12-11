# How to copy a website with AI: a local copy with real CSS in about a minute

2026-12-11 · https://mokt.dev/blog/copy-a-website-with-ai/

Give your AI agent a browser tool that saves the page as it is on screen, then ask it to copy the page into a local file. With Mokt, Claude Sonnet 5.5 made a complete copy of a live page in 30 of 33 runs across 11 sites, in a median of about a minute, against 16 of 33 when the same agent worked with its built-in tools only.

People copy pages for good reasons: to rebuild their own old site in a new stack, to hand a working mock-up to developers, to study how a layout or an animation is built. A local copy is a starting point you can edit, not something to publish as your own.

## Why a screenshot is not enough

A screenshot shows how a page looks, but not how it is built. An agent working from a picture guesses the fonts, the spacing, the colors and the breakpoints, and the guesses add up. It also never sees what happens on hover, inside a closed menu or below the first screen. A copy from the live page carries the real CSS, the real fonts and the real images.

## Copy a whole page

1. Install Mokt with one prompt from [mokt.dev](https://mokt.dev/#install) (Claude Code, Codex, Gemini CLI or Antigravity) and restart the agent.
2. Give it the task:

```
Copy the page <URL> into a local page: save it as ./out/index.html (put any images, fonts and styles it needs in ./out) so that opening ./out/index.html locally at 1440 px wide looks like the original, including all sections further down the page, not just the top.
```

The agent opens the page in its own Chrome window and saves one self-contained HTML file: the page as it is on screen, with the CSS, fonts and images inlined and the scripts removed.

## Copy one block

Often you need one section, not the whole page: a pricing table, a header, a card. Ask for it by name:

```
Copy the pricing section of <URL> into my project as a component, with only the CSS it uses.
```

Mokt's `extract` returns that block's HTML with only the rules that apply to it, including hover styles, media queries and the fonts it uses.

## Keep the states

Menus, modals and hover effects are part of a design. Ask for them explicitly: "copy the page with the menu open", "what changes on hover on these cards". The agent can click and hover before it saves, and save each state.

## Check the copy

Ask the agent to compare: "compare my local copy with the live page at 1440 px". Mokt measures the same elements on both and lists only what differs: sizes, fonts, colors, spacing.

## What to expect

- Simple landing pages and shops copy best. Documentation sites and pages built on web components are harder for every model.
- A copy keeps the look, not the behaviour: scripts are removed, so forms and app logic need to be rebuilt.
- Copy your own sites freely. For other people's sites, use the copy to study the approach rather than reuse their content one to one.

## FAQ

### Can AI copy a website?

Yes. A coding agent with a browser tool such as Mokt can save a live page as a local HTML file with its real CSS, fonts and images. With Mokt, Claude Sonnet 5.5 made a complete copy in 30 of 33 runs across 11 sites.

### How long does it take an AI agent to copy a web page?

With Mokt, about a minute for a typical page (median 63 seconds with Claude Sonnet 5.5 across 11 sites). Without a browser tool the same agent took about three times longer and completed half as many copies.

### Is a screenshot enough to rebuild a page?

Not for an exact rebuild. A screenshot does not carry fonts, CSS values, hover states or content below the first screen, so the agent has to guess them.

### Is it legal to copy a website?

Copying your own site is fine. For other sites, a local copy for study is common, but republishing someone else's design or content can infringe their rights. Mokt leaves that responsibility with the user.

## Source

Numbers from the Mokt benchmark, December 2026: Claude Code with Claude Sonnet 5.5, 11 public sites, 3 runs per site and variant ([mokt.dev/benchmark](https://mokt.dev/benchmark/)). Tool behaviour from [mokt.dev/docs](https://mokt.dev/docs/).
