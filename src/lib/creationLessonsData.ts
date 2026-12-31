import { AgeStage } from '../types';

export type MasterLessonId = 'creation_master' | 'adam_eve_master' | 'noah_master';

export type CreationAnimalKey = 'leon' | 'elefante' | 'erizo' | 'cangrejo' | 'cocodrilo';
export type MixedAnimalKey = 'pez' | 'pajaro' | 'gato' | 'tiburon' | 'perro' | 'elefante' | 'estrella';

export interface BabySensoryItem {
  id: string;
  label: string;
  phrase: string;
  color: string;
  emojiHint: 'sun' | 'wave' | 'tree' | 'star' | 'bird' | 'lion' | 'heart' | 'rain' | 'ark' | 'rainbow';
}

export interface MasterLessonMeta {
  id: MasterLessonId;
  order: number;
  title: string;
  subtitle: string;
  scriptureRange: string;
  scene: 'creation' | 'eden' | 'noah';
  knowledgeCardId: string;
  knowledgeCardTitle: string;
  teachVerseRef: string;
  teachVerseText: string;
  teachPrayerText: string;
  teachStorySummary: string;
  dailyChallenge: string;
}

export const MASTER_BIBLE_LESSONS_META: MasterLessonMeta[] = [
  {
    id: 'creation_master',
    order: 1,
    title: 'La Creación — Génesis 1',
    subtitle: 'Lección multinivel (0–2, 3–5, 6–8, 9–12 y 13+ años)',
    scriptureRange: 'Génesis 1:1–2:3',
    scene: 'creation',
    knowledgeCardId: 'bib_creation_7days',
    knowledgeCardTitle: 'Los 7 Días de la Creación',
    teachVerseRef: 'Génesis 1:1',
    teachVerseText: 'En el principio creó Dios los cielos y la tierra.',
    teachPrayerText: 'Papá Dios, gracias por crear la luz, los animales y a mi familia.',
    teachStorySummary:
      'Antes del comienzo de los tiempos solo existía Dios. Con el poder de su Palabra creó la luz, el cielo, el mar, la tierra con plantas, el sol, la luna, las estrellas, los peces, las aves, los animales y a las personas. Al terminar, vio que todo era bueno en gran manera y descansó el séptimo día.',
    dailyChallenge:
      'Sal hoy con tu familia a mirar el cielo, una planta o un animalito, y den gracias juntos a Dios por tres cosas que Él creó.',
  },
  {
    id: 'adam_eve_master',
    order: 2,
    title: 'Adán y Eva — Génesis 1:26–2:25',
    subtitle: 'Lección multinivel (0–2, 3–5, 6–8, 9–12 y 13+ años)',
    scriptureRange: 'Génesis 1:26–2:25',
    scene: 'eden',
    knowledgeCardId: 'bib_adam_eve_image',
    knowledgeCardTitle: 'Adán y Eva: Imagen de Dios',
    teachVerseRef: 'Génesis 1:27',
    teachVerseText:
      'Y creó Dios al hombre a su imagen, a imagen de Dios lo creó; varón y hembra los creó.',
    teachPrayerText:
      'Gracias, Dios, por hacerme único y especial, por mi boca para hablar, mis oídos para escuchar y mis ojos para ver tu amor.',
    teachStorySummary:
      'Dios guardó su obra más especial para el final: formó a Adán del polvo de la tierra, sopló en él aliento de vida y creó a Eva como su compañera idónea. Los colocó en el jardín del Edén con el propósito de cuidarlo y disfrutar de la amistad con Dios y el compañerismo mutuo.',
    dailyChallenge:
      'Hoy dile algo amable a una persona de tu familia y agradécele a Dios por la manera especial en que te creó.',
  },
  {
    id: 'noah_master',
    order: 3,
    title: 'El Arca de Noé — Génesis 6–7',
    subtitle: 'Lección multinivel (0–2, 3–5, 6–8, 9–12 y 13+ años)',
    scriptureRange: 'Génesis 6:5–7:24',
    scene: 'noah',
    knowledgeCardId: 'bib_noah_ark_master',
    knowledgeCardTitle: 'El Arca de Noé y la Obediencia',
    teachVerseRef: 'Génesis 6:8',
    teachVerseText: 'Pero Noé halló gracia ante los ojos de Jehová.',
    teachPrayerText:
      'Gracias, Dios, porque siempre cumples tus promesas y me ayudas a obedecerte aun cuando sea difícil.',
    teachStorySummary:
      'En medio de un mundo lleno de maldad, Noé amaba a Dios y obedeció sus instrucciones exactas al construir un arca enorme. Dios guardó a salvo a Noé, a su familia y a los animales de dos en dos durante el diluvio, y al final envió la paz como recordatorio de su misericordia y fidelidad.',
    dailyChallenge:
      'Termina hoy una tarea importante completa y con buena actitud, recordando que obedecer en lo pequeño honra a Dios.',
  },
];

export interface StoryCard {
  badge: string;
  title: string;
  text: string;
  accent: string;
}

export interface WordSearchWord {
  word: string;
  display: string;
  startRow: number;
  startCol: number;
  dRow: number;
  dCol: number;
}

export const CREATION_WORD_SEARCH_GRID: string[][] = [
  ['E', 'S', 'T', 'R', 'E', 'L', 'L', 'A', 'S', 'D'],
  ['M', 'O', 'P', 'N', 'C', 'V', 'F', 'R', 'T', 'A'],
  ['A', 'A', 'N', 'I', 'M', 'A', 'L', 'E', 'S', 'G'],
  ['R', 'D', 'F', 'J', 'K', 'P', 'M', 'N', 'V', 'U'],
  ['B', 'H', 'T', 'I', 'E', 'R', 'R', 'A', 'C', 'A'],
  ['O', 'K', 'S', 'W', 'Q', 'Y', 'P', 'D', 'M', 'N'],
  ['L', 'V', 'C', 'I', 'E', 'L', 'O', 'R', 'F', 'L'],
  ['E', 'N', 'M', 'P', 'T', 'A', 'S', 'V', 'G', 'U'],
  ['S', 'Q', 'D', 'B', 'U', 'E', 'N', 'O', 'H', 'Z'],
  ['F', 'J', 'R', 'K', 'M', 'P', 'V', 'Y', 'C', 'S'],
];

export const CREATION_WORD_SEARCH_WORDS: WordSearchWord[] = [
  { word: 'ESTRELLAS', display: 'ESTRELLAS', startRow: 0, startCol: 0, dRow: 0, dCol: 1 },
  { word: 'ANIMALES', display: 'ANIMALES', startRow: 2, startCol: 1, dRow: 0, dCol: 1 },
  { word: 'ARBOLES', display: 'ÁRBOLES', startRow: 2, startCol: 0, dRow: 1, dCol: 0 },
  { word: 'TIERRA', display: 'TIERRA', startRow: 4, startCol: 2, dRow: 0, dCol: 1 },
  { word: 'CIELO', display: 'CIELO', startRow: 6, startCol: 2, dRow: 0, dCol: 1 },
  { word: 'BUENO', display: 'BUENO', startRow: 8, startCol: 3, dRow: 0, dCol: 1 },
  { word: 'AGUA', display: 'AGUA', startRow: 1, startCol: 9, dRow: 1, dCol: 0 },
  { word: 'LUZ', display: 'LUZ', startRow: 6, startCol: 9, dRow: 1, dCol: 0 },
];

