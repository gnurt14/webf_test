import React from 'react';
import { motion } from 'motion/react';

interface MascotBuddyProps {
  mood: 'happy' | 'excited' | 'sleeping' | 'thinking' | 'cheering';
  size?: number;
  message?: string;
  auraColor?: string;
}

export function MascotBuddy({ mood, size = 100, message, auraColor }: MascotBuddyProps) {
  const scale = size / 100;

  // Eye states based on mood
  const getEyes = () => {
    switch (mood) {
      case 'sleeping':
        return (
          <>
            {/* Closed eyes - zzz */}
            <path d="M32 48 Q36 44, 40 48" stroke="#1a365d" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <path d="M60 48 Q64 44, 68 48" stroke="#1a365d" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          </>
        );
      case 'excited':
        return (
          <>
            {/* Star eyes */}
            <circle cx="36" cy="46" r="5" fill="#1a365d" />
            <circle cx="64" cy="46" r="5" fill="#1a365d" />
            <circle cx="34" cy="44" r="1.5" fill="white" />
            <circle cx="62" cy="44" r="1.5" fill="white" />
            <circle cx="37" cy="47" r="1" fill="white" />
            <circle cx="65" cy="47" r="1" fill="white" />
          </>
        );
      case 'cheering':
        return (
          <>
            {/* Happy squint eyes */}
            <path d="M30 46 Q36 40, 42 46" stroke="#1a365d" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <path d="M58 46 Q64 40, 70 46" stroke="#1a365d" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          </>
        );
      default:
        return (
          <>
            {/* Normal cute eyes */}
            <circle cx="36" cy="46" r="4.5" fill="#1a365d" />
            <circle cx="64" cy="46" r="4.5" fill="#1a365d" />
            <circle cx="34" cy="44" r="1.8" fill="white" />
            <circle cx="62" cy="44" r="1.8" fill="white" />
          </>
        );
    }
  };

  const getMouth = () => {
    switch (mood) {
      case 'sleeping':
        return <ellipse cx="50" cy="58" rx="3" ry="2" fill="#ff8fab" />;
      case 'excited':
        return <path d="M42 56 Q50 66, 58 56" fill="#ff6b8a" stroke="none" />;
      case 'cheering':
        return (
          <>
            <path d="M42 55 Q50 64, 58 55" fill="#ff6b8a" stroke="none" />
            <ellipse cx="28" cy="52" rx="4" ry="2.5" fill="#ffb3c6" opacity="0.6" />
            <ellipse cx="72" cy="52" rx="4" ry="2.5" fill="#ffb3c6" opacity="0.6" />
          </>
        );
      case 'thinking':
        return <ellipse cx="52" cy="58" rx="3.5" ry="3" fill="#ff8fab" />;
      default:
        return <path d="M44 56 Q50 62, 56 56" stroke="#1a365d" strokeWidth="2" fill="none" strokeLinecap="round" />;
    }
  };

  return (
    <div className="relative inline-flex flex-col items-center">
      {message && (
        <motion.div
          initial={{ opacity: 0, y: 5, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.3, type: 'spring', stiffness: 300 }}
          className="relative mb-1 bg-white rounded-2xl px-3 py-1.5 shadow-lg max-w-[180px]"
          style={{ boxShadow: '0 4px 20px rgba(0,60,120,0.12)' }}
        >
          <p className="text-[11px] text-gray-700 text-center">{message}</p>
          {/* Speech bubble tail */}
          <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-white rotate-45 rounded-sm" />
        </motion.div>
      )}
      <motion.svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        animate={
          mood === 'excited' || mood === 'cheering'
            ? { y: [0, -4, 0] }
            : mood === 'sleeping'
            ? { rotate: [0, 3, 0, -3, 0] }
            : mood === 'thinking'
            ? { y: [0, -2, 0] }
            : { y: [0, -3, 0] }
        }
        transition={{
          duration: mood === 'sleeping' ? 3 : 2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <defs>
          <linearGradient id="owl-body" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0080d4" />
            <stop offset="100%" stopColor="#004e8c" />
          </linearGradient>
          <linearGradient id="owl-belly" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#e0f2fe" />
            <stop offset="100%" stopColor="#bae6fd" />
          </linearGradient>
          <radialGradient id="owl-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={auraColor || '#38bdf8'} stopOpacity="0.3" />
            <stop offset="100%" stopColor={auraColor || '#0284c7'} stopOpacity="0" />
          </radialGradient>
          <linearGradient id="owl-hat" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fbbf24" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
        </defs>

        {/* ═══ MYSTIC AURA ═══ */}
        {auraColor && (
          <>
            <motion.circle
              cx="50" cy="55" r="44"
              fill="none" stroke={auraColor} strokeWidth="0.8"
              opacity="0.15"
              animate={{ r: [44, 47, 44], opacity: [0.1, 0.2, 0.1] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.circle
              cx="50" cy="55" r="48"
              fill="none" stroke={auraColor} strokeWidth="0.4"
              opacity="0.08"
              animate={{ r: [48, 52, 48], opacity: [0.05, 0.12, 0.05] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            />
            {/* Tiny orbiting particles */}
            {[0, 1, 2].map(i => (
              <motion.circle
                key={`aura-p-${i}`}
                cx="50" cy="10"
                r="1.2"
                fill={auraColor}
                opacity="0.5"
                animate={{ rotate: [i * 120, i * 120 + 360] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
                style={{ transformOrigin: '50px 55px' }}
              />
            ))}
          </>
        )}

        {/* Glow effect */}
        <circle cx="50" cy="55" r="40" fill="url(#owl-glow)" />

        {/* Body */}
        <ellipse cx="50" cy="60" rx="28" ry="30" fill="url(#owl-body)" />
        
        {/* Belly */}
        <ellipse cx="50" cy="65" rx="18" ry="18" fill="url(#owl-belly)" />

        {/* Graduation cap / brain hat */}
        <rect x="30" y="22" width="40" height="5" rx="2" fill="url(#owl-hat)" />
        <polygon points="50,14 35,25 65,25" fill="url(#owl-hat)" />
        <circle cx="50" cy="14" r="2.5" fill="#fbbf24" />
        {/* Tassel */}
        <line x1="50" y1="14" x2="68" y2="20" stroke="#f59e0b" strokeWidth="1.5" />
        <circle cx="68" cy="20" r="2" fill="#f59e0b" />

        {/* Face area */}
        <ellipse cx="50" cy="48" rx="22" ry="16" fill="#e0f2fe" opacity="0.9" />

        {/* Eye circles */}
        <circle cx="36" cy="46" r="9" fill="white" stroke="#bae6fd" strokeWidth="1" />
        <circle cx="64" cy="46" r="9" fill="white" stroke="#bae6fd" strokeWidth="1" />

        {/* Eyes (dynamic) */}
        {getEyes()}

        {/* Beak */}
        <polygon points="47,52 53,52 50,56" fill="#fbbf24" />

        {/* Mouth (dynamic) */}
        {getMouth()}

        {/* Wings */}
        {(mood === 'cheering' || mood === 'excited') ? (
          <>
            <motion.ellipse
              cx="20" cy="55" rx="8" ry="16"
              fill="#0077b6"
              animate={{ rotate: [-20, -35, -20] }}
              transition={{ duration: 0.4, repeat: Infinity }}
              style={{ transformOrigin: '24px 65px' }}
            />
            <motion.ellipse
              cx="80" cy="55" rx="8" ry="16"
              fill="#0077b6"
              animate={{ rotate: [20, 35, 20] }}
              transition={{ duration: 0.4, repeat: Infinity }}
              style={{ transformOrigin: '76px 65px' }}
            />
          </>
        ) : (
          <>
            <ellipse cx="22" cy="60" rx="7" ry="14" fill="#0077b6" />
            <ellipse cx="78" cy="60" rx="7" ry="14" fill="#0077b6" />
          </>
        )}

        {/* Feet */}
        <ellipse cx="40" cy="88" rx="8" ry="4" fill="#fbbf24" />
        <ellipse cx="60" cy="88" rx="8" ry="4" fill="#fbbf24" />

        {/* Sleeping Zzz */}
        {mood === 'sleeping' && (
          <>
            <motion.text
              x="70" y="32"
              fontSize="10" fill="#0066b3" opacity="0.6"
              animate={{ y: [32, 26], opacity: [0.6, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >z</motion.text>
            <motion.text
              x="76" y="24"
              fontSize="8" fill="#0066b3" opacity="0.4"
              animate={{ y: [24, 18], opacity: [0.4, 0] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
            >z</motion.text>
          </>
        )}

        {/* Thinking bubble */}
        {mood === 'thinking' && (
          <>
            <circle cx="78" cy="30" r="3" fill="#e0f2fe" />
            <circle cx="82" cy="24" r="2" fill="#e0f2fe" />
            <circle cx="84" cy="18" r="1.5" fill="#e0f2fe" />
          </>
        )}
      </motion.svg>
    </div>
  );
}