// 行业解决方案数据
export type SolutionCategory = 'yiliao' | 'xinlingshou' | 'xinnengyuan' | 'huanjing' | 'gongyeyibiao';

export interface Solution {
  slug: string;
  title: string;
  category: SolutionCategory;
  tag: string;
  platform: string;
  image: string;
  desc: string;
  /** 方案概述（详情页） */
  overview: string[];
  /** 核心亮点 */
  highlights: { title: string; desc: string }[];
  /** 推荐产品 slug（对应 products.ts） */
  related: string[];
  /** 首页展示 */
  featured?: boolean;
  order: number;
}

export const SOLUTION_CATEGORIES: Record<
  SolutionCategory,
  { label: string; en: string; desc: string }
> = {
  yiliao: { label: '智慧医疗', en: 'MEDICAL', desc: '面向体外诊断与生命体征监护设备，提供医疗级高可靠嵌入式计算平台。' },
  xinlingshou: { label: '新零售', en: 'RETAIL', desc: '自助售卖、智能存取等无人零售终端的一体化软硬件方案。' },
  xinnengyuan: { label: '新能源 & 储能', en: 'ENERGY', desc: '光伏逆变、直流充电桩与储能 EMS 的边缘计算与控制单元方案。' },
  huanjing: { label: '环境监测', en: 'ENVIRONMENT', desc: '环保数采仪、水质与废气在线监测设备的采集与联网方案。' },
  gongyeyibiao: { label: '工业仪表 / 工业控制', en: 'INDUSTRIAL', desc: '工业物联网边缘计算、智能计量与工业网关场景的核心主板方案。' },
};

export const SOLUTION_CATEGORY_ORDER: SolutionCategory[] = [
  'yiliao',
  'xinlingshou',
  'xinnengyuan',
  'huanjing',
  'gongyeyibiao',
];

