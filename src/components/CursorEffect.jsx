import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const CursorEffect = () => {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [trail, setTrail] = useState([]);

    useEffect(() => {
        const updateMousePosition = (e) => {
            setMousePosition({ x: e.clientX, y: e.clientY });

            // Add particle to trail
            const newParticle = {
                id: Date.now(),
                x: e.clientX,
                y: e.clientY,
            };

            setTrail((prev) => [...prev.slice(-15), newParticle]);
        };

        window.addEventListener('mousemove', updateMousePosition);

        return () => {
            window.removeEventListener('mousemove', updateMousePosition);
        };
    }, []);

    return (
        <div className="pointer-events-none fixed inset-0 z-50">
            {/* Main Cursor (Heart) */}
            <motion.div
                className="fixed top-0 left-0 w-6 h-6 text-pink-500"
                animate={{ x: mousePosition.x - 12, y: mousePosition.y - 12 }}
                transition={{ type: "tween", ease: "backOut", duration: 0.1 }}
            >
                💖
            </motion.div>

            {/* Trail */}
            <AnimatePresence>
                {trail.map((particle) => (
                    <motion.div
                        key={particle.id}
                        initial={{ opacity: 1, scale: 0.5, x: particle.x, y: particle.y }}
                        animate={{ opacity: 0, scale: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.8 }}
                        className="fixed top-0 left-0 w-2 h-2 bg-pink-300 rounded-full blur-[1px]"
                    />
                ))}
            </AnimatePresence>
        </div>
    );
};

export default CursorEffect;
