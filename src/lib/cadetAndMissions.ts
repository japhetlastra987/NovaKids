import { AgeStage, Profile } from '../types';
import { MasterLessonId } from './creationLessonsData';
import { todayKey } from './storage';
import { AmbientTheme } from './audio';
import { BibleSceneId } from '../components/BibleScenes';

/* ==================== 1. BITÁCORA DIARIA DEL CADETE ==================== */
export type CadetHabitId = 'bath' | 'teeth' | 'healthy' | 'tidy' | 'prayer' | 'kind';

export interface CadetHabitDef {
  id: CadetHabitId;
  label: string;
  shortLabel: string;
  descByAge: {
    little: string;
    kids: string;
    teen: string;
  };
  isHygieneOrPrayer: boolean;
  accent: string;
}

export const CADET_HABITS: CadetHabitDef[] = [
  {
    id: 'bath',
    label: 'Me bañé',
    shortLabel: 'Baño',
    descByAge: {
      little: '¡Limpio y fresquito!',
      kids: 'Cuidé mi cuerpo y me quité el polvo espacial.',
      teen: 'Disciplina de higiene y cuidado personal.',
    },
    isHygieneOrPrayer: true,
    accent: '#38bdf8',
  },
  {
    id: 'teeth',
    label: 'Me cepillé los dientes',
    shortLabel: 'Dientes',
    descByAge: {
      little: '¡Sonrisa brillante!',
      kids: 'Mantengo mi sonrisa fuerte y sana.',
      teen: 'Hábito diario de salud e higiene bucal.',
    },
    isHygieneOrPrayer: true,
    accent: '#67e8f9',
  },
  {
    id: 'healthy',
    label: 'Comí saludable',
    shortLabel: 'Comida sana',
    descByAge: {
      little: 'Fruta, agua y energía.',
      kids: 'Elegí comida que da fuerza a mi cuerpo.',
      teen: 'Nutrición consciente e hidratación adecuada.',
    },
    isHygieneOrPrayer: false,
    accent: '#34d399',
  },
  {
    id: 'tidy',
    label: 'Ordené mi cuarto',
    shortLabel: 'Orden',
    descByAge: {
      little: 'Guardé mis juguetes.',
      kids: 'Dejé mi espacio limpio sin que me lo repitan.',
      teen: 'Responsabilidad y mayordomía de mi entorno.',
    },
    isHygieneOrPrayer: false,
    accent: '#a78bfa',
  },
  {
    id: 'prayer',
    label: 'Oré a Dios hoy',
    shortLabel: 'Oración',
    descByAge: {
      little: 'Dije gracias a Papá Dios.',
      kids: 'Hablé con Dios y le di gracias por mi familia.',
      teen: 'Tiempo intencional de oración y reflexión bíblica.',
    },
    isHygieneOrPrayer: true,
    accent: '#fbbf24',
  },
  {
    id: 'kind',
    label: 'Fui amable / di gracias',
    shortLabel: 'Gratitud',
    descByAge: {
      little: 'Di un abrazo y gracias.',
      kids: 'Traté con respeto, paciencia y cariño a mi familia.',
      teen: 'Honra a mis padres y dominio propio en el trato.',
    },
    isHygieneOrPrayer: false,
    accent: '#fb7185',
  },
];

export interface CadetStatus {
  habitsDoneToday: CadetHabitId[];
  completedCount: number;
  totalCount: number;
  allDoneToday: boolean;
  isDusty: boolean;
  hoursSinceCare: number | null;
  energyPct: number;
  rewardClaimedToday: boolean;
  avatarMessage: string;
}

const MS_24_HOURS = 24 * 60 * 60 * 1000;

