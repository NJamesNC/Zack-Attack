import { useState, useEffect } from "react";
import { type GameMode, type PlayerCount } from "@/lib/gameState";
import { type HighScore } from "@shared/schema";
import PixelDecoration from "./PixelDecorations";

interface HomeScreenProps {
  playerCount: PlayerCount;
  gameMode: GameMode;
  onSetPlayerCount: (count: PlayerCount) => void;
  onSetGameMode: (mode: GameMode) => void;
  onStartGame: () => void;
}

function LeaderboardTable({ title, scores, isStarWars }: { title: string; scores: HighScore[]; isStarWars: boolean }) {
  return (
    <div className={`leaderboard-panel ${isStarWars ? "leaderboard-sw" : "leaderboard-reg"}`} data-testid={`leaderboard-${isStarWars ? "starwars" : "regular"}`}>
      <div className="leaderboard-title">{title} <span className="leaderboard-acronym">Z.A.J.A.T.S.</span></div>
      <div className="leaderboard-list">
        <div className="leaderboard-header">
          <span className="lb-rank">#</span>
          <span className="lb-name">NAME</span>
          <span className="lb-score">SCORE</span>
        </div>
        {scores.length === 0 && (
          <div className="leaderboard-empty">No scores yet</div>
        )}
        {scores.map((s, i) => (
          <div key={s.id} className={`leaderboard-row ${i === 0 ? "lb-gold" : i === 1 ? "lb-silver" : i === 2 ? "lb-bronze" : ""}`} data-testid={`leaderboard-row-${isStarWars ? "sw" : "reg"}-${i}`}>
            <span className="lb-rank">{i + 1}</span>
            <span className="lb-name">{s.initials}</span>
            <span className="lb-score">{s.score}/10</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function HomeScreen({
  playerCount,
  gameMode,
  onSetPlayerCount,
  onSetGameMode,
  onStartGame,
}: HomeScreenProps) {
  const [regularScores, setRegularScores] = useState<HighScore[]>([]);
  const [starWarsScores, setStarWarsScores] = useState<HighScore[]>([]);

  useEffect(() => {
    fetch("/api/high-scores/regular").then(r => r.json()).then(setRegularScores).catch(() => {});
    fetch("/api/high-scores/starwars").then(r => r.json()).then(setStarWarsScores).catch(() => {});
  }, []);

  return (
    <div className="home-screen" data-testid="screen-home">
      <div className="home-decorations">
        <PixelDecoration type="lightsaber" className="home-deco deco-1" />
        <PixelDecoration type="delorean" className="home-deco deco-2" />
        <PixelDecoration type="fedora" className="home-deco deco-3" />
        <PixelDecoration type="ghost" className="home-deco deco-4" />
        <PixelDecoration type="sunglasses" className="home-deco deco-5" />
        <PixelDecoration type="alien" className="home-deco deco-6" />
        <PixelDecoration type="et" className="home-deco deco-7" />
        <PixelDecoration type="falcon" className="home-deco deco-8" />
      </div>

      <div className="home-content">
        <h1 className="game-title" data-testid="text-game-title">
          <svg className="title-lightning-bolt" viewBox="0 0 80 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <polygon
              points="45,0 15,90 35,90 10,200 70,80 45,80 65,0"
              fill="#000"
              stroke="#ffdd00"
              strokeWidth="4"
              strokeLinejoin="round"
            />
          </svg>
          <span>Zack-Attack</span>
          <span className="title-sub">Movie Trivia Game!</span>
        </h1>

        <div className="zack-portrait" data-testid="img-zack-portrait">
          <img src="/images/zack.png" alt="Zack" />
        </div>

        <div className="menu-section">
          <div className="menu-group">
            <button
              data-testid="button-1-player"
              className={`pixel-btn ${playerCount === 1 ? "pixel-btn-active" : ""}`}
              onClick={() => onSetPlayerCount(1)}
            >
              1 Player
            </button>
            <button
              data-testid="button-2-players"
              className={`pixel-btn ${playerCount === 2 ? "pixel-btn-active" : ""}`}
              onClick={() => onSetPlayerCount(2)}
            >
              2 Players
            </button>
          </div>

          <div className="menu-group">
            <button
              data-testid="button-regular-mode"
              className={`pixel-btn ${gameMode === "regular" ? "pixel-btn-active" : ""}`}
              onClick={() => onSetGameMode("regular")}
            >
              Regular Movie Trivia
            </button>
            <button
              data-testid="button-starwars-mode"
              className={`pixel-btn ${gameMode === "starwars" ? "pixel-btn-active" : ""}`}
              onClick={() => onSetGameMode("starwars")}
            >
              Star Wars Trivia
            </button>
          </div>

          <button
            data-testid="button-start-game"
            className="pixel-btn pixel-btn-start"
            onClick={onStartGame}
          >
            START GAME
          </button>
        </div>

        <div className="leaderboards-container" data-testid="leaderboards">
          <LeaderboardTable title="MOVIE TRIVIA" scores={regularScores} isStarWars={false} />
          <LeaderboardTable title="STAR WARS" scores={starWarsScores} isStarWars={true} />
        </div>
      </div>
    </div>
  );
}
