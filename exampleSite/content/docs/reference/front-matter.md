---
title: Front matter
weight: 2
description: The fields a page can set between the --- lines, with the type and the default of each.
---

```yaml
---
title: Probe a server
weight: 2
description: Run one probe against an SMTP server and read each line of the result.
---
```

## Every page

| Field | Type | What it does |
|---|---|---|
| `title` | text | The heading of the page and its name in the sidebar |
| `description` | text | One sentence: the meta description and the line in `llms.txt` |
| `weight` | number | The position in its section, lowest first |

## When needed

| Field | Type | Default | What it does |
|---|---|---|---|
| `linkTitle` | text | `title` | A shorter name for the sidebar |
| `toc` | boolean | `true` | Shows the list of sections on the right |
| `breadcrumbs` | boolean | `true` | Shows the path above the title |
| `llms` | boolean | `true` | Lists the page in `llms.txt` |
| `excludeSearch` | boolean | `false` | Keeps the page out of search |
| `contextMenu` | boolean | `true` | Shows the page menu beside the title |
| `sidebar.exclude` | boolean | `false` | Keeps the page out of the sidebar |
| `prev`, `next` | path | by weight | The pages linked at the bottom |
| `draft` | boolean | `false` | Leaves the page out of a build |

## Home page

The home page is `content/_index.md` with one more field:

```yaml
---
title: tool
layout: hextra-home
description: One sentence that says what the tool does.
---
```
