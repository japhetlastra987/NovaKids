import { EmotionKey, EMOTION_DEFS, GalaxyType } from '../types';

export interface WonderPrompt {
  question: string;
  reveal: string;
  emoji: string;
  actionLabel: string;
}

export interface SocialMicroScene {
  character: string;
  situation: string;
  options: Array<{
    text: string;
    synergy: boolean;
    reply: string;
  }>;
}

export const WONDER_BY_GALAXY: Record<GalaxyType, WonderPrompt[]> = {
  math: [
    {
      emoji: '🌌',
      question: '¿Sabías que las abejas hacen hexágonos para guardar más miel sin desperdiciar espacio?',
      reveal: 'Las matemáticas viven en la naturaleza: en los pétalos, en las conchas y en las estrellas.',
      actionLabel: '¡Qué curioso!',
    },
    {
      emoji: '🪐',
      question: 'Si partes una pizza galáctica en 4 pedazos iguales y regalas 2, ¿quién tiene más?',
      reveal: '¡Ambos tienen exactamente la misma mitad! Repartir justo nos ayuda a compartir.',
      actionLabel: '¡Descubrirlo!',
    },
    {
      emoji: '🔭',
      question: '¿Cómo contarías cuántas estrellas hay si aparecen de tres en tres?',
      reveal: 'Hacer grupos iguales vuelve súper rápido contar cosas enormes.',
      actionLabel: '¡Vamos a probar!',
    },
  ],
  reading: [
    {
      emoji: '✨',
      question: '¿Qué pasaría si un día todas las letras "A" se fueran de vacaciones?',
      reveal: '¡"Casa" sería "cs" y "araña" sería "rñ"! Cada sonido le da vida y música a las palabras.',
      actionLabel: '¡Jugar con sonidos!',
    },
    {
      emoji: '🎭',
      question: '¿Suena igual decir "¡Hola!" cuando estás feliz que cuando tienes sorpresa?',
      reveal: 'Tu voz es como un instrumento: cambia de emoción con cada signo y cada respiro.',
      actionLabel: '¡Probar mi voz!',
    },
    {
      emoji: '📖',
      question: '¿Sabes por qué las historias nos hacen viajar sin movernos de la silla?',
      reveal: 'Porque cada palabra enciende una película única dentro de tu imaginación.',
      actionLabel: '¡Encender mi imaginación!',
    },
  ],
  time: [
    {
      emoji: '⏳',
      question: 'Si pudieras guardar un recuerdo bonito de ayer en un frasco de luz, ¿cuál sería?',
      reveal: 'Las palabras nos ayudan a viajar entre Ayer, Hoy y Mañana como una nave del tiempo.',
      actionLabel: '¡Viajar en el tiempo!',
    },
    {
      emoji: '🌱',
      question: '¿Qué pasa primero: regar la semilla o ver crecer la flor?',
      reveal: 'Todas las grandes cosas tienen un orden y necesitan paciencia para florecer.',
      actionLabel: '¡Ordenar pistas!',
    },
  ],
  moral: [
    {
      emoji: '🧭',
      question: 'Si encuentras una semilla brillante que no es tuya, ¿qué te dice tu brújula del corazón?',
      reveal: 'Las decisiones amables y justas hacen brillar más fuerte a todo el equipo espacial.',
      actionLabel: '¡Encender mi brújula!',
    },
    {
      emoji: '💛',
      question: '¿Puede una palabra pequeña cambiar por completo el día de alguien?',
      reveal: 'Sí: escuchar con cariño, agradecer o pedir perdón tiene un poder gigante.',
      actionLabel: '¡Descubrir cómo!',
    },
  ],
  music: [
    {
      emoji: '🔔',
      question: '¿Por qué la campanita DO se siente como llegar a casa después de un viaje?',
      reveal: 'Porque las notas tienen emociones: SOL y SI nos dan emoción, y DO nos abraza con calma.',
      actionLabel: '¡Escuchar las notas!',
    },
    {
      emoji: '🎨',
      question: '¿Sabías que una misma canción puede sentirse feliz, celestial o misteriosa?',
      reveal: '¡Sí! Si cambias el color de las campanitas (los modos), la música cambia de sabor como un helado.',
      actionLabel: '¡Probar sabores!',
    },
  ],
};

