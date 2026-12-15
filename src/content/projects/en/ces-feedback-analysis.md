---
title: CES Customer Feedback Analysis
order: 5
kicker: LLM analysis · Voice of the customer
summary: Weekly survey comments are sorted into product-availability themes, mapped to the customer journey and set against sales volumes pulled through an API integration, then turned into a management report with the same rule set every week.
description: Ersan Uysal built an AI analysis that turns LC Waikiki's weekly CES survey comments into a product-availability report mapped to the customer journey.
status: Production · Internal server
role: Developer
year: "2026"
stack: [Claude, Ecomboard API, Reusable rule set (skill), Excel]
outcome: A weekly availability report in a fixed, comparable format
---

## The problem

The weekly Customer Effort Score (CES) survey collects open-ended comments. Reading them by hand every week takes time, and a summary written differently each week is hard to compare.

## The solution

The weekly survey file goes in; a report on product availability comes out, built the same way every week.

<div class="flow">
  <div><span class="mono muted">Weekly flow</span>
    <div class="flow-row"><span class="step">CES survey file</span><span class="arrow" aria-hidden="true">→</span><span class="step">Comments and scores read</span><span class="arrow" aria-hidden="true">→</span><span class="step">Order data via Ecomboard API</span><span class="arrow" aria-hidden="true">→</span><span class="step key">AI: availability themes, mapped to the journey</span><span class="arrow" aria-hidden="true">→</span><span class="step">Availability report</span></div>
  </div>
</div>

## How it works

- Comments are sorted into **availability themes** and mapped to the steps of the customer journey: **search, filter, listing, product detail, size and stock**.
- Through an **API integration with Ecomboard** that I built, the report also pulls **order data (units sold)**, so what customers say can be read next to how the products actually sell.
- The report has an executive summary, a visual summary and examples in the **customers' own words**.
- The rules for the analysis and the report are written down once as a **reusable rule set (skill)**, so every week's report is produced the same way and can be compared with the last.

## A deliberate limit

The report carries what customers say; it makes **no claims about root causes**, so the AI never presents a guess as a finding.

## My contribution

I developed the analysis, the rule set and the Ecomboard API integration in Claude and deployed it to an internal server.
