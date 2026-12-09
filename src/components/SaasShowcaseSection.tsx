import React, { useEffect, useState } from 'react';
import { BarChart3, CheckCircle2, Plus, RefreshCw, Repeat, TrendingUp, Wallet } from 'lucide-react';

interface SaasTransaction {
  id: number;
  title: string;
  category: string;
  type: 'receita' | 'assinatura' | 'despesa';
  amount: number;
  status: string;
  created_at: string;
}

interface SaasOverview {
  metrics: {
    faturamento: number;
    mrr: number;
    despesas: number;
    saldoLiquido: number;
    totalLancamentos: number;
  };
  transactions: SaasTransaction[];
}

const formatBRL = (value: number) =>
  value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

export const SaasShowcaseSection: React.FC = () => {
  const [data, setData] = useState<SaasOverview | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const loadData = async () => {
    const res = await fetch('/api/saas/overview');
    if (res.ok) {
      setData((await res.json()) as SaasOverview);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const simulateTransaction = async (type: 'receita' | 'assinatura') => {
    setSubmitting(true);
    try {
      const payload =
        type === 'assinatura'
          ? {
              title: `Nova Assinatura SaaS #${Math.floor(Math.random() * 900 + 100)}`,
              category: 'SaaS Recorrente',
              type: 'assinatura',
              amount: 297,
            }
          : {
              title: `Venda Rápida PDV #${Math.floor(Math.random() * 9000 + 1000)}`,
              category: 'Vendas',
              type: 'receita',
              amount: Math.floor(Math.random() * 450 + 180),
            };

      const res = await fetch('/api/saas/transactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        await loadData();
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="saas" className="relative py-24 px-4 sm:px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left: Business Model & Product Narrative */}
        <div className="lg:col-span-5">
          <span className="text-xs font-mono uppercase tracking-[0.22em] text-[#E6192E] font-semibold">
            // Produto Próprio + Modelo Híbrido
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-white leading-tight">
            AdoreIT Gestão: <span className="text-sky-400">SaaS simples</span> para pequenos
            negócios.
          </h2>
          <p className="mt-4 text-slate-300 leading-relaxed">
            Em paralelo aos contratos de serviços que geram caixa imediato, desenvolvemos produtos
            próprios por assinatura para construir receita recorrente previsível.
          </p>

          <div className="mt-6 space-y-3.5">
            {[
              {
                title: 'Controle Financeiro & Fluxo de Caixa em Tempo Real',
                desc: 'Visão clara de receitas, despesas e saldo líquido sem planilhas complexas.',
              },
              {
                title: 'Vendas, PDV & Assinaturas Integradas',
                desc: 'Lance vendas em segundos e acompanhe sua recorrência mensal (MRR).',
              },
              {
                title: 'Arquitetura Cloud Multi-Tenant Segura',
                desc: 'Mesma base tecnológica de alta disponibilidade usada em nossos sistemas sob demanda.',
              },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-semibold text-white">{item.title}</div>
                  <div className="text-xs text-slate-400 mt-0.5">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              disabled={submitting}
              onClick={() => simulateTransaction('receita')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-sky-500/15 hover:bg-sky-500/25 border border-sky-400/40 text-sky-300 text-xs font-semibold transition-all disabled:opacity-50 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Simular Venda no SaaS
            </button>

            <button
              type="button"
              disabled={submitting}
              onClick={() => simulateTransaction('assinatura')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#E6192E]/15 hover:bg-[#E6192E]/25 border border-[#E6192E]/40 text-rose-300 text-xs font-semibold transition-all disabled:opacity-50 cursor-pointer"
            >
              <Repeat className="w-4 h-4" />
              Simular Nova Assinatura
            </button>
          </div>
        </div>

        {/* Right: Live Interactive Mini-ERP Preview backed by SQLite */}
        <div className="lg:col-span-7 glass-panel rounded-2xl p-5 sm:p-7 border border-slate-700/60 shadow-2xl">
          <div className="flex items-center justify-between pb-4 border-b border-slate-800">
            <div className="flex items-center gap-2.5">
              <div className="w-3 h-3 rounded-full bg-[#E6192E]" />
              <div className="w-3 h-3 rounded-full bg-amber-400" />
              <div className="w-3 h-3 rounded-full bg-emerald-400" />
              <span className="ml-2 font-mono text-xs text-slate-300">
                app.adoreit.com.br/gestao — Demo Conectada ao SQLite
              </span>
            </div>
            <button
              type="button"
              onClick={loadData}
              className="text-slate-400 hover:text-white transition-colors cursor-pointer"
              title="Atualizar dados"
            >
              <RefreshCw className={`w-4 h-4 ${submitting ? 'animate-spin' : ''}`} />
            </button>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 my-5">
            <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Faturamento Total</span>
                <TrendingUp className="w-4 h-4 text-emerald-400" />
              </div>
              <div className="mt-2 font-display text-xl font-bold text-white">
                {data ? formatBRL(data.metrics.faturamento) : '--'}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>MRR (Recorrência)</span>
                <Repeat className="w-4 h-4 text-[#E6192E]" />
              </div>
              <div className="mt-2 font-display text-xl font-bold text-white">
                {data ? formatBRL(data.metrics.mrr) : '--'}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Saldo Líquido</span>
                <Wallet className="w-4 h-4 text-sky-400" />
              </div>
              <div className="mt-2 font-display text-xl font-bold text-sky-300">
                {data ? formatBRL(data.metrics.saldoLiquido) : '--'}
              </div>
            </div>
          </div>

          {/* Recent Transactions */}
          <div className="rounded-xl bg-[#020815] border border-slate-800/90 p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
                <BarChart3 className="w-4 h-4 text-sky-400" />
                ÚLTIMOS LANÇAMENTOS ({data?.metrics.totalLancamentos ?? 0})
              </div>
              <span className="text-[11px] font-mono text-emerald-400">Persistência Real</span>
            </div>

            <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
              {data?.transactions.map((tx) => (
                <div
                  key={tx.id}
                  className="flex items-center justify-between px-3 py-2.5 rounded-lg bg-slate-900/60 border border-slate-800/70 text-xs"
                >
                  <div>
                    <div className="font-medium text-white">{tx.title}</div>
                    <div className="text-[11px] text-slate-400 font-mono">{tx.category}</div>
                  </div>
                  <div
                    className={`font-mono font-semibold ${
                      tx.type === 'despesa'
                        ? 'text-rose-400'
                        : tx.type === 'assinatura'
                        ? 'text-sky-400'
                        : 'text-emerald-400'
                    }`}
                  >
                    {tx.type === 'despesa' ? '-' : '+'} {formatBRL(tx.amount)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
