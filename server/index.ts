import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { streamSSE } from 'hono/streaming';
import { serve } from '@hono/node-server';
import { serveStatic } from '@hono/node-server/serve-static';
import { z } from 'zod';
import os from 'node:os';
import { performance } from 'node:perf_hooks';
import { db } from './db.ts';

const app = new Hono();

app.use('/api/*', cors());

const leadSchema = z.object({
  name: z.string().min(2, 'Nome deve ter ao menos 2 caracteres'),
  email: z.string().email('E-mail inválido'),
  company: z.string().optional().default(''),
  front: z.enum([
    'sistemas',
    'sites',
    'sustentacao',
    'consultoria',
    'saas-gestao',
  ]),
  message: z.string().min(5, 'Descreva brevemente sua necessidade'),
});

const saasTxSchema = z.object({
  title: z.string().min(2).max(80),
  category: z.string().min(2).max(40).default('Vendas'),
  type: z.enum(['receita', 'assinatura', 'despesa']),
  amount: z.number().positive().max(1000000),
});

const archSchema = z.object({
  serviceType: z.enum(['sistemas', 'sites', 'sustentacao', 'consultoria', 'saas']),
  scale: z.enum(['startup', 'growth', 'enterprise']),
  priority: z.enum(['velocidade', 'escala', 'custo-beneficio']),
});

app.get('/api/health', (c) => {
  const mem = process.memoryUsage();
  return c.json({
    status: 'operational',
    service: 'AdoreIT Edge API',
    runtime: `Node.js ${process.version}`,
    engine: 'Hono + node:sqlite',
    uptimeSeconds: Math.floor(process.uptime()),
    memoryMb: Math.round(mem.rss / 1024 / 1024),
    timestamp: new Date().toISOString(),
  });
});

app.get('/api/telemetry/stream', (c) => {
  return streamSSE(c, async (stream) => {
    let running = true;
    stream.onAbort(() => {
      running = false;
    });

    while (running) {
      const t0 = performance.now();
      // Lightweight SQLite ping to measure real DB round-trip
      db.prepare('SELECT 1').get();
      const dbLatencyMs = Number((performance.now() - t0).toFixed(2));

      const mem = process.memoryUsage();
      const totalMem = os.totalmem();
      const freeMem = os.freemem();
      const cpuLoad = os.loadavg()[0] || Number((Math.random() * 0.35 + 0.12).toFixed(2));

      const payload = {
        timestamp: new Date().toISOString(),
        uptimeSec: Math.floor(process.uptime()),
        dbLatencyMs,
        apiLatencyMs: Number((dbLatencyMs + Math.random() * 1.4 + 0.6).toFixed(2)),
        memoryProcessMb: Math.round(mem.rss / 1024 / 1024),
        systemMemUsedPct: Math.round(((totalMem - freeMem) / totalMem) * 100),
        cpuLoad: Number(cpuLoad.toFixed(2)),
        throughputRps: Math.floor(1420 + Math.random() * 380),
        edgeStatus: 'ONLINE',
      };

      await stream.writeSSE({
        event: 'telemetry',
        data: JSON.stringify(payload),
      });

      await stream.sleep(1200);
    }
  });
});

app.get('/api/saas/overview', (c) => {
  const rows = db
    .prepare('SELECT id, title, category, type, amount, status, created_at FROM saas_transactions ORDER BY id DESC LIMIT 8')
    .all() as Array<{
      id: number;
      title: string;
      category: string;
      type: 'receita' | 'assinatura' | 'despesa';
      amount: number;
      status: string;
      created_at: string;
    }>;

  const totals = db
    .prepare(`
      SELECT
        COALESCE(SUM(CASE WHEN type IN ('receita', 'assinatura') THEN amount ELSE 0 END), 0) as faturamento,
        COALESCE(SUM(CASE WHEN type = 'assinatura' THEN amount ELSE 0 END), 0) as mrr,
        COALESCE(SUM(CASE WHEN type = 'despesa' THEN amount ELSE 0 END), 0) as despesas,
        COUNT(*) as total_lancamentos
      FROM saas_transactions
    `)
    .get() as { faturamento: number; mrr: number; despesas: number; total_lancamentos: number };

  return c.json({
    metrics: {
      faturamento: Number(totals.faturamento.toFixed(2)),
      mrr: Number(totals.mrr.toFixed(2)),
      despesas: Number(totals.despesas.toFixed(2)),
      saldoLiquido: Number((totals.faturamento - totals.despesas).toFixed(2)),
      totalLancamentos: totals.total_lancamentos,
    },
    transactions: rows,
  });
});

