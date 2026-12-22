# Sonnet 5.6 finally looks at what it built

2026-12-22 · https://mokt.dev/blog/sonnet-5-6-better-at-web-design/

We took the page where Anthropic announced its new models and asked four of them to rebuild it. Same page, same request. Here is what each one made.

![The original announcement page and what Sonnet 5.5, Opus 5.5, Sonnet 5.6 and Opus 5.6 made of it, side by side](/img/claude-5-6-five-pages.webp)

Sonnet 5.5 and Opus 5.5 made a page in the same spirit. The company, the text and the pictures are invented, and that was their own choice: they didn't want to reuse someone else's content. It doesn't mean they can't: asked for "a copy that looks like the original", Opus 5.5 made an exact one both times.

Sonnet 5.6 and Opus 5.6 rebuilt the actual page. Same height to the pixel, same text, and nearly every menu and tab works. They didn't write it from scratch: Sonnet 5.6, for example, took the site's own code as a base and got the menus and tabs working in the copy with its own script.

The bigger change is in how they got there. Sonnet 5.5 built its page in two minutes and said it was done. In one run it admitted that it never opened it in a browser. Sonnet 5.6 put its page next to the original and started finding its own mistakes. A table header that should stay pinned when you scroll. A chart that should react when you hover it. It fixed them and checked again. Opus 5.6 does the same.

| No extra tools | The page it made | Menus and tabs that work | Time | Cost |
|---|---|---|---|---|
| Sonnet 5.5 | Its own, made-up content | not compared | 2 min | $0.22–0.25 |
| Opus 5.5 | Its own, made-up content | not compared | 5–9 min | $0.96–1.24 |
| Sonnet 5.6 | The actual page | 20 of 21 | 33 min, and one run stopped at 45 | $2.34–3.32 |
| Opus 5.6 | The actual page | 20 and 21 of 21 | 12–21 min | $3.62–6.00 |

It fits what Anthropic says: in [its own testing](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6), Sonnet 5.6 fixed 34% more design bugs than Sonnet 5.5.

## What it checks

**How the page looks next to the original.** It took screenshots of both, compared them piece by piece and went back to whatever differed.

**How the page behaves when you scroll.** In one run everything matched until it scrolled. Then it noticed that the header of a table stays pinned on the original, and didn't on its copy. It fixed that and ran the whole comparison again.

**What happens when you click and hover.** It opened menus and tabs on the original, wrote down what changed, and rebuilt that. Near the end of one run it noticed that hovering a chart legend dims the other lines, and added that too.

**What it hasn't checked.** Its notes say what it left out and where it guessed. That's a useful list: it's where you should look first.

In both runs, 20 of the 21 menus, tabs and buttons we tested on its copy worked. Only the search didn't open.

## It also finds more design bugs

We broke a small screen in 12 places: a wrong color, a shifted card, a title in the wrong size. Then we gave each model a picture of the correct design and asked it to fix the page.

| No extra tools | Fixed out of 12 | Time |
|---|---|---|
| Sonnet 5.5 | 7 and 12 | 1 and 6 min |
| Opus 5.5 | 11, one run | 2.6 min |
| Sonnet 5.6 | 12 and 12 | 4 and 8 min |
| Opus 5.6 | 12, one run | 1.5 min |

Both 5.6 models fixed everything every time we ran them. The older ones sometimes stopped early.

## The same habit in numbers

The page was Anthropic's announcement of these models: 19,903 pixels tall, with menus, tabs, charts and videos. Each model rebuilt it twice, with its own tools only. A step is one action, such as running a command or opening a screenshot.

| | Steps before the page was built | Steps after |
|---|---|---|
| Sonnet 5.5 | 8 and 9 | 0 and 3 |
| Sonnet 5.6 | 48 and 44 | 59 and 35 |
| Opus 5.5 | 18 and 17 | 4 and 3 |
| Opus 5.6 | 50 and 39 | 58 and 24 |

## It costs more

Sonnet 5.5 needed about two minutes and $0.25 per run. Sonnet 5.6 took 33 minutes and $3.32 in one run, and reached our 45-minute limit in the other. The page was ready by then, but it was still checking.

For a quick draft, that's too much. For a page someone will compare with your design, it's the part you would otherwise do yourself.

## How you ask changes the speed

Rebuilding a whole page makes a good test, but it's rarely the job. Usually you like one card, one menu or one button.

So we asked Sonnet 5.6 for a single pricing card from GitHub's pricing page, as a standalone file. Here we also tried [Mokt](https://mokt.dev), our tool that lets an agent take one element with its styles, fonts and states. One run each:

| One pricing card, Sonnet 5.6 | Time | Cost |
|---|---|---|
| Described in words, no extra tools | 5 min 32 s | $0.40 |
| Described in words, with Mokt | 1 min 26 s | $0.31 |
| Picked with Share with AI in the Mokt extension | 31 s | $0.13 |

Pointing meant the agent didn't have to look for the card. We didn't measure how much of the time that saved and how much came from Mokt. The copy has the same sizes, fonts and list as the original. It's missing the thin lines on its sides, because on the site they belong to the grid around the card.

Opus 5.5 is quick here on its own: 1 min 43 s and $0.33. With Mokt it took 1 min 12 s, but cost more, $0.46.

And if you do need the whole page, Mokt can now save it with working menus and tabs. It doesn't rebuild the page: it saves the site's own code and records what each click opens. That took 70 seconds, and 20 of the same 21 worked.

## Two things to know before you compare them

**This is not a score.** Both 5.5 models decided not to reuse the original's text and pictures, and built a similar page with made-up content. So we compare how the models work, not whose copy is closer.

**Sonnet 5.6 can refuse too.** When we asked for a copy that "looks like the original", it made its own page with an invented company in five runs out of six. When we asked it to "rebuild this page as a local copy", it did that every time. We ran this for ourselves and don't publish the copies.

## How to ask for this kind of check

You can ask any model to work this way. We haven't measured this exact wording, but each line comes from something Sonnet 5.6 did on its own:

```
Build this screen from the design.
When it's ready, don't stop. Take a screenshot at the same size
and compare it with the design, section by section.
Fix what differs, then compare again.
Click every menu and tab, and scroll the page to the end.
Finish with a list of what you did not check.
```

The last line matters most. It turns "done" into something you can review.

## FAQ

### Is Sonnet 5.6 better than Sonnet 5.5 for web design?

It checks its own work far more. On this page Sonnet 5.6 took 35 to 59 steps after the first version was ready, and Sonnet 5.5 took 0 to 3. It also fixed all 12 design bugs in both runs. Sonnet 5.5 fixed 7 in one run and 12 in the other.

### Does Opus 5.6 work the same way?

Yes. It took 24 to 58 steps after the first version, and also compared, clicked and fixed. It cost more: $3.62 and $6.00 per run.

### How did you test it?

Two runs per model through Claude Code, with a browser installed and no extra tools, unless the table says otherwise. Costs are calculated at list API prices. Two runs are enough to see a habit, not to measure small differences.
