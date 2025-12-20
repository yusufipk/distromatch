import { useEffect, useState } from 'react';
import { useLocation } from 'wouter';
import ResultsScreen from '@/components/ResultsScreen';
import DynamicBackground from '@/components/DynamicBackground';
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
            <div className="relative z-10 pt-24 pb-8">
                <ResultsScreen
                    topDistros={results}
                    roastContext={getRoastContext()}
                    onReset={handleReset}
                />
            </div>
        </div>
    );
}
