import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { MOTTO_PILLARS, CORE_VALUES } from '../data/loreData';

gsap.registerPlugin(ScrollTrigger);

interface StatementSegment {
  text: string;
  highlight?: boolean;
}

const MANIFESTO_SEGMENTS: StatementSegment[] = [
  { text: '摒弃粗放与浮躁，深潜生命前沿。以' },
  { text: '「专研」', highlight: true },
  { text: '深挖底层逻辑，以' },
  { text: '「专精」', highlight: true },
  { text: '死守极致精度，以' },
  { text: '「力求突破」', highlight: true },
  { text: '重塑未知边界。' },
];

export const ManifestoSection: React.FC = () => {
  const pinWrapperRef = useRef<HTMLDivElement>(null);
  const valuesRef = useRef<HTMLDivElement>(null);
  const [scrubProgress, setScrubProgress] = useState(0);
  const [hoveredValue, setHoveredValue] = useState<number>(0);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const ctx = gsap.context(() => {
        const segEls = gsap.utils.toArray<HTMLElement>('.manifesto-seg');
        const cardEls = gsap.utils.toArray<HTMLElement>('.pillar-emerge');

        // 初始隐藏紧凑支柱卡片，给巨型标语留出纯净黑场留白
        gsap.set(cardEls, { opacity: 0, y: 36 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: pinWrapperRef.current,
            start: 'top top',
            end: '+=220%',
            pin: true,
            scrub: 0.75,
            anticipatePin: 1,
            onUpdate: (self) => setScrubProgress(self.progress),
          },
        });

        // 标语逐段点亮，并在跨越对应核心关键词节点时同步浮现下方精巧支柱卡片
        segEls.forEach((el, idx) => {
          const isHighlight = el.dataset.highlight === 'true';
          const startAt = idx * 0.22;

          tl.to(
            el,
            {
              opacity: 1,
              color: isHighlight ? '#bfff3c' : '#F5F5F7',
              textShadow: isHighlight
                ? '0 0 32px rgba(191,255,60,0.42)'
                : 'none',
              duration: 0.32,
              ease: 'none',
            },
            startAt
          );

          // 索引 1=专研、3=专精、5=力求突破，分别触发第 0/1/2 张紧凑卡片浮现
          if (idx === 1 && cardEls[0]) {
            tl.to(
              cardEls[0],
              { opacity: 1, y: 0, duration: 0.38, ease: 'power2.out' },
              startAt + 0.06
            );
          }
          if (idx === 3 && cardEls[1]) {
            tl.to(
              cardEls[1],
              { opacity: 1, y: 0, duration: 0.38, ease: 'power2.out' },
              startAt + 0.06
            );
          }
          if (idx === 5 && cardEls[2]) {
            tl.to(
              cardEls[2],
              { opacity: 1, y: 0, duration: 0.38, ease: 'power2.out' },
              startAt + 0.06
            );
          }
        });
      }, pinWrapperRef);

      return () => ctx.revert();
    });

    // 移动端同样保留完整锁屏 Scrollytelling：缩短滚动行程适配触屏手感，避免单手滑动过长
    mm.add('(max-width: 1023px)', () => {
      const ctx = gsap.context(() => {
        const segEls = gsap.utils.toArray<HTMLElement>('.manifesto-seg');

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: pinWrapperRef.current,
            start: 'top top',
            end: '+=155%',
            pin: true,
            scrub: 0.35,
            anticipatePin: 1,
            onUpdate: (self) => setScrubProgress(self.progress),
          },
        });

        segEls.forEach((el, idx) => {
          const isHighlight = el.dataset.highlight === 'true';
          tl.to(
            el,
            {
              opacity: 1,
              color: isHighlight ? '#bfff3c' : '#F5F5F7',
              textShadow: isHighlight
                ? '0 0 24px rgba(191,255,60,0.42)'
                : 'none',
              duration: 0.32,
              ease: 'none',
            },
            idx * 0.22
          );
        });
      }, pinWrapperRef);

      return () => ctx.revert();
    });

    // 核心价值观瑞士索引横幅依次滑入
    const valuesCtx = gsap.context(() => {
      gsap.from('.value-editorial-row', {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: valuesRef.current,
          start: 'top 80%',
        },
      });
    }, valuesRef);

    return () => {
      mm.revert();
      valuesCtx.revert();
    };
  }, []);

  // 根据当前滚轮进度计算当前高亮支柱，驱动荧光边框微光
  const activeStage = scrubProgress < 0.38 ? 0 : scrubProgress < 0.7 ? 1 : 2;

  return (
    <section id="manifesto" className="relative bg-[#040406]/32">
      {/* 锁定式巨字标语舞台：PC 与移动端均启用锁屏逐段点亮叙事，留出充裕黑场呼吸空间 */}
      <div
        ref={pinWrapperRef}
        className="relative flex min-h-[100svh] flex-col justify-between border-t border-white/10 px-4 pb-6 pt-20 sm:px-5 sm:pb-10 sm:pt-24 lg:min-h-screen lg:px-12 lg:py-28"
      >
        <div className="pointer-events-none absolute left-1/2 top-1/3 h-[420px] w-[780px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#bfff3c]/[0.03] blur-[130px]" />

        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between">
          {/* 顶部章节标与实时进度 */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
            <div className="flex items-center gap-3.5 font-mono text-xs tracking-[0.22em]">
              <span className="bg-[#bfff3c] px-2.5 py-1 font-black text-black">
                CH.01
              </span>
              <span className="font-display text-sm font-black tracking-[0.14em] text-[#F5F5F7] sm:text-base">
                核心宗旨与战略哲学
              </span>
              <span className="hidden text-[#6E6E78] md:inline">
                // CORE MANIFESTO
              </span>
            </div>
            {/* 全端实时锁屏进度条 */}
            <div className="flex items-center gap-2.5 font-mono text-[10px] tracking-[0.16em] text-[#8E8E98] sm:gap-3 sm:text-[11px] sm:tracking-[0.18em]">
              <span className="hidden sm:inline">MANIFESTO PROGRESS</span>
              <span className="sm:hidden">PROGRESS</span>
              <div className="h-[2px] w-20 bg-white/10 sm:w-28">
                <div
                  className="h-full bg-[#bfff3c] transition-[width] duration-100"
                  style={{ width: `${Math.max(6, Math.round(scrubProgress * 100))}%` }}
                />
              </div>
              <span className="w-8 text-right text-[#bfff3c] sm:w-9">
                {String(Math.round(scrubProgress * 100)).padStart(2, '0')}%
              </span>
            </div>
          </div>

          {/* 巨幅大字号标语区（核心视觉重心，留出上下充足留白） */}
          <div className="my-auto py-8 sm:py-12 lg:py-16">
            <p className="max-w-[1320px] font-display text-[clamp(1.75rem,5.1vw,4.55rem)] font-black leading-[1.26] tracking-[-0.03em] sm:leading-[1.22]">
              {MANIFESTO_SEGMENTS.map((seg, i) => (
                <span
                  key={i}
                  data-highlight={seg.highlight ? 'true' : 'false'}
                  className="manifesto-seg inline opacity-[0.16] transition-colors"
                >
                  {seg.text}
                </span>
              ))}
            </p>
          </div>

          {/* 底部紧凑轻盈支柱条：桌面端三卡依次浮现，移动端单卡聚焦轮换避免超出一屏高度 */}
          <div className="grid max-w-5xl gap-3 md:grid-cols-3 md:gap-4 lg:gap-6">
            {/* 移动端三阶段进度胶囊 */}
            <div className="flex items-center gap-2 md:hidden">
              {MOTTO_PILLARS.map((pillar, index) => (
                <div
                  key={pillar.code}
                  className={`flex flex-1 items-center justify-center gap-1.5 border py-1.5 font-mono text-[10px] font-bold tracking-[0.14em] transition-colors ${
                    activeStage === index
                      ? 'border-[#bfff3c] bg-[#bfff3c]/15 text-[#bfff3c]'
                      : 'border-white/10 bg-black/60 text-[#6E6E78]'
                  }`}
                >
                  <span>{pillar.code}</span>
                  <span className="font-sans">{pillar.zh}</span>
                </div>
              ))}
            </div>

            {MOTTO_PILLARS.map((pillar, index) => {
              const isFocus = activeStage === index && scrubProgress > 0.12;
              const isMobileVisible = activeStage === index;
              return (
                <div
                  key={pillar.code}
                  className={`pillar-emerge relative border px-4 py-3.5 backdrop-blur-sm transition-colors duration-300 sm:px-5 sm:py-4 ${
                    isMobileVisible ? 'block' : 'hidden md:block'
                  } ${
                    isFocus
                      ? 'border-[#bfff3c]/65 bg-[#0C0F08]/90'
                      : 'border-white/12 bg-black/70'
                  }`}
                >
                  <div
                    className={`absolute inset-x-0 top-0 h-[1.5px] transition-opacity duration-300 ${
                      isFocus ? 'bg-[#bfff3c] opacity-100' : 'bg-white/20 opacity-40'
                    }`}
                  />
                  <div className="flex items-baseline justify-between gap-2">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono text-[10px] font-bold tracking-[0.2em] text-[#bfff3c]">
                        {pillar.code}
                      </span>
                      <h3 className="font-display text-lg font-black tracking-tight text-white">
                        {pillar.zh}
                      </h3>
                    </div>
                    <span className="font-mono text-[9px] tracking-[0.18em] text-[#6E6E78]">
                      {pillar.tagline}
                    </span>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#9A9AA3]">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 创新排版：瑞士极简无框索引横幅（取代单调四卡片，极致留白与交互张力） */}
      <div
        ref={valuesRef}
        className="border-t border-white/10 bg-black/28 px-4 py-16 sm:px-5 sm:py-24 lg:px-12 lg:py-40"
      >
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-10 grid gap-6 sm:mb-16 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <div className="font-mono text-xs tracking-[0.24em] text-[#bfff3c]">
                VALUE INDEX // 核心价值观
              </div>
              <h2 className="mt-4 font-display text-3xl font-black tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl">
                四维准则，筑牢科研底色
              </h2>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <span className="font-mono text-[11px] tracking-[0.2em] text-[#6E6E78]">
                DOCTRINE LEDGER // 01 — 04
              </span>
            </div>
          </div>

          <div className="border-t border-white/12">
            {CORE_VALUES.map((val, idx) => {
              const isActive = hoveredValue === idx;
              return (
                <div
                  key={val.index}
                  onMouseEnter={() => setHoveredValue(idx)}
                  onClick={() => setHoveredValue(idx)}
                  className={`value-editorial-row group relative grid cursor-pointer items-center gap-3 border-b border-white/12 py-6 transition-colors duration-300 md:grid-cols-12 md:gap-4 md:py-10 ${
                    isActive ? 'bg-white/[0.02]' : 'bg-transparent'
                  }`}
                >
                  {/* 左侧高亮激活竖轨 */}
                  <span
                    className={`absolute inset-y-0 left-0 w-[3px] bg-[#bfff3c] transition-transform duration-300 ${
                      isActive ? 'scale-y-100' : 'scale-y-0'
                    }`}
                  />

                  <div className="flex flex-col gap-1 pl-3 md:col-span-2 md:pl-5">
                    <span
                      className={`shrink-0 whitespace-nowrap font-mono text-xs font-bold tracking-[0.22em] transition-colors ${
                        isActive ? 'text-[#bfff3c]' : 'text-[#6E6E78]'
                      }`}
                    >
                      {val.index}
                    </span>
                    <span className="hidden font-mono text-[10px] tracking-[0.16em] text-[#52525B] lg:inline">
                      {val.en}
                    </span>
                  </div>

                  <div className="pl-3 md:col-span-5 md:pl-0">
                    <h3
                      className={`font-display text-2xl font-black tracking-tight transition-all duration-300 sm:text-3xl lg:text-4xl ${
                        isActive
                          ? 'translate-x-1.5 text-white'
                          : 'text-white/75'
                      }`}
                    >
                      {val.title}
                    </h3>
                  </div>

                  <div className="flex items-center justify-between gap-4 pl-3 md:col-span-5 md:pl-0">
                    <p
                      className={`text-sm leading-relaxed transition-colors ${
                        isActive ? 'text-[#D4D4DC]' : 'text-[#7E7E88]'
                      }`}
                    >
                      {val.summary}
                    </p>
                    <ArrowUpRight
                      className={`h-5 w-5 shrink-0 transition-all duration-300 ${
                        isActive
                          ? 'translate-x-0.5 -translate-y-0.5 text-[#bfff3c]'
                          : 'text-white/15'
                      }`}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
