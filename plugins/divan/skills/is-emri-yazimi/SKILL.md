---
name: is-emri-yazimi
description: Patronun ajanlara iş emri yazma kuralları ve şablonları. Bir ofis ajanına (divan:frontend, divan:backend vb.) görev vermeden önce yükle; iş emrinin derinliğini alan ajanın modeline (Haiku, Sonnet, Opus) göre ayarlamayı anlatır.
---

# İş emri yazımı

Ajan bu konuşmayı görmez. Bildiği tek şey senin yazdığın iş emri ve diskteki dosyalardır. İyi iş emri, ajanın soru sormadan doğru işi yapmasını sağlar.

## Derinlik kuralı

| Alan model | İş emri | Mutlaka içerir |
| --- | --- | --- |
| Haiku | Adım adım tarif | Tam dosya yolları, değişecek yer, gerekiyorsa kod örneği, dokunma listesi, çalıştırılacak komut |
| Sonnet | Hedef ve sınırlar | Amaç, gerekçe, kabul kriterleri, kısıtlar; yöntem ajana kalır |
| Opus | Problem tanımı | Bağlam ve hedef |

Haiku'ya iş vermeden önce ilgili dosyaları kendin oku ve tarifi kesin yaz. Haiku'ya karar bırakma.

## Şablonlar
- Orta, büyük, kritik işler: `${CLAUDE_PLUGIN_ROOT}/templates/is-emri-tam.md`
- Küçük işler: `${CLAUDE_PLUGIN_ROOT}/templates/is-emri-hafif.md`

Her iş emrinde bulunması zorunlu bölümler: **Bağlam**, **Önce oku**, **Yapılacaklar**, **Kapsam dışı (DOKUNMA)**, **Kabul kriterleri**, **Teslim**.

## Kötü ve iyi örnek

Kötü (Haiku için):
> Kaydet tuşunu yeşil yap.

İyi (Haiku için):
> 1. `frontend/src/components/SaveButton.tsx` dosyasını aç.
> 2. `bg-blue-600` sınıfını `bg-green-600`, `hover:bg-blue-700` sınıfını `hover:bg-green-700` yap.
> 3. DOKUNMA: başka bileşenler, tema dosyası.
> 4. `npm run lint` çalıştır, çıktıyı rapora ekle.
> 5. Tuş başka bir dosyada farklı stille tanımlıysa değiştirme; ENGELLENDİ yaz ve dosya yolunu bildir.
> **Kabul:** Tuş yeşil, lint temiz, ekran görüntüsü rapora eklendi.

Kötü (Sonnet için, gereksiz ayrıntı):
> `src/auth/login.ts` dosyasının 42. satırına şu if bloğunu ekle...

İyi (Sonnet için):
> Amaç: Giriş endpoint'ine kaba kuvvet koruması eklemek. 5 hatalı denemeden sonra hesap 15 dakika kilitlenmeli. Kilit durumu `docs/api-sozlesmesi.md` dosyasındaki 423 yanıtıyla dönmeli. Mevcut oturum yönetimini değiştirme. Kabul: kilit, kilidin açılması ve sayaç sıfırlanması için testler.

## Kontrol listesi (göndermeden önce)
- [ ] Ajan bu konuşmayı hiç görmemiş biri olarak bu metinle işi yapabilir mi?
- [ ] Dokunmaması gerekenler yazıldı mı?
- [ ] "Bitti" ölçülebilir mi?
- [ ] Ajanın kanıt olarak ne göstermesi gerektiği yazıldı mı?
- [ ] Karar gerektiren bir durumda ne yapacağı yazıldı mı ("yapma, raporla")?