export const SOCIAL_MICRO_SCENES: Record<GalaxyType, SocialMicroScene[]> = {
  math: [
    {
      character: 'Robotito Tito',
      situation: 'Tito no alcanza a repartir 6 cristales entre 2 amigos y está empezando a preocuparse.',
      options: [
        {
          text: 'Le ayudo a hacer 2 montones iguales con calma.',
          synergy: true,
          reply: '¡Gracias! Ahora todos tenemos 3 cristales y aprendimos juntos.',
        },
        {
          text: 'Me llevo los cristales para resolverlo solo.',
          synergy: false,
          reply: 'A veces trabajar juntos es más divertido. ¿Lo intentamos en equipo?',
        },
      ],
    },
    {
      character: 'Cometa Luna',
      situation: 'Luna construyó una torre pero le faltan piezas para completar la mitad que prometió.',
      options: [
        {
          text: 'Comparto algunas de mis piezas y celebramos la torre.',
          synergy: true,
          reply: '¡Qué gran equipo! Nuestra torre estelar ahora brilla el doble.',
        },
        {
          text: 'Le digo que no puedo ayudar porque es mi juego.',
          synergy: false,
          reply: 'Escuchar cómo se siente Luna nos ayuda a crear algo mejor juntos.',
        },
      ],
    },
  ],
  reading: [
    {
      character: 'Zorro Solar',
      situation: 'Zorro Solar quiere leer un cuento en voz alta pero le da un poquito de pena equivocarse.',
      options: [
        {
          text: 'Le escucho con sonrisa y le digo que equivocarse nos ayuda a aprender.',
          synergy: true,
          reply: '¡Gracias por escucharme! Ahora me siento valiente para leer otra página.',
        },
        {
          text: 'Le interrumpo y leo todo por él.',
          synergy: false,
          reply: 'Dar tiempo y ánimo permite que cada amigo brille con su propia voz.',
        },
      ],
    },
  ],
  time: [
    {
      character: 'Capitana Aurora',
      situation: 'Aurora olvidó qué iba primero en el plan del día y se siente apurada.',
      options: [
        {
          text: 'Repasamos juntos ayer, hoy y mañana paso a paso.',
          synergy: true,
          reply: '¡Respirar y ordenar las ideas juntos me dio muchísima tranquilidad!',
        },
        {
          text: 'Le digo que se apure sin explicar.',
          synergy: false,
          reply: 'Cuando ordenamos con paciencia, todo el equipo avanza más feliz.',
        },
      ],
    },
  ],
  moral: [
    {
      character: 'Gato Cósmico',
      situation: 'Gato Cósmico tiró sin querer el vaso de agua espacial y no sabe cómo decirlo.',
      options: [
        {
          text: 'Le acompaño a decir la verdad y juntos traemos una toalla.',
          synergy: true,
          reply: '¡Qué alivio! Decir la verdad y reparar el error nos hace grandes amigos.',
        },
        {
          text: 'Le digo que lo esconda para que nadie lo note.',
          synergy: false,
          reply: 'Reparar juntos fortalece la confianza mucho más que esconderlo.',
        },
      ],
    },
  ],
  music: [
    {
      character: 'Campanita DO',
      situation: 'SOL quiere tocar una canción pero todavía no se anima a encontrar a sus amigas MI y DO.',
      options: [
        {
          text: 'Las juntamos con el Glue Celestial para escuchar cómo brillan juntas.',
          synergy: true,
          reply: '¡Qué acorde tan hermoso! Juntas sonamos mucho más fuerte y feliz.',
        },
        {
          text: 'Le digo que toque solita sin escuchar a las demás.',
          synergy: false,
          reply: 'En la música y en la vida, unir voces crea armonía.',
        },
      ],
    },
  ],
};

