import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Dna, Check, RefreshCw, Activity } from 'lucide-react';
import { GENE_ENGINEERING_PHASES, type GenePhase } from '../data/loreData';
import heroHelix from '../../assets/hero-helix.jpg';

gsap.registerPlugin(ScrollTrigger);

interface BasePairSpec {
  id: string;
  leftCode: string;
  rightCode: string;
  locus: string;
  optimized: boolean;
}

const HELIX_NODES: BasePairSpec[] = [
  { id: 'BP-01', leftCode: 'ATG', rightCode: 'TAC', locus: 'INIT-107', optimized: false },
  { id: 'BP-02', leftCode: 'CGA', rightCode: 'GCT', locus: 'STR-02', optimized: true },
  { id: 'BP-03', leftCode: 'GTC', rightCode: 'CAG', locus: 'EXP-09', optimized: true },
  { id: 'BP-04', leftCode: 'TTA', rightCode: 'AAT', locus: 'MOD-14', optimized: false },
  { id: 'BP-05', leftCode: 'GCC', rightCode: 'CGG', locus: 'REC-107', optimized: true },
  { id: 'BP-06', leftCode: 'ACT', rightCode: 'TGA', locus: 'STA-21', optimized: true },
  { id: 'BP-07', leftCode: 'CAG', rightCode: 'GTC', locus: 'ADPT-07', optimized: true },
  { id: 'BP-08', leftCode: 'TGC', rightCode: 'ACG', locus: 'REG-33', optimized: false },
  { id: 'BP-09', leftCode: 'GGA', rightCode: 'CCT', locus: 'SEQ-88', optimized: true },
  { id: 'BP-10', leftCode: 'AAC', rightCode: 'TTG', locus: 'TERM-01', optimized: false },
];

