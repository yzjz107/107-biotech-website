import React from 'react';

interface UnitLogoProps {
  compact?: boolean;
}

interface LogoMarkProps {
  className?: string;
  'aria-label'?: string;
}

/**
 * 矢量化 107 数字图案（从官方 Logo 原图精确提取）
 */
export const Unit107DigitsMark: React.FC<LogoMarkProps> = ({
  className = 'h-6 w-auto',
  'aria-label': ariaLabel,
}) => (
  <svg
    viewBox="391 458 393 175"
    fill="none"
    className={className}
    role={ariaLabel ? 'img' : undefined}
    aria-label={ariaLabel}
    aria-hidden={ariaLabel ? undefined : true}
  >
    <g
      stroke="currentColor"
      strokeWidth="5.2"
      strokeLinejoin="miter"
      strokeLinecap="butt"
      fill="none"
    >
      <polyline points="437.5,461.4 487.0,461.4 487.0,629.7 437.5,629.7 437.5,466.5" />
      <line x1="487" y1="629.7" x2="537.5" y2="629.7" />
      <polygon points="537.5,461.4 683.2,461.4 683.2,581.2 634.5,629.7 537.5,629.7" />
      <line x1="586" y1="461.4" x2="586" y2="629.7" />
      <polyline points="683.2,461.4 781.0,461.4 781.0,582.5" />
      <line x1="734.2" y1="461.4" x2="734.2" y2="582.5" />
    </g>
    <g fill="currentColor">
      <polygon points="437.5,458.8 489.6,458.8 489.6,534.5 434.9,580.8 434.9,468.0 397.4,502.2 393.2,498.6" />
      <rect x="535" y="458.8" width="53.6" height="173.5" />
      <polygon points="731.6,581.0 783.6,536.0 783.6,584.5 734.5,632.3 676.0,632.3" />
    </g>
  </svg>
);

/**
 * 壹〇七生物科技完整矢量化 Logo（二十面体 + 定位圆点 + 107 字标）
 */
export const Unit107LogoMark: React.FC<LogoMarkProps> = ({
  className = 'h-6 w-auto',
  'aria-label': ariaLabel,
}) => (
  <svg
    viewBox="189 458 595 183"
    fill="none"
    className={className}
    role={ariaLabel ? 'img' : undefined}
    aria-label={ariaLabel}
    aria-hidden={ariaLabel ? undefined : true}
  >
    <g
      fill="none"
      stroke="currentColor"
      strokeWidth="5.2"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <polygon points="263,467.8 334,508.2 334,589.6 263,629.9 192.2,589.6 192.2,508.2" />
      <polygon points="263,514.8 232.3,565.3 293.7,565.3" />
      <line x1="263" y1="467.8" x2="263" y2="514.8" />
      <line x1="192.2" y1="508.2" x2="263" y2="514.8" />
      <line x1="334" y1="508.2" x2="263" y2="514.8" />
      <line x1="192.2" y1="508.2" x2="232.3" y2="565.3" />
      <line x1="192.2" y1="589.6" x2="232.3" y2="565.3" />
      <line x1="334" y1="508.2" x2="293.7" y2="565.3" />
      <line x1="334" y1="589.6" x2="293.7" y2="565.3" />
      <line x1="263" y1="629.9" x2="232.3" y2="565.3" />
      <line x1="263" y1="629.9" x2="293.7" y2="565.3" />
    </g>
    <circle
      cx="372.1"
      cy="631.6"
      r="5.9"
      fill="none"
      stroke="currentColor"
      strokeWidth="5.2"
    />
    <g
      stroke="currentColor"
      strokeWidth="5.2"
      strokeLinejoin="miter"
      strokeLinecap="butt"
      fill="none"
    >
      <polyline points="437.5,461.4 487.0,461.4 487.0,629.7 437.5,629.7 437.5,466.5" />
      <line x1="487" y1="629.7" x2="537.5" y2="629.7" />
      <polygon points="537.5,461.4 683.2,461.4 683.2,581.2 634.5,629.7 537.5,629.7" />
      <line x1="586" y1="461.4" x2="586" y2="629.7" />
      <polyline points="683.2,461.4 781.0,461.4 781.0,582.5" />
      <line x1="734.2" y1="461.4" x2="734.2" y2="582.5" />
    </g>
    <g fill="currentColor">
      <polygon points="437.5,458.8 489.6,458.8 489.6,534.5 434.9,580.8 434.9,468.0 397.4,502.2 393.2,498.6" />
      <rect x="535" y="458.8" width="53.6" height="173.5" />
      <polygon points="731.6,581.0 783.6,536.0 783.6,584.5 734.5,632.3 676.0,632.3" />
    </g>
  </svg>
);

/**
 * 壹〇七生物科技导航/页脚组合标志
 */
export const UnitLogo: React.FC<UnitLogoProps> = ({ compact = false }) => {
  return (
    <div className="inline-flex items-center gap-3 select-none">
      <div className="relative flex h-9 items-center justify-center border border-white/15 bg-black px-2.5">
        <Unit107LogoMark className="h-[18px] w-auto text-[#F5F5F7]" />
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
