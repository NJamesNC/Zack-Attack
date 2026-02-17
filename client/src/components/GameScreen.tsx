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
      <svg width="130" height="70" viewBox="0 0 130 70" className="vader-helmet-svg">
        <path d="M15 70 Q15 15 65 5 Q115 15 115 70" fill="#1a1a1a" stroke="#333" strokeWidth="1.5" />
        <path d="M25 70 Q25 25 65 15 Q105 25 105 70" fill="#222" />
        <path d="M35 60 Q35 35 65 28 Q95 35 95 60" fill="none" stroke="#444" strokeWidth="0.8" />
        <line x1="65" y1="5" x2="65" y2="28" stroke="#333" strokeWidth="1" />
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
