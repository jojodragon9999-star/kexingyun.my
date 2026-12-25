<script setup lang="ts">
import { siteConfig } from '../../../../src/config/site';
</script>

<template>
  <section class="kx-section kx-final-cta">
    <div class="kx-container">
      <div class="kx-cta-card">
        <div class="kx-cta-glow kx-cta-glow--1" aria-hidden="true" />
        <div class="kx-cta-glow kx-cta-glow--2" aria-hidden="true" />

        <div class="kx-cta-content">
          <span class="kx-cta-eyebrow">立即开启 IEPL 专线体验</span>
          <h2>准备好体验可信云了吗？</h2>
          <p>
            选择适合自己的套餐，开启简单、灵活的网络使用体验。支持多地区节点切换与多设备同时在线。
          </p>
          <div class="kx-cta-actions">
            <a
              :href="siteConfig.registerUrl"
              target="_blank"
              :rel="siteConfig.externalRel"
              class="kx-btn kx-btn--white kx-btn--lg"
            >
              <span>立即注册可信云</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
                <path d="M5 12h14M13 5l7 7-7 7" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </a>
            <a href="/tutorials/" class="kx-btn kx-cta-ghost kx-btn--lg">
              先看新手使用教程
            </a>
          </div>
          <p class="kx-cta-note">
            点击注册按钮将跳转至可信云注册与选购页面（含推广链接标识），最终售价与服务细则以结算页面为准。
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.kx-final-cta {
  padding-top: 36px;
}

.kx-cta-card {
  position: relative;
  overflow: hidden;
  border-radius: var(--kx-radius-xl);
  padding: clamp(40px, 6vw, 72px) clamp(24px, 5vw, 56px);
  background: linear-gradient(135deg, #0a1d42 0%, #173a82 48%, #4f46e5 100%);
  text-align: center;
  color: #ffffff;
  box-shadow: var(--kx-shadow-lg);
}

.kx-cta-glow {
  position: absolute;
  border-radius: 50%;
  filter: blur(60px);
  pointer-events: none;
}

.kx-cta-glow--1 {
  width: 340px;
  height: 340px;
  background: rgba(56, 189, 248, 0.28);
  top: -120px;
  left: -60px;
}

.kx-cta-glow--2 {
  width: 320px;
  height: 320px;
  background: rgba(167, 139, 250, 0.28);
  bottom: -130px;
  right: -40px;
}

.kx-cta-content {
  position: relative;
  z-index: 1;
  max-width: 680px;
  margin-inline: auto;
}

.kx-cta-eyebrow {
  display: inline-block;
  padding: 6px 14px;
  border-radius: var(--kx-radius-pill);
  font-size: 12.5px;
  font-weight: 700;
  color: #e0f2fe;
  background: rgba(255, 255, 255, 0.14);
  border: 1px solid rgba(255, 255, 255, 0.2);
  margin-bottom: 18px;
}

.kx-cta-content h2 {
  margin: 0 0 14px;
  font-size: clamp(28px, 4vw, 42px);
  line-height: 1.2;
  letter-spacing: -0.02em;
  color: #ffffff;
}

.kx-cta-content > p {
  margin: 0 0 30px;
  font-size: clamp(15px, 1.6vw, 17px);
  line-height: 1.75;
  color: rgba(226, 236, 255, 0.88);
}

.kx-cta-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 14px;
}

.kx-cta-ghost {
  color: #ffffff;
  background: rgba(255, 255, 255, 0.12);
  border-color: rgba(255, 255, 255, 0.28);
}

.kx-cta-ghost:hover {
  background: rgba(255, 255, 255, 0.2);
  color: #ffffff;
}

.kx-cta-note {
  margin: 22px 0 0 !important;
  font-size: 12px !important;
  color: rgba(203, 220, 255, 0.72) !important;
}

@media (max-width: 640px) {
  .kx-cta-actions {
    flex-direction: column;
  }

  .kx-cta-actions .kx-btn {
    width: 100%;
  }
}
</style>