export const SOLUTIONS: Solution[] = [
  {
    slug: 'ivd',
    title: 'IVD 体外诊断仪器嵌入式解决方案',
    category: 'yiliao',
    tag: '助力快速取证',
    platform: 'WTC-T153-S / WTC-G2LS',
    image: '/images/solutions/s_ivd.jpeg',
    desc: '体外诊断，即 IVD (In Vitro Diagnosis)，是指在人体之外，通过对人体样本（血液、体液、组织等）进行检测而获取临床诊断信息，进而判断疾病或机体功能。',
    overview: [
      '体外诊断仪器对主控平台的稳定性、外设扩展能力与成像处理能力要求极高。本方案基于工业级 ARM 核心板 / 工控板，提供多路串口、USB 与显示接口，满足样本分析、结果打印与 LIS 系统联网需求。',
      '方案支持 Linux 长周期系统与定制驱动，配合 7×24 小时稳定运行设计，助力医疗设备厂商快速完成产品注册与取证。',
    ],
    highlights: [
      { title: '多外设扩展', desc: '多路 UART / USB / 网口，兼容泵阀、传感器、扫码器与打印机等外设。' },
      { title: '医疗级可靠', desc: '工业级元器件选型与宽温验证，满足医疗设备长时间连续运行要求。' },
      { title: '快速取证支持', desc: '提供完整规格书、测试报告与软件适配资料，缩短注册检测周期。' },
    ],
    related: ['t153-sbc', 'g2l-som', 't153-som'],
    featured: true,
    order: 1,
  },
  {
    slug: 'patient-monitor',
    title: '多参数医疗监护仪嵌入式解决方案',
    category: 'yiliao',
    tag: '医疗级高可靠',
    platform: 'T153 / AM62XX / RZ/G2L',
    image: '/images/solutions/s_monitor.jpg',
    desc: '监护仪是一种测量和控制病人生理参数，并可与已知设定值进行比较，当出现超标时可发出警报的装置或系统。近年来医疗设备自动化、智能化程度不断提高。',
    overview: [
      '多参数监护仪需要实时采集心电、血氧、血压、体温等生理信号，并进行波形显示、报警与数据上传。方案采用异构多核平台，兼顾实时采集与图形界面显示。',
      '基于 T153 / AM62XX / RZ/G2L 平台，提供 MIPI / LVDS 显示、多路串口与网络接口，支持长期稳定供货。',
    ],
    highlights: [
      { title: '实时与显示兼顾', desc: '异构多核架构，协处理核负责实时采集，主核负责 UI 与联网。' },
      { title: '高清波形显示', desc: '支持 MIPI DSI / LVDS / RGB 多种屏接口，适配 7~15 寸显示方案。' },
      { title: '长周期供货', desc: '核心平台承诺 10~15 年供货，保障医疗设备全生命周期维护。' },
    ],
    related: ['t153-sbc', 'am6254-sbc', 'g2l-sbc'],
    order: 2,
  },
  {
    slug: 'vending',
    title: '自助售卖机嵌入式解决方案',
    category: 'xinlingshou',
    tag: '多屏异显高性价比',
    platform: 'WTC-RK3568-S / WTC-IMX6Q-J',
    image: '/images/solutions/s_vending.jpg',
    desc: '支持 Android / Linux 双系统，提供多路 USB 摄像头识别、串口锁控板驱动与 7×24 小时不间断稳定运行保障。',
    overview: [
      '自助售卖机集成了触控交互、移动支付、商品识别、锁控驱动与云端运营等模块。方案基于 RK3568 / i.MX6 平台，提供多路 USB 与串口，轻松对接扫码器、摄像头、锁控板与温控模块。',
      '支持 Android / Linux 双系统与远程 OTA 升级，帮助运营商降低运维成本。',
    ],
    highlights: [
      { title: '多屏异显', desc: '支持主副屏同时输出，广告屏与触控屏独立显示。' },
      { title: '丰富外设接口', desc: '多路 USB 摄像头识别、串口锁控板与温控模块驱动支持。' },
      { title: '全天候稳定运行', desc: '工业级设计，7×24 小时不间断运行与掉电保护。' },
    ],
    related: ['rk3568j-sbc', 'imx6-som', 'rk3568j-som'],
    featured: true,
    order: 3,
  },
  {
    slug: 'smart-locker',
    title: '智能存取柜嵌入式解决方案',
    category: 'xinlingshou',
    tag: '多串口外设扩展',
    platform: 'WTG-RK3568J-S',
    image: '/images/solutions/s_locker.jpg',
    desc: '智能存储柜配合电脑软件及后台云端方式管理柜子，比普通寄存柜更加安全、智能化，支持刷卡、人脸识别、扫码开箱与云端联网状态监控。',
    overview: [
      '智能存取柜需要同时控制数十路电子锁、读卡器、人脸识别模块与触摸屏。方案以 RK3568J 工控板为核心，通过多路串口与 USB 扩展锁控板与人机外设。',
      '支持断网离线运行与本地数据缓存，联网后自动同步云端管理平台。',
    ],
    highlights: [
      { title: '多路锁控扩展', desc: '多路 RS485 / RS232 / USB，支持级联多块锁控板。' },
      { title: '多种身份识别', desc: '兼容刷卡、二维码、人脸识别等开箱方式。' },
      { title: '云端状态监控', desc: '柜门状态、故障告警实时上报管理平台。' },
    ],
    related: ['rk3568j-sbc', 'rk3568j-som', 'lcd7'],
    order: 4,
  },
  {
    slug: 'pv-inverter',
    title: '光伏逆变器边缘AI解决方案',
    category: 'xinnengyuan',
    tag: '电力级防浪涌',
    platform: 'WTC-T736-S',
    image: '/images/solutions/s_pv.jpg',
    desc: '光伏逆变器将光伏太阳能板产生的可变直流电压转换为市电频率交流电，具备高精度 MPPT 最大功率跟踪算法与电网协同调度能力。',
    overview: [
      '光伏逆变器与能量管理设备需要在高电磁干扰、宽温环境下长期运行。方案基于全志 T736 八核平台，4TOPS NPU 可运行组件故障诊断、电弧检测等边缘 AI 算法。',
      '多路隔离 CAN / RS485 与双千兆网口，满足逆变器、汇流箱与电网调度系统之间的实时通信。',
    ],
    highlights: [
      { title: '边缘 AI 诊断', desc: '4TOPS NPU 支撑光伏组件热斑、遮挡等异常智能识别。' },
      { title: '电网协同通信', desc: '双网口 + 隔离 CAN / RS485，支持 Modbus / IEC 104 协议。' },
      { title: '电力级防护', desc: '板级浪涌与静电防护设计，适应户外严苛电磁环境。' },
    ],
    related: ['t736-som', 't736-sbc', 't153-sbc'],
    featured: true,
    order: 5,
  },
  {
    slug: 'ev-charger',
    title: '直流充电桩计费控制单元解决方案',
    category: 'xinnengyuan',
    tag: '高安全防护',
    platform: 'WTC-RK3568J-S',
    image: '/images/solutions/s_charger.jpg',
    desc: '给电动汽车进行大功率直流快充的核心设备，实现计时、计电度、计费、远程通信与充电桩全方位安全保护功能。',
    overview: [
      '直流充电桩计费控制单元（CCU）负责与充电模块、BMS、计费系统及运营平台通信。方案基于 RK3568J 工控板，提供多路 CAN、RS485 与双网口，满足国标充电通信协议要求。',
      '支持 4G / 5G 与以太网多通道备份，保障计费数据可靠上传。',
    ],
    highlights: [
      { title: '多路 CAN 通信', desc: '2 路 CAN 对接充电模块与 BMS，实时采集电压电流数据。' },
      { title: '安全计费', desc: '支持加密芯片扩展与掉电数据保护，计费记录不丢失。' },
      { title: '远程运维', desc: '4G / 5G / 以太网多通道，支持远程升级与故障诊断。' },
    ],
    related: ['rk3568j-sbc', 'rk3568j-som', 't153-sbc'],
    order: 6,
  },
  {
    slug: 'storage-ems',
    title: '储能 EMS 边缘智能网关解决方案',
    category: 'xinnengyuan',
    tag: '多路隔离总线',
    platform: 'WTC-RK3588J-B',
    image: '/images/solutions/s_ems.jpg',
    desc: '针对储能电站与光伏现场的高电磁干扰环境，提供多路光电隔离 RS485/CAN-FD 通信、硬件级看门狗及 -40℃~85℃ 工业宽温主控板。',
    overview: [
      '储能 EMS 网关需要同时接入 PCS、BMS、电表、空调与消防等多类设备，并完成策略调度与云端上报。方案基于 RK3588J 高算力平台，可承载本地能量调度算法与数据存储。',
      '多路光电隔离 RS485 / CAN-FD 与硬件看门狗，确保强干扰环境下通信不中断、系统不死机。',
    ],
    highlights: [
      { title: '多路隔离总线', desc: '光电隔离 RS485 / CAN-FD，抑制现场共模干扰。' },
      { title: '边缘智能调度', desc: '6TOPS 算力支撑削峰填谷、需量控制等策略本地运行。' },
      { title: '宽温高可靠', desc: '-40℃~85℃ 宽温设计与硬件级看门狗。' },
    ],
    related: ['rk3588j-som', 'rk3588j-box', 'rk3588j-sbc'],
    order: 7,
  },
  {
    slug: 'env-analyzer',
    title: '环保数采仪嵌入式解决方案',
    category: 'huanjing',
    tag: '多接口全协议',
    platform: 'WTC-T153-S / WTC-AM62XX-S',
    image: '/images/solutions/s_env.jpg',
    desc: '集成双千兆网口、4G/5G 全网通通信与工业 Modbus/HJ212/MQTT 环保协议栈，实现水质、废气与工业现场数据的毫秒级采集与云端协同。',
    overview: [
      '环保数采仪需对接 COD、氨氮、颗粒物、流量计等多类监测仪表，并按 HJ212 协议向环保监管平台上传数据。方案基于 T153 / AM62XX 平台，提供多路 RS485 / RS232 与模拟量采集接口。',
      '支持本地大容量存储与断点续传，网络恢复后自动补传历史数据。',
    ],
    highlights: [
      { title: '全协议支持', desc: '内置 Modbus / HJ212 / MQTT 等环保与工业协议栈。' },
      { title: '毫秒级采集', desc: '多路串口并发采集，实时性满足在线监测要求。' },
      { title: '断网续传', desc: '本地存储 + 断点续传，数据完整不丢失。' },
    ],
    related: ['t153-sbc', 'am62xx-som', 't153-som'],
    featured: true,
    order: 8,
  },
  {
    slug: 'trace-scale',
    title: '智能溯源秤嵌入式解决方案',
    category: 'gongyeyibiao',
    tag: '已量产验证',
    platform: 'WTC-RK3568J-S',
    image: '/images/solutions/s_scale.jpg',
    desc: '溯源秤也叫追溯秤、网络秤、射频识别计价秤，利用溯源秤作为销售终端机，实现食品信息录入、安全追溯、交易数据打印与监管平台实时联网互通。',
    overview: [
      '智能溯源秤集称重计量、标签打印、扫码支付与追溯数据上传于一体。方案基于 RK3568J 平台，提供多路串口连接称重传感器、打印机与扫码枪，并支持双屏显示。',
      '方案已在多家商用计量客户实现量产验证，稳定可靠。',
    ],
    highlights: [
      { title: '称重与外设一体', desc: '多路串口 / USB 对接称重模块、热敏打印机与扫码枪。' },
      { title: '追溯数据实时上传', desc: '交易数据与食品安全信息实时同步监管平台。' },
      { title: '已量产验证', desc: '成熟量产方案，缩短客户产品上市周期。' },
    ],
    related: ['rk3568j-sbc', 'rk3568j-som', 'lcd7'],
    order: 9,
  },
  {
    slug: 'iiot-edge',
    title: '工业物联网边缘计算核心主板解决方案',
    category: 'gongyeyibiao',
    tag: '高可靠工业级',
    platform: 'WTC-RK3588-B',
    image: '/images/solutions/s_iiot.png',
    desc: '工业网关是一种工业智能化设备，主要是通过工业通信协议将现场设备进行多维数据采集或智能控制，并将相关信息通过网关加密上传到云端服务器。',
    overview: [
      '工业物联网边缘计算网关承担协议转换、数据采集、边缘计算与云端接入等职责。方案基于 RK3588 高算力平台，可同时运行数据采集、AI 推理与可视化服务。',
      '板载双千兆网口、多路隔离 RS485 / CAN 与 WiFi / 5G 扩展，广泛适用于工厂设备联网与产线数据采集。',
    ],
    highlights: [
      { title: '协议转换专家', desc: '支持 Modbus / Profinet / OPC UA / MQTT 等主流工业协议。' },
      { title: '边缘算力强劲', desc: '6TOPS NPU 支撑视觉质检、预测性维护等边缘应用。' },
      { title: '工业级高可靠', desc: '宽温、防浪涌、硬件看门狗，适应严苛工厂环境。' },
    ],
    related: ['rk3588j-box', 'rk3588j-som', 'rk3588j-sbc'],
    featured: true,
    order: 10,
  },
];

export const getSolution = (slug: string) => SOLUTIONS.find((s) => s.slug === slug);
export const FEATURED_SOLUTIONS = SOLUTIONS.filter((s) => s.featured).sort((a, b) => a.order - b.order);
