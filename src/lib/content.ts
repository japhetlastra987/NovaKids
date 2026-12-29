import { GalaxyType, MissionMode, PLANET_CATALOG } from '../types';
import { IllustrationKey } from '../components/WordIllustration';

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
  | 'moral-comic'; // Galaxia del Corazón: dilemas por valor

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
  subTotal?: number;
  subTake?: number;
  groupsCount?: number;
  perGroup?: number;
  totalItems?: number;
  bucketsCount?: number;
  numerator?: number;
  denominator?: number;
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
  sequenceSteps?: string[]; // Correct order [first, second, third]
  sequenceShuffled?: string[];
  // Moral fields
  moralId?: number;
  moralValue?: string;
  moralScene?: string;
  moralOptions?: MoralOption[];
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

  /* ---------- GALAXIA NUMÉRICA ---------- */
  if (area === 'math') {
    if (effectivePlanetId === 'math_add') {
      if (Math.random() > 0.45) {
        const target = randInt(2, 9);
        return {
          id, area, level: 1, planetId: effectivePlanetId,
          kind: 'math-count-crystals',
          prompt: `Carga exactamente ${target} cristales en la caja`,
          targetCount: target,
          answer: String(target),
          tutorHint: `Cada cristal que tocas suma 1. Cuenta en voz alta hasta ${target}.`,
          tutorSteps: [
            'Toca un cristal brillante para guardarlo en la caja.',
            `Sigue contando: 1, 2, 3... hasta llegar a ${target}.`,
            'Si pones uno de más, tócalo en la caja para sacarlo.',
          ],
        };
      }
      const a = randInt(4, 18);
      const b = randInt(2, 12);
      const ans = a + b;
      return {
        id, area, level: 1, planetId: effectivePlanetId,
        kind: 'math-mental',
        prompt: `${a} + ${b} = ?`,
        options: makeNumericOptions(ans, 5),
        answer: String(ans),
        tutorHint: `Empieza en ${a} y cuenta ${b} hacia adelante.`,
        tutorSteps: [`Guarda ${a} en tu mente.`, `Avanza ${b} pasitos hacia arriba.`, `Llegarás exactamente a ${ans}.`],
      };
    }

    if (effectivePlanetId === 'math_sub') {
      if (Math.random() > 0.4) {
        const total = randInt(6, 12);
        const take = randInt(2, Math.min(5, total - 1));
        const ans = total - take;
        return {
          id, area, level: 2, planetId: effectivePlanetId,
          kind: 'math-subtract',
          prompt: `Si tienes ${total} estrellas y quitas ${take}, ¿cuántas quedan?`,
          subTotal: total,
          subTake: take,
          options: makeNumericOptions(ans, 4),
          answer: String(ans),
          tutorHint: `Cuenta las estrellas que siguen encendidas después de quitar ${take}.`,
          tutorSteps: [`Había ${total} estrellas.`, `Se apagaron ${take}.`, `Cuenta las que quedan: son ${ans}.`],
        };
      }
      const a = randInt(16, 40);
      const b = randInt(4, 14);
      const ans = a - b;
      return {
        id, area, level: 2, planetId: effectivePlanetId,
        kind: 'math-mental',
        prompt: `${a} − ${b} = ?`,
        options: makeNumericOptions(ans, 5),
        answer: String(ans),
        tutorHint: `Empieza en ${a} y retrocede ${b}.`,
        tutorSteps: [`Empieza en ${a}.`, `Quita ${b} poco a poco.`, `El resultado es ${ans}.`],
      };
    }

    if (effectivePlanetId === 'math_mul') {
      const g = randInt(2, 5);
      const per = randInt(2, 5);
      const ans = g * per;
      return {
        id, area, level: 3, planetId: effectivePlanetId,
        kind: 'math-groups',
        prompt: `${g} grupos con ${per} estrellas cada uno`,
        groupsCount: g, perGroup: per,
        options: makeNumericOptions(ans, 5),
        answer: String(ans),
        tutorHint: `Multiplicar es sumar grupos iguales: ${g} veces ${per} = ${ans}.`,
        tutorSteps: [
          `Observa que hay ${g} cápsulas iguales.`,
          `Cuenta cuántas estrellas hay en cada una (${per}).`,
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
        prompt: `Reparte ${total} cristales por igual en ${buckets} cofres`,
        totalItems: total, bucketsCount: buckets,
        answer: String(each),
        options: makeNumericOptions(each, 3),
        tutorHint: `Dividir es repartir igual: ${total} ÷ ${buckets} = ${each}.`,
        tutorSteps: ['Imagina dar 1 cristal a cada cofre por turno.', `Repite hasta usar los ${total}.`, `A cada cofre le tocan ${each}.`],
      };
    }

    // math_frac
    if (Math.random() > 0.42) {
      const den = pick([3, 4, 5, 6, 8]);
      const num = randInt(1, den - 1);
      return {
        id, area, level: 5, planetId: effectivePlanetId,
        kind: 'math-fraction-cells',
        prompt: `Llena ${num}/${den} de la barra de energía`,
        numerator: num, denominator: den,
        answer: String(num),
        tutorHint: `Abajo (${den}) es el total de celdas. Arriba (${num}) cuántas se encienden.`,
        tutorSteps: [`La barra tiene ${den} partes iguales.`, `Toca exactamente ${num} celdas.`, 'Luego pulsa "Confirmar carga".'],
      };
    }
    const den = pick([4, 6, 8]);
    const isAdd = Math.random() > 0.35;
    let n1 = randInt(1, den - 2);
    let n2 = isAdd ? randInt(1, den - n1) : randInt(1, Math.max(1, n1 - 1));
    if (!isAdd && n1 <= n2) { n1 = den - 1; n2 = 1; }
    const resNum = isAdd ? n1 + n2 : n1 - n2;
    return {
      id, area, level: 5, planetId: effectivePlanetId,
      kind: 'math-fraction-ops',
      prompt: `${n1}/${den} ${isAdd ? '+' : '−'} ${n2}/${den} = ?`,
      numerator: resNum, denominator: den,
      answer: `${resNum}/${den}`,
      options: makeFractionOptions(resNum, den),
      tutorHint: `Como abajo ambos dicen ${den}, solo ${isAdd ? 'sumamos' : 'restamos'} los números de arriba.`,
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

  /* ---------- GALAXIA DEL TIEMPO ---------- */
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
    // Filter tense items gently favoring current planet (while always offering all 3 choices!)
    const desired =
      effectivePlanetId === 'time_past'
        ? 'Ayer'
        : effectivePlanetId === 'time_present'
        ? 'Hoy'
        : 'Mañana';
    const matching = TENSE_ITEMS.filter((t) => t.answer === desired);
    const it = Math.random() < 0.72 && matching.length ? pick(matching) : pick(TENSE_ITEMS);
    const levelNum = desired === 'Ayer' ? 1 : desired === 'Hoy' ? 2 : 3;
    return {
      id, area, level: levelNum, planetId: effectivePlanetId,
      kind: 'voice-tense',
      prompt: it.sentence,
      tenseWord: it.answer,
      options: ['Ayer', 'Hoy', 'Mañana'],
      answer: it.answer,
      tutorHint: it.explain,
      tutorSteps: [
        `Busca la acción: "${it.verb}".`,
        '¿Ya pasó (Ayer), pasa ahora (Hoy) o pasará después (Mañana)?',
        it.explain,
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
