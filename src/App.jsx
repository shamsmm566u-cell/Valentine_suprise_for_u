import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import LoveLetter from './components/LoveLetter';
import SweetPlans from './components/SweetPlans';
import MemoryLane from './components/MemoryLane';
import Proposal from './components/Proposal';
import Celebration from './components/Celebration';
import CursorEffect from './components/CursorEffect';
import './index.css';

const App = () => {
  const [stage, setStage] = useState(0);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const audioRef = useRef(null);

  const nextStage = () => setStage((prev) => prev + 1);

  const toggleMusic = () => {
    if (musicPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(e => console.log("Audio playback failed:", e));
    }
    setMusicPlaying(!musicPlaying);
  };

  const handleStart = () => {
    setStarted(true);
    setMusicPlaying(true);
    audioRef.current.play().catch(e => console.log("Audio playback failed:", e));
  };

  return (
    <div className="full-screen flex-center" style={{ overflow: 'hidden' }}>
      <CursorEffect />

      {/* Background Music */}
      <audio ref={audioRef} loop src="/music/ilM.mp3" />

      {/* Music Toggle */}
      {started && (
        <button
          onClick={toggleMusic}
          className="fixed top-4 right-4 z-50 bg-white/50 backdrop-blur-sm p-3 rounded-full border border-pink-200 hover:bg-white/80 transition-all shadow-sm group"
          title={musicPlaying ? "Pause Music" : "Play Music"}
        >
          <span className="group-hover:scale-110 block transition-transform">
            {musicPlaying ? '🔇' : '🎵'}
          </span>
        </button>
      )}

      {/* Dynamic Background */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        {/* Floating Hearts */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={`heart-${i}`}
            className="absolute text-white/40 select-none pointer-events-none drop-shadow-sm"
            style={{ fontSize: Math.random() * 20 + 10 + 'px' }}
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight + 100,
              opacity: 0
            }}
            animate={{
              y: [null, -100],
              rotate: [0, 360],
              opacity: [0, 0.6, 0]
            }}
            transition={{
              duration: Math.random() * 15 + 15,
              repeat: Infinity,
              ease: "linear",
              delay: Math.random() * 5
            }}
          >
            ♥
          </motion.div>
        ))}

        {/* Sparkles */}
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={`sparkle-${i}`}
            className="absolute bg-white rounded-full opacity-80 pointer-events-none shadow-[0_0_10px_rgba(255,255,255,0.8)]"
            style={{ width: Math.random() * 4 + 2 + 'px', height: Math.random() * 4 + 2 + 'px' }}
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
              opacity: 0,
              scale: 0
            }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0, 1.5, 0] // Pulse effect
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              delay: Math.random() * 5
            }}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        {!started ? (
          <motion.div
            key="start-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.5, filter: "blur(10px)" }}
            className="z-50 cursor-pointer flex flex-col items-center justify-center text-center"
            onClick={handleStart}
          >
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="text-6xl mb-4"
            >
              💌
            </motion.div>
            <h1 className="text-3xl text-white font-serif font-bold drop-shadow-md">
              Click to Open
            </h1>
          </motion.div>
        ) : (
          <motion.div
            key={stage}
            initial={{ opacity: 0, scale: 0.9, y: 30, filter: "blur(10px)" }}
            animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 1.1, y: -30, filter: "blur(10px)" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="glass-card w-11/12 max-w-2xl p-8 md:p-12 relative z-10 min-h-[500px] flex flex-col justify-center"
          >
            {stage === 0 && <LoveLetter onNext={nextStage} />}
            {stage === 1 && <SweetPlans onNext={nextStage} />}
            {stage === 2 && <MemoryLane onNext={nextStage} />}
            {stage === 3 && <Proposal onYes={nextStage} />}
            {stage === 4 && <Celebration />}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
