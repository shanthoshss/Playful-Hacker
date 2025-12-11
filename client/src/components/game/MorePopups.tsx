import { useEffect, useState, useMemo } from "react";
import { useGameStore } from "@/lib/stores/useGameStore";
import { motion, AnimatePresence } from "framer-motion";

interface SystemWarning {
  id: string;
  title: string;
  message: string;
  type: "warning" | "error" | "info" | "success";
  icon: string;
}

const ABSURD_WARNINGS: SystemWarning[] = [
  { id: "1", title: "CRITICAL ERROR", message: "Your homework folder has become self-aware", type: "error", icon: "🤖" },
  { id: "2", title: "System Notice", message: "Your cursor has filed for unemployment", type: "info", icon: "🖱️" },
  { id: "3", title: "WARNING", message: "Keyboard detected as aggressive. Seek help.", type: "warning", icon: "⌨️" },
  { id: "4", title: "SECURITY ALERT", message: "Your webcam saw something it can't unsee", type: "error", icon: "📷" },
  { id: "5", title: "Update Available", message: "Would you like to install MoreRAM.exe?", type: "info", icon: "💾" },
  { id: "6", title: "VIRUS DETECTED", message: "JK just kidding lol (or are we?)", type: "error", icon: "🦠" },
  { id: "7", title: "Success!", message: "Successfully failed to succeed", type: "success", icon: "✅" },
  { id: "8", title: "WARNING", message: "Your browser history is being judged", type: "warning", icon: "👀" },
  { id: "9", title: "System Error", message: "Error: Too many tabs open. Brain full.", type: "error", icon: "🧠" },
  { id: "10", title: "Notice", message: "Your passwords have been upgraded to 'hunter3'", type: "info", icon: "🔐" },
  { id: "11", title: "URGENT", message: "Mouse detected moving suspiciously", type: "warning", icon: "🐭" },
  { id: "12", title: "Alert", message: "Your gaming chair has developed opinions", type: "warning", icon: "🪑" },
  { id: "13", title: "CRITICAL", message: "RGB lighting has achieved consciousness", type: "error", icon: "🌈" },
  { id: "14", title: "Warning", message: "CPU temperature: Spicy 🌶️", type: "warning", icon: "🔥" },
  { id: "15", title: "Notice", message: "Installing definitely_not_a_virus.exe", type: "info", icon: "📦" },
];

interface ActiveWarning extends SystemWarning {
visibleId: string;
  position: { x: number; y: number };
}

export function MorePopups() {
  const { hackLevel, phase } = useGameStore();
  const [activeWarnings, setActiveWarnings] = useState<ActiveWarning[]>([]);
  
  useEffect(() => {
    if (hackLevel < 5 || phase !== "playing") {
      setActiveWarnings([]);
      return;
    }
    
    const interval = setInterval(() => {
      const shouldSpawn = Math.random() < (hackLevel >= 8 ? 0.4 : 0.2);
      
      if (shouldSpawn && activeWarnings.length < (hackLevel >= 8 ? 5 : 3)) {
        const randomWarning = ABSURD_WARNINGS[Math.floor(Math.random() * ABSURD_WARNINGS.length)];
        const newWarning: ActiveWarning = {
          ...randomWarning,
          visibleId: `${randomWarning.id}-${Date.now()}`,
          position: {
            x: Math.random() * 60 + 10,
            y: Math.random() * 50 + 10,
          },
        };
        
        setActiveWarnings(prev => [...prev, newWarning]);
        
        setTimeout(() => {
          setActiveWarnings(prev => prev.filter(w => w.visibleId !== newWarning.visibleId));
        }, 4000 + Math.random() * 3000);
      }
    }, 2000);
    
    return () => clearInterval(interval);
  }, [hackLevel, phase, activeWarnings.length]);
  
  const getTypeStyles = (type: SystemWarning["type"]) => {
    switch (type) {
      case "error": return "from-red-600 to-red-800 border-red-500";
      case "warning": return "from-yellow-600 to-orange-700 border-yellow-500";
      case "info": return "from-blue-600 to-blue-800 border-blue-500";
      case "success": return "from-green-600 to-green-800 border-green-500";
    }
  };
  
  const dismissWarning = (visibleId: string) => {
    setActiveWarnings(prev => prev.filter(w => w.visibleId !== visibleId));
  };
  
  return (
    <AnimatePresence>
      {activeWarnings.map((warning) => (
        <motion.div
          key={warning.visibleId}
          initial={{ scale: 0, opacity: 0, rotate: Math.random() * 20 - 10 }}
          animate={{ scale: 1, opacity: 1, rotate: hackLevel >= 7 ? Math.random() * 10 - 5 : 0 }}
          exit={{ scale: 0, opacity: 0, rotate: Math.random() * 20 - 10 }}
          className="fixed z-50 pointer-events-auto"
          style={{
            left: `${warning.position.x}%`,
            top: `${warning.position.y}%`,
          }}
        >
          <div className={`bg-gradient-to-br ${getTypeStyles(warning.type)} p-0.5 rounded-lg shadow-2xl border-2`}>
            <div className="bg-gray-900 rounded-lg p-3 min-w-[220px] max-w-[280px]">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-xl">{warning.icon}</span>
                  <span className="font-bold text-white text-sm">{warning.title}</span>
                </div>
                <button
                  onClick={() => dismissWarning(warning.visibleId)}
                  className="w-5 h-5 bg-red-500 hover:bg-red-600 text-white rounded flex items-center justify-center text-xs font-bold"
                >
                  X
                </button>
              </div>
              
              <p className="text-gray-300 text-xs mb-3">{warning.message}</p>
              
              <div className="flex gap-2">
                <button
                  onClick={() => dismissWarning(warning.visibleId)}
                  className="flex-1 px-2 py-1 bg-gray-700 hover:bg-gray-600 rounded text-xs text-white"
                >
                  OK
                </button>
                <button
                  onClick={() => dismissWarning(warning.visibleId)}
                  className="flex-1 px-2 py-1 bg-gray-700 hover:bg-gray-600 rounded text-xs text-white"
                >
                  Also OK
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </AnimatePresence>
  );
}
