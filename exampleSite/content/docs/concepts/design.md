---
title: Design
weight: 2
description: What the Afluem design system decides for a documentation page - type, color, layout and the postal objects.
---

A documentation site belongs to the counter, the public side of the Afluem
design system: warm paper in the light theme, warm charcoal in the dark one,
and one brand color, airmail blue, for links and the primary action.

## Type

| Use | Face | Size and line height |
|---|---|---|
| Page title | Bricolage Grotesque 700 | 32/40 |
| Section heading | IBM Plex Sans 600 | 22/30, on a dashed rule |
| Subsection heading | IBM Plex Sans 600 | 17/26 |
| Body | IBM Plex Sans 400 | 16/28 |
| Code and output | IBM Plex Mono 400 | 13/22 |

## Layout

- A sidebar of 256px, a reading column of at most 720px, and a list of the
  sections of the page on the right.
- Under 768px the sidebar becomes a menu and the list of sections is hidden.
- Tables and code blocks scroll sideways inside the column. The page never
  does.

## Status

Status is never color alone. Each one has an icon and a word:

{{< status status="ok" >}} {{< status status="warn" >}} {{< status status="fail" >}} {{< status status="unknown" >}}

The names follow SMTP reply classes: `ok` is a 2xx, `warn` a 4xx, `fail` a
5xx.

## Postal objects

Each object means one thing, so a page uses it for that and nothing else.

| Object | Means | Component |
|---|---|---|
| Receipt | One session, as the tool printed it | `receipt` |
| Rubber stamp | The verdict on one thing | `rubber` |
| Note | A fact to keep in mind while reading | `note` |
| Stamp | A tool or a port, on a home page only | `stamp` |

## Accessibility

Text and its ground meet WCAG 2.2 AA contrast in both themes; the token build
stops when a pair falls under its floor. Every interactive element shows a 2px
focus ring on keyboard focus, and motion stops under
`prefers-reduced-motion`. Links and buttons are at least 24 by 24 px
(WCAG 2.2 success criterion 2.5.8); on a phone the breadcrumb wraps instead
of cutting its links short.
