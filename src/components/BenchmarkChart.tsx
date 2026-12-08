import React, { useState } from 'react';
import { BENCHMARK_SCENARIOS, BenchmarkScenario, StrategyMetric } from '../data/benchmarks';
import { Cpu, Terminal, CheckCircle2, Gauge, Clock } from 'lucide-react';

type MetricMode = 'time' | 'speedup';

export const BenchmarkChart: React.FC = () => {
  const [scenarioId, setScenarioId] = useState<BenchmarkScenario['id']>('wsl-scale');
  const [metricMode, setMetricMode] = useState<MetricMode>('speedup');
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const scenario =
    BENCHMARK_SCENARIOS.find((s) => s.id === scenarioId) ?? BENCHMARK_SCENARIOS[0];

  const rows = scenario.rows;
  const maxValue =
    metricMode === 'time'
      ? Math.max(...rows.flatMap((r) => [r.sequentialMs, r.threadMs, r.processMs])) * 1.15
      : Math.max(...rows.flatMap((r) => [1, r.threadSpeedup, r.processSpeedup])) * 1.15;

  // SVG coordinate system
  const svgW = 680;
  const svgH = 260;
  const padL = 52;
  const padR = 20;
  const padT = 22;
  const padB = 42;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;

  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((f) => ({
    val: maxValue * f,
    y: padT + plotH * (1 - f),
  }));

  const groupWidth = plotW / rows.length;
  const barWidth = Math.min(34, (groupWidth * 0.68) / 3);
  const gap = 6;

  const formatVal = (v: number) =>
    metricMode === 'time' ? `${v.toFixed(1)} ms` : `${v.toFixed(2)}×`;

  const getValues = (r: StrategyMetric) =>
    metricMode === 'time'
      ? [
          { key: 'Secuencial', val: r.sequentialMs, color: '#64748b' },
          { key: 'ThreadPool', val: r.threadMs, color: '#06b6d4' },
          { key: 'ProcessPool', val: r.processMs, color: '#10b981' },
        ]
      : [
          { key: 'Secuencial', val: 1.0, color: '#64748b' },
          { key: 'ThreadPool', val: r.threadSpeedup, color: '#06b6d4' },
          { key: 'ProcessPool', val: r.processSpeedup, color: '#10b981' },
        ];

  return (
    <div className="flex flex-col gap-3 h-full">
      {/* Controls bar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {BENCHMARK_SCENARIOS.map((s) => {
            const active = s.id === scenarioId;
            const shortName =
              s.id === 'wsl-scale'
                ? 'WSL2 · 2w/30k vs 8w/100k'
                : s.id === 'win-80'
                  ? 'Win11 · 80 plantas (1–8w)'
                  : 'Win11 · 40 plantas (1–8w)';
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  setScenarioId(s.id);
                  setHoveredIdx(null);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all cursor-pointer ${
                  active
                    ? 'bg-emerald-500/20 border-emerald-400/60 text-emerald-200 shadow-sm'
                    : 'bg-slate-900/70 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                }`}
              >
                {shortName}
              </button>
            );
          })}
        </div>

        {/* Metric toggle */}
        <div className="inline-flex rounded-lg border border-slate-800 bg-slate-900/80 p-0.5">
          <button
            type="button"
            onClick={() => setMetricMode('speedup')}
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
              metricMode === 'speedup'
                ? 'bg-cyan-500/20 text-cyan-200 border border-cyan-500/40'
                : 'text-slate-400 hover:text-slate-200 border border-transparent'
            }`}
          >
            <Gauge className="w-3.5 h-3.5" />
            Speedup (×)
          </button>
          <button
            type="button"
            onClick={() => setMetricMode('time')}
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
              metricMode === 'time'
                ? 'bg-cyan-500/20 text-cyan-200 border border-cyan-500/40'
                : 'text-slate-400 hover:text-slate-200 border border-transparent'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            Tiempo (ms)
          </button>
        </div>
      </div>

      {/* Main grid: Chart + Hardware/Insight panel */}
      <div className="grid grid-cols-12 gap-3 flex-1 min-h-0">
        {/* SVG Chart Card */}
        <div className="col-span-8 rounded-xl border border-slate-800 bg-[#0c1220] p-3 flex flex-col justify-between min-h-0">
          <div className="flex items-center justify-between gap-2 mb-1">
            <div>
              <h3 className="text-sm font-semibold text-white">{scenario.title}</h3>
              <p className="text-[11px] text-slate-400">{scenario.subtitle}</p>
            </div>
            <div className="flex items-center gap-3 text-[11px]">
              <span className="inline-flex items-center gap-1.5 text-slate-300">
                <span className="w-2.5 h-2.5 rounded-sm bg-slate-500" />
                Secuencial
              </span>
              <span className="inline-flex items-center gap-1.5 text-cyan-300">
                <span className="w-2.5 h-2.5 rounded-sm bg-cyan-500" />
                ThreadPool
              </span>
              <span className="inline-flex items-center gap-1.5 text-emerald-300">
                <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500" />
                ProcessPool
              </span>
            </div>
          </div>

          <div className="relative flex-1 flex items-center justify-center min-h-0">
            <svg
              viewBox={`0 0 ${svgW} ${svgH}`}
              className="w-full h-full max-h-[260px] select-none"
              role="img"
              aria-label="Gráfica comparativa de benchmark"
            >
              {/* Grid lines */}
              {yTicks.map((t, i) => (
                <g key={i}>
                  <line
                    x1={padL}
                    x2={svgW - padR}
                    y1={t.y}
                    y2={t.y}
                    stroke="#1e293b"
                    strokeDasharray={i === 0 ? undefined : '3 3'}
                    strokeWidth={1}
                  />
                  <text
                    x={padL - 8}
                    y={t.y + 4}
                    textAnchor="end"
                    fill="#94a3b8"
                    fontSize="10"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {metricMode === 'time' ? Math.round(t.val) : `${t.val.toFixed(1)}×`}
                  </text>
                </g>
              ))}

              {/* Baseline 1.0x reference line in speedup mode */}
              {metricMode === 'speedup' && (
                <line
                  x1={padL}
                  x2={svgW - padR}
                  y1={padT + plotH * (1 - 1.0 / maxValue)}
                  y2={padT + plotH * (1 - 1.0 / maxValue)}
                  stroke="#64748b"
                  strokeDasharray="5 4"
                  strokeWidth={1}
                />
              )}

              {/* Grouped Bars */}
              {rows.map((r, gIdx) => {
                const center = padL + groupWidth * (gIdx + 0.5);
                const totalBarsW = barWidth * 3 + gap * 2;
                const startX = center - totalBarsW / 2;
                const bars = getValues(r);
                const isHovered = hoveredIdx === gIdx;

                return (
                  <g
                    key={r.label}
                    onMouseEnter={() => setHoveredIdx(gIdx)}
                    onMouseLeave={() => setHoveredIdx(null)}
                    className="cursor-pointer"
                  >
                    {isHovered && (
                      <rect
                        x={padL + groupWidth * gIdx + 4}
                        y={padT}
                        width={groupWidth - 8}
                        height={plotH}
                        rx={8}
                        fill="rgba(30, 41, 59, 0.35)"
                      />
                    )}
                    {bars.map((b, bIdx) => {
                      const bh = Math.max(2, (b.val / maxValue) * plotH);
                      const bx = startX + bIdx * (barWidth + gap);
                      const by = padT + plotH - bh;
                      return (
                        <g key={b.key}>
                          <rect
                            x={bx}
                            y={by}
                            width={barWidth}
                            height={bh}
                            rx={4}
                            fill={b.color}
                            opacity={hoveredIdx === null || isHovered ? 0.92 : 0.45}
                          />
                          <text
                            x={bx + barWidth / 2}
                            y={by - 5}
                            textAnchor="middle"
                            fill="#e2e8f0"
                            fontSize="9.5"
                            fontWeight="600"
                            fontFamily="JetBrains Mono, monospace"
                          >
                            {metricMode === 'time' ? Math.round(b.val) : `${b.val.toFixed(2)}×`}
                          </text>
                        </g>
                      );
                    })}
                    <text
                      x={center}
                      y={svgH - 16}
                      textAnchor="middle"
                      fill="#cbd5e1"
                      fontSize="10.5"
                      fontWeight="500"
                    >
                      {r.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Detail bar on hover or default */}
          <div className="mt-1 pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-300">
            {hoveredIdx !== null ? (
              <div className="flex flex-wrap items-center gap-3 font-mono">
                <span className="text-white font-semibold">{rows[hoveredIdx].label}:</span>
                <span>Seq {formatVal(metricMode === 'time' ? rows[hoveredIdx].sequentialMs : 1)}</span>
                <span className="text-cyan-300">
                  Hilos {rows[hoveredIdx].threadMs.toFixed(2)} ms ({rows[hoveredIdx].threadSpeedup.toFixed(2)}×)
                </span>
                <span className="text-emerald-300">
                  Procesos {rows[hoveredIdx].processMs.toFixed(2)} ms ({rows[hoveredIdx].processSpeedup.toFixed(2)}×)
                </span>
                <span className="text-amber-300">
                  Cold start: {rows[hoveredIdx].coldStartMs.toFixed(0)} ms
                </span>
              </div>
            ) : (
              <span className="text-slate-400">
                Pasa el cursor sobre cualquier grupo de barras para inspeccionar mediana y arranque frío exactos.
              </span>
            )}
            <span className="inline-flex items-center gap-1 text-emerald-400 font-mono shrink-0">
              <CheckCircle2 className="w-3.5 h-3.5" />
              np.allclose OK
            </span>
          </div>
        </div>

        {/* Hardware & Reproducibility Panel */}
        <div className="col-span-4 flex flex-col gap-2.5 min-h-0">
          <div className="rounded-xl border border-slate-800 bg-[#0c1220] p-3">
            <div className="flex items-center gap-2 mb-2">
              <Cpu className="w-4 h-4 text-emerald-400" />
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-200">
                Hardware Declarado
              </h4>
            </div>
            <dl className="grid grid-cols-1 gap-1.5 text-[11px]">
              <div className="flex justify-between gap-2">
                <dt className="text-slate-400">CPU</dt>
                <dd className="text-slate-100 font-mono text-right">{scenario.hardware.cpu}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-slate-400">Núcleos / Hilos</dt>
                <dd className="text-cyan-300 font-mono text-right">{scenario.hardware.cores}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-slate-400">RAM</dt>
                <dd className="text-slate-100 font-mono text-right">{scenario.hardware.ram}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-slate-400">SO / Runtime</dt>
                <dd className="text-slate-200 font-mono text-right">
                  {scenario.hardware.python} · {scenario.hardware.numpy}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-slate-400">Fuente JSON</dt>
                <dd className="text-emerald-300 font-mono text-right truncate max-w-[190px]" title={scenario.sourceFile}>
                  {scenario.sourceFile}
                </dd>
              </div>
            </dl>
          </div>

          <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/5 p-3 flex-1 flex flex-col justify-between">
            <p className="text-xs text-slate-200 leading-relaxed">{scenario.highlight}</p>
            <div className="mt-2 pt-2 border-t border-slate-800/80">
              <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                <Terminal className="w-3 h-3 text-cyan-400" />
                Comando Reproducible
              </div>
              <code className="block text-[10px] font-mono text-cyan-300 bg-[#070b14] border border-slate-800 rounded-md p-2 break-all leading-snug">
                {scenario.command}
              </code>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
