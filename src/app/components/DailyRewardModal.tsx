import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Gift, Zap, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { dailyRewards } from '../data';

export function DailyRewardModal() {
  const { dailyRewardClaimed, loginStreak, claimDailyReward } = useApp();
  const [dismissed, setDismissed] = useState(false);
  const [claimed, setClaimed] = useState(false);

  const show = !dailyRewardClaimed && !dismissed;
  const rewardDay = ((loginStreak - 1) % 7);

  const handleClaim = () => {
    claimDailyReward();
    setClaimed(true);
    setTimeout(() => setDismissed(true), 1800);
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] flex items-center justify-center px-6"
          style={{ background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(8px)' }}
        >
          <motion.div
            initial={{ scale: 0.8, y: 30 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.8, y: 30, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="bg-white rounded-[28px] w-full max-w-sm overflow-hidden relative"
            style={{ boxShadow: '0 24px 80px rgba(0,0,0,0.2)' }}
          >
            {/* Close button */}
            <button
              onClick={() => setDismissed(true)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center z-10"
            >
              <X size={16} className="text-gray-400" />
            </button>

            {/* Header gradient */}
            <div className="mesh-gradient-warm px-6 pt-8 pb-6 text-center relative overflow-hidden noise-overlay">
              <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-white/[0.08] animate-morph-blob" />
              <div className="absolute -bottom-8 -left-8 w-24 h-24 rounded-full bg-white/[0.06]" />

              <motion.div
                animate={claimed ? { scale: [1, 1.3, 1], rotate: [0, 15, -15, 0] } : { y: [0, -5, 0] }}
                transition={claimed ? { duration: 0.5 } : { duration: 2, repeat: Infinity }}
                className="text-5xl mb-2"
              >
                {claimed ? '🎉' : '🎁'}
              </motion.div>
              <h2 className="text-white text-lg">
                {claimed ? 'Đã nhận!' : 'Phần thưởng hàng ngày'}
              </h2>
              <p className="text-white/80 text-xs mt-1">
                Chuỗi đăng nhập: <span className="text-white">{loginStreak} ngày</span>
              </p>
            </div>

            {/* Reward grid */}
            <div className="px-5 py-5">
              <div className="grid grid-cols-7 gap-1.5 mb-5">
                {dailyRewards.map((reward, i) => {
                  const isToday = i === rewardDay;
                  const isPast = i < rewardDay;
                  return (
                    <motion.div
                      key={i}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: i * 0.05 }}
                      className={`aspect-square rounded-xl flex flex-col items-center justify-center relative ${
                        isToday
                          ? claimed
                            ? 'bg-emerald-50 border-2 border-emerald-300 ring-2 ring-emerald-100'
                            : 'bg-amber-50 border-2 border-amber-300 ring-2 ring-amber-100'
                          : isPast
                          ? 'bg-gray-50 border border-gray-200'
                          : 'bg-gray-50/50 border border-gray-100'
                      }`}
                    >
                      <span className={`text-sm ${isPast ? 'grayscale opacity-50' : ''}`}>{reward.icon}</span>
                      <span className="text-[8px] text-gray-500 mt-0.5">{reward.xp}</span>
                      {isPast && (
                        <div className="absolute inset-0 flex items-center justify-center bg-gray-100/50 rounded-xl">
                          <span className="text-[10px] text-gray-400">✓</span>
                        </div>
                      )}
                      {isToday && !claimed && (
                        <motion.div
                          className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-amber-400"
                          animate={{ scale: [1, 1.3, 1] }}
                          transition={{ duration: 1, repeat: Infinity }}
                        />
                      )}
                      {reward.isMilestone && (
                        <div className="absolute -top-1 left-1/2 -translate-x-1/2 text-[8px]">🏆</div>
                      )}
                    </motion.div>
                  );
                })}
              </div>

              {/* Today's reward detail */}
              <div className="bg-gray-50 rounded-2xl p-4 text-center mb-4">
                <div className="flex items-center justify-center gap-1.5 mb-1">
                  <Zap size={14} className="text-amber-500" />
                  <span className="text-lg text-gray-800">
                    +{dailyRewards[rewardDay]?.xp || 10} XP
                  </span>
                </div>
                <p className="text-[10px] text-gray-400">
                  {dailyRewards[rewardDay]?.isMilestone
                    ? 'Phần thưởng tuần lễ! Tuyệt vời!'
                    : `Ngày ${rewardDay + 1} trong chuỗi 7 ngày`}
                </p>
              </div>

              {/* Claim button */}
              {!claimed ? (
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={handleClaim}
                  className="w-full py-3.5 rounded-2xl text-white text-sm bg-gradient-to-r from-amber-400 to-orange-500 shadow-lg flex items-center justify-center gap-2"
                  style={{ boxShadow: '0 4px 16px rgba(251,146,60,0.4)' }}
                >
                  <Gift size={16} />
                  Nhận phần thưởng
                </motion.button>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center py-2"
                >
                  <p className="text-emerald-600 text-sm flex items-center justify-center gap-1.5">
                    ✅ Đã nhận thành công!
                  </p>
                </motion.div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}