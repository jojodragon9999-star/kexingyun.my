<script setup lang="ts">
import { siteConfig } from '../../../../src/config/site';
import HeroNetworkVisual from './HeroNetworkVisual.vue';

const heroHighlights = [
  { value: '全 IEPL', label: '企业级内网专线架构' },
  { value: '1× 倍率', label: '全节点流量按实计费' },
  { value: '60+ 节点', label: '覆盖 6 大常用地区' }
];
</script>

<template>
  <section class="kx-hero">
    <div class="kx-hero-bg" aria-hidden="true">
      <div class="kx-hero-blob kx-hero-blob--1" />
      <div class="kx-hero-blob kx-hero-blob--2" />
      <div class="kx-hero-blob kx-hero-blob--3" />
    </div>

    <div class="kx-container kx-hero-grid">
      <div class="kx-hero-copy">
        <div class="kx-eyebrow">
          <span class="kx-eyebrow-dot" />
          <span>可信云 · 自 {{ siteConfig.operatingSince }} 年持续运营的 IEPL 专线品牌</span>
        </div>

        <h1 class="kx-hero-title">
          让<span class="kx-hero-accent">稳定连接</span>，<br />成为日常体验。
        </h1>

        <p class="kx-hero-subtitle">
          可信云提供 IEPL 专线网络服务，兼顾日常浏览、AI 工具、流媒体与多设备使用需求。清晰的阶梯套餐与全节点 1 倍倍率，让每一次跨区访问都简单、可靠。
        </p>

        <div class="kx-hero-actions">
          <a
            :href="siteConfig.registerUrl"
            target="_blank"
            :rel="siteConfig.externalRel"
            class="kx-btn kx-btn--primary kx-btn--lg"
          >
            <span>立即注册</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
              <path d="M5 12h14M13 5l7 7-7 7" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </a>
          <a href="#pricing" class="kx-btn kx-btn--secondary kx-btn--lg">
            查看套餐
          </a>
        </div>

        <div class="kx-hero-metrics">
          <div v-for="item in heroHighlights" :key="item.label" class="kx-hero-metric">
            <strong class="kx-num">{{ item.value }}</strong>
            <span>{{ item.label }}</span>
          </div>
        </div>

        <p class="kx-hero-disclosure">
          披露：本站为可信云产品介绍与推广合作站，注册链接含推广标识；具体服务条款与实时价格以注册后台为准。
        </p>
      </div>

      <div class="kx-hero-media">
        <HeroNetworkVisual />
      </div>
    </div>
  </section>
</template>

<style scoped>
.kx-hero {
  position: relative;
  padding: calc(var(--kx-nav-height) + clamp(40px, 6vw, 76px)) 0 clamp(60px, 7vw, 96px);
  overflow: hidden;
  background: linear-gradient(180deg, #f3f7ff 0%, #f8faff 54%, #ffffff 100%);
}

.kx-hero-bg {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
}

.kx-hero-blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(76px);
  animation: kxGradientDrift 14s ease-in-out infinite;
}

.kx-hero-blob--1 {
  width: 520px;
  height: 520px;
  background: rgba(37, 99, 235, 0.14);
  top: -140px;
  left: -120px;
}

.kx-hero-blob--2 {
  width: 480px;
  height: 480px;
  background: rgba(124, 58, 237, 0.12);
  top: -60px;
  right: -80px;
  animation-delay: -5s;
}

.kx-hero-blob--3 {
  width: 420px;
  height: 420px;
  background: rgba(14, 165, 233, 0.11);
  bottom: -160px;
  left: 38%;
  animation-delay: -9s;
}

.kx-hero-grid {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr);
  gap: clamp(32px, 5vw, 60px);
  align-items: center;
}

.kx-hero-title {
  margin: 0 0 20px;
  font-size: clamp(34px, 4.9vw, 58px);
  line-height: 1.15;
  letter-spacing: -0.03em;
  font-weight: 800;
  color: var(--kx-navy);
}

.kx-hero-accent {
  background: linear-gradient(135deg, #2563eb 0%, #4f46e5 55%, #0ea5e9 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.kx-hero-subtitle {
  margin: 0 0 30px;
  max-width: 560px;
  font-size: clamp(15.5px, 1.55vw, 18px);
  line-height: 1.75;
  color: var(--kx-text-secondary);
}

.kx-hero-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px;
  margin-bottom: 34px;
}

.kx-hero-metrics {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
  max-width: 540px;
  margin-bottom: 18px;
}

.kx-hero-metric {
  padding: 14px 16px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.78);
  border: 1px solid rgba(15, 38, 84, 0.08);
  backdrop-filter: blur(12px);
  box-shadow: var(--kx-shadow-xs);
}

.kx-hero-metric strong {
  display: block;
  font-size: 17px;
  font-weight: 800;
  color: var(--kx-navy);
  margin-bottom: 3px;
}

.kx-hero-metric span {
  display: block;
  font-size: 12px;
  color: var(--kx-text-muted);
  line-height: 1.4;
}

.kx-hero-disclosure {
  margin: 0;
  font-size: 12px;
  color: var(--kx-text-muted);
  line-height: 1.6;
}

.kx-hero-media {
  display: flex;
  justify-content: center;
}

@media (max-width: 960px) {
  .kx-hero-grid {
    grid-template-columns: 1fr;
    gap: 36px;
  }

  .kx-hero-copy {
    text-align: left;
  }

  .kx-hero-metrics {
    max-width: 100%;
  }
}

@media (max-width: 640px) {
  .kx-hero {
    padding-top: calc(var(--kx-nav-height) + 26px);
    padding-bottom: 48px;
  }

  .kx-hero-title {
    font-size: 32px;
    margin-bottom: 14px;
  }

  .kx-hero-subtitle {
    font-size: 15px;
    margin-bottom: 24px;
  }

  .kx-hero-actions {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
    margin-bottom: 24px;
  }

  .kx-hero-actions .kx-btn {
    width: 100%;
    padding-inline: 16px;
  }

  .kx-hero-metrics {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 8px;
  }

  .kx-hero-metric {
    padding: 11px 10px;
    border-radius: 13px;
  }

  .kx-hero-metric strong {
    font-size: 14.5px;
  }

  .kx-hero-metric span {
    font-size: 11px;
  }
}
</style>
