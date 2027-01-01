import { AppScreen, GalaxyType } from '../types';

export type WorldChapterId = 'genesis' | 'patriarcas' | 'exodo' | 'sabiduria';

export type WorldActivityKind = 'bible' | 'science' | 'music' | 'galaxy';

export interface WorldActivityDef {
  id: string;
  pillar: 'Palabra Viva' | 'Mente Curiosa' | 'Música';
  title: string;
  subtitle: string;
  kind: WorldActivityKind;
  screen?: AppScreen;
  galaxy?: GalaxyType;
  level?: number;
  planetId?: string;
  bibleStoryId?: string;
}

export interface WorldChapterDef {
  id: WorldChapterId;
  order: number;
  name: string;
  shortName: string;
  verse: string;
  summary: string;
  fuelCost: number; // Stars needed as "Combustible Estelar" to unlock
  accent: string;
  glow: string;
  surfaceGradient: string;
  ringColor?: string;
  coords: { x: number; y: number }; // Coordinates on 680x260 SVG map
  activities: WorldActivityDef[];
}

export const WORLD_CHAPTERS: WorldChapterDef[] = [
  {
    id: 'genesis',
    order: 1,
    name: 'Planeta Génesis',
    shortName: 'Génesis',
    verse: 'Génesis 1:1',
    summary: 'El origen de la luz, la vida, la familia y los primeros ritmos del cosmos.',
    fuelCost: 0,
    accent: '#34d399',
    glow: 'rgba(52, 211, 153, 0.45)',
    surfaceGradient: 'radial-gradient(circle at 32% 28%, #a7f3d0 0%, #10b981 48%, #064e3b 100%)',
    coords: { x: 96, y: 158 },
    activities: [
      {
        id: 'gen_bib_1',
        pillar: 'Palabra Viva',
        title: 'La Creación — Génesis 1',
        subtitle: 'Los 6 días en que Dios creó todo con orden y propósito',
        kind: 'bible',
        screen: 'bible',
        bibleStoryId: 'creation',
      },
      {
        id: 'gen_bib_2',
        pillar: 'Palabra Viva',
        title: 'Adán y Eva — Génesis 1:26–2:25',
        subtitle: 'Hechos a imagen de Dios para cuidar y trabajar en equipo',
        kind: 'bible',
        screen: 'bible',
        bibleStoryId: 'adam_eve',
      },
      {
        id: 'gen_bib_3',
        pillar: 'Palabra Viva',
        title: 'El Arca de Noé — Génesis 6–9',
        subtitle: 'Obediencia, pares de animales y el pacto del arcoíris',
        kind: 'bible',
        screen: 'bible',
        bibleStoryId: 'noah',
      },
      {
        id: 'gen_cur_1',
        pillar: 'Mente Curiosa',
        title: 'Imán de Sumas',
        subtitle: 'Conteo inicial y sumas visuales con estrellas',
        kind: 'galaxy',
        galaxy: 'math',
        level: 1,
        planetId: 'math_add',
      },
      {
        id: 'gen_mus_1',
        pillar: 'Música',
        title: '7 Campanitas Estelares',
        subtitle: 'Descubre Do, Re, Mi, Fa, Sol, La y Si tocando con calma',
        kind: 'music',
        screen: 'music_tiles',
      },
    ],
  },
  {
    id: 'patriarcas',
    order: 2,
    name: 'Planeta Patriarcas',
    shortName: 'Patriarcas',
    verse: 'Génesis 50:20',
    summary: 'Historias de perdón, paciencia, lógica en grupos y armonía musical.',
    fuelCost: 3,
    accent: '#fbbf24',
    glow: 'rgba(251, 191, 36, 0.45)',
    surfaceGradient: 'radial-gradient(circle at 30% 26%, #fef08a 0%, #f59e0b 50%, #78350f 100%)',
    ringColor: 'rgba(253, 224, 71, 0.55)',
    coords: { x: 266, y: 92 },
    activities: [
      {
        id: 'pat_bib_1',
        pillar: 'Palabra Viva',
        title: 'José y el Perdón — Génesis 37–50',
        subtitle: 'Fidelidad en la prueba y reconciliación familiar',
        kind: 'bible',
        screen: 'bible',
      },
      {
        id: 'pat_cur_1',
        pillar: 'Mente Curiosa',
        title: 'Cápsulas de Multiplicar',
        subtitle: 'Agrupa elementos y descubre patrones numéricos',
        kind: 'galaxy',
        galaxy: 'math',
        level: 3,
        planetId: 'math_mul',
      },
      {
        id: 'pat_cur_2',
        pillar: 'Mente Curiosa',
        title: 'Letras y Sílabas',
        subtitle: 'Construye palabras con atención y buena ortografía',
        kind: 'galaxy',
        galaxy: 'reading',
        level: 1,
        planetId: 'read_puzzle',
      },
      {
        id: 'pat_mus_1',
        pillar: 'Música',
        title: 'Acordes y Ritmo Celestial',
        subtitle: 'Identifica sonidos graves, agudos y el pulso musical',
        kind: 'galaxy',
        galaxy: 'music',
        level: 1,
        planetId: 'mus_notes',
      },
      {
        id: 'pat_eng_1',
        pillar: 'Mente Curiosa',
        title: 'Planeta English World',
        subtitle: 'Inglés desde cero: familia, saludos, hábitos, colores y animales',
        kind: 'science',
        screen: 'english_world',
      },
    ],
  },
  {
    id: 'exodo',
    order: 3,
    name: 'Planeta Éxodo',
    shortName: 'Éxodo',
    verse: 'Éxodo 14:14',
    summary: 'Valentía ante desafíos, reparto justo, historia bíblica y oído armónico.',
    fuelCost: 6,
    accent: '#38bdf8',
    glow: 'rgba(56, 189, 248, 0.45)',
    surfaceGradient: 'radial-gradient(circle at 30% 26%, #bae6fd 0%, #0ea5e9 52%, #0c4a6e 100%)',
    coords: { x: 438, y: 162 },
    activities: [
      {
        id: 'exo_bib_1',
        pillar: 'Palabra Viva',
        title: 'Moisés y David — Valentía en Dios',
        subtitle: 'El Mar Rojo, David y Goliat, y Daniel en el foso',
        kind: 'bible',
        screen: 'bible',
      },
      {
        id: 'exo_cur_1',
        pillar: 'Mente Curiosa',
        title: 'Reparto Justo y Fracciones',
        subtitle: 'Divide recursos con equidad y resuelve retos de lógica',
        kind: 'galaxy',
        galaxy: 'math',
        level: 4,
        planetId: 'math_div',
      },
      {
        id: 'exo_cur_2',
        pillar: 'Mente Curiosa',
        title: 'Cuentos y Línea del Tiempo',
        subtitle: 'Comprende pasado, presente, futuro y causas reales',
        kind: 'galaxy',
        galaxy: 'time',
        level: 1,
        planetId: 'time_tense',
      },
      {
        id: 'exo_mus_1',
        pillar: 'Música',
        title: 'Misiones de Tensión y Casa',
        subtitle: 'Entrena tu oído para distinguir melodías en reposo',
        kind: 'galaxy',
        galaxy: 'music',
        level: 2,
        planetId: 'mus_rhythm',
      },
    ],
  },
  {
    id: 'sabiduria',
    order: 4,
    name: 'Planeta Sabiduría',
    shortName: 'Sabiduría',
    verse: 'Proverbios 2:6',
    summary: 'Ciencia del universo, parábolas de Jesús, pensamiento crítico y creación sonora.',
    fuelCost: 10,
    accent: '#c084fc',
    glow: 'rgba(192, 132, 252, 0.45)',
    surfaceGradient: 'radial-gradient(circle at 30% 26%, #f5d0fe 0%, #a855f7 52%, #3b0764 100%)',
    ringColor: 'rgba(216, 180, 254, 0.6)',
    coords: { x: 590, y: 92 },
    activities: [
      {
        id: 'sab_bib_1',
        pillar: 'Palabra Viva',
        title: 'Parábolas y Sabiduría',
        subtitle: 'El Buen Samaritano, la tempestad y la oveja perdida',
        kind: 'bible',
        screen: 'bible',
      },
      {
        id: 'sab_cur_1',
        pillar: 'Mente Curiosa',
        title: 'Ciencia del Universo',
        subtitle: 'Explora estrellas, física real y orden de la naturaleza',
        kind: 'science',
        screen: 'science',
      },
      {
        id: 'sab_cur_2',
        pillar: 'Mente Curiosa',
        title: 'Escudos de Fracciones',
        subtitle: 'Reto avanzado de equivalencias y razonamiento',
        kind: 'galaxy',
        galaxy: 'math',
        level: 6,
        planetId: 'math_eq',
      },
      {
        id: 'sab_mus_1',
        pillar: 'Música',
        title: 'Sabores Musicales',
        subtitle: 'Compara escalas mayores, menores y expresión sonora',
        kind: 'galaxy',
        galaxy: 'music',
        level: 4,
        planetId: 'mus_mood',
      },
    ],
  },
];

