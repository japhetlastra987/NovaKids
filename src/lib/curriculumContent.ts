import { AgeStage, AppScreen, GalaxyType } from '../types';

export interface TerritoryQuestion {
  prompt: string;
  options: string[];
  correctIndex: number;
  hint: string;
}

export interface TerritoryLessonContent {
  highlightLabel: string; // e.g. "Génesis 1:1" or "Regla de Oro"
  narration: Record<'early' | 'primary' | 'teen', string>; // early: 0-5, primary: 6-12, teen: 13+
  questions: Record<'early' | 'primary' | 'teen', TerritoryQuestion>;
  earthMission: Record<AgeStage, string>;
  shortcut?: {
    label: string;
    screen?: AppScreen;
    galaxy?: GalaxyType;
    level?: number;
    planetId?: string;
  };
}

export function getAgeTier(stage: AgeStage): 'early' | 'primary' | 'teen' {
  if (stage === 'bebes' || stage === 'inicial') return 'early';
  if (stage === 'adolescentes') return 'teen';
  return 'primary';
}

export const TERRITORY_LESSONS: Record<string, TerritoryLessonContent> = {
  /* ==================== GALAXIA 01 • PALABRA VIVA ==================== */
  g01_gen_origins: {
    highlightLabel: 'Génesis 1–4',
    narration: {
      early: '¡Antes no había nada! Dios habló y creó la luz, el cielo, las plantas y a ti. Con Caín y Abel aprendemos a dar con corazón alegre y amar a nuestra familia.',
      primary: 'En seis días, Dios creó todo con orden perfecto y formó a Adán y Eva a su imagen. Después, con Caín y Abel, nos enseñó que la ofrenda que le agrada nace de un corazón sincero que ama a su hermano.',
      teen: 'Génesis 1–4 muestra un cosmos diseñado con propósito y expone la raíz del corazón humano: ser portadores de la imagen de Dios exige mayordomía, fe sincera (como Abel) y dominio propio frente a la envidia y la ira.',
    },
    questions: {
      early: {
        prompt: '¿Quién hizo el sol, los árboles y a tu familia?',
        options: ['Dios', 'Un juguete', 'Una nube'],
        correctIndex: 0,
        hint: 'En la Biblia leemos que Dios habló y todo existió.',
      },
      primary: {
        prompt: '¿Qué hizo Dios en el séptimo día de la Creación?',
        options: ['Descansó y vio que todo era muy bueno', 'Apagó las estrellas', 'Guardó los océanos'],
        correctIndex: 0,
        hint: 'Génesis 2 nos cuenta que tras seis días de creación, Dios reposó.',
      },
      teen: {
        prompt: '¿Qué significa ser creado "a imagen de Dios" según Génesis 1:26–27?',
        options: [
          'Tener valor intrínseco, mente moral y capacidad de reflejar el amor de Dios',
          'Ser idéntico a Dios en poder absoluto',
          'No tener ninguna responsabilidad hacia la creación',
        ],
        correctIndex: 0,
        hint: 'Ser portador de su imagen habla de propósito, carácter y mayordomía.',
      },
    },
    earthMission: {
      bebes: 'Mira por la ventana con mamá y señala la luz del cielo mientras dices "Dios hizo todo".',
      inicial: 'Dibuja tu animal o planta favorita que Dios creó y dale gracias por él.',
      primaria_baja: 'Hoy da gracias en voz alta por tres cosas hermosas de la naturaleza que veas.',
      primaria_alta: 'Cuida una planta o recoge un espacio de tu casa como buen mayordomo de la Creación.',
      adolescentes: 'Reflexiona 3 minutos y anota una forma concreta en que puedes reflejar bondad y orden hoy.',
    },
    shortcut: { label: 'Abrir Palabra Viva', screen: 'bible' },
  },
  g01_gen_flood: {
    highlightLabel: 'Génesis 6–11',
    narration: {
      early: 'Noé construyó un arca enorme y Dios puso un arcoíris de promesa. Después, en Babel, Dios enseñó a ser humildes dando muchos idiomas.',
      primary: 'Noé obedeció construyendo el arca (Génesis 6–9). Tiempo después, en la Torre de Babel (Génesis 11), Dios frenó el orgullo y dio origen a los idiomas para que sigamos sus planes.',
      teen: 'Del diluvio a Babel (Génesis 6–11): mientras la obediencia perseverante de Noé trae salvación, el orgullo autónomo de Sinar lleva a la dispersión y muestra que Dios pesa los motivos del corazón.',
    },
    questions: {
      early: {
        prompt: '¿Cómo entraron los animales al arca de Noé?',
        options: ['De dos en dos', 'Saltando al mar', 'En avión'],
        correctIndex: 0,
        hint: 'Dios le pidió a Noé cuidar parejas de animales.',
      },
      primary: {
        prompt: '¿Qué señal puso Dios en el cielo al terminar el diluvio?',
        options: ['Un arcoíris de promesa', 'Una nube roja', 'Un cometa'],
        correctIndex: 0,
        hint: 'Aparece cuando brilla el sol después de la lluvia.',
      },
      teen: {
        prompt: '¿Qué virtud demostró Noé al construir el arca durante años sin lluvia visible?',
        options: ['Fe obediente y perseverancia ante la crítica', 'Impulsividad', 'Conformismo'],
        correctIndex: 0,
        hint: 'Confiar en Dios antes de ver resultados requiere constancia.',
      },
    },
    earthMission: {
      bebes: 'Juega a emparejar dos juguetes iguales (dos carritos o dos peluches).',
      inicial: 'Busca colores del arcoíris dentro de tu casa y nómbralos.',
      primaria_baja: 'Obedece a la primera indicación amable de mamá o papá hoy sin protestar.',
      primaria_alta: 'Termina una tarea que te cueste trabajo sin rendirte, recordando la paciencia de Noé.',
      adolescentes: 'Identifica un ámbito donde te cuesta sostener tus convicciones y decide actuar con integridad hoy.',
    },
    shortcut: { label: 'Abrir Palabra Viva', screen: 'bible' },
  },
  g01_her_brave: {
    highlightLabel: '1 Samuel 17 · Daniel 6 · Jonás',
    narration: {
      early: 'David fue valiente, Daniel oraba siempre y Jonás aprendió a decir «lo siento» y obedecer a Dios.',
      primary: 'David confió en Dios frente a Goliat, Daniel oró fielmente y Jonás descubrió que la misericordia de Dios nos da segundas oportunidades cuando obedecemos.',
      teen: 'David, Daniel y Jonás muestran tres rostros del carácter: valentía moral, fidelidad constante y arrepentimiento sincero que abraza la compasión de Dios.',
    },
    questions: {
      early: {
        prompt: '¿Qué hacía Daniel todos los días con amor?',
        options: ['Orar a Dios', 'Pelear con leones', 'Esconderse'],
        correctIndex: 0,
        hint: 'Daniel abría su ventana para hablar con Dios tres veces al día.',
      },
      primary: {
        prompt: '¿En quién confió David al enfrentarse al gigante Goliat?',
        options: ['En la fuerza y fidelidad de Dios', 'En una armadura gigante', 'En huir rápido'],
        correctIndex: 0,
        hint: 'David recordó cómo Dios ya lo había cuidado cuidando ovejas.',
      },
      teen: {
        prompt: '¿Por qué la disciplina diaria de oración de Daniel fue clave en su prueba?',
        options: [
          'Porque forjó un hábito firme que no dependía de la aprobación externa',
          'Porque buscaba fama entre los reyes',
          'Porque ignoraba las consecuencias',
        ],
        correctIndex: 0,
        hint: 'El carácter en crisis se construye en lo cotidiano.',
      },
    },
    earthMission: {
      bebes: 'Haz una oración cortita antes de dormir junto con mamá o papá.',
      inicial: 'Hoy haz algo con valentía (por ejemplo, dormir con calma o saludar con sonrisa).',
      primaria_baja: 'Elige un momento fijo hoy para orar y agradecer a Dios por cuidar tu día.',
      primaria_alta: 'Anima con palabras de verdad y amabilidad a alguien que tenga miedo o esté triste.',
      adolescentes: 'Define un horario concreto de oración y lectura personal para sostener tu constancia esta semana.',
    },
    shortcut: { label: 'Abrir Palabra Viva', screen: 'bible' },
  },
  g01_her_promise: {
    highlightLabel: 'Génesis 13–50 · Éxodo 1–20 · Números 22–24',
    narration: {
      early: 'Abraham compartió en paz con Lot, Dios cuidó al bebé Moisés, perdonó a Jacob y José, y hasta hizo hablar a la burra de Balaam para decir palabras buenas.',
      primary: 'Desde Abraham y Lot (Proverbios 14:12), Isaac, Jacob y José hasta el bebé Moisés, el Sinaí y Balaam y su burra (Romanos 8:31), Dios guía y protege a Su pueblo.',
      teen: 'Desde elegir con sabiduría (Proverbios 14:12) y confiar en la provisión (Génesis 22:8) hasta el Nilo, la ley santa y la soberanía de Dios ante Balaam (Romanos 8:31), toda la promesa apunta hacia Cristo.',
    },
    questions: {
      early: {
        prompt: '¿Qué miró Abraham en el cielo de noche?',
        options: ['Muchísimas estrellas', 'Carros de colores', 'Botas'],
        correctIndex: 0,
        hint: '¡Igual que las que ves en nuestra nave!',
      },
      primary: {
        prompt: '¿Qué hizo José cuando volvió a ver a sus hermanos?',
        options: ['Los perdonó y cuidó de ellos', 'Les gritó con rencor', 'No les habló'],
        correctIndex: 0,
        hint: 'José vio que Dios transformó el mal en bien.',
      },
      teen: {
        prompt: '¿Qué actitud permitió a José responder con perdón en Génesis 50:20?',
        options: [
          'Comprender que Dios puede obrar bien aun a través de injusticias',
          'Negar que había sufrido daño',
          'Buscar venganza más adelante',
        ],
        correctIndex: 0,
        hint: 'El perdón bíblico no ignora el daño; confía el juicio a Dios.',
      },
    },
    earthMission: {
      bebes: 'Abraza a alguien de tu familia y sonríe.',
      inicial: 'Si hoy te enojas con alguien, pide perdón o da un abrazo de paz.',
      primaria_baja: 'Perdona una pequeña molestia de hoy y di una palabra amable.',
      primaria_alta: 'Escribe una nota o mensaje agradeciendo a un familiar por su apoyo.',
      adolescentes: 'Evalúa si guardas resentimiento con alguien y da un primer paso honesto hacia la paz.',
    },
    shortcut: { label: 'Abrir Palabra Viva', screen: 'bible' },
  },
  g01_jes_love: {
    highlightLabel: 'Lucas 10 · Lucas 15',
    narration: {
      early: 'Jesús nos enseña a ayudar a quien está triste y a recibir con un gran abrazo a nuestra familia.',
      primary: 'En el Buen Samaritano y el Hijo Pródigo, Jesús muestra que el amor real ayuda al necesitado y celebra con alegría el regreso de quien pide perdón.',
      teen: 'Ambas parábolas rompen prejuicios culturales: el amor al prójimo es compasión práctica y la gracia restaura sin orgullo.',
    },
    questions: {
      early: {
        prompt: '¿Qué hizo el buen samaritano cuando vio al hombre herido?',
        options: ['Lo ayudó con cariño', 'Siguió corriendo', 'Se rió'],
        correctIndex: 0,
        hint: 'Se detuvo, lo curó y cuidó de él.',
      },
      primary: {
        prompt: '¿Cómo recibió el padre al hijo que regresó arrepentido?',
        options: ['Con un abrazo y perdón', 'Cerrándole la puerta', 'Ignorándolo'],
        correctIndex: 0,
        hint: 'Corrió a su encuentro movido por amor.',
      },
      teen: {
        prompt: '¿Qué desafía la parábola del Buen Samaritano en nuestra vida diaria?',
        options: [
          'Ayudar activamente incluso a quienes no pertenecen a nuestro círculo',
          'Ayudar solo si recibimos algo a cambio',
          'Limitar la compasión a quienes opinan igual',
        ],
        correctIndex: 0,
        hint: 'Jesús redefine quién es nuestro prójimo.',
      },
    },
    earthMission: {
      bebes: 'Comparte un juguete con papá, mamá o un hermano.',
      inicial: 'Ayuda a recoger un juguete que no tiraste solo tú.',
      primaria_baja: 'Haz un acto de bondad en silencio hoy para ayudar a alguien en casa.',
      primaria_alta: 'Escucha con paciencia a un amigo o familiar que necesite contar cómo se siente.',
      adolescentes: 'Realiza un acto concreto de servicio sin buscar reconocimiento público esta semana.',
    },
    shortcut: { label: 'Abrir Palabra Viva', screen: 'bible' },
  },
  g01_jes_miracles: {
    highlightLabel: 'Marcos 4 · Lucas 15',
    narration: {
      early: 'Cuando el viento sopló fuerte en el barco, Jesús dijo "¡Paz, cállate!" y el agua quedó tranquilita.',
      primary: 'Jesús mostró su poder y compasión calmando la tormenta en el mar y buscando a la oveja perdida hasta encontrarla con gozo.',
      teen: 'Los milagros de Jesús no son espectáculos aislados: son señales de restauración física, emocional y espiritual que invitan a confiar en Él.',
    },
    questions: {
      early: {
        prompt: '¿Qué pasó cuando Jesús le habló a la tormenta?',
        options: ['El mar se calmó', 'Se puso más fuerte', 'Se cayó el barco'],
        correctIndex: 0,
        hint: 'Todo obedece a la voz de Jesús.',
      },
      primary: {
        prompt: '¿Por qué dejó el pastor a las 99 ovejas por un momento?',
        options: ['Para buscar a la oveja perdida con amor', 'Porque no le importaban', 'Para dormir'],
        correctIndex: 0,
        hint: 'Cada persona es valiosa para Dios.',
      },
      teen: {
        prompt: '¿Qué enseñanza central une la calma de la tempestad con nuestra ansiedad cotidiana?',
        options: [
          'La paz real nace de confiar en la presencia de Cristo en medio del problema',
          'Nunca habrá dificultades si tenemos fe',
          'Debemos ignorar los sentimientos de temor',
        ],
        correctIndex: 0,
        hint: 'Jesús estuvo dentro de la barca antes, durante y después de la tormenta.',
      },
    },
    earthMission: {
      bebes: 'Respira despacio con mamá diciendo "¡Paz!".',
      inicial: 'Cuando algo te asuste hoy, recuerda decir: "Jesús está conmigo".',
      primaria_baja: 'Toma 3 respiraciones lentas la próxima vez que sientas frustración.',
      primaria_alta: 'Escribe una breve oración entregándole a Dios una preocupación real de esta semana.',
      adolescentes: 'Practica 5 minutos de silencio y gratitud sin pantallas hoy antes de dormir.',
    },
    shortcut: { label: 'Ir al Rincón de Paz', screen: 'peace' },
  },
  g01_songs_melodies: {
    highlightLabel: 'Salmo 96:1',
    narration: {
      early: '¡Cantemos con alegría! Con la música y las 7 campanitas podemos darle gracias a Dios.',
      primary: 'A lo largo de la Biblia, los salmos usan la música para recordar verdades importantes y expresar gratitud con alegría.',
      teen: 'Cantar y memorizar versículos fortalece la memoria emocional y ofrece anclas de verdad en momentos de estrés o cansancio.',
    },
    questions: {
      early: {
        prompt: '¿Con qué podemos cantar para dar gracias a Dios?',
        options: ['Con nuestra voz y alegría', 'Con silencio triste', 'Sin escuchar'],
        correctIndex: 0,
        hint: 'Tu voz es el instrumento más lindo.',
      },
      primary: {
        prompt: '¿Para qué nos ayudan las melodías con versículos bíblicos?',
        options: ['Para recordar la Palabra de Dios con alegría', 'Para olvidar las letras', 'Solo para hacer ruido'],
        correctIndex: 0,
        hint: 'La música facilita recordar frases hermosas por mucho tiempo.',
      },
      teen: {
        prompt: '¿Por qué los Salmos combinan emoción honesta con música y verdad?',
        options: [
          'Porque permiten procesar la vida real con esperanza y gratitud',
          'Porque prohíben expresar tristeza',
          'Porque solo sirven para eventos formales',
        ],
        correctIndex: 0,
        hint: 'Muchos salmos comienzan con preguntas difíciles y terminan en confianza.',
      },
    },
    earthMission: {
      bebes: 'Aplaude al ritmo de una canción alegre junto con mamá.',
      inicial: 'Canta un versículo o canción cristiana que conozcas en familia.',
      primaria_baja: 'Toca una melodía en las 7 campanitas y enséñale el orden DO–SI a alguien.',
      primaria_alta: 'Elige un versículo corto de gratitud y repítelo con ritmo para memorizarlo.',
      adolescentes: 'Escucha o toca una canción de adoración y reflexiona en el mensaje de su letra.',
    },
    shortcut: { label: 'Abrir 7 Campanitas', screen: 'music_tiles' },
  },

  /* ==================== GALAXIA 02 • LENGUAJE E IDIOMAS ==================== */
  g02_read_decode: {
    highlightLabel: 'Fluidez lectora',
    narration: {
      early: '¡Las letras son amigas que cantan juntas! Cuando unimos sonidos formamos palabras mágicas como sol, paz y luz.',
      primary: 'Leer por sílabas con calma ayuda a pronunciar claro y disfrutar cada palabra sin adivinar ni apurarse.',
      teen: 'Una lectura fluida combina decodificación precisa, entonación en los signos y pausas conscientes para comprender mejor.',
    },
    questions: {
      early: {
        prompt: '¿Cuántas sílabas tiene la palabra "ma-má"?',
        options: ['2 sílabas', '5 sílabas', '10 sílabas'],
        correctIndex: 0,
        hint: 'Aplaude dos veces: ¡ma - má!',
      },
      primary: {
        prompt: '¿Cuál palabra está separada correctamente en sílabas?',
        options: ['es-tre-lla', 'est-rell-a', 'e-strel-la'],
        correctIndex: 0,
        hint: 'Pronúnciala despacio dando una palmada por golpe de voz.',
      },
      teen: {
        prompt: '¿Qué práctica mejora más la fluidez al leer un texto informativo en voz alta?',
        options: [
          'Respetar comas y puntos y variar la entonación según el sentido',
          'Leer lo más rápido posible sin detenerse',
          'Saltarse las palabras desconocidas',
        ],
        correctIndex: 0,
        hint: 'La fluidez busca comprensión clara, no velocidad.',
      },
    },
    earthMission: {
      bebes: 'Lee con mamá un cuento de dibujos y señala una imagen.',
      inicial: 'Da palmadas separando en sílabas tu nombre y el de mamá.',
      primaria_baja: 'Lee en voz alta durante 5 minutos a un adulto o a tu peluche favorito.',
      primaria_alta: 'Lee una página de un libro físico y subraya o anota 2 palabras nuevas.',
      adolescentes: 'Lee un capítulo breve hoy y resume oralmente sus 3 ideas clave.',
    },
    shortcut: { label: 'Practicar Letras y Sílabas', galaxy: 'reading', level: 1, planetId: 'read_puzzle' },
  },
  g02_read_infer: {
    highlightLabel: 'Comprensión e inferencia',
    narration: {
      early: '¡Cuando escuchas un cuento puedes imaginar qué siente el personaje y qué pasará después!',
      primary: 'Inferir es ser un detective de la lectura: usamos pistas del texto para descubrir lo que el autor no dice de forma directa.',
      teen: 'Comprender a fondo implica distinguir hechos explícitos, inferencias razonables e ideas principales frente a detalles secundarios.',
    },
    questions: {
      early: {
        prompt: 'Si un niño abre su paraguas y se pone botas, ¿qué está pasando?',
        options: ['Está lloviendo', 'Está en la playa', 'Está durmiendo'],
        correctIndex: 0,
        hint: 'El paraguas nos protege del agua que cae del cielo.',
      },
      primary: {
        prompt: '"Sofía bostezó tres veces y se frotó los ojos." ¿Qué podemos inferir?',
        options: ['Que tiene mucho sueño', 'Que quiere correr una carrera', 'Que tiene sed'],
        correctIndex: 0,
        hint: 'Bostezar y frotarse los ojos son pistas de cansancio.',
      },
      teen: {
        prompt: '¿Qué diferencia a la idea principal de un detalle secundario en un párrafo?',
        options: [
          'La idea principal resume el mensaje central que los demás datos sostienen',
          'Siempre es la oración más larga',
          'Siempre contiene una fecha',
        ],
        correctIndex: 0,
        hint: 'Pregunta: "¿De qué trata principalmente este párrafo?"',
      },
    },
    earthMission: {
      bebes: 'Escucha una historia corta y sonríe cuando escuches un sonido divertido.',
      inicial: 'Al terminar un cuento hoy, cuenta cuál fue tu parte favorita.',
      primaria_baja: 'Después de leer hoy, explica en una oración quién fue el personaje principal.',
      primaria_alta: 'Lee una noticia infantil o cuento y escribe 2 pistas que expliquen la decisión del protagonista.',
      adolescentes: 'Lee un artículo o pasaje bíblico y distingue qué dice literalmente y qué puedes inferir.',
    },
    shortcut: { label: 'Abrir Estudio de Cuentos', screen: 'stories' },
  },
  g02_write_ortho: {
    highlightLabel: 'Ortografía y puntuación',
    narration: {
      early: 'Los puntos y las comas ayudan a respirar cuando leemos. ¡Y los signos de pregunta suenan hacia arriba!',
      primary: 'Escribir con signos de apertura (¿ ¡), mayúsculas iniciales y tildes hace que nuestras ideas se entiendan con total claridad.',
      teen: 'Una ortografía cuidada y puntuación precisa transmiten respeto al lector y evitan ambigüedades en mensajes y ensayos.',
    },
    questions: {
      early: {
        prompt: '¿Con qué signo empezamos una pregunta en español?',
        options: ['¿', '.', ','],
        correctIndex: 0,
        hint: 'En español siempre abrimos y cerramos la pregunta: ¿...?',
      },
      primary: {
        prompt: '¿Cuál oración está escrita correctamente?',
        options: ['¿Cómo te llamas?', 'Como te llamas?', 'como te llamas.'],
        correctIndex: 0,
        hint: 'Busca mayúscula inicial, signo de apertura ¿ y tilde en Cómo.',
      },
      teen: {
        prompt: '¿Cuál opción aplica correctamente las reglas de acentuación?',
        options: [
          'La canción rápida se escuchó en el árbol.',
          'La cancion rapida se escucho en el arbol.',
          'La cánción rápída se escucho en el árból.',
        ],
        correctIndex: 0,
        hint: 'Revisa agudas terminadas en n/s/vocal, esdrújulas y graves no terminadas en n/s/vocal.',
      },
    },
    earthMission: {
      bebes: 'Traza con tu dedo un círculo en el aire junto con mamá.',
      inicial: 'Copia o traza tu nombre empezando con mayúscula.',
      primaria_baja: 'Escribe una nota de cariño para mamá o papá usando ¡ y ! correctamente.',
      primaria_alta: 'Revisa 3 oraciones de tu cuaderno y corrige cualquier mayúscula o tilde faltante.',
      adolescentes: 'Edita un párrafo propio corrigiendo comas, acentos y signos antes de enviarlo.',
    },
  },
  g02_write_story: {
    highlightLabel: 'Narración y resúmenes',
    narration: {
      early: 'Toda historia tiene un inicio, algo emocionante en el medio y un final feliz.',
      primary: 'Un buen texto describe lugares y personajes con claridad y ordena sus ideas en inicio, desarrollo y desenlace.',
      teen: 'Sintetizar con precisión y redactar párrafos cohesivos son herramientas clave para estudiar, exponer y comunicar proyectos.',
    },
    questions: {
      early: {
        prompt: '¿Cómo suele terminar un cuento lindo?',
        options: ['Con un final', 'Sin letras', 'Al revés'],
        correctIndex: 0,
        hint: 'Primero empieza, luego pasa la aventura y al final termina.',
      },
      primary: {
        prompt: '¿Cuál es el orden correcto de una narración?',
        options: ['Inicio, desarrollo y final', 'Final, nada y título', 'Solo palabras sueltas'],
        correctIndex: 0,
        hint: 'Primero presentas a los personajes y al final resuelves la aventura.',
      },
      teen: {
        prompt: '¿Cuál es el objetivo principal de un buen resumen académico?',
        options: [
          'Condensar las ideas esenciales con tus propias palabras sin distorsionarlas',
          'Copiar literalmente la mitad del texto original',
          'Agregar opiniones sin relación con el tema',
        ],
        correctIndex: 0,
        hint: 'Un resumen fiel es breve, claro y objetivo.',
      },
    },
    earthMission: {
      bebes: 'Inventa sonidos divertidos para un animalito con papá o mamá.',
      inicial: 'Cuenta una historia cortita de 3 pasos sobre tu juguete favorito.',
      primaria_baja: 'Escribe o dicta un microcuento de 3 oraciones con inicio, problema y solución.',
      primaria_alta: 'Resume en 4 líneas lo que aprendiste hoy en tu clase favorita.',
      adolescentes: 'Redacta un resumen de medio párrafo sobre una lectura reciente y revísalo.',
    },
    shortcut: { label: 'Abrir Estudio de Cuentos', screen: 'stories' },
  },
  g02_gram_classes: {
    highlightLabel: 'Clases de palabras',
    narration: {
      early: 'Unas palabras nombran cosas (sol), otras dicen acciones (saltar) y otras cómo son (grande, azul).',
      primary: 'Sustantivos nombran, verbos indican acciones y adjetivos describen. ¡Usar sinónimos enriquece cómo nos expresamos!',
      teen: 'Dominar categorías gramaticales, sinónimos y antónimos fortalece la precisión léxica y la argumentación escrita.',
    },
    questions: {
      early: {
        prompt: '¿Cuál palabra es una acción que puedes hacer?',
        options: ['Saltar', 'Mesa', 'Zapato'],
        correctIndex: 0,
        hint: 'Los verbos son cosas que hacemos, como correr o reír.',
      },
      primary: {
        prompt: 'En la frase "El gato rápido salta", ¿cuál es el adjetivo?',
        options: ['rápido', 'gato', 'salta'],
        correctIndex: 0,
        hint: 'El adjetivo describe cómo es el sustantivo.',
      },
      teen: {
        prompt: '¿Qué par representa un antónimo preciso?',
        options: ['Perseverar / Rendirse', 'Alegre / Contento', 'Rápido / Veloz'],
        correctIndex: 0,
        hint: 'Los antónimos expresan significados opuestos.',
      },
    },
    earthMission: {
      bebes: 'Toca un objeto suave y otro duro mientras escuchas sus nombres.',
      inicial: 'Di 2 cosas que puedes hacer con tus manos (aplaudir, dibujar).',
      primaria_baja: 'Elige 3 objetos en tu cuarto y di un adjetivo bonito para cada uno.',
      primaria_alta: 'Cambia 2 palabras repetidas de un párrafo usando sinónimos.',
      adolescentes: 'Escribe 3 oraciones describiendo un proyecto usando verbos precisos en vez de "hacer".',
    },
  },
  g02_gram_tenses: {
    highlightLabel: 'Tiempos verbales e instrucciones',
    narration: {
      early: 'Ayer ya pasó, hoy es ahora y mañana llegará después. ¡Escuchamos paso por paso!',
      primary: 'El pasado cuenta lo que ya ocurrió, el presente lo que pasa ahora y el futuro lo que sucederá. Seguir pasos en orden nos ayuda a triunfar.',
      teen: 'Mantener coherencia temporal en la escritura y ejecutar instrucciones complejas encadenadas evita errores en proyectos y exámenes.',
    },
    questions: {
      early: {
        prompt: 'Si dices "Mañana jugaré", ¿cuándo será?',
        options: ['En el futuro', 'Ayer', 'Nunca'],
        correctIndex: 0,
        hint: 'Mañana todavía no llega.',
      },
      primary: {
        prompt: '¿Cuál verbo está en tiempo pasado?',
        options: ['Caminé', 'Camino', 'Caminaré'],
        correctIndex: 0,
        hint: 'Algo que ya sucedió ayer.',
      },
      teen: {
        prompt: '¿Por qué es vital leer todas las instrucciones antes de iniciar una prueba?',
        options: [
          'Porque revela el orden correcto y los requisitos exactos antes de actuar',
          'Para tardarse más tiempo a propósito',
          'Porque las instrucciones finales no importan',
        ],
        correctIndex: 0,
        hint: 'Revisar la secuencia completa reduce fallos impulsivos.',
      },
    },
    earthMission: {
      bebes: 'Sigue un paso sencillo: "Toma la pelota" y luego "Dásela a mamá".',
      inicial: 'Cumple una misión de 2 pasos seguidos: guarda tus zapatos y lávate las manos.',
      primaria_baja: 'Cuenta qué hiciste ayer (pasado), qué haces hoy (presente) y qué harás mañana (futuro).',
      primaria_alta: 'Sigue una receta simple o instructivo de 4 pasos en el orden exacto con un adulto.',
      adolescentes: 'Organiza tu tarde en 3 bloques en orden lógico y cúmplelos sin saltarte pasos.',
    },
    shortcut: { label: 'Jugar Línea del Tiempo', galaxy: 'time', level: 1, planetId: 'time_tense' },
  },
  g02_expr_dialog: {
    highlightLabel: 'Diálogo y escucha activa',
    narration: {
      early: 'Escuchamos con los oídos atentos y esperamos nuestro turno para hablar con voz amable.',
      primary: 'Escuchar de verdad significa mirar a quien habla, no interrumpir y repetir en tus palabras lo importante antes de responder.',
      teen: 'La escucha activa reduce malentendidos familiares y fortalece tu capacidad de debatir con serenidad y respeto.',
    },
    questions: {
      early: {
        prompt: 'Cuando mamá está hablando, ¿qué hacemos primero?',
        options: ['Escuchar con calma', 'Gritar encima', 'Taparnos los oídos'],
        correctIndex: 0,
        hint: 'Respetamos turnos para entendernos mejor.',
      },
      primary: {
        prompt: '¿Cuál es una señal de escucha respetuosa?',
        options: ['Esperar tu turno y mirar a quien habla', 'Interrumpir a cada segundo', 'Dar la espalda'],
        correctIndex: 0,
        hint: 'Así demostramos que valoramos lo que la otra persona dice.',
      },
      teen: {
        prompt: 'Antes de responder en un desacuerdo, ¿qué estrategia favorece una solución justa?',
        options: [
          'Parafrasear brevemente lo que entendiste de la otra persona',
          'Subir el volumen para imponer tu idea',
          'Cambiar de tema con sarcasmo',
        ],
        correctIndex: 0,
        hint: 'Comprender primero reduce la escalada emocional.',
      },
    },
    earthMission: {
      bebes: 'Mira a mamá a los ojos cuando te canta o te habla.',
      inicial: 'Espera tu turno para hablar en la mesa hoy sin interrumpir.',
      primaria_baja: 'Pregunta a un familiar cómo le fue hoy y escucha hasta que termine.',
      primaria_alta: 'En una charla familiar, resume en una frase lo que dijo la otra persona antes de opinar.',
      adolescentes: 'Mantén una conversación de 10 minutos con tus padres dejando el teléfono aparte.',
    },
  },
  // English World shortcuts integrated seamlessly into Galaxy 02
  g02_en_family: {
    highlightLabel: 'English World · ES/EN',
    narration: {
      early: '¡En inglés decimos Mom para mamá, Dad para papá y Baby para bebé!',
      primary: 'Aprende a nombrar con cariño a tu familia en inglés con pronunciación bilingüe real: Mom, Dad, Baby, Brother, Sister.',
      teen: 'Usa vocabulario familiar y expresiones de gratitud en inglés en conversaciones reales cotidianas.',
    },
    questions: {
      early: { prompt: '¿Cómo se dice "Mamá" en inglés?', options: ['Mom', 'Dog', 'Blue'], correctIndex: 0, hint: '¡Empieza con el sonido mmm!' },
      primary: { prompt: 'Completa: "I love you, ____!" (¡Te amo, papá!)', options: ['Dad', 'Cat', 'Red'], correctIndex: 0, hint: 'Papá en inglés se dice Dad.' },
      teen: { prompt: '¿Qué frase expresa gratitud respetuosa hacia tu mamá?', options: ['Thank you, Mom! I really appreciate it.', 'Give me food now.', 'I am busy.'], correctIndex: 0, hint: 'Busca la expresión amable y agradecida.' },
    },
    earthMission: {
      bebes: 'Señala a mamá o papá mientras escuchas "I love you!".',
      inicial: 'Dale un abrazo a mamá o papá y di "I love you, Mom!" o "I love you, Dad!".',
      primaria_baja: 'Saluda a cada miembro de tu familia hoy usando su nombre en inglés.',
      primaria_alta: 'Di "Thank you, Mom!" y "Thank you, Dad!" hoy por algo concreto.',
      adolescentes: 'Expresa una frase de gratitud real en inglés a tus padres hoy.',
    },
    shortcut: { label: 'Abrir English World (Voz ES/EN)', screen: 'english_world' },
  },
  g02_en_magic: {
    highlightLabel: 'English World · ES/EN',
    narration: {
      early: '¡Hello es hola! ¡Please es por favor y Thank you es gracias!',
      primary: 'Las palabras mágicas abren puertas de paz: Hello, Good morning, Please, Thank you, I love you, I\'m sorry.',
      teen: 'El respeto y la cortesía en otro idioma comienzan con saludos claros, gratitud y disculpas sinceras.',
    },
    questions: {
      early: { prompt: '¿Cómo decimos "Hola" en inglés?', options: ['Hello', 'Sleep', 'Lion'], correctIndex: 0, hint: '¡Saludamos con la manita diciendo Hello!' },
      primary: { prompt: 'Completa: "Water, ____." (Agua, por favor.)', options: ['please', 'blue', 'dog'], correctIndex: 0, hint: 'Por favor en inglés es please.' },
      teen: { prompt: '¿Cómo te disculpas con sinceridad si alzaste la voz?', options: ["I'm sorry for raising my voice. Will you forgive me?", 'Whatever.', 'Not my problem.'], correctIndex: 0, hint: 'La disculpa genuina reconoce el error.' },
    },
    earthMission: {
      bebes: 'Saluda con la manita diciendo "¡Hello!".',
      inicial: 'Di "Thank you!" cuando te den agua o comida hoy.',
      primaria_baja: 'Usa "Please" y "Thank you" tres veces hoy en casa.',
      primaria_alta: 'Si te equivocas hoy, practica decir "I\'m sorry" con calma.',
      adolescentes: 'Saluda con "Good morning" y agradece con "Thank you" a tres personas hoy.',
    },
    shortcut: { label: 'Abrir English World (Voz ES/EN)', screen: 'english_world' },
  },
  g02_en_body: {
    highlightLabel: 'English World · ES/EN',
    narration: {
      early: '¡Hands son manos! ¡Teeth son dientes! ¡Lavamos nuestras manitas: Wash hands!',
      primary: 'Conecta el inglés con tu cuidado diario: Hands, Teeth, Face, Wash hands, Brush teeth y Sleep.',
      teen: 'Integra expresiones de hábitos saludables y descanso nocturno en inglés dentro de tu rutina.',
    },
    questions: {
      early: { prompt: '¿Qué significa "Hands"?', options: ['Manos', 'Perro', 'Rojo'], correctIndex: 0, hint: '¡Las usamos para aplaudir y lavar!' },
      primary: { prompt: 'Completa: "____ your teeth every night."', options: ['Brush', 'Sleep', 'Red'], correctIndex: 0, hint: 'Cepillar en inglés es brush.' },
      teen: { prompt: '¿Cómo confirmas en inglés que ya estás listo para descansar?', options: ['I already brushed my teeth and I am ready to sleep.', 'I will stay awake all night.', 'Nothing ready.'], correctIndex: 0, hint: 'Combina el hábito de higiene y el descanso.' },
    },
    earthMission: {
      bebes: 'Toca tus manitas mientras escuchas "Hands!".',
      inicial: 'Di "Wash hands!" antes de comer hoy.',
      primaria_baja: 'Repite "Brush teeth!" al cepillarte los dientes esta noche.',
      primaria_alta: 'Enseña dos hábitos en inglés a un hermano o familiar.',
      adolescentes: 'Antes de dormir agradece en inglés: "Thank you, Lord, for today."',
    },
    shortcut: { label: 'Abrir English World (Voz ES/EN)', screen: 'english_world' },
  },
  g02_en_colors: {
    highlightLabel: 'English World · ES/EN',
    narration: {
      early: '¡Red es rojo, Blue es azul, Yellow es amarillo y Dog es perro!',
      primary: 'Explora los colores y animales de la Creación en inglés: Red, Blue, Yellow, Green, Dog, Cat, Lion, Bird.',
      teen: 'Describe la naturaleza y los animales en inglés usando adjetivos claros y oraciones completas.',
    },
    questions: {
      early: { prompt: '¿Qué color es "Yellow"?', options: ['Amarillo', 'Azul', 'Verde'], correctIndex: 0, hint: '¡Como el sol brillante!' },
      primary: { prompt: 'Completa: "The sky is ____." (El cielo es azul.)', options: ['blue', 'cat', 'face'], correctIndex: 0, hint: 'Azul en inglés se dice blue.' },
      teen: { prompt: '¿Cómo describes en inglés la belleza del orden natural?', options: ['God created everything with amazing order and beauty.', 'Colors do not matter.', 'That is boring.'], correctIndex: 0, hint: 'Elige la oración respetuosa y bien construida.' },
    },
    earthMission: {
      bebes: 'Busca algo rojo ("Red!") en la sala con mamá.',
      inicial: 'Encuentra un objeto amarillo y di "¡Yellow!".',
      primaria_baja: 'Nombra en casa un objeto Red, Blue, Yellow y Green.',
      primaria_alta: 'Describe dos animales en inglés usando un color.',
      adolescentes: 'Escribe tres oraciones breves en inglés sobre la naturaleza que te rodea.',
    },
    shortcut: { label: 'Abrir English World (Voz ES/EN)', screen: 'english_world' },
  },

  /* ==================== GALAXIA 03 • MATEMÁTICAS Y LÓGICA ==================== */
  g03_num_place: {
    highlightLabel: 'Valor posicional',
    narration: {
      early: '¡Contamos juntos uno, dos, tres! Cada número tiene su lugar especial.',
      primary: 'El valor de un dígito depende de su posición: unidades, decenas, centenas y millares.',
      teen: 'El sistema posicional decimal permite estimar magnitudes, comparar datos reales y comprender potencias de diez.',
    },
    questions: {
      early: { prompt: '¿Qué número sigue después del 3?', options: ['4', '1', '0'], correctIndex: 0, hint: 'Cuenta: 1, 2, 3...' },
      primary: { prompt: 'En el número 352, ¿qué vale el dígito 5?', options: ['50 (5 decenas)', '5 (5 unidades)', '500 (5 centenas)'], correctIndex: 0, hint: 'Está en la posición de las decenas.' },
      teen: { prompt: '¿Cuál comparación es correcta?', options: ['4,092 < 4,209', '4,092 > 4,209', '4,092 = 4,209'], correctIndex: 0, hint: 'Compara centenas: 0 es menor que 2.' },
    },
    earthMission: {
      bebes: 'Cuenta 3 juguetes tocándolos uno por uno.',
      inicial: 'Cuenta cuántos pasos hay de tu cama a la puerta.',
      primaria_baja: 'Encuentra 3 números en casa (reloj, libro) y di cuál es el mayor.',
      primaria_alta: 'Descompón en unidades, decenas y centenas la edad de tres familiares sumadas.',
      adolescentes: 'Estima mentalmente el total de una compra sencilla antes de sumar con calculadora.',
    },
    shortcut: { label: 'Entrenar Matemáticas', galaxy: 'math', level: 1, planetId: 'math_add' },
  },
  g03_op_addsub: {
    highlightLabel: 'Sumas y restas',
    narration: {
      early: 'Si tienes 2 estrellas y llega 1 más, ¡juntas son 3 estrellas!',
      primary: 'Al sumar con llevadas agrupamos 10 unidades en 1 decena. Al restar desagrupamos con calma para no perder cuentas.',
      teen: 'Dominar sumas y restas mentales con estimación agiliza la verificación de presupuestos y problemas cotidianos.',
    },
    questions: {
      early: { prompt: 'Tienes 2 manzanas y te dan 1 más. ¿Cuántas tienes?', options: ['3', '1', '5'], correctIndex: 0, hint: 'Cuenta: 2 y una más es 3.' },
      primary: { prompt: '¿Cuánto es 28 + 15?', options: ['43', '33', '41'], correctIndex: 0, hint: '8 + 5 = 13 (llevas 1). Luego 2 + 1 + 1 = 4.' },
      teen: { prompt: '¿Cuánto es 1,000 − 364?', options: ['636', '646', '736'], correctIndex: 0, hint: 'Comprueba sumando: 636 + 364 = 1,000.' },
    },
    earthMission: {
      bebes: 'Junta 2 calcetines para hacer un par con mamá.',
      inicial: 'Suma los dedos de una mano con dos dedos de la otra.',
      primaria_baja: 'Ayuda a poner los platos en la mesa y cuenta cuántos faltan.',
      primaria_alta: 'Calcula cuántos días faltan para el próximo domingo.',
      adolescentes: 'Revisa una nota de compra y comprueba si la suma total es exacta.',
    },
    shortcut: { label: 'Abrir Imán de Sumas', galaxy: 'math', level: 1, planetId: 'math_add' },
  },
  g03_op_muldiv: {
    highlightLabel: 'Multiplicación y división',
    narration: {
      early: 'Podemos hacer grupitos iguales para compartir con todos.',
      primary: 'Multiplicar es sumar grupos iguales rápidamente. Dividir es repartir en partes iguales y observar si sobra residuo.',
      teen: 'Las razones, tasas y divisiones con residuo son la base del álgebra, la física y la distribución justa de recursos.',
    },
    questions: {
      early: { prompt: 'Si compartes 2 galletas entre 2 amigos, ¿cuántas recibe cada uno?', options: ['1', '4', '0'], correctIndex: 0, hint: 'Una para ti y una para tu amigo.' },
      primary: { prompt: '¿Cuánto es 14 ÷ 4?', options: ['3 y sobra 2', '4 exacto', '2 y sobra 1'], correctIndex: 0, hint: '4 × 3 = 12, y para 14 sobran 2.' },
      teen: { prompt: 'Un equipo de 6 personas reparte 155 folletos por igual. ¿Cuántos quedan sin repartir?', options: ['5 folletos', '2 folletos', 'Ninguno'], correctIndex: 0, hint: '6 × 25 = 150. 155 − 150 = 5.' },
    },
    earthMission: {
      bebes: 'Reparte dos cucharitas de juguete en dos platos.',
      inicial: 'Haz 2 filas iguales con 4 bloques.',
      primaria_baja: 'Practica una tabla de multiplicar con saltitos suaves.',
      primaria_alta: 'Reparte frutas o galletas en partes iguales para tu familia hoy.',
      adolescentes: 'Calcula el costo por unidad de dos empaques distintos en casa para ver cuál conviene.',
    },
    shortcut: { label: 'Abrir Cápsulas × y ÷', galaxy: 'math', level: 3, planetId: 'math_mul' },
  },
  g03_mult_groups: {
    highlightLabel: 'Grupos gemelos y tablas',
    narration: {
      early: '¡Dos grupitos de 2 estrellas hacen 4 estrellas en total!',
      primary: 'Multiplicar une grupos del mismo tamaño como las lunas gemelas: 3 grupos de 4 es lo mismo que 4 + 4 + 4 = 12.',
      teen: 'Comprender arreglos rectangulares y la propiedad conmutativa (a × b = b × a) acelera el cálculo mental y el pensamiento algebraico.',
    },
    questions: {
      early: { prompt: 'Hay 2 nidos con 2 pajaritos en cada uno. ¿Cuántos pajaritos hay?', options: ['4', '2', '6'], correctIndex: 0, hint: 'Cuenta: 2 más 2 son 4.' },
      primary: { prompt: '¿Cuánto es 4 × 6?', options: ['24', '20', '18'], correctIndex: 0, hint: 'Suma 6 cuatro veces: 6 + 6 + 6 + 6.' },
      teen: { prompt: 'Si una estación tiene 7 filas con 8 paneles cada una, ¿cuántos paneles hay?', options: ['56', '48', '64'], correctIndex: 0, hint: '7 × 8 = 56.' },
    },
    earthMission: {
      bebes: 'Forma 2 pares iguales de zapatos o calcetines junto a mamá o papá.',
      inicial: 'Arma 2 grupos iguales con 3 juguetes cada uno y cuéntalos todos.',
      primaria_baja: 'Inventa una historia con 3 platos y 4 uvas o galletas en cada uno.',
      primaria_alta: 'Multiplica mentalmente la cantidad de ventanas o sillas por habitación en casa.',
      adolescentes: 'Estima cuántos minutos practicas lectura o ejercicio multiplicando tu hábito diario por 7.',
    },
    shortcut: { label: 'Abrir Planeta Gemelos', galaxy: 'math', level: 3, planetId: 'math_mul' },
  },
  g03_frac_parts: {
    highlightLabel: 'Fracciones equivalentes',
    narration: {
      early: '¡Si partimos una manzana a la mitad, tenemos dos partes iguales!',
      primary: 'Una fracción muestra cuántas partes iguales tomamos de un todo. Dos cuartos (2/4) valen lo mismo que un medio (1/2).',
      teen: 'Operar con fracciones equivalentes permite ajustar recetas, proporciones, probabilidades y escalas con exactitud.',
    },
    questions: {
      early: { prompt: 'Si cortas un pan a la mitad, ¿cuántos pedazos iguales hay?', options: ['2', '5', '1'], correctIndex: 0, hint: 'Una mitad y otra mitad forman dos.' },
      primary: { prompt: '¿Qué fracción es equivalente a 1/2?', options: ['2/4', '1/3', '3/4'], correctIndex: 0, hint: 'Multiplica arriba y abajo por 2.' },
      teen: { prompt: '¿Cuánto es 2/3 + 1/6?', options: ['5/6', '3/9', '1/2'], correctIndex: 0, hint: 'Convierte 2/3 a 4/6 y suma 1/6.' },
    },
    earthMission: {
      bebes: 'Observa cómo mamá parte una fruta en dos mitades.',
      inicial: 'Dobla una hoja de papel a la mitad para hacer dos partes iguales.',
      primaria_baja: 'Comparte una fruta o pan cortado en cuartos con tu familia.',
      primaria_alta: 'Mide media taza (1/2) y un cuarto (1/4) al ayudar en la cocina.',
      adolescentes: 'Ajusta mentalmente los ingredientes de una receta para el doble de personas.',
    },
    shortcut: { label: 'Abrir Fracciones', galaxy: 'math', level: 6, planetId: 'math_eq' },
  },
  g03_frac_decimals: {
    highlightLabel: 'Decimales en la vida real',
    narration: {
      early: 'A veces medimos cosas muy exactas con números pequeños.',
      primary: 'Los decimales son otra forma de escribir fracciones de 10 y 100: 0.5 es lo mismo que la mitad (1/2).',
      teen: 'Comprender decimales facilita manejar divisas, porcentajes, mediciones científicas y tasas de interés.',
    },
    questions: {
      early: { prompt: '¿Cuál es más grande: medio vaso o un vaso entero?', options: ['Un vaso entero', 'Medio vaso', 'Ninguno'], correctIndex: 0, hint: 'El vaso completo tiene más agua.' },
      primary: { prompt: '¿Cómo se escribe la mitad (1/2) en decimal?', options: ['0.5', '5.0', '0.05'], correctIndex: 0, hint: 'Cinco décimos es la mitad de uno.' },
      teen: { prompt: 'Si algo cuesta $24.50 y pagas con $30.00, ¿cuánto cambio recibes?', options: ['$5.50', '$6.50', '$4.50'], correctIndex: 0, hint: '30.00 − 24.50 = 5.50.' },
    },
    earthMission: {
      bebes: 'Mira un reloj o regla junto con un adulto.',
      inicial: 'Busca una moneda y observa el número que tiene.',
      primaria_baja: 'Ordena dos botellas de agua por cuál contiene más.',
      primaria_alta: 'Lee 3 etiquetas de productos en casa que usen punto decimal.',
      adolescentes: 'Calcula el 10% de descuento de un precio real con decimales.',
    },
  },
  g03_meas_timemoney: {
    highlightLabel: 'Reloj, calendario y dinero',
    narration: {
      early: 'El reloj nos dice cuándo es hora de jugar, comer y dormir.',
      primary: 'Medir el tiempo en horas y minutos y saber dar cambio con monedas nos hace independientes y responsables.',
      teen: 'Administrar tanto el tiempo como el dinero con presupuesto consciente es una habilidad vital de adultez.',
    },
    questions: {
      early: { prompt: '¿Para qué sirve el reloj en casa?', options: ['Para ver la hora', 'Para peinarse', 'Para regar plantas'], correctIndex: 0, hint: 'Las manecillas marcan las horas.' },
      primary: { prompt: 'Si compras un jugo de $12 y pagas con $20, ¿cuánto es el cambio?', options: ['$8', '$6', '$10'], correctIndex: 0, hint: '12 para llegar a 20 son 8.' },
      teen: { prompt: 'Si tienes 90 minutos y estudias 45 minutos, ¿qué fracción de tiempo queda?', options: ['La mitad (45 minutos)', 'Un tercio', '15 minutos'], correctIndex: 0, hint: '90 − 45 = 45.' },
    },
    earthMission: {
      bebes: 'Escucha el sonido del tic-tac de un reloj con mamá.',
      inicial: 'Señala qué día es hoy en el calendario de la pared.',
      primaria_baja: 'Lee la hora dos veces hoy en un reloj con ayuda.',
      primaria_alta: 'Simula comprar dos cosas con monedas reales o de papel calculando el cambio.',
      adolescentes: 'Planifica en papel tus bloques de tiempo de mañana respetando estudio, deporte y descanso.',
    },
  },
  g03_meas_shapes: {
    highlightLabel: 'Medidas y geometría',
    narration: {
      early: '¡Mira alrededor! Hay círculos como el sol, cuadrados como una ventana y triángulos como un techo.',
      primary: 'Medimos longitud, peso y capacidad. El perímetro es el borde completo de una figura y el área es el espacio de adentro.',
      teen: 'La geometría permite calcular espacios, materiales y escalas en arquitectura, diseño e ingeniería.',
    },
    questions: {
      early: { prompt: '¿Qué forma tiene una pelota?', options: ['Círculo / Esfera', 'Cuadrado', 'Triángulo'], correctIndex: 0, hint: 'No tiene esquinas y puede rodar.' },
      primary: { prompt: '¿Cuál es el perímetro de un cuadrado que mide 4 cm por lado?', options: ['16 cm', '8 cm', '12 cm'], correctIndex: 0, hint: 'Suma sus 4 lados: 4 + 4 + 4 + 4.' },
      teen: { prompt: '¿Cuál es el área de un rectángulo de 7 m por 5 m?', options: ['35 m²', '24 m²', '12 m²'], correctIndex: 0, hint: 'Área = base × altura.' },
    },
    earthMission: {
      bebes: 'Toca algo redondo y algo cuadrado en la sala.',
      inicial: 'Busca 3 triángulos o círculos dentro de casa.',
      primaria_baja: 'Mide un libro usando tus dedos o una regla.',
      primaria_alta: 'Calcula el perímetro de una mesa midiendo sus 4 lados.',
      adolescentes: 'Calcula el área aproximada del piso de tu cuarto en metros cuadrados.',
    },
  },
  g03_prob_logic: {
    highlightLabel: 'Estrategia lógica',
    narration: {
      early: '¡Pensamos con calma antes de contestar para encontrar la mejor idea!',
      primary: 'Resolver problemas tiene 3 pasos: 1) leer los datos, 2) elegir la operación correcta, 3) comprobar si la respuesta tiene sentido.',
      teen: 'Descomponer problemas complejos en subproblemas y verificar unidades evita errores de impulso.',
    },
    questions: {
      early: { prompt: 'Si algo se cae al suelo, ¿qué haces para resolverlo?', options: ['Recogerlo con calma', 'Llorar y no hacer nada', 'Patearlo'], correctIndex: 0, hint: '¡Pensar primero ayuda siempre!' },
      primary: { prompt: '¿Cuál es el PRIMER paso al resolver un problema matemático?', options: ['Leer y subrayar los datos importantes', 'Adivinar un número', 'Cerrar el cuaderno'], correctIndex: 0, hint: 'Antes de calcular debemos saber qué nos preguntan.' },
      teen: { prompt: '¿Por qué es útil estimar el resultado antes de operar?', options: [
        'Para detectar de inmediato errores graves de signo o decimal',
        'Para evitar resolver el problema',
        'No sirve de nada',
      ], correctIndex: 0, hint: 'Una estimación rápida actúa como filtro de cordura.',
      },
    },
    earthMission: {
      bebes: 'Encuentra un juguete escondido bajo una manta.',
      inicial: 'Arma un rompecabezas sencillo o torre de bloques.',
      primaria_baja: 'Resuelve un problema cotidiano en voz alta explicando los datos.',
      primaria_alta: 'Inventa un problema matemático real de casa y pídele a un adulto que lo resuelva.',
      adolescentes: 'Analiza un problema real esta semana listando causas, opciones y consecuencia lógica.',
    },
  },

  /* ==================== GALAXIA 04 • CIENCIAS NATURALES ==================== */
  g04_body_systems: {
    highlightLabel: 'Sistemas y nutrición',
    narration: {
      early: '¡Tu corazón hace pum-pum y tu comida rica te da energía para correr y sonreír!',
      primary: 'Nuestro cuerpo funciona en equipo: el corazón bombea sangre, los pulmones toman oxígeno y la buena comida y el sueño reparan todo.',
      teen: 'La fisiología humana integra sistemas cardiovascular, respiratorio, digestivo y nervioso; dormir 8–9 horas consolida memoria y salud hormonal.',
    },
    questions: {
      early: { prompt: '¿Qué órgano hace "pum-pum" en tu pecho?', options: ['El corazón', 'La nariz', 'El zapato'], correctIndex: 0, hint: 'Pon tu mano en el pecho y siéntelo latir.' },
      primary: { prompt: '¿Qué necesita tu cuerpo para crecer fuerte y concentrarse en clase?', options: ['Comida sana, agua y buen sueño', 'Solo dulces y desvelarse', 'No tomar agua'], correctIndex: 0, hint: 'El descanso y el agua son combustible real.' },
      teen: { prompt: '¿Qué impacto directo tiene la falta crónica de sueño en adolescentes?', options: [
        'Disminuye memoria, atención y regulación emocional',
        'Mejora el rendimiento deportivo',
        'No tiene efectos fisiológicos',
      ],
      correctIndex: 0,
      hint: 'Durante el sueño profundo el cerebro consolida lo aprendido.',
    },
    },
    earthMission: {
      bebes: 'Toma un sorbo de agua fresca con ayuda de mamá.',
      inicial: 'Come una fruta o verdura de colores hoy.',
      primaria_baja: 'Bebe un vaso de agua al terminar esta misión.',
      primaria_alta: 'Revisa cuántas horas dormiste anoche y acuéstate a buena hora hoy.',
      adolescentes: 'Evita pantallas 45 minutos antes de dormir hoy para mejorar tu descanso.',
    },
  },
  g04_body_hygiene: {
    highlightLabel: 'Higiene y límites corporales',
    narration: {
      early: '¡Tu cuerpo es un tesoro! Lavamos manos y dientes, y si algo nos incomoda se lo decimos a mamá o papá.',
      primary: 'Cuidar tu higiene te protege de enfermedades. Además, tu cuerpo es valioso y privado: nadie debe tocarte si te hace sentir incómodo.',
      teen: 'La higiene integral incluye autocuidado físico y límites personales claros: tu dignidad y privacidad siempre deben respetarse.',
    },
    questions: {
      early: { prompt: '¿Qué hacemos con nuestras manos antes de comer?', options: ['Lavarlas con agua y jabón', 'Meterlas en lodo', 'No hacer nada'], correctIndex: 0, hint: '¡El jabón espanta a los microbios!' },
      primary: { prompt: 'Si algo o alguien te hace sentir incómodo con tu cuerpo, ¿qué debes hacer?', options: ['Decir NO con firmeza y contarle a un adulto de confianza', 'Quedarte callado por miedo', 'Obedecer en silencio'], correctIndex: 0, hint: 'Los adultos que te aman siempre te protegerán.' },
      teen: { prompt: '¿Cuál es un principio esencial del autocuidado y límites saludables?', options: [
        'Comunicar límites claros y pedir apoyo inmediato ante cualquier abuso o presión',
        'Callar si alguien pide guardar un secreto incómodo',
        'Priorizar caer bien sobre tu propia seguridad',
      ],
      correctIndex: 0,
      hint: 'Los secretos que generan angustia o daño nunca deben guardarse.',
    },
    },
    earthMission: {
      bebes: 'Lava tus manitas con burbujas de jabón antes de tu próxima comida.',
      inicial: 'Cepilla tus dientes con ayuda de mamá o papá esta noche.',
      primaria_baja: 'Recuerda junto con papá quiénes son tus 3 adultos de confianza.',
      primaria_alta: 'Cumple tu rutina completa de higiene hoy sin que tengan que recordártelo.',
      adolescentes: 'Revisa tus hábitos de autocuidado físico y límites digitales esta semana.',
    },
  },
  g04_life_ecosystems: {
    highlightLabel: 'Plantas y animales',
    narration: {
      early: 'Los peces nadan en el agua, los pájaros vuelan en el cielo y las plantas necesitan agüita y sol.',
      primary: 'Cada ser vivo habita un ecosistema adecuado y se conecta en cadenas alimenticias: plantas producen alimento, animales consumen y todo mantiene equilibrio.',
      teen: 'La biodiversidad sostiene los ciclos ecológicos. Comprender las redes tróficas revela la interdependencia entre especies.',
    },
    questions: {
      early: { prompt: '¿Dónde viven los peces?', options: ['En el agua', 'En las nubes', 'En una caja de zapatos'], correctIndex: 0, hint: '¡Usan sus aletas para nadar!' },
      primary: { prompt: '¿Qué necesitan las plantas para fabricar su propio alimento?', options: ['Luz solar, agua y aire', 'Solo oscuridad', 'Juguetes'], correctIndex: 0, hint: 'A este proceso se le llama fotosíntesis.' },
      teen: { prompt: '¿Qué papel cumplen los organismos descomponedores en un ecosistema?', options: [
        'Reciclan nutrientes devolviéndolos al suelo para nuevas plantas',
        'Eliminan el oxígeno del planeta',
        'Impiden la vida vegetal',
      ],
      correctIndex: 0,
      hint: 'Sin hongos ni bacterias descomponedoras se acumularía materia muerta.',
    },
    },
    earthMission: {
      bebes: 'Señala una planta o flor y di "¡Verde!".',
      inicial: 'Imita el sonido y movimiento de tu animal favorito.',
      primaria_baja: 'Riega una plantita en casa o en el jardín con un adulto.',
      primaria_alta: 'Observa un insecto o ave en el patio y anota qué come y dónde vive.',
      adolescentes: 'Investiga un ecosistema de tu país y una especie que necesite protección.',
    },
  },
  g04_life_care: {
    highlightLabel: 'Cuidado ambiental',
    narration: {
      early: '¡Ponemos la basura en el bote para cuidar las flores y a los animalitos!',
      primary: 'Reducir, reutilizar y reciclar ayuda a cuidar el agua limpia, el aire puro y los hogares de los animales.',
      teen: 'La mayordomía ambiental combina decisiones diarias sostenibles con análisis objetivo del impacto de consumo y energía.',
    },
    questions: {
      early: { prompt: '¿Dónde va el papel que ya no sirve?', options: ['En el bote de basura', 'En el suelo', 'En la comida'], correctIndex: 0, hint: '¡Así mantenemos limpio el hogar y la tierra!' },
      primary: { prompt: '¿Cuál acción cuida mejor el agua?', options: ['Cerrar la llave al cepillarte los dientes', 'Dejar la llave abierta jugando', 'Tirar agua limpia al patio'], correctIndex: 0, hint: 'Ahorrar agua permite que alcance para todos.' },
      teen: { prompt: '¿Cuál de las 3R tiene mayor impacto para evitar residuos?', options: [
        'Reducir el consumo innecesario desde el origen',
        'Comprar más productos desechables',
        'Tirar todo en una sola bolsa',
      ],
      correctIndex: 0,
      hint: 'El residuo más fácil de manejar es el que nunca se produce.',
    },
    },
    earthMission: {
      bebes: 'Ayuda a poner un papelito dentro del bote de basura.',
      inicial: 'Apaga una luz de un cuarto que esté vacío.',
      primaria_baja: 'Cierra la llave mientras te enjabonas las manos o cepillas los dientes.',
      primaria_alta: 'Separa los reciclables de la basura en casa durante todo el día.',
      adolescentes: 'Propón una mejora concreta de ahorro de agua o luz en tu familia.',
    },
  },
  g04_mat_matter: {
    highlightLabel: 'Materia, luz y sonido',
    narration: {
      early: 'El agua es líquida, el hielo es frío y duro, y las palmas hacen sonido.',
      primary: 'La materia puede ser sólida, líquida o gaseosa. La luz nos permite ver colores y el sonido viaja por vibraciones en el aire.',
      teen: 'Las propiedades físicas de la materia y el comportamiento ondulatorio de la luz y el sonido explican fenómenos tecnológicos cotidianos.',
    },
    questions: {
      early: { prompt: '¿Qué es un cubito de hielo?', options: ['Agua congelada y sólida', 'Una nube', 'Un zapato'], correctIndex: 0, hint: 'Si se calienta vuelve a ser agua líquida.' },
      primary: { prompt: '¿Qué produce el sonido en una guitarra o en tu garganta?', options: ['Vibraciones', 'Oscuridad', 'Pintura'], correctIndex: 0, hint: 'Pon tus dedos suavemente en tu cuello al cantar.' },
      teen: { prompt: 'Al hervir agua, ¿qué cambio de estado ocurre?', options: ['Evaporación (líquido a gas)', 'Condensación', 'Solidificación'], correctIndex: 0, hint: 'Las moléculas ganan energía térmica y pasan a vapor.' },
    },
    earthMission: {
      bebes: 'Toca un vaso con agua fresca y escucha el sonido al moverla.',
      inicial: 'Haz una sombra divertida en la pared con una lámpara y tu mano.',
      primaria_baja: 'Observa un cubito de hielo derretirse en un plato y di el cambio que ves.',
      primaria_alta: 'Compara un objeto sólido, uno líquido y el aire que respiras.',
      adolescentes: 'Explica a un hermano pequeño cómo funciona la evaporación al cocinar.',
    },
    shortcut: { label: 'Abrir Ciencia Real', screen: 'science' },
  },
  g04_mat_cosmos: {
    highlightLabel: 'Clima y Sistema Solar',
    narration: {
      early: '¡De día sale el sol y de noche brilla la luna y las estrellas!',
      primary: 'La Tierra gira sobre sí misma creando el día y la noche, y alrededor del sol creando las estaciones del año.',
      teen: 'La inclinación axial de la Tierra y las leyes gravitatorias explican estaciones, mareas y órbitas planetarias observables.',
    },
    questions: {
      early: { prompt: '¿Qué vemos en el cielo brillante de día?', options: ['El sol', 'Un cohete bajo la cama', 'Una cuchara'], correctIndex: 0, hint: 'Nos da luz y calor cada mañana.' },
      primary: { prompt: '¿Por qué tenemos día y noche en la Tierra?', options: ['Porque la Tierra gira sobre sí misma', 'Porque el sol se apaga', 'Porque la luna lo tapa todo'], correctIndex: 0, hint: 'Este movimiento se llama rotación.' },
      teen: { prompt: '¿Cuál es la causa principal de las estaciones del año?', options: [
        'La inclinación del eje terrestre mientras orbita el sol',
        'Que la Tierra esté mucho más lejos en invierno',
        'Los eclipses lunares',
      ],
      correctIndex: 0,
      hint: 'Por eso cuando es verano en el norte, es invierno en el sur.',
    },
    },
    earthMission: {
      bebes: 'Mira el cielo antes de dormir y saluda a la luna.',
      inicial: 'Mira si hoy está soleado, nublado o lluvioso.',
      primaria_baja: 'Sal al patio con un adulto y observa la sombra de un árbol.',
      primaria_alta: 'Identifica en el cielo la fase actual de la luna esta noche.',
      adolescentes: 'Investiga una constelación visible este mes y trata de ubicarla.',
    },
    shortcut: { label: 'Abrir Ciencia Real', screen: 'science' },
  },
  g04_lab_method: {
    highlightLabel: 'Método científico',
    narration: {
      early: '¡Miramos con ojos curiosos y probamos qué pasa cuando jugamos con cuidado!',
      primary: 'Los científicos observan, hacen una pregunta, formulan una hipótesis (lo que creen que pasará), prueban con seguridad y anotan el resultado.',
      teen: 'El método científico exige observaciones replicables, variables controladas y honestidad para corregir hipótesis refutadas.',
    },
    questions: {
      early: { prompt: '¿Qué pasa si mezclas agua limpia con un poquito de pintura azul?', options: ['El agua se vuelve azul', 'Se vuelve una silla', 'Desaparece el vaso'], correctIndex: 0, hint: '¡Cambia de color!' },
      primary: { prompt: '¿Qué es una hipótesis en un experimento?', options: ['Una suposición inteligente que vamos a probar', 'Un chiste', 'Un regaño'], correctIndex: 0, hint: 'Se formula antes de hacer la prueba.' },
      teen: { prompt: '¿Por qué debe cambiarse solo una variable a la vez en un experimento controlado?', options: [
        'Para saber con certeza qué factor causó el resultado observado',
        'Para hacer el experimento más largo',
        'No es necesario',
      ],
      correctIndex: 0,
      hint: 'Si cambias tres cosas juntas, no sabrás cuál produjo el efecto.',
    },
    },
    earthMission: {
      bebes: 'Juega con mamá a ver si una cuchara de plástico flota en agua tibia.',
      inicial: 'Prueba con un adulto qué objetos flotan y cuáles se hunden en un recipiente.',
      primaria_baja: 'Haz una hipótesis antes de mezclar agua y sal con supervisión: ¿desaparecerá la sal?',
      primaria_alta: 'Registra en papel una pequeña observación de hoy (hora, clima, pregunta).',
      adolescentes: 'Diseña un experimento casero seguro con una hipótesis clara y resultado medible.',
    },
    shortcut: { label: 'Abrir Ciencia Real', screen: 'science' },
  },

  /* ==================== GALAXIA 05 • MUNDO, CIVISMO Y VIDA PRÁCTICA ==================== */
  g05_geo_comm: {
    highlightLabel: 'Mi comunidad y puntos cardinales',
    narration: {
      early: 'Vivimos en nuestra casa junto a nuestra familia y vecinos amables.',
      primary: 'Conocer tu barrio, los servicios útiles y los puntos cardinales (norte, sur, este y oeste) te ayuda a ubicarte con seguridad.',
      teen: 'Comprender el funcionamiento cívico local fortalece tu sentido de pertenencia y participación responsable.',
    },
    questions: {
      early: { prompt: '¿Quién te cuida y trabaja en nuestra comunidad cuando te enfermas?', options: ['El doctor o doctora', 'Un semáforo', 'Un árbol'], correctIndex: 0, hint: 'Nos revisan en el hospital o clínica.' },
      primary: { prompt: '¿Por qué punto cardinal sale el sol cada mañana?', options: ['Por el Este', 'Por el Oeste', 'Por el Sur siempre'], correctIndex: 0, hint: 'Y se oculta por el Oeste.' },
      teen: { prompt: '¿Cuál es un ejemplo de servicio comunitario que requiere participación ciudadana?', options: [
        'Mantener parques limpios y respetar normas vecinales',
        'Dejar basura en la calle porque alguien la recogerá',
        'Ignorar las reglas de tránsito',
      ],
      correctIndex: 0,
      hint: 'El bien común depende de la corresponsabilidad.',
    },
    },
    earthMission: {
      bebes: 'Saluda con la mano a un vecino o familiar hoy.',
      inicial: 'Dibuja tu casa y el camino a un parque o tienda.',
      primaria_baja: 'Identifica junto con un adulto por qué lado sale el sol en tu casa.',
      primaria_alta: 'Haz un mapa sencillo de tu cuadra marcando el norte.',
      adolescentes: 'Conversa con tus padres sobre un problema real de tu comunidad y una posible solución.',
    },
  },
  g05_geo_world: {
    highlightLabel: 'Relieves y países',
    narration: {
      early: 'La Tierra es muy grande: tiene montañas altas, ríos azules y playas.',
      primary: 'Los mapas representan océanos, continentes, ríos y montañas. En el mundo existen muchos países y culturas fascinantes.',
      teen: 'La geografía física influye directamente en el clima, los recursos hídricos, la economía y la historia de los pueblos.',
    },
    questions: {
      early: { prompt: '¿Qué es muy alto y rocoso en la naturaleza?', options: ['Una montaña', 'Una almohada', 'Un charquito'], correctIndex: 0, hint: 'Casi parece tocar las nubes.' },
      primary: { prompt: '¿Qué color suele representar el agua de océanos y ríos en un mapa?', options: ['Azul', 'Naranja', 'Negro'], correctIndex: 0, hint: 'Como el color del mar.' },
      teen: { prompt: '¿Por qué muchas civilizaciones antiguas se fundaron cerca de grandes ríos?', options: [
        'Por acceso a agua dulce, agricultura fértil y transporte',
        'Porque no necesitaban comida',
        'Para alejarse del comercio',
      ],
      correctIndex: 0,
      hint: 'El agua sostiene tanto cultivos como comercio.',
    },
    },
    earthMission: {
      bebes: 'Mira una foto de una montaña o playa con mamá.',
      inicial: 'Señala tu país en un mapa o globo terráqueo con ayuda.',
      primaria_baja: 'Aprende el nombre de un país vecino del tuyo.',
      primaria_alta: 'Busca en un mapa un río famoso y una cordillera importante.',
      adolescentes: 'Investiga la capital y un dato geográfico curioso de dos continentes distintos.',
    },
  },
  g05_hist_time: {
    highlightLabel: 'Tiempo histórico y cultura',
    narration: {
      early: '¡Los abuelitos guardan historias muy bonitas de cuando eran niños!',
      primary: 'Las líneas del tiempo nos muestran qué pasó antes y después. Conocer otras culturas nos enseña respeto y gratitud.',
      teen: 'Analizar el pasado con rigor evita repetir errores y ayuda a valorar la diversidad cultural con discernimiento.',
    },
    questions: {
      early: { prompt: '¿Quién tiene historias muy antiguas en tu familia?', options: ['Los abuelos', 'Un zapato', 'Un lápiz'], correctIndex: 0, hint: '¡Ellos vivieron cuando tus papás eran chiquitos!' },
      primary: { prompt: '¿Para qué sirve una línea del tiempo?', options: ['Para ordenar eventos históricos en secuencia', 'Para medir temperatura', 'Para cocinar'], correctIndex: 0, hint: 'Nos ayuda a ver qué ocurrió primero y qué después.' },
      teen: { prompt: '¿Por qué es importante consultar fuentes diversas al estudiar historia?', options: [
        'Para comprender el contexto completo con mayor objetividad',
        'Para confundir los hechos',
        'Porque las fechas cambian siempre',
      ],
      correctIndex: 0,
      hint: 'Contrastando fuentes se detectan sesgos y omisiones.',
    },
    },
    earthMission: {
      bebes: 'Mira una foto de cuando eras bebé junto con mamá o papá.',
      inicial: 'Pídele a un adulto que te cuente un recuerdo de su infancia.',
      primaria_baja: 'Haz una mini línea del tiempo de 3 fotos o dibujos de tu vida.',
      primaria_alta: 'Pregunta a tus abuelos cómo era una tradición familiar cuando eran jóvenes.',
      adolescentes: 'Investiga un hecho clave de la historia de tu ciudad y por qué importa hoy.',
    },
  },
  g05_fin_saving: {
    highlightLabel: 'Educación financiera y generosidad',
    narration: {
      early: 'Guardar moneditas en una alcancía nos ayuda a esperar con paciencia.',
      primary: 'Ahorrar primero, distinguir entre necesidad (comida, ropa) y deseo (juguete extra) y ser generoso construye sabiduría.',
      teen: 'Un presupuesto simple (ingresos, ahorro, gastos fijos y generosidad) protege tu libertad financiera futura.',
    },
    questions: {
      early: { prompt: '¿Dónde guardamos monedas para ahorrar?', options: ['En una alcancía', 'En el charco', 'En el suelo'], correctIndex: 0, hint: '¡Así se mantienen seguras!' },
      primary: { prompt: '¿Cuál es una NECESIDAD real?', options: ['Comida saludable y ropa', 'Diez juguetes iguales', 'Un dulce gigante cada hora'], correctIndex: 0, hint: 'Las necesidades son indispensables para vivir bien.' },
      teen: { prompt: '¿Qué principio fortalece un presupuesto personal saludable?', options: [
        'Apartar ahorro y generosidad antes de gastar en deseos impulsivos',
        'Gastar primero todo y endeudarse',
        'No registrar en qué se gasta',
      ],
      correctIndex: 0,
      hint: 'Planificar evita compras emocionales.',
    },
    },
    earthMission: {
      bebes: 'Guarda una moneda de juguete en una cajita con mamá.',
      inicial: 'Distingue con mamá una fruta (necesidad) y un juguete (deseo).',
      primaria_baja: 'Separa una moneda en tu alcancía esta semana.',
      primaria_alta: 'Escribe una meta de ahorro pequeña y cuántos días te tomará alcanzarla.',
      adolescentes: 'Registra tus gastos o mesada de esta semana y asigna un porcentaje fijo al ahorro.',
    },
  },
  g05_safe_care: {
    highlightLabel: 'Seguridad vial y en casa',
    narration: {
      early: '¡No tocamos la estufa caliente y siempre tomamos la mano de mamá al cruzar la calle!',
      primary: 'Prevención es cuidarnos: mirar ambos lados al cruzar, no tocar enchufes ni fuego, y memorizar cómo pedir ayuda a emergencias.',
      teen: 'La gestión de riesgos viales, domésticos y de primeros pasos ante emergencia salva vidas.',
    },
    questions: {
      early: { prompt: 'Antes de cruzar la calle, ¿qué hacemos?', options: ['Tomar la mano de un adulto y mirar', 'Correr solos', 'Cerrar los ojos'], correctIndex: 0, hint: '¡Cuidamos siempre nuestro cuerpo!' },
      primary: { prompt: '¿Qué color del semáforo indica que los autos deben detenerse?', options: ['Rojo', 'Verde', 'Blanco'], correctIndex: 0, hint: 'Rojo = alto.' },
      teen: { prompt: '¿Qué es lo primero que haces ante una emergencia en casa (ej. quemadura grave o incendio)?', options: [
        'Ponerse a salvo, alejarse del riesgo y llamar a un adulto/emergencias',
        'Intentar resolverlo ocultándolo por miedo',
        'Grabar un video antes de actuar',
      ],
      correctIndex: 0,
      hint: 'Tu seguridad y avisar rápido siempre son prioridad.',
    },
    },
    earthMission: {
      bebes: 'Practica decir "¡Caliente!" lejos de la estufa con mamá.',
      inicial: 'Señala un enchufe o estufa y recuerda que solo los adultos los tocan.',
      primaria_baja: 'Repasa con mamá los colores del semáforo y el paso peatonal.',
      primaria_alta: 'Aprende de memoria el número de teléfono de mamá o papá y el de emergencias.',
      adolescentes: 'Verifica con tu familia dónde están el botiquín y la salida segura en casa.',
    },
  },

  /* ==================== GALAXIA 06 • CORAZÓN, ÉTICA Y HÁBITOS ==================== */
  g06_cad_hygiene: {
    highlightLabel: 'Mi Día de Cadete',
    narration: {
      early: '¡Qué rico estar limpios y fresquitos! Bañarse y cepillarse cuida tu cuerpo.',
      primary: 'Tus hábitos reales reflejan el cuidado de tu avatar en la cabina: higiene, alimentación sana y orden diario.',
      teen: 'La disciplina física diaria (aseo, nutrición, orden y descanso) sostiene tu energía mental y carácter.',
    },
    questions: {
      early: { prompt: '¿Cuántas veces al día cuidamos nuestros dientes?', options: ['Después de comer y al dormir', 'Nunca', 'Una vez al año'], correctIndex: 0, hint: '¡Para tener una sonrisa sana y brillante!' },
      primary: { prompt: '¿Qué ocurre con un buen hábito cuando lo repites todos los días?', options: ['Se vuelve más fácil y fortalece tu salud', 'Se te olvida todo', 'No sirve'], correctIndex: 0, hint: 'La constancia crea hábitos firmes.' },
      teen: { prompt: '¿Por qué los hábitos diarios pequeños importan más que la motivación pasajera?', options: [
        'Porque sostienen resultados constantes incluso en días de cansancio',
        'Porque la motivación nunca falla',
        'Solo cuentan los grandes eventos',
      ],
      correctIndex: 0,
      hint: 'La disciplina sostiene lo que la emoción inicia.',
    },
    },
    earthMission: {
      bebes: 'Sonríe frente al espejo con mamá después de limpiar tus dientes.',
      inicial: 'Lava tus manos y cepilla tus dientes hoy y márcalo en Mi Día de Cadete.',
      primaria_baja: 'Completa tus hábitos de higiene hoy sin que te los recuerden.',
      primaria_alta: 'Ordena tu cama y escritorio al levantarte o terminar tareas.',
      adolescentes: 'Cumple tus 3 hábitos de salud hoy (agua, orden, descanso) y regístralo en tu cabina.',
    },
    shortcut: { label: 'Abrir Mi Día de Cadete', screen: 'hub' },
  },
  g06_cad_prayer: {
    highlightLabel: 'Oración y gratitud',
    narration: {
      early: '¡Gracias, Dios, por mi familia, mi comida y este día bonito!',
      primary: 'Agradecer cada día entrena tu corazón a notar lo bueno y fortalece tu amistad con Dios en la oración.',
      teen: 'La oración diaria y la gratitud documentada protegen contra el cinismo, el estrés y la comparación constante.',
    },
    questions: {
      early: { prompt: '¿Qué decimos cuando recibimos algo bueno?', options: ['¡Gracias!', 'Nada', 'Gritos'], correctIndex: 0, hint: 'La gratitud alegra el corazón.' },
      primary: { prompt: '¿Cuál es un buen momento para orar y agradecer?', options: ['Al despertar, antes de comer y al dormir', 'Solo cuando ya hay problemas graves', 'Nunca'], correctIndex: 0, hint: 'Podemos hablar con Dios en cualquier momento.' },
      teen: { prompt: '¿Qué beneficio tiene practicar gratitud concreta cada noche?', options: [
        'Reenfoca la mente en lo verdadero y fortalece la paz interior',
        'Niega los problemas reales',
        'Te hace conformista',
      ],
      correctIndex: 0,
      hint: 'Agradecer no ignora pruebas; recuerda que no estás solo.',
    },
    },
    earthMission: {
      bebes: 'Junta tus manitas para dar gracias por la comida.',
      inicial: 'Di 2 cosas por las que estás feliz hoy antes de dormir.',
      primaria_baja: 'Agradece a Dios en voz alta por tres bendiciones de hoy.',
      primaria_alta: 'Escribe una nota corta de gratitud en el Rincón de Paz.',
      adolescentes: 'Dedica 5 minutos hoy a orar con honestidad por tus metas y tu familia.',
    },
    shortcut: { label: 'Abrir Rincón de Paz', screen: 'peace' },
  },
  g06_em_self: {
    highlightLabel: 'Dominio propio',
    narration: {
      early: 'Si estoy enojado puedo respirar despacio y pedir un abrazo.',
      primary: 'Todas las emociones son señales. El dominio propio nos ayuda a nombrarlas, frenar impulsos y pedir disculpas con humildad.',
      teen: 'La autorregulación emocional permite sentir enojo o frustración sin reaccionar con agresión ni autosabotaje.',
    },
    questions: {
      early: { prompt: 'Si algo no te sale bien y sientes enojo, ¿qué ayuda?', options: ['Respirar profundo y pedir ayuda', 'Aventar los juguetes', 'Pegar'], correctIndex: 0, hint: '¡Respirar calma el corazón!' },
      primary: { prompt: '¿Qué hacemos primero si perdemos el control y contestamos mal?', options: ['Calmarnos y pedir disculpas sinceras', 'Culpar a los demás', 'Seguir gritando'], correctIndex: 0, hint: 'Reconocer el error muestra madurez y valentía.' },
      teen: { prompt: '¿Cuál es el paso clave entre sentir un impulso fuerte y responder?', options: [
        'Hacer una pausa breve para evaluar consecuencias antes de hablar o actuar',
        'Responder inmediatamente para desahogarse',
        'Ignorar la emoción para siempre',
      ],
      correctIndex: 0,
      hint: 'Esa pausa de segundos es dominio propio en práctica.',
    },
    },
    earthMission: {
      bebes: 'Haz 3 respiraciones lentas jugando a soplar una flor con mamá.',
      inicial: 'Nombra cómo te sientes hoy usando una carita de emoción.',
      primaria_baja: 'La próxima vez que sientas enojo, cuenta hasta 5 antes de responder.',
      primaria_alta: 'Si hoy te equivocas al hablar, pide perdón a la primera sin excusas.',
      adolescentes: 'Identifica tu detonante de frustración más frecuente y elige una respuesta sabia.',
    },
    shortcut: { label: 'Abrir Laboratorio Emocional', screen: 'emotions' },
  },
  g06_fam_peace: {
    highlightLabel: 'Empatía y respeto familiar',
    narration: {
      early: 'Hablamos con voz suave a mamá y papá. ¡Los abrazos dan mucha paz!',
      primary: 'No gritar a los padres, resolver conflictos sin agresión y elegir amigos sanos construye un hogar feliz.',
      teen: 'Honrar a los padres y resolver conflictos con firmeza amable refleja madurez moral y liderazgo sano.',
    },
    questions: {
      early: { prompt: '¿Cómo le pedimos algo a mamá o papá?', options: ['Con voz suave y "por favor"', 'Gritando fuerte', 'Pateando el piso'], correctIndex: 0, hint: 'La voz amable se escucha mucho mejor.' },
      primary: { prompt: 'Si tienes un desacuerdo con un hermano o amigo, ¿cuál es la mejor salida?', options: ['Hablar con calma y buscar una solución justa', 'Empujar o insultar', 'Dejarle de hablar para siempre'], correctIndex: 0, hint: 'Atacamos el problema, nunca a la persona.' },
      teen: { prompt: '¿Qué caracteriza a una amistad verdaderamente sana?', options: [
        'Respeto mutuo, honestidad y apoyo hacia buenas decisiones',
        'Presión para ocultar cosas a los padres',
        'Burla constante para encajar',
      ],
      correctIndex: 0,
      hint: 'Las amistades sanas te impulsan a crecer.',
    },
    },
    earthMission: {
      bebes: 'Da un besito o abrazo suave a mamá o papá.',
      inicial: 'Habla con voz tranquila todo el día cuando pidas ayuda.',
      primaria_baja: 'Hoy no respondas con gritos; si estás molesto, dilo con calma.',
      primaria_alta: 'Haz una acción amable hoy por un hermano o familiar sin que te lo pidan.',
      adolescentes: 'Resuelve un pendiente de comunicación con tus padres con respeto y honestidad.',
    },
    shortcut: { label: 'Abrir Simulador Social', screen: 'social' },
  },
  g06_fam_home: {
    highlightLabel: 'Misiones en casa',
    narration: {
      early: '¡Somos un súper equipo en casa! Todos ayudamos con alegría.',
      primary: 'Ayudar en casa con tareas acordes a tu edad enseña trabajo en equipo y honra a tus papás.',
      teen: 'Asumir corresponsabilidad real en el hogar prepara para la vida independiente y el servicio generoso.',
    },
    questions: {
      early: { prompt: 'Cuando terminas de jugar, ¿qué hace un gran ayudante?', options: ['Guardar los juguetes', 'Tirar más', 'Esconderlos bajo la cama'], correctIndex: 0, hint: 'Cada cosa tiene su casita.' },
      primary: { prompt: '¿Por qué es bueno tener tareas asignadas en casa?', options: ['Porque todos cuidamos nuestro hogar como equipo', 'Porque es un castigo', 'Para no ayudar nunca'], correctIndex: 0, hint: 'El trabajo compartido une a la familia.' },
      teen: { prompt: '¿Qué diferencia a cumplir una tarea con buena actitud frente a hacerla de mala gana?', options: [
        'La actitud responsable fortalece la confianza familiar y tu carácter',
        'Solo importa que otro la termine',
        'La actitud no afecta el ambiente del hogar',
      ],
      correctIndex: 0,
      hint: 'El cómo haces las cosas también educa tu carácter.',
    },
    },
    earthMission: {
      bebes: 'Guarda un bloque en su caja con mamá.',
      inicial: 'Recoge tus juguetes antes de cenar.',
      primaria_baja: 'Ayuda a poner o recoger la mesa hoy con buena sonrisa.',
      primaria_alta: 'Completa una tarea de casa extra hoy para aliviar a tus papás.',
      adolescentes: 'Toma iniciativa en un quehacer del hogar hoy sin que nadie te lo pida.',
    },
  },
  g06_resp_daily: {
    highlightLabel: 'Compromiso diario',
    narration: {
      early: '¡Yo puedo cuidar mis cositas con cariño!',
      primary: 'La responsabilidad significa cumplir tu palabra, cuidar tus pertenencias y aceptar consecuencias cuando fallas.',
      teen: 'Asumir autoría plena sobre tus decisiones y errores genera credibilidad y verdadera autonomía.',
    },
    questions: {
      early: { prompt: 'Si terminas de pintar con crayones, ¿qué hacemos?', options: ['Guardarlos en su bote', 'Dejarlos en el suelo', 'Romperlos'], correctIndex: 0, hint: 'Así estarán listos mañana.' },
      primary: { prompt: '¿Qué demuestra un niño responsable si rompe algo por accidente?', options: ['Decir la verdad y ayudar a solucionarlo', 'Culpar a su hermano', 'Esconderlo'], correctIndex: 0, hint: 'La verdad siempre da paz y confianza.' },
      teen: { prompt: '¿Cuál actitud abre más oportunidades y libertad con tus padres?', options: [
        'Cumplir acuerdos consistentemente y decir la verdad aunque cueste',
        'Buscar excusas cuando no cumples',
        'Quejarse por toda regla',
      ],
      correctIndex: 0,
      hint: 'La confianza se gana con hechos constantes.',
    },
    },
    earthMission: {
      bebes: 'Entrega tus zapatos a mamá para acomodarlos.',
      inicial: 'Cuelga tu toalla o mochila en su lugar hoy.',
      primaria_baja: 'Prepara tus cosas para mañana antes de irte a dormir.',
      primaria_alta: 'Cumple una promesa pequeña que hiciste hoy antes de la noche.',
      adolescentes: 'Asume un error reciente sin excusas y corrige lo que esté en tus manos.',
    },
    shortcut: { label: 'Abrir Historias de Ética', screen: 'ethics' },
  },

  /* ==================== GALAXIA 07 • ARTE, MÚSICA Y TECNOLOGÍA ==================== */
  g07_mus_pulse: {
    highlightLabel: 'Pulso y ritmo',
    narration: {
      early: '¡El ritmo es como los latidos de una canción! Aplaudimos ¡pam, pam, pam!',
      primary: 'El pulso es el latido constante de la música; sobre él creamos ritmos rápidos, lentos y silencios expresivos.',
      teen: 'El dominio rítmico integra oído, cuerpo y coordinación matemática de compases y subdivisiones.',
    },
    questions: {
      early: { prompt: '¿Cómo se llama el latido constante de la música?', options: ['Pulso', 'Zapato', 'Silla'], correctIndex: 0, hint: 'Como el latido de tu corazón.' },
      primary: { prompt: '¿Qué es un silencio en la música?', options: ['Un tiempo donde no suena nota pero el pulso sigue', 'Que se acabó el mundo', 'Un error'], correctIndex: 0, hint: 'Las pausas hacen que la melodía respire.' },
      teen: { prompt: 'En un compás de 4/4, ¿cuántos tiempos de negra caben por compás?', options: ['4 tiempos', '2 tiempos', '8 tiempos'], correctIndex: 0, hint: 'El número superior indica los pulsos por compás.' },
    },
    earthMission: {
      bebes: 'Aplaude despacio junto con una canción tranquila.',
      inicial: 'Marca el pulso marchando suave por la sala.',
      primaria_baja: 'Crea un ritmo de 4 palmadas y pídele a alguien que lo repita.',
      primaria_alta: 'Acompaña tu canción favorita marcando el pulso fuerte y suave.',
      adolescentes: 'Identifica el compás (2/4, 3/4 o 4/4) de una canción que escuches hoy.',
    },
    shortcut: { label: 'Entrenar Ritmo Musical', galaxy: 'music', level: 2, planetId: 'mus_rhythm' },
  },
  g07_mus_bells: {
    highlightLabel: '7 Campanitas (DO–SI)',
    narration: {
      early: '¡Do, Re, Mi, Fa, Sol, La, Si! Cada campanita brilla con un color y sonido feliz.',
      primary: 'Las 7 notas musicales forman la escala mayor. Escucharlas y tocarlas en orden entrena tu oído y memoria sonora.',
      teen: 'Conocer los intervalos de la escala diatónica te permite improvisar, armonizar y sacar melodías de oído.',
    },
    questions: {
      early: { prompt: '¿Cuál es la primera nota de las 7 campanitas?', options: ['DO', 'ZAPATO', 'ROJO'], correctIndex: 0, hint: '¡Empieza con DO, RE, MI!' },
      primary: { prompt: '¿Qué nota sigue después de FA?', options: ['SOL', 'DO', 'SI'], correctIndex: 0, hint: 'Canta: DO, RE, MI, FA...' },
      teen: { prompt: '¿Cuántas notas distintas conforman la escala diatónica mayor?', options: ['7 notas (DO a SI)', '3 notas', '12 notas repetidas'], correctIndex: 0, hint: 'La octava repite DO más agudo.' },
    },
    earthMission: {
      bebes: 'Toca la campanita DO y sonríe al escucharla.',
      inicial: 'Canta DO–RE–MI–FA–SOL–LA–SI subiendo tus manos.',
      primaria_baja: 'Toca "Estrellita" en nuestras 7 campanitas.',
      primaria_alta: 'Intenta sacar de oído una frase corta de una canción en el piano de campanitas.',
      adolescentes: 'Práctica tocar acordes básicos combinando 1ª, 3ª y 5ª nota (ej. DO–MI–SOL).',
    },
    shortcut: { label: 'Abrir 7 Campanitas', screen: 'music_tiles' },
  },
  g07_mus_museum: {
    highlightLabel: 'Museo de instrumentos',
    narration: {
      early: 'El tambor hace pom-pom, la flauta sopla dulce y la guitarra suena con sus cuerdas.',
      primary: 'Los instrumentos se agrupan en familias: cuerdas (guitarra, violín), viento (flauta, trompeta) y percusión (tambor, xilófono).',
      teen: 'La física del timbre diferencia cada familia instrumental según cómo vibra y resuena el sonido.',
    },
    questions: {
      early: { prompt: '¿Cuál instrumento se toca golpeando suave?', options: ['Tambor', 'Flauta', 'Libro'], correctIndex: 0, hint: 'Es de la familia de percusión.' },
      primary: { prompt: '¿A qué familia pertenece la guitarra?', options: ['Cuerdas', 'Viento', 'Percusión'], correctIndex: 0, hint: 'Sus cuerdas vibran al rasguearlas.' },
      teen: { prompt: '¿Por qué un violín y una trompeta suenan distintos tocando la misma nota?', options: [
        'Por su timbre y combinación única de armónicos',
        'Porque tocan en idiomas diferentes',
        'Porque no existe la misma frecuencia',
      ],
      correctIndex: 0,
      hint: 'El material y la caja de resonancia moldean el timbre.',
    },
    },
    earthMission: {
      bebes: 'Escucha cómo suena tocar suave sobre una mesa de madera.',
      inicial: 'Imita cómo se toca un piano, una guitarra y un tambor.',
      primaria_baja: 'Escucha una canción y trata de identificar si hay guitarra o batería.',
      primaria_alta: 'Nombra un instrumento favorito de cada familia (cuerda, viento, percusión).',
      adolescentes: 'Escucha una pieza instrumental identificando qué instrumento lleva la melodía.',
    },
  },
  g07_mus_staff: {
    highlightLabel: 'Puente al pentagrama',
    narration: {
      early: '¡Las notas suben y bajan como pajaritos en las líneas de la música!',
      primary: 'El pentagrama tiene 5 líneas y 4 espacios. Cuanto más arriba se dibuja la nota, más agudo suena.',
      teen: 'Leer el pentagrama en clave de sol y fa traduce símbolos visuales en música reproducible en cualquier parte del mundo.',
    },
    questions: {
      early: { prompt: '¿Cómo suenan los pajaritos en el cielo?', options: ['Agudo (finito)', 'Muy ronco', 'Sin sonido'], correctIndex: 0, hint: 'Los sonidos agudos van arriba.' },
      primary: { prompt: '¿Cuántas líneas tiene un pentagrama?', options: ['5 líneas', '2 líneas', '12 líneas'], correctIndex: 0, hint: '¡Penta significa cinco!' },
      teen: { prompt: 'En clave de sol, ¿dónde se ubica la nota SOL base?', options: ['En la segunda línea de abajo hacia arriba', 'En la quinta línea', 'Fuera del pentagrama'], correctIndex: 0, hint: 'La espiral de la clave de sol nace justo ahí.' },
    },
    earthMission: {
      bebes: 'Sube y baja tus manos al escuchar sonidos altos y bajos.',
      inicial: 'Dibuja 5 líneas rectas en una hoja con crayón.',
      primaria_baja: 'Cuenta las 5 líneas usando los 5 dedos de tu mano como un pentagrama.',
      primaria_alta: 'Señala en tu mano 3 notas subiendo de grave a agudo.',
      adolescentes: 'Dibuja un pentagrama con clave de sol y coloca las notas de DO a SOL.',
    },
    shortcut: { label: 'Entrenar Notas y Oído', galaxy: 'music', level: 1, planetId: 'mus_notes' },
  },
  g07_art_free: {
    highlightLabel: 'Taller de arte y color',
    narration: {
      early: '¡Rojo, azul y amarillo son amigos mágicos que crean muchos colores!',
      primary: 'Los colores primarios (rojo, amarillo y azul) se mezclan para crear secundarios (verde, naranja y violeta). ¡Dibuja con libertad!',
      teen: 'La teoría del color, contraste y composición visual potencian cómo expresas ideas y proyectos.',
    },
    questions: {
      early: { prompt: 'Si mezclas azul y amarillo, ¿qué color aparece?', options: ['Verde', 'Negro', 'Gris'], correctIndex: 0, hint: '¡Como el pasto y los árboles!' },
      primary: { prompt: '¿Cuáles son los tres colores primarios tradicionales?', options: ['Rojo, amarillo y azul', 'Verde, gris y café', 'Solo blanco y negro'], correctIndex: 0, hint: 'A partir de ellos nacen los secundarios.' },
      teen: { prompt: '¿Qué generan dos colores complementarios juntos en un diseño?', options: [
        'Un alto contraste visual que atrae la mirada',
        'Que todo sea invisible',
        'Una mezcla sin diferencia',
      ],
      correctIndex: 0,
      hint: 'Se ubican en lados opuestos del círculo cromático.',
    },
    },
    earthMission: {
      bebes: 'Pinta o garabatea libremente en una hoja con crayón grueso.',
      inicial: 'Haz un dibujo de tu familia usando al menos 3 colores.',
      primaria_baja: 'Dibuja tu planeta imaginario combinando colores cálidos y fríos.',
      primaria_alta: 'Experimenta mezclar dos colores con pinturas o lápices y nombra el tono.',
      adolescentes: 'Diseña un boceto visual o póster que comunique un valor importante.',
    },
    shortcut: { label: 'Abrir Diario de Dibujo', screen: 'drawing' },
  },
  g07_mov_active: {
    highlightLabel: '1 hora activa fuera de pantalla',
    narration: {
      early: '¡Vamos a estirar los brazos, saltar como ranitas y jugar con nuestro cuerpo!',
      primary: 'El movimiento físico diario fortalece huesos, equilibrio y alegría. La meta saludable es al menos 1 hora activa fuera de pantallas.',
      teen: 'El ejercicio físico regular mejora la salud cardiovascular, reduce el estrés y potencia la concentración académica.',
    },
    questions: {
      early: { prompt: '¿Qué debemos hacer todos los días para estar fuertes?', options: ['Mover el cuerpo y jugar', 'Quedarnos pegados a la pantalla', 'No caminar'], correctIndex: 0, hint: '¡Saltar y correr nos da energía!' },
      primary: { prompt: '¿Cuánto movimiento físico diario se recomienda para crecer sano?', options: ['Al menos 1 hora al día', '1 minuto al mes', 'Nunca'], correctIndex: 0, hint: 'Puede ser deporte, bici, baile o juegos activos.' },
      teen: { prompt: '¿Qué efecto neurobiológico positivo produce el ejercicio aeróbico moderado?', options: [
        'Libera endorfinas y mejora enfoque, sueño y estado de ánimo',
        'Daña la memoria a corto plazo',
        'Impide el descanso nocturno',
      ],
      correctIndex: 0,
      hint: 'Mover el cuerpo también oxigena el cerebro.',
    },
    },
    earthMission: {
      bebes: 'Gatea o camina jugando con mamá por 5 minutos.',
      inicial: 'Salta 10 veces, estira tus brazos al cielo y baila una canción.',
      primaria_baja: 'Juega 30 minutos afuera o haz un circuito de obstáculos suave hoy.',
      primaria_alta: 'Cumple 1 hora de actividad física real hoy (bici, balón, caminata o baile).',
      adolescentes: 'Completa una rutina de 45–60 minutos de ejercicio o deporte hoy sin celular.',
    },
  },
  g07_dig_safe: {
    highlightLabel: 'Cultura digital segura',
    narration: {
      early: 'Las tabletas se usan poquito tiempo y siempre cerca de mamá o papá.',
      primary: 'En internet nunca compartimos dirección, escuela ni contraseñas. Y no todo lo que aparece en pantallas es verdad.',
      teen: 'La ciudadanía digital responsable exige verificar fuentes, proteger tu privacidad, cuidar tu huella digital y poner límites al scroll.',
    },
    questions: {
      early: { prompt: 'Si aparece un video raro en la pantalla, ¿qué haces?', options: ['Llamar a mamá o papá', 'Tocar muchos botones solo', 'Esconder la tableta'], correctIndex: 0, hint: 'Los papás nos ayudan a navegar seguros.' },
      primary: { prompt: '¿Qué información NUNCA debes dar a desconocidos en internet?', options: ['Dirección, escuela, fotos privadas o contraseñas', 'Tu color favorito', 'Un dibujo de un sol'], correctIndex: 0, hint: 'Protege siempre tus datos personales.' },
      teen: { prompt: 'Antes de compartir una noticia viral o consejo en redes, ¿qué paso crítico es indispensable?', options: [
        'Verificar la fuente original y contrastar con datos confiables',
        'Compartirla rápido porque tiene muchos likes',
        'Creer cualquier titular llamativo',
      ],
      correctIndex: 0,
      hint: 'Popularidad no equivale a veracidad.',
    },
    },
    earthMission: {
      bebes: 'Deja la pantalla con calma cuando mamá diga "se acabó".',
      inicial: 'Agradece a mamá y entrega el dispositivo al terminar tu tiempo de hoy.',
      primaria_baja: 'Practica escribir tu nombre despacio en un teclado o cuaderno.',
      primaria_alta: 'Repasa con tus papás las 3 reglas de seguridad digital de tu casa.',
      adolescentes: 'Revisa tus ajustes de privacidad y elimina distracciones de notificaciones esta semana.',
    },
  },
};
