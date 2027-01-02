# How to capture every state of a page: menus, tabs, hovers and messages

2027-01-02 · https://mokt.dev/blog/capture-every-state-of-a-website/

Ask your AI agent for a list of what is hidden on the page first, and for pictures second. The list comes from the page's own code, so it includes things you would not think to hover. Then the agent opens each one and takes a picture.

## Why states get lost

A page looks finished in a screenshot. Then someone opens the menu, moves the mouse over a button or clicks "Copy", and finds something nobody designed. The same happens when you rebuild a block from a picture: the picture had one state, so the new block has one state.

Going through a page by hand works for five minutes. After that you start to skip things.

## What we found on our own home page

We asked the agent to go through [mokt.dev](https://mokt.dev/):

> Open mokt.dev and list everything that is hidden until you hover or click. Don't open anything yet.

Mokt listed nine places:

- **Seven tabs** in the block about what an agent can do. Only the first one is visible in a screenshot.
- **One folded block**, "Or do it yourself", with the install commands.
- **One hover state**, on the big button that copies the install prompt.

Then we asked for pictures of that button:

> Take a picture of the install prompt at rest, on hover and right after a click.

![The same button at rest, on hover and after a click](/img/states-of-one-button.webp)

On hover the block gets lighter. After a click, "Copy prompt" turns into "Copied". A screenshot of the page shows only the first of the three.

**The list was not complete.** It left out the three tabs above the button: Claude Code, Codex, and Gemini with Antigravity. We knew about them, so we added them ourselves. Read the list and add what you know about your page.

## How to do it on your page

1. **Ask for the list.** Use the first prompt above with your address. A local address works too.
2. **Add what is missing.** You know the product: an empty list, a wrong password, a full cart, a long name.
3. **Ask for pictures.** Name the states and the widths, for example 390 and 1440.
4. **Look through them in a row.** Side by side, a missing hover or a jumping layout is easy to see.
5. **Ask for fixes, then for the same pictures again.**

The prompt for step 3:

> Take a picture of each state from the list at 390 and 1440 px. If a state doesn't open, say so, don't skip it.

The last sentence matters. Without it you may get a picture of the page at rest with the name of a menu on it.

## States that need your help

Some states don't open with a click. An empty list needs an account with no data. An error needs a wrong value or a server that doesn't answer. Tell the agent how to get there, or let it use a test version of your site.

Be careful with buttons that do something real: pay, delete, send. Ask the agent not to press them on a live site.

## FAQ

### How do I take a screenshot of a hover state?

Ask an AI agent with a browser tool such as Mokt to move the mouse over the element and take a picture. To do it by hand, [freeze the page](https://mokt.dev/blog/inspect-a-hover-menu-that-disappears/) while the hover is visible.

### Can an AI agent find hidden menus and tooltips?

Many of them. It reads the page's styles and markup and sees what changes on hover and what opens. It can miss things that only a script knows about, so check the list.

### Which states should a designer check?

At least these: at rest, hover, keyboard focus, pressed, disabled, loading, empty, error, and a very long text.

### Can I keep the states as working pages?

Yes. Mokt can also save each state as an HTML file, so you can open it later and measure it.

## Source

The example was made on mokt.dev on 2 January 2027 with Mokt MCP 1.1.5 at 1440 px. Mokt is our own tool.
