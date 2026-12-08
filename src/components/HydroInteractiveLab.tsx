import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

interface BalmerLine {
  id: string;
  name: string;
  jump: string;
  wavelengthNm: number;
  energyEv: string;
  colorHex: string;
  colorNameVi: string;
  colorNameEn: string;
  noteVi: string;
  noteEn: string;
}

const BALMER_LINES: BalmerLine[] = [
  {
    id: 'ha',
    name: 'H-alpha (Hα)',
    jump: 'n = 3 → n = 2',
    wavelengthNm: 656.3,
    energyEv: '1.89 eV',
    colorHex: '#ef4444',
    colorNameVi: 'Đỏ rực',
    colorNameEn: 'Crimson Red',
    noteVi: 'Vạch sáng nhất của Hydro — tạo nên sắc đỏ đặc trưng của các tinh vân phát xạ như Tinh vân Orion và sắc cầu Mặt Trời.',
    noteEn: 'Hydrogen’s brightest visible line — producing the signature crimson glow of emission nebulae like Orion and the solar chromosphere.'
  },
  {
    id: 'hb',
    name: 'H-beta (Hβ)',
    jump: 'n = 4 → n = 2',
    wavelengthNm: 486.1,
    energyEv: '2.55 eV',
    colorHex: '#38bdf8',
    colorNameVi: 'Xanh lam ngọc',
    colorNameEn: 'Cyan-Blue',
    noteVi: 'Đánh dấu bước nhảy năng lượng cao hơn, thường dùng cùng Hα để đo mật độ bụi liên sao giữa Trái Đất và thiên hà xa.',
    noteEn: 'Marks a higher-energy transition, often paired with Hα to measure interstellar dust density between Earth and distant galaxies.'
  },
  {
    id: 'hg',
    name: 'H-gamma (Hγ)',
    jump: 'n = 5 → n = 2',
    wavelengthNm: 434.0,
    energyEv: '2.86 eV',
    colorHex: '#6366f1',
    colorNameVi: 'Xanh chàm',
    colorNameEn: 'Indigo',
    noteVi: 'Vạch quang phổ quan trọng giúp phân loại nhiệt độ bề mặt của các ngôi sao loại A như sao Thiên Lang (Sirius).',
    noteEn: 'A key spectral line used to classify the surface temperatures of A-type stars like Sirius.'
  },
  {
    id: 'hd',
    name: 'H-delta (Hδ)',
    jump: 'n = 6 → n = 2',
    wavelengthNm: 410.2,
    energyEv: '3.02 eV',
    colorHex: '#a855f7',
    colorNameVi: 'Tím sẫm',
    colorNameEn: 'Deep Violet',
    noteVi: 'Nằm sát ranh giới vùng cực tím; các bước nhảy từ mức cao hơn nữa sẽ rơi hoàn toàn vào vùng tử ngoại không nhìn thấy.',
    noteEn: 'Sits near the ultraviolet boundary; transitions from even higher shells fall completely into invisible UV wavelengths.'
  }
];

interface IsotopeInfo {
  id: string;
  symbol: string;
  name: string;
  protons: number;
  neutrons: number;
  massRatio: string;
  abundance: string;
  stabilityVi: string;
  stabilityEn: string;
  behaviorVi: string;
  behaviorEn: string;
}

const ISOTOPES: IsotopeInfo[] = [
  {
    id: 'h1',
    symbol: '¹H',
    name: 'Proti (Protium)',
    protons: 1,
    neutrons: 0,
    massRatio: '1.00×',
    abundance: '99.985%',
    stabilityVi: 'Bền vững tuyệt đối',
    stabilityEn: 'Completely stable',
    behaviorVi: 'Nguyên tử duy nhất trong tự nhiên không cần neutron. Tạo nên nước thường H₂O (nước đá nổi trên nước lỏng).',
    behaviorEn: 'The only stable atom in nature with zero neutrons. Forms regular water H₂O (where ice floats on liquid water).'
  },
  {
    id: 'h2',
    symbol: '²H (D)',
    name: 'Đơteri (Deuterium)',
    protons: 1,
    neutrons: 1,
    massRatio: '2.00×',
    abundance: '0.015%',
    stabilityVi: 'Bền vững',
    stabilityEn: 'Stable',
    behaviorVi: 'Tạo thành "nước nặng" D₂O. Viên đá D₂O nặng hơn nước thường 11% nên CHÌM xuống đáy cốc nước!',
    behaviorEn: 'Forms "heavy water" D₂O. A cube of frozen D₂O is 11% denser than regular water, so it SINKS to the bottom!'
  },
  {
    id: 'h3',
    symbol: '³H (T)',
    name: 'Triti (Tritium)',
    protons: 1,
    neutrons: 2,
    massRatio: '2.99×',
    abundance: 'Vết (nhân tạo)',
    stabilityVi: 'Phóng xạ β⁻ (t½ = 12,32 năm)',
    stabilityEn: 'Radioactive β⁻ (t½ = 12.32 yr)',
    behaviorVi: 'Phát electron năng lượng thấp kích thích ống lân quang tự sáng trong bóng tối; là nhiên liệu cốt lõi cho lò nhiệt hạch D–T.',
    behaviorEn: 'Emits low-energy electrons that power self-illuminating watch tubes and serves as primary fuel for D–T fusion reactors.'
  }
];

