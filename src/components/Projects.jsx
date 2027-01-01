import { useState } from 'react';
import { projectsData } from '../data/projects';
import ScrollReveal from './ScrollReveal';

function ContributionRing({ percentage, isSolo }) {
  const pct = isSolo ? 100 : percentage || 50;
  const r = 16;
  const circ = 2 * Math.PI * r;
  const offset = circ - (pct / 100) * circ;

  return (
    <div className="flex items-center gap-2 shrink-0" title={isSolo ? '100% Solo Build' : `${pct}% Team Contribution`}>
      <svg viewBox="0 0 40 40" className="w-9 h-9 -rotate-90">
        <circle
          cx="20"
          cy="20"
          r={r}
          fill="none"
          stroke="var(--washi-mid)"
          strokeWidth="3.5"
        />
        <circle
          cx="20"
          cy="20"
          r={r}
          fill="none"
          stroke={isSolo ? 'var(--indigo)' : 'var(--vermilion)'}
          strokeWidth="3.5"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
      </svg>
      <div className="font-mono-jp leading-tight">
        <span className="block text-[11px] font-extrabold text-[var(--sumi)]">{pct}%</span>
        <span className="block text-[9px] uppercase text-[var(--sumi-muted)]">
          {isSolo ? 'Solo' : 'Share'}
        </span>
      </div>
    </div>
  );
}

function ProjectTiltCard({ project, onSelectProject }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, x: 50, y: 50, hovering: false });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * 6; // subtle max ±3deg
    const rx = (0.5 - py) * 6;
    setTilt({
      rx,
      ry,
      x: Math.round(px * 100),
      y: Math.round(py * 100),
      hovering: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, x: 50, y: 50, hovering: false });
  };

  return (
    <article
      onClick={() => onSelectProject(project)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        '--sheen-x': `${tilt.x}%`,
        '--sheen-y': `${tilt.y}%`,
        transform: tilt.hovering
          ? `perspective(900px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg) translateY(-4px)`
          : 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)',
      }}
      className="group h-full flex flex-col washi-sheet washi-card-tilt rounded-2xl overflow-hidden cursor-pointer"
    >
      {/* Subtle Paper Light Sheen */}
      <div className="washi-card-sheen" aria-hidden="true" />

      {/* Cover Image */}
      <div className="relative aspect-[16/10] overflow-hidden bg-[var(--washi-mid)]">
        <img
          src={project.coverImage}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#081c31]/65 via-transparent to-transparent" />

        <div className="absolute top-3 left-3 flex items-center gap-1.5">
          <span
            className={`px-2.5 py-1 rounded-md font-mono-jp text-[10px] font-bold uppercase tracking-wider ${
              project.category === 'individual'
                ? 'bg-[#0e2a47]/92 text-white'
                : 'bg-[#d13b2e]/92 text-white'
            }`}
          >
            {project.category === 'individual' ? 'Solo' : `Team • ${project.teamSize}`}
          </span>
          {project.status && (
            <span className="px-2 py-1 rounded-md font-mono-jp text-[10px] font-bold bg-white/94 text-[#0e2a47]">
              Prototype
            </span>
          )}
        </div>
      </div>

      {/* Body */}
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-serif-jp text-lg font-bold text-[var(--sumi)] group-hover:text-[var(--vermilion)] transition-colors leading-snug">
            {project.title}
          </h3>
          <ContributionRing
            percentage={project.contributionPercentage}
            isSolo={project.category === 'individual'}
          />
        </div>

        <p className="text-xs sm:text-sm text-[var(--sumi-muted)] mt-2.5 leading-relaxed line-clamp-2 flex-1">
          {project.tagline}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 rounded-md text-[10px] font-mono-jp font-semibold bg-[var(--washi-mid)] text-[var(--prussian)]"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 4 && (
            <span className="px-1.5 py-0.5 text-[10px] font-mono-jp text-[var(--sumi-muted)]">
              +{project.technologies.length - 4}
            </span>
          )}
        </div>

        <div className="mt-4 pt-3.5 border-t border-[var(--paper-border)] flex items-center justify-between font-mono-jp text-xs">
          <span className="font-bold text-[var(--vermilion)] group-hover:translate-x-1 transition-transform">
            Open Details &rarr;
          </span>
          <span className="text-[11px] text-[var(--sumi-muted)]">
            {project.galleryImages.length} {project.galleryImages.length === 1 ? 'screen' : 'screens'}
          </span>
        </div>
      </div>
    </article>
  );
}