export type GuideAccId = 'none' | 'acc_helmet' | 'acc_badge' | 'acc_crown' | 'acc_wings' | 'acc_halo';

export interface GuideAccDef {
  id: GuideAccId;
  label: string;
  desc: string;
  cost: number;
  accent: string;
}

export const GUIDE_ACC_CATALOG: GuideAccDef[] = [
  { id: 'none', label: 'Natural', desc: 'Estrellita clásica sin accesorio', cost: 0, accent: '#fde047' },
  { id: 'acc_helmet', label: 'Casco Estelar', desc: 'Visor transparente de exploración', cost: 2, accent: '#38bdf8' },
  { id: 'acc_badge', label: 'Insignia Capitán', desc: 'Medalla dorada de constancia diaria', cost: 3, accent: '#fbbf24' },
  { id: 'acc_wings', label: 'Alas Orbitales', desc: 'Estelas de luz a ambos lados', cost: 5, accent: '#34d399' },
  { id: 'acc_crown', label: 'Corona de Luz', desc: 'Símbolo de lectura y fidelidad', cost: 7, accent: '#facc15' },
  { id: 'acc_halo', label: 'Aro Solar', desc: 'Órbita luminosa sobre la guía', cost: 9, accent: '#c084fc' },
];

export type CabinThemeId = 'aurora' | 'emerald' | 'solar' | 'nebula';

