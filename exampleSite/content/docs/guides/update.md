---
title: Update the template
weight: 5
description: Move a site to a new release of hugo-template and check the result before it is published.
---

A site pins one release of the template in `go.mod`. Nothing changes until
you move the pin.

## Move to the latest release

```bash
cd docs
go run github.com/gohugoio/hugo@v0.170.1 mod get -u github.com/afluem/hugo-template
go run github.com/gohugoio/hugo@v0.170.1 mod tidy
```

`go.mod` and `go.sum` change. Commit both.

## Move to one release

```bash
go run github.com/gohugoio/hugo@v0.170.1 mod get github.com/afluem/hugo-template@v0.2.0
```

## Check the result

```bash
go run github.com/gohugoio/hugo@v0.170.1 server
```

Read the [changelog](https://github.com/afluem/hugo-template/blob/main/CHANGELOG.md)
for the releases in between. Before 1.0 a minor release can change a
component's markup or a setting's name; the changelog says how to migrate.

## Change something for one site

A file in the site wins over the same file in the template. To change a
component for one site, copy it from the template to the same path under the
site and edit the copy:

```text
docs/layouts/_shortcodes/install.html
```

The copy no longer follows the template. For a change every site should get,
open an issue on the template instead.
