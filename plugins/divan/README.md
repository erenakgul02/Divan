# divan

Claude Code için Divan eklentisi. Ana oturum patron olarak çalışır: her isteği seviyelendirir, uygun ajana modeline göre ayrıntılı bir iş emri yazar ve teslim raporunu kanıtla doğrular. 13 ajan (6 Sonnet uzman, 7 Haiku uygulayıcı), 11 kural skill'i, özgün tasarım ve güvenlik kuralları ile üç güvenlik hook'u içerir.

Kurulum:

```
/plugin install divan --marketplace erenakgul02/divan
```

Kurulumdan sonra çalışacağın projede `/divan:kur` komutunu çalıştır. Hook'lar için Node.js gerekir. Ayrıntılar için repo kökündeki README dosyasına bak.
