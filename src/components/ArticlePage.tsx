import { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { ALL_ELEMENTS } from '../data/elements';
import { useLanguage } from '../context/LanguageContext';
import type { ScienceArticle } from '../data/scienceArticles';
import type { SavedRecord } from '../types/science';
import { HydrogenBondDiagram } from './HydrogenBondDiagram';
import { TranslatedText } from './TranslatedText';

interface ArticlePageProps {
  article: ScienceArticle;
  record: SavedRecord;
  onToggleBookmark: (id: string) => void;
  onSaveNote: (id: string, note: string) => void;
  onOpenElement: (atomicNumber: number) => void;
  onBack: () => void;
}

export function ArticlePage({
  article,
  record,
  onToggleBookmark,
  onSaveNote,
  onOpenElement,
  onBack
}: ArticlePageProps) {
  const { lang, t } = useLanguage();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [article.id]);

  const relatedEls = article.relatedElements
    .map((num) => ALL_ELEMENTS.find((e) => e.number === num))
    .filter((e): e is NonNullable<typeof e> => Boolean(e));

  return (
    <article className="science-article-page">
      {/* Top Bar */}
      <div className="article-topbar">
        <button type="button" className="btn-ghost" onClick={onBack}>
          <ArrowLeft size={16} />
          <span>{t('Quay lại', 'Back')}</span>
        </button>

        <button
          type="button"
          className={`btn-secondary ${record.bookmarked ? 'active' : ''}`}
          onClick={() => onToggleBookmark(`article:${article.id}`)}
        >
          {record.bookmarked ? t('Đã lưu bài viết', 'Saved') : t('Lưu bài viết', 'Save article')}
        </button>
      </div>

      {/* Editorial Header */}
      <header className="article-header">
        <div className="article-meta-line">
          <span className="eyebrow-mono">
            <TranslatedText text={article.eyebrow} />
          </span>
          <span className="caption mono">
            {t(`~${article.readTimeMinutes} phút đọc`, `~${article.readTimeMinutes} min read`)}
          </span>
        </div>

        <h1 className="display-xl article-title">
          <TranslatedText text={article.title} />
        </h1>
        <p className="body-lg article-deck">
          <TranslatedText text={article.subtitle} />
        </p>

        {relatedEls.length > 0 && (
          <div className="article-related-els">
            <span className="caption">{t('Nguyên tố liên quan:', 'Related elements:')}</span>
            <div className="article-el-links">
              {relatedEls.map((el) => (
                <button
                  key={el.number}
                  type="button"
                  className="stage-chip mono"
                  onClick={() => onOpenElement(el.number)}
                >
                  {lang === 'en' ? el.nameEn : el.nameVi} ({el.symbol})
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      <hr className="dashed-divider" />

      {/* Interactive Scientific Diagram */}
      {article.diagramType === 'hydrogen-bond' && <HydrogenBondDiagram />}

      {/* Long-form Editorial Body */}
      <div className="article-prose">
        {article.sections.map((sec) => (
          <section key={sec.id} className="article-section">
            <h2 className="display-md article-h2">
              <TranslatedText text={sec.heading} />
            </h2>

            {sec.paragraphs.map((p, idx) => (
              <p key={idx} className="article-paragraph">
                <TranslatedText text={p} />
              </p>
            ))}

            {sec.callout && (
              <div className="code-mockup" style={{ margin: '20px 0' }}>
                <span className="caption">
                  <TranslatedText text={sec.callout.label} />
                </span>
                <div className="code-text" style={{ marginTop: '6px' }}>
                  <TranslatedText text={sec.callout.content} />
                </div>
              </div>
            )}

            {sec.bullets && (
              <ul className="article-bullets">
                {sec.bullets.map((b, idx) => (
                  <li key={idx} className="article-paragraph">
                    <TranslatedText text={b} />
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}

        {/* References */}
        {article.references.length > 0 && (
          <section className="article-references">
            <p className="eyebrow-mono">{t('NGUỒN THAM KHẢO KHOA HỌC', 'SCIENTIFIC REFERENCES')}</p>
            <ul className="knowledge-list" style={{ marginTop: '10px' }}>
              {article.references.map((ref, idx) => (
                <li key={idx} className="caption" style={{ fontSize: '13px', lineHeight: 1.6 }}>
                  <TranslatedText text={ref} />
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Personal Note */}
        <section className="surface-card" style={{ marginTop: '36px' }}>
          <p className="eyebrow-mono">
            {t('GHI CHÚ CỦA BẠN VỀ CHUYÊN ĐỀ NÀY', 'PERSONAL NOTES ON THIS ARTICLE')}
          </p>
          <textarea
            className="text-input note-textarea"
            style={{ marginTop: '10px' }}
            rows={3}
            placeholder={t(
              'Ghi lại điều bạn thấy thú vị nhất từ bài viết này...',
              'Write down your key takeaways from this article...'
            )}
            value={record.note}
            onChange={(e) => onSaveNote(`article:${article.id}`, e.target.value)}
          />
        </section>
      </div>
    </article>
  );
}
