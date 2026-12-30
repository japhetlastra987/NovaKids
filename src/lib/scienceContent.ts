export type ScienceCategoryId = 'solar' | 'moon' | 'animals' | 'body' | 'planet';

export interface ScienceFactCard {
  id: string;
  category: ScienceCategoryId;
  title: string;
  fact: string;
  wonderNote: string;
  emoji: string;
  color: string;
  question: string;
  options: string[];
  answer: string;
  explanation: string;
}

export const SCIENCE_CATEGORIES: Array<{
  id: ScienceCategoryId;
  label: string;
  emoji: string;
  color: string;
}> = [
  { id: 'solar', label: 'Sistema Solar', emoji: '🪐', color: '#38bdf8' },
  { id: 'moon', label: 'Fases de la Luna', emoji: '🌙', color: '#a78bfa' },
  { id: 'animals', label: 'Animales', emoji: '🦋', color: '#34d399' },
  { id: 'body', label: 'Cuerpo Humano', emoji: '🫀', color: '#fb7185' },
  { id: 'planet', label: 'Nuestro Planeta', emoji: '🌍', color: '#facc15' },
];

export const SCIENCE_FACTS: ScienceFactCard[] = [
  // SISTEMA SOLAR
  {
    id: 'sci_sun',
    category: 'solar',
    title: 'El Sol es una estrella',
    fact: 'El Sol es una estrella gigante de gas caliente. Su luz tarda unos ocho minutos en llegar hasta la Tierra.',
    wonderNote: 'Sin el calor del Sol, no existirían las plantas ni el clima templado.',
    emoji: '☀️',
    color: '#facc15',
    question: '¿Cuánto tarda la luz del Sol en llegar a la Tierra?',
    options: ['Unos ocho minutos', 'Un año entero', 'Dos días'],
    answer: 'Unos ocho minutos',
    explanation: 'La luz viaja rapidísimo, pero el Sol está tan lejos que tarda cerca de 8 minutos.',
  },
  {
    id: 'sci_jupiter',
    category: 'solar',
    title: 'Júpiter, el planeta gigante',
    fact: 'Júpiter es el planeta más grande del Sistema Solar. Es tan enorme que cabrían más de mil Tierras dentro de él.',
    wonderNote: 'Tiene una nube gigante en forma de remolino llamada la Gran Mancha Roja.',
    emoji: '🟠',
    color: '#fb923c',
    question: '¿Cuál es el planeta más grande del Sistema Solar?',
    options: ['Júpiter', 'Mercurio', 'Marte'],
    answer: 'Júpiter',
    explanation: 'Júpiter es un gigante gaseoso muchísimo más grande que la Tierra.',
  },
  {
    id: 'sci_saturn',
    category: 'solar',
    title: 'Los anillos de Saturno',
    fact: 'Los brillantes anillos de Saturno están formados por millones de trozos de hielo y roca que giran a su alrededor.',
    wonderNote: 'Aunque parecen sólidos desde lejos, ¡son como una gran pista de hielo espacial!',
    emoji: '🪐',
    color: '#38bdf8',
    question: '¿De qué están hechos los anillos de Saturno?',
    options: ['De trozos de hielo y roca', 'De plástico brillante', 'De agua líquida'],
    answer: 'De trozos de hielo y roca',
    explanation: 'La luz del Sol se refleja en esos pedazos de hielo y los hace brillar.',
  },
  // FASES DE LA LUNA
  {
    id: 'sci_moon_light',
    category: 'moon',
    title: '¿Por qué brilla la Luna?',
    fact: 'La Luna no tiene luz propia: funciona como un espejo que refleja la luz brillante del Sol.',
    wonderNote: 'Por eso algunas noches la vemos redonda y otras noches como una sonrisa fina.',
    emoji: '🌕',
    color: '#a78bfa',
    question: '¿De dónde viene la luz con la que brilla la Luna?',
    options: ['Refleja la luz del Sol', 'Tiene lámparas dentro', 'Brilla por las nubes'],
    answer: 'Refleja la luz del Sol',
    explanation: 'Dependiendo de su posición alrededor de la Tierra, vemos distintas partes iluminadas.',
  },
  {
    id: 'sci_moon_phases',
    category: 'moon',
    title: 'El ciclo lunar de 29 días',
    fact: 'La Luna tarda aproximadamente 29 días en dar una vuelta completa alrededor de la Tierra y repetir sus cuatro fases principales.',
    wonderNote: 'Esas fases son: Luna nueva, cuarto creciente, Luna llena y cuarto menguante.',
    emoji: '🌗',
    color: '#818cf8',
    question: '¿Aproximadamente cuántos días tarda la Luna en completar su ciclo?',
    options: ['29 días', '3 días', '300 días'],
    answer: '29 días',
    explanation: 'Casi un mes entero: por eso la palabra "mes" nació mirando a la Luna.',
  },
  // ANIMALES ASOMBROSOS
  {
    id: 'sci_octopus',
    category: 'animals',
    title: 'Los tres corazones del pulpo',
    fact: 'El pulpo es un animal marino muy inteligente que tiene tres corazones: dos llevan sangre a sus branquias y uno al resto de su cuerpo.',
    wonderNote: 'Además puede cambiar de color para esconderse entre las rocas del mar.',
    emoji: '🐙',
    color: '#34d399',
    question: '¿Cuántos corazones tiene un pulpo?',
    options: ['Tres corazones', 'Un corazón', 'Cinco corazones'],
    answer: 'Tres corazones',
    explanation: 'Así logra mover oxígeno por todo su cuerpo bajo el agua.',
  },
  {
    id: 'sci_bees',
    category: 'animals',
    title: 'Las abejas cuidan las flores',
    fact: 'Cuando una abeja visita una flor para tomar néctar, lleva polen de flor en flor. Así ayuda a que crezcan frutas y semillas.',
    wonderNote: 'Se comunican con una pequeña danza para mostrar dónde hay flores.',
    emoji: '🐝',
    color: '#facc15',
    question: '¿Cómo ayudan las abejas a las plantas y árboles?',
    options: ['Llevan polen de flor en flor', 'Cortando las raíces', 'Cubriendo el Sol'],
    answer: 'Llevan polen de flor en flor',
    explanation: 'Ese viaje se llama polinización y permite que existan manzanas, fresas y semillas.',
  },
  // CUERPO HUMANO
  {
    id: 'sci_heart',
    category: 'body',
    title: 'Tu corazón nunca descansa',
    fact: 'El corazón humano es un músculo del tamaño aproximado de tu puño. Late cerca de cien mil veces cada día para llevar oxígeno a todo tu cuerpo.',
    wonderNote: 'Cuando corres o ríes mucho, late un poquito más rápido para darte energía.',
    emoji: '🫀',
    color: '#fb7185',
    question: '¿Aproximadamente de qué tamaño es tu corazón?',
    options: ['Del tamaño de tu puño', 'Del tamaño de tu mochila', 'Del tamaño de un dedo'],
    answer: 'Del tamaño de tu puño',
    explanation: 'Aunque es pequeño, es increíblemente fuerte y trabajador.',
  },
  {
    id: 'sci_sleep',
    category: 'body',
    title: 'Dormir ordena tu cerebro',
    fact: 'Mientras duermes, tu cerebro guarda lo que aprendiste en el día, descansa tus ojos y tu cuerpo crece y se repara.',
    wonderNote: 'Dormir bien te ayuda a tener mejor humor y recordar tus juegos.',
    emoji: '😴',
    color: '#60a5fa',
    question: '¿Qué hace tu cerebro mientras duermes?',
    options: ['Guarda lo que aprendiste', 'Se apaga por completo', 'Olvida tu nombre'],
    answer: 'Guarda lo que aprendiste',
    explanation: 'El sueño es el taller nocturno donde la memoria se fortalece.',
  },
  // CUIDEMOS NUESTRO PLANETA
  {
    id: 'sci_water',
    category: 'planet',
    title: 'El agua limpia es un tesoro',
    fact: 'Aunque la Tierra se ve azul desde el espacio, la mayor parte del agua es salada. Solo una pequeña parte es agua dulce para beber.',
    wonderNote: 'Cerrar la llave al cepillarnos los dientes ahorra litros de agua cada día.',
    emoji: '💧',
    color: '#22d3ee',
    question: '¿Qué gesto sencillo ayuda a cuidar el agua en casa?',
    options: ['Cerrar la llave al cepillarse', 'Dejar la manguera abierta', 'Tirar agua al suelo'],
    answer: 'Cerrar la llave al cepillarse',
    explanation: 'Cada gota que cuidamos ayuda a toda la vida del planeta.',
  },
  {
    id: 'sci_trees',
    category: 'planet',
    title: 'Los árboles limpian el aire',
    fact: 'Las plantas y los árboles toman aire usado por nosotros y, gracias a la luz del Sol, producen oxígeno limpio para respirar.',
    wonderNote: 'Cuidar una plantita en casa es cuidar un pequeño pulmón verde.',
    emoji: '🌳',
    color: '#34d399',
    question: '¿Qué producen los árboles con ayuda de la luz del Sol?',
    options: ['Oxígeno limpio para respirar', 'Plástico de colores', 'Hielo salado'],
    answer: 'Oxígeno limpio para respirar',
    explanation: 'Los árboles son regalos maravillosos que refrescan y purifican nuestro hogar.',
  },
];
