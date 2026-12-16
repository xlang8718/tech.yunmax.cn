// 新闻中心数据
export type NewsCategory = 'gongsi' | 'hangye';

export interface NewsItem {
  slug: string;
  title: string;
  category: NewsCategory;
  date: string;
  image: string;
  excerpt: string;
  content: string[];
  featured?: boolean;
}

export const NEWS_CATEGORIES: Record<NewsCategory, { label: string; en: string }> = {
  gongsi: { label: '公司新闻', en: 'COMPANY' },
  hangye: { label: '行业新闻', en: 'INDUSTRY' },
};

export const NEWS: NewsItem[] = [
  {
    slug: 't153-allwinner-eco-partner',
    title: '官宣！志芯科技T153工控板入选“全志在线”生态伙伴',
    category: 'gongsi',
    date: '2026-05-22',
    image: '/images/news/n_t153_partner.jpg',
    excerpt:
      '近日，志芯科技（Zhixin）凭借深厚的硬件研发实力与出色的产品表现，其核心力作——T153 工控板成功入选“全志在线”生态伙伴。',
    content: [
      '近日，志芯科技（Zhixin）凭借深厚的硬件研发实力与出色的产品表现，其核心力作——T153 工控板成功入选“全志在线”生态伙伴。',
      'T153 工控板基于全志 T153 四核处理器，最高主频 1.6GHz，板载双千兆以太网、1 路 CAN、2 路 RS485 与 WiFi 模块，支持 LVDS / MIPI DSI / RGB 多种显示接口，运行 Linux 5.10 系统，专为工业网关、电力与新能源等场景打造。',
      '此次入选全志在线生态伙伴，是对志芯科技在工业级嵌入式硬件研发与产品化能力的认可。未来，志芯科技将持续深化与全志原厂的生态协同，为行业客户提供更稳定、更可靠的工业控制与边缘计算硬件平台。',
    ],
    featured: true,
  },
  {
    slug: '2026-new-year-start',
    title: '2026开工大吉',
    category: 'gongsi',
    date: '2026-02-24',
    image: '/images/news/n_2026_start.jpg',
    excerpt: '志芯科技携新春的喜气，祝大家开工大吉！愿丙午马年的蓬勃朝气，伴随每一位合作伙伴与同事，在新的一年里策马扬鞭、再创佳绩。',
    content: [
      '志芯科技携新春的喜气，祝大家开工大吉！',
      '愿丙午马年的蓬勃朝气，伴随每一位合作伙伴与同事，在新的一年里策马扬鞭、再创佳绩。',
      '新的一年，志芯科技将继续深耕工业级 ARM 核心板、工控板与嵌入式定制服务，以更优质的产品与更高效的技术支持，回馈广大客户的信任与支持。',
    ],
    featured: true,
  },
  {
    slug: '2026-spring-festival',
    title: '志芯科技2026春节放假通知',
    category: 'gongsi',
    date: '2026-02-11',
    image: '/images/news/n_2026_cny.jpg',
    excerpt: '马踏春风迎盛世，人欢家笑庆丰年。春节将至，志芯科技全体员工祝您新春快乐、阖家幸福！现将公司 2026 年春节放假安排通知如下。',
    content: [
      '马踏春风迎盛世，人欢家笑庆丰年。春节将至，志芯科技全体员工祝您新春快乐、阖家幸福！',
      '放假期间，公司将暂停发货与部分技术支持服务，给您带来的不便敬请谅解。如遇紧急事项，可通过销售邮箱 sales@zhixin.com 留言，我们将在节后第一时间与您联系。',
      '感谢您一直以来对志芯科技的信任与支持，祝您在新的一年里马到成功、万事如意！',
    ],
    featured: true,
  },
  {
    slug: 'semiconductor-inventory-normalize',
    title: '半导体行业库存趋于正常化 瑞银首推德州仪器、瑞萨电子',
    category: 'hangye',
    date: '2025-07-26',
    image: '/images/news/n_semi.jpg',
    excerpt:
      '智通财经 APP 获悉，瑞银发表研究报告指出，半导体行业库存正趋于正常化，首推德州仪器与瑞萨电子，认为其在工业与汽车领域的长期需求具备韧性。',
    content: [
      '智通财经 APP 获悉，瑞银发表研究报告指出，半导体行业库存正趋于正常化，首推德州仪器与瑞萨电子。',
      '报告认为，随着工业与汽车电子需求逐步回暖，模拟芯片与微控制器厂商的渠道库存已回归健康水平，长期需求具备韧性。',
      '志芯科技长期深耕 TI、瑞萨、全志与瑞芯微等原厂生态，持续跟进主控芯片生命周期与供货策略，为客户提供稳定的工业级硬件平台与长周期供货保障。',
    ],
  },
  {
    slug: 'g2l-power-cycle-test',
    title: '瑞萨G2L A55核心板反复上下电测试报告',
    category: 'hangye',
    date: '2025-02-21',
    image: '/images/news/n_g2l_power.jpg',
    excerpt:
      '本次针对瑞萨 G2L A55 核心板进行反复上下电测试，验证核心板在长期频繁掉电、上电冲击下的启动稳定性与系统可靠性。',
    content: [
      '1、测试目的：本次针对瑞萨 G2L A55 核心板开展反复上下电测试，验证核心板在频繁掉电、上电冲击条件下的启动稳定性与可靠性。',
      '2、测试方法：通过可编程电源模拟反复断电与上电循环，记录每次启动时间、系统状态与外设枚举情况。',
      '3、测试结论：瑞萨 G2L 核心板在测试循环内均能正常启动，系统运行稳定，未出现启动失败或外设异常，满足工业现场频繁上下电的可靠性要求。',
    ],
  },
  {
    slug: 'g2l-memory-bandwidth-test',
    title: '瑞萨G2L A55核心板内存读写速率测试报告',
    category: 'hangye',
    date: '2025-02-21',
    image: '/images/news/n_g2l_mem.jpg',
    excerpt: '本次针对瑞萨 G2L A55 核心板开展内存读写速率测试，评估其在工业数据采集与边缘计算场景下的内存带宽表现。',
    content: [
      '1、测试目的：测试内存的读写速率，评估瑞萨 G2L A55 核心板在工业数据采集与边缘计算场景下的内存带宽表现。',
      '2、测试方法：在 Linux 环境下使用内存带宽测试工具，分别测量连续读、连续写与拷贝带宽。',
      '3、测试结论：瑞萨 G2L 核心板内存读写速率表现稳定，能够满足工业网关、数据采集与轻量边缘计算应用的带宽需求。',
    ],
  },
  {
    slug: '2025-new-year-start',
    title: '2025开工大吉',
    category: 'gongsi',
    date: '2025-02-05',
    image: '/images/news/n_2025_start.jpg',
    excerpt: '蛇年开启新程，我们满怀热忱再次出发。感谢您过往的支持，愿您在这一年里，生活和顺、事业兴旺。',
    content: [
      '蛇年开启新程，我们满怀热忱再次出发。',
      '感谢您过往的支持，愿您在这一年里，生活和顺、事业兴旺。',
      '2025 年，志芯科技将继续以研发为根本、以客户为中心，持续推出更具竞争力的工业级嵌入式硬件产品。',
    ],
  },
  {
    slug: '2025-spring-festival',
    title: '志芯科技2025春节放假通知',
    category: 'gongsi',
    date: '2025-01-18',
    image: '/images/news/n_2025_cny.jpg',
    excerpt: '蛇舞东风开盛世，人欢马笑庆丰年。春节将至，志芯科技全体员工祝您新春快乐、阖家幸福！',
    content: [
      '蛇舞东风开盛世，人欢马笑庆丰年。春节将至，志芯科技全体员工祝您新春快乐、阖家幸福！',
      '放假期间，公司将暂停发货与部分技术支持服务，给您带来的不便敬请谅解。如有紧急事项，请通过邮箱与我们联系。',
      '感谢您一直以来对志芯科技的信任与支持！',
    ],
  },
  {
    slug: 'som-selection-guide',
    title: '关于SOM核心板选型建议',
    category: 'hangye',
    date: '2024-12-07',
    image: '/images/news/n_som_guide.jpg',
    excerpt:
      '志芯科技作为专业的核心板设计制造厂家，分析核心板 B2B 封装和邮票孔封装的特点，帮助工程师根据项目需求做出合理的选型决策。',
    content: [
      '志芯科技作为专业的核心板设计制造厂家，分析核心板 B2B 封装和邮票孔封装的特点，帮助工程师根据项目需求做出合理的选型决策。',
      '邮票孔封装成本低、焊接牢固，适合对成本敏感、无需频繁更换核心板的批量产品；B2B 连接器封装便于装配与维护，适合多型号共板与后期升级。',
      '选型时还应综合考虑处理器性能、NPU 算力、接口资源、系统生态与供货周期，欢迎联系志芯科技技术团队获取一对一选型支持。',
    ],
  },
  {
    slug: 'rz-g3s-launch',
    title: '瑞萨推出带有增强外设的RZ/G3S 64位微处理器，应用于物联网',
    category: 'hangye',
    date: '2024-12-16',
    image: '/images/news/n_rzg3s.jpg',
    excerpt:
      '瑞萨电子（Renesas Electronics）近期推出了其最新款 G3S 处理器，旨在为各类嵌入式物联网设备提供更高能效与更丰富的外设接口。',
    content: [
      '瑞萨电子（Renesas Electronics）近期推出了其最新款 G3S 处理器，旨在为各类嵌入式物联网设备提供更高能效与更丰富的外设接口。',
      'RZ/G3S 采用 64 位 Cortex-A55 内核并集成 Cortex-M33 实时协处理核，面向工业网关、智能表计与楼宇控制等低功耗物联网场景。',
      '志芯科技作为瑞萨生态合作伙伴，持续跟进 RZ/G 系列平台演进，已量产 RZ/G2L 核心板、工控板与工业网关等多款产品，为客户提供从 G2L 到新一代平台平滑升级路径。',
    ],
  },
  {
    slug: 'ai-industry-2025-trends',
    title: '易观分析-关于2025年AI产业十大发展趋势的报告',
    category: 'hangye',
    date: '2025-01-06',
    image: '/images/news/n_ai_trends.jpg',
    excerpt:
      '易观分析发布《2025 年 AI 产业发展十大趋势》，指出端侧 AI 与行业大模型加速落地，边缘算力需求持续攀升。',
    content: [
      '易观分析发布《2025 年 AI 产业发展十大趋势》，指出端侧 AI 与行业大模型加速落地，边缘算力需求持续攀升。',
      '报告认为，随着模型轻量化与 NPU 算力普及，越来越多推理任务将从云端下沉至终端与边缘设备，工业质检、智能安防、医疗辅助诊断等场景将率先规模化。',
      '志芯科技全志 T736、瑞芯微 RK3588J 等平台内置 4~6TOPS NPU，可为端侧 AI 应用提供高能效算力支撑。',
    ],
  },
  {
    slug: 'humanoid-robot-market',
    title: '人形机器人需求暴涨，市场规模2035年可达380亿美元',
    category: 'hangye',
    date: '2025-01-02',
    image: '/images/news/n_humanoid.jpg',
    excerpt: '2024 年，人形机器人迎来了技术与资本的双重热潮，机构预计到 2035 年全球市场规模可达 380 亿美元。',
    content: [
      '2024 年，人形机器人迎来了技术与资本的双重热潮，机构预计到 2035 年全球市场规模可达 380 亿美元。',
      '随着具身智能与运动控制算法不断成熟，机器人对实时控制、视觉感知与边缘算力提出了更高要求，异构多核与 NPU 平台成为主流选择。',
      '志芯科技提供 RISC-V 协处理异构架构平台与多核 ARM + NPU 平台，可满足机器人控制器、视觉模组与边缘计算单元等不同层级的算力需求。',
    ],
  },
];

export const getNews = (slug: string) => NEWS.find((n) => n.slug === slug);
export const FEATURED_NEWS = NEWS.filter((n) => n.featured).slice(0, 3);
