# Security policy

## Reporting a vulnerability

Please report vulnerabilities privately through GitHub: open the
repository's **Security** tab and choose **Report a vulnerability**. A
private report lets a fix ship before the details are public.

Include the file or recipe involved, the input that triggers the problem,
and what it causes.

This is a volunteer project with no guaranteed response time. Reports are
handled as soon as a maintainer can, and fixes are released before details
are published.

## Supported versions

Only the latest release receives fixes.

## Scope

hugo-template ships Hugo layouts, CSS, one script and font files that other
sites build into their pages. In scope:

- a layout or shortcode that writes an argument or front matter value into a
  page without escaping it;
- `assets/js/afluem.js` reading or sending anything beyond the command a
  reader chose to copy;
- a built page that loads a script, style, font or image from another
  origin;
- `scripts/build.mjs` writing outside the repository or fetching anything at
  build time;
- the test server in `exampleSite/tests/serve.mjs` answering on anything but
  127.0.0.1 or serving a file outside `exampleSite/public`, or the container
  image running without its digest;
- a workflow under `.github/workflows` that grants more than the
  permissions it declares, runs code from a pull request with write access,
  or holds `id-token: write` outside the `pages` job, which checks out no
  code.

Out of scope: `markup.goldmark.renderer.unsafe`, which lets a site's own
Markdown contain HTML. A site's content is written by its maintainers.
