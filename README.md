<img alt="Afluem" src="static/images/logo.svg" width="48" height="48">

# hugo-template

The Hugo template for the documentation of Afluem's small tools: one module
import gives a site the Afluem design system, search, a Markdown version of
every page and an `llms.txt`.

A site keeps a `hugo.yaml`, a `go.mod` and its content. Layouts, styles,
fonts and components come from this module, which is built on
[Hextra](https://imfing.github.io/hextra/) v0.13.0 and on `@afluem/tokens`
and `@afluem/ui`. A site builds with Hugo and Go; it needs no Node.js.

[Documentation](https://afluem.github.io/hugo-template/) |
[Quickstart](https://afluem.github.io/hugo-template/docs/quickstart/) |
[Configuration](https://afluem.github.io/hugo-template/docs/reference/configuration/) |
[Components](https://afluem.github.io/hugo-template/docs/reference/components/)

```
$ go run github.com/gohugoio/hugo@v0.170.1 --gc --minify --panicOnWarning
Start building sites …

 Pages            │ 41
 Static files     │ 10

Total in 127 ms
```

## Install

From the root of a tool's repository, with Go 1.27 or later:

```
git clone --depth 1 https://github.com/afluem/hugo-template /tmp/hugo-template
cp -R /tmp/hugo-template/starter docs
cd docs
go mod edit -module github.com/example/tool/docs
go run github.com/gohugoio/hugo@v0.170.1 mod get github.com/afluem/hugo-template@latest
go run github.com/gohugoio/hugo@v0.170.1 server
```

## Use

A site's `hugo.yaml` starts with `_merge: deep` and imports this module:

```yaml
_merge: deep

baseURL: https://example.github.io/tool/
title: tool
locale: en-US

module:
  imports:
    - path: github.com/afluem/hugo-template

params:
  description: One sentence that says what the tool does and its scope.
```

Pages are Markdown under `content/docs`, in four sections: a quickstart,
guides, concepts and a reference. Components are shortcodes:

```
{{< install command="brew install example/tap/tool" >}}
```

## With AI agents

Every site publishes `/llms.txt` and a Markdown version of each page, linked
from the page with `rel="alternate" type="text/markdown"`. The text an agent
reads first is set in `params.llms` (`summary`, `instructions`, `links`).

## Scope

- Documentation for one tool: its latest release, in English.
- No versioned docs, blog, comments or analytics. A built page loads nothing
  from another origin.
- The look is the Afluem design system; a site changes content and settings,
  not the theme.

## Develop

```
just install
just dev         # the example site on http://localhost:1313/
just build       # regenerate the stylesheet and fonts from @afluem/tokens and @afluem/ui
just check       # lint, generated files, both sites built with warnings as errors, checks on the built pages
just visual      # every page against its reference screenshot, plus axe (needs Docker)
```

Requires Go 1.27, Node.js 26, pnpm 12 and `just`.

## Project

Pre-release: component markup and setting names may change before v1.0.
[Contributing](.github/CONTRIBUTING.md) | [Security](.github/SECURITY.md) |
[Apache-2.0](LICENSE)

Fonts (Bricolage Grotesque, IBM Plex Sans, IBM Plex Mono) come from the
fontsource packages under the SIL Open Font License 1.1 and are served by
each site.
