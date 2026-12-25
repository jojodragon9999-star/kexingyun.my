<script setup lang="ts">
import { ref } from 'vue';
import { regions, regionSummary } from '../../../../src/data/regions';

const activeId = ref<string>('hk');
</script>

<template>
  <section id="regions" class="kx-section">
    <div class="kx-container">
      <div class="kx-section-head kx-section-head--center">
        <span class="kx-eyebrow">
          <span class="kx-eyebrow-dot" />
          全球节点分布
        </span>
        <h2 class="kx-h2">覆盖 6 大核心地区，资料标注 {{ regionSummary.totalLabel }}</h2>
        <p class="kx-lead">
          精选亚太低延迟核心与北美热门区域节点，兼顾近邻加速、AI 工具访问与海外影音解锁场景。
        </p>
      </div>

      <!-- 立体抽象区域分布可视化面板 -->
      <div class="kx-map-panel">
        <div class="kx-map-stage" aria-label="可信云主要节点地区概念分布图">
          <svg class="kx-map-svg" viewBox="0 0 900 320" fill="none" aria-hidden="true">
            <defs>
              <radialGradient id="kx-map-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.28" />
                <stop offset="100%" stop-color="#38BDF8" stop-opacity="0" />
              </radialGradient>
              <linearGradient id="kx-route-line" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#60A5FA" stop-opacity="0.25" />
                <stop offset="50%" stop-color="#38BDF8" stop-opacity="0.85" />
                <stop offset="100%" stop-color="#A78BFA" stop-opacity="0.55" />
              </linearGradient>
            </defs>

            <!-- 柔和抽象地形云层 -->
            <ellipse cx="470" cy="165" rx="340" ry="125" fill="url(#kx-map-glow)" />
            <path d="M180 215 Q320 110 500 172 T774 122" stroke="url(#kx-route-line)" stroke-width="2" stroke-dasharray="6 6" />
            <path d="M378 214 Q455 190 504 173" stroke="url(#kx-route-line)" stroke-width="1.8" />
            <path d="M423 236 Q470 206 504 173" stroke="url(#kx-route-line)" stroke-width="1.8" />
            <path d="M504 173 Q580 140 648 112" stroke="url(#kx-route-line)" stroke-width="1.8" />
            <path d="M504 173 Q540 164 567 163" stroke="url(#kx-route-line)" stroke-width="1.8" />
            <path d="M648 112 Q710 105 774 122" stroke="url(#kx-route-line)" stroke-width="1.8" />
          </svg>

          <button
            v-for="region in regions"
            :key="region.id"
            type="button"
            class="kx-map-pin"
            :class="{ 'is-active': activeId === region.id }"
            :style="{ left: `${region.x}%`, top: `${region.y}%` }"
            @mouseenter="activeId = region.id"
            @focus="activeId = region.id"
            @click="activeId = region.id"
          >
            <span class="kx-pin-dot" />
            <span class="kx-pin-pill">
              <strong>{{ region.name }}</strong>
              <em class="kx-num">{{ region.nodeCount }}</em>
            </span>
          </button>

          <div class="kx-map-badge">
            <span class="kx-map-badge-num kx-num">{{ regionSummary.totalLabel }}</span>
            <span class="kx-map-badge-sub">资料标注节点规模 · 6 个明确地区</span>
          </div>
        </div>
      </div>

      <!-- 地区卡片网格 -->
      <div class="kx-region-grid">
        <article
          v-for="region in regions"
          :key="region.id"
          class="kx-card kx-region-card"
          :class="{ 'is-active': activeId === region.id }"
          @mouseenter="activeId = region.id"
        >
          <div class="kx-region-top">
            <div class="kx-region-id">
              <span class="kx-region-code">{{ region.code }}</span>
              <div>
                <h3>{{ region.name }}</h3>
                <span class="kx-region-en">{{ region.enName }}</span>
              </div>
            </div>
            <span class="kx-region-count kx-num">{{ region.nodeLabel }}</span>
          </div>
          <p class="kx-region-desc">{{ region.highlights }}</p>
        </article>
      </div>

      <p class="kx-region-footnote">{{ regionSummary.note }}</p>
    </div>
  </section>
</template>

<style scoped>
.kx-map-panel {
  margin-bottom: 28px;
  border-radius: var(--kx-radius-xl);
  background: var(--kx-grad-dark-card);
  padding: 18px;
  box-shadow: var(--kx-shadow-lg);
  overflow: hidden;
}

