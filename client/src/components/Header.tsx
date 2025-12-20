import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, ChevronDown, ExternalLink } from 'lucide-react';
import { distros } from '@shared/distros';
import { Link } from 'wouter';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <motion.header
      className="fixed left-0 right-0 top-0 z-[100] flex items-center justify-between px-8 py-5"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1, duration: 0.6 }}
    >
      <Link href="/">
        <a className="flex items-center gap-3 group">
          <div className="flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
            <img src="/distromatch_logo.png" alt="DistroMatch Logo" className="w-10 h-10 object-contain opacity-90 group-hover:opacity-100 transition-opacity" />
          </div>
          <div>
            <h1 className="text-base font-semibold text-white/90 tracking-tight" data-testid="text-logo">
              DistroMatch
            </h1>
            <p className="text-[10px] text-white/30 tracking-wide">Sana uygun Linux'u bul</p>
          </div>
        </a>
      </Link>

      <div className="relative" ref={dropdownRef}>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`flex items-center gap-2.5 px-4 py-2 rounded-full border transition-all duration-300 ${isOpen
            ? 'bg-white/[0.06] border-white/20'
            : 'bg-white/[0.02] border-white/[0.04] hover:bg-white/[0.04] hover:border-white/[0.1]'
            }`}
        >
          <div className={`h-1.5 w-1.5 rounded-full transition-colors duration-300 ${isOpen ? 'bg-emerald-400' : 'bg-emerald-400/60'}`} />
          <span className="text-xs text-white/50 font-medium">{distros.length} Dağıtım</span>
          <ChevronDown className={`h-3 w-3 text-white/20 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
        </button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="absolute right-0 mt-3 w-64 max-h-[420px] overflow-hidden rounded-2xl bg-[#0c0c12]/95 backdrop-blur-xl border border-white/[0.06] shadow-2xl overflow-y-auto custom-scrollbar"
            >
              <div className="p-2">
                <div className="px-3 py-2 text-[10px] font-semibold text-white/20 uppercase tracking-widest border-b border-white/[0.04] mb-1">
                  Mevcut Dağıtımlar
                </div>
                {distros.map((distro) => (
                  <a
                    key={distro.id}
                    href={distro.downloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between group px-3 py-2.5 rounded-xl hover:bg-white/[0.03] transition-colors"
                  >
                    <div>
                      <div className="text-sm font-medium text-white/70 group-hover:text-white transition-colors">
                        {distro.name}
                      </div>
                      <div className="text-[10px] text-white/20 group-hover:text-white/30 transition-colors">
                        {distro.base} tabanlı
                      </div>
                    </div>
                    <ExternalLink className="h-3 w-3 text-white/0 group-hover:text-white/20 transition-all transform group-hover:translate-x-0.5" />
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
