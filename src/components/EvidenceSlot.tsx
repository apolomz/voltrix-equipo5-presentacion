import React, { useState, useEffect } from 'react';
import { Expand, Image as ImageIcon, Terminal, X, CheckCircle2, FileWarning } from 'lucide-react';

interface EvidenceSlotProps {
  filename: string;
  title: string;
  caption: string;
  simulatedLines: string[];
  badgeText?: string;
  compact?: boolean;
}

export const EvidenceSlot: React.FC<EvidenceSlotProps> = ({
  filename,
  title,
  caption,
  simulatedLines,
  badgeText = 'Evidencia Real',
  compact = false,
}) => {
  const src = `/evidencias/${filename}`;
  const [status, setStatus] = useState<'loading' | 'loaded' | 'missing'>('loading');
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    setStatus('loading');
  }, [src]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setLightboxOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [lightboxOpen]);

  return (
    <>
      <div className="relative flex flex-col rounded-xl border border-slate-800 bg-[#0d1422]/90 overflow-hidden h-full min-h-0">
        {/* Header bar */}
        <div
          className={`flex items-center justify-between gap-2 px-3 border-b border-slate-800/80 bg-slate-900/60 shrink-0 ${
            compact ? 'py-1.5' : 'py-2'
          }`}
        >
          <div className="flex items-center gap-2 min-w-0">
            <ImageIcon className="w-4 h-4 text-cyan-400 shrink-0" />
            <span className="text-xs font-semibold text-slate-200 truncate">{title}</span>
          </div>
          {status === 'loaded' ? (
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className="inline-flex items-center gap-1 rounded-md bg-emerald-500/15 border border-emerald-500/30 px-2 py-0.5 text-[11px] font-medium text-emerald-300 hover:bg-emerald-500/25 transition-colors cursor-pointer shrink-0"
              title="Ampliar captura en pantalla completa"
            >
              <Expand className="w-3 h-3" />
              Ampliar
            </button>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-md bg-amber-500/10 border border-amber-500/25 px-2 py-0.5 text-[10px] font-mono text-amber-300 shrink-0">
              <FileWarning className="w-3 h-3" />
              Sin captura
            </span>
          )}
        </div>

        {/* Hidden img probe so broken image icon NEVER renders */}
        <div
          className={
            status === 'loaded'
              ? 'flex-1 min-h-0 w-full bg-[#060911] flex items-center justify-center p-1.5 overflow-hidden cursor-zoom-in'
              : 'hidden'
          }
          onClick={() => status === 'loaded' && setLightboxOpen(true)}
        >
          <img
            src={src}
            alt={title}
            onLoad={() => setStatus('loaded')}
            onError={() => setStatus('missing')}
            className="max-w-full max-h-full w-auto h-auto object-contain"
          />
        </div>

        {status !== 'loaded' && (
          <div
            className={`flex-1 flex flex-col justify-between p-3 border border-dashed border-slate-700/80 m-2 rounded-lg bg-[#070b14]/90 ${
              compact ? 'gap-1.5' : 'gap-2.5'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-cyan-300 bg-cyan-500/10 border border-cyan-500/20 px-2 py-0.5 rounded">
                <Terminal className="w-3 h-3" />
                public/evidencias/{filename}
              </span>
              <span className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">
                {badgeText}
              </span>
            </div>

            <div className="rounded-md bg-[#05080f] border border-slate-800/90 p-2.5 font-mono text-[11px] leading-relaxed text-emerald-300/90 overflow-hidden">
              {simulatedLines.map((line, idx) => (
                <div key={idx} className="truncate">
                  <span className="text-slate-500 select-none mr-1.5">$</span>
                  {line}
                </div>
              ))}
            </div>

            <p className="text-[11px] text-slate-400 leading-snug">{caption}</p>
          </div>
        )}

        {status === 'loaded' && (
          <div
            className={`px-3 border-t border-slate-800/80 bg-slate-900/40 flex items-center justify-between text-[11px] text-slate-400 shrink-0 ${
              compact ? 'py-1' : 'py-1.5'
            }`}
          >
            <span className="flex items-center gap-1.5 truncate">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span className="truncate">{caption}</span>
            </span>
            <span className="font-mono text-[10px] text-slate-500 ml-2 shrink-0">Clic para ampliar</span>
          </div>
        )}
      </div>

      {/* Modal Lightbox */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-6"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative max-w-6xl w-full max-h-[92vh] flex flex-col rounded-2xl border border-slate-700 bg-[#0b111e] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3 border-b border-slate-800 bg-slate-900/80">
              <div>
                <h3 className="text-sm font-semibold text-white">{title}</h3>
                <p className="text-xs text-slate-400 font-mono">/evidencias/{filename}</p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-700 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
                Cerrar (Esc)
              </button>
            </div>
            <div className="flex-1 overflow-auto p-4 flex items-center justify-center bg-[#050810]">
              <img
                src={src}
                alt={title}
                className="max-w-full max-h-[76vh] object-contain rounded-lg border border-slate-800"
              />
            </div>
            <div className="px-5 py-2.5 border-t border-slate-800 bg-slate-900/60 text-xs text-slate-300">
              {caption}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
