export type GarmentSlot = 'hat' | 'glasses' | 'shirt' | 'pants';

export interface GarmentDef {
  id: string;
  slot: GarmentSlot;
  label: string;
  cost: number; // 15..85 stars
  primary: string;
  accent: string;
  desc: string;
}

export interface PetSkinDef {
  id: string;
  label: string;
  cost: number; // 45..180 stars
  primary: string;
  accent: string;
  desc: string;
}

/** Strictly authoritative perseverance economy: 2 stars per daily pet care action */
export const PET_CARE_COST = 2;

export const EXTENDED_COLORS: Array<{ id: string; label: string }> = [
  { id: '#22d3ee', label: 'Cian' },
  { id: '#38bdf8', label: 'Cielo' },
  { id: '#3b82f6', label: 'Azul Real' },
  { id: '#6366f1', label: 'Índigo' },
  { id: '#a78bfa', label: 'Lavanda' },
  { id: '#8b5cf6', label: 'Violeta' },
  { id: '#d946ef', label: 'Orquídea' },
  { id: '#f472b6', label: 'Rosa' },
  { id: '#fb7185', label: 'Coral' },
  { id: '#ef4444', label: 'Rubí' },
  { id: '#fb923c', label: 'Naranja' },
  { id: '#f59e0b', label: 'Ámbar' },
  { id: '#facc15', label: 'Dorado' },
  { id: '#a3e635', label: 'Lima' },
  { id: '#34d399', label: 'Esmeralda' },
  { id: '#2dd4bf', label: 'Turquesa' },
  { id: '#f8fafc', label: 'Blanco Luz' },
  { id: '#64748b', label: 'Acero' },
];

export const SKIN_TONE_COLORS: Array<{ id: string; label: string }> = [
  { id: '#fde6d2', label: 'Marfil' },
  { id: '#f6d2b4', label: 'Durazno' },
  { id: '#e8b991', label: 'Trigo' },
  { id: '#d1986c', label: 'Canela' },
  { id: '#b07448', label: 'Miel' },
  { id: '#8a5230', label: 'Cacao' },
  { id: '#5c341d', label: 'Ébano' },
  { id: '#bae6fd', label: 'Estelar' },
];

export const HAIR_COLORS: Array<{ id: string; label: string }> = [
  { id: '#1e1b18', label: 'Azabache' },
  { id: '#4b2e1d', label: 'Castaño' },
  { id: '#854d0e', label: 'Avellana' },
  { id: '#eab308', label: 'Rubio' },
  { id: '#ea580c', label: 'Cobrizo' },
  { id: '#94a3b8', label: 'Plata' },
  { id: '#38bdf8', label: 'Azul' },
  { id: '#ec4899', label: 'Fucsia' },
  { id: '#a855f7', label: 'Morado' },
  { id: '#10b981', label: 'Menta' },
];

export const GARMENT_SLOT_META: Record<GarmentSlot, { label: string; shortLabel: string }> = {
  hat: { label: 'Sombreros y Cascos', shortLabel: 'Sombreros' },
  glasses: { label: 'Gafas y Visores', shortLabel: 'Gafas' },
  shirt: { label: 'Camisetas y Pecheras', shortLabel: 'Camisetas' },
  pants: { label: 'Pantalones y Base', shortLabel: 'Pantalones' },
};

