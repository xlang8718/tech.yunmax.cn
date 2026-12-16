// 自有内容：云极致四大核心服务

export interface Service {
  slug: string;
  name: string;
  en: string;
  tagline: string;
  badge: string;
  badgeDesc: string;
  summary: string;
  intro: string;
  icon: 'code' | 'consult' | 'network' | 'server';
  features: { title: string; desc: string }[];
  process: { no: string; title: string; desc: string }[];
  scenarios: string[];
  serviceMode: string;
  featured?: boolean;
  category: 'software' | 'consulting' | 'integration' | 'operations';
}

export const SERVICE_CATEGORIES = {
  all: { label: '全部服务' },
  software: { label: '软件开发' },
  consulting: { label: '技术咨询' },
  integration: { label: '工程集成' },
  operations: { label: 'IT 运维' },
} as const;

export const SERVICES: Service[] = [
  {
    slug: 'software-development',
    name: '软件开发',
    en: 'SOFTWARE DEVELOPMENT',
    tagline: '按需定制，从需求到交付',
    badge: '全流程',
    badgeDesc: '需求到交付',
    summary: '应用软件定制开发，从需求到交付全流程保障，满足企业个性化业务场景。',
    intro:
      '从需求梳理到交付上线，按需定制贴合业务的软件系统，把想法真正落地成可用的产品。',
    icon: 'code',
    featured: true,
    category: 'software',
    features: [
      { title: '需求梳理', desc: '深入业务场景，明确目标、范围与优先级，输出可落地的需求清单。' },
      { title: '方案设计', desc: '根据需求设计技术架构与数据结构，兼顾当前可用与后续扩展。' },
      { title: '开发实现', desc: '分阶段迭代开发，阶段演示、及时反馈，让进度看得见。' },
      { title: '测试验收', desc: '功能测试与问题修复，交付前完成验收，确保系统可用稳定。' },
      { title: '上线部署', desc: '部署上线、环境配置与操作说明，交付后保留一段时间答疑支持。' },
    ],
    process: [
      { no: '01', title: '需求沟通', desc: '说明业务场景、目标与期望，明确项目范围。' },
      { no: '02', title: '方案报价', desc: '评估工作量与技术路线，给出方案与报价。' },
      { no: '03', title: '迭代开发', desc: '分阶段开发演示，按反馈调整，稳步推进。' },
      { no: '04', title: '验收上线', desc: '测试验收、部署上线，交付源码与文档。' },
    ],
    scenarios: ['企业管理系统', '业务流程工具', '内部协作平台', '个性化业务软件'],
    serviceMode:
      '先沟通需求判断可行性，再评估工作量与报价，确认后按阶段开发交付；过程同步进度，验收通过后收尾，交付后保留一段时间答疑。',
  },
  {
    slug: 'technical-consulting',
    name: '技术服务与咨询',
    en: 'TECHNICAL CONSULTING',
    tagline: '技术赋能，全程陪伴',
    badge: '6 类',
    badgeDesc: '技术服务方向',
    summary: '技术开发、咨询、交流、转让与推广，提供信息技术咨询及网络技术服务。',
    intro:
      '技术开发、咨询、交流、转让与推广，用经验帮企业少走弯路，把技术决策做得更稳。',
    icon: 'consult',
    featured: true,
    category: 'consulting',
    features: [
      { title: '技术咨询', desc: '针对技术选型、架构设计、性能瓶颈等问题提供可落地的建议。' },
      { title: '方案评估', desc: '评估现有系统与技术路线，指出风险点，给出优化方向。' },
      { title: '技术交流', desc: '与团队开展技术交流与培训，分享关键思路与最佳实践。' },
      { title: '技术转让', desc: '技术成果转让与交接，配套文档，确保接手方能持续维护。' },
      { title: '技术推广', desc: '协助新技术的引入与落地推广，让技术真正产生价值。' },
    ],
    process: [
      { no: '01', title: '问题诊断', desc: '描述现状、痛点与目标，明确要解决的问题。' },
      { no: '02', title: '方案建议', desc: '分析评估后给出建议方案与实施路径。' },
      { no: '03', title: '落地支持', desc: '按需提供实施、辅导与交接支持。' },
    ],
    scenarios: ['技术选型困惑', '系统架构评审', '性能问题诊断', '技术团队赋能'],
    serviceMode:
      '远程方式为主，先沟通现状与问题，评估后给出建议；需要落地实施时按需报价，过程透明、结果可追溯。',
  },
  {
    slug: 'network-integration',
    name: '网络工程与集成',
    en: 'NETWORK & INTEGRATION',
    tagline: '稳定架构，可靠集成',
    badge: '端到端',
    badgeDesc: '工程与集成',
    summary: '承包计算机网络工程，计算机软硬件及网络系统成果转让与系统集成。',
    intro:
      '承包计算机网络工程，提供软硬件部署与系统集成，把网络和系统整合成稳定可靠的整体。',
    icon: 'network',
    featured: true,
    category: 'integration',
    features: [
      { title: '网络工程', desc: '计算机网络工程承包与实施，覆盖布线、设备配置与调试。' },
      { title: '软硬件部署', desc: '计算机软硬件安装配置，保障环境与业务匹配。' },
      { title: '系统集成', desc: '把分散的系统与设备整合成协同工作的整体，打通数据与流程。' },
      { title: '成果转让', desc: '网络系统成果转让与交接，配套文档，便于后续维护。' },
      { title: '调试优化', desc: '上线后的调试、排障与性能优化，让系统稳定跑起来。' },
    ],
    process: [
      { no: '01', title: '现场勘察', desc: '了解网络环境、设备现状与集成需求。' },
      { no: '02', title: '方案设计', desc: '设计网络与系统集成方案，明确实施步骤。' },
      { no: '03', title: '工程实施', desc: '按方案施工、配置、调试，逐步推进。' },
      { no: '04', title: '验收交接', desc: '测试验收、文档交接，交付可维护的系统。' },
    ],
    scenarios: ['企业网络建设', '机房与设备集成', '网络改造升级', '多系统整合'],
    serviceMode:
      '先了解现场环境与需求，评估后给出方案与报价，确认后按步骤实施；过程同步进度，验收通过后交付文档并保留答疑支持。',
  },
  {
    slug: 'operations',
    name: '运维技术服务',
    en: 'IT OPERATIONS',
    tagline: '让环境稳定跑起来，有人管',
    badge: '5 大',
    badgeDesc: '运维能力模块',
    summary: '云环境部署、Linux 运维、数据库管理、应用上线与轻量开发，远程交付，按需评估报价。',
    intro:
      '多年实战经验，面向小企业与个人团队，把环境搭好、问题排掉，交付一个能跑、有人管的环境。',
    icon: 'server',
    featured: true,
    category: 'operations',
    features: [
      { title: '云环境部署', desc: '阿里云 / 腾讯云 / 云服务器初始化、环境搭建、域名与 SSL 证书配置。' },
      { title: 'Linux 运维', desc: '系统安装配置、环境部署、权限与安全加固、故障排查、性能优化。' },
      { title: '数据库管理', desc: 'MySQL / Redis 等安装、备份、主从、迁移与日常维护。' },
      { title: '应用部署', desc: '项目上线、调试、反向代理、监控、日志与备份方案。' },
      { title: '轻量开发', desc: 'Shell / Python 脚本、小工具、自动化任务、功能小定制。' },
    ],
    process: [
      { no: '01', title: '描述场景', desc: '私信说明系统、环境、当前问题或想做的事。' },
      { no: '02', title: '评估报价', desc: '评估工作量并给出报价，确认后开工。' },
      { no: '03', title: '远程交付', desc: '远程完成交付，验收无误后收尾。' },
    ],
    scenarios: ['小企业与个人团队', '云服务器与站点运维', '数据库维护', '应用上线与排障'],
    serviceMode:
      '远程交付，按需报价；先沟通判断可行性，不浪费彼此时间；过程同步进度、部署透明，交付后保留一段时间答疑。不承接违法违规、翻墙、破解、薅羊毛类需求。',
  },
] as const;

export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug);
