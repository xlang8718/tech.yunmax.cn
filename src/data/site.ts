// 云极致（杭州）科技有限公司 — 站点配置（自有内容）

export const site = {
  name: '云极致',
  nameEn: 'YUNMAX',
  fullName: '云极致（杭州）科技有限公司',
  slogan: '专注企业数字化技术服务',
  heroTitle: '软件 × 技术 打造企业数字化新范式',
  heroDesc:
    '云极致科技致力于交付经过实践验证、稳定可靠的技术服务，从软件开发到系统集成与运维，助力企业数字化升级。',
  footerDesc:
    '云极致（杭州）科技有限公司专注为企业提供软件与技术解决方案，以务实、诚信、进取的技术服务助力企业成长。',
  domain: 'tech.yunmax.cn',
  url: 'https://tech.yunmax.cn',
  titleTemplate: '云极致（杭州）科技有限公司 - 专注企业数字化技术服务',
  description:
    '云极致（杭州）科技有限公司专注企业数字化技术服务，提供软件定制开发、技术服务与咨询、网络工程与集成、IT 运维服务，远程交付、按需报价。',
  keywords:
    '云极致,云极致科技,yunmax,软件定制开发,技术服务,技术咨询,网络工程,系统集成,IT运维,云环境部署,Linux运维,数据库运维,杭州软件公司',
  hotline: '18868150989',
  hotlineLabel: '18868150989',
  contactName: '林先生',
  contactWechat: '微信同号',
  email: 'lhh@yunmax.cn',
  address: '浙江省杭州市',
  knowledgeUrl: 'https://devops.yunmax.cn/',
  copyright: `© ${new Date().getFullYear()} 云极致（杭州）科技有限公司 版权所有`,
} as const;

export const NAV = [
  { label: '首页', href: '/' },
  {
    label: '产品服务',
    href: '/services/',
    children: [
      { label: '软件开发', href: '/services/software-development/', desc: '按需定制，从需求到交付全流程保障' },
      { label: '技术服务与咨询', href: '/services/technical-consulting/', desc: '技术开发、咨询、交流与转让' },
      { label: '网络工程与集成', href: '/services/network-integration/', desc: '稳定架构，端到端工程与集成' },
      { label: '运维技术服务', href: '/services/operations/', desc: '让环境稳定跑起来，有人管' },
    ],
  },
  { label: '案例中心', href: '/cases/' },
  {
    label: '知识库',
    href: site.knowledgeUrl,
    external: true,
    children: [
      { label: '运维知识库', href: site.knowledgeUrl, desc: '部署、排障与实践笔记（外部站点）' },
      { label: '典型服务场景', href: '/cases/', desc: '从真实场景中了解我们的交付方式' },
    ],
  },
  {
    label: '关于我们',
    href: '/about/',
    children: [
      { label: '公司简介', href: '/about/', desc: '值得信赖的技术伙伴' },
      { label: '联系我们', href: '/contact/', desc: '项目咨询与合作洽谈' },
    ],
  },
] as const;

export const FOOTER_COLUMNS = [
  {
    title: '产品服务',
    links: [
      { label: '软件开发', href: '/services/software-development/' },
      { label: '技术服务与咨询', href: '/services/technical-consulting/' },
      { label: '网络工程与集成', href: '/services/network-integration/' },
      { label: '运维技术服务', href: '/services/operations/' },
    ],
  },
  {
    title: '案例中心',
    links: [
      { label: '企业管理系统定制', href: '/cases/management-system/' },
      { label: '云服务器部署上线', href: '/cases/cloud-deployment/' },
      { label: '数据库备份迁移', href: '/cases/database-ops/' },
      { label: '网络工程与集成', href: '/cases/network-integration/' },
      { label: '应用上线排障', href: '/cases/app-launch/' },
      { label: '自动化脚本开发', href: '/cases/automation-scripts/' },
    ],
  },
  {
    title: '技术资源',
    links: [
      { label: '运维知识库', href: site.knowledgeUrl },
      { label: '典型服务场景', href: '/cases/' },
    ],
  },
  {
    title: '关于我们',
    links: [
      { label: '公司简介', href: '/about/' },
      { label: '联系我们', href: '/contact/' },
    ],
  },
] as const;

// 首页「我们的服务理念」
export const BELIEFS = [
  { no: '01', title: '务实落地', desc: '技术以解决业务问题为先，不做花架子。' },
  { no: '02', title: '透明协作', desc: '过程同步进度，交付后可追溯、可维护。' },
  { no: '03', title: '稳定可靠', desc: '重视质量与长期运维，让系统持续稳定运行。' },
] as const;

// 首页数据条
export const STATS = [
  { value: '多年', label: '技术深耕', desc: '专注企业数字化技术服务' },
  { value: '4 大', label: '核心服务', desc: '软件 · 技术 · 集成 · 运维' },
  { value: '端到端', label: '交付流程', desc: '从需求到上线全程陪伴' },
  { value: '7×24', label: '响应支持', desc: '远程交付，问题及时响应' },
] as const;

// 首页典型场景
export const SCENARIOS = [
  { title: '企业管理系统', desc: '定制开发贴合业务的软件系统', icon: 'grid' },
  { title: '云环境部署', desc: '云服务器初始化与环境搭建', icon: 'cloud' },
  { title: '数据库运维', desc: 'MySQL / Redis 备份、迁移与维护', icon: 'database' },
  { title: '网络工程集成', desc: '计算机网络工程与系统集成', icon: 'network' },
  { title: '应用上线排障', desc: '反向代理、监控、日志与备份', icon: 'terminal' },
  { title: '自动化脚本', desc: 'Shell / Python 小工具与任务', icon: 'code' },
] as const;
