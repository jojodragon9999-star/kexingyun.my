<script setup lang="ts">
const pillars = [
  {
    title: 'IEPL 企业级内网专线',
    detail: '通过运营商内网专线完成跨境数据转发，减少普通公网出口波动与绕路。'
  },
  {
    title: '全节点 1 倍倍率计费',
    detail: '热门地区与常规地区均按 1× 计费，流量消耗直白可控，不设隐性倍率门槛。'
  },
  {
    title: '兼顾晚高峰网络体验',
    detail: '品牌资料重点强调晚高峰表现与单节点峰值最高 2.5Gbps 规格（实际速率受本地宽带影响）。'
  },
  {
    title: '多地区节点与多终端在线',
    detail: '支持香港、台湾、日本、新加坡、美国与马来西亚等地区节点切换，支持多设备同时连接。'
  }
];
</script>

<template>
  <section id="network" class="kx-section kx-section--tinted">
    <div class="kx-container kx-net-grid">
      <div class="kx-net-copy">
        <span class="kx-eyebrow">
          <span class="kx-eyebrow-dot" />
          网络线路架构
        </span>
        <h2 class="kx-h2">专注网络体验，打造稳定连接。</h2>
        <p class="kx-lead">
          相比传统公网直连或容易在晚间拥堵的普通中转线路，可信云以 IEPL 专线为核心路线，力求在跨区办公、AI 实时交互与高清视频加载中保持更平稳的连接节奏。
        </p>

        <div class="kx-net-list">
          <div v-for="p in pillars" :key="p.title" class="kx-net-item">
            <span class="kx-net-check" aria-hidden="true">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6">
                <path d="M5 13l4 4L19 7" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </span>
            <div>
              <h3>{{ p.title }}</h3>
              <p>{{ p.detail }}</p>
            </div>
          </div>
        </div>

        <div class="kx-net-link-wrap">
          <a href="/help/iepl-and-multiplier/" class="kx-inline-link">
            深入阅读：什么是 IEPL 专线与 1 倍倍率 →
          </a>
        </div>
      </div>

      <!-- 原创概念架构示意图（非实时监控） -->
      <div class="kx-arch-card">
        <div class="kx-arch-header">
          <span class="kx-arch-pill">概念架构示意图</span>
          <span class="kx-arch-sub">IEPL 专线传输逻辑</span>
        </div>

        <div class="kx-arch-flow">
          <div class="kx-arch-layer">
            <span class="kx-layer-step">01</span>
            <div class="kx-layer-body">
              <strong>多终端设备接入</strong>
              <p>Windows · macOS · Android · iOS 多设备同时在线</p>
            </div>
          </div>

          <div class="kx-arch-connector" aria-hidden="true">
            <span class="kx-connector-line" />
            <span class="kx-connector-tag">加密接入入口</span>
          </div>

          <div class="kx-arch-layer kx-arch-layer--core">
            <span class="kx-layer-step">02</span>
            <div class="kx-layer-body">
              <strong>IEPL 企业级内网专线骨干</strong>
              <p>点对点内网传输 · 全节点 1× 倍率 · 兼顾晚高峰稳定性</p>
            </div>
          </div>

          <div class="kx-arch-connector" aria-hidden="true">
            <span class="kx-connector-line" />
            <span class="kx-connector-tag">多地区节点分发</span>
          </div>

          <div class="kx-arch-layer">
            <span class="kx-layer-step">03</span>
            <div class="kx-layer-body">
              <strong>6 大地区 60+ 节点出口</strong>
              <div class="kx-arch-chips">
                <span>香港</span>
                <span>台湾</span>
                <span>日本</span>
                <span>新加坡</span>
                <span>美国</span>
                <span>马来西亚</span>
              </div>
            </div>
          </div>

          <div class="kx-arch-connector" aria-hidden="true">
            <span class="kx-connector-line" />
            <span class="kx-connector-tag">常见服务场景</span>
          </div>

          <div class="kx-arch-layer">
            <span class="kx-layer-step">04</span>
            <div class="kx-layer-body">
              <strong>日常浏览 · AI 工具 · 海外流媒体</strong>
              <p>ChatGPT / Claude / Gemini / Netflix / Disney+ / YouTube</p>
            </div>
          </div>
        </div>

        <p class="kx-arch-note">
          说明：本图为概念性网络架构展示，仅用于解释 IEPL 专线传输原理，不代表真实物理机房拓扑或实时服务器监控数据。
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.kx-net-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: clamp(32px, 5vw, 56px);
  align-items: center;
}

