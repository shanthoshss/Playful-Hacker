import { useGameStore } from "@/lib/stores/useGameStore";
import { motion } from "framer-motion";

export function GameOverScreen() {
  const { phase, score, coins, hackLevel, currentLevel, levels, restartGame } = useGameStore();
  
  if (phase !== "gameover") return null;
  
  const completedAllLevels = currentLevel > levels.length;
  
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring" }}
        className="bg-gradient-to-br from-gray-900 to-gray-800 p-8 rounded-2xl text-center max-w-md border border-gray-700"
      >
        {completedAllLevels ? (
          <>
            <h2 className="text-4xl font-bold text-green-400 mb-2">SYSTEM CONQUERED!</h2>
            <p className="text-lg text-white mb-4">You beat all {levels.length} levels!</p>
          </>
        ) : (
          <h2 className="text-4xl font-bold text-white mb-4">GAME OVER</h2>
        )}
        
        <div className="space-y-2 mb-6">
          <p className="text-xl text-green-400">Final Score: {score}</p>
          <p className="text-lg text-yellow-400">Total Coins: {coins}</p>
          <p className="text-lg text-purple-400">Level Reached: {Math.min(currentLevel, levels.length)}</p>
          <p className="text-lg text-red-400">Hack Level: {hackLevel}/10</p>
        </div>
        
        {hackLevel >= 5 && (
          <div className="mb-6 p-4 bg-red-900/30 rounded-lg border border-red-500/30">
            <p className="text-red-400 text-sm font-mono">
              {completedAllLevels 
                ? "SYSTEM FULLY COMPROMISED! Your computer is now property of... just kidding!"
                : "HACKING COMPLETE! Don't worry, we didn't actually do anything. Your computer is safe... probably."}
            </p>
          </div>
        )}
        
        {completedAllLevels && (
          <div className="mb-6 p-4 bg-green-900/30 rounded-lg border border-green-500/30">
            <p className="text-green-400 text-sm">
              Congratulations! You survived all the glitches, reversed controls, 
              flipped gravity, and fake popups. You're a true hacker now! (not really)
            </p>
          </div>
        )}
        
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={restartGame}
          className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-lg font-bold rounded-lg"
        >
          {completedAllLevels ? "PLAY AGAIN" : "TRY AGAIN"}
        </motion.button>
      </motion.div>
    </div>
  );
}
