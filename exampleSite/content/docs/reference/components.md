---
title: Components
weight: 3
description: The components a documentation page can use - install line, receipt, note, status, rubber stamp and stamp - with their arguments.
---

A component is a shortcode. A missing or unknown argument stops the build and
names the file and the line.

## Install line

One command the reader copies. Use it for the shortest way to install or run
the tool; longer commands go in a code block.

{{< install command="brew install example/tap/tool" >}}

```go-html-template
{{</* install command="brew install example/tap/tool" */>}}
```

| Argument | Required | Value |
|---|---|---|
| `command` | Yes | The command, on one line |

## Receipt

One session, as the tool printed it. The head names what ran and against
what. Inside, mark parts of a line with `af-dim` (secondary), `af-ok`,
`af-warn` and `af-fail`.

{{< receipt title="tool output" target="smtp.example.com:587" >}}
<span class="af-prompt">$</span> tool smtp.example.com:587
  connect     203.0.113.25:587                    <span class="af-dim">24.1ms</span>
  greeting    220 smtp.example.com ESMTP ready    <span class="af-dim">18.4ms</span>
  starttls    220 2.0.0 Ready to start TLS        <span class="af-dim">5.3ms</span>
  certificate <span class="af-ok">trusted</span>, expires 2026-12-28

  <span class="af-warn">extensions_changed_after_tls</span>
{{< /receipt >}}

```go-html-template
{{</* receipt title="tool output" target="smtp.example.com:587" */>}}
<span class="af-prompt">$</span> tool smtp.example.com:587
  connect     203.0.113.25:587   <span class="af-dim">24.1ms</span>
  certificate <span class="af-ok">trusted</span>
{{</* /receipt */>}}
```

| Argument | Required | Value |
|---|---|---|
| `target` | Yes | What the session ran against |
| `title` | No | What ran. Default: `Session receipt` |

## Note

A fact the reader keeps in mind while reading the section. One or two
sentences.

{{< note >}}
A connect timeout on port 25 from a laptop usually means the network blocks
outbound port 25, not that the server is down.
{{< /note >}}

```go-html-template
{{</* note label="Port 25" */>}}
A connect timeout on port 25 from a laptop usually means the network blocks
outbound port 25.
{{</* /note */>}}
```

| Argument | Required | Value |
|---|---|---|
| `label` | No | The word on top. Default: `Note` |

For a warning or a tip, use an alert from [Markdown](../markdown/#alerts).

## Status

A state in a sentence or a table cell: an icon and a word.

{{< status status="ok" >}} {{< status status="warn" >}} {{< status status="fail" >}} {{< status status="unknown" >}} {{< status status="info" >}}

```go-html-template
{{</* status status="warn" word="Deferred" */>}}
```

| Argument | Required | Value |
|---|---|---|
| `status` | No | `ok`, `warn`, `fail`, `unknown` or `info`. Default: `unknown` |
| `word` | No | The word beside the icon. Default: the name of the status |

## Rubber stamp

The verdict on one thing, said once. Use it at the top of a page about one
result, not in lists.

{{< rubber status="ok" code="250" >}} {{< rubber status="warn" code="421" >}} {{< rubber status="fail" code="550" >}}

```go-html-template
{{</* rubber status="fail" code="550" */>}}
```

| Argument | Required | Value |
|---|---|---|
| `status` | No | `ok`, `warn`, `fail` or `unknown`. Default: `unknown` |
| `word` | No | Default: Delivered, Deferred, Returned or Unsorted |
| `code` | No | A reply code beside the word |

## Stamp

A tool or a port, on the home page only.

{{< stamp port="587" caption="Submission" name="tool" >}}

```go-html-template
{{</* stamp port="587" caption="Submission" name="tool" size="lg" */>}}
```

| Argument | Required | Value |
|---|---|---|
| `port` | Yes | The large value |
| `name` | Yes | The name at the foot |
| `caption` | No | The line under the value. Default: `Port` |
| `face` | No | `airmail`, `vermilion`, `kraft` or `ink`. Default: `airmail` |
| `size` | No | `lg` for a hero |
| `href` | No | Makes the stamp a link |

## From Hextra

Steps, tabs, cards, details and the file tree come from Hextra and are styled
by the template. [Markdown](../markdown/) shows each one.
