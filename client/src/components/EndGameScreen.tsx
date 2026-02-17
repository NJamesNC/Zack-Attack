import { useState, useEffect } from "react";
import { type GameMode, type PlayerCount } from "@/lib/gameState";
import { PixelCharacter } from "./PixelDecorations";
import StarField from "./StarField";
import { Home } from "lucide-react";

interface EndGameScreenProps {
  gameMode: GameMode;
  playerCount: PlayerCount;
  scores: [number, number];
  onPlayAgain: () => void;
  onHome: () => void;
}

function getRegularEndGame(score: number) {
  if (score === 10) {
    return {
      message: "Finally a worthy opponent! Congratulations, you have won. And as a reward you will suffer a Zack-Attack!!!!",
      headGlow: "blue-glow",
      laserColor: "red",
    };
  }
  if (score === 9) {
    return {
      message: "You were so close! But you didn't make it. So now you will suffer a Zack-Attack!!!!",
      headGlow: "",
      laserColor: "red",
    };
  }
  return {
    message: "You suck, you have lost your divinity and your honor. And now you will suffer a Zack-Attack!!!!",
    headGlow: "",
    laserColor: "red",
  };
}

function getStarWarsEndGame(score: number) {
  if (score === 10) {
    return {
      message: "You truly have become a Jedi master like your father before you. Most impressive. You have earned the priceless privilege of a Zack-Attack!!!!",
      headGlow: "yellow-glow",
      laserColor: "green",
    };
  }
  if (score >= 7) {
    return {
      message: "I see you have been training, the padawan has grown. But you still suck! And now you will suffer a Zack-Attack!!!!",
      headGlow: "",
      laserColor: "green",
    };
  }
  return {
    message: "I find your lack of knowledge disturbing. And now you will suffer a Zack-Attack!!!!",
    headGlow: "",
    laserColor: "green",
  };
}

export default function EndGameScreen({ gameMode, playerCount, scores, onPlayAgain, onHome }: EndGameScreenProps) {
  const isStarWars = gameMode === "starwars";
  const totalScore = playerCount === 2 ? scores[0] + scores[1] : scores[0];
  const endGame = isStarWars ? getStarWarsEndGame(totalScore) : getRegularEndGame(totalScore);

  const [phase, setPhase] = useState<"speech" | "charge" | "laser" | "skeleton" | "gameover">("speech");
  const [showSpeech, setShowSpeech] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setShowSpeech(true), 300);
    const t2 = setTimeout(() => setPhase("charge"), 3500);
    const t3 = setTimeout(() => setPhase("laser"), 4500);
    const t4 = setTimeout(() => setPhase("skeleton"), 5500);
    const t5 = setTimeout(() => setPhase("gameover"), 6500);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); clearTimeout(t5); };
  }, []);

  const isDead = phase === "skeleton" || phase === "gameover";

  return (
    <div className={`endgame-screen ${isStarWars ? "starwars-theme" : "regular-theme"}`} data-testid="screen-endgame">
      {isStarWars && <StarField />}

      <div className="endgame-top">
        {isStarWars && (
          <div className={`death-star-endgame ${phase === "charge" ? "death-star-charging" : ""} ${phase === "laser" || phase === "skeleton" ? "death-star-fired" : ""}`}>
            <div className="death-star-body-end">
              <div className="death-star-band-end" />
              <div className="death-star-dish-end" />
            </div>
          </div>
        )}

        <div className={`zack-endgame-container ${endGame.headGlow} ${phase === "skeleton" || phase === "gameover" ? "zack-laughing" : ""}`}>
          {isStarWars && (
            <div className="vader-helmet-end">
              <svg width="160" height="85" viewBox="0 0 160 85" className="vader-helmet-svg-end">
                <path d="M15 85 Q15 15 80 5 Q145 15 145 85" fill="#1a1a1a" stroke="#333" strokeWidth="1.5" />
                <path d="M30 85 Q30 30 80 18 Q130 30 130 85" fill="#222" />
                <line x1="80" y1="5" x2="80" y2="30" stroke="#333" strokeWidth="1" />
              </svg>
            </div>
          )}
          <img
            src="/images/zack.png"
            alt="Zack"
            className={`zack-endgame ${phase !== "speech" ? "zack-red-eyes" : ""}`}
            data-testid="img-zack-endgame"
          />
          {!isStarWars && (phase === "laser" || phase === "skeleton") && (
            <>
              <div className="eye-laser eye-laser-left" />
              <div className="eye-laser eye-laser-right" />
            </>
          )}
        </div>

        {showSpeech && (
          <div className={`speech-bubble ${isStarWars ? "speech-sw" : ""}`} data-testid="text-speech">
            {endGame.message}
          </div>
        )}
      </div>

      {(phase === "laser" || phase === "skeleton") && isStarWars && (
        <div className="death-star-laser" />
      )}
      {(phase === "laser" || phase === "skeleton") && !isStarWars && (
        <div className="zack-laser-beam" />
      )}

      <div className="endgame-scores" data-testid="text-final-scores">
        <div className="final-score-label">Final Score</div>
        {playerCount === 2 ? (
          <div className="final-scores-dual">
            <span>P1: {scores[0]}</span>
            <span>P2: {scores[1]}</span>
            <span>Total: {totalScore}/10</span>
          </div>
        ) : (
          <div className="final-score-value">{totalScore} / 10</div>
        )}
      </div>

      <div className="endgame-figures">
        <div className="endgame-figure" data-testid="img-endgame-player-1">
          <PixelCharacter player={1} dead={isDead} starwars={isStarWars} />
        </div>
        {playerCount === 2 && (
          <div className="endgame-figure" data-testid="img-endgame-player-2">
            <PixelCharacter player={2} dead={isDead} starwars={isStarWars} />
          </div>
        )}
      </div>

      {phase === "gameover" && (
        <>
          <div className={`game-over-text ${isStarWars ? "game-over-sw" : ""}`} data-testid="text-game-over">
            GAME OVER
          </div>

          <div className="endgame-buttons">
            <button data-testid="button-play-again" className="pixel-btn pixel-btn-start" onClick={onPlayAgain}>
              Play Again
            </button>
            <button data-testid="button-home-end" className="pixel-btn" onClick={onHome}>
              <Home size={14} style={{ display: "inline", verticalAlign: "middle", marginRight: 6 }} />
              Home
            </button>
          </div>
        </>
      )}
    </div>
  );
}