export function getCadetStatus(profile: Profile): CadetStatus {
  const today = todayKey();
  const rawList = profile.cadetLog?.[today];
  const habitsDoneToday = Array.isArray(rawList)
    ? (rawList.filter((id): id is CadetHabitId =>
        CADET_HABITS.some((h) => h.id === id)
      ) as CadetHabitId[])
    : [];
  const completedCount = habitsDoneToday.length;
  const totalCount = CADET_HABITS.length;
  const allDoneToday = completedCount >= totalCount;
  const hasHygieneOrPrayerToday = habitsDoneToday.some((id) =>
    CADET_HABITS.find((h) => h.id === id)?.isHygieneOrPrayer
  );

  const lastTs = profile.lastHygieneOrPrayerAt;
  const now = Date.now();
  const hoursSinceCare = typeof lastTs === 'number' ? Math.max(0, (now - lastTs) / 3600000) : null;

  // Consider dusty/tired when >24h since last hygiene or prayer habit AND none logged today.
  // Also if the child previously logged habits on earlier days and hasn't done hygiene/prayer in >24h.
  const isDusty =
    !hasHygieneOrPrayerToday &&
    (typeof lastTs === 'number' ? now - lastTs >= MS_24_HOURS : false);

  const energyPct = isDusty
    ? 60
    : Math.min(100, 70 + Math.round((completedCount / totalCount) * 30));

  const rewardClaimedToday = profile.cadetHabitRewardDate === today;

  const avatarMessage = isDusty
    ? '¡Achís! Necesito un baño y recargar energía hoy.'
    : allDoneToday
      ? '¡Traje impecable y 100% de energía estelar!'
      : completedCount === 0
        ? 'Marca tus hábitos reales de hoy para brillar más.'
        : `¡Excelente avance! Llevas ${completedCount} de ${totalCount} hábitos hoy.`;

  return {
    habitsDoneToday,
    completedCount,
    totalCount,
    allDoneToday,
    isDusty,
    hoursSinceCare,
    energyPct,
    rewardClaimedToday,
    avatarMessage,
  };
}

/* ==================== 2. INSIGNIAS DE CARÁCTER ==================== */
export type CharacterBadgeId = 'respeto' | 'paciencia' | 'gratitud' | 'amor';

export interface CharacterBadgeDef {
  id: CharacterBadgeId;
  label: string;
  desc: string;
  color: string;
  verse: string;
}

export const CHARACTER_BADGE_META: Record<CharacterBadgeId, CharacterBadgeDef> = {
  respeto: {
    id: 'respeto',
    label: 'Respeto',
    desc: 'Hablas con calma y honras a tus padres.',
    color: '#38bdf8',
    verse: 'Efesios 6:1–2',
  },
  paciencia: {
    id: 'paciencia',
    label: 'Paciencia',
    desc: 'Respiras profundo antes de reaccionar con enojo.',
    color: '#a78bfa',
    verse: 'Proverbios 15:1',
  },
  gratitud: {
    id: 'gratitud',
    label: 'Gratitud',
    desc: 'Das gracias a Dios y a tu familia por lo que tienes.',
    color: '#fbbf24',
    verse: '1 Tesalonicenses 5:18',
  },
  amor: {
    id: 'amor',
    label: 'Amor',
    desc: 'Sirves, compartes y cuidas a los demás.',
    color: '#fb7185',
    verse: '1 Corintios 13:4',
  },
};

/* ==================== 3. MISIONES EN LA TIERRA (POR HISTORIA Y EDAD) ==================== */
export interface EarthMissionDef {
  id: string;
  storyKey: string;
  badge: CharacterBadgeId;
  title: string;
  tasks: Record<AgeStage, string>;
  dilemma: {
    question: Record<AgeStage, string>;
    options: Array<{
      id: string;
      label: string;
      correct: boolean;
      feedback: string;
    }>;
    verseRef: string;
  };
}

