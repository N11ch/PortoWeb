import { useState } from 'react';
import { skillsData } from '../data/projects';
import ScrollReveal from './ScrollReveal';
import profilePic from '../assets/PP_Kacamata.jpg';

const radarAxes = [
  { label: 'Frontend', value: 92, category: 'Frontend' },
  { label: 'Backend', value: 88, category: 'Backend & Database' },
  { label: 'Database', value: 84, category: 'Backend & Database' },
  { label: 'Mobile', value: 76, category: 'Mobile' },
  { label: 'CS Core', value: 82, category: 'Languages' },
];

const domainBars = [
  { label: 'React / TypeScript / Tailwind', pct: 92, color: '#0e2a47', filter: 'React' },
  { label: 'NestJS / Node.js / Express', pct: 88, color: '#1c4e7a', filter: 'NestJS' },
  { label: 'PostgreSQL / Prisma / MySQL', pct: 85, color: '#2e6a9e', filter: 'PostgreSQL / Supabase' },
  { label: 'Flutter / Kotlin Mobile', pct: 76, color: '#d13b2e', filter: 'Flutter' },
];

function polarToCartesian(cx, cy, r, angleDeg) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

export default function About({ isDarkMode, onSelectSkillFilter, selectedSkill }) {
  const [hoveredAxis, setHoveredAxis] = useState(null);
  const categories = ['All', 'Frontend', 'Backend & Database', 'Mobile', 'Languages', 'AI & Tools'];
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredSkills =
    activeCategory === 'All'
      ? skillsData
      : skillsData.filter((s) => s.category === activeCategory);

  const handleSkillClick = (skillName) => {
    onSelectSkillFilter(skillName === selectedSkill ? null : skillName);
    const projSection = document.getElementById('projects');
    if (projSection) projSection.scrollIntoView({ behavior: 'smooth' });
  };

  // Radar SVG geometry
  const cx = 150;
  const cy = 145;
  const maxR = 96;
  const levels = [0.25, 0.5, 0.75, 1];
  const step = 360 / radarAxes.length;

  const dataPoints = radarAxes
    .map((axis, i) => {
      const p = polarToCartesian(cx, cy, (axis.value / 100) * maxR, i * step);
      return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <section
      id="about"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 overflow-hidden z-10"
    >
      <div className="max-w-7xl mx-auto relative z-10 space-y-10">
        {/* Section Header */}
        <ScrollReveal direction="up" delay={60}>
          <div className="space-y-6">
            <div className="space-y-2.5">
              <div className="inline-flex items-center gap-2.5 px-3 py-1 rounded-full bg-[var(--washi-surface)]/85 backdrop-blur-sm border border-[var(--paper-border)]">
                <span className="font-mono-jp text-xs font-bold text-[var(--vermilion)]">02</span>
                <span className="font-mono-jp text-xs uppercase tracking-[0.22em] text-[var(--prussian)] font-bold">
                  Profile &amp; Capabilities
                </span>
              </div>
              <h2 className="font-serif-jp text-3xl sm:text-5xl font-extrabold tracking-tight text-white drop-shadow-[0_2px_10px_rgba(8,26,46,0.28)]">
                About &amp; Stack
              </h2>
            </div>

            {/* Short Personal Introduction */}
            <div className="washi-sheet rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-5">
              <img
                src={profilePic}
                alt="Nicholas Kenji"
                className="w-16 h-16 rounded-2xl object-cover object-top shrink-0 border border-[var(--paper-border)]"
              />
              <div className="space-y-1.5">
                <h3 className="font-serif-jp text-lg sm:text-xl font-bold text-[var(--sumi)]">
                  Hi, I&rsquo;m Nicholas Kenji Angesti
                </h3>
                <p className="text-sm sm:text-[15px] text-[var(--sumi-muted)] leading-relaxed">
                  I am a 5th semester Computer Science student at BINUS University who loves turning ideas into practical digital products. I mainly focus on Full Stack Web Development with React, TypeScript, NestJS, and PostgreSQL, while also exploring mobile apps in Flutter and Kotlin. I enjoy writing clean code, learning quickly, and collaborating with teams to build software that feels great to use.
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Visual Data Row: Engineering Radar Chart + Stack Proficiency Bars */}
        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: 5-Axis Engineering Radar Chart (5 cols) */}
          <div className="lg:col-span-5 flex flex-col">
            <ScrollReveal direction="left" delay={100} className="h-full">
            <div className="h-full washi-sheet rounded-2xl p-6 flex flex-col justify-between">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <span className="font-mono-jp text-[10px] uppercase tracking-[0.22em] text-[var(--vermilion)] font-bold">
                    Capability Map
                  </span>
                  <h3 className="font-serif-jp text-xl font-bold text-[var(--sumi)]">
                    Engineering Radar
                  </h3>
                </div>
                <span className="font-mono-jp text-[11px] font-bold text-[var(--indigo)]">
                  {hoveredAxis !== null
                    ? `${radarAxes[hoveredAxis].label}: ${radarAxes[hoveredAxis].value}%`
                    : 'Hover nodes'}
                </span>
              </div>

              <div className="flex items-center justify-center my-2">
                <svg viewBox="0 0 300 285" className="w-full max-w-[300px] h-auto overflow-visible">
                  {/* Concentric pentagon grid rings */}
                  {levels.map((lvl) => {
                    const pts = radarAxes
                      .map((_, i) => {
                        const p = polarToCartesian(cx, cy, maxR * lvl, i * step);
                        return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
                      })
                      .join(' ');
                    return (
                      <polygon
                        key={lvl}
                        points={pts}
                        fill="none"
                        stroke={isDarkMode ? 'rgba(159,199,232,0.18)' : 'rgba(14,42,71,0.13)'}
                        strokeWidth="1"
                      />
                    );
                  })}

                  {/* Spokes */}
                  {radarAxes.map((_, i) => {
                    const p = polarToCartesian(cx, cy, maxR, i * step);
                    return (
                      <line
                        key={i}
                        x1={cx}
                        y1={cy}
                        x2={p.x}
                        y2={p.y}
                        stroke={isDarkMode ? 'rgba(159,199,232,0.16)' : 'rgba(14,42,71,0.12)'}
                        strokeWidth="1"
                      />
                    );
                  })}

                  {/* Filled Radar Polygon */}
                  <polygon
                    points={dataPoints}
                    fill={isDarkMode ? 'rgba(75,137,189,0.32)' : 'rgba(28,78,122,0.22)'}
                    stroke={isDarkMode ? '#74addb' : '#0e2a47'}
                    strokeWidth="2.2"
                  />

                  {/* Interactive Data Vertices & Labels */}
                  {radarAxes.map((axis, i) => {
                    const pt = polarToCartesian(cx, cy, (axis.value / 100) * maxR, i * step);
                    const lbl = polarToCartesian(cx, cy, maxR + 24, i * step);
                    const active = hoveredAxis === i;
                    return (
                      <g
                        key={axis.label}
                        className="cursor-pointer"
                        onMouseEnter={() => setHoveredAxis(i)}
                        onMouseLeave={() => setHoveredAxis(null)}
                        onClick={() => setActiveCategory(axis.category)}
                      >
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r={active ? 6.5 : 4.5}
                          fill={active ? '#d13b2e' : isDarkMode ? '#9fc7e8' : '#0e2a47'}
                          stroke={isDarkMode ? '#102338' : '#ffffff'}
                          strokeWidth="2"
                        />
                        <text
                          x={lbl.x}
                          y={lbl.y}
                          textAnchor="middle"
                          dominantBaseline="middle"
                          className="font-mono-jp text-[10px] font-bold uppercase"
                          fill={active ? '#d13b2e' : isDarkMode ? '#c5d7e8' : '#0e2a47'}
                        >
                          {axis.label}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-3 border-t border-[var(--paper-border)] text-center font-mono-jp">
                <div>
                  <span className="block text-base font-extrabold text-[var(--sumi)]">14</span>
                  <span className="text-[10px] text-[var(--sumi-muted)] uppercase">Tools</span>
                </div>
                <div>
                  <span className="block text-base font-extrabold text-[var(--indigo)]">5th</span>
                  <span className="text-[10px] text-[var(--sumi-muted)] uppercase">Semester</span>
                </div>
                <div>
                  <span className="block text-base font-extrabold text-[var(--vermilion)]">2028</span>
                  <span className="text-[10px] text-[var(--sumi-muted)] uppercase">Grad Year</span>
                </div>
              </div>
            </div>
            </ScrollReveal>
          </div>

          {/* Right: Visual Focus Bars + Interactive Filterable Stack Pills (7 cols) */}
          <div className="lg:col-span-7 flex flex-col">
            <ScrollReveal direction="right" delay={140} className="h-full">
            <div className="h-full washi-sheet rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-6">
              {/* Visual Proficiency Meter Chart */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <span className="font-mono-jp text-[10px] uppercase tracking-[0.22em] text-[var(--vermilion)] font-bold">
                      Core Focus
                    </span>
                    <h3 className="font-serif-jp text-xl font-bold text-[var(--sumi)]">
                      Domain Strength
                    </h3>
                  </div>
                  <span className="font-mono-jp text-[11px] text-[var(--sumi-muted)]">
                    Click bar to filter
                  </span>
                </div>

                <div className="space-y-3.5">
                  {domainBars.map((bar) => (
                    <button
                      key={bar.label}
                      onClick={() => handleSkillClick(bar.filter)}
                      className="w-full text-left group cursor-pointer"
                    >
                      <div className="flex items-center justify-between font-mono-jp text-xs mb-1.5">
                        <span className="font-bold text-[var(--sumi)] group-hover:text-[var(--vermilion)] transition-colors">
                          {bar.label}
                        </span>
                        <span className="font-bold text-[var(--indigo)]">{bar.pct}%</span>
                      </div>
                      <div className="h-2.5 rounded-full washi-inset overflow-hidden">
                        <div
                          style={{
                            width: `${bar.pct}%`,
                            backgroundColor: isDarkMode && bar.color === '#0e2a47' ? '#4b89bd' : bar.color,
                          }}
                          className="h-full rounded-full transition-all duration-500 group-hover:opacity-90"
                        />
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Compact Interactive Tech Chips */}
              <div className="pt-5 border-t border-[var(--paper-border)]">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="font-mono-jp text-[11px] font-bold uppercase tracking-wider text-[var(--sumi)]">
                    Tech Stack Filter
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={`px-2.5 py-1 rounded-md font-mono-jp text-[10px] font-bold transition-colors cursor-pointer ${
                          activeCategory === cat
                            ? 'bg-[var(--prussian)] text-[var(--washi-surface)]'
                            : 'bg-[var(--washi-mid)] text-[var(--sumi-muted)] hover:text-[var(--sumi)]'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {filteredSkills.map((skill) => {
                    const active = selectedSkill === skill.name;
                    return (
                      <button
                        key={skill.name}
                        onClick={() => handleSkillClick(skill.name)}
                        className={`px-3 py-1.5 rounded-lg font-mono-jp text-xs font-semibold transition-all cursor-pointer border ${
                          active
                            ? 'bg-[var(--vermilion)] text-white border-[var(--vermilion-dark)]'
                            : 'bg-[var(--washi-mid)] text-[var(--sumi)] border-[var(--paper-border)] hover:border-[var(--indigo)]'
                        }`}
                      >
                        {skill.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
            </ScrollReveal>
          </div>
        </div>

        {/* Visual Horizontal Education Journey Track (Replaces nested text cards) */}
        <ScrollReveal direction="up" delay={180}>
          <div className="washi-sheet rounded-2xl p-6 sm:p-7">
            <div className="flex items-center justify-between mb-6">
              <span className="font-mono-jp text-xs font-bold uppercase tracking-[0.2em] text-[var(--vermilion)]">
                Education Journey
              </span>
              <span className="font-mono-jp text-[11px] text-[var(--sumi-muted)]">
                2021 to 2028
              </span>
            </div>

            <div className="relative grid sm:grid-cols-3 gap-6">
              {/* Connecting horizontal track line on desktop */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute top-3.5 left-6 right-6 h-0.5 bg-gradient-to-r from-[var(--indigo)] via-[var(--vermilion)] to-[var(--paper-border)]"
              />

              {[
                {
                  year: '2024',
                  title: 'SMA Mardi Yuana Depok',
                  sub: 'Math & Natural Sciences (MIPA)',
                  dot: 'bg-[var(--indigo)]',
                },
                {
                  year: '2024 to Present',
                  title: 'BINUS University',
                  sub: 'B.Sc. Computer Science • Sem 5',
                  dot: 'bg-[var(--vermilion)] ring-4 ring-[var(--vermilion)]/20',
                },
                {
                  year: '2028 Target',
                  title: 'Software Engineer',
                  sub: 'Full Stack Web & Mobile Systems',
                  dot: 'bg-[var(--washi-mid)] border-2 border-[var(--indigo)]',
                },
              ].map((stepItem) => (
                <div key={stepItem.title} className="relative flex sm:flex-col items-start gap-3 sm:gap-2">
                  <div className={`w-7 h-7 rounded-full shrink-0 z-10 border-4 border-[var(--washi-surface)] ${stepItem.dot}`} />
                  <div>
                    <span className="font-mono-jp text-[11px] font-bold text-[var(--vermilion)]">
                      {stepItem.year}
                    </span>
                    <h4 className="font-serif-jp text-base font-bold text-[var(--sumi)]">
                      {stepItem.title}
                    </h4>
                    <p className="font-mono-jp text-[11px] text-[var(--sumi-muted)]">
                      {stepItem.sub}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
