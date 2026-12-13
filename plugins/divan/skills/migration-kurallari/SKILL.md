---
name: migration-kurallari
description: Geri alınabilir, veri kaybettirmeyen veritabanı migration'ları yazma kuralları. Şema değiştirirken, migration veya test verisi yazarken yükle.
---

# Migration kuralları

## Temel kurallar
- Her migration'ın **ileri (up)** ve **geri (down)** adımı olur. Geri adım ileri adımı tamamen geri alır.
- Bir migration tek bir mantıksal değişiklik yapar.
- Projenin mevcut migration aracını kullan (Prisma, Alembic, Knex, Django, Rails vb.). Elle SQL dosyası yalnızca proje böyle çalışıyorsa.
- Daha önce uygulanmış bir migration dosyası değiştirilmez; yeni migration eklenir.

## Veriyi korumak
- **Sütun silme:** İki aşamada. Önce kod sütunu kullanmayı bırakır (bir sürüm), sonra sütun silinir.
- **Sütun yeniden adlandırma:** Yeni sütun ekle → veriyi kopyala → kodu yeni sütuna geçir → eski sütunu sonraki sürümde sil.
- **Zorunlu (NOT NULL) yeni sütun:** Varsayılan değerle ekle veya önce boş ekle, doldur, sonra zorunlu yap.
- **Tür değişikliği:** Veri kaybı olup olmayacağını kontrol et; varsa yeni sütun yolunu kullan.
- `DROP`, `TRUNCATE` ve toplu `DELETE` kullanıcı onayı gerektirir.

## İndeksler
- Sık filtrelenen, sıralanan ve birleştirilen (JOIN) alanlara indeks ekle.
- Benzersiz olması gereken alanlara (e-posta gibi) benzersiz kısıt koy.
- Büyük tablolarda indeks eklemenin kilit etkisini raporda belirt.

## Test verisi (seed)
- Gerçek kişisel veri kullanma; gerçekçi ama uydurma Türkçe veri kullan.
- Seed tekrar çalıştırıldığında çift kayıt oluşturmasın.

## Deneme
Local veritabanında sırasıyla çalıştır ve çıktıları rapora ekle:
1. İleri migration
2. Geri migration
3. Tekrar ileri migration
