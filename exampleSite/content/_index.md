---
title: hugo-template
layout: hextra-home
description: The Hugo template for the documentation of Afluem's small tools. One import, the Afluem design system, a Markdown version of every page.
---

<section class="af-hero not-prose">
<div>
<span class="af-eyebrow">Hugo module - Hextra - Apache-2.0</span>
<h1 class="af-display">Documentation for small tools.<br><em>Read by people and agents.</em></h1>
<p class="af-lead">One module import gives a tool's docs the Afluem design system, search, a Markdown version of every page and an llms.txt. The repository keeps only its content.</p>
<div class="af-actions">
<a class="af-button af-button--primary" href="docs/quickstart/">Quickstart</a>
<a class="af-button" href="https://github.com/afluem/hugo-template">View on GitHub</a>
</div>
{{< install command="hugo mod get github.com/afluem/hugo-template" >}}
</div>
<div class="af-hero-object">
{{< stamp port="1313" caption="Local" name="hugo server" size="lg" >}}
</div>
</section>

<div class="hx:mt-16"></div>

{{< hextra/feature-grid >}}
  {{< hextra/feature-card
    title="One import"
    subtitle="A site is a configuration file, a go.mod and its content. Layouts, styles, fonts and components come from the module and update with one command."
  >}}
  {{< hextra/feature-card
    title="The Afluem design system"
    subtitle="Tokens and components come from @afluem/tokens and @afluem/ui, in both themes. Fonts are served by the site itself; nothing loads from a third party."
  >}}
  {{< hextra/feature-card
    title="Written for two readers"
    subtitle="Every page has a Markdown version at the same address, and the site serves an llms.txt that lists them with one line each."
  >}}
  {{< hextra/feature-card
    title="Four kinds of page"
    subtitle="A quickstart, guides for one task each, concepts that explain, and a reference to look things up. The starter ships the four sections."
  >}}
  {{< hextra/feature-card
    title="A build that stops"
    subtitle="A broken internal link, a missing shortcode argument or a warning stops the build, on a laptop and in CI."
  >}}
  {{< hextra/feature-card
    title="Checked on every change"
    subtitle="Each page of this site is compared with a reference screenshot in both themes and tested with axe for WCAG 2.2 A and AA."
  >}}
{{< /hextra/feature-grid >}}
