import React, { useState, useCallback, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { ChevronRight, Rocket, Zap, Brain, Flame, Check, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { categories } from '../data';
import { useApp } from '../context/AppContext';

/* ═══════════════════════════════════════════════════════
   SHARED COMPONENTS
   ═══════════════════════════════════════════════════════ */

/* ── Owl avatar (chat header + bubbles) ── */
function OwlAvatar({ size = 36 }: { size?: number }) {
  return (
    <div
      className="rounded-full flex-shrink-0 flex items-center justify-center overflow-hidden"
      style={{
        width: size, height: size,
        background: 'linear-gradient(135deg, #0091d9 0%, #004e8c 100%)',
        boxShadow: '0 2px 8px rgba(0,102,179,0.25)',
      }}
    >
      <svg viewBox="0 0 200 200" width={size * 0.78} height={size * 0.78} fill="none">
        <ellipse cx="100" cy="115" rx="42" ry="48" fill="url(#oaBody)" />
        <ellipse cx="100" cy="128" rx="24" ry="26" fill="#e0f2fe" />
        <path d="M65 74c-3-15-1-27 7-34 2 10 0 22-7 34z" fill="#38bdf8" />
        <path d="M135 74c3-15 1-27-7-34-2 10 0 22 7 34z" fill="#38bdf8" />
        <ellipse cx="82" cy="98" rx="14" ry="15" fill="white" />
        <ellipse cx="118" cy="98" rx="14" ry="15" fill="white" />
        <circle cx="85" cy="98" r="8" fill="#1a1a2e" />
        <circle cx="88" cy="95" r="3" fill="white" opacity="0.9" />
        <circle cx="121" cy="98" r="8" fill="#1a1a2e" />
        <circle cx="124" cy="95" r="3" fill="white" opacity="0.9" />
        <path d="M93 112l7 8 7-8" fill="#ffb347" />
        <circle cx="66" cy="108" r="5" fill="#ff6b8a" opacity="0.2" />
        <circle cx="134" cy="108" r="5" fill="#ff6b8a" opacity="0.2" />
        <polygon points="100,60 62,75 100,84 138,75" fill="#003d6b" />
        <rect x="90" y="77" width="20" height="7" rx="2" fill="#002244" />
        <path d="M100 60c0 0 18 8 22 17" stroke="#fbbf24" strokeWidth="2" fill="none" strokeLinecap="round" />
        <circle cx="122" cy="77" r="3.5" fill="#fbbf24" />
        <defs>
          <linearGradient id="oaBody" x1="100" y1="67" x2="100" y2="163" gradientUnits="userSpaceOnUse">
            <stop stopColor="#0091d9" /><stop offset="1" stopColor="#004e8c" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

/* ── Full mascot for welcome screen ── */
function FullMascot() {
  return (
    <div className="relative w-40 h-40 flex items-center justify-center" style={{ animation: 'mascotFloat 3s ease-in-out infinite' }}>
      <svg viewBox="0 0 200 200" width="160" height="160" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="100" cy="188" rx="40" ry="7" fill="url(#mShadow)" opacity="0.35" />
        <ellipse cx="100" cy="118" rx="46" ry="52" fill="url(#mBody)" />
        <ellipse cx="100" cy="118" rx="46" ry="52" fill="url(#mBodyShine)" opacity="0.3" />
        <ellipse cx="100" cy="132" rx="28" ry="30" fill="url(#mBelly)" />
        <path d="M62 72c-4-18-2-32 8-40 2 12 0 26-8 40z" fill="url(#mEarL)" />
        <path d="M64 74c-2-12 0-22 6-30 1 8 0 20-6 30z" fill="#fbbf24" opacity="0.3" />
        <path d="M138 72c4-18 2-32-8-40-2 12 0 26 8 40z" fill="url(#mEarR)" />
        <path d="M136 74c2-12 0-22-6-30-1 8 0 20 6 30z" fill="#fbbf24" opacity="0.3" />
        {/* Wings */}
        <g style={{ animation: 'wingWaveL 1.8s ease-in-out infinite', transformOrigin: '60px 110px' }}>
          <path d="M54 105c-18 4-32 16-34 32 10-8 22-16 36-20z" fill="url(#mWingL)" />
        </g>
        <g style={{ animation: 'wingHoldR 2.5s ease-in-out infinite', transformOrigin: '140px 110px' }}>
          <path d="M146 105c18 4 32 16 34 32-10-8-22-16-36-20z" fill="url(#mWingR)" />
          {/* Lightbulb */}
          <g style={{ animation: 'bulbGlow 2s ease-in-out infinite alternate' }}>
            <circle cx="176" cy="122" r="16" fill="#fbbf24" opacity="0.15" />
            <circle cx="176" cy="118" r="10" fill="url(#mBulb)" />
            <circle cx="176" cy="118" r="10" fill="white" opacity="0.25" />
            <rect x="172" y="127" width="8" height="5" rx="1" fill="#e5e7eb" />
            <path d="M173 116c1-2 2-3 3-2s2 2 3 0" stroke="#fbbf24" strokeWidth="1.2" fill="none" strokeLinecap="round" />
            <line x1="176" y1="104" x2="176" y2="100" stroke="#fbbf24" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
            <line x1="188" y1="110" x2="191" y2="107" stroke="#fbbf24" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
            <line x1="164" y1="110" x2="161" y2="107" stroke="#fbbf24" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
          </g>
        </g>
        {/* Eyes */}
        <ellipse cx="82" cy="100" rx="16" ry="17" fill="white" />
        <g style={{ animation: 'eyeLook 4s ease-in-out infinite' }}>
          <circle cx="85" cy="100" r="9" fill="#1a1a2e" />
          <circle cx="88" cy="96" r="3.5" fill="white" opacity="0.95" />
          <circle cx="82" cy="103" r="1.8" fill="white" opacity="0.4" />
        </g>
        <ellipse cx="82" cy="100" rx="16" ry="17" fill="url(#mBody)" style={{ animation: 'blink 3.5s ease-in-out infinite', transformOrigin: '82px 100px' }} />
        <ellipse cx="118" cy="100" rx="16" ry="17" fill="white" />
        <g style={{ animation: 'eyeLook 4s ease-in-out infinite' }}>
          <circle cx="121" cy="100" r="9" fill="#1a1a2e" />
          <circle cx="124" cy="96" r="3.5" fill="white" opacity="0.95" />
          <circle cx="118" cy="103" r="1.8" fill="white" opacity="0.4" />
        </g>
        <ellipse cx="118" cy="100" rx="16" ry="17" fill="url(#mBody)" style={{ animation: 'blink 3.5s ease-in-out infinite', transformOrigin: '118px 100px' }} />
        {/* Beak */}
        <path d="M93 114l7 9 7-9" fill="url(#mBeak)" />
        <path d="M92 124c4 4 12 4 16 0" stroke="#004e8c" strokeWidth="1.2" strokeLinecap="round" fill="none" opacity="0.12" />
        {/* Cheeks */}
        <ellipse cx="64" cy="114" rx="8" ry="5" fill="#ff6b8a" opacity="0.18" transform="rotate(-10 64 114)" />
        <ellipse cx="136" cy="114" rx="8" ry="5" fill="#ff6b8a" opacity="0.18" transform="rotate(10 136 114)" />
        {/* Graduation cap */}
        <polygon points="100,58 56,75 100,86 144,75" fill="url(#mCap)" />
        <rect x="88" y="78" width="24" height="8" rx="2" fill="#003d6b" />
        <circle cx="100" cy="58" r="3" fill="#003d6b" />
        <path d="M100 58c0 0 22 10 26 20" stroke="#fbbf24" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <circle cx="126" cy="78" r="4" fill="#fbbf24" />
        <path d="M124 82l-2 6M126 82l0 7M128 82l2 6" stroke="#fbbf24" strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
        {/* Feet */}
        <g><ellipse cx="85" cy="168" rx="12" ry="5" fill="#ff8c42" /><circle cx="76" cy="170" r="3" fill="#ff8c42" /><circle cx="82" cy="172" r="3" fill="#ff8c42" /><circle cx="88" cy="172" r="3" fill="#ff8c42" /></g>
        <g><ellipse cx="115" cy="168" rx="12" ry="5" fill="#ff8c42" /><circle cx="112" cy="172" r="3" fill="#ff8c42" /><circle cx="118" cy="172" r="3" fill="#ff8c42" /><circle cx="124" cy="170" r="3" fill="#ff8c42" /></g>
        {/* Orbiting sparkles */}
        <g style={{ animation: 'orbit1 6s linear infinite' }}><g transform="translate(100,110)"><circle cx="0" cy="-75" r="3" fill="#fbbf24" style={{ animation: 'sparkPulse 1.5s ease-in-out infinite' }} /></g></g>
        <g style={{ animation: 'orbit2 8s linear infinite' }}><g transform="translate(100,110)"><circle cx="0" cy="-68" r="2.5" fill="#38bdf8" style={{ animation: 'sparkPulse 2s ease-in-out infinite 0.5s' }} /></g></g>
        <g style={{ animation: 'orbit3 7s linear infinite reverse' }}><g transform="translate(100,110)"><circle cx="0" cy="-72" r="2" fill="#a78bfa" style={{ animation: 'sparkPulse 1.8s ease-in-out infinite 1s' }} /></g></g>
        {/* Floating items */}
        <g style={{ animation: 'floatItem1 3s ease-in-out infinite' }}>
          <rect x="22" y="82" width="14" height="11" rx="2" fill="#38bdf8" />
          <rect x="23" y="83.5" width="11" height="2.5" rx="0.8" fill="white" opacity="0.3" />
        </g>
        <g style={{ animation: 'floatItem2 3.5s ease-in-out infinite 0.5s' }}>
          <path d="M30 50l3-6 3 6-6-3h6z" fill="#fbbf24" opacity="0.7" />
        </g>
        <g style={{ animation: 'floatItem3 2.8s ease-in-out infinite 1s' }}>
          <path d="M168 60l-4 6h5l-4 7 2-5h-4l5-8z" fill="#f59e0b" opacity="0.6" />
        </g>
        <defs>
          <linearGradient id="mBody" x1="100" y1="66" x2="100" y2="170" gradientUnits="userSpaceOnUse"><stop stopColor="#0091d9" /><stop offset="0.4" stopColor="#0077c2" /><stop offset="1" stopColor="#004e8c" /></linearGradient>
          <radialGradient id="mBodyShine" cx="0.32" cy="0.2" r="0.65"><stop stopColor="white" /><stop offset="1" stopColor="white" stopOpacity="0" /></radialGradient>
          <linearGradient id="mBelly" x1="100" y1="102" x2="100" y2="162" gradientUnits="userSpaceOnUse"><stop stopColor="#e0f2fe" /><stop offset="1" stopColor="#bfdbfe" /></linearGradient>
          <linearGradient id="mEarL" x1="62" y1="32" x2="70" y2="72" gradientUnits="userSpaceOnUse"><stop stopColor="#38bdf8" /><stop offset="1" stopColor="#0066b3" /></linearGradient>
          <linearGradient id="mEarR" x1="138" y1="32" x2="130" y2="72" gradientUnits="userSpaceOnUse"><stop stopColor="#38bdf8" /><stop offset="1" stopColor="#0066b3" /></linearGradient>
          <linearGradient id="mWingL" x1="20" y1="105" x2="54" y2="137" gradientUnits="userSpaceOnUse"><stop stopColor="#0080d4" /><stop offset="1" stopColor="#003d6b" /></linearGradient>
          <linearGradient id="mWingR" x1="180" y1="105" x2="146" y2="137" gradientUnits="userSpaceOnUse"><stop stopColor="#0080d4" /><stop offset="1" stopColor="#003d6b" /></linearGradient>
          <linearGradient id="mBeak" x1="100" y1="114" x2="100" y2="123" gradientUnits="userSpaceOnUse"><stop stopColor="#ffb347" /><stop offset="1" stopColor="#ff8c42" /></linearGradient>
          <linearGradient id="mCap" x1="100" y1="58" x2="100" y2="86" gradientUnits="userSpaceOnUse"><stop stopColor="#004e8c" /><stop offset="1" stopColor="#001d3d" /></linearGradient>
          <linearGradient id="mBulb" x1="176" y1="108" x2="176" y2="128" gradientUnits="userSpaceOnUse"><stop stopColor="#fef3c7" /><stop offset="1" stopColor="#fbbf24" /></linearGradient>
          <radialGradient id="mShadow" cx="0.5" cy="0.5" r="0.5"><stop stopColor="#004e8c" stopOpacity="0.3" /><stop offset="1" stopColor="#004e8c" stopOpacity="0" /></radialGradient>
        </defs>
      </svg>
    </div>
  );
}

/* ── Confetti burst ── */
function ConfettiBurst({ x, y }: { x: number; y: number }) {
  const colors = ['#fbbf24', '#38bdf8', '#a78bfa', '#f472b6', '#34d399', '#0066b3'];
  const particles = Array.from({ length: 10 }, (_, i) => {
    const angle = (i / 10) * 360;
    const dist = 25 + Math.random() * 20;
    return { dx: Math.cos((angle * Math.PI) / 180) * dist, dy: Math.sin((angle * Math.PI) / 180) * dist, color: colors[i % colors.length], size: 3 + Math.random() * 3, delay: Math.random() * 0.06 };
  });
  return (
    <div className="pointer-events-none fixed z-50" style={{ left: x, top: y }}>
      {particles.map((p, i) => (
        <motion.div key={i} initial={{ x: 0, y: 0, scale: 1, opacity: 1 }} animate={{ x: p.dx, y: p.dy, scale: 0, opacity: 0 }} transition={{ duration: 0.5, delay: p.delay, ease: 'easeOut' }} className="absolute rounded-full" style={{ width: p.size, height: p.size, background: p.color, marginLeft: -p.size / 2, marginTop: -p.size / 2 }} />
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   CHAT COMPONENTS
   ═══════════════════════════════════════════════════════ */

function TypingDots() {
  return (
    <div className="flex items-end gap-2 px-4">
      <OwlAvatar size={32} />
      <div className="bg-gray-100 rounded-2xl rounded-bl-md px-4 py-3 flex items-center gap-1">
        {[0, 1, 2].map(i => (
          <div key={i} className="w-[6px] h-[6px] rounded-full bg-gray-400" style={{ animation: 'typingBounce 1.2s ease-in-out infinite', animationDelay: `${i * 0.15}s` }} />
        ))}
      </div>
    </div>
  );
}

function BotBubble({ children, showAvatar = true, delay = 0 }: { children: React.ReactNode; showAvatar?: boolean; delay?: number }) {
  return (
    <motion.div initial={{ opacity: 0, y: 12, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay, type: 'spring', stiffness: 260, damping: 22 }} className="flex items-end gap-2 px-4">
      {showAvatar ? <OwlAvatar size={32} /> : <div className="w-8 flex-shrink-0" />}
      <div className="max-w-[82%]">{children}</div>
    </motion.div>
  );
}

function UserBubble({ text, delay = 0 }: { text: string; delay?: number }) {
  return (
    <motion.div initial={{ opacity: 0, y: 12, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay, type: 'spring', stiffness: 260, damping: 22 }} className="flex justify-end px-4">
      <div className="bg-gradient-to-br from-[#0066b3] to-[#0091d9] text-white rounded-2xl rounded-br-md px-4 py-2.5 text-[13px] max-w-[75%]" style={{ boxShadow: '0 2px 12px rgba(0,102,179,0.2)' }}>
        {text}
      </div>
    </motion.div>
  );
}

function CategoryGrid({ selected, onToggle, delay = 0 }: { selected: string[]; onToggle: (id: string, e: React.MouseEvent) => void; delay?: number }) {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay, type: 'spring', stiffness: 260, damping: 22 }} className="px-4 pl-12">
      <div className="grid grid-cols-2 gap-2">
        {categories.map((cat, i) => {
          const isSelected = selected.includes(cat.id);
          return (
            <motion.button
              key={cat.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: delay + 0.06 + i * 0.06, type: 'spring', stiffness: 220 }}
              onClick={(e) => onToggle(cat.id, e)}
              whileTap={{ scale: 0.95 }}
              className={`relative rounded-2xl overflow-hidden text-left transition-all duration-300 ${isSelected ? 'ring-2 ring-[#0066b3] ring-offset-1 shadow-lg shadow-sky-100/60' : 'border border-gray-100 shadow-sm'}`}
            >
              <div className="relative h-[72px] overflow-hidden">
                <img src={cat.image} alt={cat.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-500" style={isSelected ? { transform: 'scale(1.08)' } : {}} />
                <div className={`absolute inset-0 transition-all duration-300 ${isSelected ? 'bg-gradient-to-t from-[#003d6b]/80 via-[#0066b3]/35 to-transparent' : 'bg-gradient-to-t from-black/55 via-black/15 to-transparent'}`} />
                <motion.span animate={isSelected ? { y: [0, -2, 0] } : { y: 0 }} transition={{ duration: 1.5, repeat: isSelected ? Infinity : 0 }} className="absolute top-2 left-2.5 text-lg drop-shadow-lg">{cat.icon}</motion.span>
                <AnimatePresence>
                  {isSelected && (
                    <motion.div initial={{ scale: 0, rotate: -180 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0, rotate: 180 }} transition={{ type: 'spring', stiffness: 400, damping: 15 }} className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-white flex items-center justify-center shadow-md">
                      <Check size={12} className="text-[#0066b3]" strokeWidth={3} />
                    </motion.div>
                  )}
                </AnimatePresence>
                {isSelected && (
                  <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute inset-0 w-[35%] bg-gradient-to-r from-transparent via-white/15 to-transparent animate-shimmer-pass" style={{ animationDuration: '3s' }} />
                  </div>
                )}
              </div>
              <div className="px-2.5 py-2 bg-white">
                <p className="text-[11px] text-gray-800 truncate">{cat.name}</p>
                <p className="text-[9px] text-gray-400 truncate mt-0.5">{cat.totalLessons} bài học</p>
              </div>
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════
   MAIN COMPONENT
   ═══════════════════════════════════════════════════════ */
export function OnboardingPage() {
  const navigate = useNavigate();
  const { setOnboardingDone } = useApp();
  const [phase, setPhase] = useState(0); // 0 = welcome splash, 1 = chat
  const [chatStep, setChatStep] = useState(0);
  const [showTyping, setShowTyping] = useState(true);
  const [selected, setSelected] = useState<string[]>([]);
  const [confetti, setConfetti] = useState<{ id: number; x: number; y: number }[]>([]);
  const confettiId = useRef(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const scrollToBottom = useCallback(() => {
    requestAnimationFrame(() => {
      if (scrollRef.current) {
        scrollRef.current.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
      }
    });
  }, []);

  /* Chat message sequence when entering phase 1 */
  useEffect(() => {
    if (phase !== 1) return;
    setChatStep(0);
    setShowTyping(true);
    timerRef.current.forEach(t => clearTimeout(t));
    timerRef.current = [];

    const schedule = [
      { step: 1, delay: 600 },   // "Tuyệt vời!"
      { step: 2, delay: 1500 },  // "Chọn kỹ năng..."
      { step: 3, delay: 2400 },  // show grid, hide typing
    ];
    schedule.forEach(({ step, delay }) => {
      const t = setTimeout(() => {
        setChatStep(step);
        if (step === 3) setShowTyping(false);
        scrollToBottom();
      }, delay);
      timerRef.current.push(t);
    });
    return () => timerRef.current.forEach(t => clearTimeout(t));
  }, [phase, scrollToBottom]);

  useEffect(() => { scrollToBottom(); }, [selected, scrollToBottom]);

  const toggleCategory = useCallback((id: string, e: React.MouseEvent) => {
    const wasSelected = selected.includes(id);
    setSelected(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
    if (!wasSelected) {
      const cid = confettiId.current++;
      setConfetti(q => [...q, { id: cid, x: e.clientX, y: e.clientY }]);
      setTimeout(() => setConfetti(q => q.filter(c => c.id !== cid)), 700);
    }
  }, [selected]);

  const handleFinish = () => {
    setOnboardingDone(selected.length > 0 ? selected : categories.map(c => c.id));
    navigate('/');
  };

  const features = [
    { icon: Zap, color: 'from-amber-500 to-orange-500', shadow: 'shadow-amber-200/40', text: 'Bài học ngắn 5-10 phút', desc: 'Học mọi lúc mọi nơi' },
    { icon: Flame, color: 'from-[#0066b3] to-[#0091d9]', shadow: 'shadow-sky-200/40', text: 'Streak & XP tạo động lực', desc: 'Không bỏ ngày nào' },
    { icon: Brain, color: 'from-purple-500 to-indigo-500', shadow: 'shadow-purple-200/40', text: 'Quiz tương tác kiểm tra', desc: 'Nhớ lâu hơn 3x' },
  ];

  return (
    <div className="flex flex-col bg-white max-w-lg mx-auto overflow-hidden relative" style={{ height: '100dvh' }}>
      {/* Confetti */}
      {confetti.map(c => <ConfettiBurst key={c.id} x={c.x} y={c.y} />)}

      <AnimatePresence mode="wait">
        {/* ═══════════════════════════════════════════════
            PHASE 0: Welcome Splash Screen
            ═══════════════════════════════════════════════ */}
        {phase === 0 && (
          <motion.div
            key="welcome"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4 }}
            className="flex-1 flex flex-col overflow-hidden"
            style={{ height: '100dvh' }}
          >
            {/* Scrollable content area */}
            <div className="flex-1 flex flex-col items-center justify-center px-8 text-center relative overflow-hidden">
              {/* Background decorations */}
              <div className="absolute inset-0 bg-gradient-to-b from-sky-50/80 via-white to-blue-50/60" />
              <div className="absolute top-0 left-0 right-0 h-1/2 mesh-gradient-hero opacity-[0.04]" />
              <div className="absolute top-16 -left-16 w-48 h-48 rounded-full bg-sky-100/40 animate-morph-blob" />
              <div className="absolute bottom-24 -right-12 w-40 h-40 rounded-full bg-blue-100/30 animate-morph-blob" style={{ animationDelay: '-3s' }} />
              <div className="absolute top-1/3 right-8 w-20 h-20 rounded-full bg-amber-100/20 animate-float" />
              <div className="absolute inset-0 dot-pattern opacity-20" />

              {/* Floating emojis */}
              {['📚', '⚡', '🎯', '🧠', '✨'].map((emoji, i) => (
                <div key={i} className="absolute text-lg opacity-[0.12] animate-float-slow" style={{ top: `${15 + (i * 17) % 60}%`, left: `${8 + (i * 23) % 85}%`, animationDelay: `${i * 0.8}s` }}>
                  {emoji}
                </div>
              ))}

              {/* Mascot */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', delay: 0.2 }}
                className="relative mb-4"
              >
                <div className="absolute inset-0 scale-[1.8]" style={{ background: 'radial-gradient(circle, rgba(0,102,179,0.12) 0%, rgba(56,189,248,0.06) 40%, transparent 70%)' }} />
                <FullMascot />
              </motion.div>

              {/* Title */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-2xl text-gray-800 relative"
              >
                Chào mừng đến<br />
                <span className="text-gradient animate-text-gradient-flow inline-block" style={{ backgroundImage: 'linear-gradient(90deg, #004e8c, #0066b3, #0091d9, #38bdf8, #0066b3, #004e8c)' }}>
                  MicroLearn
                </span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-gray-400 text-sm mt-2 max-w-[280px] relative"
              >
                Chỉ 5-10 phút mỗi ngày, nâng cấp bản thân với những bài học micro hiệu quả
              </motion.p>

              {/* Feature cards */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="mt-6 space-y-2.5 w-full max-w-[300px] relative"
              >
                {features.map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.7 + i * 0.12, type: 'spring' }}
                    className="flex items-center gap-3 text-left bg-white rounded-2xl p-3 card-premium"
                  >
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center flex-shrink-0 shadow-lg ${item.shadow}`}>
                      <item.icon size={17} className="text-white" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[13px] text-gray-700 block">{item.text}</span>
                      <span className="text-[11px] text-gray-400">{item.desc}</span>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* Bottom CTA */}
            <div className="flex-shrink-0 px-6 pb-8 pt-3 relative">
              <div className="absolute -top-6 left-0 right-0 h-6 bg-gradient-to-t from-white to-transparent pointer-events-none" />
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.1 }}
                onClick={() => setPhase(1)}
                className="w-full py-4 rounded-2xl text-white text-sm bg-gradient-to-r from-[#0066b3] to-[#0091d9] active:scale-[0.98] transition-transform flex items-center justify-center gap-2 relative overflow-hidden"
                style={{ boxShadow: '0 8px 30px rgba(0,102,179,0.35), 0 2px 8px rgba(0,102,179,0.2)' }}
              >
                <div className="absolute inset-0 overflow-hidden">
                  <div className="absolute inset-0 w-[40%] bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer-pass" style={{ animationDuration: '4s' }} />
                </div>
                <span className="relative">Bắt đầu ngay</span>
                <ChevronRight size={16} className="relative" />
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* ═══════════════════════════════════════════════
            PHASE 1: Chat Interface
            ═══════════════════════════════════════════════ */}
        {phase === 1 && (
          <motion.div
            key="chat"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex-1 flex flex-col overflow-hidden"
            style={{ height: '100dvh' }}
          >
            {/* Chat header */}
            <div className="flex-shrink-0 relative z-20">
              <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-100/80 bg-white/90 backdrop-blur-sm">
                <OwlAvatar size={38} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <h1 className="text-[14px] text-gray-800">Hootie</h1>
                    <div className="w-2 h-2 rounded-full bg-emerald-400" style={{ boxShadow: '0 0 4px rgba(52,211,153,0.5)' }} />
                  </div>
                  <p className="text-[11px] text-gray-400">Bạn đồng hành MicroLearn</p>
                </div>
                <div className="flex items-center gap-1.5 bg-sky-50 rounded-full px-2.5 py-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#0066b3]" />
                  <span className="text-[10px] text-[#0066b3]">Bước 2/2</span>
                </div>
              </div>
            </div>

            {/* Chat messages area */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto py-4 space-y-3 relative" style={{ scrollBehavior: 'smooth' }}>
              {/* BG pattern */}
              <div className="absolute inset-0 pointer-events-none opacity-[0.02]" style={{ backgroundImage: 'radial-gradient(circle, #0066b3 1px, transparent 1px)', backgroundSize: '20px 20px' }} />

              {/* Timestamp */}
              <div className="text-center pb-1">
                <span className="text-[10px] text-gray-300 bg-white px-3 py-1 rounded-full border border-gray-100/60">Hôm nay</span>
              </div>

              {/* User message (from previous welcome) */}
              <UserBubble text="Mình sẵn sàng bắt đầu rồi! 🚀" delay={0.1} />

              {/* Bot greeting */}
              {chatStep >= 1 && (
                <BotBubble delay={0}>
                  <div className="bg-gray-100 rounded-2xl rounded-bl-md px-4 py-2.5">
                    <p className="text-[13px] text-gray-800">Tuyệt vời! 🎉</p>
                    <p className="text-[13px] text-gray-600 mt-1">Mình rất vui được đồng hành cùng bạn!</p>
                  </div>
                </BotBubble>
              )}

              {/* Bot ask interests */}
              {chatStep >= 2 && (
                <BotBubble showAvatar={false} delay={0}>
                  <div className="bg-gray-100 rounded-2xl rounded-bl-md px-4 py-2.5">
                    <p className="text-[13px] text-gray-600">Giờ hãy chọn những kỹ năng bạn muốn học nhé! Mình sẽ <span className="text-[#0066b3]">cá nhân hóa lộ trình</span> cho bạn ✨</p>
                  </div>
                </BotBubble>
              )}

              {/* Category grid */}
              {chatStep >= 3 && (
                <CategoryGrid selected={selected} onToggle={toggleCategory} delay={0} />
              )}

              {/* Dynamic bot feedback */}
              {selected.length > 0 && chatStep >= 3 && (
                <BotBubble showAvatar={false} delay={0}>
                  <motion.div
                    key={selected.length}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-gradient-to-r from-sky-50 to-blue-50 border border-sky-100/60 rounded-2xl rounded-bl-md px-4 py-2.5"
                  >
                    <p className="text-[13px] text-[#0066b3]">
                      {selected.length === 1 && 'Lựa chọn tuyệt vời! Chọn thêm nếu muốn nhé 😊'}
                      {selected.length === 2 && 'Hay lắm! Bạn thích học đa dạng nè 🌟'}
                      {selected.length === 3 && 'Wow, bạn ham học thật! 💪'}
                      {selected.length >= 4 && selected.length < 6 && `${selected.length} kỹ năng luôn! Bạn thật tham vọng 🔥`}
                      {selected.length >= 6 && 'Tất cả luôn! Bạn là người học không giới hạn 🏆'}
                    </p>
                  </motion.div>
                </BotBubble>
              )}

              {/* Typing indicator */}
              {showTyping && chatStep < 3 && <TypingDots />}

              <div className="h-2" />
            </div>

            {/* Bottom action bar */}
            <div className="flex-shrink-0 relative z-20">
              <div className="absolute -top-6 left-0 right-0 h-6 bg-gradient-to-t from-white to-transparent pointer-events-none" />
              <div className="px-4 pb-6 pt-2 bg-white border-t border-gray-100/60">
                <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="space-y-2">
                  <motion.button
                    onClick={handleFinish}
                    disabled={chatStep < 3}
                    whileTap={{ scale: 0.97 }}
                    className={`w-full py-3.5 rounded-2xl text-[14px] transition-all flex items-center justify-center gap-2 relative overflow-hidden disabled:opacity-40 ${selected.length > 0 ? 'bg-gradient-to-r from-[#0066b3] to-[#0091d9] text-white' : 'bg-gray-100 text-gray-400'}`}
                    style={selected.length > 0 ? { boxShadow: '0 6px 24px rgba(0,102,179,0.3)' } : {}}
                  >
                    {selected.length > 0 && (
                      <div className="absolute inset-0 overflow-hidden">
                        <div className="absolute inset-0 w-[40%] bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer-pass" style={{ animationDuration: '4s' }} />
                      </div>
                    )}
                    <Rocket size={15} className="relative" />
                    <span className="relative">
                      {selected.length > 0 ? `Khám phá ${selected.length} kỹ năng` : 'Chọn kỹ năng để tiếp tục'}
                    </span>
                    {selected.length > 0 && <ChevronRight size={14} className="relative" />}
                  </motion.button>
                  {chatStep >= 3 && (
                    <motion.button
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.3 }}
                      onClick={handleFinish}
                      className="w-full text-center text-[12px] text-gray-400 py-1 active:text-gray-600 transition-colors"
                    >
                      Bỏ qua, khám phá tất cả
                    </motion.button>
                  )}
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ═══ Global keyframes ═══ */}
      <style>{`
        @keyframes mascotFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        @keyframes wingWaveL {
          0%, 70%, 100% { transform: rotate(0deg); }
          10% { transform: rotate(-20deg); }
          20% { transform: rotate(5deg); }
          30% { transform: rotate(-15deg); }
          40% { transform: rotate(0deg); }
        }
        @keyframes wingHoldR {
          0%, 100% { transform: rotate(0deg); }
          50% { transform: rotate(3deg); }
        }
        @keyframes blink {
          0%, 92%, 100% { transform: scaleY(0); }
          94%, 98% { transform: scaleY(1); }
        }
        @keyframes eyeLook {
          0%, 40%, 100% { transform: translateX(0px); }
          50%, 60% { transform: translateX(2px); }
          70%, 80% { transform: translateX(-1px); }
        }
        @keyframes bulbGlow {
          0% { filter: brightness(1) drop-shadow(0 0 2px rgba(251,191,36,0.3)); }
          100% { filter: brightness(1.1) drop-shadow(0 0 8px rgba(251,191,36,0.5)); }
        }
        @keyframes orbit1 {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes orbit2 {
          0% { transform: rotate(120deg); }
          100% { transform: rotate(480deg); }
        }
        @keyframes orbit3 {
          0% { transform: rotate(240deg); }
          100% { transform: rotate(600deg); }
        }
        @keyframes sparkPulse {
          0%, 100% { opacity: 0.4; transform: scale(0.8); }
          50% { opacity: 1; transform: scale(1.2); }
        }
        @keyframes floatItem1 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-5px) rotate(5deg); }
        }
        @keyframes floatItem2 {
          0%, 100% { transform: translateY(0px) scale(1); }
          50% { transform: translateY(-6px) scale(1.15); }
        }
        @keyframes floatItem3 {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-4px); }
        }
        @keyframes typingBounce {
          0%, 60%, 100% { transform: translateY(0); opacity: 0.4; }
          30% { transform: translateY(-4px); opacity: 1; }
        }
      `}</style>
    </div>
  );
}

export default OnboardingPage;
