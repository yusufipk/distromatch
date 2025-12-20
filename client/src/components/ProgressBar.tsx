import { motion } from 'framer-motion';

interface ProgressBarProps {
    current: number;
    total: number;
    className?: string;
}

export default function ProgressBar({ current, total, className = '' }: ProgressBarProps) {
    const percentage = Math.round((current / total) * 100);

    return (
        <div className={`w-full ${className}`}>
            <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-white/30">
                    {current} / {total}
                </span>
                <span className="text-xs font-medium text-white/50">
                    {percentage}%
                </span>
            </div>
            <div className="relative h-1 bg-white/[0.04] rounded-full overflow-hidden">
                <motion.div
                    className="absolute inset-y-0 left-0 bg-white/40 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${percentage}%` }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                />
            </div>
        </div>
    );
}
