import { useState, useRef, useEffect } from 'react';
import { Share2, Download, Copy, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { ScoredDistro } from '@/lib/scoring';

interface ShareButtonProps {
  distros: ScoredDistro[];
}

export default function ShareButton({ distros }: ShareButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
  const shareText = `Benim için en uygun Linux dağıtımı: ${distros[0]?.name}! DistroMatch ile sen de kendi dağıtımını bul 🐧`;

  const handleCopy = () => {
    navigator.clipboard.writeText(`${shareText}\n${shareUrl}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleTwitterShare = () => {
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`;
    window.open(url, '_blank');
  };

  const handleDownload = async () => {
    setIsGenerating(true);
    try {
      // Dynamically import html2canvas
      const html2canvas = (await import('html2canvas')).default;

      // Create a temporary div for the share card
      const tempDiv = document.createElement('div');
      tempDiv.style.position = 'fixed';
      tempDiv.style.left = '-9999px';
      tempDiv.style.width = '1200px';
      tempDiv.style.padding = '60px';
      tempDiv.style.background = '#0a0a0f';
      tempDiv.style.borderRadius = '24px';
      tempDiv.style.fontFamily = 'Inter, sans-serif';

      // Create content
      tempDiv.innerHTML = `
        <div style="text-align: center; color: white;">
          <div style="font-size: 42px; font-weight: 600; margin-bottom: 8px; color: #fff; letter-spacing: -0.02em;">
            DistroMatch Sonuçlarım
          </div>
          <div style="font-size: 18px; color: rgba(255,255,255,0.4); margin-bottom: 50px;">
            Bana en uygun Linux dağıtımları
          </div>
          
          ${distros.slice(0, 3).map((distro, index) => `
            <div style="background: rgba(255, 255, 255, 0.02); border: 1px solid rgba(255, 255, 255, 0.04); border-radius: 16px; padding: 30px; margin-bottom: 16px; text-align: left;">
              <div style="display: flex; justify-content: space-between; align-items: center;">
                <div style="flex: 1;">
                  <div style="font-size: 14px; color: rgba(255,255,255,0.3); margin-bottom: 8px; text-transform: uppercase; letter-spacing: 0.1em;">
                    ${index === 0 ? 'Birinci' : index === 1 ? 'İkinci' : 'Üçüncü'}
                  </div>
                  <div style="font-size: 32px; font-weight: 600; color: #fff; line-height: 1.2; letter-spacing: -0.02em;">
                    ${distro.name}
                  </div>
                  <div style="font-size: 16px; color: rgba(255,255,255,0.4); margin-top: 6px;">
                    ${distro.tagline}
                  </div>
                </div>
                <div style="font-size: 24px; font-weight: 500; color: rgba(255, 255, 255, 0.2); margin-left: 30px;">
                  +${distro.score}
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      `;

      document.body.appendChild(tempDiv);

      // Generate canvas from the div
      const canvas = await html2canvas(tempDiv, {
        backgroundColor: '#0a0a0f',
        scale: 2,
      });

      // Remove temporary div
      document.body.removeChild(tempDiv);

      // Convert to blob and download
      canvas.toBlob((blob) => {
        if (blob) {
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = 'distromatch-sonuclarim.png';
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          URL.revokeObjectURL(url);
        }
        setIsGenerating(false);
      });
    } catch (error) {
      console.error('Failed to generate image:', error);
      setIsGenerating(false);
    }
  };

  return (
    <div className="relative" ref={containerRef}>
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.06] text-white/60 font-medium hover:bg-white/[0.06] transition-all"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <Share2 className="h-4 w-4" />
        Paylaş
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            className="absolute bottom-full mb-2 right-0 w-56 bg-[#0c0c12] border border-white/[0.06] rounded-xl p-3 backdrop-blur-xl shadow-2xl z-[110]"
          >
            <div className="space-y-1">
              <button
                onClick={handleCopy}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-white/[0.04] transition-colors text-left"
              >
                {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4 text-white/40" />}
                <span className="text-sm text-white/60">{copied ? 'Kopyalandı!' : 'Linki Kopyala'}</span>
              </button>

              <button
                onClick={handleTwitterShare}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-white/[0.04] transition-colors text-left"
              >
                <svg className="h-4 w-4 text-white/40" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
                <span className="text-sm text-white/60">Twitter'da Paylaş</span>
              </button>

              <button
                onClick={handleDownload}
                disabled={isGenerating}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-white/[0.04] transition-colors text-left disabled:opacity-50"
              >
                <Download className="h-4 w-4 text-white/40" />
                <span className="text-sm text-white/60">
                  {isGenerating ? 'Resim İndiriliyor...' : 'Resim İndir'}
                </span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
