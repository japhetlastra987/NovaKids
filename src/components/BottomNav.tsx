import React from 'react';
import { Award, BookOpen, Globe, Map, Rocket, Settings } from 'lucide-react';
import { AgeStage, AppScreen } from '../types';

interface BottomNavProps {
  current: AppScreen;
  ageStage?: AgeStage;
  onNavigate: (screen: AppScreen) => void;
}

const LITTLE_ITEMS: Array<{ id: AppScreen; label: string; icon: React.ComponentType<{ className?: string }> }> = [
  { id: 'hub', label: 'Inicio', icon: Globe },
  { id: 'constellations', label: 'Mundos', icon: Map },
  { id: 'parents', label: 'Padres', icon: Settings },
];

const KIDS_ITEMS: Array<{ id: AppScreen; label: string; icon: React.ComponentType<{ className?: string }> }> = [
  { id: 'hub', label: 'Estación', icon: Globe },
  { id: 'constellations', label: 'Mundos', icon: Map },
  { id: 'hangar', label: 'Hangar', icon: Rocket },
  { id: 'badges', label: 'Logros', icon: Award },
  { id: 'parents', label: 'Padres', icon: Settings },
];

const TEEN_ITEMS: Array<{ id: AppScreen; label: string; icon: React.ComponentType<{ className?: string }> }> = [
  { id: 'hub', label: 'Archivo', icon: BookOpen },
  { id: 'constellations', label: 'Rutas', icon: Map },
  { id: 'hangar', label: 'Equipo', icon: Rocket },
  { id: 'badges', label: 'Logros', icon: Award },
  { id: 'parents', label: 'Ajustes', icon: Settings },
];

export const BottomNav: React.FC<BottomNavProps> = ({
  current,
  ageStage = 'primaria_baja',
  onNavigate,
}) => {
  const isLittle = ageStage === 'bebes' || ageStage === 'inicial';
  const isTeen = ageStage === 'adolescentes';
  const items = isLittle ? LITTLE_ITEMS : isTeen ? TEEN_ITEMS : KIDS_ITEMS;

  return (
    <nav
      aria-label="Navegación principal"
      className={`fixed bottom-0 left-0 right-0 z-40 border-t backdrop-blur-xl pb-safe ${
        isTeen
          ? 'border-slate-700/70 bg-[#0b1220]/94'
          : 'border-sky-300/20 bg-[#060f26]/86'
      }`}
    >
      <div
        className={`mx-auto max-w-4xl grid h-16 px-2 ${
          items.length === 3 ? 'grid-cols-3' : 'grid-cols-5'
        }`}
      >
        {items.map((item) => {
          const Icon = item.icon;
          const active = current === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`relative min-h-[48px] flex flex-col items-center justify-center gap-1 transition-all whitespace-nowrap px-1 rounded-xl my-1 ${
                active
                  ? isTeen
                    ? 'text-sky-200 bg-slate-800/80 border border-sky-400/35'
                    : 'text-cyan-200 bg-cyan-400/12 border border-cyan-300/35'
                  : 'text-slate-400 hover:text-slate-100 border border-transparent'
              }`}
            >
              <Icon className={`w-5 h-5 ${active ? 'stroke-[2.3]' : 'stroke-[1.9]'}`} />
              <span className="text-[11px] font-semibold tracking-tight">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
