import { useState, useCallback, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLocation } from 'wouter';
import DECard from '@/components/DECard';
import QuestionCard from '@/components/QuestionCard';
import ActionButtons from '@/components/ActionButtons';
import DynamicBackground from '@/components/DynamicBackground';
import ProgressBar from '@/components/ProgressBar';
import { distrosData } from '@shared/distros';
import { calculateDistroScores, type UserPreferences } from '@/lib/scoring';

type Stage = 'de' | 'questions';

export default function Quiz() {
    const [, setLocation] = useLocation();
    const [stage, setStage] = useState<Stage>('de');
    const [deIndex, setDeIndex] = useState(0);
    const [questionIndex, setQuestionIndex] = useState(0);

    const [likedDEs, setLikedDEs] = useState<string[]>([]);
    const [dislikedDEs, setDislikedDEs] = useState<string[]>([]);
    const [superLikedDEs, setSuperLikedDEs] = useState<string[]>([]);

    const [answers, setAnswers] = useState<Record<string, boolean>>({});
    const [bgColors, setBgColors] = useState<string[]>(distrosData.desktopEnvironments[0]?.colorPalette || ['#1a1a2e', '#16213e', '#0f3460']);

    const des = distrosData.desktopEnvironments;
    const questions = distrosData.criticalQuestions;

    const visibleDEs = des.slice(deIndex, deIndex + 3);
    const visibleQuestions = questions.slice(questionIndex, questionIndex + 3);

    // Load saved progress on mount
    useEffect(() => {
        const savedProgress = localStorage.getItem('quiz_progress');
        if (savedProgress) {
            try {
                const progress = JSON.parse(savedProgress);
                setStage(progress.stage);
                setDeIndex(progress.deIndex);
                setQuestionIndex(progress.questionIndex);
                setLikedDEs(progress.likedDEs || []);
                setDislikedDEs(progress.dislikedDEs || []);
                setSuperLikedDEs(progress.superLikedDEs || []);
                setAnswers(progress.answers || {});
            } catch (e) {
                console.error('Failed to load quiz progress', e);
            }
        }
    }, []);

    // Save progress whenever state changes
    useEffect(() => {
        const progress = {
            stage,
            deIndex,
            questionIndex,
            likedDEs,
            dislikedDEs,
            superLikedDEs,
            answers,
        };
        localStorage.setItem('quiz_progress', JSON.stringify(progress));
    }, [stage, deIndex, questionIndex, likedDEs, dislikedDEs, superLikedDEs, answers]);

    const handleDESwipe = useCallback((direction: 'left' | 'right' | 'super') => {
        const currentDE = des[deIndex];
        if (!currentDE) return;

        if (direction === 'right') {
            setLikedDEs(prev => [...prev, currentDE.name]);
        } else if (direction === 'super') {
            setSuperLikedDEs(prev => [...prev, currentDE.name]);
        } else {
            setDislikedDEs(prev => [...prev, currentDE.name]);
        }

        const nextIndex = deIndex + 1;
        setDeIndex(nextIndex);

        if (nextIndex >= des.length) {
            setStage('questions');
            if (questions[0]) {
                setBgColors(questions[0].colorPalette);
            }
        } else if (des[nextIndex]) {
            setBgColors(des[nextIndex].colorPalette);
        }
    }, [deIndex, des, questions]);

    const handleQuestionSwipe = useCallback((direction: 'left' | 'right') => {
        const currentQuestion = questions[questionIndex];
        if (!currentQuestion) return;

        const updatedAnswers = {
            ...answers,
            [currentQuestion.id]: direction === 'right'
        };
        setAnswers(updatedAnswers);

        const nextIndex = questionIndex + 1;
        setQuestionIndex(nextIndex);

        if (nextIndex >= questions.length) {
            // Quiz finished
            const preferences: UserPreferences = {
                likedDEs,
                dislikedDEs,
                superLikedDEs,
                nvidia: updatedAnswers.nvidia || false,
                lowRam: updatedAnswers.ram_low || false,
                gaming: updatedAnswers.gaming || false,
                privacy: updatedAnswers.privacy || false,
                systemdHate: updatedAnswers.systemd_hate || false,
                beginner: updatedAnswers.beginner || false,
                rolling: updatedAnswers.rolling || false,
                oldHardware: updatedAnswers.old_hardware || false,
            };

            const results = calculateDistroScores(preferences);

            // Clear saved progress
            localStorage.removeItem('quiz_progress');

            // Store results and preferences for the results page
            localStorage.setItem('distro_results', JSON.stringify(results));
            localStorage.setItem('distro_preferences', JSON.stringify(preferences));

            setLocation('/results');
        } else if (questions[nextIndex]) {
            setBgColors(questions[nextIndex].colorPalette);
        }
    }, [questionIndex, questions, likedDEs, dislikedDEs, superLikedDEs, answers, setLocation]);

    const handleReset = useCallback(() => {
        setStage('de');
        setDeIndex(0);
        setQuestionIndex(0);
        setLikedDEs([]);
        setDislikedDEs([]);
        setSuperLikedDEs([]);
        setAnswers({});
        localStorage.removeItem('quiz_progress'); // Clear saved progress
        if (des[0]) {
            setBgColors(des[0].colorPalette);
        }
    }, [des]);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (stage === 'de' && deIndex < des.length) {
                if (e.key === 'ArrowLeft') handleDESwipe('left');
                else if (e.key === 'ArrowRight') handleDESwipe('right');
                else if (e.key === 'ArrowUp') handleDESwipe('super');
            } else if (stage === 'questions' && questionIndex < questions.length) {
                if (e.key === 'ArrowLeft') handleQuestionSwipe('left');
                else if (e.key === 'ArrowRight') handleQuestionSwipe('right');
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [stage, deIndex, questionIndex, des.length, questions.length, handleDESwipe, handleQuestionSwipe]);

    return (
        <div className="relative min-h-screen">
            <DynamicBackground colors={bgColors} />

            <div className="relative z-10 flex flex-col items-center justify-center min-h-screen pt-24 pb-8 text-center text-white">
                {stage === 'de' && (
                    <>
                        <motion.div
                            className="mb-6 w-[750px] max-w-[90vw]"
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            <ProgressBar current={deIndex + 1} total={des.length} className="mb-4" />
                            <h2 className="font-['Space_Grotesk'] text-2xl font-bold mb-2">
                                Masaüstü Ortamı Tercihlerin
                            </h2>
                            <p className="text-gray-400">
                                Beğendiğin DE'leri sağa, beğenmediklerini sola kaydır
                            </p>
                        </motion.div>

                        <div className="relative flex h-[420px] w-[750px] max-w-[90vw] items-center justify-center">
                            <AnimatePresence>
                                {visibleDEs.map((de, idx) => {
                                    const isTop = idx === 0;
                                    return (
                                        <motion.div
                                            key={de.id}
                                            className="absolute"
                                            initial={{ scale: 0.95, opacity: 0 }}
                                            animate={{
                                                scale: 1 - idx * 0.05,
                                                y: idx * 15,
                                                opacity: 1 - idx * 0.2,
                                                zIndex: visibleDEs.length - idx,
                                            }}
                                            exit={{
                                                x: 300,
                                                opacity: 0,
                                                transition: { duration: 0.3 }
                                            }}
                                            transition={{ duration: 0.3 }}
                                        >
                                            <DECard
                                                de={de}
                                                onSwipe={handleDESwipe}
                                                isTop={isTop}
                                            />
                                        </motion.div>
                                    );
                                })}
                            </AnimatePresence>
                        </div>

                        <motion.div
                            className="mt-8"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                        >
                            <ActionButtons
                                onLike={() => handleDESwipe('right')}
                                onDislike={() => handleDESwipe('left')}
                                onSuperLike={() => handleDESwipe('super')}
                                onReset={handleReset}
                                showReset={deIndex > 0}
                                disabled={deIndex >= des.length}
                            />
                        </motion.div>
                    </>
                )}

                {stage === 'questions' && (
                    <>
                        <motion.div
                            className="mb-6 w-[750px] max-w-[90vw]"
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            <ProgressBar current={questionIndex + 1} total={questions.length} className="mb-4" />
                            <h2 className="font-['Space_Grotesk'] text-2xl font-bold mb-2">
                                Kritik Sorular
                            </h2>
                            <p className="text-gray-400">
                                Evet için sağa, Hayır için sola kaydır
                            </p>
                        </motion.div>

                        <div className="relative flex h-[420px] w-[750px] max-w-[90vw] items-center justify-center">
                            <AnimatePresence>
                                {visibleQuestions.map((question, idx) => {
                                    const isTop = idx === 0;
                                    return (
                                        <motion.div
                                            key={question.id}
                                            className="absolute"
                                            initial={{ scale: 0.95, opacity: 0 }}
                                            animate={{
                                                scale: 1 - idx * 0.05,
                                                y: idx * 15,
                                                opacity: 1 - idx * 0.2,
                                                zIndex: visibleQuestions.length - idx,
                                            }}
                                            exit={{
                                                x: 300,
                                                opacity: 0,
                                                transition: { duration: 0.3 }
                                            }}
                                            transition={{ duration: 0.3 }}
                                        >
                                            <QuestionCard
                                                question={question}
                                                onSwipe={handleQuestionSwipe}
                                                isTop={isTop}
                                                questionNumber={questionIndex + idx + 1}
                                                totalQuestions={questions.length}
                                            />
                                        </motion.div>
                                    );
                                })}
                            </AnimatePresence>
                        </div>

                        <motion.div
                            className="mt-8"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                        >
                            <ActionButtons
                                onLike={() => handleQuestionSwipe('right')}
                                onDislike={() => handleQuestionSwipe('left')}
                                onReset={handleReset}
                                showReset={true}
                                disabled={questionIndex >= questions.length}
                            />
                        </motion.div>
                    </>
                )}

                <div className="mt-6 flex items-center gap-3 text-center">
                    <div className="flex gap-1.5">
                        <kbd className="rounded bg-white/10 px-2 py-1 text-xs text-gray-400">←</kbd>
                        <span className="text-xs text-gray-500">Geç</span>
                    </div>
                    <div className="flex gap-1.5">
                        <kbd className="rounded bg-white/10 px-2 py-1 text-xs text-gray-400">→</kbd>
                        <span className="text-xs text-gray-500">Beğen</span>
                    </div>
                    {stage === 'de' && (
                        <div className="flex gap-1.5">
                            <kbd className="rounded bg-white/10 px-2 py-1 text-xs text-gray-400">↑</kbd>
                            <span className="text-xs text-gray-500">Süper</span>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
