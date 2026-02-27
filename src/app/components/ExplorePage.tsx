import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { Search, TrendingUp, Clock, ChevronRight, BookOpen, Sparkles, Zap, Star, ArrowRight, Mic2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { categories, allLessons } from '../data';
import { useApp } from '../context/AppContext';

const tags = ['Tất cả', 'Đang học', 'Chưa bắt đầu', 'Hoàn thành', 'Ngắn nhất'];

export function ExplorePage() {
  const navigate = useNavigate();
  const { getCategoryProgress, isLessonCompleted } = useApp();
  const [activeTag, setActiveTag] = useState('Tất cả');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);

  const filteredCategories = categories.filter(c => {
    const matchSearch = c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.description.toLowerCase().includes(searchQuery.toLowerCase());
    if (!matchSearch) return false;
    const progress = getCategoryProgress(c.id);
    switch (activeTag) {
      case 'Đang học': return progress.completed > 0 && progress.completed < progress.total;
      case 'Chưa bắt đầu': return progress.completed === 0;
      case 'Hoàn thành': return progress.completed === progress.total;
      case 'Ngắn nhất': return true;
      default: return true;
    }
  });

  const sortedCategories = activeTag === 'Ngắn nhất'
    ? [...filteredCategories].sort((a, b) => {
        const aMin = allLessons.filter(l => l.categoryId === a.id).reduce((s, l) => s + l.duration, 0);
        const bMin = allLessons.filter(l => l.categoryId === b.id).reduce((s, l) => s + l.duration, 0);
        return aMin - bMin;
      })
    : filteredCategories;

  const quickLessons = allLessons
    .filter(l => !isLessonCompleted(l.id) && l.duration <= 5)
    .slice(0, 4);

  // Stats
  const totalLessons = allLessons.length;
  const completedCount = allLessons.filter(l => isLessonCompleted(l.id)).length;
  const totalMinutes = allLessons.reduce((s, l) => s + l.duration, 0);

  return (
    <div className="pb-24 max-w-lg mx-auto">
      {/* ═══ HEADER with gradient accent ═══ */}
      <div className="relative overflow-hidden">
        <div className="px-5 pt-12 pb-5 relative">
          {/* Background accent */}
          <div className="absolute top-0 left-0 right-0 h-48 bg-gradient-to-b from-sky-50 via-sky-50/50 to-transparent -z-10" />
          <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-[#0066b3]/[0.04] to-transparent rounded-bl-full -z-10" />

          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3"
          >
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#0066b3] to-[#0091d9] flex items-center justify-center shadow-lg shadow-sky-200/40">
              <Sparkles size={20} className="text-white" />
            </div>
            <div>
              <h1 className="text-xl text-gray-800">Khám phá kỹ năng</h1>
              <p className="text-sm text-gray-400 mt-0.5">Chọn kỹ năng bạn muốn nâng cấp</p>
            </div>
          </motion.div>

          {/* Stats strip */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="flex gap-3 mt-4"
          >
            {[
              { icon: <BookOpen size={12} className="text-[#0066b3]" />, label: `${totalLessons} bài học`, bg: 'bg-sky-50' },
              { icon: <Star size={12} className="text-amber-500" />, label: `${completedCount} hoàn thành`, bg: 'bg-amber-50' },
              { icon: <Clock size={12} className="text-emerald-500" />, label: `${totalMinutes}p tổng`, bg: 'bg-emerald-50' },
            ].map((stat, i) => (
              <div key={i} className={`flex items-center gap-1.5 ${stat.bg} rounded-full px-3 py-1.5`}>
                {stat.icon}
                <span className="text-[10px] text-gray-600">{stat.label}</span>
              </div>
            ))}
          </motion.div>

          {/* ═══ SEARCH — premium design ═══ */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="mt-4 relative"
          >
            <Search size={18} className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors duration-200 ${searchFocused ? 'text-[#0066b3]' : 'text-sky-300'}`} />
            <input
              type="text"
              placeholder="Tìm kiếm kỹ năng..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
              className="w-full pl-11 pr-4 py-3.5 bg-white rounded-2xl text-sm text-gray-700 placeholder-gray-300 focus:outline-none transition-all card-premium"
              style={{
                boxShadow: searchFocused
                  ? '0 4px 20px rgba(0,102,179,0.12), 0 0 0 2px rgba(0,102,179,0.15)'
                  : '0 1px 3px rgba(0,102,179,0.04), 0 4px 12px rgba(0,102,179,0.06)',
              }}
            />
          </motion.div>

          {/* ═══ FILTER TAGS ═══ */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex gap-2 mt-4 overflow-x-auto pb-1 -mx-5 px-5 scrollbar-hide"
          >
            {tags.map(tag => (
              <button
                key={tag}
                onClick={() => setActiveTag(tag)}
                className={`flex-shrink-0 px-4 py-2 rounded-full text-xs transition-all duration-300 ${
                  activeTag === tag
                    ? 'bg-gradient-to-r from-[#0066b3] to-[#0091d9] text-white shadow-lg shadow-sky-200/40'
                    : 'bg-white text-gray-500 card-premium hover:text-gray-700'
                }`}
              >
                {tag}
              </button>
            ))}
          </motion.div>
        </div>
      </div>

      {/* ═══ FEATURED CATEGORY — hero card ═══ */}
      <div className="px-5 mt-1">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="relative h-52 rounded-3xl overflow-hidden cursor-pointer active:scale-[0.98] transition-transform"
          onClick={() => navigate(`/category/productivity`)}
          style={{ boxShadow: '0 8px 30px rgba(0,102,179,0.15)' }}
        >
          <img src={categories[0].image} alt="Featured" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-sky-950/90 via-sky-900/40 to-transparent" />
          {/* Decorative overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#0066b3]/20 to-transparent" />
          <div className="absolute top-4 right-4 w-20 h-20 rounded-full border border-white/10" />
          <div className="absolute top-8 right-8 w-12 h-12 rounded-full border border-white/5" />

          <div className="absolute bottom-0 left-0 right-0 p-5">
            <div className="flex items-center gap-2 mb-2.5">
              <span className="text-[10px] bg-gradient-to-r from-[#0066b3] to-[#0091d9] text-white px-3 py-1 rounded-full flex items-center gap-1 shadow-md">
                <TrendingUp size={10} /> Xu hướng
              </span>
              <span className="text-[10px] bg-white/20 text-white px-3 py-1 rounded-full backdrop-blur-md border border-white/15">
                Hot 🔥
              </span>
            </div>
            <h3 className="text-white text-lg">Quản lý thời gian hiệu quả</h3>
            <p className="text-white/70 text-xs mt-1">6 bài học • ~35 phút tổng</p>
            <div className="flex items-center gap-1.5 mt-2 text-white/50">
              <ArrowRight size={12} />
              <span className="text-[10px]">Bắt đầu ngay</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* ═══ PODCAST BANNER ═══ */}
      <div className="px-5 mt-4">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          onClick={() => navigate('/podcast')}
          className="relative rounded-2xl overflow-hidden cursor-pointer active:scale-[0.98] transition-transform"
          style={{ background: 'linear-gradient(135deg, #004e8c 0%, #0066b3 50%, #0080d4 100%)', boxShadow: '0 6px 24px rgba(0,102,179,0.25)' }}
        >
          <div className="absolute top-2 right-3 w-16 h-16 rounded-full border border-white/10" />
          <div className="absolute bottom-1 right-8 w-8 h-8 rounded-full border border-white/5" />
          <div className="p-4 flex items-center gap-3.5 relative z-10">
            <div className="w-11 h-11 rounded-xl bg-white/15 backdrop-blur-sm flex items-center justify-center flex-shrink-0">
              <Mic2 size={20} className="text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-white text-[13px]">Podcast thông minh</h3>
              <p className="text-white/55 text-[10px] mt-0.5">Học qua podcast · AI tóm tắt · Quiz</p>
            </div>
            <ArrowRight size={16} className="text-white/50 flex-shrink-0" />
          </div>
        </motion.div>
      </div>

      {/* ═══ ALL CATEGORIES GRID — premium cards ═══ */}
      <div className="px-5 mt-6">
        <h2 className="text-gray-800 text-base mb-3 flex items-center gap-2">
          <div className="w-1 h-5 bg-gradient-to-b from-[#0066b3] to-[#38bdf8] rounded-full" />
          Tất cả kỹ năng
        </h2>
        <div className="grid grid-cols-2 gap-3">
          {sortedCategories.map((category, i) => {
            const progress = getCategoryProgress(category.id);
            const lessonsCount = allLessons.filter(l => l.categoryId === category.id).length;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                onClick={() => navigate(`/category/${category.id}`)}
                className="bg-white rounded-2xl overflow-hidden card-premium cursor-pointer active:scale-[0.97] transition-all duration-200 group"
              >
                <div className="h-28 relative overflow-hidden">
                  <img src={category.image} alt={category.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className={`absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent`} />
                  <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-30`} />
                  {/* Lesson count badge */}
                  <div className="absolute top-2.5 right-2.5 glass-premium rounded-full px-2.5 py-0.5">
                    <span className="text-[10px] text-gray-700">{lessonsCount} bài</span>
                  </div>
                  {/* Category icon */}
                  <div className="absolute bottom-2.5 left-2.5 w-9 h-9 rounded-xl bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-sm">
                    <span className="text-lg">{category.icon}</span>
                  </div>
                  {/* Progress indicator on image */}
                  {progress.percent > 0 && (
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-black/20">
                      <div className={`h-full bg-gradient-to-r ${category.gradient}`} style={{ width: `${progress.percent}%` }} />
                    </div>
                  )}
                </div>
                <div className="p-3">
                  <h4 className="text-xs text-gray-800">{category.name}</h4>
                  <p className="text-[10px] text-gray-400 mt-0.5 line-clamp-1">{category.description}</p>
                  <div className="mt-2.5 flex items-center justify-between">
                    <div className="flex-1 mr-2">
                      <div className="w-full h-1.5 bg-sky-50 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full bg-gradient-to-r ${category.gradient}`}
                          style={{ width: `${progress.percent}%` }}
                        />
                      </div>
                    </div>
                    <span className="text-[10px] text-gray-400 flex-shrink-0">
                      {progress.percent > 0 ? `${progress.percent}%` : `${progress.completed}/${progress.total}`}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {sortedCategories.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12 card-premium rounded-2xl"
          >
            <span className="text-4xl">🔍</span>
            <p className="text-gray-400 text-sm mt-3">Không tìm thấy kỹ năng phù hợp</p>
            <button onClick={() => { setSearchQuery(''); setActiveTag('Tất cả'); }} className="text-[#0066b3] text-xs mt-2">
              Xóa bộ lọc
            </button>
          </motion.div>
        )}
      </div>

      {/* ═══ QUICK LESSONS — premium ═══ */}
      {quickLessons.length > 0 && (
        <div className="px-5 mt-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-gray-800 text-base flex items-center gap-2">
              <div className="w-1 h-5 bg-gradient-to-b from-amber-400 to-orange-400 rounded-full" />
              Bài học nhanh
            </h2>
            <span className="text-[10px] text-sky-500 bg-sky-50 px-2.5 py-0.5 rounded-full flex items-center gap-1">
              <Clock size={10} /> Dưới 5 phút
            </span>
          </div>
          <div className="space-y-2">
            {quickLessons.map((lesson, i) => {
              const category = categories.find(c => c.id === lesson.categoryId);
              return (
                <motion.div
                  key={lesson.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  onClick={() => navigate(`/lesson/${lesson.id}`)}
                  className="bg-white rounded-2xl p-3.5 flex items-center gap-3 card-premium cursor-pointer active:scale-[0.98] transition-all duration-200"
                >
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center bg-gradient-to-br ${category?.gradient} shadow-sm relative overflow-hidden`}>
                    <span className="text-base relative">{category?.icon}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs text-gray-800 truncate">{lesson.title}</h4>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-[10px] text-gray-400">{lesson.duration} phút</span>
                      <span className="text-[10px] text-amber-500 flex items-center gap-0.5">
                        <Zap size={9} /> +{lesson.xp} XP
                      </span>
                    </div>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-sky-50 flex items-center justify-center flex-shrink-0">
                    <ChevronRight size={14} className="text-[#0066b3]" />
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