import { useEffect, useRef, useState } from 'react';
import profilePic from '../assets/PP_Kacamata.jpg';

const midnightStars = [
  { x: 6, y: 8, r: 1.5, d: '0s' },
  { x: 12, y: 20, r: 1.1, d: '1.2s' },
  { x: 18, y: 11, r: 2.0, d: '0.6s', sparkle: true },
  { x: 24, y: 28, r: 1.3, d: '2.1s' },
  { x: 29, y: 7, r: 1.2, d: '1.7s' },
  { x: 35, y: 19, r: 1.6, d: '0.3s' },
  { x: 41, y: 9, r: 1.1, d: '2.5s' },
  { x: 46, y: 24, r: 1.4, d: '1.1s' },
  { x: 58, y: 7, r: 1.8, d: '0.8s', sparkle: true },
  { x: 64, y: 17, r: 1.2, d: '2.3s' },
  { x: 69, y: 9, r: 1.4, d: '1.4s' },
  { x: 75, y: 22, r: 2.1, d: '0.4s', sparkle: true },
  { x: 81, y: 11, r: 1.3, d: '1.9s' },
  { x: 86, y: 26, r: 1.1, d: '2.8s' },
  { x: 91, y: 14, r: 1.8, d: '0.9s', sparkle: true },
  { x: 95, y: 29, r: 1.2, d: '1.5s' },
  { x: 9, y: 34, r: 1.2, d: '2.0s' },
  { x: 21, y: 39, r: 1.5, d: '0.7s' },
  { x: 38, y: 34, r: 1.1, d: '1.8s' },
  { x: 62, y: 32, r: 1.3, d: '2.4s' },
  { x: 78, y: 36, r: 1.2, d: '1.3s' },
  { x: 92, y: 41, r: 1.4, d: '0.5s' },
  { x: 53, y: 31, r: 1.9, d: '1.6s', sparkle: true },
  { x: 15, y: 44, r: 1.0, d: '2.7s' },
];