export function HydroInteractiveLab() {
  const { lang, t } = useLanguage();
  const [activeLineId, setActiveLineId] = useState<string>('ha');
  const [activeIsoId, setActiveIsoId] = useState<string>('h2');

  const activeLine = BALMER_LINES.find((l) => l.id === activeLineId) ?? BALMER_LINES[0];
  const activeIso = ISOTOPES.find((i) => i.id === activeIsoId) ?? ISOTOPES[0];

  const getPositionPct = (nm: number) => {
    const min = 380;
    const max = 720;
    return Math.min(98, Math.max(2, ((nm - min) / (max - min)) * 100));
  };

  return (
    <div className="lab-stack">
      {/* Lab 1: Balmer Emission Spectrometer */}
      <div className="surface-card lab-card">
        <div className="lab-header">
          <div>
            <p className="eyebrow-mono">
              {t('THÍ NGHIỆM QUANG HỌC · DÃY BALMER', 'OPTICAL LAB · BALMER SERIES')}
            </p>
            <h3 className="display-md" style={{ marginTop: '6px' }}>
              {t('Dấu vân tay ánh sáng của Hydro', 'The Light Fingerprint of Hydrogen')}
            </h3>
            <p className="body-sm" style={{ marginTop: '6px', maxWidth: '680px' }}>
              {t(
                'Khi electron nhảy từ mức năng lượng cao xuống mức n = 2, nguyên tử Hydro phát ra đúng 4 vạch ánh sáng nhìn thấy. Hãy nhấn vào từng bước nhảy để xem photon phát ra trên quang phổ kế:',
                'When an electron drops from a higher energy level to n = 2, Hydrogen emits 4 visible spectral lines. Click any transition to inspect its photon:'
              )}
            </p>
          </div>
        </div>

        {/* Spectrometer Bar */}
        <div className="spectrometer-box">
          <div className="spectrometer-bar" role="img" aria-label="Quang phổ phát xạ Hydro">
            {BALMER_LINES.map((line) => {
              const isSelected = line.id === activeLine.id;
              return (
                <button
                  key={line.id}
                  type="button"
                  className={`spec-line-btn ${isSelected ? 'active' : ''}`}
                  style={{
                    left: `${getPositionPct(line.wavelengthNm)}%`,
                    backgroundColor: line.colorHex,
                    boxShadow: isSelected ? `0 0 18px ${line.colorHex}` : `0 0 6px ${line.colorHex}`
                  }}
                  onClick={() => setActiveLineId(line.id)}
                  title={`${line.name}: ${line.wavelengthNm} nm`}
                />
              );
            })}
          </div>
          <div className="spectrometer-scale mono caption">
            <span>{t('380 nm (Tím)', '380 nm (Violet)')}</span>
            <span>450 nm</span>
            <span>550 nm</span>
            <span>650 nm</span>
            <span>{t('720 nm (Đỏ)', '720 nm (Red)')}</span>
          </div>
        </div>

        {/* Jump Selector */}
        <div className="lab-selector-row">
          {BALMER_LINES.map((line) => (
            <button
              key={line.id}
              type="button"
              className={`stage-chip mono ${activeLine.id === line.id ? 'active' : ''}`}
              onClick={() => setActiveLineId(line.id)}
            >
              {line.name} · {line.jump}
            </button>
          ))}
        </div>

        {/* Active Line Readout */}
        <div className="lab-readout">
          <div className="lab-readout-metrics">
            <div>
              <span className="caption">{t('BƯỚC SÓNG (λ)', 'WAVELENGTH (λ)')}</span>
              <div className="lab-metric-val mono" style={{ color: activeLine.colorHex }}>
                {activeLine.wavelengthNm} nm
              </div>
            </div>
            <div>
              <span className="caption">{t('NĂNG LƯỢNG PHOTON (ΔE)', 'PHOTON ENERGY (ΔE)')}</span>
              <div className="lab-metric-val mono">{activeLine.energyEv}</div>
            </div>
            <div>
              <span className="caption">{t('BƯỚC NHẢY ELECTRON', 'TRANSITION')}</span>
              <div className="lab-metric-val mono">{activeLine.jump}</div>
            </div>
            <div>
              <span className="caption">{t('MÀU SẮC', 'COLOR')}</span>
              <div className="lab-metric-val">
                {lang === 'en' ? activeLine.colorNameEn : activeLine.colorNameVi}
              </div>
            </div>
          </div>
          <p className="body-sm" style={{ color: 'var(--colors-ink)', margin: 0 }}>
            {lang === 'en' ? activeLine.noteEn : activeLine.noteVi}
          </p>
        </div>
      </div>

      {/* Lab 2: Interactive Isotope Comparator */}
      <div className="surface-card lab-card">
        <div>
          <p className="eyebrow-mono">
            {t('SO SÁNH HẠT NHÂN · 3 ĐỒNG VỊ HYDRO', 'NUCLEAR COMPARISON · 3 ISOTOPES')}
          </p>
          <h3 className="display-md" style={{ marginTop: '6px' }}>
            {t('Cùng 1 proton, nhưng nặng gấp 2 và gấp 3 lần', 'Same 1 proton, but 2× and 3× heavier')}
          </h3>
        </div>

        <div className="lab-selector-row">
          {ISOTOPES.map((iso) => (
            <button
              key={iso.id}
              type="button"
              className={`stage-chip mono ${activeIso.id === iso.id ? 'active' : ''}`}
              onClick={() => setActiveIsoId(iso.id)}
            >
              {iso.symbol} · {iso.name}
            </button>
          ))}
        </div>

        <div className="iso-grid">
          <div className="iso-visual-box">
            <svg width="150" height="150" viewBox="0 0 150 150" role="img" aria-label={`Hạt nhân ${activeIso.name}`}>
              {/* Electron orbit */}
              <circle
                cx="75"
                cy="75"
                r="60"
                fill="none"
                stroke="rgba(255,255,255,0.1)"
                strokeDasharray="3 4"
              />
              <circle cx="75" cy="15" r="4" fill="var(--colors-primary)" />

              {/* Proton */}
              <circle
                cx={activeIso.neutrons === 0 ? 75 : activeIso.neutrons === 1 ? 65 : 75}
                cy={activeIso.neutrons === 2 ? 64 : 75}
                r="14"
                fill="rgba(0, 217, 146, 0.2)"
                stroke="var(--colors-primary)"
                strokeWidth="1.5"
              />
              <text
                x={activeIso.neutrons === 0 ? 75 : activeIso.neutrons === 1 ? 65 : 75}
                y={activeIso.neutrons === 2 ? 68 : 79}
                textAnchor="middle"
                fill="var(--colors-ink-strong)"
                fontSize="11"
                fontFamily="var(--font-mono)"
              >
                p⁺
              </text>

              {/* Neutron 1 */}
              {activeIso.neutrons >= 1 && (
                <g>
                  <circle
                    cx={activeIso.neutrons === 1 ? 87 : 63}
                    cy={activeIso.neutrons === 1 ? 75 : 85}
                    r="14"
                    fill="rgba(255, 255, 255, 0.08)"
                    stroke="rgba(255, 255, 255, 0.35)"
                    strokeWidth="1.5"
                  />
                  <text
                    x={activeIso.neutrons === 1 ? 87 : 63}
                    y={activeIso.neutrons === 1 ? 79 : 89}
                    textAnchor="middle"
                    fill="var(--colors-body)"
                    fontSize="11"
                    fontFamily="var(--font-mono)"
                  >
                    n⁰
                  </text>
                </g>
              )}

              {/* Neutron 2 */}
              {activeIso.neutrons >= 2 && (
                <g>
                  <circle
                    cx="87"
                    cy="85"
                    r="14"
                    fill="rgba(255, 255, 255, 0.08)"
                    stroke="rgba(255, 255, 255, 0.35)"
                    strokeWidth="1.5"
                  />
                  <text
                    x="87"
                    y="89"
                    textAnchor="middle"
                    fill="var(--colors-body)"
                    fontSize="11"
                    fontFamily="var(--font-mono)"
                  >
                    n⁰
                  </text>
                </g>
              )}
            </svg>
          </div>

          <div className="iso-details">
            <div className="clean-specs-list">
              <div className="clean-spec-row">
                <span className="caption">{t('Hạt nhân', 'Nucleus')}</span>
                <span className="body-sm mono">
                  {activeIso.protons} proton · {activeIso.neutrons} neutron
                </span>
              </div>
              <div className="clean-spec-row">
                <span className="caption">{t('Tỷ lệ khối lượng', 'Mass ratio')}</span>
                <span className="body-sm mono">{activeIso.massRatio}</span>
              </div>
              <div className="clean-spec-row">
                <span className="caption">{t('Độ phổ biến tự nhiên', 'Natural abundance')}</span>
                <span className="body-sm mono">{activeIso.abundance}</span>
              </div>
              <div className="clean-spec-row">
                <span className="caption">{t('Độ bền hạt nhân', 'Stability')}</span>
                <span className="body-sm">
                  {lang === 'en' ? activeIso.stabilityEn : activeIso.stabilityVi}
                </span>
              </div>
            </div>
            <p className="body-sm" style={{ marginTop: '14px', color: 'var(--colors-ink)' }}>
              {lang === 'en' ? activeIso.behaviorEn : activeIso.behaviorVi}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
