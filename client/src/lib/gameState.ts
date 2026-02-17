export type Screen = "home" | "game" | "endgame";
export type GameMode = "regular" | "starwars";
export type PlayerCount = 1 | 2;

export interface GameState {
  screen: Screen;
  gameMode: GameMode;
  playerCount: PlayerCount;
  currentQuestion: number;
  currentPlayer: 1 | 2;
  scores: [number, number];
  selectedAnswer: string | null;
  showResult: boolean;
  gameOver: boolean;
  muted: boolean;
  musicStarted: boolean;
}

export const initialGameState: GameState = {
  screen: "home",
  gameMode: "regular",
  playerCount: 1,
  currentQuestion: 0,
  currentPlayer: 1,
  scores: [0, 0],
  selectedAnswer: null,
  showResult: false,
  gameOver: false,
  muted: false,
  musicStarted: false,
};
