import React, { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { NAV_SECTIONS } from './data/loreData';
import { Navbar } from './components/Navbar';
import { ScrollRail } from './components/ScrollRail';
import { AccessTerminalModal } from './components/AccessTerminalModal';
import { AmbientPointCloud } from './components/AmbientPointCloud';
import { IntroPreloader } from './components/IntroPreloader';
import { HeroSection } from './sections/HeroSection';
import { ManifestoSection } from './sections/ManifestoSection';
import { ArchitectureSection } from './sections/ArchitectureSection';
import { GeneEngineeringSection } from './sections/GeneEngineeringSection';
import { ContainmentSection } from './sections/ContainmentSection';
import { BiomedicalSection } from './sections/BiomedicalSection';
import { FacilitySection } from './sections/FacilitySection';
import { GovernanceSection } from './sections/GovernanceSection';

gsap.registerPlugin(ScrollTrigger);
// 忽略移动端浏览器地址栏显隐引发的视口高度微变，避免滚动时反复重排抖动
ScrollTrigger.config({ ignoreMobileResize: true });

export const App: React.FC = () => {
  const lenisRef = useRef<Lenis | null>(null);
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [terminalOpen, setTerminalOpen] = useState<boolean>(false);
  const [introRevealing, setIntroRevealing] = useState<boolean>(false);
  const [introMounted, setIntroMounted] = useState<boolean>(true);

  useEffect(() => {
    // 使用 Lenis 惯性滚动并与 GSAP Ticker 帧率精确同步，保证 Scrollytelling 丝滑无撕裂
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;

    const onLenisScroll = ({ progress }: { progress: number }) => {
      setScrollProgress(progress);
      ScrollTrigger.update();
    };
    lenis.on('scroll', onLenisScroll);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // 全局章节 ScrollSpy，实时同步导航高亮与右侧遥测轨
    const triggers = NAV_SECTIONS.map((sec) => {
      const el = document.getElementById(sec.id);
      if (!el) return null;
      return ScrollTrigger.create({
        trigger: el,
        start: 'top 42%',
        end: 'bottom 42%',
        refreshPriority: -1, // 晚于各锁屏章节计算，避免 pin-spacer 导致导航高亮偏移
        onEnter: () => setActiveSection(sec.id),
        onEnterBack: () => setActiveSection(sec.id),
      });
    });

    // 多段锁屏 Scrollytelling 就绪后按 DOM 顺序排序并刷新几何坐标，防止 pin spacer 累积偏移
    const syncTriggers = () => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    };
    const refreshTimer = window.setTimeout(syncTriggers, 350);
    window.addEventListener('load', syncTriggers);
    document.fonts?.ready?.then(syncTriggers);

    return () => {
      window.clearTimeout(refreshTimer);
      window.removeEventListener('load', syncTriggers);
      triggers.forEach((t) => t?.kill());
      gsap.ticker.remove(tick);
      lenis.off('scroll', onLenisScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // 加载页遮罩期间或打开弹窗时暂停背景滚动（同步锁定 body 防止移动端触摸滚动穿透）
  useEffect(() => {
    const locked = !introRevealing || terminalOpen;
    document.body.style.overflow = locked ? 'hidden' : '';
    if (!lenisRef.current) return;
    if (locked) {
      lenisRef.current.stop();
    } else {
      lenisRef.current.start();
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [introRevealing, terminalOpen]);

  const handleIntroRevealStart = useCallback(() => {
    setIntroRevealing(true);
  }, []);

  const handleIntroComplete = useCallback(() => {
    setIntroMounted(false);
    ScrollTrigger.sort();
    ScrollTrigger.refresh();
  }, []);

  const handleNavigate = useCallback((id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -64, duration: 1.1 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="relative min-h-screen bg-black text-[#F5F5F7]">
      {/* 全局背景三维变形点阵云图（随章节变化形态，兼顾清晰立体感与主次秩序） */}
      <AmbientPointCloud
        scrollProgress={scrollProgress}
        activeSection={activeSection}
      />

      {/* 全局超轻噪点肌理 */}
      <div className="noise-overlay" aria-hidden="true" />

      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenTerminal={() => setTerminalOpen(true)}
      />

      <ScrollRail
        activeSection={activeSection}
        progress={scrollProgress}
        onNavigate={handleNavigate}
      />

      <main className="relative z-[2]">
        <HeroSection
          ready={introRevealing}
          onExplore={() => handleNavigate('manifesto')}
          onOpenTerminal={() => setTerminalOpen(true)}
        />
        <ManifestoSection />
        <ArchitectureSection
          onJumpSection={handleNavigate}
          onOpenTerminal={() => setTerminalOpen(true)}
        />
        <GeneEngineeringSection />
        <ContainmentSection />
        <BiomedicalSection />
        <FacilitySection />
        <GovernanceSection
          onOpenTerminal={() => setTerminalOpen(true)}
          onNavigate={handleNavigate}
        />
      </main>

      <AccessTerminalModal
        open={terminalOpen}
        onClose={() => setTerminalOpen(false)}
      />

      {/* 开场双线交汇加载转场层（可传入 logoSlot 替换预留 Logo） */}
      {introMounted && (
        <IntroPreloader
          onRevealStart={handleIntroRevealStart}
          onComplete={handleIntroComplete}
        />
      )}
    </div>
  );
};

export default App;
