import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router';
import {
  ArrowLeft, Clock, Zap, BookOpen, Lightbulb, Star,
  ChevronRight, CheckCircle2, XCircle, PartyPopper,
  Sparkles, Bookmark, BookmarkCheck, Layers, PlayCircle,
  Headphones, Image, Target,
  Brain, Trophy, ArrowRight,
  Eye, FileText, Flame, PenLine,
  List, Highlighter, X, CalendarClock, Bell,
  RotateCcw, Trash2,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { allLessons, categories } from '../data';
import { useApp } from '../context/AppContext';
import type { ContentSection, LessonFormat } from '../data';
import { FlashcardPlayer } from './FlashcardPlayer';
import { VideoPlayer } from './VideoPlayer';
import { AudioPlayer } from './AudioPlayer';
import { InfographicViewer } from './InfographicViewer';
import { toast } from 'sonner';

type LessonStep = 'content' | 'quiz' | 'complete';

const CATEGORY_ACCENTS: Record<string, { color: string; gradient: string; light: string }> = {
  productivity: { color: '#f97316', gradient: 'from-orange-500 to-amber-400', light: '#fff7ed' },
  communication: { color: '#14b8a6', gradient: 'from-teal-500 to-cyan-400', light: '#f0fdfa' },
  design: { color: '#ec4899', gradient: 'from-pink-500 to-rose-400', light: '#fdf2f8' },
  coding: { color: '#0ea5e9', gradient: 'from-sky-500 to-blue-400', light: '#f0f9ff' },
  mindfulness: { color: '#10b981', gradient: 'from-emerald-500 to-green-400', light: '#ecfdf5' },
  english: { color: '#3b82f6', gradient: 'from-blue-500 to-sky-400', light: '#eff6ff' },
};

const FORMAT_LABELS: Record<LessonFormat, { icon: React.ReactNode; label: string; color: string }> = {
  text: { icon: <BookOpen size={11} />, label: 'Bài đọc', color: '#6b7280' },
  flashcard: { icon: <Layers size={11} />, label: 'Flashcard', color: '#8b5cf6' },
  video: { icon: <PlayCircle size={11} />, label: 'Video ngắn', color: '#ef4444' },
  audio: { icon: <Headphones size={11} />, label: 'Audio', color: '#10b981' },
  infographic: { icon: <Image size={11} />, label: 'Infographic', color: '#f59e0b' },
};

const SECTION_STYLES: Record<ContentSection['type'], {
  icon: (color: string) => React.ReactNode;
  label: string;
  bg: string;
  border: string;
  iconBg: string;
}> = {
  text: {
    icon: (c) => <FileText size={15} style={{ color: c }} />,
    label: 'Nội dung',
    bg: 'bg-white',
    border: 'border-gray-100',
    iconBg: 'bg-gray-50',
  },
  tip: {
    icon: () => <Lightbulb size={15} className="text-amber-500" />,
    label: 'Mẹo hay',
    bg: 'bg-gradient-to-br from-amber-50 to-orange-50/50',
    border: 'border-amber-100',
    iconBg: 'bg-amber-100/60',
  },
  example: {
    icon: (c) => <BookOpen size={15} style={{ color: c }} />,
    label: 'Ví dụ',
    bg: 'bg-gradient-to-br from-blue-50 to-sky-50/50',
    border: 'border-blue-100',
    iconBg: 'bg-blue-100/60',
  },
  highlight: {
    icon: () => <Star size={15} className="text-violet-500" />,
    label: 'Điểm nhấn',
    bg: 'bg-gradient-to-br from-violet-50 to-purple-50/50',
    border: 'border-violet-100',
    iconBg: 'bg-violet-100/60',
  },
};

/* ─── Decorative background pattern ─── */
function DecoPattern({ color }: { color: string }) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
      <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full opacity-[0.04]" style={{ background: color }} />
      <div className="absolute -bottom-10 -left-10 w-40 h-40 rounded-full opacity-[0.03]" style={{ background: color }} />
      <div className="absolute top-1/2 right-1/4 w-2 h-2 rounded-full opacity-[0.15]" style={{ background: color }} />
      <div className="absolute top-1/3 left-1/3 w-1.5 h-1.5 rounded-full opacity-[0.1]" style={{ background: color }} />
    </div>
  );
}

function estimateReadingTime(text: string): number {
  const words = text.split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
}

/* ═══ SWIPE GESTURE HOOK ═══ */
function useSwipeGesture({
  onSwipeLeft,
  onSwipeRight,
  enabled = true,
}: {
  onSwipeLeft: () => void;
  onSwipeRight: () => void;
  enabled?: boolean;
}) {
  const touchRef = useRef<{ x: number; y: number; t: number } | null>(null);
  const isHoriz = useRef(false);

  const onTouchStart = useCallback((e: React.TouchEvent) => {
    if (!enabled) return;
    const t = e.touches[0];
    touchRef.current = { x: t.clientX, y: t.clientY, t: Date.now() };
    isHoriz.current = false;
  }, [enabled]);

  const onTouchMove = useCallback((e: React.TouchEvent) => {
    if (!enabled || !touchRef.current) return;
    const t = e.touches[0];
    const dx = Math.abs(t.clientX - touchRef.current.x);
    const dy = Math.abs(t.clientY - touchRef.current.y);
    if (dx > 12 && dx > dy * 1.5) isHoriz.current = true;
  }, [enabled]);

  const onTouchEnd = useCallback((e: React.TouchEvent) => {
    if (!enabled || !touchRef.current || !isHoriz.current) {
      touchRef.current = null;
      return;
    }
    const t = e.changedTouches[0];
    const dx = t.clientX - touchRef.current.x;
    const elapsed = Date.now() - touchRef.current.t;
    if (elapsed < 500 && Math.abs(dx) > 50) {
      if (dx < -50) onSwipeLeft();
      else onSwipeRight();
    }
    touchRef.current = null;
    isHoriz.current = false;
  }, [enabled, onSwipeLeft, onSwipeRight]);

  return { onTouchStart, onTouchMove, onTouchEnd };
}

/* ═══ SPACED REPETITION ═══ */
const SR_KEY = 'microlearn_sr';

interface SRSchedule {
  lessonId: string;
  completedAt: string;
  reviews: { date: string; done: boolean }[];
}

function getSR(lessonId: string): SRSchedule | null {
  try {
    const d = localStorage.getItem(SR_KEY);
    if (!d) return null;
    const all: SRSchedule[] = JSON.parse(d);
    return all.find(s => s.lessonId === lessonId) || null;
  } catch { return null; }
}

function saveSR(lessonId: string) {
  try {
    const d = localStorage.getItem(SR_KEY);
    let all: SRSchedule[] = d ? JSON.parse(d) : [];
    all = all.filter(s => s.lessonId !== lessonId);
    const now = new Date();
    const intervals = [1, 3, 7, 14, 30];
    const reviews = intervals.map(days => {
      const dt = new Date(now);
      dt.setDate(dt.getDate() + days);
      return { date: dt.toISOString().split('T')[0], done: false };
    });
    all.push({ lessonId, completedAt: now.toISOString(), reviews });
    localStorage.setItem(SR_KEY, JSON.stringify(all));
  } catch {}
}

function fmtReviewDate(ds: string): string {
  const d = new Date(ds);
  const diff = Math.ceil((d.getTime() - Date.now()) / 864e5);
  if (diff <= 0) return 'Hôm nay';
  if (diff === 1) return 'Ngày mai';
  return `${diff} ngày nữa`;
}

