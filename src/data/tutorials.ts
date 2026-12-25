export interface ClientPlatformItem {
  id: string;
  name: string;
  category: '系统平台' | '第三方通用客户端';
  badge: string;
  description: string;
  href: string;
  ctaLabel: string;
}

export const clientPlatforms: ClientPlatformItem[] = [
  {
    id: 'windows',
    name: 'Windows',
    category: '系统平台',
    badge: '桌面端指引',
    description: '支持通过第三方通用客户端（如 Clash Verge Rev）快速导入订阅，提供系统代理与 TUN 模式说明。',
    href: '/tutorials/platforms/#windows',
    ctaLabel: '查看 Windows 教程'
  },
  {
    id: 'macos',
    name: 'macOS',
    category: '系统平台',
    badge: 'Apple Silicon / Intel',
    description: '适配 M 系列与 Intel Mac，详解首次安装权限授权、订阅拉取与规则分流设置。',
    href: '/tutorials/platforms/#macos',
    ctaLabel: '查看 macOS 教程'
  },
  {
    id: 'android',
    name: 'Android',
    category: '系统平台',
    badge: '移动端指引',
    description: '介绍 Android 常见通用客户端导入流程、后台保活与分应用代理实用建议。',
    href: '/tutorials/platforms/#android',
    ctaLabel: '查看 Android 教程'
  },
  {
    id: 'ios',
    name: 'iOS / iPadOS',
    category: '系统平台',
    badge: '移动端指引',
    description: '整理 iPhone 与 iPad 订阅配置要点、外区账号准备说明及常见权限弹窗处理。',
    href: '/tutorials/platforms/#ios',
    ctaLabel: '查看 iOS 教程'
  },
  {
    id: 'clash',
    name: 'Clash 系列',
    category: '第三方通用客户端',
    badge: '通用桌面 / 移动方案',
    description: '面向 Clash Verge Rev / mihomo 内核的完整订阅导入、规则模式切换与延迟测试指南。',
    href: '/tutorials/clash/',
    ctaLabel: '进入 Clash 教程'
  },
  {
    id: 'shadowrocket',
    name: 'Shadowrocket',
    category: '第三方通用客户端',
    badge: 'iOS 第三方常用',
    description: '从复制订阅链接、添加节点分组到配置自动更新与分流规则的逐步图解流程。',
    href: '/tutorials/shadowrocket/',
    ctaLabel: '进入小火箭教程'
  }
];
