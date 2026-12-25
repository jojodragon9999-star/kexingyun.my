<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount, watch } from 'vue';
import { useRoute } from 'vitepress';
import { siteConfig } from '../../../../src/config/site';
import KxLogo from './KxLogo.vue';

const route = useRoute();
const isScrolled = ref(false);
const mobileOpen = ref(false);

const navItems = [
  { label: '首页', href: '/' },
  { label: '产品优势', href: '/#advantages' },
  { label: '套餐价格', href: '/#pricing' },
  { label: '节点地区', href: '/#regions' },
  { label: '使用教程', href: '/tutorials/' },
  { label: '常见问题', href: '/faq/' }
];

function handleScroll() {
  isScrolled.value = window.scrollY > 18;
}

function toggleMobile() {
  mobileOpen.value = !mobileOpen.value;
}

function closeMobile() {
  mobileOpen.value = false;
}

function isActive(href: string): boolean {
  const path = route.path;
  if (href === '/') return path === '/' || path === '/index.html';
  if (href.startsWith('/#')) return false;
  return path.startsWith(href);
}

watch(
  () => route.path,
  () => {
    mobileOpen.value = false;
  }
);

onMounted(() => {
  handleScroll();
  window.addEventListener('scroll', handleScroll, { passive: true });
});

onBeforeUnmount(() => {
  window.removeEventListener('scroll', handleScroll);
});
</script>

<template>
  <header class="kx-header" :class="{ 'is-scrolled': isScrolled, 'is-open': mobileOpen }">
    <div class="kx-container kx-header-inner">
      <a href="/" class="kx-brand-link" aria-label="可信云首页">
        <KxLogo :size="36" />
      </a>

      <nav class="kx-nav" aria-label="主导航">
        <a
          v-for="item in navItems"
          :key="item.label"
          :href="item.href"
          class="kx-nav-link"
          :class="{ 'is-active': isActive(item.href) }"
        >
          {{ item.label }}
        </a>
      </nav>

      <div class="kx-header-actions">
        <a
          :href="siteConfig.loginUrl"
          target="_blank"
          :rel="siteConfig.externalRel"
          class="kx-btn kx-btn--ghost kx-btn--sm"
        >
          登录
        </a>
        <a
          :href="siteConfig.registerUrl"
          target="_blank"
          :rel="siteConfig.externalRel"
          class="kx-btn kx-btn--primary kx-btn--sm"
        >
          立即注册
        </a>
      </div>

      <button
        type="button"
        class="kx-menu-toggle"
        :aria-expanded="mobileOpen"
        aria-label="展开或收起导航菜单"
        @click="toggleMobile"
      >
        <span class="kx-burger" :class="{ 'is-open': mobileOpen }">
          <i />
          <i />
          <i />
        </span>
      </button>
    </div>

    <Transition name="kx-drawer">
      <div v-if="mobileOpen" class="kx-mobile-drawer">
        <div class="kx-container kx-mobile-drawer-inner">
          <nav class="kx-mobile-nav" aria-label="移动端主导航">
            <a
              v-for="item in navItems"
              :key="item.label"
              :href="item.href"
              class="kx-mobile-link"
              @click="closeMobile"
            >
              <span>{{ item.label }}</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path d="M9 18l6-6-6-6" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </a>
            <a href="/help/" class="kx-mobile-link" @click="closeMobile">
              <span>帮助中心</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path d="M9 18l6-6-6-6" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </a>
          </nav>

          <div class="kx-mobile-actions">
            <a
              :href="siteConfig.loginUrl"
              target="_blank"
              :rel="siteConfig.externalRel"
              class="kx-btn kx-btn--secondary"
              @click="closeMobile"
            >
              登录账号
            </a>
            <a
              :href="siteConfig.registerUrl"
              target="_blank"
              :rel="siteConfig.externalRel"
              class="kx-btn kx-btn--primary"
              @click="closeMobile"
            >
              立即注册可信云
            </a>
          </div>
        </div>
      </div>
    </Transition>
  </header>
</template>

<style scoped>
.kx-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  height: var(--kx-nav-height);
  background: rgba(255, 255, 255, 0.72);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  border-bottom: 1px solid rgba(15, 38, 84, 0.06);
  transition: background-color 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
}

.kx-header.is-scrolled {
  background: rgba(255, 255, 255, 0.9);
  border-bottom-color: var(--kx-border);
  box-shadow: 0 8px 28px rgba(10, 29, 66, 0.06);
}

.kx-header-inner {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}

.kx-brand-link {
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
}

.kx-nav {
  display: flex;
  align-items: center;
  gap: 6px;
}

.kx-nav-link {
  padding: 8px 14px;
  border-radius: var(--kx-radius-pill);
  font-size: 14.5px;
  font-weight: 500;
  color: var(--kx-text-secondary);
  transition: color 0.18s ease, background-color 0.18s ease;
}

.kx-nav-link:hover,
.kx-nav-link.is-active {
  color: var(--kx-electric);
  background: rgba(37, 99, 235, 0.07);
}

.kx-header-actions {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
}

.kx-menu-toggle {
  display: none;
  width: 44px;
  height: 44px;
  border-radius: 12px;
  border: 1px solid var(--kx-border);
  background: rgba(255, 255, 255, 0.85);
  align-items: center;
  justify-content: center;
  padding: 0;
}

.kx-burger {
  width: 20px;
  height: 14px;
  position: relative;
  display: block;
}

.kx-burger i {
  position: absolute;
  left: 0;
  width: 100%;
  height: 2px;
  border-radius: 2px;
  background: var(--kx-navy);
  transition: transform 0.22s ease, opacity 0.2s ease, top 0.22s ease;
}

.kx-burger i:nth-child(1) { top: 0; }
.kx-burger i:nth-child(2) { top: 6px; }
.kx-burger i:nth-child(3) { top: 12px; }

.kx-burger.is-open i:nth-child(1) {
  top: 6px;
  transform: rotate(45deg);
}
.kx-burger.is-open i:nth-child(2) {
  opacity: 0;
}
.kx-burger.is-open i:nth-child(3) {
  top: 6px;
  transform: rotate(-45deg);
}

.kx-mobile-drawer {
  position: fixed;
  top: var(--kx-nav-height);
  left: 0;
  right: 0;
  background: #ffffff;
  border-bottom: 1px solid var(--kx-border);
  box-shadow: 0 28px 60px rgba(10, 29, 66, 0.16);
  max-height: calc(100vh - var(--kx-nav-height));
  overflow-y: auto;
  z-index: 99;
}

.kx-mobile-drawer-inner {
  padding-top: 14px;
  padding-bottom: 24px;
}

.kx-mobile-nav {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 18px;
}

.kx-mobile-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 48px;
  padding: 12px 14px;
  border-radius: 12px;
  font-size: 15.5px;
  font-weight: 600;
  color: var(--kx-navy);
  transition: background-color 0.16s ease, color 0.16s ease;
}

.kx-mobile-link:hover {
  background: var(--kx-surface);
  color: var(--kx-electric);
}

.kx-mobile-actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.kx-drawer-enter-active,
.kx-drawer-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.kx-drawer-enter-from,
.kx-drawer-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

@media (max-width: 960px) {
  .kx-nav,
  .kx-header-actions {
    display: none;
  }

  .kx-menu-toggle {
    display: inline-flex;
  }
}
</style>
