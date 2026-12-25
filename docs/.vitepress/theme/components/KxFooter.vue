<script setup lang="ts">
import { siteConfig } from '../../../../src/config/site';
import KxLogo from './KxLogo.vue';
</script>

<template>
  <footer class="kx-footer">
    <div class="kx-container">
      <div class="kx-footer-grid">
        <div class="kx-footer-brand">
          <a href="/" aria-label="可信云首页">
            <KxLogo :size="36" light />
          </a>
          <p class="kx-footer-intro">
            可信云自 {{ siteConfig.operatingSince }} 年开始运营，专注提供 IEPL 专线网络连接服务，兼顾日常信息检索、AI 工具、海外流媒体与多设备同时在线需求。
          </p>
          <p class="kx-footer-disclosure">
            {{ siteConfig.identityDisclosure }}
          </p>
        </div>

        <div class="kx-footer-col">
          <h3>网站导航</h3>
          <ul>
            <li><a href="/">品牌首页</a></li>
            <li><a href="/#advantages">产品优势</a></li>
            <li><a href="/#network">网络线路</a></li>
            <li><a href="/#regions">节点地区</a></li>
            <li><a href="/#pricing">套餐价格</a></li>
          </ul>
        </div>

        <div class="kx-footer-col">
          <h3>教程与帮助</h3>
          <ul>
            <li><a href="/tutorials/">客户端与使用教程</a></li>
            <li><a href="/tutorials/clash/">Clash 订阅导入教程</a></li>
            <li><a href="/tutorials/shadowrocket/">Shadowrocket 使用教程</a></li>
            <li><a href="/help/">帮助中心</a></li>
            <li><a href="/help/troubleshooting/">连接故障排查</a></li>
            <li><a href="/faq/">常见问题 FAQ</a></li>
          </ul>
        </div>

        <div class="kx-footer-col">
          <h3>品牌与合规</h3>
          <ul>
            <li><a href="/about/">关于我们与披露说明</a></li>
            <li><a href="/sitemap/">网站地图</a></li>
            <li><a href="/privacy/">隐私政策</a></li>
            <li><a href="/terms/">服务条款</a></li>
            <li>
              <a
                :href="siteConfig.registerUrl"
                target="_blank"
                :rel="siteConfig.externalRel"
              >
                前往注册 / 查看实时套餐
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div class="kx-footer-bottom">
        <p class="kx-copyright">
          © 2024–2026 可信云产品介绍站 · {{ siteConfig.footerDisclosure }}
        </p>
        <p class="kx-status-note">
          注：本站不提供未经接入的虚假实时服务状态监控，节点与线路状态请以客户端订阅列表及注册后台公告为准。
        </p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.kx-footer {
  background: linear-gradient(180deg, #0a1d42 0%, #07142e 100%);
  color: rgba(226, 236, 255, 0.84);
  padding: 68px 0 36px;
}

.kx-footer-grid {
  display: grid;
  grid-template-columns: 1.7fr 1fr 1.1fr 1fr;
  gap: 40px;
  padding-bottom: 44px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.kx-footer-intro {
  margin: 18px 0 12px;
  font-size: 14.5px;
  line-height: 1.75;
  color: rgba(226, 236, 255, 0.86);
  max-width: 400px;
}

.kx-footer-disclosure {
  margin: 0;
  font-size: 12.5px;
  line-height: 1.7;
  color: rgba(186, 206, 240, 0.68);
  max-width: 420px;
}

.kx-footer-col h3 {
  margin: 0 0 16px;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: #ffffff;
}

.kx-footer-col ul {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 11px;
}

.kx-footer-col a {
  font-size: 14px;
  color: rgba(203, 220, 255, 0.78);
  transition: color 0.18s ease;
}

.kx-footer-col a:hover {
  color: #ffffff;
}

.kx-footer-bottom {
  padding-top: 24px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px 24px;
}

.kx-copyright,
.kx-status-note {
  margin: 0;
  font-size: 12.5px;
  color: rgba(186, 206, 240, 0.64);
  line-height: 1.6;
}

@media (max-width: 960px) {
  .kx-footer-grid {
    grid-template-columns: 1fr 1fr;
    gap: 32px;
  }

  .kx-footer-brand {
    grid-column: 1 / -1;
  }
}

@media (max-width: 640px) {
  .kx-footer {
    padding: 52px 0 96px;
  }

  .kx-footer-grid {
    grid-template-columns: 1fr;
    gap: 28px;
  }
}
</style>
