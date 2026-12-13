// PreToolUse (Bash, PowerShell): yıkıcı komutları engeller, riskli olanlar için onay ister.
'use strict';
const { girdiyiOku, kararVer } = require('./ortak');

const ENGELLE = [
  [/\brm\s+-[a-z]*(rf|fr)[a-z]*\s+(\/|~|\*|\$HOME|\.)(\/?\*?)?(\s|$)/i, 'Kök, ev veya bulunulan klasörün tamamını silen rm -rf'],
  [/\bRemove-Item\b(?=.*-Recurse)(?=.*\s(['"]?)([a-z]:\\?|~[\\/]?|\$HOME|\$env:USERPROFILE[\\/]?|\*|\.)\1(\s|$))/i, 'Disk kökünü, ev klasörünü veya tüm klasörü silen Remove-Item -Recurse'],
  [/\b(rd|rmdir)\s+\/s\b.*\s[a-z]:\\?(\s|$)/i, 'Disk kökünü silen rmdir /s'],
  [/\bgit\s+push\b(?=.*(\s--force(?!-with-lease)\b|\s-f\b))/i, 'Zorla git push (geçmişi siler)'],
  [/\b(mkfs(\.\w+)?|diskpart|Format-Volume|Clear-Disk|format\s+[a-z]:)/i, 'Disk biçimlendirme'],
  [/\bdd\s+if=/i, 'Diske doğrudan yazan dd'],
  [/\b(curl|wget|iwr|irm|Invoke-WebRequest|Invoke-RestMethod)\b.*\|\s*(sh|bash|iex|Invoke-Expression)\b/i, 'İnternetten indirilen betiği doğrudan çalıştırma'],
  [/\bchmod\s+-R\s+777\s+\//i, 'Tüm sisteme yazma izni verme'],
];

const SOR = [
  [/\b(DROP\s+(TABLE|DATABASE|SCHEMA)|TRUNCATE(\s+TABLE)?\s+\w)/i, 'Tablo veya veritabanı silme/boşaltma'],
  [/\bgit\s+reset\s+--hard\b/i, 'Kaydedilmemiş değişiklikleri silen git reset --hard'],
  [/\bgit\s+clean\s+-[a-z]*f/i, 'İzlenmeyen dosyaları silen git clean'],
  [/(^|[\s;&|(])(ssh|scp|sftp)\s/i, 'Uzak sunucuya bağlantı'],
  [/\brsync\b.*\S+:\S*/i, 'Uzak sunucuya dosya aktarımı'],
  [/\b(npm|pnpm|yarn)\s+publish\b/i, 'Paket yayınlama'],
  [/\b(terraform|tofu)\s+(apply|destroy)\b/i, 'Altyapı değişikliği'],
  [/\bkubectl\s+(delete|apply)\b/i, 'Kubernetes kaynağı değişikliği'],
];

girdiyiOku((girdi) => {
  const komut = String((girdi.tool_input && girdi.tool_input.command) || '');
  if (!komut) process.exit(0);

  for (const [kalip, ad] of ENGELLE) {
    if (kalip.test(komut)) {
      kararVer('deny', `Ofis güvenlik kuralı: ${ad} engellendi. Bu işlem gerçekten gerekiyorsa kullanıcı kendisi çalıştırmalı.`);
    }
  }
  for (const [kalip, ad] of SOR) {
    if (kalip.test(komut)) {
      kararVer('ask', `Ofis güvenlik kuralı: ${ad}. Devam etmek için kullanıcı onayı gerekiyor.`);
    }
  }
  process.exit(0);
});
