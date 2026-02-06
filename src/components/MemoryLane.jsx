import { useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const memories = [
    "Your smile feels like home.",
    "You make ordinary days magical.",
    "Your kindness is my safe place.",
    "Your laughter is my favorite sound."
];

const TiltCard = ({ children, onClick }) => {
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseX = useSpring(x, { stiffness: 150, damping: 10 });
    const mouseY = useSpring(y, { stiffness: 150, damping: 10 });

    function onMouseMove({ currentTarget, clientX, clientY }) {
        const { left, top, width, height } = currentTarget.getBoundingClientRect();
        x.set(clientX - left - width / 2);
        y.set(clientY - top - height / 2);
    }

    function onMouseLeave() {
        x.set(0);
        y.set(0);
    }

    const rotateX = useTransform(mouseY, [-100, 100], [5, -5]);
    const rotateY = useTransform(mouseX, [-100, 100], [-5, 5]);

    return (
        <motion.div
            style={{ rotateX, rotateY, perspective: 1000 }}
            onMouseMove={onMouseMove}
            onMouseLeave={onMouseLeave}
            onClick={onClick}
            className="w-full"
        >
            {children}
        </motion.div>
    );
}

const MemoryLane = ({ onNext }) => {
    const [revealed, setRevealed] = useState(new Set());

    const toggleReason = (index) => {
        const newRevealed = new Set(revealed);
        newRevealed.add(index);
        setRevealed(newRevealed);
    };

    const allRevealed = revealed.size === memories.length;

    return (
        <div className="text-center h-full flex flex-col justify-center items-center py-4">
            <h2 className="text-3xl font-bold text-pink-700 mb-2 font-serif">
                Memory Lane 💎
            </h2>
            <p className="mb-6 text-gray-600">Tap to reveal little reasons I adore you.</p>

            <div className="space-y-4 w-full max-w-md mb-8 px-4">
                {memories.map((text, index) => (
                    <TiltCard key={index} onClick={() => toggleReason(index)}>
                        <motion.div
                            className="relative h-16 cursor-pointer transform-style-3d transition-all duration-300"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            {/* Cover */}
                            {!revealed.has(index) ? (
                                <motion.div
                                    className="absolute inset-0 bg-gradient-to-r from-pink-100 to-pink-50 rounded-xl flex items-center justify-center text-pink-800 font-medium shadow-md border border-pink-200"
                                    layoutId={`c-${index}`}
                                >
                                    Tap to see reason #{index + 1}
                                </motion.div>
                            ) : (
                                <motion.div
                                    className="absolute inset-0 bg-white/80 backdrop-blur-md border border-pink-300 rounded-xl flex items-center justify-center text-gray-800 px-2 md:px-4 text-sm md:text-base font-medium shadow-lg break-words text-center"
                                    initial={{ opacity: 0, rotateX: 90 }}
                                    animate={{ opacity: 1, rotateX: 0 }}
                                    layoutId={`c-${index}`}
                                >
                                    {text}
                                </motion.div>
                            )}
                        </motion.div>
                    </TiltCard>
                ))}
            </div>

            <div className="h-12 flex items-center justify-center w-full">
                {allRevealed ? (
                    <motion.button
                        key="next"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="btn btn-primary"
                        onClick={onNext}
                    >
                        Final Question 🌹
                    </motion.button>
                ) : (
                    <motion.div
                        key="meter"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="bg-pink-100/80 text-pink-500 px-6 py-2 rounded-full text-sm font-medium border border-pink-200"
                    >
                        Reveal all cards to proceed...
                    </motion.div>
                )}
            </div>
        </div>
    );
};

export default MemoryLane;
