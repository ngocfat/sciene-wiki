import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

interface AnodizeBand {
  minV: number;
  maxV: number;
  colorHex: string;
  nameVi: string;
  nameEn: string;
}

const ANODIZE_BANDS: AnodizeBand[] = [
  { minV: 10, maxV: 18, colorHex: '#926239', nameVi: 'Nâu đồng (Bronze)', nameEn: 'Bronze' },
  { minV: 19, maxV: 27, colorHex: '#6d28d9', nameVi: 'Tím đậm (Violet)', nameEn: 'Deep Violet' },
  { minV: 28, maxV: 38, colorHex: '#2563eb', nameVi: 'Xanh Coban (Cobalt Blue)', nameEn: 'Cobalt Blue' },
  { minV: 39, maxV: 50, colorHex: '#38bdf8', nameVi: 'Xanh băng (Ice Blue)', nameEn: 'Ice Blue' },
  { minV: 51, maxV: 64, colorHex: '#eab308', nameVi: 'Vàng kim (Gold)', nameEn: 'Bright Gold' },
  { minV: 65, maxV: 78, colorHex: '#db2777', nameVi: 'Hồng cánh sen (Magenta)', nameEn: 'Magenta' },
  { minV: 79, maxV: 94, colorHex: '#7c3aed', nameVi: 'Tím hoa cà (Orchid)', nameEn: 'Orchid Purple' },
  { minV: 95, maxV: 110, colorHex: '#10b981', nameVi: 'Xanh ngọc lục (Teal Green)', nameEn: 'Teal Green' }
];

function getAnodizeBand(voltage: number): AnodizeBand {
  return (
    ANODIZE_BANDS.find((b) => voltage >= b.minV && voltage <= b.maxV) ??
    ANODIZE_BANDS[ANODIZE_BANDS.length - 1]
  );
}

export function NiobiumInteractiveLab() {
  const { lang, t } = useLanguage();
  const [voltage, setVoltage] = useState<number>(32);

  const band = getAnodizeBand(voltage);
  const oxideNm = Math.round(voltage * 2.1); // ~2.1 nm/V for Nb2O5

  return (
    <div className="lab-stack">
      <div className="surface-card lab-card">
        <div>
          <p className="eyebrow-mono">
            {t('GIAO THOA MÀNG MỎNG · ĐIỆN PHÂN ANODIZE', 'THIN-FILM INTERFERENCE · ANODIZING')}
          </p>
          <h3 className="display-md" style={{ marginTop: '6px' }}>
            {t(
              'Tạo mọi màu sắc cho Niobi chỉ bằng điện áp — không cần một giọt sơn',
              'Coloring Niobium with pure voltage — zero paint or dye'
            )}
          </h3>
          <p className="body-sm" style={{ marginTop: '6px', maxWidth: '680px' }}>
            {t(
              'Khi đặt Niobi vào bể điện phân, dòng điện tạo lớp màng oxit Nb₂O₅ trong suốt dày thêm ~2.1 nm mỗi Volt. Ánh sáng phản xạ từ mặt trên và mặt dưới màng oxit giao thoa với nhau tạo ra màu sắc rực rỡ:',
              'Anodizing Niobium grows a transparent Nb₂O₅ oxide layer at ~2.1 nm per Volt. Light reflecting off the top and bottom of this oxide interferes constructively to produce vivid structural colors:'
            )}
          </p>
        </div>

        <div className="lab-readout">
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '20px' }}>
            <div
              style={{
                width: '120px',
                height: '84px',
                borderRadius: '8px',
                background: `linear-gradient(135deg, ${band.colorHex}, #1a1a1a 160%)`,
                boxShadow: `0 0 24px ${band.colorHex}33`,
                border: '1px solid rgba(255,255,255,0.14)',
                flexShrink: 0,
                transition: 'background 0.2s ease, box-shadow 0.2s ease'
              }}
              aria-label={lang === 'en' ? band.nameEn : band.nameVi}
            />

            <div className="lab-readout-metrics" style={{ flex: 1 }}>
              <div>
                <span className="caption">{t('ĐIỆN ÁP', 'VOLTAGE')}</span>
                <div className="lab-metric-val mono">{voltage} V</div>
              </div>
              <div>
                <span className="caption">{t('ĐỘ DÀY MÀNG Nb₂O₅', 'OXIDE THICKNESS')}</span>
                <div className="lab-metric-val mono">{oxideNm} nm</div>
              </div>
              <div>
                <span className="caption">{t('MÀU QUAN SÁT', 'STRUCTURAL COLOR')}</span>
                <div className="lab-metric-val" style={{ color: band.colorHex }}>
                  {lang === 'en' ? band.nameEn : band.nameVi}
                </div>
              </div>
              <div>
                <span className="caption">{t('NGUYÊN LÝ', 'MECHANISM')}</span>
                <div className="lab-metric-val" style={{ fontSize: '13px' }}>
                  {t('Giao thoa ánh sáng', 'Optical interference')}
                </div>
              </div>
            </div>
          </div>
        </div>

        <input
          type="range"
          min={10}
          max={110}
          step={1}
          value={voltage}
          onChange={(e) => setVoltage(Number(e.target.value))}
          className="temp-slider"
          aria-label="Anodizing voltage"
        />

        <div className="temp-presets">
          {[14, 24, 32, 44, 58, 72, 86, 102].map((v) => {
            const b = getAnodizeBand(v);
            return (
              <button
                key={v}
                type="button"
                className={`stage-chip mono ${voltage === v ? 'active' : ''}`}
                onClick={() => setVoltage(v)}
              >
                {v}V · {lang === 'en' ? b.nameEn : b.nameVi.split(' (')[0]}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
