import React, { useState } from 'react';
import { Download, Smartphone, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWA';

export const PWAInstallButton: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) return null;

  if (isInstallable) {
    return (
      <button
        onClick={install}
        className={`inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-400 text-slate-950 font-semibold transition hover:bg-cyan-300 active:scale-[0.98] whitespace-nowrap shrink-0 ${
          compact ? 'min-h-[44px] px-3.5 text-sm' : 'min-h-[48px] px-5 text-sm'
        }`}
      >
        <Download className="w-4 h-4" />
        Instalar en Android
      </button>
    );
  }

  return (
    <>
      <button
        onClick={() => setShowGuide(true)}
        className={`inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 text-slate-200 font-medium transition hover:border-cyan-400/60 hover:text-white active:scale-[0.98] whitespace-nowrap shrink-0 ${
          compact ? 'min-h-[44px] px-3.5 text-sm' : 'min-h-[44px] px-4 text-sm'
        }`}
      >
        <Smartphone className="w-4 h-4 text-cyan-400" />
        {isIOS ? 'Instalar en iOS' : 'Cómo instalar'}
      </button>

      {showGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 backdrop-blur-sm p-4"
          onClick={() => setShowGuide(false)}
        >
          <div
            className="w-full max-w-sm rounded-3xl border border-slate-700/80 bg-[#0f1a3a] p-6 text-slate-100 anim-pop-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-semibold text-white">Instalar en tu dispositivo</h3>
              <button
                onClick={() => setShowGuide(false)}
                aria-label="Cerrar guía"
                className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {isIOS ? (
              <ol className="space-y-2.5 text-sm text-slate-300 leading-relaxed list-decimal list-inside">
                <li>Toca el botón <strong className="text-white">Compartir</strong> en Safari.</li>
                <li>Desliza y elige <strong className="text-white">Agregar a pantalla de inicio</strong>.</li>
                <li>Confirma tocando <strong className="text-white">Agregar</strong>.</li>
              </ol>
            ) : (
              <ol className="space-y-2.5 text-sm text-slate-300 leading-relaxed list-decimal list-inside">
                <li>Abre esta app en <strong className="text-white">Chrome para Android</strong>.</li>
                <li>Toca el menú <strong className="text-white">⋮</strong> en la esquina superior derecha.</li>
                <li>Elige <strong className="text-white">Instalar app</strong> o <strong className="text-white">Añadir a pantalla de inicio</strong>.</li>
              </ol>
            )}
            <p className="mt-4 text-xs text-slate-400 leading-relaxed">
              Una vez instalada funciona sin internet, ideal para viajes o salas de espera.
            </p>
            <button
              onClick={() => setShowGuide(false)}
              className="mt-5 w-full min-h-[44px] rounded-xl bg-cyan-400 text-slate-950 font-semibold text-sm hover:bg-cyan-300 transition"
            >
              Entendido
            </button>
          </div>
        </div>
      )}
    </>
  );
};
