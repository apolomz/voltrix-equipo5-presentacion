import React from 'react';
import { TEAM_MEMBERS } from '../data/slidesMeta';
import { Compass, Cpu, Network, ShieldAlert, ExternalLink, CheckCircle2, Zap } from 'lucide-react';

export const Slide10Closing: React.FC = () => {
  const lessons = [
    {
      icon: Network,
      title: 'Contratos Heterogéneos en Vivo (W vs kWh)',
      body: 'Integrar servicios reales reveló diferencias de unidades (W en Telemetría vs kWh en Reportes), paginación (X-Next-Offset vs total) y plantas sin histórico en Eq 4. La capa adaptadora y la cascada automática fueron clave.',
      color: 'text-cyan-400 border-cyan-500/30 bg-cyan-500/5',
    },
    {
      icon: Cpu,
      title: 'Optimización Estricta bajo 1 GiB de RAM',
      body: 'Un ProcessPool sin control habría colapsado la instancia t2/t3.micro. Combinar mem_limit (384m + 256m), OPENBLAS_NUM_THREADS=1, ThreadPool (2w) y _SEMAFORO_GENERACION garantizó estabilidad total.',
      color: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/5',
    },
    {
      icon: ShieldAlert,
      title: 'Resiliencia Explícita y Observabilidad',
      body: 'Nunca ocultar errores de dominio (404 de Inventario se propaga; fallback solo si faltan series y DEMO_FALLBACK=true). X-Request-Id permitió depurar fallos entre células en segundos.',
      color: 'text-amber-400 border-amber-500/30 bg-amber-500/5',
    },
  ];

  return (
    <div className="h-full flex flex-col justify-between gap-4">
      {/* Header */}
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">
            Lecciones Aprendidas y Cierre
          </h2>
          <p className="text-sm text-slate-400 mt-0.5">
            Aprendizajes reales de ingeniería paralela, distribuida e infraestructura en la nube.
          </p>
        </div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-xs font-mono text-emerald-300 shrink-0">
          <Compass className="w-3.5 h-3.5" />
          Voltrix Energy · Equipo 5
        </div>
      </div>

      {/* 3 Lessons Cards */}
      <div className="grid grid-cols-3 gap-4 flex-1 min-h-0">
        {lessons.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className={`rounded-2xl border p-4 flex flex-col justify-between ${item.color}`}
            >
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-slate-900/90 border border-slate-700/80 flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-white leading-snug">{item.title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{item.body}</p>
              </div>
              <div className="pt-3 border-t border-slate-800/80 flex items-center gap-1.5 text-[11px] font-mono text-slate-300">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                Validado en producción y pruebas
              </div>
            </div>
          );
        })}
      </div>

      {/* Closing Banner */}
      <div className="rounded-2xl border border-slate-800 bg-[#0c1220] p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-sm font-bold text-white">
            <Zap className="w-4 h-4 text-emerald-400" />
            ¡Gracias! Quedamos atentos a sus preguntas
          </div>
          <div className="text-xs text-slate-400">
            {TEAM_MEMBERS.join(' · ')}
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href="http://13.59.129.153:8000/docs"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-cyan-500/40 bg-cyan-500/15 hover:bg-cyan-500/25 transition-colors text-xs font-mono text-cyan-200"
          >
            <span>Swagger EC2: 13.59.129.153:8000/docs</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <a
            href="https://apolomz.github.io/voltrix-equipo5-pronostico-generacion/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-emerald-500/40 bg-emerald-500/15 hover:bg-emerald-500/25 transition-colors text-xs font-mono text-emerald-200"
          >
            <span>Contrato OpenAPI</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
};
