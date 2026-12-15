import React, { useEffect, useRef } from 'react';

interface PointCloudInstrumentCanvasProps {
  activeIndex: number;
  progress: number;
}

interface CloudPoint {
  x: number; // 归一化坐标 [-1, 1]
  y: number;
  accent: boolean; // 是否属于 #bfff3c 激光高光核心组件
  size: number;
}

const POINT_COUNT = 820;

/**
 * 确定性伪随机数，保证点云形态每次加载结构稳定且富有真实激光扫描颗粒感
 */
function seeded(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/**
 * 在两点连线上均匀分布带微扰的点云，用于刻画精密设备轮廓与流道
 */
function sampleSegment(
  out: CloudPoint[],
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  count: number,
  accent: boolean,
  jitter: number,
  rand: () => number,
  size = 1.6
) {
  for (let i = 0; i < count; i++) {
    const t = count <= 1 ? 0.5 : i / (count - 1);
    out.push({
      x: x1 + (x2 - x1) * t + (rand() - 0.5) * jitter,
      y: y1 + (y2 - y1) * t + (rand() - 0.5) * jitter,
      accent,
      size: size + rand() * 0.6,
    });
  }
}

/**
 * 在圆弧或整圆上生成点云，用于镜头、离心仓、负压风道与标定环
 */
function sampleCircle(
  out: CloudPoint[],
  cx: number,
  cy: number,
  r: number,
  count: number,
  accent: boolean,
  jitter: number,
  rand: () => number,
  size = 1.65
) {
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2;
    const rr = r + (rand() - 0.5) * jitter;
    out.push({
      x: cx + Math.cos(a) * rr,
      y: cy + Math.sin(a) * rr,
      accent,
      size: size + rand() * 0.6,
    });
  }
}

function sampleRect(
  out: CloudPoint[],
  x: number,
  y: number,
  w: number,
  h: number,
  perEdge: number,
  accent: boolean,
  jitter: number,
  rand: () => number,
  size = 1.5
) {
  sampleSegment(out, x, y, x + w, y, perEdge, accent, jitter, rand, size);
  sampleSegment(out, x + w, y, x + w, y + h, perEdge, accent, jitter, rand, size);
  sampleSegment(out, x + w, y + h, x, y + h, perEdge, accent, jitter, rand, size);
  sampleSegment(out, x, y + h, x, y, perEdge, accent, jitter, rand, size);
}

/**
 * 将点云数组规范化到精确的 POINT_COUNT，确保 5 种设备间粒子一一对应平滑变形
 */
function normalizeCloud(pts: CloudPoint[], rand: () => number): CloudPoint[] {
  const res = pts.slice(0, POINT_COUNT);
  while (res.length < POINT_COUNT) {
    const base = pts[Math.floor(rand() * pts.length)] ?? {
      x: 0,
      y: 0,
      accent: false,
      size: 1.4,
    };
    res.push({
      x: base.x + (rand() - 0.5) * 0.04,
      y: base.y + (rand() - 0.5) * 0.04,
      accent: base.accent,
      size: 1.1 + rand() * 0.7,
    });
  }
  return res;
}

/**
 * 为五大生物器械分别构建可辨识的顶视/正交平面点云工程蓝图
 */
