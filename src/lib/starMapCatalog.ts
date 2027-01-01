import { Profile } from '../types';
import { WorldChapterId } from './worldMapCatalog';

export type StarMapGalaxyId =
  | 'palabra_viva'
  | 'lenguaje_idiomas'
  | 'matematicas_logica'
  | 'ciencias_naturales'
  | 'mundo_civismo'
  | 'corazon_etica'
  | 'arte_musica_tec';

export type PlanetVisualTheme =
  | 'genesis'
  | 'patriarchs'
  | 'exodus'
  | 'wisdom'
  | 'bells'
  | 'rhythm'
  | 'english'
  | 'numbers'
  | 'reading'
  | 'cosmos'
  | 'emotions'
  | 'team'
  | 'values'
  | 'math_add'
  | 'math_sub'
  | 'math_mul'
  | 'math_div'
  | 'math_frac'
  | 'math_logic';

export interface StarTerritoryDef {
  id: string;
  title: string;
  subtitle: string;
  /** Relative polar-like position around giant planet in % of desktop stage (0–100) */
  pos: { x: number; y: number };
}

export interface StarPlanetDef {
  id: string;
  name: string;
  shortName: string;
  subtitle: string;
  verseOrTag: string;
  theme: PlanetVisualTheme;
  accent: string;
  secondary: string;
  ringColor?: string;
  worldChapterId?: WorldChapterId;
  fuelCost: number;
  orbit: { x: number; y: number; size: number };
  territories: StarTerritoryDef[];
}

export interface StarGalaxyDef {
  id: StarMapGalaxyId;
  numberLabel: string;
  name: string;
  sunName: string;
  subtitle: string;
  accent: string;
  secondary: string;
  nebulaGradient: string;
  sunCore: string;
  pos: { x: number; y: number };
  planets: StarPlanetDef[];
}

