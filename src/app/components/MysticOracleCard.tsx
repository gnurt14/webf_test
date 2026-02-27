import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  getDailyOracle,
  getMoonPhase,
  spiritElements,
  categories,
  type OracleCard,
} from '../data';

interface MysticOracleCardProps {
  completedLessons: string[];
  onSkillTap?: (skillId: string) => void;
}

export function MysticOracleCard({ completedLessons, onSkillTap }: MysticOracleCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [hasRevealed, setHasRevealed] = useState(false);

  const oracle = useMemo(() => getDailyOracle(), []);
  const moon = useMemo(() => getMoonPhase(), []);
  const elementData = useMemo(
    () => spiritElements.find(e => e.id === oracle.element) || spiritElements[3],
    [oracle]
  );
  const luckyCategory = useMemo(
    () => categories.find(c => c.id === oracle.luckySkill),
    [oracle]
  );

  const handleReveal = () => {
    if (!hasRevealed) {
      setIsFlipped(true);
      setHasRevealed(true);
    } else {
      setIsFlipped(!isFlipped);
    }
  };

  // Particle positions (deterministic)
  const particles = useMemo(() => {
    return Array.from({ length: 12 }, (_, i) => ({
      x: 10 + (i * 23) % 80,
      y: 8 + (i * 17) % 85,
      delay: i * 0.3,
      size: 1 + (i % 3),
    }));
  }, []);

  return (
    <div className="relative">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="relative rounded-3xl overflow-hidden card-elevated-lg cursor-pointer"
        onClick={handleReveal}
        style={{ perspective: '1000px' }}
      >
        <AnimatePresence mode="wait">
          {!isFlipped ? (
            /* ═══ CARD BACK (Tap to reveal) ═══ */
            <motion.div
              key="back"
              initial={hasRevealed ? { rotateY: 90, opacity: 0 } : { opacity: 1 }}
              animate={{ rotateY: 0, opacity: 1 }}
              exit={{ rotateY: -90, opacity: 0 }}
              transition={{ duration: 0.4, ease: 'easeInOut' }}
              className="relative bg-gradient-to-br from-indigo-950 via-purple-950 to-slate-950 p-5 min-h-[160px] flex flex-col items-center justify-center"
            >
              {/* Mystical pattern background */}
              <div className="absolute inset-0 opacity-10">
                <svg width="100%" height="100%" viewBox="0 0 200 160">
                  {/* Sacred geometry - Flower of Life hint */}
                  <circle cx="100" cy="80" r="40" fill="none" stroke="white" strokeWidth="0.5" />
                  <circle cx="80" cy="60" r="25" fill="none" stroke="white" strokeWidth="0.3" />
                  <circle cx="120" cy="60" r="25" fill="none" stroke="white" strokeWidth="0.3" />
                  <circle cx="100" cy="100" r="25" fill="none" stroke="white" strokeWidth="0.3" />
                  <circle cx="80" cy="95" r="20" fill="none" stroke="white" strokeWidth="0.2" />
                  <circle cx="120" cy="95" r="20" fill="none" stroke="white" strokeWidth="0.2" />
                  {/* Corner decorations */}
                  <path d="M10,10 L30,10 L10,30 Z" fill="none" stroke="white" strokeWidth="0.5" />
                  <path d="M190,10 L170,10 L190,30 Z" fill="none" stroke="white" strokeWidth="0.5" />
                  <path d="M10,150 L30,150 L10,130 Z" fill="none" stroke="white" strokeWidth="0.5" />
                  <path d="M190,150 L170,150 L190,130 Z" fill="none" stroke="white" strokeWidth="0.5" />
                </svg>
              </div>

              {/* Floating particles */}
              {particles.map((p, i) => (
                <motion.div
                  key={i}
                  className="absolute rounded-full bg-white"
                  style={{
                    left: `${p.x}%`,
                    top: `${p.y}%`,
                    width: p.size,
                    height: p.size,
                  }}
                  animate={{
                    opacity: [0, 0.6, 0],
                    scale: [0.5, 1, 0.5],
                    y: [0, -8, 0],
                  }}
                  transition={{
                    duration: 3 + p.delay,
                    repeat: Infinity,
                    delay: p.delay,
                  }}
                />
              ))}

              {/* Moon phase indicator */}
              <div className="flex items-center gap-2 mb-3">
                <span className="text-lg">{moon.emoji}</span>
                <span className="text-purple-300 text-[10px]">{moon.name}</span>
              </div>

              {/* Central mystic symbol */}
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                className="relative"
              >
                <div className="w-16 h-16 rounded-full border border-purple-400/30 flex items-center justify-center relative">
                  <div className="absolute inset-0 rounded-full border border-purple-300/10 animate-ping" />
                  <span className="text-2xl text-purple-200">☯</span>
                </div>
              </motion.div>

              <p className="text-purple-200 text-xs mt-3">Chạm để bốc quẻ hôm nay</p>
              <p className="text-purple-400/60 text-[9px] mt-0.5">🔮 Quẻ Oracle • Ngày {new Date().getDate()}/{new Date().getMonth() + 1}</p>
            </motion.div>
          ) : (
            /* ═══ CARD FRONT (Oracle revealed) ═══ */
            <motion.div
              key="front"
              initial={{ rotateY: 90, opacity: 0 }}
              animate={{ rotateY: 0, opacity: 1 }}
              exit={{ rotateY: -90, opacity: 0 }}
              transition={{ duration: 0.4, ease: 'easeInOut' }}
              className="relative bg-gradient-to-br from-indigo-950 via-purple-950 to-slate-950 p-5 min-h-[160px]"
            >
              {/* Glow effect based on element */}
              <div
                className="absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl opacity-20"
                style={{ background: elementData.color }}
              />
              <div
                className="absolute bottom-0 left-0 w-24 h-24 rounded-full blur-2xl opacity-15"
                style={{ background: elementData.color }}
              />

              {/* Floating particles */}
              {particles.slice(0, 6).map((p, i) => (
                <motion.div
                  key={i}
                  className="absolute rounded-full"
                  style={{
                    left: `${p.x}%`,
                    top: `${p.y}%`,
                    width: p.size,
                    height: p.size,
                    background: elementData.color,
                  }}
                  animate={{
                    opacity: [0, 0.5, 0],
                    y: [0, -10, 0],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: p.delay,
                  }}
                />
              ))}

              {/* Header: Oracle title + Element */}
              <div className="relative flex items-start justify-between mb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xl" style={{ color: elementData.color }}>{oracle.symbol}</span>
                    <div>
                      <h3 className="text-white text-sm">{oracle.title}</h3>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <span className="text-[9px] px-1.5 py-0.5 rounded-full border border-purple-400/30 text-purple-300">
                          {elementData.hanzi} {elementData.name}
                        </span>
                        <span className="text-[9px] text-purple-400/60">{moon.emoji} {moon.name}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Oracle message */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="relative"
              >
                <p className="text-purple-100 text-sm italic leading-relaxed">
                  "{oracle.message}"
                </p>
                <div className="w-12 h-px bg-gradient-to-r from-transparent via-purple-400/40 to-transparent mx-auto my-2.5" />
                <p className="text-purple-300/80 text-xs leading-relaxed">
                  {oracle.advice}
                </p>
              </motion.div>

              {/* Lucky skill + Moon energy */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="flex items-center gap-2 mt-3"
              >
                {luckyCategory && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSkillTap?.(luckyCategory.id);
                    }}
                    className="flex items-center gap-1.5 bg-white/10 rounded-full px-2.5 py-1 border border-white/10 active:scale-95 transition-transform"
                  >
                    <span className="text-xs">{luckyCategory.icon}</span>
                    <span className="text-[10px] text-purple-200">Kỹ năng may mắn</span>
                  </button>
                )}
                <div className="flex items-center gap-1 bg-white/5 rounded-full px-2 py-1 border border-white/5">
                  <span className="text-[10px] text-purple-400/70">{moon.energy.split('—')[0]}</span>
                </div>
              </motion.div>

              {/* Tap hint */}
              <p className="text-purple-500/40 text-[8px] text-center mt-2">Chạm để lật lại</p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}