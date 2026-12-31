import { GalaxyType, Profile } from '../types';

export type KnowledgeCategory = 'science' | 'bible' | 'music';

export interface KnowledgeCardDef {
  id: string;
  category: KnowledgeCategory;
  title: string;
  subtitle: string;
  fact: string;
  color: string;
  virtueOrTag: string;
  unlockHint: string;
  /** Optional auto-unlock triggers */
  triggerGalaxy?: GalaxyType;
  triggerPlanetId?: string;
  triggerStoryId?: string;
  alwaysUnlocked?: boolean;
}

export const KNOWLEDGE_CARDS: KnowledgeCardDef[] = [
  // SCIENCE (Universe facts)
  {
    id: 'sci_sun',
    category: 'science',
    title: 'El Sol',
    subtitle: 'Nuestra estrella más cercana',
    fact: 'El Sol es una estrella mediana tan grande que más de un millón de planetas Tierra cabrían dentro de él. Su luz tarda ocho minutos en llegar hasta nuestros ojos.',
    color: '#facc15',
    virtueOrTag: 'Astronomía',
    unlockHint: 'Disponible desde el inicio',
    alwaysUnlocked: true,
  },
  {
    id: 'sci_moon',
    category: 'science',
    title: 'La Luna',
    subtitle: 'Satélite natural de la Tierra',
    fact: 'La Luna no tiene luz propia: brilla porque refleja la luz del Sol como un espejo gigante. Además, su gravedad mueve las mareas de los océanos.',
    color: '#cbd5e1',
    virtueOrTag: 'Órbitas',
    unlockHint: 'Completa una misión en Galaxia Numérica',
    triggerGalaxy: 'math',
    triggerPlanetId: 'math_add',
  },
  {
    id: 'sci_jupiter',
    category: 'science',
    title: 'Júpiter',
    subtitle: 'El gigante gaseoso',
    fact: 'Júpiter es el planeta más grande del Sistema Solar. Tiene una tormenta llamada la Gran Mancha Roja que es más grande que toda la Tierra y lleva siglos girando.',
    color: '#fb923c',
    virtueOrTag: 'Planetas',
    unlockHint: 'Completa Planeta Quita-Pon',
    triggerPlanetId: 'math_sub',
  },
  {
    id: 'sci_saturn',
    category: 'science',
    title: 'Saturno y sus anillos',
    subtitle: 'Millones de cristales de hielo',
    fact: 'Los anillos de Saturno no son sólidos: están hechos de miles de millones de trozos de hielo y roca que giran ordenadamente alrededor del planeta.',
    color: '#fcd34d',
    virtueOrTag: 'Hielo espacial',
    unlockHint: 'Completa Planeta Gemelos',
    triggerPlanetId: 'math_mul',
  },
  {
    id: 'sci_stars',
    category: 'science',
    title: 'Colores de las estrellas',
    subtitle: 'La temperatura pinta el cielo',
    fact: 'Las estrellas más calientes brillan en color azul brillante, las medianas como nuestro Sol se ven amarillas y las más frías lucen rojizas.',
    color: '#38bdf8',
    virtueOrTag: 'Física de la luz',
    unlockHint: 'Completa una misión de Lectura y Voz',
    triggerGalaxy: 'reading',
  },
  {
    id: 'sci_time',
    category: 'science',
    title: 'La Tierra gira',
    subtitle: 'Así nacen el día y la noche',
    fact: 'La Tierra tarda 24 horas en dar una vuelta completa sobre sí misma: eso crea la mañana, la tarde y la noche. Dar la vuelta al Sol le toma 365 días.',
    color: '#34d399',
    virtueOrTag: 'Tiempo real',
    unlockHint: 'Completa una misión de la Galaxia del Tiempo',
    triggerGalaxy: 'time',
  },

  // BIBLE CHARACTERS (with main virtue)
  {
    id: 'bib_adam',
    category: 'bible',
    title: 'Dios Creador',
    subtitle: 'Orden, propósito y belleza',
    fact: 'Dios creó los cielos, la tierra, las estrellas y al ser humano con propósito y sabiduría. Cuidar la creación es una forma de agradecerle.',
    color: '#38bdf8',
    virtueOrTag: 'Virtud: Sabiduría',
    unlockHint: 'Disponible desde el inicio',
    alwaysUnlocked: true,
  },
  {
    id: 'bib_creation_7days',
    category: 'bible',
    title: 'Los 7 Días de la Creación',
    subtitle: 'Génesis 1 · Orden, luz y vida',
    fact: 'En 6 días Dios habló y creó la luz, el cielo y el mar, las plantas, el sol y las estrellas, los peces y aves, y los animales y personas. Al séptimo día descansó y declaró que todo era bueno en gran manera.',
    color: '#22d3ee',
    virtueOrTag: 'Virtud: Gratitud',
    unlockHint: 'Completa La Creación — Génesis 1 en Palabra Viva sin respuestas impulsivas',
  },
  {
    id: 'bib_adam_eve_image',
    category: 'bible',
    title: 'Adán y Eva: Imagen de Dios',
    subtitle: 'Génesis 1:26–2:25 · Propósito y compañerismo',
    fact: 'Dios formó a Adán del polvo, sopló vida en él y creó a Eva como su compañera. Nos hizo a su imagen para amar, cuidar su creación y vivir en buena amistad.',
    color: '#f472b6',
    virtueOrTag: 'Virtud: Compañerismo',
    unlockHint: 'Completa Adán y Eva — Génesis 1:26–2:25 en Palabra Viva sin respuestas impulsivas',
  },
  {
    id: 'bib_noah_ark_master',
    category: 'bible',
    title: 'El Arca de Noé y la Obediencia',
    subtitle: 'Génesis 6–7 · Justicia, gracia y fidelidad',
    fact: 'En medio de la maldad, Noé obedeció todas las instrucciones de Dios para construir el arca. Dios guardó a salvo a su familia y a los animales durante el diluvio.',
    color: '#38bdf8',
    virtueOrTag: 'Virtud: Obediencia',
    unlockHint: 'Completa El Arca de Noé — Génesis 6–7 en Palabra Viva sin respuestas impulsivas',
  },
  {
    id: 'bib_noah',
    category: 'bible',
    title: 'Noé',
    subtitle: 'El arca y la promesa',
    fact: 'Noé obedeció a Dios y construyó el arca durante muchos años, aunque nadie más le creía. Su paciencia y obediencia salvaron a su familia y a los animales.',
    color: '#22d3ee',
    virtueOrTag: 'Virtud: Obediencia',
    unlockHint: 'Completa la historia de Noé en Palabra Viva',
    triggerStoryId: 'noah',
  },
  {
    id: 'bib_david',
    category: 'bible',
    title: 'David',
    subtitle: 'Un corazón valiente',
    fact: 'David era un joven pastor que confiaba en Dios antes que en su propia fuerza. Con fe firme y valentía protegió a su pueblo.',
    color: '#facc15',
    virtueOrTag: 'Virtud: Valentía',
    unlockHint: 'Completa la historia de David en Palabra Viva',
    triggerStoryId: 'david',
  },
  {
    id: 'bib_daniel',
    category: 'bible',
    title: 'Daniel',
    subtitle: 'Fiel en la oración',
    fact: 'Daniel oraba a Dios tres veces al día con gratitud y no dejó que el miedo cambiara su fidelidad. Dios lo cuidó en medio de la prueba.',
    color: '#a78bfa',
    virtueOrTag: 'Virtud: Fidelidad',
    unlockHint: 'Completa la historia de Daniel en Palabra Viva',
    triggerStoryId: 'daniel',
  },
  {
    id: 'bib_esther',
    category: 'bible',
    title: 'Ester',
    subtitle: 'Coraje para ayudar',
    fact: 'La reina Ester eligió hablar con sabiduría y valentía para defender a su pueblo cuando más la necesitaban.',
    color: '#f472b6',
    virtueOrTag: 'Virtud: Coraje',
    unlockHint: 'Completa la historia de Ester en Palabra Viva',
    triggerStoryId: 'esther',
  },
  {
    id: 'bib_samaritan',
    category: 'bible',
    title: 'El Buen Samaritano',
    subtitle: 'Amor en acción',
    fact: 'Jesús enseñó que nuestro prójimo es cualquier persona que necesita ayuda. Amar de verdad se demuestra con compasión y hechos concretos.',
    color: '#fb7185',
    virtueOrTag: 'Virtud: Compasión',
    unlockHint: 'Completa una misión en la Galaxia del Corazón',
    triggerGalaxy: 'moral',
  },

  // MUSIC THEORY (Illustrated colors & concepts)
  {
    id: 'mus_scale',
    category: 'music',
    title: 'Escalera de 7 Campanitas',
    subtitle: 'DO · RE · MI · FA · SOL · LA · SI',
    fact: 'Las 7 notas suben como una escalera de colores: desde el DO rojo (más grave) hasta el SI morado (más agudo). ¡Con ellas se crean casi todas las canciones!',
    color: '#ef4444',
    virtueOrTag: 'Notas',
    unlockHint: 'Disponible desde el inicio',
    alwaysUnlocked: true,
  },
  {
    id: 'mus_echo',
    category: 'music',
    title: 'El Oído Musical',
    subtitle: 'Escuchar antes de tocar',
    fact: 'Los grandes músicos primero escuchan la melodía en su mente y luego la repiten en orden. ¡Cada eco entrena tu memoria auditiva!',
    color: '#fb923c',
    virtueOrTag: 'Entrenamiento',
    unlockHint: 'Completa Planeta Eco de Campanitas',
    triggerPlanetId: 'music_echo',
  },
  {
    id: 'mus_chords',
    category: 'music',
    title: 'El Glue Celestial',
    subtitle: 'Notas amigas en acorde',
    fact: 'Cuando tocas DO, MI y SOL al mismo tiempo, las ondas de sonido se abrazan y forman un acorde alegre y brillante.',
    color: '#facc15',
    virtueOrTag: 'Armonía',
    unlockHint: 'Completa Planeta El Glue Celestial',
    triggerPlanetId: 'music_glue',
  },
  {
    id: 'mus_tension',
    category: 'music',
    title: 'Tensión y Casa (SOL → DO)',
    subtitle: 'El viaje y el descanso',
    fact: 'Algunas notas como SOL y SI sienten ganas de seguir caminando. Cuando regresan a DO, nuestro oído siente descanso, como llegar a casa.',
    color: '#38bdf8',
    virtueOrTag: 'Resolución',
    unlockHint: 'Completa Planeta Tensión y Casa',
    triggerPlanetId: 'music_tension',
  },
  {
    id: 'mus_modes',
    category: 'music',
    title: 'Sabores Musicales',
    subtitle: 'Jónico, Lidio, Mixolidio y Eólico',
    fact: 'Una misma melodía puede sonar alegre (Jónico), celestial (Lidio), épica (Mixolidio) o misteriosa (Eólico) cambiando solo algunas notas.',
    color: '#a855f7',
    virtueOrTag: 'Expresión',
    unlockHint: 'Completa Planeta El Tren de los Sabores',
    triggerPlanetId: 'music_modes',
  },
  {
    id: 'mus_rhythm',
    category: 'music',
    title: 'El Pulso Constante',
    subtitle: 'El latido de la canción',
    fact: 'El pulso musical es como el latido regular de tu corazón. Si mantienes el pulso parejo, toda la música fluye en armonía.',
    color: '#22c55e',
    virtueOrTag: 'Ritmo',
    unlockHint: 'Completa cualquier misión en Galaxia Sonora',
    triggerGalaxy: 'music',
  },
];

export function isKnowledgeCardUnlocked(card: KnowledgeCardDef, profile: Profile): boolean {
  if (card.alwaysUnlocked) return true;
  if (profile.unlockedKnowledgeIds?.includes(card.id)) return true;
  if (card.triggerPlanetId && (profile.planetProgress[card.triggerPlanetId] || 0) >= 50) return true;
  if (card.triggerStoryId && (profile.bibleProgress?.[card.triggerStoryId] || 0) > 0) return true;
  if (card.triggerGalaxy && (profile.skills[card.triggerGalaxy]?.correct || 0) >= 2) return true;
  return false;
}
