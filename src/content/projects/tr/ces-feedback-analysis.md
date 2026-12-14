---
title: CES Müşteri Yorumları Analizi
order: 4
kicker: LLM analizi · Müşterinin sesi
summary: Haftalık anketteki yorumlar ürün bulunurluğu temalarına ayrılıyor, müşteri yolculuğuna eşleniyor ve her hafta aynı kural setiyle bir yönetici raporuna dönüşüyor.
description: Ersan Uysal'ın LC Waikiki'nin haftalık CES anket yorumlarını müşteri yolculuğuna eşlenmiş bir ürün bulunurluğu raporuna dönüştüren yapay zekâ analizi.
status: Production · İç sunucu
role: Geliştiren
year: "2026"
stack: [Claude, Tekrar kullanılabilir kural seti (skill), Excel]
outcome: Sabit ve karşılaştırılabilir formatta haftalık bulunurluk raporu
---

## Problem

Haftalık Müşteri Efor Skoru (CES) anketi açık uçlu yorumlar topluyor. Bunları her hafta elle okumak zaman alıyor ve her hafta farklı yazılan bir özetin önceki haftalarla karşılaştırılması zor.

## Çözüm

Haftalık anket dosyası giriyor; ürün bulunurluğu üzerine, her hafta aynı yöntemle hazırlanan bir rapor çıkıyor.

<div class="flow">
  <div><span class="mono muted">Haftalık akış</span>
    <div class="flow-row"><span class="step">CES anket dosyası</span><span class="arrow" aria-hidden="true">→</span><span class="step">Yorumlar ve skorlar okunur</span><span class="arrow" aria-hidden="true">→</span><span class="step key">AI: bulunurluk temaları, yolculuğa eşleme</span><span class="arrow" aria-hidden="true">→</span><span class="step">Bulunurluk raporu</span></div>
  </div>
</div>

## Nasıl çalışıyor?

- Yorumlar **bulunurluk temalarına** ayrılıyor ve müşteri yolculuğunun adımlarına eşleniyor: **arama, filtre, listeleme, ürün detay, beden ve stok**.
- Raporda yönetici özeti, görsel özet ve **müşterinin kendi cümleleriyle** örnekler var.
- Analizin ve raporun kuralları bir kez **tekrar kullanılabilir bir kural setine (skill)** yazıldı; böylece her haftanın raporu aynı şekilde üretiliyor ve bir öncekiyle karşılaştırılabiliyor.

## Bilinçli bir sınır

Rapor müşterinin söylediğini aktarıyor; **kök neden iddiası taşımıyor**. Böylece yapay zekâ bir tahmini bulgu gibi sunmuyor.

## Benim katkım

Analizi ve kural setini Claude ortamında geliştirdim ve iç sunucuda canlıya aldım.
