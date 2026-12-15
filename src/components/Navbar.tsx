import React, { useState } from 'react';
import { Menu, X, Terminal } from 'lucide-react';
import { NAV_SECTIONS } from '../data/loreData';
import { UnitLogo } from './UnitLogo';

interface NavbarProps {
  activeSection: string;
  onNavigate: (id: string) => void;
  onOpenTerminal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onNavigate,
  onOpenTerminal,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleJump = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  const navItems = NAV_SECTIONS.slice(1); // 跳过 hero，保持顶栏克制高对比

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/75 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-2 px-4 sm:px-5 lg:px-10">
        <button
          type="button"
          onClick={() => handleJump('hero')}
          className="cursor-pointer text-left transition-opacity hover:opacity-90"
          aria-label="返回顶部"
        >
          <UnitLogo />
        </button>

        {/* 桌面端章节导航 */}
        <nav className="hidden items-center gap-1 xl:flex" aria-label="主导航">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleJump(item.id)}
                className={`group relative cursor-pointer px-3 py-2 font-mono text-xs transition-colors ${
                  isActive
                    ? 'text-[#bfff3c]'
                    : 'text-[#8E8E98] hover:text-[#F5F5F7]'
                }`}
              >
                <span className="mr-1.5 text-[10px] opacity-60">{item.code}</span>
                <span className="font-sans font-bold tracking-wider">{item.label}</span>
                <span
                  className={`absolute inset-x-3 -bottom-[17px] h-[2px] bg-[#bfff3c] transition-transform duration-300 ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-50'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* 右侧访问等级与档案终端入口 */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onOpenTerminal}
            className="group inline-flex cursor-pointer items-center gap-2 border border-white/15 bg-white/[0.02] px-3 py-2 font-mono text-[11px] tracking-[0.14em] text-[#F5F5F7] transition-all hover:border-[#bfff3c] hover:bg-[#bfff3c] hover:text-black sm:gap-2.5 sm:px-3.5 sm:tracking-[0.16em]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#bfff3c] transition-colors group-hover:bg-black" />
            <Terminal className="h-3.5 w-3.5" />
            <span className="hidden sm:inline font-bold">L1-PUBLIC // 接入终端</span>
            <span className="sm:hidden font-bold">终端</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-white/15 text-[#F5F5F7] xl:hidden"
            aria-label="切换导航菜单"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* 移动端折叠导航抽屉（含背景遮罩，点击空白处即可收起） */}
      {mobileOpen && (
        <>
          <div
            className="fixed inset-x-0 bottom-0 top-16 z-40 bg-black/70 backdrop-blur-xs xl:hidden"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <div className="relative z-50 border-t border-white/10 bg-[#050507]/98 px-4 py-5 pb-6 xl:hidden">
            <div className="grid grid-cols-2 gap-2">
              {NAV_SECTIONS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleJump(item.id)}
                    className={`flex items-center justify-between border px-3 py-3 text-left transition-colors sm:px-3.5 ${
                      isActive
                        ? 'border-[#bfff3c] bg-[#bfff3c]/10 text-[#bfff3c]'
                        : 'border-white/10 bg-black text-[#F5F5F7] hover:border-white/30'
                    }`}
                  >
                    <span className="font-sans text-sm font-bold">{item.label}</span>
                    <span className="font-mono text-[10px] opacity-60">{item.code}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </>
      )}
    </header>
  );
};
