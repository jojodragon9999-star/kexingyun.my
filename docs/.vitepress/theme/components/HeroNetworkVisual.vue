<script setup lang="ts">
const orbitNodes = [
  { code: 'HK', label: '香港 · 20节点', pos: 'top-left' },
  { code: 'JP', label: '日本 · 10节点', pos: 'top-right' },
  { code: 'SG', label: '新加坡 · 10节点', pos: 'bottom-left' },
  { code: 'US', label: '美国 · 10节点', pos: 'bottom-right' }
];
</script>

<template>
  <div class="kx-hero-visual" aria-label="可信云 IEPL 专线三维立体网络核心概念视觉">
    <!-- 柔和渐变光晕背景 -->
    <div class="kx-orb kx-orb--blue" aria-hidden="true" />
    <div class="kx-orb kx-orb--violet" aria-hidden="true" />
    <div class="kx-orb kx-orb--cyan" aria-hidden="true" />

    <!-- 主玻璃空间容器 -->
    <div class="kx-stage">
      <!-- 抽象连接弧线（SVG 概念图） -->
      <svg class="kx-arcs" viewBox="0 0 460 420" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="kx-arc-grad-1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.7" />
            <stop offset="50%" stop-color="#2563EB" stop-opacity="0.85" />
            <stop offset="100%" stop-color="#8B5CF6" stop-opacity="0.7" />
          </linearGradient>
          <linearGradient id="kx-arc-grad-2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#6366F1" stop-opacity="0.6" />
            <stop offset="100%" stop-color="#0EA5E9" stop-opacity="0.65" />
          </linearGradient>
        </defs>
        <ellipse cx="230" cy="210" rx="176" ry="122" stroke="url(#kx-arc-grad-1)" stroke-width="1.2" stroke-dasharray="5 6" opacity="0.55" />
        <ellipse cx="230" cy="210" rx="126" ry="164" transform="rotate(-24 230 210)" stroke="url(#kx-arc-grad-2)" stroke-width="1.2" opacity="0.45" />
        <path d="M90 108 Q230 156 230 210" stroke="url(#kx-arc-grad-1)" stroke-width="1.6" stroke-linecap="round" opacity="0.75" />
        <path d="M372 104 Q282 152 230 210" stroke="url(#kx-arc-grad-2)" stroke-width="1.6" stroke-linecap="round" opacity="0.75" />
        <path d="M96 312 Q180 264 230 210" stroke="url(#kx-arc-grad-2)" stroke-width="1.6" stroke-linecap="round" opacity="0.75" />
        <path d="M366 314 Q282 268 230 210" stroke="url(#kx-arc-grad-1)" stroke-width="1.6" stroke-linecap="round" opacity="0.75" />
      </svg>

      <!-- 中央 3D 悬浮棱镜网络核心 -->
      <div class="kx-core-wrap">
        <div class="kx-core-ring kx-core-ring--outer" aria-hidden="true" />
        <div class="kx-core-ring kx-core-ring--inner" aria-hidden="true" />
        <div class="kx-core-prism">
          <svg width="68" height="68" viewBox="0 0 68 68" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id="core-top" x1="14" y1="8" x2="54" y2="34" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#FFFFFF" />
                <stop offset="100%" stop-color="#DBEAFE" />
              </linearGradient>
              <linearGradient id="core-left" x1="14" y1="22" x2="34" y2="60" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#60A5FA" />
                <stop offset="100%" stop-color="#2563EB" />
              </linearGradient>
              <linearGradient id="core-right" x1="54" y1="22" x2="34" y2="60" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#A78BFA" />
                <stop offset="100%" stop-color="#4F46E5" />
              </linearGradient>
            </defs>
            <path d="M34 8L56 20.6L34 33.2L12 20.6L34 8Z" fill="url(#core-top)" />
            <path d="M12 23.6L32.4 35.4V59.6L12 47.8V23.6Z" fill="url(#core-left)" />
            <path d="M56 23.6L35.6 35.4V59.6L56 47.8V23.6Z" fill="url(#core-right)" />
          </svg>
          <span class="kx-core-label">IEPL CORE</span>
        </div>
      </div>

      <!-- 悬浮地区节点胶囊 -->
      <div
        v-for="node in orbitNodes"
        :key="node.code"
        class="kx-node-chip"
        :class="`kx-node-chip--${node.pos}`"
      >
        <span class="kx-node-badge">{{ node.code }}</span>
        <span class="kx-node-text">{{ node.label }}</span>
      </div>

      <!-- 悬浮立体玻璃数据卡片（严格依据已核实参考资料） -->
      <div class="kx-float-card kx-float-card--top">
        <span class="kx-fc-icon">1×</span>
        <div>
          <strong>全节点 1 倍倍率</strong>
          <span>流量透明扣减</span>
        </div>
      </div>

      <div class="kx-float-card kx-float-card--bottom">
        <span class="kx-fc-icon kx-fc-icon--violet">60+</span>
        <div>
          <strong>6 大核心地区覆盖</strong>
          <span>多设备同时在线</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.kx-hero-visual {
  position: relative;
  width: 100%;
  max-width: 520px;
  margin-inline: auto;
  aspect-ratio: 1 / 0.92;
  display: flex;
  align-items: center;
  justify-content: center;
}

.kx-orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(48px);
  pointer-events: none;
  animation: kxGradientDrift 10s ease-in-out infinite;
}

.kx-orb--blue {
  width: 240px;
  height: 240px;
  background: rgba(37, 99, 235, 0.24);
  top: 8%;
  left: 10%;
}

