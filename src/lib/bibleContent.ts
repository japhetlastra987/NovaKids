import { AgeStage } from '../types';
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
  /** Optional age-adapted story slides (0-2, 3-5, 6-8, 9-12, 13+) */
  ageScenes?: Record<AgeStage, BibleSceneStep[]>;
  /** Optional age-adapted memory verse */
  ageVerses?: Record<AgeStage, { verse: string; ref: string }>;
  /** Optional age-adapted closing prayer */
  prayerByAge?: Record<AgeStage, string>;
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
    id: 'cain_abel',
    title: 'Caín y Abel',
    scene: 'cain_abel',
    color: '#84cc16',
    shortVerse: 'Si bien hicieres, ¿no serás enaltecido?',
    verseRef: 'Génesis 4:7',
    scenes: [
      {
        stage: '1. El llamado o situación',
        title: 'Dos hermanos con distintos oficios',
        text: 'Adán y Eva tuvieron dos hijos: Caín y Abel. Caín se convirtió en agricultor y cultivaba alimentos en la tierra. Abel se convirtió en pastor y cuidaba con amor a sus ovejas.',
      },
      {
        stage: '2. La prueba de fe y decisión',
        title: 'Regalos para Dios desde el corazón',
        text: 'Caín y Abel llevaron regalos a Dios. Abel amaba a Dios y le llevó lo mejor con un corazón alegre. Pero el corazón de Caín era diferente: no quería regalar lo que tanto le costaba cultivar y se dejó llenar de enojo y celos.',
      },
      {
        stage: '3. Desenlace y enseñanza de Dios',
        title: 'Dios todo lo ve y nos llama a amar',
        text: 'Caín lastimó a su hermano y pensó que nadie se daría cuenta. Pero Dios sabía todo lo que había hecho, porque no podemos ocultarle ni mentirle nada. Dios nos enseña a controlar el enojo, obedecerlo y amar a nuestros hermanos.',
      },
    ],
    ageScenes: {
      bebes: [
        {
          stage: '1. El llamado o situación',
          title: 'Dos hermanos: Caín y Abel',
          text: 'Adán y Eva tuvieron dos hijitos. Caín cuidaba maíz y verduras ricas. Abel cuidaba ovejas suaves que hacen «beee».',
        },
        {
          stage: '2. La prueba de fe y decisión',
          title: 'Regalos con corazón feliz',
          text: 'Abel le dio un regalo a Dios con mucho amor. Caín se enojó y no quiso compartir con alegría.',
        },
        {
          stage: '3. Desenlace y enseñanza de Dios',
          title: 'Dios ve todo y nos ama',
          text: 'Dios siempre nos ve. Él se pone feliz cuando somos buenos y abrazamos a nuestra familia.',
        },
      ],
      inicial: [
        {
          stage: '1. El llamado o situación',
          title: 'Caín agricultor y Abel pastor',
          text: 'Adán y Eva tuvieron dos hijos: Caín y Abel. Caín cultivaba alimentos del huerto y Abel cuidaba a sus ovejas en el campo.',
        },
        {
          stage: '2. La prueba de fe y decisión',
          title: 'Un regalo desde el corazón',
          text: 'Los dos llevaron regalos a Dios. Abel amaba a Dios y le dio lo mejor con alegría. Caín no quería dar sus verduras, se enojó y sintió celos.',
        },
        {
          stage: '3. Desenlace y enseñanza de Dios',
          title: 'Obedecer a Dios y amar al hermano',
          text: 'Caín lastimó a su hermano pensando que nadie lo sabría, pero Dios lo ve todo. Siempre debemos obedecer a Dios, decir la verdad y amar a nuestros hermanos.',
        },
      ],
      primaria_baja: [
        {
          stage: '1. El llamado o situación',
          title: 'La familia fuera del Edén',
          text: 'Después de salir del Edén, Adán y Eva tuvieron a Caín, que trabajaba la tierra, y a Abel, que era pastor de ovejas. Cada día podían elegir cómo honrar a Dios.',
        },
        {
          stage: '2. La prueba de fe y decisión',
          title: '¿Damos con corazón alegre?',
          text: 'Cuando presentaron sus ofrendas, Dios agradó a Abel porque obedeció con fe y amor. Caín, en cambio, no obedeció lo que Dios pedía y dejó que los celos crecieran en su corazón.',
        },
        {
          stage: '3. Desenlace y enseñanza de Dios',
          title: 'Cuidar de nuestro prójimo',
          text: 'Cuando Dios preguntó por Abel, Caín intentó esconder su error, pero a Dios no se le puede mentir. Dios nos llama a detener el enojo a tiempo y cuidar con amor a nuestra familia.',
        },
      ],
      primaria_alta: [
        {
          stage: '1. El llamado o situación',
          title: 'Ofrendas que revelan el corazón',
          text: 'Génesis 4 muestra que tanto Caín como Abel conocían a Dios y le presentaron ofrendas. La diferencia no estaba solo en lo que trajeron, sino en la fe y la obediencia del corazón.',
        },
        {
          stage: '2. La prueba de fe y decisión',
          title: 'Una advertencia amorosa de Dios',
          text: 'Antes de que Caín pecara, Dios mismo le advirtió que el pecado estaba acechando a la puerta y le pidió dominarse. Ignorar esa advertencia abrió espacio a la ira y la envidia.',
        },
        {
          stage: '3. Desenlace y enseñanza de Dios',
          title: 'Responsabilidad y verdad delante de Dios',
          text: 'Caín respondió «¿Soy yo acaso guarda de mi hermano?», pero Dios conoce toda acción y todo motivo. Con su ayuda, podemos vencer el enojo rápido, confesar nuestras faltas y amar activamente a los demás.',
        },
      ],
      adolescentes: [
        {
          stage: '1. El llamado o situación',
          title: 'Adoración auténtica frente a rutina',
          text: 'En Génesis 4, Caín y Abel participan en el mismo acto religioso, pero Hebreos 11:4 aclara que Abel ofreció un sacrificio mejor «por fe». A Dios le importa la integridad interna, no solo la apariencia.',
        },
        {
          stage: '2. La prueba de fe y decisión',
          title: 'La batalla del dominio propio',
          text: 'Cuando su ofrenda no fue aceptada, Caín tuvo una oportunidad real de rectificar. Dios le advirtió: «El pecado está a la puerta... mas tú te enseñorearás de él». La envidia no atendida siempre escala.',
        },
        {
          stage: '3. Desenlace y enseñanza de Dios',
          title: 'Sí somos responsables unos de otros',
          text: 'Frente a la pregunta egoísta de Caín, el evangelio responde que sí debemos cuidar, perdonar y decir la verdad a nuestro prójimo. Tratar el resentimiento a tiempo protege nuestra conciencia y nuestras relaciones.',
        },
      ],
    },
    ageVerses: {
      bebes: { verse: 'Dios nos ama y siempre nos ve.', ref: 'Génesis 4' },
      inicial: { verse: 'Dios ama al que da con alegría.', ref: '2 Corintios 9:7' },
      primaria_baja: { verse: 'Si bien hicieres, ¿no serás enaltecido?', ref: 'Génesis 4:7' },
      primaria_alta: { verse: 'El pecado está a la puerta; con todo esto, a ti será su deseo, y tú te enseñorearás de él.', ref: 'Génesis 4:7' },
      adolescentes: { verse: 'Por la fe Abel ofreció a Dios más excelente sacrificio que Caín.', ref: 'Hebreos 11:4' },
    },
    prayerByAge: {
      bebes: 'Papá Dios, gracias por mi familia. Ayúdame a dar abrazos y compartir con amor.',
      inicial: 'Gracias, Dios, por todo lo que me das. Ayúdame a dar con un corazón alegre y a amar a mis hermanos.',
      primaria_baja: 'Señor, ayúdame a obedecerte de corazón, a no guardar celos ni enojo y a tratar bien a mi familia.',
      primaria_alta: 'Padre celestial, examina mi corazón para que siempre te sirva con honestidad y controle mi enojo a tiempo.',
      adolescentes: 'Dios, guárdame de la envidia y la hipocresía. Dame dominio propio para corregir mis motivos y cuidar a quienes me rodean.',
    },
    discernmentQuestions: [
      {
        question: '¿Cuál fue la diferencia principal entre el regalo de Abel y el de Caín?',
        options: [
          'Abel dio con amor y obediencia; Caín no quiso dar con buen corazón',
          'Abel era el hermano mayor y tenía más verduras',
          'Dios no quería ningún regalo de Caín por su nombre',
        ],
        answer: 'Abel dio con amor y obediencia; Caín no quiso dar con buen corazón',
        explanation: 'Dios mira la obediencia y la actitud del corazón cuando le ofrecemos algo.',
      },
      {
        question: '¿Qué debemos recordar cuando cometemos un error o sentimos celos?',
        options: [
          'Que Dios lo ve todo y podemos pedir perdón y hacer el bien',
          'Que podemos esconderlo para que nadie se dé cuenta',
          'Que gritar o lastimar resuelve el problema',
        ],
        answer: 'Que Dios lo ve todo y podemos pedir perdón y hacer el bien',
        explanation: 'No podemos mentirle a Dios; reconocer nuestro error nos devuelve la paz.',
      },
      {
        question: '¿Cómo demostramos hoy que amamos a nuestros hermanos o amigos?',
        options: [
          'Compartiendo, ayudando con alegría y hablando con respeto',
          'Comparándonos con ellos para sentir envidia',
          'Ignorándolos cuando necesitan ayuda',
        ],
        answer: 'Compartiendo, ayudando con alegría y hablando con respeto',
        explanation: 'Amar a Dios se refleja en cómo cuidamos y tratamos a nuestro prójimo.',
      },
    ],
    dailyChallenge:
      'Haz una lista en familia de dos regalos de amor sin dinero (ayudar, compartir un juguete o dar un abrazo) y pon uno en práctica hoy.',
    familyQuestion: '¿Qué nos ayuda a calmar los celos o el enojo antes de lastimar a alguien?',
    level1Keywords: [
      { word: 'Obediencia', meaning: 'Hacer lo que Dios pide' },
      { word: 'Verdad', meaning: 'Dios siempre ve todo' },
      { word: 'Amor', meaning: 'Cuidar a nuestros hermanos' },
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
    id: 'tower_babel',
    title: 'La Torre de Babel',
    scene: 'tower_babel',
    color: '#f59e0b',
    shortVerse: 'Antes del quebrantamiento es la soberbia, y antes de la caída la altivez de espíritu.',
    verseRef: 'Proverbios 16:18',
    scenes: [
      {
        stage: '1. El llamado o situación',
        title: 'Un mismo idioma y un plan sin Dios',
        text: 'Después del diluvio, Dios mandó a las familias llenar toda la tierra. Pero en la llanura de Sinar todos hablaban el mismo idioma y decidieron quedarse juntos para hacerse famosos construyendo una torre que llegara al cielo.',
      },
      {
        stage: '2. La prueba de fe y decisión',
        title: 'Orgullo bueno frente a orgullo malo',
        text: 'Trabajaron ladrillo tras ladrillo con alquitrán. Alegrarse por hacer un buen trabajo o ayudar es sano, como cuando Dios dijo «es bueno». Pero ellos cayeron en el orgullo malo: querían ser los más grandes y dejar a Dios fuera de sus planes.',
      },
      {
        stage: '3. Desenlace y enseñanza de Dios',
        title: 'El origen de los idiomas y el plan de Dios',
        text: 'Dios confundió sus idiomas para que sus palabras sonaran como balbuceo («Babel»). Al no entenderse, dejaron la torre y se esparcieron por la tierra. Aprendieron que la humildad y obedecer a Dios siempre son mejores que el orgullo.',
      },
    ],
    ageScenes: {
      bebes: [
        {
          stage: '1. El llamado o situación',
          title: 'Todos hablaban igual',
          text: 'Hace mucho tiempo, todas las personas hablaban el mismo idioma y empezaron a construir una torre muy alta.',
        },
        {
          stage: '2. La prueba de fe y decisión',
          title: 'Querían ser los más famosos',
          text: 'Se llenaron de orgullo y olvidaron escuchar a Dios, que es el más grande.',
        },
        {
          stage: '3. Desenlace y enseñanza de Dios',
          title: '¡Sonaba como «babel»!',
          text: 'Dios les dio muchos idiomas distintos y se esparcieron por el mundo. Un día, Jesús unirá a todos nuevamente.',
        },
      ],
      inicial: [
        {
          stage: '1. El llamado o situación',
          title: 'Ladrillos hacia las nubes',
          text: 'Después de Noé, la gente hizo ladrillos y levantó una torre gigante para presumir que eran muy poderosos.',
        },
        {
          stage: '2. La prueba de fe y decisión',
          title: 'Dios conoce el corazón',
          text: 'A Dios le alegra cuando hacemos algo bien, pero no le gusta cuando nos creemos mejores que los demás.',
        },
        {
          stage: '3. Desenlace y enseñanza de Dios',
          title: 'Muchos idiomas, una sola verdad',
          text: 'Dios mezcló sus palabras y nadie entendía si pedían un ladrillo o agua. Así nacieron los idiomas y obedecieron el plan de Dios.',
        },
      ],
      primaria_baja: [
        {
          stage: '1. El llamado o situación',
          title: 'La llanura de Sinar',
          text: 'Dios mandó a los descendientes de Noé llenar toda la tierra, pero ellos prefirieron quedarse en un solo lugar y construir una torre altísima para hacerse famosos.',
        },
        {
          stage: '2. La prueba de fe y decisión',
          title: 'Dos clases de orgullo',
          text: 'Sentirte contento por esforzarte y ayudar es bueno. Creerte mejor que otros y sacar a Dios de tus planes es orgullo malo que daña a todos.',
        },
        {
          stage: '3. Desenlace y enseñanza de Dios',
          title: 'El poder de escuchar a Dios',
          text: 'En Babel Dios confundió sus lenguas y tuvieron que dispersarse. El Señor nos invita a trabajar unidos, pero siempre siguiendo sus planes.',
        },
      ],
      primaria_alta: [
        {
          stage: '1. El llamado o situación',
          title: 'Unidad con el motivo equivocado',
          text: 'En Génesis 11 todos hablaban una sola lengua y tenían gran capacidad para trabajar juntos, pero usaron esa unidad en Sinar para exaltarse a sí mismos en lugar de honrar a Dios.',
        },
        {
          stage: '2. La prueba de fe y decisión',
          title: 'Los peligros de los motivos',
          text: 'Proverbios 16:2 recuerda que Dios pesa los motivos del corazón. Cuando la ambición y el orgullo nos mueven, aun las grandes obras se desvían del propósito divino.',
        },
        {
          stage: '3. Desenlace y enseñanza de Dios',
          title: 'Consecuencias del orgullo y origen de las lenguas',
          text: 'Dios dispersó a las naciones confundiendo su idioma. Así cumplió su mandato de poblar la tierra y mostró que la humildad siempre es el camino sabio (Proverbios 16:18; Santiago 4:6).',
        },
      ],
      adolescentes: [
        {
          stage: '1. El llamado o situación',
          title: 'El poder de la unidad y la cultura en Sinar',
          text: 'Los descendientes de Sem, Cam y Jafet poseían tecnología de ladrillos, alquitrán y un mismo idioma (Génesis 11:1–6). La unidad multiplica el alcance humano, tanto para el bien como para el mal.',
        },
        {
          stage: '2. La prueba de fe y decisión',
          title: 'Motivos del corazón y orgullo autónomo',
          text: '«Hagámonos un nombre» (Génesis 11:4) revela el deseo de vivir sin depender de Dios. Proverbios 16:2 y 16:18 advierten que el orgullo precede a la caída y Dios pesa nuestros motivos reales.',
        },
        {
          stage: '3. Desenlace y enseñanza de Dios',
          title: 'Comunicación, diversidad y restauración',
          text: 'Al confundir las lenguas en Babel (Génesis 11:8–9), Dios frenó el orgullo colectivo. Cuidar cómo nos comunicamos en casa, en redes y en oración con Dios honra su diseño; y en Cristo, personas de toda lengua serán reunidas.',
        },
      ],
    },
    ageVerses: {
      bebes: { verse: 'Dios es el más grande y nos ama.', ref: 'Génesis 11' },
      inicial: { verse: 'El orgullo trae caída; es mejor obedecer a Dios.', ref: 'Proverbios 16:18' },
      primaria_baja: { verse: 'Antes del quebrantamiento es la soberbia.', ref: 'Proverbios 16:18' },
      primaria_alta: { verse: 'Por eso se llamó su nombre Babel, porque allí confundió el Señor el lenguaje de toda la tierra.', ref: 'Génesis 11:9' },
      adolescentes: { verse: 'Por eso se llamó su nombre Babel, porque allí confundió el Señor el lenguaje de toda la tierra. Y desde allí los dispersó el Señor sobre la faz de toda la tierra.', ref: 'Génesis 11:9' },
    },
    prayerByAge: {
      bebes: 'Gracias, Dios, por cuidar a mi familia. Ayúdame a obedecerte siempre.',
      inicial: 'Señor, gracias por tantos idiomas. Gracias, Thank you, Merci, Obrigado por todo lo bueno que me das.',
      primaria_baja: 'Padre, ayúdame a tener un corazón humilde y a decir Gracias, Thank you, Merci, Danke por tus bendiciones.',
      primaria_alta: 'Dios sabio, guarda mi corazón del orgullo y enséñame a seguir tus planes en equipo y con amor.',
      adolescentes: 'Señor, examina mis motivos y líbrame de querer «hacerme un nombre» sin Ti. Ayúdame a comunicarme con humildad en casa y en todo lugar, agradeciendo tu gracia.',
    },
    discernmentQuestions: [
      {
        question: '¿Cuál es la diferencia entre el orgullo bueno y el orgullo malo que vimos en Babel?',
        options: [
          'El bueno agradece un buen trabajo; el malo se cree mejor que otros y deja a Dios fuera',
          'No hay diferencia: nunca debemos alegrarnos al ayudar',
          'El orgullo malo solo existe cuando se usan ladrillos',
        ],
        answer: 'El bueno agradece un buen trabajo; el malo se cree mejor que otros y deja a Dios fuera',
        explanation: 'A Dios le alegra el esfuerzo y la gratitud, pero Proverbios 16:18 advierte contra la soberbia.',
      },
      {
        question: '¿Por qué detuvo Dios la construcción de la Torre de Babel?',
        options: [
          'Porque querían exaltarse sin obedecer su plan de llenar la tierra',
          'Porque se quedaron sin arena en la llanura',
          'Porque la torre era demasiado pequeña para verla',
        ],
        answer: 'Porque querían exaltarse sin obedecer su plan de llenar la tierra',
        explanation: 'Génesis 11:4–9 muestra que el problema fue su corazón orgulloso y desobediente.',
      },
      {
        question: '¿Qué enseñanza práctica nos deja Babel sobre la comunicación?',
        options: [
          'Que escuchar, hablar con respeto y entender al otro nos permite trabajar unidos',
          'Que no vale la pena conversar con quienes piensan distinto',
          'Que debemos guardar silencio siempre para no equivocarnos',
        ],
        answer: 'Que escuchar, hablar con respeto y entender al otro nos permite trabajar unidos',
        explanation: 'La buena comunicación refleja humildad y amor en familia, con amigos y en oración.',
      },
    ],
    dailyChallenge:
      'Construyan en familia una torre de bloques o vasos trabajando en equipo, y al terminar oren dando «gracias» en tres idiomas: Gracias, Thank you y Merci (o Obrigado / Danke).',
    familyQuestion: '¿Cuándo es más fácil sentirnos orgullosos y cómo podemos recordar incluir siempre a Dios en nuestros planes?',
    level1Keywords: [
      { word: 'Humildad', meaning: 'Seguir los planes de Dios' },
      { word: 'Babel', meaning: 'Mezcla o confusión de idiomas' },
      { word: 'Unidad', meaning: 'Trabajar juntos con buen motivo' },
    ],
  },
  {
    id: 'abraham_lot',
    title: 'Abraham y Lot',
    scene: 'abraham_lot',
    color: '#22c55e',
    shortVerse: 'Hay camino que al hombre le parece derecho, pero su fin es camino de muerte.',
    verseRef: 'Proverbios 14:12',
    scenes: [
      {
        stage: '1. El llamado o situación',
        title: 'Rebaños tan grandes que empezaron a discutir',
        text: 'Dios llamó a Abraham a una tierra nueva y lo bendijo junto con Sara y su sobrino Lot. Sus ovejas y ganados crecieron tanto que la tierra no alcanzaba, y sus pastores comenzaron a discutir por pasto y agua.',
      },
      {
        stage: '2. La prueba de fe y decisión',
        title: 'Abraham eligió la paz y dejó decidir a Lot',
        text: 'Esto entristeció a Abraham. En lugar de pelear, propuso separarse en paz y dejó que Lot escogiera primero. Lot miró solo con sus ojos y eligió el valle verde del Jordán, aunque estaba cerca de ciudades muy malvadas.',
      },
      {
        stage: '3. Desenlace y enseñanza de Dios',
        title: 'Dios honra a quien pone a los demás primero',
        text: 'Abraham confió en la promesa de Dios y recibió Su bendición. Más tarde, cuando unos enemigos capturaron a Lot, Abraham fue valiente y lo rescató. Nuestras decisiones tienen consecuencias y los caminos de Dios siempre son mejores que las apariencias.',
      },
    ],
    ageScenes: {
      bebes: [
        {
          stage: '1. El llamado o situación',
          title: 'Muchas ovejas en el campo',
          text: 'Dios bendijo a Abraham, a Sara y a su sobrino Lot. Tenían tantas ovejas que los trabajadores comenzaron a discutir.',
        },
        {
          stage: '2. La prueba de fe y decisión',
          title: 'Abraham comparte en paz',
          text: 'Abraham no quiso pelear. Con mucho cariño dejó que Lot escogiera primero el lado verde que le gustaba.',
        },
        {
          stage: '3. Desenlace y enseñanza de Dios',
          title: 'Dios siempre cuida a Abraham',
          text: 'Abraham confió en la promesa de Dios. ¡Dios estaba muy feliz con Abraham y lo bendijo!',
        },
      ],
      inicial: [
        {
          stage: '1. El llamado o situación',
          title: '¡No hay espacio para tantas ovejas!',
          text: 'Abraham y Lot tenían muchísimos animales y sus pastores empezaron a pelear por el agua y el pasto.',
        },
        {
          stage: '2. La prueba de fe y decisión',
          title: 'Poner a los demás primero',
          text: 'Abraham prefirió la paz y dejó que Lot eligiera primero. Lot escogió la hierba verde cerca de una ciudad donde hacían cosas malas.',
        },
        {
          stage: '3. Desenlace y enseñanza de Dios',
          title: 'Elegir el camino de Dios',
          text: 'Dios bendijo a Abraham porque confió en Él y fue generoso. Cuando elegimos hacer el bien y compartir, agradamos a Dios.',
        },
      ],
      primaria_baja: [
        {
          stage: '1. El llamado o situación',
          title: 'Un conflicto entre familias',
          text: 'En Génesis 13, Abraham y su sobrino Lot fueron tan bendecidos que la tierra ya no bastaba para todos sus rebaños, y sus pastores discutían cada día.',
        },
        {
          stage: '2. La prueba de fe y decisión',
          title: 'Lo más brillante no siempre es lo mejor',
          text: 'Abraham propuso separarse en paz y dejó elegir a Lot primero. Lot escogió el valle fértil del Jordán cerca de Sodoma y Gomorra sin pensar en la maldad del lugar.',
        },
        {
          stage: '3. Desenlace y enseñanza de Dios',
          title: 'La promesa fiel y el amor familiar',
          text: 'Dios confirmó Sus promesas a Abraham. Y cuando reyes enemigos se llevaron a Lot, Abraham lo rescató con amor. Debemos cuidar a quién nos acercamos y poner a los demás primero.',
        },
      ],
      primaria_alta: [
        {
          stage: '1. El llamado o situación',
          title: 'Nuestras elecciones tienen consecuencias',
          text: 'Cuando surgieron peleas entre los pastores de Abraham y los de Lot (Génesis 13), Abraham demostró madurez buscando la paz antes que su propio beneficio.',
        },
        {
          stage: '2. La prueba de fe y decisión',
          title: 'Ojos de fe frente a ojos terrenales',
          text: 'Lot evaluó solo la apariencia física y eligió las llanuras cercanas a Sodoma. Abraham, en cambio, dependió de Dios y confió en que Su promesa era mejor que cualquier paisaje.',
        },
        {
          stage: '3. Desenlace y enseñanza de Dios',
          title: 'Sabiduría al elegir amigos y caminos',
          text: 'Proverbios 14:12 nos advierte que no todo lo que parece atractivo nos lleva a buen fin. Dios honra a quienes actúan con paz, humildad y buen discernimiento.',
        },
      ],
      adolescentes: [
        {
          stage: '1. El llamado o situación',
          title: 'Superar el conflicto con amor (Génesis 13:8)',
          text: 'En vez de defender derechos o alimentar una rivalidad, Abraham priorizó la relación y dio una salida con gracia (Génesis 13:9). No comprometió su comunión con Dios por ventajas materiales (Mateo 6:24).',
        },
        {
          stage: '2. La prueba de fe y decisión',
          title: 'Decidir por fe y no por apariencia (Proverbios 14:12)',
          text: 'Lot levantó sus ojos y eligió el valle próspero junto a Sodoma (Génesis 13:10–11). Lo que luce atractivo ante la presión de grupo o la ambición puede alejarnos de Dios.',
        },
        {
          stage: '3. Desenlace y enseñanza de Dios',
          title: 'Dependencia de Dios (Génesis 13:14–16)',
          text: 'Cuando Lot tomó lo aparentemente mejor, Dios renovó Su promesa ante Abraham. Elegir con sabiduría (Proverbios 3:5–6, Santiago 1:5) y rodearnos de buenas influencias (Proverbios 13:20) protege nuestro propósito.',
        },
      ],
    },
    ageVerses: {
      bebes: { verse: 'Dios bendice a los que aman la paz.', ref: 'Génesis 13:8' },
      inicial: { verse: 'No haya pelea entre nosotros, porque somos familia.', ref: 'Génesis 13:8' },
      primaria_baja: { verse: 'Hay camino que al hombre le parece derecho, pero su fin es camino de muerte.', ref: 'Proverbios 14:12' },
      primaria_alta: { verse: 'Hay camino que al hombre le parece derecho, pero su fin es camino de muerte.', ref: 'Proverbios 14:12' },
      adolescentes: { verse: 'Hay camino que al hombre le parece derecho, pero su fin es camino de muerte.', ref: 'Proverbios 14:12' },
    },
    prayerByAge: {
      bebes: 'Gracias, Dios, por enseñarme a compartir con cariño y vivir en paz.',
      inicial: 'Señor, ayúdame a poner a los demás primero y a elegir siempre el camino bueno.',
      primaria_baja: 'Dios, dame sabiduría para tomar decisiones buenas, elegir buenos amigos y no pelear.',
      primaria_alta: 'Padre, ayúdame a mirar más allá de las apariencias y confiar en que Tus caminos siempre son mejores.',
      adolescentes: 'Señor, enséñame a resolver conflictos con gracia, no seguir apariencias engañosas y depender siempre de Ti al decidir.',
    },
    discernmentQuestions: [
      {
        question: '¿Qué hizo Abraham cuando sus pastores y los de Lot discutieron?',
        options: [
          'Buscó la paz y dejó elegir a Lot primero',
          'Peleó por toda la hierba verde',
          'Escondió el agua de las ovejas',
        ],
        answer: 'Buscó la paz y dejó elegir a Lot primero',
        explanation: 'Abraham confió en Dios y puso a los demás primero (Génesis 13:8–9).',
      },
      {
        question: '¿Por qué no fue sabia la elección de Lot?',
        options: [
          'Miró solo la apariencia y se acercó a ciudades malvadas',
          'Porque no había pasto verde en el valle',
          'Porque le gustaban mucho las ovejas',
        ],
        answer: 'Miró solo la apariencia y se acercó a ciudades malvadas',
        explanation: 'Lo que parece mejor a simple vista puede traer consecuencias difíciles (Proverbios 14:12).',
      },
      {
        question: '¿Qué aprendemos de Abraham después de separarse?',
        options: [
          'Dios honra a quien confía en Él y ayuda con amor a su familia',
          'Que debemos dejar de hablar con nuestros familiares',
          'Que la apariencia es lo único que importa',
        ],
        answer: 'Dios honra a quien confía en Él y ayuda con amor a su familia',
        explanation: 'Dios confirmó Su promesa a Abraham y él incluso rescató a Lot cuando estuvo en peligro.',
      },
    ],
    dailyChallenge:
      'Haz un picnic de juguetes o comparte hoy un bloque, fruta o turno dejando que otra persona elija primero en paz.',
    familyQuestion: '¿Qué consejo nos ayuda a elegir buenos amigos y tomar decisiones sabias cuando algo se ve muy tentador?',
    level1Keywords: [
      { word: 'Paz', meaning: 'Detener la pelea con amor' },
      { word: 'Discernimiento', meaning: 'Mirar más allá de las apariencias' },
      { word: 'Generosidad', meaning: 'Poner a los demás primero' },
    ],
  },
  {
    id: 'abraham_isaac',
    title: 'Abraham e Isaac',
    scene: 'abraham_isaac',
    color: '#10b981',
    shortVerse: 'Dios se proveerá de cordero para el holocausto, hijo mío.',
    verseRef: 'Génesis 22:8',
    scenes: [
      {
        stage: '1. El llamado o situación',
        title: 'El hijo prometido y una prueba difícil',
        text: 'Abraham y Sara amaban profundamente a Isaac, el hijo que Dios les había prometido. Un día Dios pidió a Abraham una prueba muy difícil: subir al monte Moriah y ofrecer a Isaac como sacrificio.',
      },
      {
        stage: '2. La prueba de fe y decisión',
        title: 'Confiar y obedecer aunque no entendemos',
        text: 'Aunque Abraham se entristeció mucho, sabía que Dios siempre cumple Sus promesas y hace lo correcto. Subieron juntos el monte; Isaac llevó la leña y Abraham preparó el altar, confiando en que Dios proveería.',
      },
      {
        stage: '3. Desenlace y enseñanza de Dios',
        title: 'Jehová-Jireh: ¡Dios provee!',
        text: 'Justo en el último momento, un ángel del cielo detuvo a Abraham y le mostró un carnero atrapado en un arbusto. Abraham adoró a Dios y llamó a ese lugar «Jehová-Jireh» («Dios es mi proveedor»), señalando hacia Jesús, el Cordero que Dios nos envió.',
      },
    ],
    ageScenes: {
      bebes: [
        {
          stage: '1. El llamado o situación',
          title: 'Abraham y Sara aman a Isaac',
          text: 'Isaac era el niño especial que Dios les prometió. Un día Dios le pidió a Abraham confiar y obedecerlo.',
        },
        {
          stage: '2. La prueba de fe y decisión',
          title: 'Un ángel del cielo habló',
          text: 'Abraham confió en que Dios siempre hace lo bueno. Subieron a la montaña y un ángel los detuvo desde el cielo.',
        },
        {
          stage: '3. Desenlace y enseñanza de Dios',
          title: '¡Dios nos da un regalo!',
          text: 'Dios preparó un carnero y Abraham e Isaac adoraron juntos y felices. ¡Siempre podemos confiar en Dios!',
        },
      ],
      inicial: [
        {
          stage: '1. El llamado o situación',
          title: 'Una prueba en el monte Moriah',
          text: 'Abraham y Sara amaban muchísimo a Isaac. Dios le pidió a Abraham algo muy difícil para probar si confiaba en Él primero.',
        },
        {
          stage: '2. La prueba de fe y decisión',
          title: 'Obedecer con el corazón lleno de fe',
          text: 'Isaac llevó la leña y ayudó a construir el altar. En el último instante, un ángel gritó: «¡Alto!», porque Dios ya conocía el corazón obediente de Abraham.',
        },
        {
          stage: '3. Desenlace y enseñanza de Dios',
          title: 'Jehová-Jireh: Dios proveerá',
          text: 'Dios mostró un carnero atrapado en un arbusto. Así como Dios dio un carnero por Isaac, años después nos dio a Jesús como nuestro Salvador.',
        },
      ],
      primaria_baja: [
        {
          stage: '1. El llamado o situación',
          title: 'Toda la Biblia apunta a Jesús',
          text: 'En Génesis 22, Abraham amaba a su hijo prometido Isaac. Aunque el mandato no parecía tener sentido, Abraham confió en que Dios cumple todas Sus promesas.',
        },
        {
          stage: '2. La prueba de fe y decisión',
          title: '«El Señor mira el corazón» (1 Samuel 16:7)',
          text: 'Abraham subió con Isaac confiando en que Dios tenía poder para guardarlo. Dios conoce nuestros corazones y detuvo la mano de Abraham por medio de un ángel.',
        },
        {
          stage: '3. Desenlace y enseñanza de Dios',
          title: 'Un sustituto provisto por Dios',
          text: 'Dios proveyó un carnero en el arbusto y Abraham llamó al lugar «Jehová-Jireh» («Dios proveerá»). Esta historia es una imagen hermosa de Jesús, provisto por amor a nosotros.',
        },
      ],
      primaria_alta: [
        {
          stage: '1. El llamado o situación',
          title: '¿Qué lugar ocupa Dios en tu vida?',
          text: 'Dios pidió a Abraham lo más valioso que tenía: Isaac (Génesis 22). La prueba reveló que Abraham confiaba en el Dador más que en el regalo.',
        },
        {
          stage: '2. La prueba de fe y decisión',
          title: 'Fe que obedece aun sin ver el final',
          text: 'Cuando Isaac preguntó por el cordero, Abraham respondió con fe: «Dios se proveerá de cordero» (Génesis 22:8). Un ángel detuvo el sacrificio porque Dios vio su obediencia sincera.',
        },
        {
          stage: '3. Desenlace y enseñanza de Dios',
          title: 'Sombra del Evangelio',
          text: 'Al llamar al monte «Jehová-Jireh», Abraham nos enseñó a confiar en la provisión de Dios. El carnero sustituto señala directamente hacia Cristo, el Cordero de Dios.',
        },
      ],
      adolescentes: [
        {
          stage: '1. El llamado o situación',
          title: 'Prioridad absoluta y fe probada (Génesis 22)',
          text: 'La prueba de Abraham nos confronta con una pregunta clave: ¿qué valoramos más? Abraham sabía que Dios había prometido bendecir al mundo por medio de Isaac.',
        },
        {
          stage: '2. La prueba de fe y decisión',
          title: 'Confiar en el poder de Dios (Hebreos 11:19)',
          text: 'Abraham obedeció creyendo que Dios siempre cumple Su palabra y podía incluso resucitar a Isaac. «El Señor mira el corazón» (1 Samuel 16:7), y la fe genuina se expresa en obediencia.',
        },
        {
          stage: '3. Desenlace y enseñanza de Dios',
          title: 'Jehová-Jireh y el sacrificio de Cristo',
          text: 'Dios detuvo a Abraham y proveyó un carnero como sustituto. Siglos después, Dios mismo no detuvo la entrega de su único Hijo Jesús para ser nuestro Salvador eterno.',
        },
      ],
    },
    ageVerses: {
      bebes: { verse: 'Dios siempre cuida y provee.', ref: 'Génesis 22:8' },
      inicial: { verse: 'El Señor mira el corazón.', ref: '1 Samuel 16:7' },
      primaria_baja: { verse: 'Dios se proveerá de cordero para el holocausto.', ref: 'Génesis 22:8' },
      primaria_alta: { verse: 'Porque Jehová mira lo que está delante de sus ojos, mas Jehová mira el corazón.', ref: '1 Samuel 16:7' },
      adolescentes: { verse: 'Y respondió Abraham: Dios se proveerá de cordero para el holocausto, hijo mío.', ref: 'Génesis 22:8' },
    },
    prayerByAge: {
      bebes: 'Gracias, Dios, porque siempre me cuidas y me das todo lo bueno.',
      inicial: 'Gracias, Dios, porque eres nuestro gran proveedor. Ayúdame a obedecerte y ponerte primero en mi corazón.',
      primaria_baja: 'Señor Jehová-Jireh, gracias por conocer mi corazón y por enviarnos a Jesús. Ayúdame a confiar siempre en Ti.',
      primaria_alta: 'Padre bueno, enséñame a amarte sobre todo lo que tengo y a obedecer con fe aun cuando no entiendo todo.',
      adolescentes: 'Dios proveedor, guarda mi corazón íntegro delante de Ti y recuérdame cada día el amor de Jesús, el Cordero que Tú nos diste.',
    },
    discernmentQuestions: [
      {
        question: '¿Qué significa el nombre «Jehová-Jireh» que Abraham le dio al monte?',
        options: [
          'Dios es mi proveedor',
          'La montaña más alta del mundo',
          'La tienda de viaje de Isaac',
        ],
        answer: 'Dios es mi proveedor',
        explanation: 'Abraham confió en Dios y el Señor proveyó un carnero atrapado en el arbusto.',
      },
      {
        question: '¿A quién apunta el carnero sustituto que Dios proveyó para Isaac?',
        options: [
          'A Jesús, el Cordero de Dios provisto como nuestro salvador',
          'A los reyes del desierto',
          'A un trofeo de madera',
        ],
        answer: 'A Jesús, el Cordero de Dios provisto como nuestro salvador',
        explanation: 'Toda la Biblia señala a Jesús, quien entregó su vida por nosotros.',
      },
      {
        question: 'Según 1 Samuel 16:7, ¿qué es lo que el Señor mira en las personas?',
        options: [
          'Lo que hay dentro de nuestro corazón',
          'Solo nuestra ropa o tamaño',
          'Quién corre más rápido',
        ],
        answer: 'Lo que hay dentro de nuestro corazón',
        explanation: 'Dios vio la obediencia y confianza genuina en el corazón de Abraham.',
      },
    ],
    dailyChallenge:
      'Construye un altar sencillo con bloques o dibuja un corazón con los frutos del Espíritu (amor, paz, paciencia, fidelidad) y agradece a Dios por ser tu proveedor.',
    familyQuestion: '¿Qué nos ayuda a confiar en que Dios sabe lo que es mejor cuando nos pide hacer algo difícil?',
    level1Keywords: [
      { word: 'Jehová-Jireh', meaning: 'Dios siempre provee' },
      { word: 'Corazón', meaning: 'Dios mira lo interior' },
      { word: 'Sustituto', meaning: 'Anuncia el amor de Jesús' },
    ],
  },
  {
    id: 'jacob',
    title: 'Jacob y su Nuevo Nombre',
    scene: 'jacob',
    color: '#f59e0b',
    shortVerse: 'Y como queréis que hagan los hombres con vosotros, así también haced vosotros con ellos.',
    verseRef: 'Lucas 6:31',
    scenes: [
      {
        stage: '1. El llamado o situación',
        title: 'Los gemelos Esaú y Jacob',
        text: 'Isaac y Rebeca tuvieron gemelos muy diferentes: Esaú amaba cazar y estar al aire libre; Jacob prefería estar en casa. Pero Jacob deseaba quedarse con la bendición de su hermano mayor y decidió engañarlo.',
      },
      {
        stage: '2. La prueba de fe y decisión',
        title: 'Engaños y consecuencias',
        text: 'Primero Jacob cambió la primogenitura por un plato de sopa y luego usó un disfraz para engañar a su padre Isaac. Su hermano se enojó mucho y Jacob tuvo que huir. Años después, él también sufrió un engaño en casa de Labán y comprendió cuánto duele mentir.',
      },
      {
        stage: '3. Desenlace y enseñanza de Dios',
        title: 'Perdón, cambio y nuevo nombre: Israel',
        text: 'Aunque Jacob cometió errores, Dios no lo abandonó. En el camino de regreso, Jacob luchó toda la noche buscando la bendición de Dios, recibió un nuevo nombre —Israel— y se reconcilió con su hermano Esaú con un abrazo.',
      },
    ],
    ageScenes: {
      bebes: [
        {
          stage: '1. El llamado o situación',
          title: 'Dos hermanos gemelos',
          text: 'Esaú y Jacob eran hermanos gemelos muy diferentes. Dios nos ama tal como somos.',
        },
        {
          stage: '2. La prueba de fe y decisión',
          title: 'Decir siempre la verdad',
          text: 'Jacob se equivocó al engañar a su papá y a su hermano. Cuando mentimos, otros se ponen tristes.',
        },
        {
          stage: '3. Desenlace y enseñanza de Dios',
          title: '¡Un abrazo de perdón!',
          text: 'Dios perdonó a Jacob y le dio un nombre nuevo: Israel. Al volver, Esaú y Jacob se dieron un gran abrazo.',
        },
      ],
      inicial: [
        {
          stage: '1. El llamado o situación',
          title: 'Un plato de sopa y un disfraz',
          text: 'Jacob y Esaú eran gemelos. Jacob usó un truco con sopa y un disfraz para quedarse con la bendición de Esaú, y su hermano se puso muy triste y enojado.',
        },
        {
          stage: '2. La prueba de fe y decisión',
          title: 'Tratar bien a los demás',
          text: 'Cuando Jacob tuvo que viajar lejos, él mismo fue engañado en su boda y aprendió que no debemos hacer a otros lo que no nos gusta que nos hagan.',
        },
        {
          stage: '3. Desenlace y enseñanza de Dios',
          title: 'Dios cambia el corazón y restaura',
          text: 'Dios habló con Jacob, cambió su nombre a Israel y ayudó a los dos hermanos a perdonarse y abrazarse otra vez.',
        },
      ],
      primaria_baja: [
        {
          stage: '1. El llamado o situación',
          title: 'Dos gemelos distintos (Génesis 25–28)',
          text: 'Isaac y Rebeca tuvieron a Esaú y Jacob. Aunque eran gemelos, tenían gustos distintos. Jacob dejó que la envidia lo llevara a engañar por un plato de sopa y con un disfraz.',
        },
        {
          stage: '2. La prueba de fe y decisión',
          title: 'La regla de oro (Lucas 6:31)',
          text: 'Al huir, Jacob usó una piedra como almohada y Dios le habló en un sueño recordándole que seguía con él. También trabajó duro con Labán y aprendió el valor de la honestidad.',
        },
        {
          stage: '3. Desenlace y enseñanza de Dios',
          title: 'Israel y la reconciliación',
          text: 'Dios cambió el nombre de Jacob a Israel. Al regresar a casa, Esaú corrió a perdonarlo: ¡Dios obra sus planes perfectos aun a través de personas imperfectas!',
        },
      ],
      primaria_alta: [
        {
          stage: '1. El llamado o situación',
          title: 'Envidia y engaño en la familia',
          text: 'En Génesis 25–28, Jacob deseaba tanto la bendición que recurrió a trucos y mentiras. Esas decisiones rompieron la paz familiar y lo obligaron a huir lejos de casa.',
        },
        {
          stage: '2. La prueba de fe y decisión',
          title: 'Aprender con humildad',
          text: 'Dios nunca dejó de acompañar a Jacob: le habló en el sueño de Betel y permitió que probara el dolor del engaño para transformar su corazón hacia la veracidad y el perdón.',
        },
        {
          stage: '3. Desenlace y enseñanza de Dios',
          title: 'De engañador a Israel',
          text: 'Tras luchar toda la noche por una bendición genuina, Jacob recibió el nombre de Israel y pudo reconciliarse con Esaú. Dios perdona y restaura nuestras relaciones.',
        },
      ],
      adolescentes: [
        {
          stage: '1. El llamado o situación',
          title: 'Planes perfectos en personas imperfectas',
          text: 'La historia de Jacob (Génesis 25–33) muestra que los atajos del engaño rompen la confianza familiar y traen consecuencias dolorosas a largo plazo.',
        },
        {
          stage: '2. La prueba de fe y decisión',
          title: 'Honestidad y reciprocidad (Lucas 6:31)',
          text: 'Cuando Labán engañó a Jacob, él experimentó en carne propia el peso de la deshonestidad. Dios usa los momentos incómodos —como la piedra como almohada en Betel— para llamar nuestra atención.',
        },
        {
          stage: '3. Desenlace y enseñanza de Dios',
          title: 'Identidad transformada y reconciliación',
          text: 'Al aferrarse a Dios toda la noche, Jacob recibió un nuevo nombre (Israel) y una actitud humilde. Dios no solo nos perdona: sana relaciones rotas cuando caminamos en verdad.',
        },
      ],
    },
    ageVerses: {
      bebes: { verse: 'Trata a todos con amor y verdad.', ref: 'Lucas 6:31' },
      inicial: { verse: 'Traten a los demás como quieren que los traten.', ref: 'Lucas 6:31' },
      primaria_baja: { verse: 'Y como queréis que hagan los hombres con vosotros, así también haced vosotros con ellos.', ref: 'Lucas 6:31' },
      primaria_alta: { verse: 'He aquí, yo estoy contigo, y te guardaré por dondequiera que fueres.', ref: 'Génesis 28:15' },
      adolescentes: { verse: 'No se dirá más tu nombre Jacob, sino Israel; porque has luchado con Dios y con los hombres, y has vencido.', ref: 'Génesis 32:28' },
    },
    prayerByAge: {
      bebes: 'Gracias, Dios, porque siempre me cuidas y me ayudas a querer a mi familia.',
      inicial: 'Gracias, Dios, por perdonarnos siempre. Ayúdame a decir la verdad y tratar bien a todos.',
      primaria_baja: 'Señor, limpia mi corazón de la envidia y las mentiras; ayúdame a perdonar y tratar a otros como quiero ser tratado.',
      primaria_alta: 'Padre, gracias porque no te rindes con nosotros aun cuando nos equivocamos. Restaura nuestras relaciones con paz.',
      adolescentes: 'Dios de gracia, transforma mi carácter con verdad y humildad, y ayúdame a dar pasos reales de reconciliación con quienes he herido.',
    },
    discernmentQuestions: [
      {
        question: '¿Qué enseñanza resume Lucas 6:31 sobre la historia de Jacob y Esaú?',
        options: [
          'Debemos tratar a los demás con el mismo amor y verdad con que queremos ser tratados',
          'Está bien usar disfraces para mentir si nadie nos ve',
          'La envidia ayuda a que los hermanos se lleven mejor',
        ],
        answer: 'Debemos tratar a los demás con el mismo amor y verdad con que queremos ser tratados',
        explanation: 'Cuando Jacob sufrió un engaño, comprendió cuánto lastiman las mentiras.',
      },
      {
        question: '¿Qué nombre nuevo le dio Dios a Jacob cuando transformó su vida?',
        options: [
          'Israel',
          'Faraón',
          'Goliat',
        ],
        answer: 'Israel',
        explanation: 'Dios cambió su nombre a Israel y restauró la paz entre Jacob y Esaú.',
      },
      {
        question: '¿Qué nos muestra Dios al acompañar a Jacob aun cuando cometió errores?',
        options: [
          'Que Dios nos perdona y puede restaurar nuestras relaciones cuando cambiamos de corazón',
          'Que los errores nunca importan ni traen tristeza',
          'Que es mejor huir para siempre de la familia',
        ],
        answer: 'Que Dios nos perdona y puede restaurar nuestras relaciones cuando cambiamos de corazón',
        explanation: 'Dios obra Sus planes perfectos incluso a través de personas imperfectas.',
      },
    ],
    dailyChallenge:
      'Dibuja un corazón y escribe 3 actitudes buenas que quieres cuidar hoy (honestidad, amor, perdón) y prepara o comparte algo rico en familia.',
    familyQuestion: '¿Qué nos hace únicos en nuestra familia y cómo podemos evitar comparar o sentir envidia entre nosotros?',
    level1Keywords: [
      { word: 'Honestidad', meaning: 'Decir siempre la verdad' },
      { word: 'Israel', meaning: 'El nuevo nombre de Jacob' },
      { word: 'Restauración', meaning: 'Volver a abrazar y perdonar' },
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
        text: 'José era muy amado por su padre Jacob, quien le regaló una túnica de muchos colores. Pero sus once hermanos sintieron celos profundos, lo arrojaron a un pozo y lo vendieron como esclavo hacia Egipto.',
      },
      {
        stage: '2. La prueba de fe y decisión',
        title: 'Integridad y fidelidad en Egipto',
        text: 'En Egipto, José fue acusado injustamente en casa de Potifar y terminó en prisión. Aun allí, el Señor estaba con José (Génesis 39:2). Con la sabiduría que Dios le dio, interpretó los sueños del faraón y almacenó alimento durante siete años de abundancia.',
      },
      {
        stage: '3. Desenlace y enseñanza de Dios',
        title: 'El poder del perdón real',
        text: 'Años después llegaron sus hermanos buscando comida. José tenía todo el poder para vengarse, pero eligió perdonarlos, abrazar a su padre y cuidarlos. Reconoció que Dios puede transformar incluso las heridas en un bien mayor.',
      },
    ],
    ageScenes: {
      bebes: [
        {
          stage: '1. El llamado o situación',
          title: 'Una túnica de colores',
          text: 'El papá de José le regaló un abrigo lleno de colores bonitos. Sus hermanos se enojaron y lo enviaron lejos a Egipto.',
        },
        {
          stage: '2. La prueba de fe y decisión',
          title: 'Dios ayudó a José siempre',
          text: 'Aunque José estuvo triste en una cárcel, Dios nunca lo olvidó y lo puso a cuidar la comida de todo el país.',
        },
        {
          stage: '3. Desenlace y enseñanza de Dios',
          title: '¡José perdonó a sus hermanos!',
          text: 'Cuando sus hermanos llegaron con hambre, José compartió la comida y los perdonó. ¡Dios convierte lo malo en bueno!',
        },
      ],
      inicial: [
        {
          stage: '1. El llamado o situación',
          title: 'Celos en casa y viaje a Egipto',
          text: 'José tenía once hermanos que sintieron celos de su túnica de colores. Lo vendieron como esclavo y mintieron a su papá diciendo que José se había perdido.',
        },
        {
          stage: '2. La prueba de fe y decisión',
          title: 'Dios nunca nos olvida',
          text: 'En Egipto, José trabajó con honestidad en casa de Potifar y en la prisión. Dios le ayudó a entender los sueños del faraón: vendrían siete años con mucha comida y siete años sin comida.',
        },
        {
          stage: '3. Desenlace y enseñanza de Dios',
          title: 'Perdonar aunque nos lastimen',
          text: 'Al llegar sus hermanos con hambre, José eligió no castigarlos sino abrazarlos y decir: «Dios usó esto para bien» (Romanos 8:28).',
        },
      ],
      primaria_baja: [
        {
          stage: '1. El llamado o situación',
          title: 'Del abrigo de colores al pozo (Génesis 37)',
          text: 'Los hermanos de José dejaron que los celos crecieran hasta venderlo como esclavo. Aunque parecía un desastre, Dios tenía un plan maravilloso.',
        },
        {
          stage: '2. La prueba de fe y decisión',
          title: 'Integridad en los años difíciles',
          text: 'En casa de Potifar y durante su prisión injusta, José eligió hacer lo correcto y confió en Dios. Al interpretar el sueño del faraón, salvó a toda la región de una gran hambruna.',
        },
        {
          stage: '3. Desenlace y enseñanza de Dios',
          title: 'Como un copo de nieve de papel',
          text: 'Igual que los cortes en un papel doblado forman un hermoso copo de nieve, Dios usó las dificultades de José para salvar vidas y reunir a su familia con perdón.',
        },
      ],
      primaria_alta: [
        {
          stage: '1. El llamado o situación',
          title: 'Traición familiar e injusticia',
          text: 'En Génesis 37–45, José sufrió el rechazo de sus hermanos y una acusación falsa que lo llevó a la cárcel por varios años. Pero nunca dejó que la amargura gobernara su corazón.',
        },
        {
          stage: '2. La prueba de fe y decisión',
          title: 'El Señor estaba con José (Génesis 39:2)',
          text: 'En cada etapa —la casa de Potifar, la prisión y el palacio—, Dios estuvo con él dándole sabiduría y favor para resistir la tentación y servir con fidelidad.',
        },
        {
          stage: '3. Desenlace y enseñanza de Dios',
          title: 'Un plan mayor (Génesis 50:20)',
          text: 'Cuando pudo vengarse, José eligió el perdón verdadero (Efesios 4:32) y comprendió que Dios transforma incluso el mal en bien para salvar muchas vidas.',
        },
      ],
      adolescentes: [
        {
          stage: '1. El llamado o situación',
          title: 'La adversidad nos prepara (1 Pedro 5:10)',
          text: 'Traicionado por sus hermanos (Génesis 37), vendido como esclavo y encarcelado injustamente (Génesis 39–40), José vivió pruebas extremas que forjaron humildad, compasión y liderazgo.',
        },
        {
          stage: '2. La prueba de fe y decisión',
          title: 'El Señor estaba con José (Génesis 39:2)',
          text: 'Cinco realidades sostuvieron a José: prosperó en integridad, venció la tentación, fue fiel en prisión, interpretó los sueños del faraón y preparó a Egipto para la hambruna.',
        },
        {
          stage: '3. Desenlace y enseñanza de Dios',
          title: 'Soberanía y perdón radical (Génesis 50:20)',
          text: 'En vez de venganza, José reflejó el corazón de Cristo (Mateo 6:14; Efesios 4:32): «Vosotros pensasteis mal contra mí, mas Dios lo encaminó a bien, para hacer que mucha gente se mantuviera con vida».',
        },
      ],
    },
    ageVerses: {
      bebes: { verse: 'Dios convierte lo malo en bien.', ref: 'Romanos 8:28' },
      inicial: { verse: 'Dios ayuda para bien a los que lo aman.', ref: 'Romanos 8:28' },
      primaria_baja: { verse: 'El Señor estaba con José.', ref: 'Génesis 39:2' },
      primaria_alta: { verse: 'Sed bondadosos y misericordiosos unos con otros, perdonándoos unos a otros.', ref: 'Efesios 4:32' },
      adolescentes: { verse: 'Vosotros pensasteis mal contra mí, pero Dios lo encaminó a bien, para hacer que mucha gente se mantuviera con vida.', ref: 'Génesis 50:20' },
    },
    prayerByAge: {
      bebes: 'Gracias, Dios, porque nunca me olvidas y me ayudas a compartir y querer.',
      inicial: 'Señor, ayúdame a perdonar a los demás y gracias por transformar siempre las cosas para bien.',
      primaria_baja: 'Dios bueno, cuando alguien me lastima, ayúdame a no guardar rencor y a recordar que Tú estás conmigo.',
      primaria_alta: 'Padre, gracias porque aun en los días difíciles Tú tienes un plan. Dame un corazón íntegro y dispuesto a perdonar.',
      adolescentes: 'Señor, en medio de cualquier prueba recuérdame que Tú estás conmigo (Génesis 39:2). Ayúdame a perdonar como Cristo me perdonó.',
    },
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
      'Haz una túnica colorida o un copo de nieve de papel doblado y recuerda una ocasión en que Dios transformó un mal día en algo bueno; elige perdonar hoy.',
    familyQuestion: '¿Por qué perdonar requiere más valentía que responder con enojo?',
    level1Keywords: [
      { word: 'Integridad', meaning: 'Hacer el bien aunque sea injusto' },
      { word: 'Perdón', meaning: 'Soltar la venganza' },
      { word: 'Propósito', meaning: 'Dios transforma el mal en bien' },
    ],
  },
  {
    id: 'baby_moses',
    title: 'El Bebé Moisés',
    scene: 'baby_moses',
    color: '#0ea5e9',
    shortVerse: 'Por la fe los padres de Moisés lo escondieron durante tres meses después que nació, porque vieron que no era un niño cualquiera, y no temieron el edicto del rey.',
    verseRef: 'Hebreos 11:23',
    scenes: [
      {
        stage: '1. El llamado o situación',
        title: 'Un bebé especial en tiempos difíciles',
        text: 'Habían pasado cientos de años desde José y un nuevo faraón esclavizó a los israelitas y ordenó dañar a los bebés varones. Cuando nació Moisés, sus padres vieron que era un niño especial y lo escondieron con valentía durante tres meses.',
      },
      {
        stage: '2. La prueba de fe y decisión',
        title: 'Una canasta entre los juncos del río Nilo',
        text: 'Cuando ya no podían esconderlo más, su mamá Jocabed tejió una canasta, la impermeabilizó con alquitrán para que flotara y lo puso suavemente entre las cañas del Nilo, confiando en Dios. Su hermana mayor, Miriam, vigiló de lejos.',
      },
      {
        stage: '3. Desenlace y enseñanza de Dios',
        title: 'La providencia de Dios en acción',
        text: 'La hija del faraón encontró la canasta, tuvo compasión y adoptó al niño llamándolo Moisés («lo saqué del agua»). Miriam corrió con valentía y ofreció buscar a una mujer israelita, ¡y así la propia mamá de Moisés pudo cuidarlo! Dios siempre vela por nosotros.',
      },
    ],
    ageScenes: {
      bebes: [
        {
          stage: '1. El llamado o situación',
          title: 'El bebé Moisés escondido con amor',
          text: 'El bebé Moisés era un niño muy especial. Los egipcios querían lastimar a los niños hebreos, así que sus papás lo escondieron con mucho cuidado.',
        },
        {
          stage: '2. La prueba de fe y decisión',
          title: 'Un barquito de canasta en el río',
          text: 'Cuando creció un poquito, su mamá lo puso en una canasta suave en la orilla del río. Su hermana se quedó cerquita para cuidarlo.',
        },
        {
          stage: '3. Desenlace y enseñanza de Dios',
          title: 'Dios protege a Moisés',
          text: 'La hija del faraón vio al bebé, lo cuidó como suyo y pidió a la propia mamá de Moisés que lo atendiera. ¡Dios tenía grandes planes para él!',
        },
      ],
      inicial: [
        {
          stage: '1. El llamado o situación',
          title: 'Una familia que protege con fe',
          text: 'Un rey malo llamado faraón ordenó dañar a los bebés de Israel. Pero Jocabed y Amram confiaron en Dios y escondieron a su bebé Moisés.',
        },
        {
          stage: '2. La prueba de fe y decisión',
          title: 'La canasta flotante',
          text: 'Su mamá cubrió una canasta para que no entrara agua y la puso entre las cañas del río. Su hermana Miriam cuidaba sin quitar la vista.',
        },
        {
          stage: '3. Desenlace y enseñanza de Dios',
          title: '¡Lo saqué del agua!',
          text: 'La princesa encontró la canasta y llamó al bebé Moisés. Miriam llamó a su mamá para cuidarlo. ¡Él cuida de ustedes (1 Pedro 5:7)!',
        },
      ],
      primaria_baja: [
        {
          stage: '1. El llamado o situación',
          title: 'Cuando Egipto olvidó a José',
          text: 'Casi 400 años después de José, un nuevo faraón trató mal al pueblo de Dios y dio una orden terrible contra los bebés varones.',
        },
        {
          stage: '2. La prueba de fe y decisión',
          title: 'Fe valiente junto al río Nilo',
          text: 'Jocabed escondió a Moisés tres meses. Luego preparó una canasta impermeable entre los juncos mientras Miriam vigilaba cómo Dios lo cuidaba.',
        },
        {
          stage: '3. Desenlace y enseñanza de Dios',
          title: 'Nada es casualidad para Dios',
          text: 'La hija del faraón encontró a Moisés, sintió compasión y lo adoptó. Miriam actuó rápido y logró que la misma Jocabed cuidara a su hijo. ¡Podemos confiar en el cuidado de Dios!',
        },
      ],
      primaria_alta: [
        {
          stage: '1. El llamado o situación',
          title: 'La fidelidad de Dios frente al miedo',
          text: 'Aunque el faraón oprimía a Israel para detener su crecimiento (Éxodo 1:12), Dios seguía cumpliendo la promesa que había hecho a Abraham.',
        },
        {
          stage: '2. La prueba de fe y decisión',
          title: 'Soltar en las manos de Dios',
          text: 'Poner a Moisés en una canasta sobre el Nilo (Éxodo 2:3) exigió una fe inmensa. Sus padres decidieron confiar en la protección divina más que en el miedo al rey.',
        },
        {
          stage: '3. Desenlace y enseñanza de Dios',
          title: 'Providencia y propósito',
          text: 'Que la hija del faraón llegara justo en ese momento no fue suerte: fue la providencia de Dios. Incluso en tiempos difíciles, Él prepara a las personas para Su propósito.',
        },
      ],
      adolescentes: [
        {
          stage: '1. El llamado o situación',
          title: 'Recordar lo que Dios ha hecho (Éxodo 1:9–12)',
          text: 'El nuevo Egipto olvidó la bendición que recibió por medio de José y oprimió a Israel. Aun así, cuanto más los afligían, más se multiplicaban: la fidelidad de Dios nunca falla.',
        },
        {
          stage: '2. La prueba de fe y decisión',
          title: 'Dejar ir y confiar (Éxodo 2:3 · Hebreos 11:23)',
          text: 'Esconder a Moisés y dejarlo en la canasta no fue rendirse, sino entregar lo más valioso a Dios sin temer el edicto del rey.',
        },
        {
          stage: '3. Desenlace y enseñanza de Dios',
          title: 'La providencia de Dios en nuestra vida (Éxodo 2:5)',
          text: 'Dios usó el lugar más inesperado —el palacio del faraón— y la valentía de Miriam para salvar y formar al futuro libertador. En salud, presiones o incertidumbre, nada escapa al control de Dios.',
        },
      ],
    },
    ageVerses: {
      bebes: { verse: 'Dios siempre te cuida y protege.', ref: '1 Pedro 5:7' },
      inicial: { verse: 'Él cuida de ustedes.', ref: '1 Pedro 5:7' },
      primaria_baja: { verse: 'Por la fe los padres de Moisés lo escondieron tres meses.', ref: 'Hebreos 11:23' },
      primaria_alta: { verse: 'Por la fe los padres de Moisés lo escondieron tres meses, y no temieron el edicto del rey.', ref: 'Hebreos 11:23' },
      adolescentes: { verse: 'Por la fe los padres de Moisés lo escondieron durante tres meses después que nació, porque vieron que no era un niño cualquiera, y no temieron el edicto del rey.', ref: 'Hebreos 11:23' },
    },
    prayerByAge: {
      bebes: 'Gracias, Dios, por la forma tan bonita en que me proteges y me cuidas.',
      inicial: 'Señor, gracias por mi familia y porque Tú siempre velas por mí.',
      primaria_baja: 'Padre, ayúdame a confiar en Ti cuando tengo miedo y a cuidar bien de mi familia.',
      primaria_alta: 'Dios fiel, recuérdame lo que has hecho en mi vida para confiar en Tu providencia cada día.',
      adolescentes: 'Señor, dame la fe de Jocabed para soltar mis preocupaciones en Tus manos, sabiendo que Tú siempre tienes el control.',
    },
    discernmentQuestions: [
      {
        question: '¿Qué hizo la mamá de Moisés cuando ya no pudo esconderlo en casa?',
        options: [
          'Lo puso en una canasta flotante confiando en Dios',
          'Lo dejó solo sin cuidado',
          'Obedeció el miedo del rey',
        ],
        answer: 'Lo puso en una canasta flotante confiando en Dios',
        explanation: 'Jocabed actuó con fe y valentía, dejando a Moisés al cuidado de Dios (Hebreos 11:23).',
      },
      {
        question: '¿Quién vigiló la canasta entre los juncos y habló con la hija del faraón?',
        options: [
          'Miriam, la hermana mayor de Moisés',
          'Un soldado del faraón',
          'Un comerciante viajero',
        ],
        answer: 'Miriam, la hermana mayor de Moisés',
        explanation: 'Miriam cuidó con amor a su hermano y consiguió que su propia mamá lo cuidara.',
      },
      {
        question: '¿Qué significa la palabra «providencia» en esta historia?',
        options: [
          'Que nada es casualidad: Dios dirige y cuida Su plan',
          'Que solo dependemos de la suerte',
          'Que debemos olvidarnos de lo que Dios hizo antes',
        ],
        answer: 'Que nada es casualidad: Dios dirige y cuida Su plan',
        explanation: 'Dios usó el río y hasta el palacio del faraón para proteger al futuro libertador de Israel.',
      },
    ],
    dailyChallenge:
      'Haz un experimento de «¿Se hunde o flota?» con objetos seguros en agua (o teje una canastita de papel) y da gracias a Dios por 3 formas en que te protege.',
    familyQuestion: '¿De qué manera podemos recordar hoy lo que Dios ya ha hecho por nuestra familia para confiar en Él mañana?',
    level1Keywords: [
      { word: 'Protección', meaning: 'Dios vela por nosotros' },
      { word: 'Fe', meaning: 'Confiar aun cuando da miedo' },
      { word: 'Providencia', meaning: 'Dios siempre tiene el control' },
    ],
  },
  {
    id: 'burning_bush',
    title: 'Moisés y la Zarza Ardiente',
    scene: 'burning_bush',
    color: '#f97316',
    shortVerse: 'Dios le dijo a Moisés: «Yo soy el que soy». Y dijo: Di esto a los hijos de Israel: Yo soy me ha enviado a vosotros.',
    verseRef: 'Éxodo 3:14',
    scenes: [
      {
        stage: '1. El llamado o situación',
        title: 'Un encuentro en el desierto',
        text: 'Moisés cuidaba ovejas en Madián como cualquier otro día cuando vio algo asombroso: un arbusto ardía en llamas, pero no se consumía. Desde la zarza, Dios lo llamó por su nombre y le pidió quitarse las sandalias porque estaba en tierra santa.',
      },
      {
        stage: '2. La prueba de fe y decisión',
        title: 'Dudas, excusas y señales de Dios',
        text: 'Dios le dio la misión de volver a Egipto para rescatar a su pueblo. Moisés tuvo miedo y puso excusas: «¿Quién soy yo?», «No sé qué decir», «No me creerán», «No hablo bien». Dios le prometió: «Yo estaré contigo», convirtió su vara en serpiente y sanó su mano, y envió a su hermano Aarón para ayudarlo.',
      },
      {
        stage: '3. Desenlace y enseñanza de Dios',
        title: 'El gran «Yo Soy» nos equipa',
        text: 'Aun sintiéndose pequeño, Moisés obedeció y volvió a Egipto. Dios da segundas oportunidades, habla en momentos cotidianos y nos invita a ser parte de su plan redentor sin excusas porque Él siempre va con nosotros.',
      },
    ],
    ageScenes: {
      bebes: [
        {
          stage: '1. El llamado o situación',
          title: 'Un arbusto con luz',
          text: 'Moisés cuidaba ovejitas y vio un arbusto en llamas que no se quemaba. ¡Dios le habló desde allí!',
        },
        {
          stage: '2. La prueba de fe y decisión',
          title: 'Dios siempre está conmigo',
          text: 'Dios le pidió a Moisés ayudar a su pueblo. Moisés tuvo miedo, pero Dios le dijo: «No temas, yo estoy contigo».',
        },
        {
          stage: '3. Desenlace y enseñanza de Dios',
          title: 'Moisés escuchó y fue',
          text: 'Moisés obedeció a Dios y caminó feliz hacia Egipto porque Dios nunca nos deja solos.',
        },
      ],
      inicial: [
        {
          stage: '1. El llamado o situación',
          title: '¡Quítate las sandalias!',
          text: 'Mientras cuidaba ovejas, Moisés vio una zarza con fuego que no se quemaba. Dios le habló y le pidió quitarse las sandalias porque era tierra santa.',
        },
        {
          stage: '2. La prueba de fe y decisión',
          title: 'Dios da poder y ayuda',
          text: 'Moisés sintió miedo de ir ante el faraón, pero Dios le dio señales asombrosas: su vara se volvió serpiente y luego vara, su mano sanó, y su hermano Aarón lo acompañó.',
        },
        {
          stage: '3. Desenlace y enseñanza de Dios',
          title: 'Obedecer sin excusas',
          text: 'Aunque Moisés había cometido errores antes, Dios le dio una segunda oportunidad y lo equipó para obedecer con valentía.',
        },
      ],
      primaria_baja: [
        {
          stage: '1. El llamado o situación',
          title: 'De príncipe fugitivo a pastor',
          text: 'Después de huir de Egipto (Éxodo 2:11–4:31), Moisés pasó cuarenta años cuidando ovejas en Madián. Un día ordinario, Dios llamó su atención con una zarza ardiente que no se consumía.',
        },
        {
          stage: '2. La prueba de fe y decisión',
          title: 'Las excusas de Moisés',
          text: 'Moisés preguntó «¿Quién soy yo?» y dijo que no sabía hablar bien. Pero Dios le respondió con paciencia: «Yo soy el que soy», le mostró tres señales y mandó a Aarón como su ayudante.',
        },
        {
          stage: '3. Desenlace y enseñanza de Dios',
          title: 'Dios nos da segundas oportunidades',
          text: 'Dios no busca personas perfectas, sino corazones dispuestos. Cuando obedecemos sin excusas, Dios nos equipa y nos da fuerzas para cumplir su misión.',
        },
      ],
      primaria_alta: [
        {
          stage: '1. El llamado o situación',
          title: 'Dios habla en lo cotidiano (Éxodo 3:1–5)',
          text: 'En un día normal de pastoreo, Dios se reveló como santo y compasivo: oyó el clamor de su pueblo en Egipto y pidió a Moisés quitarse las sandalias ante Su santidad.',
        },
        {
          stage: '2. La prueba de fe y decisión',
          title: 'Confiar en «Yo Soy» sobre nuestras dudas',
          text: 'Ante las cuatro excusas de Moisés («no soy suficiente», «no sé qué decir», «no me creerán», «no hablo bien»), Dios respondió con Su presencia («Yo estaré contigo»), Su poder en la vara y el apoyo de Aarón.',
        },
        {
          stage: '3. Desenlace y enseñanza de Dios',
          title: 'Parte del plan de Dios',
          text: 'Dios podía rescatar a Israel solo, pero eligió invitar a Moisés a participar en su plan redentor. Hoy también nos llama a servir con alegría y sin excusas.',
        },
      ],
      adolescentes: [
        {
          stage: '1. El llamado o situación',
          title: 'Dios habla en momentos cotidianos (Éxodo 3:1–5)',
          text: 'Como a Gedeón, Abraham, Elías, Pedro o Mateo, Dios alcanzó a Moisés en su rutina diaria. La zarza ardiente revela el carácter de Dios: santo (tierra santa), inmutable («Yo soy el que soy», Hebreos 13:8) y compasivo (Éxodo 3:7).',
        },
        {
          stage: '2. La prueba de fe y decisión',
          title: 'No responder con excusas (Éxodo 4:1–12)',
          text: 'Moisés dudó cuatro veces de su capacidad («¿Quién soy yo?», «no sé qué decir», «no me creerán», «no hablo bien»). Dios no exaltó a Moisés; se reveló a Sí mismo: «Yo estaré contigo» y «Yo enseñaré qué decir», proveyendo además a Aarón.',
        },
        {
          stage: '3. Desenlace y enseñanza de Dios',
          title: 'Asociarnos al plan redentor de Dios (Éxodo 3:10)',
          text: 'Dios no necesitaba a Moisés para liberar a Israel, pero lo invitó por gracia a ser parte de Su plan redentor. Del mismo modo, responder al llamado de Dios con disposición es un privilegio que transforma nuestra vida.',
        },
      ],
    },
    ageVerses: {
      bebes: { verse: 'Dios siempre está conmigo.', ref: 'Éxodo 3:12' },
      inicial: { verse: 'Hagan todo sin quejarse ni discutir.', ref: 'Filipenses 2:14–16' },
      primaria_baja: { verse: 'Ve, porque yo estaré contigo.', ref: 'Éxodo 3:12' },
      primaria_alta: { verse: 'Dios le dijo a Moisés: «Yo soy el que soy».', ref: 'Éxodo 3:14' },
      adolescentes: { verse: 'Dios le dijo a Moisés: «Yo soy el que soy». Y dijo: Di esto a los hijos de Israel: Yo soy me ha enviado a vosotros.', ref: 'Éxodo 3:14' },
    },
    prayerByAge: {
      bebes: 'Gracias, Dios, porque siempre estás conmigo y me cuidas.',
      inicial: 'Señor, ayúdame a obedecerte sin excusas y hacer lo que me pidas. Gracias por estar siempre conmigo.',
      primaria_baja: 'Dios bueno, gracias porque me das segundas oportunidades y fuerzas para hacer lo correcto.',
      primaria_alta: 'Padre santo, enséñame a escuchar tu voz en lo cotidiano y a responder con valentía en lugar de excusas.',
      adolescentes: 'Señor «Yo Soy», ayúdame a conocer tu carácter santo y compasivo, dejar atrás mis excusas y decir «sí» a tu plan redentor.',
    },
    discernmentQuestions: [
      {
        question: '¿Qué reveló Dios sobre su carácter cuando habló desde la zarza ardiente?',
        options: [
          'Que es santo, inmutable («Yo Soy») y compasivo con el sufrimiento de su pueblo',
          'Que solo escucha a las personas perfectas que nunca se equivocan',
          'Que solo habla dentro de grandes palacios',
        ],
        answer: 'Que es santo, inmutable («Yo Soy») y compasivo con el sufrimiento de su pueblo',
        explanation: 'Éxodo 3:5–14 muestra la santidad, fidelidad eterna y compasión de Dios.',
      },
      {
        question: 'Cuando Moisés respondió con excusas («¿Quién soy yo?», «no hablo bien»), ¿qué le prometió Dios?',
        options: [
          'Que Él estaría con Moisés, le daría señales y enviaría a Aarón como ayudante',
          'Que buscaría inmediatamente a un rey famoso de Egipto',
          'Que Moisés tendría que resolverlo completamente solo',
        ],
        answer: 'Que Él estaría con Moisés, le daría señales y enviaría a Aarón como ayudante',
        explanation: 'Dios nos equipa con Su presencia y ayuda cuando obedecemos su llamado.',
      },
      {
        question: '¿Por qué le pidió Dios a Moisés que se quitara las sandalias?',
        options: [
          'Por respeto y reverencia, porque la presencia de Dios hacía ese lugar tierra santa',
          'Porque sus sandalias estaban mojadas por el mar',
          'Para correr más rápido detrás de las ovejas',
        ],
        answer: 'Por respeto y reverencia, porque la presencia de Dios hacía ese lugar tierra santa',
        explanation: 'La santidad de Dios merece nuestro máximo respeto y atención.',
      },
    ],
    dailyChallenge:
      'Haz una pausa hoy en tu rutina diaria y da un paso de servicio o ayuda en casa sin poner excusas, confiando en que Dios va contigo.',
    familyQuestion: '¿Qué excusas solemos poner cuando sabemos que debemos hacer algo bueno, y cómo podemos responder con disposición?',
    level1Keywords: [
      { word: 'Tierra santa', meaning: 'Lugar donde está Dios' },
      { word: 'Yo Soy', meaning: 'Dios eterno e inmutable' },
      { word: 'Sin excusas', meaning: 'Obedecer confiando en Dios' },
    ],
  },
  {
    id: 'plagues',
    title: 'Las Plagas de Egipto',
    scene: 'plagues',
    color: '#ef4444',
    shortVerse: 'La sangre os será por señal en las casas donde estéis; y veré la sangre y pasaré de vosotros.',
    verseRef: 'Éxodo 12:13',
    scenes: [
      {
        stage: '1. El llamado o situación',
        title: 'El pueblo esclavo y un faraón terco',
        text: 'Dios envió a Moisés y Aarón a pedirle al faraón que dejara libre a su pueblo. Pero el faraón endureció su corazón y respondió: «¡No! No dejaré ir a los israelitas».',
      },
      {
        stage: '2. La prueba de fe y decisión',
        title: 'Diez señales del poder de Dios',
        text: 'Para mostrar que Él es el único Dios verdadero, envió diez plagas: el río en sangre, ranas, mosquitos, moscas, ganado enfermo, abscesos, granizo, langostas y oscuridad total. Cada vez, el faraón volvía a endurecer su corazón.',
      },
      {
        stage: '3. Desenlace y enseñanza de Dios',
        title: 'La Pascua y la libertad',
        text: 'En la última plaga, Dios protegió a todas las familias que obedecieron y marcaron los postes de su puerta con la sangre del cordero. Esa noche, el faraón finalmente los dejó salir libres hacia la libertad.',
      },
    ],
    ageScenes: {
      bebes: [
        {
          stage: '1. El llamado o situación',
          title: 'Moisés pide libertad',
          text: 'Dios mandó a Moisés a ayudar al pueblo. El faraón dijo «¡No!» y no quiso escuchar a Dios.',
        },
        {
          stage: '2. La prueba de fe y decisión',
          title: 'El río, ranas y bichos',
          text: 'El agua del río se puso roja y llegaron ranas, moscas y una noche muy oscura. Dios cuidaba siempre a su pueblo.',
        },
        {
          stage: '3. Desenlace y enseñanza de Dios',
          title: '¡Una puerta segura y libertad!',
          text: 'Las familias que obedecieron a Dios pintaron su puerta y estuvieron a salvo. ¡Al fin el faraón los dejó ir!',
        },
      ],
      inicial: [
        {
          stage: '1. El llamado o situación',
          title: 'Un corazón duro en Egipto',
          text: 'Los israelitas estaban muy tristes siendo esclavos. Dios envió a Moisés para decirle al faraón: «Deja ir a mi pueblo», pero el faraón endureció su corazón y dijo que no.',
        },
        {
          stage: '2. La prueba de fe y decisión',
          title: 'Ranas, mosquitos y oscuridad',
          text: 'Dios envió cosas muy difíciles a Egipto: el río se volvió sangre, saltaron ranas por todas partes, llegaron insectos, enfermó el ganado y hubo oscuridad por tres días.',
        },
        {
          stage: '3. Desenlace y enseñanza de Dios',
          title: 'Dios protege al que obedece',
          text: 'Solo quienes obedecieron y pusieron la señal en los postes de sus puertas estuvieron a salvo. Triste por no escuchar, el faraón dijo: «Vayan, son libres».',
        },
      ],
      primaria_baja: [
        {
          stage: '1. El llamado o situación',
          title: 'Moisés se presenta ante el faraón',
          text: 'Dios llamó a Moisés para rescatar a Israel. Al llegar al palacio, el faraón se creyó más poderoso que Dios y endureció su corazón una y otra vez.',
        },
        {
          stage: '2. La prueba de fe y decisión',
          title: 'Las diez plagas de Egipto',
          text: 'El agua se convirtió en sangre, aparecieron ranas, mosquitos, moscas, enfermedad en el ganado, abscesos, granizo, langostas y tres días de oscuridad. Aun así, el faraón solo obedecía a medias.',
        },
        {
          stage: '3. Desenlace y enseñanza de Dios',
          title: 'Corazón blando y liberación',
          text: 'En la Pascua, cada familia obediente aplicó la sangre del cordero en su puerta y fue protegida. Dios demostró que Su poder y Su misericordia son más grandes que cualquier rey.',
        },
      ],
      primaria_alta: [
        {
          stage: '1. El llamado o situación',
          title: '¿Quién tiene el verdadero poder?',
          text: 'En Éxodo 7–12, Egipto adoraba muchos ídolos y esclavizaba a Israel. Moisés llevó el mandato de Dios: «Deja ir a mi pueblo para que me sirva», pero el faraón eligió la soberbia.',
        },
        {
          stage: '2. La prueba de fe y decisión',
          title: 'Soberanía de Dios en las 10 plagas',
          text: 'Cada plaga —agua en sangre, ranas, mosquitos, moscas, ganado, abscesos, granizo, langostas, oscuridad y primogénitos— mostró que solo el Señor gobierna toda la creación.',
        },
        {
          stage: '3. Desenlace y enseñanza de Dios',
          title: 'La señal del cordero pascual',
          text: 'La Pascua salvó a quienes confiaron en la palabra de Dios. Además, el cordero sin defecto anunció a Jesús, quien nos libera del pecado cuando mantenemos un corazón humilde y obediente.',
        },
      ],
      adolescentes: [
        {
          stage: '1. El llamado o situación',
          title: 'Soberanía sobre la oposición (Éxodo 9:16)',
          text: 'Las diez plagas no fueron eventos aislados: desmantelaron el orgullo del faraón y demostraron que la soberanía de Dios prevalece incluso ante la terquedad humana.',
        },
        {
          stage: '2. La prueba de fe y decisión',
          title: 'El peligro de un corazón endurecido (Éxodo 9:34–35)',
          text: 'Ver el poder de Dios no basta si el corazón se cierra en orgullo, rencor o excusas. El faraón intentó negociar obediencia parcial, pero Dios nos llama a una entrega íntegra.',
        },
        {
          stage: '3. Desenlace y enseñanza de Dios',
          title: 'El Cordero de la Pascua (Éxodo 12:13)',
          text: 'La sangre del cordero en los dinteles protegió del juicio y señaló hacia Cristo, «nuestro Cordero Pascual» (1 Corintios 5:7), quien nos rescata definitivamente cuando obedecemos por fe.',
        },
      ],
    },
    ageVerses: {
      bebes: { verse: 'Dios cuida y salva a su pueblo.', ref: 'Éxodo 12:13' },
      inicial: { verse: 'No endurezcan su corazón; escuchen la voz de Dios.', ref: 'Éxodo 8:1' },
      primaria_baja: { verse: 'Deja ir a mi pueblo para que me sirva.', ref: 'Éxodo 9:1' },
      primaria_alta: { verse: 'Para esto te he puesto: para mostrarte mi poder.', ref: 'Éxodo 9:16' },
      adolescentes: { verse: 'La sangre os será por señal en las casas donde estéis; y veré la sangre y pasaré de vosotros.', ref: 'Éxodo 12:13' },
    },
    prayerByAge: {
      bebes: 'Gracias, Dios, porque me proteges siempre y me quieres mucho.',
      inicial: 'Señor, dame un corazón suave para obedecerte y agradecerte cada día.',
      primaria_baja: 'Dios poderoso, ayúdame a no ser terco ni a obedecer a medias, sino a escucharte con alegría.',
      primaria_alta: 'Padre, guarda mi corazón humilde y dispuesto a obedecer tu Palabra con fe verdadera.',
      adolescentes: 'Señor, líbrame de la dureza de corazón y recuérdame confiar en tu soberanía y en el sacrificio de Jesús.',
    },
    discernmentQuestions: [
      {
        question: '¿Qué enseñanza ilustra la diferencia entre un corazón blando y un corazón duro como el del faraón?',
        options: [
          'Un corazón blando escucha y absorbe la verdad de Dios; uno duro la rechaza',
          'Un corazón duro es mejor para no sentir nunca nada',
          'No importa la actitud del corazón si hacemos ruido fuerte',
        ],
        answer: 'Un corazón blando escucha y absorbe la verdad de Dios; uno duro la rechaza',
        explanation: 'Como una esponja en agua, un corazón humilde se llena de Dios y obedece.',
      },
      {
        question: '¿A quién señala el cordero sin defecto de la Pascua en Éxodo 12?',
        options: [
          'A Jesús, el Cordero de Dios que nos salva y libera',
          'Al faraón de Egipto',
          'A las pirámides del desierto',
        ],
        answer: 'A Jesús, el Cordero de Dios que nos salva y libera',
        explanation: '1 Corintios 5:7 enseña que Cristo es nuestro Cordero Pascual.',
      },
      {
        question: '¿Por qué no funciona «obedecer a medias» como intentó el faraón?',
        options: [
          'Porque la obediencia verdadera confía y sigue toda la instrucción de Dios',
          'Porque es más fácil hacer siempre lo opuesto',
          'Porque Moisés no sabía contar hasta diez',
        ],
        answer: 'Porque la obediencia verdadera confía y sigue toda la instrucción de Dios',
        explanation: 'Obedecer completamente demuestra amor y respeto real por Dios.',
      },
    ],
    dailyChallenge:
      'Haz el experimento de la esponja y la piedra en casa: recuerda pedirle a Dios un corazón suave que aprenda y obedezca por completo hoy.',
    familyQuestion: '¿En qué momentos nos cuesta más mantener un corazón blando y obedecer a la primera?',
    level1Keywords: [
      { word: 'Corazón blando', meaning: 'Humilde y listo para obedecer' },
      { word: 'Soberanía', meaning: 'Dios gobierna toda la creación' },
      { word: 'Pascua', meaning: 'Señal que anuncia a Jesús' },
    ],
  },
  {
    id: 'red_sea',
    title: 'Moisés y el Mar Rojo',
    scene: 'red_sea',
    color: '#0ea5e9',
    shortVerse: 'El Señor peleará por ti, y solo tienes que estar en silencio.',
    verseRef: 'Éxodo 14:14',
    scenes: [
      {
        stage: '1. El llamado o situación',
        title: 'Atrapados entre el mar y el ejército',
        text: 'Después de que Dios liberó a los israelitas de Egipto, el faraón cambió de opinión y los persiguió con sus carros de guerra. El pueblo quedó acampado frente al Mar Rojo sin puente ni salida humana.',
      },
      {
        stage: '2. La prueba de fe y decisión',
        title: 'Firmeza frente al miedo',
        text: 'El pueblo tuvo mucho miedo, pero Moisés les dijo: «No teman. Dios nos protegerá». Luego obedeció a Dios y levantó su vara sobre el mar. Un viento fuerte dividió las aguas en dos paredes gigantes y secó el camino.',
      },
      {
        stage: '3. Desenlace y enseñanza de Dios',
        title: 'Camino seco y alabanza alegre',
        text: 'Todos cruzaron a salvo al otro lado por tierra firme, mientras el ejército del faraón quedó atrapado por las aguas al volver a su lugar. Moisés, María y todo el pueblo cantaron y alabaron a Dios por salvarlos.',
      },
    ],
    ageScenes: {
      bebes: [
        {
          stage: '1. El llamado o situación',
          title: 'Frente al gran Mar Rojo',
          text: 'El faraón cambió de opinión y corrió tras el pueblo de Dios. Moisés y la gente estaban junto al mar y tenían mucho miedo.',
        },
        {
          stage: '2. La prueba de fe y decisión',
          title: 'Moisés levanta su vara',
          text: 'Moisés dijo: «No temas, Dios nos protegerá». Levantó su vara y ¡splash!, las aguas se abrieron en un camino seco.',
        },
        {
          stage: '3. Desenlace y enseñanza de Dios',
          title: '¡Todos felices y a salvo!',
          text: 'El pueblo cruzó por el camino seco y alabó a Dios con mucha alegría porque los salvó.',
        },
      ],
      inicial: [
        {
          stage: '1. El llamado o situación',
          title: 'El faraón persigue al pueblo',
          text: 'Después de las diez plagas, el faraón dejó ir a los israelitas, pero luego cambió de opinión y los alcanzó junto al Mar Rojo. Todos quedaron asustados.',
        },
        {
          stage: '2. La prueba de fe y decisión',
          title: 'Dios abre un camino en el mar',
          text: 'Moisés dijo: «No teman, Dios nos protegerá». Al levantar su vara, un viento fuerte separó el agua y apareció un camino seco en el fondo del mar.',
        },
        {
          stage: '3. Desenlace y enseñanza de Dios',
          title: 'Canto e instrumentos de alabanza',
          text: 'El pueblo cruzó a salvo y las aguas detuvieron al ejército del faraón. Entonces Moisés, María y sus amigos cantaron y tocaron instrumentos para alabar a Dios.',
        },
      ],
      primaria_baja: [
        {
          stage: '1. El llamado o situación',
          title: 'Sin puente frente al Mar Rojo',
          text: 'El faraón envió sus carros rápidos detrás del pueblo recién liberado. Con el ejército atrás y el mar profundo al frente, parecía imposible escapar.',
        },
        {
          stage: '2. La prueba de fe y decisión',
          title: 'Un viento poderoso divide el agua',
          text: 'Moisés animó al pueblo a confiar: «No tengan miedo, Dios peleará por nosotros». El Ángel del Señor los protegió, un fuerte viento abrió el mar y todos caminaron sobre tierra seca.',
        },
        {
          stage: '3. Desenlace y enseñanza de Dios',
          title: 'Nada detiene el plan de Dios',
          text: 'Cuando el último israelita salió a salvo, las aguas volvieron a su sitio e impidieron el paso del faraón. Al otro lado, María y todo el pueblo alabaron a Dios con júbilo.',
        },
      ],
      primaria_alta: [
        {
          stage: '1. El llamado o situación',
          title: 'Una encrucijada imposible',
          text: 'En Éxodo 14, Israel salió libre de Egipto, pero el faraón arrepentido movilizó sus carros de guerra. Atrapados frente al Mar Rojo, los israelitas se llenaron de temor.',
        },
        {
          stage: '2. La prueba de fe y decisión',
          title: 'Fe obediente ante el peligro',
          text: 'Moisés les ordenó estar firmes y confiar en el Señor. Por obediencia, levantó su vara sobre el mar; Dios envió un viento recio que secó el lecho marino formando dos muros de agua.',
        },
        {
          stage: '3. Desenlace y enseñanza de Dios',
          title: 'Liberación total y adoración',
          text: 'Israel cruzó por tierra firme; los carros egipcios fallaron en el mar y quedaron derrotados cuando las aguas cerraron. En Éxodo 15, Moisés y Miriam guiaron al pueblo en un cántico de gratitud.',
        },
      ],
      adolescentes: [
        {
          stage: '1. El llamado o situación',
          title: 'Dios es fiel a su promesa (Éxodo 14:13)',
          text: 'Aunque acababan de presenciar las plagas en Egipto, los israelitas entraron en pánico frente a los carros egipcios. Moisés les recordó mantenerse firmes: las pruebas no anulan la fidelidad de Dios.',
        },
        {
          stage: '2. La prueba de fe y decisión',
          title: 'Ruta de escape y victoria (Éxodo 14:14–15)',
          text: 'Cuando no existe salida humana, Dios abre camino (Isaías 43:2). Esperar en Dios no es pasividad, sino humildad y fe que obedece: «El Señor peleará por ti, y solo tienes que estar en silencio».',
        },
        {
          stage: '3. Desenlace y enseñanza de Dios',
          title: '¡Alabanza por su salvación! (Éxodo 15)',
          text: 'Tras cruzar en seco, Moisés y Miriam celebraron con un cántico de liberación. Hoy también respondemos con gratitud y adoración sincera a la salvación que Dios nos da en Jesús.',
        },
      ],
    },
    ageVerses: {
      bebes: { verse: 'No temas. Dios nos protegerá.', ref: 'Éxodo 14:13' },
      inicial: { verse: 'No tengan miedo; Dios nos cuidará hoy.', ref: 'Éxodo 14:13' },
      primaria_baja: { verse: 'No temáis; estad firmes, y ved la salvación que Jehová hará hoy.', ref: 'Éxodo 14:13' },
      primaria_alta: { verse: 'El Señor peleará por ti, y solo tienes que estar en silencio.', ref: 'Éxodo 14:14' },
      adolescentes: { verse: 'El Señor peleará por ti, y solo tienes que estar en silencio.', ref: 'Éxodo 14:14' },
    },
    prayerByAge: {
      bebes: 'Gracias, Dios, por abrir un camino para cuidarme siempre y querer a mi familia.',
      inicial: 'Gracias, Dios, porque nada es imposible para Ti y siempre cuidas a tu pueblo.',
      primaria_baja: 'Señor, gracias por mantenerme a salvo y abrir caminos donde parecía imposible. Ayúdame a confiar sin miedo.',
      primaria_alta: 'Padre, cuando me sienta atrapado por un problema grande, recuérdame estar firme, obedecerte y darte gracias.',
      adolescentes: 'Señor, enséñame a guardar silencio confiado cuando mis fuerzas no alcanzan y a alabarte fielmente por tu salvación.',
    },
    discernmentQuestions: [
      {
        question: '¿Qué diferencia hubo entre la reacción del pueblo y la reacción de Moisés?',
        options: [
          'El pueblo miró solo el peligro; Moisés confió en la promesa y el poder de Dios',
          'Moisés era más rápido corriendo que todos los demás',
          'El pueblo no vio los carros detrás de ellos',
        ],
        answer: 'El pueblo miró solo el peligro; Moisés confió en la promesa y el poder de Dios',
        explanation: 'Nuestra paz crece cuando enfocamos la mente en Dios más que en el problema.',
      },
      {
        question: '¿Para qué Dios abrió el camino en el mar justo cuando no había salida humana?',
        options: [
          'Para mostrar que la salvación vino únicamente del poder de Dios',
          'Porque Dios se equivocó de mapa en el desierto',
          'Para que se rindieran y regresaran a Egipto',
        ],
        answer: 'Para mostrar que la salvación vino únicamente del poder de Dios',
        explanation: 'Las pruebas nos enseñan a depender de Dios en lugar de solo nuestras fuerzas.',
      },
      {
        question: '¿Qué hicieron Moisés, María y los israelitas al llegar a salvo al otro lado?',
        options: [
          'Cantaron, tocaron instrumentos y alabaron a Dios por salvarlos',
          'Se quejaron de tener arena en las sandalias',
          'Olvidaron lo que Dios había hecho ese mismo día',
        ],
        answer: 'Cantaron, tocaron instrumentos y alabaron a Dios por salvarlos',
        explanation: 'Siempre debemos responder a la fidelidad de Dios con gratitud y alabanza.',
      },
    ],
    dailyChallenge:
      'Escriban o dibujen en familia una situación difícil que hoy les preocupe, canten una alabanza juntos y oren diciendo Éxodo 14:14.',
    familyQuestion: '¿Qué nos ayuda a confiar y agradecer en vez de entrar en pánico cuando algo parece imposible?',
    level1Keywords: [
      { word: 'Firmeza', meaning: 'Confiar sin entrar en pánico' },
      { word: 'Camino', meaning: 'Dios abre paso en el mar' },
      { word: 'Alabanza', meaning: 'Agradecer por su salvación' },
    ],
  },
  {
    id: 'ten_commandments',
    title: 'Los Diez Mandamientos',
    scene: 'ten_commandments',
    color: '#6366f1',
    shortVerse: 'Así que la ley es santa, y el mandamiento es santo, justo y bueno.',
    verseRef: 'Romanos 7:12',
    scenes: [
      {
        stage: '1. El llamado o situación',
        title: 'Encuentro en el Monte Sinaí',
        text: 'Tres meses después de salir de Egipto, Israel llegó al Monte Sinaí. El pueblo se preparó lavando sus ropas y prometió obedecer a Dios. Con nube densa, truenos, relámpagos y sonido de trompeta, Dios mostró Su santidad.',
      },
      {
        stage: '2. La prueba de fe y decisión',
        title: 'Dos tablas escritas por Dios',
        text: 'Moisés subió a la montaña durante 40 días y 40 noches. Dios grabó con su dedo los Diez Mandamientos en dos tablas de piedra: los primeros cuatro nos guían para amar y honrar a Dios; los otros seis, para amar y respetar a los demás.',
      },
      {
        stage: '3. Desenlace y enseñanza de Dios',
        title: 'Reglas buenas que protegen y guían',
        text: 'Las leyes de Dios no existen para arruinar la alegría, sino para cuidarnos, mantenernos a salvo, enseñarnos el bien del mal y mostrarnos cuánto necesitamos la gracia de Jesús.',
      },
    ],
    ageScenes: {
      bebes: [
        {
          stage: '1. El llamado o situación',
          title: 'Moisés sube a la montaña',
          text: 'Moisés subió a una gran montaña para hablar con Dios. Estuvo allí 40 días y 40 noches.',
        },
        {
          stage: '2. La prueba de fe y decisión',
          title: 'Reglas de amor en piedra',
          text: 'Dios escribió diez reglas buenas en dos tablas de piedra para enseñar al pueblo qué está bien y qué está mal.',
        },
        {
          stage: '3. Desenlace y enseñanza de Dios',
          title: '¡Las reglas nos cuidan!',
          text: 'Igual que papá y mamá nos cuidan con reglas, Dios nos dio sus mandamientos para protegernos y mantenernos a salvo.',
        },
      ],
      inicial: [
        {
          stage: '1. El llamado o situación',
          title: 'Truenos en el Monte Sinaí',
          text: 'El pueblo lavó su ropa y esperó al pie del Monte Sinaí. Dios descendió con una gran nube, truenos y una trompeta fuerte para mostrar que es santo.',
        },
        {
          stage: '2. La prueba de fe y decisión',
          title: 'Diez reglas buenas de Dios',
          text: 'Dios dio 10 reglas fáciles de recordar: amar solo a Dios primero, respetar su nombre y su día, honrar a papá y mamá, no lastimar, no robar, decir siempre la verdad y no tener envidia.',
        },
        {
          stage: '3. Desenlace y enseñanza de Dios',
          title: 'Como un semáforo de seguridad',
          text: 'Así como los semáforos y las señales cuidan los carros en la calle, las reglas de Dios nos mantienen seguros y felices.',
        },
      ],
      primaria_baja: [
        {
          stage: '1. El llamado o situación',
          title: 'El pacto en el Sinaí (Éxodo 19–20)',
          text: 'Tres meses después de cruzar el Mar Rojo, Dios invitó a Israel a ser su pueblo especial. Todos prometieron escuchar y obedecer su voz.',
        },
        {
          stage: '2. La prueba de fe y decisión',
          title: 'Amor a Dios (1–4) y amor a otros (5–10)',
          text: 'Los primeros cuatro mandamientos enseñan a poner a Dios en primer lugar, sin ídolos, cuidando Su nombre y descansando en Su día. Los otros seis enseñan a honrar a los padres, cuidar la vida y el matrimonio, no robar, decir la verdad y dar gracias sin codiciar.',
        },
        {
          stage: '3. Desenlace y enseñanza de Dios',
          title: 'Un regalo de protección',
          text: 'Moisés recibió las tablas grabadas por el dedo de Dios (Éxodo 31:18). Sus leyes no son una carga: nos protegen y nos muestran cómo vivir en paz.',
        },
      ],
      primaria_alta: [
        {
          stage: '1. El llamado o situación',
          title: 'La santidad de Dios en el Sinaí',
          text: 'En Éxodo 19–20 y 24, Dios se manifestó en medio de fuego, nube y trompeta. La grandeza del momento recordó al pueblo que el Señor es santo y digno de reverencia.',
        },
        {
          stage: '2. La prueba de fe y decisión',
          title: 'Los Diez Mandamientos en equilibrio',
          text: 'Mandamientos 1–4 ordenan nuestra relación con Dios (adoración exclusiva, sin ídolos, respeto a Su nombre, reposo). Mandamientos 5–10 protegen a la familia y a la comunidad (padres, vida, fidelidad, propiedad, verdad y contentamiento).',
        },
        {
          stage: '3. Desenlace y enseñanza de Dios',
          title: 'La ley es santa, justa y buena',
          text: 'Romanos 7:12 nos recuerda que los mandamientos son buenos y sabios. Como nadie los cumple a la perfección, también nos llevan a valorar a Jesús, nuestro Salvador.',
        },
      ],
      adolescentes: [
        {
          stage: '1. El llamado o situación',
          title: 'El papel de la ley (Gálatas 3:24)',
          text: 'En Éxodo 19–20, Dios entregó la ley no para oprimir, sino con tres propósitos: revelar nuestra necesidad de un Salvador, proteger a la sociedad y guiarnos para honrar a Dios en un mundo caído.',
        },
        {
          stage: '2. La prueba de fe y decisión',
          title: 'Relación con Dios (1–4) y con el prójimo (5–10)',
          text: 'Los mandamientos 1–4 (Éxodo 20:3–11) exigen lealtad exclusiva, cero ídolos, respeto al nombre santo y descanso en el Señor. Los mandamientos 5–10 (Éxodo 20:12–17) protegen la familia, la vida, el matrimonio, la justicia, la verdad (Proverbios 12:22) y la gratitud contra la envidia.',
        },
        {
          stage: '3. Desenlace y enseñanza de Dios',
          title: 'Santa, justa y buena (Romanos 7:12)',
          text: 'La ley refleja el carácter perfecto de Dios. Aunque fallamos al intentar cumplirla por nuestra cuenta, Gálatas 3:24 enseña que ella es nuestro tutor para llevarnos a Cristo, quien cumplió la ley por amor a nosotros.',
        },
      ],
    },
    ageVerses: {
      bebes: { verse: 'Las reglas de Dios nos cuidan.', ref: 'Éxodo 31:18' },
      inicial: { verse: 'El mandamiento es santo, justo y bueno.', ref: 'Romanos 7:12' },
      primaria_baja: { verse: 'Honra a tu padre y a tu madre.', ref: 'Éxodo 20:12' },
      primaria_alta: { verse: 'Así que la ley es santa, y el mandamiento es santo, justo y bueno.', ref: 'Romanos 7:12' },
      adolescentes: { verse: 'Así que la ley es santa, y el mandamiento es santo, justo y bueno.', ref: 'Romanos 7:12' },
    },
    prayerByAge: {
      bebes: 'Gracias, Dios, por darme reglas buenas para estar seguro y feliz.',
      inicial: 'Gracias, Dios, por tus reglas que nos cuidan. Ayúdame a seguir tus planes y obedecer a mis papás.',
      primaria_baja: 'Señor, enséñame a amarte primero a Ti y a tratar siempre con respeto y verdad a las demás personas.',
      primaria_alta: 'Dios santo, gracias porque tus mandamientos son justos y buenos; ayúdame a guardar tu Palabra en mi corazón.',
      adolescentes: 'Padre, gracias porque tu ley es santa, justa y buena, y porque me muestra mi necesidad de Jesús. Guíame a honrarte y amar a mi prójimo con verdad y gratitud.',
    },
    discernmentQuestions: [
      {
        question: '¿Cómo se organizan los Diez Mandamientos que Dios entregó en el Monte Sinaí?',
        options: [
          'Del 1 al 4 guían nuestra relación con Dios; del 5 al 10, nuestra relación con los demás',
          'Todos hablan únicamente sobre cómo construir carpas',
          'Son solo consejos para el mes de enero',
        ],
        answer: 'Del 1 al 4 guían nuestra relación con Dios; del 5 al 10, nuestra relación con los demás',
        explanation: 'Jesús resumió toda la ley en amar a Dios sobre todo y amar al prójimo.',
      },
      {
        question: '¿Para qué dio Dios reglas y mandamientos a su pueblo?',
        options: [
          'Para protegernos, enseñar el bien del mal y mostrarnos nuestra necesidad de un Salvador',
          'Para quitarnos la alegría y hacernos sentir tristes',
          'Para que las personas compitan por ver quién sabe más',
        ],
        answer: 'Para protegernos, enseñar el bien del mal y mostrarnos nuestra necesidad de un Salvador',
        explanation: 'Gálatas 3:24 y Romanos 7:12 muestran que la ley es buena y nos guía hacia Cristo.',
      },
      {
        question: '¿Qué enseñanza de los mandamientos 5 al 10 cuida directamente la paz en casa?',
        options: [
          'Honrar a los padres, decir siempre la verdad y no sentir envidia',
          'Guardar secretos dañinos para no pedir perdón',
          'Enojarse cuando un hermano recibe algo bueno',
        ],
        answer: 'Honrar a los padres, decir siempre la verdad y no sentir envidia',
        explanation: 'Proverbios 12:22 recuerda que el Señor se agrada de quienes practican la verdad.',
      },
    ],
    dailyChallenge:
      'Jueguen en casa a «El semáforo» o diseñen una señal ilustrada de un mandamiento, conversando sobre cómo esa regla protege y cuida a todos.',
    familyQuestion: '¿Qué regla de nuestra casa o de los Diez Mandamientos nos ayuda más a sentirnos seguros y amados?',
    level1Keywords: [
      { word: 'Monte Sinaí', meaning: 'Lugar donde Dios dio la ley' },
      { word: 'Mandamientos', meaning: 'Reglas buenas que nos cuidan' },
      { word: 'Gratitud', meaning: 'Alegrarse sin tener envidia' },
    ],
  },
  {
    id: 'balaam',
    title: 'Balaam y su burra',
    scene: 'balaam',
    color: '#0ea5e9',
    shortVerse: 'Si Dios es por nosotros, ¿quién contra nosotros?',
    verseRef: 'Romanos 8:31',
    scenes: [
      {
        stage: '1. El llamado o situación',
        title: 'El rey Balac ofrece dinero para hacer el mal',
        text: 'Dios prometió llevar a los israelitas a una tierra especial. El rey Balac tuvo miedo y ofreció mucho dinero a Balaam para que maldijera a Israel. Dios le dijo claramente a Balaam que no fuera ni dijera nada malo.',
      },
      {
        stage: '2. La prueba de fe y decisión',
        title: 'La burra ve al ángel y habla',
        text: 'Cuando Balac ofreció más dinero, Balaam salió en su burra. Dios envió un ángel con espada brillante para detenerlo; solo la burra lo veía y se apartó tres veces para salvarlo. Balaam se enojó, ¡y Dios hizo que la burra hablara para detener su mal trato!',
      },
      {
        stage: '3. Desenlace y enseñanza de Dios',
        title: 'Obedecer totalmente y cuidar las palabras',
        text: 'Dios abrió los ojos de Balaam para ver al ángel. Balaam pidió perdón, obedeció y solo bendijo a Israel. Como la pasta dental que no vuelve al tubo, nuestras palabras importan: Dios tiene el control y quiere que hablemos siempre bien.',
      },
    ],
    ageScenes: {
      bebes: [
        {
          stage: '1. El llamado o situación',
          title: 'Una misión muy especial',
          text: 'Un rey le pidió a Balaam que dijera cosas feas sobre el pueblo de Dios, pero Dios le dijo que no.',
        },
        {
          stage: '2. La prueba de fe y decisión',
          title: '¡La burra vio al ángel!',
          text: 'Dios mandó un ángel brillante al camino. Solo la burra lo vio y habló para cuidar a Balaam.',
        },
        {
          stage: '3. Desenlace y enseñanza de Dios',
          title: 'Solo palabras buenas',
          text: 'Balaam escuchó a Dios y dijo palabras buenas y de bendición.',
        },
      ],
      inicial: [
        {
          stage: '1. El llamado o situación',
          title: 'Un regalo para hacer el mal',
          text: 'El rey Balac ofreció dinero a Balaam para hablar mal de Israel. Pero nunca debemos aceptar premios para desobedecer a Dios.',
        },
        {
          stage: '2. La prueba de fe y decisión',
          title: 'El milagro de la burra que habla',
          text: 'La burra se apartó del ángel tres veces para proteger a Balaam. Cuando Balaam se enojó, Dios le dio voz a la burra para preguntarle por qué la lastimaba.',
        },
        {
          stage: '3. Desenlace y enseñanza de Dios',
          title: 'Palabras que cuidan',
          text: 'Balaam vio al ángel, pidió perdón y bendijo a Israel. Como la pasta de dientes, las palabras que salen ya no vuelven atrás: ¡elige palabras amables!',
        },
      ],
      primaria_baja: [
        {
          stage: '1. El llamado o situación',
          title: 'Obedecer aunque ofrezcan premios',
          text: 'Cuando el pueblo de Israel avanzaba hacia la Tierra Prometida, el rey Balac trató de pagarle a Balaam para maldecirlos. Dios le ordenó no hacerlo.',
        },
        {
          stage: '2. La prueba de fe y decisión',
          title: 'Tres desvíos y una advertencia',
          text: 'Balaam quiso ir tras el dinero, pero un ángel del Señor cerró el camino. Su burra salvó su vida tres veces y habló por el poder de Dios para hacerlo reflexionar.',
        },
        {
          stage: '3. Desenlace y enseñanza de Dios',
          title: 'Dios siempre tiene el control',
          text: 'Balaam comprendió que nadie puede detener el plan de Dios. En lugar de maldecir, pronunció bendiciones sobre Israel (Romanos 8:31).',
        },
      ],
      primaria_alta: [
        {
          stage: '1. El llamado o situación',
          title: 'La tentación del rey Balac',
          text: 'En Números 22–24, Balac ofreció riquezas y honores a Balaam para hablar contra el pueblo protegido por Dios. Dios le advirtió que no maldijera a quienes Él había bendecido.',
        },
        {
          stage: '2. La prueba de fe y decisión',
          title: 'Obediencia parcial no es obediencia',
          text: 'Balaam insistió buscando una excusa para complacer al rey. Dios usó al ángel y a la propia burra para demostrar que Su soberanía supera cualquier plan humano.',
        },
        {
          stage: '3. Desenlace y enseñanza de Dios',
          title: 'El poder de nuestras palabras',
          text: 'Así como no podemos meter la pasta dental de vuelta en el tubo, nuestras palabras dejan huellas. Cuando obedecemos a Dios totalmente, nuestra boca bendice y edifica.',
        },
      ],
      adolescentes: [
        {
          stage: '1. El llamado o situación',
          title: 'Presión externa y ambición personal',
          text: 'En Números 22–24, Balac intentó comprar la voz de Balaam con prestigio y dinero. Muchas veces enfrentamos presiones para decir o hacer lo que sabemos que desagrada a Dios.',
        },
        {
          stage: '2. La prueba de fe y decisión',
          title: 'Ceguera espiritual frente a obediencia total',
          text: 'Es irónico que la burra viera al ángel mientras Balaam caminaba ciego por su ambición. Escuchar solo lo que queremos o negociar con la conciencia nos impide obedecer con integridad.',
        },
        {
          stage: '3. Desenlace y enseñanza de Dios',
          title: 'Soberanía de Dios y cuidado del lenguaje',
          text: 'Dios convirtió el intento de maldición en bendición, confirmando Romanos 8:31: si Dios está con nosotros, nadie puede prevalecer contra Su propósito. Nuestras palabras también deben reflejar verdad y gracia.',
        },
      ],
    },
    ageVerses: {
      bebes: { verse: 'Dios nos cuida y siempre tiene el control.', ref: 'Romanos 8:31' },
      inicial: { verse: 'Si Dios está con nosotros, ¿quién contra nosotros?', ref: 'Romanos 8:31' },
      primaria_baja: { verse: 'Si Dios es por nosotros, ¿quién contra nosotros?', ref: 'Romanos 8:31' },
      primaria_alta: { verse: 'Si Dios es por nosotros, ¿quién contra nosotros?', ref: 'Romanos 8:31' },
      adolescentes: { verse: '¿Qué, pues, diremos a esto? Si Dios es por nosotros, ¿quién contra nosotros?', ref: 'Romanos 8:31' },
    },
    prayerByAge: {
      bebes: 'Gracias, Dios, por protegerme y ayudarme a decir palabras bonitas.',
      inicial: 'Señor, gracias por cuidar mis pasos. Ayúdame a obedecerte siempre y a hablar palabras amables.',
      primaria_baja: 'Padre, recuérdame que Tú tienes el control. Ayúdame a cuidar lo que sale de mi boca y a no aceptar hacer nada malo.',
      primaria_alta: 'Dios fiel, dame oídos atentos para obedecerte totalmente, incluso cuando otros me presionen, y usa mis palabras para bendecir.',
      adolescentes: 'Señor, guarda mi corazón de buscar premios o aprobación por encima de tu verdad. Abre mis ojos para discernir tu voluntad y usa mi voz para edificar con gracia.',
    },
    discernmentQuestions: [
      {
        question: '¿Qué nos enseña el ejemplo de la pasta dental sobre nuestras palabras?',
        options: [
          'Que una vez que decimos algo, no podemos volver a meterlo: debemos hablar con cuidado',
          'Que podemos decir cualquier cosa fea porque no importa',
          'Que solo debemos hablar cuando nos lavamos los dientes',
        ],
        answer: 'Que una vez que decimos algo, no podemos volver a meterlo: debemos hablar con cuidado',
        explanation: 'Aunque pidamos perdón, las palabras dejan huella; por eso elegimos palabras que bendicen.',
      },
      {
        question: '¿Qué hizo Balaam cuando el rey Balac le ofreció dinero para maldecir a Israel?',
        options: [
          'Al final tuvo que obedecer a Dios y hablar solo palabras de bendición',
          'Cambió el plan de Dios para siempre',
          'Logró esconderse del ángel para siempre',
        ],
        answer: 'Al final tuvo que obedecer a Dios y hablar solo palabras de bendición',
        explanation: 'Dios tiene el control total: Romanos 8:31 afirma que si Dios es por nosotros, nadie puede contra su plan.',
      },
      {
        question: '¿Qué debes hacer si alguien te ofrece un premio para hacer algo malo?',
        options: [
          'Obedecer primero a Dios, decir «no» y contárselo a mamá o papá',
          'Aceptar el premio si nadie está mirando',
          'Quedarte callado y guardar el secreto',
        ],
        answer: 'Obedecer primero a Dios, decir «no» y contárselo a mamá o papá',
        explanation: 'Tener «oídos para Dios» significa obedecerlo totalmente y pedir ayuda a nuestros padres.',
      },
    ],
    dailyChallenge:
      'Jueguen en casa a «Oídos para Dios»: si mamá o papá dicen una acción buena, te pones de pie; si es mala, te quedas sentado. Al terminar, digan tres palabras amables a alguien de la familia.',
    familyQuestion: '¿Qué palabra de bendición podemos regalarle hoy a alguien en casa para animar su corazón?',
    level1Keywords: [
      { word: 'Obediencia', meaning: 'Hacer todo lo que Dios pide' },
      { word: 'Palabras', meaning: 'Usar la boca para bendecir' },
      { word: 'Control', meaning: 'Dios cuida siempre a su pueblo' },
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
    id: 'jonah',
    title: 'Jonás y el Gran Pez',
    scene: 'jonah',
    color: '#8b5cf6',
    shortVerse: 'Mientras mi vida se iba apagando, me acordé de Jehová. Mi oración subió a ti, a tu santo templo.',
    verseRef: 'Jonás 2:7',
    scenes: [
      {
        stage: '1. El llamado o situación',
        title: 'Un profeta que huyó al otro lado',
        text: 'Dios le pidió al profeta Jonás que viajara a Nínive para advertirles sobre su maldad. Jonás tuvo miedo y no quiso ir, así que tomó un barco en Jope para huir lejos hacia Tarsis.',
      },
      {
        stage: '2. La prueba de fe y decisión',
        title: 'Tormenta, gran pez y oración',
        text: 'Una fuerte tormenta sacudió el barco. Jonás reconoció que huía de Dios y fue lanzado al mar. Dios envió un gran pez que lo tragó para salvarlo; tres días y tres noches oró y se arrepintió de corazón.',
      },
      {
        stage: '3. Desenlace y enseñanza de Dios',
        title: 'Segunda oportunidad y misericordia',
        text: 'El pez lo dejó en tierra firme. Jonás obedeció y predicó en Nínive; toda la ciudad se arrepintió y Dios les mostró su gran misericordia perdonándolos.',
      },
    ],
    ageScenes: {
      bebes: [
        {
          stage: '1. El llamado o situación',
          title: 'Jonás dijo «no» y se escondió',
          text: 'Dios le dijo a Jonás que fuera a un lugar, pero Jonás se escondió y corrió al otro lado en un barco.',
        },
        {
          stage: '2. La prueba de fe y decisión',
          title: '¡Glup! Un gran pez lo cuidó',
          text: 'Cuando cayó al agua, un gran pez se lo tragó para salvarlo. Dentro del pez, Jonás dijo «lo siento, Dios».',
        },
        {
          stage: '3. Desenlace y enseñanza de Dios',
          title: 'Jonás obedeció y la gente se salvó',
          text: 'El pez dejó a Jonás en la playa. Dios le habló otra vez, Jonás obedeció y muchas personas fueron perdonadas.',
        },
      ],
      inicial: [
        {
          stage: '1. El llamado o situación',
          title: 'Huir en dirección equivocada',
          text: 'Dios le dijo al profeta Jonás: «Ve a Nínive». Jonás tuvo miedo y no le caía bien esa gente, así que subió a un barco para ir bien lejos.',
        },
        {
          stage: '2. La prueba de fe y decisión',
          title: 'Tres días dentro del gran pez',
          text: 'Llegó una tormenta gigante y Jonás cayó al mar. Dios envió un gran pez que lo protegió tres días. Jonás oró y le pidió perdón a Dios.',
        },
        {
          stage: '3. Desenlace y enseñanza de Dios',
          title: '¡Dar la vuelta hacia Dios!',
          text: 'El pez dejó a Jonás en la orilla. Jonás obedeció y habló en Nínive; todos pidieron perdón y Dios perdonó su ciudad.',
        },
      ],
      primaria_baja: [
        {
          stage: '1. El llamado o situación',
          title: 'El mensaje para Nínive',
          text: 'Los profetas compartían mensajes de Dios. Cuando el Señor envió a Jonás a Nínive, él desobedeció y zarpó desde Jope rumbo a Tarsis intentando esconderse de Dios.',
        },
        {
          stage: '2. La prueba de fe y decisión',
          title: 'Arrepentimiento en el fondo del mar',
          text: 'La tormenta amenazó con hundir el barco. Jonás admitió su culpa y fue arrojado al agua. Dios usó un gran pez para salvarlo y allí Jonás se arrepintió y oró por tres días.',
        },
        {
          stage: '3. Desenlace y enseñanza de Dios',
          title: 'Dios perdona al que se arrepiente',
          text: 'Jonás recibió una segunda oportunidad, predicó en Nínive y el pueblo cambió su camino. Cuando nos arrepentimos de verdad, Dios limpia nuestro corazón.',
        },
      ],
      primaria_alta: [
        {
          stage: '1. El llamado o situación',
          title: 'Prejuicio contra obediencia',
          text: 'En el siglo VIII a.C., Nínive era una ciudad poderosa y cruel. Jonás temía y despreciaba a los ninivitas, así que pagó un barco a Tarsis huyendo en sentido opuesto (Salmo 139).',
        },
        {
          stage: '2. La prueba de fe y decisión',
          title: 'El pez como instrumento de gracia',
          text: 'En la tormenta, Jonás se responsabilizó y pidió que lo lanzaran al mar. El gran pez no fue solo castigo, sino rescate: dentro de él, Jonás volvió su corazón a Dios en oración (Jonás 2:7).',
        },
        {
          stage: '3. Desenlace y enseñanza de Dios',
          title: 'Misericordia más grande que el error',
          text: 'El arrepentimiento de Nínive demostró que nadie está demasiado lejos para la gracia de Dios. La obediencia de Jonás salvó a toda una ciudad.',
        },
      ],
      adolescentes: [
        {
          stage: '1. El llamado o situación',
          title: 'Obediencia vs. zona de confort (Jonás 1:3)',
          text: 'Cuando Dios nos saca de nuestra comodidad o confronta nuestros prejuicios, tendemos a huir como Jonás hacia Tarsis. Esquivar la voluntad de Dios siempre trae tormentas.',
        },
        {
          stage: '2. La prueba de fe y decisión',
          title: 'Arrepentimiento y restauración (Jonás 2:7)',
          text: 'Tres días en el pez quebraron el orgullo de Jonás: «Me acordé de Jehová». El pez fue un recipiente de misericordia que le permitió cambiar de rumbo y obedecer.',
        },
        {
          stage: '3. Desenlace y enseñanza de Dios',
          title: 'Compasión sin límites (Jonás 3:10)',
          text: 'Dios detuvo su juicio al ver el arrepentimiento sincero de Nínive. Como enseña 2 Pedro 3:9 y Romanos 5:8, su compasión alcanza incluso a quienes consideramos enemigos.',
        },
      ],
    },
    ageVerses: {
      bebes: { verse: 'Dios perdona cuando digo lo siento.', ref: 'Jonás 2:7' },
      inicial: { verse: 'Dios siempre nos escucha y perdona.', ref: 'Jonás 2:7' },
      primaria_baja: { verse: 'Arrepiéntanse y obedezcan al Señor.', ref: 'Jonás 3:10' },
      primaria_alta: { verse: 'Cuando mi vida desfallecía, me acordé del Señor.', ref: 'Jonás 2:7' },
      adolescentes: { verse: 'Mientras mi vida se iba apagando, me acordé de Jehová. Mi oración subió a ti, a tu santo templo.', ref: 'Jonás 2:7' },
    },
    prayerByAge: {
      bebes: 'Lo siento, Dios, cuando no escucho. Gracias porque siempre me perdonas.',
      inicial: 'Gracias, Dios, porque perdonas cuando nos arrepentimos. Ayúdame a obedecerte siempre.',
      primaria_baja: 'Señor, cuando me equivoque, ayúdame a dar la vuelta rápido, pedir perdón y hacer lo correcto.',
      primaria_alta: 'Padre, gracias por dar segundas oportunidades. Quita el miedo de mi corazón para obedecerte.',
      adolescentes: 'Señor, recuérdame que no puedo huir de tu presencia y dame tu misma compasión para compartir tu perdón.',
    },
    discernmentQuestions: [
      {
        question: '¿Qué aprendemos sobre el verdadero significado de «arrepentirse»?',
        options: [
          'Reconocer el error, pedir perdón y dar la vuelta para hacer lo correcto',
          'Seguir huyendo más rápido para que nadie se entere',
          'Solo decir «perdón» con la boca sin cambiar nada',
        ],
        answer: 'Reconocer el error, pedir perdón y dar la vuelta para hacer lo correcto',
        explanation: 'Tanto Jonás como Nínive cambiaron de dirección y recibieron la misericordia de Dios.',
      },
      {
        question: '¿Para qué envió Dios el gran pez cuando Jonás cayó al mar?',
        options: [
          'Para salvarlo de ahogarse y darle una segunda oportunidad de obedecer',
          'Porque el barco no tenía velas',
          'Para llevarlo de vacaciones a Tarsis',
        ],
        answer: 'Para salvarlo de ahogarse y darle una segunda oportunidad de obedecer',
        explanation: 'Incluso en medio de nuestra desobediencia, la misericordia de Dios nos busca para restaurarnos.',
      },
      {
        question: '¿Qué nos enseña el perdón de Dios hacia la ciudad de Nínive?',
        options: [
          'Que su compasión alcanza a todos los que se vuelven a Él con sinceridad',
          'Que Dios solo perdona a las personas perfectas',
          'Que no vale la pena compartir el mensaje de Dios con gente difícil',
        ],
        answer: 'Que su compasión alcanza a todos los que se vuelven a Él con sinceridad',
        explanation: 'Jonás 3:10 y Romanos 5:8 muestran que la gracia de Dios no tiene prejuicios.',
      },
    ],
    dailyChallenge:
      'Jueguen en familia al «juego de dar la vuelta»: cuando alguien diga «¡Arrepiéntete!», giren rápido hacia el otro lado y recuerden que Dios siempre da una segunda oportunidad.',
    familyQuestion: '¿Alguna vez hemos intentado evitar algo correcto porque nos daba miedo o flojera? ¿Cómo nos ayuda recordar la historia de Jonás?',
    level1Keywords: [
      { word: 'Obediencia', meaning: 'Ir en la dirección de Dios' },
      { word: 'Arrepentimiento', meaning: 'Dar la vuelta hacia el bien' },
      { word: 'Misericordia', meaning: 'Perdón y segunda oportunidad' },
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