.kx-net-list {
  margin-top: 28px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.kx-net-item {
  display: flex;
  align-items: flex-start;
  gap: 14px;
}

.kx-net-check {
  width: 28px;
  height: 28px;
  border-radius: 10px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #2563eb, #6366f1);
  color: #ffffff;
  flex-shrink: 0;
  margin-top: 2px;
  box-shadow: 0 6px 16px rgba(37, 99, 235, 0.24);
}

.kx-net-item h3 {
  margin: 0 0 4px;
  font-size: 16.5px;
  font-weight: 700;
  color: var(--kx-navy);
}

.kx-net-item p {
  margin: 0;
  font-size: 14.5px;
  line-height: 1.65;
  color: var(--kx-text-secondary);
}

.kx-net-link-wrap {
  margin-top: 26px;
}

.kx-inline-link {
  display: inline-flex;
  align-items: center;
  font-size: 14.5px;
  font-weight: 600;
  color: var(--kx-electric);
  padding: 6px 0;
  border-bottom: 1.5px solid rgba(37, 99, 235, 0.28);
  transition: border-color 0.2s ease, transform 0.2s ease;
}

.kx-inline-link:hover {
  border-color: var(--kx-electric);
}

.kx-arch-card {
  padding: clamp(22px, 3.2vw, 32px);
  border-radius: var(--kx-radius-xl);
  background: rgba(255, 255, 255, 0.88);
  border: 1px solid rgba(255, 255, 255, 0.95);
  box-shadow: var(--kx-shadow-md);
  backdrop-filter: blur(18px);
}

.kx-arch-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 22px;
}

.kx-arch-pill {
  padding: 5px 12px;
  border-radius: var(--kx-radius-pill);
  font-size: 12px;
  font-weight: 700;
  color: var(--kx-electric);
  background: rgba(37, 99, 235, 0.1);
}

.kx-arch-sub {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--kx-text-muted);
}

.kx-arch-flow {
  display: flex;
  flex-direction: column;
}

.kx-arch-layer {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  padding: 16px 18px;
  border-radius: 18px;
  background: var(--kx-surface);
  border: 1px solid var(--kx-border);
}

.kx-arch-layer--core {
  background: var(--kx-grad-dark-card);
  border-color: rgba(99, 102, 241, 0.35);
  color: #ffffff;
  box-shadow: 0 14px 32px rgba(10, 29, 66, 0.2);
}

.kx-layer-step {
  width: 30px;
  height: 30px;
  border-radius: 10px;
  background: rgba(37, 99, 235, 0.12);
  color: var(--kx-electric);
  font-size: 12px;
  font-weight: 800;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.kx-arch-layer--core .kx-layer-step {
  background: rgba(255, 255, 255, 0.16);
  color: #ffffff;
}

.kx-layer-body strong {
  display: block;
  font-size: 15px;
  font-weight: 700;
  color: var(--kx-navy);
  margin-bottom: 3px;
}

.kx-arch-layer--core .kx-layer-body strong {
  color: #ffffff;
}

.kx-layer-body p {
  margin: 0;
  font-size: 13px;
  line-height: 1.55;
  color: var(--kx-text-secondary);
}

.kx-arch-layer--core .kx-layer-body p {
  color: rgba(219, 234, 254, 0.88);
}

.kx-arch-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 6px;
}

.kx-arch-chips span {
  padding: 3px 9px;
  border-radius: 8px;
  font-size: 12px;
  font-weight: 600;
  color: var(--kx-navy);
  background: #ffffff;
  border: 1px solid var(--kx-border);
}

.kx-arch-connector {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 6px 0 6px 32px;
}

.kx-connector-line {
  width: 2px;
  height: 18px;
  background: linear-gradient(180deg, rgba(37, 99, 235, 0.25), rgba(99, 102, 241, 0.65));
  border-radius: 2px;
}

.kx-connector-tag {
  font-size: 11.5px;
  font-weight: 600;
  color: var(--kx-text-muted);
}

.kx-arch-note {
  margin: 18px 0 0;
  font-size: 12px;
  line-height: 1.6;
  color: var(--kx-text-muted);
}

@media (max-width: 960px) {
  .kx-net-grid {
    grid-template-columns: 1fr;
  }
}
</style>
