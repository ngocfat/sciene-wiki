import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

interface AllotropeInfo {
  id: string;
  nameVi: string;
  nameEn: string;
  hybrid: string;
  hardness: string;
  conductivity: string;
  structure: string;
  imageSrc: string;
  noteVi: string;
  noteEn: string;
}

const ALLOTROPES: AllotropeInfo[] = [
  {
    id: 'diamond',
    nameVi: 'Kim cương',
    nameEn: 'Diamond',
    hybrid: 'sp³ (tứ diện 3D)',
    hardness: '10 / 10 Mohs',
    conductivity: 'Cách điện (nhưng dẫn nhiệt cực tốt)',
    structure: 'Mạng tinh thể lập phương 4 liên kết cộng hóa trị đều nhau',
    imageSrc: '/images/carbon-real-diamond.jpg',
    noteVi: 'Mỗi nguyên tử C liên kết chặt với 4 nguyên tử C xung quanh tạo khối tứ diện siêu bền — biến nó thành khoáng vật tự nhiên cứng nhất.',
    noteEn: 'Each C atom forms 4 equal covalent bonds in a rigid 3D tetrahedron, making diamond the hardest natural mineral.'
  },
  {
    id: 'graphite',
    nameVi: 'Than chì',
    nameEn: 'Graphite',
    hybrid: 'sp² (lớp phẳng 2D)',
    hardness: '1–2 / 10 Mohs',
    conductivity: 'Dẫn điện tốt (dọc theo lớp)',
    structure: 'Các lớp lục giác xếp chồng, giữ nhau bằng lực Van der Waals yếu',
    imageSrc: '/images/carbon-real-graphite.jpg',
    noteVi: 'Mỗi nguyên tử C chỉ liên kết với 3 nguyên tử cùng mặt phẳng; electron thứ 4 di chuyển tự do nên dẫn điện, còn các lớp dễ trượt lên nhau để viết lên giấy.',
    noteEn: 'Each C atom bonds to 3 neighbors in flat sheets; the 4th electron moves freely (conducting electricity) while weak interlayer forces let sheets slide off onto paper.'
  },
  {
    id: 'graphene',
    nameVi: 'Graphene',
    nameEn: 'Graphene',
    hybrid: 'sp² (đơn lớp 1 nguyên tử)',
    hardness: 'Bền kéo gấp ~200× thép',
    conductivity: 'Siêu dẫn điện & dẫn nhiệt',
    structure: 'Đúng 1 lớp mạng tổ ong dày 0.34 nm',
    imageSrc: '/images/carbon-graphene-buckyball.jpg',
    noteVi: 'Vật liệu 2D đầu tiên được cô lập (2004). Trong suốt tới 97.7% ánh sáng nhưng không cho bất kỳ nguyên tử khí Heli nào lọt qua.',
    noteEn: 'The first isolated 2D material (2004). Absorbs only 2.3% of light yet is completely impermeable even to helium atoms.'
  },
  {
    id: 'fullerene',
    nameVi: 'Fullerene C₆₀',
    nameEn: 'Buckminsterfullerene',
    hybrid: 'sp² (lồng cầu 3D)',
    hardness: 'Đàn hồi cao',
    conductivity: 'Bán dẫn / Siêu dẫn khi pha tạp',
    structure: '60 nguyên tử C xếp thành 20 lục giác + 12 ngũ giác giống quả bóng đá',
    imageSrc: '/images/carbon-graphene-buckyball.jpg',
    noteVi: 'Cấu trúc cầu rỗng cực bền có thể chịu va đập ở tốc độ hàng chục nghìn km/h; được dùng để bọc thuốc nhắm trúng đích trong y sinh.',
    noteEn: 'A hollow soccer-ball cage of 60 carbon atoms capable of surviving extreme impacts and carrying targeted drug molecules.'
  }
];

const C14_HALF_LIFE = 5730;

