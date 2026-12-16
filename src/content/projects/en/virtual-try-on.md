---
title: AI Virtual Try-On & Studio Transformation
order: 1
featured: true
kicker: Award-winning · Generative image AI
summary: I initiated and led the generative AI transformation of LC Waikiki's product imagery, generating on-model visuals from physical product photos while keeping each garment's colour, fabric and fit.
description: How Ersan Uysal led LC Waikiki's award-winning generative AI transformation of e-commerce studio photography with Virtual Try-On.
status: Production
role: Initiator and lead
year: "2026"
stack: [Nano Banana, Seedream, Eachlabs, n8n]
outcome: Working model adopted by the studio team
award: LC Waikiki internal award
gallery:
  - { kind: input, src: /images/vto/input-set.jpg, alt: "Product photo of a light grey half-zip sweatshirt and charcoal joggers laid flat", caption: "Input · product photo, sweatshirt and joggers" }
  - { kind: input, src: /images/vto/input-sneakers.jpg, alt: "Product photo of white and navy sneakers", caption: "Input · product photo, sneakers" }
  - { kind: output, src: /images/vto/output-front.jpg, alt: "AI-generated on-model image: the same sweatshirt, joggers and sneakers worn by a model, front pose", caption: "Output · AI on-model image, front pose" }
  - { kind: output, src: /images/vto/output-walking.jpg, alt: "AI-generated on-model image: the same outfit worn by a model, walking pose", caption: "Output · AI on-model image, walking pose" }
---

## The problem

Fashion e-commerce needs on-model imagery for every product. The traditional workflow depends on models, studios, photo crews and shipping products to the studio, and that cost and lead time repeat every season.

## Approach

### 1. Model and provider selection
I evaluated image generation models against the same business need and chose **Nano Banana** and **Seedream** for their high output consistency, with **Eachlabs** as the model provider. Consistency was the deciding criterion: a product page is only useful if the garment in the image is the garment the customer receives.

### 2. Batch production with n8n
We moved image generation from one-off experiments to repeatable workflows, including a batch workflow in **n8n** for our own style shoots, described in the [next case study](../batch-style-shoots/).

### 3. Prompt engineering
I developed prompt structures that keep each product's colour, fabric, fit and details, and produce output that meets e-commerce image standards.

### 4. Quality evaluation
Every generated image goes through a review step for product fidelity and readiness to publish.

### 5. Handover to the studio
Once the output quality was proven, I transferred the working model to the studio team, who adopted it in their shoots.

## Workflow

<div class="flow">
  <div><span class="mono muted">Before</span>
    <div class="flow-row"><span class="step">Ship product to studio</span><span class="arrow" aria-hidden="true">→</span><span class="step">Model, crew, studio shoot</span><span class="arrow" aria-hidden="true">→</span><span class="step">E-commerce image</span></div>
  </div>
  <div><span class="mono accent">After</span>
    <div class="flow-row"><span class="step">Product photo</span><span class="arrow" aria-hidden="true">→</span><span class="step">Batch runs in n8n · reference set &amp; poses</span><span class="arrow" aria-hidden="true">→</span><span class="step key">AI generation · Nano Banana, Seedream</span><span class="arrow" aria-hidden="true">→</span><span class="step">Quality check</span><span class="arrow" aria-hidden="true">→</span><span class="step">E-commerce image</span></div>
  </div>
</div>

## Technical challenges

- **Product fidelity.** Generative models can shift colour tone, fabric texture, patterns and fit. Model choice and prompt structure were built around keeping the product exact.
- **Consistency across a collection.** Images in one collection need matching light, pose and style; models with consistent output were chosen for this reason.
- **Scale.** The method had to work as a repeatable production workflow, not a series of experiments. The n8n batch workflow, driven by a fixed reference environment and pose set, made bulk style shoots possible.

## Results

- Traditional studio steps transformed into an AI-assisted production workflow
- Working model handed over to and adopted by the studio team
- Recognised with an LC Waikiki internal award in 2026

## My contribution

I started the project on my own initiative and led it end to end: translating the business need into an AI solution, selecting and evaluating the models, building the prompts and the quality process, and transferring the method to the studio.

<p class="note">Building on this work, in 2026 I taught a session on AI in e-commerce in Doğuş University's Sektör Kampüste programme, covering Virtual Try-On and AI-driven customer experience.</p>
