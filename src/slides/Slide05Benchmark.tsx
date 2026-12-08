import React from 'react';
import { BenchmarkChart } from '../components/BenchmarkChart';

export const Slide05Benchmark: React.FC = () => {
  return (
    <div className="h-full flex flex-col justify-between gap-3">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">
            Benchmark Empírico Reproducible
          </h2>
          <p className="text-sm text-slate-400 mt-0.5">
            Mediciones reales de <code className="text-cyan-300">benchmarks/*.json</code> — mismas
            series, misma regresión NumPy, mediana sobre 5–7 repeticiones.
          </p>
        </div>
        <div className="px-3 py-1 rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-xs font-mono text-emerald-300 shrink-0">
          scripts/benchmark.py · numpy.allclose OK
        </div>
      </div>

      <div className="flex-1 min-h-0">
        <BenchmarkChart />
      </div>
    </div>
  );
};
