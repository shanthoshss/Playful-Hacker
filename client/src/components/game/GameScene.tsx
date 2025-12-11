import { useState, useCallback, useMemo, useEffect } from "react";
import { useThree } from "@react-three/fiber";
import { Player } from "./Player";
import { Platform } from "./Platform";
import { Coin } from "./Coin";
import { useGameStore } from "@/lib/stores/useGameStore";

interface CoinData {
  id: string;
  position: [number, number, number];
}

interface PlatformData {
  position: [number, number, number];
  size: [number, number, number];
  color: string;
  isMoving?: boolean;
  moveRange?: number;
  moveSpeed?: number;
}

const LEVEL_PLATFORMS: Record<number, PlatformData[]> = {
  1: [
    { position: [0, -1, 0], size: [20, 0.5, 2], color: "#6366f1" },
    { position: [-5, 1, 0], size: [4, 0.5, 2], color: "#8b5cf6" },
    { position: [5, 2, 0], size: [4, 0.5, 2], color: "#a855f7" },
    { position: [0, 3.5, 0], size: [3, 0.5, 2], color: "#c084fc", isMoving: true, moveRange: 3 },
    { position: [-7, 4, 0], size: [3, 0.5, 2], color: "#d946ef" },
    { position: [7, 5, 0], size: [3, 0.5, 2], color: "#e879f9" },
    { position: [0, 6, 0], size: [5, 0.5, 2], color: "#f0abfc" },
    { position: [-4, 7.5, 0], size: [2.5, 0.5, 2], color: "#c084fc", isMoving: true, moveRange: 2, moveSpeed: 1.5 },
    { position: [4, 8.5, 0], size: [2.5, 0.5, 2], color: "#a855f7" },
  ],
  2: [
    { position: [0, -1, 0], size: [18, 0.5, 2], color: "#22c55e" },
    { position: [-6, 1.5, 0], size: [3, 0.5, 2], color: "#16a34a" },
    { position: [6, 1.5, 0], size: [3, 0.5, 2], color: "#16a34a" },
    { position: [0, 3, 0], size: [4, 0.5, 2], color: "#15803d", isMoving: true, moveRange: 4, moveSpeed: 1.2 },
    { position: [-5, 4.5, 0], size: [3, 0.5, 2], color: "#22c55e" },
    { position: [5, 5.5, 0], size: [3, 0.5, 2], color: "#16a34a" },
    { position: [0, 7, 0], size: [4, 0.5, 2], color: "#15803d" },
    { position: [-3, 8.5, 0], size: [2, 0.5, 2], color: "#22c55e", isMoving: true, moveRange: 2 },
    { position: [3, 9.5, 0], size: [2, 0.5, 2], color: "#16a34a" },
    { position: [0, 11, 0], size: [3, 0.5, 2], color: "#15803d" },
  ],
  3: [
    { position: [0, -1, 0], size: [16, 0.5, 2], color: "#f97316" },
    { position: [-7, 1, 0], size: [2.5, 0.5, 2], color: "#ea580c", isMoving: true, moveRange: 3, moveSpeed: 2 },
    { position: [7, 2, 0], size: [2.5, 0.5, 2], color: "#c2410c", isMoving: true, moveRange: 3, moveSpeed: 2 },
    { position: [0, 3, 0], size: [3, 0.5, 2], color: "#f97316" },
    { position: [-5, 4.5, 0], size: [2, 0.5, 2], color: "#ea580c", isMoving: true, moveRange: 4, moveSpeed: 1.5 },
    { position: [5, 5.5, 0], size: [2, 0.5, 2], color: "#c2410c", isMoving: true, moveRange: 4, moveSpeed: 1.5 },
    { position: [0, 7, 0], size: [2.5, 0.5, 2], color: "#f97316" },
    { position: [-4, 8.5, 0], size: [2, 0.5, 2], color: "#ea580c" },
    { position: [4, 9.5, 0], size: [2, 0.5, 2], color: "#c2410c" },
    { position: [0, 11, 0], size: [3, 0.5, 2], color: "#f97316", isMoving: true, moveRange: 5, moveSpeed: 1 },
  ],
  4: [
    { position: [0, -1, 0], size: [14, 0.5, 2], color: "#ec4899" },
    { position: [-6, 2, 0], size: [2.5, 0.5, 2], color: "#db2777" },
    { position: [6, 3, 0], size: [2.5, 0.5, 2], color: "#be185d" },
    { position: [0, 4, 0], size: [3, 0.5, 2], color: "#ec4899", isMoving: true, moveRange: 3 },
    { position: [-4, 5.5, 0], size: [2, 0.5, 2], color: "#db2777" },
    { position: [4, 6.5, 0], size: [2, 0.5, 2], color: "#be185d" },
    { position: [0, 8, 0], size: [2.5, 0.5, 2], color: "#ec4899" },
    { position: [-5, 9.5, 0], size: [2, 0.5, 2], color: "#db2777", isMoving: true, moveRange: 2 },
    { position: [5, 10.5, 0], size: [2, 0.5, 2], color: "#be185d" },
    { position: [0, 12, 0], size: [3, 0.5, 2], color: "#ec4899" },
  ],
  5: [
    { position: [0, -1, 0], size: [12, 0.5, 2], color: "#ef4444" },
    { position: [-5, 1.5, 0], size: [2, 0.5, 2], color: "#dc2626", isMoving: true, moveRange: 3, moveSpeed: 2.5 },
    { position: [5, 2.5, 0], size: [2, 0.5, 2], color: "#b91c1c", isMoving: true, moveRange: 3, moveSpeed: 2.5 },
    { position: [0, 4, 0], size: [2.5, 0.5, 2], color: "#ef4444", isMoving: true, moveRange: 4, moveSpeed: 2 },
    { position: [-6, 5.5, 0], size: [1.5, 0.5, 2], color: "#dc2626" },
    { position: [6, 6.5, 0], size: [1.5, 0.5, 2], color: "#b91c1c" },
    { position: [0, 8, 0], size: [2, 0.5, 2], color: "#ef4444" },
    { position: [-4, 9.5, 0], size: [1.5, 0.5, 2], color: "#dc2626", isMoving: true, moveRange: 3 },
    { position: [4, 10.5, 0], size: [1.5, 0.5, 2], color: "#b91c1c", isMoving: true, moveRange: 3 },
    { position: [0, 12, 0], size: [2.5, 0.5, 2], color: "#ef4444" },
    { position: [-3, 13.5, 0], size: [1.5, 0.5, 2], color: "#dc2626" },
    { position: [3, 14.5, 0], size: [1.5, 0.5, 2], color: "#b91c1c" },
  ],
};

