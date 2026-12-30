import { BibleSceneId } from '../components/BibleScenes';

export interface BibleSceneStep {
  stage: '1. El llamado o situación' | '2. La prueba de fe y decisión' | '3. Desenlace y enseñanza de Dios';
  title: string;
  text: string;
}

export interface BibleDiscernmentQuestion {
  question: string;
  options: string[];
  answer: string;
  explanation: string;
}

export interface BibleStoryDef {
  id: string;
  title: string;
  scene: BibleSceneId;
  color: string;
  shortVerse: string;
  verseRef: string;
  /** 3 clear, Scripture-faithful scenes */
  scenes: [BibleSceneStep, BibleSceneStep, BibleSceneStep];
  /** 3 non-obvious comprehension & discernment questions */
  discernmentQuestions: [
    BibleDiscernmentQuestion,
    BibleDiscernmentQuestion,
    BibleDiscernmentQuestion,
  ];
  /** Concrete daily family application challenge */
  dailyChallenge: string;
  familyQuestion: string;
  // Kept for lightweight keyword preview / compatibility
  level1Keywords: Array<{ word: string; meaning: string }>;
}

export const BIBLE_STORIES: BibleStoryDef[] = [
  {
    id: 'creation',
    title: 'La Creación y el propósito humano',
    scene: 'creation',
    color: '#38bdf8',
    shortVerse: 'Y vio Dios todo lo que había hecho, y he aquí que era bueno en gran manera.',
    verseRef: 'Génesis 1:31',
    scenes: [
      {
        stage: '1. El llamado o situación',
        title: 'El universo en silencio',
        text: 'Antes de que existiera el tiempo, la tierra no tenía forma ni luz. Todo estaba en silencio y oscuridad. Solo Dios estaba allí, con un plan perfecto de orden, belleza y propósito para crear un hogar lleno de vida.',
      },
      {
        stage: '2. La prueba de fe y decisión',
        title: 'La palabra que ordena',
        text: 'Dios habló con autoridad: primero separó la luz de la oscuridad, luego el cielo y los mares, las plantas con semillas, el sol y la luna, los peces, las aves y los animales. Cada cosa fue diseñada con orden, no por casualidad.',
      },
      {
        stage: '3. Desenlace y enseñanza de Dios',
        title: 'Creados a su imagen',
        text: 'Al final, Dios formó al ser humano a su imagen, no como un accidente, sino con un propósito digno: amar a Dios, cuidar su creación con responsabilidad y trabajar con sabiduría. Al mirar todo, Dios dijo que era bueno en gran manera.',
      },
    ],
    discernmentQuestions: [
      {
        question: '¿Por qué la Biblia muestra que Dios creó todo paso a paso y con orden?',
        options: [
          'Porque Dios es un Dios de propósito, sabiduría y diseño',
          'Porque necesitaba descansar antes de pensar qué hacer',
          'Porque las estrellas aparecieron por pura suerte',
        ],
        answer: 'Porque Dios es un Dios de propósito, sabiduría y diseño',
        explanation: 'Cada día de la creación revela intención y orden, nunca casualidad.',
      },
      {
        question: '¿Qué significa que Dios hizo a las personas «a su imagen»?',
        options: [
          'Que podemos amar, pensar, discernir el bien y cuidar con responsabilidad',
          'Que somos igual de poderosos que Dios y no lo necesitamos',
          'Que somos dueños egoístas de toda la tierra',
        ],
        answer: 'Que podemos amar, pensar, discernir el bien y cuidar con responsabilidad',
        explanation: 'Ser imagen de Dios nos da valor único y también responsabilidad moral.',
      },
      {
        question: 'Si todo lo que Dios hizo tiene propósito, ¿cómo tratamos a los demás y a la naturaleza?',
        options: [
          'Con respeto, gratitud y cuidado responsable',
          'Con descuido cuando nadie nos observa',
          'Solo cuidando lo que nos conviene a nosotros',
        ],
        answer: 'Con respeto, gratitud y cuidado responsable',
        explanation: 'Honrar al Creador se demuestra cuidando lo que Él creó.',
      },
    ],
    dailyChallenge:
      'Hoy en familia, agradezcan por 3 cosas de la creación y hagan una acción concreta para cuidar su casa (recoger, regar una planta o ahorrar agua).',
    familyQuestion: '¿Qué responsabilidad especial nos confió Dios al crearnos a su imagen?',
    level1Keywords: [
      { word: 'Propósito', meaning: 'Plan bueno de Dios' },
      { word: 'Orden', meaning: 'Todo hecho con sabiduría' },
      { word: 'Cuidar', meaning: 'Proteger la creación' },
    ],
  },
  {
    id: 'eden',
    title: 'Adán y Eva en el Edén',
    scene: 'eden',
    color: '#34d399',
    shortVerse: 'Tomó, pues, Jehová Dios al hombre, y lo puso en el huerto de Edén, para que lo labrara y lo guardase.',
    verseRef: 'Génesis 2:15',
    scenes: [
      {
        stage: '1. El llamado o situación',
        title: 'Un hogar de paz y libertad',
        text: 'Dios preparó el huerto del Edén lleno de ríos, árboles frutales y animales en armonía. Allí colocó a Adán y Eva para que disfrutaran su amistad y cuidaran el jardín con amor.',
      },
      {
        stage: '2. La prueba de fe y decisión',
        title: 'Confiar en la instrucción',
        text: 'Dios les dio un límite claro para proteger su corazón: podían comer de todo árbol, excepto del árbol del conocimiento del bien y del mal. Obedecer significaba confiar en que Dios sabe lo que es mejor.',
      },
      {
        stage: '3. Desenlace y enseñanza de Dios',
        title: 'Decisiones y misericordia',
        text: 'Aunque desobedecieron y tuvieron consecuencias reales, Dios no dejó de amarlos: les hizo vestiduras y prometió un Salvador. Sus límites siempre buscan nuestro bien, y siempre hay camino para pedir perdón.',
      },
    ],
    discernmentQuestions: [
      {
        question: '¿Por qué Dios puso un límite sobre un solo árbol en el jardín?',
        options: [
          'Para darles libertad real de elegir confiar y obedecer',
          'Porque no quería que fueran felices',
          'Porque se olvidó de sembrar más árboles',
        ],
        answer: 'Para darles libertad real de elegir confiar y obedecer',
        explanation: 'El amor verdadero no es obligado; nace cuando elegimos confiar en Dios.',
      },
      {
        question: '¿Qué enseña que Dios cubriera a Adán y Eva después de su error?',
        options: [
          'Que las faltas traen consecuencias, pero la misericordia de Dios no se rinde',
          'Que obedecer no importa en absoluto',
          'Que es mejor esconderse cuando fallamos',
        ],
        answer: 'Que las faltas traen consecuencias, pero la misericordia de Dios no se rinde',
        explanation: 'Dios es justo y también misericordioso cuando nos arrepentimos.',
      },
      {
        question: 'Cuando nuestros padres ponen una regla que no nos gusta, ¿qué debemos recordar?',
        options: [
          'Que los límites sanos buscan protegernos y formar nuestro carácter',
          'Que las reglas existen solo para molestar',
          'Que podemos ignorarlas si no nos ven',
        ],
        answer: 'Que los límites sanos buscan protegernos y formar nuestro carácter',
        explanation: 'Obedecer en casa entrena nuestro corazón para obedecer a Dios.',
      },
    ],
    dailyChallenge:
      'Hoy practica obedecer a la primera vez que papá o mamá te den una indicación importante, sin refunfuñar ni esconder tus errores.',
    familyQuestion: '¿Qué diferencia hay entre obedecer por miedo y obedecer por confianza y amor?',
    level1Keywords: [
      { word: 'Huerto', meaning: 'Jardín de paz' },
      { word: 'Límite', meaning: 'Regla para cuidarnos' },
      { word: 'Perdón', meaning: 'Volver a empezar con bien' },
    ],
  },
  {
    id: 'noah',
    title: 'El arca de Noé y la obediencia',
    scene: 'noah',
    color: '#a855f7',
    shortVerse: 'Y lo hizo así Noé; hizo conforme a todo lo que Dios le mandó.',
    verseRef: 'Génesis 6:22',
    scenes: [
      {
        stage: '1. El llamado o situación',
        title: 'Un hombre fiel en medio del ruido',
        text: 'En el tiempo de Noé, casi todos se habían vuelto injustos y violentos. Pero Noé caminaba con Dios. Dios le avisó que vendría un gran diluvio y le mandó construir un arca enorme de madera.',
      },
      {
        stage: '2. La prueba de fe y decisión',
        title: 'Obedecer aunque tarden en llegar las lluvias',
        text: 'Construir el arca tomó muchísimos años en tierra seca, mientras otros se burlaban. Noé no se dejó vencer por la vergüenza ni la impaciencia: siguió cada medida exacta que Dios le indicó y reunió a su familia y a los animales.',
      },
      {
        stage: '3. Desenlace y enseñanza de Dios',
        title: 'El pacto del arcoíris',
        text: 'La lluvia llegó, pero Dios cerró la puerta y guardó a todos a salvo dentro del arca. Cuando las aguas bajaron, una paloma volvió con una hoja de olivo y Dios puso el arcoíris como señal eterna de fidelidad y promesa.',
      },
    ],
    discernmentQuestions: [
      {
        question: '¿Qué fue lo más difícil de la obediencia de Noé?',
        options: [
          'Perseverar muchos años aunque otros no le creyeran ni se viera lluvia aún',
          'Encontrar pintura brillante para decorar el barco',
          'Construir el arca en una sola tarde',
        ],
        answer: 'Perseverar muchos años aunque otros no le creyeran ni se viera lluvia aún',
        explanation: 'La fe real sigue obedeciendo aunque tome tiempo y requiera esfuerzo.',
      },
      {
        question: '¿Por qué Noé siguió las medidas exactas que Dios le dio?',
        options: [
          'Porque confiar en Dios significa obedecer completo, no solo a medias',
          'Porque quería presumir el barco más grande',
          'Porque no sabía usar un martillo',
        ],
        answer: 'Porque confiar en Dios significa obedecer completo, no solo a medias',
        explanation: 'Génesis 6:22 destaca que Noé hizo «conforme a todo lo que Dios le mandó».',
      },
      {
        question: '¿Qué representa el arcoíris en la Biblia según Génesis 9?',
        options: [
          'La señal de la promesa fiel de Dios',
          'Un simple aviso de que habrá viento',
          'Un adorno para una carrera de barcos',
        ],
        answer: 'La señal de la promesa fiel de Dios',
        explanation: 'El arcoíris recuerda que Dios siempre cumple su palabra.',
      },
    ],
    dailyChallenge:
      'Termina hoy una tarea larga o difícil (como ordenar tu cuarto o hacer un deber completo) sin rendirte a la mitad.',
    familyQuestion: '¿En qué situación nos cuesta más obedecer cuando otros no lo hacen?',
    level1Keywords: [
      { word: 'Obedecer', meaning: 'Hacer todo lo que Dios pide' },
      { word: 'Constancia', meaning: 'No rendirse en años' },
      { word: 'Promesa', meaning: 'Dios siempre cumple' },
    ],
  },
  {
    id: 'joseph',
    title: 'José y el perdón a sus hermanos',
    scene: 'joseph',
    color: '#2dd4bf',
    shortVerse: 'Vosotros pensasteis mal contra mí, mas Dios lo encaminó a bien.',
    verseRef: 'Génesis 50:20',
    scenes: [
      {
        stage: '1. El llamado o situación',
        title: 'Un joven soñador herido',
        text: 'José era muy amado por su padre Jacob, pero sus hermanos sintieron celos profundos. Un día lo arrojaron a un pozo y lo vendieron como esclavo hacia Egipto, una tierra lejana y desconocida.',
      },
      {
        stage: '2. La prueba de fe y decisión',
        title: 'Integridad y dominio propio',
        text: 'En Egipto, José fue acusado injustamente y terminó en la cárcel por muchos años. A pesar de la injusticia, no se amargó ni dejó de honrar a Dios. Con la sabiduría que Dios le dio, interpretó los sueños del faraón y salvó al país del hambre.',
      },
      {
        stage: '3. Desenlace y enseñanza de Dios',
        title: 'El poder del perdón real',
        text: 'Años después llegaron sus hermanos buscando comida. José tenía todo el poder para vengarse, pero eligió perdonarlos, llorar de alegría y cuidarlos. Reconoció que Dios puede transformar incluso las heridas en un bien mayor.',
      },
    ],
    discernmentQuestions: [
      {
        question: '¿Qué habría pasado si José hubiera usado su poder en Egipto para vengarse?',
        options: [
          'El rencor habría destruido a su familia y habría negado la obra de Dios',
          'Sus hermanos se habrían vuelto instantáneamente felices',
          'Habría demostrado tener un corazón sabio',
        ],
        answer: 'El rencor habría destruido a su familia y habría negado la obra de Dios',
        explanation: 'La venganza alarga el dolor; el perdón restaura y honra a Dios.',
      },
      {
        question: '¿Por qué José no se rindió durante los años injustos en la cárcel?',
        options: [
          'Porque su carácter e integridad dependían de Dios, no de sus circunstancias',
          'Porque sabía que era imposible sufrir en Egipto',
          'Porque se olvidó por completo de su familia',
        ],
        answer: 'Porque su carácter e integridad dependían de Dios, no de sus circunstancias',
        explanation: 'Ser fiel cuando nadie mira prepara el corazón para grandes responsabilidades.',
      },
      {
        question: 'Según Génesis 50:20, ¿cómo vio José las injusticias del pasado?',
        options: [
          'Dios usó incluso lo malo para cumplir un propósito bueno y salvar vidas',
          'Sus hermanos nunca hicieron nada equivocado',
          'Las pruebas no enseñan nada importante',
        ],
        answer: 'Dios usó incluso lo malo para cumplir un propósito bueno y salvar vidas',
        explanation: 'Perdonar no niega el daño, sino que confía el futuro a la justicia de Dios.',
      },
    ],
    dailyChallenge:
      'Si hoy alguien en casa o en la escuela te molesta, elige no vengarte: respira hondo, expresa con respeto cómo te sentiste y ofrece perdón.',
    familyQuestion: '¿Por qué perdonar requiere más valentía que responder con enojo?',
    level1Keywords: [
      { word: 'Integridad', meaning: 'Hacer el bien aunque sea injusto' },
      { word: 'Perdón', meaning: 'Soltar la venganza' },
      { word: 'Propósito', meaning: 'Dios transforma el mal en bien' },
    ],
  },
  {
    id: 'red_sea',
    title: 'Moisés y el Mar Rojo',
    scene: 'red_sea',
    color: '#0ea5e9',
    shortVerse: 'No temáis; estad firmes, y ved la salvación que Jehová hará hoy con vosotros.',
    verseRef: 'Éxodo 14:13',
    scenes: [
      {
        stage: '1. El llamado o situación',
        title: 'Atrapados entre el mar y el ejército',
        text: 'Después de salir de la esclavitud en Egipto, el pueblo de Israel llegó a la orilla del Mar Rojo. Detrás de ellos venían los carros de guerra del faraón. No había puente ni salida humana.',
      },
      {
        stage: '2. La prueba de fe y decisión',
        title: 'Firmeza frente al miedo',
        text: 'El pueblo entró en pánico y empezó a quejarse. Pero Moisés mantuvo la calma y habló con fe: les pidió no tener miedo, estar firmes y confiar en Dios. Luego extendió su vara sobre el mar obedeciendo al Señor.',
      },
      {
        stage: '3. Desenlace y enseñanza de Dios',
        title: 'Un camino en medio del agua',
        text: 'Dios envió un fuerte viento que dividió las aguas en dos muros gigantes y secó el fondo del mar. Todo el pueblo cruzó seguro. Cuando parece imposible, Dios sigue teniendo el control y abre camino a quienes confían en Él.',
      },
    ],
    discernmentQuestions: [
      {
        question: '¿Qué diferencia hubo entre la reacción del pueblo y la reacción de Moisés?',
        options: [
          'El pueblo miró solo el peligro; Moisés miró el poder y la promesa de Dios',
          'Moisés era más rápido corriendo que todos los demás',
          'El pueblo no vio los carros detrás de ellos',
        ],
        answer: 'El pueblo miró solo el peligro; Moisés miró el poder y la promesa de Dios',
        explanation: 'Nuestra paz crece cuando enfocamos la mente en Dios más que en el problema.',
      },
      {
        question: '¿Para qué Dios dejó que el camino se abriera justo cuando ya no había salida humana?',
        options: [
          'Para mostrar que la salvación vino únicamente del poder de Dios',
          'Porque Dios se equivocó de mapa en el desierto',
          'Para que se rindieran y regresaran a Egipto',
        ],
        answer: 'Para mostrar que la salvación vino únicamente del poder de Dios',
        explanation: 'Las pruebas nos enseñan a depender de Dios en lugar de solo nuestras fuerzas.',
      },
      {
        question: 'Cuando sientes que un problema es demasiado grande, ¿cuál es el primer paso sabio?',
        options: [
          'Detenerte, orar con firmeza y dar el paso correcto en obediencia',
          'Quejarte en voz alta y rendirte de inmediato',
          'Echarle la culpa a todos los que están cerca',
        ],
        answer: 'Detenerte, orar con firmeza y dar el paso correcto en obediencia',
        explanation: 'La fe no ignora el problema; actúa con calma confiando en Dios.',
      },
    ],
    dailyChallenge:
      'Escriban o dibujen en familia una situación difícil que hoy les preocupe y oren juntos diciendo Éxodo 14:13.',
    familyQuestion: '¿Qué nos impide mantener la calma cuando algo parece no tener salida?',
    level1Keywords: [
      { word: 'Firmeza', meaning: 'Confiar sin entrar en pánico' },
      { word: 'Camino', meaning: 'Dios abre paso en el mar' },
      { word: 'Salvación', meaning: 'Ayuda que viene de Dios' },
    ],
  },
  {
    id: 'david',
    title: 'David frente a Goliat',
    scene: 'david',
    color: '#facc15',
    shortVerse: 'Tú vienes a mí con espada y lanza y jabalina; mas yo vengo a ti en el nombre de Jehová.',
    verseRef: '1 Samuel 17:45',
    scenes: [
      {
        stage: '1. El llamado o situación',
        title: 'El gigante que paralizaba a un ejército',
        text: 'Durante cuarenta días, el gigante Goliat gritaba burlándose del ejército de Israel y de Dios. Los soldados más grandes y equipados tenían tanto miedo que nadie se atrevía a responder.',
      },
      {
        stage: '2. La prueba de fe y decisión',
        title: 'Valor nacido de la experiencia con Dios',
        text: 'David era un joven pastor, pero recordaba cómo Dios ya lo había ayudado a proteger sus ovejas del león y del oso. Rechazó la armadura pesada que no le quedaba, tomó cinco piedras lisas y avanzó confiando en el nombre de Dios.',
      },
      {
        stage: '3. Desenlace y enseñanza de Dios',
        title: 'La victoria del corazón fiel',
        text: 'Con una sola piedra lanzada con destreza y fe, Goliat cayó. David venció no por ser más grande ni por tener mejores armas, sino porque defendió el honor de Dios con valentía y fidelidad desde sus tareas pequeñas.',
      },
    ],
    discernmentQuestions: [
      {
        question: '¿De dónde sacó David su valentía antes de enfrentar a Goliat?',
        options: [
          'De recordar cómo Dios ya lo había librado siendo fiel con sus ovejas',
          'De tener una espada más grande que la del gigante',
          'De que el rey Saúl le dio un discurso muy largo',
        ],
        answer: 'De recordar cómo Dios ya lo había librado siendo fiel con sus ovejas',
        explanation: 'Las pruebas pequeñas entrenan nuestra fe para retos mayores.',
      },
      {
        question: '¿Por qué David no usó la armadura del rey Saúl?',
        options: [
          'Porque no le servía y su confianza real estaba puesta en Dios',
          'Porque la armadura era de color feo',
          'Porque quiso imitar a Goliat',
        ],
        answer: 'Porque no le servía y su confianza real estaba puesta en Dios',
        explanation: 'Dios nos llama a servir con los dones que Él nos dio, no copiando a otros.',
      },
      {
        question: '¿Cuál era el propósito principal de David al luchar?',
        options: [
          'Que toda la tierra supiera que Dios salva y merece respeto',
          'Volverse famoso en todas las ciudades',
          'Demostrar que era más fuerte que sus hermanos',
        ],
        answer: 'Que toda la tierra supiera que Dios salva y merece respeto',
        explanation: 'La verdadera valentía busca honrar a Dios y proteger a otros.',
      },
    ],
    dailyChallenge:
      'Enfrenta hoy un «pequeño Goliat» (una tarea que te da flojera o algo que te da miedo intentar) diciendo en voz firme: «Dios va conmigo».',
    familyQuestion: '¿Qué fidelidad en tareas pequeñas nos prepara hoy para retos grandes?',
    level1Keywords: [
      { word: 'Valentía', meaning: 'Avanzar confiando en Dios' },
      { word: 'Fidelidad', meaning: 'Cuidar lo pequeño primero' },
      { word: 'Honor', meaning: 'Defender el nombre de Dios' },
    ],
  },
  {
    id: 'daniel',
    title: 'Daniel en el foso de los leones',
    scene: 'daniel',
    color: '#fb923c',
    shortVerse: 'Mi Dios envió su ángel, el cual cerró la boca de los leones, para que no me hiciesen daño.',
    verseRef: 'Daniel 6:22',
    scenes: [
      {
        stage: '1. El llamado o situación',
        title: 'La envidia contra una vida honesta',
        text: 'Daniel hacía tan bien su trabajo que el rey quiso ponerlo sobre todo el reino. Sus rivales, llenos de envidia, inventaron una ley injusta: nadie podía orar a nadie excepto al rey durante treinta días.',
      },
      {
        stage: '2. La prueba de fe y decisión',
        title: 'Fiel en privado y en público',
        text: 'Daniel supo del decreto, pero no cambió su hábito ni se escondió con miedo. Subió a su cuarto, abrió las ventanas hacia Jerusalén y oró dando gracias a Dios tres veces al día, exactamente como lo hacía antes.',
      },
      {
        stage: '3. Desenlace y enseñanza de Dios',
        title: 'Dios honra a quien lo honra',
        text: 'Por obedecer a Dios antes que a una ley injusta, Daniel fue lanzado al foso de los leones. Toda la noche estuvo en paz porque Dios envió a su ángel. Por la mañana salió ileso, y hasta el rey reconoció la grandeza del Dios de Daniel.',
      },
    ],
    discernmentQuestions: [
      {
        question: '¿Qué nos muestra que Daniel haya dado gracias a Dios incluso al saber del decreto?',
        options: [
          'Que la gratitud y la comunión con Dios eran más importantes que su comodidad',
          'Que no entendió lo peligrosa que era la ley',
          'Que quería provocar problemas con el rey',
        ],
        answer: 'Que la gratitud y la comunión con Dios eran más importantes que su comodidad',
        explanation: 'Su hábito diario de oración le dio firmeza en el momento de prueba.',
      },
      {
        question: '¿Por qué los enemigos de Daniel no encontraron ningún delito en su trabajo?',
        options: [
          'Porque era un hombre íntegro, trabajador y digno de confianza',
          'Porque nunca hacía nada en el palacio',
          'Porque siempre sobornaba a los guardias',
        ],
        answer: 'Porque era un hombre íntegro, trabajador y digno de confianza',
        explanation: 'La honestidad diaria hace visible la fe de una persona.',
      },
      {
        question: '¿Cuándo es correcto mantenerse firme si un grupo nos pide hacer algo malo?',
        options: [
          'Siempre que nos pidan desobedecer a Dios o dañar a alguien',
          'Nunca, es mejor seguir siempre a la mayoría',
          'Solo cuando todos están de acuerdo con nosotros',
        ],
        answer: 'Siempre que nos pidan desobedecer a Dios o dañar a alguien',
        explanation: 'La lealtad a Dios va por encima de la presión del grupo.',
      },
    ],
    dailyChallenge:
      'Elijan un momento fijo hoy (mañana, tarde o noche) para dar gracias a Dios en familia por tres cosas concretas.',
    familyQuestion: '¿Qué hábito bueno deberíamos cuidar todos los días aunque sea difícil?',
    level1Keywords: [
      { word: 'Oración', meaning: 'Hablar con Dios cada día' },
      { word: 'Firmeza', meaning: 'No ceder a la presión' },
      { word: 'Gratitud', meaning: 'Dar gracias en todo tiempo' },
    ],
  },
  {
    id: 'samaritan',
    title: 'El Buen Samaritano',
    scene: 'samaritan',
    color: '#fb7185',
    shortVerse: 'Amarás a tu prójimo como a ti mismo.',
    verseRef: 'Lucas 10:27',
    scenes: [
      {
        stage: '1. El llamado o situación',
        title: '¿Quién es mi prójimo?',
        text: 'Un maestro de la ley le preguntó a Jesús quién era realmente su prójimo. Jesús respondió con una historia: un viajero fue asaltado, herido y dejado casi sin vida a un lado del camino peligroso hacia Jericó.',
      },
      {
        stage: '2. La prueba de fe y decisión',
        title: 'Dos siguieron de largo; uno tuvo compasión',
        text: 'Un sacerdote y un levita vieron al herido y pasaron de largo al otro lado del camino. Luego llegó un samaritano —de un pueblo que normalmente no se llevaba bien con los judíos— y sintió verdadera compasión.',
      },
      {
        stage: '3. Desenlace y enseñanza de Dios',
        title: 'Amor con acciones concretas',
        text: 'El samaritano detuvo su viaje, vendó sus heridas, lo llevó a un mesón, pagó por su cuidado y prometió regresar. Jesús nos llamó a ser prójimos compasivos: el amor verdadero no se queda en palabras, sino que actúa con sacrificio.',
      },
    ],
    discernmentQuestions: [
      {
        question: '¿Por qué es tan impactante que el que ayudó fuera precisamente un samaritano?',
        options: [
          'Porque superó las divisiones y amó a alguien distinto a él',
          'Porque era el único que conocía el camino',
          'Porque tenía prisa por llegar a la ciudad',
        ],
        answer: 'Porque superó las divisiones y amó a alguien distinto a él',
        explanation: 'Jesús mostró que el prójimo es cualquier persona necesitada, sin prejuicios.',
      },
      {
        question: '¿Qué diferenciaba la compasión real de sentir lástima y seguir caminando?',
        options: [
          'La compasión real dedica tiempo, esfuerzo y recursos para ayudar',
          'Sentir lástima ya resuelve por sí solo la herida del otro',
          'Ayudar solo cuando es fácil y rápido',
        ],
        answer: 'La compasión real dedica tiempo, esfuerzo y recursos para ayudar',
        explanation: 'El samaritano pagó y cuidó al herido sin esperar recompensa.',
      },
      {
        question: '¿Cómo podemos ser «buen samaritano» en la escuela o en casa esta semana?',
        options: [
          'Acercándonos con respeto al que está solo o necesita una mano',
          'Ignorando a quien no es nuestro mejor amigo',
          'Esperando a que otro adulto siempre se encargue',
        ],
        answer: 'Acercándonos con respeto al que está solo o necesita una mano',
        explanation: 'El servicio sincero demuestra el amor de Jesús.',
      },
    ],
    dailyChallenge:
      'Haz hoy un acto de servicio generoso en casa sin que te lo pidan (recoger la mesa, ayudar a un hermano o acompañar a alguien solo).',
    familyQuestion: '¿Qué excusas solemos poner para no ayudar cuando alguien nos necesita?',
    level1Keywords: [
      { word: 'Compasión', meaning: 'Ver el dolor y actuar' },
      { word: 'Servicio', meaning: 'Ayudar sin esperar pago' },
      { word: 'Prójimo', meaning: 'Todo el que necesita amor' },
    ],
  },
  {
    id: 'storm',
    title: 'Jesús calma la tempestad',
    scene: 'storm',
    color: '#22d3ee',
    shortVerse: 'Calla, enmudece. Y cesó el viento, y se hizo grande bonanza.',
    verseRef: 'Marcos 4:39',
    scenes: [
      {
        stage: '1. El llamado o situación',
        title: 'La tormenta en medio de la noche',
        text: 'Los discípulos obedecieron a Jesús y subieron a la barca para cruzar el lago. De pronto estalló una tempestad furiosa; las olas entraban en la barca y los pescadores experimentados temieron hundirse.',
      },
      {
        stage: '2. La prueba de fe y decisión',
        title: 'Temor contra confianza en la presencia de Jesús',
        text: 'Mientras todos estaban desesperados, Jesús dormía en paz en la popa. Ellos lo despertaron gritando: «¿No tienes cuidado que perecemos?». En su miedo olvidaron que si Jesús estaba con ellos, nada escapaba de su control.',
      },
      {
        stage: '3. Desenlace y enseñanza de Dios',
        title: 'Autoridad y paz perfecta',
        text: 'Jesús se levantó, habló al viento y al mar diciendo: «Calla, enmudece», y al instante llegó una gran calma. Después preguntó por qué tuvieron tanto miedo y tan poca fe. Su presencia trae paz incluso en las tormentas.',
      },
    ],
    discernmentQuestions: [
      {
        question: '¿Por qué es importante recordar que la tormenta llegó mientras obedecían a Jesús?',
        options: [
          'Porque obedecer a Dios no evita toda dificultad, pero asegura su presencia',
          'Porque si hacemos lo correcto nunca tendremos problemas',
          'Porque Jesús no sabía que iba a llover',
        ],
        answer: 'Porque obedecer a Dios no evita toda dificultad, pero asegura su presencia',
        explanation: 'Las pruebas llegan aun en el camino correcto, y Jesús sigue en la barca.',
      },
      {
        question: '¿Qué reveló el hecho de que el viento y el mar obedecieran la voz de Jesús?',
        options: [
          'Que Jesús tiene autoridad divina sobre toda la creación',
          'Que la tormenta se detuvo solo por coincidencia',
          'Que los discípulos remaron más rápido',
        ],
        answer: 'Que Jesús tiene autoridad divina sobre toda la creación',
        explanation: 'Por eso los discípulos se asombraron diciendo: «¿Quién es este?»',
      },
      {
        question: '¿Qué podemos hacer cuando nuestros pensamientos se agitan como una tormenta?',
        options: [
          'Orar con honestidad, respirar hondo y descansar en que Dios cuida de nosotros',
          'Gritar y enojarnos con quienes están cerca',
          'Fingir que nunca sentimos miedo',
        ],
        answer: 'Orar con honestidad, respirar hondo y descansar en que Dios cuida de nosotros',
        explanation: 'Llevar nuestro miedo a Jesús cambia el pánico por paz real.',
      },
    ],
    dailyChallenge:
      'Cuando sientas nervios o enojo hoy, haz 3 respiraciones lentas y repite en voz baja Marcos 4:39 en tu corazón.',
    familyQuestion: '¿Qué nos ayuda a recordar que Jesús sigue en nuestra «barca» en los días difíciles?',
    level1Keywords: [
      { word: 'Autoridad', meaning: 'El mar obedece a Jesús' },
      { word: 'Paz', meaning: 'Calma en medio del viento' },
      { word: 'Fe', meaning: 'Confiar aunque haya olas' },
    ],
  },
  {
    id: 'lost_sheep',
    title: 'La oveja perdida',
    scene: 'lost_sheep',
    color: '#a78bfa',
    shortVerse: 'Gozaos conmigo, porque he encontrado mi oveja que se había perdido.',
    verseRef: 'Lucas 15:6',
    scenes: [
      {
        stage: '1. El llamado o situación',
        title: 'Una menos en el rebaño',
        text: 'Un buen pastor cuidaba cien ovejas. Al contarlas al caer la tarde, notó que faltaba una. Aunque noventa y nueve estaban a salvo, para el pastor esa sola ovejita era profundamente valiosa.',
      },
      {
        stage: '2. La prueba de fe y decisión',
        title: 'Salir a buscar con paciencia',
        text: 'En vez de pensar «todavía me quedan muchas», el pastor dejó a las demás seguras y salió por senderos difíciles y oscuros hasta encontrarla. Buscar con amor requiere esfuerzo y constancia.',
      },
      {
        stage: '3. Desenlace y enseñanza de Dios',
        title: 'Alegría al volver a casa',
        text: 'Cuando la halló, no la regañó ni la golpeó: la puso sobre sus hombros con ternura y llamó a sus amigos a celebrar. Jesús contó esta parábola para mostrarnos cuánto ama Dios a cada persona que vuelve a Él.',
      },
    ],
    discernmentQuestions: [
      {
        question: '¿Por qué el pastor salió a buscar a una sola oveja si ya tenía 99?',
        options: [
          'Porque cada vida es irreemplazable y profundamente amada por Dios',
          'Porque las 99 no le importaban en absoluto',
          'Porque quería presumir que tenía exactamente cien',
        ],
        answer: 'Porque cada vida es irreemplazable y profundamente amada por Dios',
        explanation: 'En el corazón de Dios, nadie es «un número más».',
      },
      {
        question: '¿Qué nos enseña que el pastor cargara a la oveja en sus hombros al hallarla?',
        options: [
          'Que Dios recibe con ternura y restauración al que reconoce que se perdió',
          'Que nunca podemos equivocarnos',
          'Que la oveja nunca necesitó ayuda',
        ],
        answer: 'Que Dios recibe con ternura y restauración al que reconoce que se perdió',
        explanation: 'La gracia de Dios nos lleva de vuelta a casa cuando nos volvemos a Él.',
      },
      {
        question: '¿Cómo reflejamos el corazón del Buen Pastor con amigos o hermanos que fallaron?',
        options: [
          'Con paciencia, verdad y disposición para ayudarlos a volver al bien',
          'Burlándonos de sus errores para siempre',
          'Excluyéndolos del grupo para que no regresen',
        ],
        answer: 'Con paciencia, verdad y disposición para ayudarlos a volver al bien',
        explanation: 'El amor verdadero busca restaurar, no destruir.',
      },
    ],
    dailyChallenge:
      'Dile hoy a alguien de tu familia una razón concreta por la que es muy valioso y especial para ti.',
    familyQuestion: '¿Qué significa que Dios celebra cuando una persona decide volver a Él?',
    level1Keywords: [
      { word: 'Valor', meaning: 'Cada persona importa' },
      { word: 'Buscar', meaning: 'Amor que no se rinde' },
      { word: 'Alegría', meaning: 'Celebrar el regreso' },
    ],
  },
  {
    id: 'armor',
    title: 'La armadura de Dios',
    scene: 'armor',
    color: '#60a5fa',
    shortVerse: 'Vestíos de toda la armadura de Dios, para que podáis estar firmes.',
    verseRef: 'Efesios 6:11',
    scenes: [
      {
        stage: '1. El llamado o situación',
        title: 'Un viaje que pide estar preparados',
        text: 'El apóstol Pablo escribió a las familias y jóvenes creyentes recordando que vivir con rectitud cada día requiere preparación. El verdadero combate no es pelear contra personas, sino mantenerse firmes contra el engaño, el egoísmo y la tentación.',
      },
      {
        stage: '2. La prueba de fe y decisión',
        title: 'Cada pieza forma el carácter',
        text: 'Dios nos da su armadura completa: el cinturón de la verdad (ser honestos), la coraza de justicia (hacer lo correcto), el calzado de la paz (ser pacificadores), el escudo de la fe (confiar en Dios), el yelmo de la salvación (cuidar nuestra mente) y la espada del Espíritu, que es la Palabra de Dios.',
      },
      {
        stage: '3. Desenlace y enseñanza de Dios',
        title: 'Orar siempre y permanecer firmes',
        text: 'Un buen soldado no usa una sola pieza ni deja su equipo guardado en el armario. Cada mañana, al orar y recordar la Palabra de Dios, nos revestimos de verdad, justicia, paz y fe para hacer el bien con valentía.',
      },
    ],
    discernmentQuestions: [
      {
        question: 'Según Efesios 6, ¿contra qué nos protege la armadura de Dios?',
        options: [
          'Contra la mentira, la tentación, el miedo y todo lo que nos aparta del bien',
          'Contra nuestros compañeros de clase o vecinos',
          'Contra la lluvia y el frío de la noche',
        ],
        answer: 'Contra la mentira, la tentación, el miedo y todo lo que nos aparta del bien',
        explanation: 'Nuestra lucha no es contra personas; la armadura fortalece el corazón.',
      },
      {
        question: '¿Cuál es la pieza que Pablo llama «la espada del Espíritu»?',
        options: [
          'La Palabra de Dios, que nos da verdad y discernimiento',
          'Las palabras enojadas cuando discutimos',
          'Una espada de hierro para ganar peleas',
        ],
        answer: 'La Palabra de Dios, que nos da verdad y discernimiento',
        explanation: 'Conocer las Escrituras nos ayuda a elegir lo correcto en momentos difíciles.',
      },
      {
        question: '¿Qué pieza usamos cuando decimos la verdad en lugar de mentir para escapar?',
        options: [
          'El cinturón de la verdad',
          'Una máscara de excusas',
          'El silencio egoísta',
        ],
        answer: 'El cinturón de la verdad',
        explanation: 'La verdad sostiene toda nuestra armadura de carácter.',
      },
    ],
    dailyChallenge:
      'Antes de dormir, repasen juntos qué pieza de la armadura usaron hoy (Verdad, Justicia, Paz, Fe, Salvación o Palabra) y oren por una pieza para mañana.',
    familyQuestion: '¿Cuál pieza de la armadura de Dios necesitamos fortalecer más en casa esta semana?',
    level1Keywords: [
      { word: 'Verdad', meaning: 'Cinturón de honestidad' },
      { word: 'Paz', meaning: 'Calzado para reconciliar' },
      { word: 'Palabra', meaning: 'Espada de sabiduría' },
    ],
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
