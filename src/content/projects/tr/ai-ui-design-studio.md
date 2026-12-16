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
    <div class="flow-row"><span class="step">Tasarımcının talebi</span><span class="arrow" aria-hidden="true">→</span><span class="step">Panel işi sıraya alır, ilerlemeyi gösterir</span><span class="arrow" aria-hidden="true">→</span><span class="step key">Model LCW tasarım kurallarını okur</span><span class="arrow" aria-hidden="true">→</span><span class="step">Figma MCP: bileşen bulma, kurma, ekran görüntüsüyle kontrol</span><span class="arrow" aria-hidden="true">→</span><span class="step">Ekran Figma'da hazır</span></div>
  </div>
</div>

## Onu "agentic" yapan ne?

- **Metin değil, araç.** Model Figma'nın resmi MCP bağlantısıyla Figma'nın içinde çalışıyor: bileşen kütüphanesinde arama yapıyor, instance'ları yerleştiriyor ve yerleşimi kendisi kuruyor.
- **Kendi işini kontrol ediyor.** Kurulum bitince ajan ekran görüntüsü alıp sonucu taleple karşılaştırıyor, ardından teslim ediyor.
- **Şirket kuralları bağlam olarak.** LC Waikiki'nin tasarım kuralları (bileşenler yalnızca instance olarak, eksik detayı sorma, görsel doğrulama) ajanın bağlamına ve tekrar kullanılabilir bir skill'e yazıldı.

## Model değerlendirme ve maliyet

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
