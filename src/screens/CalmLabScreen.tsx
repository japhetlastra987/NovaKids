import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Heart, Music, Sparkles, Wind } from 'lucide-react';
import { Profile } from '../types';
import { BreathingStar } from '../components/BreathingStar';
import { AvatarSVG } from '../components/VectorArt';
import { CompanionGuide } from '../components/CompanionGuide';
import { sfxOk, sfxTap } from '../lib/audio';
import { speakText } from '../lib/speech';
import { appendDiscovery, appendTodayActivity } from '../lib/storage';

interface CalmLabScreenProps {
  profile: Profile;
  onUpdateProfile: (updater: (p: Profile) => Profile) => void;
  onBack: () => void;
}

const CALM_TOOLS = [
  {
    id: 'hug',
    label: 'Abrazo de mariposa',
    desc: 'Cruza los brazos sobre el pecho y date 5 toquecitos suaves alternados.',
    voice: 'Cruza tus brazos sobre tu pecho y date cinco toquecitos muy suaves, como alas de mariposa.',
    color: '#fb7185',
    icon: Heart,
  },
  {
    id: 'stretch',
    label: 'Estirar hasta las estrellas',
    desc: 'Alza los brazos alto como si tocaras una estrella y luego relaja los hombros.',
    voice: 'Estira tus brazos bien alto como queriendo tocar una estrella, y ahora déjalos caer suave.',
    color: '#facc15',
    icon: Sparkles,
  },
  {
    id: 'water',
    label: 'Trago de agua calma',
    desc: 'Imagina que el agua fresca baja despacito y enfría los pensamientos apurados.',
    voice: 'Toma un traguito de agua o imagina una brisa fresca que refresca tu mente.',
    color: '#38bdf8',
    icon: Wind,
  },
  {
    id: 'hum',
    label: 'Zumbido espacial',
    desc: 'Cierra la boca y haz "mmmm" suave 3 segundos para sentir cosquillas de paz.',
    voice: 'Cierra los labios suavemente y haz un zumbido tranquilo, mmmm, sintiendo la calma.',
    color: '#a78bfa',
    icon: Music,
  },
];

export const CalmLabScreen: React.FC<CalmLabScreenProps> = ({
  profile,
  onUpdateProfile,
  onBack,
}) => {
  const [usedTools, setUsedTools] = useState<string[]>([]);
  const [breathed, setBreathed] = useState(false);

  const handleUseTool = (tool: (typeof CALM_TOOLS)[number]) => {
    sfxOk();
    speakText(tool.voice);
    if (!usedTools.includes(tool.id)) {
      setUsedTools((prev) => [...prev, tool.id]);
    }
  };

  const handleBreathComplete = () => {
    setBreathed(true);
    onUpdateProfile((p) => {
      const act = appendTodayActivity(p, 'Planeta Calma (Respiración estrella)');
      return {
        ...p,
        ...act,
        calmSessions: (p.calmSessions || 0) + 1,
        stars: p.stars + 4,
        planetProgress: {
          ...p.planetProgress,
          int_calm: Math.min(100, (p.planetProgress.int_calm || 0) + 50),
        },
        discoveryNodes: appendDiscovery(p, 'Practicó respiración en Planeta Calma', 'calm'),
      };
    });
  };

  return (
    <main className="relative z-10 mx-auto max-w-4xl px-4 pt-4 pb-24 space-y-5">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => {
            sfxTap();
            onBack();
          }}
          className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-medium text-slate-300 hover:text-white"
        >
          <ArrowLeft className="w-4 h-4" />
          Mi Mundo Interior
        </button>
        <span className="text-xs font-semibold text-cyan-300">Planeta Calma</span>
      </div>

      <header>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
          Respiración y Caja de Calma
        </h1>
        <p className="text-sm text-slate-400 mt-0.5">
          Cuando la mente se acelera, puedes inflar y desinflar esta estrella para volver a tu centro.
        </p>
      </header>

      <CompanionGuide
        mood={breathed ? 'celebrate' : 'welcome'}
        message={
          breathed
            ? `¡Lo lograste, ${profile.name}! Tu calma es un superpoder. Sumaste +4 estrellas.`
            : `Sigue el ritmo de la estrella junto a tu avatar, ${profile.name}. No hay ninguna prisa.`
        }
        size={56}
        compact
      />

      <section className="rounded-3xl border border-slate-800 bg-[#0d1735]/90 p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
        <div className="md:col-span-4 flex flex-col items-center">
          <div className={breathed ? 'anim-float' : ''}>
            <AvatarSVG avatar={profile.avatar} size={118} mood={breathed ? 'happy' : 'normal'} />
          </div>
          <span className="text-xs text-slate-400 mt-2">
            {usedTools.length > 0 ? '¡Tu avatar se siente acompañado!' : 'Tu compañero respira contigo'}
          </span>
        </div>

        <div className="md:col-span-8 rounded-2xl bg-[#081128] border border-slate-800/80 p-3">
          <BreathingStar cycles={3} childName={profile.name} onComplete={handleBreathComplete} />
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-lg font-bold text-white px-1">
          Caja de herramientas para calmar a tu avatar
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {CALM_TOOLS.map((tool) => {
            const Icon = tool.icon;
            const done = usedTools.includes(tool.id);
            return (
              <button
                key={tool.id}
                type="button"
                onClick={() => handleUseTool(tool)}
                className={`min-h-[84px] rounded-2xl border p-4 text-left flex items-start gap-3 transition active:scale-[0.98] ${
                  done
                    ? 'border-emerald-400/45 bg-emerald-500/10'
                    : 'border-slate-800 bg-[#0d1735]/85 hover:border-slate-600'
                }`}
              >
                <div
                  className="w-10 h-10 rounded-xl shrink-0 flex items-center justify-center"
                  style={{ backgroundColor: `${tool.color}22`, color: tool.color }}
                >
                  {done ? <CheckCircle2 className="w-5 h-5 text-emerald-300" /> : <Icon className="w-5 h-5" />}
                </div>
                <div className="min-w-0">
                  <div className="font-display text-sm sm:text-base font-bold text-white">
                    {tool.label}
                  </div>
                  <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">{tool.desc}</p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </main>
  );
};
