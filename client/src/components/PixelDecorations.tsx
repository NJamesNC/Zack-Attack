interface PixelDecorationProps {
  type: "lightsaber" | "delorean" | "fedora" | "ghost" | "alien" | "et" | "whip" | "sunglasses" | "xwing" | "tiefighter" | "yoda" | "falcon" | "vader-saber";
  className?: string;
  style?: React.CSSProperties;
}

function Lightsaber({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg className={className} style={style} width="40" height="80" viewBox="0 0 40 80">
      <rect x="17" y="0" width="6" height="45" fill="#4af" rx="2" filter="url(#glowBlue)" />
      <rect x="15" y="45" width="10" height="20" fill="#888" rx="1" />
      <rect x="14" y="55" width="12" height="3" fill="#666" />
      <rect x="14" y="60" width="12" height="3" fill="#666" />
      <defs>
        <filter id="glowBlue">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
    </svg>
  );
}

function DeLorean({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg className={className} style={style} width="60" height="36" viewBox="0 0 60 36">
      <rect x="5" y="10" width="50" height="16" fill="#c0c0c0" rx="3" />
      <rect x="10" y="4" width="30" height="10" fill="#a0a0a0" rx="2" />
      <rect x="12" y="6" width="12" height="6" fill="#6cf" opacity="0.7" />
      <rect x="26" y="6" width="12" height="6" fill="#6cf" opacity="0.7" />
      <circle cx="15" cy="30" r="5" fill="#333" />
      <circle cx="45" cy="30" r="5" fill="#333" />
      <circle cx="15" cy="30" r="2" fill="#666" />
      <circle cx="45" cy="30" r="2" fill="#666" />
    </svg>
  );
}

function Fedora({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg className={className} style={style} width="50" height="35" viewBox="0 0 50 35">
      <ellipse cx="25" cy="28" rx="24" ry="6" fill="#8B4513" />
      <path d="M10 28 Q10 10 25 8 Q40 10 40 28" fill="#A0522D" />
      <rect x="8" y="22" width="34" height="3" fill="#654321" rx="1" />
    </svg>
  );
}

function Ghost({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg className={className} style={style} width="40" height="50" viewBox="0 0 40 50">
      <path d="M5 50 L5 20 Q5 2 20 2 Q35 2 35 20 L35 50 L30 42 L25 50 L20 42 L15 50 L10 42 Z" fill="white" opacity="0.9" />
      <circle cx="14" cy="18" r="4" fill="#333" />
      <circle cx="26" cy="18" r="4" fill="#333" />
      <ellipse cx="20" cy="28" rx="5" ry="3" fill="#333" />
    </svg>
  );
}

function Sunglasses({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg className={className} style={style} width="50" height="24" viewBox="0 0 50 24">
      <rect x="2" y="4" width="18" height="14" rx="2" fill="#111" stroke="#555" strokeWidth="1" />
      <rect x="30" y="4" width="18" height="14" rx="2" fill="#111" stroke="#555" strokeWidth="1" />
      <line x1="20" y1="10" x2="30" y2="10" stroke="#555" strokeWidth="2" />
      <line x1="2" y1="10" x2="-2" y2="8" stroke="#555" strokeWidth="2" />
      <line x1="48" y1="10" x2="52" y2="8" stroke="#555" strokeWidth="2" />
      <rect x="5" y="7" width="5" height="2" fill="#f44" opacity="0.8" />
      <rect x="33" y="7" width="5" height="2" fill="#f44" opacity="0.8" />
    </svg>
  );
}

function XWing({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg className={className} style={style} width="50" height="50" viewBox="0 0 50 50">
      <rect x="22" y="5" width="6" height="35" fill="#ddd" rx="1" />
      <polygon points="5,10 22,20 22,25 5,40" fill="#ccc" stroke="#999" strokeWidth="0.5" />
      <polygon points="45,10 28,20 28,25 45,40" fill="#ccc" stroke="#999" strokeWidth="0.5" />
      <circle cx="25" cy="18" r="3" fill="#f44" />
      <rect x="3" y="8" width="3" height="4" fill="#f44" />
      <rect x="44" y="8" width="3" height="4" fill="#f44" />
      <rect x="3" y="38" width="3" height="4" fill="#f44" />
      <rect x="44" y="38" width="3" height="4" fill="#f44" />
    </svg>
  );
}

