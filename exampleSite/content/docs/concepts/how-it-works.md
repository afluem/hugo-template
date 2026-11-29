---
title: How it works
weight: 1
description: The three layers of a site built on hugo-template, how Hugo merges them, and what is generated.
---

A site is three layers. Hugo looks for every file in the site first, then in
hugo-template, then in Hextra, and uses the first one it finds.

| Layer | Holds | Changes when |
|---|---|---|
| The site | `hugo.yaml`, `go.mod`, `content/` | You write documentation |
| hugo-template | Styles, fonts, components, defaults, `llms.txt` | You update the template |
| Hextra | Page shell, sidebar, search, Markdown extensions | The template moves to a new Hextra |

## One import

The site imports one module:

```yaml {filename="hugo.yaml"}
_merge: deep

module:
  imports:
    - path: github.com/afluem/hugo-template
```

hugo-template imports Hextra itself, at the version it was tested with. A site
never names Hextra.

`_merge: deep` is what lets the template set defaults. Without it Hugo takes
`params` from a module but not `outputs` or `markup`, and the site would have
to repeat them.

## What is generated

The stylesheet is built from the published design system, not written by
hand:

1. `@afluem/tokens` gives the value of every token in both themes.
2. `@afluem/ui` gives the components. The build keeps the ones for public
   pages and leaves the console out.
3. `src/css` in the template maps the tokens onto Hextra and sets the layout
   of a documentation page.

The result is one file, `assets/css/custom.css`, committed in the template.
The font files come from the same packages, and the mark and the favicons
from `@afluem/brand`. A site downloads all of them with the module, so it
needs no Node.js.

The web manifest, `site.webmanifest`, is rendered for each site: its name is
the site's `title` and its color is the `surface` token.

## Themes

Hextra puts `dark` or `light` on the `html` element and remembers the choice.
The generated stylesheet defines the light tokens on `:root` and the dark
tokens under `.dark`, so every Afluem component follows the same switch.

## What a build checks

- A link to a page, a heading or a file that the site does not have is an
  error that names the page and the link. Links to other sites are not
  fetched.
- A component with a missing or unknown argument is an error that names the
  file and the line.
- With `--panicOnWarning`, a warning is an error.