export const NOAH_WORD_SEARCH_GRID: string[][] = [
  ['B', 'M', 'A', 'R', 'T', 'I', 'L', 'L', 'O', 'K'],
  ['F', 'Q', 'D', 'W', 'V', 'G', 'P', 'N', 'T', 'L'],
  ['M', 'A', 'D', 'E', 'R', 'A', 'J', 'C', 'Y', 'L'],
  ['K', 'G', 'B', 'T', 'F', 'N', 'Q', 'Z', 'S', 'U'],
  ['N', 'D', 'S', 'I', 'E', 'R', 'R', 'A', 'P', 'V'],
  ['O', 'J', 'L', 'K', 'G', 'B', 'T', 'M', 'F', 'I'],
  ['E', 'H', 'A', 'C', 'H', 'A', 'D', 'V', 'W', 'A'],
  ['T', 'Q', 'Y', 'Z', 'B', 'N', 'F', 'K', 'G', 'M'],
  ['P', 'A', 'R', 'E', 'S', 'D', 'L', 'V', 'J', 'C'],
  ['W', 'B', 'K', 'T', 'G', 'A', 'R', 'C', 'A', 'N'],
];

export const NOAH_WORD_SEARCH_WORDS: WordSearchWord[] = [
  { word: 'MARTILLO', display: 'MARTILLO', startRow: 0, startCol: 1, dRow: 0, dCol: 1 },
  { word: 'MADERA', display: 'MADERA', startRow: 2, startCol: 0, dRow: 0, dCol: 1 },
  { word: 'SIERRA', display: 'SIERRA', startRow: 4, startCol: 2, dRow: 0, dCol: 1 },
  { word: 'LLUVIA', display: 'LLUVIA', startRow: 1, startCol: 9, dRow: 1, dCol: 0 },
  { word: 'HACHA', display: 'HACHA', startRow: 6, startCol: 1, dRow: 0, dCol: 1 },
  { word: 'PARES', display: 'PARES', startRow: 8, startCol: 0, dRow: 0, dCol: 1 },
  { word: 'ARCA', display: 'ARCA', startRow: 9, startCol: 5, dRow: 0, dCol: 1 },
  { word: 'NOE', display: 'NOÉ', startRow: 4, startCol: 0, dRow: 1, dCol: 0 },
];

export const BABY_SENSORY_ITEMS: Record<MasterLessonId, BabySensoryItem[]> = {
  creation_master: [
    { id: 'c_luz', label: 'Luz', phrase: '¡Dios dijo: Sea la luz! ¡Qué brillante!', color: '#facc15', emojiHint: 'sun' },
    { id: 'c_mar', label: 'Mar', phrase: '¡Splash! Dios hizo el cielo azul y el mar.', color: '#38bdf8', emojiHint: 'wave' },
    { id: 'c_arbol', label: 'Árbol', phrase: 'Dios hizo las plantas verdes y las flores.', color: '#34d399', emojiHint: 'tree' },
    { id: 'c_estrella', label: 'Estrella', phrase: '¡Brilla, brilla la estrella en la noche!', color: '#a78bfa', emojiHint: 'star' },
    { id: 'c_ave', label: 'Pájaro', phrase: '¡Pío, pío! Los pájaros vuelan en el cielo.', color: '#fb7185', emojiHint: 'bird' },
    { id: 'c_leon', label: 'León', phrase: '¡Grrr! Dios hizo los animales y te hizo a ti.', color: '#fb923c', emojiHint: 'lion' },
  ],
  adam_eve_master: [
    { id: 'a_dios', label: 'Dios me ama', phrase: '¡Gracias, Dios, por hacerme tan especial!', color: '#facc15', emojiHint: 'heart' },
    { id: 'a_jardin', label: 'Jardín', phrase: 'Dios hizo un jardín bonito lleno de flores.', color: '#34d399', emojiHint: 'tree' },
    { id: 'a_rio', label: 'Agüita', phrase: 'El río canta suave: glu, glu, glu.', color: '#38bdf8', emojiHint: 'wave' },
    { id: 'a_sol', label: 'Sol tibio', phrase: 'El sol calienta a Adán y a Eva.', color: '#fb923c', emojiHint: 'sun' },
    { id: 'a_pajarito', label: 'Canto', phrase: '¡Pío, pío! Con mis oídos escucho cantar.', color: '#f472b6', emojiHint: 'bird' },
    { id: 'a_amigo', label: 'Familia', phrase: 'Dios nos dio familia para abrazar y amar.', color: '#a78bfa', emojiHint: 'star' },
  ],
  noah_master: [
    { id: 'n_arca', label: 'Arca', phrase: '¡Toc, toc! Noé hizo un barco muy grande.', color: '#fb923c', emojiHint: 'ark' },
    { id: 'n_lluvia', label: 'Lluvia', phrase: '¡Plic, plac, plic, plac! Cae la lluvia suave.', color: '#38bdf8', emojiHint: 'rain' },
    { id: 'n_paloma', label: 'Paloma', phrase: '¡Flap, flap! La paloma trae paz y una hojita.', color: '#e2e8f0', emojiHint: 'bird' },
    { id: 'n_arcoiris', label: 'Arcoíris', phrase: '¡Colores en el cielo! Dios cumple sus promesas.', color: '#f472b6', emojiHint: 'rainbow' },
    { id: 'n_leon', label: 'Dos leones', phrase: 'Uno y dos leones entran al arca. ¡Grrr!', color: '#facc15', emojiHint: 'lion' },
    { id: 'n_agua', label: 'Olas', phrase: 'El arca flota a salvo sobre el agua.', color: '#34d399', emojiHint: 'wave' },
  ],
};

/* =====================================================================
   LECCIÓN 1 — LA CREACIÓN (Génesis 1)
   ===================================================================== */

export const CREATION_NARRATIVE: Record<
  AgeStage,
  {
    title: string;
    subtitle: string;
    verseRef: string;
    verseText: string;
    prayer?: string;
    background?: string;
    cards: StoryCard[];
  }
