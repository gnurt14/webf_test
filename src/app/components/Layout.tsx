import React from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router';
import { Home, Compass, Users, User } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { DailyRewardModal } from './DailyRewardModal';

/* ═══════════════════════════════════════════════════════
   3D MASCOT — detailed owl with depth layers
   ═══════════════════════════════════════════════════════ */
function Mascot3D({ size = 44, active = false }: { size?: number; active?: boolean }) {
  const s = size / 200; // scale factor
  return (
    <svg viewBox="0 0 200 200" width={size} height={size} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* ── Body ── */}
      <ellipse cx="100" cy="116" rx="46" ry="52" fill="url(#m3Body)" />
      {/* Body 3D highlight — top rim light */}
      <ellipse cx="88" cy="82" rx="28" ry="16" fill="white" opacity="0.13" />
      {/* Body left edge light */}
      <ellipse cx="62" cy="105" rx="6" ry="26" fill="white" opacity="0.07" transform="rotate(-12 62 105)" />
      {/* Belly */}
      <ellipse cx="100" cy="131" rx="27" ry="29" fill="url(#m3Belly)" />
      {/* Belly 3D specular */}
      <ellipse cx="94" cy="122" rx="14" ry="10" fill="white" opacity="0.18" />
      {/* Belly texture lines */}
      <path d="M85 138c6-2 12-2 18 0M88 144c4-1.5 8-1.5 12 0" stroke="white" strokeWidth="0.8" opacity="0.12" strokeLinecap="round" />

      {/* ── Ears with 3D layering ── */}
      <path d="M63 72c-4-18-2-30 8-38 2 12 0 26-8 38z" fill="url(#m3EarL)" />
      <path d="M65 74c-2-12 0-20 5-28 1 8 0 18-5 28z" fill="#fbbf24" opacity="0.25" />
      <path d="M137 72c4-18 2-30-8-38-2 12 0 26 8 38z" fill="url(#m3EarR)" />
      <path d="M135 74c2-12 0-20-5-28-1 8 0 18 5 28z" fill="#fbbf24" opacity="0.25" />

      {/* ── Eyes — 3D layered ── */}
      {/* Eye sockets (shadow) */}
      <ellipse cx="80" cy="101" rx="17" ry="18" fill="#003d6b" opacity="0.08" />
      <ellipse cx="120" cy="101" rx="17" ry="18" fill="#003d6b" opacity="0.08" />
      {/* White of eyes */}
      <ellipse cx="80" cy="99" rx="16" ry="17" fill="url(#m3EyeWhite)" />
      <ellipse cx="120" cy="99" rx="16" ry="17" fill="url(#m3EyeWhite)" />
      {/* Eye gloss */}
      <ellipse cx="78" cy="91" rx="9" ry="6" fill="white" opacity="0.35" />
      <ellipse cx="118" cy="91" rx="9" ry="6" fill="white" opacity="0.35" />
      {/* Iris */}
      <circle cx="83" cy="99" r="9.5" fill="url(#m3Iris)" />
      <circle cx="123" cy="99" r="9.5" fill="url(#m3Iris)" />
      {/* Pupil */}
      <circle cx="84" cy="99" r="5.5" fill="#0a0a1a" />
      <circle cx="124" cy="99" r="5.5" fill="#0a0a1a" />
      {/* Eye highlight — primary */}
      <circle cx="88" cy="95" r="3.5" fill="white" opacity="0.95" />
      <circle cx="128" cy="95" r="3.5" fill="white" opacity="0.95" />
      {/* Eye highlight — secondary */}
      <circle cx="81" cy="103" r="2" fill="white" opacity="0.35" />
      <circle cx="121" cy="103" r="2" fill="white" opacity="0.35" />

      {/* ── Beak 3D ── */}
      <path d="M92 113l8 10 8-10" fill="url(#m3Beak)" />
      <path d="M94 113l6 7 6-7" fill="#ffe0a8" opacity="0.4" />
      {/* Beak highlight */}
      <ellipse cx="100" cy="114" rx="4" ry="1.5" fill="white" opacity="0.2" />
      {/* Smile line */}
      <path d="M92 126c4 4 12 4 16 0" stroke="#004e8c" strokeWidth="1" strokeLinecap="round" fill="none" opacity="0.08" />

      {/* ── Cheeks (3D blush) ── */}
      <ellipse cx="62" cy="112" rx="9" ry="5.5" fill="url(#m3BlushL)" opacity="0.35" transform="rotate(-8 62 112)" />
      <ellipse cx="138" cy="112" rx="9" ry="5.5" fill="url(#m3BlushR)" opacity="0.35" transform="rotate(8 138 112)" />

      {/* ── Graduation cap 3D ── */}
      {/* Cap shadow */}
      <polygon points="100,62 56,78 100,88 144,78" fill="#001d3d" opacity="0.15" transform="translate(0,2)" />
      {/* Cap main */}
      <polygon points="100,58 56,74 100,85 144,74" fill="url(#m3Cap)" />
      {/* Cap top face (3D depth) */}
      <polygon points="100,58 75,66 100,73 125,66" fill="url(#m3CapTop)" />
      {/* Cap band */}
      <rect x="87" y="77" width="26" height="8" rx="2.5" fill="url(#m3CapBand)" />
      {/* Tassel */}
      <path d="M100 58c0 0 20 9 24 19" stroke="url(#m3Tassel)" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <circle cx="124" cy="77" r="4.5" fill="url(#m3TasselBall)" />
      {/* Tassel fringe */}
      <path d="M122 81l-1.5 5M124 81.5l0 5.5M126 81l1.5 5" stroke="#fbbf24" strokeWidth="1" strokeLinecap="round" opacity="0.6" />

      {/* ── Feet ── */}
      <g>
        <ellipse cx="84" cy="167" rx="13" ry="5.5" fill="url(#m3Foot)" />
        <circle cx="74" cy="169" r="3.5" fill="url(#m3Foot)" />
        <circle cx="81" cy="171" r="3.5" fill="url(#m3Foot)" />
        <circle cx="88" cy="171" r="3.5" fill="url(#m3Foot)" />
      </g>
      <g>
        <ellipse cx="116" cy="167" rx="13" ry="5.5" fill="url(#m3Foot)" />
        <circle cx="112" cy="171" r="3.5" fill="url(#m3Foot)" />
        <circle cx="119" cy="171" r="3.5" fill="url(#m3Foot)" />
        <circle cx="126" cy="169" r="3.5" fill="url(#m3Foot)" />
      </g>

      {/* ── Ground shadow ── */}
      <ellipse cx="100" cy="178" rx="36" ry="5" fill="url(#m3Shadow)" opacity="0.2" />

      {/* ── Active sparkles ── */}
      {active && (
        <g>
          <circle cx="42" cy="68" r="3" fill="#fbbf24" style={{ animation: 'navSparkle 2s ease-in-out infinite' }} />
          <circle cx="158" cy="72" r="2.5" fill="#38bdf8" style={{ animation: 'navSparkle 2s ease-in-out infinite 0.5s' }} />
          <circle cx="36" cy="130" r="2" fill="#a78bfa" style={{ animation: 'navSparkle 2s ease-in-out infinite 1s' }} />
          <circle cx="164" cy="126" r="2.5" fill="#f472b6" style={{ animation: 'navSparkle 2s ease-in-out infinite 1.5s' }} />
          {/* Star */}
          <path d="M155 55l2-4 2 4-4-2h4z" fill="#fbbf24" opacity="0.7" style={{ animation: 'navSparkle 2.5s ease-in-out infinite 0.3s' }} />
          <path d="M40 140l1.5-3 1.5 3-3-1.5h3z" fill="#38bdf8" opacity="0.6" style={{ animation: 'navSparkle 2.5s ease-in-out infinite 0.8s' }} />
        </g>
      )}

      {/* ── Defs ── */}
      <defs>
        <linearGradient id="m3Body" x1="100" y1="64" x2="100" y2="168" gradientUnits="userSpaceOnUse">
          <stop stopColor="#38bdf8" /><stop offset="0.3" stopColor="#0091d9" /><stop offset="0.7" stopColor="#0066b3" /><stop offset="1" stopColor="#004e8c" />
        </linearGradient>
        <linearGradient id="m3Belly" x1="100" y1="102" x2="100" y2="160" gradientUnits="userSpaceOnUse">
          <stop stopColor="#f0f9ff" /><stop offset="0.5" stopColor="#e0f2fe" /><stop offset="1" stopColor="#bae6fd" />
        </linearGradient>
        <linearGradient id="m3EarL" x1="63" y1="34" x2="71" y2="72" gradientUnits="userSpaceOnUse">
          <stop stopColor="#7dd3fc" /><stop offset="1" stopColor="#0077c2" />
        </linearGradient>
        <linearGradient id="m3EarR" x1="137" y1="34" x2="129" y2="72" gradientUnits="userSpaceOnUse">
          <stop stopColor="#7dd3fc" /><stop offset="1" stopColor="#0077c2" />
        </linearGradient>
        <radialGradient id="m3EyeWhite" cx="0.45" cy="0.35" r="0.6">
          <stop stopColor="white" /><stop offset="1" stopColor="#e8ecf0" />
        </radialGradient>
        <radialGradient id="m3Iris" cx="0.4" cy="0.35" r="0.6">
          <stop stopColor="#1e3a5f" /><stop offset="0.7" stopColor="#0a1628" /><stop offset="1" stopColor="#050d18" />
        </radialGradient>
        <linearGradient id="m3Beak" x1="100" y1="113" x2="100" y2="123" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ffd074" /><stop offset="1" stopColor="#ff9d2e" />
        </linearGradient>
        <radialGradient id="m3BlushL" cx="0.5" cy="0.5" r="0.5">
          <stop stopColor="#ff6b8a" /><stop offset="1" stopColor="#ff6b8a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="m3BlushR" cx="0.5" cy="0.5" r="0.5">
          <stop stopColor="#ff6b8a" /><stop offset="1" stopColor="#ff6b8a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="m3Cap" x1="100" y1="58" x2="100" y2="88" gradientUnits="userSpaceOnUse">
          <stop stopColor="#003d6b" /><stop offset="1" stopColor="#001d3d" />
        </linearGradient>
        <linearGradient id="m3CapTop" x1="100" y1="58" x2="100" y2="73" gradientUnits="userSpaceOnUse">
          <stop stopColor="#005a9e" /><stop offset="1" stopColor="#003d6b" />
        </linearGradient>
        <linearGradient id="m3CapBand" x1="87" y1="77" x2="113" y2="85" gradientUnits="userSpaceOnUse">
          <stop stopColor="#002244" /><stop offset="0.5" stopColor="#003352" /><stop offset="1" stopColor="#002244" />
        </linearGradient>
        <linearGradient id="m3Tassel" x1="100" y1="58" x2="124" y2="77" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fde68a" /><stop offset="1" stopColor="#fbbf24" />
        </linearGradient>
        <radialGradient id="m3TasselBall" cx="0.4" cy="0.35" r="0.6">
          <stop stopColor="#fde68a" /><stop offset="1" stopColor="#f59e0b" />
        </radialGradient>
        <linearGradient id="m3Foot" x1="100" y1="162" x2="100" y2="175" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ffad57" /><stop offset="1" stopColor="#e8862c" />
        </linearGradient>
        <radialGradient id="m3Shadow" cx="0.5" cy="0.5" r="0.5">
          <stop stopColor="#004e8c" stopOpacity="0.4" /><stop offset="1" stopColor="#004e8c" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}

