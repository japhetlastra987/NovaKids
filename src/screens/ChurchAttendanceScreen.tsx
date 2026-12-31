import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  CalendarDays,
  Camera,
  CheckCircle2,
  Flame,
  KeyRound,
  QrCode,
  Star,
  XCircle,
} from 'lucide-react';
import { Profile } from '../types';
import {
  CHURCH_QR_CODE,
  appendDiscovery,
  computeChurchWeeklyStreak,
  isChurchDay,
  todayKey,
} from '../lib/storage';
import { sfxBad, sfxGold, sfxTap } from '../lib/audio';
import { speakText } from '../lib/speech';
import { CompanionGuide } from '../components/CompanionGuide';

interface BarcodeDetectorLike {
  detect: (source: HTMLVideoElement | HTMLCanvasElement) => Promise<Array<{ rawValue?: string }>>;
}

interface ChurchAttendanceScreenProps {
  profile: Profile;
  onUpdateProfile: (updater: (p: Profile) => Profile) => void;
  onBack: () => void;
  onNotify: (msg: string, tone?: 'ok' | 'warn') => void;
}

const WEEKDAYS_ES = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

export const ChurchAttendanceScreen: React.FC<ChurchAttendanceScreenProps> = ({
  profile,
  onUpdateProfile,
  onBack,
  onNotify,
}) => {
  const today = todayKey();
  const churchDayOk = isChurchDay();
  const alreadyScannedToday = profile.lastChurchAttendanceDate === today;
  const history = profile.churchAttendanceHistory || [];
  const weeklyStreak = profile.churchWeeklyStreak ?? computeChurchWeeklyStreak(history);

  const [scanning, setScanning] = useState(false);
  const [cameraError, setCameraError] = useState('');
  const [manualCode, setManualCode] = useState('');
  const [feedback, setFeedback] = useState<{ text: string; tone: 'ok' | 'warn' } | null>(null);
  const [justAwarded, setJustAwarded] = useState(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number | null>(null);

  const stopCamera = () => {
    if (rafRef.current !== null) {
      window.clearInterval(rafRef.current);
      rafRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setScanning(false);
  };

  useEffect(() => {
    return () => stopCamera();
  }, []);

  const registerAttendance = (rawCode: string) => {
    const clean = rawCode.trim().toUpperCase();
    if (!churchDayOk) {
      sfxBad();
      setFeedback({
        text: 'El escaneo de asistencia solo está disponible los miércoles y domingos en la iglesia',
        tone: 'warn',
      });
      return;
    }
    if (alreadyScannedToday || justAwarded) {
      sfxTap();
      setFeedback({
        text: '¡Ya registraste tu asistencia de hoy! Te esperamos en el próximo servicio',
        tone: 'warn',
      });
      return;
    }
    if (clean !== CHURCH_QR_CODE) {
      sfxBad();
      setFeedback({
        text: `Ese código no coincide con la asistencia de la iglesia. Revisa que sea ${CHURCH_QR_CODE}.`,
        tone: 'warn',
      });
      return;
    }

    stopCamera();
    sfxGold();
    setJustAwarded(true);
    setFeedback({
      text: '¡Gloria a Dios! Asistencia confirmada. Ganaste +3 estrellas extra.',
      tone: 'ok',
    });
    speakText(
      `¡Qué alegría verte en la iglesia hoy, ${profile.name}! Tu asistencia está registrada y ganaste tres estrellas extra.`
    );
    onNotify('¡Asistencia confirmada! +3 estrellas extra.', 'ok');

    onUpdateProfile((p) => {
      const nextHistory = Array.from(new Set([...(p.churchAttendanceHistory || []), today])).sort();
      return {
        ...p,
        stars: p.stars + 3,
        lastChurchAttendanceDate: today,
        churchAttendanceHistory: nextHistory,
        churchWeeklyStreak: computeChurchWeeklyStreak(nextHistory),
        discoveryNodes: appendDiscovery(p, 'Asistencia a la iglesia registrada (QR)', 'synergy'),
      };
    });
  };

  const startScanner = async () => {
    if (!churchDayOk || alreadyScannedToday || justAwarded) return;
    setCameraError('');
    setFeedback(null);

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setCameraError('Tu dispositivo no permite abrir la cámara aquí. Usa el código manual de abajo.');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
        audio: false,
      });
      streamRef.current = stream;
      setScanning(true);

      window.setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play().catch(() => {});
        }
      }, 60);

      const BD = (window as unknown as {
        BarcodeDetector?: new (opts?: { formats?: string[] }) => BarcodeDetectorLike;
      }).BarcodeDetector;

      if (BD) {
        const detector = new BD({ formats: ['qr_code'] });
        rafRef.current = window.setInterval(async () => {
          const video = videoRef.current;
          if (!video || video.readyState < 2) return;
          try {
            const codes = await detector.detect(video);
            const value = codes.find((c) => c.rawValue)?.rawValue;
            if (value) {
              registerAttendance(value);
            }
          } catch {
            // Keep scanning
          }
        }, 450);
      } else {
        setCameraError(
          'Cámara abierta. Este navegador no incluye lector automático de QR: escribe el código manual que aparece bajo el QR impreso.'
        );
      }
    } catch {
      setCameraError('No se pudo abrir la cámara. Verifica el permiso o ingresa el código manual.');
      stopCamera();
    }
  };

  // Build recent 28-day visual calendar
  const calendarDays = Array.from({ length: 28 }).map((_, idx) => {
    const dt = new Date();
    dt.setDate(dt.getDate() - (27 - idx));
    const key = dt.toLocaleDateString('en-CA');
    const isService = dt.getDay() === 0 || dt.getDay() === 3;
    const attended = history.includes(key) || (justAwarded && key === today);
    return {
      key,
      label: dt.getDate(),
      weekday: WEEKDAYS_ES[dt.getDay()],
      isService,
      attended,
      isToday: key === today,
    };
  });

  const canScanNow = churchDayOk && !alreadyScannedToday && !justAwarded;

  return (
    <main className="relative z-10 mx-auto max-w-3xl px-3 sm:px-4 pt-4 pb-24 space-y-4">
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => {
            stopCamera();
            onBack();
          }}
          className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-semibold text-slate-300 hover:text-white"
        >
          <ArrowLeft className="w-4 h-4" /> Volver a la Cabina
        </button>
        <span className="text-xs font-bold text-amber-300 inline-flex items-center gap-1 tabular-nums">
          <QrCode className="w-4 h-4" /> Miércoles y Domingos
        </span>
      </div>

      <section className="holo-panel-gold holo-brackets-gold rounded-3xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
              Asistencia Iglesia (QR)
            </h1>
            <p className="text-xs sm:text-sm text-amber-100/85 mt-0.5">
              Escanea el QR de la iglesia los miércoles y domingos para recibir +3 estrellas extra.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2 text-center shrink-0">
            <div className="holo-well rounded-2xl px-3.5 py-2 border border-amber-300/30">
              <div className="font-display text-xl font-extrabold text-amber-300 tabular-nums">
                {history.length + (justAwarded && !history.includes(today) ? 1 : 0)}
              </div>
              <div className="text-[10px] text-slate-300">Asistencias</div>
            </div>
            <div className="holo-well rounded-2xl px-3.5 py-2 border border-emerald-300/30">
              <div className="font-display text-xl font-extrabold text-emerald-300 inline-flex items-center gap-1 tabular-nums">
                <Flame className="w-4 h-4" /> {weeklyStreak}
              </div>
              <div className="text-[10px] text-slate-300">Semanas</div>
            </div>
          </div>
        </div>

        <CompanionGuide
          mood={justAwarded ? 'celebrate' : 'welcome'}
          message={
            justAwarded
              ? `¡Qué alegría verte hoy en la iglesia, ${profile.name}! Tus +3 estrellas ya están en tu cuenta.`
              : alreadyScannedToday
                ? '¡Ya registraste tu asistencia de hoy! Te esperamos en el próximo servicio'
                : !churchDayOk
                  ? 'El escaneo de asistencia solo está disponible los miércoles y domingos en la iglesia'
                  : '¡Hoy es día de reunión! Toca el botón para escanear el código QR de la iglesia.'
          }
          size={52}
          compact
        />

        {feedback && (
          <div
            className={`rounded-2xl border p-3.5 text-sm font-semibold flex items-center gap-2 ${
              feedback.tone === 'ok'
                ? 'border-emerald-300/60 bg-emerald-500/20 text-emerald-100'
                : 'border-amber-300/60 bg-amber-500/18 text-amber-100'
            }`}
          >
            {feedback.tone === 'ok' ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-300 shrink-0" />
            ) : (
              <XCircle className="w-5 h-5 text-amber-300 shrink-0" />
            )}
            <span>{feedback.text}</span>
          </div>
        )}

        {!churchDayOk && (
          <div className="rounded-2xl border border-amber-300/45 bg-amber-500/12 p-4 text-center space-y-1.5">
            <div className="font-display text-base font-bold text-amber-200">
              Hoy es {WEEKDAYS_ES[new Date().getDay()]}
            </div>
            <p className="text-sm text-white font-semibold">
              El escaneo de asistencia solo está disponible los miércoles y domingos en la iglesia
            </p>
          </div>
        )}

        {churchDayOk && (alreadyScannedToday || justAwarded) && (
          <div className="rounded-2xl border border-emerald-300/45 bg-emerald-500/15 p-4 text-center space-y-1.5">
            <CheckCircle2 className="w-8 h-8 text-emerald-300 mx-auto" />
            <p className="text-sm text-white font-semibold">
              ¡Ya registraste tu asistencia de hoy! Te esperamos en el próximo servicio
            </p>
            <div className="inline-flex items-center gap-1 text-xs text-amber-200 font-bold">
              <Star className="w-3.5 h-3.5 fill-amber-300" /> +3 estrellas acreditadas
            </div>
          </div>
        )}

        {canScanNow && (
          <div className="space-y-3">
            {!scanning ? (
              <button
                type="button"
                onClick={startScanner}
                className="w-full min-h-[58px] rounded-2xl holo-btn-gold font-display font-extrabold text-base inline-flex items-center justify-center gap-2"
              >
                <Camera className="w-5 h-5" />
                Abrir cámara y escanear QR
              </button>
            ) : (
              <div className="space-y-2">
                <div className="relative rounded-2xl overflow-hidden border-2 border-amber-300 bg-black aspect-video">
                  <video
                    ref={videoRef}
                    playsInline
                    muted
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-8 border-2 border-dashed border-amber-300/80 rounded-2xl pointer-events-none" />
                </div>
                <button
                  type="button"
                  onClick={stopCamera}
                  className="w-full min-h-[44px] rounded-xl holo-card-btn text-xs font-semibold text-slate-200"
                >
                  Cerrar cámara
                </button>
              </div>
            )}

            {cameraError && (
              <p className="text-xs text-amber-200 bg-amber-500/10 border border-amber-300/30 rounded-xl px-3 py-2">
                {cameraError}
              </p>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                registerAttendance(manualCode);
              }}
              className="rounded-2xl holo-well border border-cyan-300/25 p-3.5 space-y-2.5"
            >
              <label className="text-xs font-bold text-cyan-200 flex items-center gap-1.5">
                <KeyRound className="w-4 h-4" />
                ¿Sin cámara? Ingresa el código del QR impreso:
              </label>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={manualCode}
                  onChange={(e) => setManualCode(e.target.value)}
                  placeholder="ALESPACIO-IGLESIA-FIEL"
                  className="flex-1 min-h-[46px] rounded-xl border border-cyan-300/35 bg-[#07102a] px-3.5 text-sm font-mono uppercase text-white focus:border-amber-300 focus:outline-none"
                />
                <button
                  type="submit"
                  className="min-h-[46px] px-5 rounded-xl holo-btn-cyan text-xs font-extrabold whitespace-nowrap"
                >
                  Validar código
                </button>
              </div>
            </form>
          </div>
        )}
      </section>

      {/* Visual Attendance Calendar */}
      <section className="holo-panel rounded-3xl p-5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-display text-lg font-bold text-white flex items-center gap-2">
            <CalendarDays className="w-5 h-5 text-cyan-300" />
            Calendario de Asistencia (últimos 28 días)
          </h2>
          <span className="text-[11px] text-slate-300">Mié / Dom destacados</span>
        </div>

        <div className="grid grid-cols-7 gap-1.5">
          {calendarDays.map((d) => (
            <div
              key={d.key}
              className={`rounded-xl border p-1.5 text-center transition ${
                d.attended
                  ? 'border-emerald-300 bg-emerald-500/25 text-white'
                  : d.isToday
                    ? 'border-amber-300 bg-amber-400/18 text-amber-100'
                    : d.isService
                      ? 'border-cyan-300/35 bg-cyan-500/10 text-cyan-100'
                      : 'border-slate-800 bg-[#071026]/70 text-slate-500'
              }`}
            >
              <div className="text-[9px] font-bold uppercase">{d.weekday}</div>
              <div className="font-mono text-xs font-bold tabular-nums">{d.label}</div>
              <div className="h-3.5 flex items-center justify-center">
                {d.attended ? (
                  <Star className="w-3 h-3 fill-amber-300 text-amber-300" />
                ) : d.isService ? (
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-300/70" />
                ) : null}
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};
