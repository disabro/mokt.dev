# How to show your AI agent the exact element on a page instead of describing it

2027-01-02 · https://mokt.dev/blog/show-an-ai-agent-the-exact-element/

Click the element in your browser and paste a pointer to it into the chat. The agent gets the page address and the exact place of the element, so you only have to write what to change. In the Mokt Chrome extension this is the **Share with AI** button.

## Why describing an element is hard

Look at the install section on [our own site](https://mokt.dev/#start). It has two commands, and each one has a button called "Copy". The page's code has six buttons like that, because every agent has its own tab with commands.

Now try to ask for a change to one of them: "the Copy button, the second one, no, in the Claude tab, under the text". You know exactly which one you mean. The agent has to guess.

A screenshot helps only partly. It shows how the button looks, but not where it is in the page.

## What pointing looks like

Here the second button is picked in the browser:

![The second Copy button is picked on the page](/img/share-with-ai-pick.webp)

And this is what goes to the clipboard:

```
Mokt pointer · https://mokt.dev/ · "Mokt — See it. Mokt it." · tab 1161392449
1. button "Copy" · 67×36 · div.end-pane:nth-of-type(2) > details.end-more > div.cmd:nth-of-type(2) > button.btn.cp
```

The first line is the page. The second line is the element: what it is, what it says, its size and its exact place. Nothing else is copied, no page code and no screenshot.

After it you write the request in your own words:

> Make this button show a check mark for two seconds after a click.

## How to do it

1. **Install the [Mokt extension for Chrome](https://mokt.dev/extension/)** and connect it to your agent. The extension shows the steps.
2. **Open the page**, your own site or a local address.
3. **Click Share with AI, then click the element.** If the frame is on the wrong layer, use the arrow keys to go up or down a level.
4. **Need several elements?** Hold Shift and click each one. They get numbers, so you can write "make 1 look like 2".
5. **Paste into the chat and add what you want.**

If your project runs in development mode, the pointer can also include the name of the component and its file. Then the agent goes straight to the right place in the code.

## When words are enough

If the page has one big heading and you want it shorter, just say so. Pointing helps when there are several similar elements, when the thing has no name, or when you would need a whole sentence to explain where it is.

On pages with long rows of identical cards, such as a video grid, the pointer can fit several cards at once. Add the card's title in words there.

## FAQ

### How do I tell Claude Code which element I mean?

Pick it in the browser with a tool that copies a pointer, such as Share with AI in the Mokt extension, and paste it into the chat. It contains the page address and the exact place of the element.

### Is a screenshot not enough?

A screenshot shows how the element looks. It doesn't say where it is in the page or in the code. A pointer does, and it is only a few lines of text.

### Does the extension send my page somewhere?

No. The pointer goes to your clipboard, and you decide where to paste it.

### Does it work with Codex and other agents?

Yes. The pointer is plain text, so you can paste it into any chat. To open the page and look at the element, the agent needs Mokt connected.

## Source

The example was made on mokt.dev on January 2, 2027, with the Mokt extension for Chrome. Mokt is our own tool.
