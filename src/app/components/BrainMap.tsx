import React, { useMemo, useRef, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface SkillNode {
  id: string;
  name: string;
  icon: string;
  percent: number;
  color: string;
  glowColor: string;
}

interface BrainMapProps {
  skills: SkillNode[];
  totalXp: number;
  level: number;
  onNodeTap?: (id: string) => void;
}

// Positions mapped to real brain regions (top-down view)
const NODE_POSITIONS = [
  { x: 90, y: 70, label: 'Thùy trán trái' },
  { x: 230, y: 70, label: 'Thùy trán phải' },
  { x: 52, y: 155, label: 'Thùy thái dương' },
  { x: 268, y: 155, label: 'Thùy đỉnh' },
  { x: 105, y: 230, label: 'Thùy chẩm trái' },
  { x: 215, y: 230, label: 'Thùy chẩm phải' },
];

const CONNECTIONS: [number, number][] = [
  [0, 1], [0, 2], [1, 3], [2, 4], [3, 5], [4, 5], [0, 4], [1, 5], [2, 3],
];

const CONNECTION_OFFSETS = [
  { dx: 0, dy: -12 }, { dx: -8, dy: 5 }, { dx: 8, dy: 5 },
  { dx: -6, dy: 8 }, { dx: 6, dy: 8 }, { dx: 0, dy: 10 },
  { dx: -10, dy: -5 }, { dx: 10, dy: -5 }, { dx: 0, dy: -8 },
];

// Brain region clip paths for each skill (relative to brain center at 0,0)
// Each region covers the area of the brain that corresponds to that skill
const BRAIN_REGIONS = [
  // 0: Productivity → Left frontal
  'M-6,-95 C-35,-92 -55,-80 -70,-60 C-50,-40 -30,-35 -8,-40 L-3,-40 L-3,-95 Z',
  // 1: Communication → Right frontal  
  'M6,-95 C35,-92 55,-80 70,-60 C50,-40 30,-35 8,-40 L3,-40 L3,-95 Z',
  // 2: Design → Left temporal
  'M-70,-60 C-108,-36 -115,-5 -112,25 C-110,40 -105,50 -95,60 L-50,10 C-55,-15 -55,-35 -70,-60 Z',
  // 3: Coding → Right temporal/parietal
  'M70,-60 C108,-36 115,-5 112,25 C110,40 105,50 95,60 L50,10 C55,-15 55,-35 70,-60 Z',
  // 4: Mindfulness → Left occipital
  'M-95,60 C-80,85 -55,100 -10,105 L-6,105 L-6,20 L-50,10 Z',
  // 5: English → Right occipital
  'M95,60 C80,85 55,100 10,105 L6,105 L6,20 L50,10 Z',
];

// Color interpolation helper: gray → pink
function lerpColor(t: number): { fill: string; stroke: string; foldOpacity: number } {
  // t: 0 = fully gray, 1 = fully pink
  const clamped = Math.max(0, Math.min(1, t));
  // Gray: #d1d5db → Pink: #f48fb1
  const r = Math.round(209 + (244 - 209) * clamped);
  const g = Math.round(213 + (143 - 213) * clamped);
  const b = Math.round(219 + (177 - 219) * clamped);
  // Stroke gray: #9ca3af → #e91e63
  const sr = Math.round(156 + (233 - 156) * clamped);
  const sg = Math.round(163 + (30 - 163) * clamped);
  const sb = Math.round(175 + (99 - 175) * clamped);
  return {
    fill: `rgb(${r},${g},${b})`,
    stroke: `rgb(${sr},${sg},${sb})`,
    foldOpacity: 0.1 + 0.2 * clamped,
  };
}

export function BrainMap({ skills, totalXp, level, onNodeTap }: BrainMapProps) {
  const W = 320;
  const H = 300;

  // Track newly unlocked skills for burst animation
  const prevPercentsRef = useRef<number[]>(skills.map(s => s.percent));
  const [justUnlocked, setJustUnlocked] = useState<Set<number>>(new Set());

  useEffect(() => {
    const prev = prevPercentsRef.current;
    const newlyUnlocked = new Set<number>();
    skills.forEach((skill, i) => {
      if (prev[i] === 0 && skill.percent > 0) {
        newlyUnlocked.add(i);
      }
    });
    if (newlyUnlocked.size > 0) {
      setJustUnlocked(newlyUnlocked);
      // Clear after animation duration
      const timer = setTimeout(() => setJustUnlocked(new Set()), 2500);
      prevPercentsRef.current = skills.map(s => s.percent);
      return () => clearTimeout(timer);
    }
    prevPercentsRef.current = skills.map(s => s.percent);
  }, [skills]);

  const activeConnections = useMemo(() => {
    return CONNECTIONS.map(([from, to], i) => {
      const fromActive = skills[from]?.percent > 0;
      const toActive = skills[to]?.percent > 0;
      return { from, to, active: fromActive && toActive, partial: fromActive || toActive, idx: i };
    });
  }, [skills]);

  const overallPercent = useMemo(() => {
    if (skills.length === 0) return 0;
    return Math.round(skills.reduce((s, sk) => s + sk.percent, 0) / skills.length);
  }, [skills]);

  // Overall brain color based on total progress (0=gray, 100=full pink)
  const brainT = overallPercent / 100;
  const brainColors = lerpColor(brainT);

  // Per-region color: region is pink if skill is active, gray if not
  const regionColors = skills.map((skill) => {
    const t = skill.percent > 0 ? Math.max(0.4, skill.percent / 100) : 0;
    return lerpColor(t);
  });

  return (
    <div className="relative bg-white rounded-3xl p-4 card-elevated-lg overflow-hidden">
      {/* Title */}
      <div className="flex items-center justify-between mb-1 relative z-10">
        <div>
          <h3 className="text-gray-800 text-sm flex items-center gap-1.5">
            🧠 Bản đồ tri thức
          </h3>
          <p className="text-[10px] text-gray-400 mt-0.5">Não bộ đang phát triển {overallPercent}%</p>
        </div>
        <div className="flex items-center gap-1 bg-gradient-to-r from-[#0066b3] to-[#0080d4] px-2.5 py-1 rounded-full">
          <span className="text-[10px] text-white">Lv.{level}</span>
          <span className="text-[10px] text-sky-200">⚡{totalXp} XP</span>
        </div>
      </div>

      {/* Brain visualization */}
      <div className="relative flex items-center justify-center">
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} className="overflow-visible">
          <defs>
            {/* Dynamic brain gradient based on overall progress */}
            <radialGradient id="brain-fill-dynamic" cx="50%" cy="45%" r="50%">
              <stop offset="0%" stopColor={brainColors.fill} stopOpacity="0.95" />
              <stop offset="50%" stopColor={brainColors.fill} stopOpacity="0.75" />
              <stop offset="100%" stopColor={brainColors.stroke} stopOpacity="0.25" />
            </radialGradient>

            {/* Per-region gradients */}
            {regionColors.map((rc, i) => (
              <radialGradient key={`rg-${i}`} id={`region-fill-${i}`} cx="50%" cy="50%" r="60%">
                <stop offset="0%" stopColor={rc.fill} stopOpacity="0.9" />
                <stop offset="100%" stopColor={rc.fill} stopOpacity="0.5" />
              </radialGradient>
            ))}

            {/* Unlock burst filter */}
            <filter id="unlock-glow" x="-100%" y="-100%" width="300%" height="300%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="12" />
            </filter>
            <filter id="brain-glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="8" result="blur" />
              <feColorMatrix in="blur" type="matrix" values="0 0 0 0 0.04  0 0 0 0 0.4  0 0 0 0 0.7  0 0 0 0.15 0" />
            </filter>
            <filter id="node-shadow" x="-30%" y="-30%" width="160%" height="160%">
              <feDropShadow dx="0" dy="2" stdDeviation="4" floodOpacity="0.15" />
            </filter>
            <linearGradient id="brain-highlight" x1="30%" y1="0%" x2="70%" y2="100%">
              <stop offset="0%" stopColor="white" stopOpacity="0.15" />
              <stop offset="100%" stopColor="white" stopOpacity="0" />
            </linearGradient>

            {/* Clip paths for each brain region */}
            {BRAIN_REGIONS.map((path, i) => (
              <clipPath key={`clip-${i}`} id={`brain-region-clip-${i}`}>
                <path d={path} />
              </clipPath>
            ))}
          </defs>

          {/* ═══ REALISTIC BRAIN SVG (top-down view) ═══ */}
          <g transform="translate(160, 155)">
            {/* Outer glow aura - intensity based on progress */}
            <motion.ellipse
              cx="0" cy="0" rx="130" ry="115"
              fill="none" stroke={brainT > 0.3 ? '#e91e63' : '#9ca3af'} strokeWidth="1"
              opacity={0.04 + brainT * 0.08}
              animate={{ rx: [130, 135, 130], ry: [115, 120, 115] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.ellipse
              cx="0" cy="0" rx="140" ry="125"
              fill="none" stroke={brainT > 0.3 ? '#f48fb1' : '#d1d5db'} strokeWidth="0.5"
              opacity={0.03 + brainT * 0.05}
              animate={{ rx: [140, 148, 140], ry: [125, 132, 125] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            />

            {/* Brain shadow/glow */}
            <ellipse cx="2" cy="5" rx="118" ry="105" fill={brainColors.fill} opacity="0.12" filter="url(#brain-glow)" />

            {/* ── Left hemisphere base ── */}
            <motion.path
              d="M-6,-95 C-35,-92 -65,-80 -85,-60 C-108,-36 -115,-5 -112,25 C-110,48 -100,70 -80,85 C-60,100 -35,108 -10,105 L-6,105 Z"
              fill={brainColors.fill}
              stroke={brainColors.stroke}
              strokeWidth="0.8"
              initial={{ opacity: 0.3 }}
              animate={{ opacity: 0.55 }}
              transition={{ duration: 1.5 }}
            />

            {/* ── Right hemisphere base ── */}
            <motion.path
              d="M6,-95 C35,-92 65,-80 85,-60 C108,-36 115,-5 112,25 C110,48 100,70 80,85 C60,100 35,108 10,105 L6,105 Z"
              fill={brainColors.fill}
              stroke={brainColors.stroke}
              strokeWidth="0.8"
              initial={{ opacity: 0.3 }}
              animate={{ opacity: 0.55 }}
              transition={{ duration: 1.5 }}
            />

            {/* ═══ COLORED BRAIN REGIONS (overlay per skill) ═══ */}
            {BRAIN_REGIONS.map((regionPath, i) => {
              const isActive = skills[i]?.percent > 0;
              const rc = regionColors[i];
              const wasJustUnlocked = justUnlocked.has(i);

              return (
                <g key={`region-${i}`}>
                  {/* Region fill - animated color transition */}
                  <motion.path
                    d={regionPath}
                    fill={`url(#region-fill-${i})`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: isActive ? 0.65 : 0 }}
                    transition={{ duration: isActive ? 1.2 : 0.5 }}
                  />

                  {/* ── UNLOCK BURST ANIMATION ── */}
                  <AnimatePresence>
                    {wasJustUnlocked && (
                      <>
                        {/* Shockwave ring 1 */}
                        <motion.circle
                          cx={NODE_POSITIONS[i].x - 160}
                          cy={NODE_POSITIONS[i].y - 155}
                          r="5"
                          fill="none"
                          stroke="#f48fb1"
                          strokeWidth="3"
                          initial={{ r: 5, opacity: 0.9, strokeWidth: 3 }}
                          animate={{ r: 65, opacity: 0, strokeWidth: 0.5 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 1.2, ease: 'easeOut' }}
                        />
                        {/* Shockwave ring 2 (delayed) */}
                        <motion.circle
                          cx={NODE_POSITIONS[i].x - 160}
                          cy={NODE_POSITIONS[i].y - 155}
                          r="5"
                          fill="none"
                          stroke="#e91e63"
                          strokeWidth="2"
                          initial={{ r: 5, opacity: 0.7, strokeWidth: 2 }}
                          animate={{ r: 50, opacity: 0, strokeWidth: 0.3 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 1, ease: 'easeOut', delay: 0.15 }}
                        />
                        {/* Central flash */}
                        <motion.circle
                          cx={NODE_POSITIONS[i].x - 160}
                          cy={NODE_POSITIONS[i].y - 155}
                          r="8"
                          fill="white"
                          initial={{ opacity: 0.9, r: 8 }}
                          animate={{ opacity: 0, r: 35 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.8, ease: 'easeOut' }}
                        />
                        {/* Region glow bloom */}
                        <motion.path
                          d={regionPath}
                          fill="#f48fb1"
                          filter="url(#unlock-glow)"
                          initial={{ opacity: 0.6 }}
                          animate={{ opacity: 0 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 2, ease: 'easeOut' }}
                        />
                        {/* Sparkle particles burst */}
                        {[0, 1, 2, 3, 4, 5, 6, 7].map((pi) => {
                          const angle = (pi / 8) * Math.PI * 2;
                          const cx = NODE_POSITIONS[i].x - 160;
                          const cy = NODE_POSITIONS[i].y - 155;
                          const endX = cx + Math.cos(angle) * 45;
                          const endY = cy + Math.sin(angle) * 40;
                          return (
                            <motion.circle
                              key={`spark-${i}-${pi}`}
                              cx={cx}
                              cy={cy}
                              r="2"
                              fill={pi % 2 === 0 ? '#f48fb1' : '#fce4ec'}
                              initial={{ cx, cy, opacity: 1, r: 2.5 }}
                              animate={{ cx: endX, cy: endY, opacity: 0, r: 0.5 }}
                              exit={{ opacity: 0 }}
                              transition={{ duration: 0.8 + pi * 0.05, ease: 'easeOut', delay: 0.1 }}
                            />
                          );
                        })}
                      </>
                    )}
                  </AnimatePresence>
                </g>
              );
            })}

            {/* ── Folds/Gyri — opacity tied to brain color ── */}
            {/* Left hemisphere folds */}
            <path d="M-25,-85 C-45,-70 -60,-48 -50,-30" fill="none" stroke={brainColors.stroke} strokeWidth="0.7" opacity={brainColors.foldOpacity} />
            <path d="M-40,-70 C-65,-50 -80,-25 -75,5" fill="none" stroke={brainColors.stroke} strokeWidth="0.6" opacity={brainColors.foldOpacity * 0.85} />
            <path d="M-55,-50 C-85,-20 -90,15 -80,40" fill="none" stroke={brainColors.stroke} strokeWidth="0.6" opacity={brainColors.foldOpacity * 0.85} />
            <path d="M-30,-60 C-50,-35 -55,-10 -45,20" fill="none" stroke={brainColors.stroke} strokeWidth="0.5" opacity={brainColors.foldOpacity * 0.7} />
            <path d="M-70,-30 C-95,0 -100,30 -85,55" fill="none" stroke={brainColors.stroke} strokeWidth="0.5" opacity={brainColors.foldOpacity * 0.7} />
            <path d="M-20,-45 C-35,-25 -40,5 -35,35" fill="none" stroke={brainColors.stroke} strokeWidth="0.5" opacity={brainColors.foldOpacity * 0.6} />
            <path d="M-60,10 C-80,35 -75,60 -55,80" fill="none" stroke={brainColors.stroke} strokeWidth="0.5" opacity={brainColors.foldOpacity * 0.7} />
            <path d="M-35,30 C-50,55 -45,75 -30,90" fill="none" stroke={brainColors.stroke} strokeWidth="0.4" opacity={brainColors.foldOpacity * 0.6} />
            <path d="M-15,-88 C-22,-75 -18,-60 -25,-50" fill="none" stroke={brainColors.stroke} strokeWidth="0.5" opacity={brainColors.foldOpacity * 0.75} />
            <path d="M-50,-55 C-62,-40 -68,-20 -65,0" fill="none" stroke={brainColors.stroke} strokeWidth="0.4" opacity={brainColors.foldOpacity * 0.6} />
            <path d="M-95,-10 C-105,15 -105,40 -95,60" fill="none" stroke={brainColors.stroke} strokeWidth="0.5" opacity={brainColors.foldOpacity * 0.7} />
            <path d="M-85,25 C-90,45 -82,65 -65,80" fill="none" stroke={brainColors.stroke} strokeWidth="0.4" opacity={brainColors.foldOpacity * 0.6} />

            {/* Right hemisphere folds */}
            <path d="M25,-85 C45,-70 60,-48 50,-30" fill="none" stroke={brainColors.stroke} strokeWidth="0.7" opacity={brainColors.foldOpacity} />
            <path d="M40,-70 C65,-50 80,-25 75,5" fill="none" stroke={brainColors.stroke} strokeWidth="0.6" opacity={brainColors.foldOpacity * 0.85} />
            <path d="M55,-50 C85,-20 90,15 80,40" fill="none" stroke={brainColors.stroke} strokeWidth="0.6" opacity={brainColors.foldOpacity * 0.85} />
            <path d="M30,-60 C50,-35 55,-10 45,20" fill="none" stroke={brainColors.stroke} strokeWidth="0.5" opacity={brainColors.foldOpacity * 0.7} />
            <path d="M70,-30 C95,0 100,30 85,55" fill="none" stroke={brainColors.stroke} strokeWidth="0.5" opacity={brainColors.foldOpacity * 0.7} />
            <path d="M20,-45 C35,-25 40,5 35,35" fill="none" stroke={brainColors.stroke} strokeWidth="0.5" opacity={brainColors.foldOpacity * 0.6} />
            <path d="M60,10 C80,35 75,60 55,80" fill="none" stroke={brainColors.stroke} strokeWidth="0.5" opacity={brainColors.foldOpacity * 0.7} />
            <path d="M35,30 C50,55 45,75 30,90" fill="none" stroke={brainColors.stroke} strokeWidth="0.4" opacity={brainColors.foldOpacity * 0.6} />
            <path d="M15,-88 C22,-75 18,-60 25,-50" fill="none" stroke={brainColors.stroke} strokeWidth="0.5" opacity={brainColors.foldOpacity * 0.75} />
            <path d="M50,-55 C62,-40 68,-20 65,0" fill="none" stroke={brainColors.stroke} strokeWidth="0.4" opacity={brainColors.foldOpacity * 0.6} />
            <path d="M95,-10 C105,15 105,40 95,60" fill="none" stroke={brainColors.stroke} strokeWidth="0.5" opacity={brainColors.foldOpacity * 0.7} />
            <path d="M85,25 C90,45 82,65 65,80" fill="none" stroke={brainColors.stroke} strokeWidth="0.4" opacity={brainColors.foldOpacity * 0.6} />

            {/* ── Central fissure ── */}
            <line x1="0" y1="-95" x2="0" y2="105" stroke={brainColors.stroke} strokeWidth="1.2" opacity={brainColors.foldOpacity * 0.8} />
            <path d="M-2,-90 C1,-60 -1,-30 2,0 C0,30 -1,60 1,100" fill="none" stroke={brainColors.stroke} strokeWidth="0.6" opacity={brainColors.foldOpacity * 0.5} />

            {/* ── Lateral sulcus ── */}
            <path d="M-10,-15 C-35,-10 -60,5 -90,15" fill="none" stroke={brainColors.stroke} strokeWidth="0.8" opacity={brainColors.foldOpacity * 0.7} />
            <path d="M10,-15 C35,-10 60,5 90,15" fill="none" stroke={brainColors.stroke} strokeWidth="0.8" opacity={brainColors.foldOpacity * 0.7} />

            {/* ── Central sulcus ── */}
            <path d="M-8,-40 C-35,-30 -55,-15 -75,5" fill="none" stroke={brainColors.stroke} strokeWidth="0.7" opacity={brainColors.foldOpacity * 0.7} />
            <path d="M8,-40 C35,-30 55,-15 75,5" fill="none" stroke={brainColors.stroke} strokeWidth="0.7" opacity={brainColors.foldOpacity * 0.7} />

            {/* ── Brain stem ── */}
            <ellipse cx="0" cy="102" rx="12" ry="8" fill={brainColors.fill} opacity="0.3" />
            <path d="M-8,103 C-5,112 5,112 8,103" fill={brainColors.stroke} opacity="0.15" />

            {/* Cerebellum */}
            <path d="M-30,95 C-25,108 -15,112 0,112 C15,112 25,108 30,95" fill="none" stroke={brainColors.stroke} strokeWidth="0.6" opacity={brainColors.foldOpacity * 0.7} />
            <path d="M-20,100 C-10,108 10,108 20,100" fill="none" stroke={brainColors.stroke} strokeWidth="0.4" opacity={brainColors.foldOpacity * 0.5} />

            {/* Highlight/reflection */}
            <ellipse cx="-35" cy="-55" rx="30" ry="20" fill="url(#brain-highlight)" transform="rotate(-20)" />
            <ellipse cx="40" cy="-50" rx="25" ry="18" fill="url(#brain-highlight)" transform="rotate(15)" />
          </g>

          {/* ═══ NEURAL CONNECTIONS ═══ */}
          {activeConnections.map((conn) => {
            const from = NODE_POSITIONS[conn.from];
            const to = NODE_POSITIONS[conn.to];
            const off = CONNECTION_OFFSETS[conn.idx] || { dx: 0, dy: 0 };
            const midX = (from.x + to.x) / 2 + off.dx;
            const midY = (from.y + to.y) / 2 + off.dy;
            const pathD = `M${from.x},${from.y} Q${midX},${midY} ${to.x},${to.y}`;

            return (
              <g key={`conn-${conn.idx}`}>
                {conn.active && (
                  <motion.path
                    d={pathD}
                    fill="none" stroke="#0ea5e9" strokeWidth="3" opacity="0.1"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.5, delay: conn.idx * 0.08 }}
                  />
                )}
                <motion.path
                  d={pathD}
                  fill="none"
                  stroke={conn.active ? '#0ea5e9' : conn.partial ? '#bae6fd' : '#e0f2fe'}
                  strokeWidth={conn.active ? 1.5 : 0.8}
                  strokeDasharray={conn.active ? 'none' : '3,5'}
                  opacity={conn.active ? 0.5 : conn.partial ? 0.3 : 0.15}
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.2, delay: conn.idx * 0.06 }}
                />
                {conn.active && (
                  <circle r="2.5" fill="#38bdf8" opacity="0.9">
                    <animateMotion dur={`${2.5 + conn.idx * 0.3}s`} repeatCount="indefinite" path={pathD} />
                  </circle>
                )}
                {conn.active && (
                  <circle r="1.5" fill="white" opacity="0.7">
                    <animateMotion dur={`${2.5 + conn.idx * 0.3}s`} repeatCount="indefinite" path={pathD} begin="0.15s" />
                  </circle>
                )}
              </g>
            );
          })}

          {/* ═══ SKILL NODES ═══ */}
          {skills.map((skill, i) => {
            const pos = NODE_POSITIONS[i];
            if (!pos) return null;
            const isActive = skill.percent > 0;
            const wasJustUnlocked = justUnlocked.has(i);
            const nodeR = 22;
            const ringR = nodeR + 5;
            const circ = 2 * Math.PI * ringR;
            const dashOff = circ - (skill.percent / 100) * circ;

            return (
              <g key={skill.id} onClick={() => onNodeTap?.(skill.id)} className="cursor-pointer">
                {/* Pulsing glow for active */}
                {isActive && (
                  <motion.circle
                    cx={pos.x} cy={pos.y} r={nodeR + 14}
                    fill={skill.glowColor} opacity="0"
                    animate={{ opacity: [0.08, 0.2, 0.08], r: [nodeR + 12, nodeR + 18, nodeR + 12] }}
                    transition={{ duration: 3, repeat: Infinity, delay: i * 0.4 }}
                  />
                )}

                {/* ── UNLOCK NODE BURST ── */}
                <AnimatePresence>
                  {wasJustUnlocked && (
                    <>
                      {/* Big shockwave from node */}
                      <motion.circle
                        cx={pos.x} cy={pos.y} r="5"
                        fill="none" stroke={skill.color} strokeWidth="4"
                        initial={{ r: 5, opacity: 1 }}
                        animate={{ r: 55, opacity: 0, strokeWidth: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1, ease: 'easeOut' }}
                      />
                      {/* Inner flash */}
                      <motion.circle
                        cx={pos.x} cy={pos.y} r={nodeR}
                        fill="white"
                        initial={{ opacity: 0.95 }}
                        animate={{ opacity: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.6 }}
                      />
                      {/* Scale bounce on the node */}
                      <motion.circle
                        cx={pos.x} cy={pos.y} r={nodeR}
                        fill="none" stroke={skill.color} strokeWidth="3"
                        initial={{ scale: 0.5, opacity: 1 }}
                        animate={{ scale: [0.5, 1.3, 1], opacity: [1, 0.8, 0] }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                        style={{ transformOrigin: `${pos.x}px ${pos.y}px` }}
                      />
                      {/* Flying star particles */}
                      {[0, 1, 2, 3, 4, 5].map((pi) => {
                        const angle = (pi / 6) * Math.PI * 2 - Math.PI / 2;
                        const dist = 35 + pi * 5;
                        return (
                          <motion.text
                            key={`star-${i}-${pi}`}
                            x={pos.x} y={pos.y}
                            textAnchor="middle" dominantBaseline="central"
                            fontSize="8"
                            initial={{ x: pos.x, y: pos.y, opacity: 1 }}
                            animate={{
                              x: pos.x + Math.cos(angle) * dist,
                              y: pos.y + Math.sin(angle) * dist,
                              opacity: 0,
                            }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.9, delay: pi * 0.04, ease: 'easeOut' }}
                          >
                            {['✨', '⚡', '💡', '🔓', '⭐', '🌟'][pi]}
                          </motion.text>
                        );
                      })}
                    </>
                  )}
                </AnimatePresence>

                {/* Background track ring */}
                <circle
                  cx={pos.x} cy={pos.y} r={ringR}
                  fill="none" stroke={isActive ? skill.color : '#e2e8f0'}
                  strokeWidth="2" opacity="0.12"
                />

                {/* Animated progress ring */}
                {isActive && (
                  <motion.circle
                    cx={pos.x} cy={pos.y} r={ringR}
                    fill="none" stroke={skill.color} strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeDasharray={circ} strokeDashoffset={dashOff}
                    opacity="0.8"
                    initial={{ strokeDashoffset: circ }}
                    animate={{ strokeDashoffset: dashOff }}
                    transition={{ duration: 1.5, delay: 0.4 + i * 0.12, ease: 'easeOut' }}
                    style={{ transform: 'rotate(-90deg)', transformOrigin: `${pos.x}px ${pos.y}px` }}
                  />
                )}

                {/* Node circle */}
                <motion.circle
                  cx={pos.x} cy={pos.y} r={nodeR}
                  fill={isActive ? 'white' : '#f1f5f9'}
                  stroke={isActive ? skill.color : '#cbd5e1'}
                  strokeWidth={isActive ? 2 : 1}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 18, delay: i * 0.08 }}
                  style={{ transformOrigin: `${pos.x}px ${pos.y}px` }}
                  filter="url(#node-shadow)"
                />

                {/* Emoji icon */}
                <text
                  x={pos.x} y={isActive ? pos.y - 2 : pos.y + 1}
                  textAnchor="middle" dominantBaseline="central"
                  fontSize={isActive ? '17' : '14'}
                  style={{ filter: isActive ? 'none' : 'grayscale(0.8) opacity(0.5)' }}
                >
                  {skill.icon}
                </text>

                {/* Percent inside node */}
                {isActive && (
                  <motion.text
                    x={pos.x} y={pos.y + 12}
                    textAnchor="middle" fontSize="7.5"
                    fill={skill.color} fontWeight="700"
                    fontFamily="'Plus Jakarta Sans', sans-serif"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 + i * 0.1 }}
                  >
                    {skill.percent}%
                  </motion.text>
                )}

                {/* Label below */}
                <text
                  x={pos.x} y={pos.y + ringR + 13}
                  textAnchor="middle" fontSize="8"
                  fill={isActive ? '#374151' : '#9ca3af'}
                  fontFamily="'Plus Jakarta Sans', sans-serif"
                >
                  {skill.name.length > 10 ? skill.name.slice(0, 9) + '…' : skill.name}
                </text>

                {/* Lock badge for inactive */}
                {!isActive && (
                  <g>
                    <circle cx={pos.x + 15} cy={pos.y - 16} r="7" fill="white" stroke="#e5e7eb" strokeWidth="1" />
                    <text x={pos.x + 15} y={pos.y - 15} textAnchor="middle" dominantBaseline="central" fontSize="8">🔒</text>
                  </g>
                )}
              </g>
            );
          })}

          {/* ═══ FLOATING NEURAL PARTICLES ═══ */}
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
            const positions = [
              { x: 80, y: 120 }, { x: 240, y: 100 }, { x: 160, y: 80 },
              { x: 120, y: 200 }, { x: 200, y: 190 }, { x: 60, y: 160 },
              { x: 270, y: 170 }, { x: 160, y: 250 },
            ];
            const p = positions[i];
            return (
              <motion.circle
                key={`p-${i}`}
                cx={p.x} cy={p.y} r="1.2"
                fill={brainT > 0.3 ? '#f48fb1' : '#38bdf8'}
                animate={{ cy: [p.y, p.y - 15, p.y], opacity: [0, 0.5 + brainT * 0.3, 0] }}
                transition={{ duration: 3 + i * 0.4, repeat: Infinity, delay: i * 0.5 }}
              />
            );
          })}
        </svg>
      </div>

      {/* Skill legend badges */}
      <div className="flex flex-wrap gap-1.5 mt-1 justify-center">
        {skills.map((skill) => (
          <div
            key={skill.id}
            onClick={() => onNodeTap?.(skill.id)}
            className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] cursor-pointer transition-all active:scale-95 ${
              skill.percent > 0
                ? 'bg-sky-50 text-gray-600 border border-sky-100'
                : 'bg-gray-50 text-gray-400 border border-gray-100'
            }`}
          >
            <span className="flex items-center gap-0.5">
              <span>{skill.icon}</span>
              <span style={{ color: skill.percent > 0 ? skill.color : undefined }}>
                {skill.percent > 0 ? `${skill.percent}%` : 'Chưa học'}
              </span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
