export function SunMark({ size = 28 }: { size?: number }) {
  const id = `sun-${size}`;
  return (
    <span
      className="relative inline-flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      <span
        aria-hidden
        className="absolute inset-[-30%] rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(233,185,73,0.55), transparent 65%)",
          animation: "sun-pulse 4.5s ease-in-out infinite",
        }}
      />
      <svg viewBox="0 0 40 40" width={size} height={size} className="relative">
        <defs>
          <radialGradient id={id} cx="50%" cy="45%" r="55%">
            <stop offset="0%" stopColor="#FBD37D" />
            <stop offset="55%" stopColor="#E9B949" />
            <stop offset="100%" stopColor="#C2663B" />
          </radialGradient>
        </defs>
        <circle cx="20" cy="20" r="11" fill={`url(#${id})`} />
        <circle
          cx="20"
          cy="20"
          r="15"
          fill="none"
          stroke="#E9B949"
          strokeOpacity="0.55"
          strokeWidth="0.8"
        />
      </svg>
    </span>
  );
}