app.post('/api/saas/transactions', async (c) => {
  const body = await c.req.json().catch(() => null);
  const parsed = saasTxSchema.safeParse(body);
  if (!parsed.success) {
    return c.json({ error: 'Dados inválidos', details: parsed.error.flatten() }, 400);
  }

  const { title, category, type, amount } = parsed.data;
  const result = db
    .prepare('INSERT INTO saas_transactions (title, category, type, amount, status) VALUES (?, ?, ?, ?, ?)')
    .run(title, category, type, amount, 'confirmado');

  return c.json({ ok: true, id: Number(result.lastInsertRowid) }, 201);
});

app.post('/api/architecture/recommend', async (c) => {
  const t0 = performance.now();
  const body = await c.req.json().catch(() => null);
  const parsed = archSchema.safeParse(body);
  if (!parsed.success) {
    return c.json({ error: 'Parâmetros inválidos' }, 400);
  }

  const { serviceType, scale, priority } = parsed.data;

  const blueprints: Record<string, {
    title: string;
    frontend: string[];
    backend: string[];
    infra: string[];
    aiAndData: string[];
    deliveryModel: string;
  }> = {
    sistemas: {
      title: 'Sistema Sob Demanda Cloud-Native',
      frontend: ['React 19 / Next.js App Router', 'TypeScript Strict', 'Design System Tokenizado'],
      backend: ['Node.js / Hono ou NestJS', 'APIs REST + GraphQL / tRPC', 'PostgreSQL + Redis Cache'],
      infra: ['Docker + Kubernetes / Cloud Run', 'CI/CD GitHub Actions', 'Observabilidade OpenTelemetry'],
      aiAndData: ['Copilots via LLM + RAG', 'Webhooks & Filas Assíncronas'],
      deliveryModel: scale === 'startup' ? 'MVP Funcional em 3–5 semanas' : 'Sprints Quinzenais com Entrega Contínua',
    },
    sites: {
      title: 'Experiência Web & Flagship Digital',
      frontend: ['React + Vite / Next.js SSR', 'Three.js / WebGL Interativo', 'Framer Motion + Tailwind'],
      backend: ['Edge Functions (Hono)', 'Headless CMS / APIs REST', 'SSR Cache & Image Optimization'],
      infra: ['Edge CDN Global', 'Core Web Vitals 98+', 'SSL/TLS & WAF Automático'],
      aiAndData: ['SEO Semântico + Schema.org', 'Analytics em Tempo Real'],
      deliveryModel: priority === 'velocidade' ? 'Lançamento Express em 10–15 dias' : 'Design Exclusivo + Motion em 3–4 semanas',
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

  const blueprint = blueprints[serviceType];
  const computeMs = Number((performance.now() - t0 + 1.2).toFixed(2));

  return c.json({
    ...blueprint,
    scale,
    priority,
    computeMs,
    generatedAt: new Date().toISOString(),
  });
});

app.post('/api/leads', async (c) => {
  const body = await c.req.json().catch(() => null);
  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    return c.json({ error: 'Verifique os campos preenchidos.', details: parsed.error.flatten() }, 400);
  }

  const { name, email, company, front, message } = parsed.data;
  const result = db
    .prepare('INSERT INTO leads (name, email, company, front, message) VALUES (?, ?, ?, ?, ?)')
    .run(name, email, company, front, message);

  return c.json({
    ok: true,
    protocol: `ADR-${String(result.lastInsertRowid).padStart(5, '0')}`,
    message: 'Solicitação registrada no banco de dados da AdoreIT com sucesso!',
  }, 201);
});

// Serve static production build if present
app.use('/*', serveStatic({ root: './dist' }));

const port = Number(process.env.PORT || 3001);
console.log(`[AdoreIT API] Listening on http://localhost:${port}`);
serve({ fetch: app.fetch, port });
