import { useGameStore } from "@/lib/stores/useGameStore";
import { motion } from "framer-motion";
import { useMemo } from "react";

interface BubbleData {
  id: number;
  width: number;
  height: number;
  left: number;
  top: number;
  duration: number;
  delay: number;
}

export function MainMenu() {
  const { startGame, phase } = useGameStore();
  
  const bubbles = useMemo<BubbleData[]>(() => {
    return Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      width: Math.random() * 100 + 20,
      height: Math.random() * 100 + 20,
      left: Math.random() * 100,
      top: Math.random() * 100,
      duration: Math.random() * 3 + 2,
      delay: Math.random() * 2,
    }));
  }, []);
  
  if (phase !== "menu") return null;
  
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900">
      <div className="absolute inset-0 overflow-hidden">
        {bubbles.map((bubble) => (
          <motion.div
            key={bubble.id}
            className="absolute rounded-full bg-white/10"
            style={{
              width: bubble.width,
              height: bubble.height,
              left: `${bubble.left}%`,
              top: `${bubble.top}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: bubble.duration,
              repeat: Infinity,
              delay: bubble.delay,
            }}
          />
        ))}
      </div>
      
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", duration: 0.8 }}
        className="text-center z-10"
      >
        <h1 className="text-6xl font-bold text-white mb-2 drop-shadow-lg">
          <span className="text-green-400">SUPER</span>{" "}
          <span className="text-yellow-400">COIN</span>{" "}
          <span className="text-pink-400">QUEST</span>
        </h1>
        
        <p className="text-xl text-white/70 mb-8">
          A totally normal platformer game!
        </p>
        
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={startGame}
          className="px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white text-2xl font-bold rounded-xl shadow-lg hover:shadow-green-500/50 transition-shadow"
        >
          PLAY GAME
        </motion.button>
        
        <p className="text-sm text-white/50 mt-6">
          Use A/D or Arrow Keys to move, SPACE to jump
        </p>
        
        <p className="text-xs text-white/30 mt-2">
          Nothing suspicious will happen. We promise.
        </p>
      </motion.div>
    </div>
  );
}
