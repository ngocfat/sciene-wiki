import { useState, useEffect, useMemo } from 'react';
import { ArrowLeft, ChevronLeft, ChevronRight, Copy, Check, Volume2 } from 'lucide-react';
import { ALL_ELEMENTS, ELEMENT_CATEGORY_META, kelvinToCelsius } from '../data/elements';
import { ELEMENT_DEEP_ARTICLES } from '../data/elementArticles';
import { ELEMENT_EXTRAS } from '../data/elementExtras';
import { speakEnglish } from '../data/scienceDictionary';
import { useLanguage } from '../context/LanguageContext';
import type { ChemicalElement, ElementCategory, ElementPhase, SavedRecord } from '../types/science';
import { BohrModel } from './BohrModel';
import { HydroInteractiveLab } from './HydroInteractiveLab';
import { CarbonInteractiveLab } from './CarbonInteractiveLab';
import { NiobiumInteractiveLab } from './NiobiumInteractiveLab';
import { TranslatedText } from './TranslatedText';

interface ElementPageProps {
  element: ChemicalElement;
  record: SavedRecord;
  onToggleBookmark: (num: number) => void;
  onSaveNote: (num: number, note: string) => void;
  onSelectElement: (num: number) => void;
  onOpenArticle: (articleId: string) => void;
  onBack: () => void;
}

type ElementTab = 'overview' | 'deep-dive' | 'lab' | 'facts' | 'research';

const SHELL_NAMES = ['K', 'L', 'M', 'N', 'O', 'P', 'Q'];

const CATEGORY_EN: Record<ElementCategory, string> = {
  'alkali-metal': 'Alkali metal',
  'alkaline-earth': 'Alkaline earth metal',
  'transition-metal': 'Transition metal',
  'post-transition': 'Post-transition metal',
  metalloid: 'Metalloid',
  nonmetal: 'Reactive nonmetal',
  halogen: 'Halogen',
  'noble-gas': 'Noble gas',
  lanthanide: 'Lanthanide',
  actinide: 'Actinide'
};

const PHASE_EN: Record<ElementPhase, string> = {
  Khí: 'Gas',
  Lỏng: 'Liquid',
  Rắn: 'Solid'
};

function getOrbitalBlock(el: ChemicalElement): string {
  if (el.category === 'lanthanide' || el.category === 'actinide') return 'f-block';
  if (el.group === 1 || el.group === 2 || el.number === 2) return 's-block';
  if (el.group !== null && el.group >= 3 && el.group <= 12) return 'd-block';
  return 'p-block';
}

function estimateNeutrons(el: ChemicalElement): number {
  const cleaned = el.atomicMass.replace(/[()]/g, '');
  const massNum = Math.round(parseFloat(cleaned));
  if (Number.isNaN(massNum)) return el.number;
  return Math.max(0, massNum - el.number);
}

function getPhaseAtTemp(el: ChemicalElement, tempK: number, lang: 'vi' | 'en'): string {
  if (el.meltK === null && el.boilK === null) {
    return lang === 'en' ? `${PHASE_EN[el.phase]} (predicted)` : `${el.phase} (dự đoán)`;
  }
  if (el.boilK !== null && tempK >= el.boilK) return lang === 'en' ? 'Gas' : 'Khí';
  if (el.meltK !== null && tempK >= el.meltK) return lang === 'en' ? 'Liquid' : 'Lỏng';
  return lang === 'en' ? 'Solid' : 'Rắn';
}

