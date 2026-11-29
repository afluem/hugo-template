---
title: Quickstart
weight: 2
description: Start a documentation site inside a tool's repository and see it on localhost in five minutes.
---

You need [Go](https://go.dev/dl/) 1.27 or later. Hugo runs through `go run`,
so there is nothing else to install.

{{% steps %}}

### Create the site

From the root of the tool's repository, create `docs` and give it a module
path, the path of the `docs` directory in your repository:

```bash
mkdir docs && cd docs
go run github.com/gohugoio/hugo@v0.170.1 mod init github.com/example/tool/docs
```

### Import the template

Write `hugo.yaml`:

```yaml {filename="hugo.yaml"}
_merge: deep

baseURL: https://example.github.io/tool/
title: tool
locale: en-US

module:
  imports:
    - path: github.com/afluem/hugo-template

params:
  description: One sentence that says what tool does and its scope.
```

Then fetch the template, which pins its version in `go.mod`:

```bash
go run github.com/gohugoio/hugo@v0.170.1 mod get github.com/afluem/hugo-template@latest
```

### Write the first page

```markdown {filename="content/docs/_index.md"}
---
title: Introduction
---

What tool is, in one paragraph.
```

[Structure a site](../guides/structure/) says what belongs in each section.

### Run it

```bash
go run github.com/gohugoio/hugo@v0.170.1 server
```

Open `http://localhost:1313/`. The page reloads when a file changes.

### Add the recipes

In the `justfile` at the root of the repository, so the Hugo version is
written once:

```just {filename="justfile"}
hugo := "github.com/gohugoio/hugo@v0.170.1"

[doc("Serve the documentation on http://localhost:1313/")]
docs:
    cd docs && go run {{ hugo }} server

[doc("Build the documentation into docs/public; a warning is an error")]
docs-build:
    cd docs && go run {{ hugo }} --gc --minify --panicOnWarning
```

### Publish

[Deploy to GitHub Pages](../guides/deploy/) has the workflow.

{{% /steps %}}

The [starter](https://github.com/afluem/hugo-template/tree/main/starter) is a
complete site to copy from: the menus, `params.llms`, a home page, the four
sections and a `.gitignore`.