> = {
  bebes: {
    title: 'La Creación — Dios hizo todo',
    subtitle: 'Modo visual y sensorial (0–2 años)',
    verseRef: 'Génesis 1:1',
    verseText: 'En el principio creó Dios los cielos y la tierra.',
    cards: [],
  },
  inicial: {
    title: 'Dios hizo todo',
    subtitle: 'Historia ilustrada paso a paso (3–5 años)',
    verseRef: 'Génesis 1:1',
    verseText: 'En el principio creó Dios los cielos y la tierra.',
    prayer: 'Papá Dios, gracias por crear la luz, los animales y a mi familia.',
    cards: [
      {
        badge: 'Antes del principio',
        title: 'Solo oscuridad y Dios',
        text: 'Antes del comienzo de los tiempos, no había nada: ni juguetes, ni libros, ni parques. Solo había oscuridad, y Dios ya estaba allí.',
        accent: '#818cf8',
      },
      {
        badge: 'Día 1',
        title: 'La luz: día y noche',
        text: 'Dios habló con su voz poderosa y dijo: “Sea la luz”. ¡Y apareció la luz! Así separó el día y la noche.',
        accent: '#facc15',
      },
      {
        badge: 'Día 2',
        title: 'El cielo y el mar',
        text: 'El segundo día, Dios separó las aguas de arriba y las de abajo. Hizo el cielo azul con nubes suaves y el gran mar.',
        accent: '#38bdf8',
      },
      {
        badge: 'Día 3',
        title: 'Tierra seca, plantas y árboles',
        text: 'Dios juntó las aguas y apareció la tierra seca. Luego hizo brotar pasto verde, flores de colores y árboles con frutas.',
        accent: '#34d399',
      },
      {
        badge: 'Día 4',
        title: 'Sol, luna y estrellas',
        text: 'Dios puso el sol para brillar de día, la luna para alumbrar de noche y muchísimas estrellas titilando en el cielo.',
        accent: '#fb923c',
      },
      {
        badge: 'Día 5',
        title: 'Peces y pájaros',
        text: 'Dios llenó el mar de peces de colores, cangrejos y delfines, y llenó el cielo de pájaros que vuelan y cantan.',
        accent: '#22d3ee',
      },
      {
        badge: 'Día 6',
        title: 'Animales y personas a su imagen',
        text: 'Dios creó al león, al elefante, al cocodrilo, al erizo y a todos los animales. Al final creó a las personas a su imagen.',
        accent: '#f472b6',
      },
      {
        badge: 'Día 7',
        title: 'Descanso y alegría',
        text: 'Al séptimo día, Dios descansó de su obra. Miró todo lo que había hecho y dijo: “¡Es muy bueno!”.',
        accent: '#a78bfa',
      },
    ],
  },
  primaria_baja: {
    title: 'Un mundo maravilloso y ordenado',
    subtitle: 'El poder de la Palabra y el cuidado de la Creación (6–8 años)',
    verseRef: 'Génesis 1:1',
    verseText: 'En el principio creó Dios los cielos y la tierra.',
    prayer: 'Señor, gracias por el orden y la belleza de tu creación. Ayúdame a cuidarla cada día.',
    cards: [
      {
        badge: 'Día 1 · La Palabra crea',
        title: 'Luz en medio de la oscuridad',
        text: 'Dios no necesitó herramientas para crear: habló y todo cobró vida. En el Día 1 creó la luz y la separó de las tinieblas, llamando a la luz “día” y a la oscuridad “noche”.',
        accent: '#facc15',
      },
      {
        badge: 'Día 2 · Orden en las alturas',
        title: 'El firmamento y los océanos',
        text: 'Con sabiduría y orden, Dios creó el cielo para separar las aguas de arriba (las nubes) de las aguas de abajo (los mares). Todo quedó listo para la vida.',
        accent: '#38bdf8',
      },
      {
        badge: 'Día 3 · Cada semilla según su especie',
        title: 'Continentes, vegetación y frutos',
        text: 'Dios reunió el agua y formó la tierra seca. Después ordenó que nacieran plantas y árboles con semillas: cada semilla produce frutos según su propia especie.',
        accent: '#34d399',
      },
      {
        badge: 'Día 4 · Reloj celestial',
        title: 'El sol, la luna y las estrellas',
        text: 'Dios colocó grandes lumbreras en el cielo para alumbrar la tierra y ayudarnos a medir los días, las estaciones y los años con exactitud.',
        accent: '#fb923c',
      },
      {
        badge: 'Día 5 · Vida en el agua y el aire',
        title: 'Peces, cangrejos y aves',
        text: 'Dios bendijo a los animales marinos y a las aves para que se multiplicaran y llenaran los océanos y los cielos con su canto y movimiento.',
        accent: '#22d3ee',
      },
      {
        badge: 'Día 6 · Mayordomía y propósito',
        title: 'Animales terrestres y la humanidad',
        text: 'Dios creó a los animales de la tierra y luego formó a las personas a su imagen, encargándoles cuidar con amor y responsabilidad toda la creación.',
        accent: '#f472b6',
      },
      {
        badge: 'Día 7 · El séptimo día',
        title: 'Dios descansó y bendijo',
        text: 'Al ver que toda su obra era buena en gran manera, Dios terminó y descansó el séptimo día, enseñándonos el valor de detenernos para agradecer y descansar.',
        accent: '#a78bfa',
      },
    ],
  },
  primaria_alta: {
    title: 'Génesis 1 y los Atributos de Dios',
    subtitle: 'Estudio guiado sobre quién es nuestro Creador (9–12 años)',
    verseRef: 'Génesis 1:1',
    verseText: 'En el principio creó Dios los cielos y la tierra.',
    prayer:
      'Dios eterno, justo e inmutable, gracias porque puedo confiar en Ti como el Creador sabio y bueno de todo lo que existe.',
    cards: [
      {
        badge: '1 · Naturaleza Eterna',
        title: 'Dios no tiene principio ni fin',
        text: 'Génesis 1:1 declara que antes de que existiera el tiempo, Dios ya existía. Como enseña Salmo 90:2, “desde el siglo y hasta el siglo, tú eres Dios”. Él no fue creado: Él es eterno.',
        accent: '#38bdf8',
      },
      {
        badge: '2 · La Trinidad en la Creación',
        title: 'Padre, Hijo y Espíritu Santo obrando juntos',
        text: 'En Génesis 1:1–2 vemos al Padre creando y al Espíritu de Dios moviéndose sobre las aguas. En Génesis 1:26 Dios dice “Hagamos al hombre a nuestra imagen”, y Juan 1:1–3 confirma que el Hijo también creó todas las cosas.',
        accent: '#a78bfa',
      },
      {
        badge: '3 · Todo lo que Dios hace es Bueno',
        title: 'Bondad y misericordia en su obra',
        text: 'Seis veces Dios evalúa su obra como buena, y al concluir declara en Génesis 1:31 que era “bueno en gran manera”. Salmo 103:8 recuerda que Dios es clemente, misericordioso y grande en bondad.',
        accent: '#34d399',
      },
      {
        badge: '4 · Atributos de Grandeza',
        title: 'Omnipotente, Omnisciente y Omnipresente',
        text: 'Dios es Omnipotente (todo lo puede), Omnisciente (todo lo sabe) y Omnipresente (está en todo lugar). El Salmo 139:7–12 afirma que no hay lugar ni oscuridad donde Él no nos vea y nos sostenga.',
        accent: '#facc15',
      },
    ],
  },
  adolescentes: {
    title: 'Génesis 1 — Teología de la Creación',
    subtitle: 'Contexto profundo, atributos divinos y reflexión crítica (13+ años)',
    verseRef: 'Génesis 1:1',
    verseText: 'En el principio creó Dios los cielos y la tierra.',
    background:
      'Génesis 1 abre toda la Biblia respondiendo las preguntas más profundas de la existencia humana: ¿Quién creó el universo? ¿Tiene propósito mi vida? ¿Es confiable Dios? Frente a los mitos antiguos llenos de caos, la Escritura presenta a un solo Dios eterno, soberano y bueno.',
    prayer:
      'Señor eterno, afirma mi identidad en el hecho de que no soy fruto del azar, sino obra intencional de Tu sabiduría, amor y propósito.',
    cards: [
      {
        badge: '1 · Autoexistencia y eternidad',
        title: 'Dios precede al tiempo, la materia y el espacio',
        text: 'En Salmo 90:2 se declara que Dios existe desde antes de que nacieran los montes. El verbo hebreo “bará” (crear) en Génesis 1:1 se reserva en la Biblia exclusivamente para la obra soberana de Dios creando orden de la nada.',
        accent: '#38bdf8',
      },
      {
        badge: '2 · Unidad en la Trinidad',
        title: 'Relación perfecta antes de la existencia humana',
        text: 'El plural “Hagamos” (Génesis 1:26), junto con el Espíritu sobre las aguas (1:2) y el Verbo en Juan 1:1–3 y Colosenses 1:16, muestran que el Padre, el Hijo y el Espíritu Santo participaron en perfecta armonía en la creación.',
        accent: '#a78bfa',
      },
      {
        badge: '3 · Bondad ontológica y propósito',
        title: 'La creación refleja el carácter santo de Dios',
        text: 'Génesis 1:31 concluye con “bueno en gran manera”. El mal no es parte del diseño original de Dios. Por eso cuidar la vida, buscar la justicia y defender la dignidad humana son respuestas teológicas al diseño del Creador.',
        accent: '#34d399',
      },
      {
        badge: '4 · Omnipotencia, omnisciencia y omnipresencia',
        title: 'Implicaciones prácticas para la ansiedad y la fe',
        text: 'Si Dios es inmutable (Malaquías 3:6), justo (Salmo 145:17), amor (1 Juan 4:8) y está presente en todo lugar (Salmo 139:7–12), entonces ninguna incertidumbre ni cultura cambiante puede invalidar su propósito contigo.',
        accent: '#facc15',
      },
    ],
  },
};

