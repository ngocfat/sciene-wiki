import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

type DiagramMode = 'polarity' | 'ice-vs-liquid';

export function HydrogenBondDiagram() {
  const { t } = useLanguage();
  const [mode, setMode] = useState<DiagramMode>('polarity');

  return (
    <div className="article-diagram surface-card">
      <div className="diagram-head">
        <div>
          <span className="caption mono" style={{ color: 'var(--colors-primary-soft)' }}>
            {t('SƠ ĐỒ TƯƠNG TÁC', 'INTERACTIVE DIAGRAM')}
          </span>
          <h3 className="display-sm" style={{ marginTop: '4px' }}>
            {mode === 'polarity'
              ? t(
                  'Cơ chế hút tĩnh điện giữa hai phân tử nước (H₂O)',
                  'Electrostatic attraction between two water molecules (H₂O)'
                )
              : t(
                  'So sánh Nước lỏng (chen sát) vs Nước đá (mạng lục giác rỗng)',
                  'Liquid Water (dense) vs Ice (open hexagonal lattice)'
                )}
          </h3>
        </div>

        <div className="segmented-tabs">
          <button
            type="button"
            className={`seg-btn ${mode === 'polarity' ? 'active' : ''}`}
            onClick={() => setMode('polarity')}
          >
            {t('Phân cực δ⁺ / δ⁻', 'Polarity δ⁺ / δ⁻')}
          </button>
          <button
            type="button"
            className={`seg-btn ${mode === 'ice-vs-liquid' ? 'active' : ''}`}
            onClick={() => setMode('ice-vs-liquid')}
          >
            {t('Nước lỏng vs Nước đá', 'Liquid vs Ice')}
          </button>
        </div>
      </div>

      {mode === 'polarity' ? (
        <div className="diagram-canvas">
          <svg
            viewBox="0 0 640 220"
            width="100%"
            role="img"
            aria-label="Sơ đồ liên kết Hydro giữa hai phân tử nước"
          >
            {/* Left H2O */}
            <line x1="150" y1="110" x2="100" y2="155" stroke="rgba(255,255,255,0.35)" strokeWidth="3" />
            <line x1="150" y1="110" x2="215" y2="110" stroke="rgba(255,255,255,0.35)" strokeWidth="3" />
            <circle cx="150" cy="110" r="24" fill="#1b1b1b" stroke="#60a5fa" strokeWidth="1.5" />
            <text x="150" y="114" textAnchor="middle" fill="#f4f4f5" fontSize="14" fontWeight="600" fontFamily="var(--font-mono)">O</text>
            <text x="150" y="76" textAnchor="middle" fill="#60a5fa" fontSize="12" fontFamily="var(--font-mono)">δ⁻ (Hút e⁻ mạnh)</text>

            <circle cx="100" cy="155" r="15" fill="#1b1b1b" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />
            <text x="100" y="159" textAnchor="middle" fill="#e4e4e7" fontSize="12" fontFamily="var(--font-mono)">H</text>
            <text x="74" y="160" textAnchor="middle" fill="#a1a1aa" fontSize="11" fontFamily="var(--font-mono)">δ⁺</text>

            <circle cx="215" cy="110" r="15" fill="#1b1b1b" stroke="var(--colors-primary)" strokeWidth="1.5" />
            <text x="215" y="114" textAnchor="middle" fill="#f4f4f5" fontSize="12" fontFamily="var(--font-mono)">H</text>
            <text x="215" y="86" textAnchor="middle" fill="var(--colors-primary)" fontSize="12" fontFamily="var(--font-mono)">δ⁺</text>

            {/* Hydrogen Bond (dashed emerald) */}
            <line
              x1="234"
              y1="110"
              x2="388"
              y2="110"
              stroke="var(--colors-primary)"
              strokeWidth="2.5"
              strokeDasharray="6 6"
            />
            <text x="311" y="96" textAnchor="middle" fill="var(--colors-primary)" fontSize="12" fontWeight="600" fontFamily="var(--font-sans)">
              Liên kết Hydro
            </text>
            <text x="311" y="130" textAnchor="middle" fill="#71717a" fontSize="11" fontFamily="var(--font-mono)">
              ~20 kJ/mol (hút tĩnh điện)
            </text>

            {/* Right H2O */}
            <line x1="416" y1="110" x2="475" y2="75" stroke="rgba(255,255,255,0.35)" strokeWidth="3" />
            <line x1="416" y1="110" x2="475" y2="145" stroke="rgba(255,255,255,0.35)" strokeWidth="3" />
            <circle cx="416" cy="110" r="24" fill="#1b1b1b" stroke="#60a5fa" strokeWidth="1.5" />
            <text x="416" y="114" textAnchor="middle" fill="#f4f4f5" fontSize="14" fontWeight="600" fontFamily="var(--font-mono)">O</text>
            <text x="416" y="76" textAnchor="middle" fill="#60a5fa" fontSize="12" fontFamily="var(--font-mono)">δ⁻ (Cặp e⁻ tự do)</text>

            <circle cx="475" cy="75" r="15" fill="#1b1b1b" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />
            <text x="475" y="79" textAnchor="middle" fill="#e4e4e7" fontSize="12" fontFamily="var(--font-mono)">H</text>

            <circle cx="475" cy="145" r="15" fill="#1b1b1b" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />
            <text x="475" y="149" textAnchor="middle" fill="#e4e4e7" fontSize="12" fontFamily="var(--font-mono)">H</text>
          </svg>
        </div>
      ) : (
        <div className="diagram-canvas">
          <svg
            viewBox="0 0 640 220"
            width="100%"
            role="img"
            aria-label="So sánh mật độ phân tử của nước lỏng và nước đá"
          >
            {/* Left: Liquid Water (dense, irregular) */}
            <text x="155" y="26" textAnchor="middle" fill="#e4e4e7" fontSize="13" fontWeight="600" fontFamily="var(--font-sans)">
              Nước lỏng (4°C · 1.00 g/cm³)
            </text>
            <text x="155" y="44" textAnchor="middle" fill="#71717a" fontSize="11" fontFamily="var(--font-mono)">
              Phân tử chen gần nhau, liên kết đứt-nối liên tục
            </text>
            {[
              [110, 95], [155, 85], [198, 100],
              [125, 132], [170, 128], [210, 145],
              [105, 168], [150, 168], [190, 175]
            ].map(([cx, cy], i) => (
              <circle key={i} cx={cx} cy={cy} r="10" fill="#1b1b1b" stroke="#60a5fa" strokeWidth="1.5" />
            ))}
            <line x1="110" y1="95" x2="155" y2="85" stroke="var(--colors-primary)" strokeDasharray="3 3" />
            <line x1="155" y1="85" x2="170" y2="128" stroke="var(--colors-primary)" strokeDasharray="3 3" />
            <line x1="125" y1="132" x2="170" y2="128" stroke="var(--colors-primary)" strokeDasharray="3 3" />
            <line x1="150" y1="168" x2="170" y2="128" stroke="var(--colors-primary)" strokeDasharray="3 3" />

            {/* Divider */}
            <line x1="320" y1="20" x2="320" y2="200" stroke="rgba(255,255,255,0.08)" strokeDasharray="4 4" />

            {/* Right: Ice Hexagonal Lattice (open hollow ring) */}
            <text x="480" y="26" textAnchor="middle" fill="var(--colors-primary)" fontSize="13" fontWeight="600" fontFamily="var(--font-sans)">
              Nước đá (0°C · 0.917 g/cm³)
            </text>
            <text x="480" y="44" textAnchor="middle" fill="#71717a" fontSize="11" fontFamily="var(--font-mono)">
              Mạng lục giác rỗng giữa → Thể tích tăng ~9% → Nổi!
            </text>
            {/* Hexagon vertices */}
            <polygon
              points="480,72 532,102 532,158 480,188 428,158 428,102"
              fill="rgba(0,217,146,0.04)"
              stroke="var(--colors-primary)"
              strokeWidth="1.8"
              strokeDasharray="5 5"
            />
            {[
              [480, 72], [532, 102], [532, 158],
              [480, 188], [428, 158], [428, 102]
            ].map(([cx, cy], i) => (
              <circle key={i} cx={cx} cy={cy} r="10" fill="#1b1b1b" stroke="var(--colors-primary)" strokeWidth="1.5" />
            ))}
            <text x="480" y="134" textAnchor="middle" fill="#a1a1aa" fontSize="11" fontFamily="var(--font-mono)">
              Khoảng rỗng
            </text>
          </svg>
        </div>
      )}
    </div>
  );
}
