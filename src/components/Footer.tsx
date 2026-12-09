import React from 'react';
import { AdoreLogo } from './AdoreLogo';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-slate-800/80 bg-[#020813] py-12 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <AdoreLogo />

        <div className="text-center md:text-right space-y-1">
          <div className="text-xs font-mono text-slate-400">
            Stack: React 19 • TypeScript • Three.js WebGL • Tailwind CSS • Hono • Node.js 24 SQLite
          </div>
          <div className="text-xs text-slate-500">
            © {new Date().getFullYear()} AdoreIT — Inovação em Tecnologia. Todos os direitos reservados.
          </div>
        </div>
      </div>
    </footer>
  );
};
