import { useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';

const Celebration = () => {
    useEffect(() => {
        // Confetti Explosion
        const duration = 5000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

        const randomInRange = (min, max) => Math.random() * (max - min) + min;

        const interval = setInterval(function () {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            const particleCount = 50 * (timeLeft / duration);
            // since particles fall down, start a bit higher than random
            confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
            confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
        }, 250);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="text-center h-full flex flex-col justify-center items-center">
            <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", duration: 1.5 }}
            >
                <div className="text-6xl mb-4">💘</div>
                <h1 className="text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-pink-500 mb-6 font-serif">
                    We're Officially Valentine's!
                </h1>
                <p className="text-xl text-gray-700 mb-8 max-w-lg mx-auto">
                    My heart is celebrating you, Aayushi. Every beat says your name, and every dream is sweeter because you're in it.
                    Thank you for choosing us—today and always.
                </p>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                className="font-medium text-pink-800 text-lg"
            >
                Let’s make this day unforgettable, hand in hand. 🌹✨
            </motion.div>

            <motion.button
                className="mt-12 btn btn-primary flex items-center gap-2"
                whileHover={{ scale: 1.05 }}
                onClick={() => window.location.reload()}
            >
                Replay the story 💌
            </motion.button>
        </div>
    );
};

export default Celebration;
