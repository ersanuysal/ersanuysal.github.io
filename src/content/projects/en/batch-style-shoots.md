---
title: AI Batch Style Shoots with n8n
order: 2
kicker: Workflow automation · Generative image AI
summary: An n8n workflow that produces our own style shoots in bulk. A reference environment and reference poses go in; Nano Banana, served through Eachlabs, generates consistent on-brand images for a whole set of products in one run.
description: Ersan Uysal built an n8n workflow at LC Waikiki that generates style shoots in bulk with Nano Banana via Eachlabs, using a reference environment and reference poses.
status: In use · Studio production
role: Designer and builder of the workflow
year: "2026"
stack: [n8n, Nano Banana, Eachlabs]
outcome: Style shoots produced in bulk with a consistent look
galleryLayout: grid
galleryTitle: "Real outputs"
galleryIntro: "One batch, one look: style shoot images generated with the n8n workflow, each product in a consistent setting, light and mood."
gallery:
  - { kind: output, src: /images/batch/style-01.jpg, alt: "Model in a light blue shirt and navy midi skirt leaning against a concrete wall on a wooden terrace" }
  - { kind: output, src: /images/batch/style-02.jpg, alt: "Model in a light blue shirt and white trousers seated on a bench by a large window" }
  - { kind: output, src: /images/batch/style-03.jpg, alt: "Model in a striped blue shirt and light jeans standing in a travertine interior" }
  - { kind: output, src: /images/batch/style-04.jpg, alt: "Model in a light blue shirt with tie sleeves and beige trousers standing by a window" }
  - { kind: output, src: /images/batch/style-05.jpg, alt: "Model in a light blue T-shirt and denim mini skirt posing by a wooden door" }
  - { kind: output, src: /images/batch/style-06.jpg, alt: "Model in a white printed T-shirt and green trousers leaning against a concrete wall" }
  - { kind: output, src: /images/batch/style-07.jpg, alt: "Model in a cream shirt and white shorts standing in a window frame with a field behind" }
  - { kind: output, src: /images/batch/style-08.jpg, alt: "Model in a white T-shirt and flared jeans standing by a large window with greenery" }
---

## The problem

A style shoot only works when every product is shown in the same setting, with the same kinds of poses and the same mood. Generating images one product at a time does not scale, and each separate run can drift away from the look of the collection.

## The solution

A batch workflow in **n8n**. The reference environment and the reference poses are fixed once; the workflow then runs the whole product set through the image model, so every image shares the same scene and posing.

<div class="flow">
  <div><span class="mono muted">Batch flow</span>
    <div class="flow-row"><span class="step">Product set</span><span class="arrow" aria-hidden="true">→</span><span class="step">Reference environment + reference poses</span><span class="arrow" aria-hidden="true">→</span><span class="step key">n8n workflow → Nano Banana via Eachlabs</span><span class="arrow" aria-hidden="true">→</span><span class="step">Style shoot images, in bulk</span></div>
  </div>
</div>

## How it works

- **References as the brief.** Instead of describing the look in words every time, a reference environment and a set of reference poses define the shoot. This keeps the whole batch visually consistent.
- **One model, one provider.** The workflow calls **Nano Banana** through **Eachlabs**, the same model and provider chosen in the Virtual Try-On project for their consistent output.
- **Batch, not one by one.** n8n runs the generation for every product in the set in a single run.

## How it relates to Virtual Try-On

The [Virtual Try-On project](../virtual-try-on/) proved that AI-generated imagery could meet LC Waikiki's quality bar. This workflow takes the same approach to style shoots and adds scale: many products, one consistent look, one run.

## My contribution

I designed and built the n8n workflow, set up the reference-based approach, and connected it to Nano Banana through Eachlabs.
