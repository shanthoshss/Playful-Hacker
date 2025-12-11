import { useGameStore } from "@/lib/stores/useGameStore";
import { motion, AnimatePresence } from "framer-motion";
import { useMemo, useEffect, useState } from "react";

interface PopupPosition {
  top: number;
  left: number;
  rotation: number;
}

export function FakePopup() {
  const { showFakePopup, fakePopupContent, hidePopup, hackLevel } = useGameStore();
  const [position, setPosition] = useState<PopupPosition>({ top: 30, left: 30, rotation: 0 });
  
  useEffect(() => {
    if (showFakePopup) {
      setPosition({
        top: 20 + Math.random() * 30,
        left: 20 + Math.random() * 40,
        rotation: hackLevel >= 7 ? Math.random() * 10 - 5 : 0,
      });
    }
  }, [showFakePopup, hackLevel]);
  
  const popupStyle = hackLevel >= 7 ? "rotate-3" : "";
  
  return (
    <AnimatePresence>
      {showFakePopup && (
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: position.rotation }}
          exit={{ scale: 0, rotate: 180 }}
          className={`fixed z-50 ${popupStyle}`}
          style={{
            top: `${position.top}%`,
            left: `${position.left}%`,
          }}
        >
          <div className="bg-gradient-to-br from-blue-600 to-purple-600 p-1 rounded-lg shadow-2xl">
            <div className="bg-white rounded-lg p-4 min-w-[300px] max-w-[400px]">
              <div className="flex items-center justify-between mb-3 border-b pb-2">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center">
                    <span className="text-black font-bold text-xs">!</span>
                  </div>
                  <span className="font-bold text-gray-800 text-sm">System Alert</span>
                </div>
                <button
                  onClick={hidePopup}
                  className="w-6 h-6 bg-red-500 hover:bg-red-600 text-white rounded-full flex items-center justify-center text-xs font-bold transition-colors"
                >
                  X
                </button>
              </div>
              
              <p className="text-gray-700 text-sm mb-4">{fakePopupContent}</p>
              
              <div className="flex gap-2 justify-end">
                <button
                  onClick={hidePopup}
                  className="px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded text-sm font-medium text-gray-700 transition-colors"
                >
                  Ignore
                </button>
                <button
                  onClick={hidePopup}
                  className="px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white rounded text-sm font-bold transition-colors animate-pulse"
                >
                  CLICK HERE NOW!!!
                </button>
              </div>
              
              <p className="text-xs text-gray-400 mt-3 text-center">
                (This is 100% definitely not a scam)
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
