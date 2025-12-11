import { useEffect, useRef, useMemo } from "react";
import { useGameStore } from "@/lib/stores/useGameStore";
import { useAudio } from "@/lib/stores/useAudio";

export function SoundManager() {
  const { hackLevel, screenShake, glitchIntensity, phase, coins } = useGameStore();
  const { playHit, playSuccess, isMuted } = useAudio();
  const lastHackLevel = useRef(0);
  const lastCoins = useRef(0);
  const glitchAudioRef = useRef<HTMLAudioElement | null>(null);
  
  useEffect(() => {
    glitchAudioRef.current = new Audio("/sounds/hit.mp3");
    glitchAudioRef.current.volume = 0.2;
    
    return () => {
      if (glitchAudioRef.current) {
        glitchAudioRef.current.pause();
        glitchAudioRef.current = null;
      }
    };
  }, []);
  
  useEffect(() => {
    if (phase !== "playing") return;
    
    if (coins > lastCoins.current) {
      playSuccess();
      console.log("Coin sound played");
    }
    lastCoins.current = coins;
  }, [coins, phase, playSuccess]);
  
  useEffect(() => {
    if (phase !== "playing") return;
    
    if (hackLevel > lastHackLevel.current) {
      playHit();
      console.log("Hack level up sound played");
      
      if (hackLevel >= 5 && glitchAudioRef.current && !isMuted) {
        const clone = glitchAudioRef.current.cloneNode() as HTMLAudioElement;
        clone.volume = 0.15;
        clone.playbackRate = 0.5 + Math.random() * 0.5;
        clone.play().catch(() => {});
      }
    }
    lastHackLevel.current = hackLevel;
  }, [hackLevel, phase, playHit, isMuted]);
  
  useEffect(() => {
    if (phase !== "playing" || isMuted) return;
    
    if (screenShake && glitchAudioRef.current) {
      const clone = glitchAudioRef.current.cloneNode() as HTMLAudioElement;
      clone.volume = 0.3;
      clone.playbackRate = 0.3;
      clone.play().catch(() => {});
    }
  }, [screenShake, phase, isMuted]);
  
  useEffect(() => {
    if (phase !== "playing" || isMuted) return;
    
    if (glitchIntensity > 0.5 && Math.random() < 0.05 && glitchAudioRef.current) {
      const clone = glitchAudioRef.current.cloneNode() as HTMLAudioElement;
      clone.volume = glitchIntensity * 0.1;
      clone.playbackRate = 1.5 + Math.random();
      clone.play().catch(() => {});
    }
  }, [glitchIntensity, phase, isMuted]);
  
  return null;
}