const DEFAULT_DILEMMA_PARENTS = {
  question: {
    bebes: '¿Cómo abrazamos a mamá y papá?',
    inicial: '¿Qué hacemos si nos enojamos con mamá o papá?',
    primaria_baja: '¿Qué pasa cuando me enojo y le grito a mis papás?',
    primaria_alta: 'Si estás frustrado y respondes con gritos o falta de respeto a tus padres, ¿qué es lo sabio hacer?',
    adolescentes: 'Cuando surge un desacuerdo fuerte con tus padres y sientes impulso de gritar, ¿cuál respuesta honra a Dios?',
  },
  options: [
    {
      id: 'shout',
      label: 'Seguir gritando hasta que me hagan caso',
      correct: false,
      feedback: 'Gritar o faltar al respeto lastima el corazón de quienes nos aman y no agrada a Dios. Podemos detenernos, respirar y pedir perdón.',
    },
    {
      id: 'calm_forgive',
      label: 'Respirar profundo, pedir perdón y hablar con respeto',
      correct: true,
      feedback: '¡Muy bien! La Biblia enseña que la respuesta amable calma el enojo (Proverbios 15:1). Siempre podemos pedir perdón y empezar de nuevo.',
    },
    {
      id: 'ignore',
      label: 'Encerrarme y dejar de hablarles con rencor',
      correct: false,
      feedback: 'Es válido tomar un momento para calmarnos, pero guardar rencor aleja la paz. Volver para dialogar con cariño sana la familia.',
    },
  ],
  verseRef: 'Proverbios 15:1 · Efesios 6:1–2',
};

export const EARTH_MISSIONS: Record<string, EarthMissionDef> = {
  creation_master: {
    id: 'earth_creation',
    storyKey: 'creation_master',
    badge: 'gratitud',
    title: 'Misión en la Tierra: Gratitud por la Creación',
    tasks: {
      bebes: 'Señala la luz y la ventana con mamá o papá y di: "¡Gracias, Dios!".',
      inicial: 'Sal un momento a ver el cielo o una planta y da gracias a Dios por tres cosas que Él creó.',
      primaria_baja: 'Dale un abrazo fuerte a tus papás y diles tres cosas hermosas que Dios creó y que hoy agradeces.',
      primaria_alta: 'Hoy apaga las luces que no uses, cuida una planta o mascota y escribe una breve oración de gratitud.',
      adolescentes: 'Dedica 10 minutos sin pantallas para observar la naturaleza y reflexionar sobre tu responsabilidad de cuidar la creación.',
    },
    dilemma: DEFAULT_DILEMMA_PARENTS,
  },
  adam_eve_master: {
    id: 'earth_adam_eve',
    storyKey: 'adam_eve_master',
    badge: 'amor',
    title: 'Misión en la Tierra: Cuidar y Servir en Casa',
    tasks: {
      bebes: 'Dale un beso y un abrazo suave a alguien de tu familia.',
      inicial: 'Ayuda a guardar tus juguetes con una sonrisa para cuidar tu casita.',
      primaria_baja: 'Ayuda a recoger la mesa o tu cuarto sin que papá o mamá te lo pidan.',
      primaria_alta: 'Colabora con una tarea del hogar con buena actitud y reconoce una cualidad buena en alguien de tu familia.',
      adolescentes: 'Sirve intencionalmente a tu familia realizando una tarea pendiente sin quejarte, honrando tu vocación diaria.',
    },
    dilemma: {
      question: {
        bebes: '¿Compartimos con cariño?',
        inicial: 'Si tu hermano quiere jugar con tu juguete favorito, ¿qué agrada a Dios?',
        primaria_baja: '¿Qué hago cuando no quiero prestar un juguete y me dan ganas de pelear?',
        primaria_alta: 'Cuando alguien en casa necesita ayuda pero estás ocupado jugando, ¿qué demuestra amor?',
        adolescentes: '¿Cómo reflejas la imagen de Dios cuando hay tensión o egoísmo dentro de tu hogar?',
      },
      options: [
        {
          id: 'hide',
          label: 'Esconderlo y enojarme con todos',
          correct: false,
          feedback: 'El egoísmo rompe la armonía. Dios nos diseñó para el compañerismo y para cuidar a los demás con generosidad.',
        },
        {
          id: 'share',
          label: 'Compartir por turnos y hablar con amabilidad',
          correct: true,
          feedback: '¡Exacto! Cuando compartimos y servimos con alegría, mostramos el amor de Dios a nuestra familia.',
        },
      ],
      verseRef: 'Génesis 2:15 · Gálatas 5:13',
    },
  },
  noah_master: {
    id: 'earth_noah',
    storyKey: 'noah_master',
    badge: 'paciencia',
    title: 'Misión en la Tierra: Obediencia con Alegría',
    tasks: {
      bebes: 'Escucha a mamá o papá y choca las palmas cuando obedeces.',
      inicial: 'Cuando mamá o papá te llamen hoy, responde enseguida con calma: "¡Ya voy!".',
      primaria_baja: 'Obedece a la primera indicación de tus papás hoy y cuéntales cómo te sentiste al cumplir.',
      primaria_alta: 'Termina tu tarea o responsabilidad del día con paciencia, aunque al principio te dé pereza.',
      adolescentes: 'Mantén una convicción íntegra esta semana: haz lo correcto aunque tus amigos elijan lo más fácil.',
    },
    dilemma: DEFAULT_DILEMMA_PARENTS,
  },
  default_story: {
    id: 'earth_general',
    storyKey: 'default_story',
    badge: 'respeto',
    title: 'Misión en la Tierra: Amor y Respeto en Casa',
    tasks: {
      bebes: 'Dale un abrazo fuerte a mamá o papá.',
      inicial: 'Di "por favor" y "gracias" hoy con una gran sonrisa.',
      primaria_baja: 'Dale un abrazo fuerte a tus papás y diles cuánto los amas.',
      primaria_alta: 'Pide perdón si hoy hablaste sin paciencia y ayuda en casa con alegría.',
      adolescentes: 'Busca una conversación honesta y respetuosa con tus padres para agradecer su apoyo.',
    },
    dilemma: DEFAULT_DILEMMA_PARENTS,
  },
};

