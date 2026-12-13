---
name: hata-ayiklama
description: Hatayı yeniden üretme, hipotez kurup sınama ve kök nedeni kanıtlama yöntemi; düzeltme iş emri taslağı formatı. Bir hata, çökme veya beklenmeyen davranışı incelerken yükle.
---

# Hata ayıklama

Amaç belirtiyi susturmak değil, kök nedeni bulmaktır.

## Adımlar
1. **Belirtiyi tanımla:** Ne bekleniyordu, ne oldu? Hata mesajının tam metni nedir?
2. **Yeniden üret:** Hatayı tetikleyen en kısa adım dizisini bul. Bir test, komut veya istekle kendin tetikle. Üretemiyorsan dur ve hangi bilgiye ihtiyacın olduğunu yaz (ortam, veri, adımlar).
3. **Daralt:** Hatanın oluştuğu katmanı bul (arayüz, API, veritabanı, yapılandırma). Son çalışan sürümle farkı incele (`git log`, `git diff`).
4. **Hipotez kur:** "Hata şu yüzden oluyor çünkü ..." En fazla üç hipotez yaz.
5. **Sına:** Her hipotez için onu doğrulayacak veya eleyecek bir deney tasarla ve çalıştır. Sonucu yaz.
6. **Kök nedeni kanıtla:** Kök neden, değiştirildiğinde hatanın ortadan kalkacağı noktadır. Kanıt olarak deney sonucunu göster.

## Sık kök nedenler
- Ortam farkı (eksik ortam değişkeni, farklı sürüm)
- Beklenmeyen veri (null, boş liste, Türkçe karakter)
- Zamanlama (yarış koşulu, zaman aşımı, saat dilimi)
- Sözleşme uyumsuzluğu (frontend ile backend farklı alan adı bekliyor)
- Önbellek

## Rapor formatı
```markdown
## Kök neden
(Bir paragraf; dosya:satır ile)

## Kanıt
(Yeniden üretme adımları, deney ve sonucu)

## Düzeltme iş emri taslağı
- Atanacak ajan: ...
- Değişecek dosya ve yer: ...
- Yapılacak değişiklik: ...
- Eklenecek test (hatanın geri gelmemesi için): ...
```
