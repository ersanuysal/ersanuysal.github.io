---
title: LCW AI UI Design Studio
order: 3
kicker: Agentic AI · Figma MCP
summary: An AI agent that turns a written request into a Figma screen built from LC Waikiki's own components, then checks its own result. Claude and GPT models run side by side, with cost tracked per design.
description: Ersan Uysal built LCW AI UI Design Studio, an agentic AI tool that designs Figma screens from written requests using LC Waikiki's component library and Figma MCP.
status: Production · Used by the UI team
role: Product owner and developer
year: "2026"
stack: [Claude, GPT, Figma MCP, Azure AI Foundry, Node.js, Express]
outcome: Used by the UI/UX team
galleryLayout: screens
galleryTitle: "The real tool"
galleryIntro: "Screens from the working tool, shown with demo data: company file names, costs and account details are replaced."
gallery:
  - { src: /images/design-studio/panel.webp, alt: "LCW AI UI Design Studio web panel with a component library on the left and a request history on the right; demo data", caption: "Web panel: the designer writes a request, picks the model and the target file; each finished design opens in Figma." }
---

## The problem

A large part of UI design work repeats: similar pages and states are rebuilt by hand, and every screen has to be checked against the design system's components, tokens and rules.

## The solution

The UI team writes what they need, picks a template and components, and marks the platform and states. The AI then builds the screen in Figma using LC Waikiki's own components, and the result opens in Figma ready to adjust.

<div class="flow">
  <div><span class="mono muted">How it works</span>
    <div class="flow-row"><span class="step">Designer's request</span><span class="arrow" aria-hidden="true">→</span><span class="step">Panel queues the job, streams progress</span><span class="arrow" aria-hidden="true">→</span><span class="step key">Model reads LCW design rules</span><span class="arrow" aria-hidden="true">→</span><span class="step">Figma MCP: find components, build, screenshot check</span><span class="arrow" aria-hidden="true">→</span><span class="step">Screen ready in Figma</span></div>
  </div>
</div>

## What makes it agentic

- **Tools, not text.** The model works inside Figma through Figma's official MCP connection: it searches the component library, places instances and builds the layout itself.
- **It checks its own work.** After building, the agent takes a screenshot and compares the result against the request before handing over.
- **House rules as context.** LC Waikiki's design rules (components only as instances, clarify missing details, visual verification) are written into the agent's context and into a reusable skill.

## Model evaluation and cost

