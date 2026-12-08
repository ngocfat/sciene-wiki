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
    a.download = `scienewiki-saved-${new Date().toISOString().slice(0, 10)}.json`;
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
        ? 'Đã khôi phục dữ liệu đã lưu thành công.'
        : 'Tệp JSON không hợp lệ, vui lòng kiểm tra lại.'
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
            {t('Xuất sao lưu (.json)', 'Export backup (.json)')}
          </button>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => fileInputRef.current?.click()}
          >
            {t('Nhập sao lưu', 'Import backup')}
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
              Bạn chưa lưu hoặc ghi chú nguyên tố nào. Mở <strong>Bảng tuần hoàn</strong>, chọn một nguyên tố bất kỳ và nhấn <strong>Lưu mục này</strong>.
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
                    Mở chi tiết →
                  </button>
                </div>
              );
            })}
          </div>
        )
      ) : savedConcepts.length === 0 ? (
        <div className="surface-card">
          <p className="body-md">
            Chưa có bài viết nào được lưu. Khám phá mục <strong>Kiến thức cốt lõi</strong> để lưu lại các chủ đề bạn quan tâm.
          </p>
        </div>
      ) : (
        <div className="vault-items-grid">
          {savedConcepts.map((c) => {
            const rec = conceptRecords[c.id];
            return (
              <div key={c.id} className="surface-card vault-item">
                <span className="caption mono">{c.eyebrow}</span>
                <h3 className="display-sm" style={{ marginTop: '6px' }}>
                  {c.title}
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
                  Đọc lại bài →
                </button>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
