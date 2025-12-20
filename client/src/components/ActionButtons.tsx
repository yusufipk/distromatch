import { motion } from 'framer-motion';
import { Heart, X, RotateCcw, Zap, Minus } from 'lucide-react';

interface ActionButtonsProps {
  onLike: () => void;
  onDislike: () => void;
  onSuperLike?: () => void;
  onNeutral?: () => void;
  onReset?: () => void;
  showReset?: boolean;
  disabled?: boolean;
}

export default function ActionButtons({
  onLike,
  onDislike,
  onSuperLike,
  onNeutral,
  onReset,
  showReset = false,
  disabled = false,
}: ActionButtonsProps) {
  const KbdHint = ({ children }: { children: React.ReactNode }) => (
    <span className="ml-2 px-1.5 py-0.5 rounded bg-white/20 text-[10px] font-mono border border-white/10 uppercase">
      {children}
    </span>
  );

  return (
    <div className="relative z-[100] flex items-center justify-center gap-5">
      {/* Dislike button */}
      <motion.button
        className="group relative flex h-14 w-14 items-center justify-center rounded-xl bg-white/[0.03] border border-white/[0.06] transition-all duration-300 hover:bg-white/[0.06] hover:border-white/[0.1]"
        onClick={onDislike}
        disabled={disabled}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        data-testid="button-dislike"
      >
        <span className="absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-1 rounded-md bg-white/10 backdrop-blur-md border border-white/10 text-xs font-medium text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap flex items-center">
          {onNeutral ? 'Hayır' : 'Geç'} <KbdHint>←</KbdHint>
        </span>
        <X className="h-6 w-6 text-white/40 group-hover:text-white/70 transition-colors duration-300" strokeWidth={2} />
      </motion.button>

      {/* Neutral button (only for questions) */}
      {onNeutral && (
        <motion.button
          className="group relative flex h-14 w-14 items-center justify-center rounded-xl bg-white/[0.03] border border-white/[0.06] transition-all duration-300 hover:bg-white/[0.06] hover:border-white/[0.1]"
          onClick={onNeutral}
          disabled={disabled}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          data-testid="button-neutral"
        >
          <span className="absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-1 rounded-md bg-white/10 backdrop-blur-md border border-white/10 text-xs font-medium text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap flex items-center">
            Farketmez <KbdHint>↓</KbdHint>
          </span>
          <Minus className="h-6 w-6 text-white/40 group-hover:text-white/70 transition-colors duration-300" strokeWidth={2} />
        </motion.button>
      )}

      {/* Like button */}
      <motion.button
        className="group relative flex h-14 w-14 items-center justify-center rounded-xl bg-white text-[#0a0a0f] transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,255,255,0.15)]"
        onClick={onLike}
        disabled={disabled}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        data-testid="button-like"
      >
        <span className="absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-1 rounded-md bg-white/10 backdrop-blur-md border border-white/10 text-xs font-medium text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap flex items-center">
          {onNeutral ? 'Evet' : 'Beğen'} <KbdHint>→</KbdHint>
        </span>
        <Heart className="h-6 w-6" fill="currentColor" strokeWidth={2} />
      </motion.button>

      {/* Super like button */}
      {onSuperLike && (
        <motion.button
          className="group relative flex h-11 w-11 items-center justify-center rounded-xl bg-white/[0.02] border border-white/[0.04] transition-all duration-300 hover:bg-white/[0.04] hover:border-white/[0.08]"
          onClick={onSuperLike}
          disabled={disabled}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          data-testid="button-superlike"
        >
          <span className="absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-1 rounded-md bg-white/10 backdrop-blur-md border border-white/10 text-xs font-medium text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap flex items-center">
            Süper Beğen <KbdHint>↑</KbdHint>
          </span>
          <Zap className="h-4 w-4 text-white/30 group-hover:text-white/50 transition-colors duration-300" fill="currentColor" />
        </motion.button>
      )}

      {/* Reset button - Moved to the far right */}
      {showReset && onReset && (
        <motion.button
          className="group relative flex h-11 w-11 items-center justify-center rounded-xl bg-white/[0.02] border border-white/[0.04] transition-all duration-300 hover:bg-white/[0.04]"
          onClick={onReset}
          whileHover={{ scale: 1.05, rotate: -180 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 300 }}
          data-testid="button-reset"
        >
          <span className="absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-1 rounded-md bg-white/10 backdrop-blur-md border border-white/10 text-xs font-medium text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap flex items-center">
            Başa Dön
          </span>
          <RotateCcw className="h-4 w-4 text-white/30 group-hover:text-white/50 transition-colors duration-300" strokeWidth={2} />
        </motion.button>
      )}
    </div>
  );
}
