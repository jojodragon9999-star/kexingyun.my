<script setup lang="ts">
import { clientPlatforms } from '../../../../src/data/tutorials';
</script>

<template>
  <section id="tutorials" class="kx-section">
    <div class="kx-container">
      <div class="kx-section-head kx-section-head--center">
        <span class="kx-eyebrow">
          <span class="kx-eyebrow-dot" />
          客户端与使用教程
        </span>
        <h2 class="kx-h2">覆盖多端系统与主流第三方客户端指引</h2>
        <p class="kx-lead">
          从获取订阅链接、首次导入配置到规则模式切换与排障，我们为每个常用系统与客户端准备了清晰可执行的图文教程。
        </p>
      </div>

      <div class="kx-tut-notice">
        <strong>客户端区分说明：</strong>
        以下教程主要面向行业通用的<strong>第三方开源/独立代理客户端</strong>（如 Clash 系列、Shadowrocket 等）。关于可信云是否提供<strong>自研专属客户端</strong>及其具体支持的操作系统列表，目前属于待后台最终核实项目，本站不将未核实的客户端标记为“官方原生支持”。
      </div>

      <div class="kx-tut-grid">
        <a
          v-for="item in clientPlatforms"
          :key="item.id"
          :href="item.href"
          class="kx-card kx-tut-card"
        >
          <div class="kx-tut-top">
            <span class="kx-tut-cat">{{ item.category }}</span>
            <span class="kx-tut-badge">{{ item.badge }}</span>
          </div>
          <h3>{{ item.name }}</h3>
          <p>{{ item.description }}</p>
          <span class="kx-tut-link">{{ item.ctaLabel }} →</span>
        </a>
      </div>

      <div class="kx-tut-footer">
        <a href="/tutorials/" class="kx-btn kx-btn--secondary">进入完整使用教程中心</a>
        <a href="/help/troubleshooting/" class="kx-btn kx-btn--ghost">连接遇到问题？查看排障指南 →</a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.kx-tut-notice {
  max-width: 900px;
  margin: 0 auto 28px;
  padding: 15px 20px;
  border-radius: 16px;
  background: var(--kx-surface);
  border: 1px solid rgba(37, 99, 235, 0.16);
  font-size: 13.5px;
  line-height: 1.7;
  color: var(--kx-text-secondary);
}

.kx-tut-notice strong {
  color: var(--kx-navy);
}

.kx-tut-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
}

.kx-tut-card {
  padding: 24px;
  display: flex;
  flex-direction: column;
  text-decoration: none;
}

.kx-tut-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 14px;
}

.kx-tut-cat {
  font-size: 12px;
  font-weight: 600;
  color: var(--kx-text-muted);
}

.kx-tut-badge {
  padding: 4px 10px;
  border-radius: var(--kx-radius-pill);
  font-size: 11.5px;
  font-weight: 700;
  color: var(--kx-electric);
  background: rgba(37, 99, 235, 0.08);
}

.kx-tut-card h3 {
  margin: 0 0 8px;
  font-size: 19px;
  font-weight: 700;
  color: var(--kx-navy);
}

.kx-tut-card p {
  margin: 0 0 18px;
  font-size: 14px;
  line-height: 1.65;
  color: var(--kx-text-secondary);
  flex: 1;
}

.kx-tut-link {
  font-size: 14px;
  font-weight: 600;
  color: var(--kx-electric);
}

.kx-tut-footer {
  margin-top: 30px;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 14px;
}

@media (max-width: 960px) {
  .kx-tut-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .kx-tut-grid {
    grid-template-columns: 1fr;
    gap: 14px;
  }
}
</style>
