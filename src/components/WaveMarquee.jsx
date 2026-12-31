export default function WaveMarquee({ isDarkMode }) {
  const items = [
    'FULL STACK ENGINEERING',
    'REACT & TYPESCRIPT',
    'NESTJS & NODE.JS',
    'POSTGRESQL & PRISMA',
    'FLUTTER & KOTLIN',
    'CLEAN ARCHITECTURE',
    'REST APIS & AUTH',
    'UI/UX CRAFTSMANSHIP',
  ];

  const waveBg = isDarkMode ? '#0d2238' : '#0e2a47';

  return (
    <div className="relative z-10 py-6 overflow-hidden select-none">
      {/* Top cut-paper shadow strip */}
      <div
        style={{ backgroundColor: waveBg }}
        className="relative py-4 sm:py-5 border-y border-white/15 shadow-[0_14px_32px_rgba(8,24,42,0.26)] -rotate-[0.7deg] scale-[1.02]"
      >
        {/* Subtle inner wave pattern line */}
        <div className="flex w-max animate-marquee-ribbon">
          {[...items, ...items].map((item, index) => (
            <div
              key={`${item}-${index}`}
              className="flex items-center gap-6 px-6 font-mono-jp text-xs sm:text-sm font-bold tracking-[0.24em] text-[#eef4f9]"
            >
              <span>{item}</span>
              <span className="w-2 h-2 rounded-full bg-[#d13b2e] shadow-[0_0_8px_rgba(209,59,46,0.7)]" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
