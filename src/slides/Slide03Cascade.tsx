import React from 'react';
import { CascadeDiagram } from '../components/CascadeDiagram';

export const Slide03Cascade: React.FC = () => {
  return (
    <div className="h-full flex flex-col justify-between gap-3">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">
            Arquitectura Distribuida y Cascada de Resiliencia
          </h2>
          <p className="text-sm text-slate-400 mt-0.5">
            Tolerancia a fallos en modo real (<code className="text-cyan-300">DEMO_MODE=false</code>),
            trazabilidad distribuida y control de sobrecarga.
          </p>
        </div>
        <div className="px-3 py-1 rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-xs font-mono text-emerald-300 shrink-0">
          app/sources/service.py · app/main.py
        </div>
      </div>

      <div className="flex-1 min-h-0">
        <CascadeDiagram />
      </div>
    </div>
  );
};
