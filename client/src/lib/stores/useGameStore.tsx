import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";

export type GamePhase = "menu" | "playing" | "paused" | "gameover" | "levelComplete";

interface HackMessage {
  id: string;
  text: string;
  type: "info" | "warning" | "success" | "error";
}

interface LevelConfig {
  id: number;
  name: string;
  gimmick: string;
  coinsRequired: number;
  platformColors: string[];
  specialEffect?: string;
}

interface GameState {
  phase: GamePhase;
  score: number;
  coins: number;
  hackLevel: number;
  currentLevel: number;
  hackMessages: HackMessage[];
  glitchIntensity: number;
  controlsSwapped: boolean;
  gravityReversed: boolean;
  screenShake: boolean;
  showTerminal: boolean;
  showFakePopup: boolean;
  fakePopupContent: string;
  playerPosition: { x: number; y: number };
  levels: LevelConfig[];
  
  startGame: () => void;
  pauseGame: () => void;
  resumeGame: () => void;
  endGame: () => void;
  restartGame: () => void;
  nextLevel: () => void;
  
  collectCoin: () => void;
  addHackMessage: (text: string, type?: HackMessage["type"]) => void;
  clearHackMessages: () => void;
  increaseHackLevel: () => void;
  
  setGlitchIntensity: (intensity: number) => void;
  toggleControlsSwapped: () => void;
  toggleGravityReversed: () => void;
  triggerScreenShake: () => void;
  setShowTerminal: (show: boolean) => void;
  showPopup: (content: string) => void;
  hidePopup: () => void;
  
  updatePlayerPosition: (x: number, y: number) => void;
  getCurrentLevel: () => LevelConfig;
}

const hackingMessages = [
  "Accessing system files...",
  "Downloading cookies.txt...",
  "Reading browser history...",
  "Scanning for cat pictures...",
  "Uploading embarrassing photos...",
  "Installing more RAM...",
  "Deleting System32... just kidding!",
  "Sending your search history to your mom...",
  "Mining cryptocurrency on your toaster...",
  "Activating webcam... smile!",
  "Replacing all fonts with Comic Sans...",
  "Your refrigerator has been compromised...",
  "Downloading more internet...",
  "Stealing your WiFi password...",
  "Analyzing your playlist... interesting taste.",
  "Ordering 100 pizzas to your address...",
  "Signing you up for every newsletter...",
  "Your smart TV is now watching YOU.",
  "Encrypting your homework with ROT13...",
  "Teaching your Roomba to spy on you...",
  "Converting all images to Comic Sans font...",
  "Uploading your browser tabs (all 47 of them)...",
  "Your smart fridge is now mining bitcoin...",
  "Installing TikTok on your toaster...",
];

const fakePopups = [
  "CONGRATULATIONS! You are our 1,000,000th visitor!",
  "WARNING: Your computer has 47 viruses! (and they're adorable)",
  "ALERT: Your RAM is being downloaded at 420%",
  "System Notice: Your keyboard has been possessed",
  "Critical Error: Not enough RGB detected",
  "Security Alert: Someone is stealing your pixels",
  "Warning: Your cursor is plotting against you",
  "Notice: Your screensaver has gone on strike",
  "Alert: Desktop icons rearranging themselves",
  "Warning: Ctrl+Z has become sentient",
];

const LEVELS: LevelConfig[] = [
  {
    id: 1,
    name: "Welcome Zone",
    gimmick: "Normal gameplay - nothing suspicious here!",
    coinsRequired: 10,
    platformColors: ["#6366f1", "#8b5cf6", "#a855f7"],
  },
  {
    id: 2,
    name: "The Glitch Begins",
    gimmick: "Terminal overlay and light glitches",
    coinsRequired: 15,
    platformColors: ["#22c55e", "#16a34a", "#15803d"],
    specialEffect: "terminal",
  },
  {
    id: 3,
    name: "Control Chaos",
    gimmick: "Controls periodically swap",
    coinsRequired: 15,
    platformColors: ["#f97316", "#ea580c", "#c2410c"],
    specialEffect: "controlSwap",
  },
  {
    id: 4,
    name: "Upside Down",
    gimmick: "Gravity goes crazy",
    coinsRequired: 20,
    platformColors: ["#ec4899", "#db2777", "#be185d"],
    specialEffect: "gravityFlip",
  },
  {
    id: 5,
    name: "Total Meltdown",
    gimmick: "ALL effects at maximum!",
    coinsRequired: 25,
    platformColors: ["#ef4444", "#dc2626", "#b91c1c"],
    specialEffect: "chaos",
  },
];