export interface EthicsBranchChoice {
  label: string;
  endingTitle: string;
  endingText: string;
  virtue: string;
  socraticQuestion: string;
  socraticOptions: string[];
  synergyBonus: number;
}

export interface EthicsStory {
  id: string;
  title: string;
  virtue: string;
  color: string;
  scene: string;
  question: string;
  principleVerse?: string;
  principleRef?: string;
  choices: EthicsBranchChoice[];
}

export const ETHICS_STORIES: EthicsStory[] = [
  {
    id: 'eth_honesty',
    title: 'La estrella perdida en el pasillo',
    virtue: 'Honestidad y verdad',
    color: '#facc15',
    principleVerse: 'El Señor ama a los labios que dicen la verdad.',
    principleRef: 'Proverbios 12:22',
    scene:
      'En el recreo de la estación espacial, encuentras la brújula dorada favorita de Nico. Nadie te vio recogerla y a ti también te encantaría tener una igual.',
    question: '¿Qué harías tú?',
    choices: [
      {
        label: 'Buscar a Nico y devolverle su brújula.',
        endingTitle: 'La confianza se enciende',
        endingText:
          'Nico sonríe aliviado y te agradece muchísimo. Incluso te invita a probar su brújula juntos para descubrir nuevos planetas.',
        virtue: 'Honestidad',
        socraticQuestion: '¿Por qué crees que decir la verdad se siente ligero aunque al inicio dé nervios?',
        socraticOptions: [
          'Porque cuida la confianza con los demás.',
          'Porque me deja tranquilo en mi corazón.',
          'Porque así puedo ayudar de verdad.',
        ],
        synergyBonus: 5,
      },
      {
        label: 'Guardarla un rato en mi mochila para ver si alguien pregunta.',
        endingTitle: 'Un silencio incómodo',
        endingText:
          'Ves a Nico buscándola triste por toda la estación. Tu brújula interior te hace sentir una cosquilla incómoda porque sabes que te gustaría que te la devolvieran si fuera tuya.',
        virtue: 'Empatía y reparación',
        socraticQuestion: 'Si tú hubieras perdido algo muy valioso, ¿qué te gustaría que hiciera un amigo?',
        socraticOptions: [
          'Que me lo regresara aunque nadie lo viera.',
          'Que me ayudara a buscarlo con cariño.',
          'Que pensara primero en cómo me siento.',
        ],
        synergyBonus: 3,
      },
    ],
  },
  {
    id: 'eth_justice',
    title: 'El turno en el telescopio gigante',
    virtue: 'Justicia y amor al prójimo',
    color: '#22d3ee',
    principleVerse: 'Traten a los demás como quieren que los traten a ustedes.',
    principleRef: 'Lucas 6:31',
    scene:
      'Llega el cometa más brillante del año y solo cabe una persona a la vez en el telescopio. Tu mejor amigo llegó último, pero quiere pasar antes que los demás.',
    question: '¿Qué decidirías tú?',
    choices: [
      {
        label: 'Proponer turnos cortos y claros para que todos miren en orden.',
        endingTitle: 'Un cielo para todos',
        endingText:
          'Todos alcanzan a ver la cola dorada del cometa sin discutir. Tu amigo entiende que ser justo cuida la amistad de todo el grupo.',
        virtue: 'Justicia',
        socraticQuestion: '¿Cuándo una regla ayuda a que todos estemos más felices?',
        socraticOptions: [
          'Cuando nos trata con el mismo respeto a todos.',
          'Cuando todos podemos participar.',
          'Cuando la acordamos escuchándonos.',
        ],
        synergyBonus: 5,
      },
      {
        label: 'Dejar pasar solo a mi amigo porque lo conozco más.',
        endingTitle: 'Algunas caras tristes',
        endingText:
          'Los demás exploradores se sienten invisibles porque esperaron mucho tiempo. Incluso tu amigo nota que es más bonito celebrar cuando nadie se queda fuera.',
        virtue: 'Equidad',
        socraticQuestion: '¿Qué significa ser justo incluso cuando queremos darle ventaja a un amigo?',
        socraticOptions: [
          'Escuchar también a quienes llegaron primero.',
          'Buscar una solución donde todos ganen.',
          'Ser amable sin hacer trampa.',
        ],
        synergyBonus: 3,
      },
    ],
  },
  {
    id: 'eth_courage',
    title: 'La risa que no era divertida',
    virtue: 'Valentía y bondad',
    color: '#a78bfa',
    principleVerse: 'Sé fuerte y valiente; no tengas miedo.',
    principleRef: 'Josué 1:9',
    scene:
      'Durante una obra espacial, Maya se confunde en una palabra y dos compañeros empiezan a reírse muy fuerte. Maya baja la mirada.',
    question: '¿Cómo usarías tu voz?',
    choices: [
      {
        label: 'Acercarme a Maya y decir: "Todos nos equivocamos, ¡lo estabas haciendo genial!"',
        endingTitle: 'Un escudo de respeto',
        endingText:
          'Los demás dejan de reírse y Maya vuelve a levantar la cabeza con una sonrisa. Tu valentía cuidó su corazón.',
        virtue: 'Respeto y valentía',
        socraticQuestion: '¿Por qué ayudar a alguien que está apenado también es un acto de valentía?',
        socraticOptions: [
          'Porque requiere hablar aunque otros se rían.',
          'Porque protege a alguien que nos necesita.',
          'Porque enseña respeto con el ejemplo.',
        ],
        synergyBonus: 5,
      },
      {
        label: 'Quedarme callado para que no se fijen en mí.',
        endingTitle: 'Pensar en el siguiente paso',
        endingText:
          'A veces nos da nervios intervenir, y es normal. Después notas que Maya sigue callada y piensas que incluso un gesto pequeño de apoyo habría cambiado su día.',
        virtue: 'Cuidado mutuo',
        socraticQuestion: 'Si te diera pena hablar frente a todos, ¿de qué otra forma amable podrías apoyar a Maya?',
        socraticOptions: [
          'Acompañarla después en privado.',
          'Pedir ayuda a un adulto de confianza.',
          'Invitarla a jugar conmigo.',
        ],
        synergyBonus: 3,
      },
    ],
  },
  {
    id: 'eth_forgive',
    title: 'El dibujo manchado',
    virtue: 'Perdón',
    color: '#fb7185',
    principleVerse: 'Sean bondadosos y perdónense unos a otros.',
    principleRef: 'Efesios 4:32',
    scene:
      'Terminaste tu pintura favorita de planetas, pero tu hermano pasó corriendo y derramó agua encima sin querer. Está muy apenado y te pide perdón.',
    question: '¿Cómo respondería tu corazón?',
    choices: [
      {
        label: 'Respirar hondo, decir "Te perdono" y pedir ayuda para secarlo juntos.',
        endingTitle: 'La paz regresa rápido',
        endingText:
          'Tu hermano suspira aliviado y te ayuda a pintar estrellas nuevas donde cayó el agua. Tu perdón cuidó su corazón y el tuyo.',
        virtue: 'Perdón y paz',
        socraticQuestion: '¿Por qué perdonar nos hace sentir más livianos por dentro?',
        socraticOptions: [
          'Porque quita el enojo del corazón.',
          'Porque Dios también nos perdona con amor.',
          'Porque podemos volver a jugar en paz.',
        ],
        synergyBonus: 5,
      },
      {
        label: 'Quedarme enojado mucho rato sin hablarle.',
        endingTitle: 'Un rato nublado',
        endingText:
          'Es válido sentir tristeza por tu dibujo. Al respirar un poco, notas que quedarte enojado te cansa y que perdonar no borra el accidente, pero sí devuelve la paz.',
        virtue: 'Reconciliación',
        socraticQuestion: 'Cuando te sientes molesto, ¿qué te ayuda a calmar primero antes de perdonar?',
        socraticOptions: [
          'Respirar despacito en silencio.',
          'Contar cómo me siento sin gritar.',
          'Hacer una pequeña oración de paz.',
        ],
        synergyBonus: 3,
      },
    ],
  },
  {
    id: 'eth_obedience',
    title: 'La señal de alto en el patio',
    virtue: 'Obediencia',
    color: '#34d399',
    principleVerse: 'Hijos, obedezcan a sus padres en el Señor, porque esto es justo.',
    principleRef: 'Efesios 6:1',
    scene:
      'Mamá y papá te piden guardar tus juguetes antes de salir porque el piso resbala y alguien podría caerse. Tus amigos te llaman para correr ya.',
    question: '¿Qué eliges hacer?',
    choices: [
      {
        label: 'Guardar rápido con orden y luego ir a jugar seguro.',
        endingTitle: 'Obedecer nos protege',
        endingText:
          'Terminas en dos minutos, nadie se tropieza y tus papás te felicitan por tu responsabilidad. Juegas aún más tranquilo.',
        virtue: 'Obediencia sabia',
        socraticQuestion: '¿Por qué las reglas de casa y la Biblia nos ayudan a estar seguros?',
        socraticOptions: [
          'Porque nos cuidan de lastimarnos.',
          'Porque muestran amor y respeto.',
          'Porque mantienen la casa en paz.',
        ],
        synergyBonus: 5,
      },
      {
        label: 'Salir corriendo y dejar todo tirado en el piso.',
        endingTitle: 'Aprendiendo de las señales',
        endingText:
          'Casi te tropiezas al volver por agua. Te das cuenta de que obedecer a tiempo ahorra problemas y ayuda a toda la familia.',
        virtue: 'Responsabilidad',
        socraticQuestion: '¿Qué podemos hacer para recordar obedecer con buena actitud?',
        socraticOptions: [
          'Escuchar hasta el final antes de responder.',
          'Hacerlo a la primera con alegría.',
          'Pensar que mis papás me quieren cuidar.',
        ],
        synergyBonus: 3,
      },
    ],
  },
  {
    id: 'eth_gratitude',
    title: 'El huerto de la estación',
    virtue: 'Gratitud y cuidar la creación',
    color: '#38bdf8',
    principleVerse: 'Den gracias al Señor, porque Él es bueno.',
    principleRef: 'Salmo 136:1',
    scene:
      'Ves una plantita seca en el jardín y la llave del agua abierta desperdiciándose. Nadie te pidió arreglarlo, pero tú sí lo notaste.',
    question: '¿Qué haces con ese regalo de Dios?',
    choices: [
      {
        label: 'Cerrar la llave, regar la plantita y dar gracias por la naturaleza.',
        endingTitle: 'Cuidando la creación',
        endingText:
          'La plantita levanta sus hojas al día siguiente y el agua se guarda para todos. Cuidar la tierra es una forma de agradecer a Dios.',
        virtue: 'Gratitud y cuidado',
        socraticQuestion: '¿De qué forma pequeña podemos agradecer hoy por la creación de Dios?',
        socraticOptions: [
          'Cuidando el agua y la luz en casa.',
          'Tratando con ternura a los animales.',
          'Dando gracias antes de comer.',
        ],
        synergyBonus: 5,
      },
      {
        label: 'Seguir caminando porque no fui yo quien abrió la llave.',
        endingTitle: 'Ojos que sí pueden ayudar',
        endingText:
          'Al volver, el charco se hizo grande. Descubres que cuidar lo que Dios creó es tarea bonita de todos, aunque no lo hayamos desordenado nosotros.',
        virtue: 'Mayordomía',
        socraticQuestion: '¿Qué pasa en nuestra casa cuando todos cuidamos las cosas juntos?',
        socraticOptions: [
          'Todo dura más y se ve bonito.',
          'Nos ayudamos unos a otros.',
          'Mostramos gratitud con acciones.',
        ],
        synergyBonus: 3,
      },
    ],
  },
];

