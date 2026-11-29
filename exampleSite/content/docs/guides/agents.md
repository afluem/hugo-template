---
title: Serve AI agents
weight: 3
description: What the site publishes for AI agents - llms.txt and a Markdown version of each page - and how to write the instructions they read first.
---

An agent reading documentation wants text, not a page shell. A site built on
hugo-template publishes both, from the same Markdown files.

## What the site publishes

| Address | Content |
|---|---|
| `/llms.txt` | The site in one file: its description, instructions for agents, and every page with one line |
| `/docs/quickstart.md` | The Markdown source of `/docs/quickstart/`, under its title |
| The page menu beside each title | Copy the page as Markdown, open the Markdown, or open the page in an assistant |

`llms.txt` follows the [llms.txt proposal](https://llmstxt.org/): a title, a
summary in a block quote, then sections of links. Each link points to the
Markdown version of the page.

## Write the instructions

Set them in `hugo.yaml`. Say what an agent gets wrong without being told: how
to install, the one command to run, which field of the output to read first.

```yaml {filename="hugo.yaml"}
params:
  description: Inspect an SMTP server without sending mail.
  llms:
    summary: >-
      smtpcheck connects to one SMTP endpoint, runs the session up to the
      point where mail would be sent, and reports every stage.
    instructions:
      - "Install with Homebrew: `brew install example/tap/smtpcheck`."
      - "Run `smtpcheck host:port --json`. stdout is one JSON object."
      - "Read `failure` first, then `findings[].code`."
    links:
      - name: JSON Schema
        url: https://example.com/schema/report/v1.json
        description: schema_version 1
```

`links` become the Related section, the last one: resources outside the site,
such as an API reference or a schema.

## Write pages an agent can use

- Start each page with what it answers. The `description` is the line the
  agent sees before it decides to fetch the page.
- Put commands and output in fenced blocks with a language. An agent copies
  the block, not the sentence around it.
- Give every failure code its own page, with the cause and the fix.
- Keep one fact in one place and link to it.

## Leave a page out

```yaml
---
title: Internal notes
llms: false
---
```

`llms: false` on a page removes it from `llms.txt`. On a section's
`_index.md` it removes the section.
