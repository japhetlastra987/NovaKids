import React, { useRef, useState } from 'react';
import { ArrowRight, Download, Rocket, Sparkles, Upload, WifiOff } from 'lucide-react';
import { Profile } from '../types';
import { AvatarSVG, HoloPedestal } from '../components/VectorArt';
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
    <main className="relative z-10 min-h-dvh flex flex-col justify-center px-4 py-8 max-w-5xl mx-auto">
      {/* Curved cockpit grid accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 h-56 opacity-25"
        style={{
          background:
            'radial-gradient(ellipse 68% 95% at 50% 0%, rgba(56,189,248,0.22), transparent 72%)',
        }}
      />

      <div className="text-center mb-6 anim-pop-in">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full holo-pill text-xs font-semibold text-cyan-200 mb-4">
          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          <span>Aprende y juega sin internet</span>
          {!isOnline && (
            <>
              <span aria-hidden="true" className="text-slate-500">·</span>
              <span className="inline-flex items-center gap-1 text-amber-300">
                <WifiOff className="w-3.5 h-3.5" /> Modo viaje
              </span>
            </>
          )}
        </div>

        <h1 className="font-display text-4xl sm:text-6xl font-extrabold tracking-tight text-white inline-flex items-center justify-center gap-3 drop-shadow-[0_0_24px_rgba(56,189,248,0.45)]">
          <span className="w-11 h-11 sm:w-13 sm:h-13 rounded-2xl bg-gradient-to-br from-amber-300/25 via-cyan-400/25 to-blue-500/25 border border-cyan-300/60 inline-flex items-center justify-center shadow-[0_0_24px_rgba(56,189,248,0.4)]">
            <Rocket className="w-6 h-6 sm:w-7 sm:h-7 text-amber-300 -rotate-12" />
          </span>
          Al Espacio
        </h1>
        <p className="mt-2.5 text-slate-300 text-sm sm:text-base max-w-md mx-auto leading-relaxed">
          Toca tu avatar para despegar o escribe tu nombre para comenzar.
        </p>

        <div className="mt-5 max-w-lg mx-auto text-left">
          <CompanionGuide
            mood="welcome"
            message="¡Hola! Qué emoción verte hoy. ¿Listo para ganar estrellas y explorar?"
            size={60}
            compact
          />
        </div>
      </div>

      {/* Main 2-column holographic cockpit layout matching mockup */}
      <div
        className={`grid grid-cols-1 ${
          profiles.length > 0 ? 'lg:grid-cols-12' : 'max-w-lg mx-auto w-full'
        } gap-5 items-stretch`}
      >
        {profiles.length > 0 && (
          <section className="lg:col-span-7 flex flex-col">
            <h2 className="font-display text-sm sm:text-base font-bold text-white mb-2.5 text-center lg:text-left px-1">
              ¿Quién explora hoy?
            </h2>
            <div
              className={`grid gap-3.5 flex-1 ${
                profiles.length === 1
                  ? 'grid-cols-1'
                  : 'grid-cols-1 sm:grid-cols-2'
              }`}
            >
              {profiles.map((p) => {
                const rank = getRank(p.stars);
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => onSelect(p)}
                    className="group holo-panel holo-brackets rounded-3xl p-5 sm:p-6 text-center flex flex-col items-center justify-between transition hover:-translate-y-0.5 hover:border-cyan-300/80 active:scale-[0.985]"
                  >
                    <div className="relative flex flex-col items-center justify-center pt-1 pb-2">
                      <div className="anim-float relative z-10">
                        <AvatarSVG avatar={p.avatar} size={profiles.length === 1 ? 116 : 92} />
                      </div>
                      <HoloPedestal size={profiles.length === 1 ? 156 : 126} className="-mt-5" />
                    </div>

                    <div className="space-y-1.5 mt-1">
                      <div className="font-display text-2xl font-bold text-white truncate max-w-[220px]">
                        {p.name}
                      </div>
                      <div className="text-xs text-cyan-100/85 tabular-nums">
                        {rank.title} · <span className="text-amber-300 font-semibold">★ {p.stars} estrellas</span>
                      </div>
                    </div>

                    <span className="mt-4 min-h-[40px] px-5 rounded-full holo-pill border-cyan-300/60 text-sm font-semibold text-white inline-flex items-center gap-1.5 group-hover:bg-cyan-400/25 transition">
                      Despegar <ArrowRight className="w-4 h-4 text-cyan-300" />
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        )}

        <section
          className={`${
            profiles.length > 0 ? 'lg:col-span-5 lg:mt-8' : ''
          } holo-panel holo-brackets-violet rounded-3xl p-6 sm:p-7 flex flex-col justify-center`}
        >
          <h2 className="font-display text-2xl font-bold text-white text-center">
            Nuevo explorador
          </h2>
          <p className="text-sm text-slate-300 text-center mt-1.5 mb-6 leading-relaxed">
            Solo tu nombre. La app se adapta a tu ritmo automáticamente.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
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
                className="w-full min-h-[54px] rounded-2xl border border-violet-300/50 bg-[#07102a]/85 px-4 text-center text-lg font-medium text-white placeholder:text-slate-400 shadow-[inset_0_0_20px_rgba(167,139,250,0.12)] focus:border-cyan-300 focus:outline-none transition"
              />
              {error && <p className="mt-1.5 text-xs text-rose-300 text-center">{error}</p>}
            </div>

            <button
              type="submit"
              className="w-full min-h-[54px] rounded-2xl holo-btn-cyan font-display font-bold text-base inline-flex items-center justify-center gap-2"
            >
              <Rocket className="w-5 h-5" />
              Crear pase espacial
            </button>
          </form>
        </section>
      </div>

      <footer className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <PWAInstallButton compact />
        {profiles.length > 0 && (
          <button
            type="button"
            onClick={onExport}
            className="min-h-[44px] px-4 rounded-xl holo-card-btn text-slate-100 text-sm font-medium inline-flex items-center gap-2 whitespace-nowrap"
          >
            <Download className="w-4 h-4 text-emerald-300" />
            Guardar respaldo
          </button>
        )}
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          className="min-h-[44px] px-4 rounded-xl holo-card-btn text-slate-100 text-sm font-medium inline-flex items-center gap-2 whitespace-nowrap"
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
