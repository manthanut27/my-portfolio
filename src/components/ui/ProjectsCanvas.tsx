import React, { useEffect, useRef, useState, useCallback } from 'react';

export interface CanvasProjectItem {
  name: string;
  category: string;
  status: 'LIVE' | 'COMING SOON';
  image?: string;
}

interface ProjectsCanvasProps {
  projects: CanvasProjectItem[];
  activeIndex: number;
  onSelectIndex: (index: number) => void;
  paused: boolean;
}

interface HitBox {
  index: number;
  cx: number;
  cy: number;
  w: number;
  h: number;
  scale: number;
  tilt: number;
}

const COLORS = {
  bg: '#f8fafc',
  dotGrid: '#e2e8f0',
  orbitTrack: '#cbd5e1',
  paperBg: '#ffffff',
  paperShadow: 'rgba(15, 23, 42, 0.07)',
  paperBorder: '#e2e8f0',
  paperHoverBorder: '#94a3b8',
  accent: '#fe6334',
  ink: '#0f172a',
  muted: '#64748b',
  thumbBg: '#0f172a',
  thumbSub: '#94a3b8',
  liveDot: '#10b981',
  soonDot: '#f59e0b',
};

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.arcTo(x + w, y, x + w, y + radius, radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.arcTo(x + w, y + h, x + w - radius, y + h, radius);
  ctx.lineTo(x + radius, y + h);
  ctx.arcTo(x, y + h, x, y + h - radius, radius);
  ctx.lineTo(x, y + radius);
  ctx.arcTo(x, y, x + radius, y, radius);
  ctx.closePath();
}

function drawImageCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  x: number,
  y: number,
  w: number,
  h: number
) {
  const iw = img.naturalWidth;
  const ih = img.naturalHeight;
  if (!iw || !ih) return;
  const scale = Math.max(w / iw, h / ih);
  const sw = w / scale;
  const sh = h / scale;
  const sx = (iw - sw) / 2;
  const sy = (ih - sh) / 2;
  ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
}

function shortestAngleDiff(current: number, target: number): number {
  let diff = (target - current) % (Math.PI * 2);
  if (diff > Math.PI) diff -= Math.PI * 2;
  if (diff < -Math.PI) diff += Math.PI * 2;
  return diff;
}

