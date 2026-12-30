import { AgeStage, GalaxyType, MissionMode, PLANET_CATALOG } from '../types';
import { IllustrationKey } from '../components/WordIllustration';
import { BellNoteId, MusicalModeKey } from './audio';

export type ChallengeKind =
  | 'math-count-crystals' // Uno-Dos: conteo y sumas
  | 'math-mental' // Sumas/restas mentales
  | 'math-subtract' // Quita-Pon: restas visuales
  | 'math-groups' // Gemelos: multiplicación en grupos
  | 'math-divide' // Reparto Justo: división
  | 'math-fraction-cells' // Rebanadas: barras visuales
  | 'math-fraction-ops' // Rebanadas: operaciones
  | 'math-pattern' // Patrones numéricos espaciales
  | 'read-missing-letters' // Rompecabezas: a_a_a -> araña + mic
  | 'read-syllable' // Rompecabezas: sílaba inicial (ma/me/mi, ce/ci) + mic
  | 'read-connect-idea' // Conecta-Ideas: oración -> ilustración
  | 'voice-word' // Micrófono palabra
  | 'voice-drama' // Teatro Cósmico: emoción y voz
  | 'voice-karaoke' // Cuentos Estelares: comprensión opción múltiple
  | 'read-story-tf' // Cuentos Estelares: Verdadero / Falso
  | 'voice-dubbing' // Doblaje
  | 'voice-tense' // Galaxia del Tiempo: Ayer / Hoy / Mañana
  | 'time-sequence' // Cronología: ordenar 3 pasos
  | 'moral-comic' // Galaxia del Corazón: dilemas por valor
  | 'music-echo' // Eco de Campanitas: oído musical
  | 'music-glue' // El Glue Celestial: acordes
  | 'music-tension' // Tensión y Casa: Sol/Si -> Do
  | 'music-modes'; // El Tren de los Sabores: modos musicales

export interface MoralOption {
  text: string;
  good: boolean;
  emotionLabel: string;
  consequence: string;
  feedback: string;
}

export interface ConnectChoice {
  label: string;
  illustration: IllustrationKey;
  correct: boolean;
}

export interface Challenge {
  id: string;
  area: GalaxyType;
  level: number;
  planetId?: string;
  kind: ChallengeKind;
  prompt: string;
  tutorHint: string;
  tutorSteps: string[];
  // Math visual fields
  targetCount?: number;
  addA?: number;
  addB?: number;
  subTotal?: number;
  subTake?: number;
  groupsCount?: number;
  perGroup?: number;
  totalItems?: number;
  bucketsCount?: number;
  numerator?: number;
  denominator?: number;
  fracN1?: number;
  fracN2?: number;
  fracIsAdd?: boolean;
  patternSeq?: Array<number | '?'>;
  patternRule?: string;
  // Shared options
  options?: string[];
  answer?: string;
  // Literacy & Connect-Ideas fields
  illustration?: IllustrationKey;
  wordTemplate?: string; // e.g. 'a_a_a'
  fullWord?: string; // e.g. 'araña'
  missingLetters?: string[]; // exact letters to fill in order
  letterBank?: string[]; // tap bank tiles
  syllableWord?: string; // e.g. 'mano'
  syllableMask?: string; // e.g. '__no'
  connectChoices?: ConnectChoice[];
  // Reading & Voice fields
  targetPhrase?: string;
  emotionTag?: string;
  emotionCue?: string;
  readText?: string;
  readId?: number;
  question?: string;
  statementTF?: string;
  tenseWord?: 'Ayer' | 'Hoy' | 'Mañana';
  pronounKey?: 'yo' | 'tu' | 'el' | 'nosotros';
  pronounLabel?: string;
  verbBase?: string;
  sequenceSteps?: string[]; // Correct order [first, second, third]
  sequenceShuffled?: string[];
  // Moral fields
  moralId?: number;
  moralValue?: string;
  moralScene?: string;
  moralOptions?: MoralOption[];
  // Galaxia Sonora (Music) fields
  bellSeq?: BellNoteId[];
  bellLabel?: string;
  glueChord?: BellNoteId[];
  glueLabel?: string;
  tensionNote?: 'SOL' | 'SI';
  modeTarget?: MusicalModeKey;
}

/* ==================== SESSION ANTI-REPETITION MEMORY ==================== */
const SESSION_HISTORY_LIMIT = 40;
let recentExerciseIds: string[] = [];

export function resetSessionExerciseHistory(): void {
  recentExerciseIds = [];
}

export function getRecentExerciseIds(): readonly string[] {
  return recentExerciseIds;
}