/* =====================================================================
   LECCIÓN 2 — ADÁN Y EVA (Génesis 1:26–2:25)
   ===================================================================== */

export const ADAM_EVE_NARRATIVE: Record<
  AgeStage,
  {
    title: string;
    subtitle: string;
    verseRef: string;
    verseText: string;
    prayer?: string;
    background?: string;
    cards: StoryCard[];
  }
> = {
  bebes: {
    title: 'Adán y Eva — Dios me hizo',
    subtitle: 'Modo visual y sensorial (0–2 años)',
    verseRef: 'Génesis 1:27',
    verseText: 'Y creó Dios al hombre a su imagen, a imagen de Dios lo creó.',
    cards: [],
  },
  inicial: {
    title: 'Dios me hizo',
    subtitle: 'Una historia llena de ternura sobre Adán y Eva (3–5 años)',
    verseRef: 'Génesis 1:27',
    verseText: 'Y creó Dios al hombre a su imagen, a imagen de Dios lo creó.',
    prayer:
      'Señalo al cielo: ¡Gracias, Dios! Me señalo a mí: por hacerme especial. Toco mi boca para hablar, mis oídos para escuchar y mis ojos para ver tu amor.',
    cards: [
      {
        badge: 'Lo mejor para el final',
        title: 'Polvo de la tierra',
        text: 'Dios guardó su mejor creación para el final. Después de crear todo con solo hablar, formó a Adán del polvo de la tierra.',
        accent: '#fb923c',
      },
      {
        badge: 'Aliento de vida',
        title: 'Dios sopló vida en Adán',
        text: 'Con muchísimo cuidado, Dios sopló sobre Adán y le dio vida. ¡Adán abrió los ojos y miró el mundo hermoso!',
        accent: '#38bdf8',
      },
      {
        badge: 'Una ayudante',
        title: 'Dios creó a Eva',
        text: 'Dios también formó a Eva como la compañera especial de Adán y le dio vida. Juntos no estaban solos.',
        accent: '#f472b6',
      },
      {
        badge: 'El hermoso jardín',
        title: 'Caminar y hablar con Dios',
        text: 'Dios los puso en un jardín precioso lleno de árboles y flores. A Dios le encantaba caminar y hablar con ellos allí.',
        accent: '#34d399',
      },
    ],
  },
  primaria_baja: {
    title: 'Hechos a imagen de Dios',
    subtitle: 'Adán nombra los animales, cuida el jardín y recibe una compañera (6–8 años)',
    verseRef: 'Génesis 1:27',
    verseText:
      'Y creó Dios al hombre a su imagen, a imagen de Dios lo creó; varón y hembra los creó.',
    prayer: 'Gracias, Dios, porque soy tu obra especial. Ayúdame a cuidar tu jardín y ser un buen amigo.',
    cards: [
      {
        badge: 'Día 6 · Polvo y aliento',
        title: 'Un toque personal del Creador',
        text: 'A diferencia del resto de la creación, Dios moldeó a Adán con sus manos usando polvo de la tierra y sopló en su nariz aliento de vida.',
        accent: '#fb923c',
      },
      {
        badge: 'Responsabilidad',
        title: 'El jardín del Edén y los animales',
        text: 'Dios llevó los animales ante Adán para que les pusiera nombre y le encargó cultivar y cuidar con amor el hermoso jardín.',
        accent: '#34d399',
      },
      {
        badge: 'Compañía',
        title: '“No es bueno que el hombre esté solo”',
        text: 'Ningún animal era un compañero igual a Adán. Por eso Dios formó a Eva para que ambos se ayudaran y disfrutaran juntos de la creación.',
        accent: '#f472b6',
      },
      {
        badge: 'Imagen de Dios',
        title: 'Cada persona tiene gran valor',
        text: 'La Biblia enseña que Dios hizo a varón y hembra a su imagen. Eso significa que tú, tu familia y cada persona son muy valiosos para Él.',
        accent: '#facc15',
      },
    ],
  },
  primaria_alta: {
    title: 'Adán y Eva: propósito y compañerismo',
    subtitle: 'Cuatro verdades para comprender nuestra identidad (9–12 años)',
    verseRef: 'Génesis 2:7',
    verseText:
      'Entonces Jehová Dios formó al hombre del polvo de la tierra, y sopló en su nariz aliento de vida, y fue el hombre un ser viviente.',
    prayer:
      'Señor, gracias por darme propósito y por las personas que me acompañan. Enséñame a elegir buenas amistades que me acerquen a Ti.',
    cards: [
      {
        badge: '1 · Hechos a imagen de Dios',
        title: 'Semejanza e identidad',
        text: 'En Génesis 1:26–27 Dios nos creó a su imagen. Podemos pensar, sentir, crear, decidir con responsabilidad y amar porque reflejamos parte de su carácter.',
        accent: '#38bdf8',
      },
      {
        badge: '2 · Como Dios, pero no igual a Dios',
        title: 'Dependemos del Creador',
        text: 'Génesis 2:7 nos recuerda que fuimos formados del polvo y vivimos gracias al aliento que Dios nos dio. Somos especiales, pero no omnipotentes ni eternos como Él.',
        accent: '#a78bfa',
      },
      {
        badge: '3 · Hechos con un propósito',
        title: 'Cuidar y servir con sentido',
        text: 'Dios puso a Adán en el Edén para labrarlo y guardarlo (Génesis 2:15). El trabajo, el estudio y el servicio existen para honrar a Dios y bendecir a los demás.',
        accent: '#34d399',
      },
      {
        badge: '4 · Hechos para el compañerismo',
        title: 'Mejores juntos',
        text: 'En Génesis 2:18 Dios dijo: “No es bueno que el hombre esté solo”. Necesitamos buenas amistades y familia que nos animen, corrijan con amor y caminen con nosotros.',
        accent: '#facc15',
      },
    ],
  },
  adolescentes: {
    title: 'Adán y Eva — Identidad, propósito y comunidad',
    subtitle: 'Análisis bíblico y discernimiento para jóvenes (13+ años)',
    verseRef: 'Génesis 2:7',
    verseText:
      'Entonces Jehová Dios formó al hombre del polvo de la tierra, y sopló en su nariz aliento de vida, y fue el hombre un ser viviente.',
    background:
      'En una época donde las redes sociales suelen medir el valor por popularidad o apariencia, Génesis 1:26–2:25 establece un fundamento firme: tu dignidad proviene de ser portador de la imagen de Dios (Imago Dei), y tu plenitud florece en el propósito y la comunidad sana.',
    prayer:
      'Padre, ayúdame a valorar mi vida y la de los demás según Tu diseño, a servir con propósito y a elegir amistades que fortalezcan mi fe.',
    cards: [
      {
        badge: '1 · Imago Dei — Valor intrínseco',
        title: 'Dignidad que no depende del rendimiento',
        text: 'Ni la fama ni el éxito determinan cuánto vales. Al crearnos a su imagen (Génesis 1:26–27), Dios otorgó dignidad moral y espiritual a toda persona sin distinción.',
        accent: '#38bdf8',
      },
      {
        badge: '2 · Humildad criatural',
        title: 'Semejantes a Dios, nunca dioses',
        text: 'Formados del polvo y sostenidos por el aliento de vida (Génesis 2:7), somos llamados a vivir en humilde dependencia del Creador, reconociendo nuestros límites con sabiduría.',
        accent: '#a78bfa',
      },
      {
        badge: '3 · Vocación y mayordomía',
        title: 'El trabajo existió antes de la caída',
        text: 'Dios encargó a Adán labrar y guardar el huerto (Génesis 2:15). El estudio, el talento y la vocación son formas de reflejar el orden y la creatividad de Dios.',
        accent: '#34d399',
      },
      {
        badge: '4 · Diseño comunitario y discernimiento de amistades',
        title: 'No fuimos hechos para aislarnos',
        text: 'Proverbios 27:17, Eclesiastés 4:9–12 y 1 Corintios 15:33 enseñan que las relaciones nos moldean: debemos cultivar amistades que nos acerquen a Jesús y nos edifiquen mutuamente.',
        accent: '#facc15',
      },
    ],
  },
};

