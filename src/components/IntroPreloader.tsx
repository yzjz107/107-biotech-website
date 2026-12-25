import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Unit107LogoMark } from './UnitLogo';

interface IntroPreloaderProps {
  /** 可选自定义 Logo 节点；未传入时展示预留的 107 精密徽标 */
  logoSlot?: React.ReactNode;
  /** 转场幕布开始拉开时触发，用于无缝唤醒主页面首屏淡入动画 */
  onRevealStart: () => void;
  /** 转场完全结束时触发，用于彻底卸载加载层释放 DOM 与 Canvas */
  onComplete: () => void;
}

interface RisingParticle {
  x: number;
  y: number;
  vy: number;
  vx: number;
  radius: number;
  alpha: number;
  isAccent: boolean;
  wobblePhase: number;
  wobbleAmp: number;
}

/**
 * 电影级开场加载页（Preloader）
 * - 中央展示预留品牌 Logo 位
 * - 左右两端垂直居中两条激光进度条按真实加载进度向正中交汇（相交即 100%）
 * - 背景内置由下至上持续浮动的暗室粒子画布
 * - 100% 相交瞬间触发高光脉冲并沿水平中轴上下对开转场进入主页面
 */
export const IntroPreloader: React.FC<IntroPreloaderProps> = ({
  logoSlot,
  onRevealStart,
  onComplete,
}) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const topCurtainRef = useRef<HTMLDivElement>(null);
  const bottomCurtainRef = useRef<HTMLDivElement>(null);
  const centerGroupRef = useRef<HTMLDivElement>(null);
  const flashRef = useRef<HTMLDivElement>(null);
  const linesWrapRef = useRef<HTMLDivElement>(null);

  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<'loading' | 'intersected' | 'revealing'>(
    'loading'
  );
  const speedBoostRef = useRef(1);
  const callbacksRef = useRef({ onRevealStart, onComplete });
  callbacksRef.current = { onRevealStart, onComplete };

  // 1) 由下至上浮动的粒子画布
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = 1;
    let rafId = 0;

    const createParticle = (randomY: boolean): RisingParticle => ({
      x: Math.random() * width,
      y: randomY ? Math.random() * height : height + Math.random() * 60,
      vy: 0.45 + Math.random() * 1.15,
      vx: (Math.random() - 0.5) * 0.22,
      radius: 0.9 + Math.random() * 1.9,
      alpha: 0.25 + Math.random() * 0.55,
      isAccent: Math.random() < 0.28,
      wobblePhase: Math.random() * Math.PI * 2,
      wobbleAmp: 0.25 + Math.random() * 0.65,
    });

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const count = Math.min(160, Math.max(85, Math.floor(width / 10)));
    const particles: RisingParticle[] = Array.from({ length: count }, () =>
      createParticle(true)
    );

    const render = (now: number) => {
      const t = now * 0.001;
      const boost = speedBoostRef.current;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!prefersReducedMotion) {
          p.y -= p.vy * boost;
          p.x += p.vx + Math.sin(t * 1.3 + p.wobblePhase) * p.wobbleAmp * 0.35;
        }

        // 浮出顶部后自底部重生，形成连绵不断的向上升腾流
        if (p.y < -20) {
          particles[i] = createParticle(false);
          continue;
        }

        // 底部柔和淡入、顶部柔和淡出
        const normY = p.y / Math.max(1, height);
        const verticalFade =
          normY > 0.85
            ? (1 - normY) / 0.15
            : normY < 0.18
              ? normY / 0.18
              : 1;
        const a = Math.max(0, Math.min(0.9, p.alpha * verticalFade));

        ctx.fillStyle = p.isAccent
          ? `rgba(191, 255, 60, ${a.toFixed(3)})`
          : `rgba(220, 226, 236, ${(a * 0.72).toFixed(3)})`;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();

        // 极少数较亮酸绿微粒叠加柔和光晕，增强生物荧光氛围
        if (p.isAccent && p.radius > 1.8) {
          ctx.fillStyle = `rgba(191, 255, 60, ${(a * 0.18).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius * 3.1, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  // 2) 真实资源加载进度追踪 + 双线交汇与上下对开转场编排
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let pageLoaded = document.readyState === 'complete';
    let fontsReady = false;
    let rafId = 0;
    let finished = false;
    let displayProgress = 0;
    let maxRealProgress = 0;
    const startTime = performance.now();
    // 保留最短约 1.35s 节奏，让访客清晰欣赏双线向中交汇与上升粒子
    const minDuration = prefersReducedMotion ? 250 : 1350;
    const maxTimeout = 10000;

    // 统计当前 DOM 中可追踪的图片与样式表资源
    const imgs = Array.from(document.querySelectorAll('img'));
    const styleLinks = Array.from(
      document.querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"]')
    );
    let loadedImgs = 0;
    let loadedLinks = 0;
    const cleanupListeners: Array<() => void> = [];

    imgs.forEach((img) => {
      if (img.complete) {
        loadedImgs += 1;
        return;
      }
      const onDone = () => {
        loadedImgs += 1;
        img.removeEventListener('load', onDone);
        img.removeEventListener('error', onDone);
      };
      img.addEventListener('load', onDone, { once: true });
      img.addEventListener('error', onDone, { once: true });
      cleanupListeners.push(() => {
        img.removeEventListener('load', onDone);
        img.removeEventListener('error', onDone);
      });
    });

    styleLinks.forEach((link) => {
      if (link.sheet) {
        loadedLinks += 1;
        return;
      }
      const onDone = () => {
        loadedLinks += 1;
        link.removeEventListener('load', onDone);
        link.removeEventListener('error', onDone);
      };
      link.addEventListener('load', onDone, { once: true });
      link.addEventListener('error', onDone, { once: true });
      cleanupListeners.push(() => {
        link.removeEventListener('load', onDone);
        link.removeEventListener('error', onDone);
      });
    });

    const onWindowLoad = () => {
      pageLoaded = true;
    };
    if (!pageLoaded) {
      window.addEventListener('load', onWindowLoad, { once: true });
    }
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        fontsReady = true;
      });
    } else {
      fontsReady = true;
    }

    const triggerTransition = () => {
      if (finished) return;
      finished = true;
      setProgress(100);
      setPhase('intersected');
      speedBoostRef.current = 3.2; // 交汇瞬间上升粒子轻盈加速冲散

      const tl = gsap.timeline();

      // 交汇高光瞬间脉冲
      if (flashRef.current) {
        tl.fromTo(
          flashRef.current,
          { opacity: 0, scale: 0.35 },
          {
            opacity: 1,
            scale: 1.45,
            duration: 0.24,
            ease: 'power2.out',
          },
          0
        ).to(
          flashRef.current,
          {
            opacity: 0,
            scale: 2.2,
            duration: 0.32,
            ease: 'power2.in',
          },
          0.2
        );
      }

      // 中心 Logo 与进度线淡出，同时触发主页面首屏动画启动
      tl.call(
        () => {
          setPhase('revealing');
          callbacksRef.current.onRevealStart();
        },
        undefined,
        0.24
      );

      if (centerGroupRef.current) {
        tl.to(
          centerGroupRef.current,
          {
            opacity: 0,
            scale: 1.06,
            filter: 'blur(6px)',
            duration: 0.42,
            ease: 'power3.in',
          },
          0.22
        );
      }

      if (linesWrapRef.current) {
        tl.to(
          linesWrapRef.current,
          {
            opacity: 0,
            duration: 0.28,
            ease: 'power2.out',
          },
          0.26
        );
      }

      if (canvasRef.current) {
        tl.to(
          canvasRef.current,
          {
            opacity: 0,
            duration: 0.5,
            ease: 'power2.out',
          },
          0.28
        );
      }

      // 沿水平交汇轴上下对开揭幕，电影级切入主页面
      if (topCurtainRef.current && bottomCurtainRef.current) {
        tl.to(
          topCurtainRef.current,
          {
            yPercent: -100,
            duration: 0.82,
            ease: 'expo.inOut',
          },
          0.3
        );
        tl.to(
          bottomCurtainRef.current,
          {
            yPercent: 100,
            duration: 0.82,
            ease: 'expo.inOut',
          },
          0.3
        );
      }

      tl.call(() => {
        callbacksRef.current.onComplete();
      });
    };

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const timeRatio = Math.min(1, elapsed / minDuration);
      const resourcesReady = (pageLoaded && fontsReady) || elapsed > maxTimeout;

      // 按实际资源（图片 + 样式表 + 字体 + window.load）完成度递增，保持单调不回退
      const totalUnits = imgs.length + styleLinks.length + 2;
      const loadedUnits =
        loadedImgs + loadedLinks + (fontsReady ? 1 : 0) + (pageLoaded ? 1 : 0);
      const realProgress =
        totalUnits > 0
          ? (loadedUnits / totalUnits) * 100
          : resourcesReady
            ? 100
            : 0;
      maxRealProgress = Math.max(maxRealProgress, realProgress);

      const target = resourcesReady ? 100 : Math.min(99, maxRealProgress);
      const easeSpeed = resourcesReady ? 0.14 : 0.1;
      displayProgress += (target - displayProgress) * easeSpeed;

      if (resourcesReady && timeRatio >= 0.96 && displayProgress >= 99.1) {
        setProgress(100);
        triggerTransition();
        return;
      }

      setProgress(Math.min(99, Math.round(displayProgress)));
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('load', onWindowLoad);
      cleanupListeners.forEach((cleanup) => cleanup());
    };
  }, []);

  // 左右进度条各承担 50% 屏幕宽度，当 progress = 100 时精准在屏幕正中相交
  const halfWidthPct = progress * 0.5;

  return (
    <div
      ref={rootRef}
      aria-label="页面加载中"
      className={`fixed inset-0 z-[120] h-[100dvh] overflow-hidden select-none ${
        phase === 'revealing' ? 'pointer-events-none' : ''
      }`}
    >
      {/* 上下对开黑幕（交汇后沿水平中心线向上下两侧撕开进入主页面） */}
      <div
        ref={topCurtainRef}
        className="absolute inset-x-0 top-0 h-1/2 bg-[#020203] will-change-transform"
      />
      <div
        ref={bottomCurtainRef}
        className="absolute inset-x-0 bottom-0 h-1/2 bg-[#020203] will-change-transform"
      />

      {/* 由下至上浮动的暗场粒子层 */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 h-full w-full"
      />

      {/* 垂直居中的双端交汇进度条系统 */}
      <div
        ref={linesWrapRef}
        className="pointer-events-none absolute inset-x-0 top-1/2 z-20 -translate-y-1/2"
      >
        {/* 极细底轨参考线 */}
        <div className="h-px w-full bg-white/[0.08]" />

        {/* 左侧进度条：自屏幕最左端向中心延伸 */}
        <div
          className="absolute left-0 top-1/2 h-[2px] -translate-y-1/2 bg-gradient-to-r from-[#bfff3c]/35 via-[#bfff3c] to-[#e9ffad] shadow-[0_0_16px_rgba(191,255,60,0.7)]"
          style={{ width: `${halfWidthPct}%` }}
        >
          {/* 左侧激光前端亮点 */}
          <span className="absolute right-0 top-1/2 h-2 w-2 -translate-y-1/2 translate-x-1/2 rounded-full bg-[#e9ffad] shadow-[0_0_14px_3px_rgba(191,255,60,0.95)]" />
        </div>

        {/* 右侧进度条：自屏幕最右端向中心延伸 */}
        <div
          className="absolute right-0 top-1/2 h-[2px] -translate-y-1/2 bg-gradient-to-l from-[#bfff3c]/35 via-[#bfff3c] to-[#e9ffad] shadow-[0_0_16px_rgba(191,255,60,0.7)]"
          style={{ width: `${halfWidthPct}%` }}
        >
          {/* 右侧激光前端亮点 */}
          <span className="absolute left-0 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#e9ffad] shadow-[0_0_14px_3px_rgba(191,255,60,0.95)]" />
        </div>
      </div>

      {/* 100% 中心相交瞬间高光脉冲点 */}
      <div
        ref={flashRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 z-30 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0"
        style={{
          background:
            'radial-gradient(circle, rgba(233,255,173,0.95) 0%, rgba(191,255,60,0.45) 35%, rgba(191,255,60,0) 72%)',
        }}
      />

      {/* 中央预留 Logo 与实时进度读数（位于交汇中线上下留白处，清晰不互遮） */}
      <div
        ref={centerGroupRef}
        className="relative z-30 flex h-full w-full flex-col items-center justify-center px-6"
      >
        {/* 上半区：预留品牌 Logo 槽位（替换 logoSlot 或下方默认 SVG 即可接入正式 Logo） */}
        <div className="mb-14 flex flex-col items-center">
          {logoSlot ?? (
            <div className="relative flex items-center justify-center border border-white/15 bg-black/80 px-6 py-4 shadow-[0_0_60px_rgba(191,255,60,0.08)] backdrop-blur-sm sm:px-8 sm:py-5">
              {/* 边角精密定位标 */}
              <span className="absolute -left-px -top-px h-3 w-3 border-l-2 border-t-2 border-[#bfff3c]" />
              <span className="absolute -right-px -top-px h-3 w-3 border-r-2 border-t-2 border-[#bfff3c]" />
              <span className="absolute -bottom-px -left-px h-3 w-3 border-b-2 border-l-2 border-[#bfff3c]" />
              <span className="absolute -bottom-px -right-px h-3 w-3 border-b-2 border-r-2 border-[#bfff3c]" />

              <Unit107LogoMark className="h-10 w-auto text-[#F5F5F7] sm:h-12" />
            </div>
          )}

          <div className="mt-5 text-center">
            <div className="font-display text-sm font-black tracking-[0.26em] text-[#F5F5F7] sm:text-base">
              壹〇七生物科技
            </div>
            <div className="mt-1 font-mono text-[10px] tracking-[0.3em] text-[#6E6E78]">
              ENTITY // 107 · BIOTECH
            </div>
          </div>
        </div>

        {/* 中线留空给双进度条交汇通道 */}
        <div className="h-8" />

        {/* 下半区：实时交汇进度百分比与系统初始化状态 */}
        <div className="mt-10 flex flex-col items-center font-mono">
          <div className="flex items-baseline gap-1.5">
            <span className="text-3xl font-bold tracking-[0.12em] text-[#F5F5F7] sm:text-4xl">
              {String(progress).padStart(3, '0')}
            </span>
            <span className="text-xs font-bold text-[#bfff3c]">%</span>
          </div>
          <div className="mt-2 text-center text-[10px] tracking-[0.16em] text-[#7E7E88] sm:tracking-[0.26em]">
            {phase === 'loading'
              ? 'CALIBRATING BIO-INTERFACE // CONVERGING'
              : 'SYNCHRONIZED // ENTERING SECTOR-107'}
          </div>
        </div>
      </div>
    </div>
  );
};
