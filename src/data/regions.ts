export interface RegionItem {
  id: string;
  name: string;
  enName: string;
  code: string;
  nodeCount: number;
  nodeLabel: string;
  highlights: string;
  /** 抽象区域可视化相对坐标（百分比，仅用于概念分布展示） */
  x: number;
  y: number;
}

export const regionSummary = {
  totalLabel: '60+ 节点',
  listedRegionsCount: 6,
  listedNodesSum: 57,
  note: '地区节点数依据品牌原始参考资料整理（已列出 6 大核心地区共 57 个节点，品牌资料整体标注为 60+ 节点）。其余地区与节点实时增减请以订阅后客户端列表为准，页面不展示虚构的实时在线状态或测速数值。'
};

export const regions: RegionItem[] = [
  {
    id: 'hk',
    name: '香港',
    enName: 'Hong Kong',
    code: 'HK',
    nodeCount: 20,
    nodeLabel: '20 个节点',
    highlights: '低延迟华南近邻节点，适合日常高速网页访问、跨境办公与高清视频加载。',
    x: 56,
    y: 54
  },
  {
    id: 'tw',
    name: '台湾',
    enName: 'Taiwan',
    code: 'TW',
    nodeCount: 5,
    nodeLabel: '5 个节点',
    highlights: '繁体中文内容与亚太低延迟补充节点，适合流媒体与区域服务访问。',
    x: 63,
    y: 51
  },
  {
    id: 'jp',
    name: '日本',
    enName: 'Japan',
    code: 'JP',
    nodeCount: 10,
    nodeLabel: '10 个节点',
    highlights: '东亚高带宽骨干枢纽，兼顾低延迟浏览、AI 工具与日区影音内容场景。',
    x: 72,
    y: 35
  },
  {
    id: 'sg',
    name: '新加坡',
    enName: 'Singapore',
    code: 'SG',
    nodeCount: 10,
    nodeLabel: '10 个节点',
    highlights: '东南亚国际海缆核心节点，兼顾 AI 服务访问、流媒体及全球路由中转。',
    x: 47,
    y: 74
  },
  {
    id: 'us',
    name: '美国',
    enName: 'United States',
    code: 'US',
    nodeCount: 10,
    nodeLabel: '10 个节点',
    highlights: '北美核心服务节点，适配 ChatGPT、Claude、Gemini 及美区流媒体常见需求。',
    x: 86,
    y: 38
  },
  {
    id: 'my',
    name: '马来西亚',
    enName: 'Malaysia',
    code: 'MY',
    nodeCount: 2,
    nodeLabel: '2 个节点',
    highlights: '东南亚补充区域节点，满足特定区域 IP 与多元化访问场景。',
    x: 42,
    y: 67
  }
];
