import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ShieldCheck, Lock, Gauge, Thermometer, Shield, Radio } from 'lucide-react';
import { CONTAINMENT_TIERS } from '../data/loreData';
import containmentChamber from '../../assets/containment-chamber.jpg';

gsap.registerPlugin(ScrollTrigger);

const CONTAINMENT_STEPS = [
  { code: 'C-01', label: '收容准入', en: 'INGRESS' },
  { code: 'C-02', label: '分类分区', en: 'ISOLATION' },
  { code: 'C-03', label: '分级管控', en: 'TIERED' },
  { code: 'C-04', label: '动态监测', en: 'TELEMETRY' },
  { code: 'C-05', label: '风险预警', en: 'ALERT' },
];

export const ContainmentSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const titleGroupRef = useRef<HTMLDivElement>(null);
  const hudBottomRef = useRef<HTMLDivElement>(null);
  const progressTextRef = useRef<HTMLSpanElement>(null);
  const [selectedTierIdx, setSelectedTierIdx] = useState(1);

  const currentTier = CONTAINMENT_TIERS[selectedTierIdx];

  useEffect(() => {
    const mm = gsap.matchMedia();

    // 桌面端锁定 100vh 电影级滚轮叙事：背景从画幅平滑扩至全屏，左侧标题分步缓入，避免突兀跳出
    mm.add('(min-width: 1024px)', () => {
      const ctx = gsap.context(() => {
        const titleItems = gsap.utils.toArray<HTMLElement>('.containment-title-item');

        gsap.set(frameRef.current, { '--inset-y': '12%', '--inset-x': '16%' });
        gsap.set(imgRef.current, { scale: 1.22 });
        gsap.set(titleItems, { opacity: 0, y: 14 });
        gsap.set(hudBottomRef.current, { opacity: 0, y: 14 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: stageRef.current,
            start: 'top top',
            end: '+=260%',
            pin: true,
            // Lenis 已提供平滑惯性，此处用极短 scrub 避免双重滞后引发滚停后突跳
            scrub: 0.2,
            anticipatePin: 1,
            onUpdate: (self) => {
              // 直接更新文本节点，避免每次滚动帧触发整块组件 React 重渲染而产生掉帧卡顿
              if (progressTextRef.current) {
                progressTextRef.current.textContent = `APERTURE EXPANSION // ${String(
                  Math.round(self.progress * 100)
                ).padStart(3, '0')}%`;
              }
            },
          },
        });

        // 阶段 1 (0 -> 0.66)：通过独立 CSS 变量同步扩张四边画幅，避免浏览器 clip-path 简写折叠引发单侧跳变
        tl.to(
          frameRef.current,
          { '--inset-y': '0%', '--inset-x': '0%', duration: 0.6, ease: 'power1.inOut' },
          0.06
        );
        tl.to(
          imgRef.current,
          { scale: 1.03, duration: 0.66, ease: 'power1.inOut' },
          0
        );

        // 阶段 2 (0.18 -> 0.80)：使用线性均匀显影，避免中段压缩造成左侧巨字在短暂滚动内突然亮起
        const titleTimings = [
          { start: 0.18, duration: 0.38 },
          { start: 0.26, duration: 0.46 },
          { start: 0.38, duration: 0.42 },
        ];
        titleItems.forEach((el, idx) => {
          const timing = titleTimings[idx] ?? { start: 0.26 + idx * 0.1, duration: 0.42 };
          tl.to(
            el,
            {
              opacity: 1,
              y: 0,
              duration: timing.duration,
              ease: 'none',
            },
            timing.start
          );
        });

        tl.to(
          hudBottomRef.current,
          { opacity: 1, y: 0, duration: 0.34, ease: 'none' },
          0.52
        );

        // 阶段 3 (0.66 -> 1.0)：全屏微推停留，随后无缝释放切入下方分级管控
        tl.to(imgRef.current, { scale: 1.07, duration: 0.34, ease: 'none' }, 0.66);
      }, stageRef);

      return () => ctx.revert();
    });

    // 移动端同样保留完整 100svh 锁屏光圈扩张与分步显影叙事（行程缩短至 165% 适配触屏单手滑动）
    mm.add('(max-width: 1023px)', () => {
      const ctx = gsap.context(() => {
        const titleItems = gsap.utils.toArray<HTMLElement>('.containment-title-item');

        gsap.set(frameRef.current, { '--inset-y': '10%', '--inset-x': '8%' });
        gsap.set(imgRef.current, { scale: 1.18 });
        gsap.set(titleItems, { opacity: 0, y: 14 });
        gsap.set(hudBottomRef.current, { opacity: 0, y: 14 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: stageRef.current,
            start: 'top top',
            end: '+=165%',
            pin: true,
            scrub: 0.2,
            anticipatePin: 1,
            onUpdate: (self) => {
              if (progressTextRef.current) {
                progressTextRef.current.textContent = `APERTURE // ${String(
                  Math.round(self.progress * 100)
                ).padStart(3, '0')}%`;
              }
            },
          },
        });

        tl.to(
          frameRef.current,
          { '--inset-y': '0%', '--inset-x': '0%', duration: 0.58, ease: 'power1.inOut' },
          0.04
        );
        tl.to(
          imgRef.current,
          { scale: 1.03, duration: 0.64, ease: 'power1.inOut' },
          0
        );

        titleItems.forEach((el, idx) => {
          tl.to(
            el,
            { opacity: 1, y: 0, duration: 0.38, ease: 'none' },
            0.16 + idx * 0.1
          );
        });

        tl.to(
          hudBottomRef.current,
          { opacity: 1, y: 0, duration: 0.34, ease: 'none' },
          0.5
        );
        tl.to(imgRef.current, { scale: 1.06, duration: 0.34, ease: 'none' }, 0.66);
      }, stageRef);
      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="containment"
      ref={sectionRef}
      className="relative border-t border-white/10 bg-black"
    >
      {/* 锁定式全屏电影叙事舞台（PC 与移动端均锁定满屏） */}
      <div
        ref={stageRef}
        className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-black lg:min-h-screen"
      >
        {/* 随滚轮由画中画扩张至全屏的密闭收容舱实拍 */}
        <div
          ref={frameRef}
          className="absolute inset-0 z-0 overflow-hidden"
          style={{
            clipPath: 'inset(var(--inset-y, 12%) var(--inset-x, 16%))',
          }}
        >
          <img
            ref={imgRef}
            src={containmentChamber}
            alt="壹〇七生物科技标准化密闭生物收容舱"
            className="h-full w-full object-cover object-center will-change-transform"
          />
          {/* 上下克制暗幕，完整保留中央收容圆柱与绿色微光指示灯通透感 */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/80 via-black/15 to-black/88" />
        </div>

        {/* 初期即存在的极简角落坐标提示 */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between gap-2 px-4 pt-20 font-mono text-[10px] tracking-[0.16em] sm:px-5 sm:pt-24 sm:tracking-[0.22em] lg:px-12">
          <span className="inline-flex items-center gap-2 border border-white/15 bg-black/70 px-2.5 py-1.5 text-[#bfff3c] backdrop-blur-sm sm:px-3">
            <span className="signal-dot h-1.5 w-1.5 rounded-full bg-[#bfff3c]" />
            CHAMBER // UNIT-107-B04
          </span>
          <span
            ref={progressTextRef}
            className="border border-white/15 bg-black/70 px-2.5 py-1.5 text-[#9A9AA3] backdrop-blur-sm sm:px-3"
          >
            APERTURE // 000%
          </span>
        </div>

        {/* 随背景全屏展开分步缓缓显影的章节巨字标题 */}
        <div
          ref={titleGroupRef}
          className="relative z-10 mx-auto my-auto w-full max-w-[1440px] px-5 py-10 lg:px-12"
        >
          <div className="max-w-3xl">
            <div className="containment-title-item flex flex-wrap items-center gap-3 font-mono text-xs tracking-[0.22em] will-change-transform">
              <span className="bg-[#bfff3c] px-2.5 py-0.5 font-black text-black">
                CH.04
              </span>
              <span className="font-bold text-[#F5F5F7]">
                核心业务板块 II-A // 生物收容体系
              </span>
            </div>
            <h2 className="containment-title-item mt-5 font-display text-[clamp(2.6rem,6.5vw,5.8rem)] font-black leading-[1.03] tracking-[-0.03em] text-white drop-shadow-[0_12px_40px_rgba(0,0,0,0.9)] will-change-transform">
              绝对密闭，
              <br />
              <span className="text-[#bfff3c]">零逸散安全屏障</span>
            </h2>
            <p className="containment-title-item mt-5 max-w-lg text-sm leading-relaxed text-[#D4D4DC] will-change-transform sm:text-base">
              标准化、密闭化、层级化专业收容场地，对特殊生物样本与载体实行全维度动态闭环管控。
            </p>
          </div>
        </div>

        {/* 底部五步闭环浮条：随全屏就绪后升起；移动端第 5 项通栏避免 2 列网格落单 */}
        <div
          ref={hudBottomRef}
          className="relative z-10 border-t border-white/15 bg-black/75 backdrop-blur-md"
        >
          <div className="mx-auto grid max-w-[1440px] grid-cols-2 divide-y divide-white/10 px-4 sm:grid-cols-5 sm:divide-x sm:divide-y-0 sm:px-5 lg:px-12">
            {CONTAINMENT_STEPS.map((st, idx) => (
              <div
                key={st.code}
                className={`px-3 py-3 sm:px-4 sm:py-4 sm:first:pl-0 ${
                  idx === CONTAINMENT_STEPS.length - 1 ? 'col-span-2 sm:col-span-1' : ''
                }`}
              >
                <div className="font-mono text-[10px] tracking-[0.2em] text-[#bfff3c]">
                  {st.code}
                </div>
                <div className="mt-1 font-sans text-xs font-black text-white sm:text-sm">
                  {st.label}
                </div>
                <div className="hidden font-mono text-[9px] tracking-[0.18em] text-[#7E7E88] md:block">
                  {st.en}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 全屏退场后切入：极简分级管控台（去除冗余嵌套小卡片，改用通栏线条遥测表） */}
      <div className="border-t border-white/10 bg-[#040406]/34 px-4 py-16 sm:px-5 sm:py-24 lg:px-12 lg:py-36">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="font-mono text-xs tracking-[0.22em] text-[#bfff3c]">
                CONTAINMENT PROTOCOLS // 分级收容矩阵
              </div>
              <h3 className="mt-2 font-display text-3xl font-black text-white sm:text-4xl">
                三阶独立隔离标准
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {CONTAINMENT_TIERS.map((tier, idx) => {
                const isSelected = idx === selectedTierIdx;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => setSelectedTierIdx(idx)}
                    className={`inline-flex cursor-pointer items-center gap-2 border px-4 py-2.5 font-mono text-xs font-bold tracking-[0.16em] transition-all ${
                      isSelected
                        ? 'border-[#bfff3c] bg-[#bfff3c] text-black'
                        : 'border-white/15 bg-black text-[#9A9AA3] hover:border-white/40 hover:text-white'
                    }`}
                  >
                    {tier.classification === 'RESTRICTED' ? (
                      <Lock className="h-3.5 w-3.5" />
                    ) : (
                      <ShieldCheck className="h-3.5 w-3.5" />
                    )}
                    <span>
                      {tier.level} · {tier.classification}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 建筑级通栏遥测账本 */}
          <div className="grid gap-10 border-y border-white/12 py-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="font-mono text-[11px] tracking-[0.2em] text-[#bfff3c]">
                {currentTier.level} // {currentTier.enName}
              </div>
              <h4 className="mt-3 font-display text-3xl font-black text-white">
                {currentTier.name}
              </h4>
              <p className="mt-4 text-sm leading-relaxed text-[#9A9AA3]">
                {currentTier.summary}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {currentTier.protocols.map((proto) => (
                  <span
                    key={proto}
                    className="border-l-2 border-[#bfff3c] bg-white/[0.03] px-3.5 py-2 text-xs font-bold text-[#E4E4EA]"
                  >
                    {proto}
                  </span>
                ))}
              </div>
            </div>

            {/* 无框单线分隔遥测数据行 */}
            <div className="divide-y divide-white/10 border-t border-white/10 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-10">
              {[
                { icon: Gauge, label: '负压控制 // PRESSURE', value: currentTier.metrics.pressure },
                { icon: Thermometer, label: '环境温控 // THERMAL', value: currentTier.metrics.temperature },
                { icon: Shield, label: '气密完整度 // INTEGRITY', value: currentTier.metrics.integrity },
                { icon: Radio, label: '隔离级别 // ISOLATION', value: currentTier.metrics.quarantine },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex flex-wrap items-center justify-between gap-2 py-5"
                >
                  <div className="flex items-center gap-3 font-mono text-xs tracking-[0.16em] text-[#7E7E88]">
                    <row.icon className="h-4 w-4 text-[#bfff3c]" />
                    <span>{row.label}</span>
                  </div>
                  <div className="font-mono text-base font-bold text-white sm:text-lg">
                    {row.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
