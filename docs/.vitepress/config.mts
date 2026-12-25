import { defineConfig } from 'vitepress';
import { siteConfig } from '../../src/config/site';
import { faqs } from '../../src/data/faqs';

const SITE_URL = siteConfig.siteUrl;
const SITE_INDEXABLE = process.env.SITE_INDEXABLE !== 'false';

function toRoutePath(relativePath: string): string {
  let route = relativePath
    .replace(/\\/g, '/')
    .replace(/(^|\/)index\.md$/, '$1')
    .replace(/\.md$/, '/');
  if (!route.startsWith('/')) route = '/' + route;
  if (route !== '/' && !route.endsWith('/')) route += '/';
  return route;
}

function buildBreadcrumbs(routePath: string, pageTitle: string) {
  const base = SITE_URL || '';
  const items: Array<Record<string, unknown>> = [
    {
      '@type': 'ListItem',
      position: 1,
      name: '首页',
      ...(base ? { item: `${base}/` } : {})
    }
  ];

  const segMap: Record<string, string> = {
    tutorials: '使用教程',
    help: '帮助中心',
    faq: '常见问题',
    about: '关于我们',
    privacy: '隐私政策',
    terms: '服务条款',
    sitemap: '网站地图'
  };

  const clean = routePath.replace(/^\/|\/$/g, '');
  if (!clean) return items;

  const parts = clean.split('/');
  if (parts[0] && segMap[parts[0]]) {
    items.push({
      '@type': 'ListItem',
      position: 2,
      name: segMap[parts[0]],
      ...(base ? { item: `${base}/${parts[0]}/` } : {})
    });
  }
  if (parts.length > 1) {
    items.push({
      '@type': 'ListItem',
      position: items.length + 1,
      name: pageTitle,
      ...(base ? { item: `${base}/${clean}/` } : {})
    });
  }
  return items;
}

export default defineConfig({
  lang: 'zh-CN',
  title: siteConfig.brandName,
  titleTemplate: `:title｜${siteConfig.brandName}`,
  description:
    '可信云提供全 IEPL 专线网络服务与全节点 1 倍倍率计费，覆盖香港、台湾、日本、新加坡、美国与马来西亚 60+ 节点，兼顾日常浏览、AI 工具与流媒体使用场景。',
  cleanUrls: true,
  lastUpdated: false,
  appearance: false,
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#2563EB' }],
    ['meta', { name: 'format-detection', content: 'telephone=no' }]
  ],
  transformHead({ pageData }) {
    const fm = pageData.frontmatter || {};
    const routePath = toRoutePath(pageData.relativePath);
    const isHome = routePath === '/';
    const canonical = SITE_URL ? `${SITE_URL}${routePath}` : '';
    const pageTitle = isHome
      ? pageData.title || `${siteConfig.brandName}｜IEPL 专线网络服务`
      : `${pageData.title || siteConfig.brandName}｜${siteConfig.brandName}`;
    const desc =
      fm.description ||
      pageData.description ||
      '可信云提供 IEPL 专线网络服务，兼顾日常浏览、AI 工具、流媒体与多设备使用需求。';
    const robots =
      SITE_INDEXABLE && fm.noindex !== true ? 'index, follow' : 'noindex, nofollow';

    const heads: any[] = [
      ['meta', { name: 'robots', content: robots }],
      ['meta', { property: 'og:type', content: fm.pageType === 'article' ? 'article' : 'website' }],
      ['meta', { property: 'og:site_name', content: siteConfig.brandName }],
      ['meta', { property: 'og:locale', content: 'zh_CN' }],
      ['meta', { property: 'og:title', content: pageTitle }],
      ['meta', { property: 'og:description', content: desc }],
      ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
      ['meta', { name: 'twitter:title', content: pageTitle }],
      ['meta', { name: 'twitter:description', content: desc }]
    ];

    if (canonical) {
      heads.push(['link', { rel: 'canonical', href: canonical }]);
      heads.push(['meta', { property: 'og:url', content: canonical }]);
      heads.push(['meta', { property: 'og:image', content: `${SITE_URL}/og-cover.svg` }]);
      heads.push(['meta', { name: 'twitter:image', content: `${SITE_URL}/og-cover.svg` }]);
    }

    const graph: Array<Record<string, unknown>> = [
      {
        '@type': 'WebSite',
        name: siteConfig.brandName,
        inLanguage: 'zh-CN',
        ...(SITE_URL ? { url: `${SITE_URL}/` } : {})
      },
      {
        '@type': 'WebPage',
        name: pageTitle,
        description: desc,
        inLanguage: 'zh-CN',
        dateModified: fm.updatedAt || '2026-12-24',
        ...(canonical ? { url: canonical } : {})
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: buildBreadcrumbs(routePath, fm.shortTitle || pageData.title || siteConfig.brandName)
      }
    ];

    if (fm.pageType === 'article') {
      graph.push({
        '@type': 'Article',
        headline: fm.pageHeading || pageData.title || pageTitle,
        description: desc,
        inLanguage: 'zh-CN',
        dateModified: fm.updatedAt || '2026-12-24'
      });
    }

    if (fm.includeFaqSchema === true) {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: faqs.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a
          }
        }))
      });
    }

    heads.push([
      'script',
      { type: 'application/ld+json' },
      JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })
    ]);

    return heads;
  }
});
