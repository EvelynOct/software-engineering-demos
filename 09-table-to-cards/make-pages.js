// Writes three versions of the same phone screen: a wide table, simple cards and compact cards.
import { mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const suppliers = [
  ['Volt Shoes', 'hello@volt.example', '12 Jan to 12 Jun', '4 of 6', '92%', '0.8', 'Good'],
  ['Pine Boots', 'team@pine.example', '3 Feb to 3 Aug', '2 of 8', '41%', '2.4', 'At risk'],
  ['Kite Sandals', 'info@kite.example', '20 Jan to 20 Jul', '5 of 5', '100%', '0.2', 'Good'],
  ['Moss Slippers', 'mail@moss.example', '1 Mar to 1 Sep', '3 of 7', '68%', '1.5', 'Watch'],
  ['Dune Trainers', 'hi@dune.example', '9 Feb to 9 Aug', '1 of 6', '35%', '2.9', 'At risk'],
  ['Fern Flats', 'fern@fern.example', '15 Jan to 15 Jul', '6 of 9', '88%', '0.9', 'Good'],
];
const labels = ['Supplier', 'Email', 'Contract', 'Deliveries', 'On time', 'Returns per order', 'Status'];
const tone = { Good: '#1b6e3c', Watch: '#8a5a00', 'At risk': '#b3261e' };
const badge = (s) => `<span class="badge" style="color:${tone[s]};border-color:${tone[s]}">${s}</span>`;

const css = `*{box-sizing:border-box}body{margin:0;font:15px/1.4 Arial,sans-serif;color:#1d2433;background:#f4f6fa}
header{background:#fff;padding:14px 16px;font-weight:bold;font-size:18px;border-bottom:1px solid #d9dee7}
.badge{border:1px solid;border-radius:99px;padding:1px 9px;font-size:13px;font-weight:bold;white-space:nowrap}
.scroll{overflow-x:auto;background:#fff}table{border-collapse:collapse;white-space:nowrap}th,td{padding:14px 16px;text-align:left;border-bottom:1px solid #d9dee7}th{font-size:13px;color:#5b6577}
.card{display:block;background:#fff;border:1px solid #d9dee7;border-radius:10px;margin:12px;padding:14px;color:inherit;text-decoration:none}
.row{display:flex;justify-content:space-between;gap:12px;padding:6px 0}.row span:first-child,.muted{color:#5b6577}
.name{font-size:17px;font-weight:bold}button{width:100%;border:1px solid #b9c1cf;background:#fff;border-radius:6px;padding:12px;font:inherit;font-weight:bold;margin-top:8px}
.top{display:flex;justify-content:space-between;align-items:center;gap:8px}.compact{margin:10px 12px;padding:12px 14px}.compact .line{font-size:14px;margin-top:5px}`;

const pages = {
  table: `<div class="scroll"><table><tr>${labels.map((l) => `<th>${l}</th>`).join('')}</tr>${suppliers
    .map((s) => `<tr class="item">${s.map((v, i) => `<td>${i === 6 ? badge(v) : v}</td>`).join('')}</tr>`)
    .join('')}</table></div>`,
  cards: suppliers
    .map(
      (s) => `<div class="card item"><div class="name">${s[0]}</div><div class="muted">${s[1]}</div>${s
        .slice(2)
        .map((v, i) => `<div class="row"><span>${labels[i + 2]}</span><span>${i === 4 ? badge(v) : v}</span></div>`)
        .join('')}<button>Details</button></div>`,
    )
    .join(''),
  compact: suppliers
    .map(
      (s) => `<a class="card compact item" href="#"><div class="top"><span class="name">${s[0]}</span>${badge(s[6])}</div>
<div class="line muted">${s[2]}</div><div class="line">${s[3]} delivered · On time ${s[4]} · Returns ${s[5]}</div></a>`,
    )
    .join(''),
};

const out = fileURLToPath(new URL('./pages/', import.meta.url));
mkdirSync(out, { recursive: true });
for (const [name, body] of Object.entries(pages)) {
  writeFileSync(
    `${out}${name}.html`,
    `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${name}</title><style>${css}</style><header>Suppliers</header>${body}</html>`,
  );
}
console.log('Wrote pages/table.html, pages/cards.html and pages/compact.html');