export const STAR_GALAXIES: StarGalaxyDef[] = [
  /* ==================== GALAXIA 01 • PALABRA VIVA ==================== */
  {
    id: 'palabra_viva',
    numberLabel: '01 • PALABRA VIVA',
    name: 'Palabra Viva',
    sunName: 'Sol de la Fe',
    subtitle: 'La Creación, héroes bíblicos, vida de Jesús y melodías de fe.',
    accent: '#fbbf24',
    secondary: '#f59e0b',
    nebulaGradient:
      'radial-gradient(circle at 50% 48%, rgba(251, 191, 36, 0.34) 0%, rgba(217, 119, 6, 0.14) 42%, transparent 72%)',
    sunCore: '#fef08a',
    pos: { x: 180, y: 195 },
    planets: [
      {
        id: 'g01_genesis',
        name: 'Planeta Génesis',
        shortName: 'Génesis',
        subtitle: 'La Creación, Adán y Eva y el Arca de Noé.',
        verseOrTag: 'Génesis 1–9',
        theme: 'genesis',
        accent: '#fbbf24',
        secondary: '#b45309',
        worldChapterId: 'genesis',
        fuelCost: 0,
        orbit: { x: -245, y: -90, size: 88 },
        territories: [
          {
            id: 'g01_gen_origins',
            title: 'Territorio de los Orígenes',
            subtitle: 'La Creación, Adán y Eva y Caín y Abel',
            pos: { x: 22, y: 34 },
          },
          {
            id: 'g01_gen_flood',
            title: 'Territorio del Gran Diluvio',
            subtitle: 'El Arca de Noé · La Torre de Babel',
            pos: { x: 78, y: 34 },
          },
        ],
      },
      {
        id: 'g01_heroes',
        name: 'Planeta Héroes de la Fe',
        shortName: 'Héroes de la Fe',
        subtitle: 'Valentía y promesas fieles de Dios.',
        verseOrTag: 'Hebreos 11',
        theme: 'patriarchs',
        accent: '#f59e0b',
        secondary: '#92400e',
        ringColor: 'rgba(254, 240, 138, 0.65)',
        worldChapterId: 'patriarcas',
        fuelCost: 2,
        orbit: { x: 245, y: -88, size: 84 },
        territories: [
          {
            id: 'g01_her_brave',
            title: 'Territorio de los Valientes',
            subtitle: 'David · Daniel · Jonás',
            pos: { x: 22, y: 34 },
          },
          {
            id: 'g01_her_promise',
            title: 'Territorio de la Promesa',
            subtitle: 'Patriarcas · Moisés · Balaam',
            pos: { x: 78, y: 34 },
          },
        ],
      },
      {
        id: 'g01_jesus',
        name: 'Planeta Vida de Jesús',
        shortName: 'Vida de Jesús',
        subtitle: 'Amor al prójimo, parábolas y milagros.',
        verseOrTag: 'Evangelios',
        theme: 'exodus',
        accent: '#fde047',
        secondary: '#d97706',
        worldChapterId: 'exodo',
        fuelCost: 4,
        orbit: { x: -195, y: 112, size: 86 },
        territories: [
          {
            id: 'g01_jes_love',
            title: 'Territorio del Amor al Prójimo',
            subtitle: 'El Buen Samaritano · El Hijo Pródigo',
            pos: { x: 22, y: 34 },
          },
          {
            id: 'g01_jes_miracles',
            title: 'Territorio de los Milagros',
            subtitle: 'Calma en la tormenta · La oveja perdida',
            pos: { x: 78, y: 34 },
          },
        ],
      },
      {
        id: 'g01_verses',
        name: 'Planeta Versículos Cantados',
        shortName: 'Versículos Cantados',
        subtitle: 'Memoriza verdades bíblicas con música.',
        verseOrTag: 'Salmos',
        theme: 'wisdom',
        accent: '#fcd34d',
        secondary: '#b45309',
        ringColor: 'rgba(253, 224, 71, 0.55)',
        fuelCost: 0,
        orbit: { x: 205, y: 112, size: 82 },
        territories: [
          {
            id: 'g01_songs_melodies',
            title: 'Territorio de Melodías Bíblicas',
            subtitle: 'Alabanza y memoria sonora',
            pos: { x: 50, y: 80 },
          },
        ],
      },
    ],
  },

  /* ==================== GALAXIA 02 • LENGUAJE E IDIOMAS ==================== */
  {
    id: 'lenguaje_idiomas',
    numberLabel: '02 • LENGUAJE E IDIOMAS',
    name: 'Lenguaje e Idiomas',
    sunName: 'Sol de la Palabra',
    subtitle: 'Lectura fluida, escritura, gramática, diálogo e English World.',
    accent: '#38bdf8',
    secondary: '#06b6d4',
    nebulaGradient:
      'radial-gradient(circle at 48% 50%, rgba(56, 189, 248, 0.30) 0%, rgba(6, 182, 212, 0.16) 44%, transparent 72%)',
    sunCore: '#bae6fd',
    pos: { x: 470, y: 162 },
    planets: [
      {
        id: 'g02_reading',
        name: 'Planeta Lectura y Voz',
        shortName: 'Lectura y Voz',
        subtitle: 'Sílabas, fluidez y comprensión inferencial.',
        verseOrTag: 'Lectura',
        theme: 'reading',
        accent: '#38bdf8',
        secondary: '#0284c7',
        fuelCost: 0,
        orbit: { x: -275, y: -92, size: 84 },
        territories: [
          {
            id: 'g02_read_decode',
            title: 'Decodificación y Fluidez',
            subtitle: '6–7 años: sílabas y lectura guiada',
            pos: { x: 22, y: 34 },
          },
          {
            id: 'g02_read_infer',
            title: 'Comprensión e Inferencia',
            subtitle: '8–10+ años: ideas principales y pistas',
            pos: { x: 78, y: 34 },
          },
        ],
      },
      {
        id: 'g02_writing',
        name: 'Planeta Escritura Creativa',
        shortName: 'Escritura Creativa',
        subtitle: 'Ortografía, acentuación y narración clara.',
        verseOrTag: 'Escritura',
        theme: 'values',
        accent: '#22d3ee',
        secondary: '#0e7490',
        fuelCost: 0,
        orbit: { x: 0, y: -135, size: 80 },
        territories: [
          {
            id: 'g02_write_ortho',
            title: 'Ortografía y Acentuación',
            subtitle: 'Signos de puntuación y reglas básicas',
            pos: { x: 22, y: 34 },
          },
          {
            id: 'g02_write_story',
            title: 'Narración y Resúmenes',
            subtitle: 'Párrafos, descripciones e inicio-final',
            pos: { x: 78, y: 34 },
          },
        ],
      },
      {
        id: 'g02_grammar',
        name: 'Planeta Gramática en Acción',
        shortName: 'Gramática',
        subtitle: 'Clases de palabras y tiempos verbales.',
        verseOrTag: 'Gramática',
        theme: 'numbers',
        accent: '#67e8f9',
        secondary: '#0369a1',
        fuelCost: 2,
        orbit: { x: 270, y: -88, size: 82 },
        territories: [
          {
            id: 'g02_gram_classes',
            title: 'Clases de Palabras',
            subtitle: 'Sustantivos, verbos, adjetivos y sinónimos',
            pos: { x: 22, y: 34 },
          },
          {
            id: 'g02_gram_tenses',
            title: 'Tiempos Verbales e Instrucciones',
            subtitle: 'Pasado, presente, futuro y pasos en orden',
            pos: { x: 78, y: 34 },
          },
        ],
      },
      {
        id: 'g02_expression',
        name: 'Planeta Expresión y Escucha',
        shortName: 'Expresión',
        subtitle: 'Diálogo, respeto de turnos y claridad al exponer.',
        verseOrTag: 'Oratoria',
        theme: 'emotions',
        accent: '#0ea5e9',
        secondary: '#1d4ed8',
        fuelCost: 2,
        orbit: { x: -205, y: 112, size: 80 },
        territories: [
          {
            id: 'g02_expr_dialog',
            title: 'Diálogo y Respeto de Turnos',
            subtitle: 'Resumir lo escuchado y hablar con claridad',
            pos: { x: 50, y: 80 },
          },
        ],
      },
      {
        id: 'g02_english',
        name: 'Planeta English World',
        shortName: 'English World',
        subtitle: 'Inglés desde cero con voz dual ES/EN.',
        verseOrTag: 'Bilingüe ES/EN',
        theme: 'english',
        accent: '#38bdf8',
        secondary: '#10b981',
        ringColor: 'rgba(125, 211, 252, 0.72)',
        fuelCost: 0,
        orbit: { x: 215, y: 112, size: 92 },
        territories: [
          {
            id: 'g02_en_family',
            title: 'My Family',
            subtitle: 'Mom, Dad, Baby, Brother, Sister',
            pos: { x: 18, y: 28 },
          },
          {
            id: 'g02_en_magic',
            title: 'Magic Words',
            subtitle: "Hello, Please, Thank you, I'm sorry",
            pos: { x: 82, y: 28 },
          },
          {
            id: 'g02_en_body',
            title: 'My Body & Habits',
            subtitle: 'Hands, Teeth, Wash hands, Sleep',
            pos: { x: 22, y: 78 },
          },
          {
            id: 'g02_en_colors',
            title: 'Colors & Animals',
            subtitle: 'Red, Blue, Dog, Cat, Lion, Bird',
            pos: { x: 78, y: 78 },
          },
        ],
      },
    ],
  },

  /* ==================== GALAXIA 03 • MATEMÁTICAS Y LÓGICA ==================== */
  {
    id: 'matematicas_logica',
    numberLabel: '03 • MATEMÁTICAS Y LÓGICA',
    name: 'Matemáticas y Lógica',
    sunName: 'Sol del Cálculo',
    subtitle: 'Números, operaciones, fracciones, geometría y estrategia.',
    accent: '#34d399',
    secondary: '#059669',
    nebulaGradient:
      'radial-gradient(circle at 52% 50%, rgba(52, 211, 153, 0.30) 0%, rgba(5, 150, 105, 0.16) 44%, transparent 72%)',
    sunCore: '#a7f3d0',
    pos: { x: 760, y: 205 },
    planets: [
      {
        id: 'g03_numbers',
        name: 'Planeta Suma y Valor Posicional',
        shortName: 'Suma',
        subtitle: 'Bloques de cristal, unidades, decenas y sumas.',
        verseOrTag: '+ Numeración',
        theme: 'math_add',
        accent: '#22d3ee',
        secondary: '#0891b2',
        fuelCost: 0,
        orbit: { x: -290, y: -92, size: 88 },
        territories: [
          {
            id: 'g03_num_place',
            title: 'Unidades a Miles',
            subtitle: 'Valor posicional y comparación',
            pos: { x: 50, y: 80 },
          },
        ],
      },
      {
        id: 'g03_ops',
        name: 'Planeta Resta y Operaciones',
        shortName: 'Resta',
        subtitle: 'Restas visuales, llevadas y verificación.',
        verseOrTag: '− Operaciones',
        theme: 'math_sub',
        accent: '#38bdf8',
        secondary: '#0369a1',
        fuelCost: 0,
        orbit: { x: -102, y: -158, size: 86 },
        territories: [
          {
            id: 'g03_op_addsub',
            title: 'Sumas y Restas',
            subtitle: 'Cálculo con llevadas y verificación',
            pos: { x: 22, y: 34 },
          },
          {
            id: 'g03_op_muldiv',
            title: 'Multiplicación y División',
            subtitle: 'Tablas, división exacta y con residuo',
            pos: { x: 78, y: 34 },
          },
        ],
      },
      {
        id: 'g03_mult',
        name: 'Planeta Multiplicación',
        shortName: 'Multiplicación',
        subtitle: 'Grupos gemelos, tablas y patrones rápidos.',
        verseOrTag: '× Grupos',
        theme: 'math_mul',
        accent: '#c084fc',
        secondary: '#7c3aed',
        fuelCost: 0,
        orbit: { x: 112, y: -152, size: 96 },
        territories: [
          {
            id: 'g03_mult_groups',
            title: 'Grupos y Tablas',
            subtitle: 'Lunas gemelas y series iguales',
            pos: { x: 50, y: 80 },
          },
        ],
      },
      {
        id: 'g03_measure',
        name: 'Planeta División y Medición',
        shortName: 'División',
        subtitle: 'Partes iguales, tiempo, dinero, peso y formas.',
        verseOrTag: '÷ Medidas',
        theme: 'math_div',
        accent: '#34d399',
        secondary: '#047857',
        fuelCost: 3,
        orbit: { x: 292, y: -74, size: 88 },
        territories: [
          {
            id: 'g03_meas_timemoney',
            title: 'Tiempo y Dinero',
            subtitle: 'Reloj, calendario, uso de dinero y cambio',
            pos: { x: 22, y: 34 },
          },
          {
            id: 'g03_meas_shapes',
            title: 'Medidas y Formas',
            subtitle: 'Longitud, peso, perímetro y área básica',
            pos: { x: 78, y: 34 },
          },
        ],
      },
      {
        id: 'g03_fractions',
        name: 'Planeta Fracciones y Decimales',
        shortName: 'Fracciones',
        subtitle: 'Partes de un todo e introducción práctica a decimales.',
        verseOrTag: '1/2 · 0.5',
        theme: 'math_frac',
        accent: '#facc15',
        secondary: '#d97706',
        fuelCost: 2,
        orbit: { x: -185, y: 120, size: 86 },
        territories: [
          {
            id: 'g03_frac_parts',
            title: 'Partes de un Todo',
            subtitle: 'Fracciones equivalentes y sumas sencillas',
            pos: { x: 22, y: 34 },
          },
          {
            id: 'g03_frac_decimals',
            title: 'Decimales',
            subtitle: 'Introducción práctica 9–10+ años',
            pos: { x: 78, y: 34 },
          },
        ],
      },
      {
        id: 'g03_logic',
        name: 'Planeta Lógica y Estrategia',
        shortName: 'Lógica',
        subtitle: 'Escudos hexagonales, datos y comprobación.',
        verseOrTag: 'Estrategia',
        theme: 'math_logic',
        accent: '#f472b6',
        secondary: '#db2777',
        fuelCost: 0,
        orbit: { x: 185, y: 120, size: 86 },
        territories: [
          {
            id: 'g03_prob_logic',
            title: 'Estrategia Lógica',
            subtitle: 'Planear antes de calcular y verificar',
            pos: { x: 50, y: 80 },
          },
        ],
      },
    ],
  },

  /* ==================== GALAXIA 04 • CIENCIAS NATURALES ==================== */
  {
    id: 'ciencias_naturales',
    numberLabel: '04 • CIENCIAS NATURALES',
    name: 'Ciencias Naturales',
    sunName: 'Sol de la Naturaleza',
    subtitle: 'Cuerpo humano, ecosistemas, materia, universo y experimentos.',
    accent: '#84cc16',
    secondary: '#14b8a6',
    nebulaGradient:
      'radial-gradient(circle at 50% 50%, rgba(132, 204, 22, 0.28) 0%, rgba(20, 184, 166, 0.16) 44%, transparent 72%)',
    sunCore: '#d9f99d',
    pos: { x: 1050, y: 162 },
    planets: [
      {
        id: 'g04_body',
        name: 'Planeta Cuerpo Humano y Salud',
        shortName: 'Cuerpo y Salud',
        subtitle: 'Sistemas, nutrición, sueño, higiene y límites.',
        verseOrTag: 'Salud Integral',
        theme: 'emotions',
        accent: '#84cc16',
        secondary: '#15803d',
        fuelCost: 0,
        orbit: { x: -245, y: -90, size: 86 },
        territories: [
          {
            id: 'g04_body_systems',
            title: 'Sistemas y Nutrición',
            subtitle: 'Alimentación sana, agua y sueño reparador',
            pos: { x: 22, y: 34 },
          },
          {
            id: 'g04_body_hygiene',
            title: 'Higiene y Límites Corporales',
            subtitle: 'Cuidado dental, privacidad y autocuidado',
            pos: { x: 78, y: 34 },
          },
        ],
      },
      {
        id: 'g04_life',
        name: 'Planeta Seres Vivos y Ecosistemas',
        shortName: 'Ecosistemas',
        subtitle: 'Plantas, animales, hábitats y cuidado ambiental.',
        verseOrTag: 'Vida',
        theme: 'genesis',
        accent: '#4ade80',
        secondary: '#0f766e',
        ringColor: 'rgba(163, 230, 53, 0.6)',
        fuelCost: 0,
        orbit: { x: 245, y: -88, size: 86 },
        territories: [
          {
            id: 'g04_life_ecosystems',
            title: 'Plantas y Animales',
            subtitle: 'Hábitats y cadenas alimenticias',
            pos: { x: 22, y: 34 },
          },
          {
            id: 'g04_life_care',
            title: 'Cuidado Ambiental',
            subtitle: 'Ahorro de agua, reciclaje y respeto natural',
            pos: { x: 78, y: 34 },
          },
        ],
      },
      {
        id: 'g04_matter',
        name: 'Planeta Materia, Energía y Universo',
        shortName: 'Materia y Cosmos',
        subtitle: 'Estados de la materia, luz, sonido y estaciones.',
        verseOrTag: 'Física y Cosmos',
        theme: 'cosmos',
        accent: '#14b8a6',
        secondary: '#0f766e',
        fuelCost: 2,
        orbit: { x: -195, y: 112, size: 84 },
        territories: [
          {
            id: 'g04_mat_matter',
            title: 'Materia y Energía',
            subtitle: 'Sólido, líquido, gas, luz y sonido',
            pos: { x: 22, y: 34 },
          },
          {
            id: 'g04_mat_cosmos',
            title: 'Clima y Sistema Solar',
            subtitle: 'Estaciones, rotación y planetas',
            pos: { x: 78, y: 34 },
          },
        ],
      },
      {
        id: 'g04_lab',
        name: 'Planeta Laboratorio de Experimentos',
        shortName: 'Laboratorio',
        subtitle: 'Método científico con pruebas seguras en casa.',
        verseOrTag: 'Experimentar',
        theme: 'rhythm',
        accent: '#a3e635',
        secondary: '#0d9488',
        fuelCost: 3,
        orbit: { x: 205, y: 112, size: 82 },
        territories: [
          {
            id: 'g04_lab_method',
            title: 'Método Científico',
            subtitle: 'Observar, hipótesis y resultados',
            pos: { x: 50, y: 80 },
          },
        ],
      },
    ],
  },

  /* ==================== GALAXIA 05 • MUNDO, CIVISMO Y VIDA PRÁCTICA ==================== */
  {
    id: 'mundo_civismo',
    numberLabel: '05 • MUNDO, CIVISMO Y VIDA PRÁCTICA',
    name: 'Mundo y Civismo',
    sunName: 'Sol del Ciudadano',
    subtitle: 'Geografía, historia, finanzas personales y seguridad real.',
    accent: '#fb923c',
    secondary: '#ea580c',
    nebulaGradient:
      'radial-gradient(circle at 50% 50%, rgba(251, 146, 60, 0.30) 0%, rgba(234, 88, 12, 0.16) 44%, transparent 72%)',
    sunCore: '#fed7aa',
    pos: { x: 1340, y: 205 },
    planets: [
      {
        id: 'g05_geo',
        name: 'Planeta Geografía y Mapas',
        shortName: 'Geografía',
        subtitle: 'Comunidad, puntos cardinales, ríos y países.',
        verseOrTag: 'Mapas',
        theme: 'exodus',
        accent: '#fb923c',
        secondary: '#c2410c',
        fuelCost: 0,
        orbit: { x: -245, y: -90, size: 86 },
        territories: [
          {
            id: 'g05_geo_comm',
            title: 'Mi Comunidad',
            subtitle: 'Hogar, barrio y puntos cardinales',
            pos: { x: 22, y: 34 },
          },
          {
            id: 'g05_geo_world',
            title: 'Relieves y Países',
            subtitle: 'Ríos, montañas y mapas del mundo',
            pos: { x: 78, y: 34 },
          },
        ],
      },
      {
        id: 'g05_history',
        name: 'Planeta Historia y Cultura',
        shortName: 'Historia',
        subtitle: 'Líneas de tiempo, tradiciones y diversidad cultural.',
        verseOrTag: 'Cultura',
        theme: 'patriarchs',
        accent: '#f97316',
        secondary: '#9a3412',
        ringColor: 'rgba(253, 186, 116, 0.6)',
        fuelCost: 0,
        orbit: { x: 245, y: -88, size: 84 },
        territories: [
          {
            id: 'g05_hist_time',
            title: 'Tiempo Histórico',
            subtitle: 'Tradiciones locales y respeto cultural',
            pos: { x: 50, y: 80 },
          },
        ],
      },
      {
        id: 'g05_finance',
        name: 'Planeta Educación Financiera',
        shortName: 'Finanzas',
        subtitle: 'Necesidad vs. deseo, ahorro y generosidad.',
        verseOrTag: 'Ahorro',
        theme: 'values',
        accent: '#fdba74',
        secondary: '#b45309',
        fuelCost: 2,
        orbit: { x: -195, y: 112, size: 84 },
        territories: [
          {
            id: 'g05_fin_saving',
            title: 'Ahorro Inteligente',
            subtitle: 'Presupuestos simples y valor del trabajo',
            pos: { x: 50, y: 80 },
          },
        ],
      },
      {
        id: 'g05_safety',
        name: 'Planeta Seguridad y Autocuidado',
        shortName: 'Seguridad',
        subtitle: 'Prevención vial, en casa y cómo pedir ayuda.',
        verseOrTag: 'Prevención',
        theme: 'team',
        accent: '#f59e0b',
        secondary: '#ea580c',
        fuelCost: 0,
        orbit: { x: 205, y: 112, size: 84 },
        territories: [
          {
            id: 'g05_safe_care',
            title: 'Prevención Vial y en Casa',
            subtitle: 'Reglas viales, evitar accidentes y pedir ayuda',
            pos: { x: 50, y: 80 },
          },
        ],
      },
    ],
  },

  /* ==================== GALAXIA 06 • CORAZÓN, ÉTICA Y HÁBITOS ==================== */
  {
    id: 'corazon_etica',
    numberLabel: '06 • CORAZÓN, ÉTICA Y HÁBITOS',
    name: 'Corazón y Hábitos',
    sunName: 'Sol de la Alianza',
    subtitle: 'Hábitos de cadete, dominio propio, respeto y compromiso.',
    accent: '#fb7185',
    secondary: '#d946ef',
    nebulaGradient:
      'radial-gradient(circle at 50% 48%, rgba(251, 113, 133, 0.30) 0%, rgba(217, 70, 239, 0.18) 44%, transparent 72%)',
    sunCore: '#fecdd3',
    pos: { x: 1630, y: 162 },
    planets: [
      {
        id: 'g06_cadet',
        name: 'Planeta Mi Día de Cadete',
        shortName: 'Día de Cadete',
        subtitle: 'Hábitos reales ligados a la salud de tu avatar.',
        verseOrTag: 'Hábitos Reales',
        theme: 'team',
        accent: '#fb7185',
        secondary: '#be123c',
        fuelCost: 0,
        orbit: { x: -245, y: -90, size: 88 },
        territories: [
          {
            id: 'g06_cad_hygiene',
            title: 'Higiene y Salud',
            subtitle: 'Bañarse, cepillarse y comer sano',
            pos: { x: 22, y: 34 },
          },
          {
            id: 'g06_cad_prayer',
            title: 'Oración y Gratitud',
            subtitle: 'Conectado a la energía y limpieza del avatar',
            pos: { x: 78, y: 34 },
          },
        ],
      },
      {
        id: 'g06_emotions',
        name: 'Planeta Emociones y Dominio Propio',
        shortName: 'Emociones',
        subtitle: 'Nombrar emociones, tolerar frustración y pedir perdón.',
        verseOrTag: 'Dominio Propio',
        theme: 'emotions',
        accent: '#f472b6',
        secondary: '#9d174d',
        fuelCost: 0,
        orbit: { x: 245, y: -88, size: 86 },
        territories: [
          {
            id: 'g06_em_self',
            title: 'Autoconocimiento',
            subtitle: 'Manejar impulsos y volver a la calma',
            pos: { x: 50, y: 80 },
          },
        ],
      },
      {
        id: 'g06_family',
        name: 'Planeta Convivencia y Familia',
        shortName: 'Convivencia',
        subtitle: 'Empatía, respeto a los padres y retos en casa.',
        verseOrTag: 'Paz Familiar',
        theme: 'bells',
        accent: '#e879f9',
        secondary: '#86198f',
        ringColor: 'rgba(240, 171, 252, 0.6)',
        fuelCost: 0,
        orbit: { x: -195, y: 112, size: 84 },
        territories: [
          {
            id: 'g06_fam_peace',
            title: 'Empatía y Paz',
            subtitle: 'No gritar, resolver conflictos sin agresión',
            pos: { x: 22, y: 34 },
          },
          {
            id: 'g06_fam_home',
            title: 'Misiones en Casa',
            subtitle: 'Retos verificables con papá y mamá',
            pos: { x: 78, y: 34 },
          },
        ],
      },
      {
        id: 'g06_responsibility',
        name: 'Planeta Responsabilidad',
        shortName: 'Responsabilidad',
        subtitle: 'Cumplir tareas, cuidar cosas y asumir consecuencias.',
        verseOrTag: 'Carácter',
        theme: 'values',
        accent: '#fda4af',
        secondary: '#a21caf',
        fuelCost: 2,
        orbit: { x: 205, y: 112, size: 82 },
        territories: [
          {
            id: 'g06_resp_daily',
            title: 'Compromiso Diario',
            subtitle: 'Palabra fiel y cuidado de pertenencias',
            pos: { x: 50, y: 80 },
          },
        ],
      },
    ],
  },

  /* ==================== GALAXIA 07 • ARTE, MÚSICA Y TECNOLOGÍA ==================== */
  {
    id: 'arte_musica_tec',
    numberLabel: '07 • ARTE, MÚSICA Y TECNOLOGÍA',
    name: 'Arte y Tecnología',
    sunName: 'Sol Creativo',
    subtitle: 'Música, 7 campanitas, dibujo, movimiento y cultura digital.',
    accent: '#a78bfa',
    secondary: '#6366f1',
    nebulaGradient:
      'radial-gradient(circle at 50% 50%, rgba(167, 139, 250, 0.32) 0%, rgba(99, 102, 241, 0.18) 44%, transparent 72%)',
    sunCore: '#ddd6fe',
    pos: { x: 1920, y: 202 },
    planets: [
      {
        id: 'g07_sound',
        name: 'Planeta Estudio Sonoro',
        shortName: 'Estudio Sonoro',
        subtitle: 'Ritmo, 7 campanitas, instrumentos y pentagrama.',
        verseOrTag: 'DO–SI',
        theme: 'bells',
        accent: '#c084fc',
        secondary: '#6d28d9',
        ringColor: 'rgba(196, 181, 253, 0.65)',
        fuelCost: 0,
        orbit: { x: -245, y: -90, size: 92 },
        territories: [
          {
            id: 'g07_mus_pulse',
            title: 'Pulso y Ritmo',
            subtitle: 'Latido constante y compás musical',
            pos: { x: 18, y: 28 },
          },
          {
            id: 'g07_mus_bells',
            title: '7 Campanitas (DO–SI)',
            subtitle: 'Escala mayor y canciones interactivas',
            pos: { x: 82, y: 28 },
          },
          {
            id: 'g07_mus_museum',
            title: 'Museo de Instrumentos',
            subtitle: 'Familias de cuerda, viento y percusión',
            pos: { x: 22, y: 78 },
          },
          {
            id: 'g07_mus_staff',
            title: 'Puente al Pentagrama',
            subtitle: '5 líneas, alturas y clave de sol',
            pos: { x: 78, y: 78 },
          },
        ],
      },
      {
        id: 'g07_art',
        name: 'Planeta Taller de Arte y Color',
        shortName: 'Arte y Color',
        subtitle: 'Teoría del color y expresión visual libre.',
        verseOrTag: 'Creatividad',
        theme: 'rhythm',
        accent: '#a78bfa',
        secondary: '#4338ca',
        fuelCost: 0,
        orbit: { x: 245, y: -88, size: 84 },
        territories: [
          {
            id: 'g07_art_free',
            title: 'Dibujo y Creación Libre',
            subtitle: 'Mezcla de colores y diario artístico',
            pos: { x: 50, y: 80 },
          },
        ],
      },
      {
        id: 'g07_move',
        name: 'Planeta Movimiento y Cuerpo Activo',
        shortName: 'Cuerpo Activo',
        subtitle: 'Equilibrio, deporte y 1 hora diaria fuera de pantalla.',
        verseOrTag: '1h Activa',
        theme: 'team',
        accent: '#818cf8',
        secondary: '#3730a3',
        fuelCost: 0,
        orbit: { x: -195, y: 112, size: 84 },
        territories: [
          {
            id: 'g07_mov_active',
            title: 'Retos Físicos',
            subtitle: 'Coordinación, equilibrio y juego real',
            pos: { x: 50, y: 80 },
          },
        ],
      },
      {
        id: 'g07_digital',
        name: 'Planeta Cultura Digital Segura',
        shortName: 'Cultura Digital',
        subtitle: 'Mecanografía, privacidad y criterio crítico en internet.',
        verseOrTag: 'Criterio Digital',
        theme: 'cosmos',
        accent: '#93c5fd',
        secondary: '#4f46e5',
        fuelCost: 2,
        orbit: { x: 205, y: 112, size: 84 },
        territories: [
          {
            id: 'g07_dig_safe',
            title: 'Navegación Responsable',
            subtitle: 'Privacidad, búsqueda guiada y verdad en redes',
            pos: { x: 50, y: 80 },
          },
        ],
      },
    ],
  },
];

