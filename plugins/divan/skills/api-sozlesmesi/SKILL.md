---
name: api-sozlesmesi
description: Frontend ile backend arasındaki API sözleşmesinin (docs/api-sozlesmesi.md) formatı ve uyum kuralları. API tasarlarken, endpoint yazarken veya frontend'den API çağırırken yükle.
---

# API sözleşmesi

`docs/api-sozlesmesi.md`, frontend ile backend'in ortak dilidir. Mimar yazar; backend ona göre uygular, frontend ona göre çağırır. Sözleşmede olmayan bir şey yoktur.

## Endpoint formatı

```markdown
### POST /auth/login
Giriş yapar ve erişim token'ı döner.

**Yetki:** Herkese açık
**İstek (JSON):**
| Alan | Tür | Zorunlu | Kural |
| --- | --- | --- | --- |
| email | string | evet | Geçerli e-posta, en fazla 254 karakter |
| sifre | string | evet | 8-128 karakter |

**Başarılı yanıt (200):**
| Alan | Tür | Açıklama |
| --- | --- | --- |
| token | string | JWT, 15 dakika geçerli |

**Hatalar:**
| Kod | Ne zaman | Gövde |
| --- | --- | --- |
| 400 | Alan eksik veya biçim hatalı | `{ "hata": "dogrulama", "alanlar": {...} }` |
| 401 | E-posta veya şifre yanlış | `{ "hata": "kimlik_bilgisi" }` |
| 423 | Hesap geçici olarak kilitli | `{ "hata": "kilitli", "bitis": "<ISO tarih>" }` |
```

## Genel kurallar
- Tüm endpoint'ler aynı hata gövdesi biçimini kullanır.
- Tarihler ISO 8601, UTC.
- Liste endpoint'leri sayfalama kullanır ve bunu sözleşmede yazar.
- Her endpoint'in yetki kuralı yazılıdır: herkese açık, giriş yapmış kullanıcı, yalnızca kendi verisi, yönetici.

## Değişiklik kuralı
- Sözleşmeyi yalnızca mimar değiştirir ve değişikliği patrona bildirir.
- Backend veya frontend sözleşmede eksik görürse uygulamaz; teslim raporunda "SÖZLEŞME DEĞİŞİKLİĞİ ÖNERİSİ" başlığıyla yazar.
- Var olan bir alanı silmek veya anlamını değiştirmek kırıcı değişikliktir; mimari karar ve kullanıcı onayı gerekir.
