---
title: Yapay Zekâ ile GA4 Event Yönetişimi
order: 3
kicker: LLM uygulaması · Canlı sistem
summary: İş birimleri neyi ölçmek istediklerini serbest metinle yazıyor. Claude, şirketin event sözlüğüne göre GA4 event'lerini tasarlıyor, doğruluyor ve onay akışıyla IT'ye iletiyor.
description: Ersan Uysal'ın LC Waikiki'de geliştirip iç sunucuda canlıya aldığı, LLM destekli GA4 event talep ve onay sistemi.
status: Production · İç sunucu
role: Geliştiren
year: "2026"
stack: [Claude Sonnet 5.5, Azure AI Foundry, Node.js, Express, ExcelJS, IIS]
outcome: Event talepleri IT'ye tasarlanmış, doğrulanmış ve onaylanmış olarak ulaşıyor
---

## Problem

İş birimleri yeni GA4 ölçüm taleplerini serbest metinle iletiyordu. Her talebin, şirketin analitik standardına uygun event ve parametrelere elle çevrilmesi gerekiyordu.

## Çözüm

Herkesin neyi ölçmek istediğini yazdığı bir talep ekranı. Sistem analitik tasarım işini yapıyor ve IT'ye bitmiş, onaylanmış bir şartname teslim ediyor.

<div class="flow">
  <div><span class="mono muted">Talepten IT'ye uçtan uca</span>
    <div class="flow-row"><span class="step">Serbest metinle talep</span><span class="arrow" aria-hidden="true">→</span><span class="step key">Claude: mevcut mu, yeni mi? event ve parametre tasarımı</span><span class="arrow" aria-hidden="true">→</span><span class="step">Doğrulama: GA4 limitleri + şirket standardı</span><span class="arrow" aria-hidden="true">→</span><span class="step">Taslak şartname (Excel)</span><span class="arrow" aria-hidden="true">→</span><span class="step">E-postayla onay</span><span class="arrow" aria-hidden="true">→</span><span class="step">IT</span></div>
  </div>
</div>

## Yapay zekâ kısmı nasıl çalışıyor?

- Şirketin **event sözlüğü** bağlam olarak yükleniyor: referans dokümandaki event, parametre ve item tanımları.
- Claude önce talebin **mevcut bir event** ile karşılanıp karşılanmadığına, yoksa **yeni bir event** gerekip gerekmediğine karar veriyor; ardından event ve parametreleri tasarlıyor.
- Prompt hem GA4 kurallarını hem şirketin dokümantasyon standardını taşıyor; yanıt yapılandırılmış JSON olarak dönüyor.
- Ayrı bir **doğrulama katmanı**, yapay zekânın çıktısını taslak olarak gösterilmeden önce GA4 limitlerine ve standarda göre kontrol ediyor. Model öneriyor, kod doğruluyor.

## Mimari

- 13 API uç noktalı **Node.js / Express** servisi; modeller **Azure AI Foundry** üzerinden çağrılıyor, kota ve sunucu hatalarında otomatik yeniden deneme var
- Veritabanı yok: talepler, referans sürümleri ve çıktılar dosya olarak tutuluyor; yedek almak bir klasör kopyalamaktan ibaret
- Taslak ve onaylı şartnameler, referans dokümanın kendi stilinde Excel olarak üretiliyor
- E-postayla onay akışı: talep sahibi, onaycı ve IT, talebe özel güvenli bağlantılarla kendi adımlarını görüyor
- **IIS** (URL Rewrite ve ARR) arkasında **iç sunucuda** canlı; kapanırsa kendini yeniden başlatan zamanlanmış bir servis olarak çalışıyor
- Onaylanan değişiklikler referans sözlüğe işlenebiliyor; önceki her sürüm saklanıyor

## Benim katkım

Sistemi Claude ortamında geliştirdim: prompt ve doğrulama kurallarından onay akışına kadar. Ardından iç sunucuda canlıya aldım.
