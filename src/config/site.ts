export const SITE = {
  name: '搜机场',
  domain: 'jichangsou.blog',
  url: 'https://jichangsou.blog',
  title: '搜机场｜优质机场推荐、专线测速对比与科学上网选购指南',
  description:
    '搜机场 (jichangsou.blog) 专注优质机场推荐、IEPL/IPLC专线实测、价格与流量横向对比、优惠码汇总及客户端配置教程，帮你快速搜索并选定稳定高性价比的网络服务。',
  keywords: [
    '搜机场',
    '机场推荐',
    '机场测评',
    '机场对比',
    'VPN推荐',
    '梯子推荐',
    'IEPL专线机场',
    '科学上网指南',
  ],
  locale: 'zh_CN',
  lang: 'zh-CN',
  email: 'contact@jichangsou.blog',
  telegram: 'https://t.me/jichangsou_placeholder',
  copyrightYear: 2026,
};

export interface NavItem {
  label: string;
  href: string;
  desc?: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: '首页', href: '/' },
  { label: '机场榜单', href: '/rankings/' },
  { label: '横向对比', href: '/compare/' },
  { label: '深度测评', href: '/reviews/' },
  { label: '优惠码', href: '/coupons/' },
  { label: '指南教程', href: '/blog/' },
  { label: 'FAQ', href: '/faq/' },
];

export const SCENARIO_CARDS = [
  {
    title: '稳定专线',
    tag: '稳定专线',
    subtitle: 'IEPL / IPLC 纯专线，晚高峰不丢包',
    href: '/rankings/?cat=稳定专线',
  },
  {
    title: '高性价比',
    tag: '高性价比',
    subtitle: '起步 15 元以内，学生党与日常首选',
    href: '/rankings/?cat=高性价比',
  },
  {
    title: '按量计费',
    tag: '按量计费',
    subtitle: '流量包不过期，低频备用更划算',
    href: '/rankings/?cat=按量计费',
  },
  {
    title: '新手推荐',
    tag: '新手推荐',
    subtitle: '一键客户端，小白 5 分钟上手',
    href: '/rankings/?cat=新手推荐',
  },
];

export const FOOTER_GROUPS = [
  {
    title: '榜单与选型',
    links: [
      { label: '机场综合榜单', href: '/rankings/' },
      { label: '一表横向对比', href: '/compare/' },
      { label: '全部实测评测', href: '/reviews/' },
      { label: '评分标准与方法', href: '/methodology/' },
    ],
  },
  {
    title: '指南与福利',
    links: [
      { label: '机场优惠码汇总', href: '/coupons/' },
      { label: '教程与专栏文章', href: '/blog/' },
      { label: '标签专题导航', href: '/tags/' },
      { label: '站内搜索', href: '/search/' },
      { label: '常见问题 FAQ', href: '/faq/' },
    ],
  },
  {
    title: '关于搜机场',
    links: [
      { label: '关于本站', href: '/about/' },
      { label: '联系与投稿', href: '/contact/' },
      { label: 'RSS 订阅', href: '/rss.xml' },
      { label: 'HTML 网站地图', href: '/sitemap/' },
      { label: 'XML Sitemap', href: '/sitemap.xml' },
    ],
  },
];
