import { useEffect, useState } from 'react';
import { useLocation } from 'wouter';
import { motion } from 'framer-motion';
import ResultsScreen from '@/components/ResultsScreen';
import Header from '@/components/Header';
import ShareButton from '@/components/ShareButton';
import type { ScoredDistro, UserPreferences } from '@/lib/scoring';
import type { RoastContext } from '@/data/roasts';

export default function Results() {
    const [, setLocation] = useLocation();
    const [results, setResults] = useState<ScoredDistro[]>([]);
    const [preferences, setPreferences] = useState<UserPreferences | null>(null);

    useEffect(() => {
        const storedResults = localStorage.getItem('distro_results');
        const storedPreferences = localStorage.getItem('distro_preferences');

        if (storedResults && storedPreferences) {
            const parsedResults = JSON.parse(storedResults);
            setResults(parsedResults);
            setPreferences(JSON.parse(storedPreferences));
        } else {
            // Redirect to quiz if no results found
            setLocation('/quiz');
        }
    }, [setLocation]);

    const handleReset = () => {
        localStorage.removeItem('distro_results');
        localStorage.removeItem('distro_preferences');
        setLocation('/quiz');
    };

    const getRoastContext = (): RoastContext => {
        if (!preferences || !results[0]) return {} as RoastContext;
        return {
            topDistro: results[0].id,
            nvidia: preferences.nvidia,
            lowRam: preferences.lowRam,
            gaming: preferences.gaming,
            privacy: preferences.privacy,
            systemdHate: preferences.systemdHate,
            beginner: preferences.beginner,
            rolling: preferences.rolling,
            oldHardware: preferences.oldHardware,
            likedDEs: preferences.likedDEs,
        };
    };

    if (results.length === 0 || !preferences) return null;

    return (
        <div className="relative min-h-screen bg-[#0a0a0f]">
            {/* Subtle gradient background */}
            <div className="fixed inset-0 bg-gradient-to-br from-[#0a0a0f] via-[#0d0d14] to-[#0a0a0f]" />

            {/* Minimal ambient glow */}
            <div className="fixed top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-emerald-500/3 blur-[100px] rounded-full" />

            {/* Minimal confetti - just a few particles */}
            <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
                {[...Array(15)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-1 h-1 rounded-full bg-white/30"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: '-5%',
                        }}
                        animate={{
                            y: ['0vh', '110vh'],
                            opacity: [0.3, 0],
                        }}
                        transition={{
                            duration: 4 + Math.random() * 3,
                            delay: Math.random() * 1,
                            ease: "linear",
                        }}
                    />
                ))}
            </div>

            <Header />

            <div className="relative z-10 pt-20 pb-8">
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <ResultsScreen
                        topDistros={results}
                        roastContext={getRoastContext()}
                        onReset={handleReset}
                    />
                </motion.div>

                {/* Share Button */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1 }}
                    className="flex justify-center mt-8"
                >
                    <ShareButton distros={results} />
                </motion.div>
            </div>
        </div>
    );
}
