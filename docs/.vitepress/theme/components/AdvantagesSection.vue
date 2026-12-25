<script setup lang="ts">
const advantages = [
  {
    id: 'iepl',
    title: '全 IEPL 专线架构',
    desc: '围绕企业级 IEPL 内网专线构建骨干通道，减少公网跨境出口拥堵干扰，兼顾日常与晚高峰连接体验。',
    tag: '专线通道'
  },
  {
    id: 'multiplier',
    title: '全节点 1 倍倍率',
    desc: '资料标注全部节点统一按 1× 倍率计算流量，不使用虚高倍率消耗额度，每一 GB 都清晰可预估。',
    tag: '透明计费'
  },
  {
    id: 'devices',
    title: '多设备同时在线',
    desc: '品牌资料说明不限设备数量，可在个人电脑、手机、平板等常用终端同步配置使用，切换无需反复踢下线。',
    tag: '全端协同'
  },
  {
    id: 'regions',
    title: '全球多地区覆盖',
    desc: '覆盖香港、台湾、日本、新加坡、美国与马来西亚等 6 大常用地区，品牌资料整体规模标注为 60+ 节点。',
    tag: '60+ 节点'
  },
  {
    id: 'scenarios',
    title: 'AI 与流媒体场景',
    desc: '结合原生 IP 节点特性，兼顾 ChatGPT、Claude、Gemini 等 AI 工具以及 Netflix、Disney+、YouTube、TikTok 场景。',
    tag: '原生 IP 资料'
  },
  {
    id: 'plans',
    title: '丰富阶梯套餐体系',
    desc: '从 ¥96 年费小礼包、150GB–1.2TB 月付套餐到 50GB 一次性不限时包，轻量备用与重度主力皆可匹配。',
    tag: '按需灵活'
  }
];
</script>

<template>
  <section id="advantages" class="kx-section">
    <div class="kx-container">
      <div class="kx-section-head kx-section-head--center">
        <span class="kx-eyebrow">
          <span class="kx-eyebrow-dot" />
          核心产品优势
        </span>
        <h2 class="kx-h2">围绕日常真实体验打磨每一项基础能力</h2>
        <p class="kx-lead">
          不做噱头参数堆砌，聚焦专线传输品质、流量透明规则、多端使用便利性与覆盖不同预算的清晰套餐体系。
        </p>
      </div>

      <div class="kx-adv-grid">
        <article v-for="item in advantages" :key="item.id" class="kx-card kx-adv-card">
          <div class="kx-adv-top">
            <div class="kx-adv-icon" aria-hidden="true">
              <!-- IEPL -->
              <svg v-if="item.id === 'iepl'" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9">
                <path d="M13 2L4 14h7l-1 8 10-12h-7l0-8z" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
              <!-- 1x Multiplier -->
              <svg v-else-if="item.id === 'multiplier'" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9">
                <circle cx="12" cy="12" r="9" />
                <path d="M9.5 9.5L12 7.5V16.5M9.5 16.5h5" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
              <!-- Multi-device -->
              <svg v-else-if="item.id === 'devices'" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9">
                <rect x="2.5" y="4.5" width="14" height="10" rx="2" />
                <path d="M6.5 18.5h6" stroke-linecap="round" />
                <rect x="15.5" y="9.5" width="6" height="10" rx="1.5" />
              </svg>
              <!-- Regions -->
              <svg v-else-if="item.id === 'regions'" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9">
                <circle cx="12" cy="12" r="9" />
                <path d="M3.6 9h16.8M3.6 15h16.8M12 3a13.5 13.5 0 0 1 0 18M12 3a13.5 13.5 0 0 0 0 18" />
              </svg>
              <!-- Scenarios -->
              <svg v-else-if="item.id === 'scenarios'" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9">
                <path d="M12 3l2.2 5.4L20 10.5l-5.8 2.1L12 18l-2.2-5.4L4 10.5l5.8-2.1L12 3z" stroke-linejoin="round" />
                <path d="M18.5 15.5l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9.9-2.1z" stroke-linejoin="round" />
              </svg>
              <!-- Plans -->
              <svg v-else width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9">
                <path d="M12 2L3 7l9 5 9-5-9-5z" stroke-linejoin="round" />
                <path d="M3 12l9 5 9-5M3 17l9 5 9-5" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </div>
            <span class="kx-adv-tag">{{ item.tag }}</span>
          </div>

          <h3>{{ item.title }}</h3>
          <p>{{ item.desc }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.kx-adv-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 22px;
}

.kx-adv-card {
  padding: 28px;
  display: flex;
  flex-direction: column;
}

.kx-adv-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
}

.kx-adv-icon {
  width: 50px;
  height: 50px;
  border-radius: 16px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--kx-electric);
  background: linear-gradient(135deg, rgba(37, 99, 235, 0.11) 0%, rgba(99, 102, 241, 0.14) 100%);
  border: 1px solid rgba(37, 99, 235, 0.14);
}

.kx-adv-tag {
  padding: 4px 11px;
  border-radius: var(--kx-radius-pill);
  font-size: 12px;
  font-weight: 600;
  color: var(--kx-navy-700);
  background: var(--kx-surface);
  border: 1px solid var(--kx-border);
}

.kx-adv-card h3 {
  margin: 0 0 10px;
  font-size: 19px;
  font-weight: 700;
  color: var(--kx-navy);
}

.kx-adv-card p {
  margin: 0;
  font-size: 14.5px;
  line-height: 1.72;
  color: var(--kx-text-secondary);
}

@media (max-width: 960px) {
  .kx-adv-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .kx-adv-grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }

  .kx-adv-card {
    padding: 22px;
  }
}
</style>