export function CarbonInteractiveLab() {
  const { lang, t } = useLanguage();
  const [activeId, setActiveId] = useState<string>('diamond');
  const [yearsElapsed, setYearsElapsed] = useState<number>(5730);

  const activeAllotrope = ALLOTROPES.find((a) => a.id === activeId) ?? ALLOTROPES[0];
  const remainingPct = Math.pow(0.5, yearsElapsed / C14_HALF_LIFE) * 100;

  return (
    <div className="lab-stack">
      {/* Lab 1: Allotropes Explorer */}
      <div className="surface-card lab-card">
        <div>
          <p className="eyebrow-mono">
            {t('CẤU TRÚC THÙ HÌNH · CÙNG LÀ CACBON', 'ALLOTROPES · SAME ELEMENT, DIFFERENT WORLDS')}
          </p>
          <h3 className="display-md" style={{ marginTop: '6px' }}>
            {t(
              'Tại sao ruột bút chì và viên kim cương cùng làm từ 100% Cacbon?',
              'Why are pencil lead and diamond both 100% Carbon?'
            )}
          </h3>
          <p className="body-sm" style={{ marginTop: '6px', maxWidth: '680px' }}>
            {t(
              'Chỉ cần thay đổi cách sắp xếp hình học của các nguyên tử Cacbon, tính chất vật liệu biến đổi hoàn toàn từ mềm đen sang trong suốt cứng nhất tự nhiên.',
              'Simply rearranging how Carbon atoms bond transforms a soft black conductor into the hardest transparent crystal on Earth.'
            )}
          </p>
        </div>

        <div className="lab-selector-row">
          {ALLOTROPES.map((a) => (
            <button
              key={a.id}
              type="button"
              className={`stage-chip mono ${activeId === a.id ? 'active' : ''}`}
              onClick={() => setActiveId(a.id)}
            >
              {lang === 'en' ? a.nameEn : a.nameVi}
            </button>
          ))}
        </div>

        <div className="lab-readout">
          <div style={{ display: 'grid', gridTemplateColumns: '180px 1fr', gap: '20px', alignItems: 'center' }}>
            <div style={{ borderRadius: '6px', overflow: 'hidden', aspectRatio: '4 / 3', backgroundColor: '#0b0b0b' }}>
              <img
                src={activeAllotrope.imageSrc}
                alt={lang === 'en' ? activeAllotrope.nameEn : activeAllotrope.nameVi}
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
            </div>
            <div>
              <div className="lab-readout-metrics">
                <div>
                  <span className="caption">{t('LAI HÓA', 'HYBRIDIZATION')}</span>
                  <div className="lab-metric-val mono" style={{ color: 'var(--colors-primary)' }}>
                    {activeAllotrope.hybrid}
                  </div>
                </div>
                <div>
                  <span className="caption">{t('ĐỘ CỨNG / BỀN', 'HARDNESS / STRENGTH')}</span>
                  <div className="lab-metric-val">{activeAllotrope.hardness}</div>
                </div>
                <div>
                  <span className="caption">{t('DẪN ĐIỆN', 'CONDUCTIVITY')}</span>
                  <div className="lab-metric-val">{activeAllotrope.conductivity}</div>
                </div>
                <div>
                  <span className="caption">{t('HÌNH HỌC', 'GEOMETRY')}</span>
                  <div className="lab-metric-val" style={{ fontSize: '13px' }}>
                    {activeAllotrope.structure}
                  </div>
                </div>
              </div>
              <p className="body-sm" style={{ color: 'var(--colors-ink)', margin: '12px 0 0' }}>
                {lang === 'en' ? activeAllotrope.noteEn : activeAllotrope.noteVi}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Lab 2: C-14 Radiocarbon Dating Simulator */}
      <div className="surface-card lab-card">
        <div className="temp-sim-head">
          <div>
            <p className="eyebrow-mono">
              {t('ĐỒNG HỒ NGUYÊN TỬ · ĐỊNH TUỔI CARBON-14', 'RADIOCARBON DATING · C-14 DECAY')}
            </p>
            <h3 className="display-md" style={{ marginTop: '6px' }}>
              {t(
                `Sau ${yearsElapsed.toLocaleString('vi-VN')} năm mẫu vật ngừng trao đổi chất`,
                `${yearsElapsed.toLocaleString('en-US')} years after organism death`
              )}
            </h3>
          </div>
          <div className="temp-phase-readout">
            <span className="caption">{t('LƯỢNG ¹⁴C CÒN LẠI', 'REMAINING ¹⁴C')}</span>
            <span className="temp-phase-val mono">{remainingPct.toFixed(1)}%</span>
          </div>
        </div>

        <input
          type="range"
          min={0}
          max={45000}
          step={100}
          value={yearsElapsed}
          onChange={(e) => setYearsElapsed(Number(e.target.value))}
          className="temp-slider"
          aria-label="Years elapsed for Carbon-14 decay"
        />

        <div className="temp-presets">
          {[
            { label: t('Hiện tại (0 năm)', 'Present (0 yr)'), y: 0 },
            { label: t('Kim tự tháp (~4.500 năm)', 'Pyramids (~4,500 yr)'), y: 4500 },
            { label: t('1 Chu kỳ bán rã (5.730 năm)', '1 Half-life (5,730 yr)'), y: 5730 },
            { label: t('2 Chu kỳ (11.460 năm)', '2 Half-lives (11,460 yr)'), y: 11460 },
            { label: t('Hóa thạch kỷ Băng hà (25.000 năm)', 'Ice Age fossil (25,000 yr)'), y: 25000 }
          ].map((p) => (
            <button
              key={p.y}
              type="button"
              className={`stage-chip mono ${yearsElapsed === p.y ? 'active' : ''}`}
              onClick={() => setYearsElapsed(p.y)}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
