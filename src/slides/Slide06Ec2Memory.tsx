import React from 'react';
import { EvidenceSlot } from '../components/EvidenceSlot';
import { Server, Lock, Database, Shield, HardDrive } from 'lucide-react';

export const Slide06Ec2Memory: React.FC = () => {
  return (
    <div className="h-full flex flex-col justify-between gap-3">
      {/* Header */}
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">
            Despliegue en AWS EC2 y Presupuesto de Memoria
          </h2>
          <p className="text-sm text-slate-400 mt-0.5">
            Instancia <code className="text-cyan-300">t3.micro</code> (1 GiB RAM):
            aislamiento de red, usuario no-root y topes estrictos en{' '}
            <code className="text-emerald-300">docker-compose.yaml</code>.
          </p>
        </div>
        <div className="px-3 py-1 rounded-lg border border-cyan-500/30 bg-cyan-500/10 text-xs font-mono text-cyan-200 shrink-0">
          http://13.59.129.153:8000
        </div>
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-12 gap-4 flex-1 min-h-0">
        {/* Left: Memory Budget + Security Architecture */}
        <div className="col-span-6 flex flex-col gap-3 min-h-0">
          {/* Visual Memory Bar */}
          <div className="rounded-xl border border-slate-800 bg-[#0c1220] p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-300">
                <HardDrive className="w-4 h-4" />
                Presupuesto de RAM (1,024 MiB EC2 + Swap)
              </div>
              <span className="text-xs font-mono text-white font-semibold">
                640 MiB Máx. Contenedores
              </span>
            </div>

            {/* Stacked progress bar */}
            <div className="h-7 w-full rounded-lg overflow-hidden border border-slate-700 bg-slate-900 flex text-[11px] font-mono font-semibold">
              <div
                className="bg-emerald-500/80 text-slate-950 flex items-center justify-center border-r border-slate-900"
                style={{ width: '37.5%' }}
                title="voltrix-equipo5-api: mem_limit 384m"
              >
                API · 384 MiB
              </div>
              <div
                className="bg-cyan-500/80 text-slate-950 flex items-center justify-center border-r border-slate-900"
                style={{ width: '25%' }}
                title="voltrix-equipo5-db: mem_limit 256m"
              >
                DB · 256 MiB
              </div>
              <div
                className="bg-slate-800/80 text-slate-300 flex items-center justify-center"
                style={{ width: '37.5%' }}
                title="SO Linux + Docker daemon + margen"
              >
                SO / Margen · 384 MiB
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 text-[11px]">
              <div className="rounded-lg border border-emerald-500/25 bg-emerald-500/5 p-2.5">
                <div className="font-mono font-bold text-emerald-300">voltrix-equipo5-api</div>
                <ul className="text-slate-300 mt-1 space-y-0.5 font-mono text-[10.5px]">
                  <li>mem_limit: 384m · cpus: 1.0</li>
                  <li>pids_limit: 128 · init: true</li>
                  <li>BACKEND=thread · WORKERS=2</li>
                </ul>
              </div>
              <div className="rounded-lg border border-cyan-500/25 bg-cyan-500/5 p-2.5">
                <div className="font-mono font-bold text-cyan-300">voltrix-equipo5-db</div>
                <ul className="text-slate-300 mt-1 space-y-0.5 font-mono text-[10.5px]">
                  <li>mem_limit: 256m · shm_size: 64mb</li>
                  <li>shared_buffers=64MB · work_mem=2MB</li>
                  <li>max_connections=20 · workers=0</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Security & Network Isolation */}
          <div className="rounded-xl border border-slate-800 bg-[#0c1220] p-4 flex-1 flex flex-col justify-between">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
              <Shield className="w-4 h-4" />
              Seguridad y Aislamiento en Producción
            </div>

            <div className="space-y-2 my-auto text-xs">
              <div className="flex items-start gap-2.5 rounded-lg bg-[#080c16] border border-slate-800 p-2.5">
                <Lock className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-white">Usuario sin privilegios (appuser)</div>
                  <p className="text-[11px] text-slate-400">
                    El <code className="text-emerald-300">Dockerfile</code> crea{' '}
                    <code className="text-emerald-300">appuser (UID 10001)</code>; el contenedor de
                    la API nunca corre como <code className="text-rose-300">root</code>.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 rounded-lg bg-[#080c16] border border-slate-800 p-2.5">
                <Database className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-white">
                    Red interna aislada <code className="text-cyan-300">voltrix-network</code>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    PostgreSQL 16 Alpine (<code className="text-cyan-300">JSONB</code>) no expone el
                    puerto 5432 al host; solo la API accede por nombre de servicio{' '}
                    <code className="text-cyan-300">PGHOST=db</code>.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 rounded-lg bg-[#080c16] border border-slate-800 p-2.5">
                <Server className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-white">
                    Swap + Healthcheck antes de tráfico
                  </div>
                  <p className="text-[11px] text-slate-400">
                    <code className="text-amber-300">depends_on: service_healthy</code> sobre{' '}
                    <code className="text-amber-300">pg_isready</code> y memoria swap configurada en
                    EC2 para absorber picos sin OOMKill.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Evidence Slot */}
        <div className="col-span-6 h-full min-h-0 overflow-hidden">
          <EvidenceSlot
            filename="evidencia-ec2-memoria.png"
            title="SSH EC2 — docker stats --no-stream & free -m"
            badgeText="Captura EC2"
            caption="Evidencia en instancia AWS EC2 bajo carga: límites 384MiB / 256MiB respetados y uso de memoria + swap estable."
            simulatedLines={[
              'ssh ec2-user@13.59.129.153',
              'docker stats --no-stream',
              'voltrix-equipo5-api   1.2%   128.4MiB / 384MiB   33.4%   12',
              'voltrix-equipo5-db    0.4%    42.1MiB / 256MiB   16.4%   18',
              'free -m  -> Mem: 957 total | 412 used | Swap: 1024 total',
            ]}
          />
        </div>
      </div>
    </div>
  );
};
