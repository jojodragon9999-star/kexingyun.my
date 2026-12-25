<script setup lang="ts">
const aiTools = [
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    provider: 'OpenAI',
    desc: '日常对话、代码辅助与网页端检索，推荐优先搭配新加坡、日本或美国节点使用。',
    accent: '#10A37F'
  },
  {
    id: 'claude',
    name: 'Claude',
    provider: 'Anthropic',
    desc: '长文档分析与工程编码常用工具，建议配合稳定单一区域节点并减少频繁跨区切换。',
    accent: '#D97757'
  },
  {
    id: 'gemini',
    name: 'Gemini',
    provider: 'Google',
    desc: '适配 Google AI 生态与多模态检索体验，适合北美、日本或新加坡等受支持区域。',
    accent: '#4285F4'
  }
];

const streamingApps = [
  {
    id: 'netflix',
    name: 'Netflix',
    tag: '剧集与电影',
    desc: '支持按片库需求切换香港、台湾、日本、新加坡或美国节点观影。',
    accent: '#E50914'
  },
  {
    id: 'disney',
    name: 'Disney+',
    tag: '动漫与院线',
    desc: '适配高清流媒体播放，结合全节点 1 倍倍率降低大码率观影流量焦虑。',
    accent: '#113CCF'
  },
  {
    id: 'youtube',
    name: 'YouTube',
    tag: '4K 视频流',
    desc: '适合高频学习、科技频道订阅与高画质视频连续缓冲播放。',
    accent: '#FF0033'
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    tag: '短视频生态',
    desc: '资料标注支持 TikTok 常见访问场景，可按目标地区选择对应节点。',
    accent: '#111827'
  }
];
</script>

<template>
  <section id="scenarios" class="kx-section kx-section--tinted">
    <div class="kx-container">
      <div class="kx-section-head kx-section-head--center">
        <span class="kx-eyebrow">
          <span class="kx-eyebrow-dot" />
          典型使用场景
        </span>
        <h2 class="kx-h2">兼顾 AI 工具工作流与海外流媒体娱乐</h2>
        <p class="kx-lead">
          基于品牌资料描述的原生 IP 与多地区节点布局，可信云覆盖日常高频的 AI 生产力工具与主流影音平台使用场景。
        </p>
      </div>

      <div class="kx-scene-groups">
        <!-- AI 工具组 -->
        <div class="kx-scene-panel">
          <div class="kx-scene-panel-head">
            <span class="kx-scene-badge">AI 生产力场景</span>
            <h3>主流 AI 工具访问</h3>
            <p>面向开发者、创作者与日常办公用户的稳定对话与长会话连接。</p>
          </div>

          <div class="kx-scene-list">
            <article v-for="tool in aiTools" :key="tool.id" class="kx-scene-item">
              <div class="kx-app-mark" :style="{ '--mark-accent': tool.accent }" aria-hidden="true">
                <!-- ChatGPT stylized knot -->
                <svg v-if="tool.id === 'chatgpt'" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                  <circle cx="12" cy="12" r="3.2" />
                  <path d="M12 3.5a4.2 4.2 0 0 1 3.7 2.2l2.1 3.6a4.2 4.2 0 0 1-.1 4.3l-2.1 3.6a4.2 4.2 0 0 1-3.6 2.1 4.2 4.2 0 0 1-3.7-2.2l-2.1-3.6a4.2 4.2 0 0 1 .1-4.3l2.1-3.6A4.2 4.2 0 0 1 12 3.5z" />
                </svg>
                <!-- Claude stylized sunburst -->
                <svg v-else-if="tool.id === 'claude'" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9">
                  <path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4" stroke-linecap="round" />
                </svg>
                <!-- Gemini stylized 4-point star -->
                <svg v-else width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2c.7 5.2 4.8 9.3 10 10-5.2.7-9.3 4.8-10 10-.7-5.2-4.8-9.3-10-10 5.2-.7 9.3-4.8 10-10z" />
                </svg>
              </div>
              <div class="kx-scene-body">
                <div class="kx-scene-title-row">
                  <strong>{{ tool.name }}</strong>
                  <span>{{ tool.provider }}</span>
                </div>
                <p>{{ tool.desc }}</p>
              </div>
            </article>
          </div>
        </div>

        <!-- 流媒体组 -->
        <div class="kx-scene-panel">
          <div class="kx-scene-panel-head">
            <span class="kx-scene-badge kx-scene-badge--violet">海外流媒体场景</span>
            <h3>主流影音与短视频</h3>
            <p>覆盖多地区片库切换需求，搭配大流量阶梯套餐更从容。</p>
          </div>

          <div class="kx-scene-list kx-scene-list--stream">
            <article v-for="app in streamingApps" :key="app.id" class="kx-scene-item">
              <div class="kx-app-mark" :style="{ '--mark-accent': app.accent }" aria-hidden="true">
                <!-- Netflix N -->
                <svg v-if="app.id === 'netflix'" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4">
                  <path d="M7 19V5l10 14V5" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
                <!-- Disney+ arc + plus -->
                <svg v-else-if="app.id === 'disney'" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M4 15c2.2-4.5 6-7 10.5-7 2 0 3.8.5 5.2 1.5" stroke-linecap="round" />
                  <path d="M16 14v6M13 17h6" stroke-linecap="round" />
                </svg>
                <!-- YouTube play -->
                <svg v-else-if="app.id === 'youtube'" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9">
                  <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
                  <path d="M10 9.5l5 2.5-5 2.5v-5z" fill="currentColor" stroke="none" />
                </svg>
                <!-- TikTok musical note -->
                <svg v-else width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M14 4v10.5a3.5 3.5 0 1 1-2.5-3.35" stroke-linecap="round" stroke-linejoin="round" />
                  <path d="M14 6.5c1.3 1.7 3.1 2.7 5 2.8" stroke-linecap="round" />
                </svg>
              </div>
              <div class="kx-scene-body">
                <div class="kx-scene-title-row">
                  <strong>{{ app.name }}</strong>
                  <span>{{ app.tag }}</span>
                </div>
                <p>{{ app.desc }}</p>
              </div>
            </article>
          </div>
        </div>
      </div>

      <p class="kx-scene-disclaimer">
        重要说明：以上平台的具体可用性与解锁状态取决于实时节点配置、目标平台风控与区域策略以及用户本地网络环境，本站不保证所有节点在任何时段均持续稳定解锁。
      </p>
    </div>
  </section>