export interface CabinThemeDef {
  id: CabinThemeId;
  label: string;
  desc: string;
  cost: number;
  swatch: string;
}

export const CABIN_THEME_CATALOG: CabinThemeDef[] = [
  {
    id: 'aurora',
    label: 'Azul Aurora',
    desc: 'Iluminación clásica cian de cabina',
    cost: 0,
    swatch: 'linear-gradient(135deg, #38bdf8 0%, #0f172a 100%)',
  },
  {
    id: 'emerald',
    label: 'Jardín Orbital',
    desc: 'Acentos verde esmeralda inspirados en la Creación',
    cost: 3,
    swatch: 'linear-gradient(135deg, #34d399 0%, #064e3b 100%)',
  },
  {
    id: 'solar',
    label: 'Ámbar Solar',
    desc: 'Luz cálida dorada para paneles de misión',
    cost: 5,
    swatch: 'linear-gradient(135deg, #fbbf24 0%, #78350f 100%)',
  },
  {
    id: 'nebula',
    label: 'Violeta Nebulosa',
    desc: 'Tonos profundos para observación estelar',
    cost: 7,
    swatch: 'linear-gradient(135deg, #c084fc 0%, #3b0764 100%)',
  },
];

export interface TeenArchiveTrack {
  id: string;
  category: 'Estudio Bíblico' | 'Contexto Histórico' | 'Apologética' | 'Lógica y Ciencia';
  title: string;
  reference: string;
  question: string;
  summary: string;
  actionLabel: string;
  actionKind: 'bible' | 'science' | 'math' | 'reading' | 'bitacora';
  bibleStoryId?: string;
}

