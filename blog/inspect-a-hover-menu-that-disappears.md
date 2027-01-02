# How to inspect a hover menu or tooltip that disappears when you move the mouse

2027-01-02 · https://mokt.dev/blog/inspect-a-hover-menu-that-disappears/

Open the menu, keep the mouse on it and press **Alt+Shift+Z** (Option+Shift+Z on a Mac) with the [Mokt extension for Chrome](https://mokt.dev/extension/). The page freezes with the menu open. Move the mouse wherever you like: the menu stays until you unfreeze it.

## Why it disappears

A hover menu lives only while the mouse is over it. You move to take a screenshot or to open the developer tools, the mouse leaves, and the menu closes. Tooltips, previews on cards and messages that hide after three seconds behave the same way.

## What it looks like

This is a demo page. The "Product" menu opens on hover. The mouse has already left it, but the menu is still there, because **Freeze** is on:

![A hover menu stays open while the page is frozen](/img/freeze-hover-menu.webp)

While the page is frozen:

- the hover stays where it was;
- timers, animations and videos stop, and continue from the same place later;
- the page doesn't react to the mouse or keyboard, so nothing closes by accident.

## How to do it

1. **Install the [Mokt extension](https://mokt.dev/extension/).** It's free and needs no account.
2. **Open the menu or tooltip** on the page as usual.
3. **Press Alt+Shift+Z** without moving the mouse away. The Mokt menu appears by itself, with Freeze switched on.
4. **Do what you need.** Take a PNG with **Screenshot**, or point your AI agent at the menu with **Share with AI**.
5. **Unfreeze** with the same keys, or close the Mokt menu.

While the page is frozen, Chrome shows a bar saying that Mokt is debugging the browser. This is how the extension holds the hover. The bar goes away after you unfreeze.

## Without an extension

Chrome DevTools can do part of this:

- **The menu is made with CSS `:hover`.** Select the element in the Elements panel, click **:hov** and turn on **:hover**.
- **The menu closes when the page loses focus.** Open the Rendering tab and turn on **Emulate a focused page**.
- **The menu is opened by a script.** Open the Sources panel, then open the menu and press **F8** (**Cmd+\** on a Mac) to pause the page.

This costs nothing and is enough if you know which case you have. Freeze is handy when you don't want to find out.

## Ask your agent instead

If your AI agent has a browser tool, you may not need to catch anything:

> Open this page, hover "Product" in the header and take a picture of the menu.

For a whole page, [ask for all the states at once](https://mokt.dev/blog/capture-every-state-of-a-website/).

## FAQ

### How do I keep a hover menu open in Chrome?

Freeze the page while the menu is open, for example with Alt+Shift+Z in the Mokt extension. In DevTools, turn on :hover for the element with the :hov button.

### How do I take a screenshot of a tooltip?

Open the tooltip, freeze the page, then take the screenshot. The tooltip stays in place.

### Can I freeze an animation at the right moment?

Yes. Freeze stops CSS and script animations and videos where they are. It's hard to hit an exact frame by hand, so try a few times.

### Does freezing change the site?

No. It happens only in your tab and ends when you unfreeze or close it.

## Source

The picture shows our own demo page with the Mokt extension 1.0.4, taken on 2 January 2027. Mokt is our own tool.
