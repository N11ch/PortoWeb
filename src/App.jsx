import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import GreatWaveHero from './components/GreatWaveHero';
import WaveMarquee from './components/WaveMarquee';
import ContinuousWaveBackdrop from './components/ContinuousWaveBackdrop';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';
import ProjectModal from './components/ProjectModal';
import TerminalModal from './components/TerminalModal';
import CvModal from './components/CvModal';
import WashiAtmosphere from './components/WashiAtmosphere';
import DepthIndicator from './components/DepthIndicator';
import { isCvSubdomain } from './utils/cvHost';

const cvSubdomainButtonClasses =
  'fixed top-5 right-5 z-50 washi-btn px-4 py-2.5 rounded-full bg-[var(--vermilion)] text-white font-mono-jp text-xs font-bold uppercase tracking-wider cursor-pointer';

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedSkillFilter, setSelectedSkillFilter] = useState(null);
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [isCvDomain] = useState(() => isCvSubdomain());
  const [isCvOpen, setIsCvOpen] = useState(() => isCvSubdomain());

  useEffect(() => {
    document.title =
      isCvDomain && isCvOpen
        ? 'Nicholas Kenji | Curriculum Vitae'
        : 'Nicholas Kenji | Full-Stack Software Engineer';
  }, [isCvDomain, isCvOpen]);

  // Ultra-smooth continuous vertical ocean depth gradient (pixel-matched to Hero wave bottom #6ca3cb)
  const continuousOceanBg = isDarkMode
    ? 'linear-gradient(180deg, #0c2036 0%, #0a1c30 28%, #09182a 58%, #071423 85%, #071220 100%)'
    : 'linear-gradient(180deg, #6ca3cb 0%, #5892be 20%, #417ca9 42%, #2b6290 64%, #1a4770 84%, #113252 100%)';

  return (
    <div
      className={`${
        isDarkMode ? 'theme-tsukiyo' : ''
      } min-h-screen relative overflow-x-hidden w-full max-w-full bg-[var(--washi-bg)] text-[var(--sumi)] selection:bg-[#d13b2e]/20 selection:text-[var(--sumi)]`}
    >
      {/* Fixed Cold-Press Paper Grain Overlay */}
      <div className="washi-grain-overlay" aria-hidden="true" />

      {/* Subtle Floating Sea-Spray & Indigo Mist Particles */}
      <WashiAtmosphere isDarkMode={isDarkMode} />

      {/* Sticky Paper Navigation */}
      <Navbar
        isDarkMode={isDarkMode}
        setIsDarkMode={setIsDarkMode}
        onOpenTerminal={() => setIsTerminalOpen(true)}
      />

      {/* Minimal Ocean Depth Scroll Rail (Desktop) */}
      <DepthIndicator isDarkMode={isDarkMode} />

      {/* Continuous Vertical 3D Paper-Cut World: Sky -> Great Wave -> Ocean Currents -> Deep Wave Footer */}
      <main className="relative z-10">
        <GreatWaveHero isDarkMode={isDarkMode} />

        {/* Unbroken Ocean Continuation Canvas from Hero bottom all the way to Footer */}
        <div
          style={{ background: continuousOceanBg }}
          className="relative seigaiha-bg transition-colors duration-700"
        >
          <ContinuousWaveBackdrop isDarkMode={isDarkMode} />

          <About
            isDarkMode={isDarkMode}
            onSelectSkillFilter={(skill) => setSelectedSkillFilter(skill)}
            selectedSkill={selectedSkillFilter}
          />

          <WaveMarquee isDarkMode={isDarkMode} />

          <Projects
            onSelectProject={(proj) => setSelectedProject(proj)}
            selectedSkillFilter={selectedSkillFilter}
            onClearSkillFilter={() => setSelectedSkillFilter(null)}
          />

          <Contact isDarkMode={isDarkMode} />
        </div>
      </main>

      {/* Project Folio Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}

      {/* Terminal CLI Easter Egg */}
      <TerminalModal
        isOpen={isTerminalOpen}
        onClose={() => setIsTerminalOpen(false)}
      />

      {/* Dedicated CV Subdomain Overlay (cv.nicholaskenji.com) */}
      {isCvDomain && (
        <>
          <CvModal
            isOpen={isCvOpen}
            onClose={() => setIsCvOpen(false)}
            isDarkMode={isDarkMode}
          />
          {!isCvOpen && (
            <button
              type="button"
              onClick={() => setIsCvOpen(true)}
              className={cvSubdomainButtonClasses}
            >
              View CV
            </button>
          )}
        </>
      )}
    </div>
  );
}

export default App;
