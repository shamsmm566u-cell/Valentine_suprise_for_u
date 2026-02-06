import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const dates = [
    { icon: '🌙', text: 'Starlit dinner', id: 'dinner', message: "A romantic night under the stars... just for us. ✨" },
    { icon: '🌅', text: 'Sunset walk', id: 'walk', message: "Walking hand in hand as the sun sets... perfection. 🧡" },
    { icon: '🎬', text: 'Cozy movie night', id: 'movie', message: "Snuggles, popcorn, and you. My favorite kind of night. 🍿" },
    { icon: '🌹', text: 'Picnic with roses', id: 'picnic', message: "Perfect choice! Our picnic with roses will be unforgettable. 💕" },
];

const SweetPlans = ({ onNext }) => {
    const [selected, setSelected] = useState(null);

    const handleSelect = (id) => {
        setSelected(id);
    };

    const selectedDate = dates.find(d => d.id === selected);

    return (
        <div className="text-center h-full flex flex-col justify-center items-center">
            <h2 className="text-3xl font-bold text-pink-700 mb-6 font-serif">
                Sweet Plans for Us 🍰
            </h2>
            <p className="mb-6 text-gray-600">Pick a dreamy date idea and watch the magic happen.</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 mb-6 w-full max-w-2xl px-2 md:px-4">
                {/* Layout note: User screenshot showed 3 items in one row or 2x2. Let's try to match screenshot layout roughly. 
              Screenshot had: Starlit dinner | Sunset walk | Cozy movie night 
                             Picnic with roses (on next line or centered)
              Grid-cols-3 handles the first 3. The 4th will wrap.
          */}
                {dates.map((date, index) => {
                    const isSelected = selected === date.id;
                    return (
                        <motion.div
                            key={date.id}
                            onClick={() => handleSelect(date.id)}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{
                                opacity: 1,
                                scale: isSelected ? 1.05 : 1,
                                backgroundColor: isSelected ? "#fff0f5" : "rgba(255, 255, 255, 0.4)",
                                borderColor: isSelected ? "#ff8fa3" : "transparent"
                            }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.98 }}
                            className={`p-4 rounded-xl cursor-pointer border shadow-sm flex items-center justify-center gap-2 transition-all ${isSelected ? 'shadow-md ring-2 ring-pink-200' : 'border-white/50'}`}
                        >
                            <span className="text-xl">{date.icon}</span>
                            <span className={`font-medium text-sm ${isSelected ? 'text-pink-700' : 'text-gray-700'}`}>{date.text}</span>
                        </motion.div>
                    );
                })}
            </div>

            <div className="h-16 mb-4 flex items-center justify-center w-full px-4">
                <AnimatePresence mode="wait">
                    {selected && (
                        <motion.div
                            key={selected}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="bg-white/60 backdrop-blur-sm px-6 py-3 rounded-full text-pink-800 font-medium shadow-sm border border-pink-100"
                        >
                            {selectedDate.message}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {selected && (
                <motion.button
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="btn btn-primary"
                    onClick={onNext}
                >
                    Next: Memory Lane ✨
                </motion.button>
            )}
        </div>
    );
};

export default SweetPlans;
