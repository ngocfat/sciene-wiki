import { useEffect, useState } from 'react';
import { Volume2 } from 'lucide-react';
import {
  lookupScienceTerm,
  speakEnglish,
  translateInApp,
  type DictionaryEntry
} from '../data/scienceDictionary';
import { useLanguage } from '../context/LanguageContext';

interface SelectionState {
  text: string;
  entry: DictionaryEntry | null;
  isVietnamese: boolean;
  translatedText: string | null;
  isLoading: boolean;
  x: number;
  y: number;
}

export function SelectionTranslator() {
  const { t } = useLanguage();
  const [selection, setSelection] = useState<SelectionState | null>(null);

  useEffect(() => {
    let active = true;

    const handleMouseUp = async () => {
      const sel = window.getSelection();
      if (!sel || sel.isCollapsed) {
        return;
      }

      const text = sel.toString().trim();
      if (!text || text.length < 2 || text.length > 220 || !/[a-zA-ZÀ-ỹ]/.test(text)) {
        return;
      }

      const range = sel.getRangeAt(0);
      const rect = range.getBoundingClientRect();
      if (rect.width === 0 && rect.height === 0) return;

      const isVietnamese = /[à-ỹÀ-Ỹ]/.test(text);
      const entry = lookupScienceTerm(text);
      const popW = Math.min(296, window.innerWidth - 24);
      const x = Math.min(window.innerWidth - popW - 12, Math.max(12, rect.left));
      const spaceBelow = window.innerHeight - rect.bottom;
      const y = spaceBelow < 160 ? Math.max(12, rect.top - 140) : rect.bottom + 8;

      if (entry) {
        setSelection({
          text,
          entry,
          isVietnamese,
          translatedText: null,
          isLoading: false,
          x,
          y
        });
        return;
      }

      // Immediately show loading state inside the in-app popover
      setSelection({
        text,
        entry: null,
        isVietnamese,
        translatedText: null,
        isLoading: true,
        x,
        y
      });

      const sl = isVietnamese ? 'vi' : 'en';
      const tl = isVietnamese ? 'en' : 'vi';
      const translated = await translateInApp(text, sl, tl);

      if (!active) return;
      setSelection((prev) =>
        prev && prev.text === text
          ? { ...prev, translatedText: translated, isLoading: false }
          : prev
      );
    };

    const handleMouseDown = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('.selection-popover')) return;
      setSelection(null);
    };

    document.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mousedown', handleMouseDown);
    return () => {
      active = false;
      document.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mousedown', handleMouseDown);
    };
  }, []);

  if (!selection) return null;

  return (
    <div
      className="word-popover selection-popover"
      style={{ left: selection.x, top: selection.y }}
    >
      <div className="wp-header">
        <div className="wp-word-line">
          <strong className="wp-word">
            {selection.entry
              ? selection.entry.word
              : selection.text.length > 36
              ? `${selection.text.slice(0, 36)}…`
              : selection.text}
          </strong>
          {selection.entry?.ipa && (
            <span className="wp-ipa mono">{selection.entry.ipa}</span>
          )}
        </div>
        {(!selection.isVietnamese || selection.entry || selection.translatedText) && (
          <button
            type="button"
            className="wp-speak-btn"
            onClick={() =>
              speakEnglish(
                selection.entry
                  ? selection.entry.word
                  : selection.isVietnamese
                  ? selection.translatedText ?? selection.text
                  : selection.text
              )
            }
            title={t('Nghe phát âm tiếng Anh', 'Listen in English')}
            aria-label="Listen"
          >
            <Volume2 size={14} />
          </button>
        )}
      </div>

      {selection.entry ? (
        <>
          {selection.entry.pos && (
            <span className="wp-pos caption mono">{selection.entry.pos}</span>
          )}
          <p className="wp-meaning">{selection.entry.vi}</p>
        </>
      ) : selection.isLoading ? (
        <p className="caption mono" style={{ color: 'var(--colors-primary-soft)' }}>
          {t('Đang dịch trực tiếp...', 'Translating...')}
        </p>
      ) : selection.translatedText ? (
        <>
          <span className="wp-pos caption mono">
            {selection.isVietnamese ? 'VI → EN' : 'EN → VI'}
          </span>
          <p className="wp-meaning">{selection.translatedText}</p>
        </>
      ) : (
        <p className="caption">
          {t('Không thể dịch lúc này.', 'Translation unavailable.')}
        </p>
      )}
    </div>
  );
}
