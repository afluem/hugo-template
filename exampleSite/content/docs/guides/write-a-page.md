---
title: Write a page
weight: 2
description: Front matter, headings, links, code blocks and the voice of an Afluem documentation page.
---

## Front matter

Every page starts with three fields:

```yaml
---
title: Probe a server
weight: 2
description: Run one probe against an SMTP server and read each line of the result.
---
```

`description` is one sentence that says what the page gives the reader. It is
the summary under the title in search engines, the line for the page in
`llms.txt`, and the text a link preview shows. [Front matter](../../reference/front-matter/)
lists the other fields.

## Headings

The title is the only first-level heading. Sections start at `##`, and a
level is never skipped. Headings are in sentence case; a guide's title
starts with a verb. The table of contents on the right lists `##` and
`###`.

## Links

Link to another page with a path relative to the current one:

```markdown
[the exit codes](../../reference/exit-codes/)
```

A link to a page or a heading that does not exist stops the build and names
both. Link to a heading with its id, the heading in lowercase with hyphens:
`../../reference/exit-codes/#timeouts`.

## Code

Fence every command and every output, and name the language. A command the
reader runs is `bash`. Output is `text`.

````markdown
```bash
smtpcheck smtp.example.com:587
```
````

Add a file name when the block is the content of a file:

````markdown
```yaml {filename="hugo.yaml"}
title: smtpcheck
```
````

Write a value the reader replaces in uppercase with underscores, such as
`API_KEY`, and say under the block what each one is.

Use reserved names in every example, so nothing a reader pastes reaches a real
system:

| For | Use |
|---|---|
| Domains | `example.com`, `example.net`, `example.org` |
| IPv4 addresses | `192.0.2.0/24`, `198.51.100.0/24`, `203.0.113.0/24` |
| IPv6 addresses | `2001:db8::/32` |

## Voice

- Lead with the object and the observation: "connect timed out after 10s on
  port 25; outbound 25 may be blocked on this network".
- Documentation is exact and does not joke. Wordplay belongs on the home page.
- Tool names are lowercase as written, also at the start of a sentence.
- SMTP commands and extensions are uppercase: EHLO, STARTTLS, AUTH.
- Dates are ISO 8601: `2026-12-28 09:00 UTC`.

## Before you commit

```bash
just docs-build
```

The build stops on a broken link, a shortcode with a missing argument, or any
warning.
