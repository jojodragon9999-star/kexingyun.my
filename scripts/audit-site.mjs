import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'docs', '.vitepress', 'dist');
const EXPECTED_REGISTER_URL = 'https://work.kosingaff.com/#/?code=rjPHiANt';
const EXPECTED_SITE_URL = (process.env.SITE_URL || 'https://kexingyun.my').trim().replace(/\/+$/, '');

const FORBIDDEN_TERMS = [
  '一元机场',
  'yinyuanjichang',
  '暮光加速',
  '微风网络',
  '飞猫云',
  '大佬云',
  '光速云',
  '@yzq1529561465',
  't.me/'
];

function walkHtml(dir, base = dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'assets' || entry.name === 'pagefind') continue;
      out.push(...walkHtml(full, base));
    } else if (entry.name.endsWith('.html')) {
      const rel = path.relative(base, full).replace(/\\/g, '/');
      out.push({ full, rel });
    }
  }
  return out;
}

function resolveInternalTarget(href) {
  const clean = href.split('#')[0].split('?')[0];
  if (!clean || clean === '/') return path.join(DIST, 'index.html');
  const trimmed = clean.replace(/^\/+|\/+$/g, '');
  const candidates = [
    path.join(DIST, trimmed, 'index.html'),
    path.join(DIST, `${trimmed}.html`),
    path.join(DIST, trimmed)
  ];
  return candidates.find((c) => fs.existsSync(c)) || null;
}

function main() {
  if (!fs.existsSync(DIST)) {
    console.error('[audit] Build directory missing. Run npm run build first.');
    process.exit(1);
  }

  const htmlFiles = walkHtml(DIST);
  const errors = [];
  const warnings = [];
  const titles = new Map();
  let totalCtaLinks = 0;

  for (const file of htmlFiles) {
    const html = fs.readFileSync(file.full, 'utf8');
    const is404 = file.rel === '404.html';

    // 1. Non-empty page check
    if (html.length < 500) {
      errors.push(`[${file.rel}] HTML looks unexpectedly empty (${html.length} bytes)`);
    }

    // 2. Title & Description check
    const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
    const descMatch = html.match(/<meta name="description" content="([^"]*)"/i);
    if (!titleMatch) {
      errors.push(`[${file.rel}] Missing <title>`);
    } else if (!is404) {
      const t = titleMatch[1].trim();
      if (titles.has(t)) {
        errors.push(`[${file.rel}] Duplicate <title> "${t}" (also in ${titles.get(t)})`);
      }
      titles.set(t, file.rel);
    }
    if (!is404 && (!descMatch || descMatch[1].trim().length < 20)) {
      errors.push(`[${file.rel}] Missing or too-short meta description`);
    }

    // 3. H1 & Canonical check (VitePress renders 404.html client-side)
    if (!is404 && !/<h1\b/i.test(html)) {
      errors.push(`[${file.rel}] Missing <h1>`);
    }
    if (!is404) {
      const canonMatch = html.match(/<link rel="canonical" href="([^"]+)"/i);
      if (!canonMatch || !canonMatch[1].startsWith(`${EXPECTED_SITE_URL}/`)) {
        errors.push(`[${file.rel}] Missing or invalid canonical for ${EXPECTED_SITE_URL}`);
      }
    }

    // 4. Forbidden legacy / contact terms check
    for (const term of FORBIDDEN_TERMS) {
      if (html.includes(term)) {
        errors.push(`[${file.rel}] Found forbidden legacy/contact string: "${term}"`);
      }
    }

    // 5. Promo auto-hide check (unverified promo code must not render visibly)
    if (html.includes('id="promo"')) {
      errors.push(`[${file.rel}] Unverified promotion section should be hidden by default`);
    }

    // 6. All anchor links check (internal dead links + external CTA integrity)
    const anchorRegex = /<a\b([^>]+)>/gi;
    let m;
    while ((m = anchorRegex.exec(html)) !== null) {
      const attrs = m[1];
      const hrefMatch = attrs.match(/href="([^"]+)"/i);
      if (!hrefMatch) continue;
      const href = hrefMatch[1];

      if (href.startsWith('http://') || href.startsWith('https://')) {
        if (href.includes('kosingaff.com')) {
          totalCtaLinks++;
          if (href !== EXPECTED_REGISTER_URL) {
            errors.push(`[${file.rel}] Mismatched register CTA URL: ${href}`);
          }
          const relMatch = attrs.match(/rel="([^"]+)"/i);
          const relVal = relMatch ? relMatch[1] : '';
          if (!relVal.includes('sponsored') || !relVal.includes('nofollow')) {
            errors.push(`[${file.rel}] Register CTA missing sponsored/nofollow rel: ${relVal}`);
          }
        }
      } else if (href.startsWith('/')) {
        if (!resolveInternalTarget(href)) {
          errors.push(`[${file.rel}] Broken internal link: ${href}`);
        }
      }
    }

    // 7. Image alt attribute check
    const imgRegex = /<img\b([^>]+)>/gi;
    while ((m = imgRegex.exec(html)) !== null) {
      if (!/\balt="/i.test(m[1])) {
        errors.push(`[${file.rel}] <img> tag missing alt attribute`);
      }
    }
  }

  // 8. Required static artifacts check
  for (const requiredFile of ['404.html', 'robots.txt', 'sitemap.xml', 'logo.svg', 'favicon.svg', 'pagefind/pagefind.js']) {
    if (!fs.existsSync(path.join(DIST, requiredFile))) {
      errors.push(`Missing build artifact: ${requiredFile}`);
    }
  }

  // 9. Sitemap & robots.txt domain verification
  const sitemapPath = path.join(DIST, 'sitemap.xml');
  if (fs.existsSync(sitemapPath)) {
    const sitemapXml = fs.readFileSync(sitemapPath, 'utf8');
    const locs = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((x) => x[1]);
    const contentPageCount = htmlFiles.filter((f) => f.rel !== '404.html').length;
    if (locs.length !== contentPageCount) {
      errors.push(`sitemap.xml URL count (${locs.length}) does not match built pages (${contentPageCount})`);
    }
    for (const loc of locs) {
      if (!loc.startsWith(`${EXPECTED_SITE_URL}/`)) {
        errors.push(`sitemap.xml loc does not match expected domain: ${loc}`);
      }
    }
  }
  const robotsPath = path.join(DIST, 'robots.txt');
  if (fs.existsSync(robotsPath)) {
    const robotsTxt = fs.readFileSync(robotsPath, 'utf8');
    if (!robotsTxt.includes(`Sitemap: ${EXPECTED_SITE_URL}/sitemap.xml`)) {
      errors.push(`robots.txt missing Sitemap directive for ${EXPECTED_SITE_URL}`);
    }
  }

  console.log(`\n[audit] Checked ${htmlFiles.length} HTML files, ${totalCtaLinks} unified register CTAs.`);
  if (warnings.length > 0) {
    console.warn(`[audit] Warnings (${warnings.length}):`);
    for (const w of warnings) console.warn('  -', w);
  }
  if (errors.length > 0) {
    console.error(`[audit] FAILED with ${errors.length} error(s):`);
    for (const e of errors) console.error('  -', e);
    process.exit(1);
  }
  console.log('[audit] PASSED — 0 errors, 0 broken internal links, all CTAs unified and compliant.');
}

main();
