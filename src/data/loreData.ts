/**
 * 壹〇七基因工程及生技术有限公司 — 核心世界观与业务架构数据
 * 遵循高对比暗黑极简编辑排版原则：精炼说明文案，保留核心设定与留白呼吸感。
 */

export interface PillarItem {
  code: string;
  zh: string;
  en: string;
  tagline: string;
  description: string;
  metrics: { label: string; value: string }[];
}

export interface CoreValueItem {
  index: string;
  title: string;
  en: string;
  summary: string;
}

export interface GenePhase {
  id: string;
  step: string;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  bullets: string[];
  telemetry: { label: string; value: string }[];
  mode: 'overview' | 'decompose' | 'recombine';
}

export interface ContainmentTier {
  id: string;
  level: string;
  name: string;
  enName: string;
  classification: 'PUBLIC' | 'CONTROLLED' | 'RESTRICTED';
  summary: string;
  protocols: string[];
  metrics: {
    pressure: string;
    temperature: string;
    integrity: string;
    quarantine: string;
  };
}

export interface FacilityZone {
  id: string;
  code: string;
  name: string;
  en: string;
  isolation: string;
  description: string;
  hardware: string[];
  status: string;
}

export const NAV_SECTIONS = [
  { id: 'hero', code: '00', label: '总览', en: 'OVERVIEW' },
  { id: 'manifesto', code: '01', label: '宗旨', en: 'MANIFESTO' },
  { id: 'architecture', code: '02', label: '体系', en: 'ARCHITECTURE' },
  { id: 'gene-engineering', code: '03', label: '基因工程', en: 'GENETICS' },
  { id: 'containment', code: '04', label: '生物收容', en: 'CONTAINMENT' },
  { id: 'biomedical', code: '05', label: '生物医疗', en: 'BIOMEDICAL' },
  { id: 'facility', code: '06', label: '科研实力', en: 'FACILITY' },
  { id: 'governance', code: '07', label: '安全与愿景', en: 'GOVERNANCE' },
] as const;

export const MOTTO_PILLARS: PillarItem[] = [
  {
    code: '01',
    zh: '专研',
    en: 'DEEP RESEARCH',
    tagline: '深耕不辍',
    description: '摒弃浮躁与同质化研发，长期深挖基因与生命底层逻辑。',
    metrics: [
      { label: '研发导向', value: '底层攻坚' },
      { label: '边界约束', value: '零粗放扩张' },
    ],
  },
  {
    code: '02',
    zh: '专精',
    en: 'EXTREME PRECISION',
    tagline: '极致标准',
    description: '从实验校验到安全运维全流程闭环管控，死守精度与合规底线。',
    metrics: [
      { label: '管控机制', value: '全周期留痕' },
      { label: '质量底线', value: '多层独立校验' },
    ],
  },
  {
    code: '03',
    zh: '力求突破',
    en: 'RELENTLESS BREAKTHROUGH',
    tagline: '原创攻坚',
    description: '直面行业卡脖子难题，持续探索更高精度、更深维度的未知生命域。',
    metrics: [
      { label: '创新路径', value: '自主原创迭代' },
      { label: '探索目标', value: '前沿生命边界' },
    ],
  },
];

export const CORE_VALUES: CoreValueItem[] = [
  {
    index: 'V-01',
    title: '严谨笃行，科创为本',
    en: 'RIGOR & INNOVATION',
    summary: '生命科学无小事，以硬核数据与精密实验立身。',
  },
  {
    index: 'V-02',
    title: '深耕细分，极致专业',
    en: 'VERTICAL MASTERY',
    summary: '拒绝泛多元化，在细分高精尖赛道构筑技术壁垒。',
  },
  {
    index: 'V-03',
    title: '协同共生，聚力攻坚',
    en: 'SYNERGISTIC ENGINE',
    summary: '双板块深度联动、资源互通，形成高效攻坚生态。',
  },
  {
    index: 'V-04',
    title: '安全可控，行稳致远',
    en: 'CONTROLLED BIOSAFETY',
    summary: '将技术、流程与成果安全置于首位，全程合规可控。',
  },
];

