---
title: Sözleşme ve Yasal Metin Takibi
order: 5
kicker: Yapay zekâ destekli uyum
summary: Ödeme adımında gösterilen yasal metinler toplanıyor, kişisel verilerden arındırılıyor ve sitenin diğer yerlerindeki karşılıklarıyla satır satır karşılaştırılıyor; sabit bölümlerin parmak izi alınarak her değişiklik yakalanıyor.
description: Ersan Uysal'ın LC Waikiki ödeme adımındaki yasal metinlerin tutarlılığını ve değişimini, kişisel veriler ayıklanarak takip eden sistemi.
status: Production · İç sunucu
role: Geliştiren
year: "2026"
stack: [Claude, SHA-256 parmak izi, Satır satır metin karşılaştırma]
outcome: Tutarsızlıklar aksiyon önerileriyle Hukuk'a raporlanıyor
---

## Problem

Bir online mağaza aynı yasal metinleri birçok yerde gösterir: aydınlatma metni, ön bilgilendirme formu ve mesafeli satış sözleşmesi ödeme adımında, üyelikte, yardım sayfalarında ve başka yerlerde yer alır. Bu metinlerin bir kısmı yalnızca giriş yapmış ve sepetinde ürün olan müşteriye görünür; bu yüzden kimse onları yan yana görmez ve farklar fark edilmez.

## Çözüm

<div class="flow">
  <div><span class="mono muted">Takip akışı</span>
    <div class="flow-row"><span class="step">Ödeme adımına kadar test siparişi (verilmez)</span><span class="arrow" aria-hidden="true">→</span><span class="step">Metinler göründüğü hâliyle alınır</span><span class="arrow" aria-hidden="true">→</span><span class="step key">Kişisel ve sipariş verileri ayıklanır</span><span class="arrow" aria-hidden="true">→</span><span class="step">Satır satır karşılaştırma + parmak izi</span><span class="arrow" aria-hidden="true">→</span><span class="step">Hukuk'a rapor</span></div>
  </div>
</div>

- **Toplama.** Ödeme adımına kadar bir test siparişiyle ilerleniyor; sipariş verilmiyor, ödeme yapılmıyor.
- **Tasarımdan gizlilik.** Müşterinin adı, adresi, iletişim bilgileri ile siparişin ürün ve tutar satırları çıkarılıyor; geriye yalnızca sabit yasal metin kalıyor. Çıktıda kişisel veri yok.
- **Karşılaştırma.** Her metin, sitenin başka yerlerinde gösterilen aynı metinle satır satır karşılaştırılıyor.
- **Parmak izi.** Her metnin sabit kısmı için SHA-256 parmak izi alınıyor; böylece sonraki en küçük değişiklik bile metnin tamamı saklanmadan yakalanıyor.
- **Aksiyon.** Farklar, aksiyon önerileriyle Hukuk ve KVKK ekiplerine raporlanıyor.

## Neden önemli?

Yasal metinler bir uyum yükümlülüğü; müşterinin gerçekten gördüğü sürümlerin tutarlı ve güncel olması gerekir. Bu sistem elle yapılan bir incelemeyi tekrarlanabilir bir kontrole dönüştürüyor.

## Benim katkım

Takip sistemini Claude ortamında geliştirdim ve iç sunucuda canlıya aldım. Bulguların kendisi şirket içidir ve burada paylaşılmaz.
