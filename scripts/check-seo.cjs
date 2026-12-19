// SEO checks on the built site (run `npm run build` first):
//   node scripts/check-seo.cjs            → titles ≤ 60, descriptions ≤ 160, one <h1>, no duplicate titles,
//                                           no broken internal links, valid JSON-LD
//   node scripts/check-seo.cjs "^/savli/" → also prints word and FAQ counts for matching routes
//   node scripts/check-seo.cjs --similar /a/ /b/  → share of 5-word phrases two pages have in common
const fs = require('fs'), path = require('path');
const dist = 'dist';

const text = (route) => fs.readFileSync(path.join(dist, route, 'index.html'), 'utf8')
  .replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, '')
  .replace(/<header[\s\S]*?<\/header>|<footer[\s\S]*?<\/footer>|<form[\s\S]*?<\/form>/g, '')
  .replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/g, ' ').toLowerCase().split(/\W+/).filter(Boolean);

if (process.argv[2] === '--similar') {
  const shingles = (w) => { const s = new Set(); for (let i = 0; i + 5 <= w.length; i++) s.add(w.slice(i, i + 5).join(' ')); return s; };
  const A = shingles(text(process.argv[3])), B = shingles(text(process.argv[4]));
  let n = 0; for (const x of A) if (B.has(x)) n++;
  console.log(`${Math.round((n / Math.min(A.size, B.size)) * 100)}% shared`);
  process.exit(0);
}

const pages = [];
(function walk(d) { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); if (fs.statSync(p).isDirectory()) walk(p); else if (f === 'index.html') pages.push(p); } })(dist);
const route = (p) => ('/' + path.relative(dist, path.dirname(p)).split(path.sep).join('/') + '/').replace('//', '/');
const routes = new Set(pages.map(route));
const dec = (s) => s.replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"');
const bad = [], titles = {};
let n = 0;
for (const p of pages) {
  const h = fs.readFileSync(p, 'utf8');
  if (h.includes('http-equiv="refresh"')) continue;   // redirect stubs
  n++;
  const r = route(p);
  const t = dec((h.match(/<title>([^<]*)/) || [])[1] || '');
  const d = dec((h.match(/name="description" content="([^"]*)/) || [])[1] || '');
  if (t.length > 60) bad.push(`${r} title ${t.length}: ${t}`);
  if (d.length > 160) bad.push(`${r} description ${d.length}`);
  const h1 = (h.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) bad.push(`${r} has ${h1} <h1>`);
  if (titles[t]) bad.push(`duplicate title: ${r} and ${titles[t]}`); titles[t] = r;
  for (const m of h.matchAll(/href="(\/[^"#?]*)/g)) {
    const u = m[1];
    if (/\.\w+$/.test(u) || u.startsWith('/_astro')) continue;
    if (!routes.has(u)) bad.push(`${r} links to missing ${u}`);
  }
  for (const m of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) { try { JSON.parse(m[1]); } catch { bad.push(`${r} invalid JSON-LD`); } }
  if (process.argv[2] && new RegExp(process.argv[2]).test(r)) {
    console.log(r, text(r).length, 'words,', (h.match(/"@type":"Question"/g) || []).length, 'FAQs');
  }
}
console.log('pages', n);
console.log([...new Set(bad)].join('\n') || 'ALL OK');
process.exitCode = bad.length ? 1 : 0;