export default function GreatWaveHero({ isDarkMode }) {
  const sectionRef = useRef(null);
  const [parallax, setParallax] = useState({ x: 0, y: 0, scroll: 0 });
  const targetRef = useRef({ x: 0, y: 0, scroll: 0 });
  const currentRef = useRef({ x: 0, y: 0, scroll: 0 });

  useEffect(() => {
    let rafId;
    const handleMouseMove = (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      targetRef.current.x = nx;
      targetRef.current.y = ny;
    };

    const handleScroll = () => {
      targetRef.current.scroll = Math.min(window.scrollY, 900);
    };

    const tick = () => {
      currentRef.current.x += (targetRef.current.x - currentRef.current.x) * 0.06;
      currentRef.current.y += (targetRef.current.y - currentRef.current.y) * 0.06;
      currentRef.current.scroll += (targetRef.current.scroll - currentRef.current.scroll) * 0.1;

      setParallax({
        x: currentRef.current.x,
        y: currentRef.current.y,
        scroll: currentRef.current.scroll,
      });
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  // Crisp Cool-White Paper & Deep Hokusai Indigo Diorama Tones
  const skyGrad = isDarkMode
    ? 'linear-gradient(180deg, #06101b 0%, #0d2036 52%, #153454 100%)'
    : 'linear-gradient(180deg, #dce7f1 0%, #edf3f8 50%, #e1ebf3 100%)';

  const sunFill = isDarkMode ? '#7db8e8' : '#d13b2e';
  const cloudBack = isDarkMode ? '#17314c' : '#ffffff';
  const cloudFront = isDarkMode ? '#1e3d5e' : '#f1f6fa';
  const fujiBase = isDarkMode ? '#17395b' : '#235380';
  const fujiSnow = isDarkMode ? '#e6eff7' : '#ffffff';
  const waveBack = isDarkMode ? '#143354' : '#3d79aa';
  const waveMid = isDarkMode ? '#0f2844' : '#1d4f7c';
  const waveDeep = isDarkMode ? '#081b30' : '#0e2a47';
  const foamLight = isDarkMode ? '#e3eef7' : '#ffffff';
  // Pixel-exact handoff color matching top of the continuous underwater gradient in App.jsx
  const oceanStart = isDarkMode ? '#0c2036' : '#6ca3cb';

  const layerStyle = (depthX, depthY, scrollFactor = 0) => ({
    transform: `translate3d(${(parallax.x * depthX).toFixed(2)}px, ${(parallax.y * depthY + parallax.scroll * scrollFactor).toFixed(2)}px, 0)`,
    willChange: 'transform',
  });

  return (
    <section
      id="home"
      ref={sectionRef}
      style={{ background: skyGrad }}
      className="relative min-h-[100svh] flex flex-col justify-between overflow-hidden pt-16 sm:pt-20 pb-44 sm:pb-56 lg:pb-64 transition-colors duration-700"
    >
      {/* Subtle Seigaiha embossed sky texture */}
      <div className="absolute inset-0 seigaiha-bg opacity-75 pointer-events-none" />

      {/* =======================================================
          3D LAYERED PAPER-CUT DIORAMA BACKGROUND (SKY, SUN, FUJI)
         ======================================================= */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden diorama-stage">
        {/* LAYER 0: Midnight Starfield (only visible in Midnight mode) */}
        {isDarkMode && (
          <div
            style={layerStyle(-6, -5, 0.08)}
            className="absolute inset-x-0 top-0 h-[62%] pointer-events-none"
          >
            <svg viewBox="0 0 1000 500" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
              {midnightStars.map((star, idx) => {
                const cx = star.x * 10;
                const cy = star.y * 10;
                if (star.sparkle) {
                  return (
                    <polygon
                      key={idx}
                      points={`${cx},${cy - 6} ${cx + 1.8},${cy - 1.8} ${cx + 6},${cy} ${cx + 1.8},${cy + 1.8} ${cx},${cy + 6} ${cx - 1.8},${cy + 1.8} ${cx - 6},${cy} ${cx - 1.8},${cy - 1.8}`}
                      fill="#e8f3fc"
                      className="animate-star-twinkle"
                      style={{ animationDelay: star.d }}
                    />
                  );
                }
                return (
                  <circle
                    key={idx}
                    cx={cx}
                    cy={cy}
                    r={star.r}
                    fill="#cfe6f7"
                    className="animate-star-twinkle"
                    style={{ animationDelay: star.d }}
                  />
                );
              })}
            </svg>
          </div>
        )}

        {/* LAYER 1: Raised Paper-Cut Sun / Moon (Framed in open sky above Mt. Fuji) */}
        <div
          style={layerStyle(-12, -10, 0.14)}
          className="absolute top-[9%] left-[54%] lg:left-[50%] -translate-x-1/2 w-32 h-32 sm:w-44 sm:h-44 lg:w-52 lg:h-52"
        >
          <svg viewBox="0 0 240 240" className="w-full h-full kirie-shadow-md">
            <circle
              cx="120"
              cy="120"
              r="108"
              fill={sunFill}
              opacity={isDarkMode ? '0.16' : '0.11'}
            />
            <circle cx="120" cy="120" r="84" fill={sunFill} />
            <circle
              cx="116"
              cy="116"
              r="80"
              fill="none"
              stroke="rgba(255,255,255,0.4)"
              strokeWidth="2"
            />
          </svg>
        </div>

        {/* LAYER 2: Layered Paper-Cut Clouds (Positioned cleanly in open sky) */}
        <div
          style={layerStyle(-20, -8, 0.18)}
          className="absolute top-[11%] left-[-6%] w-[360px] sm:w-[480px] opacity-95 animate-cloud-float"
        >
          <svg viewBox="0 0 600 130" className="w-full h-auto kirie-shadow-sm">
            <path
              d="M15,92 C15,74 36,64 62,64 L132,64 C144,44 174,34 210,34 L276,34 C306,34 328,48 334,66 L418,66 C446,66 466,76 466,92 C466,108 446,118 418,118 L62,118 C36,118 15,108 15,92 Z"
              fill={cloudBack}
            />
            <path
              d="M110,78 C110,66 126,58 148,58 L268,58 C290,58 306,66 306,78 C306,90 290,98 268,98 L148,98 C126,98 110,90 110,78 Z"
              fill={cloudFront}
              opacity="0.78"
            />
          </svg>
        </div>

        <div
          style={layerStyle(18, -10, 0.2)}
          className="absolute top-[27%] left-[36%] sm:left-[40%] w-[300px] sm:w-[400px] opacity-90"
        >
          <svg viewBox="0 0 540 120" className="w-full h-auto kirie-shadow-sm">
            <path
              d="M40,80 C40,64 58,54 84,54 L164,54 C178,36 206,26 244,26 L340,26 C374,26 398,40 404,58 L468,58 C494,58 512,68 512,82 C512,96 494,106 468,106 L84,106 C58,106 40,96 40,80 Z"
              fill={cloudFront}
            />
          </svg>
        </div>

        {/* LAYER 2.5: Faceted Origami Paper Birds soaring in the open sky */}
        <div
          style={layerStyle(24, -14, 0.22)}
          className="absolute top-[13%] left-[26%] sm:left-[33%] pointer-events-none animate-cloud-float"
        >
          {/* Lead Origami Crane / Bird */}
          <svg viewBox="0 0 110 70" fill="none" className="w-20 sm:w-28 kirie-shadow-sm">
            {/* Back wing */}
            <polygon points="48,34 26,8 62,24" fill={isDarkMode ? '#74addb' : '#b7d3e8'} />
            {/* Main body */}
            <polygon points="22,42 52,32 88,28 56,44" fill={isDarkMode ? '#e6eff7' : '#ffffff'} />
            {/* Neck & pointed head */}
            <polygon points="74,30 98,18 90,32" fill={isDarkMode ? '#d0e2f0' : '#edf4fa'} />
            <polygon points="98,18 106,22 93,26" fill={isDarkMode ? '#e65245' : '#d13b2e'} />
            {/* Tail fold */}
            <polygon points="22,42 6,32 32,38" fill={isDarkMode ? '#9fc7e8' : '#cfe2f0'} />
            {/* Front wing catching light */}
            <polygon points="44,36 74,10 66,34" fill={isDarkMode ? '#f1f6fb' : '#ffffff'} />
            {/* Crisp underside shadow fold */}
            <polygon points="44,36 66,34 56,44" fill={isDarkMode ? '#1c4e7a' : '#3d79aa'} opacity="0.45" />
          </svg>

          {/* Smaller Companion Origami Bird */}
          <svg viewBox="0 0 110 70" fill="none" className="w-12 sm:w-16 -mt-4 ml-20 sm:ml-28 opacity-90 kirie-shadow-sm">
            <polygon points="48,34 28,12 62,26" fill={isDarkMode ? '#74addb' : '#b7d3e8'} />
            <polygon points="24,42 52,33 86,29 56,43" fill={isDarkMode ? '#e6eff7' : '#ffffff'} />
            <polygon points="74,31 96,20 89,33" fill={isDarkMode ? '#d0e2f0' : '#edf4fa'} />
            <polygon points="44,36 72,12 66,34" fill={isDarkMode ? '#f1f6fb' : '#ffffff'} />
            <polygon points="24,42 10,34 33,39" fill={isDarkMode ? '#9fc7e8' : '#cfe2f0'} />
          </svg>
        </div>

        {/* LAYER 3: Mount Fuji Paper-Cut Silhouette */}
        <div
          style={layerStyle(-26, -6, 0.24)}
          className="absolute bottom-[130px] sm:bottom-[155px] lg:bottom-[165px] left-[48%] -translate-x-1/2 w-[360px] sm:w-[520px] lg:w-[660px]"
        >
          <svg viewBox="0 0 660 240" className="w-full h-auto kirie-shadow-md">
            <path
              d="M15,240 C130,210 220,125 288,36 C305,28 355,28 372,36 C440,125 530,210 645,240 Z"
              fill={fujiBase}
            />
            <path
              d="M330,31 C348,31 364,33 372,36 C440,125 530,210 645,240 L375,240 C358,165 344,95 330,31 Z"
              fill={waveDeep}
              opacity="0.34"
            />
            <path
              d="M288,36 C305,28 355,28 372,36 C389,58 408,82 428,106 C410,96 396,112 382,102 C368,92 356,114 342,100 C328,88 314,114 298,102 C284,92 268,108 250,98 C264,76 276,56 288,36 Z"
              fill={fujiSnow}
            />
          </svg>
        </div>

        {/* LAYER 4: Back Distant Ocean Swell */}
        <div
          style={layerStyle(-32, 6, 0.16)}
          className="absolute bottom-[60px] sm:bottom-[72px] left-[-5%] w-[110%] animate-wave-slow"
        >
          <svg
            viewBox="0 0 1440 240"
            preserveAspectRatio="none"
            className="w-full h-[145px] sm:h-[190px] lg:h-[220px] kirie-shadow-md"
          >
            <path
              d="M0,128 C120,76 240,56 380,96 C510,132 640,152 790,104 C935,58 1080,48 1230,92 C1320,118 1390,110 1440,94 L1440,240 L0,240 Z"
              fill={waveBack}
            />
            <path
              d="M0,152 C140,106 270,92 410,126 C560,162 690,174 840,130 C985,88 1130,84 1280,122 C1360,142 1410,136 1440,124"
              fill="none"
              stroke={isDarkMode ? '#a8cce8' : '#cfe2f0'}
              strokeOpacity="0.4"
              strokeWidth="3"
            />
          </svg>
        </div>

        {/* LAYER 5: THE GREAT WAVE (Iconic Curling Crest — Mid-Foreground 3D Cutout) */}
        <div
          style={layerStyle(44, 12, 0.08)}
          className="absolute bottom-[-8px] left-[-6%] w-[112%] animate-wave-mid"
        >
          <svg
            viewBox="0 0 1440 360"
            preserveAspectRatio="none"
            className="w-full h-[210px] sm:h-[275px] lg:h-[330px] kirie-shadow-lg"
          >
            <path
              d="M-20,360 L-20,155 C35,88 118,32 232,26 C322,22 398,58 432,112 C446,134 432,152 406,144 C374,134 352,108 310,108 C254,108 214,152 246,204 C284,264 388,284 510,256 C648,224 760,158 910,168 C1048,178 1142,238 1282,218 C1356,208 1408,184 1460,168 L1460,360 Z"
              fill={waveMid}
            />
            <path
              d="M18,222 C75,134 155,78 258,72 C328,68 378,94 402,126"
              fill="none"
              stroke={waveDeep}
              strokeWidth="8"
              strokeLinecap="round"
              opacity="0.55"
            />
            <path
              d="M52,264 C112,174 185,122 276,122"
              fill="none"
              stroke={isDarkMode ? '#a8cce8' : '#cfe2f0'}
              strokeWidth="4"
              strokeLinecap="round"
              opacity="0.5"
            />
            <path
              d="M196,28 C258,14 334,26 392,66 C418,84 446,108 456,134 C442,126 426,132 422,148 C410,132 394,134 384,150 C378,128 362,118 342,122 C354,104 336,88 308,90 C282,92 260,104 242,118 C250,92 232,74 202,78 C178,82 152,96 132,114 C144,80 164,46 196,28 Z"
              fill={foamLight}
            />
            <circle cx="468" cy="112" r="5" fill={foamLight} />
            <circle cx="490" cy="128" r="3.5" fill={foamLight} />
            <circle cx="456" cy="86" r="4" fill={foamLight} />
            <circle cx="430" cy="64" r="3" fill={foamLight} />
            <circle cx="484" cy="96" r="2.5" fill={foamLight} />
          </svg>
        </div>

        {/* LAYER 6: Foreground Deep Prussian Wave Crest — extra bottom bleed guarantees zero seam into About */}
        <div
          style={layerStyle(-56, 10, 0.01)}
          className="absolute bottom-[-44px] left-[-6%] w-[112%] animate-wave-front"
        >
          <svg
            viewBox="0 0 1440 280"
            preserveAspectRatio="none"
            className="w-full h-[185px] sm:h-[225px] lg:h-[260px] kirie-shadow-lg block"
          >
            <defs>
              <linearGradient id="heroWaveToOcean" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={waveDeep} />
                <stop offset="38%" stopColor={isDarkMode ? '#0c2239' : '#2c6795'} />
                <stop offset="72%" stopColor={oceanStart} />
                <stop offset="100%" stopColor={oceanStart} />
              </linearGradient>
            </defs>
            <path
              d="M-20,280 L-20,112 C95,146 212,152 342,108 C470,66 578,50 710,98 C840,148 965,152 1105,90 C1218,40 1340,32 1460,82 L1460,280 Z"
              fill="url(#heroWaveToOcean)"
            />
            <path
              d="M520,72 C576,52 648,60 712,88 C682,88 658,98 638,90 C612,80 584,90 558,82 C542,78 530,76 520,72 Z"
              fill={foamLight}
              opacity="0.94"
            />
            <path
              d="M1115,82 C1196,44 1288,34 1378,58 C1344,60 1318,72 1288,66 C1256,60 1226,74 1194,72 C1164,70 1140,80 1115,82 Z"
              fill={foamLight}
              opacity="0.92"
            />
          </svg>
        </div>
      </div>

      {/* =======================================================
          HERO FOREGROUND CONTENT
         ======================================================= */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 my-auto">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="space-y-2">
              <h1 className="font-serif-jp text-4xl sm:text-6xl lg:text-[4.25rem] font-extrabold tracking-tight leading-[1.06] text-[var(--sumi)]">
                Nicholas <span className="text-[var(--indigo)]">Kenji</span>
              </h1>
              <p className="text-base sm:text-lg text-[var(--sumi-muted)] max-w-lg leading-relaxed font-medium pt-1">
                BINUS Computer Science student building full stack web systems and mobile apps.
              </p>
            </div>

            {/* Tactile Paper-Cut CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                onClick={() => scrollTo('projects')}
                className="washi-btn px-7 py-3.5 rounded-xl bg-[var(--vermilion)] hover:bg-[var(--vermilion-dark)] text-white font-mono-jp text-xs font-bold uppercase tracking-widest cursor-pointer"
              >
                Explore Works &rarr;
              </button>
              <button
                onClick={() => scrollTo('contact')}
                className="washi-btn px-7 py-3.5 rounded-xl bg-[var(--washi-surface)] hover:bg-[var(--washi-mid)] text-[var(--sumi)] font-mono-jp text-xs font-bold uppercase tracking-widest cursor-pointer"
              >
                Get In Touch
              </button>
            </div>

            {/* 3 Layered Paper Folio Stat Cards */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-4 max-w-lg">
              {[
                { value: '03', label: 'Featured Apps', accent: 'var(--vermilion)' },
                { value: 'Solo & Team', label: 'Collaborations', accent: 'var(--indigo)' },
                { value: 'Full Stack', label: 'Web & Mobile', accent: 'var(--indigo-soft)' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="washi-sheet washi-sheet-interactive rounded-xl p-3 sm:p-4"
                >
                  <div
                    style={{ backgroundColor: stat.accent }}
                    className="h-1 w-8 rounded-full mb-2.5"
                  />
                  <div className="font-serif-jp text-lg sm:text-2xl font-bold text-[var(--sumi)] leading-tight truncate">
                    {stat.value}
                  </div>
                  <div className="font-mono-jp text-[10px] sm:text-[11px] uppercase tracking-wider text-[var(--sumi-muted)] mt-0.5">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Natural Circular Paper-Cut Portrait */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end lg:pt-6">
            <div className="relative flex flex-col items-center">
              {/* Subtle outer paper ring echoing the Sun/Moon geometry */}
              <div
                className={`relative w-56 h-56 sm:w-64 sm:h-64 lg:w-72 lg:h-72 rounded-full p-2.5 transition-all duration-500 ${
                  isDarkMode
                    ? 'bg-[#142c47]/80 ring-1 ring-white/15 shadow-[0_24px_50px_rgba(3,10,20,0.55)]'
                    : 'bg-white/90 ring-1 ring-[#0e2a47]/10 shadow-[0_24px_50px_rgba(14,42,71,0.18)]'
                }`}
              >
                <div className="w-full h-full rounded-full overflow-hidden">
                  <img
                    src={profilePic}
                    alt="Nicholas Kenji"
                    className="w-full h-full object-cover object-top scale-[1.03] transition-transform duration-700 hover:scale-[1.07]"
                  />
                </div>
                {/* Traditional Vermilion Hanko Chop Seal */}
                <span
                  aria-hidden="true"
                  title="Nicholas Kenji"
                  className="hanko-seal absolute -bottom-1 right-2 w-10 h-10 rounded-lg text-xs select-none shadow-sm bg-[var(--washi-surface)]/95"
                >
                  NK
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
