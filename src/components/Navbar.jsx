import { useState, useEffect } from 'react';
import Logo from './Logo';

export default function Navbar({ isDarkMode, setIsDarkMode, onOpenTerminal }) {
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 260;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' },
  ];

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const target = document.getElementById(id);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="fixed bottom-4 sm:bottom-5 left-1/2 -translate-x-1/2 z-50 w-fit max-w-[calc(100%-1.5rem)]">
      {/* Mobile Menu Drawer (opens upward above the compact pill) */}
      {mobileMenuOpen && (
        <div className="mb-2.5 rounded-2xl p-2.5 sm:hidden space-y-1 backdrop-blur-xl bg-[var(--washi-surface)]/92 border border-[var(--paper-border)] shadow-[0_12px_32px_rgba(7,23,41,0.24)] min-w-[200px]">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className={`w-full text-left px-3.5 py-2 rounded-xl font-mono-jp text-xs font-bold uppercase tracking-wider cursor-pointer ${
                activeSection === link.id
                  ? 'bg-[var(--prussian)] text-[var(--washi-surface)]'
                  : 'text-[var(--sumi)] hover:bg-[var(--washi-mid)]/60'
              }`}
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenTerminal();
            }}
            className="w-full px-3.5 py-2 rounded-xl bg-[var(--washi-mid)] text-[var(--prussian)] font-mono-jp text-xs font-bold uppercase tracking-wider text-left cursor-pointer"
          >
            &gt;_ Terminal CLI
          </button>
        </div>
      )}

      {/* Compact Frosted Bottom Pill */}
      <div className="rounded-full px-2.5 sm:px-3 py-1.5 flex items-center gap-1.5 sm:gap-2 backdrop-blur-xl bg-[var(--washi-surface)]/80 border border-[var(--paper-border)] shadow-[0_12px_32px_rgba(7,23,41,0.22)]">
        {/* Origami NK Brand Mark */}
        <button
          onClick={() => scrollToSection('home')}
          title="Back to Home"
          className="flex items-center justify-center p-1 rounded-full shrink-0 group cursor-pointer hover:bg-[var(--washi-mid)]/60 transition-colors"
        >
          <Logo
            isDarkMode={isDarkMode}
            className="w-7 h-7 transition-transform duration-300 group-hover:scale-105"
          />
        </button>

        <div className="hidden sm:block h-4 w-px bg-[var(--paper-border)]" />

        {/* Desktop Nav Links */}
        <nav className="hidden sm:flex items-center gap-0.5">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className={`px-3 py-1.5 rounded-full text-[11px] font-mono-jp font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[var(--prussian)] text-[var(--washi-surface)] shadow-sm'
                    : 'text-[var(--sumi-muted)] hover:text-[var(--sumi)] hover:bg-[var(--washi-mid)]/65'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        <div className="hidden sm:block h-4 w-px bg-[var(--paper-border)]" />

        {/* Right Controls */}
        <div className="hidden sm:flex items-center gap-1.5 shrink-0">
          <button
            onClick={onOpenTerminal}
            title="Open Terminal CLI"
            className="px-2.5 py-1.5 rounded-full bg-[var(--washi-mid)]/80 hover:bg-[var(--washi-mid)] text-[var(--prussian)] font-mono-jp text-[11px] font-bold transition-colors cursor-pointer"
          >
            &gt;_
          </button>

          <button
            onClick={() => setIsDarkMode((prev) => !prev)}
            title={isDarkMode ? 'Switch to Daylight' : 'Switch to Midnight'}
            className="px-3 py-1.5 rounded-full bg-[var(--prussian)] hover:opacity-90 text-[var(--washi-surface)] font-mono-jp text-[11px] font-bold flex items-center gap-1.5 transition-opacity cursor-pointer"
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                isDarkMode ? 'bg-[#9fc7e8]' : 'bg-[#d13b2e]'
              }`}
            />
            <span>{isDarkMode ? 'Day' : 'Night'}</span>
          </button>
        </div>

        {/* Mobile Compact Actions */}
        <div className="flex sm:hidden items-center gap-1.5">
          <button
            onClick={() => setIsDarkMode((prev) => !prev)}
            className="px-2.5 py-1.5 rounded-full bg-[var(--prussian)] text-[var(--washi-surface)] font-mono-jp text-[11px] font-bold cursor-pointer"
            aria-label="Toggle theme"
          >
            {isDarkMode ? 'Day' : 'Night'}
          </button>
          <button
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="px-3 py-1.5 rounded-full bg-[var(--washi-mid)] text-[var(--sumi)] font-mono-jp text-[11px] font-bold cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>
    </header>
  );
}
