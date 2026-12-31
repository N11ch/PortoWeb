import { useEffect, useState } from 'react';

function OrigamiFish({ className = '', flip = false, primary = '#1c4e7a', light = '#6cb0e4', accent = '#d13b2e' }) {
  return (
    <svg
      viewBox="0 0 120 70"
      fill="none"
      className={`${className} ${flip ? 'scale-x-[-1]' : ''} kirie-shadow-sm`}
    >
      {/* Tail fin (2 folded facets) */}
      <polygon points="8,14 34,35 16,38" fill={light} />
      <polygon points="10,56 34,35 16,38" fill={primary} />
      {/* Body upper & lower origami planes */}
      <polygon points="32,35 76,12 112,35 72,38" fill={light} />
      <polygon points="32,35 72,38 112,35 74,58" fill={primary} />
      {/* Dorsal origami fin */}
      <polygon points="56,22 76,12 66,4" fill={accent} />
      {/* Center crease shadow */}
      <polygon points="32,35 72,38 62,48" fill="#061526" opacity="0.22" />
      {/* Minimal geometric eye */}
      <circle cx="94" cy="32" r="2.3" fill="#ffffff" />
    </svg>
  );
}

function OrigamiManta({ className = '', isDarkMode = false }) {
  const topFacet = isDarkMode ? '#3b76a8' : '#2a6294';
  const sideFacet = isDarkMode ? '#1c4e7a' : '#163e64';
  const highlight = isDarkMode ? '#74addb' : '#5b9bd1';

  return (
    <svg viewBox="0 0 180 100" fill="none" className={`${className} kirie-shadow-md`}>
      {/* Tail whip */}
      <polygon points="16,66 56,52 52,58" fill={sideFacet} />
      {/* Left wing */}
      <polygon points="52,54 114,8 122,48" fill={highlight} />
      {/* Center diamond spine */}
      <polygon points="52,54 122,48 164,40 120,66" fill={topFacet} />
      {/* Right lower wing */}
      <polygon points="52,54 120,66 96,94" fill={sideFacet} />
      {/* Head fold accent */}
      <polygon points="122,48 164,40 144,54" fill={highlight} opacity="0.85" />
    </svg>
  );
}

/**
 * Continuous underwater 3D paper-cut journey:
 * Sunlit surface rays -> Origami fish schools -> Twilight origami manta -> Deep ocean currents
 */
