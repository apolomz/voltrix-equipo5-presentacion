import React, { useState } from 'react';
import { SlideMetadata } from '../data/slidesMeta';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  StickyNote,
  Zap,
  Layers,
} from 'lucide-react';

interface SlideShellProps {
  currentIndex: number;
  slides: SlideMetadata[];
  onSelectSlide: (idx: number) => void;
  onPrev: () => void;
  onNext: () => void;
  notesOpen: boolean;
  onToggleNotes: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  children: React.ReactNode;
}

export const SlideShell: React.FC<SlideShellProps> = ({
  currentIndex,
  slides,
  onSelectSlide,
  onPrev,
  onNext,
  notesOpen,
  onToggleNotes,
  isFullscreen,
  onToggleFullscreen,
  children,
}) => {
  const [pickerOpen, setPickerOpen] = useState(false);
  const current = slides[currentIndex];
  const progressPct = ((currentIndex + 1) / slides.length) * 100;

  return (
    <div className="h-screen w-screen bg-engineering-grid flex flex-col overflow-hidden select-none">
      {/* Main 16:9 Stage */}
      <main
        className={`flex-1 flex items-center justify-center p-3 md:p-5 min-h-0 transition-all ${
          notesOpen ? 'pr-[396px]' : ''
        }`}
      >
        <div className="w-full h-full max-w-[1360px] max-h-[765px] aspect-video rounded-2xl border border-slate-800/90 bg-[#090d16]/90 shadow-[0_24px_80px_rgba(0,0,0,0.65)] flex flex-col overflow-hidden relative">
          {/* Subtle top bar inside slide (skipped visually on slide 1 cover or kept minimal) */}
          {currentIndex > 0 && (
            <header className="flex items-center justify-between px-7 pt-4 pb-2 border-b border-slate-800/60 shrink-0">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-emerald-500/15 border border-emerald-500/30">
                  <Zap className="w-3.5 h-3.5 text-emerald-400" />
                </span>
                <span className="text-xs font-semibold tracking-wide text-slate-300">
                  VOLTRIX ENERGY · EQUIPO 5
                </span>
                <span className="text-slate-600">/</span>
                <span className="text-xs font-medium text-cyan-300">{current.shortTitle}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-slate-900 border border-slate-800 text-slate-300">
                  {current.rubricTag}
                </span>
              </div>
            </header>
          )}

          {/* Slide Body */}
          <div className="flex-1 min-h-0 overflow-hidden px-7 py-5">{children}</div>
        </div>
      </main>

      {/* Discreet Bottom Control Bar */}
      <footer className="h-12 border-t border-slate-800/80 bg-[#070a12]/95 backdrop-blur px-4 flex items-center justify-between relative z-30 shrink-0">
        {/* Progress hairline at top of footer */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-slate-900">
          <div
            className="h-full bg-gradient-to-r from-emerald-500 to-cyan-400 transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* Left: Brand & Keyboard hints */}
        <div className="flex items-center gap-3 text-xs text-slate-400">
          <span className="font-semibold text-slate-200 hidden sm:inline">
            750023C · Pronóstico de Generación
          </span>
          <span className="hidden lg:inline-flex items-center gap-1.5 text-[11px] text-slate-500 font-mono">
            <kbd className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300">
              ←/→
            </kbd>
            <kbd className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300">
              Espacio
            </kbd>
            <span>navegar</span>
            <span>·</span>
            <kbd className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300">
              N
            </kbd>
            <span>notas</span>
            <span>·</span>
            <kbd className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300">
              F
            </kbd>
            <span>pantalla completa</span>
          </span>
        </div>

        {/* Center: Navigation + Quick Slide Selector */}
        <div className="flex items-center gap-2 relative">
          <button
            type="button"
            onClick={onPrev}
            disabled={currentIndex === 0}
            className="p-1.5 rounded-lg border border-slate-800 bg-slate-900/70 text-slate-200 hover:bg-slate-800 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer transition-colors"
            title="Diapositiva anterior (Flecha Izquierda)"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setPickerOpen((o) => !o)}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-lg border border-slate-800 bg-slate-900/90 hover:border-slate-700 text-xs font-mono text-slate-200 cursor-pointer transition-colors"
            title="Selector rápido de diapositiva"
          >
            <Layers className="w-3.5 h-3.5 text-cyan-400" />
            <span>
              {currentIndex + 1} / {slides.length}
            </span>
          </button>

          <button
            type="button"
            onClick={onNext}
            disabled={currentIndex === slides.length - 1}
            className="p-1.5 rounded-lg border border-slate-800 bg-slate-900/70 text-slate-200 hover:bg-slate-800 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer transition-colors"
            title="Siguiente diapositiva (Flecha Derecha / Espacio)"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          {/* Popover slide picker */}
          {pickerOpen && (
            <div className="absolute bottom-11 left-1/2 -translate-x-1/2 w-72 rounded-xl border border-slate-700 bg-[#0d1422] shadow-2xl p-2 space-y-1 z-50">
              {slides.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    onSelectSlide(idx);
                    setPickerOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-left text-xs transition-colors cursor-pointer ${
                    idx === currentIndex
                      ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-500/30'
                      : 'text-slate-300 hover:bg-slate-800/80'
                  }`}
                >
                  <span className="truncate">
                    <span className="font-mono text-slate-400 mr-2">{s.id}.</span>
                    {s.shortTitle}
                  </span>
                  <span className="text-[10px] font-mono text-slate-500 ml-2 shrink-0">
                    {s.rubricTag.split('·')[0].trim()}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Speaker notes & Fullscreen buttons */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleNotes}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
              notesOpen
                ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-200'
                : 'bg-slate-900/70 border-slate-800 text-slate-300 hover:bg-slate-800'
            }`}
            title="Notas de orador (Tecla N)"
          >
            <StickyNote className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Notas (N)</span>
          </button>

          <button
            type="button"
            onClick={onToggleFullscreen}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-slate-800 bg-slate-900/70 text-slate-300 hover:bg-slate-800 text-xs font-medium transition-colors cursor-pointer"
            title="Pantalla completa (Tecla F)"
          >
            {isFullscreen ? (
              <Minimize2 className="w-3.5 h-3.5 text-cyan-400" />
            ) : (
              <Maximize2 className="w-3.5 h-3.5" />
            )}
            <span className="hidden sm:inline">
              {isFullscreen ? 'Salir (F)' : 'Pantalla completa (F)'}
            </span>
          </button>
        </div>
      </footer>
    </div>
  );
};
