import React, { useEffect, useState } from 'react';
import { X, ShieldCheck, Lock, Send, CheckCircle2, FileCode2 } from 'lucide-react';

interface AccessTerminalModalProps {
  open: boolean;
  onClose: () => void;
}

/**
 * 壹〇七档案接入终端弹窗
 * 兼顾正规生物科技科研合作通道与世界观暗线“专项分区（SECTOR-X）”分级展示。
 */
export const AccessTerminalModal: React.FC<AccessTerminalModalProps> = ({
  open,
  onClose,
}) => {
  const [tab, setTab] = useState<'dossier' | 'inquiry'>('dossier');
  const [sectorXPreview, setSectorXPreview] = useState(false);
  const [org, setOrg] = useState('');
  const [topic, setTopic] = useState('基因分解与重组研发合作');
  const [note, setNote] = useState('');
  const [submittedCode, setSubmittedCode] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const randomId = `U107-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedCode(randomId);
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-3 backdrop-blur-md sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="壹〇七档案接入终端"
    >
      <div
        className="relative w-full max-w-2xl border border-white/15 bg-[#070709] shadow-[0_0_80px_rgba(0,0,0,0.95)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* 顶部状态栏 */}
        <div className="flex items-center justify-between gap-2 border-b border-white/10 px-4 py-3.5 sm:px-6 sm:py-4">
          <div className="flex min-w-0 items-center gap-2.5 font-mono text-[11px] tracking-[0.14em] sm:gap-3 sm:text-xs sm:tracking-[0.18em]">
            <span className="signal-dot h-2 w-2 shrink-0 rounded-full bg-[#bfff3c]" />
            <span className="truncate font-bold text-[#F5F5F7]">UNIT 107 // ACCESS TERMINAL</span>
            <span className="hidden text-[#8E8E98] sm:inline">NODE_CN_01</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center border border-white/15 text-[#8E8E98] transition-colors hover:border-[#bfff3c] hover:text-[#bfff3c] sm:h-8 sm:w-8"
            aria-label="关闭终端"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* 标签切换 */}
        <div className="grid grid-cols-2 border-b border-white/10 font-mono text-xs">
          <button
            type="button"
            onClick={() => setTab('dossier')}
            className={`flex cursor-pointer items-center justify-center gap-2 py-3.5 font-bold tracking-[0.14em] transition-colors ${
              tab === 'dossier'
                ? 'bg-[#bfff3c] text-black'
                : 'bg-black text-[#8E8E98] hover:text-[#F5F5F7]'
            }`}
          >
            <FileCode2 className="h-3.5 w-3.5" />
            <span>分级业务目录</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('inquiry')}
            className={`flex cursor-pointer items-center justify-center gap-2 border-l border-white/10 py-3.5 font-bold tracking-[0.14em] transition-colors ${
              tab === 'inquiry'
                ? 'bg-[#bfff3c] text-black'
                : 'bg-black text-[#8E8E98] hover:text-[#F5F5F7]'
            }`}
          >
            <Send className="h-3.5 w-3.5" />
            <span>科研与项目对接</span>
          </button>
        </div>

        <div className="max-h-[78dvh] overflow-y-auto overscroll-contain p-4 sm:p-8">
          {tab === 'dossier' ? (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border border-white/10 bg-black p-4">
                <div>
                  <div className="font-mono text-[10px] tracking-[0.2em] text-[#8E8E98]">
                    CURRENT CLEARANCE
                  </div>
                  <div className="mt-1 flex items-center gap-2 font-mono text-sm font-bold text-[#bfff3c]">
                    <ShieldCheck className="h-4 w-4" />
                    <span>LEVEL-01 // 公开科研与合规业务访问权</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSectorXPreview((v) => !v)}
                  className={`cursor-pointer border px-3 py-1.5 font-mono text-[11px] font-bold tracking-wider transition-colors ${
                    sectorXPreview
                      ? 'border-[#bfff3c] bg-[#bfff3c]/15 text-[#bfff3c]'
                      : 'border-white/15 text-[#8E8E98] hover:border-white/40 hover:text-white'
                  }`}
                >
                  {sectorXPreview ? '隐藏专项索引' : '检索专项分区索引'}
                </button>
              </div>

              {/* 公开业务索引 */}
              <div className="space-y-2.5">
                <div className="font-mono text-[10px] tracking-[0.22em] text-[#8E8E98]">
                  PUBLIC REGISTRY // 公开合规业务矩阵
                </div>
                {[
                  { id: 'PUB-01', name: '基因工程 · 基因分解工程', state: 'OPEN / 标准化建库' },
                  { id: 'PUB-02', name: '基因工程 · 基因重组工程', state: 'OPEN / 多层论证受控' },
                  { id: 'PUB-03', name: '生物技术 · 常规与分级生物收容', state: 'ACTIVE / 密闭运维中' },
                  { id: 'PUB-04', name: '生物医疗 · 生物药品与科研试剂单元', state: 'OPEN / 对外合规输出' },
                  { id: 'PUB-05', name: '生物医疗 · 专用生物器械定制单元', state: 'OPEN / 软硬件协同适配' },
                ].map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-wrap items-center justify-between gap-2 border border-white/10 bg-white/[0.015] px-4 py-3 text-sm"
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[11px] text-[#bfff3c]">{item.id}</span>
                      <span className="font-bold text-[#F5F5F7]">{item.name}</span>
                    </div>
                    <span className="font-mono text-[11px] text-[#8E8E98]">{item.state}</span>
                  </div>
                ))}
              </div>

              {/* 世界观彩蛋：专项独立分区脱敏摘要（忠实于原文“专项项目独立分区、专项管控、专项生化疗治”） */}
              {sectorXPreview && (
                <div className="space-y-2.5 border border-[#bfff3c]/35 bg-[#bfff3c]/[0.04] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tracking-[0.16em] text-[#bfff3c] sm:tracking-[0.2em]">
                    <span className="flex items-center gap-1.5 font-bold">
                      <Lock className="h-3 w-3 shrink-0" />
                      SECTOR-X // 独立分区专项索引（脱敏视图）
                    </span>
                    <span className="hidden sm:inline">CLEARANCE REQUIRED</span>
                  </div>
                  <p className="text-xs leading-relaxed text-[#8E8E98]">
                    内部重点专项实行物理独立分区与分级运维，以下仅展示公开架构层协同接口：
                  </p>
                  <div className="grid gap-2 pt-1 font-mono text-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2 border border-white/10 bg-black/80 px-3 py-2">
                      <span className="text-[#F5F5F7]">SPEC-A // 重点专项定制基因重组赋能</span>
                      <span className="shrink-0 bg-white/10 px-2 py-0.5 text-[10px] text-[#bfff3c]">
                        [ 已分区隔离 ]
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 border border-white/10 bg-black/80 px-3 py-2">
                      <span className="text-[#F5F5F7]">SPEC-B // 高安全级别定制化生物收容</span>
                      <span className="shrink-0 bg-white/10 px-2 py-0.5 text-[10px] text-[#bfff3c]">
                        [ TIER-03 LOCKED ]
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 border border-white/10 bg-black/80 px-3 py-2">
                      <span className="text-[#F5F5F7]">SPEC-C // 专项生化疗治配套与诊疗运维</span>
                      <span className="shrink-0 bg-white/10 px-2 py-0.5 text-[10px] text-[#bfff3c]">
                        [ 需内部二级授权 ]
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ) : submittedCode ? (
            <div className="flex flex-col items-center py-8 text-center">
              <CheckCircle2 className="h-12 w-12 text-[#bfff3c]" />
              <div className="mt-4 font-mono text-xs tracking-[0.22em] text-[#bfff3c]">
                TRANSMISSION LOGGED // {submittedCode}
              </div>
              <h3 className="mt-2 font-display text-2xl font-black text-white">
                科研对接回执已生成
              </h3>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-[#8E8E98]">
                您的项目需求已进入壹〇七生物科技标准化合规初审队列。技术分级审核专员将在核验资质后通过加密信道与您取得联系。
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmittedCode(null);
                  setOrg('');
                  setNote('');
                }}
                className="mt-6 cursor-pointer border border-white/20 px-5 py-2.5 font-mono text-xs font-bold tracking-wider text-white transition-colors hover:border-[#bfff3c] hover:text-[#bfff3c]"
              >
                提交新的对接申请
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <p className="text-xs leading-relaxed text-[#8E8E98]">
                面向高校、医药企业及合规医疗机构开放技术对接，全流程留痕审查。
              </p>
              <div>
                <label className="mb-1.5 block font-mono text-[11px] tracking-[0.16em] text-[#A1A1AA]">
                  机构或科研单位名称 *
                </label>
                <input
                  required
                  value={org}
                  onChange={(e) => setOrg(e.target.value)}
                  placeholder="例如：XX 生命科学重点实验室"
                  className="w-full border border-white/15 bg-black px-4 py-3 text-base text-white outline-none transition-colors focus:border-[#bfff3c] sm:text-sm"
                />
              </div>
              <div>
                <label className="mb-1.5 block font-mono text-[11px] tracking-[0.16em] text-[#A1A1AA]">
                  对接业务板块
                </label>
                <select
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full border border-white/15 bg-black px-4 py-3 text-base text-white outline-none transition-colors focus:border-[#bfff3c] sm:text-sm"
                >
                  <option>基因分解与重组研发合作</option>
                  <option>标准化生物收容与运维托管</option>
                  <option>高端生物制剂 / 科研试剂定制</option>
                  <option>专用生物科研及诊疗器械配套</option>
                </select>
              </div>
              <div>
                <label className="mb-1.5 block font-mono text-[11px] tracking-[0.16em] text-[#A1A1AA]">
                  项目简述与技术边界说明 *
                </label>
                <textarea
                  required
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="请简要说明样本类型、精度诉求或合规场景..."
                  className="w-full resize-none border border-white/15 bg-black px-4 py-3 text-base text-white outline-none transition-colors focus:border-[#bfff3c] sm:text-sm"
                />
              </div>
              <button
                type="submit"
                className="w-full cursor-pointer bg-[#bfff3c] py-3.5 font-sans text-sm font-black tracking-[0.16em] text-black transition-opacity hover:opacity-90"
              >
                加密提交对接请求 // TRANSMIT
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
