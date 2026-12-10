import React from 'react';
import { EvidenceSlot } from '../components/EvidenceSlot';
import { ArrowRightLeft, Sparkles } from 'lucide-react';

export const Slide08RealIntegration: React.FC = () => {
  return (
    <div className="h-full flex flex-col justify-between gap-3">
      {/* Header */}
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">
            Evidencia de Consumo Real entre Células
          </h2>
          <p className="text-sm text-slate-400 mt-0.5">
            Integración en vivo: Equipos 1, 2 y 4 → <strong className="text-emerald-400">Equipo 5</strong>{' '}
            → Equipo 6 (Mantenimiento Predictivo) con trazabilidad <code className="text-cyan-300">X-Request-Id</code>.
          </p>
        </div>
        <div className="px-3 py-1 rounded-lg border border-cyan-500/30 bg-cyan-500/10 text-xs font-mono text-cyan-200 shrink-0">
          X-Equipo-Consumidor: equipo-5
        </div>
      </div>

      {/* Highlight Banner: Real Fallback Case */}
      <div className="rounded-xl border border-emerald-500/35 bg-gradient-to-r from-emerald-500/10 via-cyan-500/10 to-slate-900/60 px-4 py-2.5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="p-2 rounded-lg bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 shrink-0">
            <ArrowRightLeft className="w-4 h-4" />
          </span>
          <div className="text-xs text-slate-200 leading-snug">
            <strong className="text-emerald-300">Caso real demostrado en clase:</strong>{' '}
            Reportes (Eq 4) no devolvió datos para <code className="text-cyan-300">PL-002</code> y{' '}
            <code className="text-cyan-300">PL-003</code>; la cascada conmutó automáticamente a{' '}
            <strong className="text-white">Telemetría (Eq 2)</strong>, normalizó{' '}
            <code className="text-amber-300">W → kW</code> y entregó pronósticos válidos al Equipo 6.
          </div>
        </div>
        <span className="inline-flex items-center gap-1 text-[11px] font-mono text-emerald-300 shrink-0">
          <Sparkles className="w-3.5 h-3.5" />
          Resiliencia Viva
        </span>
      </div>

      {/* 4 Evidence Slots in 2x2 Grid */}
      <div className="grid grid-cols-2 grid-rows-2 gap-3 flex-1 min-h-0">
        <EvidenceSlot
          compact
          filename="evidencia_consumo_equipo_1.jpeg"
          title="Eq 1 (Inventario) — GET /plantas y /activos"
          badgeText="Inventario"
          caption="Logs en Inventario respondiendo 200 OK a equipo-5 con requestId propagado."
          simulatedLines={[
            '[Eq 1 Inventario] GET /plantas/PL-001 equipo=equipo-5 -> 200',
            '[Eq 1 Inventario] GET /activos equipo=equipo-5 -> 200',
          ]}
        />

        <EvidenceSlot
          compact
          filename="evidencia_consumo_equipo_3.jpeg"
          title="Telemetría — GET /telemetria/PL-002 (W → kW)"
          badgeText="Telemetría"
          caption="Logs de Telemetría atendiendo petición desde EC2 (13.59.129.153) para equipo-5 (200 OK)."
          simulatedLines={[
            '[Telemetria] GET /telemetria/PL-002?metrica=potencia equipoConsumidor=equipo-5 -> 200',
          ]}
        />

        <EvidenceSlot
          compact
          filename="evidencia_consumo_equipo_4.jpeg"
          title="Eq 4 (Reportes) — GET /reportes/generacion"
          badgeText="Reportes"
          caption="Logs en reportes.acceso (Eq 4) atendiendo peticiones de equipo-5 en 5–14 ms (200 OK)."
          simulatedLines={[
            '[Eq 4 Reportes] GET /reportes/generacion equipo=equipo-5 -> 200 5ms',
          ]}
        />

        <EvidenceSlot
          compact
          filename="evidencia-consumo-eq6.jpeg"
          title="Eq 6 (Mantenimiento) → Eq 5 en EC2"
          badgeText="Consumidor Eq 6"
          caption="Logs en EC2 mostrando a equipo-6 consumiendo GET /pronosticos/PL-001 y PL-002 (200 OK)."
          simulatedLines={[
            'equipo_consumidor=equipo-6 method=GET path=/pronosticos/PL-001 status=200',
          ]}
        />
      </div>
    </div>
  );
};
