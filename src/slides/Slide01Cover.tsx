import React from 'react';
import { TEAM_MEMBERS } from '../data/slidesMeta';
import {
  Zap,
  Globe,
  Server,
  Users,
  GraduationCap,
  Cpu,
  ShieldCheck,
  ExternalLink,
} from 'lucide-react';

export const Slide01Cover: React.FC = () => {
  return (
    <div className="h-full flex flex-col justify-between relative">
      {/* Top badges */}
      <div className="flex items-center justify-between gap-4">
        <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/10">
          <Zap className="w-4 h-4 text-emerald-400" />
          <span className="text-xs font-bold tracking-wider uppercase text-emerald-300">
            Voltrix Energy S.A.S. · Equipo 5
          </span>
        </div>

        <div className="flex items-center gap-2">
          <a
            href="http://13.59.129.153:8000/docs"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-cyan-500/40 bg-cyan-500/10 hover:bg-cyan-500/20 transition-colors text-xs font-mono text-cyan-200"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>AWS EC2 Activo: 13.59.129.153:8000</span>
            <ExternalLink className="w-3.5 h-3.5 text-cyan-300" />
          </a>
        </div>
      </div>

      {/* Center Hero */}
      <div className="grid grid-cols-12 gap-6 items-center my-auto">
        <div className="col-span-7 space-y-5">
          <div className="space-y-3">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-cyan-400">
              750023C · Infraestructuras Paralelas y Distribuidas
            </p>
            <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.08]">
              Microservicio de{' '}
              <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                Pronóstico de Generación
              </span>
            </h1>
            <p className="text-base text-slate-300 leading-relaxed max-w-2xl">
              Estimación de producción energética para microplantas solares y eólicas con{' '}
              <strong className="text-white">descomposición de datos planta por planta</strong>,
              cascada resiliente multi-equipo, despliegue en AWS EC2 (1 GiB RAM) y orquestación
              IaC en Floci EKS.
            </p>
          </div>

          {/* Key highlights */}
          <div className="grid grid-cols-3 gap-3 pt-1">
            <div className="rounded-xl border border-slate-800 bg-[#0d1422] p-3">
              <div className="flex items-center gap-2 text-emerald-400 text-xs font-semibold">
                <Cpu className="w-4 h-4" />
                RA1 · Paralelismo
              </div>
              <div className="text-lg font-bold text-white mt-1 font-mono">2.31×</div>
              <div className="text-[11px] text-slate-400">Speedup ProcessPool (8w)</div>
            </div>

            <div className="rounded-xl border border-slate-800 bg-[#0d1422] p-3">
              <div className="flex items-center gap-2 text-cyan-400 text-xs font-semibold">
                <Globe className="w-4 h-4" />
                RA2 · Distribuido
              </div>
              <div className="text-lg font-bold text-white mt-1 font-mono">Eq 1·2·4 → 5 → 6</div>
              <div className="text-[11px] text-slate-400">Integración HTTP en vivo</div>
            </div>

            <div className="rounded-xl border border-slate-800 bg-[#0d1422] p-3">
              <div className="flex items-center gap-2 text-emerald-400 text-xs font-semibold">
                <ShieldCheck className="w-4 h-4" />
                RA3 · Calidad & IaC
              </div>
              <div className="text-lg font-bold text-white mt-1 font-mono">122 Tests</div>
              <div className="text-[11px] text-slate-400">Pytest · CI/CD · Floci K8s</div>
            </div>
          </div>
        </div>

        {/* Right card: Team + Academic Metadata */}
        <div className="col-span-5 rounded-2xl border border-slate-800 bg-[#0c1220]/95 p-5 space-y-4 shadow-xl">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400 mb-2.5">
              <Users className="w-4 h-4" />
              Integrantes — Equipo 5
            </div>
            <ul className="space-y-2">
              {TEAM_MEMBERS.map((member, idx) => (
                <li
                  key={member}
                  className="flex items-center gap-2.5 text-sm font-medium text-slate-100 bg-slate-900/70 border border-slate-800/80 rounded-lg px-3 py-1.5"
                >
                  <span className="w-5 h-5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-[11px] font-mono flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <span>{member}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-slate-800 pt-3 space-y-2">
            <div className="flex items-start gap-2.5 text-xs text-slate-300">
              <GraduationCap className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
              <div>
                <div className="font-semibold text-white">Universidad del Valle</div>
                <div className="text-slate-400">Prof. Manuel Alejandro Pastrana Pardo, PhD</div>
              </div>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-slate-300">
              <Server className="w-4 h-4 text-emerald-400 shrink-0" />
              <span className="font-mono text-[11px] text-cyan-300 truncate">
                apolomz.github.io/voltrix-equipo5-pronostico-generacion
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer note */}
      <div className="flex items-center justify-between text-xs text-slate-500 border-t border-slate-800/60 pt-2.5">
        <span>Python 3.12 · FastAPI · Pydantic v2 · NumPy · PostgreSQL 16 · Docker · Floci EKS</span>
        <span className="font-mono text-slate-400">Presiona → o Espacio para avanzar · N para Notas</span>
      </div>
    </div>
  );
};
