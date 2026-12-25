<script setup lang="ts">
import { siteConfig } from '../../../../src/config/site';

withDefaults(
  defineProps<{
    title?: string;
    description?: string;
    buttonText?: string;
  }>(),
  {
    title: '前往可信云注册并获取订阅链接',
    description: '在可信云后台完成注册并选购合适套餐后，即可在仪表盘复制订阅地址，按本页教程完成导入。',
    buttonText: '立即注册可信云'
  }
);
</script>

<template>
  <div class="kx-inline-cta" data-pagefind-ignore>
    <div class="kx-inline-cta-copy">
      <strong>{{ title }}</strong>
      <p>{{ description }}</p>
    </div>
    <a
      :href="siteConfig.registerUrl"
      target="_blank"
      :rel="siteConfig.externalRel"
      class="kx-btn kx-btn--primary"
    >
      {{ buttonText }}
    </a>
  </div>
</template>

<style scoped>
.kx-inline-cta {
  margin: 28px 0;
  padding: 22px 24px;
  border-radius: var(--kx-radius-md);
  background: linear-gradient(135deg, rgba(240, 246, 255, 0.96) 0%, rgba(238, 242, 255, 0.9) 100%);
  border: 1px solid rgba(37, 99, 235, 0.18);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.kx-inline-cta-copy {
  flex: 1;
  min-width: 240px;
}

.kx-inline-cta-copy strong {
  display: block;
  font-size: 16.5px;
  color: var(--kx-navy);
  margin-bottom: 4px;
}

.kx-inline-cta-copy p {
  margin: 0 !important;
  font-size: 13.5px;
  line-height: 1.6;
  color: var(--kx-text-secondary);
}

.kx-inline-cta a {
  text-decoration: none !important;
  color: #ffffff !important;
}
</style>