function SpacedRepetitionCard({ lessonId, accent }: { lessonId: string; accent: { color: string } }) {
  const [schedule, setSchedule] = useState<SRSchedule | null>(null);
  const [set, setSet] = useState(false);

  useEffect(() => {
    const ex = getSR(lessonId);
    if (ex) { setSchedule(ex); setSet(true); }
  }, [lessonId]);

  const handleSet = () => {
    saveSR(lessonId);
    setSchedule(getSR(lessonId));
    setSet(true);
    toast.success('Đã lên lịch ôn tập!', { icon: '🧠', duration: 2000 });
  };

  const upcoming = schedule?.reviews.filter(r => !r.done).slice(0, 3) || [];

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.85 }} className="w-full mt-4">
      <div className="p-4 rounded-2xl border text-left relative overflow-hidden" style={{ background: '#fefbf3', borderColor: '#fde68a40' }}>
        <div className="absolute top-0 right-0 w-20 h-20 opacity-[0.04]"><CalendarClock size={80} /></div>
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-7 h-7 rounded-lg bg-amber-100/70 flex items-center justify-center">
              <CalendarClock size={14} className="text-amber-600" />
            </div>
            <div>
              <span className="text-xs text-gray-700">Lịch ôn tập thông minh</span>
              <p className="text-[9px] text-gray-400">Spaced Repetition</p>
            </div>
          </div>
          {!set ? (
            <div className="mt-2">
              <p className="text-[11px] text-gray-500 leading-relaxed mb-3">
                Ôn tập theo lịch giúp ghi nhớ lâu hơn 200%. Hệ thống sẽ nhắc bạn ôn lại vào các mốc tối ưu.
              </p>
              <div className="flex items-center gap-1.5 mb-3">
                {[1, 3, 7, 14, 30].map(d => (
                  <div key={d} className="flex-1 text-center">
                    <div className="w-full h-1 rounded-full mb-1" style={{ background: `${accent.color}20` }}>
                      <div className="h-full rounded-full" style={{ width: `${(d / 30) * 100}%`, background: accent.color }} />
                    </div>
                    <span className="text-[8px] text-gray-400">{d}d</span>
                  </div>
                ))}
              </div>
              <button onClick={handleSet} className="w-full py-2 rounded-xl text-xs text-white flex items-center justify-center gap-1.5 active:scale-[0.98] transition-transform" style={{ background: 'linear-gradient(135deg, #f59e0b, #d97706)' }}>
                <Bell size={12} /> Đặt lịch ôn tập
              </button>
            </div>
          ) : (
            <div className="mt-2">
              <div className="flex items-center gap-1 mb-2.5">
                <CheckCircle2 size={12} className="text-emerald-500" />
                <span className="text-[10px] text-emerald-600">Đã lên lịch ôn tập</span>
              </div>
              <div className="space-y-1.5">
                {upcoming.map((r, i) => (
                  <div key={i} className="flex items-center gap-2 p-2 rounded-lg bg-white/70 border border-amber-100/40">
                    <div className="w-6 h-6 rounded-md flex items-center justify-center text-[9px]" style={{ background: `${accent.color}10`, color: accent.color }}>{i + 1}</div>
                    <div className="flex-1">
                      <span className="text-[10px] text-gray-600">{fmtReviewDate(r.date)}</span>
                      <span className="text-[8px] text-gray-400 ml-1">({r.date})</span>
                    </div>
                    <RotateCcw size={10} className="text-gray-300" />
                  </div>
                ))}
              </div>
              {schedule && schedule.reviews.length > 3 && (
                <p className="text-[9px] text-gray-400 mt-1.5 text-center">+{schedule.reviews.length - 3} lượt ôn nữa</p>
              )}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

/* ═══ TEXT HIGHLIGHT SYSTEM ═══ */
interface TextHighlight {
  id: string;
  sectionIndex: number;
  text: string;
  color: string;
}

const HL_COLORS = [
  { name: 'Vàng', value: '#fef08a', border: '#fde047' },
  { name: 'Xanh', value: '#bae6fd', border: '#7dd3fc' },
  { name: 'Hồng', value: '#fbcfe8', border: '#f9a8d4' },
  { name: 'Xanh lá', value: '#bbf7d0', border: '#86efac' },
];

const HL_PREFIX = 'microlearn_hl_';

function loadHL(lessonId: string): TextHighlight[] {
  try {
    const d = localStorage.getItem(HL_PREFIX + lessonId);
    return d ? JSON.parse(d) : [];
  } catch { return []; }
}

function saveHL(lessonId: string, hls: TextHighlight[]) {
  try { localStorage.setItem(HL_PREFIX + lessonId, JSON.stringify(hls)); } catch {}
}

function HighlightToolbar({
  position,
  onHighlight,
  onClose,
}: {
  position: { x: number; y: number };
  onHighlight: (color: string) => void;
  onClose: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85, y: 5 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.85 }}
      className="fixed z-50"
      style={{ left: Math.max(12, Math.min(position.x - 80, window.innerWidth - 180)), top: Math.max(8, position.y - 52) }}
    >
      <div className="bg-white rounded-xl shadow-xl border border-gray-100 p-1.5 flex items-center gap-1">
        <Highlighter size={11} className="text-gray-400 mx-1" />
        {HL_COLORS.map(c => (
          <button
            key={c.value}
            onClick={() => onHighlight(c.value)}
            className="w-6 h-6 rounded-lg border-2 active:scale-90 transition-transform"
            style={{ background: c.value, borderColor: c.border }}
          />
        ))}
        <div className="w-px h-5 bg-gray-200 mx-0.5" />
        <button onClick={onClose} className="w-6 h-6 rounded-lg flex items-center justify-center hover:bg-gray-50">
          <X size={11} className="text-gray-400" />
        </button>
      </div>
    </motion.div>
  );
}

