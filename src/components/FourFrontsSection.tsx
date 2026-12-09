import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Globe, ShieldCheck, Compass, ArrowUpRight } from 'lucide-react';

export type FrontKey = 'sistemas' | 'sites' | 'sustentacao' | 'consultoria';

interface FourFrontsSectionProps {
  onSelectFront: (front: FrontKey) => void;
}

const FRONTS: Array<{
  key: FrontKey;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  stack: string[];
  icon: React.FC<{ className?: string }>;
  accent: string;
}> = [
  {
    key: 'sistemas',
    number: '01',
    title: 'Desenvolvimento de Sistemas Sob Demanda',
    subtitle: 'APIs, ERPs, Portais & Microsserviços',
    description:
      'Arquiteturas escaláveis desenhadas exatamente para a regra de negócio da sua empresa, com integrações em tempo real, mensageria e alta segurança.',
    stack: ['TypeScript', 'Node.js / Hono', 'PostgreSQL / Redis', 'Docker & Cloud'],
    icon: Code2,
    accent: 'from-[#E6192E]/20 to-rose-500/5 text-[#E6192E]',
  },
  {
    key: 'sites',
    number: '02',
    title: 'Criação de Sites & Experiências Web',
    subtitle: 'WebGL 3D, SSR & Core Web Vitals 98+',
    description:
      'Sites institucionais, landing pages de alta conversão e plataformas web com design futurista, animações fluidas a 60fps e SEO técnico impecável.',
    stack: ['React 19', 'Three.js / WebGL', 'Tailwind CSS', 'Edge CDN'],
    icon: Globe,
    accent: 'from-sky-500/20 to-blue-600/5 text-sky-400',
  },
  {
    key: 'sustentacao',
    number: '03',
    title: 'Sustentação de TI & SRE 24/7',
    subtitle: 'Observabilidade, Cloud & Zero-Downtime',
    description:
      'Operação contínua para manter seus sistemas no ar: monitoramento proativo, pipelines CI/CD, automação de backups, patches de segurança e evolução de legado.',
    stack: ['OpenTelemetry', 'CI/CD', 'FinOps Cloud', 'SLA Dedicado'],
    icon: ShieldCheck,
    accent: 'from-emerald-500/20 to-teal-500/5 text-emerald-400',
  },
  {
    key: 'consultoria',
    number: '04',
    title: 'Consultoria Estratégica & IA',
    subtitle: 'Arquitetura, Dados & Automação Inteligente',
    description:
      'Diagnóstico técnico profundo, migração para nuvem, governança LGPD e implantação de fluxos com Inteligência Artificial para reduzir custos operacionais.',
    stack: ['Arquitetura DDD', 'LLMs & RAG', 'Migração Cloud', 'Governança'],
    icon: Compass,
    accent: 'from-indigo-500/20 to-violet-500/5 text-indigo-300',
  },
];

export const FourFrontsSection: React.FC<FourFrontsSectionProps> = ({ onSelectFront }) => {
  return (
    <section id="frentes" className="relative py-24 px-4 sm:px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
        <div>
          <span className="text-xs font-mono uppercase tracking-[0.22em] text-[#E6192E] font-semibold">
            // Atuação Estratégica
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold text-white tracking-tight">
            Quatro frentes de engenharia,{' '}
            <span className="text-slate-400">um único padrão de excelência.</span>
          </h2>
        </div>
        <p className="text-slate-400 max-w-md text-sm sm:text-base leading-relaxed">
          Serviços que geram resultado desde o primeiro contrato, sustentados pelas tecnologias
          mais modernas do mercado.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {FRONTS.map((front, idx) => {
          const Icon = front.icon;
          return (
            <motion.div
              key={front.key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="glass-panel glass-panel-hover rounded-2xl p-6 sm:p-8 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-6">
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${front.accent} border border-white/10 flex items-center justify-center`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="font-mono text-xs text-slate-500 border border-slate-800 px-2.5 py-1 rounded-full">
                    FRENTE {front.number}
                  </span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-bold text-white group-hover:text-sky-300 transition-colors">
                  {front.title}
                </h3>
                <p className="text-xs font-mono text-slate-400 mt-1 mb-4">{front.subtitle}</p>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  {front.description}
                </p>
              </div>

              <div className="mt-8 pt-5 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {front.stack.map((tech) => (
                    <span
                      key={tech}
                      className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-slate-900/90 text-slate-300 border border-slate-800"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href="#tech-lab"
                  onClick={() => onSelectFront(front.key)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#E6192E] hover:text-rose-400 transition-colors"
                >
                  Simular Arquitetura
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};
