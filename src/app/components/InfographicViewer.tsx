import React, { useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, ArrowDown, Sparkles } from 'lucide-react';
import type { InfographicContent } from '../data';

interface InfographicViewerProps {
  infographic: InfographicContent;
  accentColor: string;
  gradient: string;
  onComplete: () => void;
}

export function InfographicViewer({ infographic, accentColor, gradient, onComplete }: InfographicViewerProps) {
  const [expandedBlock, setExpandedBlock] = useState<number | null>(null);
  const totalBlocks = infographic.blocks.length;

  return (
    <div className="flex flex-col">
      {/* Title card */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl p-5 text-center relative overflow-hidden mb-5"
        style={{
          background: `linear-gradient(135deg, ${accentColor}10, ${accentColor}05)`,
          border: `1.5px solid ${accentColor}20`,
        }}
      >
        {/* Decorative dots */}
        <div className="absolute top-3 left-3 flex gap-1">
          {[0,1,2].map(i => (
            <div key={i} className="w-1.5 h-1.5 rounded-full" style={{ background: `${accentColor}${30 + i * 15}` }} />
          ))}
        </div>
        <div className="absolute top-3 right-3">
          <Sparkles size={14} style={{ color: `${accentColor}50` }} />
        </div>

        <h3 className="text-base text-gray-800 mt-1">{infographic.title}</h3>
        {infographic.subtitle && (
          <p className="text-[11px] text-gray-400 mt-1">{infographic.subtitle}</p>
        )}
        <div className="flex items-center justify-center gap-1 mt-2">
          <span className="text-[10px] px-2 py-0.5 rounded-full" style={{ background: `${accentColor}15`, color: accentColor }}>
            {totalBlocks} giai đoạn
          </span>
        </div>
      </motion.div>

      {/* Flow blocks */}
      <div className="relative">
        {/* Connecting line */}
        <div
          className="absolute left-8 top-6 bottom-6 w-0.5 rounded-full"
          style={{ background: `linear-gradient(to bottom, ${accentColor}30, ${accentColor}08)` }}
        />

        <div className="space-y-1">
          {infographic.blocks.map((block, i) => {
            const isExpanded = expandedBlock === i;
            const isLast = i === totalBlocks - 1;

            return (
              <div key={i}>
                <motion.div
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.12, type: 'spring', stiffness: 250 }}
                  onClick={() => setExpandedBlock(isExpanded ? null : i)}
                  className="relative flex items-start gap-3.5 p-3 rounded-2xl cursor-pointer transition-all active:scale-[0.98]"
                  style={{
                    background: isExpanded ? `${block.color}08` : 'transparent',
                    border: isExpanded ? `1px solid ${block.color}20` : '1px solid transparent',
                  }}
                >
                  {/* Step node */}
                  <div className="relative z-10 flex-shrink-0">
                    <motion.div
                      className="w-16 h-16 rounded-2xl flex flex-col items-center justify-center shadow-sm relative overflow-hidden"
                      style={{
                        background: `linear-gradient(135deg, ${block.color}15, ${block.color}08)`,
                        border: `1.5px solid ${block.color}30`,
                      }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {/* Step number */}
                      <div
                        className="absolute top-1 right-1.5 text-[8px] w-4 h-4 rounded-full flex items-center justify-center text-white"
                        style={{ background: block.color }}
                      >
                        {i + 1}
                      </div>
                      <span className="text-2xl">{block.icon}</span>
                    </motion.div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0 pt-1">
                    <h4 className="text-sm text-gray-800">{block.heading}</h4>

                    <motion.div
                      initial={false}
                      animate={{
                        height: isExpanded ? 'auto' : 36,
                        opacity: 1,
                      }}
                      className="overflow-hidden"
                    >
                      <p className="text-xs text-gray-500 mt-1 whitespace-pre-line leading-relaxed">
                        {block.body}
                      </p>
                    </motion.div>

                    {!isExpanded && block.body.includes('\n') && (
                      <span className="text-[9px] mt-1 inline-block" style={{ color: block.color }}>
                        Chạm để xem thêm...
                      </span>
                    )}
                  </div>
                </motion.div>

                {/* Arrow connector between blocks */}
                {!isLast && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.12 + 0.1 }}
                    className="flex justify-center py-0.5 relative z-10"
                  >
                    <motion.div
                      animate={{ y: [0, 3, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
                    >
                      <ArrowDown size={14} style={{ color: `${accentColor}35` }} />
                    </motion.div>
                  </motion.div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Summary card */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: totalBlocks * 0.12 + 0.2 }}
        className="mt-4 rounded-2xl p-4 border relative overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${accentColor}06, ${accentColor}02)`,
          borderColor: `${accentColor}15`,
        }}
      >
        <div className="flex items-start gap-2">
          <span className="text-lg">💡</span>
          <div>
            <h4 className="text-xs text-gray-700 mb-1">Tóm tắt</h4>
            <p className="text-[11px] text-gray-500 leading-relaxed">
              {infographic.summary}
            </p>
          </div>
        </div>

        {/* Decorative shimmer */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `linear-gradient(105deg, transparent 40%, ${accentColor}06 50%, transparent 60%)`,
            animation: 'cdp-shimmer 6s ease-in-out infinite',
          }}
        />
      </motion.div>

      {/* Complete button */}
      <motion.button
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: totalBlocks * 0.12 + 0.4 }}
        onClick={onComplete}
        className="mt-5 w-full py-3 rounded-2xl text-white text-sm flex items-center justify-center gap-2"
        style={{ background: accentColor }}
      >
        <CheckCircle2 size={16} />
        Đã hiểu, tiếp tục
      </motion.button>
    </div>
  );
}
