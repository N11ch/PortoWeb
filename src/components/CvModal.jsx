import { useEffect, useState } from 'react';
import CvDocument from './CvDocument';
import Logo from './Logo';
import {
  CV_LANGUAGES,
  CV_VERSIONS,
  getCvPdfAsset,
  getInitialCvLanguage,
  getInitialCvVersion,
} from '../utils/cvHost';

export default function CvModal({ isOpen, onClose, isDarkMode }) {
  const [activeVersion, setActiveVersion] = useState(() => getInitialCvVersion());
  const [activeLang, setActiveLang] = useState(() => getInitialCvLanguage());

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const currentVersionMeta = CV_VERSIONS[activeVersion] || CV_VERSIONS.ats;
  const currentLangMeta = CV_LANGUAGES[activeLang] || CV_LANGUAGES.en;
  const pdfAsset = getCvPdfAsset(activeVersion, activeLang);

  return (
    <div
      className="fixed inset-0 z-[70] flex flex-col p-2.5 sm:p-5 bg-[#081626]/80 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Nicholas Kenji Curriculum Vitae"
    >
      <div className="flex flex-col w-full max-w-6xl mx-auto h-full rounded-2xl sm:rounded-3xl washi-sheet overflow-hidden">
        {/* Top Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-[var(--paper-border)] bg-[var(--washi-surface)] shrink-0">
          {/* Left Identity with Origami NK Logo */}
          <div className="flex items-center gap-3">
            <Logo isDarkMode={isDarkMode} className="w-9 h-9 shrink-0" />
            <div>
              <h1 className="font-serif-jp font-bold text-sm sm:text-base tracking-tight leading-tight text-[var(--sumi)]">
                Nicholas Kenji Curriculum Vitae
              </h1>
              <p className="font-mono-jp text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-[var(--vermilion)]">
                {currentVersionMeta.title[activeLang]} &bull; {currentLangMeta.fullName}
              </p>
            </div>
          </div>

          {/* Right Controls */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
            {/* Version Switcher (ATS vs Creative) */}
            <div
              role="group"
              aria-label="Select CV Version"
              className="inline-flex items-center p-1 rounded-full washi-inset"
            >
              {Object.values(CV_VERSIONS).map((ver) => {
                const isActive = activeVersion === ver.id;
                return (
                  <button
                    key={ver.id}
                    type="button"
                    onClick={() => setActiveVersion(ver.id)}
                    className={`px-3 py-1 rounded-full font-mono-jp text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[var(--prussian)] text-[var(--washi-surface)] shadow-sm'
                        : 'text-[var(--sumi-muted)] hover:text-[var(--sumi)]'
                    }`}
                  >
                    {ver.label}
                  </button>
                );
              })}
            </div>

            {/* Language Switcher (EN vs ID) */}
            <div
              role="group"
              aria-label="Select CV Language"
              className="inline-flex items-center p-1 rounded-full washi-inset"
            >
              {Object.values(CV_LANGUAGES).map((language) => {
                const isActive = activeLang === language.id;
                return (
                  <button
                    key={language.id}
                    type="button"
                    onClick={() => setActiveLang(language.id)}
                    className={`px-2.5 py-1 rounded-full font-mono-jp text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[var(--indigo)] text-white shadow-sm'
                        : 'text-[var(--sumi-muted)] hover:text-[var(--sumi)]'
                    }`}
                  >
                    {language.label}
                  </button>
                );
              })}
            </div>

            {/* Download PDF */}
            <a
              href={pdfAsset.url}
              download={pdfAsset.downloadName}
              className="washi-btn px-3.5 py-2 rounded-xl bg-[var(--prussian)] text-[var(--washi-surface)] font-mono-jp text-xs font-bold uppercase tracking-wider"
            >
              Download PDF
            </a>

            {/* View Portfolio */}
            <button
              type="button"
              onClick={onClose}
              className="washi-btn px-3.5 sm:px-4 py-2 rounded-xl bg-[var(--vermilion)] hover:bg-[var(--vermilion-dark)] text-white font-mono-jp text-xs font-bold uppercase tracking-wider cursor-pointer"
            >
              {activeLang === 'id' ? 'Lihat Portofolio →' : 'View Portfolio →'}
            </button>
          </div>
        </div>

        {/* Live Web CV Document Canvas */}
        <div
          className={`flex-1 w-full overflow-y-auto px-3 py-5 sm:px-6 sm:py-8 seigaiha-bg ${
            isDarkMode ? 'bg-[#081626]' : 'bg-[#dce8f2]'
          }`}
        >
          <CvDocument version={activeVersion} lang={activeLang} />
        </div>
      </div>
    </div>
  );
}
