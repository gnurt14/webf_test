import React, { useMemo, useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import {
  Flame,
  Zap,
  Clock,
  ChevronRight,
  Sparkles,
  Play,
  CheckCircle2,
  Lock,
  Users,
  TrendingUp,
  BookOpen,
  Award,
  Brain,
  Target,
  ArrowRight,
  Mic2,
} from 'lucide-react';
import { motion } from 'motion/react';
import { ProgressRing } from './ProgressRing';
import { MascotBuddy } from './MascotBuddy';
import { BrainMap } from './BrainMap';
import { MysticOracleCard } from './MysticOracleCard';
import { DailyQuestsCard } from './DailyQuestsCard';
import { useApp } from '../context/AppContext';
import {
  categories,
  motivationalQuotes,
  xpProgressPercent,
  xpToNextLevel,
  getMysticTitle,
  getSpiritElement,
  getMoonPhase,
  constellations,
} from '../data';

const SKILL_COLORS: Record<string, { color: string; glow: string }> = {
  productivity: { color: '#f97316', glow: 'rgba(249,115,22,0.3)' },
  communication: { color: '#14b8a6', glow: 'rgba(20,184,166,0.3)' },
  design: { color: '#ec4899', glow: 'rgba(236,72,153,0.3)' },
  coding: { color: '#0ea5e9', glow: 'rgba(14,165,233,0.3)' },
  mindfulness: { color: '#10b981', glow: 'rgba(16,185,129,0.3)' },
  english: { color: '#3b82f6', glow: 'rgba(59,130,246,0.3)' },
};

/* ═══ Decorative SVG pattern for hero ═══ */
function HeroPattern() {
  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.06]" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">
      {/* Geometric grid */}
      <defs>
        <pattern id="hero-dots" x="0" y="0" width="30" height="30" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1" fill="white" />
        </pattern>
        <linearGradient id="hero-line-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="white" stopOpacity="0.5" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#hero-dots)" />
      {/* Abstract geometry */}
      <circle cx="320" cy="60" r="40" fill="none" stroke="white" strokeWidth="0.5" opacity="0.3" />
      <circle cx="320" cy="60" r="55" fill="none" stroke="white" strokeWidth="0.3" opacity="0.15" />
      <circle cx="80" cy="220" r="30" fill="none" stroke="white" strokeWidth="0.4" opacity="0.2" />
      <path d="M0 250 Q100 200 200 220 Q300 240 400 180" fill="none" stroke="url(#hero-line-grad)" strokeWidth="0.8" />
      <path d="M0 270 Q120 230 240 250 Q360 270 400 210" fill="none" stroke="url(#hero-line-grad)" strokeWidth="0.5" />
      {/* Hexagon decoration */}
      <polygon points="350,200 370,190 390,200 390,220 370,230 350,220" fill="none" stroke="white" strokeWidth="0.4" opacity="0.15" />
      <polygon points="30,80 45,72 60,80 60,96 45,104 30,96" fill="none" stroke="white" strokeWidth="0.4" opacity="0.12" />
    </svg>
  );
}

/* ═══ Section Header Component ═══ */
function SectionHeader({ icon, iconGradient, title, rightContent, onClick }: {
  icon: React.ReactNode;
  iconGradient: string;
  title: string;
  rightContent?: React.ReactNode;
  onClick?: () => void;
}) {
  return (
    <div className="flex items-center justify-between mb-3">
      <h2 className="text-gray-800 text-base flex items-center gap-2.5">
        <div className={`w-7 h-7 rounded-xl bg-gradient-to-br ${iconGradient} flex items-center justify-center shadow-sm`}>
          {icon}
        </div>
        {title}
      </h2>
      {rightContent}
      {onClick && (
        <button onClick={onClick} className="text-[#0066b3] text-xs flex items-center gap-0.5 hover:gap-1.5 transition-all">
          Xem tất cả <ChevronRight size={14} />
        </button>
      )}
    </div>
  );
}

