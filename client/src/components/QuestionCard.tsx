import { motion, useMotionValue, useTransform, PanInfo } from 'framer-motion';
import { Check, X } from 'lucide-react';

interface QuestionCardProps {
  question: {
    id: string;
    question: string;
    type: string;
    colorPalette: string[];
  };
  onSwipe: (direction: 'left' | 'right') => void;
  isTop: boolean;
  questionNumber: number;
  totalQuestions: number;
}

export default function QuestionCard({ question, onSwipe, isTop, questionNumber, totalQuestions }: QuestionCardProps) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-300, 0, 300], [-8, 0, 8]);
  const opacity = useTransform(x, [-300, -100, 0, 100, 300], [0.6, 1, 1, 1, 0.6]);

  const yesOpacity = useTransform(x, [0, 80, 150], [0, 0.5, 1]);
  const noOpacity = useTransform(x, [-150, -80, 0], [1, 0.5, 0]);

  const handleDragEnd = (_: any, info: PanInfo) => {
    const threshold = 100;
    if (info.offset.x > threshold) {
      onSwipe('right');
    } else if (info.offset.x < -threshold) {
      onSwipe('left');
    }
  };

  return (
    <motion.div
      className="cursor-grab active:cursor-grabbing"
      style={{ x, rotate, opacity }}
      drag={isTop ? 'x' : false}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.7}
      onDragEnd={handleDragEnd}
      whileHover={isTop ? { scale: 1.01 } : {}}
      data-testid={`question-card-${question.id}`}
    >
      <div className="relative w-[580px] max-w-[88vw] rounded-2xl overflow-hidden bg-[#0c0c12] border border-white/[0.04]">
        {/* Subtle inner glow */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/[0.01] to-transparent" />

        {/* Yes indicator */}
        <motion.div
          className="absolute top-5 right-5 z-20 flex items-center gap-2 rounded-lg px-4 py-2 font-medium text-sm text-white bg-emerald-500/90 backdrop-blur-sm"
          style={{ opacity: yesOpacity }}
        >
          <Check className="h-4 w-4" />
          EVET
        </motion.div>

        {/* No indicator */}
        <motion.div
          className="absolute top-5 left-5 z-20 flex items-center gap-2 rounded-lg px-4 py-2 font-medium text-sm text-white bg-white/10 backdrop-blur-sm"
          style={{ opacity: noOpacity }}
        >
          <X className="h-4 w-4" />
          HAYIR
        </motion.div>

        <div className="relative z-10 flex flex-col items-center justify-center p-8 text-center min-h-[260px]">
          {/* Question mark icon */}
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/[0.03] border border-white/[0.06]">
            <span className="text-2xl font-semibold text-white/40">?</span>
          </div>

          {/* Question text */}
          <h2 className="mb-8 text-2xl font-semibold text-white tracking-tight max-w-md leading-relaxed">
            {question.question}
          </h2>

          {/* Answer hints */}
          <div className="flex items-center gap-8 text-white/30">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/[0.03] border border-white/[0.04]">
                <X className="h-4 w-4 text-white/40" />
              </div>
              <span className="text-sm">Hayır</span>
            </div>
            <div className="h-6 w-px bg-white/[0.06]" />
            <div className="flex items-center gap-2">
              <span className="text-sm">Evet</span>
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/[0.03] border border-white/[0.04]">
                <Check className="h-4 w-4 text-white/40" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
