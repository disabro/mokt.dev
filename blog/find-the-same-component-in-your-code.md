# How to make an AI agent reuse your existing component instead of rebuilding it from a screenshot

2026-12-14 · https://mokt.dev/blog/find-the-same-component-in-your-code/

Don't describe a component to your agent with screenshots. Point it at the element on the page and ask it to find the same one in your project. Mokt searches your code and returns a short list of files with what matches and what differs. In our test on three open-source design systems, the right component was in the top three for 26 of 26 elements, in about half a second.

## Why screenshots slow this down

Here is a scene I watched recently. A developer had a design kit on their machine, with the same components the site uses. They wanted to move one component, a row of period tabs with one active in blue, from one page to another. They took a screenshot of the tabs, wrote "this component", took a screenshot of the other page, wrote "put it here", and sent both.

The agent then spent its time on guessing:

- **What is it?** From pixels, a tab bar, a segmented control and four links look about the same.
- **Which values?** The blue in a screenshot is a compressed approximation of the real color, and the font size is an estimate.
- **Where is it in the code?** A screenshot has no class names, no text it can search for and no token names. The agent either searches blindly or writes a new component that looks close enough, and your project gets a fourth tab bar.

All the facts were already in the browser.

## How to do it

1. Connect Mokt to your agent (Claude Code, Codex, Cursor and others; setup is on the [main page](https://mokt.dev/)).
2. Open the page in your agent and ask in your own words:

   > Open http://localhost:3000/stats. Find the period tabs and check if we already have a component like this in the project.

   Or: "do we already have something like this?", "use our component, not a new one". The agent opens the page, finds the element and calls Mokt's `similar` tool with your project folder.
3. Read the answer and ask the agent to reuse the first candidate, changing only what differs.

You don't have to name the folder: by default Mokt searches the project your agent is working in. It only reads the files, it never changes them.

## What you get back

A short list instead of a rebuilt guess, for example:

```
element: tabs · 4 items · active #1 · Inter Medium 14/24 · #3b6cff / #9aa3b5 · gap 16 · item 72×28
texts: "Day", "Week", "Month", "Year"
1. src/components/Tabs/Tabs.tsx:12 · score 0.86 strong · matches: tabs markup, text "Day", accent-blue (#3b6cff), 14px · used in: src/pages/Stats.tsx · differs: height 48 vs 28
2. src/components/SegmentedControl/SegmentedControl.tsx:8 · score 0.52 likely · matches: 4 options, one active · differs: has a border
3. src/components/SideNav/SideNav.tsx:5 · score 0.25 weak · matches: label style · differs: vertical
```

- **Matches and differs** tell the agent why a file is on the list and what to adjust.
- **strong, likely, weak** say how much evidence there is, not just which file scored best. When nothing in your project is close, Mokt says so: `no confident match — likely not in this project`. Then writing a new component is the right call.
- **Used in** shows where the component already lives, so the agent can copy how it is used.

## How well it works

We took 26 components from the documentation sites of three open-source design systems (Mantine, Radix Themes and shadcn/ui): buttons, badges, avatars, switches, cards, tabs, selects, checkboxes and sliders. For each one, Mokt picked the element on the live page and searched the system's source code for the file that defines it.

| | Right file first | Right file in top three |
|---|---|---|
| Element picked on the page | 18 of 26 (69%) | 26 of 26 |
| From a saved Mokt dump | 13 of 26 (50%) | 20 of 26 (77%) |

Median time was about half a second per search, and an answer costs the agent around 450 tokens. We also ran five traps: an element from one design system searched in another. All five came back as `weak` with the "no confident match" line, so the agent is not nudged into reusing the wrong thing. The flip side: when a component has few distinctive features, the right file can also come back as `weak`, so treat `weak` as "check it", not as "wrong".

## FAQ

### Why not just send a screenshot of the component?
A screenshot has no text to search for, no class names and no exact colors, so the agent has to guess what the component is and where it lives. The element on the page gives Mokt all three.

### Does this work with any project?
Yes. React, Vue, Svelte, Angular, Tailwind, CSS modules and plain CSS all work, with any folder layout.

### Does Mokt change my project files?
No. `similar` only reads your folder and answers with file paths. Your agent decides what to edit.


## Source

26 components and 5 traps from Mantine, Radix Themes and shadcn/ui at fixed commits, picked on their live documentation pages. Mokt 1.1, December 2026.
