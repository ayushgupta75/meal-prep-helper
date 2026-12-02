const fs = require('fs');
const src = fs.readFileSync(require("path").join(__dirname, "..", "meal-prep.html"), 'utf8');
const eng = src.match(/<script id="engine">([\s\S]*?)<\/script>/)[1];
new Function(eng)();
const MP = globalThis.MP;
const r = (x) => Math.round(x);
const show = (label, d) => console.log(label.padEnd(28), `kcal ${r(d.totals.k)}  P ${r(d.totals.p)}  C ${r(d.totals.c)}  F ${r(d.totals.f)}  fib ${r(d.totals.fb)}  a=${d.factors.a.toFixed(3)} b=${d.factors.b.toFixed(3)}${d.factors.clamped?' CLAMPED':''}`);
let fails = 0; const ok = (c, m) => { if (!c) { fails++; console.log('FAIL', m); } };

const base = MP.derive(MP.DEFAULT_PREFS);
show('baseline', base);
base.meals.forEach(m => console.log('  ', m.id.padEnd(10), r(m.tot.k), r(m.tot.p), r(m.tot.fb)));
ok(Math.abs(base.totals.k - 2498) / 2498 < 0.02, 'kcal'); ok(Math.abs(base.totals.p - 167) < 3, 'protein'); ok(Math.abs(base.totals.fb - 43) < 2, 'fiber');
ok(base.factors.a === 1 && base.factors.b === 1, 'factors 1 at baseline');

const up = MP.derive({ ...MP.DEFAULT_PREFS, targets: { kcal: 2800, protein: 170 } });
show('2800/170', up);
ok(Math.abs(up.totals.k - (base.totals.k + 300)) / 2800 < 0.03, 'kcal 2800'); ok(Math.abs(up.totals.p - (base.totals.p + 20)) < 5, 'protein 170');
const down = MP.derive({ ...MP.DEFAULT_PREFS, targets: { kcal: 2200, protein: 140 } });
show('2200/140', down);
for (const sw of [{ breakfast: 'muffins' }, { rice: 'quinoa' }, { keema: 'blackbean' }, { chicken: 'achari', rice: 'jeera' }]) {
  const d = MP.derive({ ...MP.DEFAULT_PREFS, swaps: { ...MP.DEFAULT_SWAPS, ...sw } });
  show(JSON.stringify(sw), d);
  ok(Math.abs(d.totals.k - base.totals.k) < 60, 'swap keeps kcal ' + JSON.stringify(sw));
}
show('milk', MP.derive({ ...MP.DEFAULT_PREFS, milkInShake: true }));
show('extreme 4500/100', MP.derive({ ...MP.DEFAULT_PREFS, targets: { kcal: 4500, protein: 100 } }));

console.log('\nGroceries (baseline):');
let tot = 0;
for (const s of base.groceries) for (const i of s.items) { tot += i.price; console.log('  ', s.name.padEnd(12), i.name.padEnd(36), i.qty.padEnd(22), ('$' + i.price.toFixed(2)).padStart(7), i.note); }
console.log('   total $' + tot.toFixed(2));
const q = Object.fromEntries(base.groceries.flatMap(s => s.items).map(i => [i.id, i.qty]));
ok(q.thigh === '1.5 lb', 'thigh'); ok(q.ground === '1.25 lb', 'ground'); ok(q.egg === '1 dozen', 'eggs'); ok(q.kidney.startsWith('2 '), 'kidney'); ok(q.yogurt.startsWith('2 '), 'yogurt'); ok(q.rice === '700 g', 'rice'); ok(q.tortilla === '10 tortillas', 'tortilla'); ok(q.onion === '4 onions', 'onion');
console.log('\nRecipe sample:', base.recipes[1].ingredients.slice(0, 2));
// deepMerge sanity
const m = MP.deepMerge({ eaten: { mon: { a: true } } }, { eaten: { mon: { b: true }, tue: { a: false } } });
ok(m.eaten.mon.a && m.eaten.mon.b && m.eaten.tue.a === false, 'deepMerge');
console.log(fails ? `\n${fails} FAILED` : "\nALL OK"); process.exit(fails ? 1 : 0);