function buildAllInstrumentClouds(): CloudPoint[][] {
  // 0: INS-01 基因检测器械 — 微流控芯片流道 + 中央双环光学激光捕获腔
  const buildIns01 = () => {
    const rand = seeded(10701);
    const pts: CloudPoint[] = [];
    sampleRect(pts, -0.82, -0.52, 1.64, 1.04, 42, false, 0.014, rand, 1.45);
    sampleRect(pts, -0.74, -0.44, 1.48, 0.88, 28, false, 0.012, rand, 1.15);
    // 四个进样口
    for (const [cx, cy] of [
      [-0.64, -0.32],
      [-0.64, 0.32],
      [0.64, -0.32],
      [0.64, 0.32],
    ]) {
      sampleCircle(pts, cx, cy, 0.08, 22, false, 0.01, rand, 1.4);
      sampleSegment(pts, cx, cy, cx > 0 ? 0.28 : -0.28, 0, 26, true, 0.012, rand, 1.6);
    }
    // 中央光学微腔与双激光环
    sampleCircle(pts, 0, 0, 0.34, 72, false, 0.014, rand, 1.6);
    sampleCircle(pts, 0, 0, 0.22, 68, true, 0.012, rand, 2.0);
    sampleCircle(pts, 0, 0, 0.08, 36, true, 0.01, rand, 2.2);
    sampleSegment(pts, -0.42, 0, 0.42, 0, 32, true, 0.008, rand, 1.5);
    sampleSegment(pts, 0, -0.42, 0, 0.42, 32, true, 0.008, rand, 1.5);
    return normalizeCloud(pts, rand);
  };

  // 1: INS-02 基因测序配套设备 — 高通量平行纳米孔测序阵列 + 移动光学扫描桥
  const buildIns02 = () => {
    const rand = seeded(10702);
    const pts: CloudPoint[] = [];
    sampleRect(pts, -0.86, -0.58, 1.72, 1.16, 36, false, 0.014, rand, 1.4);
    // 8 条高密度平行测序泳道点阵
    for (let lane = 0; lane < 8; lane++) {
      const y = -0.42 + lane * 0.12;
      const isActiveLane = lane === 3 || lane === 4;
      sampleSegment(pts, -0.74, y, 0.74, y, 42, isActiveLane, 0.016, rand, isActiveLane ? 1.85 : 1.3);
    }
    // 垂直光学扫描龙门架（高光）
    sampleRect(pts, -0.14, -0.64, 0.28, 1.28, 30, true, 0.012, rand, 1.85);
    sampleSegment(pts, 0, -0.62, 0, 0.62, 48, true, 0.008, rand, 2.1);
    return normalizeCloud(pts, rand);
  };

  // 2: INS-03 生物样本监测器械 — 低温样本转盘 + 12 孔样本仓 + 径向非侵入传感器
  const buildIns03 = () => {
    const rand = seeded(10703);
    const pts: CloudPoint[] = [];
    sampleCircle(pts, 0, 0, 0.72, 110, false, 0.016, rand, 1.5);
    sampleCircle(pts, 0, 0, 0.56, 86, false, 0.014, rand, 1.35);
    sampleCircle(pts, 0, 0, 0.24, 64, true, 0.012, rand, 1.9);
    sampleCircle(pts, 0, 0, 0.1, 32, true, 0.01, rand, 2.2);
    // 12 个环形样本仓孔位
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const vx = Math.cos(a) * 0.41;
      const vy = Math.sin(a) * 0.41;
      const highlight = i % 3 === 0;
      sampleCircle(pts, vx, vy, 0.068, 22, highlight, 0.01, rand, highlight ? 1.85 : 1.35);
      if (highlight) {
        sampleSegment(pts, vx, vy, Math.cos(a) * 0.84, Math.sin(a) * 0.84, 24, true, 0.01, rand, 1.7);
      }
    }
    return normalizeCloud(pts, rand);
  };

  // 3: INS-04 生物安全运维设备 — 双气密互锁隔离室 + 两侧 HEPA 过滤阵 + 负压涡轮
  const buildIns04 = () => {
    const rand = seeded(10704);
    const pts: CloudPoint[] = [];
    // 外层气密舱壁与双层互锁门
    sampleRect(pts, -0.84, -0.6, 1.68, 1.2, 40, false, 0.012, rand, 1.45);
    sampleRect(pts, -0.48, -0.6, 0.96, 1.2, 32, false, 0.012, rand, 1.35);
    // 左侧 & 右侧 HEPA 过滤蜂巢矩阵
    for (let row = 0; row < 5; row++) {
      const y = -0.4 + row * 0.2;
      sampleSegment(pts, -0.78, y, -0.54, y, 16, false, 0.012, rand, 1.4);
      sampleSegment(pts, 0.54, y, 0.78, y, 16, false, 0.012, rand, 1.4);
    }
    // 中心负压抽吸涡轮与 6 叶片高光气流
    sampleCircle(pts, 0, 0, 0.36, 78, true, 0.014, rand, 1.9);
    sampleCircle(pts, 0, 0, 0.12, 32, true, 0.01, rand, 2.2);
    for (let b = 0; b < 6; b++) {
      const a = (b / 6) * Math.PI * 2;
      sampleSegment(
        pts,
        Math.cos(a) * 0.12,
        Math.sin(a) * 0.12,
        Math.cos(a + 0.35) * 0.36,
        Math.sin(a + 0.35) * 0.36,
        24,
        true,
        0.012,
        rand,
        1.85
      );
    }
    // 上下互锁气阀线
    sampleSegment(pts, -0.28, -0.6, 0.28, -0.6, 26, true, 0.008, rand, 2.0);
    sampleSegment(pts, -0.28, 0.6, 0.28, 0.6, 26, true, 0.008, rand, 2.0);
    return normalizeCloud(pts, rand);
  };

  // 4: INS-05 生物诊疗辅助器械 — 双通道微剂量储液仓 + 精密递送机械臂 + 靶点锁定
  const buildIns05 = () => {
    const rand = seeded(10705);
    const pts: CloudPoint[] = [];
    // 左右双微剂量储液筒
    sampleRect(pts, -0.82, -0.44, 0.3, 0.88, 30, false, 0.012, rand, 1.45);
    sampleRect(pts, 0.52, -0.44, 0.3, 0.88, 30, false, 0.012, rand, 1.45);
    for (let lv = 0; lv < 5; lv++) {
      const y = -0.3 + lv * 0.15;
      sampleSegment(pts, -0.78, y, -0.56, y, 12, lv < 3, 0.008, rand, 1.5);
      sampleSegment(pts, 0.56, y, 0.78, y, 12, lv < 3, 0.008, rand, 1.5);
    }
    // 双通道汇流至中央精密递送头
    sampleSegment(pts, -0.52, -0.2, -0.14, 0, 28, true, 0.01, rand, 1.75);
    sampleSegment(pts, 0.52, -0.2, 0.14, 0, 28, true, 0.01, rand, 1.75);
    sampleSegment(pts, -0.52, 0.24, -0.14, 0.06, 24, false, 0.01, rand, 1.4);
    sampleSegment(pts, 0.52, 0.24, 0.14, 0.06, 24, false, 0.01, rand, 1.4);
    // 中央靶向锁定环与十字准星
    sampleCircle(pts, 0, 0, 0.3, 66, false, 0.012, rand, 1.5);
    sampleCircle(pts, 0, 0, 0.18, 56, true, 0.01, rand, 2.0);
    sampleSegment(pts, 0, -0.56, 0, 0.56, 46, true, 0.008, rand, 1.8);
    sampleSegment(pts, -0.38, 0, 0.38, 0, 32, true, 0.008, rand, 1.6);
    return normalizeCloud(pts, rand);
  };

  return [buildIns01(), buildIns02(), buildIns03(), buildIns04(), buildIns05()];
}

