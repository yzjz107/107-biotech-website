import React, { useEffect, useRef } from 'react';

interface AmbientPointCloudProps {
  scrollProgress: number;
  activeSection: string;
}

interface Point3D {
  x: number;
  y: number;
  z: number;
  accent: boolean;
  size: number;
}

const TOTAL_POINTS = 960;

function makeRng(seedStart: number) {
  let s = seedStart >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/**
 * 为 8 个章节分别生成具有高度辨识度的三维点阵几何体（均包含精确 TOTAL_POINTS 个点）
 */
function buildSectionShapes(): Record<string, Point3D[]> {
  // 0. hero: 三维透视波浪地形 + 上空星尘
  const buildHero = (): Point3D[] => {
    const rand = makeRng(10700);
    const pts: Point3D[] = [];
    const cols = 38;
    const rows = 22;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (pts.length >= TOTAL_POINTS - 124) break;
        const u = (c / (cols - 1)) * 2 - 1;
        const v = (r / (rows - 1)) * 2 - 1;
        const h = Math.sin(u * 2.8 + v * 2.2) * 0.18 + Math.cos(u * 1.4 - v * 2.6) * 0.12;
        pts.push({
          x: u * 2.15 + (rand() - 0.5) * 0.04,
          y: 0.42 + h,
          z: v * 1.85 + (rand() - 0.5) * 0.04,
          accent: rand() < 0.14 || h < -0.18,
          size: 1.2 + rand() * 1.1,
        });
      }
    }
    while (pts.length < TOTAL_POINTS) {
      pts.push({
        x: (rand() - 0.5) * 3.2,
        y: (rand() - 0.5) * 1.9,
        z: (rand() - 0.5) * 2.6,
        accent: rand() < 0.18,
        size: 1.0 + rand() * 1.2,
      });
    }
    return pts;
  };

  // 1. manifesto: 三维星环带 + 中心悬浮晶格核
  const buildManifesto = (): Point3D[] => {
    const rand = makeRng(10701);
    const pts: Point3D[] = [];
    for (let i = 0; i < TOTAL_POINTS; i++) {
      if (i < 660) {
        // 双倾角三维轨道星环
        const t = (i / 660) * Math.PI * 2;
        const ring = i % 2 === 0 ? 1.45 : 1.05;
        const tilt = i % 2 === 0 ? 0.42 : -0.35;
        const r = ring + (rand() - 0.5) * 0.28;
        const x = Math.cos(t) * r;
        const y0 = (rand() - 0.5) * 0.14;
        const z0 = Math.sin(t) * r;
        pts.push({
          x,
          y: y0 * Math.cos(tilt) - z0 * Math.sin(tilt),
          z: y0 * Math.sin(tilt) + z0 * Math.cos(tilt),
          accent: i % 6 === 0,
          size: 1.25 + rand() * 1.2,
        });
      } else {
        // 中央规则 3D 立方晶格散落点
        const phi = Math.acos(2 * rand() - 1);
        const theta = rand() * Math.PI * 2;
        const rad = 0.25 + rand() * 0.42;
        pts.push({
          x: rad * Math.sin(phi) * Math.cos(theta),
          y: rad * Math.cos(phi),
          z: rad * Math.sin(phi) * Math.sin(theta),
          accent: rand() < 0.22,
          size: 1.1 + rand() * 1.0,
        });
      }
    }
    return pts;
  };

  // 2. architecture: 左右双轮耦合球体 + 中央双向粒子流桥
  const buildArchitecture = (): Point3D[] => {
    const rand = makeRng(10702);
    const pts: Point3D[] = [];
    for (let i = 0; i < TOTAL_POINTS; i++) {
      if (i < 400) {
        // 左翼球体（基因工程）
        const phi = Math.acos(2 * rand() - 1);
        const theta = rand() * Math.PI * 2;
        const r = 0.68 + (rand() - 0.5) * 0.08;
        pts.push({
          x: -1.05 + r * Math.sin(phi) * Math.cos(theta),
          y: r * Math.cos(phi),
          z: r * Math.sin(phi) * Math.sin(theta),
          accent: rand() < 0.18,
          size: 1.25 + rand() * 1.1,
        });
      } else if (i < 800) {
        // 右翼球体（生物技术）
        const phi = Math.acos(2 * rand() - 1);
        const theta = rand() * Math.PI * 2;
        const r = 0.68 + (rand() - 0.5) * 0.08;
        pts.push({
          x: 1.05 + r * Math.sin(phi) * Math.cos(theta),
          y: r * Math.cos(phi),
          z: r * Math.sin(phi) * Math.sin(theta),
          accent: rand() < 0.18,
          size: 1.25 + rand() * 1.1,
        });
      } else {
        // 中央双向流道桥
        const t = ((i - 800) / 160) * 2 - 1;
        const stream = i % 2 === 0 ? 0.16 : -0.16;
        pts.push({
          x: t * 0.95,
          y: stream + Math.sin(t * 4) * 0.05 + (rand() - 0.5) * 0.06,
          z: (rand() - 0.5) * 0.25,
          accent: true,
          size: 1.4 + rand() * 0.9,
        });
      }
    }
    return pts;
  };

  // 3. gene-engineering: 巨型斜置三维双螺旋
  const buildGenetics = (): Point3D[] => {
    const rand = makeRng(10703);
    const pts: Point3D[] = [];
    for (let i = 0; i < TOTAL_POINTS; i++) {
      if (i < 720) {
        const strand = i % 2 === 0 ? 0 : Math.PI;
        const t = ((i / 720) - 0.5) * Math.PI * 4.5;
        const radius = 0.65 + (rand() - 0.5) * 0.07;
        const lx = Math.cos(t + strand) * radius;
        const lz = Math.sin(t + strand) * radius;
        const ly = (i / 720 - 0.5) * 2.55;
        // 绕 Z 轴倾斜 24° 增加张力
        const tilt = 0.42;
        pts.push({
          x: lx * Math.cos(tilt) - ly * Math.sin(tilt),
          y: lx * Math.sin(tilt) + ly * Math.cos(tilt),
          z: lz,
          accent: i % 8 === 0,
          size: 1.35 + rand() * 1.1,
        });
      } else {
        // 横向碱基桥连点阵
        const rungIdx = Math.floor((i - 720) / 12);
        const step = ((i - 720) % 12) / 11;
        const t = ((rungIdx / 20) - 0.5) * Math.PI * 4.5;
        const ly = (rungIdx / 20 - 0.5) * 2.4;
        const x1 = Math.cos(t) * 0.65;
        const z1 = Math.sin(t) * 0.65;
        const x2 = Math.cos(t + Math.PI) * 0.65;
        const z2 = Math.sin(t + Math.PI) * 0.65;
        const lx = x1 + (x2 - x1) * step;
        const lz = z1 + (z2 - z1) * step;
        const tilt = 0.42;
        pts.push({
          x: lx * Math.cos(tilt) - ly * Math.sin(tilt),
          y: lx * Math.sin(tilt) + ly * Math.cos(tilt),
          z: lz,
          accent: true,
          size: 1.2 + rand() * 0.8,
        });
      }
    }
    return pts;
  };

  // 4. containment: 圆柱形密闭收容隔离力场笼
  const buildContainment = (): Point3D[] => {
    const rand = makeRng(10704);
    const pts: Point3D[] = [];
    for (let i = 0; i < TOTAL_POINTS; i++) {
      if (i < 600) {
        // 8 道垂直气密环形箍
        const ringIdx = Math.floor(i / 75);
        const angle = ((i % 75) / 75) * Math.PI * 2;
        const r = 1.25 + (rand() - 0.5) * 0.04;
        const y = -1.05 + (ringIdx / 7) * 2.1;
        pts.push({
          x: Math.cos(angle) * r,
          y,
          z: Math.sin(angle) * r,
          accent: ringIdx === 3 || ringIdx === 4,
          size: 1.25 + rand() * 0.9,
        });
      } else {
        // 16 根垂直密闭立柱
        const colIdx = (i - 600) % 16;
        const hFrac = Math.floor((i - 600) / 16) / 22;
        const angle = (colIdx / 16) * Math.PI * 2;
        const r = 1.25;
        pts.push({
          x: Math.cos(angle) * r,
          y: -1.05 + hFrac * 2.1,
          z: Math.sin(angle) * r,
          accent: colIdx % 4 === 0,
          size: 1.15 + rand() * 0.9,
        });
      }
    }
    return pts;
  };

  // 5. biomedical: 三维多层悬浮微流控晶片正交矩阵
  const buildBiomedical = (): Point3D[] => {
    const rand = makeRng(10705);
    const pts: Point3D[] = [];
    const layers = [-0.65, 0, 0.65];
    for (let i = 0; i < TOTAL_POINTS; i++) {
      const layer = layers[i % 3];
      const gridIdx = Math.floor(i / 3);
      const gx = (gridIdx % 18) / 17 * 2 - 1;
      const gz = Math.floor(gridIdx / 18) / 17 * 2 - 1;
      pts.push({
        x: gx * 1.6 + (rand() - 0.5) * 0.03,
        y: layer + (rand() - 0.5) * 0.03,
        z: gz * 1.4 + (rand() - 0.5) * 0.03,
        accent: i % 9 === 0 || Math.abs(gx) < 0.18,
        size: 1.2 + rand() * 1.0,
      });
    }
    return pts;
  };

  // 6. facility: 五分区三维错落建筑立方群落
  const buildFacility = (): Point3D[] => {
    const rand = makeRng(10706);
    const pts: Point3D[] = [];
    const centers = [
      [-1.25, 0.15, -0.55],
      [-0.55, -0.22, 0.62],
      [0.15, 0.25, -0.25],
      [0.85, -0.15, 0.52],
      [1.35, 0.1, -0.45],
    ];
    for (let i = 0; i < TOTAL_POINTS; i++) {
      const [cx, cy, cz] = centers[i % 5];
      // 在每个专区立方表面分布点阵
      const face = Math.floor(rand() * 3);
      let dx = (rand() - 0.5) * 0.65;
      let dy = (rand() - 0.5) * 0.65;
      let dz = (rand() - 0.5) * 0.65;
      if (face === 0) dx = (rand() < 0.5 ? -1 : 1) * 0.34;
      if (face === 1) dy = (rand() < 0.5 ? -1 : 1) * 0.34;
      if (face === 2) dz = (rand() < 0.5 ? -1 : 1) * 0.34;
      pts.push({
        x: cx + dx,
        y: cy + dy,
        z: cz + dz,
        accent: i % 5 === 4 || rand() < 0.12,
        size: 1.25 + rand() * 1.0,
      });
    }
    return pts;
  };

  // 7. governance: 宏大三维保护穹顶 + 闭环脉冲底环
  const buildGovernance = (): Point3D[] => {
    const rand = makeRng(10707);
    const pts: Point3D[] = [];
    for (let i = 0; i < TOTAL_POINTS; i++) {
      if (i < 720) {
        // 黄金螺旋半球穹顶
        const idx = i + 0.5;
        const phi = Math.acos(1 - idx / 720);
        const theta = Math.PI * (1 + Math.sqrt(5)) * idx;
        const r = 1.48;
        pts.push({
          x: r * Math.sin(phi) * Math.cos(theta),
          y: 0.72 - r * Math.cos(phi) * 0.9,
          z: r * Math.sin(phi) * Math.sin(theta),
          accent: i % 7 === 0,
          size: 1.25 + rand() * 1.0,
        });
      } else {
        // 底部安全闭环激光环
        const angle = ((i - 720) / 240) * Math.PI * 2;
        const r = 1.56 + (rand() - 0.5) * 0.08;
        pts.push({
          x: Math.cos(angle) * r,
          y: 0.72 + (rand() - 0.5) * 0.05,
          z: Math.sin(angle) * r,
          accent: true,
          size: 1.5 + rand() * 0.9,
        });
      }
    }
    return pts;
  };

  return {
    hero: buildHero(),
    manifesto: buildManifesto(),
    architecture: buildArchitecture(),
    'gene-engineering': buildGenetics(),
    containment: buildContainment(),
    biomedical: buildBiomedical(),
    facility: buildFacility(),
    governance: buildGovernance(),
  };
}

