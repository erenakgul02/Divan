// SubagentStop: ofis ajanları işi teslim raporu formatında bitirmeden durmasın.
'use strict';
const { girdiyiOku } = require('./ortak');

const OFIS_AJANLARI = [
  'analist', 'mimar', 'tasarimci', 'guvenlik', 'inceleyici', 'hata-ayiklayici',
  'frontend', 'backend', 'veritabani', 'devops', 'test', 'dokumantasyoncu', 'gemini-danisman',
];

girdiyiOku((girdi) => {
  // Bir kez uyarıldıysa döngüye girme.
  if (girdi.stop_hook_active) process.exit(0);

  const tur = String(girdi.agent_type || girdi.subagent_type || '');
  const kisa = tur.replace(/^divan:/, '');
  const ofisAjani = tur.startsWith('divan:') || OFIS_AJANLARI.includes(kisa);
  if (!ofisAjani) process.exit(0);

  const mesaj = String(girdi.last_assistant_message || '');
  if (/Durum:\s*\**\s*(TAMAMLANDI|KISMEN|ENGELLEND[İI])/i.test(mesaj)) process.exit(0);

  process.stderr.write(
    'Ofis kuralı: işini teslim raporuyla bitir. Son mesajın "## Durum: TAMAMLANDI | KISMEN | ENGELLENDİ" ' +
    'satırıyla başlamalı ve teslim-raporu skill\'indeki bölümleri içermeli (değişen dosyalar, kabul kriterleri ve kanıt, ' +
    'komut çıktısı, varsayımlar, açık sorular).'
  );
  process.exit(2);
});
