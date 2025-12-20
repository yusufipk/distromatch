import { useEffect } from 'react';
import { Link } from 'wouter';
import Header from '@/components/Header';
import DynamicBackground from '@/components/DynamicBackground';
import FloatingShapes from '@/components/FloatingShapes';
import { ArrowRight, Sparkles, Zap, Shield, Rocket } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Home() {
  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  const features = [
    {
      icon: Zap,
      title: 'Hızlı Eşleştirme',
      description: 'Saniyeler içinde size en uygun dağıtımı bulun'
    },
    {
      icon: Shield,
      title: 'Güvenilir Sonuçlar',
      description: '33 dağıtım arasından AI destekli öneriler'
    },
    {
      icon: Rocket,
      title: 'Kolay Başlangıç',
      description: 'Sadece birkaç basit soru ile başlayın'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      <DynamicBackground colors={['#1a1a2e', '#16213e', '#0f3460']} />
      <FloatingShapes />
      <Header />

      <motion.main
        className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants} className="mb-8">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-white/10 backdrop-blur-sm">
            <Sparkles className="w-4 h-4 text-yellow-400" />
            <span className="text-sm font-medium text-gray-300">AI Destekli Dağıtım Önericisi</span>
          </span>
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="font-['Space_Grotesk'] text-6xl md:text-8xl font-bold text-white mb-6 leading-tight"
        >
          Hayalindeki{' '}
          <span className="relative inline-block">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 animate-gradient">
              Linux Dağıtımını
            </span>
            <motion.div
              className="absolute -inset-1 bg-gradient-to-r from-blue-400/20 via-purple-500/20 to-pink-500/20 blur-xl -z-10"
              animate={{
                opacity: [0.5, 0.8, 0.5],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </span>
          <br />
          Keşfetmeye Hazır mısın?
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="text-xl md:text-2xl text-gray-400 max-w-2xl mb-12"
        >
          Binlerce seçenek arasında kaybolma. Sadece birkaç basit soruyu cevapla ve yaşam tarzına en uygun Linux dağıtımını saniyeler içinde bul.
        </motion.p>

        <motion.div variants={itemVariants}>
          <Link href="/quiz">
            <a className="group relative inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full font-bold text-lg overflow-hidden transition-all transform hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/50">
              <span className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-400 opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="relative z-10">Hemen Başla</span>
              <ArrowRight className="relative z-10 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </Link>
        </motion.div>

        <motion.div
          variants={containerVariants}
          className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl w-full"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -5 }}
              className="relative group"
            >
              <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-purple-500/50 transition-all">
                <div className="mb-4 inline-flex p-3 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 group-hover:from-purple-500/30 group-hover:to-pink-500/30 transition-all">
                  <feature.icon className="w-6 h-6 text-purple-400" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-400">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.main>
    </div>
  );
}
