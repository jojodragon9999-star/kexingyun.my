# 可信云｜品牌官网与产品落地页（V2.0）

基于 VitePress + Vue 3 + TypeScript 打造的「可信云」单品牌产品介绍与转化官网，包含原创视觉 Design System、3D 立体网络核心首屏、IEPL 线路架构展示、全球 6 大地区节点分布、完整阶梯套餐与 50GB 不限时包展示、多平台客户端使用教程、帮助中心（含 Pagefind 中文检索）与 18 问 FAQ。

## 核心配置文件

- **全站统一配置**：`src/config/site.ts`（统一管理品牌名、域名、注册推广链接、披露声明及优惠码有效期开关）
- **套餐数据**：`src/data/plans.ts`
- **节点地区数据**：`src/data/regions.ts`
- **常见问题数据**：`src/data/faqs.ts`
- **客户端教程元数据**：`src/data/tutorials.ts`

## 开发与构建命令

```bash
# 本地开发预览
npm run dev

# 默认构建（开发预览模式，输出 noindex 保护）
npm run build

# 全站静态产物自动化验收（死链、CTA 一致性、遗留词、Meta 检查）
npm run audit

# 本地预览构建产物
npm run preview

# 正式上线生产构建（默认正式域名 https://kexingyun.my，自动输出 index, follow、Canonical、OG 与 sitemap.xml）
npm run build:prod
```

## 上线前待核实项说明

- 正式域名已在 `src/config/site.ts` 默认配置为 `https://kexingyun.my`（如需切换域名，可通过环境变量 `SITE_URL` 覆盖）。
- 优惠活动模块（`PromoSection.vue`）默认因未核验折扣、适用套餐、优惠码差异（`kexin888` vs `keyun888`）及截止日期而自动隐藏；核验完成后在 `src/config/site.ts` 填入起止时间并将 `verified` 设为 `true` 即可启用，过期后自动隐藏。
