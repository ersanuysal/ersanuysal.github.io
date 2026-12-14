---
title: Contract Text Monitoring
order: 5
kicker: AI-assisted compliance
summary: Legal texts shown at checkout are collected, cleaned of personal data and compared line by line with every other place they appear, with fixed sections fingerprinted so any change is caught.
description: Ersan Uysal built a system that monitors the legal texts shown at LC Waikiki's checkout for consistency and change, with personal data removed.
status: Production · Internal server
role: Developer
year: "2026"
stack: [Claude, SHA-256 fingerprints, Line-by-line text comparison]
outcome: Inconsistencies reported to Legal with recommended actions
---

## The problem

An online store shows the same legal texts in many places: the privacy notice, pre-contract information and the distance sales contract appear at checkout, at sign-up, in help pages and elsewhere. Some of these texts are only visible to a signed-in customer with items in the basket, so nobody sees them side by side, and differences go unnoticed.

## The solution

<div class="flow">
  <div><span class="mono muted">Monitoring flow</span>
    <div class="flow-row"><span class="step">Test order up to payment (never placed)</span><span class="arrow" aria-hidden="true">→</span><span class="step">Texts captured as shown</span><span class="arrow" aria-hidden="true">→</span><span class="step key">Personal and order data removed</span><span class="arrow" aria-hidden="true">→</span><span class="step">Line-by-line comparison + fingerprints</span><span class="arrow" aria-hidden="true">→</span><span class="step">Report to Legal</span></div>
  </div>
</div>

- **Capture.** The checkout is walked through with a test order up to the payment step; no order is placed and no payment is made.
- **Privacy by design.** Customer name, address, contact details and the order's products and amounts are stripped out, leaving only the fixed legal text. The output holds no personal data.
- **Compare.** Each text is compared line by line with the same text shown elsewhere on the site.
- **Fingerprint.** The fixed part of every text gets a SHA-256 fingerprint, so a later change, however small, is detected without storing or re-reading the whole text.
- **Act.** Differences are reported to the Legal and data-protection teams with recommended actions.

## Why it matters

Legal texts are a compliance obligation, and the versions customers actually see should be consistent and current. This turns a manual review into a repeatable check.

## My contribution

I developed the monitoring in Claude and deployed it to an internal server. The findings themselves are internal and are not shared here.
