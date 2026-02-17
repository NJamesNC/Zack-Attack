import { type GameMode, type PlayerCount } from "@/lib/gameState";
import PixelDecoration from "./PixelDecorations";

interface HomeScreenProps {
  playerCount: PlayerCount;
  gameMode: GameMode;
  onSetPlayerCount: (count: PlayerCount) => void;
  onSetGameMode: (mode: GameMode) => void;
  onStartGame: () => void;
}

export default function HomeScreen({
  playerCount,
  gameMode,
  onSetPlayerCount,
  onSetGameMode,
  onStartGame,
}: HomeScreenProps) {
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
      </div>
    </div>
  );
}
