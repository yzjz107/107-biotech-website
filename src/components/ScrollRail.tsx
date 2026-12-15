import React from 'react';
import { NAV_SECTIONS } from '../data/loreData';

interface ScrollRailProps {
  activeSection: string;
  progress: number;
  onNavigate: (id: string) => void;
}

/**
 * 右侧滚轮叙事遥测轨 + 顶部进度激光线
 * 在沉浸式滚动中持续向访客反馈当前所处章节代码与深度百分比。
 */
export const ScrollRail: React.FC<ScrollRailProps> = ({
  activeSection,
  progress,
  onNavigate,
}) => {
  const pct = Math.min(100, Math.max(0, Math.round(progress * 100)));
  const currentMeta =
    NAV_SECTIONS.find((s) => s.id === activeSection) ?? NAV_SECTIONS[0];

  return (
    <>
      {/* 顶栏下方极细高光进度条 */}
      <div className="pointer-events-none fixed inset-x-0 top-16 z-50 h-[2px] bg-white/[0.04]">
        <div
          className="h-full bg-[#bfff3c] shadow-[0_0_12px_rgba(191,255,60,0.75)] transition-[width] duration-75"
          style={{ width: `${pct}%` }}
        />
      </div>

      {/* 桌面端右侧垂直遥测标尺 */}
      <aside
        aria-label="滚动进度导览"
        className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-4 2xl:flex"
      >
        <div className="font-mono text-[10px] tracking-[0.22em] text-[#8E8E98]">
          <span className="text-[#bfff3c] font-bold">CH.{currentMeta.code}</span>
          <span className="mx-1.5 text-white/25">/</span>
          <span>{String(pct).padStart(3, '0')}%</span>
        </div>

        <div className="flex flex-col items-end gap-2">
          {NAV_SECTIONS.map((sec) => {
            const isActive = sec.id === activeSection;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => onNavigate(sec.id)}
                className="group flex cursor-pointer items-center gap-2.5 py-0.5"
                title={`${sec.code} ${sec.label}`}
              >
                <span
                  className={`font-mono text-[10px] tracking-[0.18em] transition-all ${
                    isActive
                      ? 'translate-x-0 text-[#bfff3c] opacity-100'
                      : 'translate-x-1 text-[#8E8E98] opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                  }`}
                >
                  {sec.label}
                </span>
                <span
                  className={`block h-[2px] transition-all duration-300 ${
                    isActive
                      ? 'w-7 bg-[#bfff3c] shadow-[0_0_8px_rgba(191,255,60,0.8)]'
                      : 'w-2.5 bg-white/25 group-hover:w-5 group-hover:bg-white/70'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </aside>
    </>
  );
};
