import React from 'react';
import { TrendingUp, ArrowRightLeft, Braces, CheckCircle2, Layers } from 'lucide-react';

export const Slide02ProblemContract: React.FC = () => {
  const endpoints = [
    {
      method: 'POST',
      path: '/pronosticos/generar',
      query: '?modo=secuencial|paralelo&backend=auto|thread|process&workers=N',
      desc: 'Genera pronósticos para 1..N plantas (lote hasta 80+ microplantas) y persiste en PostgreSQL.',
      color: 'text-emerald-300 bg-emerald-500/15 border-emerald-500/30',
    },
    {
      method: 'GET',
      path: '/pronosticos/{plantaId}',
      query: 'Consumido por Equipo 6 (Mantenimiento Predictivo)',
      desc: 'Consulta el último pronóstico almacenado en JSONB para la planta solicitada.',
      color: 'text-cyan-300 bg-cyan-500/15 border-cyan-500/30',
    },
    {
      method: 'GET',
      path: '/dependencias/estado',
      query: 'Sondea /health de Eq 1, Eq 2 y Eq 4',
      desc: 'Reporta conectividad, latencia en ms y modo de datos activo (real vs demo).',
      color: 'text-cyan-300 bg-cyan-500/15 border-cyan-500/30',
    },
    {
      method: 'GET',
      path: '/health  ·  /openapi.yaml',
      query: 'Sondas K8s/Docker y contrato OpenAPI 3.0.3',
      desc: 'Verifica PostgreSQL (503 si falla DB), uptime y expone el contrato YAML.',
      color: 'text-slate-300 bg-slate-800 border-slate-700',
    },
  ];

  return (
    <div className="h-full flex flex-col justify-between gap-4">
      {/* Heading */}
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">
            Contexto del Problema y Contrato API
          </h2>
          <p className="text-sm text-slate-400 mt-0.5">
            Escalar de <span className="text-emerald-400 font-semibold">40 a 80 microplantas</span>{' '}
            solares/eólicas sin cuello de botella secuencial y con contratos interoperables.
          </p>
        </div>
        <div className="px-3 py-1 rounded-lg border border-slate-800 bg-slate-900/80 text-xs font-mono text-cyan-300 shrink-0">
          FastAPI + Pydantic v2 · AliasChoices
        </div>
      </div>

      {/* Main 2-column grid */}
      <div className="grid grid-cols-12 gap-4 flex-1 min-h-0">
        {/* Left: Endpoints Table */}
        <div className="col-span-7 rounded-xl border border-slate-800 bg-[#0c1220] p-4 flex flex-col justify-between">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
            <Braces className="w-4 h-4 text-cyan-400" />
            Superficie de Contrato OpenAPI 3.0.3
          </div>

          <div className="space-y-2.5 my-auto">
            {endpoints.map((ep) => (
              <div
                key={ep.path}
                className="rounded-lg border border-slate-800/90 bg-[#080c16] p-2.5 flex flex-col gap-1"
              >
                <div className="flex items-center gap-2 flex-wrap">
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold border ${ep.color}`}
                  >
                    {ep.method}
                  </span>
                  <code className="text-xs font-semibold text-white">{ep.path}</code>
                  <span className="text-[10px] font-mono text-slate-400 truncate">{ep.query}</span>
                </div>
                <p className="text-xs text-slate-300 leading-snug">{ep.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-2 pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
            <span>
              Acepta <code className="text-emerald-300">planta_ids</code> y{' '}
              <code className="text-emerald-300">plantaIds</code> ·{' '}
              <code className="text-emerald-300">horizonte_periodos</code> (1–168)
            </span>
            <span className="font-mono text-slate-300">RFC 3339 + TZ · Máx 31 días</span>
          </div>
        </div>

        {/* Right: Math model + Unit Adapter */}
        <div className="col-span-5 flex flex-col gap-3">
          {/* Math model */}
          <div className="rounded-xl border border-emerald-500/25 bg-[#0c1220] p-4 flex-1 flex flex-col justify-between">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-300">
              <TrendingUp className="w-4 h-4" />
              Modelo Matemático (app/forecast.py)
            </div>

            <div className="rounded-lg bg-[#060911] border border-slate-800 p-3 font-mono text-xs space-y-1.5 my-2">
              <div className="text-slate-400"># Regresión lineal ordinaria (NumPy)</div>
              <div className="text-cyan-300">pendiente, intercepto = np.polyfit(x, y, deg=1)</div>
              <div className="text-slate-400 pt-1"># Proyección 24h con recorte físico ≥ 0 kWh</div>
              <div className="text-emerald-300">
                ŷ = np.maximum(intercepto + pendiente * x_futuro, 0.0)
              </div>
            </div>

            <ul className="space-y-1 text-xs text-slate-300">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                Requiere al menos <strong className="text-white">2 observaciones</strong> finitas.
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                Evita generación negativa mediante saturación física en <code className="text-emerald-300">0.0 kWh</code>.
              </li>
            </ul>
          </div>

          {/* Unit Adapter Layer */}
          <div className="rounded-xl border border-cyan-500/25 bg-[#0c1220] p-4 flex flex-col justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
              <ArrowRightLeft className="w-4 h-4" />
              Capa Adaptadora de Unidades
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Reportes (Eq 4) entrega agregados en <code className="text-emerald-300">energiaKwh</code>,
              pero Telemetría (Eq 2) envía lecturas instantáneas en <strong className="text-white">Watts (W)</strong> o{' '}
              <strong className="text-white">kW</strong>.
            </p>
            <div className="rounded-lg bg-[#060911] border border-slate-800 px-3 py-2 flex items-center justify-between font-mono text-xs">
              <span className="text-amber-300">Telemetría (W, watt, vatio)</span>
              <span className="text-slate-500">── ÷ 1000 ──▶</span>
              <span className="text-emerald-300">kW · kWh/periodo</span>
            </div>
            <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
              <Layers className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
              Agrupa lecturas por hora o día y pagina vía header <code className="text-cyan-300">X-Next-Offset</code>.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
