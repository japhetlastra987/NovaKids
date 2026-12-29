import { GalaxyType, MissionMode, PLANET_CATALOG } from '../types';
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
  | 'music-glue' // El Glue Mágico: acordes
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
  glueChord?: BellNoteId[];
  glueLabel?: string;
  tensionNote?: 'SOL' | 'SI';
  modeTarget?: MusicalModeKey;
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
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
];

/* ==================== CHALLENGE GENERATOR ==================== */
export function generatePlanetChallenge(
  area: GalaxyType,
  planetId: string | undefined,
  mode: MissionMode,
  playerName: string,
  readHistory: number[] = [],
  moralHistory: number[] = [],
  planetProgress: Record<string, number> = {}
): Challenge {
  // For Sun boss or Comet mode, pick a planet from this galaxy!
  let effectivePlanetId = planetId;
  if (mode === 'comet') {
    const mastered = PLANET_CATALOG[area].filter((pl) => (planetProgress[pl.id] || 0) >= 100);
    const pool = mastered.length > 0 ? mastered : PLANET_CATALOG[area];
    effectivePlanetId = pick(pool).id;
  } else if (mode === 'sun' || !effectivePlanetId) {
    effectivePlanetId = pick(PLANET_CATALOG[area]).id;
  }

  const id = `ch_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;

  /* ---------- GALAXIA NUMÉRICA (MONTESSORI TÁCTIL) ---------- */
  if (area === 'math') {
    if (effectivePlanetId === 'math_add') {
      const a = randInt(1, 5);
      const b = randInt(1, 5);
      const ans = a + b;
      return {
        id, area, level: 1, planetId: effectivePlanetId,
        kind: 'math-count-crystals',
        prompt: `Junta ${a} asteroides + ${b} estrellas en el reactor`,
        addA: a,
        addB: b,
        targetCount: ans,
        answer: String(ans),
        tutorHint: `Toca cada asteroide y cada estrella para llevarlos al reactor. Suma en voz alta.`,
        tutorSteps: [
          `Primero toca los ${a} asteroides.`,
          `Luego toca las ${b} estrellas.`,
          `En total hay ${ans} en el reactor.`,
        ],
      };
    }

    if (effectivePlanetId === 'math_sub') {
      const total = randInt(5, 10);
      const take = randInt(1, Math.min(5, total - 1));
      const ans = total - take;
      return {
        id, area, level: 2, planetId: effectivePlanetId,
        kind: 'math-subtract',
        prompt: `Destruye ${take} meteoritos con tu láser`,
        subTotal: total,
        subTake: take,
        options: makeNumericOptions(ans, 4),
        answer: String(ans),
        tutorHint: `Cuenta los meteoritos que quedaron enteros después de lanzar tu láser.`,
        tutorSteps: [`Había ${total} meteoritos.`, `Destruiste ${take}.`, `Quedan ${ans} enteros.`],
      };
    }

    if (effectivePlanetId === 'math_mul') {
      const g = randInt(2, 4);
      const per = randInt(2, 4);
      const ans = g * per;
      return {
        id, area, level: 3, planetId: effectivePlanetId,
        kind: 'math-groups',
        prompt: `Llena ${g} cápsulas con ${per} cristales cada una`,
        groupsCount: g, perGroup: per,
        options: makeNumericOptions(ans, 5),
        answer: String(ans),
        tutorHint: `Multiplicar es sumar grupos iguales: ${g} veces ${per} = ${ans}.`,
        tutorSteps: [
          `Toca cada una de las ${g} cápsulas.`,
          `Cada una guarda ${per} cristales.`,
          `Suma de ${per} en ${per}: ${Array.from({ length: g }, (_, i) => (i + 1) * per).join(', ')}.`,
        ],
      };
    }

    if (effectivePlanetId === 'math_div') {
      const buckets = randInt(2, 4);
      const each = randInt(2, 4);
      const total = buckets * each;
      return {
        id, area, level: 4, planetId: effectivePlanetId,
        kind: 'math-divide',
        prompt: `Reparte ${total} baterías iguales entre ${buckets} amigos`,
        totalItems: total, bucketsCount: buckets,
        answer: String(each),
        options: makeNumericOptions(each, 3),
        tutorHint: `Dale una batería a cada amigo por turno hasta vaciar el montón.`,
        tutorSteps: ['Toca al Amigo 1, luego al 2...', `Sigue hasta usar las ${total}.`, `A cada uno le tocan ${each}.`],
      };
    }

    if (effectivePlanetId === 'math_frac') {
      const den = pick([3, 4, 5, 6, 8]);
      const num = randInt(1, den - 1);
      return {
        id, area, level: 5, planetId: effectivePlanetId,
        kind: 'math-fraction-cells',
        prompt: `Enciende ${num}/${den} del cristal espacial`,
        numerator: num, denominator: den,
        answer: String(num),
        tutorHint: `Abajo (${den}) son todas las rebanadas. Arriba (${num}) cuántas iluminas.`,
        tutorSteps: [`Hay ${den} rebanadas iguales.`, `Toca exactamente ${num} rebanadas.`, 'Luego pulsa "Confirmar corte".'],
      };
    }

    // Escalón 6: math_frac_ops (Fusión de Escudos)
    const den = pick([4, 6, 8]);
    const isAdd = Math.random() > 0.35;
    let n1 = randInt(1, den - 2);
    let n2 = isAdd ? randInt(1, den - n1) : randInt(1, Math.max(1, n1 - 1));
    if (!isAdd && n1 <= n2) { n1 = den - 1; n2 = 1; }
    const resNum = isAdd ? n1 + n2 : n1 - n2;
    return {
      id, area, level: 6, planetId: effectivePlanetId,
      kind: 'math-fraction-ops',
      prompt: `Fusiona el escudo: ${n1}/${den} ${isAdd ? '+' : '−'} ${n2}/${den}`,
      numerator: resNum, denominator: den,
      fracN1: n1, fracN2: n2, fracIsAdd: isAdd,
      answer: `${resNum}/${den}`,
      options: makeFractionOptions(resNum, den),
      tutorHint: `Toca el escudo para ver la fusión: abajo se queda ${den}.`,
      tutorSteps: [`El denominador es igual: ${den}.`, isAdd ? `${n1} + ${n2} = ${resNum}` : `${n1} − ${n2} = ${resNum}`, `La respuesta es ${resNum}/${den}.`],
    };
  }

  /* ---------- GALAXIA DE LAS LETRAS Y LA VOZ ---------- */
  if (area === 'reading') {
    if (effectivePlanetId === 'read_puzzle') {
      const roll = Math.random();
      if (roll < 0.42) {
        const it = pick(MISSING_LETTER_WORDS);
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
        const it = pick(SYLLABLE_ITEMS);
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
      const it = pick(VOICE_WORDS);
      return {
        id, area, level: 1, planetId: effectivePlanetId,
        kind: 'voice-word',
        prompt: 'Mantén presionado para decir la palabra',
        targetPhrase: it.word,
        emotionCue: it.hint,
        tutorHint: it.hint,
        tutorSteps: ['Escucha primero cómo suena.', 'Mantén el micrófono y dila despacio.', '¡Escucha tu propia voz al soltar!'],
      };
    }

    if (effectivePlanetId === 'read_connect') {
      const it = pick(CONNECT_IDEAS);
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
        tutorSteps: ['Lee la oración en voz alta.', 'Fíjate en el personaje o cosa principal.', `Toca el dibujo de "${it.correctLabel}".`],
      };
    }

    if (effectivePlanetId === 'read_theater') {
      const it = Math.random() > 0.35 ? pick(DRAMA_LINES) : pick(DUBBING_SCENES);
      return {
        id, area, level: 3, planetId: effectivePlanetId,
        kind: 'voice-drama',
        prompt: 'Actúa esta frase con tu voz',
        targetPhrase: it.phrase,
        emotionTag: it.emotion,
        emotionCue: it.cue,
        tutorHint: it.cue,
        tutorSteps: ['Mira los signos ¡! o ¿? para saber el tono.', 'Mantén presionado el micrófono y actúa.', 'Escucha tu actuación al soltar.'],
      };
    }

    // read_stories
    const pool = READINGS.map((r, i) => ({ ...r, idx: i })).filter((r) => !readHistory.includes(r.idx));
    const chosen = pool.length ? pick(pool) : { ...pick(READINGS), idx: 0 };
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

  /* ---------- GALAXIA DEL TIEMPO (CON PRONOMBRES) ---------- */
  if (area === 'time') {
    if (effectivePlanetId === 'time_order') {
      const story = pick(SEQUENCE_STORIES);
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
      Ayer: Record<'yo' | 'tu' | 'el' | 'nosotros', string>;
      Hoy: Record<'yo' | 'tu' | 'el' | 'nosotros', string>;
      Mañana: Record<'yo' | 'tu' | 'el' | 'nosotros', string>;
    }> = [
      {
        base: 'estar',
        Ayer: { yo: 'estuve', tu: 'estuviste', el: 'estuvo', nosotros: 'estuvimos' },
        Hoy: { yo: 'estoy', tu: 'estás', el: 'está', nosotros: 'estamos' },
        Mañana: { yo: 'estaré', tu: 'estarás', el: 'estará', nosotros: 'estaremos' },
      },
      {
        base: 'jugar',
        Ayer: { yo: 'jugué', tu: 'jugaste', el: 'jugó', nosotros: 'jugamos' },
        Hoy: { yo: 'juego', tu: 'juegas', el: 'juega', nosotros: 'jugamos' },
        Mañana: { yo: 'jugaré', tu: 'jugarás', el: 'jugará', nosotros: 'jugaremos' },
      },
      {
        base: 'viajar',
        Ayer: { yo: 'viajé', tu: 'viajaste', el: 'viajó', nosotros: 'viajamos' },
        Hoy: { yo: 'viajo', tu: 'viajas', el: 'viaja', nosotros: 'viajamos' },
        Mañana: { yo: 'viajaré', tu: 'viajarás', el: 'viajará', nosotros: 'viajaremos' },
      },
      {
        base: 'cantar',
        Ayer: { yo: 'canté', tu: 'cantaste', el: 'cantó', nosotros: 'cantamos' },
        Hoy: { yo: 'canto', tu: 'cantas', el: 'canta', nosotros: 'cantamos' },
        Mañana: { yo: 'cantaré', tu: 'cantarás', el: 'cantará', nosotros: 'cantaremos' },
      },
    ];

    const tenseWord: 'Ayer' | 'Hoy' | 'Mañana' =
      effectivePlanetId === 'time_past'
        ? 'Ayer'
        : effectivePlanetId === 'time_present'
        ? 'Hoy'
        : 'Mañana';
    const pronouns: Array<{ key: 'yo' | 'tu' | 'el' | 'nosotros'; label: string }> = [
      { key: 'yo', label: 'Yo' },
      { key: 'tu', label: 'Tú' },
      { key: 'el', label: 'Él / Ella' },
      { key: 'nosotros', label: 'Nosotros' },
    ];
    const pr = pick(pronouns);
    const vb = pick(CONJ_BANK);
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
      prompt: `${tenseWord}, ${pr.label} ___ (${vb.base})`,
      tenseWord,
      pronounKey: pr.key,
      pronounLabel: pr.label,
      verbBase: vb.base,
      options: shuffle([correctForm, ...wrongForms]),
      answer: correctForm,
      tutorHint: `En ${tenseName} (${tenseWord}), decimos: "${pr.label} ${correctForm}".`,
      tutorSteps: [
        `Mira el personaje: ${pr.label}.`,
        `Mira el tiempo: ${tenseWord} (${tenseName}).`,
        `Se dice: "${pr.label} ${correctForm}".`,
      ],
    };
  }

  /* ---------- GALAXIA SONORA (MÚSICA ILUSTRADA) ---------- */
  if (area === 'music') {
    if (effectivePlanetId === 'music_echo') {
      const patterns: BellNoteId[][] = [
        ['DO', 'MI', 'SOL'],
        ['DO', 'RE', 'MI'],
        ['SOL', 'MI', 'DO'],
        ['DO', 'FA', 'SOL'],
        ['MI', 'SOL', 'LA', 'SOL'],
        ['DO', 'MI', 'RE', 'DO'],
        ['FA', 'SOL', 'LA'],
        ['DO', 'SOL', 'MI', 'DO'],
      ];
      const seq = pick(patterns);
      return {
        id,
        area: 'music',
        level: 1,
        planetId: effectivePlanetId,
        kind: 'music-echo',
        prompt: 'Escucha y repite la melodía con las campanitas',
        bellSeq: seq,
        answer: seq.join('-'),
        tutorHint: `Pon mucha atención al color y sonido de cada campanita. Empieza con ${seq[0]}.`,
        tutorSteps: [
          'Pulsa "Repetir Eco" para escuchar de nuevo.',
          `Las notas en orden son: ${seq.join(' → ')}.`,
          'Toca cada campanita despacito.',
        ],
      };
    }

    if (effectivePlanetId === 'music_glue') {
      const chords: Array<{ notes: BellNoteId[]; label: string }> = [
        { notes: ['DO', 'MI', 'SOL'], label: 'Acorde Feliz de DO' },
        { notes: ['FA', 'LA', 'DO'], label: 'Acorde Dulce de FA' },
        { notes: ['SOL', 'SI', 'RE'], label: 'Acorde Brillante de SOL' },
        { notes: ['RE', 'FA', 'LA'], label: 'Acorde Suave de RE' },
      ];
      const chosen = pick(chords);
      return {
        id,
        area: 'music',
        level: 2,
        planetId: effectivePlanetId,
        kind: 'music-glue',
        prompt: `Une las 3 notas amigas con el Glue Mágico`,
        glueChord: chosen.notes,
        glueLabel: chosen.label,
        answer: chosen.notes.join('+'),
        tutorHint: `Toca ${chosen.notes.join(', ')} para unirlas con líneas de luz.`,
        tutorSteps: [
          'Escucha cómo brillan juntas.',
          `Busca: ${chosen.notes.join(' + ')}.`,
          'Cuando se unen forman un acorde.',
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
      { key: 'lidio', label: 'Mágico (Lidio)' },
      { key: 'mixolidio', label: 'Épico (Mixolidio)' },
      { key: 'eolico', label: 'Misterioso (Eólico)' },
    ];
    const target = pick(modes);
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
  const chosen = pool.length ? pick(pool) : targeted.length ? pick(targeted) : { ...pick(MORAL_DILEMMAS), idx: 0 };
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
  moralHistory: number[] = []
): Challenge {
  const planets = PLANET_CATALOG[area];
  const pl = planets[Math.max(0, Math.min(planets.length - 1, level - 1))];
  return generatePlanetChallenge(area, pl?.id, 'planet', playerName, readHistory, moralHistory);
}