const INSTRUMENT_CLOUDS = buildAllInstrumentClouds();

const CLOUD_META = [
  { code: 'INS-01', title: 'MICROFLUIDIC OPTICAL ARRAY', scale: 'PLANAR 1:2.5mm' },
  { code: 'INS-02', title: 'NANOPORE SEQUENCING MATRIX', scale: 'PLANAR 1:10mm' },
  { code: 'INS-03', title: 'CRYO TELEMETRY CAROUSEL', scale: 'PLANAR 1:50mm' },
  { code: 'INS-04', title: 'HEPA AIRLOCK MANIFOLD', scale: 'PLANAR 1:250mm' },
  { code: 'INS-05', title: 'DUAL-CHANNEL DELIVERY CONSOLE', scale: 'PLANAR 1:15mm' },
];

/**
 * LiDAR 风格平面点云渲染器
 * 随滚轮或手动切换，820 枚激光扫描点实时平滑变形成对应器械/设施的平面工程构型。
 */
export const PointCloudInstrumentCanvas: React.FC<PointCloudInstrumentCanvasProps> = ({
  activeIndex,
  progress,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const activeIdxRef = useRef(activeIndex);
  activeIdxRef.current = activeIndex;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // 粒子实时状态数组，初始化在 INS-01 构型上
    const initial = INSTRUMENT_CLOUDS[0];
    const current = initial.map((p) => ({
      x: p.x,
      y: p.y,
      accentMix: p.accent ? 1 : 0,
      size: p.size,
      phase: Math.random() * Math.PI * 2,
    }));

    let rafId = 0;
    let width = 640;
    let height = 420;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(220, rect.width);
      height = Math.max(200, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    let resizeRaf = 0;
    const ro = new ResizeObserver(() => {
      window.cancelAnimationFrame(resizeRaf);
      resizeRaf = window.requestAnimationFrame(resize);
    });
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    const render = (now: number) => {
      const t = now * 0.001;
      const targetCloud =
        INSTRUMENT_CLOUDS[activeIdxRef.current] ?? INSTRUMENT_CLOUDS[0];

      // 纯黑清屏
      ctx.fillStyle = '#030305';
      ctx.fillRect(0, 0, width, height);

      // 绘制暗场工程平面标尺网格
      const step = 36;
      ctx.strokeStyle = 'rgba(255,255,255,0.035)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let gx = step; gx < width; gx += step) {
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, height);
      }
      for (let gy = step; gy < height; gy += step) {
        ctx.moveTo(0, gy);
        ctx.lineTo(width, gy);
      }
      ctx.stroke();

      // 中心十字基准轴
      const cx = width * 0.5;
      const cy = height * 0.5;
      const scaleX = width * 0.42;
      const scaleY = height * 0.42;
      const scale = Math.min(scaleX, scaleY * 1.32);

      ctx.strokeStyle = 'rgba(191,255,60,0.09)';
      ctx.setLineDash([4, 6]);
      ctx.beginPath();
      ctx.moveTo(24, cy);
      ctx.lineTo(width - 24, cy);
      ctx.moveTo(cx, 24);
      ctx.lineTo(cx, height - 24);
      ctx.stroke();
      ctx.setLineDash([]);

      // 水平移动激光扫描光幕
      const scanNorm = Math.sin(t * 0.9) * 0.92;
      const scanX = cx + scanNorm * scale;
      const grad = ctx.createLinearGradient(scanX - 42, 0, scanX + 42, 0);
      grad.addColorStop(0, 'rgba(191,255,60,0)');
      grad.addColorStop(0.5, 'rgba(191,255,60,0.085)');
      grad.addColorStop(1, 'rgba(191,255,60,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(scanX - 42, 0, 84, height);

      // 更新并渲染全部 820 枚点云粒子
      for (let i = 0; i < POINT_COUNT; i++) {
        const p = current[i];
        const target = targetCloud[i];

        // 指数阻尼平滑插值，制造真实激光点云重构感
        p.x += (target.x - p.x) * 0.085;
        p.y += (target.y - p.y) * 0.085;
        const targetAccent = target.accent ? 1 : 0;
        p.accentMix += (targetAccent - p.accentMix) * 0.09;
        p.size += (target.size - p.size) * 0.1;

        // 轻微仪器呼吸微振
        const breathX = Math.cos(t * 1.7 + p.phase) * 0.0028;
        const breathY = Math.sin(t * 1.4 + p.phase) * 0.0028;

        const sx = cx + (p.x + breathX) * scale;
        const sy = cy + (p.y + breathY) * scale;

        // 激光扫过瞬间提亮
        const distScan = Math.abs(p.x - scanNorm);
        const scanBoost = distScan < 0.08 ? (1 - distScan / 0.08) * 0.55 : 0;

        const r = Math.round(230 + (191 - 230) * p.accentMix);
        const g = Math.round(234 + (255 - 234) * p.accentMix);
        const b = Math.round(240 + (60 - 240) * p.accentMix);
        const alpha = Math.min(
          1,
          0.32 + p.accentMix * 0.58 + scanBoost
        );

        ctx.fillStyle = `rgba(${r},${g},${b},${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, p.size + scanBoost * 0.9, 0, Math.PI * 2);
        ctx.fill();
      }

      // 四角光学标定角标
      const pad = 16;
      const arm = 14;
      ctx.strokeStyle = 'rgba(191,255,60,0.65)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(pad, pad + arm);
      ctx.lineTo(pad, pad);
      ctx.lineTo(pad + arm, pad);
      ctx.moveTo(width - pad - arm, pad);
      ctx.lineTo(width - pad, pad);
      ctx.lineTo(width - pad, pad + arm);
      ctx.moveTo(pad, height - pad - arm);
      ctx.lineTo(pad, height - pad);
      ctx.lineTo(pad + arm, height - pad);
      ctx.moveTo(width - pad - arm, height - pad);
      ctx.lineTo(width - pad, height - pad);
      ctx.lineTo(width - pad, height - pad - arm);
      ctx.stroke();

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.cancelAnimationFrame(resizeRaf);
      ro.disconnect();
    };
  }, []);

  const meta = CLOUD_META[activeIndex] ?? CLOUD_META[0];

  return (
    <div className="relative flex h-full min-h-[260px] flex-col border border-white/15 bg-[#030305] sm:min-h-[380px] lg:min-h-[460px]">
      {/* 顶部点云遥测头 */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-black/85 px-4 py-3 font-mono text-[10px] tracking-[0.14em] sm:px-5 sm:py-3.5 sm:tracking-[0.18em]">
        <div className="flex items-center gap-2.5">
          <span className="signal-dot h-1.5 w-1.5 rounded-full bg-[#bfff3c]" />
          <span className="font-bold text-[#bfff3c]">
            POINT-CLOUD PLANAR // {meta.code}
          </span>
        </div>
        <span className="text-[#7E7E88]">
          {meta.title} · {meta.scale}
        </span>
      </div>

      {/* 高帧率点云平面图画布 */}
      <div className="relative flex-1 overflow-hidden">
        <canvas
          ref={canvasRef}
          className="block h-full w-full"
          aria-label={`${meta.code} 设施点云平面图`}
        />

        {/* 左下角点云密度注记 */}
        <div className="pointer-events-none absolute bottom-3 left-3.5 font-mono text-[9px] tracking-[0.14em] text-[#7E7E88] sm:bottom-4 sm:left-5 sm:text-[10px] sm:tracking-[0.18em]">
          <div>VERTICES: {POINT_COUNT} PTS</div>
          <div className="text-[#bfff3c]">
            SCAN SEQUENCE: {String(activeIndex + 1).padStart(2, '0')} / 05
          </div>
        </div>

        {/* 右下角实时总进度百分比 */}
        <div className="pointer-events-none absolute bottom-3 right-3.5 text-right font-mono text-[9px] tracking-[0.14em] text-[#7E7E88] sm:bottom-4 sm:right-5 sm:text-[10px] sm:tracking-[0.18em]">
          <div>SCROLL LOCK</div>
          <div className="text-white font-bold">
            {String(Math.round(progress * 100)).padStart(3, '0')}%
          </div>
        </div>
      </div>
    </div>
  );
};
