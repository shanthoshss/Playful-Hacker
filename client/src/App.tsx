import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect } from "react";
import { KeyboardControls } from "@react-three/drei";
import { useAudio } from "./lib/stores/useAudio";
import { useGameStore } from "./lib/stores/useGameStore";
import { GameScene } from "./components/game/GameScene";
import { MainMenu } from "./components/game/MainMenu";
import { GameUI } from "./components/game/GameUI";
import { HackingTerminal } from "./components/game/HackingTerminal";
import { FakePopup } from "./components/game/FakePopup";
import { GlitchOverlay } from "./components/game/GlitchOverlay";
import { GameOverScreen } from "./components/game/GameOverScreen";
import { FakeFileBrowser } from "./components/game/FakeFileBrowser";
import { MorePopups } from "./components/game/MorePopups";
import { SoundManager } from "./components/game/SoundManager";
import "@fontsource/inter";

enum Controls {
  left = "left",
  right = "right",
  jump = "jump",
}

const keyMap = [
  { name: Controls.left, keys: ["ArrowLeft", "KeyA"] },
  { name: Controls.right, keys: ["ArrowRight", "KeyD"] },
  { name: Controls.jump, keys: ["Space"] },
];

function App() {
  const { phase, screenShake } = useGameStore();
  const { setBackgroundMusic, setHitSound, setSuccessSound } = useAudio();
  
  useEffect(() => {
    const bgMusic = new Audio("/sounds/background.mp3");
    bgMusic.loop = true;
    bgMusic.volume = 0.3;
    setBackgroundMusic(bgMusic);
    
    const hitSound = new Audio("/sounds/hit.mp3");
    setHitSound(hitSound);
    
    const successSound = new Audio("/sounds/success.mp3");
    setSuccessSound(successSound);
  }, [setBackgroundMusic, setHitSound, setSuccessSound]);
  
  const containerStyle = screenShake 
    ? { 
        animation: "shake 0.5s ease-in-out",
        width: "100vw", 
        height: "100vh", 
        position: "relative" as const, 
        overflow: "hidden" 
      }
    : { 
        width: "100vw", 
        height: "100vh", 
        position: "relative" as const, 
        overflow: "hidden" 
      };

  return (
    <KeyboardControls map={keyMap}>
      <div style={containerStyle}>
        <MainMenu />
        
        {(phase === "playing" || phase === "paused") && (
          <>
            <Canvas
              shadows
              camera={{
                position: [0, 3, 12],
                fov: 50,
                near: 0.1,
                far: 1000
              }}
              gl={{
                antialias: true,
                powerPreference: "default"
              }}
            >
              <Suspense fallback={null}>
                <GameScene />
              </Suspense>
            </Canvas>
            
            <GameUI />
            <HackingTerminal />
            <GlitchOverlay />
            <FakePopup />
            <FakeFileBrowser />
            <MorePopups />
            <SoundManager />
          </>
        )}
        
        <GameOverScreen />
      </div>
    </KeyboardControls>
  );
}

export default App;
