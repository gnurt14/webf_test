import React, { useMemo } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Star, Zap, Flame, Target, Crown, Trophy, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { categories, getSkillTier, getXpMultiplier, xpProgressPercent, xpToNextLevel } from '../data';
import { ProgressRing } from './ProgressRing';
import { DailyQuestsCard } from './DailyQuestsCard';

export function AchievementsPage() {
  const navigate = useNavigate();
  const { userStats, getUnlockedAchievements, getCategoryProgress, completedLessons, xpMultiplier } = useApp();

  const achievements = getUnlockedAchievements();
  const unlockedCount = achievements.filter(a => a.unlocked).length;

  // Skill mastery tiers
  const skillMasteries = useMemo(() => {
    return categories.map(cat => {
      const progress = getCategoryProgress(cat.id);
      const tier = getSkillTier(progress.percent);
      return { ...cat, progress, tier };
    });
  }, [getCategoryProgress]);

  const totalMasteryScore = skillMasteries.reduce((sum, s) => sum + s.progress.percent, 0);
  const avgMastery = Math.round(totalMasteryScore / Math.max(skillMasteries.length, 1));

  return (
    <div className="pb-24 max-w-lg mx-auto">
      {/* Header */}
      <div className="mesh-gradient-hero px-5 pt-12 pb-8 rounded-b-[36px] relative overflow-hidden noise-overlay">
        <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-white/[0.04] animate-morph-blob" />
        <div className="absolute bottom-4 -left-8 w-32 h-32 rounded-full bg-white/[0.03] animate-morph-blob" style={{ animationDelay: '-3s' }} />
        {/* Dot pattern */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.04]" viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice">
          <defs>
            <pattern id="ach-dots" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="0.8" fill="white" />
            </pattern>
          </defs>
          <rect width="200" height="200" fill="url(#ach-dots)" />
        </svg>

        <div className="relative flex items-center gap-3 mb-5">
          <button
            onClick={() => navigate(-1)}
            className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center backdrop-blur-sm border border-white/10"
          >
            <ArrowLeft size={18} className="text-white" />
          </button>
          <h1 className="text-white text-lg">Thành tựu & Gamification</h1>
        </div>

        {/* Stats bar */}
        <div className="flex items-center gap-3">
          <div className="flex-1 bg-white/10 rounded-2xl p-3 backdrop-blur-sm border border-white/10">
            <div className="flex items-center gap-2 mb-1">
              <Zap size={14} className="text-amber-300" />
              <span className="text-white text-sm">{userStats.totalXp} XP</span>
            </div>
            <div className="h-1.5 bg-white/15 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-amber-300 to-orange-400 rounded-full"
                style={{ width: `${xpProgressPercent(userStats.totalXp)}%` }}
              />
            </div>
            <p className="text-sky-200 text-[9px] mt-1">
              {xpToNextLevel(userStats.totalXp)} XP to Lv.{userStats.level + 1}
            </p>
          </div>
          <div className="bg-white/10 rounded-2xl p-3 backdrop-blur-sm border border-white/10 text-center">
            <Crown size={16} className="text-amber-300 mx-auto mb-1" />
            <span className="text-white text-lg">Lv.{userStats.level}</span>
          </div>
        </div>

        {/* XP Multiplier badge */}
        {xpMultiplier.multiplier > 1 && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-3 bg-white/10 rounded-xl px-3 py-2 backdrop-blur-sm border border-white/10 flex items-center gap-2"
          >
            <span className="text-sm">{xpMultiplier.emoji}</span>
            <div className="flex-1">
              <p className="text-white text-xs">{xpMultiplier.label}</p>
              <p className="text-sky-200 text-[9px]">Streak {userStats.currentStreak} ngày - XP x{xpMultiplier.multiplier}</p>
            </div>
            <Flame size={16} className="text-orange-300" />
          </motion.div>
        )}
      </div>

      {/* ═══ DAILY QUESTS ═══ */}
      <div className="px-5 mt-5">
        <DailyQuestsCard />
      </div>

      {/* ═══ XP MULTIPLIER INFO ═══ */}
      <div className="px-5 mt-5">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center">
            <Flame size={12} className="text-white" />
          </div>
          <h2 className="text-gray-800 text-base">Streak Combo</h2>
        </div>
        <div className="bg-white rounded-2xl card-elevated p-4">
          <div className="grid grid-cols-4 gap-2">
            {[
              { days: 3, mult: '1.1x', color: '#84cc16', emoji: '✨' },
              { days: 7, mult: '1.25x', color: '#eab308', emoji: '🔥' },
              { days: 14, mult: '1.5x', color: '#f97316', emoji: '🔥🔥' },
              { days: 30, mult: '2x', color: '#ef4444', emoji: '🔥🔥🔥' },
            ].map((tier, i) => {
              const isActive = userStats.currentStreak >= tier.days;
              const isCurrent = xpMultiplier.label === `${tier.mult.replace('x', '')}x Combo` || xpMultiplier.label === tier.mult;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.08 }}
                  className={`rounded-xl p-2.5 text-center border transition-all ${
                    isActive
                      ? 'bg-white border-gray-200 shadow-sm'
                      : 'bg-gray-50 border-gray-100 opacity-50'
                  } ${isCurrent ? 'ring-2' : ''}`}
                  style={isCurrent ? { borderColor: tier.color, ringColor: `${tier.color}30` } : {}}
                >
                  <span className="text-lg">{tier.emoji}</span>
                  <p className="text-xs text-gray-800 mt-1" style={isActive ? { color: tier.color } : {}}>{tier.mult}</p>
                  <p className="text-[9px] text-gray-400 mt-0.5">{tier.days}+ ngày</p>
                </motion.div>
              );
            })}
          </div>
          <div className="mt-3 pt-3 border-t border-gray-50 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <Flame size={14} className="text-orange-500" />
              <span className="text-xs text-gray-600">Streak hiện tại:</span>
              <span className="text-xs text-gray-800">{userStats.currentStreak} ngày</span>
            </div>
            {xpMultiplier.multiplier > 1 && (
              <span className="text-[10px] px-2 py-0.5 rounded-full text-white" style={{ background: xpMultiplier.color }}>
                Đang {xpMultiplier.label}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* ═══ SKILL MASTERY ═══ */}
      <div className="px-5 mt-6">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-violet-500 to-purple-500 flex items-center justify-center">
              <TrendingUp size={12} className="text-white" />
            </div>
            <h2 className="text-gray-800 text-base">Kỹ năng tinh thông</h2>
          </div>
          <span className="text-[10px] text-purple-500 bg-purple-50 px-2 py-0.5 rounded-full">
            Avg: {avgMastery}%
          </span>
        </div>

        <div className="space-y-2.5">
          {skillMasteries.map((skill, i) => (
            <motion.div
              key={skill.id}
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.06 }}
              onClick={() => navigate(`/category/${skill.id}`)}
              className="bg-white rounded-2xl p-3.5 card-elevated flex items-center gap-3 cursor-pointer active:scale-[0.98] transition-transform"
            >
              {/* Tier icon */}
              <div className="relative flex-shrink-0">
                <ProgressRing
                  progress={skill.progress.percent}
                  size={48}
                  strokeWidth={3}
                  gradientColors={[skill.color, skill.color + 'aa']}
                  gradientId={`skill-${skill.id}`}
                  bgColor="#f1f5f9"
                >
                  <span className="text-lg">{skill.tier.icon}</span>
                </ProgressRing>
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs">{skill.icon}</span>
                  <h4 className="text-xs text-gray-800 truncate">{skill.name}</h4>
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <span
                    className="text-[10px] px-1.5 py-0.5 rounded-full"
                    style={{ background: `${skill.tier.color}15`, color: skill.tier.color }}
                  >
                    {skill.tier.name}
                  </span>
                  <span className="text-[10px] text-gray-400">
                    {skill.progress.completed}/{skill.progress.total} bài
                  </span>
                </div>
                <div className="mt-1.5 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${skill.progress.percent}%` }}
                    transition={{ duration: 0.6, delay: i * 0.08 }}
                    className={`h-full rounded-full bg-gradient-to-r ${skill.gradient}`}
                  />
                </div>
              </div>

              {/* Percent */}
              <div className="text-right flex-shrink-0">
                <span className="text-sm" style={{ color: skill.tier.color }}>{skill.progress.percent}%</span>
                <p className="text-[9px] text-gray-400">{skill.tier.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ═══ ACHIEVEMENTS GRID ═══ */}
      <div className="px-5 mt-6">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-amber-400 to-yellow-500 flex items-center justify-center">
              <Trophy size={12} className="text-white" />
            </div>
            <h2 className="text-gray-800 text-base">Huy hiệu</h2>
          </div>
          <span className="text-xs text-sky-500 bg-sky-50 px-2.5 py-0.5 rounded-full">
            {unlockedCount}/{achievements.length}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {achievements.map((achievement, i) => (
            <motion.div
              key={achievement.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              className={`bg-white rounded-2xl p-4 card-elevated relative overflow-hidden ${
                !achievement.unlocked ? 'opacity-60' : ''
              }`}
            >
              {achievement.unlocked && (
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-amber-400 to-orange-400" />
              )}
              <div className="flex items-start gap-3">
                <div className={`text-3xl ${!achievement.unlocked ? 'grayscale' : ''}`}>
                  {achievement.icon}
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="text-xs text-gray-800">{achievement.name}</h4>
                  <p className="text-[9px] text-gray-400 mt-0.5 line-clamp-2">{achievement.description}</p>
                </div>
              </div>
              {achievement.unlocked ? (
                <div className="flex items-center gap-1 mt-2.5">
                  <Star size={10} className="text-amber-400 fill-amber-400" />
                  <span className="text-[9px] text-amber-600">Đã mở khóa!</span>
                </div>
              ) : (
                <div className="mt-2.5">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[9px] text-gray-400">Tiến độ</span>
                    <span className="text-[9px] text-gray-500">
                      {achievement.progress}/{achievement.total}
                    </span>
                  </div>
                  <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#0077c2] to-[#0091d9]"
                      style={{ width: `${Math.min((achievement.progress / achievement.total) * 100, 100)}%` }}
                    />
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      <div className="h-4" />
    </div>
  );
}