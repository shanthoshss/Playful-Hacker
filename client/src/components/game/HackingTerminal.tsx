import { useEffect, useState, useMemo } from "react";
import { useGameStore } from "@/lib/stores/useGameStore";

export function HackingTerminal() {
  const { showTerminal, hackMessages, hackLevel } = useGameStore();
  const [displayText, setDisplayText] = useState("");
  const [currentLine, setCurrentLine] = useState(0);
  
  const terminalLines = useMemo(() => [
    "root@h4x0r:~$ initializing...",
    "root@h4x0r:~$ connecting to target...",
    "root@h4x0r:~$ ACCESS GRANTED",
    "root@h4x0r:~$ downloading user data...",
    ...hackMessages.map((m) => `root@h4x0r:~$ ${m.text}`),
  ], [hackMessages]);
  
  useEffect(() => {
    if (!showTerminal) return;
    
    const interval = setInterval(() => {
      if (currentLine < terminalLines.length) {
        const line = terminalLines[currentLine];
        let charIndex = 0;
        
        const typeInterval = setInterval(() => {
          if (charIndex <= line.length) {
            setDisplayText((prev) => {
              const lines = prev.split("\n");
              lines[currentLine] = line.substring(0, charIndex);
              return lines.join("\n");
            });
            charIndex++;
          } else {
            clearInterval(typeInterval);
            setCurrentLine((prev) => prev + 1);
          }
        }, 30);
        
        return () => clearInterval(typeInterval);
      }
    }, 1500);
    
    return () => clearInterval(interval);
  }, [showTerminal, currentLine, terminalLines]);
  
  if (!showTerminal) return null;
  
  const terminalOpacity = Math.min(0.9, 0.5 + hackLevel * 0.05);
  
  return (
    <div
      className="fixed bottom-4 left-4 font-mono text-xs z-40 pointer-events-none"
      style={{
        width: hackLevel >= 5 ? "400px" : "300px",
        maxHeight: hackLevel >= 7 ? "300px" : "200px",
        opacity: terminalOpacity,
        transition: "all 0.5s ease",
      }}
    >
      <div className="bg-black/90 border border-green-500/50 rounded-lg p-3 shadow-lg shadow-green-500/20">
        <div className="flex items-center gap-2 mb-2 border-b border-green-500/30 pb-2">
          <div className="w-2 h-2 rounded-full bg-red-500" />
          <div className="w-2 h-2 rounded-full bg-yellow-500" />
          <div className="w-2 h-2 rounded-full bg-green-500" />
          <span className="text-green-400 ml-2 text-xs">TOTALLY_LEGIT_TERMINAL.exe</span>
        </div>
        
        <div className="text-green-400 overflow-hidden">
          {terminalLines.slice(0, currentLine + 1).map((line, i) => (
            <div 
              key={i} 
              className="whitespace-pre-wrap break-all"
              style={{
                color: i >= terminalLines.length - hackMessages.length 
                  ? hackMessages[i - (terminalLines.length - hackMessages.length)]?.type === "warning" 
                    ? "#fbbf24" 
                    : hackMessages[i - (terminalLines.length - hackMessages.length)]?.type === "error"
                    ? "#ef4444"
                    : "#4ade80"
                  : "#4ade80"
              }}
            >
              {line}
            </div>
          ))}
          <span className="animate-pulse">_</span>
        </div>
      </div>
    </div>
  );
}
