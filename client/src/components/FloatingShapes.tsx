import { motion } from 'framer-motion';

export default function FloatingShapes() {
    const shapes = [
        { size: 400, left: '10%', top: '20%', delay: 0, duration: 20, color: 'rgba(139, 92, 246, 0.1)' },
        { size: 300, left: '70%', top: '60%', delay: 2, duration: 25, color: 'rgba(236, 72, 153, 0.1)' },
        { size: 500, left: '50%', top: '10%', delay: 4, duration: 30, color: 'rgba(59, 130, 246, 0.08)' },
        { size: 200, left: '80%', top: '80%', delay: 1, duration: 22, color: 'rgba(168, 85, 247, 0.12)' },
        { size: 350, left: '20%', top: '70%', delay: 3, duration: 28, color: 'rgba(147, 51, 234, 0.1)' },
    ];

    return (
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
            {shapes.map((shape, index) => (
                <motion.div
                    key={index}
                    className="absolute rounded-full blur-3xl"
                    style={{
                        width: shape.size,
                        height: shape.size,
                        left: shape.left,
                        top: shape.top,
                        background: shape.color,
                    }}
                    animate={{
                        x: [0, 100, -50, 0],
                        y: [0, -100, 50, 0],
                        scale: [1, 1.2, 0.8, 1],
                    }}
                    transition={{
                        duration: shape.duration,
                        repeat: Infinity,
                        delay: shape.delay,
                        ease: "easeInOut",
                    }}
                />
            ))}
        </div>
    );
}
