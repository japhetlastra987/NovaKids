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
  cain_abel: {
    id: 'earth_cain_abel',
    storyKey: 'cain_abel',
    badge: 'amor',
    title: 'Misión en la Tierra: Regalos con Corazón Alegre',
    tasks: {
      bebes: 'Juega a separar caritas felices (acciones buenas) o acaricia un peluche suave como una ovejita de Abel.',
      inicial: 'Haz un dibujo con sellos de frutas o verduras y regálalo con un abrazo, recordando dar con alegría.',
      primaria_baja: 'Elige una forma de servir hoy sin dinero: ayudar a poner la mesa, compartir un juguete o regar una planta.',
      primaria_alta: 'Cuando sientas celos o enojo hacia un hermano o amigo, detente, respira tres veces y elige una palabra amable.',
      adolescentes: 'Revisa una situación donde sentiste envidia o molestia esta semana y da un paso concreto de reconciliación u honestidad.',
    },
    dilemma: {
      question: {
        bebes: '¿Damos abrazos suaves en lugar de empujar?',
        inicial: 'Si sientes celos porque tu hermano tiene algo bonito, ¿qué agrada a Dios?',
        primaria_baja: '¿Qué debemos hacer cuando el enojo empieza a crecer en el corazón?',
        primaria_alta: 'Si te comparas con un hermano o compañero y sientes envidia, ¿qué te pide Dios en Génesis 4:7?',
        adolescentes: '¿Cómo respondes hoy a la pregunta de Génesis 4:9: «¿Soy yo acaso guarda de mi hermano?»',
      },
      options: [
        {
          id: 'anger',
          label: 'Guardar enojo, pelear o esconder lo que hice mal',
          correct: false,
          feedback: 'El enojo sin control y las mentiras dañan a quienes amamos. Dios lo ve todo y nos invita a detenernos a tiempo.',
        },
        {
          id: 'joy_love',
          label: 'Calmarme, decir la verdad y mostrar amor con alegría',
          correct: true,
          feedback: '¡Muy bien! Así vencemos el enojo antes de que crezca y honramos a Dios cuidando a nuestra familia.',
        },
      ],
      verseRef: 'Génesis 4:7 · 2 Corintios 9:7',
    },
  },
  red_sea: {
    id: 'earth_red_sea',
    storyKey: 'red_sea',
    badge: 'paciencia',
    title: 'Misión en la Tierra: Cruzar con Fe y Alabanza',
    tasks: {
      bebes: 'Coloca dos toallas azules en el suelo y gatea o camina por el camino seco del medio con mamá o papá.',
      inicial: 'Traza un camino en arena o arroz, o juega a pasar agua con esponjas mientras cantas una alabanza alegre.',
      primaria_baja: 'Construye una pandereta casera o aplaude el ritmo de una canción dando gracias a Dios por cuidarte.',
      primaria_alta: 'Haz en familia un «camino de piedras» con hojas de papel para cruzar sin pisar el suelo, recordando trabajar en equipo con fe.',
      adolescentes: 'Anota un reto que hoy parece imposible, ora con Éxodo 14:14 y da un paso responsable confiando en Dios.',
    },
    dilemma: {
      question: {
        bebes: '¿Dios nos cuida cuando tenemos miedo?',
        inicial: 'Cuando escuchas un ruido fuerte y te asustas, ¿qué puedes hacer?',
        primaria_baja: 'Cuando un problema parece demasiado grande como un mar, ¿qué nos enseña Moisés?',
        primaria_alta: 'Al enfrentar una situación donde no ves salida inmediata, ¿cuál respuesta refleja fe en Éxodo 14:14?',
        adolescentes: '¿Qué significa practicar «estar en silencio y ver la salvación del Señor» en medio de la ansiedad?',
      },
      options: [
        {
          id: 'panic',
          label: 'Quejarme, rendirme y dejar de confiar',
          correct: false,
          feedback: 'El pánico nos hace olvidar todo lo que Dios ya hizo por nosotros. Recordar su fidelidad devuelve la paz.',
        },
        {
          id: 'trust_praise',
          label: 'Orar con calma, dar el paso obediente y agradecer después',
          correct: true,
          feedback: '¡Excelente! Como Moisés y Miriam, confiamos en medio de la prueba y celebramos con gratitud la fidelidad de Dios.',
        },
      ],
      verseRef: 'Éxodo 14:13–14 · Éxodo 15:1',
    },
  },
  plagues: {
    id: 'earth_plagues',
    storyKey: 'plagues',
    badge: 'respeto',
    title: 'Misión en la Tierra: Corazón Blando y Obediente',
    tasks: {
      bebes: 'Mezcla agua con colorantes amarillo y azul o juega a alimentar a una rana de juguete diciendo «Dios me cuida».',
      inicial: 'Arma una pirámide con cubos, apaga un minuto la luz y adivina un juguete al tacto, recordando que Dios es más poderoso.',
      primaria_baja: 'Haz la prueba en agua con una esponja (blanda) y una piedra (dura), y elige hoy obedecer completo a la primera.',
      primaria_alta: 'Ordena mentalmente las 10 plagas de memoria y ayuda en una tarea difícil en casa sin protestar.',
      adolescentes: 'Identifica un área donde te cuesta ceder tu orgullo, ora con Éxodo 12:13 y da un paso concreto de obediencia humilde.',
    },
    dilemma: {
      question: {
        bebes: '¿Queremos escuchar a Dios con un corazón suave y feliz?',
        inicial: 'Si mamá pide recoger todos los juguetes y solo guardas uno, ¿obedeciste completo?',
        primaria_baja: 'Cuando haces lo que te piden pero refunfuñando y a medias, ¿qué clase de corazón muestras?',
        primaria_alta: 'El faraón prometió obedecer varias veces y luego cambió de opinión. ¿Cómo evitamos un corazón duro?',
        adolescentes: '¿Cómo cultivamos un corazón receptivo ante la corrección en vez de endurecernos como el faraón?',
      },
      options: [
        {
          id: 'hard_heart',
          label: 'Poner excusas y hacer solo lo que me conviene',
          correct: false,
          feedback: 'Las excusas endurecen el corazón como el faraón. Escuchar con humildad siempre nos hace bien.',
        },
        {
          id: 'soft_heart',
          label: 'Escuchar con humildad y obedecer por completo',
          correct: true,
          feedback: '¡Muy bien! Un corazón blando absorbe la verdad de Dios como una esponja absorbe agua.',
        },
      ],
      verseRef: 'Éxodo 9:16 · Éxodo 12:13',
    },
  },
  jonah: {
    id: 'earth_jonah',
    storyKey: 'jonah',
    badge: 'amor',
    title: 'Misión en la Tierra: Dar la Vuelta y Obedecer',
    tasks: {
      bebes: 'Practica la señal de perdón (puño suave en el pecho en círculo) y juega a saltar a la izquierda y derecha.',
      inicial: 'Juega a «arrepentirse» (cuando digan «¡da la vuelta!», gira rápido hacia el bien) y haz un pez con plastilina o papel.',
      primaria_baja: 'Haz el reto «Mantenlo seco» con papel y bolsa plástica en agua, recordando cómo Dios cuidó a Jonás en el gran pez.',
      primaria_alta: 'Juega al juego de opuestos en familia y recuerda un momento en que pediste perdón de corazón y empezaste de nuevo.',
      adolescentes: 'Reflexiona sobre algo correcto que has estado evitando, ora con Jonás 2:7 y da el primer paso hacia Nínive hoy.',
    },
    dilemma: {
      question: {
        bebes: '¿Dios nos perdona cuando decimos «lo siento»?',
        inicial: 'Si te equivocas y vas por el camino malo, ¿qué debes hacer?',
        primaria_baja: '¿Qué significa realmente «arrepentirse» como Jonás y la gente de Nínive?',
        primaria_alta: 'Cuando sientes miedo o rechazo de hacer lo correcto, ¿qué aprendemos del viaje de Jonás?',
        adolescentes: '¿Por qué la historia de Jonás nos desafía a mostrar compasión incluso hacia quienes nos caen mal?',
      },
      options: [
        {
          id: 'run_away',
          label: 'Esconderme y huir en la dirección contraria',
          correct: false,
          feedback: 'Huir solo trae tormentas. Dios siempre nos ve y nos espera con misericordia para volver.',
        },
        {
          id: 'turn_back',
          label: 'Orar, pedir perdón y dar la vuelta para hacer el bien',
          correct: true,
          feedback: '¡Exacto! El arrepentimiento verdadero es dar la vuelta hacia Dios, y Su misericordia siempre es mayor.',
        },
      ],
      verseRef: 'Jonás 2:7 · Jonás 3:10',
    },
  },
  burning_bush: {
    id: 'earth_burning_bush',
    storyKey: 'burning_bush',
    badge: 'respeto',
    title: 'Misión en la Tierra: Obedecer sin Excusas',
    tasks: {
      bebes: 'Haz una caminata sensorial descalza (pasto, alfombra o arena) y pega hojas para formar un arbusto recordando que Dios te habla.',
      inicial: 'Quítate los zapatos al entrar en casa con respeto, arma un arbusto con papel o hojas y repite: «Dios está conmigo».',
      primaria_baja: 'Haz una cadena de serpiente con 10 trozos de papel y juega al juego de «segundas oportunidades» ayudando hoy sin quejarte.',
      primaria_alta: 'Escribe una excusa que suelas usar para no ayudar y cámbiala hoy por una acción concreta con ánimo y respeto.',
      adolescentes: 'Dibuja una llama de oración con una necesidad o llamado que Dios te esté mostrando y ora hoy con Éxodo 3:14.',
    },
    dilemma: {
      question: {
        bebes: '¿Dios está siempre contigo cuando haces el bien?',
        inicial: 'Cuando te piden ayudar con algo difícil, ¿qué haces?',
        primaria_baja: 'Moisés dijo «no sé hablar bien», pero Dios le prometió ayuda. ¿Cómo debemos responder nosotros?',
        primaria_alta: '¿Por qué no debemos poner excusas cuando sabemos que Dios nos invita a hacer algo bueno?',
        adolescentes: 'Ante las cuatro excusas de Moisés en Éxodo 4, ¿qué cambia cuando creemos en el «Yo Soy»?',
      },
      options: [
        {
          id: 'excuses',
          label: 'Poner excusas y decir «que lo haga alguien más»',
          correct: false,
          feedback: 'Las excusas nos frenan. Cuando Dios llama, Él mismo nos da la fuerza y ayuda que necesitamos.',
        },
        {
          id: 'trust_god',
          label: 'Confiar en que Dios va conmigo y dar el primer paso',
          correct: true,
          feedback: '¡Muy bien! Dios no busca excusas ni perfección, sino corazones dispuestos que confíen en Su presencia.',
        },
      ],
      verseRef: 'Éxodo 3:12 · Éxodo 3:14',
    },
  },
  ten_commandments: {
    id: 'earth_ten_commandments',
    storyKey: 'ten_commandments',
    badge: 'respeto',
    title: 'Misión en la Tierra: Reglas que Nos Cuidan',
    tasks: {
      bebes: 'Juega a «Simón dice» y traza números o líneas en una bandeja de arena recordando las dos tablas de piedra.',
      inicial: 'Juega al «Semáforo» (verde avanza, amarillo lento, rojo alto) y explica cómo las reglas de Dios nos mantienen seguros.',
      primaria_baja: 'Con tus autos de juguete o bloques, arma una ciudad con señales de tránsito y di una regla buena que cuida a tu familia.',
      primaria_alta: 'Inventa un juego familiar con 3 reglas justas y conversa cómo los mandamientos 1–4 miran a Dios y 5–10 miran a otros.',
      adolescentes: 'Diseña una señal creativa de un mandamiento y elige una práctica concreta de verdad (Proverbios 12:22) o gratitud esta semana.',
    },
    dilemma: {
      question: {
        bebes: '¿Las reglas de Dios y de mamá nos cuidan?',
        inicial: 'Si juegas a la pelota en la calle sin mirar las señales, ¿estás seguro?',
        primaria_baja: '¿Para qué nos dio Dios los Diez Mandamientos en el Monte Sinaí?',
        primaria_alta: '¿Por qué decir la verdad y alegrarse por lo que tienen otros protege la paz de la familia?',
        adolescentes: 'Según Romanos 7:12 y Gálatas 3:24, ¿cuál es el verdadero propósito de la ley de Dios?',
      },
      options: [
        {
          id: 'break_rules',
          label: 'Ignorar las reglas porque parece más divertido hacer lo que quiera',
          correct: false,
          feedback: 'Romper las reglas de Dios nos expone a daño. Sus mandamientos son señales de amor y protección.',
        },
        {
          id: 'follow_good_law',
          label: 'Seguir las reglas de Dios porque nos cuidan, guían y acercan a Jesús',
          correct: true,
          feedback: '¡Exacto! La ley de Dios es santa, justa y buena: protege nuestra vida y nos muestra nuestra necesidad de Jesús.',
        },
      ],
      verseRef: 'Éxodo 20:12 · Romanos 7:12',
    },
  },
  abraham_lot: {
    id: 'earth_abraham_lot',
    storyKey: 'abraham_lot',
    badge: 'amor',
    title: 'Misión en la Tierra: Elegir la Paz y el Bien',
    tasks: {
      bebes: 'Reúne bolitas de algodón como ovejas sobre un tapete verde y reparte juguetes por igual en un picnic con un peluche.',
      inicial: 'Juega a compartir frutas o bloques por igual y deja hoy que un hermano o amigo elija primero en un juego.',
      primaria_baja: 'Inventa con tu familia una forma pacífica de resolver una discusión sin pelear, siguiendo el ejemplo de Abraham.',
      primaria_alta: 'Escribe en una hoja 3 cualidades de un buen amigo (Proverbios 13:20) y agradece hoy a alguien que te acerca a lo bueno.',
      adolescentes: 'Aplica Proverbios 14:12 y Proverbios 3:5–6 antes de tomar una decisión importante esta semana: evalúa sus consecuencias espirituales, no solo las apariencias.',
    },
    dilemma: {
      question: {
        bebes: '¿Abraham fue bueno cuando compartió la tierra con Lot?',
        inicial: 'Si dos amigos quieren el mismo juguete, ¿qué hace alguien que ama la paz?',
        primaria_baja: '¿Por qué Abraham dejó elegir a Lot primero en lugar de pelear?',
        primaria_alta: 'Según Proverbios 14:12, ¿basta con que un camino parezca bonito o fácil?',
        adolescentes: 'En un conflicto con compañeros o familia, ¿cómo actuamos con la gracia de Abraham (Génesis 13:8–9) sin comprometer nuestra fe?',
      },
      options: [
        {
          id: 'fight_appearance',
          label: 'Pelear por ganar y elegir solo por la apariencia',
          correct: false,
          feedback: 'El camino fácil o brillante no siempre es el sabio; pelear rompe la paz en familia.',
        },
        {
          id: 'peace_wisdom',
          label: 'Buscar la paz, poner a los demás primero y decidir con sabiduría',
          correct: true,
          feedback: '¡Muy bien! Dios honra a quienes eligen la paz y confían en Sus promesas (Proverbios 14:12).',
        },
      ],
      verseRef: 'Génesis 13:8 · Proverbios 14:12',
    },
  },
  baby_moses: {
    id: 'earth_baby_moses',
    storyKey: 'baby_moses',
    badge: 'respeto',
    title: 'Misión en la Tierra: Dios Siempre Te Protege',
    tasks: {
      bebes: 'Juega con supervisión a «¿Se hunde o flota?» con una hoja y una cuchara en agua, y da un abrazo a quien te cuida.',
      inicial: 'Teje una canastita de papel o arma un botecito con bloques y di: «Dios cuida de mí» (1 Pedro 5:7).',
      primaria_baja: 'Realiza un reto de protección cuidando un objeto frágil (o un dibujo) con tu familia y recuerda cómo Jocabed y Miriam cuidaron a Moisés.',
      primaria_alta: 'Anota 3 momentos en que tu familia vio el cuidado de Dios y da gracias por cada uno.',
      adolescentes: 'Entrega en oración una preocupación actual (estudios, relaciones o futuro) aplicando Hebreos 11:23: dejar ir y confiar en la providencia de Dios.',
    },
    dilemma: {
      question: {
        bebes: '¿Quién cuidó al bebé Moisés en su canasta sobre el río?',
        inicial: '¿Cómo demostró Miriam amor hacia su hermanito Moisés?',
        primaria_baja: '¿Fue suerte que la hija del faraón encontrara la canasta de Moisés?',
        primaria_alta: '¿Qué nos enseña Hebreos 11:23 sobre los padres de Moisés?',
        adolescentes: 'Cuando enfrentamos presiones o temor, ¿qué significa dejar ir y confiar en la providencia de Dios como Jocabed?',
      },
      options: [
        {
          id: 'luck_fear',
          label: 'Dejarse vencer por el miedo pensando que todo es casualidad',
          correct: false,
          feedback: 'En la historia de Moisés nada fue casualidad: Dios nunca pierde el control.',
        },
        {
          id: 'faith_providence',
          label: 'Actuar con fe valiente confiando en la protección de Dios',
          correct: true,
          feedback: '¡Exacto! Por la fe confiaron en Dios y Él cuidó y guió a Moisés (Hebreos 11:23).',
        },
      ],
      verseRef: 'Hebreos 11:23 · 1 Pedro 5:7',
    },
  },
  abraham_isaac: {
    id: 'earth_abraham_isaac',
    storyKey: 'abraham_isaac',
    badge: 'respeto',
    title: 'Misión en la Tierra: Dios Siempre Provee',
    tasks: {
      bebes: 'Recoge algodones para pegar en un dibujo de carnero y haz un camino de almohadas confiando en la voz de mamá o papá.',
      inicial: 'Construye un pequeño altar con bloques o plastilina y coloca un corazón de papel diciendo «Dios proveerá».',
      primaria_baja: 'Haz el juego de confianza caminando guiado por un familiar (con cuidado) y agradece por 3 regalos que Dios te ha dado.',
      primaria_alta: 'Crea una lista de los frutos del Espíritu (amor, paz, paciencia, fidelidad) y practica uno hoy con tu familia.',
      adolescentes: 'Reflexiona con Génesis 22:8 y 1 Samuel 16:7 sobre qué ocupa el primer lugar en tu corazón y entrega una preocupación en oración.',
    },
    dilemma: {
      question: {
        bebes: '¿Dios siempre cuida de ti y sabe lo que es mejor?',
        inicial: 'Si Dios te pide obedecer en algo que parece difícil, ¿qué eliges?',
        primaria_baja: '¿Por qué llamó Abraham «Jehová-Jireh» al monte donde Dios mostró el carnero?',
        primaria_alta: '¿Por qué el sacrificio de Abraham apunta directamente hacia Jesús?',
        adolescentes: 'En Génesis 22, ¿cómo mostramos que valoramos al Dador (Dios) por encima de Sus regalos?',
      },
      options: [
        {
          id: 'doubt_hold',
          label: 'Dudar de Dios y guardar todo solo para mí',
          correct: false,
          feedback: 'Aferrarnos con miedo nos quita paz. Dios conoce nuestro corazón y nunca nos falla.',
        },
        {
          id: 'trust_provide',
          label: 'Obedecer con fe confiando en que Dios proveerá',
          correct: true,
          feedback: '¡Exacto! Jehová-Jireh significa «Dios es mi proveedor», y nos dio Su mayor regalo: Jesús.',
        },
      ],
      verseRef: 'Génesis 22:8 · 1 Samuel 16:7',
    },
  },
  jacob: {
    id: 'earth_jacob',
    storyKey: 'jacob',
    badge: 'amor',
    title: 'Misión en la Tierra: Verdad y Reconciliación',
    tasks: {
      bebes: 'Juega a dar un abrazo grande de reconciliación y nombra algo bonito que te gusta de un familiar.',
      inicial: 'Juega a «¿Quién me tocó?» o disfraces sanos y recuerda que aunque jugar es divertido, en la vida real siempre decimos la verdad.',
      primaria_baja: 'Prepara en familia una sopa de verduras sencilla y comparte 3 cosas que hacen único a cada miembro de tu casa.',
      primaria_alta: 'Dibuja un corazón y escribe solo palabras que Dios quiere en él (honestidad, amor, perdón, veracidad) dejando fuera mentiras y celos.',
      adolescentes: 'Aplica Lucas 6:31 hoy dando un paso concreto para sanar una relación o reparar una falta de honestidad con humildad.',
    },
    dilemma: {
      question: {
        bebes: '¿Es bueno decir siempre la verdad a mamá y papá?',
        inicial: 'Si quieres algo que tiene tu hermano, ¿está bien engañarlo para quitárselo?',
        primaria_baja: '¿Qué aprendemos de Lucas 6:31 en la historia de Jacob y Esaú?',
        primaria_alta: 'Cuando Jacob sufrió engaños en su vida, ¿qué aprendió sobre el perdón y la verdad?',
        adolescentes: '¿Cómo puede Dios restaurar relaciones rotas cuando elegimos la honestidad y la humildad como Jacob al volver a casa?',
      },
      options: [
        {
          id: 'trick',
          label: 'Engañar o mentir para conseguir lo que quiero rápido',
          correct: false,
          feedback: 'Las mentiras hieren la confianza y nos alejan de las personas que amamos.',
        },
        {
          id: 'golden_rule',
          label: 'Tratar a todos con verdad y perdón como quiero ser tratado',
          correct: true,
          feedback: '¡Muy bien! Dios perdona y transforma corazones: siempre podemos elegir la honestidad y abrazar de nuevo.',
        },
      ],
      verseRef: 'Lucas 6:31 · Génesis 32:28',
    },
  },
  joseph: {
    id: 'earth_joseph',
    storyKey: 'joseph',
    badge: 'amor',
    title: 'Misión en la Tierra: Perdón de Colores',
    tasks: {
      bebes: 'Clasifica ropa o juguetes de colores como la túnica de José y juega a compartir galletas o comida de juguete en partes iguales.',
      inicial: 'Haz un collage de colores o un copo de nieve de papel doblado y practica reconocer emociones (feliz, triste, enojado).',
      primaria_baja: 'Esconde una taza o juguete en arroz o frijoles y compártelo luego recordando cómo José cuidó el alimento y perdonó.',
      primaria_alta: 'Anota un momento difícil que viviste y una enseñanza buena que Dios sacó de ahí (Romanos 8:28 / Génesis 50:20).',
      adolescentes: 'Elige una persona hacia la que hayas guardado rencor, ora con Efesios 4:32 y decide hoy soltar el deseo de venganza.',
    },
    dilemma: {
      question: {
        bebes: '¿Debemos compartir y perdonar como José?',
        inicial: 'Si tu hermano rompe tu juguete sin querer, ¿qué haría un corazón como el de José?',
        primaria_baja: 'Cuando alguien se equivoca contigo, ¿qué te da verdadera paz?',
        primaria_alta: '¿Por qué José no se vengó de sus hermanos cuando ya tenía todo el poder en Egipto?',
        adolescentes: 'Según Génesis 50:20, ¿cómo se equilibran la justicia real y el perdón hacia quienes nos hirieron?',
      },
      options: [
        {
          id: 'revenge',
          label: 'Devolver el mal con enojo y guardar rencor',
          correct: false,
          feedback: 'El rencor solo alarga la herida. El perdón nos libera y honra a Dios.',
        },
        {
          id: 'forgive_good',
          label: 'Perdonar y confiar en que Dios transforma lo malo en bien',
          correct: true,
          feedback: '¡Exacto! El Señor estuvo con José, y cuando perdonamos reflejamos el amor y la gracia de Cristo.',
        },
      ],
      verseRef: 'Génesis 50:20 · Romanos 8:28',
    },
  },
  tower_babel: {
    id: 'earth_tower_babel',
    storyKey: 'tower_babel',
    badge: 'paciencia',
    title: 'Misión en la Tierra: Humildad y Gracias en Idiomas',
    tasks: {
      bebes: 'Apila tres bloques suaves en equipo con mamá o papá y celebra cuando digan «¡gracias!».',
      inicial: 'Arma una torre de bloques o vasos trabajando juntos y di «gracias» en dos idiomas: Gracias y Thank you.',
      primaria_baja: 'Guarda los juguetes o cosas de la sala en equipo sin discutir y aprende a decir «Gracias, Thank you, Merci».',
      primaria_alta: 'Construye en casa una torre simple escuchando las ideas de todos; al terminar oren dando gracias en tres idiomas.',
      adolescentes: 'Identifica una conversación donde te cueste escuchar y practica responder hoy con humildad, sin querer «tener siempre la razón».',
    },
    dilemma: {
      question: {
        bebes: 'Si quieres armar una torre alta con mamá o papá:',
        inicial: 'Si haces una torre muy bonita con tus amigos, ¿qué siente un corazón bueno?',
        primaria_baja: 'Si te felicitan por un buen trabajo, ¿qué es mejor hacer?',
        primaria_alta: 'Tu equipo logró un gran proyecto. ¿Cómo evitas caer en el orgullo malo de Babel?',
        adolescentes: 'Según Génesis 11:4 y Proverbios 16:18, ¿cómo distingues la sana excelencia del orgullo autónomo?',
      },
      options: [
        {
          id: 'pride',
          label: 'Creerme mejor que todos y dejar a Dios fuera de mis planes',
          correct: false,
          feedback: 'Ese fue el orgullo de Babel. Dios pesa los motivos del corazón y resiste al soberbio.',
        },
        {
          id: 'humble_thanks',
          label: 'Agradecer a Dios, reconocer al equipo y seguir sus planes',
          correct: true,
          feedback: '¡Muy bien! Así celebramos el buen trabajo con humildad y gratitud.',
        },
      ],
      verseRef: 'Proverbios 16:18 · Génesis 11:9',
    },
  },
  balaam: {
    id: 'earth_balaam',
    storyKey: 'balaam',
    badge: 'respeto',
    title: 'Misión en la Tierra: Palabras que Bendicen',
    tasks: {
      bebes: 'Imita el sonido del burrito con mamá o papá y regala una sonrisa y una palabra dulce hoy.',
      inicial: 'Juega a «Oídos para Dios» (párate ante acciones buenas y quédate sentado ante las malas) y di algo bonito a tu familia.',
      primaria_baja: 'Imagina que tus palabras son como pasta dental: hoy elige tres palabras amables para bendecir a alguien en casa.',
      primaria_alta: 'Recuerda Romanos 8:31 cuando sientas presión para hablar mal de alguien, y cambia ese comentario por una palabra que edifique.',
      adolescentes: 'Revisa hoy cómo hablas en persona y en mensajes: evita cualquier crítica dañina y anima con una frase honesta a alguien cercano.',
    },
    dilemma: {
      question: {
        bebes: 'Si Dios te pide decir palabras buenas:',
        inicial: 'Si alguien te ofrece un dulce para decir una mentira o algo feo, ¿qué haces?',
        primaria_baja: 'Un amigo te ofrece un premio si hablas mal de otro niño. ¿Qué eliges?',
        primaria_alta: 'Cuando alguien te presiona para desobedecer lo correcto, ¿qué te recuerda la historia de Balaam?',
        adolescentes: '¿Qué principio une la historia de Balaam (Números 22–24) con Romanos 8:31?',
      },
      options: [
        {
          id: 'curse_prize',
          label: 'Aceptar el premio y decir lo malo aunque sepa que está mal',
          correct: false,
          feedback: 'Ningún premio vale más que obedecer a Dios y cuidar a las personas con nuestras palabras.',
        },
        {
          id: 'bless_obey',
          label: 'Obedecer a Dios totalmente, pedir ayuda en casa y hablar solo palabras buenas',
          correct: true,
          feedback: '¡Exacto! Dios tiene el control y quiere que nuestra boca bendiga como lo aprendió Balaam.',
        },
      ],
      verseRef: 'Romanos 8:31 · Números 22–24',
    },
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
          {
            kind: 'story',
            id: 'cain_abel',
            title: 'Caín y Abel',
            reference: 'Génesis 4',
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
          {
            kind: 'story',
            id: 'tower_babel',
            title: 'La Torre de Babel',
            reference: 'Génesis 11:1–9',
            ambientTheme: 'wind',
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
            id: 'abraham_lot',
            title: 'Abraham y Lot',
            reference: 'Génesis 13',
            ambientTheme: 'wind',
          },
          {
            kind: 'story',
            id: 'abraham_isaac',
            title: 'Abraham e Isaac',
            reference: 'Génesis 22',
            ambientTheme: 'wind',
          },
          {
            kind: 'story',
            id: 'jacob',
            title: 'Jacob y su Nuevo Nombre',
            reference: 'Génesis 25–32',
            ambientTheme: 'cosmos',
          },
          {
            kind: 'story',
            id: 'joseph',
            title: 'José y el Perdón',
            reference: 'Génesis 37–50',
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
        subtitle: 'Moisés, David, Daniel y Jonás confían y obedecen al Señor.',
        scene: 'david',
        accent: '#67e8f9',
        stories: [
          {
            kind: 'story',
            id: 'baby_moses',
            title: 'El Bebé Moisés',
            reference: 'Éxodo 1–2:10',
            ambientTheme: 'water',
          },
          {
            kind: 'story',
            id: 'burning_bush',
            title: 'Moisés y la Zarza Ardiente',
            reference: 'Éxodo 3–4',
            ambientTheme: 'cosmos',
          },
          {
            kind: 'story',
            id: 'plagues',
            title: 'Las Plagas de Egipto',
            reference: 'Éxodo 7–12',
            ambientTheme: 'cosmos',
          },
          {
            kind: 'story',
            id: 'red_sea',
            title: 'Moisés y el Mar Rojo',
            reference: 'Éxodo 14–15',
            ambientTheme: 'water',
          },
          {
            kind: 'story',
            id: 'ten_commandments',
            title: 'Los Diez Mandamientos',
            reference: 'Éxodo 19–20',
            ambientTheme: 'wind',
          },
          {
            kind: 'story',
            id: 'balaam',
            title: 'Balaam y su burra',
            reference: 'Números 22–24',
            ambientTheme: 'wind',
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
          {
            kind: 'story',
            id: 'jonah',
            title: 'Jonás y el Gran Pez',
            reference: 'Jonás 1–3',
            ambientTheme: 'water',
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
