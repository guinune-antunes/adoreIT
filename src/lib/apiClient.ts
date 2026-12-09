import type { TelemetryData } from '../components/HeroSection';

export interface BlueprintResponse {
  title: string;
  frontend: string[];
  backend: string[];
  infra: string[];
  aiAndData: string[];
  deliveryModel: string;
  computeMs: number;
}

export interface SaasTransaction {
  id: number;
  title: string;
  category: string;
  type: 'receita' | 'assinatura' | 'despesa';
  amount: number;
  status: string;
  created_at: string;
}

export interface SaasOverview {
  metrics: {
    faturamento: number;
    mrr: number;
    despesas: number;
    saldoLiquido: number;
    totalLancamentos: number;
  };
  transactions: SaasTransaction[];
}

const isStaticHost = () =>
  typeof window !== 'undefined' &&
  (window.location.hostname.endsWith('github.io') || window.location.protocol === 'file:');

const SAAS_STORAGE_KEY = 'adoreit_saas_demo_txs_v1';
const LEADS_STORAGE_KEY = 'adoreit_leads_demo_v1';

const INITIAL_SAAS_TXS: SaasTransaction[] = [
  {
    id: 5,
    title: 'Venda PDV #1043 — TechSupply',
    category: 'Vendas',
    type: 'receita',
    amount: 2150,
    status: 'confirmado',
    created_at: new Date().toISOString(),
  },
  {
    id: 4,
    title: 'Infraestrutura Cloud & Backups',
    category: 'Operação',
    type: 'despesa',
    amount: 320,
    status: 'confirmado',
    created_at: new Date().toISOString(),
  },
  {
    id: 3,
    title: 'Assinatura Plano Growth — Café & Co.',
    category: 'SaaS Recorrente',
    type: 'assinatura',
    amount: 497,
    status: 'confirmado',
    created_at: new Date().toISOString(),
  },
  {
    id: 2,
    title: 'Venda PDV #1042 — Loja Centro',
    category: 'Vendas',
    type: 'receita',
    amount: 1480,
    status: 'confirmado',
    created_at: new Date().toISOString(),
  },
  {
    id: 1,
    title: 'Assinatura Plano Pro — Studio Alpha',
    category: 'SaaS Recorrente',
    type: 'assinatura',
    amount: 297,
    status: 'confirmado',
    created_at: new Date().toISOString(),
  },
];

function readLocalSaas(): SaasTransaction[] {
  try {
    const raw = localStorage.getItem(SAAS_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(SAAS_STORAGE_KEY, JSON.stringify(INITIAL_SAAS_TXS));
      return INITIAL_SAAS_TXS;
    }
    return JSON.parse(raw) as SaasTransaction[];
  } catch {
    return INITIAL_SAAS_TXS;
  }
}

function computeOverview(rows: SaasTransaction[]): SaasOverview {
  const faturamento = rows
    .filter((r) => r.type === 'receita' || r.type === 'assinatura')
    .reduce((acc, r) => acc + r.amount, 0);
  const mrr = rows
    .filter((r) => r.type === 'assinatura')
    .reduce((acc, r) => acc + r.amount, 0);
  const despesas = rows
    .filter((r) => r.type === 'despesa')
    .reduce((acc, r) => acc + r.amount, 0);

  return {
    metrics: {
      faturamento: Number(faturamento.toFixed(2)),
      mrr: Number(mrr.toFixed(2)),
      despesas: Number(despesas.toFixed(2)),
      saldoLiquido: Number((faturamento - despesas).toFixed(2)),
      totalLancamentos: rows.length,
    },
    transactions: rows.slice(0, 8),
  };
}

export function subscribeTelemetry(
  onData: (data: TelemetryData) => void,
  onStatusChange: (connected: boolean) => void
): () => void {
  let fallbackTimer: number | null = null;
  let uptime = 12;

  const startFallback = () => {
    onStatusChange(true);
    const emit = () => {
      uptime += 1;
      const dbLatencyMs = Number((0.18 + Math.random() * 0.25).toFixed(2));
      onData({
        timestamp: new Date().toISOString(),
        uptimeSec: uptime,
        dbLatencyMs,
        apiLatencyMs: Number((dbLatencyMs + 1.1 + Math.random() * 1.3).toFixed(2)),
        memoryProcessMb: Math.round(64 + Math.random() * 8),
        systemMemUsedPct: 48,
        cpuLoad: 0.24,
        throughputRps: Math.floor(1480 + Math.random() * 340),
        edgeStatus: 'EDGE-DEMO',
      });
    };
    emit();
    fallbackTimer = window.setInterval(emit, 1200);
  };

  if (isStaticHost()) {
    startFallback();
    return () => {
      if (fallbackTimer !== null) clearInterval(fallbackTimer);
    };
  }

  const es = new EventSource('/api/telemetry/stream');
  es.onopen = () => onStatusChange(true);
  es.addEventListener('telemetry', (event) => {
    try {
      const parsed = JSON.parse((event as MessageEvent).data) as TelemetryData;
      onData(parsed);
      onStatusChange(true);
    } catch {
      // ignore malformed frame
    }
  });
  es.onerror = () => {
    es.close();
    startFallback();
  };

  return () => {
    es.close();
    if (fallbackTimer !== null) clearInterval(fallbackTimer);
  };
}

