import React, { useEffect, useState } from 'react';
import { Activity, Cpu, Database, Server, Sparkles, Terminal } from 'lucide-react';
import type { TelemetryData } from './HeroSection';
import type { FrontKey } from './FourFrontsSection';

interface BlueprintResponse {
  title: string;
  frontend: string[];
  backend: string[];
  infra: string[];
  aiAndData: string[];
  deliveryModel: string;
  computeMs: number;
}

interface TechLabSectionProps {
  telemetry: TelemetryData | null;
  history: TelemetryData[];
  selectedFront: FrontKey;
}

export const TechLabSection: React.FC<TechLabSectionProps> = ({
  telemetry,
  history,
  selectedFront,
}) => {
  const [serviceType, setServiceType] = useState<'sistemas' | 'sites' | 'sustentacao' | 'consultoria' | 'saas'>(
    selectedFront
  );
  const [scale, setScale] = useState<'startup' | 'growth' | 'enterprise'>('growth');
  const [priority, setPriority] = useState<'velocidade' | 'escala' | 'custo-beneficio'>('escala');
  const [blueprint, setBlueprint] = useState<BlueprintResponse | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setServiceType(selectedFront);
  }, [selectedFront]);

  const fetchBlueprint = async (
    svc = serviceType,
    sc = scale,
    prio = priority
  ) => {
    setLoading(true);
    try {
      const res = await fetch('/api/architecture/recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ serviceType: svc, scale: sc, priority: prio }),
      });
      if (res.ok) {
        const data = (await res.json()) as BlueprintResponse;
        setBlueprint(data);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlueprint(serviceType, scale, priority);
  }, [serviceType, scale, priority]);

  return (
    <section id="tech-lab" className="relative py-24 px-4 sm:px-6 max-w-7xl mx-auto">
      <div className="mb-12">
        <span className="text-xs font-mono uppercase tracking-[0.22em] text-sky-400 font-semibold">
          // Prova Técnica em Tempo Real
        </span>
        <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold text-white tracking-tight">
          Tech Lab: <span className="text-[#E6192E]">Front-End & Back-End</span> em Ação
        </h2>
        <p className="mt-3 text-slate-400 max-w-2xl text-sm sm:text-base">
          Esta própria página está conectada a um servidor{' '}
          <code className="text-sky-300 font-mono">Node.js 24 + Hono + SQLite</code> enviando
          telemetria contínua via <code className="text-sky-300 font-mono">Server-Sent Events</code>{' '}
          e gerando blueprints de arquitetura sob demanda.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Live SSE Telemetry Console */}
        <div className="lg:col-span-5 glass-panel rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div className="flex items-center gap-2.5">
                <Terminal className="w-5 h-5 text-emerald-400" />
                <span className="font-mono text-sm font-semibold text-white">
                  GET /api/telemetry/stream
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/25">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                SSE LIVE
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 my-5">
              <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800/80">
                <div className="flex items-center gap-1.5 text-[11px] font-mono text-slate-400">
                  <Activity className="w-3.5 h-3.5 text-sky-400" />
                  LATÊNCIA API
                </div>
                <div className="mt-1 text-xl font-mono font-bold text-white">
                  {telemetry ? `${telemetry.apiLatencyMs} ms` : '--'}
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800/80">
                <div className="flex items-center gap-1.5 text-[11px] font-mono text-slate-400">
                  <Database className="w-3.5 h-3.5 text-emerald-400" />
                  SQLITE PING
                </div>
                <div className="mt-1 text-xl font-mono font-bold text-white">
                  {telemetry ? `${telemetry.dbLatencyMs} ms` : '--'}
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800/80">
                <div className="flex items-center gap-1.5 text-[11px] font-mono text-slate-400">
                  <Server className="w-3.5 h-3.5 text-[#E6192E]" />
                  THROUGHPUT
                </div>
                <div className="mt-1 text-xl font-mono font-bold text-white">
                  {telemetry ? `${telemetry.throughputRps} rps` : '--'}
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800/80">
                <div className="flex items-center gap-1.5 text-[11px] font-mono text-slate-400">
                  <Cpu className="w-3.5 h-3.5 text-indigo-400" />
                  MEMÓRIA NODE
                </div>
                <div className="mt-1 text-xl font-mono font-bold text-white">
                  {telemetry ? `${telemetry.memoryProcessMb} MB` : '--'}
                </div>
              </div>
            </div>

            {/* Live Stream Log */}
            <div className="rounded-xl bg-[#020611] border border-slate-800/90 p-3.5 font-mono text-[11px] text-slate-300 space-y-1.5 h-44 overflow-hidden">
              <div className="text-slate-500">// Últimos pacotes SSE recebidos do backend:</div>
              {history.slice(0, 5).map((item, i) => (
                <div key={`${item.timestamp}-${i}`} className="truncate text-emerald-300/90">
                  <span className="text-slate-500">[{item.timestamp.slice(11, 19)}]</span>{' '}
                  api={item.apiLatencyMs}ms db={item.dbLatencyMs}ms rps={item.throughputRps} status=
                  <span className="text-sky-400">{item.edgeStatus}</span>
                </div>
              ))}
              {history.length === 0 && (
                <div className="text-amber-400">Estabelecendo conexão EventSource...</div>
              )}
            </div>
          </div>

          <div className="mt-4 text-[11px] font-mono text-slate-500 flex items-center justify-between">
            <span>Runtime: Node.js 24 • node:sqlite</span>
            <span>Uptime: {telemetry ? `${telemetry.uptimeSec}s` : '0s'}</span>
          </div>
        </div>

        {/* Right: Interactive Architecture Blueprint Engine */}
        <div className="lg:col-span-7 glass-panel rounded-2xl p-6 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-800">
            <div className="flex items-center gap-2.5">
              <Sparkles className="w-5 h-5 text-[#E6192E]" />
              <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                Gerador de Arquitetura AdoreIT
              </h3>
            </div>
            <span className="font-mono text-[11px] text-sky-300 bg-sky-500/10 border border-sky-500/20 px-2.5 py-1 rounded-full">
              POST /api/architecture/recommend
            </span>
          </div>

          {/* Controls */}
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] font-mono text-slate-400 mb-1.5">
                FRENTE / PRODUTO
              </label>
              <select
                value={serviceType}
                onChange={(e) => setServiceType(e.target.value as typeof serviceType)}
                className="w-full rounded-xl bg-slate-950 border border-slate-800 px-3 py-2.5 text-sm text-white focus:outline-none focus:border-[#E6192E]"
              >
                <option value="sistemas">Sistemas Sob Demanda</option>
                <option value="sites">Sites & WebGL</option>
                <option value="sustentacao">Sustentação de TI</option>
                <option value="consultoria">Consultoria & IA</option>
                <option value="saas">SaaS Gestão (Produto)</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-mono text-slate-400 mb-1.5">
                ESTÁGIO DA EMPRESA
              </label>
              <select
                value={scale}
                onChange={(e) => setScale(e.target.value as typeof scale)}
                className="w-full rounded-xl bg-slate-950 border border-slate-800 px-3 py-2.5 text-sm text-white focus:outline-none focus:border-[#E6192E]"
              >
                <option value="startup">Pequeno Negócio / Startup</option>
                <option value="growth">Em Expansão (Growth)</option>
                <option value="enterprise">Corporativo / Alta Escala</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-mono text-slate-400 mb-1.5">
                PRIORIDADE
              </label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as typeof priority)}
                className="w-full rounded-xl bg-slate-950 border border-slate-800 px-3 py-2.5 text-sm text-white focus:outline-none focus:border-[#E6192E]"
              >
                <option value="velocidade">Velocidade de Entrega</option>
                <option value="escala">Escalabilidade Máxima</option>
                <option value="custo-beneficio">Custo-Benefício</option>
              </select>
            </div>
          </div>

          {/* Blueprint Output */}
          {blueprint && (
            <div className="mt-6 rounded-xl bg-[#020815] border border-slate-800/90 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div>
                  <div className="text-xs font-mono text-emerald-400">
                    BLUEPRINT RECOMENDADO {loading ? '(atualizando...)' : ''}
                  </div>
                  <h4 className="font-display text-lg font-bold text-white">{blueprint.title}</h4>
                </div>
                <span className="text-xs font-mono text-slate-400">
                  Calculado em {blueprint.computeMs}ms
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="p-3 rounded-lg bg-slate-900/70 border border-slate-800">
                  <div className="font-mono text-sky-400 font-semibold mb-2">FRONT-END</div>
                  <ul className="space-y-1 text-slate-300">
                    {blueprint.frontend.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </div>

                <div className="p-3 rounded-lg bg-slate-900/70 border border-slate-800">
                  <div className="font-mono text-[#E6192E] font-semibold mb-2">BACK-END & APIS</div>
                  <ul className="space-y-1 text-slate-300">
                    {blueprint.backend.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </div>

                <div className="p-3 rounded-lg bg-slate-900/70 border border-slate-800">
                  <div className="font-mono text-emerald-400 font-semibold mb-2">CLOUD & DEVOPS</div>
                  <ul className="space-y-1 text-slate-300">
                    {blueprint.infra.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </div>

                <div className="p-3 rounded-lg bg-slate-900/70 border border-slate-800">
                  <div className="font-mono text-indigo-300 font-semibold mb-2">DADOS & IA</div>
                  <ul className="space-y-1 text-slate-300">
                    {blueprint.aiAndData.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-mono text-slate-300">
                  Modelo de Entrega: <strong className="text-white">{blueprint.deliveryModel}</strong>
                </span>
                <a
                  href="#contato"
                  className="text-[#E6192E] hover:text-rose-400 font-semibold transition-colors"
                >
                  Solicitar este projeto →
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