<figure class="flow" style="padding:16px"><svg class="viz" viewBox="0 0 800 440" role="img" aria-label="The same request runs on Claude and GPT models; an AI reviewer compares the results; every job logs its cost"><defs><marker id="mc-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="f-acc"/></marker></defs><rect x="20" y="120" width="150" height="140" rx="14" class="f-card s-line" stroke-width="1.5"/><text x="36" y="148" font-size="12" font-weight="600" class="t-muted">REQUEST</text><rect x="36" y="162" width="118" height="8" rx="4" class="f-line"/><rect x="36" y="178" width="96" height="8" rx="4" class="f-line"/><rect x="36" y="194" width="108" height="8" rx="4" class="f-line"/><text x="36" y="240" font-size="12" class="t-muted">Same request, both models</text><path d="M172 175 C 190 175, 190 105, 206 105" class="s-acc" stroke-width="2" fill="none" marker-end="url(#mc-a)"/><path d="M172 205 C 190 205, 190 285, 206 285" class="s-acc" stroke-width="2" fill="none" marker-end="url(#mc-a)"/><rect x="210" y="30" width="270" height="150" rx="14" class="f-card s-acc" stroke-width="2"/><circle cx="244" cy="64" r="16" class="f-acc"/><text x="244" y="70" text-anchor="middle" font-size="16" font-weight="700" fill="var(--onaccent)">C</text><text x="270" y="61" font-size="16" font-weight="600" class="t-ink">Claude</text><text x="270" y="78" font-size="12" class="t-muted">Anthropic</text><rect x="228" y="100" width="78" height="24" rx="12" class="f-band"/><text x="238" y="116.5" font-size="12" class="t-ink">Sonnet 5</text><rect x="313.6" y="100" width="63" height="24" rx="12" class="f-band"/><text x="323.6" y="116.5" font-size="12" class="t-ink">Opus 5</text><text x="228" y="158" font-size="12" class="t-muted">Agent runtime: Claude Code</text><rect x="210" y="210" width="270" height="150" rx="14" class="f-card s-line" stroke-width="1.5"/><circle cx="244" cy="244" r="16" class="f-muted"/><text x="244" y="250" text-anchor="middle" font-size="16" font-weight="700" fill="var(--onaccent)">G</text><text x="270" y="241" font-size="16" font-weight="600" class="t-ink">GPT</text><text x="270" y="258" font-size="12" class="t-muted">OpenAI</text><rect x="228" y="280" width="99" height="24" rx="12" class="f-band"/><text x="238" y="296.5" font-size="12" class="t-ink">GPT-5.6 Sol</text><rect x="335.2" y="280" width="99" height="24" rx="12" class="f-band"/><text x="345.2" y="296.5" font-size="12" class="t-ink">GPT-6.1 Sol</text><text x="228" y="338" font-size="12" class="t-muted">Agent runtime: Codex</text><path d="M484 105 C 500 105, 500 175, 516 175" class="s-acc" stroke-width="2" fill="none" marker-end="url(#mc-a)"/><path d="M484 285 C 500 285, 500 215, 516 215" class="s-acc" stroke-width="2" fill="none" marker-end="url(#mc-a)"/><rect x="520" y="110" width="260" height="170" rx="14" class="f-card s-line" stroke-width="1.5"/><text x="540" y="140" font-size="15" font-weight="600" class="t-ink">AI reviewer</text><text x="540" y="160" font-size="12" class="t-muted">Comparison view</text><circle cx="550" cy="188" r="9" class="f-acc-soft s-acc" stroke-width="1.5"/><path d="M546 188 l3 3 l6 -7" class="s-acc" stroke-width="2" fill="none"/><text x="568" y="192.5" font-size="13" class="t-ink">Results side by side</text><circle cx="550" cy="216" r="9" class="f-acc-soft s-acc" stroke-width="1.5"/><path d="M546 216 l3 3 l6 -7" class="s-acc" stroke-width="2" fill="none"/><text x="568" y="220.5" font-size="13" class="t-ink">AI second opinion</text><circle cx="550" cy="244" r="9" class="f-acc-soft s-acc" stroke-width="1.5"/><path d="M546 244 l3 3 l6 -7" class="s-acc" stroke-width="2" fill="none"/><text x="568" y="248.5" font-size="13" class="t-ink">Ready to edit in Figma</text><rect x="20" y="380" width="760" height="44" rx="14" class="f-band s-line" stroke-width="1.5"/><text x="40" y="407" font-size="13" class="t-ink">Logged per job: model · tokens · duration · cost · daily budget</text><text x="760" y="407" text-anchor="end" font-size="12" class="t-muted">Azure AI Foundry</text></svg></figure>

- The same request can run on **Claude** and **GPT** models, and the results are compared side by side, with an AI reviewer giving a second opinion.
- Every job records its token usage and cost; the panel enforces a daily budget across all users.
- Models run on the company's own **Azure AI Foundry** resource.

## Architecture

- Web panel in **Node.js** and **Express**, running on a server inside the company network
- Agent runtimes: Claude Code for Claude models, Codex for GPT models
- **Figma MCP** for every action in Figma
- Usage log per job: model, tokens, duration, cost

## How success is measured

Instead of claiming time savings up front, value is measured on real screen requests done both by hand and with the tool: time to first draft, share of output used without corrections, compliance with component rules, cost per design and the UI team's own feedback.

## My contribution

I own the product and built it: the idea, the agent design, the prompt and context rules, the panel, the multi-model evaluation and the cost tracking. The UI team uses it in their work.
