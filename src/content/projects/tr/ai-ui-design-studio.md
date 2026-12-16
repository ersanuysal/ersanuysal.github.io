---
title: LCW AI UI Design Studio
order: 3
kicker: Agentic AI · Figma MCP
summary: Yazılı bir talebi, LC Waikiki'nin kendi bileşenleriyle kurulmuş bir Figma ekranına dönüştüren ve sonucu kendisi kontrol eden bir AI ajanı. Claude ve GPT modelleri yan yana çalışıyor, her tasarımın maliyeti kaydediliyor.
description: Ersan Uysal'ın geliştirdiği LCW AI UI Design Studio, yazılı taleplerden LC Waikiki bileşen kütüphanesi ve Figma MCP ile ekran tasarlayan bir agentic AI aracı.
status: Canlıda · UI ekibi kullanıyor
role: Ürün sahibi ve geliştiren
year: "2026"
stack: [Claude, GPT, Figma MCP, Azure AI Foundry, Node.js, Express]
outcome: UI/UX ekibi tarafından kullanılıyor
galleryLayout: screens
galleryTitle: "Gerçek araç"
galleryIntro: "Çalışan araçtan ekranlar; demo verisiyle gösteriliyor: şirket dosya adları, maliyetler ve hesap bilgileri değiştirildi."
gallery:
  - { src: /images/design-studio/panel.webp, alt: "Solda bileşen kütüphanesi, sağda talep geçmişi bulunan LCW AI UI Design Studio web paneli; demo verisi", caption: "Web paneli: tasarımcı talebini yazıyor, modeli ve hedef dosyayı seçiyor; biten her tasarım Figma’da açılıyor." }
---

## Problem

UI tasarım işinin büyük bir kısmı tekrar ediyor: benzer sayfalar ve durumlar her seferinde elle kuruluyor, her ekranın tasarım sisteminin bileşenlerine, token'larına ve kurallarına uyumu elle kontrol ediliyor.

## Çözüm

UI ekibi ihtiyacını yazıyor, şablon ve bileşenleri seçiyor, platformu ve durumları işaretliyor. Yapay zekâ ekranı Figma'da LC Waikiki'nin kendi bileşenleriyle kuruyor; sonuç Figma'da düzenlemeye hazır açılıyor.

<div class="flow">
  <div><span class="mono muted">Nasıl çalışıyor</span>
    <div class="flow-row"><span class="step">Tasarımcının talebi</span><span class="arrow" aria-hidden="true">→</span><span class="step">Panel işi sıraya alır, ilerlemeyi gösterir</span><span class="arrow" aria-hidden="true">→</span><span class="step key">Model LCW tasarım kurallarını okur</span><span class="arrow" aria-hidden="true">→</span><span class="step">Figma MCP: bileşen bulma, kurma, ekran görüntüsüyle kontrol</span><span class="arrow" aria-hidden="true">→</span><span class="step">Ekran Figma'da düzenlemeye hazır</span></div>
  </div>
</div>

## Onu "agentic" yapan ne?

- **Metin değil, araç.** Model Figma'nın resmi MCP bağlantısıyla Figma'nın içinde çalışıyor: bileşen kütüphanesinde arama yapıyor, instance'ları yerleştiriyor ve yerleşimi kendisi kuruyor.
- **Kendi işini kontrol ediyor.** Kurulum bitince ajan ekran görüntüsü alıp sonucu taleple karşılaştırıyor, ardından teslim ediyor.
- **Şirket kuralları bağlam olarak.** LC Waikiki'nin tasarım kuralları (bileşenler yalnızca instance olarak, eksik detayı sorma, görsel doğrulama) ajanın bağlamına ve tekrar kullanılabilir bir skill'e yazıldı.

## Model değerlendirme ve maliyet

