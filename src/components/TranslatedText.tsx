import { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { translateInApp } from '../data/scienceDictionary';
import { InteractiveText } from './InteractiveText';

interface TranslatedTextProps {
  text: string;
  enText?: string;
}

const PERSIST_KEY = 'scienewiki_tr_cache_v1';

function getCachedTranslation(viText: string): string | null {
  try {
    const raw = localStorage.getItem(PERSIST_KEY);
    if (!raw) return null;
    const map = JSON.parse(raw) as Record<string, string>;
    return map[viText] ?? null;
  } catch {
    return null;
  }
}

function saveCachedTranslation(viText: string, enText: string) {
  try {
    const raw = localStorage.getItem(PERSIST_KEY);
    const map = raw ? (JSON.parse(raw) as Record<string, string>) : {};
    map[viText] = enText;
    localStorage.setItem(PERSIST_KEY, JSON.stringify(map));
  } catch {
    // Ignore quota errors
  }
}

export function TranslatedText({ text, enText }: TranslatedTextProps) {
  const { lang } = useLanguage();
  const [translated, setTranslated] = useState<string | null>(() =>
    enText ?? (lang === 'en' ? getCachedTranslation(text) : null)
  );

  useEffect(() => {
    if (lang === 'vi') {
      setTranslated(null);
      return;
    }
    if (enText) {
      setTranslated(enText);
      return;
    }
    // If text has no Vietnamese characters, no translation needed
    if (!/[à-ỹÀ-Ỹ]/.test(text)) {
      setTranslated(text);
      return;
    }

    const cached = getCachedTranslation(text);
    if (cached) {
      setTranslated(cached);
      return;
    }

    let cancelled = false;
    translateInApp(text, 'vi', 'en').then((res) => {
      if (cancelled || !res) return;
      saveCachedTranslation(text, res);
      setTranslated(res);
    });

    return () => {
      cancelled = true;
    };
  }, [lang, text, enText]);

  if (lang === 'vi') {
    return <InteractiveText text={text} mode="vi" />;
  }

  return <InteractiveText text={translated ?? text} mode="en" />;
}