export const GARMENT_CATALOG: GarmentDef[] = [
  // Hats & Helmets (15–85★)
  { id: 'hat_cap', slot: 'hat', label: 'Gorra Espacial', cost: 15, primary: '#38bdf8', accent: '#fde047', desc: 'Gorra ligera de cadete' },
  { id: 'hat_explorer', slot: 'hat', label: 'Casco Explorador', cost: 30, primary: '#34d399', accent: '#e0f2fe', desc: 'Con lámpara frontal' },
  { id: 'hat_aviator', slot: 'hat', label: 'Sombrero Aviador', cost: 45, primary: '#b45309', accent: '#fef08a', desc: 'Estilo piloto clásico' },
  { id: 'hat_crown', slot: 'hat', label: 'Corona de Estrellas', cost: 65, primary: '#facc15', accent: '#ffffff', desc: 'Brillo de constelación' },
  { id: 'hat_halo', slot: 'hat', label: 'Aureola de Luz', cost: 85, primary: '#fef08a', accent: '#38bdf8', desc: 'Luz pura protectora' },

  // Glasses & Visors (20–75★)
  { id: 'gl_science', slot: 'glasses', label: 'Gafas Científico', cost: 20, primary: '#94a3b8', accent: '#67e8f9', desc: 'Lentes redondos claros' },
  { id: 'gl_sun', slot: 'glasses', label: 'Lentes Estelares', cost: 35, primary: '#0f172a', accent: '#f472b6', desc: 'Protección solar cósmica' },
  { id: 'gl_monocle', slot: 'glasses', label: 'Monóculo Lunar', cost: 50, primary: '#facc15', accent: '#bae6fd', desc: 'Elegancia de observatorio' },
  { id: 'gl_holo', slot: 'glasses', label: 'Visor Holográfico', cost: 75, primary: '#22d3ee', accent: '#f472b6', desc: 'Pantalla de datos real' },

  // Shirts & Chestplates (25–85★)
  { id: 'sh_stars', slot: 'shirt', label: 'Camiseta Constelaciones', cost: 25, primary: '#1e3a8a', accent: '#fde047', desc: 'Mapa estelar en el pecho' },
  { id: 'sh_galaxy', slot: 'shirt', label: 'Sudadera Galáctica', cost: 45, primary: '#6d28d9', accent: '#f472b6', desc: 'Cálida con franja brillante' },
  { id: 'sh_captain', slot: 'shirt', label: 'Chaleco de Capitán', cost: 65, primary: '#0f766e', accent: '#facc15', desc: 'Insignia dorada al frente' },
  { id: 'sh_royal', slot: 'shirt', label: 'Túnica Real', cost: 85, primary: '#f8fafc', accent: '#f59e0b', desc: 'Blanca con borde de oro' },

  // Pants & Boots (18–68★)
  { id: 'pt_astro', slot: 'pants', label: 'Pantalón Astronauta', cost: 18, primary: '#334155', accent: '#38bdf8', desc: 'Rodilleras luminosas' },
  { id: 'pt_cargo', slot: 'pants', label: 'Cargo Explorador', cost: 38, primary: '#4d7c0f', accent: '#facc15', desc: 'Bolsillos para hallazgos' },
  { id: 'pt_boots', slot: 'pants', label: 'Botas Propulsoras', cost: 68, primary: '#0369a1', accent: '#fb923c', desc: 'Brillo de impulso suave' },
];

export const PET_SKINS_CATALOG: PetSkinDef[] = [
  { id: 'pet_helmet', label: 'Casco Espacial Mini', cost: 45, primary: '#38bdf8', accent: '#e0f2fe', desc: 'Burbuja protectora cristalina' },
  { id: 'pet_scarf', label: 'Bufanda Estelar', cost: 65, primary: '#f472b6', accent: '#fef08a', desc: 'Abrigada y llena de brillo' },
  { id: 'pet_collar', label: 'Collar de Estrellas', cost: 85, primary: '#facc15', accent: '#38bdf8', desc: 'Colgante con estrella guía' },
  { id: 'pet_explorer', label: 'Traje Explorador', cost: 115, primary: '#10b981', accent: '#fef9c3', desc: 'Pañuelo y mochila de misión' },
  { id: 'pet_cape', label: 'Capa de Héroe', cost: 145, primary: '#ef4444', accent: '#facc15', desc: 'Onda heroica al saltar' },
  { id: 'pet_crown', label: 'Corona de Luz', cost: 180, primary: '#fde047', accent: '#ffffff', desc: 'Resplandor dorado real' },
];

export function getGarmentById(id?: string): GarmentDef | undefined {
  if (!id || id === 'none') return undefined;
  return GARMENT_CATALOG.find((g) => g.id === id);
}

export function getPetSkinById(id?: string): PetSkinDef | undefined {
  if (!id || id === 'none') return undefined;
  return PET_SKINS_CATALOG.find((s) => s.id === id);
}
