import fs from 'fs';
const get = (p) => { try { return fs.readFileSync(p, 'utf8'); } catch { return ''; } };

const orders = get('src/routes/_authenticated/orders.tsx');
const auth = get('src/routes/auth.tsx');
const chrome = get('src/components/site-chrome.tsx');
const index = get('src/routes/index.tsx');
const sms = get('api/sms.js');

console.log('=== PRE-LAUNCH CHECKLIST ===');
console.log('1. Reviews flow (typo fixed + rate card):', (!orders.includes('};n  const remove') && orders.includes('Rate this trader')) ? 'OK' : 'MISSING');
console.log('2. Consent checkbox at signup:', auth.includes('setAgree') ? 'OK' : 'MISSING');
console.log('3. Footer legal links centered:', (chrome.includes('justify-center') && chrome.includes('/terms')) ? 'OK' : 'MISSING');
console.log('4. Trending rail on home:', index.toLowerCase().includes('trending') ? 'OK' : 'MISSING');

console.log('5. Emojis left in UI:');
let found = false;
for (const [n, c] of [['orders', orders], ['index', index], ['auth', auth], ['chrome', chrome]]) {
  const m = c.match(/[\u{1F300}-\u{1FAFF}]/u);
  if (m) { console.log('   -', n, '→', m[0]); found = true; }
}
if (!found) console.log('   none');

console.log('\n6. api/sms.js:', sms ? 'EXISTS (' + sms.length + ' bytes)' : 'MISSING');