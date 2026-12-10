import React from 'react';
import { TEAM_MEMBERS } from '../data/slidesMeta';
import { Compass, Cpu, Network, Terminal, ExternalLink, CheckCircle2, Zap } from 'lucide-react';

export const Slide10Closing: React.FC = () => {
  const learnings = [
    {
      icon: Network,
      title: 'Integrar servicios reales no es solo consumir un endpoint',
      body: 'Cada equipo tiene sus propios formatos: unos envían Watts, otros kWh y no siempre hay histórico para todas las plantas. Aprendimos a normalizar datos en una capa adaptadora y a activar el respaldo automático sin ocultar errores reales como un 404.',
      footer: 'Trabajo real con Equipos 1, 2, 4 y 6',
      color: 'text-cyan-400 border-cyan-500/30 bg-cyan-500/5',
    },
    {
      icon: Cpu,
      title: 'Con 1 GiB de RAM, más procesos no siempre es mejor',
      body: 'En local ProcessPool aceleraba bastante, pero en la EC2 levantar varios procesos duplicaba la memoria de NumPy y podía tumbar el servidor. Entendimos que ajustar hilos, poner límites en Docker y controlar peticiones concurrentes mantiene el servicio estable.',
      footer: 'Paralelismo adaptado a producción',
      color: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/5',
    },
    {
      icon: Terminal,
      title: 'Sin logs claros ni pruebas, depurar en vivo es a ciegas',
      body: 'Cuando algo fallaba entre microservicios en clase, rastrear el X-Request-Id en los logs nos permitió ubicar el problema rápido. Además, tener 122 tests y el deploy en GitHub Actions nos dio confianza para corregir y subir cambios sin miedo.',
      footer: 'Trazabilidad y CI/CD en práctica',
      color: 'text-amber-400 border-amber-500/30 bg-amber-500/5',
    },
  ];

  return (
    <div className="h-full flex flex-col justify-between gap-4">
      {/* Header */}
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">
            ¿Qué aprendimos del proyecto?
          </h2>
          <p className="text-sm text-slate-400 mt-0.5">
            Lo que nos dejó conectar microservicios reales, cuidar los recursos en la nube y trabajar entre equipos.
          </p>
        </div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-xs font-mono text-emerald-300 shrink-0">
          <Compass className="w-3.5 h-3.5" />
          Voltrix Energy · Equipo 5
        </div>
      </div>

      {/* 3 Learnings Cards */}
      <div className="grid grid-cols-3 gap-4 flex-1 min-h-0">
        {learnings.map((item) => {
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
                {item.footer}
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