/* =====================================================================
   LECCIÓN 3 — EL ARCA DE NOÉ (Génesis 6–7)
   ===================================================================== */

export const NOAH_NARRATIVE: Record<
  AgeStage,
  {
    title: string;
    subtitle: string;
    verseRef: string;
    verseText: string;
    prayer?: string;
    background?: string;
    cards: StoryCard[];
  }
> = {
  bebes: {
    title: 'El Arca de Noé — Génesis 6–7',
    subtitle: 'Modo visual y sensorial (0–2 años)',
    verseRef: 'Génesis 6:8',
    verseText: 'Pero Noé halló gracia ante los ojos de Jehová.',
    cards: [],
  },
  inicial: {
    title: 'El Arca de Noé',
    subtitle: 'Historia de obediencia y cuidado de Dios (3–5 años)',
    verseRef: 'Génesis 6:22',
    verseText: 'Y lo hizo así Noé; hizo conforme a todo lo que Dios le mandó.',
    prayer: 'Gracias, Dios, por cuidar a Noé, a su familia y a los animales. Ayúdame a obedecerte siempre.',
    cards: [
      {
        badge: '1 · Un hombre bueno',
        title: 'Noé amaba a Dios',
        text: 'Hace mucho tiempo la gente hacía cosas malas y Dios estaba triste. Pero Noé amaba a Dios y siempre hacía el bien.',
        accent: '#facc15',
      },
      {
        badge: '2 · El gran barco',
        title: 'Construir el arca',
        text: 'Dios le dijo a Noé que construyera un arca enorme de madera. Noé obedeció y siguió todas las instrucciones de Dios.',
        accent: '#fb923c',
      },
      {
        badge: '3 · De dos en dos',
        title: 'Animales y familia a salvo',
        text: 'Noé llevó comida y entraron su familia y una pareja de cada animal terrestre y de las aves. Luego Dios mismo cerró la puerta.',
        accent: '#34d399',
      },
      {
        badge: '4 · A salvo sobre el agua',
        title: '40 días y 40 noches',
        text: 'Llovió durante 40 días y 40 noches. El mundo se llenó de agua, pero Dios mantuvo a salvo a todos dentro del arca.',
        accent: '#38bdf8',
      },
    ],
  },
  primaria_baja: {
    title: 'Obediencia, justicia y salvación',
    subtitle: 'El arca y el corazón de Noé (6–8 años)',
    verseRef: 'Génesis 6:20–21',
    verseText:
      'Recoge además toda clase de alimento, y almacénalo, para que a ti y a ellos les sirva de comida.',
    prayer:
      'Señor, perdóname cuando me equivoco y dame un corazón obediente, honesto y valiente como el de Noé.',
    cards: [
      {
        badge: 'Dios toma el pecado en serio',
        title: 'Un mundo lleno de violencia',
        text: 'Muchos años después de la creación, la gente olvidó a Dios y dañaba a los demás. Eso entristeció mucho al Señor, porque Él es justo y santo.',
        accent: '#fb7185',
      },
      {
        badge: 'Un hombre justo',
        title: 'Noé halló gracia ante Dios',
        text: 'Noé era honesto, responsable y amado por Dios. Aunque todos hacían lo malo, Noé eligió caminar con el Señor junto a sus hijos Sem, Cam y Jafet.',
        accent: '#facc15',
      },
      {
        badge: 'Instrucciones precisas',
        title: 'Madera, brea y esfuerzo',
        text: 'Dios le dio medidas exactas para el arca. Durante años Noé trabajó duro, obedeció en todo y almacenó alimento para su familia y los animales.',
        accent: '#fb923c',
      },
      {
        badge: 'Dios provee salvación',
        title: 'La puerta cerrada por Dios',
        text: 'Al entrar todos, Dios cerró la puerta. Llovió cuarenta días y cuarenta noches, y el arca flotó segura. Cuando nos arrepentimos (1 Juan 1:9), Dios nos perdona y cuida.',
        accent: '#38bdf8',
      },
    ],
  },
  primaria_alta: {
    title: 'El Arca de Noé — Justicia y misericordia',
    subtitle: 'Cuatro pilares de Génesis 6–7 (9–12 años)',
    verseRef: 'Génesis 6:8',
    verseText: 'Pero Noé halló gracia ante los ojos de Jehová.',
    prayer:
      'Padre fiel, gracias por ser justo y misericordioso. Enséñame a confiar en Tu Palabra y a ser valiente cuando otros no creen.',
    cards: [
      {
        badge: '1 · El pecado debe ser juzgado',
        title: 'Génesis 6:5 — La justicia santa de Dios',
        text: 'Dios vio que la maldad humana era muy grande y que los pensamientos de la gente se inclinaban al mal. Como Dios es santo y justo, no ignora la violencia ni la corrupción.',
        accent: '#fb7185',
      },
      {
        badge: '2 · Dios es misericordioso y salva',
        title: 'Génesis 6:18–19 — Un camino de refugio',
        text: 'En medio del juicio, Dios advirtió con paciencia y dio un medio de salvación en el arca. Hoy Jesús es nuestro refugio seguro de salvación (Juan 10:9; Efesios 2:8–9).',
        accent: '#34d399',
      },
      {
        badge: '3 · Obedecer aun cuando sea difícil',
        title: 'Génesis 6:22 — Perseverancia sin rendirse',
        text: 'Construir un arca de 300 codos de largo, 50 de ancho y 30 de alto tomó años de esfuerzo y fe en algo nunca visto (Hebreos 11:7). Noé obedeció completo.',
        accent: '#fb923c',
      },
      {
        badge: '4 · Dios siempre cumple lo que dice',
        title: 'Génesis 7:11–12 — Fidelidad perfecta',
        text: 'Pasaron años antes de que llegara la lluvia, pero tal como Dios anunció, el diluvio llegó y el arca resistió. Dios es paciente, pero siempre cumple Su Palabra.',
        accent: '#38bdf8',
      },
    ],
  },
  adolescentes: {
    title: 'El Arca de Noé — Juicio, gracia y fidelidad',
    subtitle: 'Estudio profundo de Génesis 6–7 para jóvenes (13+ años)',
    verseRef: 'Génesis 6:8',
    verseText: 'Pero Noé halló gracia ante los ojos de Jehová.',
    background:
      'Génesis 5 presenta el linaje desde Set hasta Noé. En Génesis 6, el relato nos enfrenta a la realidad del pecado humano y, al mismo tiempo, a la gracia paciente de Dios. Esta historia muestra cómo conviven la justicia perfecta de Dios y Su misericordia que provee un camino de salvación.',
    prayer:
      'Señor, dame convicciones firmes como Noé para mantenerme fiel aunque la cultura se burle, y ayúdame a señalar con amor hacia Jesús como el único camino seguro.',
    cards: [
      {
        badge: '1 · El pecado y la maldad deben ser juzgados',
        title: 'Génesis 6:5 · Romanos 3:23 · Salmo 89:14',
        text: 'El pecado no es un error menor: destruye relaciones, familias y sociedades. Dios debe juzgar la maldad porque justicia y juicio son el fundamento de su trono.',
        accent: '#fb7185',
      },
      {
        badge: '2 · Dios es misericordioso y provee salvación',
        title: 'Génesis 6:18–19 · 1 Pedro 3:20 · Efesios 2:8–9',
        text: 'Dios esperó pacientemente mientras el arca se construía, ofreciendo advertencia y refugio. Así como entrar al arca salvó del diluvio, confiar en Jesús (Juan 10:9) nos da vida eterna por gracia.',
        accent: '#34d399',
      },
      {
        badge: '3 · Obediencia costosa en medio de una cultura contraria',
        title: 'Génesis 6:22 · Hebreos 11:7',
        text: 'Noé obedeció con exactitud aunque otros se burlaran y la lluvia nunca hubiera caído antes (Génesis 2:6). La fe genuina actúa conforme a la Palabra de Dios, no conforme a la presión del grupo.',
        accent: '#fb923c',
      },
      {
        badge: '4 · Dios siempre hace lo que dice',
        title: 'Génesis 7:11–12 · 2 Pedro 3:9',
        text: 'La tardanza no significa incumplimiento, sino paciencia divina para que todos se arrepientan. La historia de Noé nos anima a vivir con integridad mientras esperamos el regreso fiel de Cristo.',
        accent: '#38bdf8',
      },
    ],
  },
};

