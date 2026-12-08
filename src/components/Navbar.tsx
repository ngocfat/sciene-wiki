import { useState } from 'react';
import { Menu, X, Volume2, VolumeX } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { cosmicAudio } from '../utils/cosmicAudio';

export type ActiveTab = 'home' | 'periodic' | 'concepts' | 'vault';

interface NavbarProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  savedCount: number;
}

export function Navbar({ activeTab, onSelectTab, savedCount }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [audioOn, setAudioOn] = useState(false);
  const [volume, setVolume] = useState(() => cosmicAudio.getVolume());
  const { lang, setLang, t } = useLanguage();

  const navItems: { id: ActiveTab; label: string }[] = [
    { id: 'home', label: t('Thế giới Khoa học', 'World of Science') },
    { id: 'periodic', label: t('Bảng tuần hoàn', 'Periodic Table') },
    { id: 'concepts', label: t('Kiến thức cốt lõi', 'Core Concepts') },
    {
      id: 'vault',
      label:
        savedCount > 0
          ? t(`Đã lưu (${savedCount})`, `Saved (${savedCount})`)
          : t('Đã lưu', 'Saved')
    }
  ];

  const handleNav = (id: ActiveTab) => {
    onSelectTab(id);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleCosmicAudio = async () => {
    if (audioOn) {
      cosmicAudio.stop();
      setAudioOn(false);
    } else {
      await cosmicAudio.start();
      setAudioOn(true);
    }
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <button
          type="button"
          className="navbar-brand"
          onClick={() => handleNav('home')}
        >
          <span className="brand-dot" aria-hidden="true" />
          <span className="brand-name">ScieneWiki</span>
        </button>

        <nav className="navbar-links" aria-label="Main navigation">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`nav-link-btn ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => handleNav(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="navbar-actions">
          {/* Cosmic Void Ambient Sound Control */}
          <div className="audio-control-group">
            <button
              type="button"
              className={`btn-secondary audio-toggle-btn ${audioOn ? 'active' : ''}`}
              onClick={toggleCosmicAudio}
              title={t(
                'Bật/tắt âm thanh nền vũ trụ hư vô',
                'Toggle cosmic void ambient sound'
              )}
              aria-label={t('Âm thanh vũ trụ', 'Space audio')}
            >
              {audioOn ? <Volume2 size={14} /> : <VolumeX size={14} />}
              <span className="audio-label">
                {audioOn ? t('Vũ trụ: Bật', 'Void: On') : t('Âm thanh', 'Space')}
              </span>
            </button>
            {audioOn && (
              <input
                type="range"
                min={0.05}
                max={0.8}
                step={0.01}
                value={volume}
                onChange={(e) => {
                  const v = Number(e.target.value);
                  setVolume(v);
                  cosmicAudio.setVolume(v);
                }}
                className="audio-volume-slider"
                aria-label="Volume"
              />
            )}
          </div>

          <div className="segmented-tabs" role="group" aria-label="Language switcher">
            <button
              type="button"
              className={`seg-btn mono ${lang === 'vi' ? 'active' : ''}`}
              onClick={() => setLang('vi')}
              title="Giao diện Tiếng Việt"
            >
              VI
            </button>
            <button
              type="button"
              className={`seg-btn mono ${lang === 'en' ? 'active' : ''}`}
              onClick={() => setLang('en')}
              title="English mode"
            >
              EN
            </button>
          </div>

          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="mobile-drawer">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`mobile-nav-item ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => handleNav(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
