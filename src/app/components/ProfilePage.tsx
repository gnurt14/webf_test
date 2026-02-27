import React from 'react';
import {
  Settings,
  Flame,
  Zap,
  BookOpen,
  Clock,
  Calendar,
  ChevronRight,
  Target,
  Bell,
  Moon,
  HelpCircle,
  LogOut,
  Star,
  Check,
  Crown,
  Shield,
  Award,
} from 'lucide-react';
import { motion } from 'motion/react';
import { ProgressRing } from './ProgressRing';
import { useApp } from '../context/AppContext';
import { useNavigate } from 'react-router';
import { categories, xpProgressPercent, xpToNextLevel, getMysticTitle, getSpiritElement, getMoonPhase } from '../data';

export function ProfilePage() {
  const { userStats, getCategoryProgress, getUnlockedAchievements, completedLessons } = useApp();
  const navigate = useNavigate();

  const xpProgress = xpProgressPercent(userStats.totalXp);
  const joinedDays = Math.floor(
    (new Date().getTime() - new Date(userStats.joinDate).getTime()) / (1000 * 60 * 60 * 24)
  );
  const achievements = getUnlockedAchievements();

  const mysticTitle = getMysticTitle(userStats.level);
  const spiritElement = getSpiritElement(completedLessons);
  const moon = getMoonPhase();

  const settingsItems = [
    { icon: Bell, label: 'Nhắc nhở học tập', sublabel: 'Hàng ngày lúc 8:00', color: 'text-[#0066b3]', bg: 'bg-sky-50' },
    { icon: Target, label: 'Mục tiêu hàng ngày', sublabel: '3 bài/ngày', color: 'text-amber-500', bg: 'bg-amber-50' },
    { icon: Moon, label: 'Chế độ tối', sublabel: 'Tắt', color: 'text-sky-600', bg: 'bg-sky-50' },
    { icon: HelpCircle, label: 'Trung tâm hỗ trợ', sublabel: '', color: 'text-gray-500', bg: 'bg-gray-50' },
  ];

  const streakCalendar = React.useMemo(() => {
    const days: { date: string; dayNum: number; active: boolean; isToday: boolean }[] = [];
    const today = new Date();
    for (let i = 27; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      days.push({
        date: dateStr,
        dayNum: d.getDate(),
        active: userStats.streakDates.includes(dateStr),
        isToday: i === 0,
      });
    }
    return days;
  }, [userStats.streakDates]);

  return (
    <div className="pb-24 max-w-lg mx-auto">
      {/* ═══ HEADER — Mesh gradient with premium feel ═══ */}
      <div className="mesh-gradient-hero px-5 pt-12 pb-12 rounded-b-[36px] relative overflow-hidden noise-overlay">
        {/* Decorative elements */}
        <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-white/[0.04] animate-morph-blob" />
        <div className="absolute top-24 -right-4 w-28 h-28 rounded-full bg-white/[0.03]" style={{ animationDelay: '-2s' }} />
        <div className="absolute bottom-4 -left-10 w-36 h-36 rounded-full bg-white/[0.03] animate-morph-blob" style={{ animationDelay: '-4s' }} />
        {/* Dot pattern */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.04]" viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice">
          <defs>
            <pattern id="profile-dots" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="0.8" fill="white" />
            </pattern>
          </defs>
          <rect width="200" height="200" fill="url(#profile-dots)" />
        </svg>

        <div className="relative flex items-center justify-between mb-6">
          <h1 className="text-white text-lg">Hồ sơ</h1>
          <button className="w-10 h-10 rounded-full bg-white/[0.12] flex items-center justify-center backdrop-blur-md border border-white/15 active:scale-95 transition-transform">
            <Settings size={18} className="text-white" />
          </button>
        </div>

        <div className="relative flex items-center gap-4">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 200 }}>
            <ProgressRing progress={xpProgress} size={88} strokeWidth={4} gradientColors={['#fbbf24', '#f59e0b']} gradientId="profile-ring" bgColor="rgba(255,255,255,0.15)">
              <div className="w-18 h-18 rounded-full bg-white/20 flex items-center justify-center text-3xl backdrop-blur-sm border border-white/15" style={{ width: 68, height: 68 }}>
                {userStats.avatar}
              </div>
            </ProgressRing>
          </motion.div>
          <div>
            <h2 className="text-white text-lg">{userStats.name}</h2>
            <div className="flex items-center gap-1.5 mt-0.5">
              <Crown size={12} className="text-amber-300" />
              <p className="text-sky-200 text-xs">Level {userStats.level}</p>
            </div>
            <div className="flex items-center gap-1 mt-1.5">
              <span className="text-[9px] px-2 py-0.5 rounded-full border border-white/15 bg-white/[0.08] backdrop-blur-sm"
                style={{ color: mysticTitle.auraColor }}>
                {mysticTitle.symbol} {mysticTitle.title} • {spiritElement.hanzi}{spiritElement.name}
              </span>
            </div>
            <div className="flex items-center gap-1.5 mt-1.5">
              <Zap size={12} className="text-amber-300" />
              <span className="text-white text-xs">{userStats.totalXp} XP</span>
              <span className="text-white/40 text-[10px] ml-1">
                ({xpToNextLevel(userStats.totalXp)} → Lv.{userStats.level + 1})
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ═══ STATS CARDS — floating premium ═══ */}
      <div className="px-5 -mt-7">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card-premium rounded-2xl p-5 grid grid-cols-4 gap-3"
        >
          {[
            { icon: Flame, value: userStats.currentStreak, label: 'Streak', color: 'text-amber-500', bg: 'bg-gradient-to-br from-amber-50 to-orange-50' },
            { icon: BookOpen, value: userStats.lessonsCompleted, label: 'Bài học', color: 'text-[#0066b3]', bg: 'bg-gradient-to-br from-sky-50 to-blue-50' },
            { icon: Clock, value: `${userStats.totalMinutes}m`, label: 'Thời gian', color: 'text-emerald-500', bg: 'bg-gradient-to-br from-emerald-50 to-teal-50' },
            { icon: Calendar, value: joinedDays, label: 'Ngày', color: 'text-indigo-500', bg: 'bg-gradient-to-br from-indigo-50 to-violet-50' },
          ].map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div key={stat.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }} className="text-center">
                <div className={`w-11 h-11 rounded-xl ${stat.bg} flex items-center justify-center mx-auto mb-1.5`}>
                  <Icon size={18} className={stat.color} />
                </div>
                <p className="text-sm text-gray-800">{stat.value}</p>
                <p className="text-[10px] text-gray-400">{stat.label}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* ══════ MYSTIC CULTIVATION CARD — premium dark ══════ */}
      <div className="px-5 mt-5">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="mesh-gradient-mystic rounded-3xl p-5 relative overflow-hidden noise-overlay"
        >
          {/* Mystic background pattern */}
          <div className="absolute inset-0 opacity-[0.06]">
            <svg width="100%" height="100%" viewBox="0 0 200 120">
              <circle cx="100" cy="60" r="50" fill="none" stroke="white" strokeWidth="0.3" />
              <circle cx="100" cy="60" r="35" fill="none" stroke="white" strokeWidth="0.3" />
              <circle cx="100" cy="60" r="20" fill="none" stroke="white" strokeWidth="0.3" />
              <line x1="50" y1="60" x2="150" y2="60" stroke="white" strokeWidth="0.2" />
              <line x1="100" y1="10" x2="100" y2="110" stroke="white" strokeWidth="0.2" />
            </svg>
          </div>

          {/* Floating particles */}
          {[0, 1, 2, 3, 4].map(i => (
            <div
              key={i}
              className="absolute w-1 h-1 rounded-full animate-float"
              style={{
                left: `${15 + i * 18}%`,
                top: `${20 + (i * 13) % 60}%`,
                background: mysticTitle.auraColor,
                animationDelay: `${i * 0.5}s`,
                animationDuration: `${3 + i * 0.5}s`,
              }}
            />
          ))}

          <div className="relative">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="text-lg" style={{ color: mysticTitle.auraColor }}>{mysticTitle.symbol}</span>
                <div>
                  <h3 className="text-white text-sm">Tu Luyện Chi Lộ</h3>
                  <p className="text-purple-400 text-[9px]">{mysticTitle.realm}</p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 bg-white/10 rounded-full px-2.5 py-1 border border-white/10 backdrop-blur-sm">
                <span className="text-[10px]">{moon.emoji}</span>
                <span className="text-[10px] text-purple-300">{moon.name}</span>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="flex-1 bg-white/[0.06] rounded-xl p-3 border border-white/10 backdrop-blur-sm">
                <p className="text-purple-400 text-[9px]">Cảnh giới</p>
                <p className="text-lg mt-0.5" style={{ color: mysticTitle.auraColor }}>{mysticTitle.title}</p>
                <p className="text-purple-400/70 text-[9px] mt-1">{mysticTitle.description}</p>
              </div>
              <div className="w-[110px] bg-white/[0.06] rounded-xl p-3 border border-white/10 text-center backdrop-blur-sm">
                <p className="text-purple-400 text-[9px]">Linh Căn</p>
                <p className="text-2xl mt-1" style={{ color: spiritElement.color }}>{spiritElement.hanzi}</p>
                <p className="text-xs mt-0.5" style={{ color: spiritElement.color }}>{spiritElement.name}</p>
                <p className="text-purple-500/60 text-[8px] mt-1">{spiritElement.trait}</p>
              </div>
            </div>

            <div className="mt-2.5 bg-white/[0.06] rounded-xl px-3 py-2 border border-white/10 flex items-center gap-2 backdrop-blur-sm">
              <span className="text-sm">{moon.emoji}</span>
              <p className="text-[10px] text-purple-300/80 flex-1">{moon.energy}</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* ═══ STREAK CALENDAR ═══ */}
      <div className="px-5 mt-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-gray-800 text-base flex items-center gap-2">
            <div className="w-1 h-5 bg-gradient-to-b from-amber-400 to-orange-400 rounded-full" />
            Lịch Streak
          </h2>
          <div className="flex items-center gap-1.5 bg-amber-50 px-2.5 py-1 rounded-full">
            <Flame size={13} className="text-amber-500" />
            <span className="text-xs text-amber-600">{userStats.currentStreak} ngày</span>
          </div>
        </div>
        <div className="card-premium rounded-2xl p-4">
          <div className="grid grid-cols-7 gap-1.5">
            {['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map(d => (
              <div key={d} className="text-[9px] text-gray-400 text-center pb-1">{d}</div>
            ))}
            {(() => {
              const firstDate = new Date(streakCalendar[0].date);
              const dayOfWeek = firstDate.getDay();
              const offset = dayOfWeek === 0 ? 6 : dayOfWeek - 1;
              return Array.from({ length: offset }).map((_, i) => (
                <div key={`off-${i}`} />
              ));
            })()}
            {streakCalendar.map(day => (
              <motion.div
                key={day.date}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: Math.random() * 0.2 }}
                className={`aspect-square rounded-xl flex items-center justify-center text-[10px] transition-all ${
                  day.isToday
                    ? day.active
                      ? 'bg-gradient-to-br from-[#0066b3] to-[#0091d9] text-white ring-2 ring-sky-200 shadow-md shadow-sky-200/30'
                      : 'bg-sky-50 text-gray-800 ring-2 ring-sky-200'
                    : day.active
                    ? 'bg-gradient-to-br from-[#0077c2] to-[#0091d9] text-white shadow-sm'
                    : 'bg-gray-50 text-gray-300'
                }`}
              >
                {day.active ? <Check size={10} /> : day.dayNum}
              </motion.div>
            ))}
          </div>
          <div className="flex items-center gap-4 mt-3 pt-3 border-t border-gray-100/50 justify-center">
            <div className="flex items-center gap-1.5">
              <div className="w-3.5 h-3.5 rounded-md bg-gradient-to-br from-[#0077c2] to-[#0091d9] shadow-sm" />
              <span className="text-[10px] text-gray-400">Đã học</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-3.5 h-3.5 rounded-md bg-gray-50 border border-gray-200" />
              <span className="text-[10px] text-gray-400">Chưa học</span>
            </div>
          </div>
        </div>
      </div>

      {/* ═══ SKILL PROGRESS ═══ */}
      <div className="px-5 mt-6">
        <h2 className="text-gray-800 text-base mb-3 flex items-center gap-2">
          <div className="w-1 h-5 bg-gradient-to-b from-[#0066b3] to-[#38bdf8] rounded-full" />
          Kỹ năng của bạn
        </h2>
        <div className="space-y-2.5">
          {categories
            .map(cat => ({ ...cat, progress: getCategoryProgress(cat.id) }))
            .filter(c => c.progress.completed > 0)
            .sort((a, b) => b.progress.percent - a.progress.percent)
            .map((category, i) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="bg-white rounded-2xl p-3.5 card-premium flex items-center gap-3"
              >
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${category.gradient} flex items-center justify-center shadow-sm`}>
                  <span className="text-base">{category.icon}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs text-gray-800 truncate">{category.name}</h4>
                    <span className="text-[10px] text-gray-400 flex-shrink-0 ml-2">
                      {category.progress.completed}/{category.progress.total}
                    </span>
                  </div>
                  <div className="w-full h-2 bg-sky-50 rounded-full mt-1.5 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${category.progress.percent}%` }}
                      transition={{ duration: 0.6, delay: i * 0.1 }}
                      className={`h-full rounded-full bg-gradient-to-r ${category.gradient} relative overflow-hidden`}
                    >
                      <div className="absolute inset-0 w-[40%] bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer-pass" style={{ animationDuration: '3s' }} />
                    </motion.div>
                  </div>
                </div>
                <span className="text-xs text-[#0066b3] flex-shrink-0">{category.progress.percent}%</span>
              </motion.div>
            ))}
          {categories.filter(c => getCategoryProgress(c.id).completed > 0).length === 0 && (
            <div className="card-premium rounded-2xl p-8 text-center">
              <span className="text-3xl">📚</span>
              <p className="text-gray-400 text-sm mt-2">Chưa có kỹ năng nào. Bắt đầu học thôi!</p>
            </div>
          )}
        </div>
      </div>

      {/* ═══ ACHIEVEMENTS ═══ */}
      <div className="px-5 mt-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-gray-800 text-base flex items-center gap-2">
            <div className="w-1 h-5 bg-gradient-to-b from-amber-400 to-yellow-400 rounded-full" />
            Thành tựu
          </h2>
          <button onClick={() => navigate('/achievements')} className="text-[#0066b3] text-xs flex items-center gap-0.5 hover:gap-1.5 transition-all">
            Xem tất cả <ChevronRight size={14} />
          </button>
        </div>
        <div className="grid grid-cols-4 gap-2.5">
          {achievements.map((achievement, i) => (
            <motion.div
              key={achievement.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.03 }}
              className={`bg-white rounded-2xl p-3 card-premium text-center ${!achievement.unlocked ? 'opacity-40' : ''}`}
            >
              <div className={`text-2xl mb-1 ${!achievement.unlocked ? 'grayscale' : ''}`}>{achievement.icon}</div>
              <p className="text-[10px] text-gray-700 truncate">{achievement.name}</p>
              {!achievement.unlocked && (
                <div className="w-full h-1 bg-sky-50 rounded-full mt-1.5 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#0077c2] to-[#0091d9]"
                    style={{ width: `${Math.min((achievement.progress / achievement.total) * 100, 100)}%` }}
                  />
                </div>
              )}
              {achievement.unlocked && (
                <div className="flex items-center justify-center mt-1">
                  <Star size={10} className="text-amber-400 fill-amber-400" />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* ═══ SETTINGS ═══ */}
      <div className="px-5 mt-6">
        <h2 className="text-gray-800 text-base mb-3 flex items-center gap-2">
          <div className="w-1 h-5 bg-gradient-to-b from-gray-300 to-gray-400 rounded-full" />
          Cài đặt
        </h2>
        <div className="card-premium rounded-2xl overflow-hidden divide-y divide-gray-50">
          {settingsItems.map(item => {
            const Icon = item.icon;
            return (
              <button key={item.label} className="w-full flex items-center gap-3 p-4 text-left active:bg-sky-50/50 transition-colors">
                <div className={`w-10 h-10 rounded-xl ${item.bg} flex items-center justify-center`}>
                  <Icon size={16} className={item.color} />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-700">{item.label}</p>
                  {item.sublabel && <p className="text-[10px] text-gray-400">{item.sublabel}</p>}
                </div>
                <ChevronRight size={16} className="text-gray-300" />
              </button>
            );
          })}
        </div>
      </div>

      <div className="px-5 mt-4">
        <button className="w-full flex items-center justify-center gap-2 py-3.5 text-red-400 text-sm rounded-2xl border border-red-100 bg-red-50/50 active:bg-red-100 transition-colors">
          <LogOut size={16} />
          Đăng xuất
        </button>
      </div>

      <div className="h-4" />
    </div>
  );
}