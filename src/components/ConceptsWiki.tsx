import { useState, useEffect } from 'react';
import { Copy, Check } from 'lucide-react';
import { SCIENCE_CONCEPTS } from '../data/scienceConcepts';
import { useLanguage } from '../context/LanguageContext';
import { InteractiveText } from './InteractiveText';
import type {
  SavedRecord,
  ScienceConcept,
  ScienceDiscipline
} from '../types/science';

type DisciplineFilter = 'all' | ScienceDiscipline;

interface ConceptsWikiProps {
  initialDiscipline?: DisciplineFilter;
  getConceptRecord: (id: string) => SavedRecord;
  onToggleBookmark: (id: string) => void;
  onSaveNote: (id: string, note: string) => void;
  onOpenArticle?: (articleId: string) => void;
  onDisciplineChange?: (discipline: ScienceDiscipline) => void;
}

const DISCIPLINE_LABELS: Record<ScienceDiscipline, { vi: string; en: string }> = {
  chemistry: { vi: 'HÓA HỌC', en: 'CHEMISTRY' },
  physics: { vi: 'VẬT LÝ', en: 'PHYSICS' },
  astronomy: { vi: 'THIÊN VĂN', en: 'ASTRONOMY' }
};

export function ConceptsWiki({
  initialDiscipline = 'all',
  getConceptRecord,
  onToggleBookmark,
  onSaveNote,
  onOpenArticle,
  onDisciplineChange
}: ConceptsWikiProps) {
  const { lang, t } = useLanguage();
  const [discipline, setDiscipline] = useState<DisciplineFilter>(initialDiscipline);
  const [selectedId, setSelectedId] = useState<string>(SCIENCE_CONCEPTS[0].id);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    setDiscipline(initialDiscipline);
    const first = SCIENCE_CONCEPTS.find(
      (c) => initialDiscipline === 'all' || c.discipline === initialDiscipline
    );
    if (first) setSelectedId(first.id);
  }, [initialDiscipline]);

  const filtered = SCIENCE_CONCEPTS.filter(
    (c) => discipline === 'all' || c.discipline === discipline
  );

  const activeConcept: ScienceConcept =
    filtered.find((c) => c.id === selectedId) ?? filtered[0] ?? SCIENCE_CONCEPTS[0];

  useEffect(() => {
    onDisciplineChange?.(activeConcept.discipline);
  }, [activeConcept.discipline, onDisciplineChange]);

  const rec = getConceptRecord(activeConcept.id);
  const activeFormula =
    lang === 'en' ? activeConcept.formulaEn ?? activeConcept.formula : activeConcept.formula;

  const handleCopyFormula = async () => {
    if (!activeFormula) return;
    try {
      await navigator.clipboard.writeText(activeFormula);
      setCopiedId(activeConcept.id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Ignore clipboard errors
    }
  };

  const textMode = lang === 'en' ? 'en' : 'vi';

  return (
    <section className="concepts-view">
      <div className="page-header">
        <div>
          <p className="eyebrow-mono">{t('KIẾN THỨC CỐT LÕI', 'CORE CONCEPTS')}</p>
          <h1 className="display-lg" style={{ marginTop: '6px' }}>
            {t('Hóa học, Vật lý & Thiên văn học', 'Chemistry, Physics & Astronomy')}
          </h1>
        </div>

        <div className="segmented-tabs">
          {(
            [
              { id: 'all', label: t('Tất cả', 'All') },
              { id: 'chemistry', label: t('Hóa học', 'Chemistry') },
              { id: 'physics', label: t('Vật lý', 'Physics') },
              { id: 'astronomy', label: t('Thiên văn', 'Astronomy') }
            ] as { id: DisciplineFilter; label: string }[]
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`seg-btn ${discipline === tab.id ? `active discipline-${tab.id}` : ''}`}
              onClick={() => {
                setDiscipline(tab.id);
                const first = SCIENCE_CONCEPTS.find(
                  (c) => tab.id === 'all' || c.discipline === tab.id
                );
                if (first) setSelectedId(first.id);
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Master-Detail Reader */}
      <div className="reader-layout">
        <aside className="reader-sidebar">
          {filtered.map((item) => {
            const isActive = item.id === activeConcept.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`reader-list-item ${
                  isActive ? `active discipline-${item.discipline}` : ''
                }`}
                onClick={() => setSelectedId(item.id)}
              >
                <span className="caption mono">
                  {lang === 'en'
                    ? DISCIPLINE_LABELS[item.discipline].en
                    : DISCIPLINE_LABELS[item.discipline].vi}
                </span>
                <span className="reader-list-title">
                  {lang === 'en' ? item.titleEn : item.title}
                </span>
              </button>
            );
          })}
        </aside>

        <article className="reader-article surface-card">
          <div className="reader-article-head">
            <span className="eyebrow-mono">
              {lang === 'en' ? activeConcept.eyebrowEn : activeConcept.eyebrow}
            </span>
            <button
              type="button"
              className={`btn-secondary ${rec.bookmarked ? 'active' : ''}`}
              onClick={() => onToggleBookmark(activeConcept.id)}
            >
              {rec.bookmarked ? t('Đã lưu', 'Saved') : t('Lưu bài viết', 'Save article')}
            </button>
          </div>

          <h2 className="display-lg" style={{ marginTop: '14px' }}>
            <InteractiveText
              text={lang === 'en' ? activeConcept.titleEn : activeConcept.title}
              mode={textMode}
            />
          </h2>
          <p className="body-lg" style={{ marginTop: '10px' }}>
            <InteractiveText
              text={lang === 'en' ? activeConcept.summaryEn : activeConcept.summary}
              mode={textMode}
            />
          </p>

          {activeFormula && (
            <div className="code-mockup" style={{ marginTop: '24px' }}>
              <div className="config-box-head">
                <span className="caption">{t('Công thức / Quy luật', 'Formula / Law')}</span>
                <button
                  type="button"
                  className="btn-ghost accent"
                  style={{ padding: '2px 6px', fontSize: '12px' }}
                  onClick={handleCopyFormula}
                >
                  {copiedId === activeConcept.id ? <Check size={12} /> : <Copy size={12} />}
                  <span>
                    {copiedId === activeConcept.id ? t('Đã chép', 'Copied') : t('Sao chép', 'Copy')}
                  </span>
                </button>
              </div>
              <div className="code-text" style={{ marginTop: '6px' }}>
                {activeFormula}
              </div>
            </div>
          )}

          <div className="reader-body-section">
            <h3 className="display-sm">{t('Điểm cốt lõi', 'Key takeaways')}</h3>
            <ul className="knowledge-list" style={{ marginTop: '10px' }}>
              {(lang === 'en' ? activeConcept.keyPointsEn : activeConcept.keyPoints).map(
                (pt, i) => (
                  <li key={i} className="body-md">
                    <InteractiveText text={pt} mode={textMode} />
                  </li>
                )
              )}
            </ul>
          </div>

          <div className="reader-body-section">
            <h3 className="display-sm">{t('Hiểu sâu hơn', 'Deep dive')}</h3>
            <p className="body-md" style={{ marginTop: '8px', color: 'var(--colors-ink)' }}>
              <InteractiveText
                text={lang === 'en' ? activeConcept.deepDiveEn : activeConcept.deepDive}
                mode={textMode}
              />
            </p>

            {activeConcept.articleId && onOpenArticle && (
              <div className="chapter-deeplink" style={{ marginTop: '20px' }}>
                <div>
                  <span className="caption mono" style={{ color: 'var(--colors-primary-soft)' }}>
                    {t('CHUYÊN LUẬN TOÀN TẬP · 10 CHƯƠNG + MÔ PHỎNG', 'FULL LECTURE · 10 CHAPTERS + SIMULATOR')}
                  </span>
                  <p className="body-sm" style={{ marginTop: '4px', color: 'var(--colors-ink)' }}>
                    {t(
                      'Mở bài diễn thuyết chi tiết nhất kèm mô phỏng khuếch tán khí Boltzmann trực tiếp.',
                      'Open the full 10-chapter lecture with an interactive Boltzmann gas diffusion simulator.'
                    )}
                  </p>
                </div>
                <button
                  type="button"
                  className="btn-primary"
                  style={{ flexShrink: 0 }}
                  onClick={() => onOpenArticle(activeConcept.articleId!)}
                >
                  {t('Đọc chuyên luận đầy đủ →', 'Read full lecture →')}
                </button>
              </div>
            )}

            <p className="caption" style={{ marginTop: '14px' }}>
              {t('Từ khóa liên quan:', 'Related terms:')}{' '}
              <span className="mono" style={{ color: 'var(--colors-body)' }}>
                {(lang === 'en'
                  ? activeConcept.relatedTermsEn
                  : activeConcept.relatedTerms
                ).join(' · ')}
              </span>
            </p>
          </div>

          <hr className="dashed-divider" style={{ margin: '28px 0 20px' }} />

          <div>
            <p className="eyebrow-mono">{t('GHI CHÚ CÁ NHÂN', 'PERSONAL NOTES')}</p>
            <textarea
              className="text-input note-textarea"
              style={{ marginTop: '10px' }}
              rows={3}
              placeholder={t(
                'Ghi lại ý chính hoặc câu hỏi bạn muốn tìm hiểu thêm...',
                'Write down key ideas or questions you want to explore...'
              )}
              value={rec.note}
              onChange={(e) => onSaveNote(activeConcept.id, e.target.value)}
            />
          </div>
        </article>
      </div>
    </section>
  );
}
