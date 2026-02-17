import { useState, useCallback } from "react";
import { type GameState, type GameMode, type PlayerCount, initialGameState } from "@/lib/gameState";
import { regularQuestions, starWarsQuestions } from "@/lib/questions";
import HomeScreen from "@/components/HomeScreen";
import GameScreen from "@/components/GameScreen";
import EndGameScreen from "@/components/EndGameScreen";
import AudioManager from "@/components/AudioManager";
import "@/game.css";

function App() {
  const [state, setState] = useState<GameState>(initialGameState);

  const getTrack = () => {
    if (state.screen === "home") return "home" as const;
    if (state.gameMode === "starwars") return "starwars" as const;
    return "regular" as const;
  };

  const setPlayerCount = useCallback((count: PlayerCount) => {
    setState((s) => ({ ...s, playerCount: count }));
  }, []);

  const setGameMode = useCallback((mode: GameMode) => {
    setState((s) => ({ ...s, gameMode: mode }));
  }, []);

  const toggleMute = useCallback(() => {
    setState((s) => ({ ...s, muted: !s.muted, musicStarted: true }));
  }, []);

  const startGame = useCallback(() => {
    setState((s) => ({
      ...s,
      screen: "game",
      currentQuestion: 0,
      currentPlayer: 1,
      scores: [0, 0],
      selectedAnswer: null,
      showResult: false,
      gameOver: false,
      musicStarted: true,
    }));
  }, []);

  const goHome = useCallback(() => {
    setState((s) => ({
      ...s,
      screen: "home",
      currentQuestion: 0,
      currentPlayer: 1,
      scores: [0, 0],
      selectedAnswer: null,
      showResult: false,
      gameOver: false,
    }));
  }, []);

  const handleAnswer = useCallback((answer: string) => {
    const questions = state.gameMode === "starwars" ? starWarsQuestions : regularQuestions;
    const currentQ = questions[state.currentQuestion];
    const isCorrect = answer === currentQ.answer;

    setState((s) => {
      const newScores: [number, number] = [...s.scores];
      if (isCorrect) {
        newScores[s.currentPlayer - 1] += 1;
      }
      return { ...s, selectedAnswer: answer, showResult: true, scores: newScores };
    });

    setTimeout(() => {
      setState((s) => {
        const questions = s.gameMode === "starwars" ? starWarsQuestions : regularQuestions;
        const nextQ = s.currentQuestion + 1;

        if (nextQ >= questions.length) {
          return { ...s, screen: "endgame", selectedAnswer: null, showResult: false };
        }

        let nextPlayer: 1 | 2 = s.currentPlayer;
        if (s.playerCount === 2) {
          nextPlayer = s.currentPlayer === 1 ? 2 : 1;
        }

        return {
          ...s,
          currentQuestion: nextQ,
          currentPlayer: nextPlayer,
          selectedAnswer: null,
          showResult: false,
        };
      });
    }, 1500);
  }, [state.gameMode, state.currentQuestion]);

  const questions = state.gameMode === "starwars" ? starWarsQuestions : regularQuestions;

  return (
    <>
      <AudioManager
        track={getTrack()}
        muted={state.muted}
        onToggleMute={toggleMute}
        musicStarted={state.musicStarted}
      />

      {state.screen === "home" && (
        <HomeScreen
          playerCount={state.playerCount}
          gameMode={state.gameMode}
          onSetPlayerCount={setPlayerCount}
          onSetGameMode={setGameMode}
          onStartGame={startGame}
        />
      )}

      {state.screen === "game" && state.currentQuestion < questions.length && (
        <GameScreen
          gameMode={state.gameMode}
          playerCount={state.playerCount}
          currentQuestion={state.currentQuestion}
          currentPlayer={state.currentPlayer}
          scores={state.scores}
          question={questions[state.currentQuestion]}
          selectedAnswer={state.selectedAnswer}
          showResult={state.showResult}
          onAnswer={handleAnswer}
          onHome={goHome}
        />
      )}

      {state.screen === "endgame" && (
        <EndGameScreen
          gameMode={state.gameMode}
          playerCount={state.playerCount}
          scores={state.scores}
          muted={state.muted}
          onPlayAgain={startGame}
          onHome={goHome}
        />
      )}
    </>
  );
}

export default App;
