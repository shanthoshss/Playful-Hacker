# Super Coin Quest - Fake Hacking Platformer

## Overview
A playful platformer game that appears normal but gradually introduces fake "hacking" effects as the player collects coins. Inspired by Kintopet but kept lighthearted and fun rather than scary.

## Current State
- Complete and playable platformer game
- Fake hacking progression system with 10 levels
- Visual glitch effects (screen shake, RGB shift, scanlines)
- Fake terminal overlay with humorous messages
- Fake popup alerts with silly warnings
- Control swapping and gravity reversal mechanics

## How to Play
- **A/D or Arrow Keys**: Move left/right
- **Space**: Jump
- Collect coins to increase your score
- Every 3 coins collected increases the "hack level"
- Watch as the game progressively "glitches" and "hacks" you

## Hack Level Effects
1. Level 2: Terminal overlay appears
2. Level 3: Visual glitches start (scanlines, RGB shift)
3. Level 4: Screen shake effects
4. Level 5: Fake popup alerts appear
5. Level 6: Controls get swapped (left/right reversed)
6. Level 7: Gravity reverses
7. Level 8+: Intensified effects and more popups

## Project Architecture
```
client/
├── src/
│   ├── components/
│   │   ├── game/
│   │   │   ├── Player.tsx        # Player character with collision
│   │   │   ├── Platform.tsx      # Platforms with glitch effects
│   │   │   ├── Coin.tsx          # Collectible coins
│   │   │   ├── GameScene.tsx     # Main 3D scene
│   │   │   ├── MainMenu.tsx      # Title screen
│   │   │   ├── GameUI.tsx        # Score/controls display
│   │   │   ├── HackingTerminal.tsx  # Fake terminal overlay
│   │   │   ├── FakePopup.tsx     # Fake alert popups
│   │   │   ├── GlitchOverlay.tsx # Visual glitch effects
│   │   │   └── GameOverScreen.tsx # Game over screen
│   │   └── ui/                   # Shadcn UI components
│   ├── lib/
│   │   └── stores/
│   │       ├── useGameStore.tsx  # Main game state (Zustand)
│   │       ├── useGame.tsx       # Basic game phase store
│   │       └── useAudio.tsx      # Audio management
│   ├── App.tsx                   # Main app component
│   ├── main.tsx                  # Entry point
│   └── index.css                 # Global styles + glitch animations
├── public/
│   ├── sounds/                   # Audio files
│   └── textures/                 # Game textures
server/
└── ...                           # Express backend
```

## Tech Stack
- React 18 with TypeScript
- React Three Fiber for 3D rendering
- Drei for 3D helpers (KeyboardControls)
- Zustand for state management
- Framer Motion for animations
- Tailwind CSS for styling
- Express backend

## Recent Changes
- December 11, 2025: Initial implementation complete
  - Created platformer game mechanics
  - Implemented fake hacking progression system
  - Added visual glitch effects
  - Created UI overlays for terminal and popups