function TieFighter({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg className={className} style={style} width="50" height="50" viewBox="0 0 50 50">
      <polygon points="5,2 5,48 15,40 15,10" fill="#555" stroke="#777" strokeWidth="0.5" />
      <polygon points="45,2 45,48 35,40 35,10" fill="#555" stroke="#777" strokeWidth="0.5" />
      <circle cx="25" cy="25" r="8" fill="#444" stroke="#777" strokeWidth="1" />
      <circle cx="25" cy="25" r="3" fill="#888" />
      <line x1="15" y1="25" x2="17" y2="25" stroke="#777" strokeWidth="2" />
      <line x1="33" y1="25" x2="35" y2="25" stroke="#777" strokeWidth="2" />
    </svg>
  );
}

function YodaSilhouette({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg className={className} style={style} width="40" height="45" viewBox="0 0 40 45">
      <ellipse cx="20" cy="22" rx="10" ry="12" fill="#3a5" opacity="0.8" />
      <ellipse cx="5" cy="18" rx="8" ry="4" fill="#3a5" opacity="0.8" transform="rotate(-20 5 18)" />
      <ellipse cx="35" cy="18" rx="8" ry="4" fill="#3a5" opacity="0.8" transform="rotate(20 35 18)" />
      <circle cx="16" cy="19" r="2" fill="#fff" />
      <circle cx="24" cy="19" r="2" fill="#fff" />
      <circle cx="16" cy="19" r="1" fill="#333" />
      <circle cx="24" cy="19" r="1" fill="#333" />
      <rect x="15" y="34" width="10" height="10" fill="#8B6914" rx="1" />
    </svg>
  );
}

function FalconShip({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg className={className} style={style} width="55" height="45" viewBox="0 0 55 45">
      <ellipse cx="27" cy="22" rx="25" ry="18" fill="#aaa" stroke="#888" strokeWidth="1" />
      <circle cx="18" cy="14" r="6" fill="#999" stroke="#777" strokeWidth="0.5" />
      <rect x="0" y="18" width="8" height="8" fill="#888" rx="1" />
      <rect x="47" y="18" width="8" height="8" fill="#888" rx="1" />
      <circle cx="27" cy="22" r="4" fill="#777" />
      <rect x="12" y="5" width="4" height="6" fill="#999" rx="1" />
    </svg>
  );
}

function AlienXeno({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg className={className} style={style} width="35" height="55" viewBox="0 0 35 55">
      <ellipse cx="17" cy="12" rx="8" ry="12" fill="#222" />
      <ellipse cx="17" cy="28" rx="6" ry="10" fill="#1a1a1a" />
      <rect x="14" y="38" width="6" height="12" fill="#1a1a1a" rx="2" />
      <path d="M10 35 Q5 30 3 25" stroke="#222" strokeWidth="2" fill="none" />
      <path d="M24 35 Q29 30 31 25" stroke="#222" strokeWidth="2" fill="none" />
      <rect x="10" y="50" width="14" height="4" fill="#222" rx="2" />
    </svg>
  );
}

function ETSilhouette({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg className={className} style={style} width="40" height="50" viewBox="0 0 40 50">
      <ellipse cx="20" cy="10" rx="10" ry="8" fill="#654" />
      <circle cx="15" cy="8" r="3" fill="#89f" />
      <circle cx="25" cy="8" r="3" fill="#89f" />
      <ellipse cx="20" cy="30" rx="8" ry="14" fill="#543" />
      <path d="M28 22 Q38 18 40 12" stroke="#543" strokeWidth="3" fill="none" strokeLinecap="round" />
      <circle cx="40" cy="10" r="3" fill="#f84" filter="url(#etGlow)" />
      <defs>
        <filter id="etGlow">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
    </svg>
  );
}

function VaderSaber({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg className={className} style={style} width="40" height="80" viewBox="0 0 40 80">
      <rect x="17" y="0" width="6" height="45" fill="#f33" rx="2" filter="url(#glowRed)" />
      <rect x="15" y="45" width="10" height="20" fill="#444" rx="1" />
      <rect x="14" y="55" width="12" height="3" fill="#333" />
      <rect x="14" y="60" width="12" height="3" fill="#333" />
      <defs>
        <filter id="glowRed">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
    </svg>
  );
}

