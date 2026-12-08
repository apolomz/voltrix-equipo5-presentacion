import React from 'react';
import { CheckCircle2, GitBranch, FlaskConical, ShieldCheck, ArrowRight, Globe } from 'lucide-react';

export const Slide09TestsCicd: React.FC = () => {
  const suites = [
    { name: 'test_forecast.py & test_equivalencia.py', desc: 'Equivalencia exacta secuencial vs hilos vs procesos (np.allclose)' },
    { name: 'test_contratos_reales.py', desc: 'Contratos exactos de Equipos 1, 2 y 4 con httpx.MockTransport' },
    { name: 'test_sources.py & test_integracion.py', desc: 'Cascada Reportes → Telemetría → DEMO_FALLBACK y propagación 404' },
    { name: 'test_api.py & test_openapi.py', desc: 'Persistencia, semáforo 429, headers de trazabilidad y esquema YAML' },
  ];

  const pipeline = [
    {
      step: '1. Job ci',
      items: ['pytest -q (122 tests)', 'bash -n deploy_ec2.sh', 'Compose config + smoke_demo.py'],
      color: 'border-cyan-500/40 bg-cyan-500/5 text-cyan-200',
    },
    {
      step: '2. build-and-push',
      items: ['Login GHCR con GITHUB_TOKEN', 'Build con caché Actions', 'Tags :sha-<commit7> y :latest'],
      color: 'border-emerald-500/40 bg-emerald-500/5 text-emerald-200',
    },
    {
      step: '3. deploy (EC2)',
      items: ['SCP + SSH scripts/deploy_ec2.sh', 'Preserva .env de producción', 'Rollback automático si /health ≠ OK'],
      color: 'border-amber-500/40 bg-amber-500/5 text-amber-200',
    },
  ];

  return (
    <div className="h-full flex flex-col justify-between gap-3.5">
      {/* Header */}
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">
            Calidad, Pruebas Automatizadas y CI/CD
          </h2>
          <p className="text-sm text-slate-400 mt-0.5">
            Validación automatizada con <strong className="text-emerald-400">122 tests en pytest</strong>,
            despliegue continuo vía GHCR y coordinación con el curso.
          </p>
        </div>
        <div className="px-3 py-1 rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-xs font-mono text-emerald-300 shrink-0">
          .github/workflows/ci-cd.yml
        </div>
      </div>

      {/* Top Row: Pytest 122 */}
      <div className="rounded-xl border border-slate-800 bg-[#0c1220] p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-300">
            <FlaskConical className="w-4 h-4" />
            Suite de 122 Pruebas Automatizadas (pytest + httpx.MockTransport)
          </div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-[11px] font-mono text-emerald-300">
            <CheckCircle2 className="w-3.5 h-3.5" />
            122 passed · 11 módulos
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {suites.map((s) => (
            <div
              key={s.name}
              className="rounded-lg border border-slate-800 bg-[#080c16] p-2.5 flex items-start gap-2.5"
            >
              <ShieldCheck className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
              <div>
                <div className="text-xs font-mono font-semibold text-white">{s.name}</div>
                <div className="text-[11px] text-slate-400 mt-0.5">{s.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Row: CI/CD Pipeline + Course Directory */}
      <div className="grid grid-cols-12 gap-4 flex-1 min-h-0">
        <div className="col-span-9 rounded-xl border border-slate-800 bg-[#0c1220] p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
              <GitBranch className="w-4 h-4" />
              Pipeline GitHub Actions → GHCR → EC2 (docs/CICD.md)
            </div>
            <span className="text-[11px] text-slate-400">Sin compilar Docker dentro de la EC2</span>
          </div>

          <div className="grid grid-cols-11 gap-2 items-center my-auto">
            {pipeline.map((p, idx) => (
              <React.Fragment key={p.step}>
                <div className={`col-span-3 rounded-xl border p-3 ${p.color}`}>
                  <div className="text-xs font-mono font-bold mb-1.5">{p.step}</div>
                  <ul className="space-y-1 text-[11px] text-slate-200">
                    {p.items.map((item) => (
                      <li key={item} className="leading-snug">
                        • {item}
                      </li>
                    ))}
                  </ul>
                </div>
                {idx < pipeline.length - 1 && (
                  <div className="col-span-1 flex justify-center">
                    <ArrowRight className="w-5 h-5 text-slate-500" />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="col-span-3 rounded-xl border border-cyan-500/30 bg-cyan-500/5 p-4 flex flex-col justify-between">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
            <Globe className="w-4 h-4" />
            Directorio Compartido
          </div>
          <p className="text-xs text-slate-200 leading-relaxed my-auto">
            Endpoint EC2 (<code className="text-emerald-300">13.59.129.153:8000</code>), Swagger y
            contrato OpenAPI publicados en la hoja{' '}
            <strong className="text-white">Coordinacion_Voltrix</strong> y GitHub Pages para
            descubrimiento de los demás equipos.
          </p>
          <div className="text-[10px] font-mono text-slate-400 border-t border-slate-800 pt-2">
            postman/Voltrix-EC2.postman_env
          </div>
        </div>
      </div>
    </div>
  );
};
