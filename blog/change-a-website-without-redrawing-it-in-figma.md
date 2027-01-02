# How to change the design of a live website without redrawing it in Figma

2027-01-02 · https://mokt.dev/blog/change-a-website-without-redrawing-it-in-figma/

If the page already exists, you don't have to redraw it to change it. Open it in the browser, point your AI agent at the element, and ask for the change. The agent tries it on the live page and shows you a picture. When you like it, the same agent puts the change into your code.

## Why redraw a page that already exists

The usual way to change one card on a working site has a lot of steps. You rebuild the card in a design tool, or look for an old file that no longer matches the site. You change it there. Then someone carries the change back into the code by hand, and checks that nothing got lost.

The browser already has everything that card is made of: the real font, the real text, the real width on a phone. For a small change to an existing page, that is a better starting point than a copy of it.

## A real example from this site

Our [benchmark page](https://mokt.dev/benchmark/) has a table with times. On a phone it was hard to read. "4 min 38 s (2 min 45 s to 8 min 14 s)" broke into up to six lines, row after row.

In a drawing this is easy to miss, because you draw one tidy row. On the real page, with real numbers and a real phone width, you see it at once.

The request to the agent can be this short:

> Open mokt.dev/benchmark at phone width. The times in the table break into many lines. Put the range on its own line under the time, smaller and lighter. Show me before and after.

The agent opened the page in Mokt, tried the change there and took both pictures:

![The same table on a phone before and after the change](/img/table-before-after.webp)

The table became 2.5 times shorter: 683 px instead of 1675 px. Up to this point nothing on the site had changed: it was a try in the agent's own browser. Then the same change went into the page's code, and the table on the site looks like the right picture now.

## How to do it on your site

1. **Connect Mokt to your agent.** Claude Code, Codex, Cursor and others work. Setup is on the [main page](https://mokt.dev/).
2. **Show the element.** With the [Chrome extension](https://mokt.dev/extension/), click **Share with AI**, pick the element and paste the result into your agent. Or just name the page and the element in words.
3. **Ask for the change.** Say what bothers you, as you would to a colleague: "this is hard to read on a phone", "make a dark version", "the button gets lost".
4. **Look and correct.** Ask for before and after, and for the phone width too. Changing your mind here costs nothing.
5. **Put it into the code.** Ask the agent to make the same change in your project, and to compare the result with the version you liked.

## What you need for the last step

A change in the browser lives until the page reloads. To keep it, the agent needs the source code of the site. If you have the project on your computer, the agent can do it right away. If you don't, give the before and after pictures and the changed styles to the person who does.

## How a product designer can go straight to code in a team

Product designers ask how to set this up in a team: design with AI right in the code, around Figma or together with it. Writing the code is often the easier part. The harder one is not to surprise the developers. An order that keeps everyone in the loop:

1. **Start with changes to existing pages.** Spacing, states, a card that breaks on a phone. They are small and easy to check.
2. **Agree on the look on the live page.** The designer tries the change there and shows before and after, not a drawing of it.
3. **Hand over something a developer can review.** That is before, after and exact styles, or a pull request like any other.
4. **Use the components the team already has.** Ask the agent to [find the same component in your code](https://mokt.dev/blog/find-the-same-component-in-your-code/) before it writes a new one.
5. **Leave the decision with the developers.** What goes into the product is still their call.

Figma stays for the work it is good at, and the two don't exclude each other.

## When a design tool is still the better place

- You are starting something new and there is no page yet.
- You want to put ten different directions side by side.
- Your team discusses and approves designs there.

For a change to a page that already works, start from the page.

## FAQ

### Can I change a website's design without Figma?

Yes, if the page already exists. An AI agent with a browser tool such as Mokt can try the change on the live page and show you before and after. To keep the change, the agent needs access to the site's code.

### Can a product designer skip Figma and design in code with AI?

For changes to pages that already exist, yes. The designer tries the change on the live page with an AI agent and hands the developers a pull request or before and after with exact styles. For new screens and for comparing many directions, a design tool is still handy.

### Do I need to know CSS?

No. You say what bothers you and look at the result. The agent writes the styles.

### Will my visitors see the changes while I try them?

No. The try happens only in the browser on your computer. Visitors see a change after it goes into the code and the site is published.

### Can I try a change on a site that isn't mine?

You can try it in your own browser, for example to study how a page is built. It changes nothing on that site. Don't publish someone else's design as your own.

## Source

The example was made on mokt.dev/benchmark on January 2, 2027, with Mokt MCP 1.1.5, at 390 px width.