export function ElementPage({
  element,
  record,
  onToggleBookmark,
  onSaveNote,
  onSelectElement,
  onOpenArticle,
  onBack
}: ElementPageProps) {
  const { lang, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<ElementTab>('overview');
  const [noteDraft, setNoteDraft] = useState(record.note);
  const [copiedConfig, setCopiedConfig] = useState(false);
  const [noteSavedTick, setNoteSavedTick] = useState(false);
  const [simTempK, setSimTempK] = useState<number>(298);
  const [expandedFactId, setExpandedFactId] = useState<string | null>(null);

  const deepArticle = ELEMENT_DEEP_ARTICLES[element.number] ?? null;
  const extras = ELEMENT_EXTRAS[element.number] ?? null;

  useEffect(() => {
    setNoteDraft(record.note);
    setSimTempK(298);
    setActiveTab('overview');
    setExpandedFactId(extras?.facts[0]?.id ?? null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [element.number, record.note, extras]);

  const handleCopyConfig = async () => {
    try {
      await navigator.clipboard.writeText(element.electronConfig);
      setCopiedConfig(true);
      setTimeout(() => setCopiedConfig(false), 1800);
    } catch {
      // Ignore clipboard errors
    }
  };

  const handleNoteChange = (val: string) => {
    setNoteDraft(val);
    onSaveNote(element.number, val);
    setNoteSavedTick(true);
  };

  useEffect(() => {
    if (!noteSavedTick) return;
    const tmr = setTimeout(() => setNoteSavedTick(false), 1500);
    return () => clearTimeout(tmr);
  }, [noteSavedTick]);

  const catMeta = ELEMENT_CATEGORY_META[element.category];
  const block = getOrbitalBlock(element);
  const neutrons = estimateNeutrons(element);
  const valenceElectrons = element.shells[element.shells.length - 1] ?? 0;
  const simPhase = getPhaseAtTemp(element, simTempK, lang);

  const prevEl = ALL_ELEMENTS.find((e) => e.number === element.number - 1) ?? null;
  const nextEl = ALL_ELEMENTS.find((e) => e.number === element.number + 1) ?? null;

  const sameGroupElements = useMemo(() => {
    if (element.group === null) {
      return ALL_ELEMENTS.filter(
        (e) => e.category === element.category && e.number !== element.number
      ).slice(0, 8);
    }
    return ALL_ELEMENTS.filter(
      (e) => e.group === element.group && e.number !== element.number
    );
  }, [element]);

  const liquidRange =
    element.meltK !== null && element.boilK !== null && element.boilK > element.meltK
      ? `${(element.boilK - element.meltK).toFixed(1)} K`
      : '—';

  const availableTabs: { id: ElementTab; label: string }[] = [
    { id: 'overview', label: t('Tổng quan', 'Overview') },
    ...(deepArticle
      ? [
          {
            id: 'deep-dive' as ElementTab,
            label: t(
              `Bách khoa (${deepArticle.chapters.length})`,
              `Encyclopedia (${deepArticle.chapters.length})`
            )
          }
        ]
      : []),
    ...(element.number === 1 || element.number === 6 || element.number === 41 || (extras && extras.gallery.length > 0)
      ? [{ id: 'lab' as ElementTab, label: t('Thí nghiệm & Hình ảnh', 'Labs & Visuals') }]
      : []),
    ...(extras && extras.facts.length > 0
      ? [
          {
            id: 'facts' as ElementTab,
            label: t(
              `Nghịch lý & Facts (${extras.facts.length})`,
              `Paradoxes & Facts (${extras.facts.length})`
            )
          }
        ]
      : []),
    ...(extras && extras.research.length > 0
      ? [
          {
            id: 'research' as ElementTab,
            label: t(
              `Nghiên cứu (${extras.research.length})`,
              `Research (${extras.research.length})`
            )
          }
        ]
      : [])
  ];

  const tempPresets = [
    { label: t('Vũ trụ (3 K)', 'Space (3 K)'), k: 3 },
    { label: t('Nitơ lỏng (77 K)', 'Liquid N₂ (77 K)'), k: 77 },
    { label: t('Phòng (298 K)', 'Room (298 K)'), k: 298 },
    { label: t('Nước sôi (373 K)', 'Boiling H₂O (373 K)'), k: 373 },
    { label: t('Dung nham (1500 K)', 'Lava (1500 K)'), k: 1500 },
    { label: t('Mặt Trời (5778 K)', 'Sun Surface (5778 K)'), k: 5778 }
  ];

  const primaryTitle = lang === 'en' ? element.nameEn : element.nameVi;

  return (
    <article className="element-page">
      {/* Top Breadcrumb & Navigation */}
      <div className="elpage-topbar">
        <button type="button" className="btn-ghost" onClick={onBack}>
          <ArrowLeft size={16} />
          <span>{t('Bảng tuần hoàn', 'Periodic Table')}</span>
        </button>

        <div className="elpage-top-actions">
          <div className="elpage-prev-next">
            {prevEl && (
              <button
                type="button"
                className="btn-secondary"
                onClick={() => onSelectElement(prevEl.number)}
              >
                <ChevronLeft size={15} />
                <span className="mono">{prevEl.symbol}</span>
              </button>
            )}
            {nextEl && (
              <button
                type="button"
                className="btn-secondary"
                onClick={() => onSelectElement(nextEl.number)}
              >
                <span className="mono">{nextEl.symbol}</span>
                <ChevronRight size={15} />
              </button>
            )}
          </div>

          <button
            type="button"
            className={`btn-secondary ${record.bookmarked ? 'active' : ''}`}
            onClick={() => onToggleBookmark(element.number)}
          >
            {record.bookmarked ? t('Đã lưu trang', 'Saved') : t('Lưu trang này', 'Save page')}
          </button>
        </div>
      </div>

      {/* Hero Header */}
      <header className="elpage-hero">
        <div className="elpage-hero-left">
          <p className="eyebrow-mono">
            {t(
              `NGUYÊN TỐ SỐ ${element.number} · ${catMeta.label.toUpperCase()}`,
              `ELEMENT #${element.number} · ${CATEGORY_EN[element.category].toUpperCase()}`
            )}
          </p>
          <div className="elpage-title-line">
            <h1 className="display-xl">
              <TranslatedText text={element.nameVi} enText={element.nameEn} />
            </h1>
            <span className="elpage-en-name mono">({element.symbol})</span>
            {lang === 'en' && (
              <button
                type="button"
                className="wp-speak-btn"
                onClick={() => speakEnglish(element.nameEn)}
                title={`Pronounce ${element.nameEn}`}
                aria-label={`Pronounce ${element.nameEn}`}
              >
                <Volume2 size={14} />
              </button>
            )}
          </div>
          <p className="body-lg elpage-lead">
            <TranslatedText text={element.summary} />
          </p>

          <div className="elpage-quick-facts">
            <div>
              <span className="caption">{t('NGUYÊN TỬ KHỐI', 'ATOMIC MASS')}</span>
              <div className="elpage-qf-val mono">{element.atomicMass} u</div>
            </div>
            <div>
              <span className="caption">{t('CHU KỲ / NHÓM', 'PERIOD / GROUP')}</span>
              <div className="elpage-qf-val mono">
                {element.period} / {element.group ?? 'f'}
              </div>
            </div>
            <div>
              <span className="caption">{t('PHÂN LỚP', 'BLOCK')}</span>
              <div className="elpage-qf-val mono">{block}</div>
            </div>
            <div>
              <span className="caption">{t('TRẠNG THÁI (25°C)', 'PHASE (25°C)')}</span>
              <div className="elpage-qf-val">
                {lang === 'en' ? PHASE_EN[element.phase] : element.phase}
              </div>
            </div>
          </div>
        </div>

        <div className="elpage-hero-visual surface-card">
          <BohrModel
            symbol={element.symbol}
            atomicNumber={element.number}
            shells={element.shells}
            animated
          />
          <div className="code-mockup" style={{ width: '100%' }}>
            <div className="config-box-head">
              <span className="caption">{t('Cấu hình electron', 'Electron configuration')}</span>
              <button
                type="button"
                className="btn-ghost accent"
                style={{ padding: '2px 6px', fontSize: '12px' }}
                onClick={handleCopyConfig}
              >
                {copiedConfig ? <Check size={12} /> : <Copy size={12} />}
                <span>{copiedConfig ? t('Đã chép', 'Copied') : t('Sao chép', 'Copy')}</span>
              </button>
            </div>
            <div className="config-value mono">{element.electronConfig}</div>
          </div>
        </div>
      </header>

      {/* Clean Editorial Tab Bar */}
      {availableTabs.length > 1 && (
        <nav className="elpage-tabbar" aria-label="Element sections">
          {availableTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`elpage-tab-btn ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      )}

      {/* TAB 1: OVERVIEW */}
      {activeTab === 'overview' && (
        <div className="elpage-tab-content">
          {/* Atomic Composition & Shells */}
          <section className="elpage-section">
            <div className="elpage-section-grid">
              <div className="surface-card">
                <p className="eyebrow-mono">
                  {t('CẤU TRÚC HẠT NHÂN & NGUYÊN TỬ', 'NUCLEAR & ATOMIC STRUCTURE')}
                </p>
                <h2 className="display-md" style={{ marginTop: '8px' }}>
                  {t('Thành phần hạt cơ bản', 'Subatomic Particles')}
                </h2>
                <p className="body-sm" style={{ marginTop: '6px' }}>
                  {t(
                    `Ước tính cho đồng vị phổ biến nhất của ${element.nameVi} ở trạng thái trung hòa điện.`,
                    `Estimated for the most common neutral isotope of ${element.nameEn}.`
                  )}
                </p>

                <div className="particle-grid">
                  <div className="particle-box">
                    <span className="caption">PROTON (p⁺)</span>
                    <span className="particle-num mono">{element.number}</span>
                  </div>
                  <div className="particle-box">
                    <span className="caption">ELECTRON (e⁻)</span>
                    <span className="particle-num mono">{element.number}</span>
                  </div>
                  <div className="particle-box">
                    <span className="caption">NEUTRON (n⁰)</span>
                    <span className="particle-num mono">~{neutrons}</span>
                  </div>
                  <div className="particle-box">
                    <span className="caption">{t('E⁻ HÓA TRỊ', 'VALENCE E⁻')}</span>
                    <span className="particle-num mono" style={{ color: 'var(--colors-primary)' }}>
                      {valenceElectrons}
                    </span>
                  </div>
                </div>
              </div>

              <div className="surface-card">
                <p className="eyebrow-mono">{t('PHÂN BỐ LỚP VỎ', 'SHELL DISTRIBUTION')}</p>
                <h2 className="display-md" style={{ marginTop: '8px' }}>
                  {t(`${element.shells.length} lớp electron`, `${element.shells.length} electron shells`)}
                </h2>
                <p className="body-sm" style={{ marginTop: '6px' }}>
                  {t(
                    `Lớp ngoài cùng (${SHELL_NAMES[element.shells.length - 1]}) quyết định trực tiếp tính chất hóa học và khả năng tạo liên kết.`,
                    `The outermost shell (${SHELL_NAMES[element.shells.length - 1]}) governs chemical reactivity and bonding.`
                  )}
                </p>

                <div className="shells-bar-list">
                  {element.shells.map((count, idx) => {
                    const isOuter = idx === element.shells.length - 1;
                    const pct = Math.min(100, Math.round((count / 32) * 100));
                    return (
                      <div key={idx} className="shell-bar-row">
                        <span className="caption mono" style={{ width: '58px' }}>
                          {t(`Lớp ${SHELL_NAMES[idx]}`, `Shell ${SHELL_NAMES[idx]}`)}
                        </span>
                        <div className="shell-bar-track">
                          <div
                            className={`shell-bar-fill ${isOuter ? 'outer' : ''}`}
                            style={{ width: `${Math.max(8, pct)}%` }}
                          />
                        </div>
                        <span className="body-sm mono" style={{ width: '32px', textAlign: 'right' }}>
                          {count}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          {/* Interactive Temperature Simulator */}
          <section className="elpage-section">
            <div className="surface-card temp-sim-card">
              <div className="temp-sim-head">
                <div>
                  <p className="eyebrow-mono">
                    {t('MÔ PHỎNG NHIỆT ĐỘ & TRẠNG THÁI', 'TEMPERATURE & PHASE SIMULATOR')}
                  </p>
                  <h2 className="display-md" style={{ marginTop: '6px' }}>
                    {t(
                      `${primaryTitle} ở nhiệt độ ${(simTempK - 273.15).toFixed(0)} °C (${simTempK} K)`,
                      `${primaryTitle} at ${(simTempK - 273.15).toFixed(0)} °C (${simTempK} K)`
                    )}
                  </h2>
                </div>
                <div className="temp-phase-readout">
                  <span className="caption">{t('TRẠNG THÁI HIỆN TẠI', 'CURRENT PHASE')}</span>
                  <span className="temp-phase-val">{simPhase}</span>
                </div>
              </div>

              <input
                type="range"
                min={0}
                max={6500}
                step={1}
                value={simTempK}
                onChange={(e) => setSimTempK(Number(e.target.value))}
                className="temp-slider"
                aria-label="Temperature in Kelvin"
              />

              <div className="temp-presets">
                {tempPresets.map((p) => (
                  <button
                    key={p.k}
                    type="button"
                    className={`stage-chip mono ${simTempK === p.k ? 'active' : ''}`}
                    onClick={() => setSimTempK(p.k)}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* Full Specifications & Applications */}
          <section className="elpage-section">
            <div className="elpage-section-grid">
              <div className="surface-card">
                <p className="eyebrow-mono">
                  {t('THÔNG SỐ VẬT LÝ & HÓA HỌC', 'PHYSICAL & CHEMICAL PROPERTIES')}
                </p>
                <div className="clean-specs-list" style={{ marginTop: '14px' }}>
                  <div className="clean-spec-row">
                    <span className="caption">{t('Phân loại', 'Category')}</span>
                    <span className="body-sm">
                      {lang === 'en' ? CATEGORY_EN[element.category] : catMeta.label}
                    </span>
                  </div>
                  <div className="clean-spec-row">
                    <span className="caption">{t('Đặc trưng nhóm', 'Group trait')}</span>
                    <span className="body-sm" style={{ maxWidth: '65%', textAlign: 'right' }}>
                      <TranslatedText text={catMeta.description} />
                    </span>
                  </div>
                  <div className="clean-spec-row">
                    <span className="caption">{t('Độ âm điện (Pauling)', 'Electronegativity')}</span>
                    <span className="body-sm mono">{element.electronegativity ?? '—'}</span>
                  </div>
                  <div className="clean-spec-row">
                    <span className="caption">{t('Nhiệt độ nóng chảy', 'Melting point')}</span>
                    <span className="body-sm mono">{kelvinToCelsius(element.meltK)}</span>
                  </div>
                  <div className="clean-spec-row">
                    <span className="caption">{t('Nhiệt độ sôi', 'Boiling point')}</span>
                    <span className="body-sm mono">{kelvinToCelsius(element.boilK)}</span>
                  </div>
                  <div className="clean-spec-row">
                    <span className="caption">{t('Khoảng tồn tại thể lỏng', 'Liquid range')}</span>
                    <span className="body-sm mono">{liquidRange}</span>
                  </div>
                  <div className="clean-spec-row">
                    <span className="caption">{t('Khối lượng riêng', 'Density')}</span>
                    <span className="body-sm mono">{element.density}</span>
                  </div>
                  <div className="clean-spec-row">
                    <span className="caption">{t('Lịch sử phát hiện', 'Discovery')}</span>
                    <span className="body-sm">
                      <TranslatedText text={element.discovered} />
                    </span>
                  </div>
                </div>
              </div>

              <div className="elpage-knowledge-col">
                <div className="surface-card">
                  <p className="eyebrow-mono">{t('ỨNG DỤNG THỰC TẾ', 'APPLICATIONS')}</p>
                  <ul className="knowledge-list" style={{ marginTop: '12px' }}>
                    {element.applications.map((app, i) => (
                      <li key={i} className="body-md">
                        <TranslatedText text={app} />
                      </li>
                    ))}
                  </ul>
                  <div style={{ marginTop: '18px' }}>
                    <span className="caption">{t('HỢP CHẤT TIÊU BIỂU', 'KEY COMPOUNDS')}</span>
                    <p className="code-text" style={{ marginTop: '6px' }}>
                      {element.compounds.join('   ·   ')}
                    </p>
                  </div>
                </div>

                <div className="drawer-fact-box">
                  <span className="caption mono" style={{ color: 'var(--colors-primary-soft)' }}>
                    {t('ĐIỂM ĐÁNG NHỚ', 'KEY FACT')}
                  </span>
                  <p className="body-md" style={{ marginTop: '6px', color: 'var(--colors-ink)' }}>
                    <TranslatedText text={element.keyFact} />
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Same-Group Related Elements */}
          {sameGroupElements.length > 0 && (
            <section className="elpage-section">
              <p className="eyebrow-mono">
                {element.group !== null
                  ? t(`NGUYÊN TỐ CÙNG NHÓM ${element.group}`, `ELEMENTS IN GROUP ${element.group}`)
                  : t(
                      `CÙNG ${catMeta.label.toUpperCase()}`,
                      `SAME ${CATEGORY_EN[element.category].toUpperCase()}`
                    )}
              </p>
              <div className="related-elements-row">
                {sameGroupElements.map((rel) => (
                  <button
                    key={rel.number}
                    type="button"
                    className="related-el-card surface-card"
                    onClick={() => onSelectElement(rel.number)}
                  >
                    <span className="caption mono">Z={rel.number}</span>
                    <span className="related-el-sym">{rel.symbol}</span>
                    <span className="caption">{lang === 'en' ? rel.nameEn : rel.nameVi}</span>
                  </button>
                ))}
              </div>
            </section>
          )}
        </div>
      )}

      {/* TAB 2: DEEP ENCYCLOPEDIC ARTICLE */}
      {activeTab === 'deep-dive' && deepArticle && (
        <div className="elpage-tab-content">
          <div className="deep-wiki-header">
            <p className="eyebrow-mono">
              {t(
                `BÁCH KHOA CHUYÊN SÂU · ${element.nameVi.toUpperCase()}`,
                `DEEP ENCYCLOPEDIA · ${element.nameEn.toUpperCase()}`
              )}
            </p>
            <h2 className="display-lg" style={{ marginTop: '6px' }}>
              {t(
                `Mọi điều cần biết về ${element.nameVi} (${element.symbol})`,
                `Everything to know about ${element.nameEn} (${element.symbol})`
              )}
            </h2>
            <p className="body-md" style={{ marginTop: '6px', maxWidth: '720px' }}>
              <TranslatedText text={deepArticle.subtitle} />
            </p>
          </div>

          <div className="deep-wiki-layout">
            <nav className="deep-wiki-toc" aria-label="Table of contents">
              <span className="caption mono" style={{ paddingLeft: '12px', marginBottom: '6px' }}>
                {t(
                  `MỤC LỤC (${deepArticle.chapters.length} CHƯƠNG)`,
                  `CONTENTS (${deepArticle.chapters.length} CHAPTERS)`
                )}
              </span>
              {deepArticle.chapters.map((ch) => (
                <a
                  key={ch.id}
                  href={`#chapter-${ch.id}`}
                  className="toc-link"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById(`chapter-${ch.id}`)
                      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                >
                  <span className="caption mono">{ch.eyebrow.split('·')[0].trim()}</span>
                  <span>
                    <TranslatedText text={ch.title} />
                  </span>
                </a>
              ))}
            </nav>

            <div className="deep-wiki-chapters">
              {deepArticle.chapters.map((ch) => (
                <section
                  key={ch.id}
                  id={`chapter-${ch.id}`}
                  className="deep-chapter surface-card"
                >
                  <p className="eyebrow-mono">
                    <TranslatedText text={ch.eyebrow} />
                  </p>
                  <h3 className="display-md" style={{ marginTop: '8px' }}>
                    <TranslatedText text={ch.title} />
                  </h3>

                  <div className="deep-chapter-body">
                    {ch.paragraphs.map((p, idx) => (
                      <p key={idx} className="body-md" style={{ color: 'var(--colors-ink)' }}>
                        <TranslatedText text={p} />
                      </p>
                    ))}
                  </div>

                  {ch.bullets && (
                    <ul className="knowledge-list deep-chapter-bullets">
                      {ch.bullets.map((b, idx) => (
                        <li key={idx} className="body-md" style={{ color: 'var(--colors-ink)' }}>
                          <TranslatedText text={b} />
                        </li>
                      ))}
                    </ul>
                  )}

                  {ch.highlight && (
                    <div className="code-mockup" style={{ marginTop: '16px' }}>
                      <span className="caption">
                        <TranslatedText text={ch.highlight.label} />
                      </span>
                      <div className="code-text" style={{ marginTop: '6px' }}>
                        <TranslatedText text={ch.highlight.content} />
                      </div>
                    </div>
                  )}

                  {ch.deepLink && (
                    <div className="chapter-deeplink">
                      <div>
                        <span className="caption mono" style={{ color: 'var(--colors-primary-soft)' }}>
                          {t('CHUYÊN ĐỀ RIÊNG', 'DEDICATED FEATURE')}
                        </span>
                        <p className="body-sm" style={{ marginTop: '4px', color: 'var(--colors-ink)' }}>
                          <TranslatedText text={ch.deepLink.teaser} />
                        </p>
                      </div>
                      <button
                        type="button"
                        className="btn-primary"
                        style={{ flexShrink: 0 }}
                        onClick={() => onOpenArticle(ch.deepLink!.articleId)}
                      >
                        <TranslatedText text={ch.deepLink.label} /> →
                      </button>
                    </div>
                  )}
                </section>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: INTERACTIVE LAB & SCIENTIFIC VISUALS */}
      {activeTab === 'lab' && (
        <div className="elpage-tab-content">
          {element.number === 1 && <HydroInteractiveLab />}
          {element.number === 6 && <CarbonInteractiveLab />}
          {element.number === 41 && <NiobiumInteractiveLab />}

          {extras && extras.gallery.length > 0 && (
            <section className="elpage-section">
              <p className="eyebrow-mono">
                {t('HÌNH ẢNH & MÔ PHỎNG KHOA HỌC', 'SCIENTIFIC VISUALS')}
              </p>
              <div className="gallery-grid" style={{ marginTop: '14px' }}>
                {extras.gallery.map((item, idx) => (
                  <figure key={idx} className="gallery-card surface-card">
                    <div className="gallery-img-wrap">
                      <img src={item.src} alt={item.title} className="gallery-img" loading="lazy" />
                    </div>
                    <figcaption className="gallery-caption">
                      <span className="caption mono" style={{ color: 'var(--colors-primary-soft)' }}>
                        {item.tag}
                      </span>
                      <h3 className="display-sm" style={{ marginTop: '6px' }}>
                        <TranslatedText text={item.title} />
                      </h3>
                      <p className="body-sm" style={{ marginTop: '6px' }}>
                        <TranslatedText text={item.caption} />
                      </p>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>
          )}
        </div>
      )}

      {/* TAB 4: VERITASIUM-STYLE PARADOXES & FACTS */}
      {activeTab === 'facts' && extras && (
        <div className="elpage-tab-content">
          <div>
            <p className="eyebrow-mono">
              {t('TƯỞNG VẬY MÀ KHÔNG PHẢI VẬY', 'COUNTER-INTUITIVE SCIENCE')}
            </p>
            <h2 className="display-lg" style={{ marginTop: '6px' }}>
              {t(
                `Những nghịch lý & sự thật gây bất ngờ về ${element.nameVi}`,
                `Surprising paradoxes & facts about ${element.nameEn}`
              )}
            </h2>
          </div>

          <div className="facts-stack">
            {extras.facts.map((fact) => {
              const isOpen = expandedFactId === fact.id;
              return (
                <div
                  key={fact.id}
                  className={`fact-accordion surface-card ${isOpen ? 'open' : ''}`}
                >
                  <button
                    type="button"
                    className="fact-trigger"
                    onClick={() => setExpandedFactId(isOpen ? null : fact.id)}
                    aria-expanded={isOpen}
                  >
                    <div>
                      <span className="caption mono" style={{ color: 'var(--colors-primary-soft)' }}>
                        <TranslatedText text={fact.tag} />
                      </span>
                      <h3 className="display-md" style={{ marginTop: '6px' }}>
                        <TranslatedText text={fact.question} />
                      </h3>
                      <p className="body-sm" style={{ marginTop: '6px' }}>
                        <TranslatedText text={fact.teaser} />
                      </p>
                    </div>
                    <span className="fact-toggle-label caption mono">
                      {isOpen ? t('Thu gọn', 'Collapse') : t('Giải mã →', 'Explain →')}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="fact-body">
                      <p className="body-md" style={{ color: 'var(--colors-ink)' }}>
                        <TranslatedText text={fact.explanation} />
                      </p>
                      <div className="drawer-fact-box" style={{ marginTop: '14px' }}>
                        <span className="caption mono" style={{ color: 'var(--colors-primary-soft)' }}>
                          {t('Ý CHÍNH KHOA HỌC', 'SCIENCE TAKEAWAY')}
                        </span>
                        <p className="body-sm" style={{ marginTop: '4px', color: 'var(--colors-ink)' }}>
                          <TranslatedText text={fact.scienceTakeaway} />
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 5: LANDMARK RESEARCH */}
      {activeTab === 'research' && extras && (
        <div className="elpage-tab-content">
          <div>
            <p className="eyebrow-mono">
              {t('BIÊN NIÊN SỬ NGHIÊN CỨU', 'RESEARCH TIMELINE')}
            </p>
            <h2 className="display-lg" style={{ marginTop: '6px' }}>
              {t(
                'Các công trình & thí nghiệm làm thay đổi vật lý hiện đại',
                'Landmark experiments & breakthroughs'
              )}
            </h2>
          </div>

          <div className="research-timeline">
            {extras.research.map((item, idx) => (
              <div key={idx} className="research-item surface-card">
                <div className="research-year mono">{item.year}</div>
                <div className="research-content">
                  <span className="caption mono">{item.source}</span>
                  <h3 className="display-md" style={{ marginTop: '4px' }}>
                    <TranslatedText text={item.title} />
                  </h3>
                  <p className="body-md" style={{ marginTop: '8px', color: 'var(--colors-ink)' }}>
                    <TranslatedText text={item.summary} />
                  </p>
                  <p className="body-sm research-impact">
                    <strong>{t('Tác động:', 'Impact:')}</strong>{' '}
                    <TranslatedText text={item.impact} />
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Personal Note */}
      <hr className="dashed-divider" />
      <section className="elpage-section">
        <div className="surface-card">
          <div className="note-header">
            <p className="eyebrow-mono">
              {t(
                `GHI CHÚ CÁ NHÂN VỀ ${element.nameVi.toUpperCase()}`,
                `PERSONAL NOTES ON ${element.nameEn.toUpperCase()}`
              )}
            </p>
            <span className="caption mono">
              {noteSavedTick ? t('Đã lưu', 'Saved') : t('Tự động lưu trên trình duyệt', 'Auto-saved locally')}
            </span>
          </div>
          <textarea
            className="text-input note-textarea"
            style={{ marginTop: '12px' }}
            rows={3}
            placeholder={t(
              `Ghi lại những điều thú vị bạn tìm hiểu được về ${element.nameVi} (${element.symbol})...`,
              `Write down your notes about ${element.nameEn} (${element.symbol})...`
            )}
            value={noteDraft}
            onChange={(e) => handleNoteChange(e.target.value)}
          />
        </div>
      </section>
    </article>
  );
}
