import { useState } from 'react';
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
      tempDiv.style.padding = '40px';
      tempDiv.style.background = 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)';
      tempDiv.style.borderRadius = '24px';
      tempDiv.style.fontFamily = 'Space Grotesk, sans-serif';

      // Create content
      tempDiv.innerHTML = `
        <div style="text-align: center; color: white;">
          <div style="font-size: 48px; font-weight: bold; margin-bottom: 10px; background: linear-gradient(to right, #8B5CF6, #EC4899); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;">
            DistroMatch Sonuçlarım
          </div>
          <div style="font-size: 24px; color: #9CA3AF; margin-bottom: 40px;">
            Bana en uygun Linux dağıtımları
          </div>
          
          ${distros.slice(0, 3).map((distro, index) => `
            <div style="background: rgba(255, 255, 255, 0.05); border: 2px solid rgba(255, 255, 255, 0.1); border-radius: 16px; padding: 25px; margin-bottom: 20px; text-align: left;">
              <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                <div style="flex: 1;">
                  <div style="font-size: 48px; font-weight: bold; color: ${distro.colorPalette[0]}; line-height: 1;">
                    ${index + 1}. ${distro.name}
                  </div>
                  <div style="font-size: 20px; color: #D1D5DB; margin-top: 8px; margin-bottom: 15px;">
                    ${distro.tagline}
                  </div>
                  <div style="display: flex; gap: 10px; flex-wrap: wrap;">
                    ${distro.matchReasons.slice(0, 3).map(reason => `
                      <span style="background: ${distro.colorPalette[0]}33; color: ${distro.colorPalette[0]}; padding: 6px 12px; border-radius: 20px; font-size: 14px; font-weight: 500;">
                        ${reason}
                      </span>
                    `).join('')}
                  </div>
                </div>
                <div style="font-size: 64px; font-weight: bold; color: rgba(255, 255, 255, 0.1); margin-left: 20px; line-height: 1;">
                  ${distro.score}
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      `;

      document.body.appendChild(tempDiv);

      // Generate canvas from the div
      const canvas = await html2canvas(tempDiv, {
        backgroundColor: null,
        scale: 2, // Higher quality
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
    <div className="relative">
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-medium hover:shadow-lg hover:shadow-purple-500/50 transition-all"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <Share2 className="h-5 w-5" />
        Paylaş
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute bottom-full mb-2 right-0 w-64 bg-gray-900 border border-white/10 rounded-xl p-4 backdrop-blur-xl"
          >
            <div className="space-y-2">
              <button
                onClick={handleCopy}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors text-left"
              >
                {copied ? <Check className="h-5 w-5 text-green-400" /> : <Copy className="h-5 w-5" />}
                <span className="text-sm text-white">{copied ? 'Kopyalandı!' : 'Linki Kopyala'}</span>
              </button>

              <button
                onClick={handleTwitterShare}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors text-left"
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
                <span className="text-sm text-white">Twitter'da Paylaş</span>
              </button>

              <button
                onClick={handleDownload}
                disabled={isGenerating}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors text-left disabled:opacity-50"
              >
                <Download className="h-5 w-5" />
                <span className="text-sm text-white">
                  {isGenerating ? 'Oluşturuluyor...' : 'Resim İndir'}
                </span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
