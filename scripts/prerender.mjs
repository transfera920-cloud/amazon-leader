import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
async function run() {
  const indexPath = path.resolve(root, 'dist/index.html');
  if (!fs.existsSync(indexPath)) throw new Error('[prerender] dist/index.html not found');
  const vite = await createServer({ root, server: { middlewareMode: true }, appType: 'custom', base: '/chapter08/' });
  try {
    const { render } = await vite.ssrLoadModule('/src/entry-server.tsx');
    const appHtml = render();
    let template = fs.readFileSync(indexPath, 'utf-8');
    if (!template.includes('<div id="root"></div>')) throw new Error('[prerender] root not found');
    template = template.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
    const faqs = JSON.parse(fs.readFileSync(path.resolve(root, 'src/data/faqs.json'), 'utf-8'));
    if (faqs.length !== 9) throw new Error(`[prerender] FAQ must be 9, got ${faqs.length}`);
    const faqSchema = { '@context': 'https://schema.org', '@type': 'FAQPage', '@id': 'https://amazon-hike.com/chapter08/#faq',
      mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) };
    template = template.replace('</head>', `<script type="application/ld+json">${JSON.stringify(faqSchema)}</script></head>`);
    for (const key of ['登山隊伍管理｜登山領隊怎麼帶隊', '登山領隊怎麼帶隊', '登山隊伍怎麼管理', '登山分工', '登山壓隊']) {
      if (!template.includes(key)) throw new Error(`[prerender] missing key phrase: ${key}`);
    }
    for (const f of faqs) {
      if (!appHtml.includes(f.q)) throw new Error(`[prerender] visible FAQ missing: ${f.q}`);
      if ((template.split(f.q).length - 1) < 2) throw new Error(`[prerender] FAQ not in both visible and schema: ${f.q}`);
    }
    if (!template.includes('最慢速度差全隊太多時，必須拆隊，最慢隊友由專人陪同')) throw new Error('[prerender] speed condition missing');
    if ((template.match(/FAQPage/g) || []).length !== 1) throw new Error('[prerender] FAQPage must appear exactly once');
    if ((appHtml.match(/登山隊伍管理常見問題/g) || []).length !== 1) throw new Error('[prerender] visible FAQ heading must appear once');
    if (appHtml.includes('Frequently Asked Questions')) throw new Error('[prerender] duplicate footer FAQ found');
    fs.writeFileSync(indexPath, template, 'utf-8');
    console.log(`[prerender] wrote ${template.length} bytes`);
  } finally { await vite.close(); }
}
run().catch(err => { console.error('[prerender] Failed:', err); process.exit(1); });
