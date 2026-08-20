// Original SVG illustrations standing in for product photography.
// Swap for real product photos when available — same prop interface.

function SlimBoard({ glow }) {
  return (
    <svg viewBox="0 0 400 300" className="w-full h-full">
      <defs>
        <linearGradient id="slimGlow" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFB020" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#4FE0D6" stopOpacity="0.9" />
        </linearGradient>
        <filter id="slimBlur" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
      </defs>
      <rect x="60" y="70" width="280" height="160" rx="10" fill="#0F1216" stroke="#2A2F38" strokeWidth="2" />
      {glow && (
        <rect x="60" y="70" width="280" height="160" rx="10" fill="none" stroke="url(#slimGlow)" strokeWidth="4" filter="url(#slimBlur)" opacity="0.7" />
      )}
      <rect x="70" y="80" width="260" height="140" rx="6" fill="#181C22" />
      <rect x="95" y="120" width="140" height="14" rx="3" fill="#EEEFF1" opacity="0.85" />
      <rect x="95" y="146" width="90" height="8" rx="2" fill="#9BA2AD" opacity="0.6" />
      <circle cx="270" cy="150" r="26" fill="none" stroke="#FFB020" strokeWidth="3" opacity="0.8" />
      <path d="M258 150 L268 160 L284 138" fill="none" stroke="#FFB020" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.8" />
    </svg>
  );
}

function Lollipop({ glow }) {
  return (
    <svg viewBox="0 0 400 300" className="w-full h-full">
      <defs>
        <radialGradient id="lolGlow" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#FFB020" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#FFB020" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x="185" y="150" width="14" height="120" fill="#2A2F38" />
      <rect x="150" y="260" width="100" height="14" rx="4" fill="#1C2027" />
      {glow && <circle cx="200" cy="110" r="95" fill="url(#lolGlow)" />}
      <circle cx="200" cy="110" r="80" fill="#0F1216" stroke="#2A2F38" strokeWidth="2" />
      <circle cx="200" cy="110" r="68" fill="#181C22" />
      <rect x="165" y="100" width="70" height="10" rx="3" fill="#EEEFF1" opacity="0.85" />
      <rect x="178" y="120" width="44" height="7" rx="2" fill="#4FE0D6" opacity="0.7" />
    </svg>
  );
}

function PhotoFrame({ glow }) {
  return (
    <svg viewBox="0 0 400 300" className="w-full h-full">
      <defs>
        <linearGradient id="frameGlow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4FE0D6" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#FFB020" stopOpacity="0.6" />
        </linearGradient>
        <filter id="frameBlur" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
      </defs>
      <rect x="90" y="50" width="220" height="200" rx="8" fill="#0F1216" stroke="#2A2F38" strokeWidth="2" />
      {glow && (
        <rect x="90" y="50" width="220" height="200" rx="8" fill="none" stroke="url(#frameGlow)" strokeWidth="5" filter="url(#frameBlur)" opacity="0.75" />
      )}
      <rect x="108" y="68" width="184" height="164" rx="4" fill="#181C22" />
      <path d="M120 190 L165 140 L200 175 L230 145 L280 200 Z" fill="#26303A" />
      <circle cx="160" cy="105" r="14" fill="#FFB020" opacity="0.85" />
    </svg>
  );
}

function CustomShape({ glow }) {
  return (
    <svg viewBox="0 0 400 300" className="w-full h-full">
      <defs>
        <linearGradient id="customGlow" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FF4D5E" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#FFB020" stopOpacity="0.8" />
        </linearGradient>
        <filter id="customBlur" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
      </defs>
      <path
        d="M200 55 L235 130 L315 130 L250 175 L275 250 L200 205 L125 250 L150 175 L85 130 L165 130 Z"
        fill="#0F1216"
        stroke="#2A2F38"
        strokeWidth="2"
      />
      {glow && (
        <path
          d="M200 55 L235 130 L315 130 L250 175 L275 250 L200 205 L125 250 L150 175 L85 130 L165 130 Z"
          fill="none"
          stroke="url(#customGlow)"
          strokeWidth="4"
          filter="url(#customBlur)"
          opacity="0.75"
        />
      )}
    </svg>
  );
}

const VISUALS = {
  slim: SlimBoard,
  lollipop: Lollipop,
  frame: PhotoFrame,
  custom: CustomShape,
};

export default function ProductVisual({ visual = "slim", glow = true, className = "", image = null, alt = "" }) {
  if (image) {
    return (
      <div className={`${className} overflow-hidden rounded-xl`}>
        <img src={image} alt={alt} className="w-full h-full object-cover" loading="lazy" />
      </div>
    );
  }
  const Comp = VISUALS[visual] || SlimBoard;
  return (
    <div className={className}>
      <Comp glow={glow} />
    </div>
  );
}
