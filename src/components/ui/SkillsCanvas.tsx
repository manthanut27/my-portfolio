import React, { useEffect, useRef, useState, useCallback } from 'react';

export type SkillCategory = 'Frontend' | 'Backend & DB' | 'DevOps & Tools' | 'Creative 3D';
export type SkillTier = 'Confident' | 'Intermediate' | 'Learning';

export interface CanvasSkillNode {
  name: string;
  category: SkillCategory;
  label: SkillTier;
}

interface SkillsCanvasProps {
  skills: CanvasSkillNode[];
  activeCategory: string;
  selectedSkill: string | null;
  onSelectSkill: (name: string) => void;
  paused: boolean;
}

interface Point {
  x: number;
  y: number;
}

interface NodeLayout {
  skill: CanvasSkillNode;
  x: number;
  y: number;
  w: number;
  h: number;
  lane: SkillCategory;
  path: Point[];
  pathLength: number;
}

interface LaneLayout {
  category: SkillCategory;
  indexLabel: string;
  spineY: number;
  headerY: number;
  nodes: NodeLayout[];
}

const LANES: { category: SkillCategory; indexLabel: string }[] = [
  { category: 'Frontend', indexLabel: '01 · FRONTEND' },
  { category: 'Backend & DB', indexLabel: '02 · BACKEND & DB' },
  { category: 'DevOps & Tools', indexLabel: '03 · DEVOPS & TOOLS' },
  { category: 'Creative 3D', indexLabel: '04 · CREATIVE 3D' },
];

const COLORS = {
  bg: '#f8fafc',
  dotGrid: '#e2e8f0',
  spine: '#cbd5e1',
  connector: '#cbd5e1',
  connectorActive: '#94a3b8',
  accent: '#fe6334',
  nodeBg: '#ffffff',
  nodeBorder: '#e2e8f0',
  nodeHoverBorder: '#94a3b8',
  nodeSelectedBg: '#0f172a',
  nodeText: '#0f172a',
  nodeSelectedText: '#ffffff',
  mutedText: '#64748b',
  tierConfident: '#0f172a',
  tierIntermediate: '#64748b',
  tierLearning: '#94a3b8',
};

function computePolylineLength(pts: Point[]): number {
  let total = 0;
  for (let i = 1; i < pts.length; i++) {
    const dx = pts[i].x - pts[i - 1].x;
    const dy = pts[i].y - pts[i - 1].y;
    total += Math.hypot(dx, dy);
  }
  return total;
}

function samplePolyline(pts: Point[], distance: number): Point {
  if (pts.length === 0) return { x: 0, y: 0 };
  if (distance <= 0) return pts[0];
  let remaining = distance;
  for (let i = 1; i < pts.length; i++) {
    const dx = pts[i].x - pts[i - 1].x;
    const dy = pts[i].y - pts[i - 1].y;
    const segLen = Math.hypot(dx, dy);
    if (remaining <= segLen && segLen > 0) {
      const t = remaining / segLen;
      return {
        x: pts[i - 1].x + dx * t,
        y: pts[i - 1].y + dy * t,
      };
    }
    remaining -= segLen;
  }
  return pts[pts.length - 1];
}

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

function drawRoundedElbowPath(ctx: CanvasRenderingContext2D, pts: Point[], radius = 6) {
  if (pts.length < 2) return;
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);
  for (let i = 1; i < pts.length - 1; i++) {
    const prev = pts[i - 1];
    const curr = pts[i];
    const next = pts[i + 1];
    const d1 = Math.hypot(curr.x - prev.x, curr.y - prev.y);
    const d2 = Math.hypot(next.x - curr.x, next.y - curr.y);
    const r = Math.min(radius, d1 / 2, d2 / 2);
    ctx.arcTo(curr.x, curr.y, next.x, next.y, r);
  }
  const last = pts[pts.length - 1];
  ctx.lineTo(last.x, last.y);
}

