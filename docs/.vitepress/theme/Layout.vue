<script setup lang="ts">
import { computed } from 'vue';
import { useData, useRoute } from 'vitepress';
import { siteConfig } from '../../../src/config/site';
import KxNavbar from './components/KxNavbar.vue';
import KxFooter from './components/KxFooter.vue';
import KxNotFound from './components/KxNotFound.vue';
import MobileCtaBar from './components/MobileCtaBar.vue';

const { page, frontmatter } = useData();
const route = useRoute();

const isHome = computed(() => frontmatter.value.layout === 'home-flagship' || route.path === '/');
const isNotFound = computed(() => page.value.isNotFound);

const sectionMeta = computed(() => {
  const path = route.path;
  if (path.startsWith('/tutorials')) {
    return {
      eyebrow: '客户端与使用教程',
      parentLabel: '使用教程',
      parentHref: '/tutorials/',
      sidebarTitle: '教程目录',
      links: [
        { label: '教程总览与客户端说明', href: '/tutorials/' },
        { label: 'Clash 系列订阅教程', href: '/tutorials/clash/' },
        { label: 'Shadowrocket 导入教程', href: '/tutorials/shadowrocket/' },
        { label: '多平台设备配置指南', href: '/tutorials/platforms/' }
      ]
    };
  }
  if (path.startsWith('/help') || path.startsWith('/faq')) {
    return {
      eyebrow: '帮助中心与知识库',
      parentLabel: '帮助中心',
      parentHref: '/help/',
      sidebarTitle: '帮助导航',
      links: [
        { label: '帮助中心首页', href: '/help/' },
        { label: '连接失败与排障指南', href: '/help/troubleshooting/' },
        { label: 'IEPL 专线与 1 倍倍率说明', href: '/help/iepl-and-multiplier/' },
        { label: '常见问题 FAQ（18 问）', href: '/faq/' }
      ]
    };
  }
  return {
    eyebrow: '可信云品牌信息',
    parentLabel: '',
    parentHref: '',
    sidebarTitle: '',
    links: []
  };
});

const breadcrumbs = computed(() => {
  const items: Array<{ label: string; href?: string }> = [{ label: '首页', href: '/' }];
  const path = route.path.replace(/\/+$/, '') || '/';
  if (sectionMeta.value.parentLabel && path !== sectionMeta.value.parentHref.replace(/\/+$/, '')) {
    items.push({ label: sectionMeta.value.parentLabel, href: sectionMeta.value.parentHref });
  }
  items.push({ label: frontmatter.value.shortTitle || page.value.title || '页面详情' });
  return items;
});

function isCurrentLink(href: string): boolean {
  const normalize = (p: string) => p.replace(/\/index\.html$/, '/').replace(/\/+$/, '') || '/';
  return normalize(route.path) === normalize(href);
}
</script>

<template>
  <div class="kx-app">
    <KxNavbar />

    <main v-if="isNotFound">
      <KxNotFound />
    </main>

    <main v-else-if="isHome" class="kx-main-home">
      <Content />
    </main>

    <main v-else class="kx-main-subpage" data-pagefind-body>
      <section class="kx-subpage-hero" data-pagefind-ignore>
        <div class="kx-container">
          <nav class="kx-breadcrumb" aria-label="面包屑导航">
            <template v-for="(crumb, idx) in breadcrumbs" :key="crumb.label">
              <span v-if="idx > 0" aria-hidden="true">/</span>
              <a v-if="crumb.href" :href="crumb.href">{{ crumb.label }}</a>
              <span v-else aria-current="page">{{ crumb.label }}</span>
            </template>
          </nav>
          <span class="kx-eyebrow">
            <span class="kx-eyebrow-dot" />
            {{ sectionMeta.eyebrow }}
          </span>
          <h1 class="kx-subpage-title">{{ frontmatter.pageHeading || page.title }}</h1>
          <p v-if="frontmatter.description" class="kx-subpage-desc">
            {{ frontmatter.description }}
          </p>
        </div>
      </section>

      <section class="kx-subpage-shell">
        <div class="kx-container">
          <div
            class="kx-subpage-grid"
            :class="{ 'kx-subpage-grid--single': sectionMeta.links.length === 0 }"
          >
            <aside v-if="sectionMeta.links.length > 0" class="kx-sidebar" data-pagefind-ignore>
              <div class="kx-sidebar-box">
                <h2 class="kx-sidebar-title">{{ sectionMeta.sidebarTitle }}</h2>
                <ul class="kx-sidebar-nav">
                  <li v-for="link in sectionMeta.links" :key="link.href">
                    <a :href="link.href" :class="{ 'is-active': isCurrentLink(link.href) }">
                      {{ link.label }}
                    </a>
                  </li>
                </ul>
              </div>

              <div class="kx-sidebar-cta">
                <h4>准备开始使用可信云？</h4>
                <p>查看 IEPL 专线全部月付、年付及 50GB 不限时流量包方案。</p>
                <a
                  :href="siteConfig.registerUrl"
                  target="_blank"
                  :rel="siteConfig.externalRel"
                  class="kx-btn kx-btn--white kx-btn--sm"
                  style="width: 100%;"
                >
                  前往注册与选购
                </a>
              </div>
            </aside>

            <article class="kx-prose">
              <Content />
            </article>
          </div>
        </div>
      </section>
    </main>

    <KxFooter />
    <MobileCtaBar />
  </div>
</template>

<style scoped>
.kx-app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.kx-main-home,
.kx-main-subpage {
  flex: 1;
}
</style>