/* ==================== SELECTORES Y CONTADORES GLOBALES ==================== */
export function isTerritoryCompleted(t: StarTerritoryDef, profile: Profile): boolean {
  return (profile.territoryProgress?.[t.id] || 0) >= 100;
}

export function isTerritoryEarthDone(t: StarTerritoryDef, profile: Profile): boolean {
  return Boolean(profile.territoryEarthDone?.includes(t.id));
}

export function isStarPlanetUnlocked(planet: StarPlanetDef, profile: Profile): boolean {
  if (planet.fuelCost <= 0) return true;
  if (planet.worldChapterId) {
    const unlocked = new Set(['genesis', ...(profile.unlockedWorlds || [])]);
    return unlocked.has(planet.worldChapterId);
  }
  return profile.stars >= planet.fuelCost;
}

export function getPlanetCompletion(planet: StarPlanetDef, profile: Profile): {
  done: number;
  total: number;
  pct: number;
  isComplete: boolean;
} {
  const total = planet.territories.length;
  if (total === 0) return { done: 0, total: 0, pct: 0, isComplete: false };
  const done = planet.territories.filter((t) => isTerritoryCompleted(t, profile)).length;
  const pct = Math.round((done / total) * 100);
  return { done, total, pct, isComplete: done === total };
}

