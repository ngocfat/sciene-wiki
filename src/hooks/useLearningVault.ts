import { useState, useEffect, useCallback } from 'react';
import type { SavedRecord } from '../types/science';

const STORAGE_KEY = 'scienewiki_saved_v1';

interface WikiStoreState {
  elements: Record<number, SavedRecord>;
  concepts: Record<string, SavedRecord>;
}

const DEFAULT_STORE: WikiStoreState = {
  elements: {},
  concepts: {}
};

function loadStore(): WikiStoreState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STORE;
    const parsed = JSON.parse(raw) as Partial<WikiStoreState>;
    return {
      elements: parsed.elements ?? {},
      concepts: parsed.concepts ?? {}
    };
  } catch {
    return DEFAULT_STORE;
  }
}

export function useLearningVault() {
  const [store, setStore] = useState<WikiStoreState>(loadStore);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch {
      // Ignore storage quota errors
    }
  }, [store]);

  const getElementRecord = useCallback(
    (num: number): SavedRecord =>
      store.elements[num] ?? {
        bookmarked: false,
        note: '',
        updatedAt: ''
      },
    [store.elements]
  );

  const toggleElementBookmark = useCallback((num: number) => {
    setStore((prev) => {
      const existing = prev.elements[num] ?? {
        bookmarked: false,
        note: '',
        updatedAt: ''
      };
      return {
        ...prev,
        elements: {
          ...prev.elements,
          [num]: {
            ...existing,
            bookmarked: !existing.bookmarked,
            updatedAt: new Date().toISOString()
          }
        }
      };
    });
  }, []);

  const saveElementNote = useCallback((num: number, note: string) => {
    setStore((prev) => {
      const existing = prev.elements[num] ?? {
        bookmarked: false,
        note: '',
        updatedAt: ''
      };
      return {
        ...prev,
        elements: {
          ...prev.elements,
          [num]: {
            ...existing,
            note,
            updatedAt: new Date().toISOString()
          }
        }
      };
    });
  }, []);

  const getConceptRecord = useCallback(
    (id: string): SavedRecord =>
      store.concepts[id] ?? {
        bookmarked: false,
        note: '',
        updatedAt: ''
      },
    [store.concepts]
  );

  const toggleConceptBookmark = useCallback((id: string) => {
    setStore((prev) => {
      const existing = prev.concepts[id] ?? {
        bookmarked: false,
        note: '',
        updatedAt: ''
      };
      return {
        ...prev,
        concepts: {
          ...prev.concepts,
          [id]: {
            ...existing,
            bookmarked: !existing.bookmarked,
            updatedAt: new Date().toISOString()
          }
        }
      };
    });
  }, []);

  const saveConceptNote = useCallback((id: string, note: string) => {
    setStore((prev) => {
      const existing = prev.concepts[id] ?? {
        bookmarked: false,
        note: '',
        updatedAt: ''
      };
      return {
        ...prev,
        concepts: {
          ...prev.concepts,
          [id]: {
            ...existing,
            note,
            updatedAt: new Date().toISOString()
          }
        }
      };
    });
  }, []);

  const exportJson = useCallback(() => {
    return JSON.stringify(store, null, 2);
  }, [store]);

  const importJson = useCallback((jsonText: string): boolean => {
    try {
      const parsed = JSON.parse(jsonText) as Partial<WikiStoreState>;
      if (!parsed || typeof parsed !== 'object') return false;
      setStore({
        elements: parsed.elements ?? {},
        concepts: parsed.concepts ?? {}
      });
      return true;
    } catch {
      return false;
    }
  }, []);

  const savedCount =
    Object.values(store.elements).filter((r) => r.bookmarked || r.note.trim().length > 0).length +
    Object.values(store.concepts).filter((r) => r.bookmarked || r.note.trim().length > 0).length;

  return {
    store,
    getElementRecord,
    toggleElementBookmark,
    saveElementNote,
    getConceptRecord,
    toggleConceptBookmark,
    saveConceptNote,
    exportJson,
    importJson,
    savedCount
  };
}
