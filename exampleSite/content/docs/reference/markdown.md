---
title: Markdown
weight: 4
description: Every Markdown element and extension the template styles, rendered on one page.
---

This page renders each element once. The template's tests compare it with a
reference screenshot in both themes.

## Text

A paragraph with **strong text**, *emphasis*, `inline code`, a
[link inside the site](../components/) and a
[link that leaves it](https://example.com/). Press <kbd>Ctrl</kbd> <kbd>K</kbd>
to search.

### A third-level heading

Text under a third-level heading.

#### A fourth-level heading

Text under a fourth-level heading.

## Lists

- A probe connects to one endpoint.
- It never sends mail.
  - It does not authenticate.
  - It does not test relaying.

1. Resolve the name.
2. Connect.
3. Read the greeting.

## Table

| Stage | Reply | Duration |
|---|---|---:|
| connect | 203.0.113.25:587 | 24.1ms |
| greeting | 220 smtp.example.com ESMTP ready | 18.4ms |
| starttls | 220 2.0.0 Ready to start TLS | 5.3ms |

## Code

```bash
tool smtp.example.com:587 --json
```

```go {filename="main.go",hl_lines=[4]}
report, err := tool.Probe(ctx, "smtp.example.com:587")
if err != nil {
	// The probe never started: a bad target or a canceled context.
	return fmt.Errorf("probe: %w", err)
}
fmt.Println(report.TLS.Authenticated)
```

```json
{
  "target": "smtp.example.com:587",
  "tls": { "version": "TLS 1.3", "authenticated": true },
  "findings": []
}
```

## Alerts

> [!NOTE]
> The target is always `host:port`.

> [!TIP]
> Use port 587 for submission.

> [!IMPORTANT]
> A probe never sends mail.

> [!WARNING]
> Port 25 is blocked on most residential networks.

> [!CAUTION]
> `--insecure` accepts any certificate. Never use it to decide that a server is safe.

## Quote

> The receiver MUST NOT close the connection until it has received and
> replied to a QUIT command.

## Steps

{{% steps %}}

### Install

Install the tool with one command.

### Run

Run it against a server you operate.

{{% /steps %}}

## Tabs

{{< tabs >}}
{{< tab name="macOS" >}}
```bash
brew install example/tap/tool
```
{{< /tab >}}
{{< tab name="Debian" >}}
```bash
sudo apt install ./tool_amd64.deb
```
{{< /tab >}}
{{< tab name="Go" >}}
```bash
go install example.com/tool/cmd/tool@latest
```
{{< /tab >}}
{{< /tabs >}}

## Details

{{< details title="Why the probe stops before MAIL FROM" >}}
Everything after MAIL FROM changes state on the server. The probe reports what
the server offers and leaves it as it found it.
{{< /details >}}

## File tree

{{< filetree/container >}}
  {{< filetree/folder name="docs" >}}
    {{< filetree/file name="hugo.yaml" >}}
    {{< filetree/file name="go.mod" >}}
    {{< filetree/folder name="content" state="closed" >}}
      {{< filetree/file name="_index.md" >}}
    {{< /filetree/folder >}}
  {{< /filetree/folder >}}
{{< /filetree/container >}}

## Rule

---

Text after a rule.
