// Keyword coverage: for each keyword (one per line in a text file), find the built page whose
// title + H1 + meta description match it best. Run after `npm run build`:
//   node scripts/keyword-coverage.cjs keywords.txt
// Score = share of the keyword's meaningful words found in that page's title/H1 (with simple stemming).
const fs = require('fs'), path = require('path');
const STOP = new Set(['in', 'the', 'a', 'of', 'for', 'and', 'to', 'vs', 'with', 'how', 'per', 'without', 'near', 'me']);
const stem = (w) => w.replace(/(ies)$/, 'y').replace(/(ing|ers|er|s)$/, '');
const words = (s) => s.toLowerCase().replace(/&amp;/g, '&').split(/[^a-z0-9]+/).filter((w) => w && !STOP.has(w)).map(stem);

const pages = [];
(function walk(d) { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); if (fs.statSync(p).isDirectory()) walk(p); else if (f === 'index.html') pages.push(p); } })('dist');
const docs = pages.map((p) => {
  const h = fs.readFileSync(p, 'utf8');
  if (h.includes('http-equiv="refresh"')) return null;
  const t = (h.match(/<title>([^<]*)/) || [])[1] || '';
  const h1 = ((h.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1] || '').replace(/<[^>]+>/g, ' ');
  return { route: '/' + path.relative('dist', path.dirname(p)).split(path.sep).join('/') + '/', head: new Set(words(t + ' ' + h1)), title: t };
}).filter(Boolean);

const kws = fs.readFileSync(process.argv[2], 'utf8').split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
for (const kw of kws) {
  const k = [...new Set(words(kw))];
  let best = { score: 0 };
  for (const d of docs) {
    const hit = k.filter((w) => d.head.has(w)).length / k.length;
    if (hit > best.score) best = { score: hit, route: d.route, title: d.title };
  }
  const tag = best.score >= 0.8 ? 'OK  ' : best.score >= 0.6 ? 'WEAK' : 'GAP ';
  console.log(`${tag} ${Math.round(best.score * 100)}%  ${kw}  →  ${best.route ?? '-'}`);
}
