// 产品数据：核心板 (SOM) / 单板·开发板 (SBC) / 工业网关·工控机 / 配件
export type ProductCategory = 'hexinban' | 'danban' | 'wangguan' | 'peijian';
export type BrandKey = 'allwinner' | 'rockchip' | 'renesas' | 'ti' | 'nxp' | 'other';

export interface Spec {
  label: string;
  value: string;
}

export interface Product {
  slug: string;
  name: string;
  category: ProductCategory;
  brand: BrandKey;
  platform: string;
  badge: string;
  image: string;
  summary: string;
  specs: Spec[];
  highlights: string[];
  featured?: boolean;
  /** 首页/产品页排序权重，越小越靠前 */
  order: number;
}

export const CATEGORY_META: Record<ProductCategory, { label: string; short: string; en: string; desc: string }> = {
  hexinban: {
    label: '核心板 (SOM)',
    short: '核心板',
    en: 'SYSTEM ON MODULE',
    desc: '高性能 ARM 核心板模组，工业级品质、稳定可靠，支持邮票孔 / 插座等多种封装，加速行业底板开发。',
  },
  danban: {
    label: '单板 / 开发板 (SBC)',
    short: '工控板',
    en: 'SINGLE BOARD COMPUTER',
    desc: '丰富接口、工业级设计的单板计算机与开发板，覆盖显示、双网、多串口与多路 CAN 场景。',
  },
  wangguan: {
    label: '工业网关 / 工控机',
    short: '工业网关',
    en: 'INDUSTRIAL GATEWAY',
    desc: '工业级加固设计，支持 7×24 小时稳定运行，面向工业物联、储能 EMS 与车载 AI 视觉等边缘场景。',
  },
  peijian: {
    label: '配件',
    short: '配件',
    en: 'ACCESSORIES',
    desc: '液晶屏模组等配套外设，与核心板 / 工控板即插即用，缩短整机开发周期。',
  },
};

export const BRAND_META: Record<BrandKey, { label: string; en: string }> = {
  allwinner: { label: '全志', en: 'Allwinner' },
  rockchip: { label: '瑞芯微', en: 'Rockchip' },
  renesas: { label: '瑞萨', en: 'Renesas' },
  ti: { label: '德州仪器', en: 'TI' },
  nxp: { label: '恩智浦', en: 'NXP' },
  other: { label: '通用', en: 'Generic' },
};

const P = (p: Product): Product => p;

