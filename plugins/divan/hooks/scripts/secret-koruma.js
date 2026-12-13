// PreToolUse (Write, Edit, MultiEdit): secret dosyalarına yazmayı ve koda gömülen anahtarları engeller.
'use strict';
const path = require('path');
const { girdiyiOku, kararVer } = require('./ortak');

const ORNEK_ENV = /^\.env\.(example|sample|template|dist)$/i;
const GIZLI_DOSYA = [
  /^\.env(\..+)?$/i,
  /\.(pem|key|p12|pfx|keystore|jks)$/i,
  /^id_(rsa|dsa|ecdsa|ed25519)$/i,
  /^credentials(\.json)?$/i,
  /^\.npmrc$/i,
  /^\.pypirc$/i,
];

const ANAHTAR_KALIPLARI = [
  [/-----BEGIN [A-Z ]*PRIVATE KEY-----/, 'özel anahtar'],
  [/\bAKIA[0-9A-Z]{16}\b/, 'AWS erişim anahtarı'],
  [/\bgh[pousr]_[A-Za-z0-9]{36,}\b/, 'GitHub token'],
  [/\bgithub_pat_[A-Za-z0-9_]{60,}\b/, 'GitHub token'],
  [/\bsk-ant-[A-Za-z0-9_-]{20,}/, 'Anthropic API anahtarı'],
  [/\bsk-(proj-)?[A-Za-z0-9_-]{32,}/, 'API anahtarı'],
  [/\bAIza[0-9A-Za-z_-]{35}\b/, 'Google API anahtarı'],
  [/\bxox[abprs]-[A-Za-z0-9-]{10,}/, 'Slack token'],
  [/\b(sk|rk)_live_[A-Za-z0-9]{20,}/, 'Stripe canlı anahtarı'],
];

girdiyiOku((girdi) => {
  const t = girdi.tool_input || {};
  const dosya = String(t.file_path || '');
  const ad = path.basename(dosya.replace(/\\/g, '/'));

  if (ad && !ORNEK_ENV.test(ad) && GIZLI_DOSYA.some((k) => k.test(ad))) {
    kararVer('deny', `Ofis güvenlik kuralı: ${ad} gizli bilgi dosyası, ajanlar bu dosyaya yazamaz. Örnek değerler için .env.example kullan; gerçek değerleri kullanıcı kendisi girer.`);
  }

  const parcalar = [t.content, t.new_string];
  if (Array.isArray(t.edits)) for (const e of t.edits) parcalar.push(e && e.new_string);
  const metin = parcalar.filter((p) => typeof p === 'string').join('\n');

  for (const [kalip, tur] of ANAHTAR_KALIPLARI) {
    if (kalip.test(metin)) {
      kararVer('deny', `Ofis güvenlik kuralı: ${ad || 'dosya'} içine gerçek bir ${tur} yazılıyor gibi görünüyor. Gizli değerleri koda yazma; ortam değişkeninden oku ve .env.example'a yer tutucu koy.`);
    }
  }
  process.exit(0);
});