const SECTION_SHAPES = buildSectionShapes();

/**
 * 全局背景三维变形点阵云图
 * 随所在章节变化动态重组 960 枚三维点的空间结构，清晰立体而不抢占文字阅读重心。
 */
export const AmbientPointCloud: React.FC<AmbientPointCloudProps> = ({
  scrollProgress,
  activeSection,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scrollRef = useRef(scrollProgress);
  const sectionRef = useRef(activeSection);
  scrollRef.current = scrollProgress;
  sectionRef.current = activeSection;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const initial = SECTION_SHAPES.hero;
    const current = initial.map((p) => ({
      x: p.x,
      y: p.y,
      z: p.z,
      accentMix: p.accent ? 1 : 0,
      size: p.size,
      phase: Math.random() * Math.PI * 2,
    }));

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = 1;
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let smoothScroll = scrollRef.current;
    let rafId = 0;
    let resizeRaf = 0;

    let isMobile = width < 768;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      isMobile = width < 768;
      // 移动端限制 DPR 上限，避免高分屏 Canvas 像素填充过载导致发热掉帧
      dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 1.75);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onResize = () => {
      window.cancelAnimationFrame(resizeRaf);
      resizeRaf = window.requestAnimationFrame(resize);
    };

    const onPointerMove = (e: PointerEvent) => {
      targetMouseX = (e.clientX / Math.max(1, width) - 0.5) * 2;
      targetMouseY = (e.clientY / Math.max(1, height) - 0.5) * 2;
    };

    resize();
    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const render = (now: number) => {
      const t = prefersReducedMotion ? 0 : now * 0.00048;

      mouseX += (targetMouseX - mouseX) * 0.045;
      mouseY += (targetMouseY - mouseY) * 0.045;
      smoothScroll += (scrollRef.current - smoothScroll) * 0.07;

      const targetShape =
        SECTION_SHAPES[sectionRef.current] ?? SECTION_SHAPES.hero;

      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.5;
      const fov = Math.min(width, height) * 0.92;

      // 三维缓慢自转 + 鼠标视差 + 滚动倾角
      const yaw = t * 0.34 + mouseX * 0.22;
      const pitch = 0.24 + mouseY * 0.14 + Math.sin(smoothScroll * Math.PI) * 0.12;
      const cosY = Math.cos(yaw);
      const sinY = Math.sin(yaw);
      const cosP = Math.cos(pitch);
      const sinP = Math.sin(pitch);

      // 移动端隔点抽样渲染以保证 60fps 流畅度，同时保持三维轮廓完整
      const step = isMobile ? 2 : 1;
      for (let i = 0; i < TOTAL_POINTS; i += step) {
        const cur = current[i];
        const tgt = targetShape[i];

        // 章节切换时丝滑三维坐标变形
        cur.x += (tgt.x - cur.x) * 0.045;
        cur.y += (tgt.y - cur.y) * 0.045;
        cur.z += (tgt.z - cur.z) * 0.045;
        cur.accentMix += ((tgt.accent ? 1 : 0) - cur.accentMix) * 0.05;
        cur.size += (tgt.size - cur.size) * 0.06;

        // 极轻微空间悬浮呼吸
        const bx = cur.x + Math.sin(t * 1.4 + cur.phase) * 0.015;
        const by = cur.y + Math.cos(t * 1.2 + cur.phase) * 0.015;
        const bz = cur.z;

        // 围绕原点进行三维旋转
        const rx = bx * cosY - bz * sinY;
        const rz1 = bx * sinY + bz * cosY;
        const ry = by * cosP - rz1 * sinP;
        const rz = by * sinP + rz1 * cosP + 2.95; // 推至相机前方安全视距

        if (rz <= 0.4) continue;

        const persp = fov / rz;
        const sx = cx + rx * persp;
        const sy = cy + ry * persp;

        if (sx < -24 || sx > width + 24 || sy < -24 || sy > height + 24) {
          continue;
        }

        // 近大远小深度系数 [0.35, 1.0]
        const depthNorm = Math.max(0.25, Math.min(1, 3.6 / rz));

        // 中央阅读区柔和压低 45% 防止抢文字，边缘保持 100% 立体清晰
        const dxNorm = (sx - cx) / Math.max(1, cx);
        const dyNorm = (sy - cy) / Math.max(1, cy);
        const radial = Math.min(1, Math.hypot(dxNorm, dyNorm));
        const centerGuard = 0.52 + radial * 0.48;

        const baseAlpha = 0.42 + cur.accentMix * 0.36;
        const alpha = Math.min(0.86, baseAlpha * depthNorm * centerGuard);

        const r = Math.round(212 + (191 - 212) * cur.accentMix);
        const g = Math.round(220 + (255 - 220) * cur.accentMix);
        const b = Math.round(230 + (60 - 230) * cur.accentMix);

        const radius = Math.max(0.85, cur.size * depthNorm * 1.08);

        ctx.fillStyle = `rgba(${r},${g},${b},${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.cancelAnimationFrame(resizeRaf);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] h-full w-full"
    />
  );
};
