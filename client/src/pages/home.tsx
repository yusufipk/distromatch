import { useEffect } from 'react';
import { Link } from 'wouter';
import Header from '@/components/Header';
import { ArrowRight, Terminal, Cpu, Shield } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Home() {
  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  return (
    <div className="relative min-h-screen w-full bg-[#0a0a0f] overflow-hidden">
      {/* Subtle gradient background */}
      <div className="fixed inset-0 bg-gradient-to-br from-[#0a0a0f] via-[#0d0d14] to-[#0a0a0f]" />

      {/* Minimal ambient glow */}
      <div className="fixed top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-indigo-500/5 blur-[120px] rounded-full" />
      <div className="fixed bottom-0 left-0 w-[600px] h-[300px] bg-blue-500/3 blur-[100px] rounded-full" />

      <Header />

      <main className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6">
        <motion.div
          className="max-w-3xl mx-auto text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >


          {/* Main headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-5xl md:text-7xl font-semibold text-white tracking-tight leading-[1.1] mb-6"
          >
            Sana özel{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-blue-400 to-indigo-400">
              Linux dağıtımını
            </span>
            <br />
            keşfet
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-lg text-white/40 max-w-xl mx-auto mb-12 leading-relaxed"
          >
            Birkaç basit soru ile ihtiyaçlarına ve tercihlerine en uygun
            Linux dağıtımını saniyeler içinde bul.
          </motion.p>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            <Link href="/quiz">
              <a className="group inline-flex items-center gap-3 px-8 py-4 bg-white text-[#0a0a0f] rounded-xl font-semibold text-base transition-all duration-300 hover:shadow-[0_0_40px_rgba(255,255,255,0.15)] hover:scale-[1.02]">
                <span>Teste Başla</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
              </a>
            </Link>
          </motion.div>
        </motion.div>
      </main>
    </div>
  );
}