/* =====================================================================
   DATOS DE JUEGOS — LA CREACIÓN & ADÁN Y EVA
   ===================================================================== */

export interface DayClassifyItem {
  id: string;
  label: string;
  detail: string;
  day: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  iconKey: 'luz' | 'nubes' | 'arbol' | 'sol' | 'pez' | 'leon' | 'descanso';
}

export const CREATION_DAY_CLASSIFY_ITEMS: DayClassifyItem[] = [
  { id: 'd1', label: 'Luz (día y noche)', detail: 'Dios dijo: “Sea la luz”.', day: 1, iconKey: 'luz' },
  { id: 'd2', label: 'Nubes y océano', detail: 'Separó las aguas y creó el cielo.', day: 2, iconKey: 'nubes' },
  { id: 'd3', label: 'Árbol y flor', detail: 'Tierra seca con plantas y semillas.', day: 3, iconKey: 'arbol' },
  { id: 'd4', label: 'Sol, luna y estrellas', detail: 'Lumbreras para marcar los tiempos.', day: 4, iconKey: 'sol' },
  { id: 'd5', label: 'Pez, pájaro y cangrejo', detail: 'Llenó el mar y el aire de vida.', day: 5, iconKey: 'pez' },
  { id: 'd6', label: 'León y personas', detail: 'Animales terrestres e imagen de Dios.', day: 6, iconKey: 'leon' },
  { id: 'd7', label: 'Descanso', detail: 'Terminó su obra y la bendijo.', day: 7, iconKey: 'descanso' },
];

export const CREATION_MIXED_COUNTS: Array<{ kind: MixedAnimalKey; label: string; count: number }> = [
  { kind: 'pez', label: 'Peces', count: 5 },
  { kind: 'gato', label: 'Gatos', count: 3 },
  { kind: 'tiburon', label: 'Tiburones', count: 2 },
  { kind: 'elefante', label: 'Elefantes', count: 4 },
  { kind: 'perro', label: 'Perros', count: 3 },
];

export const CREATION_STEWARDSHIP_OPTIONS: Array<{
  id: string;
  label: string;
  isGood: boolean;
  reason: string;
}> = [
  { id: 's1', label: 'Cerrar la llave del agua al lavarme los dientes', isGood: true, reason: 'Cuidas el agua que Dios creó.' },
  { id: 's2', label: 'Regar las plantas y respetar los árboles del parque', isGood: true, reason: 'Las plantas dan oxígeno y alimento.' },
  { id: 's3', label: 'Tirar basura en la calle o en el río', isGood: false, reason: 'Contaminar daña la creación.' },
  { id: 's4', label: 'Tratar con cariño y respeto a las mascotas y animales', isGood: true, reason: 'Los animales son parte del cuidado que Dios nos confió.' },
  { id: 's5', label: 'Recoger mi basura y separar lo reciclable en casa', isGood: true, reason: 'Mantener limpio nuestro hogar honra al Creador.' },
  { id: 's6', label: 'Apagar las luces cuando salgo de la habitación', isGood: true, reason: 'Ahorrar energía es ser un buen administrador.' },
  { id: 's7', label: 'Romper ramas o molestar a los pájaros', isGood: false, reason: 'Debemos proteger la naturaleza, no lastimarla.' },
];

export interface MindMapSlot {
  id: string;
  prompt: string;
  ref: string;
  answer: string;
  options: string[];
  explain: string;
}

export const CREATION_MIND_MAP: MindMapSlot[] = [
  {
    id: 'm1',
    prompt: 'Dios no tiene principio ni fin (Salmo 90:2). Su naturaleza es:',
    ref: 'Génesis 1:1',
    answer: 'Eterna',
    options: ['Eterna', 'Pasajera', 'Limitada'],
    explain: 'Antes de que existiera el tiempo, Dios ya existía eternamente.',
  },
  {
    id: 'm2',
    prompt: 'Padre, Hijo y Espíritu Santo crearon juntos (“Hagamos”). Esto revela la:',
    ref: 'Génesis 1:1–2, 26',
    answer: 'Trinidad',
    options: ['Trinidad', 'Casualidad', 'Soledad'],
    explain: 'Las tres personas de la Trinidad participaron activamente en la creación.',
  },
  {
    id: 'm3',
    prompt: 'Al concluir su obra, Dios vio que todo lo que había hecho era:',
    ref: 'Génesis 1:31',
    answer: 'Bueno',
    options: ['Bueno', 'Incompleto', 'Accidental'],
    explain: 'Todo lo que Dios hace refleja su bondad y perfección.',
  },
  {
    id: 'm4',
    prompt: 'Porque Dios todo lo puede, todo lo sabe y está en todo lugar, Él es:',
    ref: 'Salmo 139:7–12',
    answer: 'Omnipotente, Omnisciente y Omnipresente',
    options: [
      'Omnipotente, Omnisciente y Omnipresente',
      'Pequeño y distante',
      'Limitado por el espacio',
    ],
    explain: 'Ningún poder, secreto ni distancia escapa al cuidado de nuestro Creador.',
  },
];

export interface VerseMatchItem {
  id: string;
  ref: string;
  excerpt: string;
  answer: string;
}

export const CREATION_ATTRIBUTE_MATCHES: VerseMatchItem[] = [
  { id: 'a1', ref: '1 Juan 4:8', excerpt: '“Dios es amor.”', answer: 'Amor' },
  { id: 'a2', ref: 'Salmo 145:17', excerpt: '“Justo es el Señor en todos sus caminos.”', answer: 'Justo' },
  { id: 'a3', ref: 'Malaquías 3:6', excerpt: '“Yo soy el Señor; no cambio.”', answer: 'Inmutable' },
  { id: 'a4', ref: 'Salmo 139:7–12', excerpt: '“¿A dónde huiré de tu presencia?”', answer: 'Omnipresente' },
];

export interface ReflectionQuestion {
  question: string;
  options: string[];
  answer: string;
  explain: string;
}