.kx-orb--violet {
  width: 220px;
  height: 220px;
  background: rgba(124, 58, 237, 0.2);
  bottom: 10%;
  right: 8%;
  animation-delay: -3s;
}

.kx-orb--cyan {
  width: 160px;
  height: 160px;
  background: rgba(14, 165, 233, 0.18);
  top: 45%;
  right: 22%;
  animation-delay: -6s;
}

.kx-stage {
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 32px;
  background: linear-gradient(145deg, rgba(255, 255, 255, 0.82) 0%, rgba(238, 244, 254, 0.64) 100%);
  border: 1px solid rgba(255, 255, 255, 0.9);
  box-shadow:
    0 28px 68px rgba(10, 29, 66, 0.11),
    inset 0 1px 0 rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  overflow: visible;
}

.kx-arcs {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.kx-core-wrap {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 164px;
  height: 164px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.kx-core-ring {
  position: absolute;
  border-radius: 50%;
  border: 1px solid rgba(37, 99, 235, 0.22);
}

.kx-core-ring--outer {
  inset: -14px;
  background: radial-gradient(circle, rgba(37, 99, 235, 0.08) 0%, transparent 70%);
  animation: kxPulseSoft 4.6s ease-in-out infinite;
}

.kx-core-ring--inner {
  inset: 6px;
  border-color: rgba(99, 102, 241, 0.28);
}

.kx-core-prism {
  position: relative;
  width: 132px;
  height: 132px;
  border-radius: 28px;
  background: linear-gradient(145deg, #0a1d42 0%, #1c3d82 55%, #4338ca 100%);
  box-shadow:
    0 22px 46px rgba(10, 29, 66, 0.3),
    inset 0 1px 1px rgba(255, 255, 255, 0.32);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  animation: kxFloatSlow 6s ease-in-out infinite;
}

.kx-core-label {
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: rgba(219, 234, 254, 0.92);
}

.kx-node-chip {
  position: absolute;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 7px 12px 7px 8px;
  border-radius: 9999px;
  background: rgba(255, 255, 255, 0.92);
  border: 1px solid rgba(37, 99, 235, 0.16);
  box-shadow: 0 10px 26px rgba(10, 29, 66, 0.08);
  font-size: 12.5px;
  font-weight: 600;
  color: var(--kx-navy);
  white-space: nowrap;
}

.kx-node-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: linear-gradient(135deg, #2563eb, #6366f1);
  color: #ffffff;
  font-size: 10.5px;
  font-weight: 700;
}

.kx-node-chip--top-left {
  top: 17%;
  left: 6%;
  animation: kxFloatSlow 6.6s ease-in-out infinite;
}

.kx-node-chip--top-right {
  top: 16%;
  right: 5%;
  animation: kxFloatReverse 6.2s ease-in-out infinite;
}

.kx-node-chip--bottom-left {
  bottom: 18%;
  left: 5%;
  animation: kxFloatReverse 7s ease-in-out infinite;
}

.kx-node-chip--bottom-right {
  bottom: 17%;
  right: 6%;
  animation: kxFloatSlow 6.8s ease-in-out infinite;
}

.kx-float-card {
  position: absolute;
  display: flex;
  align-items: center;
  gap: 11px;
  padding: 12px 16px;
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.95);
  box-shadow: 0 16px 38px rgba(10, 29, 66, 0.12);
}

.kx-float-card strong {
  display: block;
  font-size: 13.5px;
  font-weight: 700;
  color: var(--kx-navy);
  line-height: 1.25;
}

.kx-float-card span {
  font-size: 11.5px;
  color: var(--kx-text-muted);
}

.kx-fc-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border-radius: 12px;
  background: linear-gradient(135deg, rgba(37, 99, 235, 0.12), rgba(14, 165, 233, 0.16));
  color: var(--kx-electric);
  font-size: 14px;
  font-weight: 800;
  flex-shrink: 0;
}

.kx-fc-icon--violet {
  background: linear-gradient(135deg, rgba(99, 102, 241, 0.14), rgba(124, 58, 237, 0.16));
  color: var(--kx-violet);
}

.kx-float-card--top {
  top: -16px;
  right: 22px;
  animation: kxFloatReverse 7.2s ease-in-out infinite;
}

.kx-float-card--bottom {
  bottom: -16px;
  left: 22px;
  animation: kxFloatSlow 7.5s ease-in-out infinite;
}

@media (max-width: 960px) {
  .kx-hero-visual {
    max-width: 440px;
    aspect-ratio: 1 / 0.84;
  }
}

@media (max-width: 640px) {
  .kx-hero-visual {
    max-width: 100%;
    aspect-ratio: auto;
    height: 300px;
  }

  .kx-stage {
    border-radius: 24px;
  }

  .kx-core-wrap {
    width: 126px;
    height: 126px;
  }

  .kx-core-prism {
    width: 102px;
    height: 102px;
    border-radius: 22px;
  }

  .kx-core-prism svg {
    width: 50px;
    height: 50px;
  }

  .kx-node-chip {
    padding: 5px 9px 5px 6px;
    font-size: 11px;
    gap: 5px;
  }

  .kx-node-badge {
    width: 20px;
    height: 20px;
    font-size: 9.5px;
  }

  .kx-float-card {
    padding: 9px 11px;
    border-radius: 14px;
    gap: 8px;
  }

  .kx-fc-icon {
    width: 30px;
    height: 30px;
    font-size: 12px;
  }

  .kx-float-card strong {
    font-size: 12px;
  }

  .kx-float-card span {
    font-size: 10.5px;
  }

  .kx-float-card--top {
    top: -12px;
    right: 10px;
  }

  .kx-float-card--bottom {
    bottom: -12px;
    left: 10px;
  }
}
</style>
