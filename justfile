set shell := ["bash", "-euo", "pipefail", "-c"]

hugo := "github.com/gohugoio/hugo@v0.170.1"
playwright_version := "1.65.1"
playwright_image := "mcr.microsoft.com/playwright:v" + playwright_version + "-noble@sha256:1507cbfc550a63a6b7396791ca4f00df17beb56342d2447b3f106c306f525579"
test_url := "http://127.0.0.1:4390/"

[private]
default:
    @just --list

[doc("Install the pinned dependencies from the lockfile")]
install:
    pnpm install --frozen-lockfile

[doc("Regenerate assets/css/custom.css, the font files and data/afluem/fonts.json from @afluem/tokens and @afluem/ui")]
build:
    node scripts/build.mjs

[doc("Copy the mark and the favicons from a checkout of the design system, for example ../design-system")]
brand design_system:
    cp "{{ design_system }}/packages/brand/assets/mark.svg" static/images/logo.svg
    cp "{{ design_system }}/packages/brand/assets/mark.svg" static/favicon.svg
    cp "{{ design_system }}"/packages/brand/assets/favicons/* static/

[doc("Format and fix lint in place")]
fmt:
    pnpm exec biome check --write .

[doc("Serve the example site on http://localhost:1313/ and rebuild on change")]
dev:
    cd exampleSite && go run {{ hugo }} server

[doc("Build the example site into exampleSite/public the way the tests read it: no Git dates, served from 127.0.0.1")]
site:
    cd exampleSite && HUGO_ENABLEGITINFO=false go run {{ hugo }} --gc --minify --cleanDestinationDir --panicOnWarning --printPathWarnings --baseURL {{ test_url }}

[doc("Build the example site into exampleSite/public as it is published, with its Git dates and its own address")]
pages:
    cd exampleSite && go run {{ hugo }} --gc --minify --cleanDestinationDir --panicOnWarning

[doc("Build the starter against this checkout, to prove that what a new site copies still builds")]
starter:
    #!/usr/bin/env bash
    set -euo pipefail
    tmp="$(mktemp -d)"
    trap 'rm -rf "$tmp"' EXIT
    cp -R starter/. "$tmp/"
    cd "$tmp"
    go mod edit -require github.com/afluem/hugo-template@v0.0.0 -replace "github.com/afluem/hugo-template={{ justfile_directory() }}"
    go run {{ hugo }} mod tidy
    HUGO_ENABLEGITINFO=false go run {{ hugo }} --gc --minify --panicOnWarning --quiet
    test -f public/llms.txt && test -f public/docs/quickstart.md

[doc("Lint, generated files up to date, the example site and the starter built with warnings as errors, and the checks on the built pages")]
check:
    pnpm exec biome ci .
    node scripts/build.mjs --check
    just site
    node scripts/check-site.mjs exampleSite/public {{ test_url }}
    just starter

[doc("Compare every page of the example site with its reference screenshot and run axe, in the pinned Playwright container (needs Docker)")]
visual *args: site
    test "$(node -p "require('./node_modules/@playwright/test/package.json').version")" = "{{ playwright_version }}" || { echo "visual: @playwright/test and playwright_version in the justfile differ; update both and the image digest"; exit 1; }
    docker run --rm --init --ipc=host --platform linux/arm64 -v "$PWD":/work -w /work -e HOME=/tmp -e CI=1 --user "$(id -u):$(id -g)" {{ playwright_image }} node node_modules/@playwright/test/cli.js test {{ args }}

[doc("Rewrite the reference screenshots after an intended visual change; review the image diff before committing")]
visual-update: (visual "--update-snapshots")

[doc("Everything CI runs: check, then the page screenshots and axe")]
check-ci: check visual
