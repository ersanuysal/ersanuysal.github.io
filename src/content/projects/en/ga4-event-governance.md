---
title: GA4 Event Governance with AI
order: 3
kicker: LLM application · Production system
summary: Business teams describe what they want to measure in plain language. Claude designs GA4 events against the company's event dictionary, validates them, and routes them through approval to IT.
description: Ersan Uysal designed and built an LLM-powered GA4 event request and approval system at LC Waikiki, deployed on an internal server.
status: Production · Internal server
role: Developer
year: "2026"
stack: [Claude Sonnet 5.5, Azure AI Foundry, Node.js, Express, ExcelJS, IIS]
outcome: Event requests reach IT already designed, validated and approved
---

## The problem

Business units asked for new GA4 tracking in free text. Each request had to be translated by hand into events and parameters that follow the company's analytics standard.

## The solution

A request screen where anyone writes what they want to measure. The system does the analytics design work and hands IT a finished, approved specification.

<div class="flow">
  <div><span class="mono muted">Request to IT, end to end</span>
    <div class="flow-row"><span class="step">Request in plain language</span><span class="arrow" aria-hidden="true">→</span><span class="step key">Claude: existing or new event? design events and parameters</span><span class="arrow" aria-hidden="true">→</span><span class="step">Validation: GA4 limits + company standard</span><span class="arrow" aria-hidden="true">→</span><span class="step">Draft spec (Excel)</span><span class="arrow" aria-hidden="true">→</span><span class="step">Approval by email</span><span class="arrow" aria-hidden="true">→</span><span class="step">IT</span></div>
  </div>
</div>

## How the AI part works

- The company's **event dictionary** is loaded as context: events, parameters and item definitions from the reference document.
- Claude first decides whether the request is covered by an **existing event** or needs a **new one**, then designs the events and parameters.
- The prompt carries both GA4's rules and the company's documentation standard; the answer comes back as structured JSON.
- A separate **validation layer** checks the AI's output against GA4 limits and the standard before anything is shown as a draft. The model proposes; code verifies.

## Architecture

- **Node.js / Express** service with 13 API endpoints; models called through **Azure AI Foundry**, with automatic retries on rate limits and server errors
- No database: requests, reference versions and outputs are kept as files, so backup is a folder copy
- Draft and approved specifications generated as Excel in the reference document's own style
- Approval flow by email: requester, approver and IT each get the step that concerns them, through per-request secure links
- Deployed on an **internal server** behind **IIS** (URL Rewrite and ARR), running as a scheduled service that restarts itself
- Approved changes can be written back into the reference dictionary, with every earlier version kept

## My contribution

I developed the system in Claude, from the prompt and validation rules to the approval flow, and deployed it to the internal server.