export const GENE_ENGINEERING_PHASES: GenePhase[] = [
  {
    id: 'gene-overview',
    step: 'PHASE 01',
    code: 'SECTOR-I // BASE R&D',
    title: '基因改良工程',
    subtitle: 'GENETIC MODIFICATION CORE',
    description:
      '全公司技术创新的底层支撑。依托高精度测序与大数据建模，开展合规基因结构优化，并为重点专项提供底层赋能。',
    bullets: [
      '聚焦高精度、深层次基因底层逻辑研究',
      '构建“分解—解析—重构—验证”完整公开闭环',
    ],
    telemetry: [
      { label: 'PLATFORM', value: 'SEQ MATRIX v4' },
      { label: 'COMPLIANCE', value: 'L1 VERIFIED' },
      { label: 'SYNERGY', value: 'CORE FEED' },
    ],
    mode: 'overview',
  },
  {
    id: 'gene-decompose',
    step: 'PHASE 02',
    code: 'UNIT-I.A // DECOMPOSITION',
    title: '基因分解工程',
    subtitle: 'SEQUENCE DECOMPOSITION',
    description:
      '基因改良前置基石。对合规样本进行精细序列拆解与功能片段分类，沉淀标准化基因数据库与结构模型。',
    bullets: [
      '高精度拆解基因序列、遗传特性与表达规律',
      '为基因重组与专项研发输出完整可靠底层素材',
    ],
    telemetry: [
      { label: 'RESOLUTION', value: '0.001 bp' },
      { label: 'PIPELINE', value: 'PARSE -> INDEX' },
      { label: 'OUTPUT', value: 'LOCI DATABASE' },
    ],
    mode: 'decompose',
  },
  {
    id: 'gene-recombine',
    step: 'PHASE 03',
    code: 'UNIT-I.B // RECOMBINATION',
    title: '基因重组工程',
    subtitle: 'TARGETED RECOMBINATION',
    description:
      '基因改良核心落地环节。在受控框架内完成片段筛选、序列重构与性状优化，同步支撑内部专项定制适配。',
    bullets: [
      '经多层论证、分级测试与全程动态监测确保安全稳定',
      '精准优化基因表达特性，赋能高价值生物场景落地',
    ],
    telemetry: [
      { label: 'VALIDATION', value: 'MULTI-TIER PASS' },
      { label: 'STABILITY', value: '99.984%' },
      { label: 'MODE', value: 'CLOSED LOCKED' },
    ],
    mode: 'recombine',
  },
];

export const CONTAINMENT_TIERS: ContainmentTier[] = [
  {
    id: 'tier-l1',
    level: 'TIER-01',
    name: '常规生物样本收容',
    enName: 'STANDARD SPECIMEN',
    classification: 'PUBLIC',
    summary: '面向公开民用与常规研究样本，执行恒温密闭存储与常态化活性校验。',
    protocols: ['准入条码留痕', '微负压独立仓', '24h 自动巡检'],
    metrics: {
      pressure: '-18.5 Pa',
      temperature: '4.00 °C ±0.05',
      integrity: '99.992%',
      quarantine: 'ISO-CLASS 5',
    },
  },
  {
    id: 'tier-l2',
    level: 'TIER-02',
    name: '特殊实验载体分级管控',
    enName: 'SPECIALIZED CARRIER',
    classification: 'CONTROLLED',
    summary: '针对高活性载体与重组产物，启用分类分区隔离与毫秒级稳态遥测。',
    protocols: ['双人分级核验', '代谢稳态遥测', '毫秒级闭环预警'],
    metrics: {
      pressure: '-45.2 Pa',
      temperature: '-80.0 °C / 21.0 °C',
      integrity: '99.9994%',
      quarantine: 'BSL-3+ ENHANCED',
    },
  },
  {
    id: 'tier-l3',
    level: 'TIER-03',
    name: '专项科研定制化收容',
    enName: 'SECTOR-X CUSTOMIZED',
    classification: 'RESTRICTED',
    summary: '适配重点专项科研与生化疗治需求，实行物理独立分区与全封闭运维。',
    protocols: ['零交叉独立分区', '定向环境矩阵', '多级应急阻断'],
    metrics: {
      pressure: '-72.0 Pa [LOCKED]',
      temperature: 'ADAPTIVE MATRIX',
      integrity: '99.9999%',
      quarantine: 'SECTOR-X // RESTRICTED',
    },
  },
];

export const PHARMA_PIPELINE = [
  { step: '01', name: '配方设计', en: 'FORMULATION' },
  { step: '02', name: '原料筛选', en: 'RAW SCREENING' },
  { step: '03', name: '基因适配', en: 'GENE MATCHING' },
  { step: '04', name: '实验调试', en: 'LAB TUNING' },
  { step: '05', name: '安全测试', en: 'SAFETY AUDIT' },
  { step: '06', name: '稳定校验', en: 'STABILITY CHECK' },
  { step: '07', name: '场景优化', en: 'DEPLOYMENT' },
];

export const INSTRUMENT_CATEGORIES = [
  {
    code: 'INS-01',
    name: '基因检测器械',
    spec: '高灵敏微流控捕获，毫秒级序列初筛',
  },
  {
    code: 'INS-02',
    name: '基因测序配套设备',
    spec: '原生适配自研分解算法，极低样本损耗',
  },
  {
    code: 'INS-03',
    name: '生物样本监测器械',
    spec: '非侵入式遥测，实时回传活性稳态',
  },
  {
    code: 'INS-04',
    name: '生物安全运维设备',
    spec: '精密压差与微粒阻断，护航收容闭环',
  },
  {
    code: 'INS-05',
    name: '生物诊疗辅助器械',
    spec: '精准剂量递送，赋能高端与专项疗治',
  },
];