export default function ContinuousWaveBackdrop({ isDarkMode }) {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    let rafId = null;
    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        setScrollY(window.scrollY);
        rafId = null;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden z-0"
    >
      {/* SOFT TRANSLUCENT OCEAN CURRENT #1 (Fades smoothly to transparent — zero hard seams) */}
      <div
        style={{ transform: `translate3d(0, ${(scrollY * -0.035).toFixed(1)}px, 0)` }}
        className="absolute top-[14%] left-[-4%] w-[108%]"
      >
        <svg viewBox="0 0 1440 260" preserveAspectRatio="none" className="w-full h-44 sm:h-60">
          <defs>
            <linearGradient id="currentFade1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" stopOpacity={isDarkMode ? '0.07' : '0.18'} />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0,90 C220,10 430,170 720,95 C1010,20 1220,145 1440,70 L1440,260 L0,260 Z"
            fill="url(#currentFade1)"
          />
        </svg>
      </div>

      {/* ORIGAMI FISH SCHOOL #1 (Gliding in Upper Sunlit Zone) */}
      <div
        style={{ transform: `translate3d(${(scrollY * 0.05).toFixed(1)}px, ${(scrollY * -0.02).toFixed(1)}px, 0)` }}
        className="absolute top-[8%] left-[4%] sm:left-[7%] opacity-85 animate-origami-swim"
      >
        <OrigamiFish
          className="w-20 sm:w-28"
          primary={isDarkMode ? '#275782' : '#1c4e7a'}
          light={isDarkMode ? '#6cb0e4' : '#5b9bd1'}
          accent="#d13b2e"
        />
        <OrigamiFish
          className="w-12 sm:w-16 ml-14 -mt-3 opacity-85"
          primary={isDarkMode ? '#3b76a8' : '#2d6899'}
          light={isDarkMode ? '#9fc7e8' : '#8ac0e8'}
          accent="#e87a6d"
        />
      </div>

      {/* ORIGAMI FISH #2 (Swimming Right-to-Left near About/Marquee) */}
      <div
        style={{ transform: `translate3d(${(scrollY * -0.045).toFixed(1)}px, 0, 0)` }}
        className="absolute top-[28%] right-[4%] sm:right-[8%] opacity-80 animate-origami-swim-rev"
      >
        <OrigamiFish
          flip
          className="w-16 sm:w-24"
          primary={isDarkMode ? '#1c4e7a' : '#0e2a47'}
          light={isDarkMode ? '#5b9bd1' : '#3d79aa'}
          accent="#d13b2e"
        />
      </div>

      {/* SOFT TRANSLUCENT OCEAN CURRENT #2 (Behind Projects) */}
      <div
        style={{ transform: `translate3d(0, ${(scrollY * -0.055).toFixed(1)}px, 0)` }}
        className="absolute top-[44%] left-[-4%] w-[108%]"
      >
        <svg viewBox="0 0 1440 300" preserveAspectRatio="none" className="w-full h-56 sm:h-76">
          <defs>
            <linearGradient id="currentFade2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#9fc7e8" stopOpacity={isDarkMode ? '0.07' : '0.16'} />
              <stop offset="100%" stopColor="#9fc7e8" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0,150 C190,50 380,210 660,120 C920,36 1160,190 1440,86 L1440,300 L0,300 Z"
            fill="url(#currentFade2)"
          />
        </svg>
      </div>

      {/* ORIGAMI MANTA RAY (Gliding through Mid-Ocean / Projects Zone) */}
      <div
        style={{ transform: `translate3d(${(scrollY * 0.035).toFixed(1)}px, ${(scrollY * -0.03).toFixed(1)}px, 0)` }}
        className="absolute top-[52%] left-[3%] sm:left-[6%] opacity-75 animate-origami-swim"
      >
        <OrigamiManta className="w-32 sm:w-44" isDarkMode={isDarkMode} />
      </div>

      {/* SOFT TRANSLUCENT OCEAN CURRENT #3 (Leading into Contact & Coral Reef) */}
      <div
        style={{ transform: `translate3d(0, ${(scrollY * -0.03).toFixed(1)}px, 0)` }}
        className="absolute top-[74%] left-[-4%] w-[108%]"
      >
        <svg viewBox="0 0 1440 300" preserveAspectRatio="none" className="w-full h-60 sm:h-80">
          <defs>
            <linearGradient id="currentFade3" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0a1e34" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#0a1e34" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0,110 C260,195 520,35 820,125 C1080,202 1280,75 1440,130 L1440,300 L0,300 Z"
            fill="url(#currentFade3)"
          />
        </svg>
      </div>

      {/* DEEP REEF ORIGAMI FISH PAIR (Near Contact above Coral Reef) */}
      <div
        style={{ transform: `translate3d(${(scrollY * -0.03).toFixed(1)}px, 0, 0)` }}
        className="absolute top-[79%] right-[5%] sm:right-[10%] opacity-90 animate-origami-swim-rev"
      >
        <OrigamiFish
          flip
          className="w-16 sm:w-22"
          primary="#e65245"
          light="#f49386"
          accent="#ffffff"
        />
        <OrigamiFish
          flip
          className="w-11 sm:w-14 -ml-6 mt-1 opacity-85"
          primary="#4ea2c4"
          light="#96d4ec"
          accent="#e65245"
        />
      </div>
    </div>
  );
}