export const GeneEngineeringSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [pulseSeed, setPulseSeed] = useState(0);
  const [isCompact, setIsCompact] = useState(false);

  const activePhase: GenePhase = GENE_ENGINEERING_PHASES[activeIndex];
  const mode = activePhase.mode;

  // 监测窄屏视口以按比例收敛 DNA 双链横向张开幅度，防止 360px~430px 手机屏溢出裁切
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const update = () => setIsCompact(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const blocks = gsap.utils.toArray<HTMLElement>('.gene-phase-block');
      blocks.forEach((block, index) => {
        ScrollTrigger.create({
          trigger: block,
          start: 'top 52%',
          end: 'bottom 48%',
          onEnter: () => setActiveIndex(index),
          onEnterBack: () => setActiveIndex(index),
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const cycleMode = () => {
    setActiveIndex((prev) => (prev + 1) % GENE_ENGINEERING_PHASES.length);
    setPulseSeed((s) => s + 1);
  };

  return (
    <section
      id="gene-engineering"
      ref={sectionRef}
      className="relative border-t border-white/10 bg-black/28 px-4 py-16 sm:px-5 sm:py-24 lg:px-10 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* 板块头部 */}
        <div className="mb-12 grid gap-6 border-b border-white/10 pb-8 sm:mb-20 sm:pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs tracking-[0.18em] sm:gap-3 sm:tracking-[0.22em]">
              <span className="bg-[#bfff3c] px-2 py-0.5 font-black text-black">
                CH.03
              </span>
              <span className="font-bold text-[#F5F5F7]">
                核心业务板块 I // 基因工程
              </span>
              <span className="text-[#6E6E78]">GENETIC ENGINEERING SECTOR</span>
            </div>
            <h2 className="mt-4 font-display text-3xl font-black leading-[1.04] tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl">
              解析基因序列，
              <span className="text-[#bfff3c]">重塑可控表达</span>
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p className="text-sm leading-relaxed text-[#8E8E98]">
              随滚轮推进，实时演绎<strong className="text-white">基线解析 → 序列分解 → 定向重组</strong>公开闭环。
            </p>
          </div>
        </div>

        {/* 移动端吸顶滚动阶段遥测条：滚动阅读三段叙事时实时反馈当前 DNA 演进态，与 PC 端右侧粘性舞台呼应 */}
        <div className="sticky top-16 z-20 -mx-4 mb-6 flex items-center justify-between gap-2 border-y border-white/12 bg-black/90 px-4 py-2.5 backdrop-blur-md sm:-mx-5 sm:px-5 lg:hidden">
          <div className="flex min-w-0 items-center gap-2 font-mono text-[10px] tracking-[0.14em]">
            <span className="signal-dot h-1.5 w-1.5 shrink-0 rounded-full bg-[#bfff3c]" />
            <span className="truncate font-bold text-[#bfff3c]">
              {activePhase.step} · {activePhase.title}
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-1">
            {GENE_ENGINEERING_PHASES.map((p, i) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setActiveIndex(i)}
                className={`cursor-pointer px-2 py-1 font-mono text-[10px] font-bold transition-colors ${
                  i === activeIndex
                    ? 'bg-[#bfff3c] text-black'
                    : 'border border-white/15 text-[#8E8E98]'
                }`}
              >
                0{i + 1}
              </button>
            ))}
          </div>
        </div>

        {/* Scrollytelling 左右分屏：拉大叙事卡片纵距增强呼吸留白 */}
        <div className="grid items-start gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-16">
          {/* 左侧：三段随滚动触发的科研叙事 */}
          <div className="space-y-6 sm:space-y-10 lg:col-span-5 lg:space-y-32 lg:py-12">
            {GENE_ENGINEERING_PHASES.map((phase, idx) => {
              const isActive = idx === activeIndex;
              return (
                <article
                  key={phase.id}
                  onClick={() => setActiveIndex(idx)}
                  className={`gene-phase-block cursor-pointer border p-5 transition-all duration-500 sm:p-8 lg:p-10 ${
                    isActive
                      ? 'border-[#bfff3c]/70 bg-[#0B0D09] shadow-[0_0_50px_rgba(191,255,60,0.06)]'
                      : 'border-white/10 bg-[#060608] opacity-55 hover:opacity-85'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.2em]">
                    <span
                      className={
                        isActive ? 'font-bold text-[#bfff3c]' : 'text-[#6E6E78]'
                      }
                    >
                      {phase.step} // {phase.code}
                    </span>
                    <span
                      className={`h-2 w-2 rounded-full ${
                        isActive ? 'signal-dot bg-[#bfff3c]' : 'bg-white/20'
                      }`}
                    />
                  </div>

                  <h3 className="mt-4 font-display text-3xl font-black tracking-tight text-white">
                    {phase.title}
                  </h3>
                  <div className="mt-1 font-mono text-[11px] tracking-[0.18em] text-[#7E7E88]">
                    {phase.subtitle}
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-[#B4B4BE]">
                    {phase.description}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
                    {phase.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-[#D4D4DC]"
                      >
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#bfff3c]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 grid grid-cols-3 gap-1.5 border-t border-white/10 pt-4 font-mono text-[10px] sm:gap-2">
                    {phase.telemetry.map((t) => (
                      <div key={t.label} className="bg-black/70 p-2 sm:p-2.5">
                        <div className="text-[#6E6E78]">{t.label}</div>
                        <div
                          className={`mt-1 font-bold ${
                            isActive ? 'text-[#bfff3c]' : 'text-white/75'
                          }`}
                        >
                          {t.value}
                        </div>
                      </div>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>

          {/* 右侧：粘性交互式双螺旋分解与重组实时舞台 */}
          <div className="lg:sticky lg:top-24 lg:col-span-7">
            <div className="relative overflow-hidden border border-white/15 bg-[#050507]">
              {/* 底层超暗晶体螺旋肌理 */}
              <img
                src={heroHelix}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right opacity-[0.14] mix-blend-screen transition-transform duration-1000"
                style={{
                  transform:
                    mode === 'overview'
                      ? 'scale(1.04)'
                      : mode === 'decompose'
                        ? 'scale(1.16) translateX(4%)'
                        : 'scale(1.08) translateX(-2%)',
                }}
              />

              {/* 顶部仪表状态条 */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-black/80 px-5 py-3.5 backdrop-blur-sm">
                <div className="flex items-center gap-2.5 font-mono text-[11px] tracking-[0.18em]">
                  <Dna className="h-4 w-4 text-[#bfff3c]" />
                  <span className="font-bold text-white">
                    HELIX SIMULATOR // {activePhase.step}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  {GENE_ENGINEERING_PHASES.map((p, i) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setActiveIndex(i)}
                      className={`cursor-pointer px-2.5 py-1 font-mono text-[10px] font-bold tracking-wider transition-colors ${
                        i === activeIndex
                          ? 'bg-[#bfff3c] text-black'
                          : 'border border-white/15 text-[#8E8E98] hover:text-white'
                      }`}
                    >
                      0{i + 1}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={cycleMode}
                    className="ml-1 inline-flex cursor-pointer items-center gap-1.5 border border-white/15 px-2.5 py-1 font-mono text-[10px] text-[#F5F5F7] transition-colors hover:border-[#bfff3c] hover:text-[#bfff3c]"
                    title="切换下一阶段模拟"
                  >
                    <RefreshCw className="h-3 w-3" />
                    <span>推演</span>
                  </button>
                </div>
              </div>

              {/* 分子序列动态视窗 */}
              <div className="relative z-10 min-h-[420px] p-4 sm:min-h-[540px] sm:p-8">
                {/* 分解阶段启用激光扫描光束 */}
                {mode === 'decompose' && (
                  <div className="animate-scanline pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-transparent via-[#bfff3c]/18 to-transparent" />
                )}

                {/* 视窗左上角与右上角实时状态 */}
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3 font-mono text-[11px]">
                  <div>
                    <div className="text-[#6E6E78]">OPERATION MODE</div>
                    <div className="mt-0.5 text-sm font-bold text-[#bfff3c]">
                      {mode === 'overview' && 'BASELINE DOUBLE-STRAND // 完整双链监测'}
                      {mode === 'decompose' && 'FRACTURE & PARSE // 基因序列精细拆解中'}
                      {mode === 'recombine' && 'RECOMBINANT LOCK // 高稳态重构已校验'}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 border border-white/10 bg-black/80 px-3 py-1.5 text-[10px] tracking-[0.16em] text-[#A1A1AA]">
                    <Activity className="h-3.5 w-3.5 text-[#bfff3c]" />
                    <span>
                      {mode === 'overview' && 'INTEGRITY: 99.4%'}
                      {mode === 'decompose' && 'FRAGMENTS INDEXED: 10/10'}
                      {mode === 'recombine' && 'VERIFICATION: MULTI-TIER PASS'}
                    </span>
                  </div>
                </div>

                {/* 核心动态双链/分解/重组矩阵 */}
                <div
                  key={pulseSeed}
                  className="relative mx-auto flex max-w-xl flex-col gap-3 py-2"
                >
                  {/* 中心竖向基准轴 */}
                  <div className="pointer-events-none absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-white/[0.08]" />

                  {HELIX_NODES.map((node, i) => {
                    // 利用正弦曲线模拟真实双螺旋相位，随 mode 产生强烈空间张力变化；窄屏按比例缩放防止溢出
                    const wave = Math.sin((i / (HELIX_NODES.length - 1)) * Math.PI * 2);
                    const spreadScale = isCompact ? 0.38 : 1;
                    const spreadOverview = (16 + Math.abs(wave) * 28) * spreadScale;
                    const spreadDecompose = (76 + Math.abs(wave) * 28) * spreadScale;
                    const spreadRecombine = (30 + Math.abs(wave) * 14) * spreadScale;

                    const leftOffset =
                      mode === 'overview'
                        ? -spreadOverview
                        : mode === 'decompose'
                          ? -spreadDecompose
                          : -spreadRecombine;

                    const rightOffset =
                      mode === 'overview'
                        ? spreadOverview
                        : mode === 'decompose'
                          ? spreadDecompose
                          : spreadRecombine;

                    const isLimeHighlight =
                      (mode === 'recombine' && node.optimized) ||
                      (mode === 'decompose' && i % 2 === 1) ||
                      (mode === 'overview' && (i === 4 || i === 5));

                    const bridgeWidth =
                      mode === 'decompose'
                        ? isCompact
                          ? 148
                          : 210
                        : mode === 'recombine'
                          ? isCompact
                            ? 116
                            : 168
                          : Math.max(isCompact ? 90 : 120, spreadOverview * 2 + (isCompact ? 56 : 84));

                    return (
                      <div
                        key={node.id}
                        className="relative flex h-8 items-center justify-center sm:h-9"
                      >
                        {/* 碱基连接桥：在分解阶段断开为虚线，在重组阶段高光锁死 */}
                        <div
                          className="absolute left-1/2 top-1/2 h-[1.5px] -translate-x-1/2 -translate-y-1/2 transition-all duration-700"
                          style={{
                            width: `${Math.round(bridgeWidth)}px`,
                            background:
                              mode === 'decompose'
                                ? 'repeating-linear-gradient(90deg, rgba(191,255,60,0.45) 0 4px, transparent 4px 10px)'
                                : isLimeHighlight
                                  ? 'linear-gradient(90deg, rgba(191,255,60,0.2), #bfff3c, rgba(191,255,60,0.2))'
                                  : 'rgba(255,255,255,0.2)',
                          }}
                        />

                        {/* 左侧链片段 */}
                        <div
                          className={`relative z-10 flex items-center gap-1.5 border px-2 py-0.5 font-mono text-[10px] transition-all duration-700 sm:gap-2 sm:px-2.5 sm:py-1 sm:text-[11px] ${
                            isLimeHighlight
                              ? 'border-[#bfff3c] bg-[#bfff3c]/15 text-[#bfff3c] shadow-[0_0_16px_rgba(191,255,60,0.22)]'
                              : 'border-white/15 bg-black/90 text-[#D4D4DC]'
                          }`}
                          style={{
                            transform: `translateX(${leftOffset}px)`,
                          }}
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-current" />
                          <span className="font-bold">{node.leftCode}</span>
                        </div>

                        {/* 中央位点代码标尺 */}
                        <div
                          className={`relative z-10 mx-1.5 whitespace-nowrap px-1.5 py-0.5 font-mono text-[8px] tracking-[0.12em] transition-all duration-500 sm:mx-2 sm:px-2 sm:text-[9px] sm:tracking-[0.16em] ${
                            mode === 'decompose'
                              ? 'border border-[#bfff3c]/40 bg-black text-[#bfff3c]'
                              : mode === 'recombine' && node.optimized
                                ? 'bg-[#bfff3c] font-bold text-black'
                                : 'bg-black/80 text-[#6E6E78]'
                          }`}
                        >
                          {mode === 'recombine' && node.optimized
                            ? `OPT:${node.locus}`
                            : node.locus}
                        </div>

                        {/* 右侧链片段 */}
                        <div
                          className={`relative z-10 flex items-center gap-1.5 border px-2 py-0.5 font-mono text-[10px] transition-all duration-700 sm:gap-2 sm:px-2.5 sm:py-1 sm:text-[11px] ${
                            isLimeHighlight
                              ? 'border-[#bfff3c] bg-[#bfff3c]/15 text-[#bfff3c] shadow-[0_0_16px_rgba(191,255,60,0.22)]'
                              : 'border-white/15 bg-black/90 text-[#D4D4DC]'
                          }`}
                          style={{
                            transform: `translateX(${rightOffset}px)`,
                          }}
                        >
                          <span className="font-bold">{node.rightCode}</span>
                          <span className="h-1.5 w-1.5 rounded-full bg-current" />
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* 底部闭环状态栏 */}
                <div className="mt-7 grid gap-3 border-t border-white/10 pt-5 sm:grid-cols-3">
                  {[
                    {
                      k: '01 基因分解建库',
                      active: mode === 'decompose',
                      done: mode === 'recombine',
                    },
                    {
                      k: '02 片段筛选重构',
                      active: mode === 'recombine',
                      done: false,
                    },
                    {
                      k: '03 多层论证监测',
                      active: mode === 'recombine',
                      done: mode === 'overview',
                    },
                  ].map((st) => (
                    <div
                      key={st.k}
                      className={`flex items-center justify-between border px-3 py-2 font-mono text-[10px] tracking-wider ${
                        st.active
                          ? 'border-[#bfff3c] bg-[#bfff3c]/10 text-[#bfff3c]'
                          : 'border-white/10 bg-black/60 text-[#7E7E88]'
                      }`}
                    >
                      <span>{st.k}</span>
                      <span className="font-bold">
                        {st.active ? 'RUNNING' : st.done ? 'VERIFIED' : 'STANDBY'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
