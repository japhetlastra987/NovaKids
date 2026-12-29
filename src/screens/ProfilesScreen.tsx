import React, { useRef, useState } from 'react';
import { Download, Plus, Upload, WifiOff } from 'lucide-react';
import { Profile } from '../types';
import { AvatarSVG } from '../components/VectorArt';
import { getRank } from '../lib/storage';
import { PWAInstallButton } from '../components/PWAInstallButton';
import { useOnlineStatus } from '../hooks/usePWA';
import { CompanionGuide } from '../components/CompanionGuide';

interface ProfilesScreenProps {
  profiles: Profile[];
  onSelect: (p: Profile) => void;
  onCreate: (name: string) => void;
  onExport: () => void;
  onImport: (file: File) => void;
}

export const ProfilesScreen: React.FC<ProfilesScreenProps> = ({
  profiles,
  onSelect,
  onCreate,
  onExport,
  onImport,
}) => {
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const fileRef = useRef<HTMLInputElement | null>(null);
  const isOnline = useOnlineStatus();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = name.trim().replace(/\s+/g, ' ');
    if (!cleaned) {
      setError('Escribe tu nombre para despegar.');
      return;
    }
    setError('');
    setName('');
    onCreate(cleaned);
  };

  return (
    <main className="relative z-10 min-h-dvh flex flex-col justify-center px-4 py-10 max-w-4xl mx-auto">
      <div className="text-center mb-6 anim-pop-in">
        <div className="inline-flex items-center gap-2 text-xs font-medium text-cyan-300/90 mb-3">
          <span>Aprende y juega sin internet</span>
          {!isOnline && (
            <>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="inline-flex items-center gap-1 text-amber-300">
                <WifiOff className="w-3.5 h-3.5" /> Modo viaje
              </span>
            </>
          )}
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white">
          Al Espacio
        </h1>
        <p className="mt-2.5 text-slate-300 text-base sm:text-lg max-w-md mx-auto leading-relaxed">
          Toca tu avatar para despegar o escribe tu nombre para comenzar.
        </p>
        <div className="mt-5 max-w-md mx-auto text-left">
          <CompanionGuide
            mood="welcome"
            message="¡Hola! Qué emoción verte hoy. ¿Listo para ganar estrellas y abrir cofres?"
            size={64}
            compact
          />
        </div>
      </div>

      {profiles.length > 0 && (
        <section className="mb-8">
          <h2 className="text-sm font-medium text-slate-400 mb-3 px-1">
            ¿Quién explora hoy?
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
            {profiles.map((p) => {
              const rank = getRank(p.stars);
              return (
                <button
                  key={p.id}
                  onClick={() => onSelect(p)}
                  className="group rounded-3xl border border-slate-700/70 bg-[#101c3f]/85 p-4 text-center transition hover:border-cyan-400/70 hover:bg-[#152452] active:scale-[0.98] flex flex-col items-center"
                >
                  <div className="anim-float">
                    <AvatarSVG avatar={p.avatar} size={88} />
                  </div>
                  <span className="mt-2 font-display text-lg font-semibold text-white truncate max-w-full">
                    {p.name}
                  </span>
                  <span className="mt-0.5 text-xs text-slate-300 tabular-nums">
                    {rank.title} · {p.stars} estrellas
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      )}

      <section className="rounded-3xl border border-slate-800 bg-[#0d1735]/90 p-5 sm:p-7 max-w-lg w-full mx-auto">
        <h2 className="font-display text-xl font-semibold text-white text-center">
          Nuevo explorador
        </h2>
        <p className="text-sm text-slate-400 text-center mt-1 mb-5">
          Solo tu nombre. La app se adapta a tu ritmo automáticamente.
        </p>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label htmlFor="explorer-name" className="sr-only">
              Nombre del explorador
            </label>
            <input
              id="explorer-name"
              type="text"
              maxLength={16}
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (error) setError('');
              }}
              placeholder="Ej. Omar"
              autoComplete="off"
              className="w-full min-h-[52px] rounded-2xl border border-slate-700 bg-[#070f23] px-4 text-center text-lg font-medium text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none transition"
            />
            {error && <p className="mt-1.5 text-xs text-rose-300 text-center">{error}</p>}
          </div>

          <button
            type="submit"
            className="w-full min-h-[52px] rounded-2xl bg-cyan-400 text-slate-950 font-semibold text-base inline-flex items-center justify-center gap-2 transition hover:bg-cyan-300 active:scale-[0.99]"
          >
            <Plus className="w-5 h-5" />
            Crear pase espacial
          </button>
        </form>
      </section>

      <footer className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <PWAInstallButton compact />
        {profiles.length > 0 && (
          <button
            onClick={onExport}
            className="min-h-[44px] px-4 rounded-xl border border-slate-700/80 bg-slate-900/70 text-slate-200 text-sm font-medium inline-flex items-center gap-2 hover:border-slate-500 transition whitespace-nowrap"
          >
            <Download className="w-4 h-4 text-emerald-300" />
            Guardar respaldo
          </button>
        )}
        <button
          onClick={() => fileRef.current?.click()}
          className="min-h-[44px] px-4 rounded-xl border border-slate-700/80 bg-slate-900/70 text-slate-200 text-sm font-medium inline-flex items-center gap-2 hover:border-slate-500 transition whitespace-nowrap"
        >
          <Upload className="w-4 h-4 text-violet-300" />
          Cargar respaldo
        </button>
        <input
          ref={fileRef}
          type="file"
          accept=".json"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) onImport(f);
            e.target.value = '';
          }}
        />
      </footer>
    </main>
  );
};
