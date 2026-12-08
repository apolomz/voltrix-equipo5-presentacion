import React, { useState } from 'react';
import {
  ArrowRight,
  Database,
  Activity,
  FileBarChart2,
  Cpu,
  ShieldAlert,
  CheckCircle2,
  AlertTriangle,
  XCircle,
} from 'lucide-react';

type SimCase = 'normal' | 'reportes_down' | 'fallback_demo' | 'not_found_404' | 'overload_429';

interface CaseConfig {
  id: SimCase;
  label: string;
  httpBadge: string;
  badgeStyle: string;
  activeNodes: ('inv' | 'rep' | 'tel' | 'demo' | 'forecast' | 'sem')[];
  errorNodes: ('inv' | 'rep' | 'tel' | 'sem')[];
  logLines: string[];
  explanation: string;
}

const CASES: CaseConfig[] = [
  {
    id: 'normal',
    label: 'Flujo Normal (Eq 1 + Eq 4)',
    httpBadge: '200 OK · origen: dependencias',
    badgeStyle: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35',
    activeNodes: ['sem', 'inv', 'rep', 'forecast'],
    errorNodes: [],
    logLines: [
      'X-Request-Id: 9a7f... · X-Equipo-Consumidor: equipo-5',
      '1. GET /plantas/PL-001 (Eq 1) -> 200 OK (capacidadInstaladaKw: 500.0)',
      '2. GET /reportes/generacion?plantaId=PL-001 (Eq 4) -> 200 OK (30 agregados kWh)',
      '3. forecast.py -> np.polyfit + PostgreSQL JSONB -> 200 OK',
    ],
    explanation:
      'Inventario valida la planta y Reportes entrega agregados históricos (>= 2 observaciones). No se consulta Telemetría.',
  },
  {
    id: 'reportes_down',
    label: 'Simular caída de Reportes (Eq 4)',
    httpBadge: '200 OK · Conmuta a Telemetría (Eq 2)',
    badgeStyle: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/35',
    activeNodes: ['sem', 'inv', 'tel', 'forecast'],
    errorNodes: ['rep'],
    logLines: [
      '1. GET /plantas/PL-002 (Eq 1) -> 200 OK',
      '2. Reportes (Eq 4) falló o devolvió < 2 observaciones -> Intentando Telemetría',
      '3. GET /telemetria/PL-002?metrica=potencia (Eq 2) · X-Next-Offset -> W/1000 = kW',
      '4. advertencias: ["Telemetría usada como fuente secundaria para PL-002..."]',
    ],
    explanation:
      'Caso real observado en integración: cuando Eq 4 falla o no tiene datos de PL-002/PL-003, la cascada conmuta automáticamente a Eq 2, paginando por X-Next-Offset y normalizando Watts a kW.',
  },
  {
    id: 'fallback_demo',
    label: 'Fallo total + DEMO_FALLBACK=true',
    httpBadge: '200 OK · Respaldo Sintético Calibrado',
    badgeStyle: 'bg-amber-500/15 text-amber-300 border-amber-500/35',
    activeNodes: ['sem', 'inv', 'demo', 'forecast'],
    errorNodes: ['rep', 'tel'],
    logLines: [
      '1. Inventario (Eq 1) -> 200 OK (capacidadInstaladaKw: 120.0)',
      '2. Reportes (Eq 4) -> 502 / vacío | Telemetría (Eq 2) -> 502 / vacío',
      '3. DEMO_FALLBACK=true -> _serie_demo(PL-005, capacidad_kw=120.0)',
      '   (Si DEMO_FALLBACK=false -> responde HTTP 502 DATOS_NO_DISPONIBLES)',
    ],
    explanation:
      'Último nivel de resiliencia: calibra una serie sintética con capacidadInstaladaKw y agrega una advertencia explícita en la respuesta JSON.',
  },
  {
    id: 'not_found_404',
    label: 'Planta inexistente (Eq 1 -> 404)',
    httpBadge: '404 PLANTA_NO_ENCONTRADA',
    badgeStyle: 'bg-rose-500/15 text-rose-300 border-rose-500/35',
    activeNodes: ['sem', 'inv'],
    errorNodes: ['inv'],
    logLines: [
      '1. GET /plantas/PL-999 (Eq 1) -> 404 Not Found',
      '2. DataInputService -> PlantaNoEncontradaError (NO activa DEMO_FALLBACK)',
      '3. ErrorResponse: { codigo: "PLANTA_NO_ENCONTRADA", requestId: "..." }',
    ],
    explanation:
      'Regla estricta de integridad: un 404 de Inventario se propaga inmediatamente al cliente. El respaldo demo nunca inventa plantas inexistentes.',
  },
  {
    id: 'overload_429',
    label: 'Ráfaga concurrente (Semáforo)',
    httpBadge: '429 SOBRECARGA · Retry-After: 1',
    badgeStyle: 'bg-purple-500/15 text-purple-300 border-purple-500/35',
    activeNodes: ['sem'],
    errorNodes: ['sem'],
    logLines: [
      '_SEMAFORO_GENERACION = threading.Semaphore(MAX_CONCURRENT_REQUESTS=1)',
      'acquire(blocking=False) -> False (petición activa en curso)',
      'HTTP 429 SOBRECARGA · Header: Retry-After: 1 · X-Request-Id propagado',
    ],
    explanation:
      'Protege el presupuesto de 384 MiB en EC2 ante ráfagas simultáneas: rechaza de forma no bloqueante para evitar picos de RAM u OOMKill.',
  },
];

