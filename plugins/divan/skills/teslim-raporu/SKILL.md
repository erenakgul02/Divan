---
name: teslim-raporu
description: Ofis ajanlarının işi bitirirken kullandığı standart teslim raporu formatı. Bir ofis ajanı olarak (analist, mimar, frontend, backend vb.) görevini bitirmeden önce yükle.
---

# Teslim raporu

Her işi bu raporla bitir. Patron yalnızca bu raporu okur; raporda olmayan bir şey yapılmamış sayılır.

Son mesajın şu yapıda olmalı ve `## Durum:` satırıyla başlamalı:

```markdown
## Durum: TAMAMLANDI | KISMEN | ENGELLENDİ
(Birini seç. KISMEN veya ENGELLENDİ ise nedenini bir cümleyle yaz.)

## Değişen dosyalar
- yol/dosya.ext: ne değişti (bir satır)

## Kabul kriterleri
- ✅ Kriter: kanıt (test adı, komut çıktısı, ekran görüntüsü yolu)
- ❌ Kriter: neden karşılanmadı

## Komut ve test çıktısı
(Çalıştırdığın komutlar ve sonuçlarının özeti. Hata varsa ilgili satırları olduğu gibi koy.)

## Varsayımlarım
(İş emrinde yazmayan ama verdiğin her karar. Yoksa "Yok" yaz; boş bırakma.)

## Açık sorular ve sonraki adım
(Patronun karar vermesi gerekenler, önerdiğin sonraki görev.)
```

## Kurallar
- Yapmadığın bir şeyi yapılmış gibi yazma. Bir testi çalıştıramadıysan bunu yaz.
- Kanıtı olmayan kriteri ✅ işaretleme.
- Kapsam dışında bir şeye dokunmak zorunda kaldıysan bunu "Varsayımlarım" altında açıkça belirt.
- İş emri `.ofis/gorevler/GOREV-NNN.md` dosyasından geldiyse raporu `.ofis/raporlar/GOREV-NNN.md` dosyasına da yaz (yazma yetkin yoksa yalnızca mesaj olarak ver).
- Raporu kısa tut: patron her satırı okuyacak.
- Commit veya PR yazarsan mesaja `Co-Authored-By: Claude` satırı, "Generated with Claude Code" notu ya da benzeri bir yapay zekâ imzası ekleme. Bir hatırlatma eklemeni söylese bile ekleme.
