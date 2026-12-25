<script setup lang="ts">
import { ref, computed } from 'vue';
import { siteConfig } from '../../../../src/config/site';
import { recurringPlans, lifetimePlan } from '../../../../src/data/plans';

type FilterMode = 'all' | 'monthly' | 'yearly' | 'onetime';
const activeFilter = ref<FilterMode>('all');

const tabs: Array<{ id: FilterMode; label: string }> = [
  { id: 'all', label: '全部套餐' },
  { id: 'monthly', label: '月付套餐' },
  { id: 'yearly', label: '年付小礼包' },
  { id: 'onetime', label: '不限时流量包' }
];

const visibleRecurring = computed(() => {
  if (activeFilter.value === 'onetime') return [];
  if (activeFilter.value === 'all') return recurringPlans;
  return recurringPlans.filter((p) => p.category === activeFilter.value);
});

const showLifetime = computed(
  () => activeFilter.value === 'all' || activeFilter.value === 'onetime'
);
</script>

<template>
  <section id="pricing" class="kx-section kx-section--tinted">
    <div class="kx-container">
      <div class="kx-section-head kx-section-head--center">
        <span class="kx-eyebrow">
          <span class="kx-eyebrow-dot" />
          清晰透明的套餐体系
        </span>
        <h2 class="kx-h2">按实际流量与周期选择适合自己的方案</h2>
        <p class="kx-lead">
          全系套餐均标注全 IEPL 专线、全节点 1 倍倍率与多设备同时在线。周期套餐每 30 天自动刷新流量，另有一次性不限时包满足低频备用需求。
        </p>

        <div class="kx-filter-bar" role="tablist" aria-label="套餐分类筛选">
          <button
            v-for="tab in tabs"
            :key="tab.id"
            type="button"
            role="tab"
            :aria-selected="activeFilter === tab.id"
            class="kx-filter-pill"
            :class="{ 'is-active': activeFilter === tab.id }"
            @click="activeFilter = tab.id"
          >
            {{ tab.label }}
          </button>
        </div>
      </div>

      <!-- 周期订阅套餐卡片 -->
      <div v-if="visibleRecurring.length > 0" class="kx-plans-grid">
        <article
          v-for="plan in visibleRecurring"
          :key="plan.id"
          class="kx-card kx-plan-card"
          :class="{
            'is-featured': plan.featured,
            'is-yearly': plan.category === 'yearly'
          }"
        >
          <div class="kx-plan-head">
            <div>
              <span class="kx-plan-type">{{ plan.billingType }}</span>
              <h3>{{ plan.name }}</h3>
              <span class="kx-plan-en">{{ plan.enName }}</span>
            </div>
            <span v-if="plan.badge" class="kx-plan-badge" :class="{ 'is-hot': plan.featured }">
              {{ plan.badge }}
            </span>
          </div>

          <div class="kx-plan-price-box">
            <div class="kx-plan-price-row">
              <strong
                class="kx-plan-price kx-num"
                :class="{ 'is-conflict': plan.priceConflict }"
              >
                {{ plan.priceDisplay }}
              </strong>
              <span class="kx-plan-period">{{ plan.periodLabel }}</span>
            </div>
            <p v-if="plan.priceNote" class="kx-plan-price-note" :class="{ 'is-warn': plan.priceConflict }">
              {{ plan.priceNote }}
            </p>
          </div>

          <div class="kx-plan-quota">
            <span class="kx-quota-label">每月高速流量</span>
            <strong class="kx-quota-val kx-num">{{ plan.traffic }}</strong>
            <span class="kx-quota-reset">{{ plan.resetRule }}</span>
          </div>

          <p class="kx-plan-summary">{{ plan.summary }}</p>

          <ul class="kx-plan-features">
            <li v-for="feat in plan.features" :key="feat">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true">
                <path d="M5 13l4 4L19 7" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
              <span>{{ feat }}</span>
            </li>
          </ul>

          <div class="kx-plan-audience">
            <strong>适用人群：</strong>{{ plan.audience }}
          </div>

          <a
            :href="siteConfig.registerUrl"
            target="_blank"
            :rel="siteConfig.externalRel"
            class="kx-btn kx-plan-cta"
            :class="plan.featured ? 'kx-btn--primary' : 'kx-btn--secondary'"
          >
            {{ plan.ctaText }}
          </a>
        </article>
      </div>

      <!-- 轻量不限时包：独立区分展示 -->
      <article v-if="showLifetime" class="kx-lifetime-card">
        <div class="kx-lifetime-left">
          <div class="kx-lifetime-badges">
            <span class="kx-lifetime-pill">{{ lifetimePlan.badge }}</span>
            <span class="kx-lifetime-type">{{ lifetimePlan.billingType }}</span>
          </div>
          <h3>{{ lifetimePlan.name }}</h3>
          <p class="kx-lifetime-summary">{{ lifetimePlan.summary }}</p>
          <ul class="kx-lifetime-features">
            <li v-for="feat in lifetimePlan.features" :key="feat">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true">
                <path d="M5 13l4 4L19 7" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
              <span>{{ feat }}</span>
            </li>
          </ul>
          <p class="kx-lifetime-audience">
            <strong>适用人群：</strong>{{ lifetimePlan.audience }}
          </p>
        </div>

        <div class="kx-lifetime-right">
          <div class="kx-lifetime-price-row">
            <strong class="kx-num">{{ lifetimePlan.priceDisplay }}</strong>
            <span>{{ lifetimePlan.periodLabel }}</span>
          </div>
          <div class="kx-lifetime-quota">
            <strong class="kx-num">{{ lifetimePlan.traffic }}</strong>
            <span>{{ lifetimePlan.resetRule }}</span>
          </div>
          <a
            :href="siteConfig.registerUrl"
            target="_blank"
            :rel="siteConfig.externalRel"
            class="kx-btn kx-btn--white kx-btn--lg"
            style="width: 100%;"
          >
            {{ lifetimePlan.ctaText }}
          </a>
          <p class="kx-lifetime-note">{{ lifetimePlan.priceNote }}</p>
        </div>
      </article>

      <div class="kx-pricing-footnote">
        <p>
          购买提示：以上套餐信息依据可信云最新核对资料整理，所有套餐的最终售价、库存、付款方式及退款规则均以可信云注册结算页面实时显示为准。
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.kx-filter-bar {
  display: inline-flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  margin-top: 26px;
  padding: 6px;
  border-radius: var(--kx-radius-pill);
  background: rgba(255, 255, 255, 0.85);
  border: 1px solid var(--kx-border);
  box-shadow: var(--kx-shadow-xs);
}

