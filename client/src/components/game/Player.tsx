import { useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { useKeyboardControls } from "@react-three/drei";
import * as THREE from "three";
import { useGameStore } from "@/lib/stores/useGameStore";

enum Controls {
  left = "left",
  right = "right",
  jump = "jump",
}

interface PlayerProps {
  platforms: Array<{ position: [number, number, number]; size: [number, number, number] }>;
  coins: Array<{ id: string; position: [number, number, number] }>;
  onCoinCollect: (id: string) => void;
}

export function Player({ platforms, coins, onCoinCollect }: PlayerProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const velocityRef = useRef({ x: 0, y: 0 });
  const isGroundedRef = useRef(false);
  const collectedCoinsRef = useRef<Set<string>>(new Set());
  
  const [, getKeys] = useKeyboardControls<Controls>();
  
  const { 
    controlsSwapped, 
    gravityReversed, 
    updatePlayerPosition,
    phase,
  } = useGameStore();
  
  const SPEED = 5;
  const JUMP_FORCE = 8;
  const GRAVITY = gravityReversed ? 15 : -15;
  const PLAYER_SIZE = { width: 0.6, height: 0.8 };
  const COIN_COLLECT_RADIUS = 0.8;
  
  useEffect(() => {
    if (phase === "playing") {
      if (meshRef.current) {
        meshRef.current.position.set(0, 2, 0);
        velocityRef.current = { x: 0, y: 0 };
      }
      collectedCoinsRef.current.clear();
    }
  }, [phase]);
  
  useFrame((_, delta) => {
    if (!meshRef.current || phase !== "playing") return;
    
    const keys = getKeys();
    const mesh = meshRef.current;
    
    let moveLeft = controlsSwapped ? keys.right : keys.left;
    let moveRight = controlsSwapped ? keys.left : keys.right;
    
    if (moveLeft) {
      velocityRef.current.x = -SPEED;
    } else if (moveRight) {
      velocityRef.current.x = SPEED;
    } else {
      velocityRef.current.x = 0;
    }
    
    velocityRef.current.y += GRAVITY * delta;
    
    if (keys.jump && isGroundedRef.current) {
      velocityRef.current.y = gravityReversed ? -JUMP_FORCE : JUMP_FORCE;
      isGroundedRef.current = false;
      console.log("Jump!");
    }
    
    const newX = mesh.position.x + velocityRef.current.x * delta;
    const newY = mesh.position.y + velocityRef.current.y * delta;
    
    mesh.position.x = newX;
    mesh.position.y = newY;
    
    isGroundedRef.current = false;
    
    for (const platform of platforms) {
      const [px, py, pz] = platform.position;
      const [pw, ph, pd] = platform.size;
      
      const playerLeft = mesh.position.x - PLAYER_SIZE.width / 2;
      const playerRight = mesh.position.x + PLAYER_SIZE.width / 2;
      const playerBottom = mesh.position.y - PLAYER_SIZE.height / 2;
      const playerTop = mesh.position.y + PLAYER_SIZE.height / 2;
      
      const platLeft = px - pw / 2;
      const platRight = px + pw / 2;
      const platBottom = py - ph / 2;
      const platTop = py + ph / 2;
      
      const overlapX = playerRight > platLeft && playerLeft < platRight;
      const overlapY = playerTop > platBottom && playerBottom < platTop;
      
      if (overlapX && overlapY) {
        const overlapLeft = playerRight - platLeft;
        const overlapRight = platRight - playerLeft;
        const overlapBottom = playerTop - platBottom;
        const overlapTop = platTop - playerBottom;
        
        const minOverlap = Math.min(overlapLeft, overlapRight, overlapBottom, overlapTop);
        
        if (minOverlap === overlapBottom && velocityRef.current.y > 0 && !gravityReversed) {
          mesh.position.y = platBottom - PLAYER_SIZE.height / 2;
          velocityRef.current.y = 0;
        } else if (minOverlap === overlapTop && velocityRef.current.y < 0 && !gravityReversed) {
          mesh.position.y = platTop + PLAYER_SIZE.height / 2;
          velocityRef.current.y = 0;
          isGroundedRef.current = true;
        } else if (minOverlap === overlapTop && velocityRef.current.y > 0 && gravityReversed) {
          mesh.position.y = platTop + PLAYER_SIZE.height / 2;
          velocityRef.current.y = 0;
        } else if (minOverlap === overlapBottom && velocityRef.current.y < 0 && gravityReversed) {
          mesh.position.y = platBottom - PLAYER_SIZE.height / 2;
          velocityRef.current.y = 0;
          isGroundedRef.current = true;
        } else if (minOverlap === overlapLeft) {
          mesh.position.x = platLeft - PLAYER_SIZE.width / 2;
          velocityRef.current.x = 0;
        } else if (minOverlap === overlapRight) {
          mesh.position.x = platRight + PLAYER_SIZE.width / 2;
          velocityRef.current.x = 0;
        }
      }
    }
    
    if (mesh.position.x < -15) mesh.position.x = -15;
    if (mesh.position.x > 15) mesh.position.x = 15;
    
    if (mesh.position.y < -10 || mesh.position.y > 15) {
      mesh.position.set(0, 2, 0);
      velocityRef.current = { x: 0, y: 0 };
    }
    
    for (const coin of coins) {
      if (collectedCoinsRef.current.has(coin.id)) continue;
      
      const [cx, cy, cz] = coin.position;
      const dx = mesh.position.x - cx;
      const dy = mesh.position.y - cy;
      const dist = Math.sqrt(dx * dx + dy * dy);
      
      if (dist < COIN_COLLECT_RADIUS) {
        console.log("Coin collected:", coin.id);
        collectedCoinsRef.current.add(coin.id);
        onCoinCollect(coin.id);
      }
    }
    
    updatePlayerPosition(mesh.position.x, mesh.position.y);
  });
  
  return (
    <mesh ref={meshRef} position={[0, 2, 0]}>
      <boxGeometry args={[PLAYER_SIZE.width, PLAYER_SIZE.height, 0.5]} />
      <meshStandardMaterial color="#4ade80" />
      <mesh position={[0.15, 0.2, 0.26]}>
        <sphereGeometry args={[0.08, 8, 8]} />
        <meshStandardMaterial color="#1a1a2e" />
      </mesh>
      <mesh position={[-0.15, 0.2, 0.26]}>
        <sphereGeometry args={[0.08, 8, 8]} />
        <meshStandardMaterial color="#1a1a2e" />
      </mesh>
      <mesh position={[0, 0, 0.26]}>
        <boxGeometry args={[0.2, 0.05, 0.05]} />
        <meshStandardMaterial color="#1a1a2e" />
      </mesh>
    </mesh>
  );
}
