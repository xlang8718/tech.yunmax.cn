// 站点全局配置：品牌、导航、联系方式、页脚
export const site = {
  name: '维芯科',
  nameEn: 'Weathink',
  fullName: '杭州维芯科电子有限公司',
  domain: 'tech.yunmax.cn',
  url: 'https://tech.yunmax.cn',
  slogan: '工业级 ARM 核心板 · 工控板 · 嵌入式解决方案',
  titleTemplate: '专业提供ARM工控板,开发板,核心板,单片机,嵌入式解决方案,工业网关,工控机 - 维芯科',
  description:
    '杭州维芯科电子（Weathink）专注工业级 ARM 核心板、工控主板、工业网关与嵌入式定制服务，产品覆盖全志、瑞芯微、瑞萨、TI、NXP 平台，广泛应用于工业控制、新能源、智慧医疗、环境监测与新零售。',
  keywords:
    'ARM工控板,ARM核心板,开发板,核心板,单片机,嵌入式解决方案,工业网关,工控机,全志T736,全志T153,瑞芯微RK3588J,瑞芯微RK3568J,瑞萨RZ/G2L,TI AM62xx',
  hotline: '15906719369',
  salesPhone: '18357123328',
  salesEmail: 'sales@weathink.com',
  supportEmail: 'support@weathink.com',
  address: '浙江省杭州市',
  icp: '',
  copyright: `Copyright © ${new Date().getFullYear()} 杭州维芯科电子有限公司 All Rights Reserved.`,
} as const;

export const NAV = [
  { label: '首页', href: '/' },
  {
    label: '产品中心',
    href: '/products/',
    children: [
      { label: '核心板 (SOM)', href: '/products/#hexinban', desc: '高性能 ARM 核心板模组，稳定可靠' },
      { label: '单板 / 开发板 (SBC)', href: '/products/#danban', desc: '丰富接口，工业级单板与开发板' },
      { label: '工业网关 / 工控机', href: '/products/#wangguan', desc: '工业级加固设计，7×24 小时稳定运行' },
      { label: '配件', href: '/products/#peijian', desc: '液晶屏模组等配套外设' },
    ],
  },
  {
    label: '解决方案',
    href: '/solutions/',
    children: [
      { label: '智慧医疗', href: '/solutions/#yiliao', desc: 'IVD 体外诊断、多参数监护仪' },
      { label: '新零售', href: '/solutions/#xinlingshou', desc: '自助售卖机、智能存取柜' },
      { label: '新能源 & 储能', href: '/solutions/#xinnengyuan', desc: '光伏逆变器、充电桩、储能 EMS' },
      { label: '环境监测', href: '/solutions/#huanjing', desc: '环保数采仪、水质废气监测' },
      { label: '工业仪表', href: '/solutions/#gongyeyibiao', desc: '工业物联网边缘计算、智能溯源秤' },
    ],
  },
  {
    label: '技术支持',
    href: '/resources/',
    children: [
      { label: '测试报告', href: '/resources/#reports', desc: '宽温、上下电、内存速率等实测报告' },
      { label: '数据手册', href: '/resources/#datasheets', desc: '规格书、硬件设计指南与封装资料' },
      { label: '技术分享', href: '/resources/#share', desc: '选型建议与研发实战笔记' },
    ],
  },
  {
    label: '关于我们',
    href: '/about/',
    children: [
      { label: '公司简介', href: '/about/', desc: '专注智能设备核心平台研发与制造' },
      { label: '新闻中心', href: '/news/', desc: '公司动态与行业资讯' },
      { label: '联系我们', href: '/contact/', desc: '申请样品、方案咨询与技术支持' },
    ],
  },
] as const;

export const FOOTER_COLUMNS = [
  {
    title: '产品中心',
    links: [
      { label: '核心板 (SOM)', href: '/products/#hexinban' },
      { label: '单板 / 开发板 (SBC)', href: '/products/#danban' },
      { label: '工业网关 / 工控机', href: '/products/#wangguan' },
      { label: '配件', href: '/products/#peijian' },
    ],
  },
  {
    title: '解决方案',
    links: [
      { label: '智慧医疗', href: '/solutions/#yiliao' },
      { label: '新零售', href: '/solutions/#xinlingshou' },
      { label: '新能源 & 储能', href: '/solutions/#xinnengyuan' },
      { label: '环境监测', href: '/solutions/#huanjing' },
      { label: '工业仪表', href: '/solutions/#gongyeyibiao' },
    ],
  },
  {
    title: '技术资源',
    links: [
      { label: '测试报告', href: '/resources/#reports' },
      { label: '数据手册', href: '/resources/#datasheets' },
      { label: '技术分享', href: '/resources/#share' },
      { label: '新闻中心', href: '/news/' },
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

export const STRENGTHS = [
  {
    no: '01',
    title: '芯片原厂生态协同',
    desc: '作为 TI、瑞萨、全志原厂生态合作伙伴，并深度协同瑞芯微，快速跟进并同步最新主控架构。',
  },
  {
    no: '02',
    title: '全工业级严苛验证',
    desc: '全系板卡经过 -40℃~85℃ 宽温环境与万次反复上下电极限稳定性实测，确保工业现场零故障。',
  },
  {
    no: '03',
    title: '深度软硬件定制',
    desc: '提供原理图评审、PCB 叠层设计到 Linux/Android 内核裁剪、驱动定制的一站式 ODM/OEM 服务。',
  },
  {
    no: '04',
    title: '长周期供货承诺',
    desc: '建立成熟严苛的元器件选型与生命周期管理体系，承诺 10~15 年稳定量产供货支持。',
  },
] as const;