function HighlightsSummary({
  highlights, sections, onDelete, onClose, accent,
}: {
  highlights: TextHighlight[]; sections: ContentSection[];
  onDelete: (id: string) => void; onClose: () => void; accent: { color: string };
}) {
  if (highlights.length === 0) return null;
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-end justify-center" onClick={onClose}>
      <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" />
      <motion.div initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="relative bg-white rounded-t-3xl w-full max-w-lg shadow-2xl"
        onClick={e => e.stopPropagation()}>
        <div className="flex justify-center pt-3 pb-1"><div className="w-9 h-1 rounded-full bg-gray-200" /></div>
        <div className="px-5 pb-2 flex items-center justify-between">
          <h3 className="text-gray-900 text-sm flex items-center gap-2">
            <Highlighter size={14} style={{ color: accent.color }} />
            Đoạn đánh dấu ({highlights.length})
          </h3>
        </div>
        <div className="px-4 pb-6 max-h-[50vh] overflow-y-auto space-y-2">
          {highlights.map(hl => {
            const sec = sections[hl.sectionIndex];
            return (
              <div key={hl.id} className="p-3 rounded-xl border border-gray-100 bg-gray-50/50">
                <div className="flex items-start gap-2">
                  <div className="w-3 h-3 rounded flex-shrink-0 mt-0.5" style={{ background: hl.color }} />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-gray-700 leading-relaxed">&ldquo;{hl.text}&rdquo;</p>
                    <span className="text-[9px] text-gray-400 mt-1 block">{sec?.title || `Phần ${hl.sectionIndex + 1}`}</span>
                  </div>
                  <button onClick={() => onDelete(hl.id)} className="flex-shrink-0 p-1 hover:bg-red-50 rounded">
                    <Trash2 size={11} className="text-gray-300 hover:text-red-400" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ─── Render text with highlights applied ─── */
function HighlightedText({ text, highlights, sectionIndex }: {
  text: string; highlights: TextHighlight[]; sectionIndex: number;
}) {
  const sectionHighlights = highlights.filter(h => h.sectionIndex === sectionIndex);
  if (sectionHighlights.length === 0) {
    return <span>{text}</span>;
  }
  // Build marked regions
  type Seg = { text: string; bg?: string };
  let segments: Seg[] = [{ text }];
  for (const hl of sectionHighlights) {
    const newSegments: Seg[] = [];
    for (const seg of segments) {
      if (seg.bg) { newSegments.push(seg); continue; }
      const idx = seg.text.indexOf(hl.text);
      if (idx === -1) { newSegments.push(seg); continue; }
      if (idx > 0) newSegments.push({ text: seg.text.slice(0, idx) });
      newSegments.push({ text: hl.text, bg: hl.color });
      if (idx + hl.text.length < seg.text.length) newSegments.push({ text: seg.text.slice(idx + hl.text.length) });
    }
    segments = newSegments;
  }
  return (
    <span>
      {segments.map((seg, i) =>
        seg.bg ? (
          <mark key={i} className="rounded-sm px-0.5" style={{ background: seg.bg, color: 'inherit' }}>{seg.text}</mark>
        ) : (
          <span key={i}>{seg.text}</span>
        )
      )}
    </span>
  );
}

/* ─── TOC Drawer ─── */
function TOCDrawer({ sections, quizCount, currentIndex, step, accent, onSelect, onClose }: {
  sections: ContentSection[]; quizCount: number; currentIndex: number; step: LessonStep;
  accent: { color: string }; onSelect: (idx: number) => void; onClose: () => void;
}) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-end justify-center" onClick={onClose}>
      <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" />
      <motion.div initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="relative bg-white rounded-t-3xl w-full max-w-lg shadow-2xl"
        onClick={e => e.stopPropagation()}>
        <div className="flex justify-center pt-3 pb-1"><div className="w-9 h-1 rounded-full bg-gray-200" /></div>
        <div className="px-5 pb-2">
          <h3 className="text-gray-900 text-sm flex items-center gap-2">
            <List size={15} style={{ color: accent.color }} /> Mục lục bài học
          </h3>
        </div>
        <div className="px-4 pb-6 max-h-[50vh] overflow-y-auto">
          <div className="space-y-1">
            {sections.map((s, i) => {
              const style = SECTION_STYLES[s.type];
              const isCurrent = step === 'content' && i === currentIndex;
              const isDone = step === 'content' ? i < currentIndex : true;
              return (
                <button key={i} onClick={() => { onSelect(i); onClose(); }}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all ${isCurrent ? 'ring-1' : isDone ? 'opacity-60' : ''}`}
                  style={isCurrent ? { background: `${accent.color}08`, ringColor: `${accent.color}30` } : undefined}>
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 ${style.iconBg}`}>
                    {isDone && !isCurrent ? <CheckCircle2 size={13} className="text-emerald-400" /> : <span className="text-[10px] text-gray-400">{i + 1}</span>}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`text-xs ${isCurrent ? 'text-gray-900' : 'text-gray-600'} truncate`}>{s.title || style.label}</p>
                    <span className="text-[9px] text-gray-300">{style.label} · ~{estimateReadingTime(s.body)} phút</span>
                  </div>
                  {isCurrent && <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: accent.color }} />}
                </button>
              );
            })}
            {quizCount > 0 && (
              <div className="flex items-center gap-3 px-3 py-2.5">
                <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 bg-amber-50"><Brain size={13} className="text-amber-500" /></div>
                <div><p className="text-xs text-gray-600">Kiểm tra kiến thức</p><span className="text-[9px] text-gray-300">{quizCount} câu hỏi</span></div>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ─── Confetti ─── */
function ConfettiParticles({ accent }: { accent: string }) {
  const particles = useMemo(() => Array.from({ length: 20 }, (_, i) => ({
    id: i, x: Math.random() * 100, delay: Math.random() * 0.8, size: 4 + Math.random() * 6,
    color: [accent, '#f59e0b', '#10b981', '#8b5cf6', '#ec4899', '#0ea5e9'][Math.floor(Math.random() * 6)],
    rotation: Math.random() * 360,
  })), [accent]);
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden>
      {particles.map(p => (
        <motion.div key={p.id} className="absolute rounded-sm"
          style={{ width: p.size, height: p.size, left: `${p.x}%`, top: -10, background: p.color, rotate: `${p.rotation}deg` }}
          initial={{ y: -20, opacity: 1 }} animate={{ y: 600, opacity: 0, rotate: `${p.rotation + 360}deg` }}
          transition={{ duration: 2 + Math.random(), delay: p.delay, ease: 'easeIn' }} />
      ))}
    </div>
  );
}

/* ─── Quiz result ring ─── */
function QuizResultRing({ correct, total, color }: { correct: number; total: number; color: string }) {
  const pct = total > 0 ? (correct / total) * 100 : 0;
  const circ = 2 * Math.PI * 38;
  const offset = circ * (1 - pct / 100);
  return (
    <div className="relative w-24 h-24">
      <svg width={96} height={96} viewBox="0 0 96 96" className="absolute inset-0">
        <circle cx={48} cy={48} r={38} fill="none" stroke="#f3f4f6" strokeWidth={6} />
        <circle cx={48} cy={48} r={38} fill="none" stroke={color} strokeWidth={6} strokeLinecap="round"
          strokeDasharray={circ} strokeDashoffset={offset} transform="rotate(-90 48 48)"
          style={{ transition: 'stroke-dashoffset 1.5s ease-out' }} />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-xl" style={{ color }}>{correct}</span>
        <span className="text-[9px] text-gray-400">/{total}</span>
      </div>
    </div>
  );
}

/* ─── Section Content Card ─── */
function SectionCard({ section, index, total, accent, highlights, sectionIndex }: {
  section: ContentSection; index: number; total: number; accent: { color: string };
  highlights: TextHighlight[]; sectionIndex: number;
}) {
  const style = SECTION_STYLES[section.type];
  const isQuote = section.type === 'highlight' && (section.body.includes('—') || section.body.includes('–') || section.body.includes('"'));
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${style.iconBg}`}>{style.icon(accent.color)}</div>
          <span className="text-[10px] text-gray-400 uppercase tracking-wider">{style.label}</span>
        </div>
        <span className="text-[9px] text-gray-300">{index + 1} / {total}</span>
      </div>
      <div className={`rounded-2xl border p-5 ${style.bg} ${style.border} relative overflow-hidden`}>
        <DecoPattern color={accent.color} />
        <div className="relative z-10 lesson-selectable-text">
          {section.title && (
            <h3 className="text-gray-800 mb-3 flex items-center gap-2" style={{ fontSize: '15px' }}>
              {section.type === 'highlight' && <div className="w-1 h-5 rounded-full" style={{ background: accent.color }} />}
              {section.title}
            </h3>
          )}
          {isQuote ? (
            <div className="relative pl-4">
              <div className="absolute left-0 top-0 bottom-0 w-[3px] rounded-full" style={{ background: `${accent.color}40` }} />
              <p className="text-gray-700 text-sm leading-relaxed italic">
                <HighlightedText text={section.body} highlights={highlights} sectionIndex={sectionIndex} />
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              {section.body.split('\n').map((line, li) => {
                const trimmed = line.trim();
                if (!trimmed) return null;
                if (trimmed.startsWith('•') || trimmed.startsWith('-') || /^\d+\./.test(trimmed)) {
                  const bulletText = trimmed.replace(/^[•\-]\s*/, '').replace(/^\d+\.\s*/, '');
                  const num = /^\d+\./.test(trimmed) ? trimmed.match(/^(\d+)\./)?.[1] : null;
                  return (
                    <div key={li} className="flex items-start gap-2.5 py-1">
                      <div className="w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: `${accent.color}10` }}>
                        {num ? <span className="text-[10px]" style={{ color: accent.color }}>{num}</span>
                          : <div className="w-1.5 h-1.5 rounded-full" style={{ background: accent.color }} />}
                      </div>
                      <p className="text-gray-700 text-sm leading-relaxed flex-1">
                        <HighlightedText text={bulletText} highlights={highlights} sectionIndex={sectionIndex} />
                      </p>
                    </div>
                  );
                }
                return <p key={li} className="text-gray-700 text-sm leading-relaxed">
                  <HighlightedText text={trimmed} highlights={highlights} sectionIndex={sectionIndex} />
                </p>;
              })}
            </div>
          )}
        </div>
        {section.type === 'tip' && <div className="absolute bottom-3 right-3 opacity-[0.06]"><Lightbulb size={60} /></div>}
        {section.type === 'example' && <div className="absolute bottom-3 right-3 opacity-[0.06]"><BookOpen size={60} /></div>}
        {section.type === 'highlight' && <div className="absolute bottom-3 right-3 opacity-[0.06]"><Star size={60} /></div>}
      </div>
      <div className="flex items-center justify-center gap-1.5">
        <Eye size={10} className="text-gray-300" />
        <span className="text-[9px] text-gray-300">~{estimateReadingTime(section.body)} phút đọc</span>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   MAIN LESSON PAGE
   ═══════════════════════════════════════════════════ */
export function LessonPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { completeLesson, isLessonCompleted, toggleBookmark, bookmarkedLessons } = useApp();

  const lesson = allLessons.find(l => l.id === id);
  const category = lesson ? categories.find(c => c.id === lesson.categoryId) : null;

  const [step, setStep] = useState<LessonStep>('content');
  const [currentSectionIndex, setCurrentSectionIndex] = useState(0);
  const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [alreadyCompleted] = useState(() => lesson ? isLessonCompleted(lesson.id) : false);
  const completionTriggered = useRef(false);
  const [showTOC, setShowTOC] = useState(false);
  const [quizStreak, setQuizStreak] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);
  const [sectionNotes, setSectionNotes] = useState<Record<number, string>>({});
  const [showNoteInput, setShowNoteInput] = useState(false);
  const [noteText, setNoteText] = useState('');
  const contentRef = useRef<HTMLDivElement>(null);

  // ── Highlight state ──
  const [highlights, setHighlights] = useState<TextHighlight[]>([]);
  const [hlToolbar, setHlToolbar] = useState<{ x: number; y: number; text: string } | null>(null);
  const [showHLPanel, setShowHLPanel] = useState(false);

  // Load highlights on mount
  useEffect(() => {
    if (lesson) setHighlights(loadHL(lesson.id));
  }, [lesson?.id]);

  const format: LessonFormat = lesson?.format || 'text';
  const accent = category
    ? CATEGORY_ACCENTS[category.id] || { color: '#0066b3', gradient: 'from-[#0066b3] to-[#0080d4]', light: '#f0f7ff' }
    : { color: '#0066b3', gradient: 'from-[#0066b3] to-[#0080d4]', light: '#f0f7ff' };
  const formatInfo = FORMAT_LABELS[format];

  const sections = lesson?.content.sections || [];
  const quizQuestions = lesson?.content.quiz || [];
  const hasContentSections = sections.length > 0;
  const hasQuiz = quizQuestions.length > 0;
  const isSpecialFormat = format !== 'text';

  // Timer
  useEffect(() => {
    if (step !== 'complete') {
      const timer = setInterval(() => setTimeElapsed(t => t + 1), 1000);
      return () => clearInterval(timer);
    }
  }, [step]);

  // Complete lesson
  useEffect(() => {
    if (step === 'complete' && lesson && !alreadyCompleted && !completionTriggered.current) {
      completionTriggered.current = true;
      const minutes = Math.max(1, Math.round(timeElapsed / 60));
      completeLesson(lesson.id, lesson.xp, minutes);
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
    }
  }, [step, lesson, alreadyCompleted, timeElapsed, completeLesson]);

  // ── Swipe navigation ──
  const handleSwipeNext = useCallback(() => {
    if (step === 'content' && format === 'text' && currentSectionIndex < sections.length - 1) {
      setCurrentSectionIndex(i => i + 1);
      contentRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [step, format, currentSectionIndex, sections.length]);

  const handleSwipePrev = useCallback(() => {
    if (step === 'content' && format === 'text' && currentSectionIndex > 0) {
      setCurrentSectionIndex(i => i - 1);
      contentRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [step, format, currentSectionIndex]);

  const swipeHandlers = useSwipeGesture({
    onSwipeLeft: handleSwipeNext,
    onSwipeRight: handleSwipePrev,
    enabled: step === 'content' && format === 'text' && !showNoteInput && !showTOC && !hlToolbar,
  });

  // ── Text selection handler for highlights ──
  const handleTextSelection = useCallback(() => {
    if (step !== 'content' || format !== 'text') return;
    const sel = window.getSelection();
    if (!sel || sel.isCollapsed || !sel.toString().trim()) {
      return;
    }
    const text = sel.toString().trim();
    if (text.length < 3 || text.length > 300) return;
    const range = sel.getRangeAt(0);
    const rect = range.getBoundingClientRect();
    setHlToolbar({ x: rect.left + rect.width / 2, y: rect.top, text });
  }, [step, format]);

  useEffect(() => {
    document.addEventListener('mouseup', handleTextSelection);
    document.addEventListener('touchend', handleTextSelection);
    return () => {
      document.removeEventListener('mouseup', handleTextSelection);
      document.removeEventListener('touchend', handleTextSelection);
    };
  }, [handleTextSelection]);

  const handleHighlight = useCallback((color: string) => {
    if (!hlToolbar || !lesson) return;
    const newHL: TextHighlight = {
      id: `hl-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      sectionIndex: currentSectionIndex,
      text: hlToolbar.text,
      color,
    };
    const updated = [...highlights, newHL];
    setHighlights(updated);
    saveHL(lesson.id, updated);
    window.getSelection()?.removeAllRanges();
    setHlToolbar(null);
    toast.success('Đã đánh dấu!', { icon: '✨', duration: 1200 });
  }, [hlToolbar, lesson, currentSectionIndex, highlights]);

  const handleDeleteHighlight = useCallback((hlId: string) => {
    if (!lesson) return;
    const updated = highlights.filter(h => h.id !== hlId);
    setHighlights(updated);
    saveHL(lesson.id, updated);
  }, [lesson, highlights]);

  if (!lesson || !category) {
    return (
      <div className="flex items-center justify-center h-full bg-white">
        <div className="text-center">
          <div className="w-16 h-16 rounded-2xl bg-gray-50 flex items-center justify-center mx-auto mb-3">
            <BookOpen size={24} className="text-gray-300" />
          </div>
          <p className="text-gray-500 text-sm">Không tìm thấy bài học</p>
          <button onClick={() => navigate('/')} className="text-[#0066b3] mt-3 text-sm">Quay về trang chủ</button>
        </div>
      </div>
    );
  }

  const totalSteps = (isSpecialFormat ? 1 : sections.length) + quizQuestions.length;
  const currentStepNum = step === 'content'
    ? (isSpecialFormat ? 0 : currentSectionIndex)
    : (isSpecialFormat ? 1 : sections.length) + currentQuizIndex;
  const progressPercent = step === 'complete' ? 100 : ((currentStepNum + 1) / Math.max(totalSteps, 1)) * 100;
  const isBookmarked = bookmarkedLessons.includes(lesson.id);
  const totalReadingTime = sections.reduce((sum, s) => sum + estimateReadingTime(s.body), 0);
  const sectionHighlightCount = highlights.filter(h => h.sectionIndex === currentSectionIndex).length;

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const handleNextSection = () => {
    if (!isSpecialFormat && currentSectionIndex < sections.length - 1) {
      setCurrentSectionIndex(i => i + 1);
      contentRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (hasQuiz) {
      setStep('quiz');
      setCurrentQuizIndex(0);
      contentRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setStep('complete');
    }
  };

  const handlePrevSection = () => {
    if (!isSpecialFormat && currentSectionIndex > 0) {
      setCurrentSectionIndex(i => i - 1);
      contentRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSpecialFormatComplete = () => {
    if (hasQuiz) { setStep('quiz'); setCurrentQuizIndex(0); }
    else setStep('complete');
  };

  const handleSelectAnswer = (index: number) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(index);
    setShowExplanation(true);
    if (index === quizQuestions[currentQuizIndex].correctIndex) { setCorrectAnswers(c => c + 1); setQuizStreak(s => s + 1); }
    else setQuizStreak(0);
  };

  const handleNextQuiz = () => {
    if (currentQuizIndex < quizQuestions.length - 1) {
      setCurrentQuizIndex(i => i + 1); setSelectedAnswer(null); setShowExplanation(false);
      contentRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
    } else setStep('complete');
  };

  const handleSaveNote = () => {
    if (!noteText.trim()) return;
    setSectionNotes(prev => ({ ...prev, [currentSectionIndex]: noteText.trim() }));
    toast.success('Ghi chú đã lưu!', { icon: '📝', duration: 1500 });
    setShowNoteInput(false); setNoteText('');
  };

  const handleGoToSection = (idx: number) => {
    if (step !== 'content') setStep('content');
    setCurrentSectionIndex(idx);
    contentRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const nextLesson = allLessons.find(l => l.categoryId === lesson.categoryId && l.order === lesson.order + 1);

  return (
    <div className="h-full flex flex-col max-w-lg mx-auto bg-white relative">
      {/* ═══ IMMERSIVE TOP BAR ═══ */}
      <div className="flex-shrink-0 relative overflow-hidden" style={{ background: accent.light }}>
        <DecoPattern color={accent.color} />
        <div className="relative z-10 px-4 pt-12 pb-3">
          <div className="flex items-center justify-between mb-3">
            <button onClick={() => navigate(-1)} className="w-9 h-9 rounded-xl bg-white/80 backdrop-blur-sm flex items-center justify-center border border-white/50 shadow-sm active:scale-95 transition-transform">
              <ArrowLeft size={17} className="text-gray-600" />
            </button>
            <div className="flex items-center gap-1.5">
              <div className="flex items-center gap-1.5 bg-white/80 backdrop-blur-sm rounded-full px-2.5 py-1.5 border border-white/50 shadow-sm">
                <Clock size={11} className="text-gray-400" />
                <span className="text-[11px] text-gray-500 tabular-nums">{formatTime(timeElapsed)}</span>
              </div>
              {format === 'text' && sections.length > 1 && (
                <button onClick={() => setShowTOC(true)} className="w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center border border-white/50 shadow-sm">
                  <List size={13} className="text-gray-500" />
                </button>
              )}
              {/* Highlights button */}
              {highlights.length > 0 && (
                <button onClick={() => setShowHLPanel(true)} className="w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center border border-white/50 shadow-sm relative">
                  <Highlighter size={13} className="text-amber-500" />
                  <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 bg-amber-500 text-white text-[7px] rounded-full flex items-center justify-center">{highlights.length}</span>
                </button>
              )}
              <button onClick={() => toggleBookmark(lesson.id)} className="w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center border border-white/50 shadow-sm">
                {isBookmarked ? <BookmarkCheck size={14} style={{ color: accent.color, fill: accent.color }} /> : <Bookmark size={14} className="text-gray-400" />}
              </button>
              <div className="flex items-center gap-1 bg-white/80 backdrop-blur-sm px-2 py-1 rounded-full border border-white/50 shadow-sm">
                <Zap size={11} className="text-amber-500" />
                <span className="text-[11px] text-amber-600">+{lesson.xp}</span>
              </div>
            </div>
          </div>

          <div className="mb-3">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-[10px] px-2 py-0.5 rounded-md" style={{ background: `${accent.color}12`, color: accent.color }}>
                {category.icon} {category.name}
              </span>
              {format !== 'text' && (
                <span className="text-[9px] px-1.5 py-0.5 rounded-md flex items-center gap-0.5" style={{ background: `${formatInfo.color}12`, color: formatInfo.color }}>
                  {formatInfo.icon} {formatInfo.label}
                </span>
              )}
              {format === 'text' && (
                <span className="text-[9px] text-gray-400 flex items-center gap-0.5"><Clock size={8} /> ~{totalReadingTime} phút</span>
              )}
            </div>
            <h1 className="text-gray-900" style={{ fontSize: '18px' }}>{lesson.title}</h1>
            <p className="text-gray-400 text-[12px] mt-0.5 leading-relaxed">{lesson.description}</p>
          </div>

          <div className="relative">
            <div className="w-full h-[5px] bg-white/60 rounded-full overflow-hidden shadow-inner">
              <motion.div className="h-full rounded-full" style={{ background: `linear-gradient(90deg, ${accent.color}, ${accent.color}bb)` }}
                initial={{ width: 0 }} animate={{ width: `${progressPercent}%` }} transition={{ duration: 0.4, ease: 'easeOut' }} />
            </div>
            <div className="flex items-center justify-between mt-1.5">
              <div className="flex items-center gap-1">
                {step === 'content' && format === 'text' && (
                  <span className="text-[9px] text-gray-400">Phần {currentSectionIndex + 1}/{sections.length}{hasQuiz && ` · ${quizQuestions.length} quiz`}</span>
                )}
                {step === 'quiz' && <span className="text-[9px] text-gray-400">Quiz {currentQuizIndex + 1}/{quizQuestions.length}</span>}
                {step === 'complete' && <span className="text-[9px]" style={{ color: accent.color }}>Hoàn thành!</span>}
              </div>
              <span className="text-[9px] tabular-nums" style={{ color: accent.color }}>{Math.round(progressPercent)}%</span>
            </div>
          </div>
        </div>
      </div>

      {/* ═══ CONTENT AREA with swipe ═══ */}
      <div ref={contentRef} className="flex-1 overflow-y-auto"
        {...swipeHandlers}
        onClick={() => { if (hlToolbar) setHlToolbar(null); }}
      >
        <AnimatePresence mode="wait">
          {/* ──── CONTENT STEP ──── */}
          {step === 'content' && (
            <motion.div key={isSpecialFormat ? 'special-content' : `section-${currentSectionIndex}`}
              initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.25 }} className="px-5 py-4">

              {lesson.objective && currentSectionIndex === 0 && (
                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
                  className="flex items-start gap-2.5 p-3.5 rounded-2xl mb-5 border relative overflow-hidden"
                  style={{ background: `${accent.color}04`, borderColor: `${accent.color}12` }}>
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `${accent.color}10` }}>
                    <Target size={14} style={{ color: accent.color }} />
                  </div>
                  <div>
                    <span className="text-[9px] text-gray-400 uppercase tracking-wider">Mục tiêu bài học</span>
                    <p className="text-[12px] text-gray-600 mt-0.5 leading-relaxed">{lesson.objective}</p>
                  </div>
                  <div className="absolute top-0 right-0 w-16 h-16 opacity-[0.03]" style={{ background: accent.color, borderRadius: '0 0 0 100%' }} />
                </motion.div>
              )}

              {format === 'flashcard' && lesson.content.flashcards && <FlashcardPlayer cards={lesson.content.flashcards} accentColor={accent.color} gradient={accent.gradient} onComplete={handleSpecialFormatComplete} />}
              {format === 'video' && lesson.content.video && <VideoPlayer video={lesson.content.video} accentColor={accent.color} gradient={accent.gradient} onComplete={handleSpecialFormatComplete} />}
              {format === 'audio' && lesson.content.audio && <AudioPlayer audio={lesson.content.audio} accentColor={accent.color} gradient={accent.gradient} title={lesson.title} onComplete={handleSpecialFormatComplete} />}
              {format === 'infographic' && lesson.content.infographic && <InfographicViewer infographic={lesson.content.infographic} accentColor={accent.color} gradient={accent.gradient} onComplete={handleSpecialFormatComplete} />}

              {format === 'text' && hasContentSections && (
                <div className="space-y-0">
                  <SectionCard
                    section={sections[currentSectionIndex]}
                    index={currentSectionIndex}
                    total={sections.length}
                    accent={accent}
                    highlights={highlights}
                    sectionIndex={currentSectionIndex}
                  />

                  {/* Section note */}
                  {sectionNotes[currentSectionIndex] && !showNoteInput && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                      className="mt-3 flex items-start gap-2 p-2.5 rounded-xl bg-amber-50/60 border border-amber-100/50">
                      <PenLine size={11} className="text-amber-400 flex-shrink-0 mt-0.5" />
                      <p className="text-[11px] text-amber-700/70 leading-relaxed flex-1">{sectionNotes[currentSectionIndex]}</p>
                      <button onClick={() => { setNoteText(sectionNotes[currentSectionIndex]); setShowNoteInput(true); }} className="text-[9px] text-amber-500">Sửa</button>
                    </motion.div>
                  )}

                  <AnimatePresence>
                    {showNoteInput && (
                      <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="mt-3 overflow-hidden">
                        <div className="p-3 rounded-xl bg-gray-50 border border-gray-100">
                          <textarea value={noteText} onChange={e => setNoteText(e.target.value)}
                            placeholder="Ghi chú cho phần này..."
                            className="w-full bg-white rounded-lg px-3 py-2 text-xs text-gray-800 placeholder:text-gray-300 outline-none border border-gray-100 focus:border-gray-300 resize-none"
                            rows={2} maxLength={300} autoFocus />
                          <div className="flex justify-end gap-1.5 mt-2">
                            <button onClick={() => { setShowNoteInput(false); setNoteText(''); }} className="text-[10px] text-gray-400 px-2 py-1 rounded-md hover:bg-gray-100">Hủy</button>
                            <button onClick={handleSaveNote} className="text-[10px] text-white px-3 py-1 rounded-md" style={{ background: accent.color }}>Lưu</button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="mt-6 space-y-3">
                    {/* Swipe hint */}
                    {sections.length > 1 && currentSectionIndex === 0 && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}
                        className="flex items-center justify-center gap-1 text-[9px] text-gray-300">
                        <ArrowLeft size={8} /> Vuốt trái/phải để chuyển phần <ArrowRight size={8} />
                      </motion.div>
                    )}
                    <div className="flex items-center justify-center gap-1.5">
                      {sections.map((_, i) => (
                        <button key={i} onClick={() => handleGoToSection(i)}
                          className={`rounded-full transition-all duration-300 ${i === currentSectionIndex ? 'h-2 w-7' : i < currentSectionIndex ? 'w-2 h-2' : 'w-2 h-2 bg-gray-200'}`}
                          style={i === currentSectionIndex ? { background: `linear-gradient(90deg, ${accent.color}, ${accent.color}bb)` } : i < currentSectionIndex ? { background: `${accent.color}40` } : undefined} />
                      ))}
                      {hasQuiz && (
                        <div className="flex items-center gap-1.5 ml-2">
                          <div className="w-px h-3 bg-gray-200" />
                          {quizQuestions.map((_, i) => <div key={`q-${i}`} className="w-2 h-2 rounded-full bg-gray-200" />)}
                        </div>
                      )}
                    </div>
                    {!showNoteInput && (
                      <div className="flex justify-center gap-2">
                        <button onClick={() => setShowNoteInput(true)}
                          className="flex items-center gap-1.5 text-[10px] text-gray-400 px-3 py-1.5 rounded-full bg-gray-50 hover:bg-gray-100 transition-colors">
                          <PenLine size={10} /> Ghi chú
                        </button>
                        {sectionHighlightCount > 0 && (
                          <button onClick={() => setShowHLPanel(true)}
                            className="flex items-center gap-1.5 text-[10px] text-amber-500 px-3 py-1.5 rounded-full bg-amber-50 hover:bg-amber-100/80 transition-colors">
                            <Highlighter size={10} /> {sectionHighlightCount} highlight
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {/* ──── QUIZ STEP ──── */}
          {step === 'quiz' && hasQuiz && (
            <motion.div key={`quiz-${currentQuizIndex}`}
              initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.25 }} className="px-5 py-4">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: `${accent.color}10` }}>
                    <Brain size={15} style={{ color: accent.color }} />
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded-full" style={{ background: `${accent.color}10`, color: accent.color }}>
                    Câu hỏi {currentQuizIndex + 1}/{quizQuestions.length}
                  </span>
                </div>
                {quizStreak > 1 && (
                  <motion.div initial={{ scale: 0, rotate: -20 }} animate={{ scale: 1, rotate: 0 }}
                    className="flex items-center gap-1 px-2 py-1 rounded-full bg-orange-50 border border-orange-100">
                    <Flame size={11} className="text-orange-500" />
                    <span className="text-[10px] text-orange-600">{quizStreak} streak!</span>
                  </motion.div>
                )}
              </div>
              <h3 className="text-gray-800 mb-5 leading-relaxed" style={{ fontSize: '15px' }}>{quizQuestions[currentQuizIndex].question}</h3>
              <div className="space-y-2.5">
                {quizQuestions[currentQuizIndex].options.map((option, i) => {
                  const isSelected = selectedAnswer === i;
                  const isCorrect = i === quizQuestions[currentQuizIndex].correctIndex;
                  const showResult = showExplanation;
                  let cardStyle = 'border-gray-100 bg-white shadow-sm';
                  let indStyle = 'border-gray-200 text-gray-400';
                  if (showResult && isCorrect) { cardStyle = 'border-emerald-200 bg-emerald-50/80'; indStyle = 'border-emerald-500 bg-emerald-500 text-white'; }
                  else if (showResult && isSelected && !isCorrect) { cardStyle = 'border-red-200 bg-red-50/80'; indStyle = 'border-red-500 bg-red-500 text-white'; }
                  else if (isSelected) { cardStyle = 'bg-white shadow-md'; indStyle = 'text-white'; }
                  return (
                    <motion.button key={i} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
                      onClick={() => handleSelectAnswer(i)} disabled={selectedAnswer !== null}
                      className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center gap-3.5 active:scale-[0.98] ${cardStyle}`}
                      style={isSelected && !showResult ? { borderColor: `${accent.color}40` } : undefined}>
                      <div className={`w-8 h-8 rounded-xl border-2 flex items-center justify-center flex-shrink-0 text-xs transition-all ${indStyle}`}
                        style={isSelected && !showResult ? { borderColor: accent.color, background: accent.color } : undefined}>
                        {showResult && isCorrect ? <CheckCircle2 size={15} /> : showResult && isSelected && !isCorrect ? <XCircle size={15} /> : String.fromCharCode(65 + i)}
                      </div>
                      <span className="text-sm text-gray-700 leading-relaxed">{option}</span>
                    </motion.button>
                  );
                })}
              </div>
              <AnimatePresence>
                {showExplanation && (
                  <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mt-5">
                    <div className={`p-4 rounded-2xl border relative overflow-hidden ${selectedAnswer === quizQuestions[currentQuizIndex].correctIndex ? 'bg-gradient-to-br from-emerald-50 to-green-50/50 border-emerald-200/60' : 'bg-gradient-to-br from-amber-50 to-orange-50/50 border-amber-200/60'}`}>
                      <div className="flex items-center gap-2 mb-2.5">
                        {selectedAnswer === quizQuestions[currentQuizIndex].correctIndex ? (
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-lg bg-emerald-100 flex items-center justify-center"><CheckCircle2 size={13} className="text-emerald-500" /></div>
                            <span className="text-sm text-emerald-700">Chính xác!</span>
                            {quizStreak > 1 && <span className="text-[9px] text-orange-500 flex items-center gap-0.5"><Flame size={9} /> {quizStreak}x</span>}
                          </div>
                        ) : (
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-lg bg-amber-100 flex items-center justify-center"><Lightbulb size={13} className="text-amber-500" /></div>
                            <span className="text-sm text-amber-700">Giải thích</span>
                          </div>
                        )}
                      </div>
                      <p className="text-[12px] text-gray-600 leading-relaxed">{quizQuestions[currentQuizIndex].explanation}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              <div className="flex items-center justify-center gap-1.5 mt-6">
                {!isSpecialFormat && sections.map((_, i) => <div key={i} className="w-2 h-2 rounded-full" style={{ background: `${accent.color}35` }} />)}
                {isSpecialFormat && <div className="w-2 h-2 rounded-full" style={{ background: accent.color }} />}
                <div className="w-px h-3 bg-gray-200 mx-1" />
                {quizQuestions.map((_, i) => (
                  <div key={`q-${i}`} className={`rounded-full transition-all duration-300 ${i === currentQuizIndex ? 'h-2 w-7' : i < currentQuizIndex ? 'w-2 h-2' : 'w-2 h-2 bg-gray-200'}`}
                    style={i === currentQuizIndex ? { background: `linear-gradient(90deg, ${accent.color}, ${accent.color}bb)` } : i < currentQuizIndex ? { background: `${accent.color}40` } : undefined} />
                ))}
              </div>
            </motion.div>
          )}

          {/* ──── COMPLETE STEP ──── */}
          {step === 'complete' && (
            <motion.div key="complete" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="relative px-5 py-6">
              {showConfetti && <ConfettiParticles accent={accent.color} />}
              <div className="flex flex-col items-center text-center">
                <motion.div initial={{ scale: 0, rotate: -10 }} animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 200, delay: 0.15 }}
                  className="w-28 h-28 rounded-3xl flex items-center justify-center mb-5 relative overflow-hidden shadow-xl"
                  style={{ background: `linear-gradient(135deg, ${accent.color}, ${accent.color}bb)` }}>
                  <PartyPopper size={44} className="text-white" />
                  <div className="absolute inset-0" style={{ background: 'linear-gradient(105deg, transparent 35%, rgba(255,255,255,0.25) 50%, transparent 65%)', animation: 'cdp-shimmer 3s ease-in-out infinite' }} />
                  <div className="absolute inset-0 rounded-3xl" style={{ boxShadow: `0 0 40px ${accent.color}30` }} />
                </motion.div>

                <motion.h2 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="text-xl text-gray-800">
                  {alreadyCompleted ? 'Ôn tập hoàn tất!' : 'Tuyệt vời!'}
                </motion.h2>
                <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }} className="text-sm text-gray-500 mt-1.5 max-w-[260px]">
                  {alreadyCompleted ? 'Bạn đã ôn lại bài học thành công!' : 'Bạn đã hoàn thành bài học thành công!'}
                </motion.p>

                {format !== 'text' && (
                  <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.5 }}
                    className="flex items-center gap-1.5 mt-2 px-3 py-1 rounded-full" style={{ background: `${formatInfo.color}10`, color: formatInfo.color }}>
                    {formatInfo.icon}<span className="text-[10px]">{formatInfo.label} hoàn thành</span>
                  </motion.div>
                )}

                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55 }} className="w-full mt-6 grid grid-cols-3 gap-2">
                  {!alreadyCompleted && (
                    <div className="rounded-2xl p-3 border text-center" style={{ background: `${accent.color}04`, borderColor: `${accent.color}10` }}>
                      <div className="flex items-center justify-center mb-1"><Zap size={16} className="text-amber-500" /></div>
                      <p className="text-lg" style={{ color: accent.color }}>+{lesson.xp}</p>
                      <p className="text-[9px] text-gray-400">XP kiếm được</p>
                    </div>
                  )}
                  <div className="rounded-2xl p-3 border border-gray-100 text-center bg-gray-50/50">
                    <div className="flex items-center justify-center mb-1"><Clock size={16} className="text-gray-400" /></div>
                    <p className="text-lg text-gray-700">{formatTime(timeElapsed)}</p>
                    <p className="text-[9px] text-gray-400">Thời gian</p>
                  </div>
                  {hasQuiz && (
                    <div className="rounded-2xl p-3 border border-gray-100 text-center bg-gray-50/50">
                      <div className="flex items-center justify-center mb-1"><Brain size={16} className="text-emerald-500" /></div>
                      <p className="text-lg text-emerald-600">{correctAnswers}/{quizQuestions.length}</p>
                      <p className="text-[9px] text-gray-400">Quiz đúng</p>
                    </div>
                  )}
                </motion.div>

                {hasQuiz && quizQuestions.length > 1 && (
                  <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.7 }} className="mt-5 flex flex-col items-center">
                    <QuizResultRing correct={correctAnswers} total={quizQuestions.length} color={accent.color} />
                    <p className="text-[10px] text-gray-400 mt-2">
                      {correctAnswers === quizQuestions.length ? 'Xuất sắc! Bạn đã trả lời đúng tất cả!' :
                       correctAnswers >= quizQuestions.length * 0.7 ? 'Rất tốt! Hãy ôn lại phần sai nhé.' :
                       'Hãy ôn tập lại bài học để cải thiện kết quả.'}
                    </p>
                  </motion.div>
                )}

                {sections.length > 0 && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}
                    className="w-full mt-5 p-4 rounded-2xl border text-left relative overflow-hidden"
                    style={{ background: `${accent.color}03`, borderColor: `${accent.color}10` }}>
                    <div className="flex items-center gap-2 mb-2">
                      <Sparkles size={13} style={{ color: accent.color }} />
                      <span className="text-[11px] text-gray-600">Điểm chính bài học</span>
                    </div>
                    <div className="space-y-1.5">
                      {sections.filter(s => s.type === 'highlight' || s.type === 'tip').slice(0, 2).map((s, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <div className="w-1 h-1 rounded-full mt-1.5 flex-shrink-0" style={{ background: accent.color }} />
                          <p className="text-[11px] text-gray-500 leading-relaxed line-clamp-2">{s.title || s.body.slice(0, 80)}</p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* ══ SPACED REPETITION REMINDER ══ */}
                {!alreadyCompleted && <SpacedRepetitionCard lessonId={lesson.id} accent={accent} />}

                {/* Highlights summary on completion */}
                {highlights.length > 0 && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.95 }}
                    className="w-full mt-4 p-4 rounded-2xl border border-amber-100/50 bg-amber-50/30 text-left">
                    <div className="flex items-center gap-2 mb-2">
                      <Highlighter size={13} className="text-amber-500" />
                      <span className="text-[11px] text-gray-600">{highlights.length} đoạn đã đánh dấu</span>
                    </div>
                    <div className="space-y-1">
                      {highlights.slice(0, 3).map(hl => (
                        <div key={hl.id} className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-sm flex-shrink-0" style={{ background: hl.color }} />
                          <p className="text-[10px] text-gray-500 truncate">&ldquo;{hl.text}&rdquo;</p>
                        </div>
                      ))}
                      {highlights.length > 3 && <p className="text-[9px] text-gray-400">+{highlights.length - 3} đoạn nữa</p>}
                    </div>
                  </motion.div>
                )}

                {nextLesson && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.0 }} className="w-full mt-4">
                    <button onClick={() => navigate(`/lesson/${nextLesson.id}`)}
                      className="w-full flex items-center gap-3 p-3.5 rounded-2xl border border-gray-100 bg-gray-50/50 hover:bg-gray-50 transition-colors text-left">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${accent.color}10` }}>
                        <ArrowRight size={16} style={{ color: accent.color }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="text-[9px] text-gray-400 uppercase tracking-wider">Bài tiếp theo</span>
                        <p className="text-xs text-gray-700 truncate">{nextLesson.title}</p>
                      </div>
                      <ChevronRight size={16} className="text-gray-300" />
                    </button>
                  </motion.div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ═══ BOTTOM ACTION BAR ═══ */}
      {step === 'content' && format === 'text' ? (
        <div className="px-5 pb-8 pt-3 bg-white border-t border-gray-50 flex-shrink-0">
          <div className="flex gap-2">
            {currentSectionIndex > 0 && (
              <button onClick={handlePrevSection} className="w-12 rounded-2xl border border-gray-100 flex items-center justify-center active:scale-95 transition-transform bg-gray-50">
                <ArrowLeft size={16} className="text-gray-400" />
              </button>
            )}
            <button onClick={handleNextSection}
              className="flex-1 py-3.5 rounded-2xl text-white text-sm shadow-lg active:scale-[0.98] transition-transform flex items-center justify-center gap-2 relative overflow-hidden"
              style={{ background: `linear-gradient(135deg, ${accent.color}, ${accent.color}cc)` }}>
              <div className="absolute inset-0" style={{ background: 'linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.15) 50%, transparent 60%)', animation: 'cdp-shimmer 3s ease-in-out infinite' }} />
              <span className="relative z-10 flex items-center gap-2">
                {currentSectionIndex < sections.length - 1 ? <span className="contents-wrapper flex items-center gap-2">Tiếp tục <ChevronRight size={16} /></span>
                  : hasQuiz ? <span className="contents-wrapper flex items-center gap-2">Bắt đầu Quiz <Brain size={16} /></span>
                  : <span className="contents-wrapper flex items-center gap-2">Hoàn thành <CheckCircle2 size={16} /></span>}
              </span>
            </button>
          </div>
        </div>
      ) : step === 'quiz' && showExplanation ? (
        <div className="px-5 pb-8 pt-3 bg-white border-t border-gray-50 flex-shrink-0">
          <button onClick={handleNextQuiz}
            className="w-full py-3.5 rounded-2xl text-white text-sm shadow-lg active:scale-[0.98] transition-transform flex items-center justify-center gap-2 relative overflow-hidden"
            style={{ background: `linear-gradient(135deg, ${accent.color}, ${accent.color}cc)` }}>
            <div className="absolute inset-0" style={{ background: 'linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.15) 50%, transparent 60%)', animation: 'cdp-shimmer 3s ease-in-out infinite' }} />
            <span className="relative z-10 flex items-center gap-2">
              {currentQuizIndex < quizQuestions.length - 1 ? <span className="contents-wrapper flex items-center gap-2">Câu tiếp theo <ChevronRight size={16} /></span>
                : <span className="contents-wrapper flex items-center gap-2">Xem kết quả <Trophy size={16} /></span>}
            </span>
          </button>
        </div>
      ) : step === 'complete' ? (
        <div className="px-5 pb-8 pt-3 bg-white border-t border-gray-50 flex gap-3 flex-shrink-0">
          <button onClick={() => navigate('/')} className="flex-1 py-3.5 rounded-2xl text-sm border active:scale-[0.98] transition-transform"
            style={{ borderColor: `${accent.color}25`, color: accent.color, background: `${accent.color}04` }}>
            Trang chủ
          </button>
          {nextLesson ? (
            <button onClick={() => navigate(`/lesson/${nextLesson.id}`)}
              className="flex-1 py-3.5 rounded-2xl text-white text-sm shadow-lg active:scale-[0.98] transition-transform relative overflow-hidden"
              style={{ background: `linear-gradient(135deg, ${accent.color}, ${accent.color}cc)` }}>
              <div className="absolute inset-0" style={{ background: 'linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.15) 50%, transparent 60%)', animation: 'cdp-shimmer 3s ease-in-out infinite' }} />
              <span className="relative z-10">Bài tiếp theo</span>
            </button>
          ) : (
            <button onClick={() => navigate(`/category/${category.id}`)}
              className="flex-1 py-3.5 rounded-2xl text-white text-sm shadow-lg active:scale-[0.98] transition-transform"
              style={{ background: `linear-gradient(135deg, ${accent.color}, ${accent.color}cc)` }}>
              Xem lộ trình
            </button>
          )}
        </div>
      ) : null}

      {/* ═══ OVERLAYS ═══ */}
      <AnimatePresence>
        {showTOC && <TOCDrawer sections={sections} quizCount={quizQuestions.length} currentIndex={currentSectionIndex} step={step} accent={accent} onSelect={handleGoToSection} onClose={() => setShowTOC(false)} />}
      </AnimatePresence>

      <AnimatePresence>
        {showHLPanel && <HighlightsSummary highlights={highlights} sections={sections} onDelete={handleDeleteHighlight} onClose={() => setShowHLPanel(false)} accent={accent} />}
      </AnimatePresence>

      {/* Highlight toolbar popup */}
      <AnimatePresence>
        {hlToolbar && <HighlightToolbar position={{ x: hlToolbar.x, y: hlToolbar.y }} onHighlight={handleHighlight} onClose={() => { setHlToolbar(null); window.getSelection()?.removeAllRanges(); }} />}
      </AnimatePresence>
    </div>
  );
}
