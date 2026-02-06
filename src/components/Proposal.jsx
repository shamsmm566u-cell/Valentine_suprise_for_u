import { useState, useRef, useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';

const Proposal = ({ onYes }) => {
    const [btnText, setBtnText] = useState("Let me think... 🤔");
    const [clicks, setClicks] = useState(0);
    const containerRef = useRef(null);
    const controls = useAnimation();

    const handleNoHover = async () => {
        setClicks(prev => prev + 1);

        // Fun text changes
        const texts = [
            "Are you sure? 🥺",
            "Think again! 😢",
            "Don't break my heart 💔",
            "Pretty please? 🎀",
            "Okay fine... 😔"
        ];

        if (clicks < texts.length) {
            setBtnText(texts[Math.floor(Math.random() * texts.length)]);
        }

        // Runaway logic safe for mobile
        const viewportWidth = window.innerWidth;
        const viewportHeight = window.innerHeight;

        // Limit movement to valid screen area (approximate)
        const maxMoveX = viewportWidth * 0.3; // Move max 30% of screen width
        const maxMoveY = viewportHeight * 0.3;

        // Calculate random position within bounds
        const x = (Math.random() - 0.5) * 2 * maxMoveX;
        const y = (Math.random() - 0.5) * 2 * maxMoveY;

        await controls.start({
            x: x,
            y: y,
            scale: Math.max(0.5, 1 - clicks * 0.1),
            transition: { duration: 0.2, type: "spring", stiffness: 300 }
        });
    };

    return (
        <div className="text-center h-full flex flex-col justify-center items-center py-8" ref={containerRef}>
            <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", bounce: 0.5 }}
                className="mb-8"
            >
                <span className="text-6xl filter drop-shadow-md">🌹</span>
            </motion.div>

            <h2 className="text-4xl md:text-5xl font-bold text-pink-700 mb-6 font-serif leading-tight">
                Aayushi, will you be my Valentine?
            </h2>

            <p className="text-xl text-gray-600 mb-10 max-w-lg">
                There is no one else I want to celebrate love with, now and always.
            </p>

            <div className="flex flex-col md:flex-row gap-6 items-center justify-center relative w-full h-24">
                {/* YES BUTTON */}
                <motion.button
                    whileHover={{ scale: 1.1, backgroundColor: "#ff4d6d" }}
                    whileTap={{ scale: 0.95 }}
                    className="btn text-white px-8 py-3 text-xl shadow-lg z-10"
                    style={{ background: 'linear-gradient(to right, #ff5f6d, #ffc371)' }}
                    onClick={onYes}
                >
                    Yes, I will! 💖
                </motion.button>

                {/* NO BUTTON */}
                {clicks < 6 && (
                    <motion.button
                        animate={controls}
                        onHoverStart={handleNoHover}
                        onMouseDown={handleNoHover} // For mobile taps
                        className="btn bg-white text-gray-500 border border-gray-200 px-6 py-3 text-lg z-20"
                        style={{ position: 'absolute' }} // Start absolute to move freely? Or relative with transform?
                    // Actually relative is safer in flex, but for runaway usually absolute is better.
                    // Let's use relative but translate.
                    >
                        {btnText}
                    </motion.button>
                )}
            </div>
        </div>
    );
};

export default Proposal;
