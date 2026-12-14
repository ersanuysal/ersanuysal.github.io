---
title: n8n ile Yapay Zekâ Destekli Toplu Stil Çekimi
order: 2
kicker: İş akışı otomasyonu · Üretken görsel yapay zekâ
summary: Kendi stil çekimlerimizi topluca üreten bir n8n iş akışı. Referans ortam ve referans pozlar veriliyor; Eachlabs üzerinden çalışan Nano Banana, bir ürün grubunun tamamı için tek seferde tutarlı ve markaya uygun görseller üretiyor.
description: Ersan Uysal'ın LC Waikiki'de kurduğu, referans ortam ve pozlarla Nano Banana ve Eachlabs üzerinden toplu stil çekimi üreten n8n iş akışı.
status: Kullanımda · Stüdyo üretimi
role: İş akışını tasarlayan ve kuran
year: "2026"
stack: [n8n, Nano Banana, Eachlabs]
outcome: Stil çekimleri tutarlı bir görünümle topluca üretiliyor
---

## Problem

Bir stil çekimi, ancak her ürün aynı ortamda, benzer pozlarla ve aynı atmosferde gösterildiğinde işe yarar. Görselleri ürün ürün üretmek ölçeklenmez; her ayrı üretim koleksiyonun görünümünden sapabilir.

## Çözüm

**n8n** üzerinde bir toplu üretim akışı. Referans ortam ve referans pozlar bir kez belirleniyor; ardından akış ürün grubunun tamamını görsel modelinden geçiriyor ve her görsel aynı sahneyi ve poz anlayışını paylaşıyor.

<div class="flow">
  <div><span class="mono muted">Toplu üretim akışı</span>
    <div class="flow-row"><span class="step">Ürün grubu</span><span class="arrow" aria-hidden="true">→</span><span class="step">Referans ortam + referans pozlar</span><span class="arrow" aria-hidden="true">→</span><span class="step key">n8n akışı → Eachlabs üzerinden Nano Banana</span><span class="arrow" aria-hidden="true">→</span><span class="step">Toplu stil çekimi görselleri</span></div>
  </div>
</div>

## Nasıl çalışıyor?

- **Brief yerine referans.** Görünümü her seferinde kelimelerle anlatmak yerine, bir referans ortam ve bir referans poz seti çekimi tanımlıyor. Bu, partinin tamamını görsel olarak tutarlı tutuyor.
- **Tek model, tek sağlayıcı.** Akış, Virtual Try-On projesinde tutarlı çıktısı nedeniyle seçilen **Nano Banana**'yı yine **Eachlabs** üzerinden çağırıyor.
- **Tek tek değil, toplu.** n8n üretimi gruptaki her ürün için tek bir çalıştırmada yapıyor.

## Virtual Try-On ile bağlantısı

[Virtual Try-On projesi](../virtual-try-on/), yapay zekâ ile üretilen görsellerin LC Waikiki'nin kalite çıtasını karşılayabildiğini gösterdi. Bu akış aynı yaklaşımı stil çekimlerine taşıyor ve ölçek ekliyor: çok sayıda ürün, tek tutarlı görünüm, tek çalıştırma.

## Benim katkım

n8n iş akışını tasarlayıp kurdum, referans tabanlı yaklaşımı oluşturdum ve akışı Eachlabs üzerinden Nano Banana'ya bağladım.
