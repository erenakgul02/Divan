---
name: guvenlik-denetimi
description: Kendi projesinin kodu ve local/staging ortamı için güvenlik denetimi kontrol listesi (OWASP Top 10, bağımlılık ve secret taraması, yapılandırma) ve bulgu raporu formatı. Güvenlik incelemesi yaparken yükle.
---

# Güvenlik denetimi

Kapsam yalnızca bu projenin kodu ve kullanıcının kendi local veya staging ortamıdır. Canlı sisteme veya başkasının sistemine aktif test yapılmaz.

## 1. Kod incelemesi (OWASP Top 10)
- **Enjeksiyon:** SQL, NoSQL, komut, şablon. Sorgular parametreli mi? Kullanıcı girdisi komut satırına gidiyor mu?
- **Kimlik doğrulama:** Şifreler güçlü bir algoritmayla (bcrypt, argon2) saklanıyor mu? Kaba kuvvet koruması var mı? Token süresi ve imza doğrulaması doğru mu?
- **Yetki:** Her endpoint'te kullanıcı yalnızca kendi verisine mi erişiyor? ID değiştirerek başkasının kaydına ulaşılabiliyor mu (IDOR)?
- **XSS:** Kullanıcı içeriği kaçışsız HTML'e basılıyor mu (`innerHTML`, `dangerouslySetInnerHTML`, `v-html`)?
- **CSRF:** Çerezle oturum varsa durum değiştiren isteklerde koruma var mı?
- **SSRF:** Kullanıcının verdiği URL sunucudan çağrılıyor mu?
- **Dosya yükleme:** Tür, boyut ve ad kontrolü; yüklenen dosya çalıştırılabilir bir yere mi gidiyor?
- **Hassas veri:** Kişisel veri, token veya şifre kayıtlara, hata mesajlarına veya URL'ye düşüyor mu?
- **Kriptografi:** Kendi yazılmış şifreleme, sabit anahtar, zayıf rastgele sayı.

## 2. Bağımlılık taraması
Projedeki paket yöneticisine göre:
- Node: `npm audit --omit=dev` (veya `pnpm audit`, `yarn npm audit`)
- Python: `pip-audit`
- Diğerleri: ekosistemin standart denetim aracı. Araç kurulu değilse kurulumu öner, kendin kurma.

## 3. Secret taraması
- Kodda ve yapılandırmada anahtar kalıpları ara: `AKIA`, `sk-`, `ghp_`, `-----BEGIN`, `password =`, `secret =`.
- `.env` dosyası `.gitignore` içinde mi? Git geçmişinde secret var mı (`git log -p -S "<kalıp>"`)?

## 4. Yapılandırma
- CORS: `*` ile kimlik bilgisi birlikte kullanılıyor mu?
- Güvenlik başlıkları: `Content-Security-Policy`, `Strict-Transport-Security`, `X-Content-Type-Options`, `Referrer-Policy`.
- Çerezler: `HttpOnly`, `Secure`, `SameSite`.
- İstek sınırı (rate limit) giriş ve hassas endpoint'lerde var mı?
- Debug modu ve ayrıntılı hata sayfaları üretimde kapalı mı?

## Bulgu formatı
```markdown
### [Kritik] Başlık
- **Yer:** dosya:satır
- **Senaryo:** Saldırgan 1) ... 2) ... 3) ...
- **Kanıt:** (kod parçası veya komut çıktısı; gizli değerlerin yalnızca ilk 4 karakteri)
- **Düzeltme önerisi:** ...
```
Önem dereceleri: Kritik (hemen istismar edilebilir, veri veya hesap ele geçer), Yüksek, Orta, Düşük. Emin olmadıklarını "Şüpheli" başlığında ayrı ver.