.kx-map-stage {
  position: relative;
  height: 290px;
  border-radius: 22px;
  background:
    radial-gradient(circle at 25% 30%, rgba(56, 189, 248, 0.16), transparent 50%),
    radial-gradient(circle at 82% 28%, rgba(139, 92, 246, 0.2), transparent 46%),
    rgba(7, 20, 46, 0.45);
  border: 1px solid rgba(255, 255, 255, 0.12);
  overflow: hidden;
}

.kx-map-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.kx-map-pin {
  position: absolute;
  transform: translate(-50%, -50%);
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: transparent;
  border: 0;
  padding: 4px;
  color: #ffffff;
  z-index: 2;
}

.kx-pin-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #38bdf8;
  box-shadow: 0 0 0 5px rgba(56, 189, 248, 0.26);
  transition: transform 0.2s ease, background-color 0.2s ease;
}

.kx-map-pin.is-active .kx-pin-dot {
  background: #ffffff;
  transform: scale(1.22);
  box-shadow: 0 0 0 7px rgba(56, 189, 248, 0.42);
}

.kx-pin-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 10px;
  border-radius: var(--kx-radius-pill);
  background: rgba(15, 34, 72, 0.78);
  border: 1px solid rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(8px);
  font-size: 12.5px;
  transition: all 0.2s ease;
}

.kx-pin-pill strong {
  font-weight: 600;
}

.kx-pin-pill em {
  font-style: normal;
  font-size: 11px;
  font-weight: 700;
  padding: 1px 6px;
  border-radius: 999px;
  background: rgba(56, 189, 248, 0.22);
  color: #bae6fd;
}

.kx-map-pin.is-active .kx-pin-pill {
  background: #ffffff;
  color: var(--kx-navy);
  border-color: #ffffff;
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.28);
}

.kx-map-pin.is-active .kx-pin-pill em {
  background: rgba(37, 99, 235, 0.12);
  color: var(--kx-electric);
}

.kx-map-badge {
  position: absolute;
  left: 22px;
  bottom: 20px;
  padding: 12px 16px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.11);
  border: 1px solid rgba(255, 255, 255, 0.16);
  backdrop-filter: blur(12px);
  color: #ffffff;
}

.kx-map-badge-num {
  display: block;
  font-size: 22px;
  font-weight: 800;
  line-height: 1.15;
}

.kx-map-badge-sub {
  font-size: 12px;
  color: rgba(219, 234, 254, 0.8);
}

.kx-region-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}

.kx-region-card {
  padding: 22px;
}

.kx-region-card.is-active {
  border-color: var(--kx-electric);
  box-shadow: 0 16px 38px rgba(37, 99, 235, 0.14);
}

.kx-region-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 12px;
}

.kx-region-id {
  display: flex;
  align-items: center;
  gap: 12px;
}

.kx-region-code {
  width: 42px;
  height: 42px;
  border-radius: 14px;
  background: linear-gradient(135deg, rgba(37, 99, 235, 0.12), rgba(99, 102, 241, 0.16));
  color: var(--kx-electric);
  font-size: 13px;
  font-weight: 800;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.kx-region-card h3 {
  margin: 0;
  font-size: 17px;
  font-weight: 700;
  color: var(--kx-navy);
}

.kx-region-en {
  font-size: 12px;
  color: var(--kx-text-muted);
}

.kx-region-count {
  padding: 5px 11px;
  border-radius: var(--kx-radius-pill);
  font-size: 12.5px;
  font-weight: 700;
  color: var(--kx-navy);
  background: var(--kx-surface);
  border: 1px solid var(--kx-border);
  white-space: nowrap;
}

.kx-region-desc {
  margin: 0;
  font-size: 14px;
  line-height: 1.65;
  color: var(--kx-text-secondary);
}

.kx-region-footnote {
  margin: 22px auto 0;
  max-width: 820px;
  text-align: center;
  font-size: 12.5px;
  line-height: 1.7;
  color: var(--kx-text-muted);
}

@media (max-width: 960px) {
  .kx-region-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .kx-map-panel {
    display: none;
  }

  .kx-region-grid {
    grid-template-columns: 1fr;
    gap: 14px;
  }

  .kx-region-card {
    padding: 18px;
  }
}
</style>
