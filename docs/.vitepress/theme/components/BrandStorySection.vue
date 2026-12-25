<script setup lang="ts">
import { siteConfig } from '../../../../src/config/site';

const facts = [
  { label: '持续运营起点', value: `${siteConfig.operatingSince} 年`, note: '专注综合型跨境网络连接服务' },
  { label: '核心线路方向', value: 'IEPL 专线', note: '面向日常与晚高峰的稳定连接' },
  { label: '流量计费方式', value: '全节点 1×', note: '按套餐额度透明扣减流量' },
  { label: '套餐结构覆盖', value: '6 档方案', note: '年付、月付阶梯与 50GB 不限时' }
];
</script>

<template>
  <section id="brand" class="kx-section">
    <div class="kx-container kx-story-grid">
      <div class="kx-story-copy">
        <span class="kx-eyebrow">
          <span class="kx-eyebrow-dot" />
          品牌介绍
        </span>
        <h2 class="kx-h2">认识可信云</h2>
        <p class="kx-story-p">
          可信云自 {{ siteConfig.operatingSince }} 年开始运营，专注于提供综合型网络连接服务。在产品建设上，品牌没有追逐浮夸的概念包装，而是将重心放在用户每天真正能感知的基础体验上：采用 IEPL 专线线路、覆盖常用亚太与北美节点地区、保持全节点 1 倍倍率计费，并支持多设备同时在线使用。
        </p>
        <p class="kx-story-p">
          围绕不同用户的使用频率与流量规模，可信云规划了从年费小礼包、150GB 至 1.2TB 月付套餐到 50GB 一次性不限时包的完整产品线，兼顾日常资料检索、ChatGPT / Claude / Gemini 等 AI 工具访问，以及海外流媒体观影等常见场景。
        </p>
        <div class="kx-story-actions">
          <a href="/about/" class="kx-btn kx-btn--secondary kx-btn--sm">了解品牌与本站披露说明</a>
          <a href="/help/" class="kx-btn kx-btn--ghost kx-btn--sm">前往帮助中心 →</a>
        </div>
      </div>

      <div class="kx-story-cards">
        <div v-for="fact in facts" :key="fact.label" class="kx-card kx-story-card">
          <span class="kx-story-label">{{ fact.label }}</span>
          <strong class="kx-story-val kx-num">{{ fact.value }}</strong>
          <p class="kx-story-note">{{ fact.note }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.kx-story-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
  gap: clamp(32px, 5vw, 56px);
  align-items: center;
}

.kx-story-p {
  margin: 0 0 16px;
  font-size: 15.5px;
  line-height: 1.82;
  color: var(--kx-text-secondary);
}

.kx-story-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 24px;
}

.kx-story-cards {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.kx-story-card {
  padding: 24px 22px;
  background: linear-gradient(155deg, rgba(255, 255, 255, 0.96) 0%, rgba(242, 246, 254, 0.85) 100%);
}

.kx-story-label {
  display: block;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--kx-text-muted);
  margin-bottom: 8px;
}

.kx-story-val {
  display: block;
  font-size: 26px;
  font-weight: 800;
  letter-spacing: -0.02em;
  background: var(--kx-grad-brand);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  margin-bottom: 6px;
}

.kx-story-note {
  margin: 0;
  font-size: 13px;
  line-height: 1.55;
  color: var(--kx-text-secondary);
}

@media (max-width: 960px) {
  .kx-story-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 480px) {
  .kx-story-cards {
    grid-template-columns: 1fr;
  }
}
</style>
