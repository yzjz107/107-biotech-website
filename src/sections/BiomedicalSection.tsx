import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FlaskConical, Cpu, Sparkles } from 'lucide-react';
import { PHARMA_PIPELINE, INSTRUMENT_CATEGORIES } from '../data/loreData';
import { PointCloudInstrumentCanvas } from '../components/PointCloudInstrumentCanvas';
import bioReagent from '../../assets/bio-reagent.jpg';

gsap.registerPlugin(ScrollTrigger);

export const BiomedicalSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const reagentImgRef = useRef<HTMLImageElement>(null);
  const instrumentPinRef = useRef<HTMLDivElement>(null);
  const pinTriggerRef = useRef<ScrollTrigger | null>(null);
  const [activeInstrument, setActiveInstrument] = useState(0);
  const [instrumentProgress, setInstrumentProgress] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (reagentImgRef.current) {
        gsap.fromTo(
          reagentImgRef.current,
          { scale: 1.12, yPercent: -4 },
          {
            scale: 1.0,
            yPercent: 4,
            ease: 'none',
            scrollTrigger: {
              trigger: reagentImgRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      gsap.from('.biomed-fade', {
        y: 30,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
        },
      });
    }, sectionRef);

    // PC 与移动端均保留五阶段锁屏滚轮步进点云蓝图，移动端缩短滚动行程至 200% 适配单手滑屏
    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      const pinCtx = gsap.context(() => {
        pinTriggerRef.current = ScrollTrigger.create({
          trigger: instrumentPinRef.current,
          start: 'top top',
          end: '+=290%',
          pin: true,
          scrub: 0.4,
          anticipatePin: 1,
          onUpdate: (self) => {
            setInstrumentProgress(self.progress);
            const idx = Math.min(
              INSTRUMENT_CATEGORIES.length - 1,
              Math.floor(self.progress * INSTRUMENT_CATEGORIES.length)
            );
            setActiveInstrument(idx);
          },
        });
      }, instrumentPinRef);

      return () => {
        pinTriggerRef.current = null;
        pinCtx.revert();
      };
    });

    mm.add('(max-width: 1023px)', () => {
      const pinCtx = gsap.context(() => {
        pinTriggerRef.current = ScrollTrigger.create({
          trigger: instrumentPinRef.current,
          start: 'top top',
          end: '+=200%',
          pin: true,
          scrub: 0.3,
          anticipatePin: 1,
          onUpdate: (self) => {
            setInstrumentProgress(self.progress);
            const idx = Math.min(
              INSTRUMENT_CATEGORIES.length - 1,
              Math.floor(self.progress * INSTRUMENT_CATEGORIES.length)
            );
            setActiveInstrument(idx);
          },
        });
      }, instrumentPinRef);

      return () => {
        pinTriggerRef.current = null;
        pinCtx.revert();
      };
    });

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  // 点击任意器械步骤时联动滚动至对应锁屏位置，保持与滚轮叙事状态一致
  const handleSelectInstrument = (idx: number) => {
    setActiveInstrument(idx);
    const st = pinTriggerRef.current;
    if (st) {
      const targetProgress = (idx + 0.12) / INSTRUMENT_CATEGORIES.length;
      const targetY = st.start + (st.end - st.start) * targetProgress;
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    } else {
      setInstrumentProgress((idx + 1) / INSTRUMENT_CATEGORIES.length);
    }
  };

  return (
    <section
      id="biomedical"
      ref={sectionRef}
      className="relative border-t border-white/10 bg-black/28"
    >
      {/* 上半部：章节标头与 01 生物药品单元 */}
      <div className="mx-auto max-w-[1440px] px-4 pb-14 pt-16 sm:px-5 sm:pb-20 sm:pt-24 lg:px-12 lg:pb-24 lg:pt-40">
        <div className="biomed-fade mb-12 grid gap-6 sm:mb-20 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs tracking-[0.18em] sm:gap-3 sm:tracking-[0.22em]">
              <span className="bg-[#bfff3c] px-2 py-0.5 font-black text-black">
                CH.05
              </span>
              <span className="font-bold text-[#F5F5F7]">
                核心业务板块 II-B // 生物医疗体系
              </span>
              <span className="text-[#6E6E78]">BIO-MEDICAL TRANSLATION</span>
            </div>
            <h2 className="mt-4 font-display text-3xl font-black leading-[1.04] tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl">
              从实验室试剂到<span className="text-[#bfff3c]">精密医疗器械</span>
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p className="text-sm leading-relaxed text-[#8E8E98]">
              下设<strong className="text-white">生物药品</strong>与<strong className="text-white">生物器械</strong>两大单元，将自主基因成果转化为高价值医疗产出。
            </p>
          </div>
        </div>

        {/* 单元 01：生物药品单元（搭配微流控芯片与玻璃安瓿实拍） */}
        <div className="biomed-fade grid overflow-hidden border border-white/12 bg-[#070709] lg:grid-cols-12">
          <div className="relative min-h-[240px] overflow-hidden bg-black sm:min-h-[340px] lg:col-span-6">
            <img
              ref={reagentImgRef}
              src={bioReagent}
              alt="壹〇七生物科技高端生物试剂安瓿与微流控芯片"
              className="h-full w-full object-cover object-center will-change-transform"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />
            <div className="absolute left-5 top-5 border border-white/15 bg-black/75 px-3 py-1.5 font-mono text-[10px] tracking-[0.2em] text-[#bfff3c] backdrop-blur-sm">
              UNIT II.B-1 // MICROFLUIDIC &amp; REAGENTS
            </div>
          </div>

          <div className="flex flex-col justify-between p-5 sm:p-10 lg:col-span-6 lg:p-12">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs font-bold tracking-[0.2em] text-[#bfff3c]">
                <FlaskConical className="h-4 w-4" />
                <span>01 // 生物药品单元</span>
              </div>
              <h3 className="mt-3 font-display text-3xl font-black text-white sm:text-4xl">
                生物制剂与科研专用试剂
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#9A9AA3]">
                基于代谢、免疫与修复原理研发高端制剂与科研试剂，内部全链配套并对外合规输出。
              </p>

              {/* 四大核心品类以极简标签排布，避免重复卡片感 */}
              <div className="mt-6 flex flex-wrap gap-2.5">
                {[
                  '高端生物制剂',
                  '功能性生物药品',
                  '科研专用生物试剂',
                  '生物调理制剂',
                ].map((cat) => (
                  <span
                    key={cat}
                    className="border border-white/12 bg-black px-3.5 py-2 text-xs font-bold text-[#F5F5F7]"
                  >
                    <span className="mr-2 text-[#bfff3c]">▪</span>
                    {cat}
                  </span>
                ))}
              </div>
            </div>

            {/* 七步标准化制药管控流 */}
            <div className="mt-8 border-t border-white/10 pt-6">
              <div className="mb-3 font-mono text-[10px] tracking-[0.2em] text-[#6E6E78]">
                7-STAGE PHARMA PIPELINE // 标准化制药链路
              </div>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
                {PHARMA_PIPELINE.map((stage) => (
                  <div
                    key={stage.step}
                    className="border border-white/10 bg-black p-2.5 transition-colors hover:border-[#bfff3c]"
                  >
                    <div className="font-mono text-[9px] text-[#bfff3c]">
                      {stage.step}
                    </div>
                    <div className="mt-1 text-[11px] font-bold text-white">
                      {stage.name}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 单元 02：锁定式全屏五阶段滚轮叙事 — 点云平面图设施演进（全端锁屏） */}
      <div
        ref={instrumentPinRef}
        className="relative flex min-h-[100svh] flex-col justify-center border-t border-white/10 bg-[#040406]/36 px-4 pb-6 pt-20 sm:px-5 sm:pb-10 sm:pt-24 lg:min-h-screen lg:px-12 lg:py-24"
      >
        <div className="mx-auto w-full max-w-[1440px]">
          {/* 顶部锁定进度条与标题 */}
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3 border-b border-white/10 pb-4 sm:mb-8 sm:pb-6 lg:mb-10">
            <div>
              <div className="flex items-center gap-2 font-mono text-[11px] font-bold tracking-[0.18em] text-[#bfff3c] sm:text-xs sm:tracking-[0.2em]">
                <Cpu className="h-4 w-4" />
                <span>02 // 生物器械单元 · 滚轮步进点云蓝图</span>
              </div>
              <h3 className="mt-1.5 font-display text-2xl font-black text-white sm:mt-2 sm:text-4xl lg:text-5xl">
                全链条自研与定制生物器械
              </h3>
            </div>

            <div className="flex items-center gap-3 font-mono text-xs sm:gap-4">
              <span className="text-[#8E8E98]">
                STEP{' '}
                <strong className="text-[#bfff3c]">
                  0{activeInstrument + 1}
                </strong>{' '}
                / 05
              </span>
              <div className="h-[2px] w-24 bg-white/10 sm:w-32">
                <div
                  className="h-full bg-[#bfff3c] transition-[width] duration-150"
                  style={{
                    width: `${Math.max(
                      ((activeInstrument + 1) / INSTRUMENT_CATEGORIES.length) * 100,
                      instrumentProgress * 100
                    )}%`,
                  }}
                />
              </div>
            </div>
          </div>

          <div className="grid items-stretch gap-5 sm:gap-6 lg:grid-cols-12 lg:gap-10">
            {/* 移动端紧凑锁屏步进面板（避免 5 项垂直展开撑出 100svh 锁屏舞台） */}
            <div className="order-2 space-y-3 lg:hidden">
              <div className="grid grid-cols-5 gap-1.5">
                {INSTRUMENT_CATEGORIES.map((ins, idx) => {
                  const isActive = idx === activeInstrument;
                  const isPassed = idx < activeInstrument;
                  return (
                    <button
                      key={ins.code}
                      type="button"
                      onClick={() => handleSelectInstrument(idx)}
                      className={`cursor-pointer border py-2 font-mono text-[10px] font-bold tracking-wider transition-colors ${
                        isActive
                          ? 'border-[#bfff3c] bg-[#bfff3c] text-black'
                          : isPassed
                            ? 'border-[#bfff3c]/45 bg-[#bfff3c]/10 text-[#bfff3c]'
                            : 'border-white/12 bg-black/70 text-[#7E7E88]'
                      }`}
                    >
                      0{idx + 1}
                    </button>
                  );
                })}
              </div>

              <div className="border border-[#bfff3c]/40 bg-[#0A0C08]/90 p-4">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-mono text-[10px] font-bold tracking-[0.18em] text-[#bfff3c]">
                    {INSTRUMENT_CATEGORIES[activeInstrument].code}
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.16em] text-[#bfff3c]">
                    ACTIVE · SCROLL LOCK
                  </span>
                </div>
                <div className="mt-1 font-display text-lg font-black text-white">
                  {INSTRUMENT_CATEGORIES[activeInstrument].name}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
                  {INSTRUMENT_CATEGORIES[activeInstrument].spec}
                </p>
              </div>
            </div>

            {/* 桌面端：五阶段垂直进度轨道（原样保留 PC 端设计） */}
            <div className="hidden flex-col justify-between lg:order-1 lg:col-span-5 lg:flex">
              <p className="mb-6 text-sm leading-relaxed text-[#8E8E98]">
                随滚轮推进依次检视五大核心设施平面点云，全链走完后无缝进入下一章节。
              </p>

              <div className="relative space-y-2 border-l border-white/12 pl-5">
                {INSTRUMENT_CATEGORIES.map((ins, idx) => {
                  const isActive = idx === activeInstrument;
                  const isPassed = idx < activeInstrument;
                  return (
                    <button
                      key={ins.code}
                      type="button"
                      onClick={() => handleSelectInstrument(idx)}
                      className={`group relative block w-full cursor-pointer py-3.5 text-left transition-all ${
                        isActive ? 'opacity-100' : 'opacity-45 hover:opacity-80'
                      }`}
                    >
                      {/* 左侧轨道节点指示点 */}
                      <span
                        className={`absolute -left-[24.5px] top-5 h-2 w-2 rounded-full border transition-all ${
                          isActive
                            ? 'scale-125 border-[#bfff3c] bg-[#bfff3c] shadow-[0_0_12px_rgba(191,255,60,0.85)]'
                            : isPassed
                              ? 'border-[#bfff3c]/70 bg-[#bfff3c]/40'
                              : 'border-white/30 bg-black'
                        }`}
                      />

                      <div className="flex items-baseline justify-between gap-3">
                        <div className="flex items-baseline gap-3">
                          <span
                            className={`font-mono text-[11px] font-bold tracking-[0.18em] ${
                              isActive ? 'text-[#bfff3c]' : 'text-[#6E6E78]'
                            }`}
                          >
                            {ins.code}
                          </span>
                          <span
                            className={`font-display font-black tracking-tight transition-all ${
                              isActive
                                ? 'text-xl text-white sm:text-2xl'
                                : 'text-base text-[#D4D4DC]'
                            }`}
                          >
                            {ins.name}
                          </span>
                        </div>
                        <span className="font-mono text-[10px] tracking-[0.16em] text-[#6E6E78]">
                          {isActive ? 'ACTIVE' : isPassed ? 'DONE' : 'WAIT'}
                        </span>
                      </div>

                      {isActive && (
                        <p className="mt-2 pl-12 text-xs leading-relaxed text-[#A1A1AA]">
                          {ins.spec}
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 右侧：820 枚激光扫描点云实时平面蓝图画布 */}
            <div className="order-1 h-[36svh] min-h-[240px] sm:h-[42svh] lg:order-2 lg:col-span-7 lg:h-auto">
              <PointCloudInstrumentCanvas
                activeIndex={activeInstrument}
                progress={instrumentProgress}
              />
            </div>
          </div>
        </div>
      </div>

      {/* 板块协同赋能通栏收尾 */}
      <div className="border-t border-white/10 bg-black/32 px-5 py-16 lg:px-12">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-6 border-l-2 border-[#bfff3c] pl-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 font-mono text-[11px] font-bold tracking-[0.2em] text-[#bfff3c]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>CLOSED-LOOP SYNERGY // 协同赋能</span>
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-[#D4D4DC] sm:text-base">
              收容护航安全，医疗转化价值，协同支撑公开诊疗与
              <strong className="text-[#bfff3c]">专项生化疗治</strong>
              配套运维。
            </p>
          </div>
          <div className="shrink-0 font-mono text-xs font-bold tracking-[0.18em] text-[#bfff3c]">
            GENETICS ⇄ CONTAINMENT ⇄ MEDICAL
          </div>
        </div>
      </div>
    </section>
  );
};