</template>

<style scoped>
.kx-scene-groups {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
}

.kx-scene-panel {
  padding: clamp(22px, 3vw, 32px);
  border-radius: var(--kx-radius-xl);
  background: rgba(255, 255, 255, 0.9);
  border: 1px solid var(--kx-border);
  box-shadow: var(--kx-shadow-sm);
}

.kx-scene-panel-head {
  margin-bottom: 22px;
}

.kx-scene-badge {
  display: inline-block;
  padding: 5px 12px;
  border-radius: var(--kx-radius-pill);
  font-size: 12px;
  font-weight: 700;
  color: var(--kx-electric);
  background: rgba(37, 99, 235, 0.1);
  margin-bottom: 10px;
}

.kx-scene-badge--violet {
  color: var(--kx-violet);
  background: rgba(99, 102, 241, 0.11);
}

.kx-scene-panel-head h3 {
  margin: 0 0 6px;
  font-size: 22px;
  font-weight: 800;
  color: var(--kx-navy);
}

.kx-scene-panel-head p {
  margin: 0;
  font-size: 14px;
  color: var(--kx-text-secondary);
}

.kx-scene-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.kx-scene-item {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  padding: 16px;
  border-radius: 18px;
  background: var(--kx-surface);
  border: 1px solid rgba(15, 38, 84, 0.06);
  transition: transform 0.2s ease, border-color 0.2s ease, background-color 0.2s ease;
}

.kx-scene-item:hover {
  transform: translateY(-2px);
  background: #ffffff;
  border-color: var(--kx-border-strong);
}

.kx-app-mark {
  width: 44px;
  height: 44px;
  border-radius: 14px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--mark-accent, var(--kx-electric));
  background: #ffffff;
  border: 1px solid rgba(15, 38, 84, 0.08);
  box-shadow: var(--kx-shadow-xs);
  flex-shrink: 0;
}

.kx-scene-body {
  min-width: 0;
}

.kx-scene-title-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 4px;
}

.kx-scene-title-row strong {
  font-size: 16px;
  font-weight: 700;
  color: var(--kx-navy);
}

.kx-scene-title-row span {
  font-size: 12px;
  font-weight: 600;
  color: var(--kx-text-muted);
  padding: 2px 8px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.9);
  border: 1px solid var(--kx-border);
}

.kx-scene-body p {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.62;
  color: var(--kx-text-secondary);
}

.kx-scene-disclaimer {
  margin: 24px auto 0;
  max-width: 820px;
  text-align: center;
  font-size: 12.5px;
  line-height: 1.7;
  color: var(--kx-text-muted);
}

@media (max-width: 900px) {
  .kx-scene-groups {
    grid-template-columns: 1fr;
  }
}
</style>
