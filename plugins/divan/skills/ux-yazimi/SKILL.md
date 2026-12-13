---
name: ux-yazimi
description: Arayüz ve doküman metinleri için yazım kuralları; yapay zekâ kokan pazarlama dilini yasaklar ve Türkçe arayüz metni standartlarını verir. Tuş, başlık, hata mesajı, boş durum, açılış sayfası metni veya doküman yazarken yükle.
---

# Arayüz metni yazımı

Metin de tasarımın parçasıdır. Klişe metin, en özgün tasarımı bile "yapay zekâ yapmış" gösterir.

## Yasak ifadeler
- "Potansiyelini açığa çıkar", "bir üst seviyeye taşı", "gücünü keşfet", "sorunsuz / kusursuz deneyim", "devrim niteliğinde", "yeni nesil", "yapay zekâ destekli" (ürünün özü değilse), "hepsi tek bir yerde", "zahmetsizce".
- Başlıklarda emoji.
- Ünlem yağmuru ("Harika!", "Tebrikler!!!").
- İngilizceden çeviri kokan yapılar ("Bu, sizin için ... yapmanıza olanak tanır").

## İlkeler
- **Somut ol:** "Hızlı" yerine "Faturayı 30 saniyede kes".
- **Kısa yaz:** Tuş 1-3 kelime, başlık en fazla 8 kelime.
- **Fiille başla:** Tuşlar ne yapacaklarını söyler: "Kaydet", "Faturayı gönder". "Tamam", "Gönder" yerine mümkünse nesneyi ekle.
- **Hitap tutarlı olsun:** Ürün "sen" mi "siz" mi kullanıyor, projenin `CLAUDE.md` dosyasında yazar; yoksa sor ve hep aynısını kullan.
- **Kullanıcının dilini kullan:** "Kayıt bulunamadı" değil, "Henüz müşteri eklemedin".

## Hata mesajları
Üç parça: ne oldu, neden (biliniyorsa), ne yapmalı.
- Kötü: "Bir hata oluştu."
- İyi: "Dosya yüklenemedi: 10 MB sınırını aşıyor. Daha küçük bir dosya seç."
- Kullanıcıyı suçlama ("Geçersiz giriş yaptınız" değil, "E-posta adresinde @ işareti eksik").

## Boş durumlar
Ne olduğunu ve ilk adımı söyle: "Henüz proje yok. İlk projeni oluşturarak başla." + tuş.

## Türkçe kuralları
- Büyük harf yalnızca cümle başında ve özel adlarda (Başlıklarda Her Kelime Büyük yazılmaz).
- Kesme işareti özel adlarla: "Gemini'ye", "API'nin".
- Tarih: 13 Aralık 2026; saat: 14.30; para: 1.250,00 TL.
