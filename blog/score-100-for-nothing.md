# Our tool gave 100/100 to an element that didn't exist

2026-12-21 · https://mokt.dev/blog/score-100-for-nothing/

When an AI agent says "done, everything matches", ask one thing first: how much did it check? Our own comparison tool once answered "identical, 100/100" about an element that was on neither page. It had compared nothing and found no differences. We fixed that, then took the score out altogether.

## What happened

Mokt compares a build with the original page, element by element. One day the name of the element had a typo in it, so it matched nothing on the original and nothing on the build. The answer:

```
identical · score 100/100
```

Nothing on the left, nothing on the right, no differences. Technically correct, and useless. Worse than useless, in fact, because an agent reads "100/100", tells you the page is done and moves on.

## It wasn't only the typo

The comparison had other ways to look better than it was:

- **A big page.** Mokt compared up to 120 elements at a time. On a page with 130 it reported 100/100, and the last ten were never measured. One of them was different.
- **A page that didn't load.** If one side answered "404 not found", the error page was compared as if it were the design.
- **A red headline.** A title had turned from blue to red. The score was 98 out of 100, and the verdict was "match". Two points is what the formula thought a headline color was worth.

The last one is a different problem. The typo, the big page and the 404 all hid what wasn't checked. This one checked everything and still gave the wrong idea, because a number can't know whether the color of your headline matters.

## What we changed

First, the answer now starts with how much was checked, and zero is no longer a pass. The same typo today:

```
nothing measured: no property found on either page · 1 unchecked
unchecked: .hero-titel — on neither page; not checked
```

Then, in Mokt 1.1.2, we removed the score and the verdict. The red headline now looks like this:

```
1 difference in 2 checked — 1 style
h1.color: #0000ff → #ff0000
```

No grade. Your agent knows what you asked for, so it can decide whether a red headline is a mistake or the whole point.

## What to ask your agent

This isn't only about Mokt. Tests, linters and an agent's own summary can all say "no problems" after looking at nothing. Before you believe "done":

1. **How many things did you check?** "No differences in 40 elements" is an answer. "No differences" isn't.
2. **What didn't you check?** Closed menus, hover states, mobile width, everything below the first screen. There is always something.
3. **Would you notice if it were broken?** Break one thing on purpose, change a color or remove a button, and run the check again. If it still passes, it isn't checking.

You can paste this into your next task:

```
Before you say it's done, tell me what you checked
and how many elements, and list what you did not check.
```

## FAQ

### Why does my AI agent say the page is done when it isn't?

Often because its check came back empty or covered only part of the page, and "no problems found" looks the same as "everything is fine". Ask for the number of things checked and the list of things that weren't.

### Is a similarity score useful for comparing a page with a design?

It's fine for spotting that something changed. It's a poor way to decide that a page is finished: a high score can hide one wrong color or a missing button. A list of differences is easier to act on.

### How do I check an AI-built page against the original?

Compare the two in a real browser at the same width and look at the list of differences, not at a percentage. With Mokt, ask your agent: "compare my build with the design, show me what differs and what you could not check".

## Source

The old answers are from Mokt's development log, December 2026. The new ones are from Mokt 1.1.2, run on two small test pages on 21 December 2026. How `compare` works: [mokt.dev/docs](https://mokt.dev/docs/).
