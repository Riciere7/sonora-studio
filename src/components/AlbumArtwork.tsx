interface AlbumArtworkProps {
  title: string;
  palette: [string, string, string];
  seed: number;
  isPlaying?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function AlbumArtwork({
  title,
  palette,
  seed,
  isPlaying = false,
  size = 'md',
}: AlbumArtworkProps) {
  const [c1, c2, c3] = palette;
  const rot = (seed % 180) - 90;
  const cx1 = 30 + (seed % 40);
  const cy1 = 25 + ((seed * 7) % 50);

  const dims =
    size === 'sm' ? 'h-16 w-16 rounded-xl' : size === 'lg' ? 'h-48 w-48 rounded-2xl' : 'h-28 w-28 rounded-2xl';

  return (
    <div className={`relative shrink-0 select-none ${size === 'lg' ? 'pr-6' : ''}`}>
      {/* Peeking vinyl disc for large studio deck */}
      {size === 'lg' && (
        <div
          className={`absolute top-2 right-0 h-44 w-44 rounded-full border border-white/10 bg-[#0b0b10] shadow-2xl transition-transform duration-700 ${
            isPlaying ? 'translate-x-2 animate-spin-slow' : 'translate-x-0'
          }`}
          style={{
            backgroundImage:
              'repeating-radial-gradient(circle at center, #111218 0px, #111218 3px, #191a24 4px, #111218 6px)',
          }}
        >
          <div
            className="absolute top-1/2 left-1/2 h-14 w-14 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/20"
            style={{ background: `linear-gradient(135deg, ${c1}, ${c2})` }}
          >
            <div className="absolute top-1/2 left-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#060609]" />
          </div>
        </div>
      )}

      {/* Main Cover Sleeve */}
      <div
        className={`relative overflow-hidden border border-white/15 shadow-2xl ${dims}`}
        style={{ backgroundColor: c3 }}
      >
        <svg viewBox="0 0 120 120" className="h-full w-full">
          <defs>
            <linearGradient id={`grad-${seed}-${size}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={c1} stopOpacity="0.95" />
              <stop offset="100%" stopColor={c2} stopOpacity="0.85" />
            </linearGradient>
            <radialGradient id={`rad-${seed}-${size}`} cx={`${cx1}%`} cy={`${cy1}%`} r="65%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.45" />
              <stop offset="45%" stopColor={c2} stopOpacity="0.4" />
              <stop offset="100%" stopColor={c3} stopOpacity="0" />
            </radialGradient>
          </defs>

          <rect width="120" height="120" fill={c3} />
          <g transform={`rotate(${rot} 60 60)`}>
            <circle cx={cx1} cy={cy1} r="52" fill={`url(#grad-${seed}-${size})`} opacity="0.85" />
            <circle cx={115 - cx1} cy={110 - cy1} r="36" fill={c2} opacity="0.35" />
            <path
              d="M -10 75 Q 35 35, 65 72 T 135 55"
              fill="none"
              stroke="#FFFFFF"
              strokeOpacity="0.45"
              strokeWidth="2.2"
            />
            <path
              d="M -10 88 Q 40 48, 70 84 T 135 68"
              fill="none"
              stroke={c1}
              strokeOpacity="0.7"
              strokeWidth="1.5"
            />
          </g>
          <rect width="120" height="120" fill={`url(#rad-${seed}-${size})`} />
        </svg>

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-white/10" />
        {size !== 'sm' && (
          <div className="absolute inset-x-2.5 bottom-2 flex items-end justify-between gap-1">
            <span className="truncate font-display text-[11px] font-bold tracking-wide text-white/95 drop-shadow">
              {title}
            </span>
            <span className="font-mono-tech text-[9px] text-white/60">AI</span>
          </div>
        )}
      </div>
    </div>
  );
}