export const TEEN_ARCHIVE_TRACKS: TeenArchiveTrack[] = [
  {
    id: 'teen_gen1',
    category: 'Apologética',
    title: 'Diseño intencional frente al azar',
    reference: 'Génesis 1:1–31 · Salmo 19:1',
    question: '¿Cómo dialogan el orden matemático del universo y la afirmación bíblica de un Creador racional?',
    summary:
      'Analiza el texto hebreo de Génesis 1, la estructura simétrica de los días de la Creación y por qué las leyes físicas constantes permiten hacer ciencia.',
    actionLabel: 'Abrir análisis de Génesis 1',
    actionKind: 'bible',
    bibleStoryId: 'creation',
  },
  {
    id: 'teen_gen2',
    category: 'Estudio Bíblico',
    title: 'Imagen de Dios, trabajo y comunidad',
    reference: 'Génesis 1:26–2:25 · Colosenses 3:23',
    question: '¿Qué implica portar la imagen de Dios en la ética, el estudio y la vocación cotidiana?',
    summary:
      'Estudio profundo sobre el valor intrínseco de toda persona, el trabajo como mayordomía responsable y el compañerismo frente al aislamiento digital.',
    actionLabel: 'Abrir estudio de Adán y Eva',
    actionKind: 'bible',
    bibleStoryId: 'adam_eve',
  },
  {
    id: 'teen_noah',
    category: 'Contexto Histórico',
    title: 'Justicia, misericordia y pacto',
    reference: 'Génesis 6–9 · Hebreos 11:7',
    question: '¿Cómo conviven la justicia frente al mal y la paciencia salvadora de Dios en el relato del arca?',
    summary:
      'Compara el relato bíblico de Noé con las tradiciones del Antiguo Cercano Oriente y reflexiona sobre la coherencia moral de obedecer cuando pocos lo hacen.',
    actionLabel: 'Abrir contexto del Arca de Noé',
    actionKind: 'bible',
    bibleStoryId: 'noah',
  },
  {
    id: 'teen_science',
    category: 'Lógica y Ciencia',
    title: 'Astronomía, física y evidencia observable',
    reference: 'Job 38:31–33 · Romanos 1:20',
    question: '¿Qué preguntas puede responder el método científico y cuáles pertenecen a la filosofía y la fe?',
    summary:
      'Explora el módulo de ciencia real para distinguir observación empírica, hipótesis verificables y conclusiones sobre propósito y sentido.',
    actionLabel: 'Explorar Ciencia Real',
    actionKind: 'science',
  },
  {
    id: 'teen_logic',
    category: 'Lógica y Ciencia',
    title: 'Razonamiento cuantitativo y lectura crítica',
    reference: 'Proverbios 2:1–11',
    question: '¿Cómo detectar falacias, evaluar argumentos y resolver problemas complejos paso a paso?',
    summary:
      'Practica cálculo, proporciones y análisis de textos sin distracciones infantiles, manteniendo un registro limpio de dominio real.',
    actionLabel: 'Entrenar Razonamiento',
    actionKind: 'math',
  },
  {
    id: 'teen_archive',
    category: 'Contexto Histórico',
    title: 'Archivo Estelar y notas de investigación',
    reference: 'Hechos 17:11',
    question: '¿Qué conceptos históricos, científicos y bíblicos has investigado y verificado?',
    summary:
      'Consulta tu colección de fichas documentadas para repasar definiciones clave, versículos y hallazgos científicos en un formato de lectura sobria.',
    actionLabel: 'Abrir Archivo Estelar',
    actionKind: 'bitacora',
  },
];
