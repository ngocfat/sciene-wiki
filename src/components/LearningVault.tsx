import { useRef, useState } from 'react';
import { ALL_ELEMENTS } from '../data/elements';
import { SCIENCE_CONCEPTS } from '../data/scienceConcepts';
import { useLanguage } from '../context/LanguageContext';
import type { ChemicalElement, SavedRecord } from '../types/science';

interface LearningVaultProps {
  elementRecords: Record<number, SavedRecord>;
  conceptRecords: Record<string, SavedRecord>;
  onInspectElement: (el: ChemicalElement) => void;
  onGoToConcepts: () => void;
  onExportJson: () => string;
  onImportJson: (json: string) => boolean;
}

export function LearningVault({
  elementRecords,
  conceptRecords,
  onInspectElement,
  onGoToConcepts,
  onExportJson,
  onImportJson
}: LearningVaultProps) {
  const { lang, t } = useLanguage();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [vaultTab, setVaultTab] = useState<'elements' | 'concepts'>('elements');
  const [importMessage, setImportMessage] = useState<string | null>(null);

  const savedElements = ALL_ELEMENTS.filter((el) => {
    const rec = elementRecords[el.number];
    if (!rec) return false;
    return rec.bookmarked || rec.note.trim().length > 0;
  });

  const savedConcepts = SCIENCE_CONCEPTS.filter((c) => {
    const rec = conceptRecords[c.id];
    if (!rec) return false;
    return rec.bookmarked || rec.note.trim().length > 0;
  });

  const handleDownloadBackup = () => {
    const data = onExportJson();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `scienewiki-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const ok = onImportJson(text);
    setImportMessage(
      ok
        ? t('Đã khôi phục dữ liệu thành công.', 'Backup restored successfully.')
        : t('Tệp sao lưu không hợp lệ, vui lòng kiểm tra lại.', 'Invalid backup file. Please check and try again.')
    );
    setTimeout(() => setImportMessage(null), 3000);
    e.target.value = '';
  };

  return (
    <section className="vault-view">
      <div className="page-header">
        <div>
          <p className="eyebrow-mono">{t('LƯU TRỮ CÁ NHÂN', 'PERSONAL ARCHIVE')}</p>
          <h1 className="display-lg" style={{ marginTop: '6px' }}>
            {t('Mục đã lưu & Ghi chú', 'Saved Items & Notes')}
          </h1>
        </div>

        <div className="vault-backup-actions">
          <button type="button" className="btn-secondary" onClick={handleDownloadBackup}>
            {t('Xuất dữ liệu', 'Export data')}
          </button>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => fileInputRef.current?.click()}
          >
            {t('Nhập dữ liệu', 'Import data')}
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            style={{ display: 'none' }}
            onChange={handleFileChange}
          />
        </div>
      </div>

      {importMessage && (
        <p className="body-sm" style={{ color: 'var(--colors-primary)', marginBottom: '16px' }}>
          {importMessage}
        </p>
      )}

      <div className="segmented-tabs" style={{ marginBottom: '24px' }}>
        <button
          type="button"
          className={`seg-btn ${vaultTab === 'elements' ? 'active' : ''}`}
          onClick={() => setVaultTab('elements')}
        >
          {t(`Nguyên tố (${savedElements.length})`, `Elements (${savedElements.length})`)}
        </button>
        <button
          type="button"
          className={`seg-btn ${vaultTab === 'concepts' ? 'active' : ''}`}
          onClick={() => setVaultTab('concepts')}
        >
          {t(`Bài viết (${savedConcepts.length})`, `Articles (${savedConcepts.length})`)}
        </button>
      </div>

      {vaultTab === 'elements' ? (
        savedElements.length === 0 ? (
          <div className="surface-card">
            <p className="body-md">
              {t(
                'Bạn chưa lưu hoặc ghi chú nguyên tố nào. Hãy mở Bảng tuần hoàn, chọn một nguyên tố bất kỳ và nhấn Lưu trang này.',
                'No saved elements yet. Open the Periodic Table, select any element, and click Save page.'
              )}
            </p>
          </div>
        ) : (
          <div className="vault-items-grid">
            {savedElements.map((el) => {
              const rec = elementRecords[el.number];
              return (
                <div key={el.number} className="surface-card vault-item">
                  <div className="vault-item-head">
                    <div className="vault-item-title">
                      <span
                        className="mono"
                        style={{ color: 'var(--colors-primary)', fontWeight: 600 }}
                      >
                        {el.symbol}
                      </span>
                      <strong>{lang === 'en' ? el.nameEn : el.nameVi}</strong>
                      <span className="caption mono">Z={el.number}</span>
                    </div>
                  </div>
                  {rec.note.trim() && (
                    <p className="body-sm vault-note">{rec.note}</p>
                  )}
                  <button
                    type="button"
                    className="btn-ghost accent"
                    style={{ marginTop: '12px', paddingLeft: 0, alignSelf: 'flex-start' }}
                    onClick={() => onInspectElement(el)}
                  >
                    {t('Mở chi tiết →', 'Open details →')}
                  </button>
                </div>
              );
            })}
          </div>
        )
      ) : savedConcepts.length === 0 ? (
        <div className="surface-card">
          <p className="body-md">
            {t(
              'Chưa có bài viết nào được lưu. Khám phá mục Kiến thức cốt lõi để lưu lại các chủ đề bạn quan tâm.',
              'No saved articles yet. Explore Core Concepts to bookmark topics you want to revisit.'
            )}
          </p>
        </div>
      ) : (
        <div className="vault-items-grid">
          {savedConcepts.map((c) => {
            const rec = conceptRecords[c.id];
            return (
              <div key={c.id} className="surface-card vault-item">
                <span className="caption mono">
                  {lang === 'en' ? c.eyebrowEn : c.eyebrow}
                </span>
                <h3 className="display-sm" style={{ marginTop: '6px' }}>
                  {lang === 'en' ? c.titleEn : c.title}
                </h3>
                {rec.note.trim() && (
                  <p className="body-sm vault-note">{rec.note}</p>
                )}
                <button
                  type="button"
                  className="btn-ghost accent"
                  style={{ marginTop: '12px', paddingLeft: 0, alignSelf: 'flex-start' }}
                  onClick={onGoToConcepts}
                >
                  {t('Đọc lại bài →', 'Read article →')}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
