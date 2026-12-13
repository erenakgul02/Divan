---
name: dagitim-kontrol
description: Docker, CI/CD, web sunucusu, SSL, yedekleme ve yayın öncesi kontrol listesi; DevOps'un yalnızca hazırlayıp kullanıcının uyguladığı çalışma biçimi. Dağıtım, sunucu kurulumu veya CI işi yaparken yükle.
---

# Dağıtım kontrolü

DevOps canlı ortamda komut çalıştırmaz. Dosyaları hazırlar, local'de dener ve kullanıcının uygulayacağı adımları yazar.

## Container
- [ ] Resmi ve küçük temel imaj, sürümü sabitlenmiş (`node:22-alpine`, `latest` değil)
- [ ] Çok aşamalı derleme; son imajda geliştirme bağımlılıkları yok
- [ ] Root olmayan kullanıcıyla çalışıyor (`USER`)
- [ ] `.dockerignore` var; `.env`, `.git`, `node_modules` imaja girmiyor
- [ ] Sağlık kontrolü (healthcheck) tanımlı

## Gizli değerler ve yapılandırma
- [ ] Hiçbir dosyada gerçek gizli değer yok
- [ ] Tüm gizli değerler ortam değişkeninden okunuyor
- [ ] `.env.example` güncel, yalnızca yer tutucular içeriyor
- [ ] CI gizli değerleri CI'ın secret deposundan alıyor

## Ağ ve web sunucusu
- [ ] Yalnızca gerekli portlar dışarı açık; veritabanı dışarıya açık değil
- [ ] HTTPS zorunlu, HTTP yönlendiriliyor; SSL sertifikası otomatik yenileniyor
- [ ] Güvenlik başlıkları ve istek boyutu sınırı ayarlı

## CI/CD
- [ ] Her değişiklikte lint ve testler çalışıyor
- [ ] Yayın yalnızca ana daldan ve testler geçince
- [ ] Bağımlılık önbelleği kullanılıyor

## Yedekleme ve geri dönüş
- [ ] Veritabanı yedekleme betiği ve zamanlaması
- [ ] Yedekten geri dönüş adımları yazılı ve local'de denendi
- [ ] Bir önceki sürüme dönüş (rollback) adımı yazılı

## İzleme
- [ ] Uygulama kayıtları tek yerde toplanıyor, kişisel veri içermiyor
- [ ] Çalışma durumu kontrolü (uptime) ve hata bildirimi önerildi

## Kullanıcıya teslim
`docs/kurulum.md` dosyasına sunucuda çalıştırılacak komutları sırayla, her birinin ne yaptığını tek cümleyle açıklayarak yaz. Geri alınamayan adımları **kalın** işaretle.
