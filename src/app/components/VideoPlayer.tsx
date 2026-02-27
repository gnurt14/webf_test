import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, Volume2, VolumeX, Maximize2, ChevronDown, ChevronUp, CheckCircle2, Clock } from 'lucide-react';
import type { VideoContent } from '../data';

interface VideoPlayerProps {
  video: VideoContent;
  accentColor: string;
  gradient: string;
  onComplete: () => void;
}

export function VideoPlayer({ video, accentColor, gradient, onComplete }: VideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  const [hasWatched, setHasWatched] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const duration = video.durationSec;
  const progress = (currentTime / duration) * 100;

  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setCurrentTime(t => {
          const next = t + 1;
          if (next >= duration) {
            setIsPlaying(false);
            setHasWatched(true);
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

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const pct = x / rect.width;
    setCurrentTime(Math.floor(pct * duration));
  };

  const togglePlay = () => setIsPlaying(p => !p);

  return (
    <div className="flex flex-col">
      {/* Video viewport */}
      <div className="relative rounded-2xl overflow-hidden bg-black aspect-[9/14] max-h-[400px]">
        {/* Thumbnail / mock video frame */}
        <img
          src={video.thumbnailUrl}
          alt="Video thumbnail"
          className="w-full h-full object-cover"
          style={{ filter: isPlaying ? 'brightness(0.85)' : 'brightness(0.7)' }}
        />

        {/* Animated overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />

        {/* "Live" indicator when playing */}
        {isPlaying && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute top-4 left-4 flex items-center gap-1.5 bg-black/40 backdrop-blur-sm px-2.5 py-1 rounded-full"
          >
            <motion.div
              className="w-2 h-2 rounded-full bg-red-500"
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            />
            <span className="text-[10px] text-white">Đang phát</span>
          </motion.div>
        )}

        {/* Duration badge */}
        <div className="absolute top-4 right-4 bg-black/40 backdrop-blur-sm px-2.5 py-1 rounded-full flex items-center gap-1">
          <Clock size={10} className="text-white/70" />
          <span className="text-[10px] text-white/80">{formatTime(duration)}</span>
        </div>

        {/* Center play/pause button */}
        <motion.button
          onClick={togglePlay}
          className="absolute inset-0 flex items-center justify-center z-10"
          whileTap={{ scale: 0.95 }}
        >
          <AnimatePresence mode="wait">
            {!isPlaying ? (
              <motion.div
                key="play"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 300 }}
                className="w-16 h-16 rounded-full flex items-center justify-center shadow-2xl"
                style={{ background: accentColor }}
              >
                <Play size={28} className="text-white ml-1" fill="white" />
              </motion.div>
            ) : (
              <motion.div
                key="pause"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 0.9 }}
                exit={{ scale: 0, opacity: 0 }}
                className="w-12 h-12 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity"
              >
                <Pause size={22} className="text-white" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>

        {/* Bottom controls */}
        <div className="absolute bottom-0 left-0 right-0 p-3 z-10">
          {/* Progress bar */}
          <div
            className="w-full h-1.5 bg-white/20 rounded-full cursor-pointer mb-2 overflow-hidden"
            onClick={handleSeek}
          >
            <motion.div
              className="h-full rounded-full relative"
              style={{ width: `${progress}%`, background: accentColor }}
              transition={{ duration: 0.3 }}
            >
              {/* Glowing dot */}
              <div
                className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-white border-2"
                style={{ borderColor: accentColor, boxShadow: `0 0 8px ${accentColor}` }}
              />
            </motion.div>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-[10px] text-white/70">
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={(e) => { e.stopPropagation(); setIsMuted(m => !m); }}
                className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center"
              >
                {isMuted ? <VolumeX size={13} className="text-white/70" /> : <Volume2 size={13} className="text-white/70" />}
              </button>
              <button className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center">
                <Maximize2 size={12} className="text-white/70" />
              </button>
            </div>
          </div>
        </div>

        {/* Completion overlay */}
        <AnimatePresence>
          {hasWatched && !isPlaying && currentTime >= duration && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center z-20"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring' }}
              >
                <CheckCircle2 size={48} className="text-emerald-400 mb-2" />
              </motion.div>
              <p className="text-white text-sm">Xem xong!</p>
              <button
                onClick={() => { setCurrentTime(0); setIsPlaying(true); setHasWatched(false); }}
                className="mt-3 text-xs text-white/70 bg-white/15 px-4 py-1.5 rounded-full"
              >
                Xem lại
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Animated waveform bars (visible when playing) */}
        {isPlaying && (
          <div className="absolute bottom-16 left-1/2 -translate-x-1/2 flex items-end gap-[2px]">
            {Array.from({ length: 20 }).map((_, i) => (
              <motion.div
                key={i}
                className="w-[2px] rounded-full bg-white/30"
                animate={{
                  height: [4 + Math.random() * 8, 8 + Math.random() * 16, 4 + Math.random() * 8],
                }}
                transition={{
                  duration: 0.4 + Math.random() * 0.3,
                  repeat: Infinity,
                  delay: i * 0.05,
                }}
              />
            ))}
          </div>
        )}
      </div>

      {/* Key Points */}
      <div className="mt-4">
        <h4 className="text-sm text-gray-700 mb-2 flex items-center gap-1.5">
          <span className="text-lg">🎯</span> Điểm chính
        </h4>
        <div className="space-y-1.5">
          {video.keyPoints.map((point, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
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
        <span className="text-gray-500 flex items-center gap-1.5">
          📝 Transcript
        </span>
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
                {video.transcript}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Complete button */}
      {hasWatched && (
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