/* ═══════════════════════════════════════════════════════
   NAV ITEMS
   ═══════════════════════════════════════════════════════ */
const sideItems = [
  { path: '/', icon: Home, label: 'Trang chủ', idx: 0 },
  { path: '/explore', icon: Compass, label: 'Khám phá', idx: 1 },
  { path: '/groups', icon: Users, label: 'Nhóm', idx: 2 },
  { path: '/profile', icon: User, label: 'Hồ sơ', idx: 3 },
];

/* ═══════════════════════════════════════════════════════
   LAYOUT
   ═══════════════════════════════════════════════════════ */
export function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const hideNav =
    location.pathname.startsWith('/lesson/') ||
    location.pathname.startsWith('/onboarding') ||
    location.pathname.startsWith('/category/') ||
    location.pathname.startsWith('/shorts') ||
    location.pathname.startsWith('/podcast') ||
    (location.pathname.startsWith('/groups/') && location.pathname !== '/groups');

  const isShortsActive = location.pathname === '/shorts';
  const leftItems = sideItems.slice(0, 2);
  const rightItems = sideItems.slice(2);

  return (
    <div className="flex flex-col h-full bg-[#f5f9fd] font-['Plus_Jakarta_Sans','Inter',sans-serif]">
      <div className="flex-1 overflow-y-auto overflow-x-hidden">
        <Outlet />
      </div>

      <DailyRewardModal />

      <AnimatePresence>
        {!hideNav && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
            className="fixed bottom-0 left-0 right-0 z-50 safe-bottom pointer-events-none"
          >
            <div className="max-w-md mx-auto relative px-3 pb-2.5 pointer-events-auto">
              {/* ── Center mascot button (floating above bar) ── */}
              <div className="absolute left-1/2 -translate-x-1/2 -top-5 z-20">
                <button
                  onClick={() => navigate('/shorts')}
                  className="relative group"
                  style={{ WebkitTapHighlightColor: 'transparent' }}
                >
                  {/* Pulsing ring behind */}
                  {isShortsActive && (
                    <div className="absolute -inset-2 rounded-full" style={{ animation: 'mascotPulse 2.5s ease-in-out infinite' }}>
                      <div className="w-full h-full rounded-full" style={{ background: 'radial-gradient(circle, rgba(0,102,179,0.15) 0%, transparent 70%)' }} />
                    </div>
                  )}
                  {/* Outer ring */}
                  <div
                    className="w-[66px] h-[66px] rounded-full flex items-center justify-center transition-all duration-300"
                    style={{
                      background: isShortsActive
                        ? 'linear-gradient(145deg, #0066b3 0%, #0080d4 40%, #38bdf8 100%)'
                        : 'linear-gradient(145deg, #ffffff 0%, #f8fafc 100%)',
                      boxShadow: isShortsActive
                        ? '0 8px 28px rgba(0,102,179,0.35), 0 3px 10px rgba(0,102,179,0.2), inset 0 1px 0 rgba(255,255,255,0.25), 0 0 0 3px rgba(255,255,255,0.9)'
                        : '0 4px 20px rgba(0,40,80,0.10), 0 1px 6px rgba(0,40,80,0.06), inset 0 1px 0 rgba(255,255,255,1), 0 0 0 3px rgba(255,255,255,0.9)',
                    }}
                  >
                    {/* Shimmer */}
                    {isShortsActive && (
                      <div className="absolute inset-0 rounded-full overflow-hidden">
                        <div className="absolute inset-0 w-[45%] bg-gradient-to-r from-transparent via-white/15 to-transparent animate-shimmer-pass" style={{ animationDuration: '3s' }} />
                      </div>
                    )}
                    <motion.div
                      whileTap={{ scale: 0.85 }}
                      className="relative z-10"
                      style={isShortsActive ? { animation: 'mascotBob 2s ease-in-out infinite' } : undefined}
                    >
                      <Mascot3D size={40} active={isShortsActive} />
                    </motion.div>
                  </div>
                  {/* Label */}
                  <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap">
                    <span className="text-[9px] transition-colors duration-200" style={{ color: isShortsActive ? '#0066b3' : '#9ca3af' }}>
                      Shorts
                    </span>
                  </div>
                </button>
              </div>

              {/* ── Navigation bar with notch ── */}
              <div className="relative">
                {/* Notch SVG mask — creates the dip for the mascot */}
                <div className="relative rounded-[22px] overflow-hidden" style={{
                  background: 'rgba(255,255,255,0.85)',
                  backdropFilter: 'blur(32px) saturate(200%)',
                  WebkitBackdropFilter: 'blur(32px) saturate(200%)',
                  boxShadow: '0 -2px 20px rgba(0,40,80,0.04), 0 8px 32px rgba(0,40,80,0.08), inset 0 1px 0 rgba(255,255,255,0.95)',
                  border: '1px solid rgba(255,255,255,0.5)',
                }}>
                  {/* Top border accent line */}
                  <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-[#0066b3]/[0.06] to-transparent" />

                  <div className="flex items-center h-[58px]">
                    {/* Left items */}
                    <div className="flex-1 flex items-center justify-evenly">
                      {leftItems.map(item => {
                        const isActive = location.pathname === item.path;
                        const Icon = item.icon;
                        return (
                          <NavButton
                            key={item.path}
                            isActive={isActive}
                            onClick={() => navigate(item.path)}
                            icon={Icon}
                            label={item.label}
                          />
                        );
                      })}
                    </div>

                    {/* Center spacer for mascot */}
                    <div className="w-[76px] flex-shrink-0" />

                    {/* Right items */}
                    <div className="flex-1 flex items-center justify-evenly">
                      {rightItems.map(item => {
                        const isActive = location.pathname === item.path;
                        const Icon = item.icon;
                        return (
                          <NavButton
                            key={item.path}
                            isActive={isActive}
                            onClick={() => navigate(item.path)}
                            icon={Icon}
                            label={item.label}
                          />
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Keyframes */}
      <style>{`
        @keyframes mascotBob {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-2px); }
        }
        @keyframes mascotPulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.15); opacity: 0.6; }
        }
        @keyframes navSparkle {
          0%, 100% { opacity: 0.3; transform: scale(0.7); }
          50% { opacity: 1; transform: scale(1.2); }
        }
      `}</style>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   NAV BUTTON — Individual nav item
   ═══════════════════════════════════════════════════════ */
function NavButton({ isActive, onClick, icon: Icon, label }: {
  isActive: boolean;
  onClick: () => void;
  icon: React.ComponentType<any>;
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      className="relative flex flex-col items-center gap-[2px] py-1 px-3 min-w-[52px]"
      style={{ WebkitTapHighlightColor: 'transparent' }}
    >
      <motion.div whileTap={{ scale: 0.8 }} className="relative">
        {/* Active background pill */}
        <AnimatePresence>
          {isActive && (
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 500, damping: 28 }}
              className="absolute -inset-x-2.5 -inset-y-1 rounded-xl"
              style={{
                background: 'linear-gradient(135deg, rgba(0,102,179,0.1) 0%, rgba(0,128,212,0.06) 100%)',
              }}
            />
          )}
        </AnimatePresence>
        <Icon
          size={22}
          strokeWidth={isActive ? 2.3 : 1.6}
          className="relative z-10 transition-all duration-200"
          style={{
            color: isActive ? '#0066b3' : '#b0b8c4',
          }}
        />
      </motion.div>
      <span
        className="text-[10px] transition-all duration-200"
        style={{
          color: isActive ? '#0066b3' : '#b0b8c4',
        }}
      >
        {label}
      </span>
      {/* Active indicator dot */}
      <AnimatePresence>
        {isActive && (
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 16, opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            className="h-[2.5px] rounded-full mt-0.5"
            style={{ background: 'linear-gradient(90deg, #0066b3, #38bdf8)' }}
          />
        )}
      </AnimatePresence>
    </button>
  );
}