export interface SocialConflict {
  id: string;
  title: string;
  habitTag: string;
  color: string;
  scenario: string;
  otherName: string;
  options: Array<{
    dialogue: string;
    assertive: boolean;
    synergy: number;
    outcome: string;
    tip: string;
  }>;
}

export const SOCIAL_CONFLICTS: SocialConflict[] = [
  {
    id: 'soc_share',
    title: 'Un solo lápiz dorado',
    habitTag: 'Pensar en ganar-ganar',
    color: '#facc15',
    scenario: 'Tú y Sofi quieren usar el mismo lápiz dorado para terminar sus dibujos antes de guardar.',
    otherName: 'Sofi',
    options: [
      {
        dialogue: '"¿Qué te parece si lo usamos 5 minutos cada uno o combinamos colores?"',
        assertive: true,
        synergy: 6,
        outcome: 'Sofi sonríe: "¡Sí! Yo dibujo las estrellas y tú los rayos de luz."',
        tip: 'Buscar ideas donde ambos ganan crea sinergia.',
      },
      {
        dialogue: '"¡Lo tomé primero y no te lo presto!"',
        assertive: false,
        synergy: 1,
        outcome: 'Sofi se aleja triste y se acaba el tiempo discutiendo.',
        tip: 'Cuando expresamos lo que queremos con calma y turnamos, todos disfrutan.',
      },
      {
        dialogue: '"Bueno, úsalo tú todo el rato aunque yo me quede sin él."',
        assertive: false,
        synergy: 2,
        outcome: 'Tu idea es amable, pero tú también mereces disfrutar el lápiz.',
        tip: 'Ganar-ganar significa cuidar también tus propias ganas.',
      },
    ],
  },
  {
    id: 'soc_listen',
    title: 'Mi amigo cuenta algo difícil',
    habitTag: 'Escuchar para entender',
    color: '#34d399',
    scenario: 'Mateo te cuenta muy serio que está nervioso porque su perrito se fue al veterinario.',
    otherName: 'Mateo',
    options: [
      {
        dialogue: '"Suena difícil, Mateo. Estoy aquí para escucharte, ¿quieres un abrazo?"',
        assertive: true,
        synergy: 6,
        outcome: 'Mateo respira hondo: "Gracias por escucharme sin interrumpir, me siento mejor."',
        tip: 'Primero escuchar con el corazón nos acerca a los demás.',
      },
      {
        dialogue: '"Eso no es nada, mira mi nave nueva."',
        assertive: false,
        synergy: 1,
        outcome: 'Mateo se queda callado sintiendo que no lo escuchaste.',
        tip: 'Antes de cambiar de tema, es valioso reconocer lo que el otro siente.',
      },
    ],
  },
  {
    id: 'soc_help',
    title: 'El rompecabezas enorme',
    habitTag: 'Pedir ayuda con claridad',
    color: '#22d3ee',
    scenario: 'Estás armando una maqueta difícil, las piezas se caen y empiezas a sentir mucho enojo.',
    otherName: 'Estrellita',
    options: [
      {
        dialogue: '"Necesito una pausa. ¿Me ayudas a sostener esta pieza mientras la pego?"',
        assertive: true,
        synergy: 6,
        outcome: '¡Juntos encajan la pieza a la primera y celebran el logro!',
        tip: 'Pedir ayuda es señal de inteligencia y valentía, no de debilidad.',
      },
      {
        dialogue: 'Empujar las piezas con enojo y rendirme sin decir nada.',
        assertive: false,
        synergy: 1,
        outcome: 'Las piezas se desarman aún más y te quedas con frustración.',
        tip: 'Respirar hondo y usar palabras claras resuelve mucho más rápido.',
      },
    ],
  },
  {
    id: 'soc_repair',
    title: 'Un accidente con la torre',
    habitTag: 'Responsabilidad y reparación',
    color: '#fb7185',
    scenario: 'Al correr cerca de la mesa, derribaste sin querer la torre de bloques que armó tu hermano.',
    otherName: 'Tu hermano',
    options: [
      {
        dialogue: '"Perdón, fue sin querer. ¿Te ayudo a reconstruirla?"',
        assertive: true,
        synergy: 6,
        outcome: 'Juntos arman una torre todavía más fuerte y se dan la mano.',
        tip: 'Reparar un error con honestidad transforma un problema en confianza.',
      },
      {
        dialogue: '"¡No fui yo! Se cayó sola."',
        assertive: false,
        synergy: 1,
        outcome: 'La torre sigue en el piso y tu hermano se siente confundido.',
        tip: 'Hacernos responsables de nuestros pasos nos hace más fuertes.',
      },
    ],
  },
];

