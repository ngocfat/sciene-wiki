import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { ALL_ELEMENTS, ELEMENT_CATEGORY_META } from '../data/elements';
import { useLanguage } from '../context/LanguageContext';
import type {
  ChemicalElement,
  ElementCategory,
  SavedRecord
} from '../types/science';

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

interface PeriodicTableProps {
  selectedNumber: number | null;
  onSelectElement: (element: ChemicalElement) => void;
  getRecord: (num: number) => SavedRecord;
}

export function PeriodicTable({
  selectedNumber,
  onSelectElement,
  getRecord
}: PeriodicTableProps) {
  const { lang, t } = useLanguage();
  const [query, setQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<ElementCategory | 'all'>('all');
  const [onlySaved, setOnlySaved] = useState(false);

  const normalizedQuery = query.trim().toLowerCase();

  const matchingSet = useMemo(() => {
    const set = new Set<number>();
    for (const el of ALL_ELEMENTS) {
      const rec = getRecord(el.number);
      const matchesQuery =
        !normalizedQuery ||
        el.symbol.toLowerCase().includes(normalizedQuery) ||
        el.nameVi.toLowerCase().includes(normalizedQuery) ||
        el.nameEn.toLowerCase().includes(normalizedQuery) ||
        String(el.number) === normalizedQuery;

      const matchesCat = categoryFilter === 'all' || el.category === categoryFilter;
      const matchesSaved =
        !onlySaved || rec.bookmarked || rec.note.trim().length > 0;

      if (matchesQuery && matchesCat && matchesSaved) {
        set.add(el.number);
      }
    }
    return set;
  }, [normalizedQuery, categoryFilter, onlySaved, getRecord]);

  const hasActiveFilter =
    normalizedQuery.length > 0 || categoryFilter !== 'all' || onlySaved;

  return (
    <section className="periodic-view">
      <div className="page-header">
        <div>
          <p className="eyebrow-mono">
            {t('HÓA HỌC · CHUẨN IUPAC', 'CHEMISTRY · IUPAC STANDARD')}
          </p>
          <h1 className="display-lg" style={{ marginTop: '6px' }}>
            {t('Bảng tuần hoàn các nguyên tố', 'Periodic Table of Elements')}
          </h1>
          <p className="body-sm" style={{ marginTop: '6px' }}>
            {t(
              'Nhấn vào bất kỳ nguyên tố nào để mở trang chi tiết về cấu trúc, thí nghiệm và ghi chú.',
              'Click any element to open its dedicated wiki page with atomic structure, labs, and notes.'
            )}
          </p>
        </div>
      </div>

      {/* Clean filter bar */}
      <div className="ptable-controls surface-card">
        <div className="search-box">
          <Search size={15} className="search-icon" />
          <input
            type="text"
            className="text-input search-input"
            placeholder={t(
              'Tìm theo tên (Sắt, Iron), ký hiệu (Fe) hoặc số Z (26)...',
              'Search by name (Iron, Sắt), symbol (Fe), or atomic number (26)...'
            )}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {query && (
            <button
              type="button"
              className="search-clear"
              onClick={() => setQuery('')}
              aria-label="Clear search"
            >
              <X size={14} />
            </button>
          )}
        </div>

        <select
          className="text-input category-select"
          value={categoryFilter}
          onChange={(e) =>
            setCategoryFilter(e.target.value as ElementCategory | 'all')
          }
          aria-label="Filter by element category"
        >
          <option value="all">
            {t('Tất cả 10 nhóm nguyên tố', 'All 10 element categories')}
          </option>
          {(Object.keys(ELEMENT_CATEGORY_META) as ElementCategory[]).map((cat) => (
            <option key={cat} value={cat}>
              {lang === 'en' ? CATEGORY_EN[cat] : ELEMENT_CATEGORY_META[cat].label}
            </option>
          ))}
        </select>

        <button
          type="button"
          className={`btn-secondary ${onlySaved ? 'active' : ''}`}
          onClick={() => setOnlySaved((v) => !v)}
        >
          {onlySaved
            ? t('Đang lọc: Đã lưu', 'Filter: Saved')
            : t('Chỉ xem mục đã lưu', 'Saved only')}
        </button>

        {hasActiveFilter && (
          <button
            type="button"
            className="btn-ghost accent"
            onClick={() => {
              setQuery('');
              setCategoryFilter('all');
              setOnlySaved(false);
            }}
          >
            {t('Đặt lại', 'Reset')} ({matchingSet.size}/118)
          </button>
        )}
      </div>

      {/* Mobile horizontal swipe hint */}
      <p className="caption mono ptable-mobile-hint">
        {t('← Vuốt ngang để xem đầy đủ 18 cột →', '← Swipe horizontally to explore all 18 groups →')}
      </p>

      {/* 18-Column Periodic Grid */}
      <div className="ptable-scroll">
        <div className="ptable-grid" role="grid" aria-label="Periodic table">
          {Array.from({ length: 18 }).map((_, idx) => (
            <div
              key={`grp-${idx + 1}`}
              className="ptable-col-label mono"
              style={{ gridColumn: idx + 1, gridRow: 1 }}
            >
              {idx + 1}
            </div>
          ))}

          <button
            type="button"
            className="ptable-series-marker mono"
            style={{ gridColumn: 3, gridRow: 7 }}
            onClick={() => setCategoryFilter('lanthanide')}
            title={t('Lọc Họ Lantan (57–71)', 'Filter Lanthanides (57–71)')}
          >
            57–71
          </button>
          <button
            type="button"
            className="ptable-series-marker mono"
            style={{ gridColumn: 3, gridRow: 8 }}
            onClick={() => setCategoryFilter('actinide')}
            title={t('Lọc Họ Actini (89–103)', 'Filter Actinides (89–103)')}
          >
            89–103
          </button>

          {ALL_ELEMENTS.map((el) => {
            const rec = getRecord(el.number);
            const isSelected = el.number === selectedNumber;
            const isMatched = matchingSet.has(el.number);
            const isSaved = rec.bookmarked || rec.note.trim().length > 0;
            const displayName = lang === 'en' ? el.nameEn : el.nameVi;

            return (
              <button
                key={el.number}
                type="button"
                onClick={() => onSelectElement(el)}
                style={{
                  gridColumn: el.xpos,
                  gridRow: el.ypos + 1
                }}
                className={[
                  'el-tile',
                  `cat-accent-${el.category}`,
                  isSelected ? 'selected' : '',
                  !isMatched ? 'dimmed' : ''
                ]
                  .filter(Boolean)
                  .join(' ')}
                title={`${el.number} · ${displayName} (${el.symbol})`}
              >
                <div className="el-tile-top">
                  <span className="el-num mono">{el.number}</span>
                  {isSaved && <span className="el-status-dot mastered" />}
                </div>
                <div className="el-symbol">{el.symbol}</div>
                <div className="el-name">{displayName}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Subtle Legend Strip */}
      <div className="ptable-legend">
        {(Object.keys(ELEMENT_CATEGORY_META) as ElementCategory[]).map((cat) => (
          <button
            key={cat}
            type="button"
            className={`legend-item ${categoryFilter === cat ? 'active' : ''}`}
            onClick={() =>
              setCategoryFilter((prev) => (prev === cat ? 'all' : cat))
            }
          >
            <span className={`cat-dot cat-${cat}`} />
            <span>{lang === 'en' ? CATEGORY_EN[cat] : ELEMENT_CATEGORY_META[cat].label}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