export const useGameStore = create<GameState>()(
  subscribeWithSelector((set, get) => ({
    phase: "menu",
    score: 0,
    coins: 0,
    hackLevel: 0,
    currentLevel: 1,
    hackMessages: [],
    glitchIntensity: 0,
    controlsSwapped: false,
    gravityReversed: false,
    screenShake: false,
    showTerminal: false,
    showFakePopup: false,
    fakePopupContent: "",
    playerPosition: { x: 0, y: 0 },
    levels: LEVELS,
    
    startGame: () => set({ 
      phase: "playing", 
      score: 0, 
      coins: 0, 
      hackLevel: 0,
      currentLevel: 1,
      hackMessages: [],
      glitchIntensity: 0,
      controlsSwapped: false,
      gravityReversed: false,
      showTerminal: false,
      showFakePopup: false,
    }),
    
    pauseGame: () => set({ phase: "paused" }),
    resumeGame: () => set({ phase: "playing" }),
    endGame: () => set({ phase: "gameover" }),
    
    restartGame: () => {
      set({ 
        phase: "playing", 
        score: 0, 
        coins: 0, 
        hackLevel: 0,
        currentLevel: 1,
        hackMessages: [],
        glitchIntensity: 0,
        controlsSwapped: false,
        gravityReversed: false,
        showTerminal: false,
        showFakePopup: false,
      });
    },
    
    nextLevel: () => {
      const { currentLevel } = get();
      const nextLevelNum = currentLevel + 1;
      
      if (nextLevelNum > LEVELS.length) {
        set({ phase: "gameover" });
        return;
      }
      
      set({
        currentLevel: nextLevelNum,
        coins: 0,
        controlsSwapped: false,
        gravityReversed: false,
        playerPosition: { x: 0, y: 0 },
      });
      
      get().addHackMessage(`ENTERING LEVEL ${nextLevelNum}: ${LEVELS[nextLevelNum - 1].name}`, "warning");
    },
    
    collectCoin: () => {
      const { coins, hackLevel, currentLevel, levels } = get();
      const newCoins = coins + 1;
      const currentLevelConfig = levels[currentLevel - 1];
      
      set({ 
        coins: newCoins,
        score: get().score + 10 * currentLevel,
      });
      
      if (newCoins % 3 === 0 && hackLevel < 10) {
        get().increaseHackLevel();
      }
      
      if (newCoins >= currentLevelConfig.coinsRequired) {
        get().nextLevel();
      }
    },
    
    addHackMessage: (text, type = "info") => {
      const newMessage: HackMessage = {
        id: Math.random().toString(36).substring(7),
        text,
        type,
      };
      
      set((state) => ({
        hackMessages: [...state.hackMessages.slice(-8), newMessage],
      }));
    },
    
    clearHackMessages: () => set({ hackMessages: [] }),
    
    increaseHackLevel: () => {
      const { hackLevel, addHackMessage, showPopup, setGlitchIntensity, currentLevel } = get();
      const newLevel = Math.min(hackLevel + 1, 10);
      
      set({ hackLevel: newLevel });
      
      const randomMessage = hackingMessages[Math.floor(Math.random() * hackingMessages.length)];
      addHackMessage(randomMessage, newLevel > 5 ? "warning" : "info");
      
      setGlitchIntensity(newLevel * 0.1);
      
      if (newLevel === 2 || currentLevel >= 2) {
        set({ showTerminal: true });
      }
      
      if (newLevel === 4 || currentLevel >= 3) {
        get().triggerScreenShake();
      }
      
      if (newLevel === 5 || (currentLevel >= 2 && Math.random() < 0.3)) {
        const randomPopup = fakePopups[Math.floor(Math.random() * fakePopups.length)];
        showPopup(randomPopup);
      }
      
      if (newLevel === 6 || currentLevel >= 3) {
        if (currentLevel >= 3 || newLevel === 6) {
          set({ controlsSwapped: true });
          addHackMessage("CONTROLS HAVE BEEN... OPTIMIZED!", "warning");
        }
      }
      
      if (newLevel === 7 || currentLevel >= 4) {
        set({ gravityReversed: true });
        addHackMessage("Gravity.exe has stopped working", "error");
      }
      
      if (newLevel >= 8 || currentLevel >= 5) {
        const randomPopup = fakePopups[Math.floor(Math.random() * fakePopups.length)];
        showPopup(randomPopup);
        get().triggerScreenShake();
        
        if (currentLevel >= 5) {
          set({ 
            controlsSwapped: Math.random() > 0.5,
            gravityReversed: Math.random() > 0.5,
          });
        }
      }
    },
    
    setGlitchIntensity: (intensity) => set({ glitchIntensity: Math.min(1, Math.max(0, intensity)) }),
    
    toggleControlsSwapped: () => set((state) => ({ controlsSwapped: !state.controlsSwapped })),
    
    toggleGravityReversed: () => set((state) => ({ gravityReversed: !state.gravityReversed })),
    
    triggerScreenShake: () => {
      set({ screenShake: true });
      setTimeout(() => set({ screenShake: false }), 500);
    },
    
    setShowTerminal: (show) => set({ showTerminal: show }),
    
    showPopup: (content) => set({ showFakePopup: true, fakePopupContent: content }),
    
    hidePopup: () => set({ showFakePopup: false, fakePopupContent: "" }),
    
    updatePlayerPosition: (x, y) => set({ playerPosition: { x, y } }),
    
    getCurrentLevel: () => {
      const { currentLevel, levels } = get();
      return levels[currentLevel - 1];
    },
  }))
);
