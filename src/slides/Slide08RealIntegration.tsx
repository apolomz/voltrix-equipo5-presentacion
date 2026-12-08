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

      {/* Side-by-side Evidence Slots */}
      <div className="grid grid-cols-2 gap-4 flex-1 min-h-0">
        <EvidenceSlot
          filename="evidencia-consumo-proveedores.png"
          title="Eq 5 consumiendo Eq 1 (Inventario), Eq 2 (Telemetría) y Eq 4 (Reportes)"
          badgeText="Proveedores"
          caption="Logs de Equipos 1, 2 y 4 recibiendo peticiones de equipo-5 y conmutación automática a Telemetría para PL-002/PL-003."
          simulatedLines={[
            '[Eq 1 Inventario] GET /plantas/PL-002 X-Equipo-Consumidor=equipo-5 -> 200',
            '[Eq 4 Reportes]   GET /reportes?plantaId=PL-002 -> [] (0 obs.)',
            '[Eq 5 Cascada]    Reportes < 2 obs. -> conmutando a Telemetria (Eq 2)',
            '[Eq 2 Telemetria] GET /telemetria/PL-002?metrica=potencia -> 200 (W->kW)',
          ]}
        />

        <EvidenceSlot
          filename="evidencia-consumo-eq6.png"
          title="Equipo 6 (Mantenimiento Predictivo) consumiendo Equipo 5 en EC2"
          badgeText="Consumidor Eq 6"
          caption="Logs de EC2 mostrando a Equipo 6 consultando GET /pronosticos/{plantaId} con 200 OK y respuesta JSON persistida."
          simulatedLines={[
            'equipo_consumidor=equipo-6 method=GET path=/pronosticos/PL-001 status=200',
            '{ "planta_id": "PL-001", "metodo": "regresion_lineal",',
            '  "frecuencia": "hora", "valores": [ {"generacion_kwh": 412.84}, ... ] }',
            'X-Request-Id propagado y almacenado en PostgreSQL 16 (JSONB)',
          ]}
        />
      </div>
    </div>
  );
};
