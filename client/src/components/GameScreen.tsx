import { type GameMode, type PlayerCount } from "@/lib/gameState";
import { type Question } from "@/lib/questions";
import { PixelCharacter } from "./PixelDecorations";
import PixelDecoration from "./PixelDecorations";
import StarField from "./StarField";
import { Home } from "lucide-react";

interface GameScreenProps {
  gameMode: GameMode;
  playerCount: PlayerCount;
  currentQuestion: number;
  currentPlayer: 1 | 2;
  scores: [number, number];
  question: Question;
  selectedAnswer: string | null;
  showResult: boolean;
  onAnswer: (answer: string) => void;
  onHome: () => void;
}

function DeathStar() {
  return (
    <div className="death-star" data-testid="img-death-star">
      <div className="death-star-body">
        <div className="death-star-band" />
        <div className="death-star-dish" />
      </div>
    </div>
  );
}

function VaderHelmet() {
  return (
    <div className="vader-helmet">
      <svg width="140" height="80" viewBox="0 0 140 80" className="vader-helmet-svg">
        <defs>
          <radialGradient id="vhDome" cx="50%" cy="30%" r="60%">
            <stop offset="0%" stopColor="#3a3a3a" />
            <stop offset="100%" stopColor="#0d0d0d" />
          </radialGradient>
          <linearGradient id="vhShine" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#555" stopOpacity="0.5" />
            <stop offset="40%" stopColor="#222" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M10 78 Q10 12 70 2 Q130 12 130 78" fill="url(#vhDome)" />
        <path d="M10 78 Q10 12 70 2 Q130 12 130 78" fill="url(#vhShine)" />
        <path d="M20 78 Q20 22 70 12 Q120 22 120 78" fill="#151515" />
        <path d="M10 78 L25 68 Q28 60 35 56 L50 52 L70 50 L90 52 L105 56 Q112 60 115 68 L130 78 Z" fill="#111" stroke="#2a2a2a" strokeWidth="0.8" />
        <path d="M30 78 Q30 70 40 64 L55 58 L70 56 L85 58 L100 64 Q110 70 110 78 Z" fill="#0a0a0a" />
        <line x1="70" y1="2" x2="70" y2="50" stroke="#2a2a2a" strokeWidth="1.2" />
        <path d="M25 42 Q45 38 70 36 Q95 38 115 42" fill="none" stroke="#333" strokeWidth="1" />
        <path d="M20 55 Q25 50 35 48" fill="none" stroke="#2a2a2a" strokeWidth="1.5" />
        <path d="M120 55 Q115 50 105 48" fill="none" stroke="#2a2a2a" strokeWidth="1.5" />
        <ellipse cx="50" cy="60" rx="8" ry="4" fill="#0a0a0a" stroke="#222" strokeWidth="0.6" />
        <ellipse cx="90" cy="60" rx="8" ry="4" fill="#0a0a0a" stroke="#222" strokeWidth="0.6" />
        <path d="M62 66 L70 72 L78 66" fill="none" stroke="#222" strokeWidth="1.2" />
        <rect x="58" y="73" width="24" height="3" rx="1" fill="#1a1a1a" stroke="#333" strokeWidth="0.4" />
        <circle cx="63" cy="74.5" r="0.8" fill="#333" />
        <circle cx="67" cy="74.5" r="0.8" fill="#333" />
        <circle cx="71" cy="74.5" r="0.8" fill="#333" />
        <circle cx="75" cy="74.5" r="0.8" fill="#333" />
      </svg>
    </div>
  );
}

export default function GameScreen({
  gameMode,
  playerCount,
  currentQuestion,
  currentPlayer,
  scores,
  question,
  selectedAnswer,
  showResult,
  onAnswer,
  onHome,
}: GameScreenProps) {
  const isStarWars = gameMode === "starwars";
  const choiceLetters = ["A", "B", "C", "D"];

  return (
    <div className={`game-screen ${isStarWars ? "starwars-theme" : "regular-theme"}`} data-testid="screen-game">
      {isStarWars && <StarField />}

      <button
        data-testid="button-home"
        className="home-button"
        onClick={onHome}
      >
        <Home size={16} />
        <span>Home</span>
      </button>

      {isStarWars && (
        <>
          <DeathStar />
          <div className="sw-decorations">
            <PixelDecoration type="xwing" className="sw-deco sw-deco-1" />
            <PixelDecoration type="tiefighter" className="sw-deco sw-deco-2" />
            <PixelDecoration type="yoda" className="sw-deco sw-deco-3" />
            <PixelDecoration type="vader-saber" className="sw-deco sw-deco-4" />
            <PixelDecoration type="falcon" className="sw-deco sw-deco-5" />
          </div>
        </>
      )}

      <div className="game-top-area">
        <div className="zack-floating-container">
          {isStarWars && <VaderHelmet />}
          <img
            src="/images/zack.png"
            alt="Zack"
            className="zack-floating"
            data-testid="img-zack-floating"
          />
        </div>
      </div>

      <div className="game-middle-area">
        <div className="score-bar" data-testid="text-scores">
          <div className={`score-item ${currentPlayer === 1 ? "score-active" : ""}`}>
            <span className="score-label">P1</span>
            <span className="score-value" data-testid="text-score-p1">{scores[0]}</span>
          </div>
          {playerCount === 2 && (
            <div className={`score-item ${currentPlayer === 2 ? "score-active" : ""}`}>
              <span className="score-label">P2</span>
              <span className="score-value" data-testid="text-score-p2">{scores[1]}</span>
            </div>
          )}
        </div>

        {playerCount === 2 && (
          <div className="turn-indicator" data-testid="text-turn-indicator">
            Player {currentPlayer}'s Turn
          </div>
        )}

        <div className={`question-box ${isStarWars ? "question-box-sw" : ""}`} data-testid="text-question-box">
          <div className="question-number" data-testid="text-question-number">
            Question {currentQuestion + 1} of 10
          </div>
          <div className="question-text" data-testid="text-question">
            {question.q}
          </div>
          <div className="choices-grid">
            {question.choices.map((choice, index) => {
              const letter = choiceLetters[index];
              const isSelected = selectedAnswer === letter;
              const isCorrect = letter === question.answer;
              let btnClass = "choice-btn";
              if (showResult && isSelected && isCorrect) btnClass += " choice-correct";
              else if (showResult && isSelected && !isCorrect) btnClass += " choice-wrong";
              else if (showResult && isCorrect) btnClass += " choice-reveal";

              return (
                <button
                  key={letter}
                  data-testid={`button-answer-${letter}`}
                  className={`${btnClass} ${isStarWars ? "choice-sw" : ""}`}
                  onClick={() => !showResult && onAnswer(letter)}
                  disabled={showResult}
                >
                  {choice}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="game-bottom-area">
        <div className="player-figures">
          <div className="player-figure" data-testid="img-player-1-figure">
            <PixelCharacter player={1} starwars={isStarWars} />
            {playerCount === 1 ? null : <span className="figure-label">P1</span>}
          </div>
          {playerCount === 2 && (
            <div className="player-figure" data-testid="img-player-2-figure">
              <PixelCharacter player={2} starwars={isStarWars} />
              <span className="figure-label">P2</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