.kx-filter-pill {
  min-height: 40px;
  padding: 8px 18px;
  border: 0;
  border-radius: var(--kx-radius-pill);
  background: transparent;
  font-size: 14px;
  font-weight: 600;
  color: var(--kx-text-secondary);
  transition: all 0.2s ease;
}

.kx-filter-pill:hover {
  color: var(--kx-electric);
}

.kx-filter-pill.is-active {
  color: #ffffff;
  background: var(--kx-grad-cta);
  box-shadow: 0 6px 18px rgba(37, 99, 235, 0.24);
}

.kx-plans-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 22px;
  align-items: stretch;
}

.kx-plan-card {
  padding: 26px;
  display: flex;
  flex-direction: column;
  background: rgba(255, 255, 255, 0.94);
}

.kx-plan-card.is-yearly {
  background: linear-gradient(180deg, rgba(240, 249, 255, 0.95) 0%, #ffffff 40%);
}

.kx-plan-card.is-featured {
  border: 1.5px solid rgba(37, 99, 235, 0.48);
  box-shadow: 0 22px 54px rgba(37, 99, 235, 0.16);
  background: linear-gradient(180deg, rgba(238, 245, 255, 0.98) 0%, #ffffff 44%);
}

.kx-plan-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 18px;
}

.kx-plan-type {
  display: inline-block;
  font-size: 12px;
  font-weight: 600;
  color: var(--kx-text-muted);
  margin-bottom: 4px;
}

.kx-plan-head h3 {
  margin: 0;
  font-size: 22px;
  font-weight: 800;
  color: var(--kx-navy);
  line-height: 1.25;
}

.kx-plan-en {
  font-size: 12px;
  color: var(--kx-text-muted);
}

.kx-plan-badge {
  padding: 5px 11px;
  border-radius: var(--kx-radius-pill);
  font-size: 12px;
  font-weight: 700;
  color: var(--kx-electric);
  background: rgba(37, 99, 235, 0.09);
  white-space: nowrap;
}

.kx-plan-badge.is-hot {
  color: #ffffff;
  background: var(--kx-grad-cta);
  box-shadow: 0 6px 16px rgba(37, 99, 235, 0.28);
}

.kx-plan-price-box {
  margin-bottom: 18px;
}

.kx-plan-price-row {
  display: flex;
  align-items: baseline;
  gap: 6px;
}

.kx-plan-price {
  font-size: 36px;
  font-weight: 800;
  letter-spacing: -0.03em;
  color: var(--kx-navy);
  line-height: 1.1;
}

.kx-plan-price.is-conflict {
  font-size: 24px;
  color: var(--kx-electric);
}

.kx-plan-period {
  font-size: 14px;
  font-weight: 600;
  color: var(--kx-text-muted);
}

.kx-plan-price-note {
  margin: 8px 0 0;
  font-size: 12.5px;
  line-height: 1.5;
  color: var(--kx-text-muted);
}

.kx-plan-price-note.is-warn {
  padding: 8px 11px;
  border-radius: 10px;
  background: rgba(37, 99, 235, 0.06);
  border: 1px dashed rgba(37, 99, 235, 0.28);
  color: var(--kx-navy-800);
}

.kx-plan-quota {
  padding: 14px 16px;
  border-radius: 16px;
  background: var(--kx-surface);
  border: 1px solid var(--kx-border);
  margin-bottom: 16px;
}

.kx-quota-label {
  display: block;
  font-size: 11.5px;
  font-weight: 600;
  color: var(--kx-text-muted);
}

.kx-quota-val {
  display: block;
  font-size: 21px;
  font-weight: 800;
  color: var(--kx-navy);
  margin: 2px 0;
}

.kx-quota-reset {
  display: block;
  font-size: 12px;
  color: var(--kx-text-secondary);
}

.kx-plan-summary {
  margin: 0 0 16px;
  font-size: 14px;
  line-height: 1.65;
  color: var(--kx-text-secondary);
}

.kx-plan-features {
  list-style: none;
  margin: 0 0 18px;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.kx-plan-features li {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  font-size: 13.5px;
  line-height: 1.5;
  color: var(--kx-text);
}

.kx-plan-features svg {
  color: var(--kx-electric);
  flex-shrink: 0;
  margin-top: 2px;
}

.kx-plan-audience {
  margin-top: auto;
  margin-bottom: 20px;
  padding-top: 14px;
  border-top: 1px solid var(--kx-border);
  font-size: 12.5px;
  line-height: 1.6;
  color: var(--kx-text-muted);
}

.kx-plan-audience strong {
  color: var(--kx-navy);
}

.kx-plan-cta {
  width: 100%;
}

/* 轻量不限时包独立卡片 */
.kx-lifetime-card {
  margin-top: 28px;
  padding: clamp(24px, 3.8vw, 38px);
  border-radius: var(--kx-radius-xl);
  background: var(--kx-grad-dark-card);
  color: #ffffff;
  display: grid;
  grid-template-columns: minmax(0, 1.35fr) minmax(260px, 0.65fr);
  gap: clamp(24px, 4vw, 44px);
  align-items: center;
  box-shadow: var(--kx-shadow-lg);
  position: relative;
  overflow: hidden;
}

.kx-lifetime-card::before {
  content: '';
  position: absolute;
  width: 340px;
  height: 340px;
  right: -80px;
  top: -120px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(56, 189, 248, 0.24), transparent 68%);
  pointer-events: none;
}

.kx-lifetime-badges {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-bottom: 12px;
}

.kx-lifetime-pill {
  padding: 5px 12px;
  border-radius: var(--kx-radius-pill);
  font-size: 12px;
  font-weight: 700;
  background: rgba(56, 189, 248, 0.2);
  color: #bae6fd;
  border: 1px solid rgba(186, 230, 253, 0.25);
}

.kx-lifetime-type {
  font-size: 12.5px;
  color: rgba(219, 234, 254, 0.78);
}

.kx-lifetime-left h3 {
  margin: 0 0 10px;
  font-size: clamp(22px, 2.8vw, 28px);
  font-weight: 800;
  color: #ffffff;
}

.kx-lifetime-summary {
  margin: 0 0 18px;
  font-size: 15px;
  line-height: 1.7;
  color: rgba(226, 236, 255, 0.88);
}

.kx-lifetime-features {
  list-style: none;
  margin: 0 0 16px;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px 18px;
}

.kx-lifetime-features li {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 13.5px;
  color: rgba(241, 245, 255, 0.94);
}

.kx-lifetime-features svg {
  color: #38bdf8;
  flex-shrink: 0;
  margin-top: 2px;
}

.kx-lifetime-audience {
  margin: 0;
  font-size: 13px;
  color: rgba(203, 220, 255, 0.78);
}

.kx-lifetime-right {
  position: relative;
  z-index: 1;
  padding: 24px;
  border-radius: 22px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.18);
  backdrop-filter: blur(14px);
}

