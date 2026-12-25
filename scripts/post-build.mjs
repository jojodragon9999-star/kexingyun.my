import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DOCS_DIR = path.join(ROOT, 'docs');
const DIST = path.join(ROOT, 'docs', '.vitepress', 'dist');
const ROOT_DIST = path.join(ROOT, 'dist');
const DEFAULT_SITE_URL = 'https://kexingyun.my';
const SITE_URL = (process.env.SITE_URL || DEFAULT_SITE_URL).trim().replace(/\/+$/, '');
const SITE_INDEXABLE = process.env.SITE_INDEXABLE !== 'false';
const FALLBACK_DATE = '2026-12-25';

function walkHtml(dir, base = dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'assets' || entry.name === 'pagefind') continue;
      out.push(...walkHtml(full, base));
    } else if (entry.name.endsWith('.html')) {
      const rel = path.relative(base, full).replace(/\\/g, '/');
      if (rel === '404.html') continue;
      out.push({ full, rel });
    }
  }
  return out;
}

function relToUrlPath(rel) {
  if (rel === 'index.html') return '/';
  if (rel.endsWith('/index.html')) return '/' + rel.slice(0, -'index.html'.length);
  return '/' + rel.replace(/\.html$/, '/');
}

function readFrontmatterDate(routePath) {
  const clean = routePath.replace(/^\/|\/$/g, '');
  const mdPath = clean
    ? path.join(DOCS_DIR, clean, 'index.md')
    : path.join(DOCS_DIR, 'index.md');
  if (!fs.existsSync(mdPath)) return FALLBACK_DATE;
  const raw = fs.readFileSync(mdPath, 'utf8');
  const m = raw.match(/updatedAt:\s*["']?(\d{4}-\d{2}-\d{2})["']?/);
  return m ? m[1] : FALLBACK_DATE;
}

function getSeoMeta(routePath) {
  if (routePath === '/') {
    return { priority: '1.0', changefreq: 'weekly', order: 1 };
  }
  if (['/tutorials/', '/help/', '/faq/'].includes(routePath)) {
    return { priority: '0.9', changefreq: 'weekly', order: 2 };
  }
  if (routePath.startsWith('/tutorials/') || routePath.startsWith('/help/')) {
    return { priority: '0.8', changefreq: 'monthly', order: 3 };
  }
  if (routePath === '/about/' || routePath === '/sitemap/') {
    return { priority: '0.6', changefreq: 'monthly', order: 4 };
  }
  return { priority: '0.4', changefreq: 'yearly', order: 5 };
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function main() {
  if (!fs.existsSync(DIST)) {
    throw new Error(`Dist directory not found: ${DIST}`);
  }

  // 1. 运行 Pagefind 中文全文索引（服务于帮助中心检索）
  console.log('[post-build] Running Pagefind Chinese indexing...');
  execSync(`npx pagefind --site "${DIST}" --force-language zh-cn`, {
    cwd: ROOT,
    stdio: 'inherit'
  });

  // 2. 扫描静态 HTML 产物并生成优化后的 sitemap.xml 与 robots.txt
  const htmlFiles = walkHtml(DIST);
  const urlEntries = htmlFiles
    .map((f) => {
      const routePath = relToUrlPath(f.rel);
      const seo = getSeoMeta(routePath);
      const lastmod = readFrontmatterDate(routePath);
      return {
        routePath,
        loc: `${SITE_URL}${routePath}`,
        lastmod,
        changefreq: seo.changefreq,
        priority: seo.priority,
        order: seo.order
      };
    })
    .sort((a, b) => a.order - b.order || a.routePath.localeCompare(b.routePath));

  const sitemapItems = urlEntries
    .map(
      (u) =>
        `  <url>\n    <loc>${escapeXml(u.loc)}</loc>\n    <lastmod>${u.lastmod}</lastmod>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`
    )
    .join('\n');

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapItems}\n</urlset>\n`;
  fs.writeFileSync(path.join(DIST, 'sitemap.xml'), sitemapXml, 'utf8');

  const robotsTxt = SITE_INDEXABLE
    ? `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`
    : `# Preview build: pages emit <meta name="robots" content="noindex, nofollow">\nUser-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`;
  fs.writeFileSync(path.join(DIST, 'robots.txt'), robotsTxt, 'utf8');

  // 3. Apache .htaccess 与 Cloudflare Pages _headers
  const htaccess = `Options -Indexes +FollowSymLinks
DirectoryIndex index.html
ErrorDocument 404 /404.html

AddType application/wasm .wasm
AddType application/octet-stream .pf_fragment .pf_index .pf_meta .pagefind
AddType image/svg+xml .svg
AddType application/xml .xml

<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteCond %{REQUEST_FILENAME}.html -f
  RewriteRule ^(.+?)/?$ $1.html [L]
</IfModule>

<IfModule mod_headers.c>
  Header set X-Content-Type-Options "nosniff"
  Header set Referrer-Policy "strict-origin-when-cross-origin"
${SITE_INDEXABLE ? '' : '  Header set X-Robots-Tag "noindex, nofollow"'}
</IfModule>
`;
  fs.writeFileSync(path.join(DIST, '.htaccess'), htaccess, 'utf8');

  const cfHeaders = `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
${SITE_INDEXABLE ? '' : '  X-Robots-Tag: noindex, nofollow\n'}
/assets/*
  Cache-Control: public, max-age=31536000, immutable
`;
  fs.writeFileSync(path.join(DIST, '_headers'), cfHeaders, 'utf8');

  // 4. 镜像同步至根目录 dist/
  fs.rmSync(ROOT_DIST, { recursive: true, force: true });
  fs.cpSync(DIST, ROOT_DIST, { recursive: true });

  console.log(
    `[post-build] Done. Built ${urlEntries.length} pages for ${SITE_URL} (SITE_INDEXABLE=${SITE_INDEXABLE}).`
  );
}

main();
