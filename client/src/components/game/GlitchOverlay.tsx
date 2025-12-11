import { useEffect, useState, useMemo } from "react";
import { useGameStore } from "@/lib/stores/useGameStore";

interface GlitchBlock {
  id: number;
  top: number;
  left: number;
  width: number;
  height: number;
  offsetX: number;
  color: string;
}

export function GlitchOverlay() {
  const { glitchIntensity, hackLevel, screenShake } = useGameStore();
  const [scanLine, setScanLine] = useState(0);
  const [staticOpacity, setStaticOpacity] = useState(0);
  const [rgbShift, setRgbShift] = useState({ r: 0, g: 0, b: 0 });
  const [screenTear, setScreenTear] = useState<{ y: number; offset: number } | null>(null);
  const [pixelation, setPixelation] = useState(0);
  const [glitchBlocks, setGlitchBlocks] = useState<GlitchBlock[]>([]);
  const [chromatic, setChromatic] = useState(0);
  
  useEffect(() => {
    if (hackLevel < 3) return;
    
    const interval = setInterval(() => {
      setScanLine(Math.random() * 100);
      
      if (Math.random() < glitchIntensity * 0.3) {
        setStaticOpacity(Math.random() * glitchIntensity * 0.15);
        setTimeout(() => setStaticOpacity(0), 50);
      }
      
      if (Math.random() < glitchIntensity * 0.2) {
        setRgbShift({
          r: (Math.random() - 0.5) * glitchIntensity * 10,
          g: (Math.random() - 0.5) * glitchIntensity * 10,
          b: (Math.random() - 0.5) * glitchIntensity * 10,
        });
        setTimeout(() => setRgbShift({ r: 0, g: 0, b: 0 }), 100);
      }
      
      if (hackLevel >= 5 && Math.random() < glitchIntensity * 0.15) {
        setScreenTear({
          y: Math.random() * 100,
          offset: (Math.random() - 0.5) * 30,
        });
        setTimeout(() => setScreenTear(null), 80);
      }
      
      if (hackLevel >= 6 && Math.random() < glitchIntensity * 0.1) {
        setPixelation(Math.floor(Math.random() * 8) + 4);
        setTimeout(() => setPixelation(0), 150);
      }
      
      if (hackLevel >= 4 && Math.random() < glitchIntensity * 0.2) {
        const newBlocks: GlitchBlock[] = Array.from({ length: Math.floor(Math.random() * 5) + 1 }).map((_, i) => ({
          id: i,
          top: Math.random() * 100,
          left: Math.random() * 100,
          width: Math.random() * 20 + 5,
          height: Math.random() * 3 + 1,
          offsetX: (Math.random() - 0.5) * 20,
          color: ['#ff0080', '#00ffff', '#ff00ff', '#ffff00', '#00ff00'][Math.floor(Math.random() * 5)],
        }));
        setGlitchBlocks(newBlocks);
        setTimeout(() => setGlitchBlocks([]), 100);
      }
      
      if (hackLevel >= 7) {
        setChromatic(glitchIntensity * 5);
        setTimeout(() => setChromatic(0), 200);
      }
    }, 100);
    
    return () => clearInterval(interval);
  }, [hackLevel, glitchIntensity]);
  
  if (hackLevel < 3) return null;
  
  return (
    <>
      <div 
        className="fixed inset-0 pointer-events-none z-30"
        style={{
          background: `linear-gradient(
            transparent ${scanLine}%,
            rgba(0, 255, 0, ${glitchIntensity * 0.03}) ${scanLine + 0.5}%,
            transparent ${scanLine + 1}%
          )`,
        }}
      />
      
      {staticOpacity > 0 && (
        <div 
          className="fixed inset-0 pointer-events-none z-30"
          style={{
            background: `url("data:image/svg+xml,%3Csvg viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
            opacity: staticOpacity,
          }}
        />
      )}
      
      {(rgbShift.r !== 0 || rgbShift.g !== 0 || rgbShift.b !== 0) && (
        <>
          <div 
            className="fixed inset-0 pointer-events-none z-30 mix-blend-screen"
            style={{
              background: "rgba(255, 0, 0, 0.1)",
              transform: `translateX(${rgbShift.r}px)`,
            }}
          />
          <div 
            className="fixed inset-0 pointer-events-none z-30 mix-blend-screen"
            style={{
              background: "rgba(0, 255, 0, 0.1)",
              transform: `translateX(${rgbShift.g}px)`,
            }}
          />
          <div 
            className="fixed inset-0 pointer-events-none z-30 mix-blend-screen"
            style={{
              background: "rgba(0, 0, 255, 0.1)",
              transform: `translateX(${rgbShift.b}px)`,
            }}
          />
        </>
      )}
      
      <div 
        className="fixed inset-0 pointer-events-none z-30"
        style={{
          background: `repeating-linear-gradient(
            0deg,
            transparent,
            transparent 2px,
            rgba(0, 0, 0, ${glitchIntensity * 0.03}) 2px,
            rgba(0, 0, 0, ${glitchIntensity * 0.03}) 4px
          )`,
        }}
      />
      
      {screenTear && (
        <div 
          className="fixed left-0 right-0 pointer-events-none z-35 overflow-hidden"
          style={{
            top: `${screenTear.y}%`,
            height: '20px',
            transform: `translateX(${screenTear.offset}px)`,
            background: 'linear-gradient(transparent, rgba(255,255,255,0.1), transparent)',
          }}
        />
      )}
      
      {pixelation > 0 && (
        <div 
          className="fixed inset-0 pointer-events-none z-30"
          style={{
            backdropFilter: `blur(${pixelation}px)`,
            WebkitBackdropFilter: `blur(${pixelation}px)`,
          }}
        />
      )}
      
      {glitchBlocks.map((block) => (
        <div
          key={block.id}
          className="fixed pointer-events-none z-35"
          style={{
            top: `${block.top}%`,
            left: `${block.left}%`,
            width: `${block.width}%`,
            height: `${block.height}%`,
            transform: `translateX(${block.offsetX}px)`,
            background: block.color,
            opacity: 0.7,
            mixBlendMode: 'screen',
          }}
        />
      ))}
      
      {chromatic > 0 && (
        <>
          <div 
            className="fixed inset-0 pointer-events-none z-30"
            style={{
              boxShadow: `inset ${chromatic}px 0 0 rgba(255,0,0,0.3), inset -${chromatic}px 0 0 rgba(0,255,255,0.3)`,
            }}
          />
        </>
      )}
      
      {hackLevel >= 8 && (
        <div 
          className="fixed inset-0 pointer-events-none z-30 animate-pulse"
          style={{
            background: `radial-gradient(circle at center, transparent 30%, rgba(0,0,0,${glitchIntensity * 0.3}) 100%)`,
          }}
        />
      )}
    </>
  );
}
