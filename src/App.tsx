import { useState, useEffect } from 'react';
import { ALL_ELEMENTS } from './data/elements';
import { SCIENCE_ARTICLES } from './data/scienceArticles';
import { useLearningVault } from './hooks/useLearningVault';
import { Navbar, type ActiveTab } from './components/Navbar';
import { WorldOfScienceHome } from './components/WorldOfScienceHome';
import { PeriodicTable } from './components/PeriodicTable';
import { ElementPage } from './components/ElementPage';
import { ArticlePage } from './components/ArticlePage';
import { ConceptsWiki } from './components/ConceptsWiki';
import { LearningVault } from './components/LearningVault';
import { SelectionTranslator } from './components/SelectionTranslator';
import { useLanguage } from './context/LanguageContext';
import type { ChemicalElement, ScienceDiscipline } from './types/science';

function parseElementFromHash(): number | null {
  const match = window.location.hash.match(/^#\/element\/(\d+)$/);
  if (!match) return null;
  const n = Number(match[1]);
  return n >= 1 && n <= 118 ? n : null;
}

function parseArticleFromHash(): string | null {
  const match = window.location.hash.match(/^#\/article\/([a-z0-9-]+)$/);
  if (!match) return null;
  return SCIENCE_ARTICLES[match[1]] ? match[1] : null;
}

export function App() {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<ActiveTab>(() =>
    parseElementFromHash() !== null ? 'periodic' : 'home'
  );
  const [conceptDiscipline, setConceptDiscipline] = useState<'all' | ScienceDiscipline>('all');
  const [activeTheme, setActiveTheme] = useState<ScienceDiscipline>('chemistry');
  const [activeElementNumber, setActiveElementNumber] = useState<number | null>(
    parseElementFromHash
  );
  const [activeArticleId, setActiveArticleId] = useState<string | null>(
    parseArticleFromHash
  );
  const [returnElementNumber, setReturnElementNumber] = useState<number | null>(null);

  const {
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
  } = useLearningVault();

  const currentTheme: ScienceDiscipline = activeArticleId
    ? SCIENCE_ARTICLES[activeArticleId]?.discipline ?? 'chemistry'
    : activeElementNumber === null && activeTab === 'concepts'
    ? activeTheme
    : 'chemistry';

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', currentTheme);
  }, [currentTheme]);

  useEffect(() => {
    const onHashChange = () => {
      const artId = parseArticleFromHash();
      const elNum = parseElementFromHash();
      setActiveArticleId(artId);
      setActiveElementNumber(elNum);
      if (elNum !== null) {
        setActiveTab('periodic');
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const activeElement =
    activeElementNumber !== null
      ? ALL_ELEMENTS.find((e) => e.number === activeElementNumber) ?? null
      : null;

  const activeArticle =
    activeArticleId !== null ? SCIENCE_ARTICLES[activeArticleId] ?? null : null;

  const handleOpenElement = (elOrNumber: ChemicalElement | number) => {
    const num = typeof elOrNumber === 'number' ? elOrNumber : elOrNumber.number;
    setActiveArticleId(null);
    setActiveTab('periodic');
    setActiveElementNumber(num);
    window.location.hash = `/element/${num}`;
  };

  const handleOpenArticle = (articleId: string) => {
    setReturnElementNumber(activeElementNumber);
    setActiveElementNumber(null);
    setActiveArticleId(articleId);
    window.location.hash = `/article/${articleId}`;
  };

  const handleCloseArticle = () => {
    setActiveArticleId(null);
    if (returnElementNumber !== null) {
      handleOpenElement(returnElementNumber);
      setReturnElementNumber(null);
    } else if (window.location.hash.startsWith('#/article/')) {
      window.history.pushState(null, '', window.location.pathname);
    }
  };

  const handleCloseSubpages = () => {
    setActiveElementNumber(null);
    setActiveArticleId(null);
    if (
      window.location.hash.startsWith('#/element/') ||
      window.location.hash.startsWith('#/article/')
    ) {
      window.history.pushState(null, '', window.location.pathname);
    }
  };

  const handleOpenDiscipline = (discipline: ScienceDiscipline) => {
    handleCloseSubpages();
    setConceptDiscipline(discipline);
    setActiveTab('concepts');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app-shell" data-theme={currentTheme}>
      <Navbar
        activeTab={activeTab}
        onSelectTab={(tab) => {
          handleCloseSubpages();
          setActiveTab(tab);
          if (tab === 'concepts') setConceptDiscipline('all');
        }}
        savedCount={savedCount}
      />

      <main className="main-content">
        {activeArticle ? (
          <div className="container page-container">
            <ArticlePage
              article={activeArticle}
              record={getConceptRecord(`article:${activeArticle.id}`)}
              onToggleBookmark={toggleConceptBookmark}
              onSaveNote={saveConceptNote}
              onOpenElement={handleOpenElement}
              onBack={handleCloseArticle}
            />
          </div>
        ) : activeElement ? (
          <div className="container page-container">
            <ElementPage
              element={activeElement}
              record={getElementRecord(activeElement.number)}
              onToggleBookmark={toggleElementBookmark}
              onSaveNote={saveElementNote}
              onSelectElement={handleOpenElement}
              onOpenArticle={handleOpenArticle}
              onBack={handleCloseSubpages}
            />
          </div>
        ) : activeTab === 'home' ? (
          <WorldOfScienceHome
            onNavigate={setActiveTab}
            onOpenDiscipline={handleOpenDiscipline}
            onOpenElement={handleOpenElement}
          />
        ) : (
          <div className="container page-container">
            {activeTab === 'periodic' && (
              <PeriodicTable
                selectedNumber={null}
                onSelectElement={handleOpenElement}
                getRecord={getElementRecord}
              />
            )}

            {activeTab === 'concepts' && (
              <ConceptsWiki
                initialDiscipline={conceptDiscipline}
                getConceptRecord={getConceptRecord}
                onToggleBookmark={toggleConceptBookmark}
                onSaveNote={saveConceptNote}
                onOpenArticle={handleOpenArticle}
                onDisciplineChange={setActiveTheme}
              />
            )}

            {activeTab === 'vault' && (
              <LearningVault
                elementRecords={store.elements}
                conceptRecords={store.concepts}
                onInspectElement={handleOpenElement}
                onGoToConcepts={() => setActiveTab('concepts')}
                onExportJson={exportJson}
                onImportJson={importJson}
              />
            )}
          </div>
        )}
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <span className="body-sm">
            <strong style={{ color: 'var(--colors-ink)' }}>ScieneWiki</strong> ·{' '}
            {t('Bách khoa Khoa học tương tác', 'Interactive Science Encyclopedia')}
          </span>
          <span className="caption mono">Powered by FaWe</span>
        </div>
      </footer>

      <SelectionTranslator />
    </div>
  );
}

export default App;
