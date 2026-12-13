// Hook betiklerinin ortak yardımcıları.
'use strict';

function girdiyiOku(isle) {
  let veri = '';
  process.stdin.setEncoding('utf8');
  process.stdin.on('data', (parca) => { veri += parca; });
  process.stdin.on('end', () => {
    let girdi;
    try {
      girdi = JSON.parse(veri || '{}');
    } catch {
      process.exit(0); // Okunamayan girdide karar verme, normal akış devam etsin.
    }
    isle(girdi);
  });
}

// PreToolUse kararı: "deny" engeller, "ask" kullanıcıya sorar.
function kararVer(karar, neden) {
  process.stdout.write(JSON.stringify({
    hookSpecificOutput: {
      hookEventName: 'PreToolUse',
      permissionDecision: karar,
      permissionDecisionReason: neden,
    },
  }));
  process.exit(0);
}

module.exports = { girdiyiOku, kararVer };