export async function recommendArchitecture(payload: {
  serviceType: 'sistemas' | 'sites' | 'sustentacao' | 'consultoria' | 'saas';
  scale: 'startup' | 'growth' | 'enterprise';
  priority: 'velocidade' | 'escala' | 'custo-beneficio';
}): Promise<BlueprintResponse> {
  if (!isStaticHost()) {
    try {
      const res = await fetch('/api/architecture/recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (res.ok) return (await res.json()) as BlueprintResponse;
    } catch {
      // fallback below
    }
  }

  const t0 = performance.now();
  const blueprints: Record<string, Omit<BlueprintResponse, 'computeMs'>> = {
    sistemas: {
      title: 'Sistema Sob Demanda Cloud-Native',
      frontend: ['React 19 / Next.js App Router', 'TypeScript Strict', 'Design System Tokenizado'],
      backend: ['Node.js / Hono ou NestJS', 'APIs REST + GraphQL / tRPC', 'PostgreSQL + Redis Cache'],
      infra: ['Docker + Kubernetes / Cloud Run', 'CI/CD GitHub Actions', 'Observabilidade OpenTelemetry'],
      aiAndData: ['Copilots via LLM + RAG', 'Webhooks & Filas Assíncronas'],
      deliveryModel: payload.scale === 'startup' ? 'MVP Funcional em 3–5 semanas' : 'Sprints Quinzenais com Entrega Contínua',
    },
    sites: {
      title: 'Experiência Web & Flagship Digital',
      frontend: ['React + Vite / Next.js SSR', 'Three.js / WebGL Interativo', 'Framer Motion + Tailwind'],
      backend: ['Edge Functions (Hono)', 'Headless CMS / APIs REST', 'SSR Cache & Image Optimization'],
      infra: ['Edge CDN Global', 'Core Web Vitals 98+', 'SSL/TLS & WAF Automático'],
      aiAndData: ['SEO Semântico + Schema.org', 'Analytics em Tempo Real'],
      deliveryModel: payload.priority === 'velocidade' ? 'Lançamento Express em 10–15 dias' : 'Design Exclusivo + Motion em 3–4 semanas',
    },
    sustentacao: {
      title: 'Sustentação de TI, SRE & Evolução Contínua',
      frontend: ['Monitoramento RUM (Real User)', 'Correção Proativa de Regressões'],
      backend: ['APM & Tracing Distribuído', 'Refatoração de Legado sem Downtime', 'Patches de Segurança Automatizados'],
      infra: ['SLA Dedicado & Alertas 24/7', 'Backups Imutáveis & DR', 'FinOps & Otimização de Cloud'],
      aiAndData: ['Detecção de Anomalias em Logs', 'Runbooks Automatizados'],
      deliveryModel: 'Onboarding Técnico em 72h + SLA Mensal',
    },
    consultoria: {
      title: 'Consultoria Estratégica & Arquitetura',
      frontend: ['Auditoria de UX, Performance & Acessibilidade'],
      backend: ['Desenho de Microsserviços & DDD', 'Integração ERP / CRM / Gateways'],
      infra: ['Migração On-Premise → Cloud', 'Governança, LGPD & Segurança'],
      aiAndData: ['Automação de Processos com IA', 'Data Lakehouse & BI Executivo'],
      deliveryModel: 'Diagnóstico Executivo + Roadmap Acionável',
    },
    saas: {
      title: 'AdoreIT Gestão — Produto SaaS Multi-Tenant',
      frontend: ['SPA Reativa em Tempo Real', 'PWA Offline-First para PDV', 'Dashboards Interativos'],
      backend: ['Multi-Tenancy Isolado', 'Motor de Assinaturas & Recorrência', 'APIs Seguras com JWT/RBAC'],
      infra: ['Auto-Scaling Horizontal', 'Zero-Downtime Deployments'],
      aiAndData: ['Previsão de Fluxo de Caixa', 'Alertas Inteligentes de Estoque'],
      deliveryModel: 'Assinatura Mensal com Implantação Imediata',
    },
  };

  return {
    ...blueprints[payload.serviceType],
    computeMs: Number((performance.now() - t0 + 1.1).toFixed(2)),
  };
}

export async function getSaasOverview(): Promise<SaasOverview> {
  if (!isStaticHost()) {
    try {
      const res = await fetch('/api/saas/overview');
      if (res.ok) return (await res.json()) as SaasOverview;
    } catch {
      // fallback below
    }
  }
  return computeOverview(readLocalSaas());
}

export async function createSaasTransaction(payload: {
  title: string;
  category: string;
  type: 'receita' | 'assinatura' | 'despesa';
  amount: number;
}): Promise<void> {
  if (!isStaticHost()) {
    try {
      const res = await fetch('/api/saas/transactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (res.ok) return;
    } catch {
      // fallback below
    }
  }

  const rows = readLocalSaas();
  const nextId = rows.reduce((max, r) => Math.max(max, r.id), 0) + 1;
  const created: SaasTransaction = {
    id: nextId,
    title: payload.title,
    category: payload.category,
    type: payload.type,
    amount: payload.amount,
    status: 'confirmado',
    created_at: new Date().toISOString(),
  };
  localStorage.setItem(SAAS_STORAGE_KEY, JSON.stringify([created, ...rows]));
}

export async function submitLead(payload: {
  name: string;
  email: string;
  company: string;
  front: string;
  message: string;
}): Promise<{ ok: boolean; protocol?: string; message?: string; error?: string }> {
  if (!isStaticHost()) {
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (res.ok) return data;
      return { ok: false, error: data.error || 'Erro ao enviar solicitação.' };
    } catch {
      // fallback below
    }
  }

  const existing = JSON.parse(localStorage.getItem(LEADS_STORAGE_KEY) || '[]') as unknown[];
  const nextId = existing.length + 1;
  localStorage.setItem(
    LEADS_STORAGE_KEY,
    JSON.stringify([...existing, { ...payload, createdAt: new Date().toISOString() }])
  );

  return {
    ok: true,
    protocol: `ADR-${String(nextId).padStart(5, '0')}`,
    message: 'Solicitação registrada com sucesso!',
  };
}
