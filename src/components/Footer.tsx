import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Lock,
  Terminal,
} from 'lucide-react';
import { NAV_SECTIONS } from '../data/loreData';
import { UnitLogo, Unit107DigitsMark } from './UnitLogo';

interface FooterProps {
  onNavigate: (id: string) => void;
  onOpenTerminal: () => void;
}

const SECTOR_LINKS = [
  { code: 'I.A', label: '基因分解工程', target: 'gene-engineering' },
  { code: 'I.B', label: '基因重组工程', target: 'gene-engineering' },
  { code: 'II.A', label: '生物收容体系', target: 'containment' },
  { code: 'II.B', label: '生物药品与器械', target: 'biomedical' },
  { code: 'BASE', label: '五大独立实验专区', target: 'facility' },
] as const;

const CONTACT_EMAIL = 'research@unit107-bio.cn';

/**
 * 暗黑建筑仪器风页脚
 * 采用“顶部实时遥测条 + 四栏无框瑞士索引 + 底部鼠标聚光巨幅字标”三段式结构，
 * 作为全站 Scrollytelling 叙事的视觉终章，强化硬核、精密与世界观沉浸感。
 */
export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenTerminal,
}) => {
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const [clock, setClock] = useState<string>('--:--:--');
  const [copied, setCopied] = useState(false);

  // 实时跳动的实验室标准时钟，营造生物设施持续运行中的在场感
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, '0');
      const mm = String(now.getMinutes()).padStart(2, '0');
      const ss = String(now.getSeconds()).padStart(2, '0');
      setClock(`${hh}:${mm}:${ss}`);
    };
    updateClock();
    const timer = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
    } catch {
      // 剪贴板受限时依然反馈点击状态，避免报错
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  // 在底部巨幅字标区追踪光标坐标，驱动暗场酸绿探照灯反射效果
  const handleWordmarkMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = wordmarkRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--fx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--fy', `${e.clientY - rect.top}px`);
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/15 bg-[#020203]/45 text-[#F5F5F7]">
      {/* 顶部实时系统遥测状态条 */}
      <div className="border-b border-white/10 bg-black/90">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-5 py-4 font-mono text-[11px] tracking-[0.18em] lg:px-12">
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-2 font-bold text-[#bfff3c]">
              <span className="signal-dot h-2 w-2 rounded-full bg-[#bfff3c]" />
              ALL SECTORS NOMINAL
            </span>
            <span className="hidden text-white/20 sm:inline">|</span>
            <span className="hidden text-[#7E7E88] sm:inline">
              LAB CLOCK // <strong className="text-[#D4D4DC]">{clock} CST</strong>
            </span>
            <span className="hidden text-white/20 md:inline">|</span>
            <span className="hidden text-[#7E7E88] md:inline">
              SEAL INTEGRITY <strong className="text-[#bfff3c]">99.9994%</strong>
            </span>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('hero')}
            className="group inline-flex cursor-pointer items-center gap-2 text-[#A1A1AA] transition-colors hover:text-[#bfff3c]"
          >
            <span>BACK TO TOP</span>
            <span className="flex h-6 w-6 items-center justify-center border border-white/15 transition-colors group-hover:border-[#bfff3c] group-hover:bg-[#bfff3c] group-hover:text-black">
              <ArrowUp className="h-3.5 w-3.5" />
            </span>
          </button>
        </div>
      </div>

      {/* 中段：四栏建筑级瑞士极简网格（无卡片框，纯极细线分割与大留白） */}
      <div className="mx-auto max-w-[1440px] px-5 lg:px-12">
        <div className="grid divide-y divide-white/10 lg:grid-cols-12 lg:divide-x lg:divide-y-0">
          {/* 栏 1：品牌主体 + 接入终端按钮 + 物理分区坐标 */}
          <div className="flex flex-col justify-between py-9 lg:col-span-5 lg:py-16 lg:pr-12">
            <div>
              <UnitLogo />
              <p className="mt-6 max-w-sm text-sm leading-relaxed text-[#8E8E98]">
                深耕基因工程与生物技术双轮体系，以专精科研探索生命底层逻辑，以严密制度守护生物安全底线。
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onOpenTerminal}
                  className="group inline-flex cursor-pointer items-center gap-2.5 bg-[#bfff3c] px-5 py-3 font-sans text-xs font-black tracking-[0.16em] text-black transition-all hover:bg-[#d1ff73]"
                >
                  <Terminal className="h-3.5 w-3.5" />
                  <span>接入科研合作终端</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </button>

                <button
                  type="button"
                  onClick={onOpenTerminal}
                  className="inline-flex cursor-pointer items-center gap-2 border border-white/15 px-4 py-3 font-mono text-[10px] font-bold tracking-[0.16em] text-[#9A9AA3] transition-colors hover:border-[#bfff3c]/60 hover:text-[#bfff3c]"
                >
                  <Lock className="h-3 w-3 text-[#bfff3c]" />
                  <span>SECTOR-X 分区索引</span>
                </button>
              </div>
            </div>

            <div className="mt-10 font-mono text-[10px] tracking-[0.2em] text-[#52525B]">
              ENTITY // 107 · ISOLATED BIO-RESEARCH COMPLEX · ZONE 01–05
            </div>
          </div>

          {/* 栏 2：站点章节索引 */}
          <div className="py-8 lg:col-span-2 lg:px-8 lg:py-16">
            <div className="mb-5 font-mono text-[10px] font-bold tracking-[0.24em] text-[#bfff3c] lg:mb-6">
              INDEX // 导航
            </div>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-3 lg:block lg:space-y-3">
              {NAV_SECTIONS.map((sec) => (
                <li key={sec.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(sec.id)}
                    className="group flex w-full cursor-pointer items-center justify-between text-left text-xs text-[#9A9AA3] transition-colors hover:text-white"
                  >
                    <span className="flex items-center gap-2.5">
                      <span className="font-mono text-[10px] text-[#52525B] transition-colors group-hover:text-[#bfff3c]">
                        {sec.code}
                      </span>
                      <span className="font-bold tracking-wide">{sec.label}</span>
                    </span>
                    <ArrowUpRight className="h-3 w-3 opacity-0 transition-all group-hover:opacity-100 group-hover:text-[#bfff3c]" />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* 栏 3：业务单元快捷入口 */}
          <div className="py-8 lg:col-span-2 lg:px-8 lg:py-16">
            <div className="mb-5 font-mono text-[10px] font-bold tracking-[0.24em] text-[#bfff3c] lg:mb-6">
              SECTORS // 板块
            </div>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-3.5 lg:block lg:space-y-3.5">
              {SECTOR_LINKS.map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.target)}
                    className="group flex w-full cursor-pointer flex-col text-left transition-colors"
                  >
                    <span className="font-mono text-[9px] tracking-[0.2em] text-[#52525B] transition-colors group-hover:text-[#bfff3c]">
                      {item.code}
                    </span>
                    <span className="mt-0.5 text-xs font-bold text-[#A1A1AA] transition-colors group-hover:text-white">
                      {item.label}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* 栏 4：合规管控与科研信道 */}
          <div className="flex flex-col justify-between py-8 lg:col-span-3 lg:py-16 lg:pl-10">
            <div>
              <div className="mb-6 font-mono text-[10px] font-bold tracking-[0.24em] text-[#bfff3c]">
                PROTOCOLS // 信道与合规
              </div>

              <div className="divide-y divide-white/10 border-y border-white/10 text-xs">
                <div className="flex items-center justify-between py-3">
                  <span className="text-[#6E6E78]">公开范围</span>
                  <span className="font-bold text-[#E4E4EA]">民用科研 · 生物医疗</span>
                </div>
                <div className="flex items-center justify-between py-3">
                  <span className="text-[#6E6E78]">专项管控</span>
                  <span className="font-bold text-[#bfff3c]">独立分区 · 分级运维</span>
                </div>
                <div className="flex items-center justify-between py-3">
                  <span className="text-[#6E6E78]">合规准则</span>
                  <span className="font-bold text-[#E4E4EA]">全周期留痕校验</span>
                </div>
              </div>

              {/* 一键复制科研对接邮箱 */}
              <div className="mt-6">
                <div className="mb-2 font-mono text-[10px] tracking-[0.2em] text-[#6E6E78]">
                  ENCRYPTED CHANNEL // 科研合作信道
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="group flex w-full cursor-pointer items-center justify-between border border-white/12 bg-black px-4 py-3 font-mono text-xs text-[#E4E4EA] transition-colors hover:border-[#bfff3c]"
                  title="点击复制科研合作邮箱"
                >
                  <span className="truncate">{CONTACT_EMAIL}</span>
                  <span className="ml-3 flex shrink-0 items-center gap-1 text-[10px] font-bold text-[#bfff3c]">
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>COPIED</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 opacity-70 transition-opacity group-hover:opacity-100" />
                        <span className="hidden sm:inline">COPY</span>
                      </>
                    )}
                  </span>
                </button>
              </div>
            </div>

            <div className="mt-8 font-mono text-[10px] tracking-[0.18em] text-[#52525B]">
              CLEARANCE: LEVEL-01 PUBLIC PORTAL
            </div>
          </div>
        </div>
      </div>

      {/* 视觉终章：通栏巨幅光斑响应字标（Dark Mode Design 经典建筑级收尾） */}
      <div
        ref={wordmarkRef}
        onMouseMove={handleWordmarkMove}
        className="group relative border-t border-white/10 bg-black/40 px-4 pt-10 pb-8 select-none overflow-hidden"
      >
        {/* 跟随光标移动的克制酸绿暗场辉光 */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background:
              'radial-gradient(520px circle at var(--fx, 50%) var(--fy, 50%), rgba(191,255,60,0.12), transparent 62%)',
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1440px]">
          <div className="flex items-baseline justify-between font-mono text-[10px] tracking-[0.26em] text-[#52525B]">
            <span>GENETIC ENGINEERING &amp; BIOTECHNOLOGY</span>
            <span className="hidden sm:inline text-[#bfff3c]/70">
              专研专精 · 力求突破
            </span>
          </div>

          <div className="mt-2 flex items-end justify-between gap-4 overflow-hidden">
            <span className="font-display text-[clamp(2.8rem,15.2vw,14.8rem)] font-black leading-[0.86] tracking-[-0.05em] text-white/[0.08] transition-colors duration-500 group-hover:text-white/[0.14]">
              UNIT
            </span>
            <Unit107DigitsMark
              className="h-[clamp(2.2rem,11.6vw,11.2rem)] w-auto shrink-0 text-[#bfff3c] opacity-85 transition-opacity duration-500 group-hover:opacity-100"
              aria-label="107"
            />
          </div>

          {/* 极底版权与系统编号线 */}
          <div className="mt-8 flex flex-col justify-between gap-2 border-t border-white/[0.08] pt-5 font-mono text-[10px] tracking-[0.18em] text-[#52525B] sm:flex-row sm:items-center">
            <span>© 壹〇七基因工程及生技术有限公司 · ALL RIGHTS RESERVED</span>
            <span className="text-[#7E7E88]">
              PUBLIC PORTAL v3.0 // 严守科研规范与生物安全底线
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
