import { useState, useEffect, useRef } from "react";
import { type GameMode, type PlayerCount } from "@/lib/gameState";
import { PixelCharacter } from "./PixelDecorations";
import StarField from "./StarField";
import { Home } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import zackVaderImg from "@assets/Picsart_26-02-17_01-51-02-785_1771314736388.png";

interface EndGameScreenProps {
  gameMode: GameMode;
  playerCount: PlayerCount;
  scores: [number, number];
  muted: boolean;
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
    message: "You suck, you have lost your dignity and your honor. And now you will suffer a Zack-Attack!!!!",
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

function AshPile() {
  return (
    <div className="ash-pile-container">
      <svg width="96" height="40" viewBox="0 0 48 20" className="ash-pile-svg">
        <ellipse cx="24" cy="16" rx="22" ry="4" fill="#3a3a3a" />
        <ellipse cx="24" cy="14" rx="18" ry="5" fill="#4a4a4a" />
        <ellipse cx="24" cy="12" rx="14" ry="4" fill="#555" />
        <ellipse cx="20" cy="11" rx="5" ry="3" fill="#4a4a4a" />
        <ellipse cx="28" cy="10" rx="4" ry="2.5" fill="#505050" />
        <ellipse cx="24" cy="9" rx="3" ry="2" fill="#5a5a5a" />
        <rect x="14" y="8" width="2" height="4" rx="0.5" fill="#666" transform="rotate(-15 15 10)" />
        <rect x="30" y="7" width="1.5" height="5" rx="0.5" fill="#666" transform="rotate(10 31 10)" />
        <circle cx="18" cy="13" r="0.8" fill="#777" />
        <circle cx="29" cy="14" r="0.6" fill="#777" />
        <circle cx="24" cy="15" r="0.5" fill="#6a6a6a" />
      </svg>
    </div>
  );
}

function speakMessage(message: string, muted: boolean, onDone?: () => void) {
  if (muted || typeof window.speechSynthesis === "undefined") {
    onDone?.();
    return;
  }
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(message);
    utterance.pitch = 0.3;
    utterance.rate = 0.85;
    utterance.volume = 1;
    const voices = window.speechSynthesis.getVoices();
    const preferredVoice = voices.find(v =>
      /google us english|microsoft david|microsoft mark|english.*male/i.test(v.name)
    ) || voices.find(v => v.lang.startsWith("en"));
    if (preferredVoice) utterance.voice = preferredVoice;
    if (onDone) {
      utterance.onend = () => onDone();
      utterance.onerror = () => onDone();
    }
    window.speechSynthesis.speak(utterance);
  } catch {
    onDone?.();
  }
}

function playLaserSound(muted: boolean) {
  if (muted) return;
  try {
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(800, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(150, ctx.currentTime + 0.8);
    gain.gain.setValueAtTime(0.3, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 1.2);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 1.2);

    const noise = ctx.createBufferSource();
    const noiseBuffer = ctx.createBuffer(1, ctx.sampleRate * 0.5, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    noise.buffer = noiseBuffer;
    const noiseGain = ctx.createGain();
    noise.connect(noiseGain);
    noiseGain.connect(ctx.destination);
    noiseGain.gain.setValueAtTime(0.15, ctx.currentTime);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6);
    noise.start(ctx.currentTime);
    noise.stop(ctx.currentTime + 0.6);

    setTimeout(() => ctx.close(), 2000);
  } catch {}
}

