import React from 'react';
import { useParams, useNavigate } from 'react-router';
import {
  ArrowLeft, Clock, Zap, Play, CheckCircle2, Lock, BookOpen,
  Trophy, Star, TrendingUp, Target, Sparkles, ChevronRight, Award,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { categories, allLessons, getMysticTitle } from '../data';
import { useApp } from '../context/AppContext';
import { ProgressRing } from './ProgressRing';

/* ═══════════════════════════════════════════════
   CATEGORY THEME SYSTEM
   ═══════════════════════════════════════════════ */
const CATEGORY_THEMES: Record<string, {
  gradient: string;
  gradientCSS: string;
  accentLight: string;
  accentDark: string;
  particleColor: string;
  bgPattern: string;
  decorEmoji: string[];
  heroSvgColor: string;
}> = {
  productivity: {
    gradient: 'from-orange-500 to-amber-400',
    gradientCSS: 'linear-gradient(135deg, #f97316 0%, #f59e0b 100%)',
    accentLight: '#fff7ed', accentDark: '#f97316',
    particleColor: '#fb923c', bgPattern: 'rgba(249,115,22,0.03)',
    decorEmoji: ['⏱️', '📋', '🎯', '⚡', '🧠', '🚀', '💡', '✨'],
    heroSvgColor: '#fdba74',
  },
  communication: {
    gradient: 'from-teal-500 to-cyan-400',
    gradientCSS: 'linear-gradient(135deg, #14b8a6 0%, #22d3ee 100%)',
    accentLight: '#f0fdfa', accentDark: '#14b8a6',
    particleColor: '#2dd4bf', bgPattern: 'rgba(20,184,166,0.03)',
    decorEmoji: ['💬', '🗣️', '🤝', '📢', '💡', '🎙️', '✨', '🌟'],
    heroSvgColor: '#5eead4',
  },
  design: {
    gradient: 'from-pink-500 to-rose-400',
    gradientCSS: 'linear-gradient(135deg, #ec4899 0%, #fb7185 100%)',
    accentLight: '#fdf2f8', accentDark: '#ec4899',
    particleColor: '#f472b6', bgPattern: 'rgba(236,72,153,0.03)',
    decorEmoji: ['🎨', '✏️', '💎', '🌈', '✨', '🖌️', '💫', '🦋'],
    heroSvgColor: '#f9a8d4',
  },
  coding: {
    gradient: 'from-sky-500 to-blue-400',
    gradientCSS: 'linear-gradient(135deg, #0ea5e9 0%, #60a5fa 100%)',
    accentLight: '#f0f9ff', accentDark: '#0ea5e9',
    particleColor: '#38bdf8', bgPattern: 'rgba(14,165,233,0.03)',
    decorEmoji: ['💻', '⌨️', '🔧', '🚀', '📦', '⚙️', '🧩', '🔮'],
    heroSvgColor: '#7dd3fc',
  },
  mindfulness: {
    gradient: 'from-emerald-500 to-green-400',
    gradientCSS: 'linear-gradient(135deg, #10b981 0%, #4ade80 100%)',
    accentLight: '#ecfdf5', accentDark: '#10b981',
    particleColor: '#34d399', bgPattern: 'rgba(16,185,129,0.03)',
    decorEmoji: ['🧘', '🍃', '🕊️', '🌿', '💆', '🌸', '☯️', '🌊'],
    heroSvgColor: '#6ee7b7',
  },
  english: {
    gradient: 'from-blue-500 to-sky-400',
    gradientCSS: 'linear-gradient(135deg, #3b82f6 0%, #38bdf8 100%)',
    accentLight: '#eff6ff', accentDark: '#3b82f6',
    particleColor: '#60a5fa', bgPattern: 'rgba(59,130,246,0.03)',
    decorEmoji: ['🌍', '📖', '🗺️', '✈️', '🎓', 'A', '🔤', '💬'],
    heroSvgColor: '#93c5fd',
  },
};
const DEFAULT_THEME = CATEGORY_THEMES.productivity;

/* ═══════════════════════════════════════════════
   ANIMATED HERO BACKGROUND — Pure CSS keyframes
   injected once via <style> inside the component
   ═══════════════════════════════════════════════ */
const heroKeyframes = `
@keyframes cdp-orbit{0%{transform:rotate(0deg) translateX(var(--r)) rotate(0deg)}100%{transform:rotate(360deg) translateX(var(--r)) rotate(-360deg)}}
@keyframes cdp-float{0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(var(--dy,-12px)) scale(var(--sc,1.08))}}
@keyframes cdp-spin{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}
@keyframes cdp-pulse{0%,100%{opacity:var(--lo,0.15);transform:scale(1)}50%{opacity:var(--hi,0.35);transform:scale(var(--ps,1.15))}}
@keyframes cdp-twinkle{0%,100%{opacity:0;transform:scale(0.5) rotate(0deg)}50%{opacity:0.6;transform:scale(1) rotate(180deg)}}
@keyframes cdp-shimmer{0%{transform:translateX(-100%)}100%{transform:translateX(300%)}}
@keyframes cdp-wave{0%{d:path("M0,30 Q50,10 100,28 T200,25 T300,30 T400,25")}50%{d:path("M0,25 Q50,35 100,20 T200,30 T300,22 T400,28")}100%{d:path("M0,30 Q50,10 100,28 T200,25 T300,30 T400,25")}}
@keyframes cdp-dash{0%{stroke-dashoffset:0}100%{stroke-dashoffset:-24}}
@keyframes cdp-energy{0%{offset-distance:0%}100%{offset-distance:100%}}
`;

/* ═══════════════════════════════════════════════
   COMPONENT
   ═══════════════════════════════════════════════ */
export function CategoryDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isLessonCompleted, isLessonUnlocked, getCategoryProgress, userStats } = useApp();

  const category = categories.find(c => c.id === id);
  if (!category) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <p className="text-gray-500">Không tìm thấy kỹ năng</p>
          <button onClick={() => navigate('/explore')} className="text-[#0066b3] mt-2 text-sm">Quay lại</button>
        </div>
      </div>
    );
  }

  const lessons = allLessons.filter(l => l.categoryId === id).sort((a, b) => a.order - b.order);
  const progress = getCategoryProgress(category.id);
  const theme = CATEGORY_THEMES[category.id] || DEFAULT_THEME;
  const totalXpInCategory = lessons.reduce((s, l) => s + l.xp, 0);
  const earnedXp = lessons.filter(l => isLessonCompleted(l.id)).reduce((s, l) => s + l.xp, 0);
  const totalDuration = lessons.reduce((s, l) => s + l.duration, 0);
  const mysticTitle = getMysticTitle(userStats.level);
  const lessonCount = lessons.length || 1;
  const milestoneIndices = lessons.map((_, i) => i).filter(i => (i + 1) % 3 === 0 || i === lessons.length - 1);

  return (
    <div className="h-full flex flex-col max-w-lg mx-auto bg-[#f5f9fd]">
      {/* Inject CSS keyframes */}
      <style>{heroKeyframes}</style>

      {/* ══════════════════════════════════════════
          IMMERSIVE HERO HEADER with rich animations
          ══════════════════════════════════════════ */}
      <div className="relative flex-shrink-0 overflow-hidden">
        <div className="relative h-80">
          <img src={category.image} alt={category.name} className="w-full h-full object-cover" />

          {/* Multi-layer gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10" />
          <div className={`absolute inset-0 bg-gradient-to-br ${theme.gradient} opacity-40 mix-blend-multiply`} />

          {/* ── ANIMATED SVG CANVAS ── */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {/* Pulsing aurora circles */}
            {[
              { x: '78%', y: '18%', size: 120, delay: 0 },
              { x: '15%', y: '65%', size: 90, delay: 1.5 },
              { x: '55%', y: '40%', size: 60, delay: 3 },
            ].map((c, i) => (
              <motion.div
                key={`aurora-${i}`}
                className="absolute rounded-full"
                style={{
                  left: c.x, top: c.y, width: c.size, height: c.size,
                  background: `radial-gradient(circle, ${theme.heroSvgColor}40 0%, transparent 70%)`,
                  transform: 'translate(-50%, -50%)',
                }}
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.25, 0.5, 0.25],
                }}
                transition={{ duration: 4 + i, repeat: Infinity, delay: c.delay, ease: 'easeInOut' }}
              />
            ))}

            {/* Orbiting particles around hero center */}
            {[0, 1, 2, 3, 4].map(i => (
              <div
                key={`orbit-${i}`}
                className="absolute"
                style={{
                  left: '50%', top: '45%',
                  width: 6 + i * 2, height: 6 + i * 2,
                  borderRadius: '50%',
                  background: i % 2 === 0 ? theme.heroSvgColor : 'white',
                  opacity: 0.25 + (i % 3) * 0.1,
                  ['--r' as string]: `${55 + i * 25}px`,
                  animation: `cdp-orbit ${8 + i * 3}s linear infinite`,
                  animationDelay: `${i * -1.5}s`,
                }}
              />
            ))}

            {/* Floating emoji particles — richer motion */}
            {theme.decorEmoji.map((emoji, i) => (
              <motion.div
                key={`em-${i}`}
                className="absolute"
                style={{
                  left: `${8 + (i * 11.5) % 80}%`,
                  top: `${12 + (i * 14.3) % 60}%`,
                  fontSize: 12 + (i % 3) * 4,
                }}
                animate={{
                  opacity: [0, 0.5, 0],
                  y: [0, -(18 + i * 3), 0],
                  x: [0, (i % 2 === 0 ? 8 : -8), 0],
                  rotate: [0, i % 2 === 0 ? 15 : -15, 0],
                  scale: [0.7, 1, 0.7],
                }}
                transition={{
                  duration: 3.5 + (i % 4) * 0.8,
                  repeat: Infinity,
                  delay: i * 0.45,
                  ease: 'easeInOut',
                }}
              >
                {emoji}
              </motion.div>
            ))}

            {/* Twinkling star dots */}
            {Array.from({ length: 12 }).map((_, i) => (
              <div
                key={`star-${i}`}
                className="absolute rounded-full"
                style={{
                  left: `${5 + (i * 8.2) % 90}%`,
                  top: `${8 + (i * 7.7) % 78}%`,
                  width: 3 + (i % 3),
                  height: 3 + (i % 3),
                  background: i % 3 === 0 ? 'white' : theme.heroSvgColor,
                  animation: `cdp-twinkle ${2.5 + (i % 4) * 0.6}s ease-in-out infinite`,
                  animationDelay: `${i * 0.35}s`,
                }}
              />
            ))}

            {/* Animated wave lines at bottom */}
            <svg className="absolute bottom-0 left-0 w-full h-16 opacity-10" viewBox="0 0 400 40" preserveAspectRatio="none">
              <path
                d="M0,30 Q50,10 100,28 T200,25 T300,30 T400,25"
                fill="none" stroke={theme.heroSvgColor} strokeWidth="1.5"
                style={{ animation: 'cdp-wave 6s ease-in-out infinite' }}
              />
              <path
                d="M0,35 Q70,20 140,32 T280,28 T400,32"
                fill="none" stroke="white" strokeWidth="0.8"
                style={{ animation: 'cdp-wave 8s ease-in-out infinite reverse' }}
              />
            </svg>

            {/* Spinning geometric decorations */}
            <div
              className="absolute"
              style={{
                right: '12%', top: '22%',
                width: 28, height: 28,
                border: `1.5px solid ${theme.heroSvgColor}`,
                borderRadius: 6, opacity: 0.2,
                animation: 'cdp-spin 12s linear infinite',
              }}
            />
            <div
              className="absolute"
              style={{
                left: '8%', top: '35%',
                width: 18, height: 18,
                border: `1px solid white`,
                borderRadius: 3, opacity: 0.12,
                animation: 'cdp-spin 18s linear infinite reverse',
              }}
            />
            <div
              className="absolute"
              style={{
                right: '25%', bottom: '35%',
                width: 0, height: 0,
                borderLeft: '8px solid transparent',
                borderRight: '8px solid transparent',
                borderBottom: `14px solid ${theme.heroSvgColor}`,
                opacity: 0.15,
                animation: 'cdp-float 4s ease-in-out infinite',
                ['--dy' as string]: '-8px',
              }}
            />
          </div>

          {/* ── NAVIGATION BAR ── */}
          <div className="absolute top-0 left-0 right-0 pt-12 px-5 flex items-center justify-between z-10">
            <motion.button
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              onClick={() => { if (window.history.length > 1) navigate(-1); else navigate('/'); }}
              className="w-10 h-10 rounded-2xl bg-white/15 backdrop-blur-md flex items-center justify-center border border-white/20 active:scale-90 transition-transform"
              style={{ boxShadow: '0 4px 16px rgba(0,0,0,0.15)' }}
            >
              <ArrowLeft size={18} className="text-white" />
            </motion.button>

            <motion.div
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              className="flex items-center gap-1.5 bg-white/15 backdrop-blur-md rounded-full px-3 py-1.5 border border-white/20"
            >
              <motion.span
                className="text-[10px] text-white/90"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                {mysticTitle.symbol}
              </motion.span>
              <span className="text-[10px] text-white/80">{progress.percent}% hoàn thành</span>
            </motion.div>
          </div>

          {/* ── HERO CONTENT OVERLAY ── */}
          <div className="absolute bottom-0 left-0 right-0 p-5 pb-6">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              {/* Category icon with animated glow + orbiting ring */}
              <div className="relative inline-block mb-3">
                {/* Breathing glow */}
                <motion.div
                  className="absolute -inset-3 rounded-2xl blur-xl"
                  style={{ background: theme.accentDark }}
                  animate={{ opacity: [0.2, 0.45, 0.2], scale: [0.9, 1.15, 0.9] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                />
                {/* Orbiting ring around icon */}
                <motion.div
                  className="absolute -inset-2 rounded-2xl border"
                  style={{ borderColor: `${theme.heroSvgColor}50` }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                >
                  <div
                    className="absolute -top-1 left-1/2 w-2 h-2 rounded-full"
                    style={{ background: theme.heroSvgColor, transform: 'translateX(-50%)' }}
                  />
                </motion.div>
                <motion.div
                  className={`relative w-13 h-13 rounded-2xl bg-gradient-to-br ${theme.gradient} flex items-center justify-center shadow-lg overflow-hidden`}
                  animate={{ scale: [1, 1.04, 1] }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                >
                  {/* Inner shimmer */}
                  <div
                    className="absolute inset-0 opacity-40"
                    style={{
                      background: 'linear-gradient(105deg, transparent 35%, rgba(255,255,255,0.5) 50%, transparent 65%)',
                      animation: 'cdp-shimmer 3s ease-in-out infinite',
                    }}
                  />
                  <span className="text-2xl relative z-10">{category.icon}</span>
                </motion.div>
              </div>

              <motion.h1
                className="text-white text-xl"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                {category.name}
              </motion.h1>
              <motion.p
                className="text-white/60 text-xs mt-1 leading-relaxed max-w-[280px]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                {category.description}
              </motion.p>

              {/* Stats row with staggered entry */}
              <div className="flex items-center gap-2 mt-3 flex-wrap">
                {[
                  { icon: BookOpen, value: `${lessons.length} bài`, color: 'text-white/70' },
                  { icon: Clock, value: `~${totalDuration}p`, color: 'text-white/70' },
                  { icon: Zap, value: `${totalXpInCategory} XP`, color: 'text-amber-300' },
                ].map((stat, i) => {
                  const Icon = stat.icon;
                  return (
                    <motion.div
                      key={`stat-${i}`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.35 + i * 0.08 }}
                      className="flex items-center gap-1 bg-white/10 rounded-full px-2.5 py-1 backdrop-blur-sm border border-white/10"
                    >
                      <Icon size={11} className={stat.color} />
                      <span className={`text-[10px] ${stat.color}`}>{stat.value}</span>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════
          PROGRESS + STATS SECTION
          ══════════════════════════════════════════ */}
      <div className="px-5 -mt-3 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 250, damping: 24 }}
          className="bg-white rounded-3xl p-4 card-elevated-lg"
        >
          <div className="flex items-center gap-4">
            <div className="flex-shrink-0 relative">
              {/* Outer glow ring */}
              <motion.div
                className="absolute -inset-1.5 rounded-full"
                style={{ background: `${theme.accentDark}10` }}
                animate={{ scale: [1, 1.08, 1], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
              <ProgressRing
                progress={progress.percent}
                size={72}
                strokeWidth={5}
                gradientColors={[theme.accentDark, theme.particleColor]}
                gradientId={`cat-prog-${category.id}`}
              >
                <div className="text-center">
                  <motion.span
                    className="text-lg"
                    style={{ color: theme.accentDark }}
                    key={progress.percent}
                    initial={{ scale: 1.3, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring' }}
                  >
                    {progress.percent}
                  </motion.span>
                  <span className="text-[8px] text-gray-400">%</span>
                </div>
              </ProgressRing>
            </div>

            <div className="flex-1 grid grid-cols-3 gap-2">
              {[
                { icon: CheckCircle2, value: progress.completed, label: 'Hoàn thành', bg: theme.bgPattern, iconColor: theme.accentDark, iconBg: '' },
                { icon: Zap, value: earnedXp, label: 'XP kiếm', bg: 'rgba(245,158,11,0.05)', iconColor: '#f59e0b', iconBg: '' },
                { icon: TrendingUp, value: progress.total - progress.completed, label: 'Còn lại', bg: 'rgba(14,165,233,0.05)', iconColor: '#0ea5e9', iconBg: '' },
              ].map((s, i) => {
                const Icon = s.icon;
                return (
                  <motion.div
                    key={`sg-${i}`}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3 + i * 0.06, type: 'spring' }}
                    className="text-center rounded-xl p-2"
                    style={{ background: s.bg }}
                  >
                    <Icon size={14} className="mx-auto mb-0.5" style={{ color: s.iconColor }} />
                    <p className="text-sm text-gray-800">{s.value}</p>
                    <p className="text-[9px] text-gray-400">{s.label}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Progress bar with animated shimmer + milestones */}
          <div className="mt-3 relative">
            <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progress.percent}%` }}
                transition={{ duration: 1, ease: 'easeOut' }}
                className="h-full rounded-full relative overflow-hidden"
                style={{ background: theme.gradientCSS }}
              >
                {/* Shimmer sweep */}
                <div
                  className="absolute inset-0"
                  style={{
                    background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.35), transparent)',
                    animation: 'cdp-shimmer 2.5s ease-in-out infinite',
                  }}
                />
              </motion.div>
            </div>
            {/* Milestone markers */}
            <div className="absolute top-0 left-0 right-0 h-2.5">
              {milestoneIndices.map((idx, mi) => {
                const pos = ((idx + 1) / lessonCount) * 100;
                const reached = progress.completed > idx;
                return (
                  <motion.div
                    key={`ms-${idx}`}
                    className="absolute top-1/2"
                    style={{ left: `${pos}%`, transform: 'translateX(-50%) translateY(-50%)' }}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.5 + mi * 0.1, type: 'spring', stiffness: 400 }}
                  >
                    <div
                      className={`w-3.5 h-3.5 rounded-full border-2 border-white flex items-center justify-center ${reached ? '' : 'bg-gray-200'}`}
                      style={reached ? { background: theme.gradientCSS } : {}}
                    >
                      {reached && <Star size={6} className="text-white" fill="white" />}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Completion badge */}
          {progress.percent === 100 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 300 }}
              className="mt-3 flex items-center gap-2 rounded-xl p-2.5 border relative overflow-hidden"
              style={{ background: theme.accentLight, borderColor: `${theme.accentDark}20` }}
            >
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Trophy size={16} className="text-amber-500" />
              </motion.div>
              <span className="text-xs" style={{ color: theme.accentDark }}>
                Xuất sắc! Bạn đã master kỹ năng này! 🎉
              </span>
              {/* Confetti shimmer */}
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  background: 'linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.8) 50%, transparent 60%)',
                  animation: 'cdp-shimmer 4s ease-in-out infinite',
                }}
              />
            </motion.div>
          )}
        </motion.div>
      </div>

      {/* ══════════════════════════════════════════
          LEARNING ROADMAP with animated path
          ══════════════════════════════════════════ */}
      <div className="flex-1 overflow-y-auto px-5 pt-5 pb-6">
        <motion.div
          className="flex items-center justify-between mb-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="text-gray-800 text-base flex items-center gap-2">
            <motion.div
              className={`w-6 h-6 rounded-lg bg-gradient-to-br ${theme.gradient} flex items-center justify-center`}
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <Target size={12} className="text-white" />
            </motion.div>
            Lộ trình học
          </h2>
          <div className="flex items-center gap-1 text-[10px] text-gray-400">
            <motion.span
              className="w-2 h-2 rounded-full"
              style={{ background: theme.gradientCSS }}
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            {progress.completed} / {progress.total}
          </div>
        </motion.div>

        <div className="relative">
          {/* ── Animated vertical roadmap line ── */}
          <div
            className="absolute left-[23px] top-3 bottom-3 w-[3px] rounded-full overflow-hidden"
            style={{ background: `${theme.accentDark}08` }}
          >
            {/* Dashed pattern animation */}
            <div
              className="w-full h-full"
              style={{
                backgroundImage: `repeating-linear-gradient(to bottom, ${theme.accentDark}18 0px, ${theme.accentDark}18 6px, transparent 6px, transparent 12px)`,
                animation: 'cdp-dash 1.5s linear infinite',
                backgroundSize: '3px 12px',
              }}
            />
          </div>

          {/* Active glowing progress line */}
          {progress.completed > 0 && (
            <motion.div
              className="absolute left-[23px] top-3 w-[3px] rounded-full overflow-hidden"
              style={{ background: theme.gradientCSS }}
              initial={{ height: 0 }}
              animate={{ height: `${(progress.completed / lessonCount) * 100}%` }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
            >
              {/* Energy shimmer moving up the line */}
              <div
                className="w-full h-full"
                style={{
                  background: `linear-gradient(to bottom, transparent, ${theme.particleColor}60, white, ${theme.particleColor}60, transparent)`,
                  backgroundSize: '3px 40px',
                  animation: 'cdp-dash 2s linear infinite reverse',
                }}
              />
            </motion.div>
          )}

          {/* Energy particle on active line tip */}
          {progress.completed > 0 && progress.completed < lessons.length && (
            <motion.div
              className="absolute left-[21px] w-[7px] h-[7px] rounded-full z-10"
              style={{
                background: theme.accentDark,
                boxShadow: `0 0 10px ${theme.accentDark}, 0 0 20px ${theme.accentDark}60`,
                top: `${(progress.completed / lessonCount) * 100}%`,
              }}
              animate={{ opacity: [0.6, 1, 0.6], scale: [0.8, 1.2, 0.8] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          )}

          <div className="space-y-2">
            {lessons.map((lesson, i) => {
              const completed = isLessonCompleted(lesson.id);
              const unlocked = isLessonUnlocked(lesson.id);
              const isNext = unlocked && !completed;
              const isMilestone = milestoneIndices.includes(i);
              const isLast = i === lessons.length - 1;

              return (
                <motion.div
                  key={lesson.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07, type: 'spring', stiffness: 250, damping: 22 }}
                >
                  {/* Milestone banner */}
                  {isMilestone && i > 0 && !isLast && (
                    <motion.div
                      initial={{ opacity: 0, scaleX: 0 }}
                      animate={{ opacity: 1, scaleX: 1 }}
                      transition={{ delay: i * 0.07 + 0.1 }}
                      className="ml-14 mb-2 flex items-center gap-1.5"
                    >
                      <div className="h-px flex-1" style={{ background: `linear-gradient(to right, ${theme.accentDark}20, transparent)` }} />
                      <motion.span
                        className="text-[9px] px-2 py-0.5 rounded-full border flex items-center gap-1"
                        style={{ color: theme.accentDark, borderColor: `${theme.accentDark}20`, background: theme.accentLight }}
                        animate={{ scale: [1, 1.03, 1] }}
                        transition={{ duration: 3, repeat: Infinity }}
                      >
                        <Award size={8} /> Cột mốc {Math.floor((i + 1) / 3)}
                      </motion.span>
                      <div className="h-px flex-1" style={{ background: `linear-gradient(to left, ${theme.accentDark}20, transparent)` }} />
                    </motion.div>
                  )}

                  {/* Lesson card */}
                  <motion.div
                    onClick={() => unlocked && navigate(`/lesson/${lesson.id}`)}
                    className={`relative flex items-start gap-3.5 p-3 rounded-2xl transition-all duration-200 ${
                      unlocked ? 'cursor-pointer' : 'opacity-45'
                    } ${isNext ? 'bg-white card-elevated-lg' : completed ? 'bg-white/60' : ''}`}
                    whileTap={unlocked ? { scale: 0.97 } : undefined}
                  >
                    {/* Pulsing border glow for next lesson */}
                    {isNext && (
                      <motion.div
                        className="absolute inset-0 rounded-2xl pointer-events-none"
                        style={{ border: `1.5px solid ${theme.accentDark}` }}
                        animate={{ opacity: [0.1, 0.35, 0.1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                    )}

                    {/* ── NODE ── */}
                    <div className="relative z-10 flex-shrink-0">
                      {completed ? (
                        <motion.div
                          initial={{ scale: 0, rotate: -30 }}
                          animate={{ scale: 1, rotate: 0 }}
                          transition={{ type: 'spring', stiffness: 300, delay: i * 0.04 }}
                          className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${theme.gradient} flex items-center justify-center shadow-md relative overflow-hidden`}
                        >
                          <div className="absolute inset-0 bg-gradient-to-br from-white/25 to-transparent" />
                          <CheckCircle2 size={20} className="text-white relative z-10" />
                          {/* Sparkle shimmer on completed nodes */}
                          <div
                            className="absolute inset-0"
                            style={{
                              background: 'linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.4) 50%, transparent 60%)',
                              animation: `cdp-shimmer ${3 + i * 0.5}s ease-in-out infinite`,
                              animationDelay: `${i * 0.3}s`,
                            }}
                          />
                        </motion.div>
                      ) : isNext ? (
                        <motion.div
                          className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${theme.gradient} flex items-center justify-center relative overflow-hidden`}
                          animate={{ scale: [1, 1.07, 1], boxShadow: [`0 4px 16px ${theme.accentDark}30`, `0 8px 28px ${theme.accentDark}50`, `0 4px 16px ${theme.accentDark}30`] }}
                          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                        >
                          <div className="absolute inset-0 bg-gradient-to-br from-white/25 to-transparent" />
                          <Play size={18} className="text-white relative z-10 ml-0.5" fill="white" />
                          {/* Radar pulse */}
                          <motion.div
                            className="absolute inset-0 rounded-2xl border-2"
                            style={{ borderColor: 'rgba(255,255,255,0.3)' }}
                            animate={{ scale: [1, 1.5], opacity: [0.4, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                          />
                        </motion.div>
                      ) : (
                        <motion.div
                          className="w-12 h-12 rounded-2xl bg-gray-100 border-2 border-gray-200 flex items-center justify-center"
                          initial={{ scale: 0.8, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ delay: i * 0.04 }}
                        >
                          <Lock size={16} className="text-gray-300" />
                        </motion.div>
                      )}

                      {/* Green check badge */}
                      {completed && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: 'spring', stiffness: 500, delay: i * 0.04 + 0.2 }}
                          className="absolute -bottom-0.5 -right-0.5 w-5 h-5 rounded-full bg-white flex items-center justify-center shadow-sm"
                        >
                          <div className="w-3.5 h-3.5 rounded-full bg-emerald-500 flex items-center justify-center">
                            <CheckCircle2 size={8} className="text-white" />
                          </div>
                        </motion.div>
                      )}
                    </div>

                    {/* ── CONTENT ── */}
                    <div className="flex-1 min-w-0 pt-0.5">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-[9px] text-gray-400 bg-gray-50 px-1.5 py-0.5 rounded-md">Bài {lesson.order}</span>
                        {lesson.type === 'quiz' && (
                          <span className="text-[9px] px-1.5 py-0.5 rounded-md flex items-center gap-0.5"
                            style={{ background: theme.accentLight, color: theme.accentDark }}>
                            <Sparkles size={7} /> Quiz
                          </span>
                        )}
                        {lesson.type === 'practice' && (
                          <span className="text-[9px] bg-emerald-50 text-emerald-600 px-1.5 py-0.5 rounded-md flex items-center gap-0.5">
                            <Target size={7} /> Thực hành
                          </span>
                        )}
                        {lesson.type === 'reading' && !lesson.format && (
                          <span className="text-[9px] bg-sky-50 text-sky-500 px-1.5 py-0.5 rounded-md flex items-center gap-0.5">
                            <BookOpen size={7} /> Đọc
                          </span>
                        )}
                        {lesson.format === 'flashcard' && (
                          <span className="text-[9px] bg-violet-50 text-violet-600 px-1.5 py-0.5 rounded-md flex items-center gap-0.5">
                            🃏 Flashcard
                          </span>
                        )}
                        {lesson.format === 'video' && (
                          <span className="text-[9px] bg-red-50 text-red-500 px-1.5 py-0.5 rounded-md flex items-center gap-0.5">
                            ▶️ Video
                          </span>
                        )}
                        {lesson.format === 'audio' && (
                          <span className="text-[9px] bg-emerald-50 text-emerald-600 px-1.5 py-0.5 rounded-md flex items-center gap-0.5">
                            🎧 Audio
                          </span>
                        )}
                        {lesson.format === 'infographic' && (
                          <span className="text-[9px] bg-amber-50 text-amber-600 px-1.5 py-0.5 rounded-md flex items-center gap-0.5">
                            📊 Infographic
                          </span>
                        )}
                        {isMilestone && (
                          <span className="text-[9px] px-1.5 py-0.5 rounded-md border flex items-center gap-0.5"
                            style={{ color: theme.accentDark, borderColor: `${theme.accentDark}20`, background: theme.accentLight }}>
                            <Star size={7} /> Milestone
                          </span>
                        )}
                        {isLast && (
                          <span className="text-[9px] bg-amber-50 text-amber-600 px-1.5 py-0.5 rounded-md flex items-center gap-0.5">
                            <Trophy size={7} /> Final
                          </span>
                        )}
                      </div>

                      <h4 className={`text-sm mt-1 ${completed ? 'text-gray-400 line-through' : 'text-gray-800'}`}>
                        {lesson.title}
                      </h4>
                      <p className="text-[10px] text-gray-400 mt-0.5 line-clamp-1 leading-relaxed">
                        {lesson.description}
                      </p>

                      <div className="flex items-center gap-2.5 mt-2">
                        <span className="text-[10px] text-gray-400 flex items-center gap-0.5 bg-gray-50 rounded-full px-2 py-0.5">
                          <Clock size={9} /> {lesson.duration}p
                        </span>
                        <span className="text-[10px] text-amber-500 flex items-center gap-0.5 bg-amber-50/50 rounded-full px-2 py-0.5">
                          <Zap size={9} /> +{lesson.xp} XP
                        </span>
                      </div>
                    </div>

                    {/* ── STATUS BADGE ── */}
                    <div className="flex-shrink-0 mt-1">
                      {completed && (
                        <motion.span
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="text-[9px] text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100 flex items-center gap-1"
                        >
                          <CheckCircle2 size={9} /> Xong
                        </motion.span>
                      )}
                      {isNext && (
                        <motion.div
                          animate={{ x: [0, 4, 0] }}
                          transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
                          className="flex items-center gap-0.5 px-2.5 py-1 rounded-full"
                          style={{ background: theme.accentLight, color: theme.accentDark }}
                        >
                          <span className="text-[9px]">Học ngay</span>
                          <ChevronRight size={10} />
                        </motion.div>
                      )}
                    </div>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>

          {/* ═══ END OF ROADMAP CELEBRATION ═══ */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: lessons.length * 0.07 + 0.2 }}
            className="mt-6 flex flex-col items-center py-5"
          >
            <div className="relative">
              {/* Multiple pulsing rings */}
              {[0, 1, 2].map(r => (
                <motion.div
                  key={`endring-${r}`}
                  className="absolute rounded-full border"
                  style={{
                    inset: -(8 + r * 8),
                    borderColor: `${theme.accentDark}${r === 0 ? '25' : r === 1 ? '15' : '08'}`,
                  }}
                  animate={{ scale: [1, 1.15 + r * 0.05, 1], opacity: [0.6, 0.2, 0.6] }}
                  transition={{ duration: 2.5 + r * 0.5, repeat: Infinity, delay: r * 0.3 }}
                />
              ))}
              <motion.div
                className={`w-16 h-16 rounded-full bg-gradient-to-br ${theme.gradient} flex items-center justify-center shadow-lg relative overflow-hidden`}
                style={{ boxShadow: `0 8px 32px ${theme.accentDark}30` }}
                animate={progress.percent === 100 ? { rotate: [0, 5, -5, 0] } : {}}
                transition={{ duration: 3, repeat: Infinity }}
              >
                {progress.percent === 100 ? (
                  <Trophy size={24} className="text-white" />
                ) : (
                  <span className="text-2xl">{category.icon}</span>
                )}
                {/* Shimmer */}
                <div
                  className="absolute inset-0"
                  style={{
                    background: 'linear-gradient(105deg, transparent 35%, rgba(255,255,255,0.3) 50%, transparent 65%)',
                    animation: 'cdp-shimmer 4s ease-in-out infinite',
                  }}
                />
              </motion.div>
            </div>
            <p className="text-xs text-gray-400 mt-4 text-center">
              {progress.percent === 100
                ? `🎉 Hoàn hảo! Master ${category.name}!`
                : `Còn ${progress.total - progress.completed} bài để chinh phục ${category.name}`}
            </p>
            {progress.percent === 100 && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-1 mt-2"
              >
                <span className="text-[10px] px-2.5 py-0.5 rounded-full"
                  style={{ background: theme.accentLight, color: theme.accentDark }}>
                  +{totalXpInCategory} XP đã kiếm ✨
                </span>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}