export const PRODUCTS: Product[] = [
  // ============ 核心板 (SOM) ============
  P({
    slug: 't736-som',
    name: '全志T736核心板',
    category: 'hexinban',
    brand: 'allwinner',
    platform: 'Allwinner T736 平台',
    badge: '2026 旗舰新品 · 8K解码',
    image: '/images/products/p_t736_som.png',
    summary:
      '搭载 2×A76 + 6×A55 八核异构架构与 RISC-V 协处理核，内置 4TOPS NPU 赋能端侧机器学习，支持 8K 超高清视频硬解，-40℃~+85℃ 工业级宽温稳定运行。',
    specs: [
      { label: 'CPU', value: 'T736，8核处理器，最高主频2.0GHz' },
      { label: 'NPU', value: '4TOPS，支撑端侧机器学习' },
      { label: 'DDR', value: '2GB/4GB/8GB/16GB LPDDR5' },
      { label: 'eMMC', value: '32GB/64GB/128GB EMMC' },
      { label: '系统', value: 'Linux5.15 Buildroot/Debian11' },
    ],
    highlights: ['4TOPS 澎湃端侧算力', '8K 超高清视频硬解与多屏异显', '双千兆网口，工业网络冗余设计', 'RISC-V 协处理核，兼顾实时控制'],
    featured: true,
    order: 1,
  }),
  P({
    slug: 't153-som',
    name: '全志T153核心板',
    category: 'hexinban',
    brand: 'allwinner',
    platform: 'Allwinner T153 平台',
    badge: '三路网口 · 双CAN',
    image: '/images/products/p_t153_som.png',
    summary:
      '搭载全志 4 核 A7 主控与 600MHz RISC-V 协处理核，依托 AMP 异构架构兼顾数据处理与实时控制；板载三路千兆以太网、双路隔离 CAN-FD 及丰富串口，专为电力、新能源与工业网关量身打造。',
    specs: [
      { label: 'CPU', value: 'T153，4核处理器，最高主频1.6GHz' },
      { label: 'RAM', value: '256MB/512MB/1GB DDR3' },
      { label: 'eMMC', value: '8GB eMMC' },
      { label: 'NAND', value: '256MB/512MB SPI NAND' },
      { label: '系统', value: 'Linux5.10' },
    ],
    highlights: ['4核 A7 + RISC-V 协处理异构架构', '三路千兆以太网、双路隔离 CAN-FD', '5Mbps 高速总线通信', '工业性价比首选'],
    featured: true,
    order: 2,
  }),
  P({
    slug: 'rk3588j-som',
    name: '瑞芯微RK3588J核心板',
    category: 'hexinban',
    brand: 'rockchip',
    platform: 'Rockchip RK3588 平台',
    badge: '8K AI旗舰 · 6TOPS',
    image: '/images/products/p_rk3588j_som.png',
    summary:
      '四核 A76 + 四核 A55 旗舰主控，支持 8K@60fps 解码与四屏异显，6.0 TOPS 边缘 AI 算力，提供车载电子、医疗影像与边缘计算服务器顶级算力。',
    specs: [
      { label: 'CPU', value: 'RK3588/RK3588J (8核)' },
      { label: 'NPU', value: '6TOPS' },
      { label: 'RAM', value: '4GB(默认) / 8GB / 16GB LPDDR4x' },
      { label: 'FLASH', value: '32GB(默认) / 64GB / 128GB eMMC' },
      { label: '系统', value: 'Linux5.10、Ubuntu 20.04' },
    ],
    highlights: ['6.0 TOPS 强劲边缘 AI 算力，多精度混合推理', '四屏异显，满足复杂交互', 'B2B 连接器 320 Pin 高可靠工业插座', '8K@60fps 视频解码'],
    featured: true,
    order: 3,
  }),
  P({
    slug: 'rk3568j-som',
    name: '瑞芯微RK3568J核心板',
    category: 'hexinban',
    brand: 'rockchip',
    platform: 'Rockchip RK3568 平台',
    badge: '工控主流 · 国产化',
    image: '/images/products/p_rk3568j_som.png',
    summary:
      '工控主流国产化平台，四核 Cortex-A55 主控集成 1.0 TOPS NPU，支持多显示接口与双网多串口，长期稳定供货。',
    specs: [
      { label: '主处理器', value: 'RK3568J (4核 1.8GHz)' },
      { label: 'NPU算力', value: '1.0 TOPS' },
      { label: 'RAM', value: '2GB/4GB LPDDR4' },
      { label: 'FLASH', value: '8GB/16GB/32GB eMMC' },
      { label: '操作系统', value: 'Ubuntu 20.04 / Android 12' },
    ],
    highlights: ['工控主流平台，国产化替代首选', '1.0 TOPS NPU 算力', '丰富显示与网络接口', '超长供货周期'],
    featured: true,
    order: 4,
  }),
  P({
    slug: 'g2l-som',
    name: '瑞萨RZ/G2L核心板',
    category: 'hexinban',
    brand: 'renesas',
    platform: 'Renesas RZ/G2L 平台',
    badge: '瑞萨品质 · 异构双核',
    image: '/images/products/p_g2l_som.png',
    summary:
      '搭载 Cortex-A55 与 Cortex-M33 多核异构处理器，内置 3D GPU 与硬件编解码引擎，支持 1080P 高清显示，符合 -40℃~+85℃ 宽温标准。',
    specs: [
      { label: '主处理器', value: 'Renesas RZ/G2L (2核 1.2GHz)' },
      { label: 'RAM', value: '512MB/1GB/2GB DDR4' },
      { label: 'EMMC', value: '8GB/16GB/32GB EMMC' },
      { label: '引脚封装', value: '188Pin 邮票孔' },
      { label: '操作系统', value: 'Linux 5.10' },
    ],
    highlights: ['Cortex-A55 + M33 异构双核', '内置 3D GPU 与硬件编解码', '188Pin 邮票孔工业封装', '10-15 年原厂长周期供货保障'],
    featured: true,
    order: 5,
  }),
  P({
    slug: 'am62xx-som',
    name: 'TI AM62xx核心板',
    category: 'hexinban',
    brand: 'ti',
    platform: 'TI AM62xx 平台',
    badge: '低功耗 · 安全',
    image: '/images/products/p_am62xx_som.png',
    summary:
      '基于 TI AM62x 处理器，集成 Cortex-M4F 协处理器，低功耗与信息安全特性突出，适用于工业 HMI、电力与医疗设备。',
    specs: [
      { label: '主处理器', value: 'TI AM62XX(4/2/1核 1.4GHz)' },
      { label: '协处理器', value: 'Cortex-M4F@400MHz' },
      { label: 'RAM', value: '512MB/1GB/2GB DDR4' },
      { label: 'EMMC', value: '4GB/8GB/16GB eMMC' },
      { label: '操作系统', value: 'Linux 5.10/Yocto' },
    ],
    highlights: ['低功耗设计，多核灵活配置', 'Cortex-M4F 实时协处理', '支持 Yocto 长期维护', 'TI 原厂生态协同'],
    featured: true,
    order: 6,
  }),
  P({
    slug: 'am335x-socket-som',
    name: 'TI AM335X插座核心板',
    category: 'hexinban',
    brand: 'ti',
    platform: 'TI AM335x 平台',
    badge: '经典插座 · 超长供货周期',
    image: '/images/products/p_am335x_socket.jpg',
    summary:
      '经典 AM335x 平台，提供邮票孔 / 插座两种接口方式，便于产品迭代与现场维护，超长供货周期保障持续量产。',
    specs: [
      { label: 'CPU', value: 'AM335X 800MHZ/1GHZ' },
      { label: '内存', value: '256MB/512MB/1GB' },
      { label: 'Flash', value: '256MB NAND/8GB eMMC' },
      { label: '操作系统', value: 'Linux 3.12.0' },
      { label: '接口方式', value: '邮票孔/插座' },
    ],
    highlights: ['邮票孔 / 插座双封装可选', '经典平台，超长供货周期', '多路 UART / USB 扩展', '稳定量产验证'],
    order: 7,
  }),
  P({
    slug: 'am335x-som',
    name: 'TI AM335X核心板',
    category: 'hexinban',
    brand: 'ti',
    platform: 'TI AM335x 平台',
    badge: '超长供货 · 稳定量产',
    image: '/images/products/p_am335x_som.jpg',
    summary: '经典工业级 AM3354 核心板，邮票孔封装，超长供货周期，适合电力、工业控制等长生命周期产品。',
    specs: [
      { label: 'CPU', value: 'AM3354 800MHZ' },
      { label: '内存', value: '128Mbyte' },
      { label: 'Flash', value: '256Mbyte' },
      { label: '操作系统', value: 'Linux 3.12.0' },
      { label: '接口方式', value: '邮票孔' },
    ],
    highlights: ['经典处理器，稳定量产', '邮票孔封装，成本友好', '超长供货周期承诺', '完善的技术资料支持'],
    order: 8,
  }),
  P({
    slug: 'imx6-som',
    name: 'NXP iMX6DL/Q核心板',
    category: 'hexinban',
    brand: 'nxp',
    platform: 'NXP IMX6 平台',
    badge: '恩智浦经典 · 多媒体工控',
    image: '/images/products/p_imx6_som.jpg',
    summary: '恩智浦 i.MX6 经典多媒体应用处理器，1GHz 主频，DIMM 接口封装，适合工业 HMI 与多媒体终端。',
    specs: [
      { label: 'CPU', value: 'I.MX6 1GHZ' },
      { label: '内存', value: '1Gbyte' },
      { label: 'Flash', value: '8Gbyte' },
      { label: '操作系统', value: 'Android' },
      { label: '接口方式', value: 'DIMM接口' },
    ],
    highlights: ['DIMM 接口，装配维护便捷', '多媒体处理能力出色', '成熟 Android 软件生态', '恩智浦经典平台'],
    order: 9,
  }),

  // ============ 单板 / 开发板 (SBC) ============
  P({
    slug: 't736-sbc',
    name: 'T736工控板',
    category: 'danban',
    brand: 'allwinner',
    platform: 'Allwinner T736 平台',
    badge: '2026 旗舰新品 · Allwinner T736 平台',
    image: '/images/products/p_t736_sbc.png',
    summary:
      '2026 旗舰新品，基于全志 T736 八核处理器，集成 4TOPS NPU，支持 Dual LVDS / MIPI DSI / eDP / HDMI 多显示与双千兆网口，面向高端工业与边缘 AI。',
    specs: [
      { label: 'CPU', value: 'T736，8核处理器，最高主频2.0GHz' },
      { label: 'NPU', value: '4TOPS，支撑端侧机器学习' },
      { label: '显示接口', value: 'Dual LVDS/MIPI DSI/EDP/HDMI' },
      { label: '通讯接口', value: '2x千兆以太网 2xRS485 1xWiFi' },
      { label: '系统', value: 'Linux5.10/Ubuntu20.04' },
    ],
    highlights: ['4TOPS 澎湃端侧算力', '双千兆网口，工业网络冗余设计', '8K 超高清解码与多屏异显', '丰富 RS485 / WiFi 通讯接口'],
    featured: true,
    order: 10,
  }),
  P({
    slug: 't153-sbc',
    name: 'T153工控板',
    category: 'danban',
    brand: 'allwinner',
    platform: 'Allwinner T153 平台',
    badge: '2026 新品 · 多网多CAN',
    image: '/images/products/p_t153_sbc.png',
    summary:
      '基于全志 T153 四核处理器，板载双千兆以太网、CAN 与双路 RS485，支持 LVDS / MIPI DSI / RGB 显示，适合工业网关与电力新能源设备。',
    specs: [
      { label: 'CPU', value: 'T153，4核处理器，最高主频1.6GHz' },
      { label: '显示接口', value: '支持LVDS、MIPI DSI、RGB' },
      { label: '网络接口', value: '2x千兆以太网 1路WiFi模块' },
      { label: '串行接口', value: '1路CAN 2路RS485' },
      { label: '操作系统', value: 'Linux5.10' },
    ],
    highlights: ['双千兆网口 + WiFi 模块', 'CAN / RS485 工业总线', '三显示接口灵活适配', '工业性价比首选'],
    featured: true,
    order: 11,
  }),
  P({
    slug: 'rk3588j-sbc',
    name: 'RK3588J工控板',
    category: 'danban',
    brand: 'rockchip',
    platform: 'Rockchip RK3588 平台',
    badge: '2026 旗舰新品 · 8K解码',
    image: '/images/products/p_rk3588j_sbc.png',
    summary:
      '搭载瑞芯微 RK3588 旗舰处理器，6TOPS NPU，支持 HDMI / LVDS / eDP / MIPI DSI / DP 五类显示与 5G 扩展，适用于边缘计算主机与高端工控。',
    specs: [
      { label: '处理器', value: 'Rockchip RK3588 6Tops NPU' },
      { label: '显示接口', value: '支持HDMI、LVDS、EDP、MIPI DSI、DP' },
      { label: '网络接口', value: '2x千兆以太网 1xWiFi 1x5G' },
      { label: '串行接口', value: '2XCAN 2xRS485 2xRS232' },
      { label: '操作系统', value: 'Linux/Ubuntu20.04' },
    ],
    highlights: ['6.0 TOPS 边缘 AI 算力', '五类显示接口，四屏异显', '双网 + WiFi + 5G 全连接', '工业级宽温运行'],
    featured: true,
    order: 12,
  }),
  P({
    slug: 'rk3568j-sbc',
    name: 'RK3568J工控板',
    category: 'danban',
    brand: 'rockchip',
    platform: 'Rockchip RK3568 平台',
    badge: '工控主流 · 国产化',
    image: '/images/products/p_rk3568j_sbc.png',
    summary:
      '基于瑞芯微 RK3568 四核处理器，1Tops NPU，双千兆网口、多路 CAN / RS485 / RS232，国产化工控主流之选。',
    specs: [
      { label: '处理器', value: 'Rockchip RK3568 1Tops NPU' },
      { label: '显示接口', value: '支持HDMI、LVDS、EDP' },
      { label: '网络接口', value: '2x千兆以太网 1xWiFi 1x5G' },
      { label: '串行接口', value: '2xCAN 2xRS485 2xRS232' },
      { label: '操作系统', value: 'Ubuntu20.04/Android 12' },
    ],
    highlights: ['国产化工控主流平台', '2 路 CAN + 2 路 RS485 + 2 路 RS232', '双千兆网口，支持 5G 扩展', 'Ubuntu / Android 双系统'],
    featured: true,
    order: 13,
  }),
  P({
    slug: 'g2l-sbc',
    name: 'G2L工控板',
    category: 'danban',
    brand: 'renesas',
    platform: 'Renesas RZ/G2L 平台',
    badge: '瑞萨品质 · 异构双核',
    image: '/images/products/p_g2l_sbc.png',
    summary:
      '基于瑞萨 RZ/G2L 异构双核处理器，支持 MIPI DSI 与 RGB 显示，板载双网口、WiFi、4G 与 CAN / RS485，为工业网关、电力与新能源场景打造。',
    specs: [
      { label: '处理器', value: 'Renesas RZ/G2L (2核 1.2GHz)' },
      { label: '显示接口', value: 'MIPI DSI和RGB' },
      { label: '网络接口', value: '2x千兆以太网 1xWiFi 1x4G' },
      { label: '串行接口', value: '1XCAN 2xRS485 1xRS232' },
      { label: '操作系统', value: 'Linux5.10' },
    ],
    highlights: ['Cortex-A55 + M33 异构双核', '双千兆网口 + WiFi + 4G', '符合 -40℃~+85℃ 宽温标准', '10-15 年长周期供货'],
    featured: true,
    order: 14,
  }),
  P({
    slug: 'am6254-sbc',
    name: 'AM6254工控板',
    category: 'danban',
    brand: 'ti',
    platform: 'TI AM62xx 平台',
    badge: '低功耗 · 安全',
    image: '/images/products/p_am6254_sbc.png',
    summary:
      '采用 TI AM62X Cortex-A53 处理器，3 路 CAN、双路 RS485、双网口与 9~24V 宽压输入，低功耗且安全，适合工业控制与电力终端。',
    specs: [
      { label: 'CPU', value: 'TI AM62X Cortex A53 1.4GHZ' },
      { label: '显示接口', value: '支持HDMI、LVDS' },
      { label: '网络接口', value: '2x千兆以太网 1xWiFi 1x4G' },
      { label: '串行接口', value: '3xCAN 2xRS485 2xRS232' },
      { label: '供电输入', value: '9~24V宽压输入' },
    ],
    highlights: ['3 路 CAN 工业总线', '9~24V 宽压直流输入', '低功耗安全设计', 'TI 原厂生态支持'],
    featured: true,
    order: 15,
  }),
  P({
    slug: 'am335x-medical',
    name: 'AM335X医疗主板',
    category: 'danban',
    brand: 'ti',
    platform: 'TI AM335x 平台',
    badge: '超长供货 · 稳定量产',
    image: '/images/products/p_am335x_medical.jpg',
    summary: '面向医疗设备的 AM3354 工业主板，支持 LVDS / VGA / RGB 显示与多路 UART / USB，超长供货周期，稳定量产。',
    specs: [
      { label: '处理器', value: 'TI AM3354 Cortex A8' },
      { label: '网络接口', value: '百兆以太网' },
      { label: '显示接口', value: 'LVDS VGA RGB' },
      { label: '其余接口', value: '多路UART 多路USB' },
      { label: '操作系统', value: 'Linux 3.12.0' },
    ],
    highlights: ['医疗设备专用主板', 'LVDS / VGA / RGB 三显示', '超长供货，稳定量产', '低功耗无风扇设计'],
    order: 16,
  }),
  P({
    slug: 'rk3188-sbc',
    name: 'RK3188显示主板',
    category: 'danban',
    brand: 'rockchip',
    platform: 'Rockchip RK3188 平台',
    badge: '经典处理器 · 国产化',
    image: '/images/products/p_rk3188_sbc.png',
    summary: '经典瑞芯微 RK3188 显示主板，支持 HDMI / RGB / LVDS 显示与 WiFi，成本友好，适合广告机、商显与工业显示终端。',
    specs: [
      { label: '处理器', value: 'Rockchip RK3188' },
      { label: '网络接口', value: '百兆以太网 1xWiFi' },
      { label: '显示接口', value: 'HDMI RGB LVDS' },
      { label: '其余接口', value: '2xRS232 2xUSB2.0' },
      { label: '操作系统', value: 'Android 4.4.2' },
    ],
    highlights: ['经典平台，成本友好', 'HDMI / RGB / LVDS 多显示', 'Android 系统成熟稳定', '适合商显与广告终端'],
    order: 17,
  }),

  // ============ 工业网关 / 工控机 ============
  P({
    slug: 'rk3568-box',
    name: 'RK3568工控机',
    category: 'wangguan',
    brand: 'rockchip',
    platform: 'Rockchip RK3568 平台',
    badge: '工控主流 · 国产化',
    image: '/images/products/p_rk3568_box.png',
    summary: '基于 RK3568 的工业级工控机，1Tops NPU，双千兆网口、WiFi、5G 与 2 路 CAN，工业级加固设计，7×24 小时稳定运行。',
    specs: [
      { label: '处理器', value: 'Rockchip RK3568 1Tops NPU' },
      { label: '显示接口', value: '支持HDMI' },
      { label: '网络接口', value: '2x千兆以太网 1xWiFi 1x5G' },
      { label: '串行接口', value: '2xCAN 2xRS485 2xRS232' },
      { label: '操作系统', value: 'Ubuntu20.04/Android 12' },
    ],
    highlights: ['工业级加固机身，7×24 小时稳定运行', '2 路 CAN + 多路串口', '双网口 + WiFi + 5G', '国产化主流平台'],
    order: 18,
  }),
  P({
    slug: 'rk3588j-box',
    name: 'RK3588J工控机',
    category: 'wangguan',
    brand: 'rockchip',
    platform: 'Rockchip RK3588 平台',
    badge: '2026 旗舰新品 · 8K解码',
    image: '/images/products/p_rk3588j_box.png',
    summary: '搭载 RK3588 旗舰处理器与 6Tops NPU 的工业工控机，支持 HDMI / DP 双显示输出与 5G 通信，满足边缘计算服务器级性能需求。',
    specs: [
      { label: '处理器', value: 'Rockchip RK3588 6Tops NPU' },
      { label: '显示接口', value: '支持HDMI、DP' },
      { label: '网络接口', value: '2x千兆以太网 1xWiFi 1x5G' },
      { label: '串行接口', value: '2XCAN 2xRS485 2xRS232' },
      { label: '操作系统', value: 'Linux/Ubuntu20.04' },
    ],
    highlights: ['6.0 TOPS 边缘 AI 算力', '8K 解码与 HDMI / DP 输出', '工业级加固散热设计', '多路工业总线接口'],
    order: 19,
  }),
  P({
    slug: 'vehicle-ai',
    name: '车载AI视觉主机',
    category: 'wangguan',
    brand: 'rockchip',
    platform: 'Rockchip RK3568 平台',
    badge: '车载AI视觉主机 · 国产化',
    image: '/images/products/p_vehicle_ai.png',
    summary: '面向车载与移动场景的 AI 视觉主机，支持 4 路 CVBS / AHD 摄像头输入（4 路 1080P AHD），1Tops NPU，双 CAN 与 5G 通信。',
    specs: [
      { label: '处理器', value: 'Rockchip RK3568 1Tops NPU' },
      { label: '摄像头接口', value: '4 路 CVBS/AHD 输入，可支持4路1080P AHD' },
      { label: '网络接口', value: '1x千兆以太网 1xWiFi 1x5G' },
      { label: '串行接口', value: '2XCAN 1xRS485 1xRS232' },
      { label: '操作系统', value: 'Ubuntu20.04/Android 12' },
    ],
    highlights: ['4 路 1080P AHD 视频接入', '1Tops NPU 端侧视觉分析', '车载宽压供电，抗震设计', 'WiFi / 5G 全时联网'],
    order: 20,
  }),
  P({
    slug: 'g2l-gw',
    name: 'G2L工业网关',
    category: 'wangguan',
    brand: 'renesas',
    platform: 'Renesas RZ/G2L 平台',
    badge: '瑞萨品质 · 异构双核',
    image: '/images/products/p_g2l_gw.png',
    summary: '基于瑞萨 RZ/G2L 的工业网关，板载 HDMI / LVDS 显示、双网口、WiFi、4G 与 CAN / RS485，适合工业物联与边缘协议转换。',
    specs: [
      { label: '处理器', value: 'Renesas RZ/G2L (2核 1.2GHz)' },
      { label: '显示接口', value: 'HDMI LVDS' },
      { label: '网络接口', value: '2x千兆以太网 1xWiFi 1x4G' },
      { label: '串行接口', value: '1XCAN 2xRS485 1xRS232' },
      { label: '操作系统', value: 'Linux5.10' },
    ],
    highlights: ['异构双核，实时控制与通信兼顾', '双网口 + WiFi + 4G', 'HDMI / LVDS 本地显示', '工业宽温，长周期供货'],
    order: 21,
  }),
  P({
    slug: 'imx6-gw',
    name: 'IMX6工业网关',
    category: 'wangguan',
    brand: 'nxp',
    platform: 'NXP IMX6 平台',
    badge: '恩智浦经典 · 多媒体工控',
    image: '/images/products/p_imx6_gw.jpg',
    summary: '采用 i.MX6 Cortex-A9 处理器，支持 RGB 显示、千兆网、WiFi、4G 与 3 路 USB，适合数据采集网关与多媒体终端。',
    specs: [
      { label: 'CPU', value: 'I.MX6 Cortex A9 1GHZ' },
      { label: '显示接口', value: 'RGB' },
      { label: '网络接口', value: '1x千兆以太网 1xWiFi 1x4G' },
      { label: '其他接口', value: '3xUSB2.0 多路串口' },
      { label: '操作系统', value: 'Android 4.4.2' },
    ],
    highlights: ['经典 i.MX6 平台，稳定可靠', '千兆网 + WiFi + 4G', '3 路 USB 扩展能力强', '超长供货周期'],
    order: 22,
  }),
  P({
    slug: 'am335x-gw',
    name: 'AM335X工业网关',
    category: 'wangguan',
    brand: 'ti',
    platform: 'TI AM335x 平台',
    badge: '经典工控 · 超长供货周期',
    image: '/images/products/p_am335x_gw.jpg',
    summary: '基于 TI AM3354 的经典工业网关，双以太网、WiFi、4G、2 路 CAN 与多路串口，低成本、高可靠，适合电力与工业现场。',
    specs: [
      { label: '处理器', value: 'TI AM3354 Cortex A8' },
      { label: '网络接口', value: '2x以太网 1xWiFi 1x4G' },
      { label: '串行接口', value: '2xCAN 1xRS485 1xRS232' },
      { label: '其余接口', value: '2xUSB2.0' },
      { label: '操作系统', value: 'Linux 3.12.0' },
    ],
    highlights: ['经典工控平台，超长供货周期', '双以太网 + WiFi + 4G', '2 路 CAN 总线', '低功耗、高性价比'],
    order: 23,
  }),

  // ============ 配件 ============
  P({
    slug: 'lcd7',
    name: '7寸液晶屏模块',
    category: 'peijian',
    brand: 'other',
    platform: '7寸液晶屏模组',
    badge: '7寸 · MIPI',
    image: '/images/products/p_lcd7.png',
    summary: '7 英寸 1024×600 液晶屏模组，支持 MIPI 或 RGB 接口，集成背光偏压与 I2C 触摸屏，与志芯科技核心板 / 工控板即插即用。',
    specs: [
      { label: '屏幕尺寸', value: '7inch' },
      { label: '屏幕接口', value: 'MIPI or RGB' },
      { label: '分辨率', value: '1024×600' },
      { label: '背光偏压', value: '集成' },
      { label: '触摸屏', value: 'I2C' },
    ],
    highlights: ['1024×600 高清显示', 'MIPI / RGB 双接口可选', '集成背光偏压电路', '标配 I2C 电容触摸'],
    order: 24,
  }),
];

export const PRODUCT_SLUG_SET = new Set(PRODUCTS.map((p) => p.slug));
export const FEATURED_PRODUCTS = PRODUCTS.filter((p) => p.featured).sort((a, b) => a.order - b.order);
export const getProduct = (slug: string) => PRODUCTS.find((p) => p.slug === slug);

export const BRAND_FILTERS: { key: BrandKey | 'all' | 'hot'; label: string; en: string }[] = [
  { key: 'hot', label: '热门推荐', en: '' },
  { key: 'allwinner', label: '全志', en: 'Allwinner' },
  { key: 'rockchip', label: '瑞芯微', en: 'Rockchip' },
  { key: 'renesas', label: '瑞萨', en: 'Renesas' },
  { key: 'ti', label: '德州仪器', en: 'TI' },
];
