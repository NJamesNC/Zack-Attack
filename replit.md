# Zack-Attack Movie Trivia Game

## Overview
A retro pixel-art movie trivia game built as a full-stack JavaScript app. Features two game modes (Regular Movie Trivia and Star Wars Trivia), 1-2 player support, animated end-game sequences, background music, and a persistent high score leaderboard system.

## Recent Changes
- Feb 19, 2026: Added high score leaderboard system with PostgreSQL database, 3-letter initials entry, top 10 per mode, side-by-side display on home screen
- Feb 17, 2026: Expanded question database to 500 questions with tiered difficulty system (5 tiers x 50 questions x 2 modes), anti-repeat system, randomized rounds
- Feb 17, 2026: Added skeleton-to-ash-pile collapse animation in end-game sequence
- Feb 17, 2026: Added laughing animation for Zack's head and laser sound effect during end-game
- Feb 17, 2026: Replaced SVG Vader helmet with provided Zack-in-Vader-helmet image for Star Wars mode
- Feb 17, 2026: Initial build - complete game with all 3 screens, audio, animations, pixel art

## Project Architecture
- **Full-stack game** - game logic is client-side React, high scores persisted via Express API + PostgreSQL
- Audio files served from `/public/audio/`
- Zack's face image served from `/public/images/zack.png`
- Star Wars mode uses imported Vader-helmet Zack image from `attached_assets/`
- PostgreSQL database stores high scores (table: high_scores)

### Question System
- **Tiered difficulty**: 5 tiers (Easy → Hard), 2 questions pulled from each tier per round (10 total)
- **Anti-repeat**: Tracks used questions per session using Sets, resets a tier when exhausted
- **Randomized**: Fisher-Yates shuffle ensures different question order each game
- Question banks: `regularQuestionBank.ts` (250 regular movie questions) and `starWarsQuestionBank.ts` (250 Star Wars questions)
- Types and round builder: `questions.ts` (QuestionBank interface, buildGameRound, initializeQuestionIds)

### High Score System
- **Database**: PostgreSQL table `high_scores` (id, initials, score, mode, created_at)
- **API**: GET `/api/high-scores/:mode` (top 10), GET `/api/high-scores/:mode/lowest`, POST `/api/high-scores`
- **Initials entry**: Appears on end-game screen when player qualifies (score >= lowest in top 10, or fewer than 10 entries)
- **Leaderboards**: Two side-by-side panels on home screen (Regular Movie Trivia + Star Wars), gold/silver/bronze highlighting

### Key Files
- `client/src/App.tsx` - Main game state management, round building, screen switching
- `client/src/game.css` - All game CSS, animations, pixel art styles
- `client/src/components/HomeScreen.tsx` - Home/menu screen with leaderboard display
- `client/src/components/GameScreen.tsx` - Active trivia gameplay
- `client/src/components/EndGameScreen.tsx` - End game sequences with lasers/skeletons/ash + initials entry
- `shared/schema.ts` - Database schema (highScores table) and Zod validation
- `server/db.ts` - Database connection
- `server/storage.ts` - Storage interface for high score CRUD
- `server/routes.ts` - API routes for high scores
- `client/src/components/PixelDecorations.tsx` - SVG pixel art decorations and characters
- `client/src/components/StarField.tsx` - Memoized star field for Star Wars theme
- `client/src/components/AudioManager.tsx` - Audio playback management
- `client/src/lib/questions.ts` - Question types, round builder, anti-repeat logic
- `client/src/lib/regularQuestionBank.ts` - Regular movie trivia question bank (250 questions, 5 tiers)
- `client/src/lib/starWarsQuestionBank.ts` - Star Wars trivia question bank (250 questions, 5 tiers)
- `client/src/lib/gameState.ts` - Game state types and initial state

### End-Game Sequence
Phases: speech → charge → laser (sound + laughing) → skeleton (collapse animation) → ash (pile appears) → gameover

### Fonts
- Press Start 2P - Retro pixel font for titles and regular mode
- Orbitron - Star Wars mode font
- Open Sans - Base font

## User Preferences
- None recorded yet