export const ProjectsCanvas: React.FC<ProjectsCanvasProps> = ({
  projects,
  activeIndex,
  onSelectIndex,
  paused,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imagesRef = useRef<Record<string, HTMLImageElement>>({});
  const hitBoxesRef = useRef<HitBox[]>([]);
  const orbitAngleRef = useRef<number>(0);
  const sizeRef = useRef<{ width: number; height: number }>({ width: 800, height: 420 });

  const [canvasHeight, setCanvasHeight] = useState<number>(420);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [isVisible, setIsVisible] = useState<boolean>(true);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);
  const [, setImgTick] = useState<number>(0);

  // Preload project thumbnails
  useEffect(() => {
    projects.forEach((p) => {
      if (!p.image || imagesRef.current[p.image]) return;
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => setImgTick((t) => t + 1);
      img.src = p.image;
      imagesRef.current[p.image] = img;
    });
  }, [projects]);

  // Respect prefers-reduced-motion
  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!mq) return;
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Pause when off-screen
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]) {
          setIsVisible(entries[0].isIntersecting);
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Auto-cycle every 4s when active & not paused/hovered
  useEffect(() => {
    if (paused || reducedMotion || !isVisible || isHovered || projects.length <= 1) {
      return;
    }
    const timer = window.setInterval(() => {
      onSelectIndex((activeIndex + 1) % projects.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, [activeIndex, isHovered, isVisible, onSelectIndex, paused, projects.length, reducedMotion]);

  const drawFrame = useCallback(
    (timeMs: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const { width, height } = sizeRef.current;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.floor(width * dpr);
      const targetH = Math.floor(height * dpr);

      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      const n = projects.length;
      const targetAngle = n > 0 ? -(activeIndex / n) * Math.PI * 2 : 0;
      if (reducedMotion) {
        orbitAngleRef.current = targetAngle;
      } else {
        const diff = shortestAngleDiff(orbitAngleRef.current, targetAngle);
        orbitAngleRef.current += diff * 0.12;
      }

      ctx.save();
      ctx.scale(dpr, dpr);

      const isMobile = width < 640;
      const centerX = width / 2;
      const centerY = height * 0.5;
      const cardW = isMobile ? 182 : 240;
      const cardH = isMobile ? 210 : 260;
      const radiusX = Math.max(64, Math.min(width * (isMobile ? 0.24 : 0.31), width / 2 - cardW * 0.56));
      const radiusY = isMobile ? 34 : 50;

      // 1. Flat architectural background + dot grid
      ctx.fillStyle = COLORS.bg;
      ctx.fillRect(0, 0, width, height);

      ctx.fillStyle = COLORS.dotGrid;
      for (let gx = 12; gx < width; gx += 24) {
        for (let gy = 12; gy < height; gy += 24) {
          ctx.fillRect(gx, gy, 1, 1);
        }
      }

      // 2. Subtle elliptical orbit track
      if (n > 1) {
        ctx.save();
        ctx.strokeStyle = COLORS.orbitTrack;
        ctx.lineWidth = 1;
        ctx.setLineDash([4, 6]);
        ctx.beginPath();
        ctx.ellipse(centerX, centerY, radiusX, radiusY, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // 3. Compute 2.5D positions and depth-sort back-to-front
      const animateBob = !paused && !reducedMotion && isVisible;
      const items = projects.map((project, i) => {
        const theta = (n > 0 ? (i / n) * Math.PI * 2 : 0) + orbitAngleRef.current + Math.PI / 2;
        const sinT = Math.sin(theta);
        const cosT = Math.cos(theta);
        const depth = (sinT + 1) / 2; // 0 = back, 1 = front
        const bob = animateBob ? Math.sin(timeMs * 0.0018 + i * 1.4) * (isMobile ? 3 : 4.5) : 0;

        const cx = centerX + cosT * radiusX;
        const cy = centerY + sinT * radiusY + bob;
        const scale = isMobile ? 0.68 + 0.32 * depth : 0.62 + 0.38 * depth;
        const tilt = cosT * (isMobile ? 0.04 : 0.065);
        const alpha = 0.56 + 0.44 * depth;

        return { project, index: i, cx, cy, depth, scale, tilt, alpha };
      });

      items.sort((a, b) => a.depth - b.depth);

      const newHitBoxes: HitBox[] = [];

      // 4. Draw each floating paper sheet
      items.forEach(({ project, index, cx, cy, depth, scale, tilt, alpha }) => {
        const isActive = index === activeIndex;
        const isHover = index === hoveredIndex;

        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(tilt);
        ctx.scale(scale, scale);
        ctx.globalAlpha = alpha;

        const left = -cardW / 2;
        const top = -cardH / 2;

        // Neutral flat offset depth shadow (no neon glow / shadowBlur)
        if (isActive || depth > 0.65) {
          drawRoundedRect(ctx, left, top + (isActive ? 8 : 5), cardW, cardH, 12);
          ctx.fillStyle = COLORS.paperShadow;
          ctx.fill();
        }

        // Paper sheet body
        drawRoundedRect(ctx, left, top, cardW, cardH, 12);
        ctx.fillStyle = COLORS.paperBg;
        ctx.fill();

        ctx.lineWidth = isActive ? 2 : isHover ? 1.5 : 1;
        ctx.strokeStyle = isActive
          ? COLORS.accent
          : isHover
          ? COLORS.paperHoverBorder
          : COLORS.paperBorder;
        ctx.stroke();

        // Thumbnail frame
        const pad = isMobile ? 9 : 11;
        const thumbW = cardW - pad * 2;
        const thumbH = Math.round(cardH * 0.56);
        const thumbX = left + pad;
        const thumbY = top + pad;

        ctx.save();
        drawRoundedRect(ctx, thumbX, thumbY, thumbW, thumbH, 8);
        ctx.clip();

        const img = project.image ? imagesRef.current[project.image] : undefined;
        if (img && img.complete && img.naturalWidth > 0) {
          drawImageCover(ctx, img, thumbX, thumbY, thumbW, thumbH);
        } else {
          ctx.fillStyle = COLORS.thumbBg;
          ctx.fillRect(thumbX, thumbY, thumbW, thumbH);
          ctx.font = '600 9px "JetBrains Mono", ui-monospace, monospace';
          ctx.fillStyle = COLORS.thumbSub;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(
            project.status === 'LIVE' ? 'LOADING PREVIEW' : 'IN DEVELOPMENT',
            0,
            thumbY + thumbH / 2 - 8
          );
          ctx.font = '600 12px "Plus Jakarta Sans", sans-serif';
          ctx.fillStyle = '#ffffff';
          ctx.fillText(project.name, 0, thumbY + thumbH / 2 + 10);
        }
        ctx.restore();

        // Hairline border around thumbnail
        drawRoundedRect(ctx, thumbX, thumbY, thumbW, thumbH, 8);
        ctx.lineWidth = 1;
        ctx.strokeStyle = '#e2e8f0';
        ctx.stroke();

        // Category + Status dot row
        const metaY = thumbY + thumbH + (isMobile ? 14 : 18);
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.font = isMobile
          ? '500 9px "JetBrains Mono", ui-monospace, monospace'
          : '500 10px "JetBrains Mono", ui-monospace, monospace';
        ctx.fillStyle = COLORS.muted;
        ctx.fillText(project.category.toUpperCase(), thumbX, metaY);

        // Status dot on right
        ctx.fillStyle = project.status === 'LIVE' ? COLORS.liveDot : COLORS.soonDot;
        ctx.beginPath();
        ctx.arc(thumbX + thumbW - 4, metaY, 3.5, 0, Math.PI * 2);
        ctx.fill();

        // Project Title
        const titleY = metaY + (isMobile ? 18 : 22);
        ctx.font = isMobile
          ? '600 13px "Plus Jakarta Sans", -apple-system, sans-serif'
          : '600 15px "Plus Jakarta Sans", -apple-system, sans-serif';
        ctx.fillStyle = COLORS.ink;
        ctx.fillText(project.name, thumbX, titleY, thumbW);

        // Subtle index label bottom-left
        ctx.font = '500 9px "JetBrains Mono", ui-monospace, monospace';
        ctx.fillStyle = isActive ? COLORS.accent : COLORS.muted;
        ctx.fillText(
          `${String(index + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}`,
          thumbX,
          top + cardH - (isMobile ? 12 : 14)
        );

        ctx.restore();

        newHitBoxes.push({
          index,
          cx,
          cy,
          w: cardW,
          h: cardH,
          scale,
          tilt,
        });
      });

      // Store front-to-back for hit-testing
      hitBoxesRef.current = newHitBoxes.reverse();
      ctx.restore();
    },
    [activeIndex, hoveredIndex, isVisible, paused, projects, reducedMotion]
  );

  // Measure container width with ResizeObserver
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const updateSize = () => {
      const rect = container.getBoundingClientRect();
      if (rect.width > 0) {
        const nextH = rect.width < 640 ? 330 : 410;
        sizeRef.current = { width: rect.width, height: nextH };
        setCanvasHeight((prev) => (prev !== nextH ? nextH : prev));
        drawFrame(performance.now());
      }
    };

    updateSize();

    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(updateSize);
      ro.observe(container);
      return () => ro.disconnect();
    }

    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, [drawFrame]);

  // Animation loop
  useEffect(() => {
    drawFrame(performance.now());
    if (!isVisible) return;

    let rafId = 0;
    const tick = (now: number) => {
      drawFrame(now);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [drawFrame, isVisible]);

  const hitTest = (clientX: number, clientY: number): number | null => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    const px = clientX - rect.left;
    const py = clientY - rect.top;

    for (const box of hitBoxesRef.current) {
      const dx = px - box.cx;
      const dy = py - box.cy;
      const cos = Math.cos(-box.tilt);
      const sin = Math.sin(-box.tilt);
      const lx = (dx * cos - dy * sin) / box.scale;
      const ly = (dx * sin + dy * cos) / box.scale;

      if (Math.abs(lx) <= box.w / 2 && Math.abs(ly) <= box.h / 2) {
        return box.index;
      }
    }
    return null;
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const hit = hitTest(e.clientX, e.clientY);
    if (hit !== hoveredIndex) {
      setHoveredIndex(hit);
    }
  };

  const handleClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const hit = hitTest(e.clientX, e.clientY);
    if (hit !== null) {
      onSelectIndex(hit);
    }
  };

  return (
    <div
      ref={containerRef}
      className="w-full relative rounded-xl border border-slate-200 bg-slate-50 overflow-hidden"
      style={{ height: `${canvasHeight}px` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setHoveredIndex(null);
      }}
    >
      <canvas
        ref={canvasRef}
        onMouseMove={handleMouseMove}
        onClick={handleClick}
        style={{
          width: '100%',
          height: `${canvasHeight}px`,
          display: 'block',
          cursor: hoveredIndex !== null ? 'pointer' : 'default',
        }}
        aria-label="Interactive circular showcase of floating project papers"
        role="img"
      />
    </div>
  );
};

export default ProjectsCanvas;
