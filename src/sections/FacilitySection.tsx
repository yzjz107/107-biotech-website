import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Building2, Users, Award, Cpu, ShieldCheck } from 'lucide-react';
import { FACILITY_ZONES, TALENT_TIERS } from '../data/loreData';

gsap.registerPlugin(ScrollTrigger);

export const FacilitySection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeZoneIdx, setActiveZoneIdx] = useState(0);

  const currentZone = FACILITY_ZONES[activeZoneIdx];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.fac-reveal', {
        y: 34,
        opacity: 0,
        duration: 0.78,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="facility"
      ref={sectionRef}
      className="relative border-t border-white/10 bg-[#050507]/32 px-4 py-16 sm:px-5 sm:py-24 lg:px-12 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* 章节头 */}
        <div className="fac-reveal mb-12 grid gap-6 sm:mb-20 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs tracking-[0.18em] sm:gap-3 sm:tracking-[0.22em]">
              <span className="bg-[#bfff3c] px-2 py-0.5 font-black text-black">
                CH.06
              </span>
              <span className="font-bold text-[#F5F5F7]">
                企业科研实力与团队建设
              </span>
              <span className="text-[#6E6E78]">// FACILITY &amp; TALENT MATRIX</span>
            </div>
            <h2 className="mt-4 font-display text-3xl font-black leading-[1.04] tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl">
              五大分区基地，<span className="text-[#bfff3c]">三级科研梯队</span>
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p className="text-sm leading-relaxed text-[#8E8E98]">
              高精密独立分区实验基地，配合年轻化、高专业度核心科研团队。
            </p>
          </div>
        </div>

        {/* 五大独立功能专区交互蓝图 */}
        <div className="fac-reveal grid gap-6 border border-white/12 bg-black p-4 sm:gap-8 sm:p-10 lg:grid-cols-12">
          {/* 左：交互式实验基地平面结构蓝图 */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
              <span className="flex items-center gap-2 font-bold tracking-[0.18em] text-[#bfff3c]">
                <Building2 className="h-3.5 w-3.5" />
                BASE ARCHITECTURE BLUEPRINT // 点击切换独立实验专区
              </span>
              <span className="text-[#6E6E78]">ISOLATED ZONES: 05</span>
            </div>

            <div className="relative border border-white/10 bg-[#050507] p-4 sm:p-6">
              <div
                className="pointer-events-none absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    'radial-gradient(rgba(255,255,255,0.28) 1px, transparent 1px)',
                  backgroundSize: '20px 20px',
                }}
              />

              <svg
                viewBox="0 0 640 320"
                className="relative z-10 h-auto w-full"
                aria-label="壹〇七五大独立实验专区平面蓝图"
              >
                {/* 中央气密主廊道 */}
                <rect
                  x="24"
                  y="144"
                  width="592"
                  height="32"
                  fill="#09090C"
                  stroke="rgba(255,255,255,0.16)"
                  strokeWidth="1"
                />
                <line
                  x1="36"
                  y1="160"
                  x2="604"
                  y2="160"
                  stroke="rgba(191,255,60,0.45)"
                  strokeWidth="1.2"
                  className="animate-dash-flow"
                />
                {/* 不透明底衬防止动态廊道虚线穿透居中标注文字 */}
                <rect
                  x="196"
                  y="150"
                  width="248"
                  height="20"
                  fill="#09090C"
                  stroke="rgba(255,255,255,0.12)"
                  strokeWidth="0.8"
                />
                <text
                  x="320"
                  y="163"
                  textAnchor="middle"
                  fill="#A1A1AA"
                  fontSize="8.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  MAIN AIRLOCK CORRIDOR // 独立气密隔离主廊
                </text>

                {/* ZONE-01 基因实验专区 */}
                <g
                  onClick={() => setActiveZoneIdx(0)}
                  className="cursor-pointer"
                >
                  <rect
                    x="24"
                    y="20"
                    width="184"
                    height="108"
                    fill={activeZoneIdx === 0 ? 'rgba(191,255,60,0.13)' : '#0B0B0F'}
                    stroke={activeZoneIdx === 0 ? '#bfff3c' : 'rgba(255,255,255,0.2)'}
                    strokeWidth={activeZoneIdx === 0 ? '2' : '1'}
                  />
                  <line
                    x1="116"
                    y1="128"
                    x2="116"
                    y2="144"
                    stroke={activeZoneIdx === 0 ? '#bfff3c' : 'rgba(255,255,255,0.25)'}
                    strokeWidth="2"
                  />
                  <text
                    x="38"
                    y="46"
                    fill={activeZoneIdx === 0 ? '#bfff3c' : '#7E7E88'}
                    fontSize="10"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight="700"
                  >
                    ZONE-01
                  </text>
                  <text x="38" y="72" fill="#F5F5F7" fontSize="15" fontWeight="900">
                    基因实验专区
                  </text>
                  <text
                    x="38"
                    y="94"
                    fill="#8E8E98"
                    fontSize="9"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    CLEANROOM A · SEQ MATRIX
                  </text>
                </g>

                {/* ZONE-02 生物实操专区 */}
                <g
                  onClick={() => setActiveZoneIdx(1)}
                  className="cursor-pointer"
                >
                  <rect
                    x="228"
                    y="20"
                    width="184"
                    height="108"
                    fill={activeZoneIdx === 1 ? 'rgba(191,255,60,0.13)' : '#0B0B0F'}
                    stroke={activeZoneIdx === 1 ? '#bfff3c' : 'rgba(255,255,255,0.2)'}
                    strokeWidth={activeZoneIdx === 1 ? '2' : '1'}
                  />
                  <line
                    x1="320"
                    y1="128"
                    x2="320"
                    y2="144"
                    stroke={activeZoneIdx === 1 ? '#bfff3c' : 'rgba(255,255,255,0.25)'}
                    strokeWidth="2"
                  />
                  <text
                    x="242"
                    y="46"
                    fill={activeZoneIdx === 1 ? '#bfff3c' : '#7E7E88'}
                    fontSize="10"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight="700"
                  >
                    ZONE-02
                  </text>
                  <text x="242" y="72" fill="#F5F5F7" fontSize="15" fontWeight="900">
                    生物实操专区
                  </text>
                  <text
                    x="242"
                    y="94"
                    fill="#8E8E98"
                    fontSize="9"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    ISOLATION B · OPERATIONS
                  </text>
                </g>

                {/* ZONE-03 药品研发专区 */}
                <g
                  onClick={() => setActiveZoneIdx(2)}
                  className="cursor-pointer"
                >
                  <rect
                    x="432"
                    y="20"
                    width="184"
                    height="108"
                    fill={activeZoneIdx === 2 ? 'rgba(191,255,60,0.13)' : '#0B0B0F'}
                    stroke={activeZoneIdx === 2 ? '#bfff3c' : 'rgba(255,255,255,0.2)'}
                    strokeWidth={activeZoneIdx === 2 ? '2' : '1'}
                  />
                  <line
                    x1="524"
                    y1="128"
                    x2="524"
                    y2="144"
                    stroke={activeZoneIdx === 2 ? '#bfff3c' : 'rgba(255,255,255,0.25)'}
                    strokeWidth="2"
                  />
                  <text
                    x="446"
                    y="46"
                    fill={activeZoneIdx === 2 ? '#bfff3c' : '#7E7E88'}
                    fontSize="10"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight="700"
                  >
                    ZONE-03
                  </text>
                  <text x="446" y="72" fill="#F5F5F7" fontSize="15" fontWeight="900">
                    药品研发专区
                  </text>
                  <text
                    x="446"
                    y="94"
                    fill="#8E8E98"
                    fontSize="9"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    GMP-GRADE · BIO-PHARMA
                  </text>
                </g>

                {/* ZONE-04 器械测试专区 */}
                <g
                  onClick={() => setActiveZoneIdx(3)}
                  className="cursor-pointer"
                >
                  <rect
                    x="24"
                    y="192"
                    width="284"
                    height="108"
                    fill={activeZoneIdx === 3 ? 'rgba(191,255,60,0.13)' : '#0B0B0F'}
                    stroke={activeZoneIdx === 3 ? '#bfff3c' : 'rgba(255,255,255,0.2)'}
                    strokeWidth={activeZoneIdx === 3 ? '2' : '1'}
                  />
                  <line
                    x1="166"
                    y1="176"
                    x2="166"
                    y2="192"
                    stroke={activeZoneIdx === 3 ? '#bfff3c' : 'rgba(255,255,255,0.25)'}
                    strokeWidth="2"
                  />
                  <text
                    x="40"
                    y="218"
                    fill={activeZoneIdx === 3 ? '#bfff3c' : '#7E7E88'}
                    fontSize="10"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight="700"
                  >
                    ZONE-04
                  </text>
                  <text x="40" y="246" fill="#F5F5F7" fontSize="16" fontWeight="900">
                    器械测试专区
                  </text>
                  <text
                    x="40"
                    y="268"
                    fill="#8E8E98"
                    fontSize="9"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    EMC-SHIELDED · OPTICAL CALIBRATION BAY
                  </text>
                </g>

                {/* ZONE-05 生物收容专区 */}
                <g
                  onClick={() => setActiveZoneIdx(4)}
                  className="cursor-pointer"
                >
                  <rect
                    x="332"
                    y="192"
                    width="284"
                    height="108"
                    fill={activeZoneIdx === 4 ? 'rgba(191,255,60,0.14)' : '#0B0B0F'}
                    stroke={activeZoneIdx === 4 ? '#bfff3c' : 'rgba(191,255,60,0.4)'}
                    strokeWidth={activeZoneIdx === 4 ? '2' : '1.2'}
                  />
                  <rect
                    x="338"
                    y="198"
                    width="272"
                    height="96"
                    fill="none"
                    stroke="rgba(255,255,255,0.12)"
                    strokeDasharray="4 4"
                  />
                  <line
                    x1="474"
                    y1="176"
                    x2="474"
                    y2="192"
                    stroke={activeZoneIdx === 4 ? '#bfff3c' : 'rgba(191,255,60,0.5)'}
                    strokeWidth="2"
                  />
                  <text
                    x="352"
                    y="218"
                    fill="#bfff3c"
                    fontSize="10"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight="700"
                  >
                    ZONE-05 // SEALED VAULT
                  </text>
                  <text x="352" y="246" fill="#F5F5F7" fontSize="16" fontWeight="900">
                    生物收容专区
                  </text>
                  <text
                    x="352"
                    y="268"
                    fill="#8E8E98"
                    fontSize="9"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    TIER-3 NEGATIVE PRESSURE · ZERO CROSSOVER
                  </text>
                </g>
              </svg>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {FACILITY_ZONES.map((z, idx) => (
                <button
                  key={z.id}
                  type="button"
                  onClick={() => setActiveZoneIdx(idx)}
                  className={`cursor-pointer border px-3 py-2 font-mono text-[11px] font-bold transition-colors sm:py-1.5 ${
                    idx === activeZoneIdx
                      ? 'border-[#bfff3c] bg-[#bfff3c] text-black'
                      : 'border-white/12 bg-[#08080A] text-[#8E8E98] hover:border-white/30 hover:text-white'
                  }`}
                >
                  {z.code} · {z.name}
                </button>
              ))}
            </div>
          </div>

          {/* 右：当前选中专区硬件配置详情 */}
          <div className="flex flex-col justify-between border border-white/12 bg-[#08080A] p-5 sm:p-9 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between font-mono text-[11px]">
                <span className="font-bold tracking-[0.2em] text-[#bfff3c]">
                  {currentZone.code} // {currentZone.en}
                </span>
                <span className="border border-[#bfff3c]/40 px-2 py-0.5 text-[10px] text-[#bfff3c]">
                  {currentZone.status}
                </span>
              </div>

              <h3 className="mt-4 font-display text-3xl font-black text-white">
                {currentZone.name}
              </h3>
              <div className="mt-1.5 inline-flex items-center gap-1.5 font-mono text-xs text-[#8E8E98]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#bfff3c]" />
                <span>{currentZone.isolation}</span>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-[#B4B4BE]">
                {currentZone.description}
              </p>

              <div className="mt-6 border-t border-white/10 pt-5">
                <div className="mb-3 flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-[#6E6E78]">
                  <Cpu className="h-3.5 w-3.5 text-[#bfff3c]" />
                  <span>CORE HARDWARE SUITE // 核心精密装备</span>
                </div>
                <ul className="space-y-2.5">
                  {currentZone.hardware.map((hw) => (
                    <li
                      key={hw}
                      className="flex items-center gap-3 border-l-2 border-[#bfff3c] bg-black/80 px-3.5 py-2.5 text-xs font-bold text-[#F5F5F7]"
                    >
                      <span>{hw}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 border-t border-white/10 pt-4 font-mono text-[10px] tracking-[0.16em] text-[#7E7E88]">
              标准化科研流程 · 全维度安全管控 · 精细化质量校验
            </div>
          </div>
        </div>

        {/* 创新排版：阶梯式三级人才跃迁带 + 极简原创壁垒标尺（告别重复多卡片行） */}
        <div className="fac-reveal mt-16 grid gap-10 sm:mt-24 sm:gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="mb-8 flex items-center gap-2.5 font-mono text-xs font-bold tracking-[0.22em] text-[#bfff3c]">
              <Users className="h-4 w-4" />
              <span>THREE-TIER TALENT PYRAMID // 三级阶梯科研梯队</span>
            </div>

            {/* 阶梯错位横带：通过逐级向右缩进表达“领衔→攻坚→储备”的梯队纵深 */}
            <div className="space-y-4">
              {TALENT_TIERS.map((t, idx) => (
                <div
                  key={t.num}
                  className={`group flex flex-col justify-between gap-4 border-b border-white/12 py-6 transition-colors hover:border-[#bfff3c]/60 sm:flex-row sm:items-center ${
                    idx === 1
                      ? 'lg:ml-10'
                      : idx === 2
                        ? 'lg:ml-20'
                        : ''
                  }`}
                >
                  <div className="flex items-baseline gap-5">
                    <span className="font-display text-4xl font-black leading-none text-stroke-lime sm:text-5xl">
                      {t.num}
                    </span>
                    <div>
                      <h3 className="font-display text-2xl font-black text-white transition-colors group-hover:text-[#bfff3c]">
                        {t.role}
                      </h3>
                      <div className="mt-1 font-mono text-[10px] tracking-[0.2em] text-[#6E6E78]">
                        {t.en}
                      </div>
                    </div>
                  </div>
                  <p className="max-w-xs text-xs leading-relaxed text-[#9A9AA3] sm:text-right">
                    {t.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 右侧无框垂直原创壁垒宣言栏 */}
          <div className="flex flex-col justify-between border-t border-[#bfff3c]/40 pt-8 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs font-bold tracking-[0.22em] text-[#bfff3c]">
                <Award className="h-4 w-4" />
                <span>PROPRIETARY IP // 原创壁垒</span>
              </div>
              <h3 className="mt-5 font-display text-3xl font-black leading-tight text-white">
                专注精细化原创核心技术
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#9A9AA3]">
                覆盖基因解析重组、生物收容、试剂及定制器械全链条，沉淀完备自主知识产权与数据模型。
              </p>
            </div>

            <div className="mt-10 divide-y divide-white/10 border-t border-white/10 font-mono text-xs">
              <div className="flex items-center justify-between py-4">
                <span className="text-[#6E6E78]">研发准则</span>
                <span className="font-bold text-[#bfff3c]">反复实验 · 多层校验</span>
              </div>
              <div className="flex items-center justify-between py-4">
                <span className="text-[#6E6E78]">行业定位</span>
                <span className="font-bold text-white">小众高精尖标杆</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
