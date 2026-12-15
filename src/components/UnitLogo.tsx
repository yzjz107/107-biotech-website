import React from 'react';

interface UnitLogoProps {
  compact?: boolean;
}

/**
 * 壹〇七生物科技定制几何标志
 * 以双螺旋切面与数字“107”精密格栅为灵感，中心点缀 #bfff3c 生物荧光核。
 */
export const UnitLogo: React.FC<UnitLogoProps> = ({ compact = false }) => {
  return (
    <div className="inline-flex items-center gap-3 select-none">
      <div className="relative flex h-9 w-9 items-center justify-center border border-white/15 bg-black">
        <svg
          viewBox="0 0 36 36"
          fill="none"
          className="h-6 w-6"
          aria-hidden="true"
        >
          {/* 外框定位标尺 */}
          <path d="M2 8V2H8" stroke="rgba(255,255,255,0.4)" strokeWidth="1.2" />
          <path d="M28 2H34V8" stroke="rgba(255,255,255,0.4)" strokeWidth="1.2" />
          <path d="M34 28V34H28" stroke="rgba(255,255,255,0.4)" strokeWidth="1.2" />
          <path d="M8 34H2V28" stroke="rgba(255,255,255,0.4)" strokeWidth="1.2" />
          {/* 抽象 1-0-7 精密骨架 */}
          <path d="M8 11V25" stroke="#F5F5F7" strokeWidth="2.2" />
          <rect
            x="13.5"
            y="11"
            width="8.5"
            height="14"
            stroke="#F5F5F7"
            strokeWidth="2.2"
          />
          <path d="M25 11H30L26.5 25" stroke="#bfff3c" strokeWidth="2.2" />
          {/* 中心基因节点 */}
          <rect x="16.5" y="16.5" width="2.5" height="2.5" fill="#bfff3c" />
        </svg>
      </div>
      {!compact && (
        <div className="flex flex-col leading-none">
          <span className="font-display text-sm font-black tracking-[0.14em] text-[#F5F5F7]">
            壹〇七生物科技
          </span>
          <span className="mt-1 font-mono text-[10px] tracking-[0.22em] text-[#8E8E98]">
            UNIT 107 // BIOTECH
          </span>
        </div>
      )}
    </div>
  );
};
