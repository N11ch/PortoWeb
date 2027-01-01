import { useEffect, useState } from 'react';

const DEPTH_ZONES = [
  { id: 'home', label: 'Surface', depth: 0 },
  { id: 'about', label: 'Sunlit', depth: 180 },
  { id: 'projects', label: 'Twilight', depth: 540 },
  { id: 'contact', label: 'Seabed', depth: 1000 },
];

export default function DepthIndicator({ isDarkMode }) {
  const [progress, setProgress] = useState(0);
  const [activeZone, setActiveZone] = useState(0);

  useEffect(() => {
    let rafId = null;

    const update = () => {
      const scrollTop = window.scrollY;
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      const ratio = Math.min(Math.max(scrollTop / maxScroll, 0), 1);
      setProgress(ratio);

      const triggerLine = Math.min(window.innerHeight * 0.35, 320);
      let zoneIdx = 0;

      if (window.innerHeight + scrollTop >= document.documentElement.scrollHeight - 40) {
        zoneIdx = DEPTH_ZONES.length - 1;
      } else {
        DEPTH_ZONES.forEach((zone, idx) => {
          const el = document.getElementById(zone.id);
          if (el && el.getBoundingClientRect().top <= triggerLine) {
            zoneIdx = idx;
          }
        });
      }

      setActiveZone(zoneIdx);
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        update();
        rafId = null;
      });
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const currentDepth = Math.round(progress * 1000);
  const zoneLabel = DEPTH_ZONES[activeZone]?.label || 'Surface';
  const onLightSky = !isDarkMode && activeZone === 0;

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <aside
      aria-label="Ocean depth scroll indicator"
      className="hidden xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-40 flex-col items-center gap-3 select-none"
    >
      {/* Live Depth Meter */}
      <span
        className={`font-mono-jp text-[10px] font-bold tabular-nums transition-colors duration-300 ${
          onLightSky
            ? 'text-[#0e2a47]/80'
            : 'text-white/85 drop-shadow-[0_1px_4px_rgba(6,18,32,0.5)]'
        }`}
      >
        {currentDepth}m
      </span>

      {/* Minimal Vertical Line Track */}
      <div className="relative h-[38vh] min-h-44 max-h-72 w-5 flex items-center justify-center">
        <div
          className={`w-[2px] h-full rounded-full relative overflow-hidden transition-colors duration-300 ${
            onLightSky ? 'bg-[#0e2a47]/20' : 'bg-white/25'
          }`}
        >
          <div
            style={{ height: `${(progress * 100).toFixed(1)}%` }}
            className="w-full bg-gradient-to-b from-[#74addb] to-[var(--vermilion)] rounded-full transition-[height] duration-75"
          />
        </div>

        {/* Clickable Zone Dots */}
        {DEPTH_ZONES.map((zone, idx) => {
          const topPct = (idx / (DEPTH_ZONES.length - 1)) * 100;
          const isReached = idx <= activeZone;
          return (
            <button
              key={zone.id}
              type="button"
              onClick={() => scrollTo(zone.id)}
              title={`${zone.label} (${zone.depth}m)`}
              aria-label={`Jump to ${zone.label}`}
              style={{ top: `${topPct}%` }}
              className="group absolute left-1/2 -translate-x-1/2 -translate-y-1/2 p-1.5 cursor-pointer"
            >
              <span
                className={`block w-1.5 h-1.5 rounded-full transition-all duration-200 ${
                  idx === activeZone
                    ? 'bg-[var(--vermilion)] scale-125'
                    : isReached
                      ? onLightSky
                        ? 'bg-[#0e2a47]/65 group-hover:scale-125'
                        : 'bg-white/80 group-hover:scale-125'
                      : onLightSky
                        ? 'bg-[#0e2a47]/30 group-hover:bg-[#0e2a47]/70'
                        : 'bg-white/35 group-hover:bg-white/80'
                }`}
              />
              {/* Hover Tooltip */}
              <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-200 absolute right-full mr-2 top-1/2 -translate-y-1/2 px-2 py-0.5 rounded-md bg-[var(--prussian)] text-[var(--washi-surface)] font-mono-jp text-[10px] font-bold uppercase tracking-wider whitespace-nowrap shadow-md">
                {zone.label}
              </span>
            </button>
          );
        })}

        {/* Floating Vermilion Indicator Dot */}
        <span
          aria-hidden="true"
          style={{ top: `${(progress * 100).toFixed(1)}%` }}
          className="pointer-events-none absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[var(--vermilion)] shadow-[0_0_10px_rgba(209,59,46,0.65)]"
        />
      </div>

      {/* Active Zone Label */}
      <span
        className={`font-mono-jp text-[9px] font-bold uppercase tracking-[0.2em] [writing-mode:vertical-rl] rotate-180 transition-colors duration-300 ${
          onLightSky
            ? 'text-[#0e2a47]/70'
            : 'text-white/75 drop-shadow-[0_1px_4px_rgba(6,18,32,0.5)]'
        }`}
      >
        {zoneLabel}
      </span>
    </aside>
  );
}
