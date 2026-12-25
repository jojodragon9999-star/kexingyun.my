<script setup lang="ts">
import { siteConfig } from '../../../../src/config/site';
</script>

<template>
  <section class="kx-notfound">
    <div class="kx-container kx-notfound-inner">
      <div class="kx-notfound-card">
        <span class="kx-notfound-code">404</span>
        <h1>页面未找到</h1>
        <p>
          你访问的链接可能已调整或不存在。你可以返回可信云首页浏览全部套餐与节点介绍，或直接进入使用教程与帮助中心查找所需内容。
        </p>
        <div class="kx-notfound-actions">
          <a href="/" class="kx-btn kx-btn--primary">返回品牌首页</a>
          <a href="/tutorials/" class="kx-btn kx-btn--secondary">查看使用教程</a>
          <a href="/help/" class="kx-btn kx-btn--secondary">进入帮助中心</a>
          <a
            :href="siteConfig.registerUrl"
            target="_blank"
            :rel="siteConfig.externalRel"
            class="kx-btn kx-btn--ghost"
          >
            前往注册页 →
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.kx-notfound {
  padding: calc(var(--kx-nav-height) + 72px) 0 110px;
  background: var(--kx-grad-atmosphere), linear-gradient(180deg, #f6f9ff 0%, #ffffff 100%);
  min-height: 70vh;
  display: flex;
  align-items: center;
}

.kx-notfound-inner {
  display: flex;
  justify-content: center;
}

.kx-notfound-card {
  max-width: 640px;
  width: 100%;
  padding: clamp(32px, 5vw, 52px);
  border-radius: var(--kx-radius-xl);
  background: rgba(255, 255, 255, 0.88);
  backdrop-filter: blur(18px);
  border: 1px solid var(--kx-border);
  box-shadow: var(--kx-shadow-md);
  text-align: center;
}

.kx-notfound-code {
  display: inline-block;
  font-size: clamp(54px, 9vw, 84px);
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.04em;
  background: var(--kx-grad-brand);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  margin-bottom: 12px;
}

.kx-notfound-card h1 {
  margin: 0 0 12px;
  font-size: 28px;
  color: var(--kx-navy);
}

.kx-notfound-card p {
  margin: 0 0 28px;
  color: var(--kx-text-secondary);
  line-height: 1.75;
}

.kx-notfound-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
}
</style>
