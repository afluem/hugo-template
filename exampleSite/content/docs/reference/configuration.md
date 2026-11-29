---
title: Configuration
weight: 1
description: Every setting of a site's hugo.yaml - the ones a site must set, the defaults the template sets, and how to change them.
---

A site's `hugo.yaml` holds what is true of that site only. The template sets
the rest, and any default can be set again in the site.

## A complete file

```yaml {filename="hugo.yaml"}
_merge: deep

baseURL: https://example.github.io/tool/
title: tool
locale: en-US
enableRobotsTXT: true
enableGitInfo: true

module:
  imports:
    - path: github.com/afluem/hugo-template

menu:
  main:
    - name: Docs
      pageRef: /docs
      weight: 1
    - name: Search
      weight: 2
      params:
        type: search
    - name: GitHub
      weight: 3
      url: https://github.com/example/tool
      params:
        icon: github

params:
  description: One sentence that says what the tool does and its scope.
  editURL:
    enable: true
    base: https://github.com/example/tool/edit/main/docs/content
```

## Set by the site

| Setting | Required | What it does |
|---|---|---|
| `_merge: deep` | Yes | Lets the template's defaults for `outputs` and `markup` reach the site |
| `baseURL` | Yes | The address the site is served from, with the trailing slash |
| `title` | Yes | The name beside the mark and in every page title |
| `locale` | Yes | The language of the site, as `en-US` |
| `module.imports` | Yes | The template, and nothing else |
| `params.description` | Yes | The meta description of the home page and the summary line of `llms.txt` |
| `enableGitInfo` | No | Dates the "Last updated" line of each page from Git |
| `enableRobotsTXT` | No | Publishes `robots.txt` |
| `menu.main` | No | The links in the bar on top |
| `menu.sidebar` | No | Extra links at the end of the sidebar |
| `params.editURL` | No | The "Edit this page" link under the table of contents |
| `params.llms` | No | The text for agents in `llms.txt`: `summary`, `instructions`, `links` |

## Set by the template

| Setting | Default | What it does |
|---|---|---|
| `outputs.home` | `[html, llms, manifest]` | Publishes `llms.txt` and `site.webmanifest` |
| `outputs.page` | `[html, markdown]` | Publishes a Markdown version of each page |
| `outputs.section` | `[html, rss, markdown]` | The same for a section |
| `markup.highlight.noClasses` | `false` | Colors code with classes, so both themes work |
| `markup.goldmark.renderer.unsafe` | `true` | Allows HTML in Markdown, which the home page uses |
| `markup.goldmark.extensions.typographer.disable` | `true` | Keeps quotes and dashes as typed |
| `params.theme.default` | `system` | Follows the reader's system theme |
| `params.theme.displayToggle` | `true` | Shows the theme switch |
| `params.search.enable` | `true` | Full-text search in the browser, with no service |
| `params.displayUpdatedDate` | `true` | Shows "Last updated" when the date is known |
| `params.dateFormat` | `2006-01-02` | ISO 8601 dates |
| `params.highlight.copy.enable` | `true` | A copy button on each code block |
| `params.page.contextMenu.enable` | `true` | The page menu: copy or open the Markdown version |
| `params.externalLinkDecoration` | `true` | Marks links that leave the site |
| `params.footer.displayPoweredBy` | `false` | No theme credit in the footer |
| `params.afluem.checkLinks` | `true` | Stops the build on a link to a page, heading or file the site does not have |
| `disableKinds` | `[taxonomy, term]` | No tag or category pages |

## Change a default

Set the same key in the site. The site's value wins:

```yaml {filename="hugo.yaml"}
params:
  theme:
    default: light
```

## Tool versions

| Tool | Version | Where it is pinned |
|---|---|---|
| Hugo | v0.170.1 | The `go run` line in your `justfile` and workflow |
| Go | 1.27 | `go.mod` |
| Hextra | v0.13.0 | The template's `go.mod` |
