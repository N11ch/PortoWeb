import { useEffect, useState } from 'react';
import CvDocument from './CvDocument';
import {
  CV_LANGUAGES,
  CV_VERSIONS,
  getCvPdfAsset,
  getInitialCvLanguage,
  getInitialCvVersion,
} from '../utils/cvHost';

export default function CvModal({ isOpen, onClose, isDarkMode, currentPalette }) {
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

  const primary = currentPalette?.primary || '#e07a5f';
  const secondary = currentPalette?.secondary || '#81b29a';
  const borderHex = isDarkMode ? '#1a1c23' : '#2b2d42';

  return (
    <div
      className="fixed inset-0 z-[60] flex flex-col p-2.5 sm:p-5 bg-[#2b2d42]/85 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Nicholas Kenji Curriculum Vitae"
    >
      <div
        className={`flex flex-col w-full max-w-6xl mx-auto h-full rounded-2xl sm:rounded-3xl border-3 sm:border-4 overflow-hidden transition-colors ${
          isDarkMode
            ? 'bg-[#313543] border-[#1a1c23] text-white shadow-[8px_8px_0px_#1a1c23]'
            : 'bg-[#fffdf9] border-[#2b2d42] text-[#2b2d42] shadow-[8px_8px_0px_#2b2d42]'
        }`}
      >
        {/* Top Action Bar */}
        <div
          className={`flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3 sm:py-4 border-b-3 shrink-0 ${
            isDarkMode ? 'border-[#1a1c23] bg-[#232630]' : 'border-[#2b2d42] bg-[#f8f4ee]'
          }`}
        >
          {/* Left Identity */}
          <div className="flex items-center gap-3">
            <div
              style={{ backgroundColor: primary }}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center font-mono font-black text-base text-white border-2 border-[#2b2d42] shadow-[3px_3px_0px_#2b2d42] shrink-0"
            >
              NK
            </div>
            <div>
              <h1 className="font-extrabold text-sm sm:text-base tracking-tight leading-tight">
                Nicholas Kenji — Curriculum Vitae
              </h1>
              <p
                style={{ color: primary }}
                className="font-mono text-[10px] sm:text-xs font-bold uppercase tracking-wider"
              >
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
              className={`inline-flex items-center p-1 rounded-xl border-2 ${
                isDarkMode
                  ? 'bg-[#1a1c23] border-[#3d4254]'
                  : 'bg-[#ede5d8] border-[#2b2d42]'
              }`}
            >
              {Object.values(CV_VERSIONS).map((ver) => {
                const isActive = activeVersion === ver.id;
                return (
                  <button
                    key={ver.id}
                    type="button"
                    onClick={() => setActiveVersion(ver.id)}
                    style={
                      isActive
                        ? { backgroundColor: primary, borderColor: borderHex }
                        : undefined
                    }
                    className={`px-2.5 sm:px-3 py-1 rounded-lg font-mono text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                      isActive
                        ? 'text-white border-2 shadow-[2px_2px_0px_#2b2d42]'
                        : isDarkMode
                          ? 'text-slate-300 hover:text-white border-2 border-transparent'
                          : 'text-[#2b2d42] hover:text-black border-2 border-transparent'
                    }`}
                  >
                    {ver.label}
                  </button>
                );
              })}
            </div>

            {/* Language Switcher (EN default vs ID) */}
            <div
              role="group"
              aria-label="Select CV Language"
              className={`inline-flex items-center p-1 rounded-xl border-2 ${
                isDarkMode
                  ? 'bg-[#1a1c23] border-[#3d4254]'
                  : 'bg-[#ede5d8] border-[#2b2d42]'
              }`}
            >
              {Object.values(CV_LANGUAGES).map((language) => {
                const isActive = activeLang === language.id;
                return (
                  <button
                    key={language.id}
                    type="button"
                    onClick={() => setActiveLang(language.id)}
                    style={
                      isActive
                        ? { backgroundColor: secondary, borderColor: borderHex }
                        : undefined
                    }
                    className={`px-2.5 py-1 rounded-lg font-mono text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                      isActive
                        ? 'text-white border-2 shadow-[2px_2px_0px_#2b2d42]'
                        : isDarkMode
                          ? 'text-slate-300 hover:text-white border-2 border-transparent'
                          : 'text-[#2b2d42] hover:text-black border-2 border-transparent'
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
              style={{ backgroundColor: secondary, borderColor: borderHex }}
              className="px-3 py-2 rounded-xl border-2 font-mono text-xs font-bold text-white shadow-[3px_3px_0px_#2b2d42] transition-transform hover:-translate-y-0.5"
            >
              Download PDF
            </a>

            {/* View Portfolio */}
            <button
              type="button"
              onClick={onClose}
              style={{ backgroundColor: primary }}
              className="px-3.5 sm:px-4 py-2 rounded-xl border-2 border-[#2b2d42] font-mono text-xs font-black uppercase tracking-wider text-white shadow-[3px_3px_0px_#2b2d42] transition-transform hover:-translate-y-0.5 cursor-pointer"
            >
              {activeLang === 'id' ? 'Lihat Portofolio →' : 'View Portfolio →'}
            </button>
          </div>
        </div>

        {/* Live Web CV Document Canvas */}
        <div
          className={`flex-1 w-full overflow-y-auto px-3 py-5 sm:px-6 sm:py-8 ${
            isDarkMode ? 'bg-[#1a1c23]' : 'bg-[#e9e2d6]'
          }`}
        >
          <CvDocument version={activeVersion} lang={activeLang} />
        </div>
      </div>
    </div>
  );
}