export default function Projects({
  onSelectProject,
  selectedSkillFilter,
  onClearSkillFilter,
}) {
  const [activeTab, setActiveTab] = useState('all');

  const filteredProjects = projectsData.filter((project) => {
    const matchesTab = activeTab === 'all' || project.category === activeTab;
    if (!matchesTab) return false;
    if (!selectedSkillFilter) return true;
    const norm = selectedSkillFilter.toLowerCase();
    return project.technologies.some(
      (tech) =>
        tech.toLowerCase().includes(norm) ||
        norm.includes(tech.toLowerCase()) ||
        (norm.includes('node') && tech.toLowerCase().includes('node')) ||
        (norm.includes('postgres') && tech.toLowerCase().includes('postgres'))
    );
  });

  const tabs = [
    { id: 'all', label: 'All', count: projectsData.length },
    {
      id: 'individual',
      label: 'Solo',
      count: projectsData.filter((p) => p.category === 'individual').length,
    },
    {
      id: 'group',
      label: 'Team',
      count: projectsData.filter((p) => p.category === 'group').length,
    },
  ];

  return (
    <section
      id="projects"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 overflow-hidden z-10"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header & Tabs */}
        <ScrollReveal direction="up" delay={60}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="space-y-2.5">
              <div className="inline-flex items-center gap-2.5 px-3 py-1 rounded-full bg-[var(--washi-surface)]/85 backdrop-blur-sm border border-[var(--paper-border)]">
                <span className="font-mono-jp text-xs font-bold text-[var(--vermilion)]">03</span>
                <span className="font-mono-jp text-xs uppercase tracking-[0.22em] text-[var(--prussian)] font-bold">
                  Selected Works
                </span>
              </div>
              <h2 className="font-serif-jp text-3xl sm:text-5xl font-extrabold tracking-tight text-white drop-shadow-[0_2px_10px_rgba(8,26,46,0.28)]">
                Featured Projects
              </h2>
            </div>

            <div className="washi-inset p-1 rounded-xl inline-flex gap-1 self-start md:self-auto">
              {tabs.map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-4 py-2 rounded-lg font-mono-jp text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                      active
                        ? 'bg-[var(--prussian)] text-[var(--washi-surface)] shadow-sm'
                        : 'text-[var(--sumi-muted)] hover:text-[var(--sumi)]'
                    }`}
                  >
                    {tab.label} ({tab.count})
                  </button>
                );
              })}
            </div>
          </div>
        </ScrollReveal>

        {/* Active Skill Filter */}
        {selectedSkillFilter && (
          <div className="mb-8 flex items-center gap-3 washi-sheet rounded-xl px-4 py-2.5 w-fit">
            <span className="font-mono-jp text-xs text-[var(--sumi-muted)]">Skill:</span>
            <span className="px-2.5 py-0.5 rounded-md bg-[var(--vermilion)] text-white font-mono-jp text-xs font-bold">
              {selectedSkillFilter}
            </span>
            <button
              onClick={onClearSkillFilter}
              className="font-mono-jp text-xs font-bold underline text-[var(--prussian)] hover:text-[var(--vermilion)] cursor-pointer"
            >
              Clear
            </button>
          </div>
        )}

        {/* Project Cards Grid */}
        {filteredProjects.length === 0 ? (
          <div className="washi-sheet rounded-2xl p-10 text-center space-y-4">
            <p className="font-serif-jp text-xl font-bold text-[var(--sumi)]">
              No projects match &ldquo;{selectedSkillFilter}&rdquo;.
            </p>
            <button
              onClick={() => {
                setActiveTab('all');
                onClearSkillFilter();
              }}
              className="washi-btn px-5 py-2.5 rounded-xl bg-[var(--vermilion)] text-white font-mono-jp text-xs font-bold uppercase tracking-wider cursor-pointer"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredProjects.map((project, idx) => (
              <ScrollReveal key={project.id} direction="up" delay={idx * 90}>
                <ProjectTiltCard
                  project={project}
                  onSelectProject={onSelectProject}
                />
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
