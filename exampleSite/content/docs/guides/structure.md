---
title: Structure a site
weight: 1
description: The four kinds of documentation page, what belongs in each, and how the sidebar is ordered.
---

A reader arrives with one of four needs. Each need has its own section, and a
page serves one of them. This is the [Diataxis](https://diataxis.fr/)
framework, reduced to what a small tool needs.

| Section | The reader wants to | A page is |
|---|---|---|
| Quickstart | Get a first result | One page, in steps, with no choices to make |
| Guides | Finish one task | The steps for that task, with the commands |
| Concepts | Understand how it works | Explanation, with no steps to follow |
| Reference | Look something up | Every flag, field or code, in a fixed layout |

Mixing them is the most common fault: a guide that stops to explain, or a
reference that turns into a tutorial. Link to the other page instead.

## Files

```text {filename="docs/content"}
_index.md              the home page
docs/
  _index.md            Introduction: what the tool is and is not
  quickstart.md
  guides/
    _index.md
    one-task.md
  concepts/
    _index.md
  reference/
    _index.md
    cli.md
```

A directory with an `_index.md` is a section in the sidebar. Its pages are
ordered by `weight`, lowest first, then by title.

## Naming

- A guide is named for the task, starting with a verb: "Probe a server",
  "Read a report".
- A concept is named for the thing: "Timeouts", "How a probe works".
- A reference page is named for what it lists: "CLI", "Exit codes".
- File names are the title in lowercase with hyphens. They are the address of
  the page, so renaming one breaks links from other sites.

## One page per failure

When a tool reports failures by code, give each code its own reference page
with the same headings: what it means, what causes it, what to do. A reader
who searches for the code lands on the answer, and so does an agent.
