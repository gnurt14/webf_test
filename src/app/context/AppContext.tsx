import React, { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from 'react';
import { toast } from 'sonner';
import {
  type UserStats,
  type Achievement,
  type StudyGroup,
  type GroupInvite,
  type DailyQuest,
  initialUserStats,
  achievements as achievementDefs,
  allLessons,
  categories,
  calculateLevel,
  initialGroups,
  initialGroupInvites,
  generateInviteCode,
  generateDailyQuests,
  getXpMultiplier,
  dailyRewards,
} from '../data';

interface AppState {
  userStats: UserStats;
  completedLessons: string[];
  dailyLessons: string[];
  bookmarkedLessons: string[];
  onboardingDone: boolean;
  selectedInterests: string[];
  groups: StudyGroup[];
  groupInvites: GroupInvite[];
  nudgedMembers: string[];
  // Gamification
  dailyQuests: DailyQuest[];
  questsDate: string;
  completedQuests: string[];
  dailyXpEarned: number;
  dailyXpDate: string;
  dailyRewardClaimed: boolean;
  dailyRewardDate: string;
  loginStreak: number;
  todayCompletedCategories: string[];
  todayCompletedFormats: string[];
}

interface AppContextType extends AppState {
  completeLesson: (lessonId: string, earnedXp: number, minutesSpent: number) => void;
  toggleBookmark: (lessonId: string) => void;
  setOnboardingDone: (interests: string[]) => void;
  isLessonCompleted: (lessonId: string) => boolean;
  isLessonUnlocked: (lessonId: string) => boolean;
  getCategoryProgress: (categoryId: string) => { completed: number; total: number; percent: number };
  getUnlockedAchievements: () => (Achievement & { unlocked: boolean; progress: number })[];
  getTodayLessons: () => typeof allLessons;
  weeklyData: { day: string; minutes: number; lessons: number }[];
  myGroups: StudyGroup[];
  discoverGroups: StudyGroup[];
  createGroup: (name: string, emoji: string, description: string, isPublic: boolean, weeklyGoal: number) => void;
  joinGroup: (groupId: string) => void;
  leaveGroup: (groupId: string) => void;
  acceptInvite: (inviteId: string) => void;
  declineInvite: (inviteId: string) => void;
  sendNudge: (memberName: string, memberId: string) => void;
  sendCheer: (memberName: string) => void;
  // Gamification
  claimDailyReward: () => void;
  claimQuestReward: (questId: string) => void;
  getQuestProgress: (quest: DailyQuest) => number;
  xpMultiplier: { multiplier: number; label: string; color: string; emoji: string };
}

const STORAGE_KEY = 'microlearn_state';

const defaultState: AppState = {
  userStats: { ...initialUserStats },
  completedLessons: [],
  dailyLessons: [],
  bookmarkedLessons: [],
  onboardingDone: false,
  selectedInterests: [],
  groups: initialGroups,
  groupInvites: initialGroupInvites,
  nudgedMembers: [],
  dailyQuests: [],
  questsDate: '',
  completedQuests: [],
  dailyXpEarned: 0,
  dailyXpDate: '',
  dailyRewardClaimed: false,
  dailyRewardDate: '',
  loginStreak: 0,
  todayCompletedCategories: [],
  todayCompletedFormats: [],
};

const noop = (() => {}) as any;

const defaultContextValue: AppContextType = {
  ...defaultState,
  completeLesson: noop,
  toggleBookmark: noop,
  setOnboardingDone: noop,
  isLessonCompleted: () => false,
  isLessonUnlocked: () => true,
  getCategoryProgress: () => ({ completed: 0, total: 0, percent: 0 }),
  getUnlockedAchievements: () => [],
  getTodayLessons: () => [],
  weeklyData: [],
  myGroups: [],
  discoverGroups: [],
  createGroup: noop,
  joinGroup: noop,
  leaveGroup: noop,
  acceptInvite: noop,
  declineInvite: noop,
  sendNudge: noop,
  sendCheer: noop,
  claimDailyReward: noop,
  claimQuestReward: noop,
  getQuestProgress: () => 0,
  xpMultiplier: { multiplier: 1, label: 'x1', color: '#0066b3', emoji: '' },
};

function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        userStats: { ...initialUserStats, ...parsed.userStats },
        completedLessons: parsed.completedLessons || [],
        dailyLessons: parsed.dailyLessons || [],
        bookmarkedLessons: parsed.bookmarkedLessons || [],
        onboardingDone: parsed.onboardingDone || false,
        selectedInterests: parsed.selectedInterests || [],
        groups: parsed.groups || initialGroups,
        groupInvites: parsed.groupInvites || initialGroupInvites,
        nudgedMembers: parsed.nudgedMembers || [],
        // Gamification
        dailyQuests: parsed.dailyQuests || [],
        questsDate: parsed.questsDate || '',
        completedQuests: parsed.completedQuests || [],
        dailyXpEarned: parsed.dailyXpEarned || 0,
        dailyXpDate: parsed.dailyXpDate || '',
        dailyRewardClaimed: parsed.dailyRewardClaimed || false,
        dailyRewardDate: parsed.dailyRewardDate || '',
        loginStreak: parsed.loginStreak || 0,
        todayCompletedCategories: parsed.todayCompletedCategories || [],
        todayCompletedFormats: parsed.todayCompletedFormats || [],
      };
    }
  } catch {}
  return defaultState;
}

