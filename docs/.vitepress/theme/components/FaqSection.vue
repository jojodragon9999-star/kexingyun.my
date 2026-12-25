<script setup lang="ts">
import { ref, computed } from 'vue';
import { faqs, type FaqItem } from '../../../../src/data/faqs';

const props = withDefaults(
  defineProps<{
    standalone?: boolean;
  }>(),
  {
    standalone: false
  }
);

type Category = '全部' | FaqItem['category'];
const categories: Category[] = ['全部', '产品与线路', '套餐与计费', '设备与客户端', '使用与排障'];
const activeCat = ref<Category>('全部');
const openIds = ref<Set<string>>(new Set([faqs[0].id]));

const filteredFaqs = computed(() => {
  if (activeCat.value === '全部') return faqs;
  return faqs.filter((item) => item.category === activeCat.value);
});

function toggle(id: string) {
  const next = new Set(openIds.value);
  if (next.has(id)) {
    next.delete(id);
  } else {
    next.add(id);
  }
  openIds.value = next;
}
</script>

<template>
  <section id="faq" :class="props.standalone ? 'kx-faq-standalone' : 'kx-section kx-section--tinted'">
    <div :class="props.standalone ? '' : 'kx-container'">
      <div v-if="!props.standalone" class="kx-section-head kx-section-head--center">
        <span class="kx-eyebrow">
          <span class="kx-eyebrow-dot" />
          常见问题 FAQ
        </span>
        <h2 class="kx-h2">购买与使用前最关心的 18 个问题</h2>
        <p class="kx-lead">
          涵盖线路架构、1 倍倍率规则、流量重置、多设备使用、AI 与流媒体适配以及客户端导入排障，点击条目展开完整解答。
        </p>
      </div>

      <div class="kx-faq-cats" role="tablist" aria-label="常见问题分类">
        <button
          v-for="cat in categories"
          :key="cat"
          type="button"
          role="tab"
          :aria-selected="activeCat === cat"
          class="kx-faq-cat-btn"
          :class="{ 'is-active': activeCat === cat }"
          @click="activeCat = cat"
        >
          {{ cat }}
        </button>
      </div>

      <div class="kx-faq-list">
        <div
          v-for="(item, idx) in filteredFaqs"
          :key="item.id"
          class="kx-faq-item"
          :class="{ 'is-open': openIds.has(item.id) }"
        >
          <button
            type="button"
            class="kx-faq-trigger"
            :aria-expanded="openIds.has(item.id)"
            :aria-controls="`faq-panel-${item.id}`"
            @click="toggle(item.id)"
          >
            <span class="kx-faq-q-wrap">
              <span class="kx-faq-num kx-num">{{ String(idx + 1).padStart(2, '0') }}</span>
              <span class="kx-faq-q">{{ item.q }}</span>
            </span>
            <span class="kx-faq-icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                <path d="M6 9l6 6 6-6" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </span>
          </button>

          <div
            v-show="openIds.has(item.id)"
            :id="`faq-panel-${item.id}`"
            class="kx-faq-panel"
          >
            <p>{{ item.a }}</p>
          </div>
        </div>
      </div>

      <div v-if="!props.standalone" class="kx-faq-more">
        <a href="/faq/" class="kx-btn kx-btn--secondary kx-btn--sm">前往独立 FAQ 页面</a>
        <a href="/help/" class="kx-btn kx-btn--ghost kx-btn--sm">浏览帮助中心文档 →</a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.kx-faq-standalone {
  margin-top: 8px;
}

.kx-faq-cats {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  margin-bottom: 26px;
}

.kx-faq-standalone .kx-faq-cats {
  justify-content: flex-start;
}

.kx-faq-cat-btn {
  min-height: 38px;
  padding: 7px 16px;
  border-radius: var(--kx-radius-pill);
  border: 1px solid var(--kx-border);
  background: rgba(255, 255, 255, 0.9);
  font-size: 13.5px;
  font-weight: 600;
  color: var(--kx-text-secondary);
  transition: all 0.18s ease;
}

.kx-faq-cat-btn:hover {
  color: var(--kx-electric);
  border-color: var(--kx-border-strong);
}

.kx-faq-cat-btn.is-active {
  color: #ffffff;
  background: var(--kx-electric);
  border-color: var(--kx-electric);
  box-shadow: 0 6px 16px rgba(37, 99, 235, 0.22);
}

.kx-faq-list {
  max-width: 900px;
  margin-inline: auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.kx-faq-standalone .kx-faq-list {
  max-width: 100%;
}

.kx-faq-item {
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.94);
  border: 1px solid var(--kx-border);
  box-shadow: var(--kx-shadow-xs);
  overflow: hidden;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.kx-faq-item.is-open {
  border-color: rgba(37, 99, 235, 0.28);
  box-shadow: var(--kx-shadow-sm);
}

.kx-faq-trigger {
  width: 100%;
  min-height: 60px;
  padding: 18px 22px;
  border: 0;
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  text-align: left;
  color: var(--kx-navy);
}

.kx-faq-q-wrap {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
}

.kx-faq-num {
  font-size: 12px;
  font-weight: 700;
  color: var(--kx-electric);
  padding: 3px 8px;
  border-radius: 8px;
  background: rgba(37, 99, 235, 0.08);
  flex-shrink: 0;
}

.kx-faq-q {
  font-size: 15.5px;
  font-weight: 700;
  line-height: 1.45;
  color: var(--kx-navy);
}

.kx-faq-icon {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--kx-text-muted);
  background: var(--kx-surface);
  flex-shrink: 0;
  transition: transform 0.22s ease, background-color 0.22s ease, color 0.22s ease;
}

.kx-faq-item.is-open .kx-faq-icon {
  transform: rotate(180deg);
  color: var(--kx-electric);
  background: rgba(37, 99, 235, 0.1);
}

.kx-faq-panel {
  padding: 0 22px 20px 64px;
}

.kx-faq-panel p {
  margin: 0;
  font-size: 14.5px;
  line-height: 1.78;
  color: var(--kx-text-secondary);
}

.kx-faq-more {
  margin-top: 28px;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
}

@media (max-width: 640px) {
  .kx-faq-trigger {
    padding: 15px 16px;
  }

  .kx-faq-q {
    font-size: 14.5px;
  }

  .kx-faq-panel {
    padding: 0 16px 16px 16px;
  }
}
</style>
