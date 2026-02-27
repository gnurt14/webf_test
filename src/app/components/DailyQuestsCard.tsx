import React from 'react';
import { motion } from 'motion/react';
import { Gift, Zap, CheckCircle2, ChevronRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { DailyQuest } from '../data';

export function DailyQuestsCard() {
  const { dailyQuests, completedQuests, getQuestProgress, claimQuestReward, xpMultiplier } = useApp();

  const completedCount = dailyQuests.filter(q => completedQuests.includes(q.id)).length;

  return (
    <div className="bg-white rounded-2xl card-elevated overflow-hidden">
      {/* Header */}
      <div className="p-4 pb-3">
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-sm">
              <Gift size={14} className="text-white" />
            </div>
            <div>
              <h3 className="text-sm text-gray-800">Nhiệm vụ hôm nay</h3>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-50 text-amber-600">
              {completedCount}/{dailyQuests.length}
            </span>
            {xpMultiplier.multiplier > 1 && (
              <span
                className="text-[10px] px-2 py-0.5 rounded-full text-white"
                style={{ background: xpMultiplier.color }}
              >
                {xpMultiplier.emoji} {xpMultiplier.label}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Quest list */}
      <div className="px-4 pb-4 space-y-2">
        {dailyQuests.map((quest, i) => (
          <QuestItem
            key={quest.id}
            quest={quest}
            index={i}
            progress={getQuestProgress(quest)}
            isClaimed={completedQuests.includes(quest.id)}
            onClaim={() => claimQuestReward(quest.id)}
          />
        ))}
      </div>

      {/* All complete bonus */}
      {completedCount === dailyQuests.length && dailyQuests.length > 0 && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="bg-gradient-to-r from-amber-50 to-orange-50 px-4 py-3 border-t border-amber-100/50"
        >
          <div className="flex items-center gap-2">
            <span className="text-lg">🎊</span>
            <p className="text-xs text-amber-700">Tuyệt vời! Bạn đã hoàn thành tất cả nhiệm vụ hôm nay!</p>
          </div>
        </motion.div>
      )}
    </div>
  );
}

function QuestItem({
  quest,
  index,
  progress,
  isClaimed,
  onClaim,
}: {
  quest: DailyQuest;
  index: number;
  progress: number;
  isClaimed: boolean;
  onClaim: () => void;
}) {
  const isComplete = progress >= quest.target;
  const percent = Math.min((progress / quest.target) * 100, 100);

  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.08 }}
      className={`relative rounded-xl p-3 transition-all ${
        isClaimed
          ? 'bg-emerald-50/60 border border-emerald-100'
          : isComplete
          ? 'bg-amber-50/60 border border-amber-200/60'
          : 'bg-gray-50/80 border border-gray-100'
      }`}
    >
      <div className="flex items-center gap-3">
        {/* Icon */}
        <div
          className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0 ${
            isClaimed ? 'bg-emerald-100' : isComplete ? 'bg-amber-100' : 'bg-white border border-gray-100'
          }`}
        >
          {isClaimed ? <CheckCircle2 size={18} className="text-emerald-500" /> : quest.icon}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between">
            <h4 className={`text-xs ${isClaimed ? 'text-emerald-700 line-through' : 'text-gray-800'}`}>
              {quest.title}
            </h4>
            <div className="flex items-center gap-1 flex-shrink-0 ml-2">
              <Zap size={10} className="text-amber-500" />
              <span className="text-[10px] text-amber-600">+{quest.reward}</span>
            </div>
          </div>
          <p className="text-[10px] text-gray-400 mt-0.5">{quest.description}</p>

          {/* Progress bar */}
          {!isClaimed && (
            <div className="mt-1.5 flex items-center gap-2">
              <div className="flex-1 h-1.5 bg-gray-200/60 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${percent}%` }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`h-full rounded-full ${
                    isComplete
                      ? 'bg-gradient-to-r from-amber-400 to-orange-400'
                      : 'bg-gradient-to-r from-sky-300 to-sky-400'
                  }`}
                />
              </div>
              <span className="text-[9px] text-gray-400 flex-shrink-0">
                {progress}/{quest.target}
              </span>
            </div>
          )}
        </div>

        {/* Claim button */}
        {isComplete && !isClaimed && (
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 300 }}
            onClick={onClaim}
            className="flex-shrink-0 px-3 py-1.5 rounded-xl text-white text-[10px] bg-gradient-to-r from-amber-400 to-orange-500 shadow-sm active:scale-95 transition-transform"
          >
            Nhận
          </motion.button>
        )}
      </div>
    </motion.div>
  );
}
