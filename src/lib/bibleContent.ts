import { BibleSceneId } from '../components/BibleScenes';

export interface BibleStoryDef {
  id: string;
  title: string;
  scene: BibleSceneId;
  color: string;
  shortVerse: string;
  verseRef: string;
  // Level 1: Keywords + Hold-to-Talk pronunciation
  level1Keywords: Array<{ word: string; meaning: string }>;
  // Level 2: Short dramatic sentences (¡! ¿?)
  level2Sentences: string[];
  // Level 3: Narrative chapter + True/False & comprehension
  level3Text: string;
  level3Question: string;
  level3Options: string[];
  level3Answer: string;
  level3TF: string;
  level3TFAnswer: 'Verdadero' | 'Falso';
  // Level 4: Complete story + verb tense identification (Ayer/Hoy/Mañana)
  level4Text: string;
  level4TensePrompt: string;
  level4TenseAnswer: 'Ayer' | 'Hoy' | 'Mañana';
  level4TenseExplain: string;
  familyQuestion: string;
}

export const BIBLE_STORIES: BibleStoryDef[] = [
  {
    id: 'creation',
    title: 'La Creación',
    scene: 'creation',
    color: '#38bdf8',
    shortVerse: 'Vio Dios todo lo que había hecho, y era muy bueno.',
    verseRef: 'Génesis 1:31',
    level1Keywords: [
      { word: 'Luz', meaning: 'Dios creó la luz' },
      { word: 'Agua', meaning: 'El mar azul y limpio' },
      { word: 'Estrellas', meaning: 'Brillan en la noche' },
    ],
    level2Sentences: [
      '¡Dios dijo: "Sea la luz" y todo brilló!',
      '¿Te gustan los árboles, los peces y las estrellas?',
      '¡Todo lo hizo con mucho amor para ti!',
    ],
    level3Text:
      'Al principio no había luz ni flores. Con su voz poderosa, Dios creó el cielo azul, el mar tranquilo, los árboles verdes, los animales y las estrellas que cuidan la noche. Al terminar, sonrió porque todo era muy bueno.',
    level3Question: '¿Cómo dijo Dios que era todo lo que creó?',
    level3Options: ['Muy bueno', 'Muy gris', 'Muy pequeño'],
    level3Answer: 'Muy bueno',
    level3TF: 'Dios creó el sol, las plantas y los animales con amor.',
    level3TFAnswer: 'Verdadero',
    level4Text:
      'En seis días maravillosos, Dios formó nuestro hogar lleno de color, música y vida. Hizo la luz para el día y la luna para descansar. Luego creó a las personas con un corazón capaz de amar, cuidar la naturaleza y dar gracias cada mañana.',
    level4TensePrompt: 'Ayer Dios ___ las estrellas en el cielo. (crear)',
    level4TenseAnswer: 'Ayer',
    level4TenseExplain: 'Creó ya sucedió en el pasado (Ayer).',
    familyQuestion: '¿Qué parte de la creación de Dios te hace sonreír más hoy?',
  },
  {
    id: 'eden',
    title: 'Adán y Eva en el Edén',
    scene: 'eden',
    color: '#34d399',
    shortVerse: 'El Señor Dios puso al hombre en el jardín para cuidarlo.',
    verseRef: 'Génesis 2:15',
    level1Keywords: [
      { word: 'Jardín', meaning: 'Un lugar lleno de paz' },
      { word: 'Río', meaning: 'Agua limpia y fresca' },
      { word: 'Cuidar', meaning: 'Proteger a los animales' },
    ],
    level2Sentences: [
      '¡El jardín del Edén era hermoso y tranquilo!',
      '¿Sabes qué trabajo les dio Dios a Adán y Eva?',
      '¡Cuidar las flores y ser amigos de los animales!',
    ],
    level3Text:
      'Dios plantó un jardín especial llamado Edén con árboles de frutas dulces y un río brillante. Allí vivían Adán y Eva en paz, poniendo nombres a los animales y cuidando cada planta con cariño.',
    level3Question: '¿Qué les encargó Dios a Adán y Eva en el Edén?',
    level3Options: ['Cuidar el jardín y los animales', 'Destruir las flores', 'Dormir todo el día'],
    level3Answer: 'Cuidar el jardín y los animales',
    level3TF: 'El jardín del Edén estaba lleno de ríos y árboles hermosos.',
    level3TFAnswer: 'Verdadero',
    level4Text:
      'En el Edén, Adán y Eva caminaban con Dios y disfrutaban su amistad cada tarde. Dios les enseñó que obedecer y cuidar lo que Él nos regala nos mantiene seguros y felices. Hoy también podemos cuidar nuestra casa y la naturaleza.',
    level4TensePrompt: 'Hoy nosotros ___ el jardín y los animales. (cuidar)',
    level4TenseAnswer: 'Hoy',
    level4TenseExplain: 'Cuidamos es una acción del presente (Hoy).',
    familyQuestion: '¿Cómo podemos cuidar hoy la creación de Dios en nuestra casa?',
  },
  {
    id: 'noah',
    title: 'El Arca de Noé',
    scene: 'noah',
    color: '#a855f7',
    shortVerse: 'He puesto mi arco en las nubes como promesa.',
    verseRef: 'Génesis 9:13',
    level1Keywords: [
      { word: 'Arca', meaning: 'Un barco gigante de madera' },
      { word: 'Paloma', meaning: 'Llevó paz y esperanza' },
      { word: 'Arcoíris', meaning: 'La promesa de Dios' },
    ],
    level2Sentences: [
      '¡Llovió fuerte, pero todos estaban seguros dentro!',
      '¿Viste los colores brillantes del arcoíris?',
      '¡Dios siempre cumple sus promesas!',
    ],
    level3Text:
      'Noé escuchó a Dios y construyó un arca enorme de madera. Cuando llegó la lluvia, su familia y muchos animales estuvieron protegidos adentro. Al final, salió el sol y Dios pintó un arcoíris en el cielo.',
    level3Question: '¿Qué puso Dios en el cielo al terminar la lluvia?',
    level3Options: ['Un arcoíris de promesa', 'Una nube gris', 'Un tren de hierro'],
    level3Answer: 'Un arcoíris de promesa',
    level3TF: 'Noé construyó el arca obedeciendo a Dios.',
    level3TFAnswer: 'Verdadero',
    level4Text:
      'Aunque otros no entendían por qué Noé hacía un barco tan grande en tierra seca, él confió y obedeció con paciencia. Dios cuidó a cada animalito dentro del arca y, cuando las aguas bajaron, una paloma anunció nueva vida bajo el arcoíris.',
    level4TensePrompt: 'Mañana Dios ___ siempre sus promesas. (cumplir)',
    level4TenseAnswer: 'Mañana',
    level4TenseExplain: 'Cumplirá habla del futuro (Mañana).',
    familyQuestion: '¿Cuándo hemos visto que obedecer con paciencia trae algo muy bueno?',
  },
  {
    id: 'david',
    title: 'David y Goliat',
    scene: 'david',
    color: '#facc15',
    shortVerse: 'Sé fuerte y valiente; no tengas miedo.',
    verseRef: 'Josué 1:9',
    level1Keywords: [
      { word: 'Valiente', meaning: 'Confiar aunque sea difícil' },
      { word: 'Fe', meaning: 'Saber que Dios va contigo' },
      { word: 'Paz', meaning: 'Corazón tranquilo' },
    ],
    level2Sentences: [
      '¡David era pequeño, pero su fe era gigante!',
      '¿Por qué no tuvo miedo ante Goliat?',
      '¡Porque sabía que Dios estaba con él!',
    ],
    level3Text:
      'David cuidaba ovejas con amor y tocaba el arpa. Un día enfrentó al gigante Goliat. Aunque todos tenían miedo, David recordó que Dios lo ayudaría. Con valentía y fe, protegió a su pueblo.',
    level3Question: '¿Qué le dio fuerza y valentía a David?',
    level3Options: ['Confiar en Dios', 'Tener la armadura más grande', 'Esconderse en una cueva'],
    level3Answer: 'Confiar en Dios',
    level3TF: 'David era muy grande y pesado como Goliat.',
    level3TFAnswer: 'Falso',
    level4Text:
      'Muchas personas pensaron que David era demasiado joven para ayudar, pero Dios no mira el tamaño, sino el corazón. David avanzó con calma sabiendo que no caminaba solo. Tú también puedes ser valiente con la ayuda de Dios.',
    level4TensePrompt: 'Hoy David ___ con valentía en Dios. (confiar)',
    level4TenseAnswer: 'Hoy',
    level4TenseExplain: 'Confía ocurre en el presente (Hoy).',
    familyQuestion: '¿Qué cosa grande o difícil podemos entregarle a Dios en oración hoy?',
  },
  {
    id: 'samaritan',
    title: 'El Buen Samaritano',
    scene: 'samaritan',
    color: '#fb7185',
    shortVerse: 'Ama a tu prójimo como a ti mismo.',
    verseRef: 'Marcos 12:31',
    level1Keywords: [
      { word: 'Ayudar', meaning: 'Tender una mano amiga' },
      { word: 'Amor', meaning: 'Cuidar a los demás' },
      { word: 'Bondad', meaning: 'Hacer el bien siempre' },
    ],
    level2Sentences: [
      '¡Un viajero necesitaba ayuda en el camino!',
      '¿Quién se detuvo a cuidarlo con amor?',
      '¡El buen samaritano tuvo un corazón amable!',
    ],
    level3Text:
      'Un hombre se lastimó en el camino y dos personas siguieron de largo sin ayudarlo. Pero un samaritano se detuvo, curó sus heridas, lo llevó a descansar y cuidó de él sin pedir nada a cambio.',
    level3Question: '¿Qué hizo el buen samaritano por el viajero?',
    level3Options: ['Se detuvo y lo cuidó con amor', 'Pasó corriendo sin mirar', 'Se llevó sus cosas'],
    level3Answer: 'Se detuvo y lo cuidó con amor',
    level3TF: 'El buen samaritano ignoró al viajero lastimado.',
    level3TFAnswer: 'Falso',
    level4Text:
      'Jesús contó esta historia para enseñarnos quién es nuestro prójimo: cualquier persona que necesite una sonrisa, ayuda o respeto. Amar de verdad se demuestra con acciones pequeñas y generosas cada día.',
    level4TensePrompt: 'Mañana yo ___ a quien necesite una mano. (ayudar)',
    level4TenseAnswer: 'Mañana',
    level4TenseExplain: 'Ayudaré señala una acción futura (Mañana).',
    familyQuestion: '¿A quién podemos demostrar bondad o perdón esta semana?',
  },
  {
    id: 'storm',
    title: 'Jesús calma la tormenta',
    scene: 'storm',
    color: '#22d3ee',
    shortVerse: 'No tengas miedo, Yo estoy contigo.',
    verseRef: 'Isaías 41:10',
    level1Keywords: [
      { word: 'Barca', meaning: 'Donde viajaban los amigos' },
      { word: 'Calma', meaning: 'Cuando todo queda en paz' },
      { word: 'Jesús', meaning: 'Nuestro amigo fiel' },
    ],
    level2Sentences: [
      '¡El viento soplaba fuerte y las olas subían!',
      '¿Qué hizo Jesús cuando lo llamaron?',
      '¡Dijo: "Calla, enmudece" y llegó la paz!',
    ],
    level3Text:
      'Los discípulos iban en una barca y comenzó una tormenta fuerte. Asustados, despertaron a Jesús. Él se levantó, habló con paz al viento y al mar, y al instante todo quedó tranquilo y sereno.',
    level3Question: '¿Qué pasó cuando Jesús habló a la tormenta?',
    level3Options: ['El mar y el viento se calmaron', 'La lluvia se hizo más fuerte', 'La barca desapareció'],
    level3Answer: 'El mar y el viento se calmaron',
    level3TF: 'Jesús tiene poder para traer paz en medio del miedo.',
    level3TFAnswer: 'Verdadero',
    level4Text:
      'A veces nuestros pensamientos o emociones se sienten como olas grandes en una tormenta. Igual que en la barca, podemos llamar a Jesús en oración, respirar despacio y recordar que Él siempre cuida nuestro corazón con paz.',
    level4TensePrompt: 'Ayer Jesús ___ el viento y el mar. (calmar)',
    level4TenseAnswer: 'Ayer',
    level4TenseExplain: 'Calmó es una acción del pasado (Ayer).',
    familyQuestion: '¿Qué nos ayuda a recordar que Jesús está con nosotros cuando sentimos miedo?',
  },
  {
    id: 'daniel',
    title: 'Daniel y los leones',
    scene: 'daniel',
    color: '#fb923c',
    shortVerse: 'Mi Dios envió a su ángel y cerró la boca de los leones.',
    verseRef: 'Daniel 6:22',
    level1Keywords: [
      { word: 'Orar', meaning: 'Hablar con Dios cada día' },
      { word: 'Ángel', meaning: 'Mensajero de paz de Dios' },
      { word: 'León', meaning: 'Animal fuerte que quedó en paz' },
    ],
    level2Sentences: [
      '¡Daniel oraba a Dios tres veces cada día!',
      '¿Sintió miedo cuando cayó en el foso?',
      '¡Dios envió un ángel y los leones se calmaron!',
    ],
    level3Text:
      'Daniel amaba mucho a Dios y oraba con gratitud todos los días junto a su ventana. Unos hombres envidiosos lo llevaron a un foso lleno de leones. Durante la noche, Dios envió a su ángel para protegerlo, y por la mañana Daniel salió sano y feliz.',
    level3Question: '¿Quién protegió a Daniel durante la noche?',
    level3Options: ['Dios envió a su ángel', 'Una puerta de madera', 'Un gigante'],
    level3Answer: 'Dios envió a su ángel',
    level3TF: 'Daniel dejó de hablar con Dios cuando sintió peligro.',
    level3TFAnswer: 'Falso',
    level4Text:
      'Daniel fue fiel en lo pequeño mucho antes de llegar al foso. Cada mañana, tarde y noche abría su ventana para agradecer y pedir sabiduría. Su historia nos recuerda que hablar con Dios nos da calma y valentía en cualquier lugar.',
    level4TensePrompt: 'Ayer Daniel ___ con gratitud junto a la ventana. (orar)',
    level4TenseAnswer: 'Ayer',
    level4TenseExplain: 'Oró es una acción del pasado (Ayer).',
    familyQuestion: '¿En qué momento del día nos gusta orar juntos en familia?',
  },
  {
    id: 'lost_sheep',
    title: 'La oveja perdida',
    scene: 'lost_sheep',
    color: '#a78bfa',
    shortVerse: 'Alégrense conmigo, porque encontré a mi oveja perdida.',
    verseRef: 'Lucas 15:6',
    level1Keywords: [
      { word: 'Oveja', meaning: 'Animalito suave del pastor' },
      { word: 'Pastor', meaning: 'Quien cuida con amor' },
      { word: 'Alegría', meaning: 'Fiesta al volver a casa' },
    ],
    level2Sentences: [
      '¡Faltaba una ovejita de las cien!',
      '¿Qué hizo el buen pastor al notarlo?',
      '¡La buscó hasta cargarla feliz a casa!',
    ],
    level3Text:
      'Jesús contó la historia de un pastor que cuidaba cien ovejas. Cuando una se perdió entre las montañas, el pastor dejó a las noventa y nueve seguras y fue a buscarla con paciencia. Al encontrarla, la cargó sobre sus hombros y celebró con sus amigos.',
    level3Question: '¿Qué hizo el pastor al encontrar a la oveja perdida?',
    level3Options: ['La cargó con alegría y celebró', 'La dejó en la montaña', 'Se olvidó de ella'],
    level3Answer: 'La cargó con alegría y celebró',
    level3TF: 'Cada oveja era muy valiosa para el pastor.',
    level3TFAnswer: 'Verdadero',
    level4Text:
      'Con esta parábola, Jesús nos mostró cuánto nos ama Dios: nadie es demasiado pequeño para ser buscado y cuidado. Así como el pastor celebra cada regreso, nosotros también podemos tratar a los demás con paciencia y ternura.',
    level4TensePrompt: 'Mañana el buen pastor ___ siempre a sus ovejas. (cuidar)',
    level4TenseAnswer: 'Mañana',
    level4TenseExplain: 'Cuidará habla del futuro (Mañana).',
    familyQuestion: '¿Cómo nos hace sentir saber que para Dios cada persona es valiosa?',
  },
];

export const PEACE_VERSES: Array<{
  verse: string;
  ref: string;
  color: string;
}> = [
  { verse: 'No tengas miedo, Yo estoy contigo.', ref: 'Isaías 41:10', color: '#38bdf8' },
  { verse: 'En paz me acostaré y así mismo dormiré.', ref: 'Salmo 4:8', color: '#a78bfa' },
  { verse: 'Todo lo puedo en Cristo que me fortalece.', ref: 'Filipenses 4:13', color: '#facc15' },
  { verse: 'Den gracias al Señor, porque Él es bueno.', ref: 'Salmo 136:1', color: '#34d399' },
  { verse: 'El Señor es mi pastor, nada me faltará.', ref: 'Salmo 23:1', color: '#fb7185' },
];
