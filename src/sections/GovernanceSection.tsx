import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ShieldAlert, RotateCw, CheckCircle2 } from 'lucide-react';
import { GOVERNANCE_SYSTEMS, SAFETY_LOOP } from '../data/loreData';
import { Footer } from '../components/Footer';

gsap.registerPlugin(ScrollTrigger);

interface GovernanceSectionProps {
  onOpenTerminal: () => void;
  onNavigate: (id: string) => void;
}

export const GovernanceSection: React.FC<GovernanceSectionProps> = ({
  onOpenTerminal,
  onNavigate,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const giantRef = useRef<HTMLDivElement>(null);
  const [activeSafetyIdx, setActiveSafetyIdx] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.gov-item', {
        y: 28,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
        },
      });

      // 结语巨型大字随滚轮产生微尺度扩张与张力
      if (giantRef.current) {
        gsap.fromTo(
          giantRef.current,
          { scale: 0.92, opacity: 0.25 },
          {
            scale: 1,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: giantRef.current,
              start: 'top 88%',
              end: 'top 35%',
              scrub: 0.6,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="governance"
      ref={sectionRef}
      className="relative border-t border-white/10 bg-black/28"
    >
      {/* 创新排版 A：非对称粘性左栏 + 右侧建筑级无框审计台账（替代传统 4 卡片） */}
      <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-5 sm:py-24 lg:px-12 lg:py-40">
        <div className="grid items-start gap-10 sm:gap-14 lg:grid-cols-12 lg:gap-16">
          {/* 左侧粘性声明锚点：留足顶距避免紧贴固定导航栏 */}
          <div className="gov-item lg:sticky lg:top-32 lg:col-span-5">
            <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs tracking-[0.18em] sm:gap-3 sm:tracking-[0.22em]">
              <span className="bg-[#bfff3c] px-2 py-0.5 font-black text-black">
                CH.07
              </span>
              <span className="font-bold text-[#F5F5F7]">管理与生物安全</span>
              <span className="text-[#6E6E78]">// GOVERNANCE</span>
            </div>
            <h2 className="mt-5 font-display text-3xl font-black leading-[1.05] tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl">
              以严密制度，
              <br />
              <span className="text-[#bfff3c]">守卫科学底线</span>
            </h2>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-[#8E8E98]">
              安全是生物科研的绝对底线。全周期闭环留痕，杜绝流程漏洞与技术风险。
            </p>

            <div className="mt-10 inline-flex items-center gap-3 border border-white/12 bg-[#070709] px-4 py-3 font-mono text-[11px] tracking-[0.18em]">
              <CheckCircle2 className="h-4 w-4 text-[#bfff3c]" />
              <span className="text-white font-bold">4 / 4 精细化管理制度运行中</span>
            </div>
          </div>

          {/* 右侧无框精密审计刻痕台账 */}
          <div className="divide-y divide-white/12 border-y border-white/12 lg:col-span-7">
            {GOVERNANCE_SYSTEMS.map((sys, idx) => (
              <div
                key={sys.code}
                className="gov-item group relative flex flex-col justify-between gap-4 py-9 transition-colors hover:bg-white/[0.015] sm:flex-row sm:items-center sm:px-4"
              >
                <div className="flex items-start gap-5">
                  <span className="mt-1.5 h-2.5 w-2.5 shrink-0 border border-[#bfff3c] bg-black transition-colors group-hover:bg-[#bfff3c]" />
                  <div>
                    <div className="font-mono text-[10px] tracking-[0.22em] text-[#bfff3c]">
                      {sys.code} // {sys.en}
                    </div>
                    <h3 className="mt-2 font-display text-2xl font-black text-white sm:text-3xl">
                      {sys.title}
                    </h3>
                    <p className="mt-2.5 max-w-md text-sm leading-relaxed text-[#8E8E98]">
                      {sys.desc}
                    </p>
                  </div>
                </div>
                <span className="hidden font-display text-6xl font-black leading-none text-white/[0.06] transition-colors group-hover:text-[#bfff3c]/25 sm:block">
                  0{idx + 1}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 创新排版 B：无框连续脉冲生物安全闭环轨道（彻底告别下方又一行四卡片） */}
        <div className="gov-item mt-16 border-t border-white/10 pt-12 sm:mt-24 sm:pt-16 lg:mt-28">
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4 sm:mb-14">
            <div className="flex items-center gap-2.5 font-mono text-xs font-bold tracking-[0.22em] text-[#bfff3c]">
              <ShieldAlert className="h-4 w-4" />
              <span>CLOSED-LOOP BIOSAFETY // 全维度生物安全闭环轨道</span>
            </div>
            <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-[#7E7E88]">
              <RotateCw className="h-3.5 w-3.5 text-[#bfff3c]" />
              <span>实验安全 · 人员安全 · 环境安全 · 技术安全</span>
            </div>
          </div>

          {/* 连续激光导轨 + 四个可交互悬停节点 */}
          <div className="relative">
            {/* 桌面端贯通全幅的激光脉冲轨 */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-0 right-0 top-5 hidden h-px bg-white/15 md:block"
            >
              <div
                className="h-full bg-[#bfff3c] shadow-[0_0_12px_rgba(191,255,60,0.8)] transition-all duration-500"
                style={{
                  width: `${((activeSafetyIdx + 1) / SAFETY_LOOP.length) * 100}%`,
                }}
              />
            </div>

            <div className="grid gap-7 sm:grid-cols-2 md:grid-cols-4 md:gap-8">
              {SAFETY_LOOP.map((item, idx) => {
                const isActive = idx === activeSafetyIdx;
                const isReached = idx <= activeSafetyIdx;
                return (
                  <button
                    key={item.step}
                    type="button"
                    onMouseEnter={() => setActiveSafetyIdx(idx)}
                    onClick={() => setActiveSafetyIdx(idx)}
                    className="group relative cursor-pointer text-left"
                  >
                    {/* 轨道节点 */}
                    <div className="mb-6 flex items-center gap-3">
                      <span
                        className={`relative z-10 flex h-10 w-10 items-center justify-center border font-mono text-xs font-black transition-all ${
                          isActive
                            ? 'border-[#bfff3c] bg-[#bfff3c] text-black shadow-[0_0_24px_rgba(191,255,60,0.45)]'
                            : isReached
                              ? 'border-[#bfff3c]/60 bg-black text-[#bfff3c]'
                              : 'border-white/20 bg-black text-[#7E7E88]'
                        }`}
                      >
                        {item.step}
                      </span>
                      <span className="font-mono text-[10px] tracking-[0.2em] text-[#6E6E78]">
                        {item.en}
                      </span>
                    </div>

                    <h4
                      className={`font-display text-2xl font-black transition-colors ${
                        isActive ? 'text-[#bfff3c]' : 'text-white'
                      }`}
                    >
                      {item.title}
                    </h4>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#8E8E98]">
                      {item.desc}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* 未来愿景与巨型排版结语 */}
      <div className="relative overflow-hidden border-t border-white/10 bg-[#040406]/32 px-4 py-16 sm:px-5 sm:py-28 lg:px-12 lg:py-44">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#bfff3c]/60 to-transparent" />

        <div className="mx-auto max-w-[1440px]">
          <div className="grid gap-8 sm:gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <div className="font-mono text-xs font-bold tracking-[0.22em] text-[#bfff3c]">
                VISION &amp; FUTURE // 发展愿景
              </div>
              <h3 className="mt-4 font-display text-2xl font-black leading-tight text-white sm:text-4xl">
                高端精细化生物科技领域的创新引领者
              </h3>
            </div>
            <div className="text-sm leading-relaxed text-[#9A9AA3] sm:text-base lg:col-span-6">
              <p>
                不追逐浮躁红利，不参与同质化竞争。严守安全底线，持续迭代基因工程与生物技术双轮体系，以硬核原创赋能生命科学长远进阶。
              </p>
            </div>
          </div>

          {/* 巨型结语视觉锚点（克制留白，直接过渡至下方暗黑仪器页脚） */}
          <div
            ref={giantRef}
            className="mt-16 border-t border-white/12 pt-14 text-center will-change-transform sm:mt-24 sm:pt-28"
          >
            <div className="font-mono text-[10px] tracking-[0.16em] text-[#8E8E98] sm:text-[11px] sm:tracking-[0.34em]">
              UNIT 107 GENETIC ENGINEERING &amp; BIOTECHNOLOGY CO., LTD.
            </div>
            <div className="mt-4 font-display text-[clamp(2.2rem,9vw,8.4rem)] font-black leading-[1.04] tracking-[-0.04em] text-white sm:mt-5 sm:leading-[0.98]">
              专研专精<span className="text-[#bfff3c]">，</span>力求突破
            </div>
          </div>
        </div>
      </div>

      {/* 全新建筑级暗黑仪器页脚 */}
      <Footer onNavigate={onNavigate} onOpenTerminal={onOpenTerminal} />
    </section>
  );
};