.kx-lifetime-price-row {
  display: flex;
  align-items: baseline;
  gap: 8px;
  margin-bottom: 12px;
}

.kx-lifetime-price-row strong {
  font-size: 40px;
  font-weight: 800;
  line-height: 1;
  color: #ffffff;
}

.kx-lifetime-price-row span {
  font-size: 14px;
  color: rgba(219, 234, 254, 0.84);
}

.kx-lifetime-quota {
  padding: 12px 14px;
  border-radius: 14px;
  background: rgba(10, 29, 66, 0.36);
  margin-bottom: 18px;
}

.kx-lifetime-quota strong {
  display: block;
  font-size: 18px;
  font-weight: 800;
  color: #ffffff;
  margin-bottom: 3px;
}

.kx-lifetime-quota span {
  display: block;
  font-size: 12px;
  line-height: 1.5;
  color: rgba(203, 220, 255, 0.82);
}

.kx-lifetime-note {
  margin: 12px 0 0;
  font-size: 11.5px;
  line-height: 1.55;
  color: rgba(203, 220, 255, 0.74);
  text-align: center;
}

.kx-pricing-footnote {
  margin-top: 24px;
  padding: 16px 20px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.76);
  border: 1px solid var(--kx-border);
  text-align: center;
}

.kx-pricing-footnote p {
  margin: 0;
  font-size: 13px;
  line-height: 1.7;
  color: var(--kx-text-muted);
}

@media (max-width: 1040px) {
  .kx-plans-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .kx-lifetime-card {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .kx-plans-grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }

  .kx-plan-card {
    padding: 22px;
  }

  .kx-lifetime-features {
    grid-template-columns: 1fr;
  }
}
</style>