export const CREATION_REFLECTION_QUESTIONS: ReflectionQuestion[] = [
  {
    question: 'Si Dios es eterno, omnipotente e inmutable, ¿por qué podemos confiar en Él en los días difíciles?',
    options: [
      'Porque su poder y sus promesas nunca cambian ni se agotan',
      'Porque los días difíciles nunca existen',
      'Porque solo cuida a las estrellas',
    ],
    answer: 'Porque su poder y sus promesas nunca cambian ni se agotan',
    explain: 'Al ser eterno e inmutable, Dios es fiel hoy igual que en el principio de la creación.',
  },
  {
    question: '¿Qué significa que las personas fuimos creadas a la imagen de Dios (Génesis 1:26–27)?',
    options: [
      'Que tenemos dignidad, propósito y capacidad de amar, crear y cuidar su obra',
      'Que somos exactamente iguales a Dios en poder',
      'Que no necesitamos aprender ni descansar',
    ],
    answer: 'Que tenemos dignidad, propósito y capacidad de amar, crear y cuidar su obra',
    explain: 'Fuimos hechos semejantes a Él para reflejar su carácter, no para reemplazarlo.',
  },
];

export const ADAM_EVE_BODY_PART_QUIZ: Array<{
  part: string;
  question: string;
  answer: number;
  options: number[];
  thanks: string;
}> = [
  { part: 'Cabeza', question: '¿Cuántas cabezas te dio Dios?', answer: 1, options: [1, 2, 4], thanks: 'Con tu cabeza piensas y aprendes.' },
  { part: 'Ojos', question: '¿Cuántos ojos te dio Dios para ver su creación?', answer: 2, options: [1, 2, 3], thanks: 'Con tus dos ojos ves las flores y las estrellas.' },
  { part: 'Oídos', question: '¿Cuántos oídos tienes para escuchar música y cariño?', answer: 2, options: [2, 3, 4], thanks: 'Con tus dos oídos escuchas a tu familia y la Palabra.' },
  { part: 'Manos', question: '¿Cuántas manos tienes para ayudar y abrazar?', answer: 2, options: [1, 2, 5], thanks: 'Con tus dos manos puedes compartir y crear.' },
];

export const ADAM_EVE_DID_GOD_CREATE: Array<{
  item: string;
  detail: string;
  isYes: boolean;
}> = [
  { item: 'Las hojas verdes del jardín', detail: 'Las creó en el Día 3.', isYes: true },
  { item: 'Los pájaros y los peces', detail: 'Los creó en el Día 5.', isYes: true },
  { item: 'El sol, la luna y las estrellas', detail: 'Los creó en el Día 4.', isYes: true },
  { item: 'A Adán, Eva y a mi familia', detail: '¡Los formó con su amor en el Día 6!', isYes: true },
];

export const ADAM_EVE_ANIMALS: Array<{
  id: string;
  name: string;
  clue: string;
  habitat: 'Tierra' | 'Bosque' | 'Selva';
}> = [
  { id: 'mono', name: 'Mono', clue: 'Salta entre las ramas con su cola.', habitat: 'Selva' },
  { id: 'zorro', name: 'Zorro', clue: 'Tiene orejas atentas y cola peluda.', habitat: 'Bosque' },
  { id: 'oso', name: 'Oso', clue: 'Es grande, fuerte y le gusta la miel.', habitat: 'Bosque' },
  { id: 'conejo', name: 'Conejo', clue: 'Tiene orejas largas y da saltitos suaves.', habitat: 'Tierra' },
  { id: 'tigre', name: 'Tigre', clue: 'Felino grande con rayas oscuras.', habitat: 'Selva' },
  { id: 'ardilla', name: 'Ardilla', clue: 'Guarda nueces para el invierno.', habitat: 'Bosque' },
];

export const ADAM_EVE_MIND_MAP: MindMapSlot[] = [
  {
    id: 'ae1',
    prompt: 'Fuimos hechos a ______ de Dios (Génesis 1:26–27).',
    ref: 'Génesis 1:26–27',
    answer: 'Imagen',
    options: ['Imagen', 'Sombra', 'Accidente'],
    explain: 'Cada ser humano refleja con dignidad el carácter creativo y moral de Dios.',
  },
  {
    id: 'ae2',
    prompt: 'Somos como Dios en valor, pero no somos ______ a Dios (Génesis 2:7).',
    ref: 'Génesis 2:7',
    answer: 'Iguales',
    options: ['Iguales', 'Amados', 'Valiosos'],
    explain: 'Dios es infinito y eterno; nosotros dependemos de su aliento de vida.',
  },
  {
    id: 'ae3',
    prompt: 'Dios nos creó con un ______: cuidar su obra y servir (Génesis 2:15).',
    ref: 'Génesis 2:15',
    answer: 'Propósito',
    options: ['Propósito', 'Secreto', 'Descuido'],
    explain: 'Desde el inicio Dios dio sentido al trabajo, al cuidado y al servicio.',
  },
  {
    id: 'ae4',
    prompt: '“No es bueno que el hombre esté solo”: fuimos creados para el ______.',
    ref: 'Génesis 2:18',
    answer: 'Compañerismo',
    options: ['Compañerismo', 'Aislamiento', 'Egoísmo'],
    explain: 'El diseño de Dios nos llama a la amistad sana, la familia y el apoyo mutuo.',
  },
];

export const ADAM_EVE_FELLOWSHIP_MATCHES: VerseMatchItem[] = [
  {
    id: 'f1',
    ref: 'Proverbios 27:17',
    excerpt: '“El hierro con hierro se afila.”',
    answer: 'Crecimiento mutuo',
  },
  {
    id: 'f2',
    ref: 'Eclesiastés 4:9',
    excerpt: '“Mejores son dos que uno.”',
    answer: 'Trabajo en equipo',
  },
  {
    id: 'f3',
    ref: '1 Corintios 15:33',
    excerpt: '“Las malas compañías corrompen las buenas costumbres.”',
    answer: 'Elegir buenas amistades',
  },
  {
    id: 'f4',
    ref: 'Juan 15:13–15',
    excerpt: '“Ya no os llamaré siervos… sino amigos.”',
    answer: 'Amistad con Jesús',
  },
  {
    id: 'f5',
    ref: 'Eclesiastés 4:12',
    excerpt: '“Cordón de tres dobleces no se rompe pronto.”',
    answer: 'Fuerza en la unidad',
  },
];

export const ADAM_EVE_TEEN_REFLECTION: ReflectionQuestion[] = [
  {
    question: '¿Por qué es peligroso basar nuestra identidad en la aprobación de redes sociales en vez de Génesis 1:27?',
    options: [
      'Porque la opinión ajena cambia, pero nuestro valor en la imagen de Dios es firme',
      'Porque nunca debemos tener amigos',
      'Porque Dios no se interesa en nuestra vida diaria',
    ],
    answer: 'Porque la opinión ajena cambia, pero nuestro valor en la imagen de Dios es firme',
    explain: 'Tu dignidad fue establecida por tu Creador desde antes de tus logros o de lo que otros opinen.',
  },
  {
    question: 'Según Proverbios 27:17 y 1 Corintios 15:33, ¿cómo deberías evaluar una amistad?',
    options: [
      'Si nos impulsa mutuamente hacia el bien, el respeto y la fe',
      'Solo por si es popular en la escuela',
      'Aceptando cualquier conducta para no quedarnos solos',
    ],
    answer: 'Si nos impulsa mutuamente hacia el bien, el respeto y la fe',
    explain: 'Las amistades sanas nos ayudan a crecer en carácter y sabiduría.',
  },
];

/* =====================================================================
   DATOS DE JUEGOS — EL ARCA DE NOÉ
   ===================================================================== */

