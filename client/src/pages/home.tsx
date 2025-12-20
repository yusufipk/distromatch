import { useEffect } from 'react';
import { Link } from 'wouter';
import Header from '@/components/Header';
import DynamicBackground from '@/components/DynamicBackground';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function Home() {
  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      <DynamicBackground colors={['#1a1a2e', '#16213e', '#0f3460']} />
      <Header />

      <main className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 text-center">

        <h1 className="font-['Space_Grotesk'] text-5xl md:text-7xl font-bold text-white mb-6 leading-tight animate-fade-in-up delay-100">
          Hayalindeki <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Linux Dağıtımını</span><br />
          Keşfetmeye Hazır mısın?
        </h1>

        <p className="text-xl text-gray-400 max-w-2xl mb-10 animate-fade-in-up delay-200">
          Binlerce seçenek arasında kaybolma. Sadece birkaç basit soruyu cevapla ve yaşam tarzına en uygun Linux dağıtımını saniyeler içinde bul.
        </p>

        <Link href="/quiz">
          <a className="group flex items-center gap-3 px-8 py-4 bg-white text-black rounded-full font-bold text-lg hover:bg-gray-100 transition-all transform hover:scale-105 animate-fade-in-up delay-300">
            Hemen Başla
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
        </Link>

        {/* Floating elements effect could go here */}
      </main>
    </div>
  );
}