<figure class="flow" style="padding:16px"><svg class="viz" viewBox="0 0 800 440" role="img" aria-label="Aynı talep Claude ve GPT modellerinde çalışıyor; AI değerlendirici sonuçları karşılaştırıyor; her işin maliyeti kaydediliyor"><defs><marker id="mc-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="f-acc"/></marker></defs><rect x="20" y="120" width="150" height="140" rx="14" class="f-card s-line" stroke-width="1.5"/><text x="36" y="148" font-size="12" font-weight="600" class="t-muted">TALEP</text><rect x="36" y="162" width="118" height="8" rx="4" class="f-line"/><rect x="36" y="178" width="96" height="8" rx="4" class="f-line"/><rect x="36" y="194" width="108" height="8" rx="4" class="f-line"/><text x="36" y="240" font-size="12" class="t-muted">Aynı talep, iki model</text><path d="M172 175 C 190 175, 190 105, 206 105" class="s-acc" stroke-width="2" fill="none" marker-end="url(#mc-a)"/><path d="M172 205 C 190 205, 190 285, 206 285" class="s-acc" stroke-width="2" fill="none" marker-end="url(#mc-a)"/><rect x="210" y="30" width="270" height="150" rx="14" class="f-card s-acc" stroke-width="2"/><circle cx="244" cy="64" r="16" class="f-acc"/><text x="244" y="70" text-anchor="middle" font-size="16" font-weight="700" fill="var(--onaccent)">C</text><text x="270" y="61" font-size="16" font-weight="600" class="t-ink">Claude</text><text x="270" y="78" font-size="12" class="t-muted">Anthropic</text><rect x="228" y="100" width="78" height="24" rx="12" class="f-band"/><text x="238" y="116.5" font-size="12" class="t-ink">Sonnet 5</text><rect x="313.6" y="100" width="63" height="24" rx="12" class="f-band"/><text x="323.6" y="116.5" font-size="12" class="t-ink">Opus 5</text><text x="228" y="158" font-size="12" class="t-muted">Ajan ortamı: Claude Code</text><rect x="210" y="210" width="270" height="150" rx="14" class="f-card s-line" stroke-width="1.5"/><circle cx="244" cy="244" r="16" class="f-muted"/><text x="244" y="250" text-anchor="middle" font-size="16" font-weight="700" fill="var(--onaccent)">G</text><text x="270" y="241" font-size="16" font-weight="600" class="t-ink">GPT</text><text x="270" y="258" font-size="12" class="t-muted">OpenAI</text><rect x="228" y="280" width="99" height="24" rx="12" class="f-band"/><text x="238" y="296.5" font-size="12" class="t-ink">GPT-5.6 Sol</text><rect x="335.2" y="280" width="99" height="24" rx="12" class="f-band"/><text x="345.2" y="296.5" font-size="12" class="t-ink">GPT-6.1 Sol</text><text x="228" y="338" font-size="12" class="t-muted">Ajan ortamı: Codex</text><path d="M484 105 C 500 105, 500 175, 516 175" class="s-acc" stroke-width="2" fill="none" marker-end="url(#mc-a)"/><path d="M484 285 C 500 285, 500 215, 516 215" class="s-acc" stroke-width="2" fill="none" marker-end="url(#mc-a)"/><rect x="520" y="110" width="260" height="170" rx="14" class="f-card s-line" stroke-width="1.5"/><text x="540" y="140" font-size="15" font-weight="600" class="t-ink">AI değerlendirici</text><text x="540" y="160" font-size="12" class="t-muted">Karşılaştırma ekranı</text><circle cx="550" cy="188" r="9" class="f-acc-soft s-acc" stroke-width="1.5"/><path d="M546 188 l3 3 l6 -7" class="s-acc" stroke-width="2" fill="none"/><text x="568" y="192.5" font-size="13" class="t-ink">Sonuçlar yan yana</text><circle cx="550" cy="216" r="9" class="f-acc-soft s-acc" stroke-width="1.5"/><path d="M546 216 l3 3 l6 -7" class="s-acc" stroke-width="2" fill="none"/><text x="568" y="220.5" font-size="13" class="t-ink">AI ikinci görüşü</text><circle cx="550" cy="244" r="9" class="f-acc-soft s-acc" stroke-width="1.5"/><path d="M546 244 l3 3 l6 -7" class="s-acc" stroke-width="2" fill="none"/><text x="568" y="248.5" font-size="13" class="t-ink">Figma'da düzenlemeye hazır</text><rect x="20" y="380" width="760" height="44" rx="14" class="f-band s-line" stroke-width="1.5"/><text x="40" y="407" font-size="13" class="t-ink">İş başına kayıt: model · token · süre · maliyet · günlük bütçe</text><text x="760" y="407" text-anchor="end" font-size="12" class="t-muted">Azure AI Foundry</text></svg></figure>

- Aynı talep **Claude** ve **GPT** modellerinde çalıştırılabiliyor; sonuçlar yan yana karşılaştırılıyor, bir AI değerlendirici ikinci görüş veriyor.
- Her iş token kullanımını ve maliyetini kaydediyor; panel tüm kullanıcılar için günlük bütçe sınırı uyguluyor.
- Modeller şirketin kendi **Azure AI Foundry** kaynağında çalışıyor.

## Mimari

- **Node.js** ve **Express** ile web paneli, şirket ağı içindeki bir sunucuda
- Ajan çalışma ortamları: Claude modelleri için Claude Code, GPT modelleri için Codex
- Figma'daki her işlem için **Figma MCP**
- İş başına kullanım kaydı: model, token, süre, maliyet

## Başarı nasıl ölçülüyor?

Baştan zaman kazancı iddia etmek yerine değer, aynı gerçek ekran taleplerinin elle ve araçla yapılmasıyla ölçülüyor: ilk taslağa ulaşma süresi, düzeltmesiz kullanılan çıktı oranı, bileşen kurallarına uyum, tasarım başına maliyet ve UI ekibinin görüşü.

## Benim katkım

Ürünün sahibiyim ve geliştiren benim: fikir, ajan tasarımı, prompt ve bağlam kuralları, panel, çoklu model değerlendirmesi ve maliyet takibi. UI ekibi aracı kendi işlerinde kullanıyor.
