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
