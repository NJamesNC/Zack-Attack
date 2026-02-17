# Zack-Attack Movie Trivia Game

## Overview
A retro pixel-art movie trivia game built as a full-stack JavaScript app. Features two game modes (Regular Movie Trivia and Star Wars Trivia), 1-2 player support, animated end-game sequences, and background music.

## Recent Changes
- Feb 17, 2026: Initial build - complete game with all 3 screens, audio, animations, pixel art

## Project Architecture
- **Frontend-only game** - all game logic is client-side React
- Audio files served from `/public/audio/`
- Zack's face image served from `/public/images/zack.png`
- No database needed - session-only game state

### Key Files
- `client/src/App.tsx` - Main game state management and screen switching
- `client/src/game.css` - All game CSS, animations, pixel art styles
- `client/src/components/HomeScreen.tsx` - Home/menu screen
- `client/src/components/GameScreen.tsx` - Active trivia gameplay
- `client/src/components/EndGameScreen.tsx` - End game sequences with lasers/skeletons
- `client/src/components/PixelDecorations.tsx` - SVG pixel art decorations and characters
- `client/src/components/StarField.tsx` - Memoized star field for Star Wars theme
- `client/src/components/AudioManager.tsx` - Audio playback management
- `client/src/lib/questions.ts` - All trivia questions for both modes
- `client/src/lib/gameState.ts` - Game state types and initial state

### Fonts
- Press Start 2P - Retro pixel font for titles and regular mode
- Orbitron - Star Wars mode font
- Open Sans - Base font

## User Preferences
- None recorded yet
