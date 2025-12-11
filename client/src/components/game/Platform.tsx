import * as THREE from "three";
import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { useGameStore } from "@/lib/stores/useGameStore";

interface PlatformProps {
  position: [number, number, number];
  size: [number, number, number];
  color?: string;
  isMoving?: boolean;
  moveRange?: number;
  moveSpeed?: number;
}

export function Platform({ 
  position, 
  size, 
  color = "#8b5cf6",
  isMoving = false,
  moveRange = 2,
  moveSpeed = 1,
}: PlatformProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const initialX = useMemo(() => position[0], []);
  const { glitchIntensity, hackLevel } = useGameStore();
  
  const glitchColor = useMemo(() => {
    if (hackLevel >= 3 && Math.random() < glitchIntensity * 0.3) {
      const colors = ["#ff0080", "#00ffff", "#ff00ff", "#ffff00"];
      return colors[Math.floor(Math.random() * colors.length)];
    }
    return color;
  }, [color, hackLevel, glitchIntensity]);
  
  useFrame((state) => {
    if (!meshRef.current) return;
    
    if (isMoving) {
      meshRef.current.position.x = initialX + Math.sin(state.clock.elapsedTime * moveSpeed) * moveRange;
    }
    
    if (hackLevel >= 4 && Math.random() < 0.002) {
      meshRef.current.visible = false;
      setTimeout(() => {
        if (meshRef.current) meshRef.current.visible = true;
      }, 100);
    }
  });
  
  return (
    <mesh ref={meshRef} position={position}>
      <boxGeometry args={size} />
      <meshStandardMaterial color={glitchColor} />
    </mesh>
  );
}