export const OFFLINE_MISSIONS: Array<{
  title: string;
  task: string;
  duration: string;
  badge: string;
}> = [
  {
    title: 'Pregunta luminosa en familia',
    task: 'Pregúntale a alguien de tu familia: "¿Qué fue lo más bonito de tu día hoy?" y escucha su respuesta con atención.',
    duration: '2 min',
    badge: 'Corazón atento',
  },
  {
    title: 'Cazador de geometría',
    task: 'Busca 3 objetos reales en tu casa que tengan forma de círculo, triángulo o rectángulo.',
    duration: '3 min',
    badge: 'Ojo explorador',
  },
  {
    title: 'Abrazo y respiración estrella',
    task: 'Invita a alguien cerca de ti a inflar y desinflar los pulmones 3 veces despacito juntos.',
    duration: '1 min',
    badge: 'Calma compartida',
  },
  {
    title: 'Pequeño acto de sinergia',
    task: 'Ordena un espacio pequeño de tu cuarto o ayuda a llevar algo ligero a la mesa sin que te lo pidan.',
    duration: '3 min',
    badge: 'Ayudante proactivo',
  },
  {
    title: 'Rima loca del espacio',
    task: 'Inventa en voz alta una palabra divertida que rime con tu nombre y cuéntasela a alguien.',
    duration: '2 min',
    badge: 'Mente creativa',
  },
];

