# How to check that a website matches the design when your AI agent says it's done

2027-01-02 · https://mokt.dev/blog/check-a-website-against-the-design/

Don't ask the agent whether the page matches the design. Give it the design as a picture, give it the page, and ask for a list of differences with numbers. Then you decide which ones to fix and which ones to keep.

## Why "it's done" is not enough

An agent that wrote the page is easy to convince that the page is fine. It looks at a screenshot, sees the same blocks in the same order, and says it's done. A font size that is 2 px off, a slightly different grey or a header that moved down are hard to see that way. You find them later, by eye, one by one.

A comparison works differently. It puts the two pictures side by side, goes over the whole page and names every place that differs.

## A real check of our own page

We [changed a table on our benchmark page](https://mokt.dev/blog/change-a-website-without-redrawing-it-in-figma/) after trying the change in the browser first. So we had a picture of the page with the change we liked, and the page that went live. We asked the agent to compare them:

> Compare this picture with mokt.dev/benchmark at 390 px width. List what differs, biggest first.

The page is 8,586 px tall on a phone. Mokt went over all of it and found three real differences:

- **The table header moved down by 24 px.** In the code we aligned it to the bottom, and in the picture it was at the top.
- **The small grey text got darker:** `#646462` became `#5e5d59`. We had used the site's own grey instead of a see-through black.
- **The note under the table had different words.** It used to say the range is in brackets, and there are no brackets any more.

It also marked a few list bullets, where the edge was drawn slightly differently. That is not a design difference.

![The table header in the picture we liked, left, and on the live page, right](/img/design-check-header.webp)

None of the three was a mistake this time, so we kept them. But nobody had mentioned the first two. We learned about them from the list, not from a visitor.

## How to do it with your page

1. **Export the design as a PNG.** From Figma or any other tool, the whole page, at the width you want to check, for example 390 or 1440.
2. **Give the agent the picture and the page address.** A local address such as `http://localhost:3000` works too.
3. **Ask for differences, not for an opinion.** A request you can copy is below.
4. **Go through the list yourself.** Some differences are mistakes, some are decisions. Tell the agent which is which.
5. **Ask it to fix the mistakes and compare again.** Start from the top of the page: one missing block moves everything below it.

The request for step 3:

> Compare design.png with http://localhost:3000 at 1440 px width. List what differs, with values. Don't fix anything yet.

## What a picture can't tell you

A picture shows one width and one state. It says nothing about hover, open menus, error messages or other screen sizes. Check those separately: ask the agent to open each state and take a picture of it.

Sizes and colors are also measured from the pixels of the picture. If the original is a live page and not a picture, compare the two pages directly. Then the agent reads the exact font, size and color from both.

## FAQ

### Can an AI agent compare a website with a Figma design?

Yes. Export the design from Figma as a PNG and give it to an agent with a tool that compares pictures with pages, such as Mokt. The agent returns a list of places that differ, with sizes, positions and colors.

### Does the page have to match the design exactly?

No. A list of differences is for making decisions. Real text is longer than in the design, and some changes are made on purpose. What matters is that you know about them.

### Can I check a page that isn't published yet?

Yes. Mokt runs on your computer, so it opens local addresses such as localhost.

### Why not just look at two screenshots?

For one small block that is often enough. On a long page, small shifts and close colors are easy to miss, for people and for AI models.

## Source

The check was made on mokt.dev/benchmark on January 2, 2027, with Mokt MCP 1.1.5, at 390 px width. Mokt is our own tool.
