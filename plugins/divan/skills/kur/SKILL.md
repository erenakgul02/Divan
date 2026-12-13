---
name: kur
description: Bulunulan projeye Divan düzenini kurar; .ofis/ klasörünü, şablonları ve docs/ yapısını oluşturur, CLAUDE.md'ye patron bölümünü ekler, teknoloji yığınını ve tasarım referanslarını sorar.
disable-model-invocation: true
argument-hint: "[isteğe bağlı: proje hakkında kısa not]"
---

# Ofis kurulumu

Bu projeye Divan düzenini kur. Var olan hiçbir dosyanın içeriğini silme veya üzerine yazma; yalnızca eksik olanı ekle.

## 1. Durumu kontrol et
- Proje kökünde `.ofis/` klasörü var mı? Varsa kurulumun daha önce yapıldığını söyle ve yalnızca eksik parçaları tamamla.
- `CLAUDE.md` var mı, içinde "## Divan" başlığı geçiyor mu?
- Projenin dosyalarına bakarak teknoloji yığınını tahmin et (`package.json`, `requirements.txt`, `pyproject.toml`, `go.mod`, `Cargo.toml`, `*.csproj` vb.).

## 2. Kullanıcıya sor (tek mesajda, kısa)
1. Teknoloji yığını: tahminini göster ve doğrulat (frontend, backend, veritabanı). Proje boşsa ne kullanılacağını sor.
2. Klasörler: frontend, backend, testler ve migration'lar hangi klasörlerde?
3. Arayüz metinlerinde hitap: "sen" mi "siz" mi?
4. Tasarım referansları: beğendiği 3-5 site veya uygulama ve her birinde neyi beğendiği. Henüz yoksa sonra eklenebileceğini söyle.
5. Gemini CLI kullanılacak mı? (İsteğe bağlı; kurulu değilse atlanır.)

Kullanıcı bir soruyu atlarsa makul bir varsayılan seç ve bunu sonunda belirt.

## 3. Klasör ve dosyaları oluştur
```text
.ofis/
├── durum.md            ← ${CLAUDE_PLUGIN_ROOT}/templates/durum.md kopyası, bugünün tarihiyle
├── gorevler/
├── raporlar/
└── sablonlar/          ← ${CLAUDE_PLUGIN_ROOT}/templates/ içindeki is-emri-tam.md, is-emri-hafif.md, teslim-raporu.md
docs/
├── gereksinimler/
├── kararlar/
├── tasarim/
│   └── referanslar.md  ← kullanıcının verdiği referanslar (yoksa boş şablon)
├── mimari.md           ← yoksa: başlık ve "Henüz yazılmadı" notu
└── api-sozlesmesi.md   ← yoksa: başlık ve genel kurallar bölümü
assets/
├── istekler/
└── gelen/
```
Boş klasörlerin git'te kalması için içlerine `.gitkeep` koy.

## 4. CLAUDE.md'ye patron bölümünü ekle
`${CLAUDE_PLUGIN_ROOT}/templates/claude-md-blok.md` dosyasını oku, yer tutucuları kullanıcının cevaplarıyla doldur ve `CLAUDE.md` dosyasının sonuna ekle. `CLAUDE.md` yoksa oluştur. Bölüm zaten varsa yalnızca değişen bilgileri güncelle.

## 5. .gitignore
`.gitignore` içinde `.env` yoksa ekle. `.ofis/` klasörünü git'e eklemek kullanıcının tercihidir; sor, varsayılan olarak ekleme (yani git'te kalsın).

## 6. Bitir
Kullanıcıya kısaca söyle:
- Neler oluşturuldu.
- Artık normal şekilde iş verebileceği; ana oturumun patron olarak çalışacağı.
- Ana oturumda en güçlü modeli (Opus) seçmesinin önerildiği.
- Tasarım referansları eksikse, ilk tasarım işinden önce `docs/tasarim/referanslar.md` dosyasını doldurmasının iyi olacağı.
