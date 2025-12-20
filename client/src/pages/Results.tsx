import { useEffect, useState } from 'react';
import { useLocation } from 'wouter';
import { motion } from 'framer-motion';
import ResultsScreen from '@/components/ResultsScreen';
import DynamicBackground from '@/components/DynamicBackground';
import ShareButton from '@/components/ShareButton';
import type { ScoredDistro, UserPreferences } from '@/lib/scoring';
import type { RoastContext } from '@/data/roasts';

export default function Results() {
    const [, setLocation] = useLocation();
    const [results, setResults] = useState<ScoredDistro[]>([]);
    const [preferences, setPreferences] = useState<UserPreferences | null>(null);
    const [bgColors, setBgColors] = useState<string[]>(['#1a1a2e', '#16213e', '#0f3460']);

    useEffect(() => {
        const storedResults = localStorage.getItem('distro_results');
        const storedPreferences = localStorage.getItem('distro_preferences');

        if (storedResults && storedPreferences) {
            const parsedResults = JSON.parse(storedResults);
            setResults(parsedResults);
            setPreferences(JSON.parse(storedPreferences));

            if (parsedResults.length > 0) {
                setBgColors(parsedResults[0].colorPalette);
            }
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
        <div className="relative min-h-screen">
            <DynamicBackground colors={bgColors} />

            {/* Celebration confetti */}
            <div className="fixed inset-0 pointer-events-none z-50">
                {[...Array(50)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-2 h-2 rounded-full"
                        style={{
                            background: ['#8B5CF6', '#EC4899', '#3B82F6'][i % 3],
                            left: `${Math.random() * 100}%`,
                            top: '-10%',
                        }}
                        animate={{
                            y: ['0vh', '110vh'],
                            x: [0, Math.random() * 100 - 50],
                            rotate: [0, 360],
                            opacity: [1, 0],
                        }}
                        transition={{
                            duration: 3 + Math.random() * 2,
                            delay: Math.random() * 0.5,
                            ease: "easeOut",
                        }}
                    />
                ))}
            </div>

            <div className="relative z-10 pt-24 pb-8">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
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
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.5 }}
                    className="flex justify-center mt-8"
                >
                    <ShareButton distros={results} />
                </motion.div>
            </div>
        </div>
    );
}
