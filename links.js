import { ADMIN_TOKEN, PEOPLE } from './lib/people.js';

const base = process.argv[2] ?? 'https://new-year-eight-olive.vercel.app';
for (const p of PEOPLE) console.log(`${p.name}: ${base}/?t=${p.token}`);
console.log(`\nҮр дүн (бүгдэд): ${base}/`);
console.log(`Удирдлага (зөвхөн танд): ${base}/?admin=${ADMIN_TOKEN}`);
