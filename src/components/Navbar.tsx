import React, { useState } from 'react';
import { Activity, Menu, X, ArrowUpRight } from 'lucide-react';
import { AdoreLogo } from './AdoreLogo';

interface NavbarProps {
  apiLatencyMs: number | null;
  isConnected: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ apiLatencyMs, isConnected }) => {
  const [open, setOpen] = useState(false);

  const navLinks = [
    { label: '4 Frentes', href: '#frentes' },
    { label: 'Tech Lab', href: '#tech-lab' },
    { label: 'AdoreIT Gestão', href: '#saas' },
    { label: 'Contato', href: '#contato' },
  ];

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-4 sm:px-6 pt-4">
      <div className="max-w-7xl mx-auto glass-panel rounded-2xl px-4 sm:px-6 py-3 flex items-center justify-between shadow-2xl shadow-black/40">
        <a href="#top" aria-label="AdoreIT Home">
          <AdoreLogo compact />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-white transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#E6192E] hover:after:w-full after:transition-all"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Live Telemetry Pill + CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="#tech-lab"
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/90 border border-slate-700/70 text-xs font-mono text-slate-300 hover:border-sky-400/50 transition-colors"
            title="Telemetria em tempo real via Server-Sent Events (SSE)"
          >
            <span
              className={`w-2 h-2 rounded-full ${
                isConnected ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'
              }`}
            />
            <Activity className="w-3.5 h-3.5 text-sky-400" />
            <span>{apiLatencyMs !== null ? `${apiLatencyMs}ms` : 'SSE...'}</span>
          </a>

          <a
            href="#contato"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#E6192E] hover:bg-[#ff263d] text-white text-sm font-semibold shadow-lg shadow-[#E6192E]/30 transition-all hover:-translate-y-0.5"
          >
            Iniciar Projeto
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="md:hidden p-2 rounded-lg text-slate-200 hover:bg-white/10"
          aria-label="Abrir menu"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <div className="md:hidden max-w-7xl mx-auto mt-2 glass-panel rounded-2xl p-4 flex flex-col gap-3">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="px-3 py-2 rounded-lg text-slate-200 hover:bg-white/5 font-medium"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contato"
            onClick={() => setOpen(false)}
            className="mt-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#E6192E] text-white text-sm font-semibold"
          >
            Iniciar Projeto
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      )}
    </header>
  );
};
