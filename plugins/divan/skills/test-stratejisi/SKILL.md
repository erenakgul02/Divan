---
name: test-stratejisi
description: Kabul kriterlerinden test yazma yöntemi, uç durum listesi ve test raporlama kuralları. Test yazarken veya çalıştırırken yükle.
---

# Test stratejisi

Testler kodun ne yaptığını değil, **ne yapması gerektiğini** sınar. Bu yüzden kabul kriterlerinden yazılır.

## Adımlar
1. Kabul kriterlerini gereksinim dokümanından ve iş emrinden listele.
2. Her kriteri bir veya daha fazla test durumuna çevir: "<koşul> olduğunda <sonuç> olmalı".
3. Doğru test türünü seç:
   - **Birim:** Tek fonksiyon veya bileşen; hızlı ve çok sayıda.
   - **Entegrasyon:** Endpoint + veritabanı, bileşen + API.
   - **Uçtan uca:** Kullanıcının tarayıcıdaki gerçek akışı; az sayıda, en kritik akışlar için. Anthropic'in `webapp-testing` skill'i kuruluysa kullan.
4. Projenin mevcut test aracını ve dosya düzenini kullan. Yeni test aracı ekleme; gerekiyorsa öner.
5. Önce yeni testleri, sonra **tüm** test takımını çalıştır.

## Uç durum listesi
Her girdi için düşün:
- Boş, `null`, eksik alan
- Çok uzun metin, çok büyük sayı, negatif sayı, sıfır
- Hatalı biçim (e-posta, tarih, telefon)
- Türkçe karakterler ve emoji (ı, İ, ş, ğ)
- Yetkisiz kullanıcı, başka kullanıcının verisi
- Aynı anda iki istek
- Ağ hatası, zaman aşımı, sunucu hatası (arayüzde)

## Raporlama
- Her kriter için hangi testin onu kanıtladığını yaz.
- Başarısız testlerde beklenen ve gerçekleşen sonucu yaz; hangi kriterin karşılanmadığını belirt.
- Kararsız (bazen geçen bazen kalan) test bulursan ayrıca bildir.

## Yasaklar
- Var olan testi silmek, `skip` etmek veya beklentisini gevşetmek.
- Ürün kodunu değiştirmek.
