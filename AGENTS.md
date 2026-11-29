# AGENTS.md

Rules for agents working in this repository: the Hugo template for the
documentation sites of Afluem's small tools. It is a Hugo module,
`github.com/afluem/hugo-template`, on GitHub as `afluem/hugo-template`.

| Path                     | What                                                                        |
| ------------------------ | --------------------------------------------------------------------------- |
| `hugo.yaml`              | The module: it imports Hextra and sets the defaults every site inherits     |
| `layouts`                | Shortcodes, the head partial, `llms.txt`, the web manifest and the 404 page |
| `src/css`                | Hand-written styles: `hextra.css` maps tokens onto Hextra, `docs.css` is the page |
| `scripts/build.mjs`      | Writes the generated files: `assets/css/custom.css`, `assets/fonts`, `data/afluem` and `static` |
| `assets/js/afluem.js`    | Copy buttons, and the accessibility fixes applied to Hextra at load         |
| `static`                 | The mark and favicons from `@afluem/brand`, written by `just build`         |
| `exampleSite`            | The documentation of this template; also the fixture every test reads       |
| `exampleSite/tests`      | Every page as a test: reference screenshots and axe, run by `just visual`   |
| `starter`                | What a new site copies into its `docs` directory                            |

- A site inherits this module through one import and `_merge: deep`. A
  setting belongs in `hugo.yaml` here when every site wants it, and in the
  site when it names that site.
- Hextra is pinned in `go.mod` and stays an implementation detail: restyle
  it in `src/css` through its `hextra-*` classes and `--hx-*` variables. Do
  not copy a Hextra partial here to change it; `layouts/404.html`,
  `layouts/llms.txt`, `layouts/manifest.webmanifest` (rendered over
  Hextra's `static/site.webmanifest`) and
  `layouts/_partials/custom/head-end.html` are the only layouts this module
  replaces; its own partials live under
  `layouts/_partials/afluem`.
- `assets/css/custom.css`, `assets/fonts`, `data/afluem` and every file in
  `static` are generated and committed, so a site needs no Node.js. Never
  edit them: change `src/css` or the versions of `@afluem/tokens`,
  `@afluem/ui` and `@afluem/brand` in `package.json` (the three move
  together), run `just build`, and commit the result. `just check` stops
  when a generated file is out of date or no longer generated.
- Styles use only `--af-*` variables; a color literal appears only in the
  generated ramp. Classes this module adds start with `afd-`; `af-*` classes
  come from `@afluem/ui` and are never redefined here.
- Nothing in a built page loads from another origin: fonts are files in the
  module, and `scripts/check-site.mjs` stops the build on a script, style,
  image or font from elsewhere.
- A shortcode validates its arguments and stops the build with `errorf` and
  the position. A new shortcode gets a section in
  `exampleSite/content/docs/reference/components.md` in the same change.
- Every page has a Markdown version and is listed in `llms.txt`; the checker
  proves both on each build. `layouts/_partials/afluem/check-links.html`
  stops any site's build on a link to a page, heading or file it does not
  have.
- The example site documents what the module does. A change to a default, a
  shortcode or a rule updates the matching page under `exampleSite/content`
  in the same change, and `starter` when a new site should start with it.
- Documentation voice (the design system's `design.md`): exact, no wordplay,
  reserved names in examples (`example.com`, `203.0.113.0/24`), ISO 8601
  dates, tool names lowercase as written.
- Tool versions are pinned in one place each: Hugo in the `justfile`
  (`hugo`), which the example site's pages repeat; Hextra in `go.mod`; Go in
  `exampleSite/go.mod` and `starter/go.mod`; Node.js in `.nvmrc`, `engines`
  and every workflow. Dependencies are exact versions published at least 14
  days before (`minimumReleaseAge` in `pnpm-workspace.yaml`); `@afluem/*` is
  the one exception, because this repository's owner publishes it.
- Releases come from the commit titles through release-please: a `feat` or
  `fix` that touches the module releases it, and its title is the changelog
  line. Commits that touch only `.github`, `exampleSite` or `starter`
  release nothing. Never edit `CHANGELOG.md` or
  `.release-please-manifest.json`, and never merge the release pull request:
  releasing is the maintainer's action.

Before handing a change back:

```sh
just fmt
just check
just visual      # needs Docker; `just check-ci` runs both
```

`just visual` compares every page of the example site with its reference
screenshot in both themes, the light theme again at 375px, and runs axe for
WCAG 2.2 A and AA. After an intended visual change, run `just visual-update`,
look at the changed images under `exampleSite/tests/__screenshots__` and hand
them back with the change. Never update references to make an unintended
difference pass, and never add a line to
`exampleSite/tests/a11y-exceptions.json` without a reason a reviewer can
check. `@playwright/test`, `playwright_version` and the image digest in the
`justfile` move together.

Commit titles follow Conventional Commits: `<type>(<scope>): <summary>`,
imperative, lowercase, at most 72 characters. Scopes: `theme`, `shortcodes`,
`site`, `starter`.
