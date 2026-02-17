import { useEffect, useRef, useCallback } from "react";
import { Volume2, VolumeX } from "lucide-react";

interface AudioManagerProps {
  track: "home" | "regular" | "starwars";
  muted: boolean;
  onToggleMute: () => void;
  musicStarted: boolean;
}

const tracks = {
  home: "/audio/home_music.mp3",
  regular: "/audio/regular_music.mp3",
  starwars: "/audio/starwars_music.mp3",
};

export default function AudioManager({ track, muted, onToggleMute, musicStarted }: AudioManagerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const currentTrackRef = useRef<string>("");

  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio();
      audioRef.current.loop = true;
      audioRef.current.volume = 0.3;
    }

    const audio = audioRef.current;
    const trackUrl = tracks[track];

    if (currentTrackRef.current !== trackUrl) {
      audio.pause();
      audio.src = trackUrl;
      audio.load();
      currentTrackRef.current = trackUrl;

      if (musicStarted && !muted) {
        audio.play().catch(() => {});
      }
    }
  }, [track, musicStarted, muted]);

  useEffect(() => {
    if (audioRef.current) {
      if (muted) {
        audioRef.current.muted = true;
      } else {
        audioRef.current.muted = false;
        if (musicStarted) {
          audioRef.current.play().catch(() => {});
        }
      }
    }
  }, [muted, musicStarted]);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = "";
      }
    };
  }, []);

  const handleClick = useCallback(() => {
    onToggleMute();
  }, [onToggleMute]);

  return (
    <button
      data-testid="button-mute-toggle"
      onClick={handleClick}
      className="pixel-btn"
      style={{
        position: "fixed",
        top: 16,
        right: 16,
        zIndex: 50,
        padding: "8px 10px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
      aria-label={muted ? "Unmute" : "Mute"}
    >
      {muted ? <VolumeX size={16} color="#ccc" /> : <Volume2 size={16} color="#ccc" />}
    </button>
  );
}
