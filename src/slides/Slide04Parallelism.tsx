import React from 'react';
import { GitFork, Layers, AlertCircle, CheckCircle2, ArrowRight } from 'lucide-react';

export const Slide04Parallelism: React.FC = () => {
  return (
    <div className="h-full flex flex-col justify-between gap-3.5">
      {/* Header */}
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">
            Estrategia de Paralelismo y Control de Hilos
          </h2>
          <p className="text-sm text-slate-400 mt-0.5">
            Descomposición de datos <strong className="text-emerald-400">planta por planta</strong>{' '}
            sin estado mutable compartido (<code className="text-cyan-300">app/forecast.py</code>).
          </p>
        </div>
        <div className="px-3 py-1 rounded-lg border border-cyan-500/30 bg-cyan-500/10 text-xs font-mono text-cyan-300 shrink-0">
          3 Caminos Equivalentes · np.allclose
        </div>
      </div>

      {/* Top: Data Decomposition Visual */}
      <div className="rounded-xl border border-slate-800 bg-[#0c1220] p-3.5">
        <div className="flex items-center justify-between mb-2.5">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-300">
            <GitFork className="w-4 h-4" />
            Descomposición de Datos Independientes
          </div>
          <span className="text-[11px] font-mono text-slate-400">
            _calcular_una_planta((planta_id, historico, horizonte))
          </span>
        </div>

        <div className="grid grid-cols-12 gap-3 items-center">
          <div className="col-span-3 rounded-lg border border-slate-700 bg-slate-900/80 p-2.5 text-center">
            <div className="text-xs font-bold text-white">Lote de Entrada</div>
            <div className="text-[11px] font-mono text-cyan-300 mt-0.5">
              PL-001 … PL-080
            </div>
            <div className="text-[10px] text-slate-400 mt-0.5">Sin dependencias cruzadas</div>
          </div>

          <div className="col-span-1 flex justify-center">
            <ArrowRight className="w-5 h-5 text-emerald-400" />
          </div>

          <div className="col-span-5 grid grid-cols-3 gap-2">
            {['PL-001', 'PL-002', 'PL-N'].map((pl) => (
              <div
                key={pl}
                className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-2 text-center"
              >
                <div className="text-xs font-mono font-bold text-emerald-200">{pl}</div>
                <div className="text-[10px] text-slate-300 mt-0.5">np.polyfit</div>
                <div className="text-[10px] text-slate-400">Estado aislado</div>
              </div>
            ))}
          </div>

          <div className="col-span-1 flex justify-center">
            <ArrowRight className="w-5 h-5 text-cyan-400" />
          </div>

          <div className="col-span-2 rounded-lg border border-cyan-500/30 bg-cyan-500/10 p-2.5 text-center">
            <div className="text-xs font-bold text-white">Consolidación</div>
            <div className="text-[10px] font-mono text-cyan-200 mt-0.5">Orden preservado</div>
          </div>
        </div>
      </div>

      {/* Middle: 3 Execution Paths */}
      <div className="grid grid-cols-3 gap-3 flex-1 min-h-0">
        <div className="rounded-xl border border-slate-800 bg-[#0c1220] p-3.5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-200">1. Secuencial</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                Línea Base
              </span>
            </div>
            <code className="block text-[11px] text-slate-400 font-mono mt-1">
              calcular_secuencial(tareas)
            </code>
            <p className="text-xs text-slate-300 mt-2 leading-relaxed">
              Ejecuta una planta tras otra en el hilo principal. Sirve de referencia exacta de
              tiempo y verificación numérica para el benchmark.
            </p>
          </div>
          <div className="text-[11px] font-mono text-slate-400 border-t border-slate-800 pt-2">
            modo=secuencial · 1 worker
          </div>
        </div>

        <div className="rounded-xl border border-cyan-500/40 bg-cyan-500/5 p-3.5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-cyan-200">2. ThreadPoolExecutor</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-200 border border-cyan-500/30">
                Activo en EC2
              </span>
            </div>
            <code className="block text-[11px] text-cyan-300 font-mono mt-1">
              calcular_con_hilos(tareas)
            </code>
            <p className="text-xs text-slate-200 mt-2 leading-relaxed">
              NumPy libera el GIL durante operaciones vectorizadas en C. Sin costo de serialización
              IPC y sin duplicar memoria entre procesos.
            </p>
          </div>
          <div className="text-[11px] font-mono text-cyan-300 border-t border-slate-800 pt-2">
            PARALLEL_BACKEND=thread · MAX_WORKERS=2
          </div>
        </div>

        <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/5 p-3.5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-emerald-200">3. ProcessPoolExecutor</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-200 border border-emerald-500/30">
                Máx Speedup
              </span>
            </div>
            <code className="block text-[11px] text-emerald-300 font-mono mt-1">
              mp_context=&quot;spawn&quot; · chunksize
            </code>
            <p className="text-xs text-slate-200 mt-2 leading-relaxed">
              Paralelismo real multicore evitando el GIL. Agrupa lotes con{' '}
              <code className="text-emerald-300">max(1, N // (workers * 4))</code> para amortizar
              pickles e IPC.
            </p>
          </div>
          <div className="text-[11px] font-mono text-emerald-300 border-t border-slate-800 pt-2">
            Pool reutilizable · _LOCK_POOLS
          </div>
        </div>
      </div>

      {/* Bottom: BLAS thread control & Trade-off */}
      <div className="grid grid-cols-12 gap-3">
        <div className="col-span-6 rounded-xl border border-amber-500/30 bg-amber-500/5 p-3 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <div>
            <div className="text-xs font-bold text-amber-200">
              Control de Hilos BLAS (Dockerfile) — Cero Sobre-suscripción
            </div>
            <p className="text-[11px] text-slate-300 mt-1 leading-snug">
              Fijamos <code className="text-amber-300">OPENBLAS_NUM_THREADS=1</code>,{' '}
              <code className="text-amber-300">OMP_NUM_THREADS=1</code>,{' '}
              <code className="text-amber-300">MKL_NUM_THREADS=1</code> y{' '}
              <code className="text-amber-300">NUMEXPR_NUM_THREADS=1</code> para impedir que cada
              worker cree su propio pool interno de álgebra lineal y sature la CPU.
            </p>
          </div>
        </div>

        <div className="col-span-6 rounded-xl border border-slate-800 bg-[#0c1220] p-3 flex items-start gap-3">
          <Layers className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
          <div>
            <div className="text-xs font-bold text-white flex items-center gap-2">
              Trade-off Arquitectónico: Local Multicore vs AWS EC2 (1 GiB)
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            </div>
            <p className="text-[11px] text-slate-300 mt-1 leading-snug">
              En local multicore <code className="text-emerald-300">ProcessPoolExecutor</code>{' '}
              alcanza <strong className="text-white">2.31×</strong>. En EC2 (tope{' '}
              <code className="text-cyan-300">384m</code>) usamos{' '}
              <code className="text-cyan-300">ThreadPoolExecutor (2 workers)</code> para no
              duplicar intérpretes Python + NumPy en RAM, obteniendo{' '}
              <strong className="text-white">1.12×–1.20×</strong> sin riesgo de OOMKill.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
