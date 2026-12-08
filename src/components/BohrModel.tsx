interface BohrModelProps {
  symbol: string;
  atomicNumber: number;
  shells: number[];
  animated?: boolean;
}

export function BohrModel({
  symbol,
  atomicNumber,
  shells,
  animated = false
}: BohrModelProps) {
  const size = 216;
  const center = size / 2;
  const maxRadius = 92;
  const minRadius = 28;
  const shellCount = shells.length;

  return (
    <div className="bohr-wrapper">
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        role="img"
        aria-label={`Mô hình lớp vỏ electron của ${symbol}`}
      >
        {/* Nucleus */}
        <circle
          cx={center}
          cy={center}
          r={16}
          fill="var(--colors-canvas-soft)"
          stroke="var(--colors-primary)"
          strokeOpacity="0.6"
          strokeWidth={1.25}
        />
        <text
          x={center}
          y={center + 4}
          textAnchor="middle"
          fill="var(--colors-ink-strong)"
          fontSize="12"
          fontWeight="600"
          fontFamily="var(--font-mono)"
        >
          {symbol}
        </text>

        {/* Electron shells */}
        {shells.map((electronCount, shellIdx) => {
          const r =
            shellCount === 1
              ? 54
              : minRadius + ((maxRadius - minRadius) * (shellIdx + 1)) / shellCount;
          const isValence = shellIdx === shellCount - 1;
          const duration = 18 + shellIdx * 9;

          return (
            <g
              key={shellIdx}
              className={animated ? 'bohr-orbit-spin' : undefined}
              style={
                animated
                  ? {
                      transformOrigin: `${center}px ${center}px`,
                      animationDuration: `${duration}s`,
                      animationDirection: shellIdx % 2 === 1 ? 'reverse' : 'normal'
                    }
                  : undefined
              }
            >
              <circle
                cx={center}
                cy={center}
                r={r}
                fill="none"
                stroke={
                  isValence
                    ? 'rgba(0, 217, 146, 0.28)'
                    : 'rgba(255, 255, 255, 0.08)'
                }
                strokeWidth={1}
              />
              {Array.from({ length: electronCount }).map((_, eIdx) => {
                const angle = (2 * Math.PI * eIdx) / electronCount - Math.PI / 2;
                const ex = center + r * Math.cos(angle);
                const ey = center + r * Math.sin(angle);
                return (
                  <circle
                    key={eIdx}
                    cx={ex}
                    cy={ey}
                    r={isValence ? 3.4 : 2.3}
                    fill={
                      isValence
                        ? 'var(--colors-primary)'
                        : 'rgba(228, 228, 231, 0.65)'
                    }
                  />
                );
              })}
            </g>
          );
        })}
      </svg>

      <div className="bohr-meta">
        <span className="caption">Lớp vỏ (Z = {atomicNumber}):</span>
        <span className="caption mono" style={{ color: 'var(--colors-ink)' }}>
          [{shells.join(', ')}]
        </span>
      </div>
    </div>
  );
}
