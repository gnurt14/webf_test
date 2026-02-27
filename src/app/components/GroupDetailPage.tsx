import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import {
  ArrowLeft, Users, Zap, Flame, Clock, Settings, UserPlus, Copy, Check,
  Sparkles, Trophy, Crown, Medal, MessageCircle, LogOut, Share2, X,
  BookOpen, Target, ChevronRight, Heart,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';
import { useApp } from '../context/AppContext';
import { formatTimeAgo, type GroupMember } from '../data';
import { ProgressRing } from './ProgressRing';

export function GroupDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { groups, userStats, sendNudge, sendCheer, leaveGroup, nudgedMembers } = useApp();
  const [showInvite, setShowInvite] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showCompare, setShowCompare] = useState<GroupMember | null>(null);

  const group = groups.find(g => g.id === id);
  if (!group) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <p className="text-gray-500">Không tìm thấy nhóm</p>
          <button onClick={() => navigate('/groups')} className="text-[#0066b3] mt-2 text-sm">Quay lại</button>
        </div>
      </div>
    );
  }

  const isMember = group.members.some(m => m.id === 'me');
  const me = group.members.find(m => m.id === 'me');
  const rankedMembers = [...group.members].sort((a, b) => b.xpThisWeek - a.xpThisWeek);
  const totalXp = group.members.reduce((s, m) => s + m.xpThisWeek, 0);
  const activeCount = group.members.filter(m => m.activeToday).length;
  const challengePercent = Math.min(100, (group.challenge.currentLessons / group.challenge.targetLessons) * 100);

  const handleCopy = (text: string) => {
    try {
      const ta = document.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select(); document.execCommand('copy');
      document.body.removeChild(ta);
    } catch {}
    setCopied(true);
    toast.success('Đã sao chép!');
    setTimeout(() => setCopied(false), 2000);
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'lesson': return <BookOpen size={10} className="text-[#0066b3]" />;
      case 'achievement': return <Trophy size={10} className="text-amber-500" />;
      case 'streak': return <Flame size={10} className="text-orange-500" />;
      case 'joined': return <UserPlus size={10} className="text-emerald-500" />;
      case 'challenge': return <Target size={10} className="text-sky-600" />;
      default: return <Sparkles size={10} className="text-gray-400" />;
    }
  };

  const getRankBadge = (rank: number) => {
    if (rank === 1) return <Crown size={14} className="text-amber-500 fill-amber-500" />;
    if (rank === 2) return <Medal size={14} className="text-gray-400" />;
    if (rank === 3) return <Medal size={14} className="text-amber-700" />;
    return <span className="text-[10px] text-gray-400 w-[14px] text-center">{rank}</span>;
  };

  return (
    <div className="h-full flex flex-col max-w-lg mx-auto bg-[#f5f9fd]">
      {/* Hero Header */}
      <div className="relative px-5 pt-12 pb-6 bg-gradient-to-br from-[#004e8c] via-[#0066b3] to-[#0080d4] rounded-b-[28px] overflow-hidden flex-shrink-0">
        <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-white/5" />
        <div className="absolute top-20 -right-4 w-24 h-24 rounded-full bg-white/5" />
        <div className="absolute bottom-4 -left-8 w-32 h-32 rounded-full bg-white/5" />

        <div className="relative flex items-center justify-between mb-5">
          <button onClick={() => navigate(-1)} className="w-9 h-9 rounded-xl bg-white/15 backdrop-blur-sm flex items-center justify-center border border-white/10">
            <ArrowLeft size={18} className="text-white" />
          </button>
          <div className="flex items-center gap-2">
            <button onClick={() => setShowInvite(true)} className="w-9 h-9 rounded-xl bg-white/15 backdrop-blur-sm flex items-center justify-center border border-white/10">
              <Share2 size={16} className="text-white" />
            </button>
          </div>
        </div>

        <div className="relative flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-white/15 backdrop-blur-sm flex items-center justify-center text-3xl shadow-lg border border-white/10">
            {group.emoji}
          </div>
          <div className="flex-1">
            <h1 className="text-white text-base">{group.name}</h1>
            <p className="text-sky-200 text-xs mt-0.5">{group.description}</p>
          </div>
        </div>

        {/* Stats row */}
        <div className="relative flex items-center gap-5 mt-5">
          <div className="flex items-center gap-1.5 bg-white/10 rounded-full px-2.5 py-1 border border-white/10">
            <Users size={12} className="text-white/70" />
            <span className="text-white text-xs">{group.members.length}</span>
          </div>
          <div className="flex items-center gap-1.5 bg-white/10 rounded-full px-2.5 py-1 border border-white/10">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-white text-xs">{activeCount} online</span>
          </div>
          <div className="flex items-center gap-1.5 bg-white/10 rounded-full px-2.5 py-1 border border-white/10">
            <Zap size={12} className="text-amber-300" />
            <span className="text-white text-xs">{totalXp} XP</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto pb-24">
        {/* Weekly Challenge */}
        <div className="px-5 mt-5">
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl p-4 card-elevated-lg">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-amber-400 to-orange-400 flex items-center justify-center shadow-sm">
                <Target size={16} className="text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-sm text-gray-800">{group.challenge.title}</h3>
                <p className="text-[10px] text-gray-400">{group.challenge.description}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-amber-600">+{group.challenge.rewardXp} XP</p>
                <p className="text-[10px] text-gray-400">thưởng</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <ProgressRing progress={challengePercent} size={56} strokeWidth={4}
                gradientColors={challengePercent >= 100 ? ['#10b981', '#34d399'] : ['#f59e0b', '#f97316']}
                gradientId="challenge-ring">
                <span className="text-xs text-gray-700">{Math.round(challengePercent)}%</span>
              </ProgressRing>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] text-gray-500">Tiến độ nhóm</span>
                  <span className="text-[10px] text-gray-500">{group.challenge.currentLessons}/{group.challenge.targetLessons} bài</span>
                </div>
                <div className="w-full h-2 bg-sky-50 rounded-full overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: `${challengePercent}%` }} transition={{ duration: 0.8 }}
                    className={`h-full rounded-full ${challengePercent >= 100 ? 'bg-gradient-to-r from-emerald-400 to-green-400' : 'bg-gradient-to-r from-amber-400 to-orange-400'}`} />
                </div>
                {challengePercent >= 100 && (
                  <p className="text-[10px] text-emerald-600 mt-1 flex items-center gap-1"><Check size={10} /> Hoàn thành!</p>
                )}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Member Leaderboard */}
        <div className="px-5 mt-5">
          <h2 className="text-sm text-gray-800 mb-3 flex items-center gap-1.5">
            <Trophy size={14} className="text-[#0066b3]" /> Bảng xếp hạng tuần
          </h2>
          <div className="space-y-2">
            {rankedMembers.map((member, i) => {
              const rank = i + 1;
              const isMe = member.id === 'me';
              const isNudged = nudgedMembers.includes(member.id);
              return (
                <motion.div key={member.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}
                  onClick={() => !isMe && setShowCompare(member)}
                  className={`flex items-center gap-3 p-3 rounded-2xl transition-all ${
                    isMe ? 'bg-sky-50 border border-sky-100' : 'bg-white card-elevated'
                  } ${rank <= 3 ? 'shadow-sm' : ''} ${!isMe ? 'cursor-pointer active:scale-[0.98]' : ''}`}>
                  <div className="w-6 flex-shrink-0 flex justify-center">
                    {getRankBadge(rank)}
                  </div>
                  <div className="relative">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg ${isMe ? 'bg-sky-100' : 'bg-gray-50'}`}>
                      {member.avatar}
                    </div>
                    <div className={`absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 border-white ${member.activeToday ? 'bg-emerald-400' : 'bg-gray-300'}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <p className="text-xs text-gray-800 truncate">{member.name}</p>
                      {isMe && <span className="text-[9px] text-[#0066b3] bg-sky-50 px-1.5 py-0.5 rounded-full border border-sky-100">Bạn</span>}
                      {member.role === 'admin' && <span className="text-[9px] text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded-full border border-amber-100">Admin</span>}
                    </div>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-[10px] text-gray-400 flex items-center gap-0.5"><Flame size={9} className="text-orange-400" /> {member.currentStreak}d</span>
                      <span className="text-[10px] text-gray-400 flex items-center gap-0.5"><BookOpen size={9} /> {member.lessonsThisWeek} bài</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <div className="text-right">
                      <p className="text-xs text-[#0066b3]">{member.xpThisWeek}</p>
                      <p className="text-[9px] text-gray-400">XP</p>
                    </div>
                    {!isMe && (
                      member.activeToday ? (
                        <button onClick={e => { e.stopPropagation(); sendCheer(member.name); }}
                          className="w-8 h-8 rounded-xl bg-amber-50 flex items-center justify-center active:scale-90 transition-transform border border-amber-100" title="Cổ vũ">
                          <Heart size={14} className="text-amber-500" />
                        </button>
                      ) : (
                        <button onClick={e => { e.stopPropagation(); if (!isNudged) sendNudge(member.name, member.id); }}
                          disabled={isNudged}
                          className={`w-8 h-8 rounded-xl flex items-center justify-center active:scale-90 transition-transform border ${isNudged ? 'bg-gray-50 border-gray-100' : 'bg-sky-50 border-sky-100'}`} title="Nhắc nhở">
                          {isNudged ? <Check size={14} className="text-gray-400" /> : <MessageCircle size={14} className="text-[#0066b3]" />}
                        </button>
                      )
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Activity Feed */}
        <div className="px-5 mt-5">
          <h2 className="text-sm text-gray-800 mb-3">Hoạt động gần đây</h2>
          <div className="bg-white rounded-2xl card-elevated divide-y divide-gray-50 overflow-hidden">
            {group.activities.map((act, i) => (
              <motion.div key={act.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.03 }}
                className="flex items-center gap-3 p-3.5">
                <div className="w-8 h-8 rounded-xl bg-gray-50 flex items-center justify-center text-sm flex-shrink-0">
                  {act.memberAvatar}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-700">
                    <span className="text-gray-800">{act.memberName}</span> {act.description}
                  </p>
                  <div className="flex items-center gap-1 mt-0.5">
                    {getActivityIcon(act.type)}
                    <span className="text-[10px] text-gray-400">{formatTimeAgo(act.timestamp)}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Leave Group */}
        {isMember && me?.role !== 'admin' && (
          <div className="px-5 mt-5">
            <button onClick={() => { leaveGroup(group.id); navigate('/groups'); }}
              className="w-full flex items-center justify-center gap-2 py-3 text-red-400 text-sm rounded-2xl border border-red-100 bg-red-50/50">
              <LogOut size={14} /> Rời nhóm
            </button>
          </div>
        )}
      </div>

      {/* Floating Invite Button */}
      <div className="absolute bottom-6 left-0 right-0 flex justify-center">
        <motion.button initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5 }}
          onClick={() => setShowInvite(true)}
          className="bg-gradient-to-r from-[#0066b3] to-[#0080d4] text-white px-6 py-3 rounded-2xl shadow-lg shadow-sky-300/40 flex items-center gap-2 text-sm active:scale-95 transition-transform border border-sky-400/20">
          <UserPlus size={16} /> Mời bạn bè
        </motion.button>
      </div>

      {/* ── INVITE SHEET ── */}
      <AnimatePresence>
        {showInvite && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-end justify-center"
            onClick={() => setShowInvite(false)}>
            <motion.div initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="bg-white w-full max-w-lg rounded-t-[28px]" onClick={e => e.stopPropagation()}>
              <div className="p-5">
                <div className="w-10 h-1 rounded-full bg-gray-200 mx-auto mb-4" />

                {/* Invite Card */}
                <div className="relative bg-gradient-to-br from-[#004e8c] via-[#0066b3] to-[#0080d4] rounded-2xl p-5 text-center overflow-hidden">
                  <div className="absolute -top-4 -right-4 w-20 h-20 rounded-full bg-white/5" />
                  <div className="absolute bottom-2 -left-3 w-14 h-14 rounded-full bg-white/5" />

                  <div className="relative">
                    <p className="text-white/50 text-[10px] mb-2">Lời mời tham gia nhóm</p>
                    <div className="w-14 h-14 rounded-2xl bg-white/15 backdrop-blur-sm flex items-center justify-center text-3xl mx-auto mb-3 shadow-lg border border-white/10">
                      {group.emoji}
                    </div>
                    <h3 className="text-white text-base">{group.name}</h3>
                    <p className="text-sky-200 text-xs mt-1">"{group.description}"</p>

                    <div className="flex items-center justify-center gap-4 mt-4">
                      <div className="text-center">
                        <p className="text-white text-sm">{group.members.length}</p>
                        <p className="text-white/50 text-[10px]">thành viên</p>
                      </div>
                      <div className="w-px h-6 bg-white/20" />
                      <div className="text-center">
                        <p className="text-white text-sm">{totalXp}</p>
                        <p className="text-white/50 text-[10px]">XP tuần này</p>
                      </div>
                      <div className="w-px h-6 bg-white/20" />
                      <div className="text-center">
                        <p className="text-white text-sm">{Math.round(group.members.reduce((s, m) => s + m.currentStreak, 0) / group.members.length)}</p>
                        <p className="text-white/50 text-[10px]">TB streak</p>
                      </div>
                    </div>

                    {/* Invite code */}
                    <div className="mt-4 bg-white/10 backdrop-blur-sm rounded-2xl p-3 flex items-center justify-between border border-white/10">
                      <div>
                        <p className="text-white/50 text-[10px]">Mã mời</p>
                        <p className="text-white text-sm tracking-widest">{group.inviteCode}</p>
                      </div>
                      <button onClick={() => handleCopy(group.inviteCode)}
                        className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center active:scale-90 transition-transform border border-white/10">
                        {copied ? <Check size={16} className="text-white" /> : <Copy size={16} className="text-white" />}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Share actions */}
                <div className="mt-4 space-y-2">
                  <button onClick={() => handleCopy(`Tham gia nhóm "${group.name}" trên MicroLearn! Mã mời: ${group.inviteCode} 🚀`)}
                    className="w-full py-3 rounded-2xl text-sm border border-sky-200 text-[#0066b3] flex items-center justify-center gap-2 active:bg-sky-50 transition-colors bg-sky-50/50">
                    <Copy size={14} /> Sao chép lời mời
                  </button>
                  <button onClick={() => setShowInvite(false)}
                    className="w-full py-3 rounded-2xl text-sm text-gray-400">
                    Đóng
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── COMPARE SHEET ── */}
      <AnimatePresence>
        {showCompare && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-end justify-center"
            onClick={() => setShowCompare(null)}>
            <motion.div initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="bg-white w-full max-w-lg rounded-t-[28px]" onClick={e => e.stopPropagation()}>
              <div className="p-5">
                <div className="w-10 h-1 rounded-full bg-gray-200 mx-auto mb-4" />
                <h3 className="text-sm text-gray-800 text-center mb-5">So sánh tuần này</h3>

                {/* VS Header */}
                <div className="flex items-center justify-center gap-6 mb-6">
                  <div className="text-center">
                    <div className="w-14 h-14 rounded-2xl bg-sky-50 flex items-center justify-center text-2xl mx-auto mb-1 border border-sky-100">
                      {userStats.avatar}
                    </div>
                    <p className="text-xs text-gray-800">{userStats.name}</p>
                    <p className="text-[10px] text-[#0066b3]">Bạn</p>
                  </div>
                  <div className="text-lg text-gray-300 bg-gray-50 rounded-full w-10 h-10 flex items-center justify-center">VS</div>
                  <div className="text-center">
                    <div className="w-14 h-14 rounded-2xl bg-gray-50 flex items-center justify-center text-2xl mx-auto mb-1 border border-gray-100">
                      {showCompare.avatar}
                    </div>
                    <p className="text-xs text-gray-800">{showCompare.name}</p>
                    <p className="text-[10px] text-gray-400">{showCompare.role === 'admin' ? 'Admin' : 'Member'}</p>
                  </div>
                </div>

                {/* Stats comparison */}
                {[
                  { label: 'XP tuần này', mine: me?.xpThisWeek || 0, theirs: showCompare.xpThisWeek, winClass: 'text-[#0066b3]' },
                  { label: 'Bài học tuần', mine: me?.lessonsThisWeek || 0, theirs: showCompare.lessonsThisWeek, winClass: 'text-[#0066b3]' },
                  { label: 'Streak', mine: me?.currentStreak || 0, theirs: showCompare.currentStreak, winClass: 'text-amber-500' },
                ].map(stat => {
                  const iWin = stat.mine > stat.theirs;
                  const theyWin = stat.theirs > stat.mine;
                  return (
                    <div key={stat.label} className="flex items-center gap-3 py-3 border-b border-gray-50 last:border-0">
                      <div className="flex-1 text-right">
                        <span className={`text-sm ${iWin ? stat.winClass : 'text-gray-500'}`}>{stat.mine}</span>
                      </div>
                      <div className="w-20 text-center">
                        <p className="text-[10px] text-gray-400">{stat.label}</p>
                      </div>
                      <div className="flex-1 text-left">
                        <span className={`text-sm ${theyWin ? stat.winClass : 'text-gray-500'}`}>{stat.theirs}</span>
                      </div>
                    </div>
                  );
                })}

                <button onClick={() => setShowCompare(null)}
                  className="w-full mt-4 py-3 rounded-2xl text-sm text-gray-400">
                  Đóng
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}