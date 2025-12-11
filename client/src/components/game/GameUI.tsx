import { useGameStore } from "@/lib/stores/useGameStore";

export function GameUI() {
  const { score, coins, hackLevel, phase, controlsSwapped, gravityReversed, currentLevel, levels } = useGameStore();
  
  if (phase !== "playing") return null;
  
  const currentLevelConfig = levels[currentLevel - 1];
  const coinsNeeded = currentLevelConfig?.coinsRequired || 10;
  
  return (
    <div className="fixed top-0 left-0 right-0 p-4 z-40 pointer-events-none">
      <div className="flex justify-between items-start max-w-4xl mx-auto">
        <div className="bg-black/70 backdrop-blur-sm rounded-lg p-3 text-white">
          <div className="text-sm text-purple-400 font-bold mb-1">
            LEVEL {currentLevel}: {currentLevelConfig?.name || "Unknown"}
          </div>
          <div className="text-2xl font-bold text-green-400">
            Score: {score}
          </div>
          <div className="text-lg text-yellow-400">
            Coins: {coins} / {coinsNeeded}
          </div>
          <div className="w-32 h-2 bg-gray-700 rounded-full mt-1 overflow-hidden">
            <div 
              className="h-full bg-yellow-400 transition-all duration-300"
              style={{ width: `${Math.min(100, (coins / coinsNeeded) * 100)}%` }}
            />
          </div>
        </div>
        
        <div className="bg-black/70 backdrop-blur-sm rounded-lg p-3 text-white text-right">
          <div className="text-xs text-gray-400 mb-1">
            {currentLevelConfig?.gimmick || "Normal gameplay"}
          </div>
          <div className="text-sm text-gray-300">Controls:</div>
          <div className="text-xs text-gray-400">
            {controlsSwapped ? "A/D or ←/→ (REVERSED!)" : "A/D or ←/→"} to move
          </div>
          <div className="text-xs text-gray-400">
            SPACE to jump {gravityReversed ? "(gravity flipped!)" : ""}
          </div>
        </div>
      </div>
      
      {hackLevel > 0 && (
        <div className="mt-4 max-w-4xl mx-auto">
          <div className="bg-black/70 backdrop-blur-sm rounded-lg p-2 inline-block">
            <div className="text-xs text-red-400 font-mono">
              SYSTEM COMPROMISE LEVEL: {hackLevel}/10
            </div>
            <div className="w-48 h-2 bg-gray-700 rounded-full mt-1 overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-green-500 via-yellow-500 to-red-500 transition-all duration-500"
                style={{ width: `${hackLevel * 10}%` }}
              />
            </div>
          </div>
        </div>
      )}
      
      {controlsSwapped && (
        <div className="fixed bottom-20 left-1/2 transform -translate-x-1/2 z-40">
          <div className="bg-red-600/90 text-white px-4 py-2 rounded-lg animate-bounce text-sm font-bold">
            CONTROLS OPTIMIZED FOR MAXIMUM CONFUSION
          </div>
        </div>
      )}
      
      {gravityReversed && (
        <div className="fixed bottom-32 left-1/2 transform -translate-x-1/2 z-40">
          <div className="bg-purple-600/90 text-white px-4 py-2 rounded-lg animate-pulse text-sm font-bold">
            GRAVITY.EXE HAS ENCOUNTERED AN ERROR
          </div>
        </div>
      )}
    </div>
  );
}