function saveState(state: AppState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {}
}

const AppContext = createContext<AppContextType>(defaultContextValue);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(loadState);

  useEffect(() => { saveState(state); }, [state]);

  const completeLesson = useCallback((lessonId: string, earnedXp: number, minutesSpent: number) => {
    setState(prev => {
      if (prev.completedLessons.includes(lessonId)) return prev;
      const today = new Date().toISOString().split('T')[0];
      const newCompletedLessons = [...prev.completedLessons, lessonId];
      const newStreakDates = prev.userStats.streakDates.includes(today)
        ? prev.userStats.streakDates : [...prev.userStats.streakDates, today];
      let currentStreak = 1;
      const sortedDates = [...newStreakDates].sort().reverse();
      for (let i = 1; i < sortedDates.length; i++) {
        const d1 = new Date(sortedDates[i - 1]);
        const d2 = new Date(sortedDates[i]);
        const diffDays = Math.round((d1.getTime() - d2.getTime()) / (1000 * 60 * 60 * 24));
        if (diffDays === 1) currentStreak++; else break;
      }
      const newXp = prev.userStats.totalXp + earnedXp;
      const newLevel = calculateLevel(newXp);
      const oldLevel = prev.userStats.level;
      const newStats: UserStats = {
        ...prev.userStats, totalXp: newXp, level: newLevel, currentStreak,
        longestStreak: Math.max(prev.userStats.longestStreak, currentStreak),
        lessonsCompleted: newCompletedLessons.length,
        totalMinutes: prev.userStats.totalMinutes + minutesSpent,
        streakDates: newStreakDates,
      };
      const prevUnlocked = achievementDefs.filter(a => a.condition(prev.userStats, prev.completedLessons)).map(a => a.id);
      const newUnlocked = achievementDefs.filter(a => a.condition(newStats, newCompletedLessons)).map(a => a.id);
      const justUnlocked = newUnlocked.filter(id => !prevUnlocked.includes(id));
      setTimeout(() => {
        toast.success(`+${earnedXp} XP`, { description: 'Hoàn thành bài học!', duration: 2000 });
        if (newLevel > oldLevel) setTimeout(() => toast('🎉 Level Up!', { description: `Bạn đã đạt Level ${newLevel}!`, duration: 3000 }), 500);
        justUnlocked.forEach((id, idx) => {
          const ach = achievementDefs.find(a => a.id === id);
          if (ach) setTimeout(() => toast(`${ach.icon} Thành tựu mới!`, { description: ach.name, duration: 3000 }), 1000 + idx * 500);
        });
      }, 300);
      // Update "me" member in groups
      const updatedGroups = prev.groups.map(g => ({
        ...g,
        members: g.members.map(m => m.id === 'me' ? {
          ...m, xpThisWeek: m.xpThisWeek + earnedXp,
          lessonsThisWeek: m.lessonsThisWeek + 1,
          currentStreak, activeToday: true,
        } : m),
      }));
      // Track daily XP + categories/formats for quests
      const lesson = allLessons.find(l => l.id === lessonId);
      const newDailyXp = (prev.dailyXpDate === today ? prev.dailyXpEarned : 0) + earnedXp;
      const newTodayCats = prev.dailyXpDate === today ? [...prev.todayCompletedCategories] : [];
      const newTodayFormats = prev.dailyXpDate === today ? [...prev.todayCompletedFormats] : [];
      if (lesson) {
        if (!newTodayCats.includes(lesson.categoryId)) newTodayCats.push(lesson.categoryId);
        if (lesson.format && !newTodayFormats.includes(lesson.format)) newTodayFormats.push(lesson.format);
      }
      return {
        ...prev, userStats: newStats, completedLessons: newCompletedLessons,
        dailyLessons: prev.dailyLessons.includes(lessonId) ? prev.dailyLessons : [...prev.dailyLessons, lessonId],
        groups: updatedGroups,
        dailyXpEarned: newDailyXp,
        dailyXpDate: today,
        todayCompletedCategories: newTodayCats,
        todayCompletedFormats: newTodayFormats,
      };
    });
  }, []);

  const toggleBookmark = useCallback((lessonId: string) => {
    setState(prev => ({
      ...prev,
      bookmarkedLessons: prev.bookmarkedLessons.includes(lessonId)
        ? prev.bookmarkedLessons.filter(id => id !== lessonId) : [...prev.bookmarkedLessons, lessonId],
    }));
  }, []);

  const setOnboardingDone = useCallback((interests: string[]) => {
    setState(prev => ({ ...prev, onboardingDone: true, selectedInterests: interests }));
  }, []);

  const isLessonCompleted = useCallback((lessonId: string) => state.completedLessons.includes(lessonId), [state.completedLessons]);

  const isLessonUnlocked = useCallback((lessonId: string) => {
    const lesson = allLessons.find(l => l.id === lessonId);
    if (!lesson) return false;
    if (lesson.order === 1) return true;
    const prevLesson = allLessons.find(l => l.categoryId === lesson.categoryId && l.order === lesson.order - 1);
    if (!prevLesson) return true;
    return state.completedLessons.includes(prevLesson.id);
  }, [state.completedLessons]);

  const getCategoryProgress = useCallback((categoryId: string) => {
    const catLessons = allLessons.filter(l => l.categoryId === categoryId);
    const completed = catLessons.filter(l => state.completedLessons.includes(l.id)).length;
    const total = catLessons.length;
    return { completed, total, percent: total > 0 ? Math.round((completed / total) * 100) : 0 };
  }, [state.completedLessons]);

  const getUnlockedAchievements = useCallback(() => {
    return achievementDefs.map(a => ({ ...a, unlocked: a.condition(state.userStats, state.completedLessons), progress: a.getProgress(state.userStats, state.completedLessons) }));
  }, [state.userStats, state.completedLessons]);

  const getTodayLessons = useCallback(() => {
    const interests = state.selectedInterests.length > 0 ? state.selectedInterests : categories.map(c => c.id);
    const picked: typeof allLessons = [];
    for (const catId of interests) {
      if (picked.length >= 3) break;
      const next = allLessons.filter(l => l.categoryId === catId).sort((a, b) => a.order - b.order).find(l => !state.completedLessons.includes(l.id));
      if (next) picked.push(next);
    }
    if (picked.length < 3) {
      for (const l of allLessons) {
        if (picked.length >= 3) break;
        if (!state.completedLessons.includes(l.id) && !picked.find(p => p.id === l.id)) picked.push(l);
      }
    }
    return picked;
  }, [state.completedLessons, state.selectedInterests]);

  const weeklyData = React.useMemo(() => {
    const days = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
    const now = new Date();
    const result = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(now); d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      const hasActivity = state.userStats.streakDates.includes(dateStr);
      result.push({ day: days[d.getDay()], minutes: hasActivity ? Math.floor(Math.random() * 8) + 3 : 0, lessons: hasActivity ? Math.floor(Math.random() * 2) + 1 : 0 });
    }
    return result;
  }, [state.userStats.streakDates]);

  // ── Group actions ──
  const myGroups = React.useMemo(() => state.groups.filter(g => g.members.some(m => m.id === 'me')), [state.groups]);
  const discoverGroups = React.useMemo(() => state.groups.filter(g => g.isPublic && !g.members.some(m => m.id === 'me')), [state.groups]);

  const createGroup = useCallback((name: string, emoji: string, description: string, isPublic: boolean, weeklyGoal: number) => {
    setState(prev => {
      const newGroup: StudyGroup = {
        id: `grp-${Date.now()}`, name, emoji, description,
        gradient: ['from-[#0066b3] to-[#0080d4]', 'from-orange-500 to-rose-500', 'from-blue-500 to-cyan-400', 'from-emerald-500 to-teal-400', 'from-pink-500 to-fuchsia-400'][Math.floor(Math.random() * 5)],
        isPublic, inviteCode: generateInviteCode(), weeklyGoal, createdAt: new Date().toISOString().split('T')[0],
        members: [{ id: 'me', name: prev.userStats.name, avatar: prev.userStats.avatar, role: 'admin', xpThisWeek: 0, lessonsThisWeek: 0, currentStreak: prev.userStats.currentStreak, activeToday: true, joinedAt: new Date().toISOString().split('T')[0] }],
        challenge: { title: 'Khởi động!', description: `Hoàn thành ${weeklyGoal} bài học tuần này`, targetLessons: weeklyGoal, currentLessons: 0, deadline: '2026-03-02', rewardXp: weeklyGoal * 10 },
        activities: [{ id: `act-${Date.now()}`, memberId: 'me', memberName: prev.userStats.name, memberAvatar: prev.userStats.avatar, type: 'joined', description: 'tạo nhóm mới!', timestamp: 0 }],
      };
      toast.success('Tạo nhóm thành công!', { description: `"${name}" đã sẵn sàng` });
      return { ...prev, groups: [...prev.groups, newGroup] };
    });
  }, []);

  const joinGroup = useCallback((groupId: string) => {
    setState(prev => {
      const newGroups = prev.groups.map(g => g.id === groupId ? {
        ...g, members: [...g.members, { id: 'me', name: prev.userStats.name, avatar: prev.userStats.avatar, role: 'member' as const, xpThisWeek: 0, lessonsThisWeek: 0, currentStreak: prev.userStats.currentStreak, activeToday: true, joinedAt: new Date().toISOString().split('T')[0] }],
        activities: [{ id: `act-${Date.now()}`, memberId: 'me', memberName: prev.userStats.name, memberAvatar: prev.userStats.avatar, type: 'joined' as const, description: 'vừa tham gia nhóm!', timestamp: 0 }, ...g.activities],
      } : g);
      const group = newGroups.find(g => g.id === groupId);
      toast.success('Tham gia thành công!', { description: `Chào mừng đến "${group?.name}"` });
      return { ...prev, groups: newGroups };
    });
  }, []);

  const leaveGroup = useCallback((groupId: string) => {
    setState(prev => ({
      ...prev,
      groups: prev.groups.map(g => g.id === groupId ? { ...g, members: g.members.filter(m => m.id !== 'me') } : g),
    }));
    toast('Đã rời nhóm');
  }, []);

  const acceptInvite = useCallback((inviteId: string) => {
    setState(prev => {
      const invite = prev.groupInvites.find(i => i.id === inviteId);
      if (!invite) return prev;
      const newGroups = prev.groups.map(g => g.id === invite.groupId ? {
        ...g, members: [...g.members, { id: 'me', name: prev.userStats.name, avatar: prev.userStats.avatar, role: 'member' as const, xpThisWeek: 0, lessonsThisWeek: 0, currentStreak: prev.userStats.currentStreak, activeToday: true, joinedAt: new Date().toISOString().split('T')[0] }],
        activities: [{ id: `act-${Date.now()}`, memberId: 'me', memberName: prev.userStats.name, memberAvatar: prev.userStats.avatar, type: 'joined' as const, description: 'vừa tham gia nhóm!', timestamp: 0 }, ...g.activities],
      } : g);
      toast.success(`Đã tham gia "${invite.groupName}"!`);
      return { ...prev, groups: newGroups, groupInvites: prev.groupInvites.filter(i => i.id !== inviteId) };
    });
  }, []);

  const declineInvite = useCallback((inviteId: string) => {
    setState(prev => ({ ...prev, groupInvites: prev.groupInvites.filter(i => i.id !== inviteId) }));
  }, []);

  const sendNudge = useCallback((memberName: string, memberId: string) => {
    setState(prev => ({ ...prev, nudgedMembers: [...prev.nudgedMembers, memberId] }));
    toast(`👋 Đã nhắc ${memberName}!`, { description: 'Lời nhắc học tập đã được gửi', duration: 2000 });
  }, []);

  const sendCheer = useCallback((memberName: string) => {
    toast(`🎉 Đã cổ vũ ${memberName}!`, { description: 'Cổ vũ giúp bạn bè thêm động lực', duration: 2000 });
  }, []);

  // ── Gamification: refresh daily quests + login reward ──
  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    setState(prev => {
      let updated = { ...prev };
      // Refresh quests if new day
      if (prev.questsDate !== today) {
        const newQuests = generateDailyQuests(new Date());
        updated = {
          ...updated,
          dailyQuests: newQuests,
          questsDate: today,
          completedQuests: [],
          dailyXpEarned: 0,
          dailyXpDate: today,
          todayCompletedCategories: [],
          todayCompletedFormats: [],
        };
      }
      // Login streak
      if (prev.dailyRewardDate !== today) {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayStr = yesterday.toISOString().split('T')[0];
        const newLoginStreak = prev.dailyRewardDate === yesterdayStr ? prev.loginStreak + 1 : 1;
        updated = { ...updated, loginStreak: newLoginStreak, dailyRewardClaimed: false };
      }
      return updated;
    });
  }, []);

  const claimDailyReward = useCallback(() => {
    const today = new Date().toISOString().split('T')[0];
    setState(prev => {
      if (prev.dailyRewardDate === today && prev.dailyRewardClaimed) return prev;
      const rewardDay = ((prev.loginStreak - 1) % 7);
      const reward = dailyRewards[rewardDay] || dailyRewards[0];
      const newXp = prev.userStats.totalXp + reward.xp;
      const newStats: UserStats = {
        ...prev.userStats,
        totalXp: newXp,
        level: calculateLevel(newXp),
      };
      setTimeout(() => {
        toast.success(`🎁 +${reward.xp} XP`, { description: `Phần thưởng đăng nhập ngày ${rewardDay + 1}!`, duration: 3000 });
      }, 300);
      return {
        ...prev,
        userStats: newStats,
        dailyRewardClaimed: true,
        dailyRewardDate: today,
      };
    });
  }, []);

  const claimQuestReward = useCallback((questId: string) => {
    setState(prev => {
      if (prev.completedQuests.includes(questId)) return prev;
      const quest = prev.dailyQuests.find(q => q.id === questId);
      if (!quest) return prev;
      const newXp = prev.userStats.totalXp + quest.reward;
      const newStats: UserStats = {
        ...prev.userStats,
        totalXp: newXp,
        level: calculateLevel(newXp),
      };
      setTimeout(() => {
        toast.success(`🎯 +${quest.reward} XP`, { description: `Nhiệm vụ "${quest.title}" hoàn thành!`, duration: 2500 });
      }, 200);
      return {
        ...prev,
        userStats: newStats,
        completedQuests: [...prev.completedQuests, questId],
      };
    });
  }, []);

  const getQuestProgress = useCallback((quest: DailyQuest) => {
    const today = new Date().toISOString().split('T')[0];
    const todayLessonsCompleted = state.dailyLessons;
    const todayLessonObjects = allLessons.filter(l => todayLessonsCompleted.includes(l.id));

    switch (quest.type) {
      case 'complete_lessons':
        return Math.min(todayLessonsCompleted.length, quest.target);
      case 'earn_xp':
        return Math.min(state.dailyXpEarned, quest.target);
      case 'streak':
        return state.userStats.streakDates.includes(today) ? 1 : 0;
      case 'category': {
        if (quest.categoryId) {
          return todayLessonObjects.filter(l => l.categoryId === quest.categoryId).length;
        }
        const cats = new Set(todayLessonObjects.map(l => l.categoryId));
        return Math.min(cats.size, quest.target);
      }
      case 'format':
        return todayLessonObjects.filter(l => l.format === quest.format).length;
      case 'time': {
        const hour = new Date().getHours();
        if (quest.target <= 12) return (hour < quest.target && todayLessonsCompleted.length > 0) ? 1 : 0;
        return (hour >= quest.target && todayLessonsCompleted.length > 0) ? 1 : 0;
      }
      default:
        return 0;
    }
  }, [state.dailyLessons, state.dailyXpEarned, state.userStats.streakDates]);

  const xpMultiplier = React.useMemo(
    () => getXpMultiplier(state.userStats.currentStreak),
    [state.userStats.currentStreak]
  );

  return (
    <AppContext.Provider value={{
      ...state, completeLesson, toggleBookmark, setOnboardingDone, isLessonCompleted, isLessonUnlocked,
      getCategoryProgress, getUnlockedAchievements, getTodayLessons, weeklyData,
      myGroups, discoverGroups, createGroup, joinGroup, leaveGroup,
      acceptInvite, declineInvite, sendNudge, sendCheer,
      // Gamification
      claimDailyReward, claimQuestReward, getQuestProgress, xpMultiplier,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  return ctx;
}