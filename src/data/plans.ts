export type BillingCategory = 'yearly' | 'monthly' | 'onetime';

export interface PlanItem {
  id: string;
  name: string;
  enName: string;
  category: BillingCategory;
  /** 展示用价格文本 */
  priceDisplay: string;
  /** 计费周期单位 */
  periodLabel: string;
  /** 若存在资料冲突或待核实说明，展示在此 */
  priceNote?: string;
  /** 是否存在待核实价格冲突 */
  priceConflict?: boolean;
  /** 流量额度 */
  traffic: string;
  /** 流量重置规则 */
  resetRule: string;
  /** 计费类型标签 */
  billingType: string;
  /** 视觉徽章 */
  badge?: string;
  /** 是否高亮为主推平衡款 */
  featured?: boolean;
  /** 定位摘要 */
  summary: string;
  /** 核心特性列表 */
  features: string[];
  /** 适用人群 */
  audience: string;
  /** 按钮文案 */
  ctaText: string;
}

export const recurringPlans: PlanItem[] = [
  {
    id: 'annual-lite',
    name: '年费小礼包',
    enName: 'Annual Starter',
    category: 'yearly',
    priceDisplay: '¥96',
    periodLabel: '/ 年',
    priceNote: '折合月均约 ¥8 / 月 · 年度高性价比推荐',
    traffic: '60GB / 月',
    resetRule: '每 30 天自动刷新流量',
    billingType: '年付套餐',
    badge: '推荐套餐',
    featured: true,
    summary: '轻中度日常使用的高性价比年度首选，低门槛一次开通全年省心。',
    features: [
      '全 IEPL 专线网络接入',
      '全节点 1 倍倍率计费',
      '不限设备，多终端同时在线',
      '覆盖香港/日本/新加坡/美国等地区'
    ],
    audience: '适合日常网页浏览、查资料、轻度使用 AI 工具与高性价比全年自用的用户。',
    ctaText: '立即选购年费小礼包'
  },
  {
    id: 'basic',
    name: '基础版',
    enName: 'Basic',
    category: 'monthly',
    priceDisplay: '¥25',
    periodLabel: '/ 月',
    traffic: '150GB / 月',
    resetRule: '每 30 天自动刷新流量',
    billingType: '月付套餐',
    badge: '适合日常使用',
    summary: '按月灵活订阅的入门主力档位，兼顾日常浏览与 AI 办公。',
    features: [
      '全 IEPL 专线网络接入',
      '全节点 1 倍倍率，不虚标流量',
      '多设备同时在线使用',
      '资料标注单节点峰值最高 2.5Gbps'
    ],
    audience: '适合首次体验、日常通勤办公、高频使用 ChatGPT / Claude 等工具的用户。',
    ctaText: '立即选购基础版'
  },
  {
    id: 'standard',
    name: '标准版',
    enName: 'Standard',
    category: 'monthly',
    priceDisplay: '¥50',
    periodLabel: '/ 月',
    traffic: '300GB / 月',
    resetRule: '每 30 天自动刷新流量',
    billingType: '月付套餐',
    badge: '热门选择',
    summary: '流量充裕度与月度支出高度平衡，适合多数高频主力用户。',
    features: [
      '全 IEPL 专线，兼顾晚高峰体验',
      '全节点 1 倍倍率透明计费',
      '多设备不限量同时在线',
      '资料标注原生 IP，适配 AI 与流媒体场景'
    ],
    audience: '适合主力日用、AI 深度工作流、Netflix / YouTube 日常观影与多设备共享用户。',
    ctaText: '立即选购标准版'
  },
  {
    id: 'pro',
    name: '专业版',
    enName: 'Pro',
    category: 'monthly',
    priceDisplay: '¥100',
    periodLabel: '/ 月',
    traffic: '600GB / 月',
    resetRule: '每 30 天自动刷新流量',
    billingType: '月付套餐',
    badge: '大流量优选',
    summary: '面向大流量消耗与高频影音需求，告别月底流量焦虑。',
    features: [
      '600GB 充裕月度高速额度',
      '全 IEPL 专线 · 全节点 1 倍倍率',
      '多设备同时在线无压力',
      '资料标注单节点峰值最高 2.5Gbps'
    ],
    audience: '适合高频 4K 流媒体观影、开发者大文件拉取、远程协作与跨国办公用户。',
    ctaText: '立即选购专业版'
  },
  {
    id: 'ultimate',
    name: '旗舰版',
    enName: 'Ultimate',
    category: 'monthly',
    priceDisplay: '¥200',
    periodLabel: '/ 月',
    traffic: '1.2TB / 月',
    resetRule: '每 30 天自动刷新流量',
    billingType: '月付套餐',
    badge: '高流量旗舰',
    summary: '海量月度流量配额，专为重度多终端与高负载工作场景打造。',
    features: [
      '1.2TB 超大月度流量额度',
      '全 IEPL 专线 · 全节点 1 倍倍率',
      '不限设备，支持全天候多终端在线',
      '资料标注原生 IP · 峰值最高 2.5Gbps'
    ],
    audience: '适合全天候重度网络依赖、工作室多设备协同与超大流量消耗用户。',
    ctaText: '立即选购旗舰版'
  }
];

export const lifetimePlan: PlanItem = {
  id: 'lifetime-50g',
  name: '轻量不限时包',
  enName: 'Pay-As-You-Go 50GB',
  category: 'onetime',
  priceDisplay: '¥50',
  periodLabel: '一次性买断',
  priceNote: '价格与库存请以注册后台为准；原始资料标注不参与常规折扣活动',
  traffic: '50GB 总流量',
  resetRule: '一次性购买 · 永久有效（以实际服务规则为准）· 不按月清零',
  billingType: '一次性不限时流量包',
  badge: '不限时 · 按需使用',
  summary: '专为低频使用、出差应急或作为主力线路备用而设，流量用完为止，无需担心月度重置浪费。',
  features: [
    '一次性付费，不绑定月度续费周期',
    '50GB 流量不按月清零，随用随走',
    '同享全 IEPL 专线与全节点 1 倍倍率',
    '支持多设备同时在线，适合长期备用'
  ],
  audience: '适合每月用量较低、仅间歇使用、或希望准备一条高可用备用线路的用户。',
  ctaText: '购买 50GB 不限时包'
};
