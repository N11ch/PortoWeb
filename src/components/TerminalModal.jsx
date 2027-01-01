import { useState, useEffect, useRef } from 'react';
import { projectsData, skillsData } from '../data/projects';

export default function TerminalModal({ isOpen, onClose }) {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([
    { type: 'system', text: 'nicholaskenji.com interactive shell — v1.0' },
    { type: 'system', text: 'Type "help" to list available commands.' },
  ]);
  const endRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [history, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCommand = (e) => {
    e.preventDefault();
    const cmd = input.trim().toLowerCase();
    if (!cmd) return;

    const newHistory = [...history, { type: 'user', text: `$ ${input}` }];

    switch (cmd) {
      case 'help':
        newHistory.push({
          type: 'output',
          text: 'Available Commands:\n  about     — Print bio & background summary\n  projects  — List featured projects\n  skills    — List technical stack\n  contact   — Display contact details\n  clear     — Clear terminal screen\n  exit      — Close terminal',
        });
        break;

      case 'about':
        newHistory.push({
          type: 'output',
          text: 'Nicholas Kenji — Computer Science Student at BINUS University\nPrimary Focus: Full-Stack Web Development (React, TypeScript, NestJS, PostgreSQL)\nSecondary: Mobile Development (Flutter, Kotlin)\nTools: Git, GitHub, Prisma ORM, Supabase, Antigravity CLI',
        });
        break;

      case 'projects': {
        const projList = projectsData
          .map((p) => `[${p.category.toUpperCase()}] ${p.title}`)
          .join('\n');
        newHistory.push({ type: 'output', text: `Featured Projects:\n${projList}` });
        break;
      }

      case 'skills': {
        const skillList = skillsData
          .map((s) => `• ${s.name} (${s.category})`)
          .join('\n');
        newHistory.push({ type: 'output', text: `Technical Stack:\n${skillList}` });
        break;
      }

      case 'contact':
        newHistory.push({
          type: 'output',
          text: 'Email    : nicholas.aang89@gmail.com\nGitHub   : https://github.com/N11ch\nLinkedIn : https://www.linkedin.com/in/nicholas-kenji-angesti-77575532b/',
        });
        break;

      case 'clear':
        setHistory([]);
        setInput('');
        return;

      case 'exit':
        onClose();
        setInput('');
        return;

      default:
        newHistory.push({
          type: 'error',
          text: `Command not found: "${cmd}". Type "help" for available commands.`,
        });
        break;
    }

    setHistory(newHistory);
    setInput('');
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#081626]/75 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-3xl rounded-2xl border border-[#9fc7e8]/20 bg-[#0a1c30] text-[#e6eff7] font-mono-jp shadow-[0_24px_60px_rgba(4,12,24,0.55)] overflow-hidden flex flex-col h-[500px] max-h-[85vh]"
      >
        {/* Terminal Header Bar */}
        <div className="flex items-center justify-between px-4 py-3 bg-[#0e2a47]/90 border-b border-[#9fc7e8]/15 text-xs">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              aria-label="Close terminal"
              className="w-3 h-3 rounded-full bg-[#d13b2e] hover:bg-[#e65245] transition-colors cursor-pointer"
            />
            <span className="w-3 h-3 rounded-full bg-[#74addb]/70" />
            <span className="w-3 h-3 rounded-full bg-[#3b76a8]/80" />
            <span className="ml-2 text-[#c5d7e8] font-semibold tracking-wide">
              nk@nicholaskenji.com:~
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-2.5 py-1 rounded-lg bg-white/8 hover:bg-white/15 border border-white/10 text-[#c5d7e8] hover:text-white text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer"
          >
            Close [ESC]
          </button>
        </div>

        {/* Terminal Output Area */}
        <div className="p-4 sm:p-5 flex-1 overflow-y-auto space-y-2.5 text-xs leading-relaxed">
          {history.map((item, idx) => (
            <div
              key={idx}
              className={`whitespace-pre-wrap ${
                item.type === 'user'
                  ? 'text-[#9fc7e8] font-bold'
                  : item.type === 'error'
                    ? 'text-[#f07e71]'
                    : item.type === 'system'
                      ? 'text-[#74addb]'
                      : 'text-[#e6eff7]/90'
              }`}
            >
              {item.text}
            </div>
          ))}
          <div ref={endRef} />
        </div>

        {/* Input Bar */}
        <form
          onSubmit={handleCommand}
          className="px-4 py-3 border-t border-[#9fc7e8]/15 bg-[#081728] flex items-center gap-2.5"
        >
          <span className="text-[#e65245] font-bold">$</span>
          <input
            type="text"
            autoFocus
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="type a command (help, about, projects, skills, contact)..."
            className="w-full bg-transparent text-[#f1f6fb] placeholder:text-[#74addb]/50 font-mono-jp text-xs focus:outline-none"
          />
        </form>
      </div>
    </div>
  );
}
