import { motion } from 'framer-motion';
import { Trophy, Medal, Award, ExternalLink, RotateCcw, Download } from 'lucide-react';
import type { ScoredDistro } from '@/lib/scoring';
import type { RoastContext } from '@/data/roasts';
import { generateRoast } from '@/data/roasts';
import ShareButton from './ShareButton';

interface ResultsScreenProps {
  topDistros: ScoredDistro[];
  roastContext: RoastContext;
  onReset: () => void;
}

const rankIcons = [Trophy, Medal, Award];
const rankLabels = ['Birinci', 'İkinci', 'Üçüncü'];

export default function ResultsScreen({ topDistros, roastContext, onReset }: ResultsScreenProps) {
  const roastMessage = generateRoast(roastContext);

  if (!topDistros || topDistros.length === 0) {
    return (
      <motion.div
        className="flex flex-col items-center gap-6 px-4 py-8 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <h2 className="text-xl font-semibold text-white">Bir şeyler yanlış gitti</h2>
        <p className="text-white/40">Lütfen tekrar deneyin.</p>
        <button
          onClick={onReset}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.06] text-white/80 font-medium hover:bg-white/[0.06] transition-colors"
          data-testid="button-retry"
        >
          <RotateCcw className="h-4 w-4" />
          Tekrar Dene
        </button>
      </motion.div>
    );
  }

  return (
    <motion.div
      className="flex flex-col items-center gap-8 px-4 py-8 max-w-5xl mx-auto"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Header */}
      <motion.div
        className="text-center mb-4"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <h1 className="text-3xl font-semibold text-white tracking-tight mb-3">
          Senin İçin En Uygun Dağıtımlar
        </h1>
        <p className="text-white/40 text-base">
          Tercihlerine göre en uyumlu Linux dağıtımları
        </p>
      </motion.div>

      {/* Results grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
        {topDistros.map((distro, idx) => {
          const RankIcon = rankIcons[idx];
          const isFirst = idx === 0;

          return (
            <motion.div
              key={distro.id}
              className={`relative rounded-2xl overflow-hidden ${isFirst ? 'md:scale-105 md:z-10' : ''}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 + 0.3 }}
              data-testid={`result-distro-${distro.id}`}
            >
              <div className="absolute inset-0 bg-[#0c0c12]" />
              <div className={`absolute inset-0 rounded-2xl border ${isFirst ? 'border-white/[0.1]' : 'border-white/[0.04]'}`} />

              <div className="relative z-10 p-6">
                {/* Rank badge */}
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-2 rounded-lg px-3 py-1.5 bg-white/[0.03] border border-white/[0.04]">
                    <RankIcon className="h-4 w-4 text-white/40" />
                    <span className="text-xs font-medium text-white/50">
                      {rankLabels[idx]}
                    </span>
                  </div>
                  <div className="rounded-lg px-3 py-1.5 text-xs font-medium bg-white/[0.03] text-white/50 border border-white/[0.04]">
                    +{distro.score}
                  </div>
                </div>

                {/* Distro name */}
                <h2 className="text-xl font-semibold text-white tracking-tight mb-2">
                  {distro.name}
                </h2>
                <p className="text-white/40 text-sm mb-4">{distro.tagline}</p>

                {/* Details */}
                <div className="mb-5">
                  <p className="text-xs text-white/30 mb-2">Varsayılan DE: {distro.defaultDE}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {distro.matchReasons.slice(0, 3).map((reason, i) => (
                      <span
                        key={i}
                        className="text-xs rounded-lg px-2.5 py-1 bg-white/[0.02] text-white/40 border border-white/[0.03]"
                      >
                        {reason}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Pros for first place */}
                {isFirst && distro.pros && distro.pros.length > 0 && (
                  <div className="mb-5">
                    <p className="text-xs text-emerald-400/60 mb-2">Artıları:</p>
                    <div className="flex flex-wrap gap-1.5">
                      {distro.pros.slice(0, 2).map((pro, i) => (
                        <span key={i} className="text-xs text-white/40">{pro}</span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Download button */}
                <a
                  href={distro.downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl font-medium text-sm transition-all bg-white text-[#0a0a0f] hover:shadow-[0_0_30px_rgba(255,255,255,0.1)]"
                  data-testid={`button-download-${distro.id}`}
                >
                  <Download className="h-4 w-4" />
                  <span>İndir</span>
                  <ExternalLink className="h-3 w-3 opacity-50" />
                </a>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* AI Message */}
      <motion.div
        className="w-full max-w-3xl mt-4"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        <div className="relative rounded-2xl overflow-hidden p-6 bg-[#0c0c12] border border-white/[0.04]">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.06] flex items-center justify-center">
              <span className="text-base">✨</span>
            </div>
            <div>
              <h3 className="text-sm font-medium text-white/60 mb-2">
                DistroMatch Diyor ki...
              </h3>
              <p className="text-white/40 text-sm leading-relaxed" data-testid="roast-message">
                {roastMessage}
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Footer Actions */}
      <div className="flex items-center gap-4">
        {/* Reset button */}
        <motion.button
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.06] text-white/60 font-medium hover:bg-white/[0.06] transition-colors"
          onClick={onReset}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          data-testid="button-reset"
        >
          <RotateCcw className="h-4 w-4" />
          Tekrar Dene
        </motion.button>

        {/* Share Button Integrated */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <ShareButton distros={topDistros} />
        </motion.div>
      </div>
    </motion.div>
  );
}
