import React from 'react';
import { EvidenceSlot } from '../components/EvidenceSlot';
import { Boxes, KeyRound, Terminal, ShieldCheck, RefreshCw } from 'lucide-react';

export const Slide07FlociK8s: React.FC = () => {
  return (
    <div className="h-full flex flex-col justify-between gap-3">
      {/* Header */}
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">
            Orquestación en Floci EKS e Infraestructura como Código
          </h2>
          <p className="text-sm text-slate-400 mt-0.5">
            Emulación local de AWS IAM + EKS sobre <strong className="text-white">k3s</strong> en
            2 scripts idempotentes (<code className="text-cyan-300">floci/</code>) sin pasos manuales.
          </p>
        </div>
        <div className="px-3 py-1 rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-xs font-mono text-emerald-300 shrink-0">
          Contexto: voltrix-equipo5
        </div>
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-12 gap-4 flex-1 min-h-0">
        {/* Left: 2-Step Flow + IAM + K8s Architecture */}
        <div className="col-span-6 flex flex-col gap-3 min-h-0">
          {/* 2-Step Automation */}
          <div className="rounded-xl border border-slate-800 bg-[#0c1220] p-3.5 space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
              <Terminal className="w-4 h-4" />
              Flujo Automatizado en 2 Pasos (PS1 / Bash)
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/5 p-2.5">
                <div className="text-xs font-mono font-bold text-emerald-300">
                  1. crear-cluster.ps1/.sh
                </div>
                <ul className="text-[11px] text-slate-300 mt-1 space-y-1 leading-snug">
                  <li>• Levanta Floci (<code className="text-emerald-300">:4566</code>)</li>
                  <li>• Crea rol IAM del clúster + usuario deployer</li>
                  <li>• Crea clúster EKS y actualiza <code className="text-emerald-300">kubeconfig</code></li>
                </ul>
              </div>

              <div className="rounded-lg border border-cyan-500/30 bg-cyan-500/5 p-2.5">
                <div className="text-xs font-mono font-bold text-cyan-300">
                  2. desplegar-api.ps1/.sh
                </div>
                <ul className="text-[11px] text-slate-300 mt-1 space-y-1 leading-snug">
                  <li>• Build <code className="text-cyan-300">linux/amd64</code></li>
                  <li>• Importa tar directo a <code className="text-cyan-300">k3s containerd</code></li>
                  <li>• Aplica <code className="text-cyan-300">floci/k8s/</code> (2 réplicas)</li>
                </ul>
              </div>
            </div>
          </div>

          {/* IAM Least Privilege */}
          <div className="rounded-xl border border-amber-500/25 bg-[#0c1220] p-3.5 space-y-1.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300">
                <KeyRound className="w-4 h-4" />
                Política IAM de Mínimo Privilegio (deployer-policy.json)
              </div>
              <span className="text-[10px] font-mono text-slate-400">floci/iam/</span>
            </div>
            <pre className="rounded-lg bg-[#060911] border border-slate-800 p-2.5 text-[10.5px] font-mono text-emerald-300 overflow-x-auto leading-snug">
{`"Action": ["eks:DescribeCluster"],
"Resource": "arn:aws:eks:us-east-1:000000000000:cluster/voltrix-equipo5"`}
            </pre>
            <p className="text-[11px] text-slate-400">
              El usuario <code className="text-slate-200">voltrix-equipo5-deployer</code> usado por{' '}
              <code className="text-slate-200">kubectl</code> no tiene permisos administrativos globales.
            </p>
          </div>

          {/* K8s Objects */}
          <div className="rounded-xl border border-slate-800 bg-[#0c1220] p-3.5 flex-1 flex flex-col justify-between">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-300">
              <Boxes className="w-4 h-4" />
              Arquitectura del Clúster (<code className="text-cyan-300">floci/k8s/</code>)
            </div>
            <div className="grid grid-cols-2 gap-2 text-[11px] my-auto">
              <div className="rounded-lg bg-[#080c16] border border-slate-800 p-2 flex items-start gap-2">
                <RefreshCw className="w-3.5 h-3.5 text-emerald-400 mt-0.5 shrink-0" />
                <div>
                  <div className="font-semibold text-white">2 Réplicas · RollingUpdate</div>
                  <div className="text-slate-400 font-mono text-[10px]">
                    maxUnavailable: 0 · maxSurge: 1
                  </div>
                </div>
              </div>
              <div className="rounded-lg bg-[#080c16] border border-slate-800 p-2 flex items-start gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-cyan-400 mt-0.5 shrink-0" />
                <div>
                  <div className="font-semibold text-white">Sondas + Seguridad Pod</div>
                  <div className="text-slate-400 font-mono text-[10px]">
                    readiness /health · UID 10001
                  </div>
                </div>
              </div>
            </div>
            <div className="text-[11px] font-mono text-slate-400 flex justify-between border-t border-slate-800 pt-2">
              <span>Service: ClusterIP :8000</span>
              <span>ConfigMap + Secret + voltrix-db (256Mi)</span>
            </div>
          </div>
        </div>

        {/* Right: Evidence Slot */}
        <div className="col-span-6 h-full min-h-0 overflow-hidden">
          <EvidenceSlot
            filename="evidencia-floci-kubectl.png"
            title="kubectl --context voltrix-equipo5 get pods,svc,deploy -n voltrix-equipo5"
            badgeText="Captura Floci EKS"
            caption="Los 3 pods (2 réplicas de pronostico-api + 1 pod voltrix-db) en estado 1/1 Running y Service ClusterIP activo."
            simulatedLines={[
              'kubectl --context voltrix-equipo5 get pods,svc,deploy -n voltrix-equipo5',
              'pod/pronostico-api-7d9f8c6b4-k2m9p   1/1   Running   0   2m',
              'pod/pronostico-api-7d9f8c6b4-x8n4q   1/1   Running   0   2m',
              'pod/voltrix-db-6c7b5d8f9-p4w2z       1/1   Running   0   3m',
              'service/pronostico-api   ClusterIP   10.43.x.x   8000/TCP',
              'deployment.apps/pronostico-api   2/2   2   2   2m',
            ]}
          />
        </div>
      </div>
    </div>
  );
};