function recordExerciseSignature(sig: string): void {
  recentExerciseIds.push(sig);
  if (recentExerciseIds.length > SESSION_HISTORY_LIMIT) {
    recentExerciseIds = recentExerciseIds.slice(recentExerciseIds.length - SESSION_HISTORY_LIMIT);
  }
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function pickFresh<T>(arr: T[], sigFn: (item: T) => string, externalRecent?: string[]): T {
  const seen = new Set([...recentExerciseIds, ...(externalRecent || [])]);
  const lastSig = recentExerciseIds[recentExerciseIds.length - 1];
  const fresh = arr.filter((item) => !seen.has(sigFn(item)));
  if (fresh.length > 0) return pick(fresh);
  const notLast = arr.filter((item) => sigFn(item) !== lastSig);
  return pick(notLast.length > 0 ? notLast : arr);
}

function shuffle<T>(arr: T[]): T[] {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function makeNumericOptions(answer: number, spread = 4): string[] {
  const set = new Set<string>([String(answer)]);
  let guard = 0;
  while (set.size < 4 && guard++ < 40) {
    const delta = randInt(-spread, spread);
    const val = Math.max(0, answer + delta);
    if (val !== answer) set.add(String(val));
  }
  return shuffle(Array.from(set));
}

function makeFractionOptions(num: number, den: number): string[] {
  const ans = `${num}/${den}`;
  const set = new Set<string>([ans]);
  const candidates = [
    `${Math.max(1, num + 1)}/${den}`,
    `${Math.max(1, num - 1)}/${den}`,
    `${num}/${den + 2}`,
    `${num + 1}/${den + 1}`,
    `${Math.max(1, den - num)}/${den}`,
  ];
  for (const c of shuffle(candidates)) {
    if (set.size < 4 && c !== ans) set.add(c);
  }
  return shuffle(Array.from(set));
}

/* ==================== LITERACY DATA BANKS ==================== */
export const MISSING_LETTER_WORDS: Array<{
  word: string;
  template: string;
  missing: string[];
  decoys: string[];
  illustration: IllustrationKey;
  hint: string;
}> = [
  {
    word: 'araña',
    template: 'a_a_a',
    missing: ['r', 'ñ'],
    decoys: ['l', 's', 'm'],
    illustration: 'arana',
    hint: 'Escucha el sonido: a - ra - ña.',
  },
  {
    word: 'casa',
    template: 'c_s_',
    missing: ['a', 'a'],
    decoys: ['e', 'o', 'i'],
    illustration: 'casa',
    hint: 'Lleva dos vocales iguales: ca - sa.',
  },
  {
    word: 'luna',
    template: 'l_n_',
    missing: ['u', 'a'],
    decoys: ['o', 'e', 'i'],
    illustration: 'luna',
    hint: 'Brilla en el cielo de noche: lu - na.',
  },
  {
    word: 'gato',
    template: 'g_t_',
    missing: ['a', 'o'],
    decoys: ['e', 'u', 'i'],
    illustration: 'gato',
    hint: 'Dice miau y ronronea: ga - to.',
  },
  {
    word: 'pato',
    template: 'p_t_',
    missing: ['a', 'o'],
    decoys: ['u', 'e', 'i'],
    illustration: 'pato',
    hint: 'Nada en el lago: pa - to.',
  },
  {
    word: 'cohete',
    template: 'c_h_t_',
    missing: ['o', 'e', 'e'],
    decoys: ['a', 'i', 'u'],
    illustration: 'cohete',
    hint: 'Viaja al espacio: co - he - te.',
  },
  {
    word: 'mesa',
    template: 'm_s_',
    missing: ['e', 'a'],
    decoys: ['i', 'o', 'u'],
    illustration: 'mesa',
    hint: 'Sirve para comer o dibujar: me - sa.',
  },
  {
    word: 'sol',
    template: 's_l',
    missing: ['o'],
    decoys: ['a', 'e', 'u'],
    illustration: 'sol',
    hint: 'Nos da luz y calor cada día.',
  },
];

export const SYLLABLE_ITEMS: Array<{
  word: string;
  mask: string;
  answer: string;
  options: string[];
  illustration: IllustrationKey;
  hint: string;
}> = [
  { word: 'mano', mask: '__no', answer: 'ma', options: ['ma', 'me', 'mi'], illustration: 'mano', hint: 'Empieza con ma: ma - no.' },
  { word: 'mesa', mask: '__sa', answer: 'me', options: ['ma', 'me', 'mi'], illustration: 'mesa', hint: 'Empieza con me: me - sa.' },
  { word: 'miel', mask: '__el', answer: 'mi', options: ['ma', 'me', 'mi'], illustration: 'miel', hint: 'Empieza con mi: mi - el.' },
  { word: 'cereza', mask: '__reza', answer: 'ce', options: ['ce', 'ci', 'ca'], illustration: 'cereza', hint: 'Suena suave con e: ce - re - za.' },
  { word: 'cisne', mask: '__sne', answer: 'ci', options: ['ce', 'ci', 'cu'], illustration: 'cisne', hint: 'Suena suave con i: cis - ne.' },
  { word: 'casa', mask: '__sa', answer: 'ca', options: ['ca', 'co', 'cu'], illustration: 'casa', hint: 'Empieza con ca: ca - sa.' },
  { word: 'cohete', mask: '__hete', answer: 'co', options: ['ca', 'co', 'cu'], illustration: 'cohete', hint: 'Empieza con co: co - he - te.' },
  { word: 'pato', mask: '__to', answer: 'pa', options: ['pa', 'pe', 'pi'], illustration: 'pato', hint: 'Empieza con pa: pa - to.' },
  { word: 'perro', mask: '__rro', answer: 'pe', options: ['pa', 'pe', 'pi'], illustration: 'perro', hint: 'Empieza con pe: pe - rro.' },
  { word: 'luna', mask: '__na', answer: 'lu', options: ['la', 'le', 'lu'], illustration: 'luna', hint: 'Empieza con lu: lu - na.' },
];

export const CONNECT_IDEAS: Array<{
  sentence: string;
  correct: IllustrationKey;
  correctLabel: string;
  decoys: Array<{ id: IllustrationKey; label: string }>;
}> = [
  {
    sentence: 'El gato duerme tranquilo.',
    correct: 'gato_dormido',
    correctLabel: 'Gato dormido',
    decoys: [
      { id: 'cohete', label: 'Cohete' },
      { id: 'sol', label: 'Sol brillante' },
      { id: 'casa', label: 'Casa' },
    ],
  },
  {
    sentence: 'El cohete vuela rumbo a Marte.',
    correct: 'nave_marte',
    correctLabel: 'Nave hacia Marte',
    decoys: [
      { id: 'arbol', label: 'Árbol' },
      { id: 'pato', label: 'Pato' },
      { id: 'mesa', label: 'Mesa' },
    ],
  },
  {
    sentence: 'La niña lee un cuento verde.',
    correct: 'nina_leer',
    correctLabel: 'Niña leyendo',
    decoys: [
      { id: 'gato_dormido', label: 'Gato dormido' },
      { id: 'arana', label: 'Araña' },
      { id: 'miel', label: 'Miel' },
    ],
  },
  {
    sentence: 'La planta crece fuerte en la tierra.',
    correct: 'nino_plantar',
    correctLabel: 'Planta creciendo',
    decoys: [
      { id: 'cisne', label: 'Cisne' },
      { id: 'estrella', label: 'Estrella' },
      { id: 'mano', label: 'Mano' },
    ],
  },
  {
    sentence: 'La gota de agua limpia brilla mucho.',
    correct: 'nino_agua',
    correctLabel: 'Gota de agua',
    decoys: [
      { id: 'cereza', label: 'Cereza' },
      { id: 'perro', label: 'Perro' },
      { id: 'casa', label: 'Casa' },
    ],
  },
  {
    sentence: 'El sol amarillo ilumina el día.',
    correct: 'sol',
    correctLabel: 'Sol amarillo',
    decoys: [
      { id: 'luna', label: 'Luna nocturna' },
      { id: 'gato_dormido', label: 'Gato dormido' },
      { id: 'mesa', label: 'Mesa' },
    ],
  },
];

export const VOICE_WORDS = [
  { word: 'Estrella', hint: 'Separa en sílabas: Es - tre - lla' },
  { word: 'Cohete', hint: 'Suena fuerte en "he": Co - he - te' },
  { word: 'Galaxia', hint: 'Lee despacio: Ga - la - xia' },
  { word: 'Cometa', hint: 'Tres golpes claros: Co - me - ta' },
  { word: 'Astronauta', hint: 'Vamos por partes: As - tro - nau - ta' },
  { word: 'Planeta', hint: 'Tres sílabas suaves: Pla - ne - ta' },
  { word: 'Telescopio', hint: 'Por pasos: Te - les - co - pio' },
  { word: 'Constelación', hint: 'Acento al final: Cons - te - la - ción' },
];

export const DRAMA_LINES = [
  {
    phrase: '¡Despegamos hacia la luna brillante!',
    emotion: 'Alegría',
    cue: 'Alza tu voz con alegría como si vieras un cohete despegar.',
  },
  {
    phrase: '¿Escuchaste ese sonido detrás del cráter?',
    emotion: 'Pregunta',
    cue: 'Haz una pregunta con voz suave y misteriosa.',
  },
  {
    phrase: '¡Sorpresa! Encontramos un cristal dorado.',
    emotion: 'Sorpresa',
    cue: 'Abre bien los ojos y dilo con asombro.',
  },
  {
    phrase: '¡Lo logramos juntos, equipo estelar!',
    emotion: 'Celebración',
    cue: 'Dilo con una gran sonrisa y energía.',
  },
  {
    phrase: '¿Cómo brillará el sol en el planeta Esmeralda?',
    emotion: 'Curiosidad',
    cue: 'Imagina un cielo verde y pregunta con calma.',
  },
];

export const TENSE_ITEMS: Array<{
  sentence: string;
  answer: 'Ayer' | 'Hoy' | 'Mañana';
  verb: string;
  explain: string;
}> = [
  { sentence: '___ viajé en mi nave hasta Marte.', answer: 'Ayer', verb: 'viajé', explain: '"Viajé" está en pasado: ya ocurrió antes.' },
  { sentence: '___ encontré un cristal brillante.', answer: 'Ayer', verb: 'encontré', explain: '"Encontré" habla de algo que ya pasó.' },
  { sentence: '___ leí un cuento sobre estrellas.', answer: 'Ayer', verb: 'leí', explain: '"Leí" está en pasado: ya terminaste de leerlo.' },
  { sentence: '___ dibujé un mapa espacial.', answer: 'Ayer', verb: 'dibujé', explain: '"Dibujé" termina en -é: ya ocurrió.' },
  { sentence: '___ juego con mi mascota estelar.', answer: 'Hoy', verb: 'juego', explain: '"Juego" está en presente: pasa ahora mismo.' },
  { sentence: '___ construimos el escudo espacial.', answer: 'Hoy', verb: 'construimos', explain: 'Hablamos de una acción que hacemos ahora.' },
  { sentence: '___ canto una canción de estrellas.', answer: 'Hoy', verb: 'canto', explain: '"Canto" está en presente: sucede hoy.' },
  { sentence: '___ aprendemos juntos en la nave.', answer: 'Hoy', verb: 'aprendemos', explain: 'Ocurre en este mismo momento.' },
  { sentence: '___ exploraré un nuevo planeta.', answer: 'Mañana', verb: 'exploraré', explain: '"Exploraré" está en futuro: sucederá después.' },
  { sentence: '___ visitaré la biblioteca de la estación.', answer: 'Mañana', verb: 'visitaré', explain: '"Visitaré" termina en -ré: indica futuro.' },
  { sentence: '___ aprenderemos a volar más rápido.', answer: 'Mañana', verb: 'aprenderemos', explain: '"Aprenderemos" sucederá más adelante.' },
  { sentence: '___ plantaré una semilla lunar.', answer: 'Mañana', verb: 'plantaré', explain: '"Plantaré" indica algo que harás después.' },
];

export const SEQUENCE_STORIES: Array<{ title: string; steps: [string, string, string] }> = [
  {
    title: 'La semilla espacial',
    steps: ['Puse la semilla en tierra.', 'La regué con agua limpia.', 'Creció una flor brillante.'],
  },
  {
    title: 'El despegue',
    steps: ['Me puse el casco espacial.', 'Encendí los motores.', 'Volamos hacia la Luna.'],
  },
  {
    title: 'El cuento nocturno',
    steps: ['Abrí mi libro favorito.', 'Leí una historia divertida.', 'Me dormí feliz y tranquilo.'],
  },
  {
    title: 'Desayuno de piloto',
    steps: ['Lavé mis manos con agua.', 'Preparé mi fruta favorita.', 'Disfruté un rico desayuno.'],
  },
];

export const READINGS = [
  {
    t: 'El robot Tito encontró una estrella brillante detrás de la luna azul.',
    q: '¿Dónde encontró Tito la estrella?',
    o: ['Detrás de la luna azul', 'Debajo de un árbol', 'Dentro de un volcán'],
    a: 'Detrás de la luna azul',
    tfStatement: 'El robot Tito encontró una estrella detrás de la luna azul.',
    tfAnswer: 'Verdadero',
  },
  {
    t: 'La perrita Luna saltó tres cráteres gigantes para llevar un mensaje al capitán.',
    q: '¿Qué hizo la perrita Luna?',
    o: ['Saltó tres cráteres gigantes', 'Se quedó dormida', 'Pintó la nave'],
    a: 'Saltó tres cráteres gigantes',
    tfStatement: 'La perrita Luna se quedó dormida y no llevó el mensaje.',
    tfAnswer: 'Falso',
  },
  {
    t: 'Las plantas dentro de la nave producen oxígeno y ayudan a mantener el aire limpio.',
    q: '¿Qué producen las plantas en la nave?',
    o: ['Oxígeno y aire limpio', 'Electricidad solar', 'Agua congelada'],
    a: 'Oxígeno y aire limpio',
    tfStatement: 'Las plantas ayudan a mantener el aire limpio en la nave.',
    tfAnswer: 'Verdadero',
  },
  {
    t: 'Mila observó que la Luna cambia de forma durante el mes. Cada noche dibujó lo que veía.',
    q: '¿Qué hizo Mila cada noche?',
    o: ['Dibujó lo que veía', 'Apagó las estrellas', 'Construyó un barco'],
    a: 'Dibujó lo que veía',
    tfStatement: 'Mila rompió sus cuadernos cada noche.',
    tfAnswer: 'Falso',
  },
  {
    t: 'En el planeta Verde, los habitantes separan papel, plástico y vidrio para cuidar su hogar.',
    q: '¿Para qué separan los materiales?',
    o: ['Para cuidar su hogar', 'Para esconderlos', 'Para ensuciar el río'],
    a: 'Para cuidar su hogar',
    tfStatement: 'Separar los materiales ayuda a cuidar su hogar.',
    tfAnswer: 'Verdadero',
  },
  {
    t: 'Tomás encontró una semilla junto al camino. La puso en tierra, la regó y esperó con paciencia.',
    q: '¿Qué necesitó la semilla para crecer?',
    o: ['Tierra, agua y paciencia', 'Pintura y arena', 'Juguetes y música'],
    a: 'Tierra, agua y paciencia',
    tfStatement: 'Tomás tiró la semilla y nunca la regó.',
    tfAnswer: 'Falso',
  },
];

export const DUBBING_SCENES = [
  { phrase: '¡Abrimos las compuertas! ¡Miren ese mar de estrellas doradas!', emotion: 'Capitán emocionado', cue: 'Actúa como si dirigieras la nave más grande del universo.' },
  { phrase: 'Shhh... no hagas ruido. Creo que el pequeño alien está dormido.', emotion: 'Susurro divertido', cue: 'Baja la voz como si estuvieras contando un secreto.' },
  { phrase: '¿Y si compartimos nuestras galletas con la tripulación vecina?', emotion: 'Voz amable', cue: 'Habla con dulzura e invita a todos.' },
  { phrase: '¡Motores al máximo! Tres, dos, uno... ¡a volar!', emotion: 'Cuenta regresiva', cue: 'Ve subiendo la emoción en cada número.' },
];

export const MORAL_DILEMMAS: Array<{
  value: string;
  planetId: string;
  scene: (name: string) => string;
  options: MoralOption[];
}> = [
  {
    value: 'Honestidad',
    planetId: 'moral_mirror',
    scene: (n) => `${n} encuentra un reloj brillante en el patio y nadie está mirando.`,
    options: [
      { text: 'Entregarlo al maestro para buscar a su dueño', good: true, emotionLabel: 'Alivio y orgullo', consequence: 'Tu compañero recuperó el regalo de su abuelo y te dio un abrazo enorme.', feedback: 'Devolver lo que no es tuyo construye confianza.' },
      { text: 'Guardarlo en la mochila para quedárselo', good: false, emotionLabel: 'Tristeza ajena', consequence: 'El dueño pasó toda la tarde llorando porque pensó que lo perdió para siempre.', feedback: 'Quedarse con algo ajeno lastima a quien lo necesita.' },
    ],
  },
  {
    value: 'Honestidad',
    planetId: 'moral_mirror',
    scene: (n) => `${n} cometió un pequeño error al contar los puntos en un juego de mesa.`,
    options: [
      { text: 'Decir la verdad y acomodar la ficha correcta', good: true, emotionLabel: 'Respeto', consequence: 'Todos confiaron en ti y el juego fue mucho más justo y divertido.', feedback: 'Jugar limpio vale más que cualquier premio.' },
      { text: 'Quedarse callado para ganar más rápido', good: false, emotionLabel: 'Duda', consequence: 'Tus amigos se sintieron engañados cuando descubrieron el error.', feedback: 'La honestidad mantiene fuertes las amistades.' },
    ],
  },
  {
    value: 'Empatía',
    planetId: 'moral_hug',
    scene: (n) => `Un compañero nuevo se equivoca en un juego y algunos niños se ríen. ¿Qué hace ${n}?`,
    options: [
      { text: 'Animarlo: "Inténtalo otra vez, yo te ayudo"', good: true, emotionLabel: 'Confianza', consequence: 'Tu compañero volvió a sonreír y los demás aprendieron a apoyarse.', feedback: 'Apoyar a otros te convierte en un verdadero héroe.' },
      { text: 'Reírse también para caerle bien al grupo', good: false, emotionLabel: 'Soledad', consequence: 'El compañero bajó la mirada y ya no quiso volver a jugar.', feedback: 'Un héroe cuida los sentimientos de los demás.' },
    ],
  },
  {
    value: 'Empatía',
    planetId: 'moral_hug',
    scene: (n) => `En el recreo, un compañero olvidó su lonchera y mira triste mientras los demás comen.`,
    options: [
      { text: 'Compartir una parte de mi fruta o sándwich', good: true, emotionLabel: 'Gratitud', consequence: 'Los dos disfrutaron un gran recreo y nació una amistad nueva.', feedback: 'Compartir multiplica la alegría.' },
      { text: 'Voltearme para que no me pida nada', good: false, emotionLabel: 'Tristeza', consequence: 'El compañero pasó el recreo solo y con hambre.', feedback: 'Fijarnos en quien necesita ayuda nos hace más grandes.' },
    ],
  },
  {
    value: 'Responsabilidad',
    planetId: 'moral_shield',
    scene: (n) => `${n} rompe sin querer una taza favorita jugando dentro de la sala.`,
    options: [
      { text: 'Decir la verdad, pedir disculpas y ayudar a limpiar', good: true, emotionLabel: 'Confianza', consequence: 'Tu familia valoró tu sinceridad y juntos resolvieron el accidente con calma.', feedback: 'Asumir nuestros errores con valentía nos hace crecer.' },
      { text: 'Esconder los pedazos debajo del sillón', good: false, emotionLabel: 'Peligro y duda', consequence: 'Alguien pudo lastimarse con los pedazos escondidos y la confianza se dañó.', feedback: 'Ocultar un accidente empeora el problema.' },
    ],
  },
  {
    value: 'Responsabilidad',
    planetId: 'moral_shield',
    scene: (n) => `${n} termina de usar papel y botellas en el parque, y el bote de basura está a diez pasos.`,
    options: [
      { text: 'Caminar hasta el bote y separar el reciclaje', good: true, emotionLabel: 'Planeta feliz', consequence: 'El parque quedó limpio para los animales y otros niños.', feedback: 'Cada pequeño gesto cuida nuestro planeta.' },
      { text: 'Dejarlo en el pasto porque nadie se dará cuenta', good: false, emotionLabel: 'Descuido', consequence: 'El viento regó la basura y el parque se ensució.', feedback: 'Nuestro planeta necesita que todos lo cuidemos.' },
    ],
  },
  {
    value: 'Cooperación',
    planetId: 'moral_team',
    scene: (n) => `El equipo de ${n} debe recoger muchos bloques rápido antes de terminar la misión.`,
    options: [
      { text: 'Organizarse y guardar cada bloque entre todos', good: true, emotionLabel: 'Trabajo en equipo', consequence: 'Terminaron el doble de rápido y todos celebraron juntos.', feedback: 'Cuando colaboramos, las tareas difíciles se vuelven fáciles.' },
      { text: 'Dejar que solo una persona trabaje', good: false, emotionLabel: 'Cansancio', consequence: 'Tu compañero se cansó y no alcanzaron a terminar a tiempo.', feedback: 'En equipo todos aportamos y todos ganamos.' },
    ],
  },
  {
    value: 'Cooperación',
    planetId: 'moral_team',
    scene: (n) => `Una amiga tiene una idea distinta para construir la maqueta de la nave.`,
    options: [
      { text: 'Escuchar su idea y combinar lo mejor de las dos', good: true, emotionLabel: 'Alegría', consequence: 'La maqueta quedó increíble porque unieron su creatividad.', feedback: 'Escuchar y unir ideas hace más fuerte al equipo.' },
      { text: 'Decir que solo mi idea sirve', good: false, emotionLabel: 'Desánimo', consequence: 'Tu amiga dejó de participar y el proyecto perdió brillo.', feedback: 'Las mejores aventuras se construyen juntos.' },
    ],
  },
  {
    value: 'Dominio propio',
    planetId: 'moral_shield',
    scene: (n) => `${n} estaba a punto de ganar un reto difícil, pero perdió en el último segundo y siente ganas de gritar y aventar el control.`,
    options: [
      { text: 'Respirar hondo tres veces, calmarme y aceptar el error', good: true, emotionLabel: 'Fortaleza', consequence: 'Lograste tranquilizarte y aprendiste qué mejorar para el próximo intento.', feedback: 'Dominar tu reacción te hace mucho más fuerte que ganar un juego.' },
      { text: 'Gritar fuerte y culpar a los demás', good: false, emotionLabel: 'Enojo', consequence: 'El ambiente se puso tenso y seguiste sintiéndote mal.', feedback: 'El enojo sin control lastima; respirar devuelve la calma.' },
    ],
  },
  {
    value: 'Valentía',
    planetId: 'moral_mirror',
    scene: (n) => `Un grupo se está burlando de un niño tímido en el patio. Nadie dice nada. ¿Qué hace ${n}?`,
    options: [
      { text: 'Acercarme con respeto, defenderlo y avisar a un adulto si sigue', good: true, emotionLabel: 'Valentía', consequence: 'El niño dejó de sentirse solo y otros compañeros también apoyaron el respeto.', feedback: 'La valentía protege al débil aunque el grupo presione.' },
      { text: 'Mirar para otro lado para no meterme en problemas', good: false, emotionLabel: 'Tristeza', consequence: 'Las burlas siguieron y el compañero pasó un día muy difícil.', feedback: 'Guardar silencio frente a la injusticia lastima.' },
    ],
  },
  {
    value: 'Gratitud',
    planetId: 'moral_hug',
    scene: (n) => `En casa prepararon comida con cariño, pero no es el platillo favorito de ${n}.`,
    options: [
      { text: 'Agradecer el esfuerzo y probarlo con buena actitud', good: true, emotionLabel: 'Gratitud', consequence: 'Tu familia sonrió al ver tu respeto y gratitud.', feedback: 'Dar gracias incluso en lo pequeño transforma el corazón.' },
      { text: 'Quejarse en voz alta y rechazar el plato con enojo', good: false, emotionLabel: 'Desánimo', consequence: 'Quien cocinó con cariño se sintió triste y poco valorado.', feedback: 'La gratitud cuida a quienes nos sirven cada día.' },
    ],
  },
  {
    value: 'Obediencia',
    planetId: 'moral_shield',
    scene: (n) => `Papá pidió dejar los juegos al terminar el tiempo, justo cuando ${n} quiere empezar una partida más.`,
    options: [
      { text: 'Guardar el juego a la primera y cumplir lo acordado', good: true, emotionLabel: 'Paz', consequence: 'Tus padres confiaron aún más en tu palabra y responsabilidad.', feedback: 'Obedecer a tiempo demuestra madurez y dominio propio.' },
      { text: 'Ignorar el aviso y seguir jugando a escondidas', good: false, emotionLabel: 'Duda', consequence: 'Se perdió la confianza y hubo consecuencias más largas.', feedback: 'Cumplir tu palabra fortalece el respeto en casa.' },
    ],
  },
  {
    value: 'Servicio',
    planetId: 'moral_team',
    scene: (n) => `${n} ve a su mamá cargando varias bolsas pesadas mientras sus hermanos ven televisión.`,
    options: [
      { text: 'Levantarme de inmediato y ayudar a cargar las bolsas', good: true, emotionLabel: 'Alegría', consequence: 'Terminaron rápido y mamá agradeció mucho tu iniciativa.', feedback: 'Servir sin que te lo pidan es amor en acción.' },
      { text: 'Seguir sentado esperando que alguien más lo haga', good: false, emotionLabel: 'Indiferencia', consequence: 'Mamá se cansó sola y nadie aprovechó la oportunidad de ayudar.', feedback: 'Cada pequeño acto de servicio ilumina el hogar.' },
    ],
  },
  {
    value: 'Manejo del enojo',
    planetId: 'moral_hug',
    scene: (n) => `Un hermano tomó sin permiso los colores de ${n} y rompió una punta.`,
    options: [
      { text: 'Calmarme, decir con firmeza cómo me sentí y pedir respeto', good: true, emotionLabel: 'Paz', consequence: 'Tu hermano entendió el límite, pidió perdón y cuidaron juntos los colores.', feedback: 'Hablar firme pero con respeto resuelve mejor que gritar.' },
      { text: 'Empujar a mi hermano y romper sus cosas en venganza', good: false, emotionLabel: 'Enojo', consequence: 'Terminaron los dos lastimados y con un problema más grande.', feedback: 'La venganza duplica el daño; la calma busca solución.' },
    ],
  },
];

/* ==================== CHALLENGE GENERATOR (ANTI-REPETITION) ==================== */
export function generatePlanetChallenge(
  area: GalaxyType,
  planetId: string | undefined,
  mode: MissionMode,
  playerName: string,
  readHistory: number[] = [],
  moralHistory: number[] = [],
  planetProgress: Record<string, number> = {},
  externalRecentIds: string[] = [],
  ageStage: AgeStage = 'primaria_baja'
): Challenge {
  const seen = new Set([...recentExerciseIds, ...externalRecentIds]);
  const lastSig = recentExerciseIds[recentExerciseIds.length - 1];

  // For Sun boss or Comet mode, pick a planet from this galaxy!
  let effectivePlanetId = planetId;
  if (mode === 'comet') {
    const mastered = PLANET_CATALOG[area].filter((pl) => (planetProgress[pl.id] || 0) >= 100);
    const pool = mastered.length > 0 ? mastered : PLANET_CATALOG[area];
    effectivePlanetId = pickFresh(pool, (pl) => `planet:${pl.id}`, externalRecentIds).id;
  } else if (mode === 'sun' || !effectivePlanetId) {
    effectivePlanetId = pickFresh(PLANET_CATALOG[area], (pl) => `planet:${pl.id}`, externalRecentIds).id;
  }

  const id = `ch_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;

  /* ---------- GALAXIA NUMÉRICA (ESCALADA POR ETAPA 3–12 AÑOS) ---------- */
  if (area === 'math') {
    // Multi-step math word problems & logic sequences for Primaria Alta (9–12 años)
    if (ageStage === 'primaria_alta' && Math.random() < 0.45) {
      const a = randInt(3, 8);
      const b = randInt(4, 9);
      const c = randInt(5, 18);
      const wordProblems: Array<{ sig: string; prompt: string; ans: number; steps: string[] }> = [
        {
          sig: `wp1:${a}:${b}:${c}`,
          prompt: `Una nave lleva ${a} cajas con ${b} cristales cada una. Si usa ${c} cristales, ¿cuántos quedan?`,
          ans: Math.max(1, a * b - c),
          steps: [`Multiplica ${a} × ${b} = ${a * b}.`, `Resta ${c}: ${a * b} − ${c} = ${a * b - c}.`, `Quedan ${a * b - c} cristales.`],
        },
        {
          sig: `wp2:${a}:${b}:${c}`,
          prompt: `En un ahorro diario juntas $${b} por ${a} días y además recibes $${c}. ¿Cuánto ahorras en total?`,
          ans: a * b + c,
          steps: [`Multiplica ${a} × ${b} = ${a * b}.`, `Suma $${c}: ${a * b} + ${c} = ${a * b + c}.`, `Total: $${a * b + c}.`],
        },
        {
          sig: `wp3:${a}:${b}`,
          prompt: `Si repartes ${a * b} semillas por igual en ${a} macetas y siembras 2 más en cada una, ¿cuántas hay por maceta?`,
          ans: b + 2,
          steps: [`Divide ${a * b} ÷ ${a} = ${b}.`, `Suma 2 a cada maceta: ${b} + 2 = ${b + 2}.`, `Hay ${b + 2} semillas por maceta.`],
        },
        {
          sig: `wp4:${a}:${b}`,
          prompt: `Un tren recorre ${b * 5} km cada hora. ¿Cuántos km avanza en ${a} horas?`,
          ans: b * 5 * a,
          steps: [`Velocidad: ${b * 5} km/h.`, `Multiplica ${b * 5} × ${a} = ${b * 5 * a}.`, `Avanza ${b * 5 * a} km.`],
        },
      ];
      const validWps = wordProblems.filter((w) => w.ans > 0);
      const picked = pickFresh(validWps, (w) => w.sig, externalRecentIds);
      recordExerciseSignature(picked.sig);
      return {
        id,
        area,
        level: 5,
        planetId: effectivePlanetId,
        kind: 'math-mental',
        prompt: picked.prompt,
        options: makeNumericOptions(picked.ans, Math.max(8, Math.round(picked.ans * 0.25))),
        answer: String(picked.ans),
        tutorHint: 'Lee con calma y resuelve un paso a la vez antes de elegir.',
        tutorSteps: picked.steps,
      };
    }

    // Occasional numeric pattern round scaled by ageStage
    const allowPattern =
      mode === 'sun' ||
      mode === 'comet' ||
      (ageStage === 'primaria_alta' && Math.random() < 0.35) ||
      (effectivePlanetId === 'math_mul' && Math.random() < 0.32) ||
      (effectivePlanetId === 'math_add' && Math.random() < 0.18);

    if (allowPattern) {
      if (ageStage === 'primaria_alta' && Math.random() < 0.5) {
        const multSeqs: Array<{ seq: Array<number | '?'>; ans: number; rule: string }> = [
          { seq: [2, 4, 8, '?', 32], ans: 16, rule: 'Multiplica ×2 en cada salto' },
          { seq: [3, 6, 12, 24, '?'], ans: 48, rule: 'Multiplica ×2 en cada salto' },
          { seq: [1, 4, 9, '?', 25], ans: 16, rule: 'Son cuadrados: 1², 2², 3², 4², 5²' },
          { seq: [100, 91, 82, '?', 64], ans: 73, rule: 'Resta 9 en cada salto' },
          { seq: [5, 10, 20, '?', 80], ans: 40, rule: 'Se duplica en cada salto' },
        ];
        const picked = pickFresh(multSeqs, (s) => `advpat:${s.ans}:${s.seq[0]}`, externalRecentIds);
        recordExerciseSignature(`advpat:${picked.ans}:${picked.seq[0]}`);
        return {
          id,
          area,
          level: 5,
          planetId: effectivePlanetId,
          kind: 'math-pattern',
          prompt: 'Descubre la regla lógica y completa la serie',
          patternSeq: picked.seq,
          patternRule: picked.rule,
          options: makeNumericOptions(picked.ans, Math.max(8, Math.round(picked.ans * 0.3))),
          answer: String(picked.ans),
          tutorHint: picked.rule,
          tutorSteps: ['Compara cómo cambia cada par de números.', picked.rule, `La respuesta es ${picked.ans}.`],
        };
      }

      const steps =
        ageStage === 'inicial'
          ? [1, 2]
          : mode === 'comet'
            ? [2, 3, 4, 5, 10]
            : [2, 3, 5];
      let step = pick(steps);
      let start = randInt(1, step === 10 ? 20 : ageStage === 'inicial' ? 4 : 6);
      let sig = `math-pat:${start}:${step}`;
      for (let t = 0; t < 8 && (seen.has(sig) || sig === lastSig); t++) {
        step = pick(steps);
        start = randInt(1, step === 10 ? 20 : ageStage === 'inicial' ? 5 : 9);
        sig = `math-pat:${start}:${step}`;
      }
      recordExerciseSignature(sig);
      const missingIdx = pick(ageStage === 'inicial' ? [3, 4] : [2, 3, 4]);
      const full = [0, 1, 2, 3, 4].map((i) => start + i * step);
      const ans = full[missingIdx];
      const seq: Array<number | '?'> = full.map((v, i) => (i === missingIdx ? '?' : v));
      return {
        id,
        area,
        level: Math.max(1, PLANET_CATALOG.math.find((p) => p.id === effectivePlanetId)?.level || 2),
        planetId: effectivePlanetId,
        kind: 'math-pattern',
        prompt: `¿Qué número falta en la serie?`,
        patternSeq: seq,
        patternRule: `Suma ${step} en cada salto`,
        options: makeNumericOptions(ans, Math.max(step * 2, 4)),
        answer: String(ans),
        tutorHint: `Mira cuánto sube de un número al siguiente: cada salto suma ${step}.`,
        tutorSteps: [
          `Observa dos números seguidos en la fila.`,
          `La diferencia entre ellos es ${step}.`,
          `El número que falta es ${ans}.`,
        ],
      };
    }

    if (effectivePlanetId === 'math_add') {
      const objPairs = [
        { a: 'asteroides', b: 'estrellas' },
        { a: 'cometas', b: 'lunas' },
        { a: 'cristales', b: 'planetas' },
      ];
      let a = randInt(1, 5);
      let b = randInt(1, 5);
      let sig = `math-add:${a}+${b}`;
      for (let t = 0; t < 10 && (seen.has(sig) || sig === lastSig); t++) {
        a = randInt(1, 6);
        b = randInt(1, 6);
        sig = `math-add:${a}+${b}`;
      }
      recordExerciseSignature(sig);
      const pair = pick(objPairs);
      const ans = a + b;
      return {
        id, area, level: 1, planetId: effectivePlanetId,
        kind: 'math-count-crystals',
        prompt: `Junta ${a} ${pair.a} + ${b} ${pair.b} en el reactor`,
        addA: a,
        addB: b,
        targetCount: ans,
        answer: String(ans),
        tutorHint: `Toca cada uno para llevarlos al reactor. Suma en voz alta.`,
        tutorSteps: [
          `Primero toca los ${a} ${pair.a}.`,
          `Luego toca las ${b} ${pair.b}.`,
          `En total hay ${ans} en el reactor.`,
        ],
      };
    }

    if (effectivePlanetId === 'math_sub') {
      const spaceObjects = ['meteoritos', 'rocas espaciales', 'asteroides'];
      const obj = pick(spaceObjects);
      let total = randInt(5, 10);
      let take = randInt(1, Math.min(5, total - 1));
      let sig = `math-sub:${total}-${take}`;
      for (let t = 0; t < 10 && (seen.has(sig) || sig === lastSig); t++) {
        total = randInt(5, 10);
        take = randInt(1, Math.min(6, total - 1));
        sig = `math-sub:${total}-${take}`;
      }
      recordExerciseSignature(sig);
      const ans = total - take;
      return {
        id, area, level: 2, planetId: effectivePlanetId,
        kind: 'math-subtract',
        prompt: `Desvía ${take} de los ${total} ${obj}`,
        subTotal: total,
        subTake: take,
        options: makeNumericOptions(ans, 4),
        answer: String(ans),
        tutorHint: `Cuenta cuántos quedaron enteros después de desviar ${take}.`,
        tutorSteps: [`Había ${total} al principio.`, `Quitamos ${take}.`, `Quedan ${ans}.`],
      };
    }

    if (effectivePlanetId === 'math_mul') {
      let g = randInt(2, 4);
      let per = randInt(2, 4);
      let sig = `math-mul:${g}x${per}`;
      for (let t = 0; t < 10 && (seen.has(sig) || sig === lastSig); t++) {
        g = randInt(2, 5);
        per = randInt(2, 4);
        sig = `math-mul:${g}x${per}`;
      }
      recordExerciseSignature(sig);
      const ans = g * per;
      return {
        id, area, level: 3, planetId: effectivePlanetId,
        kind: 'math-groups',
        prompt: `Llena ${g} cápsulas con ${per} cristales cada una`,
        groupsCount: g, perGroup: per,
        options: makeNumericOptions(ans, 5),
        answer: String(ans),
        tutorHint: `Multiplicar es sumar grupos iguales: ${g} veces ${per} es igual a ${ans}.`,
        tutorSteps: [
          `Toca cada una de las ${g} cápsulas.`,
          `Cada una guarda ${per} cristales.`,
          `Suma de ${per} en ${per}: ${Array.from({ length: g }, (_, i) => (i + 1) * per).join(', ')}.`,
        ],
      };
    }

    if (effectivePlanetId === 'math_div') {
      let buckets = randInt(2, 4);
      let each = randInt(2, 4);
      let sig = `math-div:${buckets * each}/${buckets}`;
      for (let t = 0; t < 10 && (seen.has(sig) || sig === lastSig); t++) {
        buckets = randInt(2, 4);
        each = randInt(2, 5);
        sig = `math-div:${buckets * each}/${buckets}`;
      }
      recordExerciseSignature(sig);
      const total = buckets * each;
      return {
        id, area, level: 4, planetId: effectivePlanetId,
        kind: 'math-divide',
        prompt: `Reparte ${total} baterías iguales entre ${buckets} naves`,
        totalItems: total, bucketsCount: buckets,
        answer: String(each),
        options: makeNumericOptions(each, 3),
        tutorHint: `Dale una batería a cada nave por turno hasta terminar el montón.`,
        tutorSteps: ['Toca la Nave 1, luego la 2...', `Sigue hasta usar las ${total}.`, `A cada una le tocan ${each}.`],
      };
    }

    if (effectivePlanetId === 'math_frac') {
      let den = pick([3, 4, 5, 6, 8]);
      let num = randInt(1, den - 1);
      let sig = `math-frac:${num}/${den}`;
      for (let t = 0; t < 10 && (seen.has(sig) || sig === lastSig); t++) {
        den = pick([3, 4, 5, 6, 8]);
        num = randInt(1, den - 1);
        sig = `math-frac:${num}/${den}`;
      }
      recordExerciseSignature(sig);
      return {
        id, area, level: 5, planetId: effectivePlanetId,
        kind: 'math-fraction-cells',
        prompt: `Enciende ${num}/${den} del cristal espacial`,
        numerator: num, denominator: den,
        answer: String(num),
        tutorHint: `El número de abajo (${den}) indica todas las partes iguales. El de arriba (${num}), cuántas iluminas.`,
        tutorSteps: [`Hay ${den} partes iguales.`, `Toca exactamente ${num} partes.`, 'Luego pulsa "Confirmar corte".'],
      };
    }

    // Escalón 6: math_frac_ops (Fusión de Escudos)
    let den = pick([4, 6, 8]);
    let isAdd = Math.random() > 0.35;
    let n1 = randInt(1, den - 2);
    let n2 = isAdd ? randInt(1, den - n1) : randInt(1, Math.max(1, n1 - 1));
    if (!isAdd && n1 <= n2) { n1 = den - 1; n2 = 1; }
    let sig = `math-fops:${n1}${isAdd ? '+' : '-'}${n2}/${den}`;
    for (let t = 0; t < 10 && (seen.has(sig) || sig === lastSig); t++) {
      den = pick([4, 6, 8]);
      isAdd = Math.random() > 0.35;
      n1 = randInt(1, den - 2);
      n2 = isAdd ? randInt(1, den - n1) : randInt(1, Math.max(1, n1 - 1));
      if (!isAdd && n1 <= n2) { n1 = den - 1; n2 = 1; }
      sig = `math-fops:${n1}${isAdd ? '+' : '-'}${n2}/${den}`;
    }
    recordExerciseSignature(sig);
    const resNum = isAdd ? n1 + n2 : n1 - n2;
    return {
      id, area, level: 6, planetId: effectivePlanetId,
      kind: 'math-fraction-ops',
      prompt: `Fusiona el escudo: ${n1}/${den} ${isAdd ? '+' : '−'} ${n2}/${den}`,
      numerator: resNum, denominator: den,
      fracN1: n1, fracN2: n2, fracIsAdd: isAdd,
      answer: `${resNum}/${den}`,
      options: makeFractionOptions(resNum, den),
      tutorHint: `Toca el escudo para ver la fusión: abajo se mantiene el ${den}.`,
      tutorSteps: [`El denominador es igual: ${den}.`, isAdd ? `${n1} + ${n2} = ${resNum}` : `${n1} − ${n2} = ${resNum}`, `La respuesta es ${resNum}/${den}.`],
    };
  }

  /* ---------- GALAXIA DE LAS LETRAS Y LA VOZ ---------- */
  if (area === 'reading') {
    // Orthography, accents & reading inference for Primaria Alta (9–12 años)
    if (ageStage === 'primaria_alta' && Math.random() < 0.5) {
      const spellingPool: Array<{
        sig: string;
        text: string;
        q: string;
        o: string[];
        a: string;
        hint: string;
      }> = [
        {
          sig: 'ort:aguda1',
          text: 'Las palabras agudas llevan tilde cuando terminan en n, s o vocal.',
          q: '¿Cuál palabra aguda está escrita correctamente con tilde?',
          o: ['corazón', 'córazon', 'corazon'],
          a: 'corazón',
          hint: 'La fuerza de voz cae al final (-zón) y termina en n.',
        },
        {
          sig: 'ort:esdrujula1',
          text: 'Las palabras esdrújulas siempre llevan tilde en la antepenúltima sílaba.',
          q: '¿Cuál opción lleva tilde correcta?',
          o: ['brújula', 'brujula', 'brujúla'],
          a: 'brújula',
          hint: 'Separa en sílabas: brú-ju-la.',
        },
        {
          sig: 'ort:grave1',
          text: 'Las palabras graves llevan tilde cuando NO terminan en n, s ni vocal.',
          q: '¿Cuál palabra grave necesita tilde?',
          o: ['árbol', 'arbol', 'arból'],
          a: 'árbol',
          hint: 'Separa ár-bol: termina en l, por eso lleva tilde.',
        },
        {
          sig: 'ort:diacritica1',
          text: '«Él» lleva tilde cuando reemplaza el nombre de una persona.',
          q: 'Completa bien: «___ estudió toda la tarde con disciplina.»',
          o: ['Él', 'El', 'Al'],
          a: 'Él',
          hint: 'Se refiere a una persona, por eso «Él» lleva tilde.',
        },
        {
          sig: 'ort:bv1',
          text: 'Después de «m» siempre se escribe «b» (como en «también» y «sombra»).',
          q: '¿Cuál palabra está bien escrita?',
          o: ['responsable', 'responsavle', 'rezponsable'],
          a: 'responsable',
          hint: 'Las terminaciones -ble siempre se escriben con b.',
        },
        {
          sig: 'ort:csz1',
          text: 'El plural de palabras que terminan en «z» cambia la z por «c».',
          q: '¿Cómo se escribe el plural de «luz»?',
          o: ['luces', 'luzes', 'luses'],
          a: 'luces',
          hint: 'Z → ces: luz → luces, paz → paces.',
        },
      ];
      const sp = pickFresh(spellingPool, (x) => x.sig, externalRecentIds);
      recordExerciseSignature(sp.sig);
      return {
        id,
        area,
        level: 4,
        planetId: effectivePlanetId,
        kind: 'voice-karaoke',
        prompt: 'Ortografía y acentos: elige la respuesta correcta',
        readText: sp.text,
        question: sp.q,
        options: shuffle(sp.o),
        answer: sp.a,
        tutorHint: sp.hint,
        tutorSteps: [sp.text, sp.hint, `La forma correcta es "${sp.a}".`],
      };
    }

    if (effectivePlanetId === 'read_puzzle') {
      const roll = Math.random();
      if (roll < 0.42) {
        const it = pickFresh(MISSING_LETTER_WORDS, (x) => `miss:${x.word}`, externalRecentIds);
        recordExerciseSignature(`miss:${it.word}`);
        return {
          id, area, level: 1, planetId: effectivePlanetId,
          kind: 'read-missing-letters',
          prompt: 'Toca las letras que faltan para armar la palabra',
          wordTemplate: it.template,
          fullWord: it.word,
          missingLetters: it.missing,
          letterBank: shuffle([...it.missing, ...it.decoys]),
          illustration: it.illustration,
          answer: it.word,
          tutorHint: it.hint,
          tutorSteps: [
            'Mira el dibujo y pronuncia su nombre despacio.',
            `Completa los espacios vacíos en "${it.template}".`,
            `La palabra completa es "${it.word}".`,
          ],
        };
      }
      if (roll < 0.8) {
        const it = pickFresh(SYLLABLE_ITEMS, (x) => `syl:${x.word}`, externalRecentIds);
        recordExerciseSignature(`syl:${it.word}`);
        return {
          id, area, level: 1, planetId: effectivePlanetId,
          kind: 'read-syllable',
          prompt: 'Elige la sílaba inicial del dibujo',
          syllableWord: it.word,
          syllableMask: it.mask,
          options: shuffle(it.options),
          answer: it.answer,
          illustration: it.illustration,
          tutorHint: it.hint,
          tutorSteps: ['Di en voz alta el nombre del dibujo.', 'Escucha cómo suena el primer golpe de voz.', it.hint],
        };
      }
      const it = pickFresh(VOICE_WORDS, (x) => `vw:${x.word}`, externalRecentIds);
      recordExerciseSignature(`vw:${it.word}`);
      return {
        id, area, level: 1, planetId: effectivePlanetId,
        kind: 'voice-word',
        prompt: 'Mantén presionado el micrófono para decir la palabra',
        targetPhrase: it.word,
        emotionCue: it.hint,
        tutorHint: it.hint,
        tutorSteps: ['Escucha primero cómo suena.', 'Mantén el micrófono y dila despacio.', '¡Escucha tu propia voz al soltar!'],
      };
    }

    if (effectivePlanetId === 'read_connect') {
      const it = pickFresh(CONNECT_IDEAS, (x) => `conn:${x.correctLabel}`, externalRecentIds);
      recordExerciseSignature(`conn:${it.correctLabel}`);
      const choices: ConnectChoice[] = shuffle([
        { label: it.correctLabel, illustration: it.correct, correct: true },
        ...shuffle(it.decoys).slice(0, 3).map((d) => ({ label: d.label, illustration: d.id, correct: false })),
      ]);
      return {
        id, area, level: 2, planetId: effectivePlanetId,
        kind: 'read-connect-idea',
        prompt: 'Lee la oración y toca el dibujo correcto',
        targetPhrase: it.sentence,
        connectChoices: choices,
        answer: it.correctLabel,
        tutorHint: `Busca las palabras clave en: "${it.sentence}"`,
        tutorSteps: ['Lee la oración en voz alta.', 'Fíjate en el personaje u objeto principal.', `Toca el dibujo de "${it.correctLabel}".`],
      };
    }

    if (effectivePlanetId === 'read_theater') {
      const allLines = [...DRAMA_LINES, ...DUBBING_SCENES];
      const it = pickFresh(allLines, (x) => `drama:${x.phrase}`, externalRecentIds);
      recordExerciseSignature(`drama:${it.phrase}`);
      return {
        id, area, level: 3, planetId: effectivePlanetId,
        kind: 'voice-drama',
        prompt: 'Actúa esta frase con tu voz',
        targetPhrase: it.phrase,
        emotionTag: it.emotion,
        emotionCue: it.cue,
        tutorHint: it.cue,
        tutorSteps: ['Mira los signos ¡! o ¿? para elegir el tono.', 'Mantén presionado el micrófono y actúa.', 'Escucha tu actuación al soltar.'],
      };
    }

    // read_stories
    const pool = READINGS.map((r, i) => ({ ...r, idx: i })).filter((r) => !readHistory.includes(r.idx));
    const chosen = pickFresh(pool.length ? pool : READINGS.map((r, i) => ({ ...r, idx: i })), (r) => `read:${r.idx}`, externalRecentIds);
    recordExerciseSignature(`read:${chosen.idx}`);
    if (Math.random() > 0.45) {
      return {
        id, area, level: 4, planetId: effectivePlanetId,
        kind: 'read-story-tf',
        prompt: 'Lee el cuento y responde: ¿Verdadero o Falso?',
        readText: chosen.t,
        readId: chosen.idx,
        statementTF: chosen.tfStatement,
        options: ['Verdadero', 'Falso'],
        answer: chosen.tfAnswer,
        tutorHint: 'Compara la oración con el cuento que acabas de leer.',
        tutorSteps: ['Lee despacio la primera oración.', `Revisa: "${chosen.tfStatement}"`, `La respuesta correcta es ${chosen.tfAnswer}.`],
      };
    }
    return {
      id, area, level: 4, planetId: effectivePlanetId,
      kind: 'voice-karaoke',
      prompt: 'Sigue la luz amarilla al leer',
      readText: chosen.t,
      readId: chosen.idx,
      question: chosen.q,
      options: shuffle(chosen.o),
      answer: chosen.a,
      tutorHint: 'Busca el detalle exacto en el cuento.',
      tutorSteps: ['Sigue cada palabra iluminada.', `Pregunta clave: ${chosen.q}`, `La respuesta está en el texto: "${chosen.a}".`],
    };
  }

  /* ---------- GALAXIA DEL TIEMPO (MOTOR COMBINATORIO CON CONCORDANCIA) ---------- */
  if (area === 'time') {
    if (effectivePlanetId === 'time_order') {
      const story = pickFresh(SEQUENCE_STORIES, (s) => `seq:${s.title}`, externalRecentIds);
      recordExerciseSignature(`seq:${story.title}`);
      return {
        id, area, level: 4, planetId: effectivePlanetId,
        kind: 'time-sequence',
        prompt: `Ordena la historia: "${story.title}"`,
        sequenceSteps: [...story.steps],
        sequenceShuffled: shuffle([...story.steps]),
        tutorHint: 'Pregúntate: ¿qué pasó primero, qué pasó después y qué pasó al final?',
        tutorSteps: [
          `1. Primero: ${story.steps[0]}`,
          `2. Después: ${story.steps[1]}`,
          `3. Al final: ${story.steps[2]}`,
        ],
      };
    }

    const CONJ_BANK: Array<{
      base: string;
      contexts: string[];
      Ayer: Record<'yo' | 'tu' | 'el' | 'nosotros', string>;
      Hoy: Record<'yo' | 'tu' | 'el' | 'nosotros', string>;
      Mañana: Record<'yo' | 'tu' | 'el' | 'nosotros', string>;
    }> = [
      {
        base: 'estar',
        contexts: ['en la nave espacial', 'con la familia', 'bajo las estrellas'],
        Ayer: { yo: 'estuve', tu: 'estuviste', el: 'estuvo', nosotros: 'estuvimos' },
        Hoy: { yo: 'estoy', tu: 'estás', el: 'está', nosotros: 'estamos' },
        Mañana: { yo: 'estaré', tu: 'estarás', el: 'estará', nosotros: 'estaremos' },
      },
      {
        base: 'jugar',
        contexts: ['con las campanitas', 'en el parque', 'con mis amigos'],
        Ayer: { yo: 'jugué', tu: 'jugaste', el: 'jugó', nosotros: 'jugamos' },
        Hoy: { yo: 'juego', tu: 'juegas', el: 'juega', nosotros: 'jugamos' },
        Mañana: { yo: 'jugaré', tu: 'jugarás', el: 'jugará', nosotros: 'jugaremos' },
      },
      {
        base: 'viajar',
        contexts: ['rumbo a Marte', 'en un cohete azul', 'hacia la Luna'],
        Ayer: { yo: 'viajé', tu: 'viajaste', el: 'viajó', nosotros: 'viajamos' },
        Hoy: { yo: 'viajo', tu: 'viajas', el: 'viaja', nosotros: 'viajamos' },
        Mañana: { yo: 'viajaré', tu: 'viajarás', el: 'viajará', nosotros: 'viajaremos' },
      },
      {
        base: 'cantar',
        contexts: ['una canción alegre', 'en coro', 'bajo el arcoíris'],
        Ayer: { yo: 'canté', tu: 'cantaste', el: 'cantó', nosotros: 'cantamos' },
        Hoy: { yo: 'canto', tu: 'cantas', el: 'canta', nosotros: 'cantamos' },
        Mañana: { yo: 'cantaré', tu: 'cantarás', el: 'cantará', nosotros: 'cantaremos' },
      },
      {
        base: 'explorar',
        contexts: ['un planeta nuevo', 'el bosque verde', 'la galaxia azul'],
        Ayer: { yo: 'exploré', tu: 'exploraste', el: 'exploró', nosotros: 'exploramos' },
        Hoy: { yo: 'exploro', tu: 'exploras', el: 'explora', nosotros: 'exploramos' },
        Mañana: { yo: 'exploraré', tu: 'explorarás', el: 'explorará', nosotros: 'exploraremos' },
      },
      {
        base: 'plantar',
        contexts: ['una semilla nueva', 'un árbol pequeño', 'flores de colores'],
        Ayer: { yo: 'planté', tu: 'plantaste', el: 'plantó', nosotros: 'plantamos' },
        Hoy: { yo: 'planto', tu: 'plantas', el: 'planta', nosotros: 'plantamos' },
        Mañana: { yo: 'plantaré', tu: 'plantarás', el: 'plantará', nosotros: 'plantaremos' },
      },
      {
        base: 'ayudar',
        contexts: ['en casa con alegría', 'a mi equipo', 'a un buen amigo'],
        Ayer: { yo: 'ayudé', tu: 'ayudaste', el: 'ayudó', nosotros: 'ayudamos' },
        Hoy: { yo: 'ayudo', tu: 'ayudas', el: 'ayuda', nosotros: 'ayudamos' },
        Mañana: { yo: 'ayudaré', tu: 'ayudarás', el: 'ayudará', nosotros: 'ayudaremos' },
      },
    ];

    const tenseWord: 'Ayer' | 'Hoy' | 'Mañana' =
      effectivePlanetId === 'time_past'
        ? 'Ayer'
        : effectivePlanetId === 'time_present'
        ? 'Hoy'
        : 'Mañana';
    const subjects: Array<{ key: 'yo' | 'tu' | 'el' | 'nosotros'; label: string }> = [
      { key: 'yo', label: 'yo' },
      { key: 'tu', label: 'tú' },
      { key: 'el', label: 'la piloto' },
      { key: 'el', label: 'el capitán' },
      { key: 'nosotros', label: 'nosotros' },
    ];

    let pr = pick(subjects);
    let vb = pick(CONJ_BANK);
    let sig = `tense:${tenseWord}:${pr.label}:${vb.base}`;
    for (let t = 0; t < 12 && (seen.has(sig) || sig === lastSig); t++) {
      pr = pick(subjects);
      vb = pick(CONJ_BANK);
      sig = `tense:${tenseWord}:${pr.label}:${vb.base}`;
    }
    recordExerciseSignature(sig);
    const context = pick(vb.contexts);
    const correctForm = vb[tenseWord][pr.key];
    const wrongForms = shuffle(
      Array.from(
        new Set(
          [
            vb.Ayer[pr.key],
            vb.Hoy[pr.key],
            vb.Mañana[pr.key],
            vb[tenseWord].yo,
            vb[tenseWord].tu,
            vb[tenseWord].el,
            vb[tenseWord].nosotros,
          ].filter((f) => f !== correctForm)
        )
      )
    ).slice(0, 2);

    const levelNum = tenseWord === 'Ayer' ? 1 : tenseWord === 'Hoy' ? 2 : 3;
    const tenseName = tenseWord === 'Ayer' ? 'Pasado' : tenseWord === 'Hoy' ? 'Presente' : 'Futuro';
    return {
      id, area, level: levelNum, planetId: effectivePlanetId,
      kind: 'voice-tense',
      prompt: `${tenseWord}, ${pr.label} ___ ${context}. (${vb.base})`,
      tenseWord,
      pronounKey: pr.key,
      pronounLabel: pr.label.charAt(0).toUpperCase() + pr.label.slice(1),
      verbBase: vb.base,
      options: shuffle([correctForm, ...wrongForms]),
      answer: correctForm,
      tutorHint: `En ${tenseName} (${tenseWord}), decimos: "${pr.label} ${correctForm} ${context}".`,
      tutorSteps: [
        `Mira quién realiza la acción: ${pr.label}.`,
        `Mira cuándo ocurre: ${tenseWord} (${tenseName}).`,
        `Se dice: "${tenseWord}, ${pr.label} ${correctForm} ${context}".`,
      ],
    };
  }

  /* ---------- GALAXIA SONORA (MÚSICA REAL PROGRESIVA) ---------- */
  if (area === 'music') {
    if (effectivePlanetId === 'music_echo') {
      const patterns: Array<{ seq: BellNoteId[]; label: string }> = [
        { seq: ['DO', 'RE', 'MI'], label: 'Paso ascendente (3 notas)' },
        { seq: ['DO', 'MI', 'SOL'], label: 'Acorde feliz (DO–MI–SOL)' },
        { seq: ['SOL', 'MI', 'DO'], label: 'Regreso a casa (SOL–MI–DO)' },
        { seq: ['DO', 'SOL'], label: 'Salto de quinta (DO–SOL)' },
        { seq: ['DO', 'FA', 'SOL'], label: 'Cadencia clásica (DO–FA–SOL)' },
        { seq: ['MI', 'FA', 'SOL', 'SOL'], label: 'Himno de la Alegría' },
        { seq: ['DO', 'DO', 'SOL', 'SOL'], label: 'Estrellita, inicio' },
        { seq: ['SOL', 'FA', 'MI', 'RE', 'DO'], label: 'Escalera que baja a casa' },
        { seq: ['MI', 'SOL', 'LA', 'SOL'], label: 'Salto alegre en SOL' },
        { seq: ['DO', 'MI', 'RE', 'DO'], label: 'Ola musical (DO–MI–RE–DO)' },
        { seq: ['FA', 'LA', 'SOL', 'FA'], label: 'Motivo suave de FA' },
      ];
      const picked = pickFresh(patterns, (p) => `music:${p.seq.join('-')}`, externalRecentIds);
      recordExerciseSignature(`music:${picked.seq.join('-')}`);
      return {
        id,
        area: 'music',
        level: 1,
        planetId: effectivePlanetId,
        kind: 'music-echo',
        prompt: `Escucha y repite: ${picked.label}`,
        bellSeq: picked.seq,
        bellLabel: picked.label,
        answer: picked.seq.join('-'),
        tutorHint: `Pon atención al color y al sonido de cada campanita. Empieza con ${picked.seq[0]}.`,
        tutorSteps: [
          'Pulsa "Repetir Eco" para escuchar de nuevo.',
          `Las notas en orden son: ${picked.seq.join(', ')}.`,
          'Toca cada campanita despacito.',
        ],
      };
    }

    if (effectivePlanetId === 'music_glue') {
      const chords: Array<{ notes: BellNoteId[]; label: string }> = [
        { notes: ['DO', 'MI', 'SOL'], label: 'Acorde feliz de DO mayor' },
        { notes: ['FA', 'LA', 'DO'], label: 'Acorde dulce de FA mayor' },
        { notes: ['SOL', 'SI', 'RE'], label: 'Acorde brillante de SOL mayor' },
        { notes: ['RE', 'FA', 'LA'], label: 'Acorde suave de RE menor' },
        { notes: ['LA', 'DO', 'MI'], label: 'Acorde soñador de LA menor' },
      ];
      const chosen = pickFresh(chords, (c) => `chord:${c.label}`, externalRecentIds);
      recordExerciseSignature(`chord:${chosen.label}`);
      return {
        id,
        area: 'music',
        level: 2,
        planetId: effectivePlanetId,
        kind: 'music-glue',
        prompt: 'Une las 3 notas amigas para formar el acorde',
        glueChord: chosen.notes,
        glueLabel: chosen.label,
        answer: chosen.notes.join('+'),
        tutorHint: `Toca ${chosen.notes.join(', ')} para unirlas con líneas de luz.`,
        tutorSteps: [
          'Escucha cómo brillan juntas.',
          `Busca: ${chosen.notes.join(' + ')}.`,
          'Cuando se unen forman un acorde real.',
        ],
      };
    }

    if (effectivePlanetId === 'music_tension') {
      const tensionNote: 'SOL' | 'SI' = Math.random() > 0.5 ? 'SOL' : 'SI';
      return {
        id,
        area: 'music',
        level: 3,
        planetId: effectivePlanetId,
        kind: 'music-tension',
        prompt: `${tensionNote} siente emoción... ¡llévala a Casa!`,
        tensionNote,
        answer: 'DO',
        tutorHint: 'La campanita Roja "DO" es nuestra Casa donde la música descansa feliz.',
        tutorSteps: [
          `Escucha cómo ${tensionNote} pide regresar.`,
          'Toca la campanita Roja DO (Casa).',
          'Siente la calma al resolver.',
        ],
      };
    }

    // music_modes: El Tren de los Sabores
    const modes: Array<{ key: MusicalModeKey; label: string }> = [
      { key: 'jonico', label: 'Alegre (Jónico)' },
      { key: 'lidio', label: 'Celestial (Lidio)' },
      { key: 'mixolidio', label: 'Épico (Mixolidio)' },
      { key: 'eolico', label: 'Misterioso (Eólico)' },
    ];
    const target = pickFresh(modes, (m) => `mode:${m.key}`, externalRecentIds);
    recordExerciseSignature(`mode:${target.key}`);
    return {
      id,
      area: 'music',
      level: 4,
      planetId: effectivePlanetId,
      kind: 'music-modes',
      prompt: 'Escucha la melodía y elige su vagón de sabor',
      modeTarget: target.key,
      answer: target.key,
      tutorHint: 'Escucha si suena brillante y feliz, soñador, heroico o misterioso.',
      tutorSteps: [
        'Toca "Escuchar Melodía Secreta".',
        'Prueba los vagones para comparar.',
        `Esta melodía suena ${target.label}.`,
      ],
    };
  }

  /* ---------- GALAXIA DEL CORAZÓN (MORAL) ---------- */
  const targeted = MORAL_DILEMMAS.map((m, i) => ({ ...m, idx: i })).filter(
    (m) => m.planetId === effectivePlanetId
  );
  const pool = (targeted.length ? targeted : MORAL_DILEMMAS.map((m, i) => ({ ...m, idx: i }))).filter(
    (m) => !moralHistory.includes(m.idx)
  );
  const chosen = pickFresh(
    pool.length ? pool : targeted.length ? targeted : MORAL_DILEMMAS.map((m, i) => ({ ...m, idx: i })),
    (m) => `moral:${m.idx}`,
    externalRecentIds
  );
  recordExerciseSignature(`moral:${chosen.idx}`);
  return {
    id,
    area: 'moral',
    level: Math.max(1, Math.min(4, PLANET_CATALOG.moral.find((p) => p.id === effectivePlanetId)?.level || 1)),
    planetId: effectivePlanetId,
    kind: 'moral-comic',
    prompt: `Decisión sobre ${chosen.value.toLowerCase()}`,
    moralId: chosen.idx,
    moralValue: chosen.value,
    moralScene: chosen.scene(playerName),
    moralOptions: shuffle(chosen.options),
    tutorHint: 'Ponte en los zapatos de la otra persona antes de elegir.',
    tutorSteps: [
      'Imagina cómo se sentirían los demás con cada opción.',
      'Elige la acción honesta, amable y cooperativa.',
      'Si nos equivocamos, siempre podemos reparar el daño.',
    ],
  };
}

// Legacy wrapper for any older callers
export function generateChallenge(
  area: GalaxyType,
  level: number,
  playerName: string,
  readHistory: number[] = [],
  moralHistory: number[] = [],
  ageStage: AgeStage = 'primaria_baja'
): Challenge {
  const planets = PLANET_CATALOG[area];
  const pl = planets[Math.max(0, Math.min(planets.length - 1, level - 1))];
  return generatePlanetChallenge(area, pl?.id, 'planet', playerName, readHistory, moralHistory, {}, [], ageStage);
}
