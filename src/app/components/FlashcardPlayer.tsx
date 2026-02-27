import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'motion/react';
import { RotateCcw, ChevronLeft, ChevronRight, Lightbulb } from 'lucide-react';
import type { FlashCard } from '../data';

interface FlashcardPlayerProps {
  cards: FlashCard[];
  accentColor: string;
  gradient: string;
  onComplete: () => void;
}

const SWIPE_THRESHOLD = 80;

export function FlashcardPlayer({ cards, accentColor, gradient, onComplete }: FlashcardPlayerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [masteredCards, setMasteredCards] = useState<Set<number>>(new Set());
  const [swipeDirection, setSwipeDirection] = useState<'left' | 'right' | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 0, 200], [-15, 0, 15]);
  const leftOpacity = useTransform(x, [-100, -30], [1, 0]);
  const rightOpacity = useTransform(x, [30, 100], [0, 1]);

  const card = cards[currentIndex];
  const totalCards = cards.length;

  const goNext = (mastered?: boolean) => {
    if (mastered) {
      setMasteredCards(prev => new Set(prev).add(currentIndex));
    }
    setIsFlipped(false);
    setShowHint(false);
    if (currentIndex < totalCards - 1) {
      setCurrentIndex(i => i + 1);
    } else {
      onComplete();
    }
  };

  const goPrev = () => {
    if (currentIndex > 0) {
      setIsFlipped(false);
      setShowHint(false);
      setCurrentIndex(i => i - 1);
    }
  };

  const handleDragEnd = (_: any, info: { offset: { x: number }; velocity: { x: number } }) => {
    if (info.offset.x > SWIPE_THRESHOLD) {
      setSwipeDirection('right');
      setTimeout(() => { setSwipeDirection(null); goNext(true); }, 250);
    } else if (info.offset.x < -SWIPE_THRESHOLD) {
      setSwipeDirection('left');
      setTimeout(() => { setSwipeDirection(null); goNext(false); }, 250);
    }
  };

  return (
    <div className="flex flex-col items-center">
      {/* Header */}
      <div className="w-full flex items-center justify-between mb-4">
        <span className="text-xs text-gray-400">
          Thẻ {currentIndex + 1} / {totalCards}
        </span>
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] text-emerald-500 bg-emerald-50 px-2 py-0.5 rounded-full">
            {masteredCards.size} thuộc
          </span>
        </div>
      </div>

      {/* Progress dots */}
      <div className="flex items-center gap-1 mb-5 flex-wrap justify-center">
        {cards.map((_, i) => (
          <motion.div
            key={i}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === currentIndex
                ? 'w-5'
                : masteredCards.has(i)
                ? 'w-2 bg-emerald-400'
                : i < currentIndex
                ? 'w-2 bg-gray-300'
                : 'w-1.5 bg-gray-200'
            }`}
            style={i === currentIndex ? { background: accentColor } : undefined}
          />
        ))}
      </div>

      {/* Card container */}
      <div ref={containerRef} className="relative w-full" style={{ perspective: '1000px', height: 320 }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            style={{ x, rotate }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.7}
            onDragEnd={handleDragEnd}
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{
              opacity: 1, scale: 1, y: 0,
              x: swipeDirection === 'right' ? 300 : swipeDirection === 'left' ? -300 : 0,
            }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="absolute inset-0 cursor-grab active:cursor-grabbing"
            onClick={() => setIsFlipped(f => !f)}
          >
            {/* Swipe indicators */}
            <motion.div
              className="absolute -left-2 top-1/2 -translate-y-1/2 bg-red-500 text-white text-[10px] px-2 py-1 rounded-full z-20"
              style={{ opacity: leftOpacity }}
            >
              Xem lại
            </motion.div>
            <motion.div
              className="absolute -right-2 top-1/2 -translate-y-1/2 bg-emerald-500 text-white text-[10px] px-2 py-1 rounded-full z-20"
              style={{ opacity: rightOpacity }}
            >
              Thuộc rồi!
            </motion.div>

            {/* 3D flip container */}
            <div
              className="relative w-full h-full"
              style={{
                transformStyle: 'preserve-3d',
                transition: 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
              }}
            >
              {/* FRONT */}
              <div
                className="absolute inset-0 rounded-3xl p-6 flex flex-col items-center justify-center overflow-hidden"
                style={{
                  backfaceVisibility: 'hidden',
                  background: `linear-gradient(135deg, ${accentColor}08, ${accentColor}15)`,
                  border: `2px solid ${accentColor}20`,
                  boxShadow: `0 16px 48px ${accentColor}15`,
                }}
              >
                {/* Decorative corner elements */}
                <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 rounded-tl-lg" style={{ borderColor: `${accentColor}25` }} />
                <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 rounded-br-lg" style={{ borderColor: `${accentColor}25` }} />

                {card.emoji && (
                  <motion.span
                    className="text-5xl mb-4"
                    animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    {card.emoji}
                  </motion.span>
                )}
                <h3 className="text-xl text-gray-800 text-center">{card.front}</h3>
                <p className="text-[10px] text-gray-400 mt-4">Chạm để lật thẻ</p>

                {/* Subtle shimmer */}
                <div
                  className="absolute inset-0 pointer-events-none rounded-3xl"
                  style={{
                    background: `linear-gradient(105deg, transparent 40%, ${accentColor}08 50%, transparent 60%)`,
                    animation: 'cdp-shimmer 4s ease-in-out infinite',
                  }}
                />
              </div>

              {/* BACK */}
              <div
                className="absolute inset-0 rounded-3xl p-6 flex flex-col overflow-hidden"
                style={{
                  backfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg)',
                  background: `linear-gradient(135deg, white, ${accentColor}06)`,
                  border: `2px solid ${accentColor}30`,
                  boxShadow: `0 16px 48px ${accentColor}15`,
                }}
              >
                {/* Top badge */}
                <div className="flex items-center gap-2 mb-3">
                  <div
                    className="w-8 h-8 rounded-xl flex items-center justify-center text-lg"
                    style={{ background: `${accentColor}15` }}
                  >
                    {card.emoji || '📝'}
                  </div>
                  <span className="text-xs text-gray-400">{card.front}</span>
                </div>

                {/* Answer content */}
                <div className="flex-1 flex items-center">
                  <p className="text-sm text-gray-700 whitespace-pre-line leading-relaxed">
                    {card.back}
                  </p>
                </div>

                {/* Hint badge */}
                {card.hint && (
                  <div
                    className="mt-3 flex items-center gap-1.5 px-3 py-1.5 rounded-xl self-start"
                    style={{ background: `${accentColor}10` }}
                  >
                    <Lightbulb size={11} style={{ color: accentColor }} />
                    <span className="text-[10px]" style={{ color: accentColor }}>
                      Gợi ý: {card.hint}
                    </span>
                  </div>
                )}

                <p className="text-[10px] text-gray-300 text-center mt-3">
                  ← Vuốt trái: xem lại &nbsp;|&nbsp; Vuốt phải: thuộc rồi →
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Hint toggle */}
      {!isFlipped && card.hint && (
        <motion.button
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          onClick={(e) => { e.stopPropagation(); setShowHint(h => !h); }}
          className="mt-4 flex items-center gap-1.5 text-[11px] px-3 py-1.5 rounded-xl border transition-all"
          style={{
            color: accentColor,
            borderColor: `${accentColor}25`,
            background: showHint ? `${accentColor}10` : 'transparent',
          }}
        >
          <Lightbulb size={12} />
          {showHint ? card.hint : 'Xem gợi ý'}
        </motion.button>
      )}

      {/* Navigation controls */}
      <div className="flex items-center gap-4 mt-5">
        <button
          onClick={goPrev}
          disabled={currentIndex === 0}
          className="w-10 h-10 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center disabled:opacity-30"
        >
          <ChevronLeft size={18} className="text-gray-500" />
        </button>

        <button
          onClick={() => setIsFlipped(f => !f)}
          className="w-10 h-10 rounded-xl flex items-center justify-center border transition-all"
          style={{ borderColor: `${accentColor}30`, background: `${accentColor}08` }}
        >
          <RotateCcw size={16} style={{ color: accentColor }} />
        </button>

        <button
          onClick={() => goNext()}
          className="w-10 h-10 rounded-xl flex items-center justify-center text-white"
          style={{ background: accentColor }}
        >
          <ChevronRight size={18} />
        </button>
      </div>

      {/* Keyboard shortcut hint */}
      <p className="text-[9px] text-gray-300 mt-3 text-center">
        Chạm thẻ = lật &nbsp;|&nbsp; Vuốt trái/phải = chuyển thẻ
      </p>
    </div>
  );
}