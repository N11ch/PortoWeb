import { useEffect } from 'react';
import { CV_PDF_URL } from '../utils/cvHost';

export default function CvModal({ isOpen, onClose, isDarkMode, currentPalette }) {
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

  const primary = currentPalette?.primary || '#e07a5f';
  const secondary = currentPalette?.secondary || '#81b29a';
  const borderHex = isDarkMode ? '#1a1c23' : '#2b2d42';

  return (
    <div
      className="fixed inset-0 z-[60] flex flex-col p-3 sm:p-5 bg-[#2b2d42]/85 backdrop-blur-md"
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
          className={`flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3 sm:py-4 border-b-3 ${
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
                Private CV Link
              </p>
            </div>
          </div>

          {/* Right Controls */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
            <a
              href={CV_PDF_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`px-3 py-2 rounded-xl border-2 font-mono text-xs font-bold transition-transform hover:-translate-y-0.5 ${
                isDarkMode
                  ? 'bg-[#313543] text-white border-[#1a1c23] shadow-[3px_3px_0px_#1a1c23]'
                  : 'bg-[#fffdf9] text-[#2b2d42] border-[#2b2d42] shadow-[3px_3px_0px_#2b2d42]'
              }`}
            >
              Open Tab
            </a>

            <a
              href={CV_PDF_URL}
              download="Nicholas-Kenji-CV.pdf"
              style={{ backgroundColor: secondary, borderColor: borderHex }}
              className="px-3 py-2 rounded-xl border-2 font-mono text-xs font-bold text-white shadow-[3px_3px_0px_#2b2d42] transition-transform hover:-translate-y-0.5"
            >
              Download PDF
            </a>

            <button
              type="button"
              onClick={onClose}
              style={{ backgroundColor: primary }}
              className="px-4 py-2 rounded-xl border-2 border-[#2b2d42] font-mono text-xs font-black uppercase tracking-wider text-white shadow-[3px_3px_0px_#2b2d42] transition-transform hover:-translate-y-0.5 cursor-pointer"
            >
              View Portfolio →
            </button>
          </div>
        </div>

        {/* PDF Viewer Area */}
        <div className="relative flex-1 w-full bg-[#1a1c23] overflow-hidden">
          <iframe
            src={`${CV_PDF_URL}#view=FitH`}
            title="Nicholas Kenji CV"
            className="w-full h-full border-0"
          />

          {/* Mobile / Fallback helper bar at bottom for browsers that restrict inline PDFs */}
          <div
            className={`sm:hidden absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 px-3 py-2 rounded-xl border-2 text-xs font-mono ${
              isDarkMode
                ? 'bg-[#232630]/95 text-slate-200 border-[#1a1c23]'
                : 'bg-[#fffdf9]/95 text-[#2b2d42] border-[#2b2d42]'
            }`}
          >
            <span>PDF not displaying?</span>
            <a
              href={CV_PDF_URL}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: primary }}
              className="font-bold underline"
            >
              Open PDF directly
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
