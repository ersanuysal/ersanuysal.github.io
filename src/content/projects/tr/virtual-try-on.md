---
title: AI Virtual Try-On ve Stüdyo Dönüşümü
order: 1
featured: true
kicker: Ödüllü · Üretken görsel yapay zekâ
summary: LC Waikiki'nin ürün görsellerinin üretken yapay zekâ ile dönüşümünü kendi inisiyatifimle başlattım ve yönettim; fiziksel ürün fotoğraflarından, ürünün rengini, kumaşını ve kalıbını koruyan model görselleri üretiliyor.
description: Ersan Uysal'ın LC Waikiki'de e-ticaret stüdyo fotoğrafçılığını Virtual Try-On ile dönüştüren ödüllü üretken yapay zekâ projesi.
status: Canlıda
role: Başlatan ve yöneten
year: "2026"
stack: [Nano Banana, Seedream, Eachlabs, n8n]
outcome: Çalışma modeli stüdyo ekibi tarafından benimsendi
award: LC Waikiki kurum içi ödülü
gallery:
  - { kind: input, src: /images/vto/input-set.jpg, alt: "Açık gri yarım fermuarlı sweatshirt ve antrasit eşofman altının düz ürün fotoğrafı", caption: "Girdi · ürün fotoğrafı, sweatshirt ve eşofman altı" }
  - { kind: input, src: /images/vto/input-sneakers.jpg, alt: "Beyaz ve lacivert spor ayakkabının ürün fotoğrafı", caption: "Girdi · ürün fotoğrafı, spor ayakkabı" }
  - { kind: output, src: /images/vto/output-front.jpg, alt: "Yapay zekâ ile üretilmiş model görseli: aynı sweatshirt, eşofman altı ve ayakkabı bir model üzerinde, önden poz", caption: "Çıktı · yapay zekâ ile model görseli, önden poz" }
  - { kind: output, src: /images/vto/output-walking.jpg, alt: "Yapay zekâ ile üretilmiş model görseli: aynı kombin bir model üzerinde, yürüme pozu", caption: "Çıktı · yapay zekâ ile model görseli, yürüme pozu" }
---

## Problem

Moda e-ticaretinde her ürün için model üzerinde görsel gerekir. Geleneksel süreç manken, stüdyo, çekim ekibi ve ürünlerin stüdyoya taşınmasına dayanır; bu maliyet ve süre her sezon tekrar eder.

## Yaklaşım

### 1. Model ve sağlayıcı seçimi
Görsel üretim modellerini aynı iş ihtiyacı üzerinden değerlendirdim. Çıktı tutarlılıkları yüksek olduğu için **Nano Banana** ve **Seedream**'i seçtim; model sağlayıcısı olarak **Eachlabs**'ı kullandım. Belirleyici kriter tutarlılıktı: ürün sayfasındaki görsel, müşterinin teslim alacağı ürünle aynı olmalı.

### 2. n8n ile toplu üretim
Görsel üretimini tek tek denemelerden tekrarlanabilir iş akışlarına taşıdık; kendi stil çekimlerimiz için **n8n** üzerinde kurduğum toplu üretim akışı da bunlardan biri ve [sonraki projede](../batch-style-shoots/) ayrıntılı anlatılıyor.

### 3. Prompt mühendisliği
Ürünün rengini, kumaşını, kalıbını ve detaylarını koruyan, e-ticaret görsel standartlarına uygun çıktı üreten prompt yapıları geliştirdim.

### 4. Kalite değerlendirme
Üretilen her görsel, ürüne sadakat ve yayına uygunluk açısından bir kontrol adımından geçiyor.

### 5. Stüdyoya aktarım
Çıktı kalitesini doğruladıktan sonra çalışma modelini stüdyo ekibine aktardım; ekip modeli çekimlerinde benimsedi.

## İş akışı

<div class="flow">
  <div><span class="mono muted">Önce</span>
    <div class="flow-row"><span class="step">Ürünün stüdyoya sevkiyatı</span><span class="arrow" aria-hidden="true">→</span><span class="step">Manken, ekip, stüdyo çekimi</span><span class="arrow" aria-hidden="true">→</span><span class="step">E-ticaret görseli</span></div>
  </div>
  <div><span class="mono accent">Sonra</span>
    <div class="flow-row"><span class="step">Ürün görseli</span><span class="arrow" aria-hidden="true">→</span><span class="step">n8n ile toplu üretim · referans ortam ve pozlar</span><span class="arrow" aria-hidden="true">→</span><span class="step key">AI üretimi · Nano Banana, Seedream</span><span class="arrow" aria-hidden="true">→</span><span class="step">Kalite kontrolü</span><span class="arrow" aria-hidden="true">→</span><span class="step">E-ticaret görseli</span></div>
  </div>
</div>

## Teknik zorluklar

- **Ürün sadakati.** Üretken modeller renk tonunu, kumaş dokusunu, desenleri ve kalıbı değiştirebilir. Model seçimi, prompt yapısı ve kontrol adımı ürünü birebir korumak üzerine kuruldu.
- **Koleksiyon içinde tutarlılık.** Aynı koleksiyondaki görsellerde ışık, poz ve stil uyumlu olmalı; çıktısı tutarlı modeller bu nedenle seçildi.
- **Ölçek.** Yöntemin denemeler dizisi olarak değil, tekrarlanabilir bir üretim akışı olarak çalışması gerekiyordu. Sabit bir referans ortam ve poz setiyle çalışan n8n toplu üretim akışı, stil çekimlerinin topluca yapılmasını sağladı.

## Sonuçlar

- Geleneksel stüdyo adımları yapay zekâ destekli bir üretim akışına dönüştü
- Çalışma modeli stüdyo ekibine aktarıldı ve benimsendi
- Proje 2026'da LC Waikiki kurum içi ödülüyle takdir edildi

## Benim katkım

Projeyi kendi inisiyatifimle başlattım ve uçtan uca yönettim: iş ihtiyacını yapay zekâ çözümüne dönüştürdüm, modelleri seçip değerlendirdim, prompt yapılarını ve kalite sürecini kurdum, yöntemi stüdyoya aktardım.

<p class="note">Bu çalışma doğrultusunda 2026'da Doğuş Üniversitesi'nin Sektör Kampüste programında e-ticarette yapay zekâ eğitimi verdim; Virtual Try-On teknolojilerini ve yapay zekâ destekli müşteri deneyimini anlattım.</p>
