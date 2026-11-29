---
title: Quickstart
weight: 2
description: Start a documentation site inside a tool's repository and see it on localhost in five minutes.
---

You need [Go](https://go.dev/dl/) 1.27 or later and Git. Hugo runs through
`go run`, so there is nothing else to install.

{{% steps %}}

### Copy the starter

From the root of the tool's repository:

```bash
git clone --depth 1 https://github.com/afluem/hugo-template /tmp/hugo-template
cp -R /tmp/hugo-template/starter docs
cd docs
```

### Name the site

Set the module path in `go.mod` to the path of the `docs` directory in your
repository, then fetch the template:

```bash
go mod edit -module github.com/example/tool/docs
go run github.com/gohugoio/hugo@v0.170.1 mod get github.com/afluem/hugo-template@latest
```

In `hugo.yaml`, change `baseURL`, `title`, `params.description` and the two
GitHub addresses.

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

### Write the first page

Replace the text of `content/docs/quickstart.md` with the shortest path from
nothing to a first result with your tool. [Structure a site](../guides/structure/)
says what belongs in each section.

### Publish

[Deploy to GitHub Pages](../guides/deploy/) has the workflow.

{{% /steps %}}
