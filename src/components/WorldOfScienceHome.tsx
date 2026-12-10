import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ALL_ELEMENTS } from '../data/elements';
import { useLanguage } from '../context/LanguageContext';
import { BohrModel } from './BohrModel';
import { InteractiveText } from './InteractiveText';
import { ScienceBackdrop } from './ScienceBackdrop';
import type { ActiveTab } from './Navbar';
import type { ScienceDiscipline } from '../types/science';

interface WorldOfScienceHomeProps {
  onNavigate: (tab: ActiveTab) => void;
  onOpenDiscipline: (discipline: ScienceDiscipline) => void;
  onOpenElement: (atomicNumber: number) => void;
}

const FEATURED_NUMBERS = [1, 6, 8, 26, 79, 92];

export function WorldOfScienceHome({
  onNavigate,
  onOpenDiscipline,
  onOpenElement
}: WorldOfScienceHomeProps) {
  const { lang, t } = useLanguage();
  const [previewZ, setPreviewZ] = useState<number>(6);
  const previewEl =
    ALL_ELEMENTS.find((e) => e.number === previewZ) ?? ALL_ELEMENTS[5];

  return (
    <div className="home-view">
      {/* Interactive Hero: World of Science */}
      <section className="home-hero">
        <ScienceBackdrop />
        <div className="container home-hero-grid" style={{ position: 'relative', zIndex: 1 }}>
          <div className="home-hero-copy">
            <p className="eyebrow-mono">
              {t('THẾ GIỚI KHOA HỌC · SCIENEWIKI', 'WORLD OF SCIENCE · SCIENEWIKI')}
            </p>
            <h1 className="display-xl home-title">
              {lang === 'en' ? (
                <InteractiveText text="Explore the laws of nature from the atom to the cosmos." />
              ) : (
                'Khám phá quy luật tự nhiên từ nguyên tử đến vũ trụ.'
              )}
            </h1>
            <p className="body-lg home-desc">
              {lang === 'en' ? (
                <InteractiveText text="An interactive science encyclopedia covering Chemistry, Physics, and Astronomy. Explore the nature of matter, atomic structure, and the universe." />
              ) : (
                'Bách khoa khoa học tương tác về Hóa học, Vật lý và Thiên văn học. Tra cứu sâu bản chất vật chất, cấu trúc nguyên tử và lưu lại những trang kiến thức bạn tâm đắc.'
              )}
            </p>

            <div className="home-cta-row">
              <button
                type="button"
                className="btn-primary"
                onClick={() => onNavigate('periodic')}
              >
                <span>{t('Mở Bảng tuần hoàn', 'Open Periodic Table')}</span>
                <ArrowRight size={15} />
              </button>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => onNavigate('concepts')}
              >
                {t('Đọc Kiến thức cốt lõi', 'Read Core Concepts')}
              </button>
            </div>
          </div>

          {/* Interactive Live Atom Preview */}
          <div className="home-hero-stage surface-card">
            <div className="stage-top">
              <div>
                <span className="caption mono">
                  {t('MÔ PHỎNG LỚP VỎ ELECTRON', 'ELECTRON SHELL SIMULATION')}
                </span>
                <div className="stage-el-title">
                  <strong>
                    {lang === 'en' ? (
                      <InteractiveText text={previewEl.nameEn} />
                    ) : (
                      previewEl.nameVi
                    )}
                  </strong>
                  <span className="caption mono">
                    {previewEl.symbol} · Z={previewEl.number}
                  </span>
                </div>
              </div>
              <button
                type="button"
                className="btn-ghost accent"
                onClick={() => onOpenElement(previewEl.number)}
              >
                {t('Chi tiết →', 'Details →')}
              </button>
            </div>

            <div className="stage-visual">
              <BohrModel
                symbol={previewEl.symbol}
                atomicNumber={previewEl.number}
                shells={previewEl.shells}
                animated
              />
            </div>

            <p className="body-sm stage-fact">
              <InteractiveText text={previewEl.keyFact} />
            </p>

            <div className="stage-switcher">
              {FEATURED_NUMBERS.map((num) => {
                const el = ALL_ELEMENTS.find((e) => e.number === num)!;
                return (
                  <button
                    key={num}
                    type="button"
                    className={`stage-chip mono ${previewZ === num ? 'active' : ''}`}
                    onClick={() => setPreviewZ(num)}
                  >
                    {el.symbol}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <div className="container">
        <hr className="dashed-divider" />
      </div>

      {/* Section: Choose Your Discipline */}
      <section className="home-explore">
        <div className="container">
          <div className="home-section-header">
            <p className="eyebrow-mono">{t('LĨNH VỰC KHÁM PHÁ', 'DISCIPLINES')}</p>
            <h2 className="display-lg" style={{ marginTop: '8px' }}>
              {t('Bạn muốn tìm hiểu mục nào hôm nay?', 'What would you like to explore today?')}
            </h2>
          </div>

          <div className="explore-grid">
            <button
              type="button"
              className="explore-card surface-card discipline-chemistry"
              onClick={() => onNavigate('periodic')}
            >
              <div className="explore-meta mono">
                {t('01 · HÓA HỌC', '01 · CHEMISTRY')}
              </div>
              <h3 className="display-md">
                {t('Bảng tuần hoàn 118 nguyên tố', 'Periodic Table of 118 Elements')}
              </h3>
              <p className="body-sm">
                {t(
                  'Tra cứu đầy đủ 118 nguyên tố chuẩn IUPAC: mô hình lớp vỏ Bohr, cấu hình electron, thông số vật lý, hợp chất và ứng dụng thực tế.',
                  'Explore all 118 IUPAC elements with interactive Bohr models, electron configurations, physical properties, compounds, and real-world applications.'
                )}
              </p>
              <span className="explore-action">
                {t('Mở Bảng tuần hoàn →', 'Open Periodic Table →')}
              </span>
            </button>

            <button
              type="button"
              className="explore-card surface-card discipline-physics"
              onClick={() => onOpenDiscipline('physics')}
            >
              <div className="explore-meta mono">
                {t('02 · VẬT LÝ', '02 · PHYSICS')}
              </div>
              <h3 className="display-md">
                {t('Lượng tử & Vật lý Hạt nhân', 'Quantum & Nuclear Physics')}
              </h3>
              <p className="body-sm">
                {t(
                  'Khám phá mô hình Bohr, orbital nguyên tử, quang phổ vạch, độ hụt khối và năng lượng liên kết trong phản ứng phân hạch, nhiệt hạch.',
                  'Discover the Bohr model, atomic orbitals, emission spectroscopy, mass defect, and binding energy in nuclear fission and fusion.'
                )}
              </p>
              <span className="explore-action">
                {t('Đọc mục Vật lý →', 'Read Physics →')}
              </span>
            </button>

            <button
              type="button"
              className="explore-card surface-card discipline-astronomy"
              onClick={() => onOpenDiscipline('astronomy')}
            >
              <div className="explore-meta mono">
                {t('03 · THIÊN VĂN HỌC', '03 · ASTRONOMY')}
              </div>
              <h3 className="display-md">
                {t('Nguồn gốc vật chất & Vũ trụ', 'Cosmic Origins & Matter')}
              </h3>
              <p className="body-sm">
                {t(
                  'Tìm hiểu cách Big Bang, các ngôi sao khổng lồ và vụ nổ siêu tân tinh rèn nên toàn bộ Bảng tuần hoàn và cách đọc khí quyển ngoại hành tinh.',
                  'Learn how the Big Bang, massive stars, and supernova explosions forged the Periodic Table, and how we read exoplanet atmospheres.'
                )}
              </p>
              <span className="explore-action">
                {t('Đọc mục Thiên văn →', 'Read Astronomy →')}
              </span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
