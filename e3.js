import fs from 'fs';

// 1. Fix orders.tsx (remove 👤)
let orders = fs.readFileSync('src/routes/_authenticated/orders.tsx', 'utf8');
if (orders.includes('👤')) {
  orders = orders.replaceAll('👤', '');
  fs.writeFileSync('src/routes/_authenticated/orders.tsx', orders);
  console.log('orders.tsx: removed 👤');
} else { console.log('orders.tsx: already clean'); }

// 2. Fix index.tsx (remove 🔥)
let index = fs.readFileSync('src/routes/index.tsx', 'utf8');
if (index.includes('🔥')) {
  index = index.replaceAll('🔥 ', '').replaceAll('🔥', '');
  fs.writeFileSync('src/routes/index.tsx', index);
  console.log('index.tsx: removed 🔥');
} else { console.log('index.tsx: already clean'); }