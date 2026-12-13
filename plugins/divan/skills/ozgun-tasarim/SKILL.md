---
name: ozgun-tasarim
description: Klişe "yapay zekâ yapmış" görünümünden kaçınan özgün arayüz tasarımı kuralları, tasarım süreci ve klişe denetimi kontrol listesi. Arayüz tasarlarken, bileşen kodlarken veya bir ekranı incelerken yükle.
---

# Özgün tasarım

Amaç: Ürün kendine ait, akılda kalan bir görünüme sahip olmalı. Binlerce yapay zekâ sitesinde görülen varsayılanlar yasaktır.

## Klişe tablosu (yasaklar ve yerine yapılacaklar)

| Alan | Klişe (yasak) | Yerine |
| --- | --- | --- |
| Renk | Mor-mavi gradyan, her üründe aynı mor/indigo vurgu | Ürüne özgü palet: bir baskın renk, bir vurgu, nötrler. Gradyan yalnızca gerekçeyle |
| Tipografi | Her yerde Inter / sistem fontu, tek ağırlık | Karakterli bir başlık fontu + okunaklı gövde fontu; belirgin boyut hiyerarşisi |
| Düzen | Ortalanmış başlık + alt başlık + iki tuş, altında üç özellik kartı, en altta çağrı şeridi | İçeriğe göre düzen: asimetri, editoryal yerleşim, ızgarayı bilinçli kırmak |
| Bileşenler | Her şey büyük yuvarlak köşeli, gölgeli kart | Köşe ve gölge ölçüleri az ve sabit; her içerik kart olmak zorunda değil |
| İkon ve görsel | Emoji ikonlar, jenerik 3B şekiller, "parlayan küre", stok illüstrasyon | Tek ve tutarlı ikon seti; özel illüstrasyon veya gerçek ürün görseli |
| Efektler | Cam efekti (glassmorphism), parıltı, neon gölge, her öğede animasyon | Az ve anlamlı hareket: geri bildirim ve geçişler |
| Arka plan | Koyu lacivert + parlayan bulanık renk lekeleri | Düz veya dokulu yüzey; derinlik tipografi ve boşlukla |
| Metin | "Potansiyelini açığa çıkar", "sorunsuz deneyim", "yapay zekâ destekli", emojili başlıklar | `ux-yazimi` kuralları: somut, kısa, ürünün kendi dili |
| İçerik | Lorem ipsum, "Ahmet Yılmaz", "Şirket A" | Gerçekçi Türkçe örnek içerik |

## Tasarım süreci (yeni proje veya büyük yeni bölüm)
1. **Tasarım özeti:** Ürün kimin için, hangi duyguyu vermeli. Üç sıfat seç (örneğin "sakin, güvenilir, zanaatkâr"). Her tasarım kararı bu sıfatlara hizmet eder.
2. **Referanslar:** `docs/tasarim/referanslar.md` dosyasındaki siteleri incele. Her birinden neyi aldığını yaz: renk mi, tipografi mi, düzen mi. Referansı kopyalama, ilkesini al.
3. **İki farklı yön:** Birbirinden belirgin farklı iki yön hazırla (farklı palet, farklı font çifti, farklı düzen yaklaşımı). Her biri için aynı ekranın önizlemesini çıkar. Kullanıcı seçer.
4. **Tasarım sistemi:** Seçilen yönü tek bir değişken dosyasına dök: renkler (anlamlı adlarla: `zemin`, `metin`, `vurgu`, `basari`, `hata`), font aileleri ve boyut ölçeği, boşluk ölçeği (4 veya 8'in katları), köşe yarıçapları, gölgeler, hareket süreleri.
5. **Uygulama:** Bileşenler yalnızca bu değişkenleri kullanır. Koda doğrudan renk veya ölçü yazılmaz.
6. **Klişe denetimi:** Her yeni ekran yayından önce aşağıdaki listeden geçer.

## Tipografi ve renk ipuçları
- Başlık ile gövde arasında belirgin karşıtlık kur (örneğin serif başlık + sans gövde, ya da geniş bir grotesk + dar bir gövde).
- Boyut ölçeğinde en az 4 kademe ve gerçek bir fark olsun (örneğin 14 / 16 / 24 / 40).
- Paletin %70-80'i nötr olsun; vurgu rengi az kullanıldıkça güçlenir.
- Koyu tema gerekiyorsa saf siyah yerine renk tonlu koyu bir zemin kullan.

## Klişe denetimi (kontrol listesi)
Mobil ve masaüstü ekran görüntüleri üzerinden:
- [ ] Klişe tablosundaki hiçbir madde yok
- [ ] **Ayırt edicilik testi:** Logo kaldırıldığında bile ekranın bu ürüne ait olduğu anlaşılıyor
- [ ] Tüm renk ve ölçüler tasarım değişkenlerinden geliyor
- [ ] Boş, yükleniyor ve hata durumları tasarlanmış
- [ ] Metinler `ux-yazimi` kurallarına uygun
- [ ] Renk kontrastı WCAG AA (normal metin 4.5:1, büyük metin 3:1); odak durumları görünür
- [ ] Klavyeyle tüm etkileşimler yapılabiliyor

Bir madde bile kalırsa ekran tasarimci'ya döner.

## Ek kaynak
Anthropic'in resmi `frontend-design` skill'i kuruluysa bu kurallarla birlikte onu da kullan.
