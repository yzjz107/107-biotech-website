import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown } from 'lucide-react';
import heroHelix from '../../assets/hero-helix.jpg';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  ready?: boolean;
  onExplore: () => void;
  onOpenTerminal: () => void;
}

const DOCTRINE_TAGS = ['精准研发', '精细打磨', '迭代突破', '安全可控'] as const;
const LINE_ONE_CHARS = ['专', '研', '专', '精'] as const;
const LINE_TWO_BASE = ['力', '求'] as const;
const LINE_TWO_ACCENT = ['突', '破'] as const;

export const HeroSection: React.FC<HeroSectionProps> = ({
  ready = true,
  onExplore,
  onOpenTerminal,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [zDepth, setZDepth] = useState(0);

  // 1) 首屏滚轮视差（独立于入场时机，挂载即就绪）
  useEffect(() => {
    const ctx = gsap.context(() => {
      // 滚轮向下离开首屏时：晶体双螺旋纵深推进、Z 轴刻度联动，强化进入实验深层的空间感
      if (bgRef.current && sectionRef.current) {
        gsap.to(bgRef.current, {
          scale: 1.15,
          yPercent: 8,
          opacity: 0.3,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
            onUpdate: (self) => setZDepth(Number((self.progress * 107).toFixed(1))),
          },
        });
      }

      if (contentRef.current && sectionRef.current) {
        gsap.to(contentRef.current, {
          yPercent: -10,
          opacity: 0.1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: '85% top',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // 2) 电影级分层入场时间轴：与开场加载页揭幕无缝同步，避免动画在遮罩后空跑
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      if (!ready) {
        gsap.set('.hero-bg-img', { opacity: 0, scale: 1.14 });
        gsap.set('.hero-line, .hero-accent-dash', { scaleX: 0 });
        gsap.set(
          '.hero-top-meta, .hero-eyebrow-text, .hero-char, .hero-ghost-id, .hero-zaxis, .hero-bottom-copy, .hero-doctrine-tag',
          { opacity: 0 }
        );
        return;
      }

      const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // 背景晶体双螺旋由暗场散焦平滑合焦显影（独立作用于 img，避免与外层滚轮视差 transform 冲突）
      intro.fromTo(
        '.hero-bg-img',
        {
          opacity: 0,
          scale: 1.14,
          filter: 'blur(12px) brightness(0.42)',
        },
        {
          opacity: 0.95,
          scale: 1,
          filter: 'blur(0px) brightness(1)',
          duration: 1.5,
          ease: 'power3.out',
          clearProps: 'filter',
        },
        0
      );

      // 顶底建筑极细线自左向右平滑绘制
      intro.fromTo(
        '.hero-line',
        { scaleX: 0, transformOrigin: 'left center' },
        {
          scaleX: 1,
          duration: 0.95,
          stagger: 0.14,
          ease: 'expo.out',
          clearProps: 'transform',
        },
        0.1
      );

      // 顶部实体遥测栏轻盈淡入
      intro.fromTo(
        '.hero-top-meta',
        { y: -12, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
          clearProps: 'transform',
        },
        0.14
      );

      // 荧光引导短横线展开 + 学科副标横移淡显
      intro.fromTo(
        '.hero-accent-dash',
        { scaleX: 0, transformOrigin: 'left center' },
        { scaleX: 1, duration: 0.55, ease: 'expo.out', clearProps: 'transform' },
        0.24
      );
      intro.fromTo(
        '.hero-eyebrow-text',
        { x: -16, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.65, clearProps: 'transform' },
        0.28
      );

      // 巨型双行公司口号逐字去模糊雕塑级上浮
      intro.fromTo(
        '.hero-char',
        {
          yPercent: 118,
          opacity: 0,
          filter: 'blur(10px)',
        },
        {
          yPercent: 0,
          opacity: 1,
          filter: 'blur(0px)',
          duration: 0.9,
          stagger: 0.055,
          ease: 'power4.out',
          clearProps: 'transform,filter',
        },
        0.32
      );

      // 「突破」落位时触发克制的酸绿荧光微脉冲，强化品牌记忆锚点
      intro.fromTo(
        '.hero-accent-word',
        { textShadow: '0 0 0px rgba(191,255,60,0)' },
        {
          textShadow: '0 0 38px rgba(191,255,60,0.55)',
          duration: 0.38,
          yoyo: true,
          repeat: 1,
          ease: 'sine.inOut',
          clearProps: 'textShadow',
        },
        0.82
      );

      // 幽灵编号 / 107 与右侧 Z 轴深度标尺依次淡入点亮
      intro.fromTo(
        '.hero-ghost-id',
        { x: -18, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.75, ease: 'power3.out', clearProps: 'transform' },
        0.76
      );

      intro.fromTo(
        '.hero-zaxis',
        { x: 16, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.7, clearProps: 'transform' },
        0.74
      );
      intro.fromTo(
        '.hero-tick',
        { scaleX: 0, transformOrigin: 'right center' },
        {
          scaleX: 1,
          duration: 0.35,
          stagger: 0.045,
          ease: 'power2.out',
          clearProps: 'transform',
        },
        0.8
      );

      // 底部导语与四枚准则微标错峰落位
      intro.fromTo(
        '.hero-bottom-copy',
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.75, stagger: 0.08, clearProps: 'transform' },
        0.84
      );

      intro.fromTo(
        '.hero-doctrine-tag',
        { y: 14, opacity: 0, scale: 0.94 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.55,
          stagger: 0.065,
          ease: 'power3.out',
          clearProps: 'transform',
        },
        0.92
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [ready]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-black/25 pt-16"
    >
      {/* 右侧暗黑晶体双螺旋：lighten 混合使左侧纯黑区域透出三维波浪点阵 */}
      <div
        ref={bgRef}
        className="pointer-events-none absolute inset-0 z-0 will-change-transform"
      >
        <img
          src={heroHelix}
          alt="壹〇七生物科技晶体双螺旋基因模型"
          className="hero-bg-img h-full w-full object-cover object-[80%_center] opacity-95 mix-blend-lighten will-change-transform md:object-right"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-black/25 to-transparent sm:via-black/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/25" />
      </div>

      {/* 顶栏下方极简实体标识横条（参照参考图双端遥测排版） */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 pt-5 sm:px-5 sm:pt-7 lg:px-12">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 font-mono text-[11px] tracking-[0.2em]">
          <div className="hero-top-meta flex flex-wrap items-center gap-3">
            <span className="font-bold text-[#bfff3c]">ENTITY // 107</span>
            <span className="text-white/20">|</span>
            <span className="font-sans text-xs font-medium tracking-[0.12em] text-[#9A9AA3]">
              壹〇七基因工程及生技术有限公司
            </span>
          </div>
          <div className="hero-top-meta hidden text-[10px] tracking-[0.24em] text-[#6E6E78] sm:block">
            FRONTIER LIFE SCIENCES // EST. SECTOR-107
          </div>
        </div>
        <div className="hero-line h-px w-full bg-white/[0.08]" />
      </div>

      {/* 中央主体：大字重错落公司口号「专研专精 / 力求突破」 */}
      <div
        ref={contentRef}
        className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-4 py-8 sm:px-5 sm:py-12 lg:px-12"
      >
        {/* 口号上方极细荧光短横线与英文学科标 */}
        <div className="mb-5 flex items-center gap-3 font-mono text-[10px] tracking-[0.18em] text-[#8E8E98] sm:mb-7 sm:gap-3.5 sm:text-[11px] sm:tracking-[0.24em]">
          <span className="hero-accent-dash inline-block h-[2px] w-7 shrink-0 bg-[#bfff3c]" />
          <span className="hero-eyebrow-text">
            GENETIC ENGINEERING · BIOTECHNOLOGY
          </span>
        </div>

        {/* 巨型错位双行公司口号（逐字裁切浮现） */}
        <div className="relative max-w-5xl select-none">
          <div className="overflow-hidden py-1">
            <h1 className="font-display text-[clamp(2.85rem,11vw,9.8rem)] font-black leading-[1.02] tracking-[-0.03em] text-[#F5F5F7]">
              {LINE_ONE_CHARS.map((ch, idx) => (
                <span key={idx} className="hero-char inline-block">
                  {ch}
                </span>
              ))}
            </h1>
          </div>

          <div className="mt-1 overflow-hidden py-1 sm:mt-2 sm:pl-[clamp(2.5rem,9vw,9.5rem)]">
            <div className="flex flex-wrap items-baseline gap-x-3 sm:gap-x-4">
              <span className="font-display text-[clamp(2.85rem,11vw,9.8rem)] font-black leading-[1.02] tracking-[-0.03em] text-[#F5F5F7]">
                {LINE_TWO_BASE.map((ch, idx) => (
                  <span key={idx} className="hero-char inline-block">
                    {ch}
                  </span>
                ))}
                <span className="hero-accent-word inline-block text-[#bfff3c]">
                  {LINE_TWO_ACCENT.map((ch, idx) => (
                    <span key={idx} className="hero-char inline-block">
                      {ch}
                    </span>
                  ))}
                </span>
              </span>
              <span className="hero-ghost-id font-display text-[clamp(1.4rem,3.2vw,3rem)] font-black italic tracking-[0.06em] text-white/20">
                / 107
              </span>
            </div>
          </div>
        </div>

        {/* 右侧极简 Z 轴深度刻度尺（随滚轮实时变动） */}
        <div
          aria-hidden="true"
          className="hero-zaxis pointer-events-none absolute right-8 top-1/2 hidden -translate-y-1/2 flex-col items-end gap-2 font-mono text-[9px] tracking-[0.2em] text-[#6E6E78] xl:flex"
        >
          <span className="text-[#bfff3c]">
            Z -{zDepth.toFixed(1).padStart(5, '0')}m
          </span>
          <div className="my-2 flex flex-col items-end gap-2.5 border-r border-white/15 pr-2">
            {[0, 1, 2, 3, 4, 5, 6].map((tick) => (
              <span
                key={tick}
                className={`hero-tick block h-px transition-all ${
                  tick === Math.min(6, Math.floor((zDepth / 107) * 7))
                    ? 'w-4 bg-[#bfff3c] shadow-[0_0_8px_rgba(191,255,60,0.8)]'
                    : 'w-2 bg-white/25'
                }`}
              />
            ))}
          </div>
          <span>Z-AXIS</span>
        </div>
      </div>

      {/* 底部极简双端信息条：左侧克制导语 + 右侧四枚准则微标 */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 pb-8 sm:px-5 sm:pb-10 lg:px-12 lg:pb-12">
        <div className="hero-line mb-5 h-px w-full bg-white/[0.08] sm:mb-6" />
        <div className="flex flex-col justify-between gap-6 sm:gap-8 md:flex-row md:items-end">
          <div className="max-w-md space-y-4">
            <p className="hero-bottom-copy text-sm leading-relaxed text-[#8E8E98]">
              探索生命底层逻辑，拒绝粗放扩张。以
              <strong className="mx-1 font-bold text-[#F5F5F7]">基因工程</strong>
              为底层基石，以
              <strong className="mx-1 font-bold text-[#F5F5F7]">生物技术</strong>
              为落地闭环。
            </p>
            <div className="hero-bottom-copy flex flex-wrap items-center gap-x-5 gap-y-3 font-mono text-[11px] tracking-[0.18em]">
              <button
                type="button"
                onClick={onExplore}
                className="group inline-flex cursor-pointer items-center gap-2 font-bold text-[#bfff3c] transition-opacity hover:opacity-80"
              >
                <ChevronDown className="h-3.5 w-3.5 animate-bounce" />
                <span>向下滚动开启叙事</span>
              </button>
              <button
                type="button"
                onClick={onOpenTerminal}
                className="cursor-pointer text-[#6E6E78] transition-colors hover:text-[#F5F5F7]"
              >
                // 接入分级终端
              </button>
            </div>
          </div>

          {/* 右下角四项极细准则标牌（与参考图保持一致的克制克数） */}
          <div className="flex flex-wrap items-center gap-2.5">
            {DOCTRINE_TAGS.map((tag) => (
              <span
                key={tag}
                className="hero-doctrine-tag border border-white/12 bg-black/70 px-3.5 py-2 font-sans text-xs font-medium tracking-[0.14em] text-[#A1A1AA] backdrop-blur-sm transition-colors hover:border-[#bfff3c]/50 hover:text-white"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