export function getGalaxyCompletion(galaxy: StarGalaxyDef, profile: Profile): {
  donePlanets: number;
  totalPlanets: number;
  doneTerritories: number;
  totalTerritories: number;
  pct: number;
} {
  const totalPlanets = galaxy.planets.length;
  const donePlanets = galaxy.planets.filter((p) => getPlanetCompletion(p, profile).isComplete).length;
  const totalTerritories = galaxy.planets.reduce((acc, p) => acc + p.territories.length, 0);
  const doneTerritories = galaxy.planets.reduce(
    (acc, p) => acc + getPlanetCompletion(p, profile).done,
    0
  );
  const pct = totalTerritories === 0 ? 0 : Math.round((doneTerritories / totalTerritories) * 100);
  return { donePlanets, totalPlanets, doneTerritories, totalTerritories, pct };
}

export function getUniverseTotals(profile: Profile): {
  totalGalaxies: number;
  totalPlanets: number;
  totalTerritories: number;
  doneTerritories: number;
  earthDoneCount: number;
} {
  const totalGalaxies = STAR_GALAXIES.length;
  const totalPlanets = STAR_GALAXIES.reduce((a, g) => a + g.planets.length, 0);
  const totalTerritories = STAR_GALAXIES.reduce(
    (a, g) => a + g.planets.reduce((pa, p) => pa + p.territories.length, 0),
    0
  );
  const doneTerritories = STAR_GALAXIES.reduce(
    (a, g) => a + getGalaxyCompletion(g, profile).doneTerritories,
    0
  );
  const earthDoneCount = profile.territoryEarthDone?.length || 0;
  return { totalGalaxies, totalPlanets, totalTerritories, doneTerritories, earthDoneCount };
}

export function findTerritoryById(territoryId: string): {
  galaxy: StarGalaxyDef;
  planet: StarPlanetDef;
  territory: StarTerritoryDef;
} | null {
  for (const galaxy of STAR_GALAXIES) {
    for (const planet of galaxy.planets) {
      const territory = planet.territories.find((t) => t.id === territoryId);
      if (territory) return { galaxy, planet, territory };
    }
  }
  return null;
}