export const FACILITY_ZONES: FacilityZone[] = [
  {
    id: 'zone-01',
    code: 'ZONE-01',
    name: '基因实验专区',
    en: 'GENETIC LABORATORY',
    isolation: 'CLEANROOM A · 独立气路',
    description: '承载基因分解与重组核心实验，实现自动化高通量精准建模。',
    hardware: ['高精度自动基因测序阵列', '基因拆解与解析计算集群', '千级正压无菌操作台'],
    status: 'OPERATIONAL',
  },
  {
    id: 'zone-02',
    code: 'ZONE-02',
    name: '生物实操专区',
    en: 'BIO-OPERATIONS DECK',
    isolation: 'ISOLATION B · 闭环互锁',
    description: '完成载体适配与场景化验证，打通底层基因与实操落地壁垒。',
    hardware: ['全自动细胞载体培养系统', '多维生物活性动态监测台', '闭环无菌样本转运通道'],
    status: 'OPERATIONAL',
  },
  {
    id: 'zone-03',
    code: 'ZONE-03',
    name: '药品研发专区',
    en: 'BIO-PHARMA LAB',
    isolation: 'GMP-GRADE · 全程留痕',
    description: '专注高端生物制剂与科研试剂的配方调试与安全稳定性校验。',
    hardware: ['微流控高精度配方调试仪', '生物制剂稳定性加速舱', '高通量安全毒理校验系统'],
    status: 'OPERATIONAL',
  },
  {
    id: 'zone-04',
    code: 'ZONE-04',
    name: '器械测试专区',
    en: 'INSTRUMENTATION BAY',
    isolation: 'EMC-SHIELDED · 精密标定',
    description: '开展自研器械极端工况测试与光学标定，确保软硬件无缝咬合。',
    hardware: ['光学微纳精度标定干涉台', '器械全周期耐久测试舱', '软硬件协同仿真平台'],
    status: 'OPERATIONAL',
  },
  {
    id: 'zone-05',
    code: 'ZONE-05',
    name: '生物收容专区',
    en: 'CONTAINMENT SECTOR',
    isolation: 'TIER-3 SEALED · 专项管控',
    description: '全标准化密闭层级收容场地，分区独立运作，守护科研安全底线。',
    hardware: ['智能层级化收容运维系统', '独立负压气密隔离舱阵列', '实时微粒监测与应急阻断网'],
    status: 'LOCKED',
  },
];

export const TALENT_TIERS = [
  {
    num: '01',
    role: '核心专家领衔',
    en: 'PRINCIPAL SCIENTISTS',
    desc: '把控生命科学底层理论与关键卡脖子技术路线。',
  },
  {
    num: '02',
    role: '骨干技术攻坚',
    en: 'LEAD ENGINEERS',
    desc: '主导基因重组、药品调试、器械定制与收容落地。',
  },
  {
    num: '03',
    role: '新锐科研储备',
    en: 'NEXT-GEN FELLOWS',
    desc: '高学历年轻化梯队，持续输出前沿原创突破力。',
  },
];

export const GOVERNANCE_SYSTEMS = [
  {
    code: 'SYS-01',
    title: '项目专项负责制',
    en: 'DEDICATED OWNERSHIP',
    desc: '权责清晰，全周期压实各科研单元主体责任。',
  },
  {
    code: 'SYS-02',
    title: '技术分级审核制',
    en: 'TIERED AUDIT',
    desc: '多层论证与分级准入，杜绝越级与粗放操作。',
  },
  {
    code: 'SYS-03',
    title: '数据全程留痕制',
    en: 'FULL TRACEABILITY',
    desc: '序列数据与实验参数实时归档，全链路可溯。',
  },
  {
    code: 'SYS-04',
    title: '成果多层校验制',
    en: 'MULTI-STAGE CHECK',
    desc: '经反复安全测试与场景适配验证后方可输出。',
  },
];

export const SAFETY_LOOP = [
  { step: '01', title: '风险预判', en: 'ASSESSMENT', desc: '立项前置风险边界评估' },
  { step: '02', title: '实时监测', en: 'TELEMETRY', desc: '样本、设备与环境全时感知' },
  { step: '03', title: '异常预警', en: 'ALERTING', desc: '阈值偏离自动分级告警' },
  { step: '04', title: '应急处置', en: 'RESPONSE', desc: '闭环隔离阻断与定期复盘' },
];
