import { motion, useMotionValue, useTransform, PanInfo } from 'framer-motion';
import { Monitor, Zap, Settings, Feather } from 'lucide-react';

interface DECardProps {
  de: {
    id: string;
    name: string;
    description: string;
    style: string;
    resourceUsage: string;
    customization: string;
    colorPalette: string[];
    screenshot?: string;
  };
  onSwipe: (direction: 'left' | 'right' | 'super') => void;
  isTop: boolean;
}

const styleIcons: Record<string, typeof Monitor> = {
  'modern': Settings,
  'minimalist': Feather,
  'traditional': Monitor,
  'minimal': Feather,
  'mac-like': Monitor,
  'beautiful': Zap,
  'minimal-tiling': Settings,
};

const styleLabels: Record<string, string> = {
  'modern': 'Modern',
  'minimalist': 'Minimalist',
  'traditional': 'Geleneksel',
  'minimal': 'Minimal',
  'mac-like': 'Mac Benzeri',
  'beautiful': 'Gösterişli',
  'minimal-tiling': 'Tiling WM',
};

const resourceLabels: Record<string, string> = {
  'very-low': 'Çok Hafif',
  'low': 'Hafif',
  'low-medium': 'Hafif-Orta',
  'medium': 'Orta',
  'medium-high': 'Orta-Ağır',
  'high': 'Ağır',
};

export default function DECard({ de, onSwipe, isTop }: DECardProps) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-300, 0, 300], [-8, 0, 8]);
  const opacity = useTransform(x, [-300, -100, 0, 100, 300], [0.6, 1, 1, 1, 0.6]);

  const likeOpacity = useTransform(x, [0, 80, 150], [0, 0.5, 1]);
  const dislikeOpacity = useTransform(x, [-150, -80, 0], [1, 0.5, 0]);

  const handleDragEnd = (_: any, info: PanInfo) => {
    const threshold = 100;
    if (info.offset.x > threshold) {
      onSwipe('right');
    } else if (info.offset.x < -threshold) {
      onSwipe('left');
    }
  };

  const StyleIcon = styleIcons[de.style] || Monitor;

  return (
    <motion.div
      className="cursor-grab active:cursor-grabbing"
      style={{ x, rotate, opacity }}
      drag={isTop ? 'x' : false}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.7}
      onDragEnd={handleDragEnd}
      whileHover={isTop ? { scale: 1.01 } : {}}
      data-testid={`de-card-${de.id}`}
    >
      <div className="relative w-[820px] max-w-[92vw] rounded-2xl overflow-hidden bg-[#0c0c12] border border-white/[0.04]">
        {/* Subtle inner glow */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/[0.01] to-transparent" />

        {/* Like indicator */}
        <motion.div
          className="absolute top-5 right-5 z-20 rounded-lg px-4 py-2 font-medium text-sm text-white bg-emerald-500/90 backdrop-blur-sm"
          style={{ opacity: likeOpacity }}
        >
          SEVDİM
        </motion.div>

        {/* Dislike indicator */}
        <motion.div
          className="absolute top-5 left-5 z-20 rounded-lg px-4 py-2 font-medium text-sm text-white bg-white/10 backdrop-blur-sm"
          style={{ opacity: dislikeOpacity }}
        >
          GEÇ
        </motion.div>

        <div className="relative z-10 flex flex-row items-stretch min-h-[300px]">
          {/* Screenshot section */}
          {de.screenshot && (
            <div className="w-[480px] flex-shrink-0 overflow-hidden">
              <img
                src={`/de_screenshots/${de.screenshot}`}
                alt={`${de.name} screenshot`}
                className="h-full w-full object-cover opacity-80"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 w-[480px] bg-gradient-to-r from-transparent via-transparent to-[#0c0c12]" />
            </div>
          )}

          {/* Content section */}
          <div className="flex flex-1 flex-col items-start justify-center p-6 text-left">
            {/* Icon */}
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-white/[0.04] border border-white/[0.06]">
              <StyleIcon className="h-5 w-5 text-white/50" />
            </div>

            {/* Title */}
            <h2 className="mb-2 text-2xl font-semibold text-white tracking-tight">
              {de.name}
            </h2>

            {/* Description */}
            <p className="mb-5 max-w-xs text-sm text-white/40 leading-relaxed">
              {de.description}
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              <span className="rounded-lg px-3 py-1.5 text-xs font-medium bg-white/[0.03] text-white/50 border border-white/[0.04]">
                {styleLabels[de.style] || de.style}
              </span>
              <span className="rounded-lg px-3 py-1.5 text-xs font-medium bg-white/[0.03] text-white/50 border border-white/[0.04]">
                {resourceLabels[de.resourceUsage] || de.resourceUsage}
              </span>
              <span className="rounded-lg px-3 py-1.5 text-xs font-medium bg-white/[0.03] text-white/50 border border-white/[0.04]">
                Özelleştirme: {de.customization}
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
