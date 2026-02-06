import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

const TypewriterText = ({ text, delay = 0, onComplete }) => {
    const [displayedText, setDisplayedText] = useState("");

    useEffect(() => {
        let index = 0;
        const timeout = setTimeout(() => {
            const interval = setInterval(() => {
                setDisplayedText((prev) => prev + text.charAt(index));
                index++;
                if (index === text.length) {
                    clearInterval(interval);
                    if (onComplete) onComplete();
                }
            }, 30); // Speed of typing
            return () => clearInterval(interval);
        }, delay);
        return () => clearTimeout(timeout);
    }, [text, delay, onComplete]);

    return <span>{displayedText}</span>;
};

const LoveLetter = ({ onNext }) => {
    const [showButton, setShowButton] = useState(false);

    return (
        <div className="flex flex-col items-center justify-center h-full text-center px-4">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                className="max-w-lg"
            >
                <Heart className="w-16 h-16 text-pink-500 mx-auto mb-6 drop-shadow-lg animate-pulse" fill="#ff8fa3" />

                <h1 className="text-3xl md:text-5xl font-bold mb-8 text-pink-700 font-serif">
                    My Dearest Aayushi...
                </h1>

                <div className="text-lg md:text-xl text-gray-700 leading-relaxed mb-8 space-y-4 min-h-[200px] text-left md:text-center w-full break-words">
                    <p className="break-words">
                        <TypewriterText text="From the moment our paths crossed, my world became brighter. Every smile, every laugh, every moment with you is a treasure I hold close." />
                    </p>
                    <p className="break-words">
                        <TypewriterText text="You are my favorite thought and my happiest place. I wrote this little story just for us..." delay={3500} onComplete={() => setShowButton(true)} />
                    </p>
                </div>

                {showButton && (
                    <motion.button
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="btn btn-primary"
                        onClick={onNext}
                    >
                        Open Our Story 💌
                    </motion.button>
                )}
            </motion.div>
        </div>
    );
};

export default LoveLetter;