export const NOAH_HABITAT_ITEMS: Array<{
  name: string;
  goesInArk: boolean;
  reason: string;
}> = [
  { name: 'Vaca', goesInArk: true, reason: 'Vive en la tierra y entró al arca en pareja.' },
  { name: 'Ballena', goesInArk: false, reason: 'Vive en el mar y nadó en las aguas.' },
  { name: 'Conejo', goesInArk: true, reason: 'Vive en la tierra y necesitaba el arca.' },
  { name: 'Pulpo', goesInArk: false, reason: 'Es un animal marino.' },
  { name: 'Cuervo', goesInArk: true, reason: 'Ave que necesitó refugio en el arca.' },
  { name: 'Tiburón', goesInArk: false, reason: 'Vive dentro del océano.' },
];

export const NOAH_FOOD_MATCHES: Array<{
  animal: string;
  food: string;
}> = [
  { animal: 'Mono', food: 'Plátanos' },
  { animal: 'Conejo', food: 'Zanahoria' },
  { animal: 'Ratón', food: 'Queso' },
  { animal: 'Ardilla', food: 'Bellota' },
  { animal: 'Vaca', food: 'Heno' },
];

export const NOAH_SIN_VS_GOOD: Array<{
  word: string;
  isSin: boolean;
  reason: string;
}> = [
  { word: 'Obedecer', isSin: false, reason: 'Agradar a Dios haciendo el bien.' },
  { word: 'Robar', isSin: true, reason: 'Tomar lo que no es nuestro daña al prójimo.' },
  { word: 'Mentir', isSin: true, reason: 'La mentira rompe la confianza y entristece a Dios.' },
  { word: 'Amor', isSin: false, reason: 'Refleja el corazón bondadoso de Dios.' },
  { word: 'Envidia', isSin: true, reason: 'Desea lo ajeno en lugar de agradecer.' },
  { word: 'Cuidar', isSin: false, reason: 'Proteger a otros honra al Creador.' },
  { word: 'Odio', isSin: true, reason: 'Hiere el corazón y se opone al amor.' },
  { word: 'Dar', isSin: false, reason: 'La generosidad bendice a los demás.' },
];

export const NOAH_CHARACTER_TRAITS: Array<{
  trait: string;
  fitsNoah: boolean;
}> = [
  { trait: 'Obediente', fitsNoah: true },
  { trait: 'Perezoso', fitsNoah: false },
  { trait: 'Honesto', fitsNoah: true },
  { trait: 'Responsable', fitsNoah: true },
  { trait: 'Malvado', fitsNoah: false },
  { trait: 'Digno de confianza', fitsNoah: true },
  { trait: 'Indiferente', fitsNoah: false },
  { trait: 'Trabajador', fitsNoah: true },
];

export const NOAH_MIND_MAP: MindMapSlot[] = [
  {
    id: 'n1',
    prompt: 'El pecado y la maldad deben ser ______ (Génesis 6:5).',
    ref: 'Génesis 6:5',
    answer: 'Juzgados',
    options: ['Juzgados', 'Ignorados', 'Premiados'],
    explain: 'Por ser justo y santo, Dios no pasa por alto la maldad.',
  },
  {
    id: 'n2',
    prompt: 'Dios es ______ y proporciona un camino de salvación (Génesis 6:18–19).',
    ref: 'Génesis 6:18–19',
    answer: 'Misericordioso',
    options: ['Misericordioso', 'Indiferente', 'Olvidadizo'],
    explain: 'Advirtió con paciencia y dio el arca como refugio seguro.',
  },
  {
    id: 'n3',
    prompt: 'Debemos ser ______ a Dios, aun cuando sea difícil (Génesis 6:22).',
    ref: 'Génesis 6:22',
    answer: 'Obedientes',
    options: ['Obedientes', 'Cobardes', 'Desinteresados'],
    explain: 'Noé perseveró años enteros haciendo todo conforme a la Palabra de Dios.',
  },
  {
    id: 'n4',
    prompt: 'Dios ______ hace lo que dice (Génesis 7:11–12).',
    ref: 'Génesis 7:11–12',
    answer: 'Siempre',
    options: ['Siempre', 'A veces', 'Nunca'],
    explain: 'Toda advertencia y promesa de Dios se cumple con fidelidad.',
  },
];

export const NOAH_TRUE_FALSE: Array<{
  statement: string;
  ref: string;
  isTrue: boolean;
  explain: string;
}> = [
  {
    statement: 'Dios le mandó a Noé construir un arca porque vendría un diluvio.',
    ref: 'Génesis 6:14',
    isTrue: true,
    explain: 'Verdadero: Dios avisó a Noé y le dio instrucciones precisas.',
  },
  {
    statement: 'La lluvia del diluvio duró 40 días y 40 noches.',
    ref: 'Génesis 7:12',
    isTrue: true,
    explain: 'Verdadero: llovió intensamente cuarenta días y cuarenta noches.',
  },
  {
    statement: 'El nombre de la esposa de Noé era Sara.',
    ref: 'Génesis 6:18',
    isTrue: false,
    explain: 'Falso: Sara fue la esposa de Abraham; la Biblia no menciona el nombre de la esposa de Noé.',
  },
  {
    statement: 'Dios mismo cerró la puerta del arca cuando todos entraron.',
    ref: 'Génesis 7:16',
    isTrue: true,
    explain: 'Verdadero: el Señor aseguró la puerta para protegerlos.',
  },
  {
    statement: 'El arca medía 300 codos de largo, 50 de ancho y 30 de alto.',
    ref: 'Génesis 6:15',
    isTrue: true,
    explain: 'Verdadero: esas fueron las dimensiones exactas dadas por Dios.',
  },
  {
    statement: 'Noé tenía 100 años cuando ocurrió el diluvio.',
    ref: 'Génesis 7:6',
    isTrue: false,
    explain: 'Falso: Génesis 7:6 dice que Noé tenía seiscientos años cuando llegó el diluvio.',
  },
];

export const NOAH_TEEN_REFLECTION: ReflectionQuestion[] = [
  {
    question: '¿Cómo demuestra el arca que Dios es a la vez justo y misericordioso?',
    options: [
      'Juzgó el pecado con seriedad, pero esperó con paciencia y proveyó un refugio para salvar',
      'Ignoró la violencia de las personas para no incomodarlas',
      'Permitió el mal sin dar ninguna advertencia previa',
    ],
    answer: 'Juzgó el pecado con seriedad, pero esperó con paciencia y proveyó un refugio para salvar',
    explain: 'En el Salmo 89:14 y en el arca vemos juntas la justicia y la gracia de Dios, que apuntan a Jesús.',
  },
  {
    question: '¿Qué enseña Hebreos 11:7 sobre obedecer a Dios cuando los demás se burlan?',
    options: [
      'Que la fe real obedece a la Palabra de Dios incluso frente a la crítica o lo desconocido',
      'Que solo debemos obedecer cuando la mayoría nos aplaude',
      'Que la obediencia siempre debe ser fácil y rápida',
    ],
    answer: 'Que la fe real obedece a la Palabra de Dios incluso frente a la crítica o lo desconocido',
    explain: 'Noé demostró fe reverente perseverando durante años aun sin haber visto nunca llover.',
  },
  {
    question: 'Según 2 Pedro 3:9, ¿por qué Dios tarda a veces en cumplir un juicio anunciado?',
    options: [
      'Porque es paciente y desea que las personas se arrepientan y sean salvas',
      'Porque olvidó su propia promesa',
      'Porque no tiene poder para actuar',
    ],
    answer: 'Porque es paciente y desea que las personas se arrepientan y sean salvas',
    explain: 'Su paciencia es una invitación al arrepentimiento antes del cumplimiento final de su promesa.',
  },
];
