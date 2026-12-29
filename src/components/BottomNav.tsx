import React from 'react';
import { Award, Map, Palette, Settings, Sparkles } from 'lucide-react';
import { AppScreen } from '../types';

interface BottomNavProps {
  current: AppScreen;
  onNavigate: (screen: AppScreen) => void;
}

const ITEMS: Array<{ id: AppScreen; label: string; icon: React.ComponentType<{ className?: string }> }> = [
  { id: 'hub', label: 'Misiones', icon: Map },
  { id: 'constellations', label: 'Mapa', icon: Sparkles },
  { id: 'hangar', label: 'Hangar', icon: Palette },
  { id: 'badges', label: 'Logros', icon: Award },
  { id: 'parents', label: 'Padres', icon: Settings },
];

export const BottomNav: React.FC<BottomNavProps> = ({ current, onNavigate }) => {
  return (
    <nav
      aria-label="Navegación principal"
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-800/90 bg-[#081128]/95 backdrop-blur-md pb-safe"
    >
      <div className="mx-auto max-w-5xl grid grid-cols-5 h-16">
        {ITEMS.map((item) => {
          const Icon = item.icon;
          const active = current === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`min-h-[48px] flex flex-col items-center justify-center gap-1 transition-colors whitespace-nowrap px-1 ${
                active ? 'text-cyan-300' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Icon className={`w-5 h-5 ${active ? 'stroke-[2.4]' : 'stroke-[1.9]'}`} />
              <span className="text-[11px] font-medium tracking-tight">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
