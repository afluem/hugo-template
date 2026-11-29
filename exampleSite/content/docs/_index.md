---
title: Introduction
weight: 1
description: What hugo-template is, what a site gets from it, and what it leaves out.
---

hugo-template is a Hugo module for documentation sites. A tool's repository
imports it and keeps three things: a configuration file, a `go.mod` and its
Markdown content. The layouts, the styles, the fonts and the components come
from the module.

It is built on [Hextra](https://imfing.github.io/hextra/), which provides the
page shell, the sidebar, search and the Markdown extensions. hugo-template
adds the Afluem design system on top, a set of components for command-line
tools, defaults for every setting, and the outputs that AI agents read.

## What a site gets

| Part | Where it comes from |
|---|---|
| Page shell, sidebar, table of contents, search | Hextra v0.13.0 |
| Colors, type and spacing in both themes | `@afluem/tokens` |
| Install line, receipt, note, status and rubber stamp | `@afluem/ui`, through [components](reference/components/) |
| Bricolage Grotesque, IBM Plex Sans and IBM Plex Mono | Font files inside the module, served by the site |
| `llms.txt` and a Markdown version of each page | Output formats set by the module |
| The mark, the favicons and the web manifest | `@afluem/brand` |

## What it leaves out

- Versioned documentation. A small tool documents its latest release.
- A blog, tags and comments.
- Analytics. Nothing the template adds to a page loads from another origin.
- Diagrams and math. Hextra loads Mermaid and KaTeX from a CDN, so the
  template does not document or style them.
- A Node.js toolchain. A site builds with Hugo and Go only.

## Where to go next

- [Quickstart](quickstart/): a site running on your machine in five minutes.
- [Structure a site](guides/structure/): which page goes where.
- [Configuration](reference/configuration/): every setting a site can change.
