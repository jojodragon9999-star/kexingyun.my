<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue';
import { siteConfig } from '../../../../src/config/site';

const visible = ref(false);

function updateVisibility() {
  const scrollY = window.scrollY;
  const docHeight = document.documentElement.scrollHeight;
  const winHeight = window.innerHeight;
  const nearBottom = scrollY + winHeight > docHeight - 520;
  visible.value = scrollY > 420 && !nearBottom;
}

onMounted(() => {
  updateVisibility();
  window.addEventListener('scroll', updateVisibility, { passive: true });
});

onBeforeUnmount(() => {
  window.removeEventListener('scroll', updateVisibility);
});
</script>

<template>
  <Transition name="kx-floatbar">
    <div v-if="visible" class="kx-mobile-cta-bar" role="region" aria-label="移动端快速注册入口">
      <div class="kx-mobile-cta-meta">
        <strong>可信云 IEPL 专线</strong>
        <span>60+ 节点 · 全节点 1 倍倍率</span>
      </div>
      <a
        :href="siteConfig.registerUrl"
        target="_blank"
        :rel="siteConfig.externalRel"
        class="kx-btn kx-btn--primary kx-btn--sm"
      >
        立即注册
      </a>
    </div>
  </Transition>
</template>

<style scoped>
.kx-mobile-cta-bar {
  display: none;
}

@media (max-width: 768px) {
  .kx-mobile-cta-bar {
    position: fixed;
    left: 12px;
    right: 12px;
    bottom: max(12px, env(safe-area-inset-bottom));
    z-index: 90;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 10px 12px 10px 16px;
    border-radius: 20px;
    background: rgba(255, 255, 255, 0.94);
    backdrop-filter: blur(18px);
    -webkit-backdrop-filter: blur(18px);
    border: 1px solid rgba(37, 99, 235, 0.18);
    box-shadow: 0 14px 36px rgba(10, 29, 66, 0.16);
  }

  .kx-mobile-cta-meta {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }

  .kx-mobile-cta-meta strong {
    font-size: 14px;
    font-weight: 700;
    color: var(--kx-navy);
    line-height: 1.25;
  }

  .kx-mobile-cta-meta span {
    font-size: 12px;
    color: var(--kx-text-muted);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
}

.kx-floatbar-enter-active,
.kx-floatbar-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}

.kx-floatbar-enter-from,
.kx-floatbar-leave-to {
  opacity: 0;
  transform: translateY(18px);
}
</style>