export default function EndGameScreen({ gameMode, playerCount, scores, muted, onPlayAgain, onHome }: EndGameScreenProps) {
  const isStarWars = gameMode === "starwars";
  const totalScore = playerCount === 2 ? scores[0] + scores[1] : scores[0];
  const endGame = isStarWars ? getStarWarsEndGame(totalScore) : getRegularEndGame(totalScore);
  const mode = isStarWars ? "starwars" : "regular";

  const [phase, setPhase] = useState<"speech" | "charge" | "laser" | "skeleton" | "ash" | "gameover">("speech");
  const [showSpeech, setShowSpeech] = useState(false);
  const [initials, setInitials] = useState("");
  const [showInitials, setShowInitials] = useState(false);
  const [scoreSubmitted, setScoreSubmitted] = useState(false);
  const [qualifies, setQualifies] = useState<boolean | null>(null);
  const mutedRef = useRef(muted);
  mutedRef.current = muted;

  useEffect(() => {
    if (phase !== "gameover" || qualifies !== null) return;
    fetch(`/api/high-scores/${mode}/lowest`)
      .then(r => r.json())
      .then(data => {
        const qualifiesForBoard = data.lowestScore === -1 || totalScore >= data.lowestScore;
        setQualifies(qualifiesForBoard);
        if (qualifiesForBoard) setShowInitials(true);
      })
      .catch(() => {
        setQualifies(true);
        setShowInitials(true);
      });
  }, [phase]);

  const submitScore = async () => {
    if (initials.trim().length === 0) return;
    try {
      await apiRequest("POST", "/api/high-scores", {
        initials: initials.toUpperCase().slice(0, 3),
        score: totalScore,
        mode,
      });
      setScoreSubmitted(true);
      setShowInitials(false);
    } catch {
      setScoreSubmitted(true);
      setShowInitials(false);
    }
  };

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    let cancelled = false;
    let sequenceStarted = false;

    function startActionSequence() {
      if (cancelled || sequenceStarted) return;
      sequenceStarted = true;
      const t2 = setTimeout(() => setPhase("charge"), 500);
      const t3 = setTimeout(() => {
        setPhase("laser");
        playLaserSound(mutedRef.current);
      }, 1500);
      const t4 = setTimeout(() => setPhase("skeleton"), 2500);
      const t5 = setTimeout(() => setPhase("ash"), 3500);
      const t6 = setTimeout(() => setPhase("gameover"), 4800);
      timers.push(t2, t3, t4, t5, t6);
    }

    const t1 = setTimeout(() => {
      setShowSpeech(true);
      const minDelay = setTimeout(startActionSequence, 4000);
      timers.push(minDelay);
      speakMessage(endGame.message, mutedRef.current, () => {
        clearTimeout(minDelay);
        const postSpeechDelay = setTimeout(startActionSequence, 800);
        timers.push(postSpeechDelay);
      });
    }, 300);
    timers.push(t1);

    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
      if (typeof window.speechSynthesis !== "undefined") {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const isDead = phase === "skeleton" || phase === "ash" || phase === "gameover";
  const isAsh = phase === "ash" || phase === "gameover";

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
            {(phase === "laser" || phase === "skeleton") && (
              <div className="death-star-laser" />
            )}
          </div>
        )}

        <div className={`zack-endgame-container ${endGame.headGlow} ${phase === "laser" || phase === "skeleton" || phase === "ash" || phase === "gameover" ? "zack-laughing" : ""}`}>
          <img
            src={isStarWars ? zackVaderImg : "/images/zack.png"}
            alt="Zack"
            className={`zack-endgame ${phase !== "speech" ? "zack-red-eyes" : ""}`}
            data-testid="img-zack-endgame"
          />
          {!isStarWars && (phase === "charge" || phase === "laser" || phase === "skeleton") && (
            <>
              <div className="eye-glow eye-glow-left" />
              <div className="eye-glow eye-glow-right" />
            </>
          )}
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
        <div className={`endgame-figure ${phase === "skeleton" ? "skeleton-collapse" : ""}`} data-testid="img-endgame-player-1">
          {isAsh ? <AshPile /> : <PixelCharacter player={1} dead={isDead} starwars={isStarWars} />}
        </div>
        {playerCount === 2 && (
          <div className={`endgame-figure ${phase === "skeleton" ? "skeleton-collapse" : ""}`} data-testid="img-endgame-player-2">
            {isAsh ? <AshPile /> : <PixelCharacter player={2} dead={isDead} starwars={isStarWars} />}
          </div>
        )}
      </div>

      {phase === "gameover" && (
        <>
          <div className={`game-over-text ${isStarWars ? "game-over-sw" : ""}`} data-testid="text-game-over">
            GAME OVER
          </div>

          {showInitials && (
            <div className="initials-entry" data-testid="form-initials">
              <div className="initials-label">NEW HIGH SCORE!</div>
              <div className="initials-sublabel">Enter your initials:</div>
              <div className="initials-input-row">
                <input
                  data-testid="input-initials"
                  type="text"
                  maxLength={3}
                  value={initials}
                  onChange={(e) => setInitials(e.target.value.replace(/[^a-zA-Z]/g, "").toUpperCase())}
                  onKeyDown={(e) => { if (e.key === "Enter") submitScore(); }}
                  className="initials-input"
                  autoFocus
                  placeholder="___"
                />
                <button data-testid="button-submit-initials" className="pixel-btn pixel-btn-start" onClick={submitScore}>
                  OK
                </button>
              </div>
            </div>
          )}

          {scoreSubmitted && (
            <div className="initials-label" style={{ marginBottom: 8 }} data-testid="text-score-saved">
              SCORE SAVED!
            </div>
          )}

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
