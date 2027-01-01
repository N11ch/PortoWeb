import { useState, useEffect } from 'react';

export default function ProjectModal({ project, onClose }) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [deviceFrame, setDeviceFrame] = useState(project?.defaultFrame || 'desktop');
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (isLightboxOpen) setIsLightboxOpen(false);
        else onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isLightboxOpen, onClose]);

  if (!project) return null;

  const nextImage = () =>
    setActiveImageIndex((prev) => (prev + 1) % project.galleryImages.length);
  const prevImage = () =>
    setActiveImageIndex(
      (prev) => (prev - 1 + project.galleryImages.length) % project.galleryImages.length
    );

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-8 bg-[#0c1824]/75 backdrop-blur-md overflow-y-auto"
    >
      {/* Modal Washi Folio Container */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-5xl washi-sheet rounded-3xl p-5 sm:p-8 max-h-[92vh] overflow-y-auto"
      >
        {/* Top Bar: Badges on Left, Close Button on Right */}
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`px-3 py-1 rounded-md font-mono-jp text-xs font-bold uppercase tracking-wider ${
                project.category === 'individual'
                  ? 'bg-[var(--prussian)] text-[var(--washi-surface)]'
                  : 'bg-[var(--vermilion)] text-[#fbf7ee]'
              }`}
            >
              {project.category === 'individual' ? 'Individual Project' : 'Team Project'}
            </span>

            {project.category === 'group' && (
              <>
                <span className="px-3 py-1 rounded-md washi-inset font-mono-jp text-xs font-semibold text-[var(--sumi)]">
                  Team: {project.teamSize} Members
                </span>
                {project.contributionPercentage && (
                  <span className="px-3 py-1 rounded-md bg-[var(--gold)]/20 border border-[var(--gold)]/40 font-mono-jp text-xs font-bold text-[var(--sumi)]">
                    Contribution: {project.contributionPercentage}%
                  </span>
                )}
              </>
            )}

            {project.status && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md washi-inset font-mono-jp text-xs font-semibold text-[var(--vermilion)]">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--vermilion)] animate-pulse" />
                {project.status}
              </span>
            )}
          </div>

          <button
            onClick={onClose}
            className="washi-btn shrink-0 ml-auto px-3.5 py-2 rounded-xl bg-[var(--vermilion)] text-white font-mono-jp text-xs font-bold uppercase tracking-wider cursor-pointer"
          >
            Close [ESC]
          </button>
        </div>

        {/* Title & Tagline */}
        <div className="mb-6 space-y-2">
          <h2 className="font-serif-jp text-2xl sm:text-4xl font-extrabold text-[var(--sumi)] tracking-tight">
            {project.title}
          </h2>
          <p className="text-sm sm:text-base text-[var(--sumi-muted)] leading-relaxed">
            {project.tagline}
          </p>
        </div>

        {/* Gallery Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4 font-mono-jp text-xs">
          <div className="flex items-center gap-2">
            <span className="uppercase tracking-wider font-bold text-[var(--sumi-muted)]">
              Frame:
            </span>
            {['desktop', 'mobile'].map((mode) => (
              <button
                key={mode}
                onClick={() => setDeviceFrame(mode)}
                className={`px-3 py-1.5 rounded-lg font-bold uppercase cursor-pointer transition-all ${
                  deviceFrame === mode
                    ? 'bg-[var(--prussian)] text-[var(--washi-surface)]'
                    : 'bg-[var(--washi-mid)] text-[var(--sumi-muted)] hover:text-[var(--sumi)]'
                }`}
              >
                {mode}
              </button>
            ))}
          </div>

          <button
            onClick={() => setIsLightboxOpen(true)}
            className="font-bold underline text-[var(--vermilion)] hover:text-[var(--prussian)] cursor-pointer"
          >
            Full Screen Lightbox
          </button>
        </div>

        {/* Gallery Viewer */}
        <div className="relative mb-6 flex justify-center">
          <div
            className={`relative transition-all duration-300 rounded-2xl overflow-hidden washi-inset bg-[#0c1824] ${
              deviceFrame === 'mobile'
                ? 'w-full max-w-[280px] sm:w-72 h-[440px] sm:h-[500px]'
                : 'w-full h-64 sm:h-96'
            }`}
          >
            <img
              src={project.galleryImages[activeImageIndex]}
              alt={`${project.title} screenshot ${activeImageIndex + 1}`}
              onClick={() => setIsLightboxOpen(true)}
              className="w-full h-full object-contain cursor-zoom-in"
            />

            {project.galleryImages.length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  aria-label="Previous image"
                  className="washi-btn absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[var(--washi-surface)]/95 text-[var(--sumi)] font-bold flex items-center justify-center cursor-pointer"
                >
                  &larr;
                </button>
                <button
                  onClick={nextImage}
                  aria-label="Next image"
                  className="washi-btn absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[var(--washi-surface)]/95 text-[var(--sumi)] font-bold flex items-center justify-center cursor-pointer"
                >
                  &rarr;
                </button>
              </>
            )}
          </div>
        </div>

        {/* Thumbnails */}
        {project.galleryImages.length > 1 && (
          <div className="flex gap-2.5 overflow-x-auto pb-2 mb-6 justify-center">
            {project.galleryImages.map((img, idx) => (
              <button
                key={img}
                onClick={() => setActiveImageIndex(idx)}
                className={`w-16 h-12 rounded-lg overflow-hidden border-2 shrink-0 transition-all cursor-pointer ${
                  idx === activeImageIndex
                    ? 'border-[var(--vermilion)] scale-105 shadow-md'
                    : 'border-transparent opacity-60 hover:opacity-100'
                }`}
              >
                <img src={img} alt={`Thumb ${idx + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}

        {/* Details Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="washi-inset rounded-2xl p-5 space-y-3">
            <h3 className="font-serif-jp text-lg font-bold text-[var(--sumi)]">
              Overview &amp; Problem
            </h3>
            <p className="text-sm text-[var(--sumi-muted)] leading-relaxed">{project.overview}</p>
            {project.problemStatement && (
              <p className="text-sm text-[var(--sumi-muted)] leading-relaxed pt-2 border-t border-[var(--paper-border)]">
                <strong className="text-[var(--sumi)]">Challenge:</strong> {project.problemStatement}
              </p>
            )}
          </div>

          <div className="washi-inset rounded-2xl p-5 space-y-3">
            <h3 className="font-serif-jp text-lg font-bold text-[var(--sumi)]">
              Role &amp; Technical Stack
            </h3>
            {project.roleDescription && (
              <p className="text-sm text-[var(--sumi-muted)] leading-relaxed">
                {project.roleDescription}
              </p>
            )}
            <div className="flex flex-wrap gap-1.5 pt-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-md bg-[var(--washi-surface)] border border-[var(--paper-border)] font-mono-jp text-[11px] font-semibold text-[var(--prussian)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Key Features */}
        {project.keyFeatures?.length > 0 && (
          <div className="washi-inset rounded-2xl p-5 mb-6">
            <h3 className="font-serif-jp text-lg font-bold text-[var(--sumi)] mb-3">
              Key Features &amp; Architecture
            </h3>
            <ul className="space-y-2.5">
              {project.keyFeatures.map((feat, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-[var(--sumi-muted)]">
                  <span className="mt-1.5 w-2 h-2 rounded-full bg-[var(--vermilion)] shrink-0" />
                  <span className="leading-relaxed">{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Action Links */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[var(--paper-border)]">
          {!project.githubUrl && (!project.liveUrl || project.liveUrl.includes('example.com')) ? (
            <span className="font-mono-jp text-xs text-[var(--sumi-muted)]">
              Private academic build &bull; Code &amp; walkthrough available on request
            </span>
          ) : (
            <span />
          )}

          <div className="flex flex-wrap items-center gap-3 ml-auto">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="washi-btn px-6 py-3 rounded-xl bg-[var(--prussian)] text-[var(--washi-surface)] font-mono-jp text-xs font-bold uppercase tracking-wider"
              >
                Source Code &rarr;
              </a>
            )}
            {project.liveUrl && !project.liveUrl.includes('example.com') && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="washi-btn px-6 py-3 rounded-xl bg-[var(--vermilion)] text-[#fbf7ee] font-mono-jp text-xs font-bold uppercase tracking-wider"
              >
                Live Demo &rarr;
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Full-Screen Lightbox */}
      {isLightboxOpen && (
        <div
          onClick={(e) => {
            e.stopPropagation();
            setIsLightboxOpen(false);
          }}
          className="fixed inset-0 z-[70] bg-[#07111a]/92 flex items-center justify-center p-4 cursor-zoom-out"
        >
          <img
            src={project.galleryImages[activeImageIndex]}
            alt="Full screen preview"
            className="max-w-full max-h-[90vh] object-contain rounded-xl shadow-2xl"
          />
        </div>
      )}
    </div>
  );
}
