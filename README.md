<img src="plugins/divan/.claude-plugin/icon.png" alt="Divan maskotu: fes giymiş piksel karakter" width="96">

# Divan

Claude Code için divan usulü çalışan bir ajan ekibi: projelerinde bir yazılım ofisi kurar. Ana oturum **patron** olur: işi sınıflandırır, uygun ajana ayrıntılı bir iş emri yazar ve teslimi kanıtla doğrular. Uzmanlar (Sonnet) düşünür, uygulayıcılar (Haiku) uygular. Böylece pahalı model yalnızca karar verir, işin çoğu ucuz modelde yapılır.

## Ekip

| Rol | Ajan | Model | Görevi |
| --- | --- | --- | --- |
| Patron | ana oturum | Opus (önerilen) | Sınıflandırır, iş emri yazar, ajanları çağırır, doğrular |
| Analist | `divan:analist` | Sonnet | Kullanıcı hikâyeleri ve kabul kriterleri |
| Mimar | `divan:mimar` | Sonnet | Veri modeli, API sözleşmesi, karar kayıtları |
| Tasarımcı | `divan:tasarimci` | Sonnet | Özgün tasarım yönü ve tasarım sistemi |
| Güvenlik | `divan:guvenlik` | Sonnet | OWASP incelemesi, bağımlılık ve secret taraması (yalnızca rapor) |
| İnceleyici | `divan:inceleyici` | Sonnet | Kod incelemesi ve klişe tasarım denetimi (yalnızca rapor) |
| Hata ayıklayıcı | `divan:hata-ayiklayici` | Sonnet | Kök neden analizi (yalnızca rapor) |
| Frontend | `divan:frontend` | Haiku | Bileşenler ve sayfalar |
| Backend | `divan:backend` | Haiku | Endpoint'ler ve iş mantığı |
| Veritabanı | `divan:veritabani` | Haiku | Şema ve geri alınabilir migration'lar |
| DevOps | `divan:devops` | Haiku | Docker, CI/CD, sunucu dosyaları (canlıya dokunmaz) |
| Test | `divan:test` | Haiku | Kabul kriterlerinden testler |
| Dokümantasyoncu | `divan:dokumantasyoncu` | Haiku | README, kılavuz, değişiklik günlüğü |
| Gemini danışman | `divan:gemini-danisman` | Haiku | İsteğe bağlı; Gemini CLI ile ikinci görüş |

## İşler nasıl yürür

Patron her isteği önce seviyelendirir:

- **Küçük** (tuş rengi, metin): yalnızca ilgili uygulayıcı.
- **Orta** (yeni işlev): uygulayıcılar + test + inceleyici.
- **Büyük** (yeni özellik, şema veya API değişikliği): analist → mimar → uygulayıcılar → test, güvenlik, inceleyici → dokümantasyon. Mimari karardan sonra senin onayın alınır.
- **Kritik** (giriş, ödeme, kişisel veri, sunucu): büyük seviyenin tamamı, güvenlik zorunlu, yayından önce de onayın alınır.

Ajanlar konuşmayı görmez; bildikleri yalnızca patronun yazdığı iş emri ve projedeki ortak dosyalardır (`.ofis/`, `docs/`). Her ajan işini aynı formatta bir teslim raporuyla bitirir.

## Kurulum

