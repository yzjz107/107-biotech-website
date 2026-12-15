import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Lock, Layers, Dna, ShieldAlert, Cpu } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface ArchitectureSectionProps {
  onJumpSection: (id: string) => void;
  onOpenTerminal: () => void;
}

type NodeKey = 'genetics' | 'decompose' | 'recombine' | 'containment' | 'medical';

export const ArchitectureSection: React.FC<ArchitectureSectionProps> = ({
  onJumpSection,
  onOpenTerminal,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [hoveredNode, setHoveredNode] = useState<NodeKey | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.arch-reveal', {
        y: 36,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="architecture"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-white/10 bg-[#040406]/32 px-4 py-16 sm:px-5 sm:py-24 lg:px-10 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* 章节标题 */}
        <div className="arch-reveal grid gap-6 sm:gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs tracking-[0.18em] sm:gap-3 sm:tracking-[0.22em]">
              <span className="bg-[#bfff3c] px-2 py-0.5 font-black text-black">
                CH.02
              </span>
              <span className="font-bold text-[#F5F5F7]">核心业务体系</span>
              <span className="text-[#6E6E78]">// DUAL-ENGINE ARCHITECTURE</span>
            </div>
            <h2 className="mt-4 font-display text-3xl font-black leading-[1.05] tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl">
              双轮驱动，<span className="text-[#bfff3c]">全链闭环</span>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-[#9A9AA3] sm:text-base">
              <strong className="text-white">基因工程</strong>与<strong className="text-white">生物技术</strong>独立运行、双向赋能，打通底层研究至安全运维全链闭环。
            </p>
          </div>
        </div>

        {/* 交互式双轮闭环建筑拓扑图 */}
        <div className="arch-reveal mt-10 border border-white/10 bg-black p-4 sm:mt-16 sm:p-10 lg:p-12">
          {/* 顶部总线状态 */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4 font-mono text-[11px] tracking-[0.18em]">
            <span className="flex items-center gap-2 text-[#bfff3c]">
              <Layers className="h-3.5 w-3.5" />
              INTERACTIVE SYSTEM TOPOLOGY // 点击模块直达对应章节
            </span>
            <span className="text-[#6E6E78]">
              FLOW: 底层基因研发 ⇄ 实操应用落地 ⇄ 生物安全运维
            </span>
          </div>

          <div className="grid items-stretch gap-6 lg:grid-cols-11">
            {/* 左翼：基因工程板块（基础研发） */}
            <div
              onMouseEnter={() => setHoveredNode('genetics')}
              onMouseLeave={() => setHoveredNode(null)}
              className={`flex flex-col justify-between border p-4 transition-all sm:p-6 lg:col-span-4 ${
                hoveredNode === 'genetics' ||
                hoveredNode === 'decompose' ||
                hoveredNode === 'recombine'
                  ? 'border-[#bfff3c]/70 bg-[#0D1009]'
                  : 'border-white/12 bg-[#08080A]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.2em]">
                  <span className="text-[#bfff3c] font-bold">SECTOR I // 基础研发</span>
                  <Dna className="h-4 w-4 text-[#bfff3c]" />
                </div>
                <h3 className="mt-3 font-display text-2xl font-black text-white sm:text-3xl">
                  基因工程板块
                </h3>
                <p className="mt-2.5 text-xs leading-relaxed text-[#8E8E98]">
                  底层技术支撑，下设核心公开分支<strong className="text-white">「基因改良工程」</strong>。
                </p>

                {/* 两大专项单元 */}
                <div className="mt-6 space-y-3">
                  <button
                    type="button"
                    onMouseEnter={() => setHoveredNode('decompose')}
                    onClick={() => onJumpSection('gene-engineering')}
                    className="group flex w-full cursor-pointer items-center justify-between border border-white/12 bg-black px-4 py-3.5 text-left transition-all hover:border-[#bfff3c]"
                  >
                    <div>
                      <div className="font-mono text-[10px] tracking-[0.18em] text-[#bfff3c]">
                        UNIT I.A · 前置基石
                      </div>
                      <div className="mt-0.5 font-sans text-sm font-black text-white">
                        基因分解工程
                      </div>
                      <div className="text-[11px] text-[#7E7E88]">
                        序列拆解 · 结构解析 · 片段分类建模
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[#6E6E78] transition-colors group-hover:text-[#bfff3c]" />
                  </button>

                  <button
                    type="button"
                    onMouseEnter={() => setHoveredNode('recombine')}
                    onClick={() => onJumpSection('gene-engineering')}
                    className="group flex w-full cursor-pointer items-center justify-between border border-white/12 bg-black px-4 py-3.5 text-left transition-all hover:border-[#bfff3c]"
                  >
                    <div>
                      <div className="font-mono text-[10px] tracking-[0.18em] text-[#bfff3c]">
                        UNIT I.B · 核心落地
                      </div>
                      <div className="mt-0.5 font-sans text-sm font-black text-white">
                        基因重组工程
                      </div>
                      <div className="text-[11px] text-[#7E7E88]">
                        片段筛选 · 序列重构 · 多层论证受控优化
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[#6E6E78] transition-colors group-hover:text-[#bfff3c]" />
                  </button>
                </div>
              </div>

              <div className="mt-6 border-t border-white/10 pt-3 font-mono text-[10px] tracking-[0.18em] text-[#6E6E78]">
                OUTPUT → 精准基因数据 &amp; 定制化底层赋能
              </div>
            </div>

            {/* 中枢：双向信号耦合核心（SVG 动态脉冲） */}
            <div className="relative flex flex-col items-center justify-center border border-white/10 bg-[#050507] px-4 py-8 lg:col-span-3">
              <svg
                viewBox="0 0 260 220"
                className="h-44 w-full max-w-[260px]"
                aria-hidden="true"
              >
                {/* 双向数据总线 */}
                <path
                  d="M 10 72 H 250"
                  stroke="rgba(191,255,60,0.22)"
                  strokeWidth="1.2"
                />
                <path
                  d="M 10 72 H 250"
                  stroke="#bfff3c"
                  strokeWidth="1.6"
                  className="animate-dash-flow"
                />
                <path
                  d="M 250 148 H 10"
                  stroke="rgba(255,255,255,0.16)"
                  strokeWidth="1.2"
                />
                <path
                  d="M 250 148 H 10"
                  stroke="#F5F5F7"
                  strokeWidth="1.4"
                  className="animate-dash-flow"
                />
                {/* 中心双环枢纽 */}
                <circle
                  cx="130"
                  cy="110"
                  r="48"
                  fill="#000000"
                  stroke="rgba(255,255,255,0.18)"
                  strokeWidth="1"
                />
                <circle
                  cx="130"
                  cy="110"
                  r="36"
                  fill="none"
                  stroke="#bfff3c"
                  strokeWidth="1.4"
                  strokeDasharray="4 5"
                />
                <text
                  x="130"
                  y="105"
                  textAnchor="middle"
                  fill="#bfff3c"
                  fontSize="11"
                  fontFamily="JetBrains Mono, monospace"
                  fontWeight="700"
                >
                  UNIT 107
                </text>
                <text
                  x="130"
                  y="122"
                  textAnchor="middle"
                  fill="#F5F5F7"
                  fontSize="10"
                  fontWeight="700"
                >
                  双轮协同闭环
                </text>
                {/* 方向标识 */}
                <text
                  x="130"
                  y="56"
                  textAnchor="middle"
                  fill="#bfff3c"
                  fontSize="9"
                  fontFamily="JetBrains Mono, monospace"
                >
                  底层基因赋能 ──▶
                </text>
                <text
                  x="130"
                  y="174"
                  textAnchor="middle"
                  fill="#8E8E98"
                  fontSize="9"
                  fontFamily="JetBrains Mono, monospace"
                >
                  ◀── 实操验证反哺
                </text>
              </svg>

              <p className="mt-2 text-center text-xs leading-relaxed text-[#8E8E98]">
                独立运行 · 资源共享 · 技术互通
                <br />
                持续驱动全链条精准迭代
              </p>
            </div>

            {/* 右翼：生物技术板块（应用落地） */}
            <div
              onMouseEnter={() => setHoveredNode('medical')}
              onMouseLeave={() => setHoveredNode(null)}
              className={`flex flex-col justify-between border p-4 transition-all sm:p-6 lg:col-span-4 ${
                hoveredNode === 'containment' || hoveredNode === 'medical'
                  ? 'border-[#bfff3c]/70 bg-[#0D1009]'
                  : 'border-white/12 bg-[#08080A]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.2em]">
                  <span className="text-[#bfff3c] font-bold">SECTOR II // 应用落地</span>
                  <Cpu className="h-4 w-4 text-[#bfff3c]" />
                </div>
                <h3 className="mt-3 font-display text-2xl font-black text-white sm:text-3xl">
                  生物技术板块
                </h3>
                <p className="mt-2.5 text-xs leading-relaxed text-[#8E8E98]">
                  实操应用载体，形成<strong className="text-white">「安全保障 + 成果落地」</strong>双支柱闭环。
                </p>

                <div className="mt-6 space-y-3">
                  <button
                    type="button"
                    onMouseEnter={() => setHoveredNode('containment')}
                    onClick={() => onJumpSection('containment')}
                    className="group flex w-full cursor-pointer items-center justify-between border border-white/12 bg-black px-4 py-3.5 text-left transition-all hover:border-[#bfff3c]"
                  >
                    <div>
                      <div className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.18em] text-[#bfff3c]">
                        <ShieldAlert className="h-3 w-3" />
                        <span>UNIT II.A · 安全屏障</span>
                      </div>
                      <div className="mt-0.5 font-sans text-sm font-black text-white">
                        生物收容体系
                      </div>
                      <div className="text-[11px] text-[#7E7E88]">
                        密闭层级收容 · 分类分区 · 动态监测预警
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[#6E6E78] transition-colors group-hover:text-[#bfff3c]" />
                  </button>

                  <button
                    type="button"
                    onMouseEnter={() => setHoveredNode('medical')}
                    onClick={() => onJumpSection('biomedical')}
                    className="group flex w-full cursor-pointer items-center justify-between border border-white/12 bg-black px-4 py-3.5 text-left transition-all hover:border-[#bfff3c]"
                  >
                    <div>
                      <div className="font-mono text-[10px] tracking-[0.18em] text-[#bfff3c]">
                        UNIT II.B · 价值转化
                      </div>
                      <div className="mt-0.5 font-sans text-sm font-black text-white">
                        生物医疗体系（药品 + 器械）
                      </div>
                      <div className="text-[11px] text-[#7E7E88]">
                        高端生物制剂试剂 · 全链条定制科研诊疗器械
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[#6E6E78] transition-colors group-hover:text-[#bfff3c]" />
                  </button>
                </div>
              </div>

              <div className="mt-6 border-t border-white/10 pt-3 font-mono text-[10px] tracking-[0.18em] text-[#6E6E78]">
                OUTPUT → 合规医疗成果 &amp; 全维度安全保障
              </div>
            </div>
          </div>

          {/* 底部隐藏暗线总线 */}
          <div className="mt-6 flex flex-col items-start justify-between gap-4 border border-dashed border-[#bfff3c]/30 bg-[#bfff3c]/[0.03] px-4 py-4 sm:mt-8 sm:flex-row sm:items-center sm:px-6 sm:py-5">
            <div className="flex items-start gap-3">
              <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#bfff3c]" />
              <div>
                <div className="font-mono text-[11px] font-bold tracking-[0.18em] text-[#bfff3c]">
                  SPECIALIZED INTERFACE // 分级管控声明
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#8E8E98]">
                  公开业务聚焦合规医疗与科研场景；内部专项科研及专项生化疗治实行独立分区与分级运维。
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onOpenTerminal}
              className="shrink-0 cursor-pointer border border-[#bfff3c]/50 px-4 py-2 font-mono text-[11px] font-bold tracking-wider text-[#bfff3c] transition-colors hover:bg-[#bfff3c] hover:text-black"
            >
              查阅分级目录
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
