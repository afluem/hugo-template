<img alt="Afluem" src="static/images/logo.svg" width="48" height="48">

# hugo-template

The Hugo template for the documentation of Afluem's small tools, built on
[Hextra](https://imfing.github.io/hextra/). Read the
[documentation](https://afluem.github.io/hugo-template/).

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

## Develop

```
just install
just dev
just check
```

[Contributing](.github/CONTRIBUTING.md) | [Security](.github/SECURITY.md) |
[Apache-2.0](LICENSE)

The fonts in `assets/fonts` are under the SIL Open Font License 1.1.
