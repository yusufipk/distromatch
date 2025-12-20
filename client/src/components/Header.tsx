import { motion } from 'framer-motion';
import { Terminal } from 'lucide-react';
import { distros } from '@shared/distros';
import { Link } from 'wouter';

export default function Header() {
  return (
    <motion.header
      className="fixed left-0 right-0 top-0 z-50 flex items-center justify-between px-8 py-5"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1, duration: 0.6 }}
    >
      <Link href="/">
        <a className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/[0.06] flex items-center justify-center group-hover:bg-white/[0.06] transition-colors duration-300">
            <Terminal className="h-4 w-4 text-white/60" />
          </div>
          <div>
            <h1 className="text-base font-semibold text-white/90 tracking-tight" data-testid="text-logo">
              DistroMatch
            </h1>
            <p className="text-[10px] text-white/30 tracking-wide">Sana uygun Linux'u bul</p>
          </div>
        </a>
      </Link>

      <div className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/[0.04] bg-white/[0.01]">
        <div className="h-1.5 w-1.5 rounded-full bg-emerald-400/80" />
        <span className="text-xs text-white/40 font-medium">{distros.length} Dağıtım</span>
      </div>
    </motion.header>
  );
}