export const CascadeDiagram: React.FC = () => {
  const [selectedId, setSelectedId] = useState<SimCase>('reportes_down');
  const activeCase = CASES.find((c) => c.id === selectedId) ?? CASES[0];

  const nodeState = (node: 'inv' | 'rep' | 'tel' | 'demo' | 'forecast' | 'sem') => {
    if (activeCase.errorNodes.includes(node as never)) return 'error';
    if (activeCase.activeNodes.includes(node)) return 'active';
    return 'idle';
  };

  const cardClass = (state: 'active' | 'error' | 'idle') => {
    if (state === 'error')
      return 'border-rose-500/70 bg-rose-500/10 text-rose-100 shadow-[0_0_20px_rgba(244,63,94,0.12)]';
    if (state === 'active')
      return 'border-emerald-400/70 bg-emerald-500/10 text-white shadow-[0_0_20px_rgba(16,185,129,0.12)]';
    return 'border-slate-800 bg-slate-900/50 text-slate-400 opacity-60';
  };

  return (
    <div className="flex flex-col gap-3 h-full">
      {/* Interactive scenario selector */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {CASES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setSelectedId(c.id)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-all cursor-pointer ${
                selectedId === c.id
                  ? 'bg-cyan-500/20 border-cyan-400/60 text-cyan-200'
                  : 'bg-slate-900/70 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
        <span className={`px-2.5 py-1 rounded-md text-xs font-mono border ${activeCase.badgeStyle}`}>
          {activeCase.httpBadge}
        </span>
      </div>

      {/* Visual Flow */}
      <div className="grid grid-cols-5 gap-2.5 items-stretch">
        {/* 0. Semáforo / Middleware */}
        <div
          onClick={() => setSelectedId('overload_429')}
          className={`rounded-xl border p-3 flex flex-col justify-between transition-all cursor-pointer ${cardClass(
            nodeState('sem')
          )}`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300">
              Entrada API
            </span>
            <ShieldAlert className="w-4 h-4 text-amber-400" />
          </div>
          <div className="my-2">
            <div className="text-xs font-bold">FastAPI + Semáforo</div>
            <p className="text-[11px] opacity-80 mt-0.5 leading-snug">
              Propaga <code className="text-cyan-300">X-Request-Id</code> y{' '}
              <code className="text-cyan-300">_SEMAFORO_GENERACION</code>
            </p>
          </div>
          <div className="text-[10px] font-mono text-slate-300 bg-black/30 rounded px-2 py-1">
            MAX_CONCURRENT=1
          </div>
        </div>

        {/* 1. Inventario Eq 1 */}
        <div
          onClick={() => setSelectedId('not_found_404')}
          className={`rounded-xl border p-3 flex flex-col justify-between transition-all cursor-pointer ${cardClass(
            nodeState('inv')
          )}`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-300">
              Paso 1 · Eq 1
            </span>
            <Database className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="my-2">
            <div className="text-xs font-bold">Inventario Activos</div>
            <p className="text-[11px] opacity-80 mt-0.5 leading-snug">
              Valida existencia y extrae <code className="text-emerald-300">capacidadInstaladaKw</code>
            </p>
          </div>
          <div className="text-[10px] font-mono text-slate-300 bg-black/30 rounded px-2 py-1">
            404 → Propaga directo
          </div>
        </div>

        {/* 2. Reportes Eq 4 */}
        <div
          onClick={() => setSelectedId('normal')}
          className={`rounded-xl border p-3 flex flex-col justify-between transition-all cursor-pointer ${cardClass(
            nodeState('rep')
          )}`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-300">
              Paso 2 · Eq 4
            </span>
            <FileBarChart2 className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="my-2">
            <div className="text-xs font-bold">Reportes (Primaria)</div>
            <p className="text-[11px] opacity-80 mt-0.5 leading-snug">
              Agregados históricos <code className="text-emerald-300">energiaKwh</code> (≥ 2 obs.)
            </p>
          </div>
          <div className="text-[10px] font-mono text-slate-300 bg-black/30 rounded px-2 py-1">
            activoId=None
          </div>
        </div>

        {/* 3. Telemetría Eq 2 */}
        <div
          onClick={() => setSelectedId('reportes_down')}
          className={`rounded-xl border p-3 flex flex-col justify-between transition-all cursor-pointer ${cardClass(
            nodeState('tel')
          )}`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300">
              Paso 3 · Eq 2
            </span>
            <Activity className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="my-2">
            <div className="text-xs font-bold">Telemetría (Sec.)</div>
            <p className="text-[11px] opacity-80 mt-0.5 leading-snug">
              Paginación <code className="text-cyan-300">X-Next-Offset</code> y normalización W→kW
            </p>
          </div>
          <div className="text-[10px] font-mono text-slate-300 bg-black/30 rounded px-2 py-1">
            ÷ 1000 · agrupa periodo
          </div>
        </div>

        {/* 4. Respaldo / Motor */}
        <div
          onClick={() => setSelectedId('fallback_demo')}
          className={`rounded-xl border p-3 flex flex-col justify-between transition-all cursor-pointer ${cardClass(
            nodeState('demo') === 'active' ? 'active' : nodeState('forecast')
          )}`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono uppercase tracking-wider text-amber-300">
              Paso 4 · Motor
            </span>
            <Cpu className="w-4 h-4 text-amber-400" />
          </div>
          <div className="my-2">
            <div className="text-xs font-bold">
              {nodeState('demo') === 'active' ? 'DEMO_FALLBACK' : 'forecast.py + DB'}
            </div>
            <p className="text-[11px] opacity-80 mt-0.5 leading-snug">
              {nodeState('demo') === 'active'
                ? 'Serie sintética calibrada o 502 si false'
                : 'Regresión lineal paralela + PostgreSQL JSONB'}
            </p>
          </div>
          <div className="text-[10px] font-mono text-slate-300 bg-black/30 rounded px-2 py-1">
            X-Equipo-Consumidor
          </div>
        </div>
      </div>

      {/* Trace & Explanation Panel */}
      <div className="grid grid-cols-12 gap-3 flex-1 min-h-0">
        <div className="col-span-7 rounded-xl border border-slate-800 bg-[#060911] p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[11px] font-mono font-semibold text-cyan-300 uppercase tracking-wider">
              Traza Simulada de Ejecución (app/sources/service.py)
            </span>
            <span className="text-[10px] font-mono text-slate-400">
              Header saliente: X-Equipo-Consumidor: equipo-5
            </span>
          </div>
          <div className="font-mono text-xs space-y-1.5 text-slate-200 my-auto">
            {activeCase.logLines.map((line, idx) => (
              <div key={idx} className="flex items-start gap-2">
                <ArrowRight className="w-3.5 h-3.5 text-emerald-400 mt-0.5 shrink-0" />
                <span className="leading-snug">{line}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="col-span-5 rounded-xl border border-slate-800 bg-[#0d1422] p-3 flex flex-col justify-between">
          <div className="flex items-center gap-2 text-xs font-semibold text-white">
            {activeCase.errorNodes.length === 0 ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            ) : activeCase.id === 'not_found_404' || activeCase.id === 'overload_429' ? (
              <XCircle className="w-4 h-4 text-rose-400" />
            ) : (
              <AlertTriangle className="w-4 h-4 text-amber-400" />
            )}
            Comportamiento del Contrato
          </div>
          <p className="text-xs text-slate-300 leading-relaxed my-auto">{activeCase.explanation}</p>
          <div className="text-[11px] text-slate-400 border-t border-slate-800 pt-2">
            Tip en clase: haz clic en cada escenario superior o en las tarjetas del diagrama para mostrar la ruta al profesor.
          </div>
        </div>
      </div>
    </div>
  );
};
