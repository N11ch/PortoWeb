import { useState, useEffect } from 'react';
import ScrollReveal from './ScrollReveal';
import Logo from './Logo';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [jakartaTime, setJakartaTime] = useState('');
  const emailAddress = 'nicholas.aang89@gmail.com';

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Jakarta',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date());
        setJakartaTime(`${formatted} WIB`);
      } catch {
        setJakartaTime('GMT+7');
      }
    };
    updateClock();
    const id = setInterval(updateClock, 30000);
    return () => clearInterval(id);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(emailAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section
      id="contact"
      className="relative pt-24 sm:pt-28 pb-0 overflow-hidden z-10"
    >
      {copied && (
        <div className="fixed bottom-20 sm:bottom-6 right-4 sm:right-6 z-50 px-5 py-3 rounded-xl washi-sheet bg-[#0e2a47] text-white font-mono-jp text-xs font-bold shadow-xl">
          Email copied to clipboard!
        </div>
      )}

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pb-12 sm:pb-20">
        {/* High-contrast title floating over the Deep Ocean zone */}
        <ScrollReveal direction="up" delay={60}>
          <div className="text-center space-y-3 mb-10">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/12 backdrop-blur-sm border border-white/20">
              <span className="font-mono-jp text-xs font-bold text-[#ff8a7d]">04</span>
              <span className="font-mono-jp text-xs uppercase tracking-[0.22em] text-white font-bold">
                Contact
              </span>
            </div>
            <h2 className="font-serif-jp text-3xl sm:text-5xl font-extrabold tracking-tight text-white drop-shadow-[0_2px_10px_rgba(6,18,32,0.35)]">
              Let&rsquo;s Work Together
            </h2>
          </div>
        </ScrollReveal>

        {/* Crisp Paper Action Dock floating above the Coral Reef */}
        <ScrollReveal direction="up" delay={120}>
          <div className="washi-sheet rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="washi-inset rounded-xl p-3">
                <div className="inline-flex items-center gap-1.5 font-mono-jp text-xs font-bold text-[var(--sumi)]">
                  <span className="w-2 h-2 rounded-full bg-[#16a34a] animate-pulse" />
                  <span>Open</span>
                </div>
                <span className="block font-mono-jp text-[10px] uppercase text-[var(--sumi-muted)] mt-0.5">
                  Status
                </span>
              </div>
              <div className="washi-inset rounded-xl p-3">
                <span className="block font-mono-jp text-xs font-bold text-[var(--sumi)]">
                  {jakartaTime || 'GMT+7'}
                </span>
                <span className="block font-mono-jp text-[10px] uppercase text-[var(--sumi-muted)] mt-0.5">
                  Local Time
                </span>
              </div>
              <div className="washi-inset rounded-xl p-3">
                <span className="block font-mono-jp text-xs font-bold text-[var(--vermilion)]">
                  &lt; 24h
                </span>
                <span className="block font-mono-jp text-[10px] uppercase text-[var(--sumi-muted)] mt-0.5">
                  Response
                </span>
              </div>
            </div>

            <div className="washi-inset rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="font-mono-jp text-sm sm:text-base font-bold text-[var(--vermilion)] truncate max-w-full">
                {emailAddress}
              </span>
              <div className="flex items-center gap-2.5 w-full sm:w-auto shrink-0">
                <button
                  onClick={handleCopyEmail}
                  className="washi-btn flex-1 sm:flex-initial px-4 py-2.5 rounded-xl bg-[var(--prussian)] text-[var(--washi-surface)] font-mono-jp text-xs font-bold uppercase tracking-wider cursor-pointer"
                >
                  {copied ? 'Copied!' : 'Copy'}
                </button>
                <a
                  href={`mailto:${emailAddress}`}
                  className="washi-btn flex-1 sm:flex-initial px-4 py-2.5 rounded-xl bg-[var(--vermilion)] text-white font-mono-jp text-xs font-bold uppercase tracking-wider text-center"
                >
                  Send Mail
                </a>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <a
                href="https://github.com/N11ch"
                target="_blank"
                rel="noopener noreferrer"
                className="washi-btn px-5 py-3.5 rounded-xl bg-[var(--washi-surface)] flex items-center justify-between group"
              >
                <div className="flex items-center gap-3">
                  <span className="font-serif-jp text-base font-bold text-[var(--sumi)]">GitHub</span>
                  <span className="font-mono-jp text-xs text-[var(--sumi-muted)]">/N11ch</span>
                </div>
                <span className="font-mono-jp text-sm font-bold text-[var(--vermilion)] group-hover:translate-x-1 transition-transform">
                  &rarr;
                </span>
              </a>

              <a
                href="https://www.linkedin.com/in/nicholas-kenji-angesti-77575532b/"
                target="_blank"
                rel="noopener noreferrer"
                className="washi-btn px-5 py-3.5 rounded-xl bg-[var(--washi-surface)] flex items-center justify-between group"
              >
                <div className="flex items-center gap-3">
                  <span className="font-serif-jp text-base font-bold text-[var(--sumi)]">LinkedIn</span>
                  <span className="font-mono-jp text-xs text-[var(--sumi-muted)]">Nicholas Kenji</span>
                </div>
                <span className="font-mono-jp text-sm font-bold text-[var(--indigo)] group-hover:translate-x-1 transition-transform">
                  &rarr;
                </span>
              </a>
            </div>
          </div>
        </ScrollReveal>
      </div>

      {/* =======================================================
          3D ORIGAMI CORAL REEF, ROCKS, SAND & SEA-LEAF SEABED
         ======================================================= */}
      <div className="relative -mt-6">
        <div className="relative w-full overflow-hidden leading-none pointer-events-none select-none">
          <svg
            viewBox="0 0 1440 380"
            preserveAspectRatio="xMidYMax slice"
            className="w-full aspect-[1440/380] min-h-[140px] block"
          >
            {/* LAYER 1: Distant Origami Underwater Rock Cliffs */}
            <path
              d="M0,380 L0,210 L130,152 L265,204 L420,162 L580,218 L760,156 L940,214 L1120,148 L1295,196 L1440,144 L1440,380 Z"
              fill="#143758"
              className="kirie-shadow-sm"
            />
            {/* Faceted Rock Highlights on Back Cliffs */}
            <polygon points="130,152 210,185 155,235 80,210" fill="#1e4d78" opacity="0.55" />
            <polygon points="760,156 845,190 785,240 705,205" fill="#1e4d78" opacity="0.5" />
            <polygon points="1120,148 1210,178 1145,235 1060,202" fill="#1e4d78" opacity="0.55" />

            {/* BACK SEA-LEAF / KELP FOREST (Left & Right) */}
            <g className="animate-kelp-sway">
              <polygon points="62,315 34,205 58,142 74,212" fill="#1a546e" />
              <polygon points="62,315 74,212 94,168 84,315" fill="#2c7b99" />
              <polygon points="118,320 96,232 120,178 134,240" fill="#226885" />
              <polygon points="118,320 134,240 150,202 142,320" fill="#3a92b0" />
            </g>
            <g className="animate-kelp-sway">
              <polygon points="1310,315 1286,204 1312,138 1330,212" fill="#1a546e" />
              <polygon points="1310,315 1330,212 1354,168 1340,315" fill="#2c7b99" />
              <polygon points="1376,320 1358,236 1384,182 1396,245" fill="#226885" />
            </g>

            {/* LEFT HERO ORIGAMI CORAL CLUSTER (Vermilion & Coral Pink) */}
            <g className="kirie-shadow-md">
              <polygon points="195,330 176,246 210,236 224,330" fill="#b83126" />
              <polygon points="182,262 128,196 154,190 194,244" fill="#d13b2e" />
              <polygon points="128,196 118,156 154,190" fill="#f07e71" />
              <polygon points="192,242 196,144 220,168 212,240" fill="#e65245" />
              <polygon points="196,144 220,168 228,124" fill="#f7a095" />
              <polygon points="212,256 268,196 278,220 220,278" fill="#d13b2e" />
              <polygon points="268,196 294,174 278,220" fill="#f07e71" />
            </g>

            {/* MID-LEFT ORIGAMI SEA-FAN & LEAF CLUSTER (Teal & Amber) */}
            <g className="kirie-shadow-sm">
              <polygon points="365,330 342,268 366,220 384,274" fill="#26708f" />
              <polygon points="365,330 384,274 414,234 398,330" fill="#469ec0" />
              <polygon points="366,220 392,204 384,274" fill="#7fcbe3" />
              {/* Small warm coral bud */}
              <polygon points="445,328 430,282 452,254 468,286" fill="#d96b4e" />
              <polygon points="452,254 478,262 468,286" fill="#f2a288" />
            </g>

            {/* MID-RIGHT ORIGAMI CORAL & SEA-LEAF CLUSTER */}
            <g className="kirie-shadow-sm">
              <polygon points="995,330 980,262 1006,248 1018,330" fill="#c4392d" />
              <polygon points="984,272 946,224 970,218 996,258" fill="#e65245" />
              <polygon points="1008,264 1048,218 1058,240 1014,282" fill="#f07e71" />
              {/* Origami sea-leaf blades beside coral */}
              <polygon points="912,330 892,264 918,224 930,276" fill="#1e5c78" />
              <polygon points="912,330 930,276 952,248 938,330" fill="#3a92b0" />
            </g>

            {/* RIGHT HERO ORIGAMI CORAL CLUSTER (Glacier Teal & Sky) */}
            <g className="kirie-shadow-md">
              <polygon points="1185,330 1168,240 1202,232 1214,330" fill="#1e6282" />
              <polygon points="1172,256 1114,188 1144,180 1184,238" fill="#3486a8" />
              <polygon points="1114,188 1104,146 1144,180" fill="#82cbe3" />
              <polygon points="1184,242 1196,138 1222,166 1204,238" fill="#4fa6c9" />
              <polygon points="1196,138 1222,166 1232,120" fill="#b3e4f5" />
              <polygon points="1202,256 1262,194 1272,222 1210,278" fill="#3486a8" />
              <polygon points="1262,194 1286,174 1272,222" fill="#82cbe3" />
            </g>

            {/* ORIGAMI REEF FISH #1 (Swimming Left-to-Right above Left Coral) */}
            <g className="animate-origami-swim">
              <polygon points="295,180 318,196 302,199" fill="#f7a095" />
              <polygon points="297,212 318,196 302,199" fill="#d13b2e" />
              <polygon points="316,196 352,178 380,196 348,199" fill="#f7a095" />
              <polygon points="316,196 348,199 380,196 350,214" fill="#d13b2e" />
              <circle cx="364" cy="193" r="2" fill="#ffffff" />
            </g>

            {/* ORIGAMI REEF FISH #2 (Swimming Right-to-Left above Center-Right) */}
            <g className="animate-origami-swim-rev">
              <polygon points="1030,152 1008,166 1024,169" fill="#9fc7e8" />
              <polygon points="1028,180 1008,166 1024,169" fill="#3b76a8" />
              <polygon points="1010,166 974,148 948,166 978,169" fill="#9fc7e8" />
              <polygon points="1010,166 978,169 948,166 976,184" fill="#3b76a8" />
              <circle cx="962" cy="164" r="2" fill="#ffffff" />
            </g>

            {/* ORIGAMI REEF FISH #3 (Small Amber/Coral Fish near Center) */}
            <g className="animate-origami-swim">
              <polygon points="620,218 634,228 624,230" fill="#f5b995" />
              <polygon points="622,238 634,228 624,230" fill="#d96b4e" />
              <polygon points="632,228 656,216 674,228 652,230" fill="#f5b995" />
              <polygon points="632,228 652,230 674,228 654,240" fill="#d96b4e" />
              <circle cx="664" cy="226" r="1.5" fill="#ffffff" />
            </g>

            {/* LAYER 2: Mid Faceted Origami Sand Dune & Rock Ridge */}
            <path
              d="M0,380 L0,286 L210,254 L430,304 L670,266 L910,308 L1160,258 L1340,294 L1440,274 L1440,380 Z"
              fill="#0f2c4a"
              className="kirie-shadow-md"
            />
            {/* Faceted Sand & Rock Planes for Texture */}
            <polygon points="210,254 320,280 265,335 140,300" fill="#184169" opacity="0.7" />
            <polygon points="670,266 790,288 730,340 580,302" fill="#184169" opacity="0.65" />
            <polygon points="1160,258 1270,286 1210,338 1070,304" fill="#184169" opacity="0.7" />

            {/* FOREGROUND ORIGAMI ROCKS, PEBBLES & STARFISH */}
            <g className="kirie-shadow-sm">
              {/* Left angular origami rock */}
              <polygon points="285,342 325,302 368,316 382,352 292,358" fill="#1b446b" />
              <polygon points="325,302 368,316 340,346" fill="#2a608f" />
              {/* Center-right angular origami rock */}
              <polygon points="815,348 852,312 898,324 912,358 825,362" fill="#1b446b" />
              <polygon points="852,312 898,324 868,350" fill="#2a608f" />
              {/* Scattered origami sand pebbles */}
              <polygon points="560,332 576,322 590,334 574,342" fill="#265985" />
              <polygon points="602,340 614,334 624,342 610,348" fill="#1f4d75" />
              <polygon points="1075,330 1094,320 1108,334 1088,342" fill="#265985" />
            </g>

            {/* ORIGAMI STARFISH #1 (Vermilion) & #2 (Coral) */}
            <polygon
              points="515,302 522,315 536,316 525,325 529,338 515,331 501,338 505,325 494,316 508,315"
              fill="#e65245"
            />
            <polygon
              points="1028,314 1033,323 1043,324 1035,330 1038,339 1028,334 1018,339 1021,330 1013,324 1023,323"
              fill="#f07e71"
              opacity="0.9"
            />

            {/* LAYER 3: Foreground Deep Abyssal Paper-Cut Seabed */}
            <path
              d="M0,380 L0,330 L260,312 L560,348 L860,318 L1170,346 L1440,320 L1440,380 Z"
              fill="#071729"
              className="kirie-shadow-lg"
            />
            {/* Subtle Faceted Foreground Sand Ridges */}
            <polygon points="260,312 410,332 340,375 160,355" fill="#0c243d" opacity="0.7" />
            <polygon points="860,318 1020,334 950,376 760,358" fill="#0c243d" opacity="0.7" />

            {/* Rising Bubbles from Coral Reef */}
            <circle cx="238" cy="128" r="4" fill="#ffffff" opacity="0.45" />
            <circle cx="254" cy="96" r="2.5" fill="#ffffff" opacity="0.35" />
            <circle cx="386" cy="176" r="2.5" fill="#ffffff" opacity="0.35" />
            <circle cx="1162" cy="118" r="3.5" fill="#ffffff" opacity="0.42" />
            <circle cx="1146" cy="86" r="2.2" fill="#ffffff" opacity="0.3" />
          </svg>
        </div>

        {/* Abyssal Seabed Footer Bar (extra bottom padding for floating bottom navbar) */}
        <footer className="bg-[#071729] text-[#e6eff7] pt-7 pb-24 sm:pb-24 px-4 sm:px-6 lg:px-8 border-t border-white/10">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 font-mono-jp text-xs">
            <div className="flex items-center gap-3">
              <Logo isDarkMode={true} className="w-8 h-8 shrink-0" />
              <span className="text-[#c5d7e8]">
                &copy; {new Date().getFullYear()} Nicholas Kenji &bull; nicholaskenji.com
              </span>
            </div>

            <button
              onClick={scrollToTop}
              className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white font-mono-jp text-xs font-bold uppercase tracking-wider transition-all cursor-pointer"
            >
              Surface &uarr;
            </button>
          </div>
        </footer>
      </div>
    </section>
  );
}