export default function PixelDecoration({ type, className, style }: PixelDecorationProps) {
  switch (type) {
    case "lightsaber": return <Lightsaber className={className} style={style} />;
    case "delorean": return <DeLorean className={className} style={style} />;
    case "fedora": return <Fedora className={className} style={style} />;
    case "ghost": return <Ghost className={className} style={style} />;
    case "alien": return <AlienXeno className={className} style={style} />;
    case "et": return <ETSilhouette className={className} style={style} />;
    case "sunglasses": return <Sunglasses className={className} style={style} />;
    case "xwing": return <XWing className={className} style={style} />;
    case "tiefighter": return <TieFighter className={className} style={style} />;
    case "yoda": return <YodaSilhouette className={className} style={style} />;
    case "falcon": return <FalconShip className={className} style={style} />;
    case "vader-saber": return <VaderSaber className={className} style={style} />;
    default: return null;
  }
}

export function PixelCharacter({ player, dead, starwars }: { player: 1 | 2; dead?: boolean; starwars?: boolean }) {
  if (dead) {
    return (
      <svg width="32" height="48" viewBox="0 0 32 48">
        <circle cx="16" cy="10" r="8" fill="none" stroke="#ccc" strokeWidth="1.5" />
        <line x1="11" y1="7" x2="14" y2="10" stroke="#ccc" strokeWidth="1.5" />
        <line x1="14" y1="7" x2="11" y2="10" stroke="#ccc" strokeWidth="1.5" />
        <line x1="18" y1="7" x2="21" y2="10" stroke="#ccc" strokeWidth="1.5" />
        <line x1="21" y1="7" x2="18" y2="10" stroke="#ccc" strokeWidth="1.5" />
        <line x1="16" y1="18" x2="16" y2="35" stroke="#ccc" strokeWidth="1.5" />
        <line x1="16" y1="22" x2="8" y2="28" stroke="#ccc" strokeWidth="1.5" />
        <line x1="16" y1="22" x2="24" y2="28" stroke="#ccc" strokeWidth="1.5" />
        <line x1="16" y1="35" x2="10" y2="46" stroke="#ccc" strokeWidth="1.5" />
        <line x1="16" y1="35" x2="22" y2="46" stroke="#ccc" strokeWidth="1.5" />
        <line x1="8" y1="34" x2="24" y2="34" stroke="#ccc" strokeWidth="1" />
        <line x1="10" y1="38" x2="22" y2="38" stroke="#ccc" strokeWidth="1" />
      </svg>
    );
  }

  const color1 = player === 1 ? "#4af" : "#f84";
  const color2 = player === 1 ? "#38d" : "#d63";

  if (starwars) {
    return (
      <svg width="32" height="48" viewBox="0 0 32 48">
        <circle cx="16" cy="8" r="6" fill="#f5d5a0" />
        <circle cx="13" cy="7" r="1.2" fill="#333" />
        <circle cx="19" cy="7" r="1.2" fill="#333" />
        <rect x="10" y="14" width="12" height="18" fill={color2} rx="2" />
        <rect x="8" y="14" width="16" height="4" fill={color1} rx="1" />
        <rect x="12" y="32" width="3" height="14" fill="#654" rx="1" />
        <rect x="17" y="32" width="3" height="14" fill="#654" rx="1" />
        <rect x="10" y="44" width="5" height="3" fill="#444" rx="1" />
        <rect x="17" y="44" width="5" height="3" fill="#444" rx="1" />
      </svg>
    );
  }

  return (
    <svg width="32" height="48" viewBox="0 0 32 48">
      <circle cx="16" cy="8" r="6" fill="#f5d5a0" />
      <circle cx="13" cy="7" r="1.2" fill="#333" />
      <circle cx="19" cy="7" r="1.2" fill="#333" />
      <rect x="10" y="14" width="12" height="16" fill={color1} rx="2" />
      <rect x="12" y="30" width="3" height="14" fill={color2} rx="1" />
      <rect x="17" y="30" width="3" height="14" fill={color2} rx="1" />
      <rect x="10" y="42" width="5" height="4" fill="#444" rx="1" />
      <rect x="17" y="42" width="5" height="4" fill="#444" rx="1" />
    </svg>
  );
}