Gereksinimler:
- [Claude Code](https://code.claude.com)
- [Git](https://git-scm.com) (eklentiyi GitHub'dan indirmek için)
- [Node.js](https://nodejs.org) (güvenlik hook'ları için)

1. Eklenti kaynağını ekle:
   ```
   /plugin marketplace add erenakgul02/divan
   ```
2. Eklentiyi kur:
   ```
   /plugin install divan@erenakgul02
   ```
3. Çalışacağın projede ofisi aç:
   ```
   /divan:kur
   ```
   Bu komut `.ofis/` ve `docs/` klasörlerini, şablonları oluşturur, `CLAUDE.md` dosyasına patron bölümünü ekler ve teknoloji yığınını, tasarım referanslarını sorar.
4. Ana oturumda en güçlü modeli seç ve normal şekilde iş ver.

Komut satırından kurmak istersen:
```
claude plugin marketplace add erenakgul02/divan
claude plugin install divan@erenakgul02
```

Repoyu bilgisayarına indirip yerel klasörden de kurabilirsin:
```
git clone https://github.com/erenakgul02/divan.git
claude plugin marketplace add ./divan
claude plugin install divan@erenakgul02
```

Eklentinin her oturuma eklediği sabit yük yaklaşık 1.350 token'dır (ajan ve skill açıklamaları). Skill'lerin tam içeriği yalnızca kullanıldıklarında yüklenir.

## Örnek kullanım

Kurulumdan sonra ajanlara elle görev vermen gerekmez; patrona normal şekilde iş verirsin:

| Sen yazarsın | Patron ne yapar |
| --- | --- |
| "Kaydet tuşu yeşil olsun." | Küçük iş: dosyayı bulur, frontend'e adım adım iş emri verir, ekran görüntüsüyle teslimi kontrol eder. |
| "Kaydet tuşu taslak olarak da kaydetsin." | Büyük iş: mimardan veri modeli ister, onayını alır, veritabanı, backend ve frontend'i çalıştırır, sonra test ve incelemeden geçirir. |
| "Giriş yapamıyorum." | Hata: önce hata ayıklayıcı kök nedeni bulur, düzeltmeyi ilgili uygulayıcı yapar, test doğrular. |
| "Ana sayfaya kapak görseli lazım." | Tasarımcı bir görsel prompt'u hazırlar; görseli sen Gemini uygulamasında üretip `assets/gelen/` klasörüne koyarsın, frontend yerleştirir. |

İş emirleri `.ofis/gorevler/`, teslim raporları `.ofis/raporlar/`, projenin genel durumu `.ofis/durum.md` dosyasında birikir.

## Önerilen ek skill'ler

Anthropic'in resmi skill'leri bu eklentiye dahil değildir; kuruluysa ajanlar onları da kullanır:
- `frontend-design`: tasarımcı ve frontend için
- `webapp-testing`: tarayıcıda uçtan uca test ve ekran görüntüsü için

İkisi de Anthropic'in `example-skills` paketinde gelir:
```
claude plugin marketplace add anthropics/skills
claude plugin install example-skills@anthropic-agent-skills
```

`webapp-testing` Python ve Playwright ister:
```
python -m pip install --user playwright
python -m playwright install chromium
```

`code-review` ve `security-review` Claude Code'da yerleşik olarak bulunur; kurulum gerekmez.

## Özgün tasarım

Tasarımcı, frontend ve inceleyici `ozgun-tasarim` ve `ux-yazimi` skill'lerini yükler. Bu skill'ler mor-mavi gradyan, her yerde Inter, emoji ikonlar, "başlık + üç kart" düzeni ve "potansiyelini açığa çıkar" türü metinler gibi klişeleri yasaklar. Her yeni proje iki farklı tasarım yönüyle başlar, sen birini seçersin. Her yeni ekran yayından önce klişe denetiminden geçer.

## Güvenlik hook'ları

Eklenti açıkken tüm oturumlarda çalışır:

| Hook | Ne yapar |
| --- | --- |
| Tehlikeli komut | `rm -rf /`, zorla `git push`, disk biçimlendirme, internetten indirileni doğrudan çalıştırma gibi komutları engeller. `DROP TABLE`, `git reset --hard`, `ssh`, `npm publish` gibi komutlarda onay ister. |
| Secret koruması | `.env`, anahtar ve sertifika dosyalarına yazmayı ve koda gerçek API anahtarı gömülmesini engeller. `.env.example` serbesttir. |
| Teslim raporu | Ofis ajanları işi teslim raporu formatında bitirmeden durmaz. |

## Gemini danışman (isteğe bağlı)

[Gemini CLI](https://github.com/google-gemini/gemini-cli) kuruluysa patron, kritik güvenlik bulgularında ve uzun doküman okumalarında `divan:gemini-danisman` ajanıyla ikinci görüş alabilir. Kurulu değilse ajan kullanılmaz; ekibin geri kalanı etkilenmez.

## Klasör yapısı

```text
.claude-plugin/marketplace.json   ← eklenti kaynağı tanımı
plugins/divan/
├── .claude-plugin/plugin.json
├── agents/                       ← 13 ajan
├── skills/                       ← 11 kural skill'i + kur komutu
├── hooks/                        ← hooks.json ve Node.js betikleri
└── templates/                    ← iş emri, teslim raporu, pano, CLAUDE.md bölümü
```

## Güncelleme ve kaldırma

```
claude plugin marketplace update erenakgul02
claude plugin update divan@erenakgul02
```

Kaldırmak için:
```
claude plugin uninstall divan@erenakgul02
```

Projelerde oluşturulan `.ofis/` ve `docs/` klasörleri kaldırmadan etkilenmez.

## Lisans

[MIT](LICENSE)