export const SkillsCanvas: React.FC<SkillsCanvasProps> = ({
  skills,
  activeCategory,
  selectedSkill,
  onSelectSkill,
  paused,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const nodesRef = useRef<NodeLayout[]>([]);
  const lanesRef = useRef<LaneLayout[]>([]);
  const sizeRef = useRef<{ width: number; height: number }>({ width: 800, height: 460 });
  const [canvasHeight, setCanvasHeight] = useState<number>(460);
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);
  const [isVisible, setIsVisible] = useState<boolean>(true);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);

  // Respect prefers-reduced-motion
  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!mq) return;
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Pause animation when off-screen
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

  const computeLayout = useCallback(
    (width: number, ctx: CanvasRenderingContext2D) => {
      const isMobile = width < 640;
      const spineX = isMobile ? 16 : 32;
      const laneLeft = isMobile ? 32 : 56;
      const rightPad = isMobile ? 14 : 24;
      const maxRowWidth = Math.max(180, width - laneLeft - rightPad);

      const nodeH = isMobile ? 34 : 38;
      const nodeGapX = isMobile ? 8 : 10;
      const nodeGapY = isMobile ? 8 : 10;
      const laneGapY = isMobile ? 22 : 26;
      const headerHeight = isMobile ? 20 : 22;

      ctx.font = isMobile
        ? '600 12px "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif'
        : '600 13px "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif';

      const lanes: LaneLayout[] = [];
      const allNodes: NodeLayout[] = [];
      let cursorY = isMobile ? 18 : 24;

      for (const laneMeta of LANES) {
        const laneSkills = skills.filter((s) => s.category === laneMeta.category);
        const headerY = cursorY;
        const nodesStartY = headerY + headerHeight;
        const spineY = nodesStartY + nodeH / 2;

        let rowX = laneLeft;
        let rowY = nodesStartY;
        const laneNodes: NodeLayout[] = [];

        for (const skill of laneSkills) {
          const textW = ctx.measureText(skill.name).width;
          const dotAndPad = isMobile ? 28 : 34;
          const nodeW = Math.min(maxRowWidth, Math.ceil(textW + dotAndPad));

          if (rowX > laneLeft && rowX + nodeW > laneLeft + maxRowWidth) {
            rowX = laneLeft;
            rowY += nodeH + nodeGapY;
          }

          const nodeMidY = rowY + nodeH / 2;
          const branchX = spineX + (isMobile ? 8 : 12);

          const path: Point[] =
            Math.abs(nodeMidY - spineY) < 1
              ? [
                  { x: spineX, y: spineY },
                  { x: rowX, y: nodeMidY },
                ]
              : [
                  { x: spineX, y: spineY },
                  { x: branchX, y: spineY },
                  { x: branchX, y: nodeMidY },
                  { x: rowX, y: nodeMidY },
                ];

          const nodeLayout: NodeLayout = {
            skill,
            x: rowX,
            y: rowY,
            w: nodeW,
            h: nodeH,
            lane: laneMeta.category,
            path,
            pathLength: computePolylineLength(path),
          };

          laneNodes.push(nodeLayout);
          allNodes.push(nodeLayout);
          rowX += nodeW + nodeGapX;
        }

        lanes.push({
          category: laneMeta.category,
          indexLabel: laneMeta.indexLabel,
          spineY,
          headerY,
          nodes: laneNodes,
        });

        cursorY = rowY + nodeH + laneGapY;
      }

      const totalHeight = Math.max(320, cursorY + (isMobile ? 4 : 6));
      lanesRef.current = lanes;
      nodesRef.current = allNodes;
      sizeRef.current = { width, height: totalHeight };
      setCanvasHeight((prev) => (prev !== totalHeight ? totalHeight : prev));
    },
    [skills]
  );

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

      ctx.save();
      ctx.scale(dpr, dpr);

      const isMobile = width < 640;
      const spineX = isMobile ? 16 : 32;

      // 1. Flat architectural background + dot grid
      ctx.fillStyle = COLORS.bg;
      ctx.fillRect(0, 0, width, height);

      ctx.fillStyle = COLORS.dotGrid;
      const gridStep = 24;
      for (let gx = 12; gx < width; gx += gridStep) {
        for (let gy = 12; gy < height; gy += gridStep) {
          ctx.fillRect(gx, gy, 1, 1);
        }
      }

      const lanes = lanesRef.current;
      if (lanes.length > 0) {
        const firstSpineY = lanes[0].spineY;
        const lastSpineY = lanes[lanes.length - 1].spineY;

        // 2. Vertical stack bus spine
        ctx.strokeStyle = COLORS.spine;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(spineX, firstSpineY);
        ctx.lineTo(spineX, lastSpineY);
        ctx.stroke();
      }

      const cycleMs = 3000;
      const animate = !paused && !reducedMotion && isVisible;
      const basePhase = (timeMs % cycleMs) / cycleMs;

      // 3. Draw lanes, connectors, and pulses
      lanes.forEach((lane, laneIdx) => {
        const isLaneActive = activeCategory === 'All' || activeCategory === lane.category;
        ctx.save();
        ctx.globalAlpha = isLaneActive ? 1 : 0.3;

        // Spine junction dot
        ctx.fillStyle = isLaneActive ? COLORS.nodeText : COLORS.spine;
        ctx.beginPath();
        ctx.arc(spineX, lane.spineY, 3, 0, Math.PI * 2);
        ctx.fill();

        // Lane mono header
        ctx.font = '600 10px "JetBrains Mono", ui-monospace, monospace';
        ctx.fillStyle = COLORS.mutedText;
        ctx.textBaseline = 'top';
        ctx.fillText(lane.indexLabel, isMobile ? 32 : 56, lane.headerY);

        // Connectors + animated signal pulses
        lane.nodes.forEach((node, nodeIdx) => {
          const isSelected = selectedSkill === node.skill.name;
          const isHovered = hoveredSkill === node.skill.name;

          ctx.strokeStyle =
            isSelected || isHovered ? COLORS.accent : COLORS.connector;
          ctx.lineWidth = isSelected ? 1.5 : 1;
          drawRoundedElbowPath(ctx, node.path, 6);
          ctx.stroke();

          // Signal pulse along active lane or selected node connectors
          const shouldPulse =
            animate &&
            isLaneActive &&
            (isSelected || (activeCategory !== 'All' && activeCategory === lane.category) || nodeIdx % 2 === 0);

          if (shouldPulse && node.pathLength > 4) {
            const offset = ((laneIdx * 0.23 + nodeIdx * 0.14) % 1);
            const t = (basePhase + offset) % 1;
            const pulseDist = t * node.pathLength;
            const pt = samplePolyline(node.path, pulseDist);

            ctx.fillStyle = COLORS.accent;
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, isSelected ? 3 : 2.2, 0, Math.PI * 2);
            ctx.fill();
          }
        });

        ctx.restore();
      });

      // 4. Draw skill nodes
      nodesRef.current.forEach((node) => {
        const isLaneActive = activeCategory === 'All' || activeCategory === node.lane;
        const isSelected = selectedSkill === node.skill.name;
        const isHovered = hoveredSkill === node.skill.name;

        ctx.save();
        ctx.globalAlpha = isLaneActive || isSelected ? 1 : 0.32;

        drawRoundedRect(ctx, node.x, node.y, node.w, node.h, 8);
        ctx.fillStyle = isSelected ? COLORS.nodeSelectedBg : COLORS.nodeBg;
        ctx.fill();

        ctx.lineWidth = isSelected || isHovered ? 1.5 : 1;
        ctx.strokeStyle = isSelected
          ? COLORS.accent
          : isHovered
          ? COLORS.nodeHoverBorder
          : COLORS.nodeBorder;
        ctx.stroke();

        // Tier indicator dot
        const dotX = node.x + (isMobile ? 11 : 13);
        const dotY = node.y + node.h / 2;
        ctx.fillStyle = isSelected
          ? COLORS.accent
          : node.skill.label === 'Confident'
          ? COLORS.tierConfident
          : node.skill.label === 'Intermediate'
          ? COLORS.tierIntermediate
          : COLORS.tierLearning;
        ctx.beginPath();
        ctx.arc(dotX, dotY, 3, 0, Math.PI * 2);
        ctx.fill();

        // Skill name label
        ctx.font = isMobile
          ? '600 12px "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif'
          : '600 13px "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif';
        ctx.fillStyle = isSelected ? COLORS.nodeSelectedText : COLORS.nodeText;
        ctx.textBaseline = 'middle';
        ctx.fillText(node.skill.name, dotX + 9, dotY + 0.5);

        ctx.restore();
      });

      ctx.restore();
    },
    [activeCategory, hoveredSkill, isVisible, paused, reducedMotion, selectedSkill]
  );

  // Measure container width with ResizeObserver
  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const updateSize = () => {
      const rect = container.getBoundingClientRect();
      if (rect.width > 0) {
        computeLayout(rect.width, ctx);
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
  }, [computeLayout, drawFrame]);

  // Animation loop
  useEffect(() => {
    drawFrame(performance.now());
    if (paused || reducedMotion || !isVisible) return;

    let rafId = 0;
    const tick = (now: number) => {
      drawFrame(now);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [drawFrame, paused, reducedMotion, isVisible]);

  const hitTest = (clientX: number, clientY: number): NodeLayout | null => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    for (const node of nodesRef.current) {
      if (x >= node.x && x <= node.x + node.w && y >= node.y && y <= node.y + node.h) {
        return node;
      }
    }
    return null;
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const hit = hitTest(e.clientX, e.clientY);
    const nextHover = hit ? hit.skill.name : null;
    if (nextHover !== hoveredSkill) {
      setHoveredSkill(nextHover);
    }
  };

  const handleClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const hit = hitTest(e.clientX, e.clientY);
    if (hit) {
      onSelectSkill(hit.skill.name);
    }
  };

  return (
    <div
      ref={containerRef}
      className="w-full relative rounded-xl border border-slate-200 bg-slate-50 overflow-hidden"
      style={{ height: `${canvasHeight}px` }}
    >
      <canvas
        ref={canvasRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setHoveredSkill(null)}
        onClick={handleClick}
        style={{
          width: '100%',
          height: `${canvasHeight}px`,
          display: 'block',
          cursor: hoveredSkill ? 'pointer' : 'default',
        }}
        aria-label="Interactive 4-lane system architecture map of technical skills"
        role="img"
      />
    </div>
  );
};

export default SkillsCanvas;
