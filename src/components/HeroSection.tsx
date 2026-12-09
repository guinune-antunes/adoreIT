import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Cpu, Layers, Sparkles, Terminal } from 'lucide-react';
import { HeroCanvas3D } from './HeroCanvas3D';

export interface TelemetryData {
  timestamp: string;
  uptimeSec: number;
  dbLatencyMs: number;
  apiLatencyMs: number;
  memoryProcessMb: number;
  systemMemUsedPct: number;
  cpuLoad: number;
  throughputRps: number;
  edgeStatus: string;
}

interface HeroSectionProps {
  telemetry: TelemetryData | null;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ telemetry }) => {
  return (
    <section
      id="top"
      className="relative min-h-screen flex flex-col justify-center pt-28 pb-16 overflow-hidden cyber-grid"
    >
      {/* Radial Navy & Red Ambient Glows */}
      <div className="absolute -top-40 -left-40 w-[520px] h-[520px] bg-blue-600/20 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute top-1/3 -right-32 w-[460px] h-[460px] bg-[#E6192E]/18 rounded-full blur-[140px] pointer-events-none" />

      {/* Interactive Three.js 3D WebGL Mesh */}
      <HeroCanvas3D />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 w-full">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full glass-panel text-xs font-mono text-sky-300 mb-6"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#E6192E]" />
            <span>WEBGL 3D • REAL-TIME SSE • NODE 24 SQLITE • CLOUD-NATIVE</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="font-display text-4xl sm:text-6xl lg:text-[4.25rem] font-bold tracking-tight text-white leading-[1.06]"
          >
            Engenharia de Software{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E6192E] via-rose-400 to-sky-400">
              de Próxima Geração
            </span>{' '}
            para o seu Negócio.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="mt-6 text-lg sm:text-xl text-slate-300 leading-relaxed max-w-2xl"
          >
            A <strong className="text-white">AdoreIT</strong> une{' '}
            <span className="text-white font-medium">serviços de alta complexidade</span>{' '}
            (sistemas sob demanda, sites, sustentação de TI e consultoria) ao desenvolvimento de{' '}
            <span className="text-sky-300 font-medium">produtos SaaS próprios</span> para escalar
            empresas com tecnologia real.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#tech-lab"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#E6192E] hover:bg-[#ff263d] text-white font-semibold shadow-xl shadow-[#E6192E]/30 transition-all hover:-translate-y-0.5"
            >
              Testar Tech Lab Ao Vivo
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#saas"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl glass-panel hover:border-sky-400/50 text-slate-100 font-semibold transition-all hover:-translate-y-0.5"
            >
              <Layers className="w-4 h-4 text-sky-400" />
              Explorar AdoreIT Gestão (SaaS)
            </a>
          </motion.div>
        </div>

        {/* Live Full-Stack Telemetry Bar */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="mt-16 glass-panel rounded-2xl p-4 sm:p-5 grid grid-cols-2 lg:grid-cols-4 gap-4"
        >
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
              <Terminal className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                Backend API Latency
              </div>
              <div className="text-lg font-mono font-bold text-white">
                {telemetry ? `${telemetry.apiLatencyMs} ms` : 'Conectando...'}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-sky-500/10 border border-sky-500/20 text-sky-400">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                SQLite Round-Trip
              </div>
              <div className="text-lg font-mono font-bold text-white">
                {telemetry ? `${telemetry.dbLatencyMs} ms` : '--'}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-[#E6192E]/10 border border-[#E6192E]/25 text-[#E6192E]">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                Edge Throughput
              </div>
              <div className="text-lg font-mono font-bold text-white">
                {telemetry ? `${telemetry.throughputRps} req/s` : '--'}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-300">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                Frontend Engine
              </div>
              <div className="text-lg font-mono font-bold text-white">
                React 19 + Three.js
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
