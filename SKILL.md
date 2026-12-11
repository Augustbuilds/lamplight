---
name: lamplight
description: Build calm, editorial personal portfolio sites — serif headlines, warm paper tones with a dark twin, illustrated project covers and one config file that holds every word.
---

# Lamplight

A Lamplight site reads like a well-set personal page, not a template. It feels warm and quiet, with type doing most of the work. Someone can learn who you are, what you've made and how to reach you in under a minute. Every word lives in one file, so the owner never has to touch the layout.

## The look

- **Type:** headings in an upright, slightly literary serif (Newsreader, falling back to Georgia). Body text in a clean grotesque (Geist, falling back to system UI) at 16 px with 1.65 line height. Small labels and dates in Geist Mono.
- **Colour:** warm paper `#f7f5ef` and ink `#221d17` in light mode, with a dark twin of `#141210` and `#ece4d6`. Write every token with CSS `light-dark()` so both themes come from one rule. One restrained accent, `#ff7a45`, for focus rings and small highlights. Alternate palettes, such as a cool blue, swap only the tokens.
- **Surfaces:** soft cards one step off the page colour, thin hairline borders and rounded corners around 12–16 px. Avoid heavy shadows.
- **Covers:** each project gets an illustrated cover — a simple drawn or SVG scene in the palette — rather than a screenshot crammed into a card.

## Structure

1. An author introduction: name, one honest paragraph, a portrait and the local time.
2. Selected projects as cards: cover, name, one line, status and a link.
3. Experience as a quiet timeline, with dates in mono.
4. Writing or notes, if there are any.
5. Contact: an email with a copy button, and social links.

The content column is `min(91%, 1120px)`. Sections are separated by space, not decoration.

## Behaviour

- A theme toggle (light, dark, system), remembered on the device.
- A command palette on ⌘K or Ctrl+K that jumps to any section or project.
- Fully usable with a keyboard: visible focus, a skip link and real buttons and links.
- On small screens the project grid stacks, and nothing scrolls sideways.
- No framework and no build: static HTML, CSS and one small script.

## One file to edit

`config.js` holds the name, bio, links, projects, experience and notes. Bios support `**bold**` and `==highlight==`. Delete a list and its section disappears. That is the product: someone can make it theirs in ten minutes.

## Build it

The template lives in its own repository: [Augustbuilds/lamplight](https://github.com/Augustbuilds/lamplight). Click *Use this template*, edit `config.js` and deploy the folder to any static host.

## Before you ship

- Both themes pass contrast checks.
- Every project cover sits in the palette.
- The site works with JavaScript off for its main content, or tells the visitor clearly why not.
- ⌘K finds every section.
- Nothing in the layout has to change to add a project.

## Prompts

Deliver each layout prompt as branded JSON with brand, author, flavour, title and prompt fields. Keep the flavour set to "Lamplight" and give each new example its own title. See [Portfolio layout](examples/portfolio/portfolio.json).
