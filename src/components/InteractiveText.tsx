import { useState, useRef, useEffect, useMemo } from 'react';
import { Volume2 } from 'lucide-react';
import {
  lookupScienceTerm,
  MATCHABLE_EN_TERMS,
  MATCHABLE_VI_TERMS,
  speakEnglish,
  type DictionaryEntry
} from '../data/scienceDictionary';
import { useLanguage } from '../context/LanguageContext';

interface InteractiveTextProps {
  text: string;
  mode?: 'en' | 'vi' | 'auto';
}

const EN_REGEX = new RegExp(
  `\\b(${MATCHABLE_EN_TERMS.map((t) =>
    t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  ).join('|')})\\b`,
  'gi'
);

const VI_REGEX = new RegExp(
  `(?<![\\p{L}])(${MATCHABLE_VI_TERMS.map((t) =>
    t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  ).join('|')})(?![\\p{L}])`,
  'giu'
);

interface ActivePopoverState {
  entry: DictionaryEntry;
  displayWord: string;
  x: number;
  y: number;
}

export function InteractiveText({ text, mode = 'auto' }: InteractiveTextProps) {
  const { lang } = useLanguage();
  const [popover, setPopover] = useState<ActivePopoverState | null>(null);
  const hoverTimerRef = useRef<number | null>(null);
  const closeTimerRef = useRef<number | null>(null);

  const tokens = useMemo(() => {
    const useViRegex =
      mode === 'vi' || (mode === 'auto' && lang === 'en' && /[à-ỹÀ-Ỹ]/.test(text));
    const regex = useViRegex ? VI_REGEX : EN_REGEX;

    const parts: { text: string; entry: DictionaryEntry | null }[] = [];
    let lastIndex = 0;
    regex.lastIndex = 0;

    let match: RegExpExecArray | null;
    while ((match = regex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        parts.push({ text: text.slice(lastIndex, match.index), entry: null });
      }
      const matchedStr = match[0];
      const entry = lookupScienceTerm(matchedStr);
      parts.push({ text: matchedStr, entry });
      lastIndex = match.index + matchedStr.length;
    }

    if (lastIndex < text.length) {
      parts.push({ text: text.slice(lastIndex), entry: null });
    }
    return parts;
  }, [text, mode, lang]);

  useEffect(() => {
    const handleDocClick = () => setPopover(null);
    window.addEventListener('scroll', handleDocClick, { passive: true });
    window.addEventListener('click', handleDocClick);
    return () => {
      window.removeEventListener('scroll', handleDocClick);
      window.removeEventListener('click', handleDocClick);
    };
  }, []);

  const openForElement = (target: HTMLElement, entry: DictionaryEntry, displayWord: string) => {
    const rect = target.getBoundingClientRect();
    const popW = Math.min(296, window.innerWidth - 24);
    const x = Math.min(window.innerWidth - popW - 12, Math.max(12, rect.left));
    const spaceBelow = window.innerHeight - rect.bottom;
    const y = spaceBelow < 160 ? Math.max(12, rect.top - 140) : rect.bottom + 8;
    setPopover({ entry, displayWord, x, y });
  };

  const cancelTimers = () => {
    if (hoverTimerRef.current) {
      window.clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  return (
    <>
      {tokens.map((tok, i) =>
        tok.entry ? (
          <span
            key={i}
            className="dict-term"
            tabIndex={0}
            role="button"
            aria-label={`Dịch từ ${tok.text}`}
            onMouseEnter={(e) => {
              cancelTimers();
              const target = e.currentTarget;
              const entry = tok.entry!;
              hoverTimerRef.current = window.setTimeout(() => {
                openForElement(target, entry, tok.text);
              }, 140);
            }}
            onMouseLeave={() => {
              cancelTimers();
              closeTimerRef.current = window.setTimeout(() => {
                setPopover(null);
              }, 200);
            }}
            onClick={(e) => {
              e.stopPropagation();
              cancelTimers();
              openForElement(e.currentTarget, tok.entry!, tok.text);
            }}
          >
            {tok.text}
          </span>
        ) : (
          <span key={i}>{tok.text}</span>
        )
      )}

      {popover && (
        <div
          className="word-popover"
          style={{ left: popover.x, top: popover.y }}
          onMouseEnter={cancelTimers}
          onMouseLeave={() => {
            closeTimerRef.current = window.setTimeout(() => setPopover(null), 160);
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="wp-header">
            <div className="wp-word-line">
              <strong className="wp-word">{popover.entry.word}</strong>
              {popover.entry.ipa && (
                <span className="wp-ipa mono">{popover.entry.ipa}</span>
              )}
            </div>
            <button
              type="button"
              className="wp-speak-btn"
              onClick={() => speakEnglish(popover.entry.word)}
              title="Nghe phát âm tiếng Anh"
              aria-label="Nghe phát âm"
            >
              <Volume2 size={14} />
            </button>
          </div>

          {popover.entry.pos && (
            <span className="wp-pos caption mono">{popover.entry.pos}</span>
          )}

          <p className="wp-meaning">{popover.entry.vi}</p>

          {popover.entry.example && (
            <p className="wp-example caption">{popover.entry.example}</p>
          )}
        </div>
      )}
    </>
  );
}
