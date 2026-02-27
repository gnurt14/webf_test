import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, SkipBack, SkipForward, ChevronDown, ChevronUp, CheckCircle2, Headphones } from 'lucide-react';
import type { AudioContent } from '../data';

interface AudioPlayerProps {
  audio: AudioContent;
  accentColor: string;
  gradient: string;
  onComplete: () => void;
  title: string;
}

// Generate deterministic waveform bars
const WAVE_BARS = Array.from({ length: 48 }, (_, i) => {
  const seed = Math.sin(i * 0.7 + 1.2) * 0.5 + 0.5;
  return 8 + seed * 32;
});

export function AudioPlayer({ audio, accentColor, gradient, title, onComplete }: AudioPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [showTranscript, setShowTranscript] = useState(false);
  const [hasCompleted, setHasCompleted] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const duration = audio.durationSec;
  const progress = (currentTime / duration) * 100;
  const currentBar = Math.floor((currentTime / duration) * WAVE_BARS.length);

  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setCurrentTime(t => {
          const next = t + 1;
          if (next >= duration) {
            setIsPlaying(false);
            setHasCompleted(true);
            if (intervalRef.current) clearInterval(intervalRef.current);
            return duration;
          }
          return next;
        });
      }, 1000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [isPlaying, duration]);

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return `${m}:${sec.toString().padStart(2, '0')}`;
  };

  const handleSeekBar = (barIndex: number) => {
    const newTime = Math.floor((barIndex / WAVE_BARS.length) * duration);
    setCurrentTime(newTime);
  };

  const skip = (delta: number) => {
    setCurrentTime(t => Math.max(0, Math.min(duration, t + delta)));
  };

  const moodGradients: Record<string, string> = {
    calm: 'from-emerald-50 via-teal-50 to-sky-50',
    energetic: 'from-amber-50 via-orange-50 to-rose-50',
  };
  const moodBg = moodGradients[audio.mood || 'calm'] || moodGradients.calm;

  return (
    <div className="flex flex-col">
      {/* Audio player card */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className={`rounded-3xl p-5 bg-gradient-to-br ${moodBg} border border-gray-100 relative overflow-hidden`}
      >
        {/* Background ambient animation */}
        {isPlaying && (
          <>
            <motion.div
              className="absolute -top-12 -right-12 w-32 h-32 rounded-full opacity-20"
              style={{ background: accentColor }}
              animate={{ scale: [1, 1.3, 1], opacity: [0.1, 0.25, 0.1] }}
              transition={{ duration: 4, repeat: Infinity }}
            />
            <motion.div
              className="absolute -bottom-8 -left-8 w-24 h-24 rounded-full opacity-15"
              style={{ background: accentColor }}
              animate={{ scale: [1, 1.2, 1], opacity: [0.08, 0.2, 0.08] }}
              transition={{ duration: 5, repeat: Infinity, delay: 1 }}
            />
          </>
        )}

        {/* Header */}
        <div className="flex items-center gap-3 mb-5 relative z-10">
          <motion.div
            className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-md"
            style={{ background: `linear-gradient(135deg, ${accentColor}, ${accentColor}cc)` }}
            animate={isPlaying ? { scale: [1, 1.05, 1] } : {}}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Headphones size={24} className="text-white" />
          </motion.div>
          <div>
            <h4 className="text-sm text-gray-800">{title}</h4>
            <p className="text-[10px] text-gray-400 mt-0.5">{formatTime(duration)} &middot; {audio.mood === 'calm' ? '🧘 Thư giãn' : '⚡ Năng lượng'}</p>
          </div>
        </div>

        {/* Waveform visualization */}
        <div className="relative z-10 flex items-end justify-center gap-[2px] h-12 mb-4 px-1">
          {WAVE_BARS.map((height, i) => {
            const isPast = i <= currentBar;
            const isCurrent = i === currentBar;
            return (
              <motion.div
                key={i}
                className="rounded-full cursor-pointer flex-1 min-w-[3px] max-w-[5px] transition-colors duration-150"
                style={{
                  height: isPlaying && isCurrent ? undefined : height,
                  background: isPast ? accentColor : `${accentColor}20`,
                  opacity: isPast ? (isCurrent ? 1 : 0.7) : 0.4,
                }}
                animate={isPlaying && isCurrent ? { height: [height * 0.6, height, height * 0.8] } : {}}
                transition={isPlaying && isCurrent ? { duration: 0.3, repeat: Infinity } : {}}
                onClick={() => handleSeekBar(i)}
              />
            );
          })}
        </div>

        {/* Time display */}
        <div className="flex items-center justify-between mb-4 relative z-10">
          <span className="text-[11px] text-gray-500">{formatTime(currentTime)}</span>
          <span className="text-[11px] text-gray-400">{formatTime(duration)}</span>
        </div>

        {/* Playback controls */}
        <div className="flex items-center justify-center gap-5 relative z-10">
          <button
            onClick={() => skip(-15)}
            className="w-10 h-10 rounded-xl bg-white/60 border border-gray-100 flex items-center justify-center active:scale-90 transition-transform"
          >
            <SkipBack size={16} className="text-gray-500" />
          </button>

          <motion.button
            onClick={() => setIsPlaying(p => !p)}
            className="w-14 h-14 rounded-full flex items-center justify-center shadow-lg text-white active:scale-90 transition-transform"
            style={{ background: accentColor, boxShadow: `0 8px 24px ${accentColor}40` }}
            whileTap={{ scale: 0.9 }}
          >
            {isPlaying ? <Pause size={24} /> : <Play size={24} className="ml-0.5" />}
          </motion.button>

          <button
            onClick={() => skip(15)}
            className="w-10 h-10 rounded-xl bg-white/60 border border-gray-100 flex items-center justify-center active:scale-90 transition-transform"
          >
            <SkipForward size={16} className="text-gray-500" />
          </button>
        </div>

        {/* Speed control */}
        <div className="flex items-center justify-center gap-2 mt-3 relative z-10">
          {['0.5x', '1x', '1.5x', '2x'].map(speed => (
            <button
              key={speed}
              className={`text-[10px] px-2.5 py-1 rounded-full border transition-all ${
                speed === '1x'
                  ? 'text-white border-transparent'
                  : 'text-gray-400 border-gray-200 bg-white/50'
              }`}
              style={speed === '1x' ? { background: accentColor, borderColor: accentColor } : {}}
            >
              {speed}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Key Points */}
      <div className="mt-5">
        <h4 className="text-sm text-gray-700 mb-2 flex items-center gap-1.5">
          <span className="text-lg">💡</span> Điểm chính
        </h4>
        <div className="space-y-1.5">
          {audio.keyPoints.map((point, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + i * 0.08 }}
              className="flex items-start gap-2 p-2.5 rounded-xl bg-gray-50 border border-gray-100"
            >
              <div
                className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 text-[10px] text-white mt-0.5"
                style={{ background: accentColor }}
              >
                {i + 1}
              </div>
              <p className="text-xs text-gray-600 leading-relaxed">{point}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Transcript toggle */}
      <button
        onClick={() => setShowTranscript(s => !s)}
        className="mt-4 flex items-center gap-1.5 text-xs px-3 py-2 rounded-xl border border-gray-100 bg-gray-50 w-full justify-between"
      >
        <span className="text-gray-500 flex items-center gap-1.5">📝 Transcript đầy đủ</span>
        {showTranscript ? <ChevronUp size={14} className="text-gray-400" /> : <ChevronDown size={14} className="text-gray-400" />}
      </button>

      <AnimatePresence>
        {showTranscript && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="mt-2 p-4 rounded-xl bg-gray-50 border border-gray-100">
              <p className="text-xs text-gray-600 whitespace-pre-line leading-relaxed">
                {audio.transcript}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Complete button */}
      {hasCompleted && (
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          onClick={onComplete}
          className="mt-4 w-full py-3 rounded-2xl text-white text-sm flex items-center justify-center gap-2"
          style={{ background: accentColor }}
        >
          <CheckCircle2 size={16} />
          Hoàn thành bài học
        </motion.button>
      )}
    </div>
  );
}
