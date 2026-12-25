<script setup lang="ts">
import { ref, computed } from 'vue';
import { siteConfig, isPromotionActive } from '../../../../src/config/site';

const active = computed(() => isPromotionActive());
const promo = siteConfig.promotion;
const copied = ref(false);
let timer: ReturnType<typeof setTimeout> | null = null;

async function copyCode() {
  try {
    await navigator.clipboard.writeText(promo.code);
  } catch {
    const el = document.createElement('textarea');
    el.value = promo.code;
    el.style.position = 'fixed';
    el.style.opacity = '0';
    document.body.appendChild(el);
    el.select();
    document.execCommand('copy');
    document.body.removeChild(el);
  }
  copied.value = true;
  if (timer) clearTimeout(timer);
  timer = setTimeout(() => {
    copied.value = false;
  }, 2400);
}
</script>

<template>
  <!-- 仅当优惠码已核验且处于有效起止时间内才渲染；过期或未核验自动隐藏 -->
  <section v-if="active" id="promo" class="kx-section kx-promo-section">
    <div class="kx-container">
      <div class="kx-promo-card">
        <div class="kx-promo-info">
          <span class="kx-promo-badge">限时活动 · 已核验有效</span>
          <h2>{{ promo.title }}</h2>
          <p v-if="promo.discountLabel || promo.applicablePlans" class="kx-promo-desc">
            <span v-if="promo.discountLabel">{{ promo.discountLabel }}</span>
            <span v-if="promo.discountLabel && promo.applicablePlans"> · </span>
            <span v-if="promo.applicablePlans">适用范围：{{ promo.applicablePlans }}</span>
          </p>
          <p class="kx-promo-date">
            有效期：{{ promo.start.slice(0, 10) }} 至 {{ promo.end.slice(0, 10) }}（到期后自动下线）
          </p>
        </div>

        <div class="kx-promo-action">
          <div class="kx-code-box">
            <span class="kx-code-label">专属优惠码</span>
            <code class="kx-code-val">{{ promo.code }}</code>
          </div>
          <div class="kx-promo-btns">
            <button type="button" class="kx-btn kx-btn--white" @click="copyCode">
              {{ copied ? '已复制优惠码 ✓' : '一键复制优惠码' }}
            </button>
            <a
              :href="siteConfig.registerUrl"
              target="_blank"
              :rel="siteConfig.externalRel"
              class="kx-btn kx-btn--primary"
            >
              前往结算使用
            </a>
          </div>
          <p v-if="copied" class="kx-copy-toast" role="status" aria-live="polite">
            优惠码 {{ promo.code }} 已复制到剪贴板，请在注册结算页粘贴核验。
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.kx-promo-section {
  padding-block: 36px;
}

.kx-promo-card {
  padding: clamp(24px, 4vw, 40px);
  border-radius: var(--kx-radius-xl);
  background: linear-gradient(135deg, #0a1d42 0%, #1d4ed8 58%, #6366f1 100%);
  color: #ffffff;
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.8fr);
  gap: 28px;
  align-items: center;
  box-shadow: var(--kx-shadow-lg);
}

.kx-promo-badge {
  display: inline-block;
  padding: 5px 12px;
  border-radius: var(--kx-radius-pill);
  font-size: 12px;
  font-weight: 700;
  background: rgba(255, 255, 255, 0.16);
  color: #e0f2fe;
  margin-bottom: 12px;
}

.kx-promo-info h2 {
  margin: 0 0 10px;
  font-size: clamp(22px, 3vw, 30px);
  color: #ffffff;
}

.kx-promo-desc {
  margin: 0 0 8px;
  font-size: 15px;
  color: rgba(241, 245, 255, 0.94);
}

.kx-promo-date {
  margin: 0;
  font-size: 13px;
  color: rgba(219, 234, 254, 0.8);
}

.kx-promo-action {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.kx-code-box {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  border-radius: 14px;
  background: rgba(10, 29, 66, 0.42);
  border: 1px dashed rgba(255, 255, 255, 0.35);
}

.kx-code-label {
  font-size: 12.5px;
  color: rgba(219, 234, 254, 0.82);
}

.kx-code-val {
  font-family: var(--kx-font-mono);
  font-size: 20px;
  font-weight: 800;
  letter-spacing: 0.06em;
  color: #ffffff;
}

.kx-promo-btns {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.kx-copy-toast {
  margin: 0;
  font-size: 12.5px;
  color: #bae6fd;
}

@media (max-width: 820px) {
  .kx-promo-card {
    grid-template-columns: 1fr;
  }

  .kx-promo-btns {
    grid-template-columns: 1fr;
  }
}
</style>
