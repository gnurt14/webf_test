import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import {
  Users, Plus, Zap, Flame, ChevronRight, Crown, Medal, Trophy, X,
  Sparkles, Check, UserPlus, Globe, Lock,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context/AppContext';
import { leaderboard } from '../data';

type Tab = 'groups' | 'leaderboard';
type LbTab = 'xp' | 'streak';

const groupEmojis = ['🚀', '⚔️', '🌅', '🔥', '💎', '🎯', '🧠', '🌍', '🧘', '🏆', '⭐', '💻', '🎨', '💬', '📚', '🦁'];

export function GroupsPage() {
  const navigate = useNavigate();
  const { myGroups, discoverGroups, groupInvites, userStats, createGroup, joinGroup, acceptInvite, declineInvite } = useApp();
  const [tab, setTab] = useState<Tab>('groups');
  const [lbTab, setLbTab] = useState<LbTab>('xp');
  const [showCreate, setShowCreate] = useState(false);
  const [newName, setNewName] = useState('');
  const [newEmoji, setNewEmoji] = useState('🚀');
  const [newDesc, setNewDesc] = useState('');
  const [newPublic, setNewPublic] = useState(false);
  const [newGoal, setNewGoal] = useState(10);

  const handleCreate = () => {
    if (!newName.trim()) return;
    createGroup(newName.trim(), newEmoji, newDesc.trim(), newPublic, newGoal);
    setShowCreate(false);
    setNewName(''); setNewDesc(''); setNewEmoji('🚀'); setNewGoal(10);
  };

  // Leaderboard
  const meEntry = { id: 'me', name: userStats.name, avatar: userStats.avatar, xp: userStats.totalXp, streak: userStats.currentStreak, level: userStats.level };
  const allUsers = [...leaderboard, meEntry];
  const sorted = lbTab === 'xp' ? [...allUsers].sort((a, b) => b.xp - a.xp) : [...allUsers].sort((a, b) => b.streak - a.streak);
  const myRank = sorted.findIndex(u => u.id === 'me') + 1;

  return (
    <div className="pb-24 max-w-lg mx-auto">
      {/* Header */}
      <div className="mesh-gradient-hero px-5 pt-12 pb-6 rounded-b-[36px] relative overflow-hidden noise-overlay">
        <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-white/[0.04] animate-morph-blob" />
        <div className="absolute top-20 -right-4 w-24 h-24 rounded-full bg-white/[0.03]" />
        <div className="absolute bottom-4 -left-8 w-32 h-32 rounded-full bg-white/[0.03] animate-morph-blob" style={{ animationDelay: '-3s' }} />

        <div className="relative">
          <h1 className="text-white text-lg">Cộng đồng</h1>
          <p className="text-sky-200 text-xs mt-0.5">Học cùng bạn bè, tiến xa hơn</p>
        </div>

        {/* Tabs */}
        <div className="relative flex mt-4 bg-white/10 rounded-2xl p-1 backdrop-blur-sm border border-white/10">
          <motion.div
            className="absolute top-1 bottom-1 rounded-xl bg-white shadow-sm"
            animate={{ left: tab === 'groups' ? '4px' : '50%', width: 'calc(50% - 8px)' }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          />
          {[
            { key: 'groups' as Tab, label: 'Nhóm học', icon: Users },
            { key: 'leaderboard' as Tab, label: 'Xếp hạng', icon: Trophy },
          ].map(t => (
            <button key={t.key} onClick={() => setTab(t.key)}
              className={`relative z-10 flex-1 flex items-center justify-center gap-1.5 py-2.5 text-xs transition-colors rounded-xl ${tab === t.key ? 'text-[#0066b3]' : 'text-white/80'}`}>
              <t.icon size={14} /> {t.label}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {tab === 'groups' ? (
          <motion.div key="groups" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
            {/* Invites */}
            {groupInvites.length > 0 && (
              <div className="px-5 mt-5">
                <h2 className="text-gray-800 text-sm mb-2 flex items-center gap-1.5">
                  <UserPlus size={14} className="text-[#0066b3]" /> Lời mời
                  <span className="ml-auto text-[10px] bg-[#0066b3] text-white rounded-full w-5 h-5 flex items-center justify-center">{groupInvites.length}</span>
                </h2>
                {groupInvites.map(invite => (
                  <motion.div key={invite.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className="bg-gradient-to-r from-sky-50 to-blue-50 border border-sky-100/50 rounded-2xl p-4 mb-2">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-lg shadow-sm">{invite.groupEmoji}</div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-gray-800">{invite.groupName}</p>
                        <p className="text-[10px] text-gray-400">{invite.inviterAvatar} {invite.inviterName} mời bạn • {invite.memberCount} thành viên</p>
                      </div>
                    </div>
                    <div className="flex gap-2 mt-3">
                      <button onClick={() => declineInvite(invite.id)} className="flex-1 py-2 rounded-xl text-xs border border-gray-200 text-gray-500 bg-white">Từ chối</button>
                      <button onClick={() => acceptInvite(invite.id)} className="flex-1 py-2 rounded-xl text-xs bg-gradient-to-r from-[#0066b3] to-[#0080d4] text-white shadow-sm">Tham gia</button>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {/* My Groups */}
            <div className="px-5 mt-5">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-gray-800 text-sm">Nhóm của tôi</h2>
                <span className="text-[10px] text-sky-500 bg-sky-50 px-2 py-0.5 rounded-full">{myGroups.length} nhóm</span>
              </div>

              {myGroups.length === 0 ? (
                <div className="bg-white rounded-2xl p-8 text-center card-elevated">
                  <span className="text-3xl">👥</span>
                  <p className="text-gray-500 text-sm mt-2">Chưa có nhóm nào</p>
                  <p className="text-gray-400 text-xs mt-1">Tạo nhóm hoặc tham gia nhóm bạn bè!</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {myGroups.map((group, i) => {
                    const activeCount = group.members.filter(m => m.activeToday).length;
                    const totalXp = group.members.reduce((s, m) => s + m.xpThisWeek, 0);
                    return (
                      <motion.div key={group.id} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                        onClick={() => navigate(`/groups/${group.id}`)}
                        className="bg-white rounded-2xl overflow-hidden card-elevated cursor-pointer active:scale-[0.98] transition-all duration-200">
                        <div className={`h-1.5 bg-gradient-to-r ${group.gradient}`} />
                        <div className="p-4">
                          <div className="flex items-center gap-3">
                            <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${group.gradient} flex items-center justify-center text-xl shadow-sm`}>
                              {group.emoji}
                            </div>
                            <div className="flex-1 min-w-0">
                              <h3 className="text-sm text-gray-800 truncate">{group.name}</h3>
                              <p className="text-[10px] text-gray-400 mt-0.5 truncate">{group.description}</p>
                            </div>
                            <div className="w-8 h-8 rounded-full bg-sky-50 flex items-center justify-center flex-shrink-0">
                              <ChevronRight size={14} className="text-sky-400" />
                            </div>
                          </div>
                          <div className="flex items-center gap-4 mt-3 pt-3 border-t border-gray-50">
                            <div className="flex items-center gap-1">
                              <Users size={11} className="text-gray-400" />
                              <span className="text-[10px] text-gray-500">{group.members.length}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                              <span className="text-[10px] text-emerald-600">{activeCount} online</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Zap size={11} className="text-amber-400" />
                              <span className="text-[10px] text-gray-500">{totalXp} XP</span>
                            </div>
                            <div className="ml-auto flex -space-x-2">
                              {group.members.slice(0, 4).map(m => (
                                <div key={m.id} className="w-6 h-6 rounded-full bg-gray-100 border-2 border-white flex items-center justify-center text-xs">
                                  {m.avatar}
                                </div>
                              ))}
                              {group.members.length > 4 && (
                                <div className="w-6 h-6 rounded-full bg-sky-50 border-2 border-white flex items-center justify-center text-[9px] text-[#0066b3]">
                                  +{group.members.length - 4}
                                </div>
                              )}
                            </div>
                          </div>
                          {/* Challenge mini progress */}
                          <div className="mt-3 bg-sky-50/50 rounded-xl p-2.5 border border-sky-100/30">
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-[10px] text-gray-500 flex items-center gap-1"><Sparkles size={9} className="text-amber-500" /> {group.challenge.title}</span>
                              <span className="text-[10px] text-[#0066b3]">{group.challenge.currentLessons}/{group.challenge.targetLessons}</span>
                            </div>
                            <div className="w-full h-1.5 bg-white rounded-full overflow-hidden">
                              <div className={`h-full rounded-full bg-gradient-to-r ${group.gradient}`}
                                style={{ width: `${Math.min(100, (group.challenge.currentLessons / group.challenge.targetLessons) * 100)}%` }} />
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Create Group Button */}
            <div className="px-5 mt-4">
              <button onClick={() => setShowCreate(true)}
                className="w-full py-3.5 rounded-2xl text-sm border-2 border-dashed border-sky-200 text-[#0066b3] flex items-center justify-center gap-2 active:bg-sky-50 transition-colors">
                <Plus size={16} /> Tạo nhóm mới
              </button>
            </div>

            {/* Discover Groups */}
            {discoverGroups.length > 0 && (
              <div className="px-5 mt-6">
                <h2 className="text-gray-800 text-sm mb-3 flex items-center gap-1.5">
                  <Globe size={14} className="text-[#0066b3]" /> Khám phá nhóm
                </h2>
                <div className="space-y-2">
                  {discoverGroups.map((group, i) => (
                    <motion.div key={group.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
                      className="bg-white rounded-2xl p-4 card-elevated flex items-center gap-3">
                      <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${group.gradient} flex items-center justify-center text-lg`}>
                        {group.emoji}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs text-gray-800 truncate">{group.name}</h4>
                        <p className="text-[10px] text-gray-400 mt-0.5">{group.members.length} thành viên • {group.members.reduce((s, m) => s + m.xpThisWeek, 0)} XP/tuần</p>
                      </div>
                      <button onClick={() => joinGroup(group.id)}
                        className="text-[10px] bg-gradient-to-r from-[#0066b3] to-[#0080d4] text-white px-3.5 py-1.5 rounded-full shadow-sm active:scale-95 transition-transform">
                        Tham gia
                      </button>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        ) : (
          /* ── LEADERBOARD TAB ── */
          <motion.div key="leaderboard" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <div className="px-5 mt-5 flex gap-2">
              {[{ key: 'xp' as LbTab, label: 'XP', icon: Zap }, { key: 'streak' as LbTab, label: 'Streak', icon: Flame }].map(t => (
                <button key={t.key} onClick={() => setLbTab(t.key)}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs transition-all ${lbTab === t.key ? 'bg-gradient-to-r from-[#0066b3] to-[#0080d4] text-white shadow-md shadow-sky-200/50' : 'bg-white text-gray-500 border border-gray-100 card-elevated'}`}>
                  <t.icon size={12} /> {t.label}
                </button>
              ))}
            </div>
            {/* My Rank */}
            <div className="px-5 mt-4">
              <div className="bg-gradient-to-r from-sky-50 to-blue-50 border border-sky-100 rounded-2xl p-3.5 flex items-center gap-3">
                <span className="text-sm text-[#0066b3] w-8 text-center">#{myRank}</span>
                <div className="w-9 h-9 rounded-xl bg-sky-100 flex items-center justify-center text-lg">{userStats.avatar}</div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-800">{userStats.name} <span className="text-[10px] text-[#0066b3]">(Bạn)</span></p>
                  <p className="text-[10px] text-gray-400">Level {userStats.level}</p>
                </div>
                <p className="text-sm text-[#0066b3]">{lbTab === 'xp' ? `${userStats.totalXp} XP` : `${userStats.currentStreak}d`}</p>
              </div>
            </div>
            {/* Top 3 */}
            <div className="px-5 mt-4 flex items-end justify-center gap-3 h-40">
              {[1, 0, 2].map(idx => {
                const u = sorted[idx]; if (!u) return null;
                const rank = idx + 1;
                const heights = ['h-28', 'h-24', 'h-20'];
                const sizes = ['text-3xl', 'text-2xl', 'text-2xl'];
                return (
                  <motion.div key={u.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.1 }}
                    className="flex flex-col items-center flex-1">
                    {rank === 1 && <Crown size={16} className="text-amber-500 fill-amber-500 mb-1" />}
                    <div className={`${sizes[idx]} mb-1`}>{u.avatar}</div>
                    <p className="text-[10px] text-gray-600 truncate max-w-[70px]">{u.name}</p>
                    <p className="text-[10px] text-gray-400">{lbTab === 'xp' ? `${u.xp}` : u.streak}</p>
                    <div className={`w-full ${heights[idx]} bg-gradient-to-t from-sky-100 to-sky-50 rounded-t-xl mt-1 flex items-center justify-center border border-sky-100/50`}>
                      <span className="text-xs text-sky-500">#{rank}</span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
            {/* Rest of ranking */}
            <div className="px-5 mt-3 space-y-1.5">
              {sorted.slice(3).map((user, i) => {
                const isMe = user.id === 'me';
                return (
                  <motion.div key={user.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.02 }}
                    className={`flex items-center gap-3 p-3 rounded-2xl ${isMe ? 'bg-sky-50 border border-sky-100' : 'bg-white card-elevated'}`}>
                    <span className="text-xs text-gray-400 w-6 text-center">{i + 4}</span>
                    <div className={`w-8 h-8 rounded-xl ${isMe ? 'bg-sky-100' : 'bg-gray-50'} flex items-center justify-center text-sm`}>{user.avatar}</div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-gray-800 truncate">{user.name} {isMe && <span className="text-[#0066b3]">(Bạn)</span>}</p>
                    </div>
                    <p className={`text-xs ${isMe ? 'text-[#0066b3]' : 'text-gray-500'}`}>
                      {lbTab === 'xp' ? `${user.xp}` : user.streak}{lbTab === 'xp' ? ' XP' : ' ngày'}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── CREATE GROUP MODAL ── */}
      <AnimatePresence>
        {showCreate && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-end justify-center">
            <motion.div initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="bg-white w-full max-w-lg rounded-t-[28px] max-h-[85vh] overflow-y-auto">
              <div className="p-5">
                <div className="w-10 h-1 rounded-full bg-gray-200 mx-auto mb-4" />
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-base text-gray-800">Tạo nhóm mới</h2>
                  <button onClick={() => setShowCreate(false)} className="w-8 h-8 rounded-xl bg-gray-100 flex items-center justify-center">
                    <X size={16} className="text-gray-500" />
                  </button>
                </div>

                {/* Emoji Picker */}
                <div className="mb-4">
                  <label className="text-xs text-gray-500 mb-2 block">Biểu tượng nhóm</label>
                  <div className="flex gap-2 flex-wrap">
                    {groupEmojis.map(e => (
                      <button key={e} onClick={() => setNewEmoji(e)}
                        className={`w-10 h-10 rounded-xl text-lg flex items-center justify-center transition-all ${newEmoji === e ? 'bg-sky-100 ring-2 ring-sky-400 scale-110' : 'bg-gray-50 hover:bg-gray-100'}`}>
                        {e}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Name */}
                <div className="mb-4">
                  <label className="text-xs text-gray-500 mb-1.5 block">Tên nhóm</label>
                  <input type="text" value={newName} onChange={e => setNewName(e.target.value)} placeholder="VD: Code Warriors"
                    className="w-full px-4 py-3 bg-gray-50 rounded-2xl text-sm text-gray-800 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-sky-200 border border-gray-100" maxLength={30} />
                </div>

                {/* Description */}
                <div className="mb-4">
                  <label className="text-xs text-gray-500 mb-1.5 block">Mô tả</label>
                  <input type="text" value={newDesc} onChange={e => setNewDesc(e.target.value)} placeholder="Mục tiêu của nhóm..."
                    className="w-full px-4 py-3 bg-gray-50 rounded-2xl text-sm text-gray-800 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-sky-200 border border-gray-100" maxLength={60} />
                </div>

                {/* Weekly Goal */}
                <div className="mb-4">
                  <label className="text-xs text-gray-500 mb-1.5 block">Mục tiêu tuần: <span className="text-[#0066b3]">{newGoal} bài/tuần</span></label>
                  <input type="range" min={3} max={30} value={newGoal} onChange={e => setNewGoal(Number(e.target.value))}
                    className="w-full accent-[#0066b3]" />
                  <div className="flex justify-between text-[10px] text-gray-400 mt-0.5">
                    <span>Dễ</span><span>Thử thách</span>
                  </div>
                </div>

                {/* Public toggle */}
                <div className="mb-6 flex items-center justify-between bg-gray-50 rounded-2xl p-3 border border-gray-100">
                  <div className="flex items-center gap-2">
                    {newPublic ? <Globe size={16} className="text-[#0066b3]" /> : <Lock size={16} className="text-gray-400" />}
                    <div>
                      <p className="text-xs text-gray-700">{newPublic ? 'Nhóm công khai' : 'Nhóm riêng tư'}</p>
                      <p className="text-[10px] text-gray-400">{newPublic ? 'Ai cũng có thể tìm và tham gia' : 'Chỉ tham gia bằng mã mời'}</p>
                    </div>
                  </div>
                  <button onClick={() => setNewPublic(!newPublic)}
                    className={`w-11 h-6 rounded-full relative transition-colors ${newPublic ? 'bg-[#0066b3]' : 'bg-gray-300'}`}>
                    <motion.div animate={{ x: newPublic ? 20 : 2 }}
                      className="absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm" />
                  </button>
                </div>

                {/* Preview */}
                <div className="mb-5 bg-gradient-to-r from-sky-50 to-blue-50 rounded-2xl p-4 border border-sky-100/50">
                  <p className="text-[10px] text-sky-500 mb-2">Xem trước</p>
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{newEmoji}</span>
                    <div>
                      <p className="text-sm text-gray-800">{newName || 'Tên nhóm'}</p>
                      <p className="text-[10px] text-gray-400">{newDesc || 'Mô tả nhóm...'}</p>
                    </div>
                  </div>
                </div>

                <button onClick={handleCreate} disabled={!newName.trim()}
                  className={`w-full py-3.5 rounded-2xl text-sm text-white flex items-center justify-center gap-2 active:scale-[0.98] transition-all ${newName.trim() ? 'bg-gradient-to-r from-[#0066b3] to-[#0080d4] shadow-lg shadow-sky-200/50' : 'bg-gray-300'}`}>
                  <Sparkles size={16} /> Tạo nhóm
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="h-4" />
    </div>
  );
}