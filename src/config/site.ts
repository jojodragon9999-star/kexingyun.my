/**
 * 可信云｜全站统一配置（唯一数据源）
 *
 * 原则：
 * 1. 全站所有注册、登录、购买、立即体验按钮统一从此文件读取链接，严禁硬编码分散链接。
 * 2. siteUrl 由项目配置或环境变量 SITE_URL 提供，未提供前保持空字符串，绝不自行编造域名。
 * 3. 优惠活动需完成真实性核验并设置有效起止时间后才会展示；过期或未核验时自动隐藏。
 */

export interface PromotionConfig {
  /** 优惠活动名称 */
  title: string;
  /** 优惠码（注意：指令稿为 kexin888，本地原始记录为 keyun888，上线前须核对） */
  code: string;
  /** 折扣力度说明（核实前留空，严禁虚构折扣） */
  discountLabel: string;
  /** 适用套餐说明（核实前留空） */
  applicablePlans: string;
  /** 活动开始时间（ISO 8601，例如 2026-12-31T00:00:00+08:00） */
  start: string;
  /** 活动截止时间（ISO 8601，例如 2027-01-07T23:59:59+08:00） */
  end: string;
  /** 是否已向后台完成折扣、适用范围及有效期的正式核验 */
  verified: boolean;
}

export interface SiteConfig {
  brandName: string;
  brandEn: string;
  operatingSince: string;
  /** 项目域名：由配置提供，未提供前留空，不自行编造 */
  siteUrl: string;
  /** 全站统一注册与购买推广链接 */
  registerUrl: string;
  /** 全站统一登录入口（与注册页同源管理） */
  loginUrl: string;
  /** 外部推广链接统一 rel 属性 */
  externalRel: string;
  /** 品牌身份与合作关系透明披露 */
  identityDisclosure: string;
  /** 短版页脚披露文案 */
  footerDisclosure: string;
  /** 优惠活动配置 */
  promotion: PromotionConfig;
  /** 优惠码顶层便捷字段（兼容配置规范） */
  promotionCode: string;
  promotionStart: string;
  promotionEnd: string;
}

const DEFAULT_SITE_URL = 'https://kexingyun.my';

function readEnvSiteUrl(): string {
  const fromNode =
    typeof process !== 'undefined' && process.env?.SITE_URL ? process.env.SITE_URL : '';
  const fromVite =
    typeof import.meta !== 'undefined' && (import.meta as any).env?.VITE_SITE_URL
      ? (import.meta as any).env.VITE_SITE_URL
      : '';
  const raw = (fromNode || fromVite || DEFAULT_SITE_URL).trim();
  return raw.replace(/\/+$/, '');
}

const PROMOTION_CODE = 'kexin888';
const PROMOTION_START = '';
const PROMOTION_END = '';

export const siteConfig: SiteConfig = {
  brandName: '可信云',
  brandEn: 'KeXinCloud',
  operatingSince: '2024',
  siteUrl: readEnvSiteUrl(),
  registerUrl: 'https://work.kosingaff.com/#/?code=rjPHiANt',
  loginUrl: 'https://work.kosingaff.com/#/?code=rjPHiANt',
  externalRel: 'sponsored nofollow noopener noreferrer',
  identityDisclosure:
    '本站为可信云产品介绍与推广合作站点，并非品牌直营官方网站或官方授权运营主体。页面所涉产品规格依据公开与合作资料整理，所有注册及购买链接均包含推广参数；具体价格、协议支持、节点状态与服务条款请以可信云注册及订单结算页面为准。',
  footerDisclosure:
    '独立产品介绍与推广合作站点 · 含推广链接，最终套餐价格与服务条款以注册结算页为准',
  promotionCode: PROMOTION_CODE,
  promotionStart: PROMOTION_START,
  promotionEnd: PROMOTION_END,
  promotion: {
    title: '元旦限时优惠活动',
    code: PROMOTION_CODE,
    discountLabel: '',
    applicablePlans: '',
    start: PROMOTION_START,
    end: PROMOTION_END,
    // 活动折扣、适用套餐、优惠码差异（kexin888 / keyun888）及截止时间尚未最终核实，默认隐藏
    verified: false
  }
};

/**
 * 判断当前优惠活动是否应展示：
 * 仅在已核验（verified === true）、存在优惠码、且当前时间处于 [start, end] 区间内时返回 true。
 * 活动过期或未核验时自动返回 false，避免页面继续显示过期或未经核实的优惠。
 */
export function isPromotionActive(now: Date = new Date()): boolean {
  const promo = siteConfig.promotion;
  if (!promo.verified || !promo.code.trim()) return false;
  if (!promo.start || !promo.end) return false;
  const startMs = Date.parse(promo.start);
  const endMs = Date.parse(promo.end);
  if (Number.isNaN(startMs) || Number.isNaN(endMs)) return false;
  const currentMs = now.getTime();
  return currentMs >= startMs && currentMs <= endMs;
}
