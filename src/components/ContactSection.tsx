import React, { useState } from 'react';
import { CheckCircle2, Send, Sparkles } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [front, setFront] = useState<'sistemas' | 'sites' | 'sustentacao' | 'consultoria' | 'saas-gestao'>('sistemas');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<{ type: 'idle' | 'loading' | 'success' | 'error'; text?: string; protocol?: string }>({
    type: 'idle',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus({ type: 'loading' });

    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, company, front, message }),
      });
      const data = await res.json();

      if (!res.ok) {
        setStatus({ type: 'error', text: data.error || 'Erro ao enviar solicitação.' });
        return;
      }

      setStatus({ type: 'success', text: data.message, protocol: data.protocol });
      setName('');
      setEmail('');
      setCompany('');
      setMessage('');
    } catch {
      setStatus({ type: 'error', text: 'Falha de comunicação com o servidor.' });
    }
  };

  return (
    <section id="contato" className="relative py-24 px-4 sm:px-6 max-w-5xl mx-auto">
      <div className="glass-panel rounded-3xl p-6 sm:p-10 md:p-12 border border-slate-700/50 relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-[#E6192E]/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-[#E6192E] font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              Vamos Construir Juntos
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-white">
              Tire seu próximo projeto do papel.
            </h2>
            <p className="mt-3 text-sm text-slate-300 leading-relaxed">
              Seja um sistema sob demanda, um site de alta performance, sustentação contínua de TI
              ou acesso antecipado ao <strong>AdoreIT Gestão</strong>, nossa equipe responde com um
              diagnóstico técnico objetivo.
            </p>

            <div className="mt-6 p-4 rounded-xl bg-slate-950/70 border border-slate-800 text-xs font-mono text-slate-400 space-y-1.5">
              <div>
                <span className="text-sky-400">endpoint:</span> POST /api/leads
              </div>
              <div>
                <span className="text-sky-400">validação:</span> Zod Strict Schema
              </div>
              <div>
                <span className="text-sky-400">persistência:</span> Node 24 SQLite
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="md:col-span-7 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono text-slate-400 mb-1">NOME *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Seu nome"
                  className="w-full rounded-xl bg-slate-950/90 border border-slate-800 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#E6192E]"
                />
              </div>
              <div>
                <label className="block text-xs font-mono text-slate-400 mb-1">E-MAIL *</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="voce@empresa.com"
                  className="w-full rounded-xl bg-slate-950/90 border border-slate-800 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#E6192E]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono text-slate-400 mb-1">EMPRESA</label>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Nome da empresa (opcional)"
                  className="w-full rounded-xl bg-slate-950/90 border border-slate-800 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#E6192E]"
                />
              </div>
              <div>
                <label className="block text-xs font-mono text-slate-400 mb-1">INTERESSE *</label>
                <select
                  value={front}
                  onChange={(e) => setFront(e.target.value as typeof front)}
                  className="w-full rounded-xl bg-slate-950/90 border border-slate-800 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#E6192E]"
                >
                  <option value="sistemas">Sistemas Sob Demanda</option>
                  <option value="sites">Criação de Sites</option>
                  <option value="sustentacao">Sustentação de TI</option>
                  <option value="consultoria">Consultoria & IA</option>
                  <option value="saas-gestao">AdoreIT Gestão (SaaS)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-400 mb-1">
                DESAFIO OU OBJETIVO *
              </label>
              <textarea
                required
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Conte brevemente o que você precisa construir ou otimizar..."
                className="w-full rounded-xl bg-slate-950/90 border border-slate-800 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#E6192E]"
              />
            </div>

            {status.type === 'success' && (
              <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>
                  {status.text} Protocolo: <strong className="font-mono">{status.protocol}</strong>
                </span>
              </div>
            )}

            {status.type === 'error' && (
              <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs">
                {status.text}
              </div>
            )}

            <button
              type="submit"
              disabled={status.type === 'loading'}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#E6192E] hover:bg-[#ff263d] text-white font-semibold text-sm shadow-lg shadow-[#E6192E]/25 transition-all disabled:opacity-60 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              {status.type === 'loading' ? 'Enviando para API...' : 'Enviar Solicitação'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