export function HomePage() {
  const navigate = useNavigate();
  const {
    userStats,
    onboardingDone,
    isLessonCompleted,
    isLessonUnlocked,
    getCategoryProgress,
    getTodayLessons,
    weeklyData,
    myGroups,
    completedLessons,
  } = useApp();

  const todayQuote = useMemo(
    () => motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)],
    []
  );

  useEffect(() => {
    if (!onboardingDone) {
      navigate('/onboarding', { replace: true });
    }
  }, [onboardingDone, navigate]);

  const todayLessons = getTodayLessons();
  const completedToday = todayLessons.filter(l => isLessonCompleted(l.id)).length;
  const totalToday = todayLessons.length;
  const progressPercent = totalToday > 0 ? Math.round((completedToday / totalToday) * 100) : 0;
  const totalMinutesToday = todayLessons.reduce((sum, l) => sum + l.duration, 0);

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Chào buổi sáng' : hour < 18 ? 'Chào buổi chiều' : 'Chào buổi tối';
  const timeEmoji = hour < 6 ? '🌙' : hour < 12 ? '☀️' : hour < 18 ? '🌤️' : '🌙';

  const mascotMood = useMemo(() => {
    if (hour < 6 || hour >= 23) return 'sleeping' as const;
    if (completedToday === totalToday && totalToday > 0) return 'cheering' as const;
    if (completedToday > 0) return 'excited' as const;
    if (userStats.currentStreak >= 7) return 'happy' as const;
    return 'thinking' as const;
  }, [hour, completedToday, totalToday, userStats.currentStreak]);

  const mascotMessage = useMemo(() => {
    if (hour < 6 || hour >= 23) return 'Zzz... Nghỉ ngơi nhé!';
    if (completedToday === totalToday && totalToday > 0) return 'Tuyệt vời! Xong hết rồi! 🎉';
    if (completedToday > 0) return `Giỏi lắm! Còn ${totalToday - completedToday} bài nữa thôi!`;
    if (userStats.currentStreak >= 7) return `Streak ${userStats.currentStreak} ngày! Tiếp tục nhé! 🔥`;
    return 'Hôm nay học gì nào? 💡';
  }, [hour, completedToday, totalToday, userStats.currentStreak]);

  const brainSkills = useMemo(() => {
    return categories.map(cat => {
      const progress = getCategoryProgress(cat.id);
      const colors = SKILL_COLORS[cat.id] || { color: '#0066b3', glow: 'rgba(0,102,179,0.3)' };
      return { id: cat.id, name: cat.name, icon: cat.icon, percent: progress.percent, color: colors.color, glowColor: colors.glow };
    });
  }, [getCategoryProgress]);

  const skillsSummary = useMemo(() => {
    const learned = categories.filter(c => getCategoryProgress(c.id).completed > 0);
    const totalCompleted = learned.reduce((s, c) => s + getCategoryProgress(c.id).completed, 0);
    const totalAll = categories.reduce((s, c) => s + getCategoryProgress(c.id).total, 0);
    return { learnedCategories: learned.length, totalCompleted, totalAll };
  }, [getCategoryProgress]);

  const nextLesson = useMemo(() => {
    const incomplete = todayLessons.find(l => !isLessonCompleted(l.id) && isLessonUnlocked(l.id));
    if (incomplete) {
      const cat = categories.find(c => c.id === incomplete.categoryId);
      return { ...incomplete, category: cat };
    }
    return null;
  }, [todayLessons, isLessonCompleted, isLessonUnlocked]);

  const mysticTitle = useMemo(() => getMysticTitle(userStats.level), [userStats.level]);
  const spiritElement = useMemo(() => getSpiritElement(completedLessons), [completedLessons]);
  const moonPhase = useMemo(() => getMoonPhase(), []);

  return (
    <div className="pb-24 max-w-lg mx-auto">
      {/* ══════════════════════════════════════════
          HERO HEADER — Mesh gradient + decorations
          ══════════════════════════════════════════ */}
      <div className="relative overflow-hidden">
        <div className="mesh-gradient-hero px-5 pt-11 pb-32 relative noise-overlay">
          {/* Decorative pattern overlay */}
          <HeroPattern />

          {/* Animated morphing blobs */}
          <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-white/[0.04] animate-morph-blob" />
          <div className="absolute top-32 -left-16 w-40 h-40 rounded-full bg-white/[0.03] animate-morph-blob" style={{ animationDelay: '-3s' }} />
          <div className="absolute bottom-8 right-8 w-24 h-24 rounded-full bg-[#38bdf8]/[0.06] animate-morph-blob" style={{ animationDelay: '-5s' }} />

          {/* Constellation layer */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
            {constellations.map((c, ci) => (
              <g key={ci}>
                {c.lines.map(([a, b], li) => (
                  <line
                    key={li}
                    x1={c.stars[a].x} y1={c.stars[a].y}
                    x2={c.stars[b].x} y2={c.stars[b].y}
                    stroke="white" strokeWidth="0.15" opacity="0.12"
                    className="animate-slide-up-fade"
                    style={{ animationDelay: `${ci * 0.5 + li * 0.2}s` }}
                  />
                ))}
                {c.stars.map((s, si) => (
                  <circle
                    key={si} cx={s.x} cy={s.y} r="0.4"
                    fill="white" opacity="0.25"
                    className="animate-breathe"
                    style={{ animationDelay: `${si * 0.4}s` }}
                  />
                ))}
              </g>
            ))}
          </svg>

          {/* Floating star particles */}
          {[...Array(6)].map((_, i) => (
            <div
              key={`star-${i}`}
              className="absolute w-1 h-1 rounded-full bg-white/25 animate-float"
              style={{
                top: `${15 + (i * 13) % 50}%`,
                left: `${5 + (i * 17) % 90}%`,
                animationDelay: `${i * 0.7}s`,
                animationDuration: `${2.5 + i * 0.3}s`,
              }}
            />
          ))}

          {/* ═══ Top row: greeting + stats ═══ */}
          <div className="relative flex items-start justify-between mb-5">
            <div>
              <div className="flex items-center gap-2">
                <p className="text-sky-200 text-sm">{greeting} {timeEmoji}</p>
                <span className="text-[9px] text-purple-300/80 bg-white/10 rounded-full px-1.5 py-0.5 border border-white/10">
                  {moonPhase.emoji}
                </span>
              </div>
              <h1 className="text-white text-xl mt-1">{userStats.name}</h1>
              <div className="flex items-center gap-1.5 mt-1.5">
                <span
                  className="text-[10px] px-2.5 py-0.5 rounded-full border border-white/15 bg-white/[0.08] backdrop-blur-sm"
                  style={{ color: mysticTitle.auraColor }}
                >
                  {mysticTitle.symbol} {mysticTitle.title}
                </span>
                <span className="text-white/25 text-[10px]">•</span>
                <span className="text-sky-300 text-[10px]">Lv.{userStats.level}</span>
              </div>
              <div className="flex items-center gap-1 mt-1.5">
                <span
                  className="text-[9px] px-1.5 py-0.5 rounded-full bg-white/[0.06] border border-white/10"
                  style={{ color: spiritElement.color }}
                >
                  {spiritElement.hanzi} {spiritElement.name} Linh Căn
                </span>
              </div>
            </div>

            {/* Stats badges — glassmorphism */}
            <div className="flex flex-col items-end gap-2">
              <motion.div
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="flex items-center gap-1.5 bg-white/[0.12] rounded-full px-3.5 py-1.5 backdrop-blur-md border border-white/15"
              >
                <Flame size={13} className="text-amber-300" />
                <span className="text-white text-xs">{userStats.currentStreak}</span>
              </motion.div>
              <motion.div
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="flex items-center gap-1.5 bg-white/[0.12] rounded-full px-3.5 py-1.5 backdrop-blur-md border border-white/15"
              >
                <Zap size={13} className="text-amber-300" />
                <span className="text-white text-xs">{userStats.totalXp}</span>
              </motion.div>
            </div>
          </div>

          {/* ═══ Level Progress Bar — enhanced ═══ */}
          <div className="relative">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[10px] text-sky-200/80">Level {userStats.level}</span>
              <span className="text-[10px] text-sky-200/60">{xpToNextLevel(userStats.totalXp)} XP → Lv.{userStats.level + 1}</span>
            </div>
            <div className="bg-white/10 rounded-full h-2.5 overflow-hidden backdrop-blur-sm border border-white/[0.08]">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${xpProgressPercent(userStats.totalXp)}%` }}
                className="h-full bg-gradient-to-r from-amber-400 via-orange-400 to-rose-400 rounded-full relative overflow-hidden"
                transition={{ duration: 1.2, ease: 'easeOut' }}
              >
                {/* Shimmer effect */}
                <div className="absolute inset-0 w-[50%] bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer-pass" />
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2.5 h-2.5 bg-white rounded-full shadow-md shadow-orange-300/50" />
              </motion.div>
            </div>
          </div>
        </div>

        {/* ═══════ MASCOT + DAILY CARD (floating over header) ═══════ */}
        <div className="px-5 -mt-24 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, type: 'spring', stiffness: 200 }}
            className="card-premium rounded-3xl p-4 relative overflow-hidden"
          >
            {/* Top accent stripe */}
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#0066b3] via-[#0091d9] to-[#38bdf8] rounded-t-3xl" />
            {/* Decorative corner accent */}
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-bl from-[#0066b3]/[0.04] to-transparent rounded-full" />

            <div className="flex items-center gap-3">
              <div className="flex-shrink-0">
                <MascotBuddy mood={mascotMood} size={80} auraColor={mysticTitle.auraColor} />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <motion.div
                    className="bg-sky-50 rounded-full px-2.5 py-0.5"
                    animate={completedToday === totalToday && totalToday > 0 ? { scale: [1, 1.05, 1] } : {}}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <span className="text-[10px] text-[#0066b3]">
                      {completedToday === totalToday && totalToday > 0 ? '🎉 Hoàn thành!' : `📖 ${completedToday}/${totalToday} bài`}
                    </span>
                  </motion.div>
                </div>

                <p className="text-gray-800 text-sm">{mascotMessage}</p>

                <div className="flex items-center gap-2 mt-2">
                  <div className="flex items-center gap-1 bg-sky-50 rounded-full px-2 py-0.5">
                    <Clock size={10} className="text-sky-400" />
                    <span className="text-[10px] text-[#0066b3]">{totalMinutesToday}p</span>
                  </div>
                  <div className="flex items-center gap-1 bg-amber-50 rounded-full px-2 py-0.5">
                    <Zap size={10} className="text-amber-500" />
                    <span className="text-[10px] text-amber-600">+{todayLessons.reduce((s, l) => s + l.xp, 0)} XP</span>
                  </div>
                  <div className="flex items-center gap-1 bg-emerald-50 rounded-full px-2 py-0.5">
                    <Flame size={10} className="text-orange-400" />
                    <span className="text-[10px] text-emerald-600">{userStats.currentStreak}d</span>
                  </div>
                </div>
              </div>

              <div className="flex-shrink-0">
                <ProgressRing
                  progress={progressPercent}
                  size={58}
                  strokeWidth={4}
                  gradientColors={['#0066b3', '#38bdf8']}
                  gradientId="home-daily"
                >
                  <div className="text-center">
                    <span className="text-sm text-gray-800">{progressPercent}</span>
                    <span className="text-[8px] text-gray-400">%</span>
                  </div>
                </ProgressRing>
              </div>
            </div>

            {/* Quick action: next lesson — premium button */}
            {nextLesson && (
              <motion.button
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                onClick={() => navigate(`/lesson/${nextLesson.id}`)}
                className="w-full mt-3 bg-gradient-to-r from-[#0066b3] to-[#0091d9] rounded-2xl p-3 flex items-center gap-3 active:scale-[0.98] transition-transform relative overflow-hidden"
                style={{ boxShadow: '0 6px 20px rgba(0,102,179,0.3), 0 2px 8px rgba(0,102,179,0.15)' }}
              >
                {/* Shimmer on button */}
                <div className="absolute inset-0 overflow-hidden rounded-2xl">
                  <div className="absolute inset-0 w-[40%] bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer-pass" style={{ animationDuration: '4s' }} />
                </div>
                <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center backdrop-blur-sm border border-white/10">
                  <Play size={18} className="text-white" fill="white" />
                </div>
                <div className="flex-1 text-left relative">
                  <p className="text-white/80 text-xs">Tiếp tục học</p>
                  <p className="text-white text-sm truncate">{nextLesson.title}</p>
                </div>
                <div className="flex items-center gap-1 bg-white/15 rounded-full px-2.5 py-1 border border-white/10">
                  <span className="text-[10px] text-white">{nextLesson.duration}p</span>
                  <ArrowRight size={12} className="text-white" />
                </div>
              </motion.button>
            )}
          </motion.div>
        </div>
      </div>

      {/* ══════════════════════════════════════════
          BRAIN MAP
          ══════════════════════════════════════════ */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className="px-5 mt-5"
      >
        <BrainMap
          skills={brainSkills}
          totalXp={userStats.totalXp}
          level={userStats.level}
          onNodeTap={(id) => navigate(`/category/${id}`)}
        />
      </motion.div>

      {/* ══════════════════════════════════════════
          SKILL INSIGHTS STRIP — enhanced
          ══════════════════════════════════════════ */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="px-5 mt-4"
      >
        <div className="flex gap-2.5 overflow-x-auto scrollbar-hide -mx-5 px-5 pb-1">
          {/* Total knowledge card — premium gradient */}
          <div className="flex-shrink-0 mesh-gradient-hero rounded-2xl p-4 min-w-[145px] relative overflow-hidden noise-overlay">
            <div className="absolute -top-4 -right-4 w-16 h-16 rounded-full bg-white/[0.08] animate-morph-blob" />
            <Brain size={18} className="text-white/80 mb-2 relative" />
            <p className="text-white text-lg relative">{skillsSummary.totalCompleted}</p>
            <p className="text-sky-200 text-[10px] relative">Kiến thức đã học</p>
            <div className="w-full h-1.5 bg-white/15 rounded-full mt-2 overflow-hidden relative">
              <div
                className="h-full bg-white/60 rounded-full"
                style={{ width: `${Math.round((skillsSummary.totalCompleted / Math.max(skillsSummary.totalAll, 1)) * 100)}%` }}
              />
            </div>
          </div>

          {[
            { icon: <Target size={16} className="text-emerald-500" />, bg: 'bg-emerald-50', value: `${skillsSummary.learnedCategories}`, sub: `/${categories.length}`, label: 'Kỹ năng khám phá' },
            { icon: <Clock size={16} className="text-sky-500" />, bg: 'bg-sky-50', value: `${userStats.totalMinutes}`, sub: 'p', label: 'Tổng thời gian' },
            { icon: <Flame size={16} className="text-amber-500" />, bg: 'bg-amber-50', value: `${userStats.currentStreak}`, sub: 'd', label: 'Chuỗi streak' },
          ].map((item, i) => (
            <div key={i} className="flex-shrink-0 bg-white rounded-2xl p-4 min-w-[130px] card-premium">
              <div className={`w-9 h-9 rounded-xl ${item.bg} flex items-center justify-center mb-2`}>
                {item.icon}
              </div>
              <p className="text-gray-800 text-lg">{item.value}<span className="text-gray-400 text-xs">{item.sub}</span></p>
              <p className="text-gray-400 text-[10px]">{item.label}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* ══════════════════════════════════════════
          PODCAST QUICK ACCESS
          ══════════════════════════════════════════ */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.32 }}
        className="px-5 mt-4"
      >
        <div
          onClick={() => navigate('/podcast')}
          className="relative rounded-2xl overflow-hidden cursor-pointer active:scale-[0.98] transition-transform"
          style={{ background: 'linear-gradient(135deg, #004e8c 0%, #0066b3 50%, #0080d4 100%)', boxShadow: '0 6px 20px rgba(0,102,179,0.22)' }}
        >
          <div className="absolute top-1 right-2 w-14 h-14 rounded-full border border-white/10" />
          <div className="absolute bottom-0 right-6 w-7 h-7 rounded-full border border-white/5" />
          <div className="p-3.5 flex items-center gap-3 relative z-10">
            <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-sm flex items-center justify-center flex-shrink-0">
              <Mic2 size={18} className="text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-white text-[13px]">Podcast thông minh</h3>
              <p className="text-white/50 text-[10px] mt-0.5">AI tóm tắt · Chapters · Quiz sau nghe</p>
            </div>
            <ArrowRight size={14} className="text-white/40 flex-shrink-0" />
          </div>
        </div>
      </motion.div>

      {/* ══════════════════════════════════════════
          MOTIVATIONAL QUOTE — premium card
          ══════════════════════════════════════════ */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="mx-5 mt-5 bg-gradient-to-r from-sky-50 via-blue-50 to-indigo-50 rounded-2xl p-4 border border-sky-100/50 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-[#0066b3]/[0.06] to-transparent rounded-bl-full" />
        <div className="absolute bottom-0 left-0 w-16 h-16 bg-gradient-to-tr from-[#38bdf8]/[0.04] to-transparent rounded-tr-full" />
        <div className="flex gap-3 relative">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#0066b3] to-[#0080d4] flex items-center justify-center flex-shrink-0 shadow-md shadow-sky-200/30">
            <Sparkles size={14} className="text-white" />
          </div>
          <div>
            <p className="text-gray-700 text-sm italic leading-relaxed">"{todayQuote.text}"</p>
            <p className="text-[#0066b3] text-xs mt-1.5">— {todayQuote.author}</p>
          </div>
        </div>
      </motion.div>

      {/* ══════════════════════════════════════════
          MYSTIC ORACLE CARD
          ══════════════════════════════════════════ */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.38 }}
        className="px-5 mt-5"
      >
        <SectionHeader
          icon={<span className="text-[10px] text-white">☯</span>}
          iconGradient="from-purple-500 to-indigo-500"
          title="Quẻ Oracle hôm nay"
          rightContent={
            <span className="text-[9px] text-purple-400 bg-purple-50 px-2 py-0.5 rounded-full">{moonPhase.emoji} {moonPhase.name}</span>
          }
        />
        <MysticOracleCard
          completedLessons={completedLessons}
          onSkillTap={(id) => navigate(`/category/${id}`)}
        />
      </motion.div>

      {/* ══════════════════════════════════════════
          DAILY QUESTS
          ══════════════════════════════════════════ */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.42 }}
        className="px-5 mt-6"
      >
        <SectionHeader
          icon={<Target size={12} className="text-white" />}
          iconGradient="from-amber-400 to-orange-500"
          title="Nhiệm vụ hôm nay"
          onClick={() => navigate('/achievements')}
        />
        <DailyQuestsCard />
      </motion.div>

      {/* ══════════════════════════════════════════
          TODAY'S LESSONS — enhanced cards
          ══════════════════════════════════════════ */}
      <div className="px-5 mt-6">
        <SectionHeader
          icon={<BookOpen size={12} className="text-white" />}
          iconGradient="from-[#0066b3] to-[#0091d9]"
          title="Bài học hôm nay"
          rightContent={
            <span className="text-xs text-sky-500 bg-sky-50 px-2.5 py-0.5 rounded-full">{completedToday}/{totalToday}</span>
          }
        />

        {todayLessons.length === 0 ? (
          <div className="card-premium rounded-2xl p-8 text-center">
            <MascotBuddy mood="cheering" size={70} />
            <p className="text-gray-500 text-sm mt-3">Bạn đã hoàn thành tất cả!</p>
            <button onClick={() => navigate('/explore')} className="text-[#0066b3] text-sm mt-2 flex items-center gap-1 mx-auto hover:gap-2 transition-all">
              Khám phá thêm <ArrowRight size={14} />
            </button>
          </div>
        ) : (
          <div className="space-y-2.5">
            {todayLessons.map((lesson, index) => {
              const category = categories.find(c => c.id === lesson.categoryId);
              const completed = isLessonCompleted(lesson.id);
              const unlocked = isLessonUnlocked(lesson.id);
              return (
                <motion.div
                  key={lesson.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * index + 0.4 }}
                  onClick={() => unlocked && navigate(`/lesson/${lesson.id}`)}
                  className={`bg-white rounded-2xl p-3.5 flex items-center gap-3 card-premium ${
                    !unlocked ? 'opacity-50' : 'cursor-pointer active:scale-[0.98]'
                  } transition-all duration-200 relative overflow-hidden`}
                >
                  {/* Completed accent bar */}
                  {completed && (
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-emerald-400 to-emerald-500 rounded-l-2xl" />
                  )}

                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white bg-gradient-to-br ${category?.gradient || 'from-gray-400 to-gray-500'} relative overflow-hidden`}
                    style={{ boxShadow: `0 4px 12px ${SKILL_COLORS[lesson.categoryId]?.glow || 'rgba(0,0,0,0.1)'}` }}
                  >
                    {completed ? (
                      <CheckCircle2 size={18} />
                    ) : !unlocked ? (
                      <Lock size={16} />
                    ) : (
                      <Play size={16} fill="white" />
                    )}
                    <span className="absolute -top-1 -right-1 text-[10px]">{category?.icon}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-gray-800 text-sm truncate">{lesson.title}</h4>
                    <div className="flex items-center gap-2.5 mt-1">
                      <span className="text-[10px] text-gray-400 flex items-center gap-0.5">
                        <Clock size={9} /> {lesson.duration}p
                      </span>
                      <span className="text-[10px] text-amber-500 flex items-center gap-0.5">
                        <Zap size={9} /> +{lesson.xp}
                      </span>
                      <span className="text-[10px] text-gray-300 capitalize">{lesson.type}</span>
                    </div>
                  </div>
                  {completed && (
                    <span className="text-[9px] text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100 flex-shrink-0">✓ Xong</span>
                  )}
                  {unlocked && !completed && (
                    <div className="w-8 h-8 rounded-full bg-sky-50 flex items-center justify-center flex-shrink-0">
                      <ChevronRight size={14} className="text-[#0066b3]" />
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {/* ══════════════════════════════════════════
          WEEKLY ACTIVITY CHART — premium
          ══════════════════════════════════════════ */}
      <div className="px-5 mt-6">
        <SectionHeader
          icon={<TrendingUp size={12} className="text-white" />}
          iconGradient="from-emerald-400 to-teal-500"
          title="Hoạt động tuần này"
        />
        <div className="card-premium rounded-2xl p-4 relative overflow-hidden">
          {/* Dot pattern bg */}
          <div className="absolute inset-0 dot-pattern opacity-30" />
          <div className="relative flex items-end justify-between gap-2 h-28">
            {weeklyData.map((d, i) => {
              const maxMinutes = Math.max(...weeklyData.map(x => x.minutes), 1);
              const height = d.minutes > 0 ? Math.max((d.minutes / maxMinutes) * 100, 10) : 4;
              const isToday = i === weeklyData.length - 1;
              return (
                <div key={`${d.day}-${i}`} className="flex flex-col items-center gap-1.5 flex-1">
                  {d.minutes > 0 && (
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: i * 0.05 + 0.8 }}
                      className="text-[8px] text-gray-400"
                    >
                      {d.minutes}p
                    </motion.span>
                  )}
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${height}%` }}
                    transition={{ delay: i * 0.06 + 0.5, duration: 0.6, ease: 'easeOut' }}
                    className={`w-full max-w-[30px] rounded-xl relative overflow-hidden ${
                      d.minutes > 0
                        ? isToday
                          ? 'bg-gradient-to-t from-[#004e8c] via-[#0066b3] to-[#38bdf8]'
                          : 'bg-gradient-to-t from-sky-200 to-sky-300'
                        : 'bg-gray-100'
                    }`}
                    style={isToday && d.minutes > 0 ? { boxShadow: '0 4px 12px rgba(0,102,179,0.25)' } : {}}
                  >
                    {isToday && d.minutes > 0 && (
                      <div className="absolute inset-0 overflow-hidden rounded-xl">
                        <div className="absolute inset-0 w-full bg-gradient-to-t from-transparent via-white/20 to-transparent animate-pulse" />
                      </div>
                    )}
                  </motion.div>
                  <span className={`text-[10px] ${isToday ? 'text-[#0066b3]' : 'text-gray-400'}`}>{d.day}</span>
                </div>
              );
            })}
          </div>
          <div className="flex items-center justify-between mt-3.5 pt-3.5 border-t border-gray-100/50 relative">
            {[
              { label: 'phút học', value: weeklyData.reduce((s, d) => s + d.minutes, 0), color: '' },
              { label: 'bài học', value: weeklyData.reduce((s, d) => s + d.lessons, 0), color: '' },
              { label: 'streak', value: userStats.currentStreak, color: 'text-[#0066b3]' },
            ].map((stat, i) => (
              <div key={stat.label} className="contents">
                {i > 0 && <div className="w-px h-8 bg-gray-100" />}
                <div className="text-center flex-1">
                  <p className={`text-lg ${stat.color || 'text-gray-800'}`}>{stat.value}</p>
                  <p className="text-[10px] text-gray-400">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════
          CONTINUE LEARNING — horizontal scroll
          ══════════════════════════════════════════ */}
      <div className="px-5 mt-6">
        <SectionHeader
          icon={<Award size={12} className="text-white" />}
          iconGradient="from-amber-400 to-orange-400"
          title="Tiếp tục học"
          onClick={() => navigate('/explore')}
        />

        <div className="flex gap-3 overflow-x-auto pb-2 -mx-5 px-5 scrollbar-hide">
          {categories
            .filter(c => {
              const p = getCategoryProgress(c.id);
              return p.completed > 0 && p.completed < p.total;
            })
            .map((category, i) => {
              const progress = getCategoryProgress(category.id);
              return (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1 + 0.3 }}
                  onClick={() => navigate(`/category/${category.id}`)}
                  className="flex-shrink-0 w-[160px] bg-white rounded-2xl overflow-hidden card-premium cursor-pointer active:scale-[0.97] transition-transform"
                >
                  <div className="h-20 relative overflow-hidden">
                    <img src={category.image} alt={category.name} className="w-full h-full object-cover" />
                    <div className={`absolute inset-0 bg-gradient-to-t ${category.gradient} opacity-40`} />
                    <span className="absolute top-2 left-2 text-xl drop-shadow-md">{category.icon}</span>
                    <div className="absolute bottom-2 right-2 bg-black/40 backdrop-blur-sm rounded-full px-2 py-0.5 border border-white/10">
                      <span className="text-[10px] text-white">{progress.percent}%</span>
                    </div>
                  </div>
                  <div className="p-3">
                    <h4 className="text-xs text-gray-800 truncate">{category.name}</h4>
                    <div className="mt-2">
                      <div className="w-full h-1.5 bg-sky-50 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${progress.percent}%` }}
                          transition={{ duration: 0.8, delay: 0.5 }}
                          className={`h-full rounded-full bg-gradient-to-r ${category.gradient}`}
                        />
                      </div>
                      <p className="text-[10px] text-gray-400 mt-1">{progress.completed}/{progress.total} bài</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          {categories.filter(c => {
            const p = getCategoryProgress(c.id);
            return p.completed > 0 && p.completed < p.total;
          }).length === 0 && (
            <div
              onClick={() => navigate('/explore')}
              className="flex-shrink-0 w-[200px] bg-gradient-to-r from-sky-50 to-blue-50 rounded-2xl p-4 border border-sky-100 cursor-pointer flex items-center gap-3"
            >
              <MascotBuddy mood="thinking" size={50} />
              <div>
                <p className="text-xs text-gray-800">Bắt đầu học ngay!</p>
                <p className="text-[10px] text-gray-400 mt-0.5">Chọn kỹ năng yêu thích</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ══════════════════════════════════════════
          MY GROUPS — if any
          ══════════════════════════════════════════ */}
      {myGroups.length > 0 && (
        <div className="px-5 mt-6">
          <SectionHeader
            icon={<Users size={12} className="text-white" />}
            iconGradient="from-purple-400 to-pink-400"
            title="Nhóm của tôi"
            onClick={() => navigate('/groups')}
          />
          <div className="flex gap-3 overflow-x-auto pb-2 -mx-5 px-5 scrollbar-hide">
            {myGroups.slice(0, 3).map((group, i) => {
              const activeCount = group.members.filter(m => m.activeToday).length;
              return (
                <motion.div
                  key={group.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1 + 0.3 }}
                  onClick={() => navigate(`/groups/${group.id}`)}
                  className="flex-shrink-0 w-[200px] bg-white rounded-2xl overflow-hidden card-premium cursor-pointer active:scale-[0.97] transition-transform"
                >
                  <div className={`h-1.5 bg-gradient-to-r ${group.gradient}`} />
                  <div className="p-3">
                    <div className="flex items-center gap-2">
                      <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${group.gradient} flex items-center justify-center text-base shadow-sm`}>
                        {group.emoji}
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-xs text-gray-800 truncate">{group.name}</h4>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span className="text-[10px] text-gray-400 flex items-center gap-0.5">
                            <Users size={9} /> {group.members.length}
                          </span>
                          <span className="text-[10px] text-emerald-500 flex items-center gap-0.5">
                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> {activeCount}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="mt-2.5 bg-gray-50 rounded-xl p-2">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[9px] text-gray-400 truncate">{group.challenge.title}</span>
                        <span className="text-[9px] text-[#0066b3]">{Math.round((group.challenge.currentLessons / group.challenge.targetLessons) * 100)}%</span>
                      </div>
                      <div className="w-full h-1 bg-sky-50 rounded-full overflow-hidden">
                        <div className={`h-full rounded-full bg-gradient-to-r ${group.gradient}`}
                          style={{ width: `${Math.min(100, (group.challenge.currentLessons / group.challenge.targetLessons) * 100)}%` }} />
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      )}

      <div className="h-4" />
    </div>
  );
}