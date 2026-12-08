export interface StrategyMetric {
  label: string;
  workers: number;
  sequentialMs: number;
  threadMs: number;
  processMs: number;
  threadSpeedup: number;
  processSpeedup: number;
  coldStartMs: number;
  threadEfficiency?: number;
  processEfficiency?: number;
}

export interface BenchmarkScenario {
  id: 'wsl-scale' | 'win-80' | 'win-40';
  title: string;
  subtitle: string;
  sourceFile: string;
  plants: number;
  samplesPerPlant: number;
  horizon: number;
  repeats: number;
  hardware: {
    os: string;
    cpu: string;
    cores: string;
    ram: string;
    python: string;
    numpy: string;
  };
  command: string;
  rows: StrategyMetric[];
  highlight: string;
}

// Datos 100% reales extraídos de benchmarks/*.json
export const BENCHMARK_SCENARIOS: BenchmarkScenario[] = [
  {
    id: 'wsl-scale',
    title: 'WSL2 Linux — Escalamiento por Carga (2w/30k vs 8w/100k)',
    subtitle: '80 plantas · horizonte 24h · np.polyfit + numpy.allclose OK',
    sourceFile: 'benchmarks/benchmark_20261125_wsl_2workers.json & _8workers.json',
    plants: 80,
    samplesPerPlant: 100000,
    horizon: 24,
    repeats: 5,
    hardware: {
      os: 'Linux 6.18.58.1-WSL2 x86_64',
      cpu: 'AMD Ryzen 5 5600G',
      cores: '6 físicos / 12 hilos lógicos',
      ram: '7.2 GB asignados (WSL2)',
      python: 'Python 3.10.12',
      numpy: 'NumPy 2.2.6',
    },
    command:
      'python scripts/benchmark.py --plants 80 --samples 100000 --horizon 24 --workers 8 --repeats 5 --output benchmarks/benchmark_20261125_wsl_8workers.json',
    rows: [
      {
        label: '2 workers · 30k muestras (7 rep.)',
        workers: 2,
        sequentialMs: 134.26,
        threadMs: 120.32,
        processMs: 129.91,
        threadSpeedup: 1.1159,
        processSpeedup: 1.0335,
        coldStartMs: 347.83,
      },
      {
        label: '8 workers · 100k muestras (5 rep.)',
        workers: 8,
        sequentialMs: 632.41,
        threadMs: 404.85,
        processMs: 273.54,
        threadSpeedup: 1.5621,
        processSpeedup: 2.3119,
        coldStartMs: 580.65,
      },
    ],
    highlight:
      'Con series de 100k muestras y 8 workers, ProcessPoolExecutor baja de 632.4 ms a 273.5 ms (2.31× speedup), superando la barrera del GIL donde ThreadPoolExecutor alcanza 1.56×.',
  },
  {
    id: 'win-80',
    title: 'Windows 11 — Barrido de Workers (80 plantas × 30k muestras)',
    subtitle: '80 plantas · 30,000 muestras/planta · 7 repeticiones · mediana',
    sourceFile: 'benchmarks/benchmark_rivera.json',
    plants: 80,
    samplesPerPlant: 30000,
    horizon: 24,
    repeats: 7,
    hardware: {
      os: 'Windows 11 x86_64 (10.0.26300)',
      cpu: 'AMD Ryzen 5 5600G with Radeon Graphics',
      cores: '6 físicos / 12 hilos lógicos',
      ram: '15.85 GB total (3.9 GB disp.)',
      python: 'Python 3.14.7',
      numpy: 'NumPy 2.5.5',
    },
    command:
      'python scripts/benchmark.py --plants 80 --samples 30000 --horizon 24 --workers 1,2,4,8 --repeats 7 --output benchmarks/benchmark_rivera.json',
    rows: [
      {
        label: '1 worker',
        workers: 1,
        sequentialMs: 143.46,
        threadMs: 144.76,
        processMs: 269.36,
        threadSpeedup: 0.991,
        processSpeedup: 0.5326,
        coldStartMs: 523.98,
        threadEfficiency: 0.991,
        processEfficiency: 0.5326,
      },
      {
        label: '2 workers',
        workers: 2,
        sequentialMs: 143.46,
        threadMs: 119.67,
        processMs: 153.14,
        threadSpeedup: 1.1988,
        processSpeedup: 0.9368,
        coldStartMs: 459.93,
        threadEfficiency: 0.5994,
        processEfficiency: 0.4684,
      },
      {
        label: '4 workers',
        workers: 4,
        sequentialMs: 143.46,
        threadMs: 121.24,
        processMs: 97.05,
        threadSpeedup: 1.1833,
        processSpeedup: 1.4782,
        coldStartMs: 385.4,
        threadEfficiency: 0.2958,
        processEfficiency: 0.3695,
      },
      {
        label: '8 workers',
        workers: 8,
        sequentialMs: 143.46,
        threadMs: 123.71,
        processMs: 91.93,
        threadSpeedup: 1.1597,
        processSpeedup: 1.5606,
        coldStartMs: 507.26,
        threadEfficiency: 0.145,
        processEfficiency: 0.1951,
      },
    ],
    highlight:
      'Con 2 workers (configuración de EC2), ThreadPoolExecutor es más rápido (119.67 ms · 1.20×) que ProcessPoolExecutor (153.14 ms · 0.94×) porque evita el costo de IPC/pickle en spawn.',
  },
  {
    id: 'win-40',
    title: 'Windows 11 — Barrido de Workers (40 plantas × 30k muestras)',
    subtitle: '40 plantas · 30,000 muestras/planta · 7 repeticiones · mediana',
    sourceFile: 'benchmarks/benchmark_rivera.json',
    plants: 40,
    samplesPerPlant: 30000,
    horizon: 24,
    repeats: 7,
    hardware: {
      os: 'Windows 11 x86_64 (10.0.26300)',
      cpu: 'AMD Ryzen 5 5600G with Radeon Graphics',
      cores: '6 físicos / 12 hilos lógicos',
      ram: '15.85 GB total (3.9 GB disp.)',
      python: 'Python 3.14.7',
      numpy: 'NumPy 2.5.5',
    },
    command:
      'python scripts/benchmark.py --plants 40 --samples 30000 --horizon 24 --workers 1,2,4,8 --repeats 7 --output benchmarks/benchmark_rivera.json',
    rows: [
      {
        label: '1 worker',
        workers: 1,
        sequentialMs: 73.81,
        threadMs: 84.08,
        processMs: 135.83,
        threadSpeedup: 0.8778,
        processSpeedup: 0.5434,
        coldStartMs: 404.32,
        threadEfficiency: 0.8778,
        processEfficiency: 0.5434,
      },
      {
        label: '2 workers',
        workers: 2,
        sequentialMs: 73.81,
        threadMs: 70.77,
        processMs: 75.99,
        threadSpeedup: 1.043,
        processSpeedup: 0.9714,
        coldStartMs: 343.38,
        threadEfficiency: 0.5215,
        processEfficiency: 0.4857,
      },
      {
        label: '4 workers',
        workers: 4,
        sequentialMs: 73.81,
        threadMs: 68.37,
        processMs: 47.8,
        threadSpeedup: 1.0797,
        processSpeedup: 1.5441,
        coldStartMs: 337.15,
        threadEfficiency: 0.2699,
        processEfficiency: 0.386,
      },
      {
        label: '8 workers',
        workers: 8,
        sequentialMs: 73.81,
        threadMs: 65.16,
        processMs: 42.66,
        threadSpeedup: 1.1328,
        processSpeedup: 1.7303,
        coldStartMs: 460.99,
        threadEfficiency: 0.1416,
        processEfficiency: 0.2163,
      },
    ],
    highlight:
      'Con 40 plantas y 8 procesos el tiempo cae de 73.81 ms a 42.66 ms (1.73×), mientras el arranque frío (337–461 ms) justifica mantener pools reutilizables en app/forecast.py.',
  },
];