export function getEarthMissionForStory(storyId: string): EarthMissionDef {
  return (
    EARTH_MISSIONS[storyId] || {
      ...EARTH_MISSIONS.default_story,
      id: `earth_${storyId}`,
      storyKey: storyId,
    }
  );
}

/* ==================== 4. JERARQUÍA GALAXIA -> PLANETA -> TERRITORIO -> HISTORIA ==================== */
export interface TerritoryStoryRef {
  kind: 'master' | 'story';
  id: string; // MasterLessonId or BibleStoryDef.id
  title: string;
  reference: string;
  ambientTheme: AmbientTheme;
  lightFlashOnIndex?: number; // triggers golden "¡Hágase la luz!" visual burst on narrative paragraph
}

export interface BibleTerritoryDef {
  id: string;
  name: string;
  subtitle: string;
  scene: BibleSceneId;
  accent: string;
  stories: TerritoryStoryRef[];
}

export interface BiblePlanetDef {
  id: 'genesis' | 'patriarcas' | 'exodo' | 'sabiduria';
  name: string;
  subtitle: string;
  verse: string;
  accent: string;
  gradient: string;
  ringColor?: string;
  territories: BibleTerritoryDef[];
}

export const BIBLE_GALAXY_PLANETS: BiblePlanetDef[] = [
  {
    id: 'genesis',
    name: 'Planeta Génesis',
    subtitle: 'El principio de todo, el diseño de Dios y el gran pacto del arca.',
    verse: 'Génesis 1:1',
    accent: '#34d399',
    gradient: 'radial-gradient(circle at 30% 28%, #a7f3d0 0%, #10b981 50%, #064e3b 100%)',
    territories: [
      {
        id: 'origenes',
        name: 'Territorio de los Orígenes',
        subtitle: 'La Creación y la vida en el Jardín del Edén.',
        scene: 'creation',
        accent: '#fde047',
        stories: [
          {
            kind: 'master',
            id: 'creation_master' satisfies MasterLessonId,
            title: 'La Creación',
            reference: 'Génesis 1',
            ambientTheme: 'light',
            lightFlashOnIndex: 1,
          },
          {
            kind: 'master',
            id: 'adam_eve_master' satisfies MasterLessonId,
            title: 'Adán y Eva',
            reference: 'Génesis 1:26–2:25',
            ambientTheme: 'garden',
          },
        ],
      },
      {
        id: 'gran_diluvio',
        name: 'Territorio del Gran Diluvio',
        subtitle: 'Obediencia, animales en pareja y la promesa del arcoíris.',
        scene: 'noah',
        accent: '#38bdf8',
        stories: [
          {
            kind: 'master',
            id: 'noah_master' satisfies MasterLessonId,
            title: 'El Arca de Noé',
            reference: 'Génesis 6–9',
            ambientTheme: 'water',
          },
        ],
      },
    ],
  },
  {
    id: 'patriarcas',
    name: 'Planeta Patriarcas',
    subtitle: 'Fe en la prueba, fidelidad y el poder de perdonar a la familia.',
    verse: 'Génesis 50:20',
    accent: '#fbbf24',
    gradient: 'radial-gradient(circle at 30% 28%, #fef08a 0%, #f59e0b 52%, #78350f 100%)',
    ringColor: 'rgba(253, 224, 71, 0.5)',
    territories: [
      {
        id: 'perdon_familia',
        name: 'Territorio del Perdón',
        subtitle: 'Dios convierte los momentos difíciles en bendición.',
        scene: 'joseph',
        accent: '#fbbf24',
        stories: [
          {
            kind: 'story',
            id: 'joseph',
            title: 'José y el Perdón',
            reference: 'Génesis 45',
            ambientTheme: 'wind',
          },
        ],
      },
    ],
  },
  {
    id: 'exodo',
    name: 'Planeta Éxodo',
    subtitle: 'Valentía ante gigantes, liberación y firmeza en Dios.',
    verse: 'Éxodo 14:14',
    accent: '#38bdf8',
    gradient: 'radial-gradient(circle at 30% 28%, #bae6fd 0%, #0ea5e9 52%, #0c4a6e 100%)',
    territories: [
      {
        id: 'valentia_fe',
        name: 'Territorio de la Valentía',
        subtitle: 'Moisés, David y Daniel confían en el Señor.',
        scene: 'david',
        accent: '#67e8f9',
        stories: [
          {
            kind: 'story',
            id: 'red_sea',
            title: 'Moisés y el Mar Rojo',
            reference: 'Éxodo 14',
            ambientTheme: 'water',
          },
          {
            kind: 'story',
            id: 'david',
            title: 'David y Goliat',
            reference: '1 Samuel 17',
            ambientTheme: 'wind',
          },
          {
            kind: 'story',
            id: 'daniel',
            title: 'Daniel en el Foso',
            reference: 'Daniel 6',
            ambientTheme: 'cosmos',
          },
        ],
      },
    ],
  },
  {
    id: 'sabiduria',
    name: 'Planeta Sabiduría',
    subtitle: 'Parábolas de Jesús, paz en la tormenta y amor al prójimo.',
    verse: 'Proverbios 2:6',
    accent: '#c084fc',
    gradient: 'radial-gradient(circle at 30% 28%, #f5d0fe 0%, #a855f7 52%, #3b0764 100%)',
    ringColor: 'rgba(216, 180, 254, 0.55)',
    territories: [
      {
        id: 'parabolas_paz',
        name: 'Territorio de las Parábolas',
        subtitle: 'Enseñanzas de Jesús para vivir con compasión y fe.',
        scene: 'samaritan',
        accent: '#d8b4fe',
        stories: [
          {
            kind: 'story',
            id: 'samaritan',
            title: 'El Buen Samaritano',
            reference: 'Lucas 10',
            ambientTheme: 'garden',
          },
          {
            kind: 'story',
            id: 'storm',
            title: 'Jesús Calma la Tempestad',
            reference: 'Marcos 4',
            ambientTheme: 'water',
          },
          {
            kind: 'story',
            id: 'lost_sheep',
            title: 'La Oveja Perdida',
            reference: 'Lucas 15',
            ambientTheme: 'garden',
          },
          {
            kind: 'story',
            id: 'armor',
            title: 'La Armadura de Dios',
            reference: 'Efesios 6',
            ambientTheme: 'light',
          },
        ],
      },
    ],
  },
];