function generateCoins(level: number): CoinData[] {
  const platforms = LEVEL_PLATFORMS[level] || LEVEL_PLATFORMS[1];
  const coins: CoinData[] = [];
  let coinId = 0;
  
  coins.push({ id: `coin${coinId++}`, position: [-2, 0, 0] });
  coins.push({ id: `coin${coinId++}`, position: [2, 0, 0] });
  
  for (let i = 1; i < platforms.length; i++) {
    const plat = platforms[i];
    coins.push({
      id: `coin${coinId++}`,
      position: [plat.position[0], plat.position[1] + 1, 0],
    });
  }
  
  const extraCoins = level * 2;
  for (let i = 0; i < extraCoins; i++) {
    const randomPlat = platforms[Math.floor(Math.random() * (platforms.length - 1)) + 1];
    coins.push({
      id: `coin${coinId++}`,
      position: [
        randomPlat.position[0] + (Math.random() - 0.5) * 2,
        randomPlat.position[1] + 1.5,
        0,
      ],
    });
  }
  
  return coins;
}

export function GameScene() {
  const { camera } = useThree();
  const { collectCoin, phase, playerPosition, screenShake, glitchIntensity, currentLevel } = useGameStore();
  
  const platforms = useMemo(() => LEVEL_PLATFORMS[currentLevel] || LEVEL_PLATFORMS[1], [currentLevel]);
  const [coins, setCoins] = useState<CoinData[]>(() => generateCoins(currentLevel));
  
  useEffect(() => {
    if (phase === "playing") {
      setCoins(generateCoins(currentLevel));
    }
  }, [phase, currentLevel]);
  
  useEffect(() => {
    const targetY = Math.max(3, playerPosition.y + 2);
    camera.position.y += (targetY - camera.position.y) * 0.05;
    camera.position.x += (playerPosition.x * 0.3 - camera.position.x) * 0.05;
    
    if (screenShake) {
      camera.position.x += (Math.random() - 0.5) * 0.3;
      camera.position.y += (Math.random() - 0.5) * 0.3;
    }
    
    if (glitchIntensity > 0.5 && Math.random() < 0.02) {
      camera.position.x += (Math.random() - 0.5) * glitchIntensity;
    }
  }, [camera, playerPosition, screenShake, glitchIntensity]);
  
  const handleCoinCollect = useCallback((coinId: string) => {
    setCoins((prev) => prev.filter((c) => c.id !== coinId));
    collectCoin();
    console.log("Coin collected:", coinId);
  }, [collectCoin]);
  
  const platformData = useMemo(() => platforms.map((p) => ({
    position: p.position,
    size: p.size,
  })), [platforms]);
  
  const bgColors: Record<number, string> = {
    1: "#0f0f23",
    2: "#0a1f0a",
    3: "#1f1308",
    4: "#1f0a1a",
    5: "#1f0a0a",
  };
  
  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[10, 10, 5]} intensity={1} castShadow />
      <pointLight position={[-10, 10, -5]} intensity={0.5} color={platforms[0]?.color || "#c084fc"} />
      
      <color attach="background" args={[bgColors[currentLevel] || "#0f0f23"]} />
      
      <mesh position={[0, 15, -5]} rotation={[0, 0, 0]}>
        <planeGeometry args={[50, 50]} />
        <meshBasicMaterial color={bgColors[currentLevel] || "#1a1a2e"} />
      </mesh>
      
      {platforms.map((platform, index) => (
        <Platform
          key={`${currentLevel}-${index}`}
          position={platform.position}
          size={platform.size}
          color={platform.color}
          isMoving={platform.isMoving}
          moveRange={platform.moveRange}
          moveSpeed={platform.moveSpeed}
        />
      ))}
      
      {coins.map((coin) => (
        <Coin key={coin.id} position={coin.position} />
      ))}
      
      <Player
        platforms={platformData}
        coins={coins}
        onCoinCollect={handleCoinCollect}
      />
    </>
  );
}
