---
title: Deploy to GitHub Pages
weight: 4
description: The GitHub Actions workflow that builds a site with pinned tools and publishes it to GitHub Pages.
---

## Turn Pages on

In the repository on GitHub: Settings, Pages, Build and deployment, Source:
GitHub Actions.

## Add the workflow

```yaml {filename=".github/workflows/docs.yml"}
name: docs

on:
  push:
    branches: [main]
    paths: ["docs/**", ".github/workflows/docs.yml"]
  pull_request:
    paths: ["docs/**", ".github/workflows/docs.yml"]
  workflow_dispatch:

permissions:
  contents: read

concurrency:
  group: docs-${{ github.ref }}
  cancel-in-progress: true

jobs:
  build:
    runs-on: ubuntu-latest
    timeout-minutes: 15
    steps:
      - uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1
        with:
          fetch-depth: 0
          persist-credentials: false
      - uses: actions/setup-go@d8cbb8045d7f43706b9177cceb36c1f91a6644d5 # v7.1.0
        with:
          go-version-file: docs/go.mod
          cache-dependency-path: docs/go.sum
      - working-directory: docs
        run: go run github.com/gohugoio/hugo@v0.170.1 --gc --minify --panicOnWarning
      - if: github.event_name != 'pull_request'
        uses: actions/upload-pages-artifact@fc324d3547104276b827a68afc52ff2a11cc49c9 # v5.0.0
        with:
          path: docs/public

  deploy:
    if: github.event_name != 'pull_request' && github.ref == 'refs/heads/main'
    needs: build
    runs-on: ubuntu-latest
    timeout-minutes: 10
    permissions:
      pages: write
      id-token: write
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@368f82528645a54fb793d4d04e342629a3f51346 # v5.0.1
```

What each part is for:

- `fetch-depth: 0` gives Hugo the Git history, which dates the "Last updated"
  line of each page.
- A pull request builds the site and stops. Only `main` deploys.
- `--panicOnWarning` turns a warning into a failed build.
- Actions are pinned by commit, with the version beside it.
- The Hugo version is in one place. Keep it equal to the one in your
  `justfile`.

## Set the address

`baseURL` in `hugo.yaml` is the address the site is served from, with the
trailing slash:

```yaml {filename="hugo.yaml"}
baseURL: https://example.github.io/tool/
```
