# How to save one element of a web page as a PNG with a transparent background

2027-01-02 · https://mokt.dev/blog/save-one-element-as-a-png/

Open the [Mokt extension for Chrome](https://mokt.dev/extension/), press **Screenshot** and click the element. You get a PNG of that element alone: its rounded corners and shadow are there, and the page behind it is not. Put it on a slide, in a post or in Figma.

## Why a usual screenshot is not enough

You drag a frame around a card. The corners catch a bit of the page background, the shadow is cut off, and a cookie banner covers the edge. On a slide with another background it all shows. You redo it, or you clean it up in an editor.

## What you get

On this demo page we clicked the middle card:

![One card selected on a page, with a preview of the PNG](/img/screenshot-one-element.webp)

The checkerboard in the preview means that the background is transparent. The shadow around the card is part of the picture. At 2x this card becomes an 832×921 px file.

## How to do it

1. **Install the [Mokt extension](https://mokt.dev/extension/)** and open the page.
2. **Press Alt+Shift+S**, or click Mokt and then **Screenshot**.
3. **Point at the element and click.** The frame shows what will be taken. Use the arrow keys to go a level up or down.
4. **Choose the size.** From 1x to 4x, or an exact width such as 1080 px for a post.
5. **Press Download PNG or Copy.** With Copy, paste the picture straight into Figma or a chat.

Need a part of the page and not one element? Drag a frame instead of clicking.

## How to get a good picture

- **Take it larger than you need.** Text and icons are drawn again at the chosen size, so 3x is sharp and not stretched. Photos on the page don't get more detail than they have.
- **Remove what is in the way first.** **Erase** hides a banner or a chat button until you reload the page.
- **Turn on With background for glass.** A half-transparent block looks empty without what is behind it.
- **Need a menu or a tooltip?** [Freeze the page](https://mokt.dev/blog/inspect-a-hover-menu-that-disappears/) while it's open, then take the picture.

## Without an extension

Chrome DevTools can also take one element: select it in the Elements panel, open the command menu with **Ctrl+Shift+P** (**Cmd+Shift+P** on a Mac) and run **Capture node screenshot**. It cuts a rectangle from the page, so the page background stays in the corners. For a rectangular block that is enough.

## FAQ

### How do I screenshot a single element in Chrome?

With the Mokt extension, press Screenshot and click the element. In Chrome DevTools, select the element and run "Capture node screenshot".

### Can I get a transparent background?

Yes. Mokt saves the element without the page behind it. If the element has its own background color, that color stays.

### How do I make a screenshot for social media in the right size?

Choose an exact width before you save, for example 1080 px. The height follows the element.

### Can I use pictures of someone else's site?

For notes, learning and discussion, usually yes. Before you publish them, check whose design and photos they are, and say where they come from.

## Source

The picture shows our own demo page with the Mokt extension 1.0.4, taken on 2 January 2027. Mokt is our own tool.
