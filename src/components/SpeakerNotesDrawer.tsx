import React from 'react';
import { SlideMetadata } from '../data/slidesMeta';
import { BookOpen, Clock, HelpCircle, X } from 'lucide-react';

interface SpeakerNotesDrawerProps {
  open: boolean;
  onClose: () => void;
  slide: SlideMetadata;
  totalSlides: number;
}

export const SpeakerNotesDrawer: React.FC<SpeakerNotesDrawerProps> = ({
  open,
  onClose,
  slide,
  totalSlides,
}) => {
  if (!open) return null;

  return (
    <aside
      className="fixed top-0 right-0 bottom-12 z-40 w-[380px] max-w-[92vw] border-l border-slate-800 bg-[#0b111e]/98 backdrop-blur-md shadow-2xl flex flex-col"
      aria-label="Notas de orador"
    >
      <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800 bg-slate-900/70">
        <div className="flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-emerald-400" />
          <div>
            <div className="text-xs font-bold text-white">
              Notas de Orador · Slide {slide.id}/{totalSlides}
            </div>
            <div className="text-[11px] text-slate-400">{slide.shortTitle}</div>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="p-1.5 rounded-lg border border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          title="Cerrar notas (N o Esc)"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Guion 30-45s */}
        <section className="rounded-xl border border-emerald-500/25 bg-emerald-500/5 p-3.5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">
              Guion de Sustentación
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] font-mono text-emerald-200 bg-emerald-500/15 px-2 py-0.5 rounded">
              <Clock className="w-3 h-3" />
              {slide.speakerNotes.duracion}
            </span>
          </div>
          <p className="text-xs text-slate-200 leading-relaxed">{slide.speakerNotes.guion}</p>
        </section>

        {/* Preguntas del profesor */}
        <section className="space-y-3">
          <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-cyan-300">
            <HelpCircle className="w-3.5 h-3.5" />
            Preguntas Típicas del Profesor
          </div>

          {slide.speakerNotes.preguntas.map((item, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-slate-800 bg-[#070b14] p-3 space-y-2"
            >
              <div className="text-xs font-semibold text-cyan-200 leading-snug">
                P{idx + 1}: {item.pregunta}
              </div>
              <div className="text-xs text-slate-300 leading-relaxed border-t border-slate-800/80 pt-2">
                <span className="text-emerald-400 font-semibold mr-1">R:</span>
                {item.respuesta}
              </div>
            </div>
          ))}
        </section>
      </div>

      <div className="px-4 py-2 border-t border-slate-800 bg-slate-900/50 text-[11px] text-slate-400 flex justify-between">
        <span>Tecla N para ocultar</span>
        <span className="font-mono">{slide.rubricTag}</span>
      </div>
    </aside>
  );
};