export function pickOfflineMission(seed = 0) {
  return OFFLINE_MISSIONS[Math.abs(seed) % OFFLINE_MISSIONS.length];
}

export function buildParentBridgeQuestions(
  childName: string,
  emotion: EmotionKey | undefined,
  todayActivities: string[]
): string[] {
  const qs: string[] = [];
  const emDef = EMOTION_DEFS.find((e) => e.id === emotion);

  if (emDef) {
    if (emDef.needsCalm) {
      qs.push(
        `${childName}, vi que hoy sentiste ${emDef.label.toLowerCase()}. ¿En qué parte de tu cuerpo lo notaste y qué te ayudó a respirar más tranquilo?`
      );
    } else {
      qs.push(
        `${childName}, hoy marcaste ${emDef.label.toLowerCase()} en tu termómetro. ¿Qué momento hizo brillar ese color hoy?`
      );
    }
  } else {
    qs.push(
      `¿De qué color se sentiría tu corazón en este momento, ${childName}, y por qué?`
    );
  }

  if (todayActivities.length > 0) {
    const latest = todayActivities[todayActivities.length - 1];
    qs.push(
      `¿Qué fue lo más curioso o sorprendente que descubriste hoy en "${latest}"?`
    );
  } else {
    qs.push(
      `¿Qué planeta o juego te gustaría inventar tú si pudieras agregar uno nuevo a tu viaje?`
    );
  }

  qs.push(
    `¿Tuviste alguna idea difícil hoy en la que decidiste volver a intentarlo? ¿Cómo se sintió no rendirte?`
  );

  return qs.slice(0, 3);
}
